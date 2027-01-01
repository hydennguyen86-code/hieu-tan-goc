/* Bộ luyện Toán 3 trong đời thực, phần 3: 16 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-ung-dung.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan3UngDung3Drills = [
    {
      id: "toan3-ud-du-lieu-la-ma", title: {"vi":"Toán 3 · Bảng số liệu, khả năng và số La Mã","en":"Maths 3 · Data, chance and Roman numerals"}, goal: GOAL,
      levels: [
        lv("dt-read", "Tìm đúng ô trong bảng", "Finding the right cell"),
        lv("dt-calc", "Đếm vạch và tính với số liệu trong bảng", "Counting tallies and working with table data"),
        lv("dc-conclude", "So sánh và rút ra nhận xét đúng từ bảng số liệu", "Comparing and drawing valid conclusions from a table"),
        lv("ch-kind", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("ch-make", "Đổi đồ vật để được khả năng cần có", "Changing the box to get the chance you want"),
        lv("ro-read", "Đọc, viết số La Mã", "Reading and writing Roman numerals"),
        lv("ro-clock", "Đồng hồ số La Mã", "Roman numeral clocks")
      ],
      questions: [
        q("dt-read-tt1", "m3-data-tables", 1,
          {"vi":"Nhìn bảng số phần đồ ăn vặt bán tại quầy công viên trong ngày (giả sử). Hỏi buổi chiều quầy bán được bao nhiêu phần bắp?","en":"Look at the sample park snack table for the day. How many servings of corn were sold in the afternoon?"},
          {"vi":"19 phần","en":"19 servings"},
          [{"vi":"14 phần","en":"14 servings","loi":{"vi":"Số này nằm ở cột Sáng. Đề hỏi buổi chiều nên xem hàng Bắp gặp cột Chiều.","en":"That number is in the Morning column. Check where the Corn row meets Afternoon."}},
            {"vi":"16 phần","en":"16 servings","loi":{"vi":"Số này là của hàng Kem buổi chiều. Đọc đúng tên hàng Bắp rồi gióng sang cột Chiều.","en":"That is from the Ice cream row in the Afternoon. Check the Corn row instead."}},
            {"vi":"33 phần","en":"33 servings","loi":{"vi":"Cách này cộng cả buổi sáng (14) và buổi chiều (19). Đề chỉ hỏi riêng buổi chiều.","en":"This added Morning (14) and Afternoon (19). Read only the Afternoon column."}}],
          {"vi":"Tìm hàng Bắp rồi đi sang cột Chiều, hai đường gặp nhau ở ô ghi số 19. Vậy buổi chiều bán được 19 phần bắp.","en":"Follow the Corn row across to the Afternoon column; the cell shows 19 servings."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Snack"},{"vi":"Sáng","en":"Morning"},{"vi":"Chiều","en":"Afternoon"}],"hang":[[{"vi":"Bắp","en":"Corn"},"14","19"],[{"vi":"Kem","en":"Ice cream"},"21","16"],[{"vi":"Nước","en":"Juice"},"18","25"]],"alt":{"vi":"Bảng đồ ăn vặt giả sử theo Sáng và Chiều: Bắp 14 và 19, Kem 21 và 16, Nước 18 và 25.","en":"Sample snack table for Morning and Afternoon: Corn 14 and 19, Ice cream 21 and 16, Juice 18 and 25."}}),
        q("dt-read-tt2", "m3-data-tables", 3,
          {"vi":"Nhìn bảng số ki-lô-gam gạo và đậu ba tổ góp cho bếp ăn từ thiện (giả sử). Hỏi cả ba tổ góp tất cả bao nhiêu ki-lô-gam gạo (không tính đậu)?","en":"Look at the sample table of rice and beans donated by three teams. How many kg of rice did all three teams donate (excluding beans)?"},
          {"vi":"56 kg","en":"56 kg"},
          [{"vi":"35 kg","en":"35 kg","loi":{"vi":"Số này cộng nhầm cả cột Đậu (9 + 12 + 14). Đề hỏi riêng cột Gạo.","en":"That added the Beans column (9 + 12 + 14) by mistake. Add only the Rice column."}},
            {"vi":"91 kg","en":"91 kg","loi":{"vi":"Cách này cộng cả hai cột Gạo và Đậu (56 + 35). Bỏ qua cột Đậu.","en":"This added both Rice and Beans (56 + 35). Exclude the Beans column."}},
            {"vi":"38 kg","en":"38 kg","loi":{"vi":"Số này mới cộng gạo của Tổ 1 và Tổ 2 (15 + 23), quên cộng thêm Tổ 3.","en":"That added only Team 1 and Team 2 (15 + 23), leaving out Team 3."}}],
          {"vi":"Cộng các số trong cột Gạo (bỏ qua cột Đậu): 15 + 23 + 18 = 56 kg (thử lại: 56 − 18 − 23 = 15).","en":"Add the Rice column (ignore Beans): 15 + 23 + 18 = 56 kg (check: 56 − 18 − 23 = 15)."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Gạo (kg)","en":"Rice (kg)"},{"vi":"Đậu (kg)","en":"Bean (kg)"}],"hang":[[{"vi":"Tổ 1","en":"Team 1"},"15","9"],[{"vi":"Tổ 2","en":"Team 2"},"23","12"],[{"vi":"Tổ 3","en":"Team 3"},"18","14"]],"alt":{"vi":"Bảng quyên góp giả sử theo cột Gạo và Đậu (kg): Tổ 1 là 15 và 9, Tổ 2 là 23 và 12, Tổ 3 là 18 và 14.","en":"Sample donation table for Rice and Beans (kg): Team 1: 15 and 9, Team 2: 23 and 12, Team 3: 18 and 14."}}),
        q("dt-calc-tt1", "m3-data-tables", 0,
          {"vi":"Nhìn biểu đồ tranh số bó rau sạp cô Tư bán trong ba ngày (giả sử), mỗi hình bằng 5 bó rau như một nhóm 5 vạch kiểm đếm. Thứ Ba bán nhiều hơn Thứ Tư mấy bó?","en":"Look at the sample pictograph of vegetable bunches sold over three days (each icon = 5 bunches). How many more bunches were sold on Tuesday than Wednesday?"},
          {"vi":"15 bó rau","en":"15 bunches"},
          [{"vi":"3 bó rau","en":"3 bunches","loi":{"vi":"Cách này chỉ trừ số hình (5 − 2 = 3) mà quên nhân mỗi hình với 5 bó rau.","en":"This subtracted the icons (5 − 2 = 3) and forgot that each icon equals 5 bunches."}},
            {"vi":"35 bó rau","en":"35 bunches","loi":{"vi":"Cách này cộng số bó rau của Thứ Ba (25) và Thứ Tư (10) thay vì trừ để tìm phần hơn.","en":"This added Tuesday (25) and Wednesday (10) instead of subtracting to find the difference."}},
            {"vi":"10 bó rau","en":"10 bunches","loi":{"vi":"Số này lấy Thứ Ba (25) trừ nhầm Thứ Hai (15) thay vì trừ Thứ Tư (10).","en":"This subtracted Monday (15) from Tuesday (25) instead of subtracting Wednesday (10)."}}],
          {"vi":"Thứ Ba bán 5 × 5 = 25 bó, Thứ Tư bán 2 × 5 = 10 bó. Thứ Ba nhiều hơn 25 − 10 = 15 bó rau (thử lại: 15 + 10 = 25).","en":"Tuesday sold 5 × 5 = 25 bunches, Wednesday sold 2 × 5 = 10. Difference: 25 − 10 = 15 bunches (check: 15 + 10 = 25)."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"bó rau","en":"bunches"},"hang":[{"soHinh":3,"nhan":{"vi":"Thứ Hai","en":"Monday"}},{"soHinh":5,"nhan":{"vi":"Thứ Ba","en":"Tuesday"}},{"soHinh":2,"nhan":{"vi":"Thứ Tư","en":"Wednesday"}}],"alt":{"vi":"Biểu đồ tranh số bó rau giả sử, mỗi hình 5 bó: Thứ Hai 3 hình, Thứ Ba 5 hình, Thứ Tư 2 hình.","en":"Sample vegetable pictograph, each icon = 5 bunches: Monday 3, Tuesday 5, Wednesday 2."}}),
        q("dt-calc-tt2", "m3-data-tables", 2,
          {"vi":"Nhìn biểu đồ số vé xe buýt học sinh bán trong ba tuần (giả sử). Muốn tìm tổng số vé cả ba tuần, bạn Hải chỉ chọn cột cao nhất là 35 vé. Bạn Hải làm sai ở đâu?","en":"Look at the sample chart of student bus tickets sold in three weeks. To find the three-week total, Hai picks only the tallest bar, 35 tickets. Where did Hai go wrong?"},
          {"vi":"Chỉ đọc cột lớn nhất thay vì cộng cả ba cột","en":"Read only the tallest bar instead of adding all three"},
          [{"vi":"Hải đọc sai cột Tuần 2, cột đó ghi 30 vé","en":"Hai misread Week 2; that bar actually shows 30 tickets","loi":{"vi":"Cột Tuần 2 đúng là 35 vé, nhưng muốn tìm tổng cả ba tuần phải cộng tất cả các cột.","en":"Week 2 really is 35 tickets, but finding the total requires adding every bar."}},
            {"vi":"Hải phải lấy cột cao nhất trừ đi cột thấp nhất","en":"Hai should subtract the shortest bar from the tallest bar","loi":{"vi":"Lấy cao nhất trừ thấp nhất chỉ ra phần hơn kém, không ra tổng số vé cả ba tuần.","en":"Subtracting tallest minus shortest gives the difference, not the total."}},
            {"vi":"Bạn Hải đúng vì cột cao nhất đã gồm cả hai tuần kia","en":"Hai is right because the tallest bar includes the other weeks","loi":{"vi":"Mỗi cột chỉ ghi riêng số vé của một tuần. Cần cộng cả ba tuần lại để ra tổng.","en":"Each bar shows only one week's tickets. Add all three weeks to get the total."}}],
          {"vi":"Muốn tìm tổng cả ba tuần phải cộng cả ba cột: 20 + 35 + 15 = 70 vé (thử lại: 70 − 15 − 35 = 20).","en":"To find the three-week total, add all three bars: 20 + 35 + 15 = 70 tickets (check: 70 − 15 − 35 = 20)."},
          {"loai":"cot","donVi":{"vi":"vé","en":"tickets"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":35,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":15,"nhan":{"vi":"Tuần 3","en":"Week 3"}}],"alt":{"vi":"Biểu đồ cột số vé xe buýt giả sử, mỗi vạch 5 vé: Tuần 1 là 20, Tuần 2 là 35, Tuần 3 là 15.","en":"Sample bus ticket bar chart, step 5 tickets: Week 1 is 20, Week 2 is 35, Week 3 is 15."}}),
        q("dc-conclude-tt1", "m3-data-compare", 2,
          {"vi":"Nhìn biểu đồ số lượt mượn sách tại thư viện trường trong bốn tuần (giả sử). Dựa đúng vào biểu đồ, nhận xét nào sau đây đúng?","en":"Look at the sample school library book-borrowing chart for four weeks. Based strictly on the chart, which statement is true?"},
          {"vi":"Tuần 4 nhiều hơn Tuần 1 là 30 lượt","en":"Week 4 has 30 more borrows than Week 1"},
          [{"vi":"Tuần 4 các bạn thích mượn truyện tranh nhất","en":"In Week 4 students liked comic books most","loi":{"vi":"Biểu đồ chỉ ghi số lượt mượn, không ghi loại sách nên không thể suy ra điều này.","en":"The chart only shows borrow counts, not book genres, so we cannot conclude this."}},
            {"vi":"Tuần 3 nhiều hơn Tuần 2 là 10 lượt","en":"Week 3 has 10 more borrows than Week 2","loi":{"vi":"Nhìn lại chiều cao hai cột: Tuần 3 (40) ít hơn Tuần 2 (50), không phải nhiều hơn.","en":"Check the bar heights again: Week 3 (40) is less than Week 2 (50), not more."}},
            {"vi":"Cả bốn tuần có tất cả 120 lượt mượn","en":"All four weeks total 120 borrows","loi":{"vi":"Số 120 mới là tổng ba tuần đầu (30 + 50 + 40), quên cộng thêm Tuần 4.","en":"120 is only the first three weeks (30 + 50 + 40), leaving out Week 4."}}],
          {"vi":"Tuần 4 có 60 lượt và Tuần 1 có 30 lượt, nên Tuần 4 nhiều hơn 60 − 30 = 30 lượt (thử lại: 30 + 30 = 60).","en":"Week 4 has 60 borrows and Week 1 has 30, so Week 4 has 60 − 30 = 30 more (check: 30 + 30 = 60)."},
          {"loai":"cot","donVi":{"vi":"lượt","en":"borrows"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":50,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":40,"nhan":{"vi":"Tuần 3","en":"Week 3"}},{"so":60,"nhan":{"vi":"Tuần 4","en":"Week 4"}}],"alt":{"vi":"Biểu đồ cột lượt mượn sách giả sử, mỗi vạch 10 lượt: Tuần 1 là 30, Tuần 2 là 50, Tuần 3 là 40, Tuần 4 là 60.","en":"Sample library borrow chart, step 10: Week 1 is 30, Week 2 is 50, Week 3 is 40, Week 4 is 60."}}),
        q("dc-conclude-tt2", "m3-data-compare", 0,
          {"vi":"Nhìn biểu đồ tranh số ly nước ép quầy thể thao bán buổi sáng (giả sử). Nếu buổi chiều bán thêm 12 ly nước dứa thì cả ngày loại nào bán nhiều nhất?","en":"Look at the sample morning juice sales pictograph at a sports stand. If 12 more pineapple juices are sold in the afternoon, which juice sells most all day?"},
          {"vi":"Nước dứa với 28 ly","en":"Pineapple with 28 cups"},
          [{"vi":"Vẫn là nước cam với 24 ly","en":"Still orange with 24 cups","loi":{"vi":"Cách này quên cộng thêm 12 ly nước dứa bán buổi chiều rồi so lại cả ba loại.","en":"This forgot to add the 12 afternoon pineapple cups and re-compare all three."}},
            {"vi":"Nước dứa với 16 ly","en":"Pineapple with 16 cups","loi":{"vi":"16 ly mới là số nước dứa bán buổi sáng (4 × 4). Cần cộng thêm 12 ly buổi chiều.","en":"16 cups is only the morning pineapple sales (4 × 4). Add the 12 afternoon cups too."}},
            {"vi":"Nước dưa hấu với 20 ly","en":"Watermelon with 20 cups","loi":{"vi":"20 ly bé hơn cả nước cam (24 ly) lẫn tổng nước dứa cả ngày. So lại cả ba số.","en":"20 cups is less than both orange (24) and the full-day pineapple total. Compare all three."}}],
          {"vi":"Buổi sáng: Cam 6 × 4 = 24 ly, Dứa 4 × 4 = 16 ly, Dưa hấu 5 × 4 = 20 ly. Thêm 12 ly dứa thành 16 + 12 = 28 ly, nhiều nhất cả ngày.","en":"Morning: Orange 24, Pineapple 16, Watermelon 20 cups. Adding 12 pineapple gives 16 + 12 = 28 cups, the highest all day."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"ly nước","en":"cups"},"hang":[{"soHinh":6,"nhan":{"vi":"Cam","en":"Orange"}},{"soHinh":4,"nhan":{"vi":"Dứa","en":"Pineapple"}},{"soHinh":5,"nhan":{"vi":"Dưa hấu","en":"Watermelon"}}],"alt":{"vi":"Biểu đồ tranh số ly nước ép giả sử, mỗi hình 4 ly: Cam 6 hình, Dứa 4 hình, Dưa hấu 5 hình.","en":"Sample juice pictograph, each icon = 4 cups: Orange 6, Pineapple 4, Watermelon 5."}}),
        q("ch-kind-tt1", "m3-chance", 3,
          {"vi":"Trong buổi nấu ăn của lớp, hộp bốc thăm chọn món có số thẻ như biểu đồ (giả sử). Nhắm mắt rút 1 thẻ, khả năng rút trúng thẻ món Cá là thế nào?","en":"For class cooking day, a draw box holds recipe cards as shown in the sample chart. Picking 1 card eyes closed, how likely is drawing a Fish card?"},
          {"vi":"Không thể","en":"Impossible"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Hỏi trước xem trong hộp có thẻ món Cá không. Nếu không có thẻ nào thì không phải có thể.","en":"First check if there are any Fish cards in the box. If none exist, it cannot be possible."}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Chắc chắn chỉ dùng khi mọi thẻ trong hộp đều là món Cá. Xem lại ba cột trên biểu đồ.","en":"Certain applies only when every card is Fish. Check the three bars on the chart."}},
            {"vi":"Chưa biết được","en":"Cannot tell","loi":{"vi":"Biểu đồ đã liệt kê đủ mọi thẻ trong hộp. Có thể xác định ngay khả năng rút trúng món Cá.","en":"The chart lists every card in the box, so you can decide the likelihood right away."}}],
          {"vi":"Trong hộp chỉ có thẻ Trứng (6), Rau (4) và Đậu (2), không có thẻ Cá nào nên rút trúng thẻ Cá là không thể.","en":"The box only has Egg (6), Veggie (4), and Tofu (2) cards—zero Fish cards—so drawing Fish is impossible."},
          {"loai":"cot","donVi":{"vi":"thẻ","en":"cards"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"Trứng","en":"Egg"}},{"so":4,"nhan":{"vi":"Rau","en":"Veggie"}},{"so":2,"nhan":{"vi":"Đậu","en":"Tofu"}}],"alt":{"vi":"Biểu đồ cột số thẻ món ăn giả sử, mỗi vạch 2 thẻ: Trứng 6, Rau 4, Đậu 2.","en":"Sample recipe card chart, step 2 cards: Egg 6, Veggie 4, Tofu 2."}}),
        q("ch-kind-tt2", "m3-chance", 1,
          {"vi":"Nhìn biểu đồ tranh số bóng tập trong túi thể dục (giả sử). Nhắm mắt lấy 1 quả, bạn Dũng nói chắc chắn ra bóng cam vì bóng cam nhiều hơn. Dũng sai ở đâu?","en":"Look at the sample gym bag ball pictograph. Picking 1 ball without looking, Dung says it is certain to be orange because there are more orange balls. Where is Dung wrong?"},
          {"vi":"Vẫn còn bóng trắng nên lấy bóng cam chỉ là có thể","en":"White balls remain, so getting orange is only possible"},
          [{"vi":"Phải nói là không thể lấy được bóng trắng vì quá ít","en":"Getting a white ball is impossible because there are so few","loi":{"vi":"Trong túi còn 2 quả bóng trắng nên vẫn có thể bốc trúng bóng trắng, không phải không thể.","en":"There are still 2 white balls in the bag, so picking white is possible, not impossible."}},
            {"vi":"Dũng nói đúng vì 8 quả bóng cam nhiều gấp 4 lần","en":"Dung is right because 8 orange balls is 4 times as many","loi":{"vi":"Nhiều hơn không có nghĩa là chắc chắn; miễn còn màu khác trong túi thì vẫn có thể bốc trúng.","en":"Having more does not make it certain; as long as another colour is inside, it can be picked."}},
            {"vi":"Dũng đếm sai, trong túi chỉ có 4 quả bóng cam","en":"Dung miscounted; the bag only has 4 orange balls","loi":{"vi":"Mỗi hình ứng với 2 quả nên 4 hình đúng là 8 quả bóng cam. Xem lại điều kiện để gọi là chắc chắn.","en":"Each icon equals 2 balls, so 4 icons is indeed 8 orange balls. Check what 'certain' requires."}}],
          {"vi":"Túi có 8 bóng cam và 2 bóng trắng. Vì vẫn còn màu khác trong túi nên lấy được bóng cam chỉ là có thể, không chắc chắn.","en":"The bag has 8 orange and 2 white balls. Because another colour is present, picking orange is only possible, not certain."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quả bóng","en":"balls"},"hang":[{"soHinh":4,"nhan":{"vi":"Bóng cam","en":"Orange"}},{"soHinh":1,"nhan":{"vi":"Bóng trắng","en":"White"}}],"alt":{"vi":"Biểu đồ tranh số bóng giả sử, mỗi hình 2 quả: Bóng cam 4 hình, Bóng trắng 1 hình.","en":"Sample ball pictograph, each icon = 2 balls: Orange 4 icons, White 1 icon."}}),
        q("ch-make-tt1", "m3-chance", 1,
          {"vi":"Trên bàn bếp có giỏ đựng 7 quả chanh xanh và 3 quả tắc vàng, bên cạnh là 1 chiếc rổ trống. Để nhắm mắt lấy từ giỏ chắc chắn ra chanh xanh, cần làm gì?","en":"On a kitchen table, a basket holds 7 green limes and 3 yellow kumquats, next to 1 empty tray. To be certain of picking a lime eyes closed from the basket, what should you do?"},
          {"vi":"Lấy hết cả 3 quả tắc vàng ra khỏi giỏ","en":"Remove all 3 yellow kumquats from the basket"},
          [{"vi":"Lấy ra 2 quả tắc vàng khỏi giỏ","en":"Remove 2 yellow kumquats from the basket","loi":{"vi":"Lấy 2 quả vẫn còn 1 quả tắc vàng trong giỏ nên lấy chanh xanh vẫn chỉ là có thể.","en":"Removing 2 still leaves 1 kumquat inside, so picking a lime stays only possible."}},
            {"vi":"Cho thêm 5 quả chanh xanh nữa vào giỏ","en":"Add 5 more green limes into the basket","loi":{"vi":"Thêm bao nhiêu chanh mà trong giỏ vẫn còn 3 quả tắc vàng thì vẫn chưa chắc chắn.","en":"Adding more limes still leaves 3 kumquats inside, so it is still not certain."}},
            {"vi":"Cất chiếc rổ trống ở bên cạnh giỏ đi","en":"Put away the empty tray next to the basket","loi":{"vi":"Chiếc rổ trống nằm ngoài giỏ không ảnh hưởng đến đồ bên trong. Cần bỏ hết loại quả khác trong giỏ.","en":"The empty tray outside does not change what is inside. Remove the other fruit from the basket."}}],
          {"vi":"Muốn chắc chắn lấy được chanh xanh thì trong giỏ chỉ được có chanh xanh, nên phải lấy hết cả 3 quả tắc vàng ra.","en":"To make picking a lime certain, the basket must contain only limes, so remove all 3 kumquats."}),
        q("ch-make-tt2", "m3-chance", 3,
          {"vi":"Cô thủ thư đặt một hộp kín đựng các thẻ đánh dấu sách lên bàn để bé nhắm mắt rút 1 thẻ. Muốn biết rút trúng thẻ màu xanh lá là chắc chắn, có thể hay không thể, còn thiếu điều gì?","en":"The librarian puts a closed box of bookmarks on the table to draw 1 eyes closed. What is missing to tell if drawing a green bookmark is certain, possible, or impossible?"},
          {"vi":"Có thẻ xanh lá và các màu khác trong hộp hay không","en":"Whether green and other coloured bookmarks are in the box"},
          [{"vi":"Chiều dài mỗi chiếc thẻ đánh dấu sách trong hộp","en":"The length of each bookmark inside the box","loi":{"vi":"Chiều dài thẻ không cho biết trong hộp có những màu nào. Cần biết các màu thẻ bên trong.","en":"Bookmark length does not tell what colours are inside. You need to know the colours in the box."}},
            {"vi":"Tên cuốn sách mà bé định dùng thẻ đánh dấu","en":"The title of the book the student plans to read","loi":{"vi":"Tên cuốn sách không quyết định khả năng bốc trúng màu thẻ. Cần biết hộp có màu gì.","en":"The book title does not affect the draw. You need to know which colours are in the box."}},
            {"vi":"Không thiếu gì, cứ nhắm mắt rút là luôn có thể","en":"Nothing is missing; drawing eyes closed is always possible","loi":{"vi":"Nếu hộp không có thẻ xanh lá thì là không thể, còn toàn xanh lá là chắc chắn. Cần biết màu trong hộp.","en":"With zero green cards it is impossible; with all green it is certain. You need the box contents."}}],
          {"vi":"Muốn xếp vào chắc chắn, có thể hay không thể, cần biết hộp có thẻ màu xanh lá không và còn thẻ màu khác hay không.","en":"To classify as certain, possible, or impossible, you must know if green cards and other colours are in the box."}),
        q("ro-read-tt1", "m3-roman", 0,
          {"vi":"Nhìn bảng mục lục của một cuốn truyện thiếu nhi, số chương ghi bằng số La Mã (giả sử). Bé An muốn mở tới mục Về nhà. Mục Về nhà là chương mấy?","en":"Look at the sample table of contents of a children's book, with chapters in Roman numerals. An wants to open Going Home. Which chapter is it?"},
          {"vi":"Chương 14","en":"Chapter 14"},
          [{"vi":"Chương 16","en":"Chapter 16","loi":{"vi":"Cách này cộng I với V thành 6 rồi cộng 10 thành 16. I đứng trước V phải lấy 5 trừ 1.","en":"This added I and V to get 6, then 10 + 6 = 16. I before V means 5 minus 1."}},
            {"vi":"Chương 9","en":"Chapter 9","loi":{"vi":"9 là số chương của mục Thử thách (IX). Đề hỏi số chương của mục Về nhà.","en":"9 is the Challenge chapter (IX). Check the Going Home row instead."}},
            {"vi":"Chương 15","en":"Chapter 15","loi":{"vi":"15 là XV, còn trong bảng ghi XIV có chữ I đứng trước V nên phải bớt đi 1.","en":"15 is XV, while the table shows XIV where I before V subtracts 1."}}],
          {"vi":"Mục Về nhà ghi XIV: X là 10, IV là 5 − 1 = 4, nên XIV là 10 + 4 = 14 (thử lại: 14 − 4 = 10).","en":"Going Home is XIV: X is 10 and IV is 5 − 1 = 4, so XIV is 10 + 4 = 14 (check: 14 − 4 = 10)."},
          {"loai":"bang","cot":[{"vi":"Tên mục","en":"Section"},{"vi":"Số chương","en":"Chapter"}],"hang":[[{"vi":"Lên đường","en":"Setting Off"},"IV"],[{"vi":"Thử thách","en":"Challenge"},"IX"],[{"vi":"Về nhà","en":"Going Home"},"XIV"],[{"vi":"Kết thúc","en":"Ending"},"XVII"]],"alt":{"vi":"Bảng mục lục giả sử: Lên đường IV, Thử thách IX, Về nhà XIV, Kết thúc XVII.","en":"Sample contents table: Setting Off IV, Challenge IX, Going Home XIV, Ending XVII."}}),
        q("ro-read-tt2", "m3-roman", 2,
          {"vi":"Ở hội thao trường, số thứ tự đội thi lớp 3B là 19. Bạn Quang đổi số 19 sang số La Mã theo sơ đồ như hình. Bạn Quang làm sai ở đâu?","en":"At the school sports day, Class 3B's team number is 19. Quang converts 19 to Roman numerals as shown. Where did Quang go wrong?"},
          {"vi":"Viết số 9 thành XI thay vì IX nên ra 21","en":"Wrote 9 as XI instead of IX, getting 21"},
          [{"vi":"Tách sai số 19, phải tách thành 10 cộng 8","en":"Split 19 wrong; it should be 10 plus 8","loi":{"vi":"19 tách thành 10 + 9 là đúng. Xem lại cách viết số 9 bằng dấu I và X.","en":"Splitting 19 into 10 + 9 is right. Check how 9 is written with I and X."}},
            {"vi":"Bạn Quang viết đúng vì X đứng trước I là trừ","en":"Quang is right because X before I means subtraction","loi":{"vi":"Dấu nhỏ đứng trước dấu lớn mới trừ; còn XI có I đứng sau X nên là 10 + 1 = 11.","en":"Only a smaller symbol before a larger one subtracts; XI is 10 + 1 = 11."}},
            {"vi":"Số 19 không viết được bằng các dấu I, V, X","en":"19 cannot be written using I, V, and X","loi":{"vi":"Các số từ 1 đến 20 đều viết được bằng I, V, X. Đổi lại phần số 9 cho đúng thứ tự dấu.","en":"All numbers 1 to 20 can be written with I, V, X. Fix the symbol order for 9."}}],
          {"vi":"19 gồm 10 (X) và 9 (IX), nên viết đúng là XIX. Quang viết nhầm 9 thành XI (11) nên XXI thành 21.","en":"19 is 10 (X) plus 9 (IX), giving XIX. Quang wrote 9 as XI (11), making XXI equal 21."},
          {"loai":"day","o":[{"vi":"19 = 10 + 9","en":"19 = 10 + 9"},{"vi":"X và XI","en":"X and XI"},{"vi":"XXI","en":"XXI"}],"alt":{"vi":"Sơ đồ 3 bước của Quang: 19 = 10 + 9 → X và XI → XXI.","en":"Quang's 3-step diagram: 19 = 10 + 9 → X and XI → XXI."}}),
        q("ro-clock-tt1", "m3-roman", 2,
          {"vi":"Nhìn đồng hồ chỉ giờ vào lớp vẽ sáng Thứ Bảy. Nếu mặt đồng hồ dùng số La Mã thì lúc đó kim ngắn chỉ số nào?","en":"Look at the clock showing Saturday morning art class time. If the clock used Roman numerals, which numeral would the short hand point to?"},
          {"vi":"IX","en":"IX"},
          [{"vi":"XI","en":"XI","loi":{"vi":"XI là 11 (10 + 1). Số 9 đặt dấu I trước dấu X để lấy 10 trừ 1.","en":"XI is 11 (10 + 1). For 9, place I before X to mean 10 minus 1."}},
            {"vi":"XII","en":"XII","loi":{"vi":"XII (12) là chỗ kim dài đang chỉ. Đề hỏi kim ngắn chỉ giờ.","en":"XII (12) is where the long minute hand points. Check the short hour hand."}},
            {"vi":"IV","en":"IV","loi":{"vi":"IV là 4 giờ (5 − 1). Kim ngắn trên đồng hồ đang chỉ 9 giờ, cần dùng dấu X.","en":"IV is 4 (5 − 1). The short hand points to 9, which uses X."}}],
          {"vi":"Đồng hồ chỉ 9 giờ sáng nên kim ngắn chỉ số 9. Trong số La Mã, 9 viết là IX (10 − 1 = 9).","en":"The clock shows 9:00 AM, so the short hand points to 9, written IX in Roman numerals (10 − 1 = 9)."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Giờ học vẽ (sáng)","en":"Art class (AM)"}}],"alt":{"vi":"Mặt đồng hồ ghi nhãn Giờ học vẽ (sáng): kim ngắn chỉ số 9, kim dài chỉ số 12.","en":"Clock labelled Art class (AM): short hand on 9, long hand on 12."}}),
        q("ro-clock-tt2", "m3-roman", 0,
          {"vi":"Nhìn hai đồng hồ ghi giờ đi và giờ về buổi sáng của chuyến tham quan vườn cây. Nếu dùng số La Mã, kim ngắn lúc về chỉ số nào và chuyến đi dài mấy giờ?","en":"Look at the morning leave and return clocks for a garden visit. In Roman numerals, what does the short hand point to at return, and how long was the trip?"},
          {"vi":"Số XI, kéo dài 3 giờ","en":"XI, lasting 3 hours"},
          [{"vi":"Số IX, kéo dài 3 giờ","en":"IX, lasting 3 hours","loi":{"vi":"Thời gian 3 giờ là đúng, nhưng IX là 9 giờ. Lúc về là 11 giờ, đặt I sau X.","en":"3 hours is right, but IX is 9. Return time is 11, which puts I after X."}},
            {"vi":"Số XI, kéo dài 4 giờ","en":"XI, lasting 4 hours","loi":{"vi":"Số XI (11 giờ) đúng, nhưng đã đếm luôn cả hai mốc 8, 9, 10, 11 thành 4 giờ. Lấy 11 trừ 8.","en":"XI (11 o'clock) is right, but counting both endpoints 8, 9, 10, 11 gave 4 hours. Subtract 11 − 8."}},
            {"vi":"Số VIII, kéo dài 3 giờ","en":"VIII, lasting 3 hours","loi":{"vi":"VIII (8 giờ) là giờ lúc đi ở đồng hồ đầu. Đề hỏi kim ngắn ở đồng hồ Lúc về.","en":"VIII (8 o'clock) is the leave time on the first clock. Check the Return clock."}}],
          {"vi":"Lúc đi là 8 giờ, lúc về là 11 giờ (số La Mã là XI). Chuyến đi kéo dài 11 − 8 = 3 giờ (thử lại: 3 + 8 = 11).","en":"Leave at 8:00, return at 11:00 (XI in Roman numerals). Duration: 11 − 8 = 3 hours (check: 3 + 8 = 11)."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":0,"nhan":{"vi":"Lúc đi (sáng)","en":"Leave (AM)"}},{"gio":11,"phut":0,"nhan":{"vi":"Lúc về (sáng)","en":"Return (AM)"}}],"alt":{"vi":"Hai mặt đồng hồ buổi sáng: Lúc đi chỉ 8 giờ đúng, Lúc về chỉ 11 giờ đúng.","en":"Two morning clocks: Leave shows 8:00, Return shows 11:00."}})
      ]
    },
    {
      id: "toan3-ud-hinh", title: {"vi":"Toán 3 · Hình học trong đời thực","en":"Maths 3 · Shapes in real life"}, goal: GOAL,
      levels: [
        lv("sm-tools", "Dùng thước, ê ke, compa", "Using a ruler, set square and compass"),
        lv("sm-circle", "Tâm, bán kính, đường kính", "Centre, radius and diameter"),
        lv("sm-compose", "Ghép hình trên lưới", "Building shapes on a grid"),
        lv("sy-axis", "Đường đối xứng của một hình", "Lines of symmetry of a shape"),
        lv("sy-solid", "Khối lập phương, khối hộp, khối trụ, khối cầu", "Cubes, cuboids, cylinders and spheres"),
        lv("as-angle", "Góc vuông, góc không vuông và kiểm góc bằng ê ke", "Right angles, other angles and checking with a set square"),
        lv("as-shape", "Đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông", "Corners, sides and angles of triangles, quadrilaterals, rectangles and squares"),
        lv("mp-between", "Ba điểm thẳng hàng, điểm ở giữa hai điểm", "Collinear points and a point between two points"),
        lv("mp-mid", "Tìm trung điểm bằng đo và gấp", "Finding a midpoint by measuring and folding")
      ],
      questions: [
        q("sm-tools-tt1", "m3-shapes-make", 3,
          {"vi":"Nhìn thước đo cây cọ vẽ thủ công như hình. Bạn My nhìn đầu cọ chạm vạch 9 cm rồi ghi cây cọ dài 9 cm. Bạn My làm sai ở đâu?","en":"Look at the craft paintbrush on the ruler. My sees the tip at 9 cm and writes 9 cm long. Where did My go wrong?"},
          {"vi":"Quên trừ 2 cm ở đầu thước, độ dài đúng là 7 cm","en":"Forgot to subtract the 2 cm start; true length is 7 cm"},
          [{"vi":"Phải cộng thêm 2 cm nên cây cọ dài 11 cm","en":"Should add 2 cm so the brush is 11 cm long","loi":{"vi":"Cây cọ nằm giữa vạch 2 và vạch 9 thì phải ngắn hơn 9 cm. Lấy vạch cuối trừ vạch đầu.","en":"Between 2 cm and 9 cm, the brush is shorter than 9 cm. Subtract the start from the end."}},
            {"vi":"Bạn My đo đúng vì đầu cọ chỉ đúng vạch 9 cm","en":"My is right because the tip lands right on 9 cm","loi":{"vi":"Chỉ đọc trực tiếp vạch cuối khi đầu kia đặt ở vạch 0. Ở đây đuôi cọ đặt tại vạch 2 cm.","en":"Read the end mark directly only when starting at 0. Here the handle starts at 2 cm."}},
            {"vi":"My đặt ngược thước nên cây cọ dài đúng 2 cm","en":"My flipped the ruler so the brush is only 2 cm long","loi":{"vi":"Vạch 2 cm chỉ là chỗ bắt đầu đặt cọ, không phải chiều dài cây cọ. Tính khoảng từ 2 đến 9.","en":"2 cm is only where the brush starts, not its length. Find the span from 2 to 9."}}],
          {"vi":"Cây cọ đặt từ vạch 2 cm đến vạch 9 cm nên độ dài thật là 9 − 2 = 7 cm (thử lại: 7 + 2 = 9).","en":"The brush runs from 2 cm to 9 cm, so its true length is 9 − 2 = 7 cm (check: 7 + 2 = 9)."},
          {"loai":"thuoc","dai":12,"tu":2,"den":9,"nhan":{"vi":"Cây cọ vẽ","en":"Paintbrush"},"alt":{"vi":"Thước cm dài 12 cm, cây cọ vẽ đặt từ vạch 2 cm đến vạch 9 cm.","en":"A 12 cm ruler with a paintbrush placed from the 2 cm mark to the 9 cm mark."}}),
        q("sm-tools-tt2", "m3-shapes-make", 1,
          {"vi":"Bác thợ mộc muốn cắt một tấm ván hình chữ nhật dài 45 cm, rộng 20 cm và đã có sẵn thước có vạch cm cùng bút chì. Để kiểm tra 4 góc thật vuông, bác còn thiếu dụng cụ gì?","en":"A carpenter wants to cut a 45 cm by 20 cm rectangular board and already has a cm ruler and pencil. What tool is missing to check that all 4 corners are right angles?"},
          {"vi":"Chiếc ê ke để kiểm tra góc vuông","en":"A set square to check right angles"},
          [{"vi":"Chiếc compa để vẽ đường tròn quanh tấm ván","en":"A compass to draw circles around the board","loi":{"vi":"Compa dùng để vẽ đường tròn, không dùng để kiểm tra góc vuông của tấm ván hình chữ nhật.","en":"A compass draws circles, not right angles. Think of the triangle-shaped tool for right angles."}},
            {"vi":"Không thiếu gì, chỉ cần thước cm là đo được góc vuông","en":"Nothing missing; a cm ruler alone checks right angles","loi":{"vi":"Thước cm chỉ đo độ dài cạnh, không áp vào đỉnh để kiểm tra góc có vuông không.","en":"A ruler measures side length, not whether a corner is a right angle."}},
            {"vi":"Thêm một cây thước thẳng nữa cùng loại","en":"One more straight ruler of the same kind","loi":{"vi":"Hai thước thẳng rời nhau vẫn không tạo sẵn góc vuông chuẩn để áp kiểm tra.","en":"Two separate straight rulers do not form a fixed right angle for checking corners."}}],
          {"vi":"Thước thẳng đo độ dài 45 cm và 20 cm, còn muốn vẽ và kiểm tra 4 góc vuông chính xác thì bác cần thêm chiếc ê ke.","en":"The ruler measures 45 cm and 20 cm, while a set square is needed to draw and check all 4 right angles."}),
        q("sm-circle-tt1", "m3-shapes-make", 1,
          {"vi":"Đo đường kính nắp lọ gia vị bằng thước như hình. Muốn vẽ lại đường tròn bằng đúng mặt nắp lọ đó, cần mở compa rộng bao nhiêu xăng-ti-mét?","en":"The diameter of a spice jar lid is measured on the ruler. To draw a circle matching this lid, how wide should you open the compass?"},
          {"vi":"4 cm","en":"4 cm"},
          [{"vi":"8 cm","en":"8 cm","loi":{"vi":"8 cm là đường kính nắp lọ. Độ mở compa bằng bán kính, tức một nửa đường kính.","en":"8 cm is the diameter. The compass opening equals the radius, which is half the diameter."}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Cách này nhân đôi đường kính (8 × 2 = 16) thay vì chia đôi để tìm bán kính.","en":"This doubled the diameter (8 × 2 = 16) instead of dividing by 2 to find the radius."}},
            {"vi":"6 cm","en":"6 cm","loi":{"vi":"Cách này lấy 8 trừ 2 thay vì chia 2. Bán kính luôn bằng đường kính chia 2.","en":"This subtracted 2 from 8 instead of dividing by 2. Always divide diameter by 2."}}],
          {"vi":"Nắp lọ đặt từ vạch 0 đến 8 cm nên đường kính dài 8 cm. Độ mở compa là bán kính: 8 : 2 = 4 cm (thử lại: 4 × 2 = 8).","en":"The lid spans 0 to 8 cm, so its diameter is 8 cm. The compass radius is 8 ÷ 2 = 4 cm (check: 4 × 2 = 8)."},
          {"loai":"thuoc","dai":10,"tu":0,"den":8,"nhan":{"vi":"Đường kính nắp","en":"Lid diameter"},"alt":{"vi":"Thước cm dài 10 cm đo đường kính nắp lọ từ vạch 0 cm đến vạch 8 cm.","en":"A 10 cm ruler measuring the lid diameter from 0 cm to 8 cm."}}),
        q("sm-circle-tt2", "m3-shapes-make", 3,
          {"vi":"Trong góc thủ công, bánh xe đồ chơi nhỏ có bán kính 4 cm, còn bánh xe lớn có bán kính 7 cm. Đường kính bánh xe lớn dài hơn đường kính bánh xe nhỏ mấy xăng-ti-mét?","en":"In craft class, a small toy wheel has radius 4 cm and a large wheel has radius 7 cm. How many cm longer is the large wheel's diameter than the small wheel's?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"Số này mới là hiệu hai bán kính (7 − 4 = 3). Đề hỏi hiệu hai đường kính, cần nhân đôi trước.","en":"That is only the difference of radii (7 − 4 = 3). Double each radius to get diameters first."}},
            {"vi":"22 cm","en":"22 cm","loi":{"vi":"Cách này đã cộng hai đường kính (14 + 8 = 22) thay vì lấy đường kính lớn trừ đường kính nhỏ.","en":"This added both diameters (14 + 8 = 22) instead of subtracting to find how much longer."}},
            {"vi":"14 cm","en":"14 cm","loi":{"vi":"14 cm mới là đường kính của bánh xe lớn (7 × 2). Cần trừ đi đường kính bánh xe nhỏ nữa.","en":"14 cm is only the large wheel's diameter (7 × 2). Subtract the small wheel's diameter too."}}],
          {"vi":"Đường kính bánh lớn: 7 × 2 = 14 cm; bánh nhỏ: 4 × 2 = 8 cm. Đường kính bánh lớn dài hơn 14 − 8 = 6 cm (thử lại: 6 + 8 = 14).","en":"Large diameter: 7 × 2 = 14 cm; small: 4 × 2 = 8 cm. Difference: 14 − 8 = 6 cm (check: 6 + 8 = 14)."}),
        q("sm-compose-tt1", "m3-shapes-make", 0,
          {"vi":"Bé cắt miếng bìa trang trí trên lưới ô vuông 1 cm² như hình, trong đó mỗi tam giác bằng nửa ô vuông. Miếng bìa rộng bằng bao nhiêu ô vuông?","en":"A craft cutout is shown on a 1 cm² grid, where each triangle is half a square. How many full squares does the cutout cover?"},
          {"vi":"13 ô vuông","en":"13 squares"},
          [{"vi":"14 ô vuông","en":"14 squares","loi":{"vi":"Cách này đếm mỗi tam giác nửa ô thành 1 ô kín (12 + 2 = 14). Hai nửa ô mới ghép thành 1 ô.","en":"This counted each half-square triangle as a full square (12 + 2 = 14). Two halves make 1 full square."}},
            {"vi":"12 ô vuông","en":"12 squares","loi":{"vi":"Số này mới đếm 12 ô kín ở giữa mà quên ghép thêm 2 tam giác nửa ô ở hai bên.","en":"That counted only the 12 full squares and forgot to pair the 2 half-squares on the sides."}},
            {"vi":"10 ô vuông","en":"10 squares","loi":{"vi":"Cách này lấy 12 ô kín trừ đi 2 nửa ô thay vì ghép 2 nửa ô thành 1 ô rồi cộng thêm.","en":"This subtracted 2 from 12 instead of combining the 2 halves into 1 square and adding."}}],
          {"vi":"Hình có 12 ô kín (3 hàng × 4 ô) và 2 nửa ô. Ghép 2 nửa ô được 2 : 2 = 1 ô, tổng cộng 12 + 1 = 13 ô vuông.","en":"There are 12 full squares (3 × 4) plus 2 halves. Two halves make 1 full square, totalling 12 + 1 = 13 squares."},
          {"loai":"luoi","dong":[".####.","n####n",".####."],"alt":{"vi":"Lưới 3 hàng 6 cột gồm 12 ô kín ở giữa và 2 nửa ô ở hai đầu hàng giữa.","en":"A 3-by-6 grid with 12 full squares in the centre and 2 half-squares at the middle row's ends."}}),
        q("sm-compose-tt2", "m3-shapes-make", 2,
          {"vi":"Tấm bìa xanh trên lưới ô vuông 1 cm² như hình, bên cạnh có tấm bìa vàng dài 5 cm. Cắt đôi tấm bìa xanh theo đường dọc chính giữa. Mỗi mảnh xanh dài, rộng mấy xăng-ti-mét?","en":"A green card is drawn on a 1 cm² grid as shown, next to a yellow card 5 cm long. Cut the green card in half along its vertical middle line. How long and wide is each green piece?"},
          {"vi":"Dài 3 cm, rộng 2 cm","en":"3 cm long, 2 cm wide"},
          [{"vi":"Dài 6 cm, rộng 1 cm","en":"6 cm long, 1 cm wide","loi":{"vi":"Kết quả này là cắt theo đường ngang chia đôi chiều rộng. Đề yêu cầu cắt theo đường dọc chia đôi chiều dài.","en":"That comes from cutting horizontally across the width. Cutting vertically halves the length instead."}},
            {"vi":"Dài 3 cm, rộng 1 cm","en":"3 cm long, 1 cm wide","loi":{"vi":"Cắt một nhát dọc chỉ chia đôi chiều dài (6 : 2 = 3), còn chiều rộng 2 cm vẫn giữ nguyên.","en":"One vertical cut only halves the length (6 ÷ 2 = 3); the 2 cm width stays the same."}},
            {"vi":"Dài 5 cm, rộng 2 cm","en":"5 cm long, 2 cm wide","loi":{"vi":"Số 5 cm là của tấm bìa vàng không dùng tới. Đếm lại số ô chiều dài tấm bìa xanh rồi chia đôi.","en":"5 cm belongs to the unused yellow card. Recount the green card's length and divide by 2."}}],
          {"vi":"Tấm bìa xanh dài 6 cm, rộng 2 cm. Cắt dọc chính giữa chia đôi chiều dài thành 6 : 2 = 3 cm, chiều rộng giữ nguyên 2 cm.","en":"The green card is 6 cm by 2 cm. A vertical middle cut halves length to 6 ÷ 2 = 3 cm, keeping width 2 cm."},
          {"loai":"luoi","dong":["######","######"],"alt":{"vi":"Lưới ô vuông 1 cm² vẽ tấm bìa xanh hình chữ nhật gồm 2 hàng, mỗi hàng 6 ô kín.","en":"A 1 cm² grid showing a green rectangle of 2 rows by 6 full squares."}}),
        q("sy-axis-tt1", "m3-symmetry", 2,
          {"vi":"Bé tô màu nửa bên trái của một mẫu hình đối xứng qua đường kẻ dọc chính giữa lưới ô vuông như hình. Khi tô nốt nửa bên phải cho đối xứng, cả hình có mấy ô vuông?","en":"The left half of a figure symmetric across the vertical centre line is shaded on the grid. When the right half is shaded to match, how many squares are shaded in all?"},
          {"vi":"16 ô vuông","en":"16 squares"},
          [{"vi":"8 ô vuông","en":"8 squares","loi":{"vi":"8 ô mới là phần nửa bên trái đã tô sẵn. Cần tính cả hai nửa đối xứng bằng nhau.","en":"8 squares is only the shaded left half. Include both equal symmetric halves."}},
            {"vi":"10 ô vuông","en":"10 squares","loi":{"vi":"Cách này lấy 8 cộng 2 thay vì nhân 2. Hai nửa đối xứng có số ô bằng nhau nên phải gấp đôi.","en":"This added 2 to 8 instead of multiplying by 2. Symmetric halves are equal, so double 8."}},
            {"vi":"14 ô vuông","en":"14 squares","loi":{"vi":"Số này ra do đếm thiếu 1 ô ở nửa trái thành 7 ô rồi nhân 2. Đếm kĩ lại từng hàng nửa trái.","en":"That came from counting 7 squares on the left (missing 1) and doubling. Recount each row."}}],
          {"vi":"Nửa trái có 1 + 2 + 3 + 2 = 8 ô vuông. Nửa phải đối xứng cũng có 8 ô, nên cả hình có 8 × 2 = 16 ô (thử lại: 16 : 2 = 8).","en":"The left half has 1 + 2 + 3 + 2 = 8 squares. The matching right half also has 8, totalling 8 × 2 = 16 squares (check: 16 ÷ 2 = 8)."},
          {"loai":"luoi","dong":["..#...",".##...","###...",".##..."],"alt":{"vi":"Lưới 4 hàng 6 cột chỉ tô nửa trái (3 cột đầu): hàng 1 có 1 ô, hàng 2 có 2 ô, hàng 3 có 3 ô, hàng 4 có 2 ô sát trục dọc giữa.","en":"A 4-by-6 grid shaded only on the left 3 columns: row 1 has 1 square, row 2 has 2, row 3 has 3, row 4 has 2 against the centre line."}}),
        q("sy-axis-tt2", "m3-symmetry", 0,
          {"vi":"Cô giáo phát tấm bìa hình chữ nhật dài 10 cm, rộng 6 cm. Bạn Tùng nói tấm bìa có 4 đường đối xứng giống hình vuông vì có 4 góc vuông. Bạn Tùng sai ở đâu?","en":"The teacher hands out a 10 cm by 6 cm rectangular card. Tung says it has 4 lines of symmetry like a square because it has 4 right angles. Where is Tung wrong?"},
          {"vi":"Hình chữ nhật chỉ có 2 đường đối xứng, gấp chéo bị lệch","en":"A rectangle has only 2 lines; diagonal folds do not match"},
          [{"vi":"Hình chữ nhật không có đường đối xứng nào cả","en":"A rectangle has no lines of symmetry at all","loi":{"vi":"Gấp đôi hình chữ nhật theo chiều ngang hoặc chiều dọc vẫn đè khít, nên không thể là không có đường nào.","en":"Folding a rectangle in half horizontally or vertically still matches, so it cannot have none."}},
            {"vi":"Bạn Tùng đúng vì hình chữ nhật dài hơn hình vuông","en":"Tung is right because the rectangle is longer than a square","loi":{"vi":"Số đường đối xứng không phụ thuộc hình to hay dài, mà do gấp hai nửa có đè khít hay không.","en":"Symmetry lines do not depend on size; fold along a diagonal and the corners stick out."}},
            {"vi":"Hình chữ nhật có 3 đường đối xứng, tính cả một đường chéo","en":"A rectangle has 3 lines of symmetry, counting one diagonal","loi":{"vi":"Thử gấp theo hai đường qua giữa cạnh (khít) và hai đường chéo (lệch), đếm số đường khít.","en":"Try folding across the two midlines (match) and two diagonals (mismatch) to count."}}],
          {"vi":"Hình chữ nhật dài 10 cm, rộng 6 cm có chiều dài khác chiều rộng nên gấp chéo bị lệch. Nó chỉ có 2 đường đối xứng qua giữa các cạnh.","en":"Because length (10 cm) differs from width (6 cm), diagonal folds do not align. A rectangle has only 2 lines of symmetry."}),
        q("sy-solid-tt1", "m3-symmetry", 3,
          {"vi":"Trên kệ bếp có 1 hộp bánh dạng khối hộp chữ nhật (cao 20 cm) và 1 hộp trà dạng khối lập phương (cạnh 10 cm). Tổng số mặt của cả hai chiếc hộp là bao nhiêu?","en":"On a kitchen shelf sit 1 rectangular prism biscuit box (20 cm tall) and 1 cube tea box (10 cm side). How many faces do both boxes have altogether?"},
          {"vi":"12 mặt","en":"12 faces"},
          [{"vi":"8 mặt","en":"8 faces","loi":{"vi":"Cách này tính mỗi hộp chỉ có 4 mặt (4 + 4 = 8), quên đếm mặt đáy trên và mặt đáy dưới.","en":"This counted only 4 faces per box (4 + 4 = 8), forgetting the top and bottom faces."}},
            {"vi":"16 mặt","en":"16 faces","loi":{"vi":"16 là tổng số đỉnh của hai khối (8 + 8 = 16). Đề hỏi số mặt, không phải số đỉnh.","en":"16 is the total number of vertices (8 + 8 = 16). Count faces, not vertices."}},
            {"vi":"24 mặt","en":"24 faces","loi":{"vi":"24 là tổng số cạnh của hai khối (12 + 12 = 24). Nhớ phân biệt mặt, cạnh và đỉnh.","en":"24 is the total number of edges (12 + 12 = 24). Distinguish faces from edges."}}],
          {"vi":"Khối hộp chữ nhật và khối lập phương đều có 6 mặt (không phụ thuộc kích thước 20 cm hay 10 cm). Tổng số mặt là 6 + 6 = 12 mặt.","en":"Both a rectangular prism and a cube have 6 faces (sizes 20 cm and 10 cm do not change this). Total: 6 + 6 = 12 faces."}),
        q("sy-solid-tt2", "m3-symmetry", 1,
          {"vi":"Trong giờ thể dục, bé cần xếp chồng 3 vật: một thùng giấy khối hộp chữ nhật, một lon nước khối trụ và một quả bóng rổ khối cầu cho khỏi đổ. Nên đặt quả bóng ở đâu?","en":"In PE class, you stack 3 items: a rectangular box, a cylindrical can, and a spherical basketball so it will not topple. Where should the basketball go?"},
          {"vi":"Trên cùng vì khối cầu chỉ có mặt cong, dễ lăn","en":"On top because a sphere has only a curved surface"},
          [{"vi":"Dưới cùng vì quả bóng rổ to và nặng nhất","en":"At the bottom because the basketball is biggest and heaviest","loi":{"vi":"Khối cầu không có mặt phẳng nên đặt dưới cùng sẽ lăn ngay, không đỡ được vật khác ở trên.","en":"A sphere has no flat face, so placing it at the bottom makes the whole stack roll."}},
            {"vi":"Ở giữa thùng giấy và lon nước cho cân bằng","en":"Between the box and the can for balance","loi":{"vi":"Đặt quả bóng ở giữa thì lon nước ở trên không có mặt phẳng để đứng vững.","en":"If the ball is in the middle, the can on top has no flat surface to rest on."}},
            {"vi":"Đặt ở vị trí nào cũng được vì cả ba đều xếp vững","en":"Anywhere works because all three shapes stack steadily","loi":{"vi":"Chỉ khối có mặt phẳng mới đỡ được vật khác. Khối cầu chỉ có mặt cong nên không đỡ được.","en":"Only solids with flat faces can support others. A sphere has only a curved surface."}}],
          {"vi":"Thùng giấy và lon nước dựng đứng có mặt phẳng để xếp đỡ nhau; quả bóng khối cầu chỉ có mặt cong, dễ lăn nên phải đặt trên cùng.","en":"The box and upright can have flat faces to support weight; the spherical ball has only a curved surface, so it must go on top."}),
        q("as-angle-tt1", "m3-angles-shapes", 1,
          {"vi":"Nhìn hai chiếc đồng hồ treo trong phòng học buổi sáng. Ở đồng hồ nào, kim ngắn và kim dài tạo thành góc vuông?","en":"Look at the two classroom clocks in the morning. On which clock do the short and long hands form a right angle?"},
          {"vi":"Đồng hồ A (lúc 3 giờ đúng)","en":"Clock A (at 3:00)"},
          [{"vi":"Đồng hồ B (lúc 2 giờ đúng)","en":"Clock B (at 2:00)","loi":{"vi":"Lúc 2 giờ đúng, hai kim mở hẹp hơn góc vuông của ê ke nên là góc không vuông.","en":"At 2:00, the hands open narrower than a set square's right angle."}},
            {"vi":"Cả hai đồng hồ đều tạo thành góc vuông","en":"Both clocks form a right angle","loi":{"vi":"Chỉ một trong hai đồng hồ có hai kim khít đúng hai cạnh góc vuông của ê ke.","en":"Only one clock has its hands matching both right-angle sides of a set square."}},
            {"vi":"Không đồng hồ nào tạo thành góc vuông","en":"Neither clock forms a right angle","loi":{"vi":"Thử đặt đỉnh góc vuông ê ke vào tâm đồng hồ lúc 3 giờ đúng xem hai kim có khít không.","en":"Place a set square's right-angle corner at the centre of the 3:00 clock to check."}}],
          {"vi":"Lúc 3 giờ đúng (Đồng hồ A), kim ngắn chỉ ngang số 3 và kim dài chỉ thẳng đứng số 12, tạo thành đúng góc vuông.","en":"At 3:00 (Clock A), the short hand points right to 3 and the long hand points straight up to 12, forming a right angle."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":0,"nhan":{"vi":"Đồng hồ A (sáng)","en":"Clock A (AM)"}},{"gio":2,"phut":0,"nhan":{"vi":"Đồng hồ B (sáng)","en":"Clock B (AM)"}}],"alt":{"vi":"Hai mặt đồng hồ buổi sáng: Đồng hồ A chỉ 3 giờ đúng, Đồng hồ B chỉ 2 giờ đúng.","en":"Two morning clocks: Clock A shows 3:00, Clock B shows 2:00."}}),
        q("as-angle-tt2", "m3-angles-shapes", 3,
          {"vi":"Bạn Nga dùng ê ke kiểm tra một góc của mảnh bìa tam giác. Nga đặt cạnh ê ke trùng một cạnh góc nhưng đỉnh ê ke lệch ra ngoài đỉnh góc rồi bảo góc không vuông. Nga sai ở đâu?","en":"Nga checks a triangle card's corner with a set square. She lines up one edge, but puts the set square's vertex outside the corner and says it is not a right angle. Where is Nga wrong?"},
          {"vi":"Đặt đỉnh góc vuông ê ke không trùng đỉnh góc cần đo","en":"Did not align the set square's vertex with the corner"},
          [{"vi":"Hình tam giác không bao giờ có góc vuông nào cả","en":"A triangle can never have a right angle","loi":{"vi":"Hình tam giác vẫn có thể có 1 góc vuông (như chính chiếc ê ke). Xem lại cách Nga đặt ê ke.","en":"A triangle can have a right angle (just like a set square itself). Check how Nga placed it."}},
            {"vi":"Bạn Nga làm đúng vì chỉ cần một cạnh trùng nhau","en":"Nga is right because aligning one side is enough","loi":{"vi":"Muốn kiểm tra góc vuông phải đặt đỉnh góc vuông ê ke trùng đúng đỉnh góc và trùng một cạnh.","en":"To check a right angle, both the vertex and one side of the set square must align."}},
            {"vi":"Nga phải dùng compa thay cho ê ke để kiểm tra góc","en":"Nga should use a compass instead of a set square","loi":{"vi":"Compa dùng để vẽ đường tròn; dùng ê ke kiểm tra góc vuông là đúng, chỉ cần đặt đúng đỉnh.","en":"A compass draws circles; a set square is the right tool when placed on the vertex."}}],
          {"vi":"Khi kiểm tra góc vuông, đỉnh góc vuông của ê ke phải đặt trùng đúng đỉnh góc cần đo thì mới so được cạnh còn lại.","en":"When checking a right angle, the set square's right-angle vertex must sit exactly on the angle's vertex."}),
        q("as-shape-tt1", "m3-angles-shapes", 0,
          {"vi":"Nhìn tấm thiệp hình chữ nhật vẽ trên lưới ô vuông 1 cm² như hình. Muốn cắt bớt chiều dài để phần còn lại thành hình vuông lớn nhất có thể, cần cắt bớt mấy xăng-ti-mét?","en":"Look at the rectangular greeting card on the 1 cm² grid. To trim the length so the remaining part is the largest possible square, how many cm must be cut off?"},
          {"vi":"2 cm","en":"2 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"3 cm là chiều rộng của tấm thiệp (cạnh hình vuông mới). Lấy chiều dài trừ chiều rộng để tìm phần cắt.","en":"3 cm is the width (the new square's side). Subtract width from length to find the cut."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"5 cm là toàn bộ chiều dài ban đầu của tấm thiệp. Chỉ cắt bớt phần dài hơn chiều rộng.","en":"5 cm is the entire starting length. Trim only the extra part beyond the width."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Cách này cộng chiều dài với chiều rộng (5 + 3 = 8) thay vì trừ để tìm phần thừa.","en":"This added length and width (5 + 3 = 8) instead of subtracting to find the extra part."}}],
          {"vi":"Tấm thiệp dài 5 cm, rộng 3 cm. Hình vuông lớn nhất có cạnh bằng chiều rộng 3 cm, nên cần cắt bớt 5 − 3 = 2 cm (thử lại: 2 + 3 = 5).","en":"The card is 5 cm by 3 cm. The largest square has side 3 cm, so cut off 5 − 3 = 2 cm (check: 2 + 3 = 5)."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Lưới ô vuông 1 cm² vẽ tấm thiệp hình chữ nhật kín gồm 3 hàng, mỗi hàng 5 ô.","en":"A 1 cm² grid showing a solid rectangular card of 3 rows by 5 squares."}}),
        q("as-shape-tt2", "m3-angles-shapes", 2,
          {"vi":"Bác thợ may cắt một miếng vải hình tứ giác và dùng ê ke kiểm tra thấy cả 4 góc đều là góc vuông. Để biết chắc miếng vải là hình vuông hay hình chữ nhật dài, còn thiếu điều gì?","en":"A tailor cuts a quadrilateral cloth and checks with a set square that all 4 corners are right angles. What is missing to tell if it is a square or a long rectangle?"},
          {"vi":"Độ dài các cạnh để xem 4 cạnh có bằng nhau không","en":"The side lengths to see if all 4 sides are equal"},
          [{"vi":"Số đỉnh của miếng vải hình tứ giác đó","en":"The number of vertices on that quadrilateral cloth","loi":{"vi":"Cả hình vuông và hình chữ nhật đều là tứ giác có 4 đỉnh, nên số đỉnh không giúp phân biệt.","en":"Both squares and rectangles have 4 vertices, so vertex count cannot tell them apart."}},
            {"vi":"Không thiếu gì, cứ có 4 góc vuông là chắc chắn hình vuông","en":"Nothing missing; 4 right angles always means a square","loi":{"vi":"Hình chữ nhật cũng có đủ 4 góc vuông. Cần đo thêm cạnh để biết 4 cạnh có bằng nhau không.","en":"Rectangles also have 4 right angles. Measure the sides to see if all 4 match."}},
            {"vi":"Màu sắc và độ dày của miếng vải bác thợ may cắt","en":"The colour and thickness of the tailor's cloth","loi":{"vi":"Màu sắc hay độ dày không quyết định hình dạng. Cần kiểm tra độ dài 4 cạnh miếng vải.","en":"Colour and thickness do not define the shape. Compare the lengths of the 4 sides."}}],
          {"vi":"Cả hình vuông và hình chữ nhật đều có 4 góc vuông; cần đo thêm độ dài cạnh để xem 4 cạnh bằng nhau (hình vuông) hay 2 dài 2 ngắn (hình chữ nhật).","en":"Both shapes have 4 right angles; you must measure the sides to see if all 4 are equal (square) or two long and two short (rectangle)."}),
        q("mp-between-tt1", "m3-midpoint", 2,
          {"vi":"Nhìn sơ đồ ba cột đèn thẳng hàng A, B, C dọc lối đi công viên (giả sử), điểm B nằm giữa A và C. Từ A đến C dài mấy mét và B có phải trung điểm không?","en":"Look at the sample straight path of lamp posts A, B, and C, with B between A and C. How far is A to C, and is B the midpoint?"},
          {"vi":"Dài 42 m, B không phải trung điểm","en":"42 m long, B is not the midpoint"},
          [{"vi":"Dài 42 m, B là trung điểm","en":"42 m long, B is the midpoint","loi":{"vi":"Tổng độ dài 42 m là đúng, nhưng xem hai đoạn AB (18 m) và BC (24 m) có bằng nhau không.","en":"The total 42 m is right, but check whether AB (18 m) and BC (24 m) are equal."}},
            {"vi":"Dài 6 m, B không phải trung điểm","en":"6 m long, B is not the midpoint","loi":{"vi":"Cách này trừ 24 − 18 = 6 thay vì cộng hai chặng để tìm cả quãng đường từ A đến C.","en":"This subtracted 24 − 18 = 6 instead of adding both segments from A to C."}},
            {"vi":"Dài 36 m, B là trung điểm","en":"36 m long, B is the midpoint","loi":{"vi":"Cách này nhân đôi chặng đầu (18 × 2 = 36), quên đọc chặng sau là 24 m.","en":"This doubled the first segment (18 × 2 = 36) and ignored that the second is 24 m."}}],
          {"vi":"Cả quãng đường dài 18 + 24 = 42 m (thử lại: 42 − 24 = 18). Vì 18 m khác 24 m nên B ở giữa nhưng không phải trung điểm.","en":"Total length is 18 + 24 = 42 m (check: 42 − 24 = 18). Since 18 m does not equal 24 m, B is between but not the midpoint."},
          {"loai":"duong","duong":[{"ten":{"vi":"Hàng đèn A–B–C","en":"Path A–B–C"},"chang":[{"vi":"18 m","en":"18 m"},{"vi":"24 m","en":"24 m"}]}],"alt":{"vi":"Sơ đồ đường thẳng A–B–C giả sử gồm chặng AB dài 18 m và chặng BC dài 24 m.","en":"Sample straight path A–B–C with segment AB of 18 m and segment BC of 24 m."}}),
        q("mp-between-tt2", "m3-midpoint", 0,
          {"vi":"Trên sân trường có ba cột cờ Đỏ, Vàng, Xanh. Cột Vàng đứng khoảng giữa Đỏ và Xanh nhưng tiến hẳn về phía trước hàng. Bạn Phong bảo ba cột thẳng hàng. Phong sai ở đâu?","en":"On a schoolyard, Yellow flag stands between Red and Blue, but stepped forward out of line. Phong says all three flags are in a straight line. Where is Phong wrong?"},
          {"vi":"Cột Vàng đứng lệch khỏi đường thẳng nối Đỏ và Xanh","en":"Yellow flag stands off the straight line joining Red and Blue"},
          [{"vi":"Cột Vàng phải đứng cách đều hai cột kia mới thẳng hàng","en":"Yellow must be equally far from both to be in a straight line","loi":{"vi":"Thẳng hàng chỉ cần cùng nằm trên một đường thẳng, không bắt buộc phải cách đều hai đầu.","en":"Being in a straight line only requires lying on the same line, not equal distances."}},
            {"vi":"Bạn Phong đúng vì cột Vàng đang nằm khoảng giữa hai cột","en":"Phong is right because Yellow is roughly between the two","loi":{"vi":"Căng dây nối cột Đỏ và cột Xanh sẽ thấy cột Vàng không chạm dây, nên không thẳng hàng.","en":"A string stretched from Red to Blue would miss Yellow, so they are not collinear."}},
            {"vi":"Ba cột cờ màu khác nhau nên không thể thẳng hàng được","en":"Three different coloured flags cannot be in a straight line","loi":{"vi":"Màu sắc không liên quan đến việc thẳng hàng; quan trọng là vị trí cùng nằm trên một đường thẳng.","en":"Colour has nothing to do with alignment; only lying on one straight line matters."}}],
          {"vi":"Ba điểm thẳng hàng phải cùng nằm trên một đường thẳng. Cột Vàng đứng lệch ra phía trước nên ba cột không thẳng hàng.","en":"Three collinear points must lie on one straight line. Because Yellow stands forward out of line, they are not in a straight line."}),
        q("mp-mid-tt1", "m3-midpoint", 3,
          {"vi":"Nhìn thanh gỗ làm mô hình đặt trên thước từ vạch 2 cm đến vạch 12 cm. Nếu đánh dấu đúng trung điểm của thanh gỗ thì dấu đó nằm ở vạch mấy xăng-ti-mét?","en":"Look at the craft wooden stick placed on the ruler from 2 cm to 12 cm. At which cm mark on the ruler is the stick's exact midpoint?"},
          {"vi":"Vạch 7 cm","en":"7 cm mark"},
          [{"vi":"Vạch 6 cm","en":"6 cm mark","loi":{"vi":"Cách này chia đôi vạch cuối (12 : 2 = 6) mà quên đầu thanh gỗ bắt đầu ở vạch 2 cm.","en":"This halved the end mark (12 ÷ 2 = 6) and forgot the stick starts at 2 cm."}},
            {"vi":"Vạch 5 cm","en":"5 cm mark","loi":{"vi":"5 cm mới là một nửa độ dài thanh gỗ (10 : 2 = 5). Cần cộng thêm 2 cm từ vạch bắt đầu.","en":"5 cm is only half the stick's length (10 ÷ 2 = 5). Add it to the 2 cm start mark."}},
            {"vi":"Vạch 10 cm","en":"10 cm mark","loi":{"vi":"10 cm là chiều dài cả thanh gỗ (12 − 2). Cần chia đôi rồi cộng từ vạch đầu 2 cm.","en":"10 cm is the stick's full length (12 − 2). Divide by 2 and add to the 2 cm start."}}],
          {"vi":"Thanh gỗ dài 12 − 2 = 10 cm, một nửa là 10 : 2 = 5 cm. Từ vạch 2 cm tiến thêm 5 cm đến đúng vạch 2 + 5 = 7 cm.","en":"The stick is 12 − 2 = 10 cm long; half is 10 ÷ 2 = 5 cm. Starting at 2 cm, 2 + 5 = 7 cm mark."},
          {"loai":"thuoc","dai":12,"tu":2,"den":12,"nhan":{"vi":"Thanh gỗ","en":"Wood stick"},"alt":{"vi":"Thước cm dài 12 cm, thanh gỗ đặt từ vạch 2 cm đến vạch 12 cm.","en":"A 12 cm ruler with a wooden stick placed from 2 cm to 12 cm."}}),
        q("mp-mid-tt2", "m3-midpoint", 1,
          {"vi":"Mẹ gấp đôi một dải ruy-băng để đánh dấu trung điểm rồi cắt lấy một nửa dài 18 cm. Nếu gấp đôi tiếp nửa 18 cm đó một lần nữa thì mỗi đoạn nhỏ và cả dải ban đầu dài mấy cm?","en":"Mum folds a ribbon in half to mark its midpoint and cuts one half of 18 cm. If she folds that 18 cm half in half again, how long are each small piece and the original ribbon?"},
          {"vi":"Đoạn nhỏ 9 cm, cả dải 36 cm","en":"Small piece 9 cm, full ribbon 36 cm"},
          [{"vi":"Đoạn nhỏ 9 cm, cả dải 18 cm","en":"Small piece 9 cm, full ribbon 18 cm","loi":{"vi":"18 cm chỉ là một nửa sau lần cắt đầu. Muốn tìm cả dải ban đầu cần gấp đôi 18 cm.","en":"18 cm is only one half from the first cut. Double 18 cm to get the original ribbon."}},
            {"vi":"Đoạn nhỏ 6 cm, cả dải 36 cm","en":"Small piece 6 cm, full ribbon 36 cm","loi":{"vi":"Cả dải 36 cm là đúng, nhưng gấp đôi là chia 2 (18 : 2), không phải chia 3 (18 : 3 = 6).","en":"36 cm is right, but folding in half divides by 2 (18 ÷ 2), not by 3 (18 ÷ 3 = 6)."}},
            {"vi":"Đoạn nhỏ 9 cm, cả dải 27 cm","en":"Small piece 9 cm, full ribbon 27 cm","loi":{"vi":"Cách này cộng 18 + 9 = 27 thay vì gấp đôi 18 cm để tìm độ dài cả dải lúc đầu.","en":"This added 18 + 9 = 27 instead of doubling 18 cm for the original ribbon."}}],
          {"vi":"Gấp đôi nửa 18 cm được mỗi đoạn nhỏ 18 : 2 = 9 cm (thử lại: 9 × 2 = 18). Cả dải lúc đầu dài 18 × 2 = 36 cm (thử lại: 36 : 2 = 18).","en":"Halving 18 cm gives 18 ÷ 2 = 9 cm (check: 9 × 2 = 18). Original ribbon: 18 × 2 = 36 cm (check: 36 ÷ 2 = 18)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3UngDung3Drills };
})(typeof window === 'undefined' ? globalThis : window);

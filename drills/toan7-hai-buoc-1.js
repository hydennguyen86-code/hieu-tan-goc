/* Bộ luyện Toán 7 hai bước, phần 1: 25 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-hai-buoc.test.js.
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
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
    },
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
    },
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
    },
    'hop': function (h) {
      var kx = 0.5 * Math.cos(Math.PI / 5), ky = 0.5 * Math.sin(Math.PI / 5), f = Math.min(230 / (h.dai + h.rong * kx), 150 / (h.cao + h.rong * ky)), a = h.dai * f, c = h.cao * f, dx = h.rong * f * kx, dy = h.rong * f * ky, x = 200 - (a + dx) / 2, y = 18 + dy, u = two(h.donVi), t = function (v) { return { vi: String(v).replace('.', ',') + ' ' + u.vi, en: v + ' ' + u.en }; }, s;
      s = poly([[x, y], [x + a, y], [x + a, y + c], [x, y + c]], '#bae6fd', ' data-part="front"') + poly([[x, y], [x + dx, y - dy], [x + a + dx, y - dy], [x + a, y]], '#e0f2fe') + poly([[x + a, y], [x + a + dx, y - dy], [x + a + dx, y + c - dy], [x + a, y + c]], '#7dd3fc');
      s += ln(x, y + c, x + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + dx, y - dy, LINE, 1.5, ' stroke-dasharray="5 5"') + ln(x + dx, y + c - dy, x + a + dx, y + c - dy, LINE, 1.5, ' stroke-dasharray="5 5"');
      s += sw(x + a / 2, y + c + 26, t(h.dai)) + sw(x - 10, y + c / 2 + 7, t(h.cao), 'end') + sw(x + a + dx / 2 + 10, y + c - dy / 2 + 18, t(h.rong), 'start');
      return [y + c + 42, s];
    },
    'tam-giac': function (h) {
      var c = h.canh[0], a = h.canh[1], b = h.canh[2], px = (a * a + c * c - b * b) / (2 * a), py = Math.sqrt(c * c - px * px), lo = Math.min(0, px), wide = Math.max(a, px) - lo, f = Math.min(230 / wide, 150 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + a * f, y]], g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) { s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]); });
      h.chu.forEach(function (v, i) {
        var p = P[i], q = P[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[1] - p[1], ny = p[0] - q[0], L = Math.sqrt(nx * nx + ny * ny), k = nx * (mx - g[0]) + ny * (my - g[1]) > 0 ? 1 : -1;
        nx *= k / L; ny *= k / L; if (long(v)) s += sw(mx + nx * 12, my + ny * 18 + 7, v, nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : MID);
      });
      return [y + 42, s];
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

  KL.toan7HaiBuoc1Drills = [
    {
      id: "toan7-hb-huu-ti-luy-thua", title: {"vi":"Toán 7 · Hai bước: số hữu tỉ và luỹ thừa","en":"Maths 7 · Two steps: rational numbers and powers"}, goal: GOAL,
      levels: [
        lv("r-sign", "Dấu khi cộng, nhân số hữu tỉ", "Signs when adding or multiplying rational numbers"),
        lv("r-frac", "Cách cộng, nhân, chia phân số", "How to add, multiply and divide fractions"),
        lv("r-order", "So sánh số hữu tỉ trên trục số", "Comparing rational numbers on the number line"),
        lv("pow-sign", "Dấu của luỹ thừa có cơ số âm", "The sign of a power with a negative base"),
        lv("pow-rules", "Nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa", "Multiplying and dividing powers of one base, and a power of a power"),
        lv("pow-value", "Cách tính giá trị của một luỹ thừa", "Working out the value of a power")
      ],
      questions: [
        q("r-sign-tt3", "m7-rational", 1,
          {"vi":"Nhiệt độ một kho lạnh giảm đều trong 3 giờ liên tiếp, mỗi giờ thay đổi −1,5 °C, rồi dừng ở điểm B trên trục số (°C, mỗi đơn vị chia 2 phần). Hỏi 3 giờ trước đó kho lạnh bao nhiêu độ C?","en":"A cold room's temperature changed by −1.5 °C each hour for 3 hours, ending at point B on the number line (°C, 2 parts per unit). What was the temperature 3 hours earlier?"},
          {"vi":"2 °C","en":"2 °C"},
          [{"vi":"−7 °C","en":"−7 °C","loi":{"vi":"Cách tính này lại giảm thêm nhiệt độ thay vì lùi về thời điểm ấm hơn trước đó. Hãy kiểm tra xem 3 giờ trước nóng hay lạnh hơn.","en":"This lowers the temperature further instead of going back to the warmer starting time. Check whether it was warmer or colder earlier."}},
            {"vi":"−1 °C","en":"−1 °C","loi":{"vi":"Số này mới chỉ lùi lại đúng 1 giờ thay vì đủ 3 giờ. Hãy kiểm tra tổng mức thay đổi trong cả 3 giờ.","en":"This only goes back 1 hour instead of all 3 hours. Check the total change over all 3 hours."}},
            {"vi":"7 °C","en":"7 °C","loi":{"vi":"Điểm B nằm bên trái số 0 nên mang dấu âm chứ không phải số dương. Hãy đọc lại vị trí điểm B trên trục số.","en":"Point B lies left of 0, so it is negative rather than positive. Read point B on the number line again."}}],
          {"vi":"Trên trục số, B = −2,5 °C. Trong 3 giờ nhiệt độ đổi 3 · (−1,5) = −4,5 °C. Vậy 3 giờ trước kho ở mức −2,5 − (−4,5) = 2 °C.","en":"On the number line, B = −2.5 °C. Over 3 hours the change is 3 · (−1.5) = −4.5 °C. Three hours earlier it was −2.5 − (−4.5) = 2 °C."},
          {"loai":"truc","tu":-4,"den":2,"chia":2,"diem":[{"vach":3,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Trục số từ −4 đến 2, mỗi đơn vị chia 2 phần, điểm B nằm ở vạch thứ 3 kể từ −4 (tức −2,5).","en":"Number line from −4 to 2 with 2 parts per unit; point B is at tick 3 from −4 (−2.5)."}}),
        q("r-sign-tt4", "m7-rational", 3,
          {"vi":"Quỹ câu lạc bộ đang âm 120 nghìn đồng (còn nợ). Bạn Nam nói: \"Nếu góp vào hai lần, mỗi lần 50 nghìn đồng rồi trả hoá đơn 30 nghìn đồng, quỹ sẽ dương.\" Nhận xét nào đúng?","en":"A club fund is at −120 thousand dong (it owes money). Nam says: \"Depositing 50 thousand twice and paying a 30 thousand bill makes the balance positive.\" Which statement is right?"},
          {"vi":"Sai, số dư mới vẫn âm 50 nghìn đồng","en":"False, the new balance is still −50 thousand dong"},
          [{"vi":"Đúng, số dư mới là dương 50 nghìn đồng","en":"True, the new balance is +50 thousand dong","loi":{"vi":"Tổng số tiền nạp vào vẫn ít hơn tổng nợ ban đầu và hoá đơn mới. Hãy cộng phần nạp rồi so với phần nợ.","en":"Total deposits are still less than the starting debt plus the new bill. Compare total deposits with total outflows."}},
            {"vi":"Sai, số dư mới bằng đúng 0 nghìn đồng","en":"False, the new balance is exactly 0 thousand dong","loi":{"vi":"Số dư chỉ về 0 khi tổng tiền nạp bằng đúng tổng tiền âm. Hãy tính lại tổng hai khoản trừ đi.","en":"The balance reaches 0 only when deposits equal total debt. Recalculate the combined negative amounts."}},
            {"vi":"Sai, số dư mới là âm 250 nghìn đồng","en":"False, the new balance is −250 thousand dong","loi":{"vi":"Nạp tiền làm số dư tăng lên chứ không làm nợ tăng thêm. Hãy chú ý dấu của khoản nạp và khoản trả.","en":"Depositing money increases the balance rather than adding debt. Check the signs of deposits and payments."}}],
          {"vi":"Sau khi nạp 2 · 50 = 100 nghìn đồng và trả 30 nghìn đồng, số dư mới là −120 + 100 − 30 = −50 nghìn đồng. Vì vẫn âm nên Nam nói sai.","en":"After depositing 2 · 50 = 100 thousand and paying 30 thousand, the balance is −120 + 100 − 30 = −50 thousand dong, still negative."}),
        q("r-frac-tt3", "m7-rational", 0,
          {"vi":"Một bình nước cam có nắp nặng 200 g. Sau khi rót ra 3/5 lít, người ta chia đều phần còn lại vào 4 ly giống nhau, mỗi ly được 3/10 lít. Trước khi rót, bình chứa bao nhiêu lít nước cam?","en":"A pitcher with a 200 g lid holds orange juice. After pouring out 3/5 litre, the rest fills 4 equal glasses of 3/10 litre each. How much juice was in the pitcher before pouring?"},
          {"vi":"9/5 lít","en":"9/5 litres"},
          [{"vi":"3/5 lít","en":"3/5 litre","loi":{"vi":"Lượng nước trước khi rót phải nhiều hơn lượng nước còn lại trong 4 ly. Hãy kiểm tra lại chiều tính ngược.","en":"The juice before pouring must be more than what remained in the 4 glasses. Check the reverse direction."}},
            {"vi":"9/10 lít","en":"9/10 litre","loi":{"vi":"Cách tính này chỉ ghép một ly với phần đã rót ra, quên tính đủ cả 4 ly. Hãy tìm tổng lượng nước trong 4 ly trước.","en":"This combines only one glass with the poured-out part, leaving out the other glasses. Find the total in all 4 glasses first."}},
            {"vi":"6/5 lít","en":"6/5 litres","loi":{"vi":"Đây mới là lượng nước còn lại sau khi đã rót ra 3/5 lít. Hãy gộp đủ phần đã rót ban đầu.","en":"This is only the juice left after pouring out 3/5 litre. Include the poured-out portion as well."}}],
          {"vi":"Phần nước còn lại trong 4 ly là 4 · 3/10 = 12/10 = 6/5 lít. Trước khi rót, bình có 6/5 + 3/5 = 9/5 lít. Khối lượng nắp 200 g là dữ kiện thừa.","en":"The 4 glasses hold 4 · 3/10 = 12/10 = 6/5 litres. Before pouring, there were 6/5 + 3/5 = 9/5 litres. The 200 g lid is extra."}),
        q("r-frac-tt4", "m7-rational", 2,
          {"vi":"Khi tính phần vải còn lại theo biểu thức 2/3 − (1/2 + 1/6) (m), bạn Quân rút gọn theo sơ đồ như hình. Bạn Quân sai ở đâu?","en":"When computing remaining fabric using 2/3 − (1/2 + 1/6) (m), Quan simplified as shown. Where is Quan wrong?"},
          {"vi":"Bỏ ngoặc sau dấu trừ nhưng giữ nguyên dấu cộng","en":"Removed brackets after minus without flipping the plus sign"},
          [{"vi":"Quy đồng sai mẫu chung vì phải chọn mẫu là 12","en":"Chose the wrong common denominator instead of 12","loi":{"vi":"Mẫu 6 chia hết cho 3, 2 và 6 nên quy đồng về 6 là được. Hãy tính trong ngoặc trước, rồi so với bài của Quân.","en":"6 is divisible by 3, 2 and 6, so 6 works as a common denominator. Work out the brackets first, then compare with the work shown."}},
            {"vi":"Tính sai phân số 4/6 − 3/6 + 1/6 ở cuối bài","en":"Miscalculated 4/6 − 3/6 + 1/6 at the end","loi":{"vi":"Phép tính 4 − 3 + 1 = 2 không sai. Hãy tính trong ngoặc trước, rồi so với bài của Quân.","en":"4 − 3 + 1 = 2 is right. Work out the brackets first, then compare with the work shown."}},
            {"vi":"Bạn Quân làm đúng vì kết quả đúng là 1/3 m","en":"Quan is right because the true answer is 1/3 m","loi":{"vi":"Hãy tính trong ngoặc trước, rồi so với bài của Quân.","en":"Work out the brackets first, then compare with the work shown."}}],
          {"vi":"Trừ cả tổng trong ngoặc thì khi bỏ ngoặc phải đổi dấu mọi số hạng bên trong: 2/3 − 1/2 − 1/6 = 4/6 − 3/6 − 1/6 = 0. Quân giữ nguyên dấu +1/6 nên sai.","en":"Removing brackets after a minus flips every sign inside: 2/3 − 1/2 − 1/6 = 4/6 − 3/6 − 1/6 = 0. Quan kept +1/6 by mistake."},
          {"loai":"day","o":[{"vi":"2/3 − (1/2 + 1/6)","en":"2/3 − (1/2 + 1/6)"},{"vi":"= 2/3 − 1/2 + 1/6","en":"= 2/3 − 1/2 + 1/6"},{"vi":"= 4/6 − 3/6 + 1/6","en":"= 4/6 − 3/6 + 1/6"},{"vi":"= 2/6 = 1/3","en":"= 2/6 = 1/3"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Quân: 2/3 − (1/2 + 1/6); = 2/3 − 1/2 + 1/6; = 4/6 − 3/6 + 1/6; = 2/6 = 1/3.","en":"Four-box flow of Quan's work: 2/3 − (1/2 + 1/6); = 2/3 − 1/2 + 1/6; = 4/6 − 3/6 + 1/6; = 2/6 = 1/3."}}),
        q("r-order-tt3", "m7-rational", 2,
          {"vi":"Trên trục số đo mực nước (m) so với vạch chuẩn (mỗi đơn vị chia 4 phần), sau khi nước rút 1/2 m, phao đo dừng tại điểm M. Mực nước trước khi rút so với điểm N thế nào?","en":"On a water-level number line in metres (4 parts per unit), after dropping 1/2 m, a float stops at point M. How did the level before the drop compare to point N?"},
          {"vi":"Thấp hơn N đúng 1 m","en":"1 m lower than N"},
          [{"vi":"Thấp hơn N đúng 1,5 m","en":"1.5 m lower than N","loi":{"vi":"Khoảng cách này đang so trực tiếp điểm M với N mà chưa tính mực nước lúc chưa rút 1/2 m. Hãy tìm vị trí trước khi rút trước.","en":"This compares M directly with N without restoring the 1/2 m drop. Find the level before the drop first."}},
            {"vi":"Thấp hơn N đúng 2 m","en":"2 m lower than N","loi":{"vi":"Trước khi nước rút, mực nước phải cao hơn điểm M chứ không thấp hơn. Hãy kiểm tra chiều dịch chuyển trên trục số.","en":"Before the drop, the water level was higher than M, not lower. Check the direction on the number line."}},
            {"vi":"Cao hơn N đúng 1 m","en":"1 m higher than N","loi":{"vi":"Hãy đặt cả vị trí ban đầu và điểm N lên trục số: điểm nằm bên trái luôn biểu diễn mức thấp hơn.","en":"Place both the starting level and point N on the number line: the point further left is lower."}}],
          {"vi":"Trên trục số, M = −7/4 = −1,75 m và N = −1/4 = −0,25 m. Trước khi rút 1/2 m, mực nước ở −1,75 + 0,5 = −1,25 m, thấp hơn N là 1 m.","en":"On the line, M = −7/4 = −1.75 m and N = −1/4 = −0.25 m. Before the 1/2 m drop, it was −1.75 + 0.5 = −1.25 m, which is 1 m lower than N."},
          {"loai":"truc","tu":-3,"den":1,"chia":4,"diem":[{"vach":5,"nhan":{"vi":"M","en":"M"}},{"vach":11,"nhan":{"vi":"N","en":"N"}}],"alt":{"vi":"Trục số từ −3 đến 1, mỗi đơn vị chia 4 phần: M ở vạch 5 (−7/4) và N ở vạch 11 (−1/4).","en":"Number line from −3 to 1 with 4 parts per unit: M at tick 5 (−7/4) and N at tick 11 (−1/4)."}}),
        q("r-order-tt4", "m7-rational", 0,
          {"vi":"Nhìn bảng nhiệt độ bốn kho bảo quản (giả sử). Kho nào có nhiệt độ lạnh hơn −1,5 °C nhưng vẫn ấm hơn −2,2 °C?","en":"Look at the temperature table for four storage rooms. Which room is colder than −1.5 °C yet warmer than −2.2 °C?"},
          {"vi":"Kho 2","en":"Room 2"},
          [{"vi":"Kho 1","en":"Room 1","loi":{"vi":"Đổi phân số này ra số thập phân rồi đặt lên trục số, kho này nằm bên phải −1,5 °C nên ấm hơn mức yêu cầu.","en":"Converted to a decimal, this room lies right of −1.5 °C, making it warmer than required."}},
            {"vi":"Kho 3","en":"Room 3","loi":{"vi":"Kho này nằm bên trái −2,2 °C trên trục số nên lạnh hơn giới hạn dưới. Hãy đổi phân số ra số thập phân để so.","en":"This room lies left of −2.2 °C on the number line, colder than the lower limit. Convert the fraction to a decimal."}},
            {"vi":"Kho 4","en":"Room 4","loi":{"vi":"Với số âm, số gần 0 hơn thì lớn hơn (ấm hơn). Hãy so lại vị trí của −1,4 và −1,5 trên trục số.","en":"For negative numbers, closer to 0 means greater (warmer). Compare −1.4 and −1.5 on the number line again."}}],
          {"vi":"Đổi ra số thập phân: Kho 1 là −1,25 °C; Kho 2 là −1,75 °C; Kho 3 là −2,25 °C; Kho 4 là −1,4 °C. Chỉ Kho 2 nằm giữa −2,2 °C và −1,5 °C.","en":"As decimals: Room 1 is −1.25 °C; Room 2 is −1.75 °C; Room 3 is −2.25 °C; Room 4 is −1.4 °C. Only Room 2 lies between −2.2 °C and −1.5 °C."},
          {"loai":"bang","cot":[{"vi":"Kho","en":"Room"},{"vi":"Nhiệt độ","en":"Temp"}],"hang":[[{"vi":"Kho 1","en":"Room 1"},{"vi":"−5/4 °C","en":"−5/4 °C"}],[{"vi":"Kho 2","en":"Room 2"},{"vi":"−7/4 °C","en":"−7/4 °C"}],[{"vi":"Kho 3","en":"Room 3"},{"vi":"−9/4 °C","en":"−9/4 °C"}],[{"vi":"Kho 4","en":"Room 4"},{"vi":"−1,4 °C","en":"−1.4 °C"}]],"alt":{"vi":"Bảng nhiệt độ bốn kho: Kho 1 là −5/4 °C, Kho 2 là −7/4 °C, Kho 3 là −9/4 °C, Kho 4 là −1,4 °C.","en":"Temperature table: Room 1 is −5/4 °C, Room 2 is −7/4 °C, Room 3 is −9/4 °C, Room 4 is −1.4 °C."}}),
        q("pow-sign-tt3", "m7-powers", 3,
          {"vi":"Trong trò chơi giải mã két số, cần tìm số nguyên âm a thoả mãn a³ = −27 rồi tính giá trị biểu thức a² + a. Kết quả cuối cùng là bao nhiêu?","en":"In a vault-code puzzle, find the negative integer a satisfying a³ = −27, then evaluate a² + a. What is the final value?"},
          {"vi":"6","en":"6"},
          [{"vi":"−12","en":"−12","loi":{"vi":"Khi thay số âm vào a², cần giữ cả dấu trừ trong ngoặc để bình phương. Hãy kiểm tra lại dấu của a².","en":"When substituting a negative number into a², keep the minus sign inside brackets. Recheck the sign of a²."}},
            {"vi":"12","en":"12","loi":{"vi":"Giá trị a là số nguyên âm nên khi cộng thêm a sẽ làm kết quả giảm đi chứ không tăng thêm. Hãy kiểm tra lại dấu của a.","en":"Since a is negative, adding a decreases the value rather than increasing it. Check the sign of a."}},
            {"vi":"−6","en":"−6","loi":{"vi":"Dấu của hai số hạng đã bị đổi ngược nhau. Hãy tính riêng từng số hạng với a = −3 rồi cộng lại.","en":"The signs of the two terms were swapped. Evaluate each term separately for a = −3 and add them."}}],
          {"vi":"Vì (−3)³ = −27 nên a = −3. Thay vào biểu thức được (−3)² + (−3) = 9 − 3 = 6.","en":"Since (−3)³ = −27, we get a = −3. Substituting gives (−3)² + (−3) = 9 − 3 = 6."}),
        q("pow-sign-tt4", "m7-powers", 1,
          {"vi":"Để tính giá trị biểu thức (−3)² − (−2)³, bạn Minh làm theo sơ đồ như hình. Bạn Minh sai ở đâu?","en":"To evaluate (−3)² − (−2)³, Minh followed the steps shown. Where is Minh wrong?"},
          {"vi":"Tính sai dấu của luỹ thừa cơ số âm mũ lẻ","en":"Got the wrong sign for an odd power of a negative base"},
          [{"vi":"Tính sai dấu của (−3)² vì kết quả phải là −9","en":"Got the wrong sign for (−3)², which should be −9","loi":{"vi":"(−3)² là (−3) · (−3). Hãy viết từng luỹ thừa thành phép nhân rồi so với bài của Minh.","en":"(−3)² means (−3) · (−3). Write each power as a product, then compare with the work shown."}},
            {"vi":"Tính sai độ lớn vì 2³ phải bằng 6 chứ không phải 8","en":"Got the wrong magnitude since 2³ should be 6 instead of 8","loi":{"vi":"2³ là 2 · 2 · 2, không phải 2 · 3. Hãy viết từng luỹ thừa thành phép nhân rồi so với bài của Minh.","en":"2³ means 2 · 2 · 2, not 2 · 3. Write each power as a product, then compare with the work shown."}},
            {"vi":"Bạn Minh làm đúng, kết quả biểu thức bằng 1","en":"Minh is right, the expression equals 1","loi":{"vi":"Hãy viết từng luỹ thừa thành phép nhân rồi so với bài của Minh.","en":"Write each power as a product, then compare with the work shown."}}],
          {"vi":"(−2)³ = (−2)·(−2)·(−2) = −8, không phải +8. Vì thế (−3)² − (−2)³ = 9 − (−8) = 17.","en":"(−2)³ = (−2)·(−2)·(−2) = −8, not +8. Therefore (−3)² − (−2)³ = 9 − (−8) = 17."},
          {"loai":"day","o":[{"vi":"(−3)² − (−2)³","en":"(−3)² − (−2)³"},{"vi":"(−3)² = 9","en":"(−3)² = 9"},{"vi":"(−2)³ = 8","en":"(−2)³ = 8"},{"vi":"9 − 8 = 1","en":"9 − 8 = 1"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Minh: (−3)² − (−2)³; (−3)² = 9; (−2)³ = 8; 9 − 8 = 1.","en":"Four-box flow of Minh's work: (−3)² − (−2)³; (−3)² = 9; (−2)³ = 8; 9 − 8 = 1."}}),
        q("pow-rules-tt3", "m7-powers", 1,
          {"vi":"Một ổ đĩa dung lượng 2¹² MB được chia đều thành các phân vùng nhỏ bằng nhau, mỗi phân vùng 2⁹ MB (giả sử). Sau khi dùng hết 3 phân vùng, còn lại bao nhiêu phân vùng trống?","en":"A 2¹² MB drive is split evenly into equal partitions of 2⁹ MB each. After 3 partitions are used, how many empty partitions remain?"},
          {"vi":"5 phân vùng","en":"5 partitions"},
          [{"vi":"8 phân vùng","en":"8 partitions","loi":{"vi":"Đây là tổng số phân vùng của cả ổ đĩa, chưa trừ đi 3 phân vùng đã sử dụng. Hãy đọc kỹ phần hỏi còn lại.","en":"This is the total number of partitions on the drive, without removing the 3 used ones."}},
            {"vi":"3 phân vùng","en":"3 partitions","loi":{"vi":"Hiệu hai số mũ 12 − 9 = 3 là số mũ của cơ số 2 chứ không phải số phân vùng. Hãy tính giá trị của luỹ thừa đó trước.","en":"The exponent difference 12 − 9 = 3 is the exponent of 2, not the partition count. Evaluate that power first."}},
            {"vi":"11 phân vùng","en":"11 partitions","loi":{"vi":"Số phân vùng còn trống phải ít hơn tổng số phân vùng ban đầu. Hãy kiểm tra lại xem nên cộng hay trừ 3 phân vùng đã dùng.","en":"Empty partitions must be fewer than the starting total. Check whether to add or subtract the 3 used partitions."}}],
          {"vi":"Tổng số phân vùng là 2¹² : 2⁹ = 2³ = 8 phân vùng. Sau khi dùng 3 phân vùng, còn lại 8 − 3 = 5 phân vùng trống.","en":"Total partitions: 2¹² ÷ 2⁹ = 2³ = 8. After using 3 partitions, 8 − 3 = 5 empty partitions remain."}),
        q("pow-rules-tt4", "m7-powers", 3,
          {"vi":"Khi rút gọn biểu thức 3⁴ · 3² : 3³, bạn Trang làm theo sơ đồ như hình. Bạn Trang sai ở đâu?","en":"When simplifying 3⁴ · 3² ÷ 3³, Trang followed the steps shown. Where is Trang wrong?"},
          {"vi":"Nhân hai số mũ thay vì cộng khi nhân cùng cơ số","en":"Multiplied exponents instead of adding when multiplying same bases"},
          [{"vi":"Quên nhân cơ số 3 với 3 thành 9 trước khi chia","en":"Forgot to multiply the base 3 by 3 to get 9","loi":{"vi":"Nhân hai luỹ thừa cùng cơ số thì cơ số giữ nguyên. Hãy viết hết các thừa số 3 ra giấy rồi đếm lại.","en":"When you multiply powers of the same base, the base stays. Write out all the factors of 3 and count them."}},
            {"vi":"Trừ sai số mũ ở phép chia 3⁸ : 3³ ra 3⁵","en":"Subtracted exponents wrongly in 3⁸ ÷ 3³ to get 3⁵","loi":{"vi":"Chia cho 3³ là bỏ bớt ba thừa số 3. Hãy viết hết các thừa số 3 ra giấy rồi đếm lại.","en":"Dividing by 3³ removes three factors of 3. Write out all the factors of 3 and count them."}},
            {"vi":"Bạn Trang rút gọn đúng, kết quả bằng 3⁵","en":"Trang simplified correctly to 3⁵","loi":{"vi":"Hãy viết hết các thừa số 3 ra giấy rồi đếm lại.","en":"Write out all the factors of 3 and count them."}}],
          {"vi":"Nhân hai luỹ thừa cùng cơ số phải cộng số mũ: 3⁴ · 3² = 3⁶, rồi 3⁶ : 3³ = 3³. Trang nhân 4 · 2 = 8 nên sai.","en":"Multiplying same-base powers adds exponents: 3⁴ · 3² = 3⁶, then 3⁶ ÷ 3³ = 3³. Trang multiplied 4 · 2 = 8 by mistake."},
          {"loai":"day","o":[{"vi":"3⁴ · 3² : 3³","en":"3⁴ · 3² ÷ 3³"},{"vi":"= 3⁴·² : 3³","en":"= 3⁴·² ÷ 3³"},{"vi":"= 3⁸ : 3³","en":"= 3⁸ ÷ 3³"},{"vi":"= 3⁵","en":"= 3⁵"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Trang: 3⁴ · 3² : 3³; = 3⁴·² : 3³; = 3⁸ : 3³; = 3⁵.","en":"Four-box flow of Trang's work: 3⁴ · 3² ÷ 3³; = 3⁴·² ÷ 3³; = 3⁸ ÷ 3³; = 3⁵."}}),
        q("pow-value-tt3", "m7-powers", 0,
          {"vi":"Một tháp khối gỗ xếp theo quy tắc mỗi tầng dưới có số khối gấp 3 lần tầng ngay trên nó, đỉnh tháp có 1 khối. Tầng đáy có 243 khối. Từ tầng đáy đi lên 2 tầng thì gặp tầng có bao nhiêu khối?","en":"A wooden block tower has 1 block at the top, and each lower layer has 3 times as many blocks as the one above it. The bottom layer has 243 blocks. How many blocks are in the layer 2 steps above the bottom?"},
          {"vi":"27 khối","en":"27 blocks"},
          [{"vi":"81 khối","en":"81 blocks","loi":{"vi":"81 khối mới là tầng nằm ngay trên tầng đáy (lên 1 tầng). Hãy thử nhân 3 hai lần liên tiếp để kiểm tra ngược.","en":"81 blocks is only 1 layer above the bottom. Try multiplying by 3 twice to check backward."}},
            {"vi":"237 khối","en":"237 blocks","loi":{"vi":"Số khối giữa hai tầng liền nhau thay đổi theo tỉ số gấp 3 lần chứ không phải chênh lệch 3 khối. Hãy viết 243 thành luỹ thừa của 3.","en":"Adjacent layers change by a factor of 3, not by subtracting 3 blocks. Write 243 as a power of 3."}},
            {"vi":"9 khối","en":"9 blocks","loi":{"vi":"Nếu từ 9 khối mà đi xuống 2 tầng (mỗi tầng gấp 3 lần) thì chỉ tới 81 khối, chưa tới 243 khối. Hãy đếm lại số tầng.","en":"Going down 2 layers from 9 blocks (tripling each time) reaches only 81, not 243. Recount the steps upward."}}],
          {"vi":"Ta có 243 = 3⁵. Đi lên 2 tầng thì số mũ giảm đi 2: 3⁵⁻² = 3³ = 27 khối gỗ.","en":"Since 243 = 3⁵, moving up 2 layers lowers the exponent by 2: 3³ = 27 blocks."}),
        q("pow-value-tt4", "m7-powers", 2,
          {"vi":"Nhìn bảng số tế bào nấm men trong hai bình (giả sử): Bình A tăng gấp 3 lần mỗi giờ, Bình B tăng thêm 20 tế bào mỗi giờ. Sau 4 giờ, nhận xét nào đúng?","en":"Look at the table of yeast cells in two flasks: Flask A triples every hour, while Flask B adds 20 cells every hour. After 4 hours, which statement is true?"},
          {"vi":"Bình B vẫn nhiều hơn Bình A đúng 9 tế bào","en":"Flask B still has 9 more cells than Flask A"},
          [{"vi":"Bình A vượt qua Bình B đúng 11 tế bào","en":"Flask A passes Flask B by 11 cells","loi":{"vi":"Hãy tính cả số tế bào mới của Bình B ở giờ thứ 4 chứ đừng giữ nguyên mức ở giờ thứ 3.","en":"Remember to update Flask B to hour 4 as well instead of keeping its hour 3 count."}},
            {"vi":"Bình B nhiều hơn Bình A đúng 78 tế bào","en":"Flask B has 78 more cells than Flask A","loi":{"vi":"Ở Bình A, số tế bào tăng theo luỹ thừa 3⁴ chứ không phải 3 · 4 = 12. Hãy tính lại 3⁴.","en":"Flask A grows as the power 3⁴, not 3 · 4 = 12. Recalculate 3⁴."}},
            {"vi":"Hai bình có số tế bào bằng nhau ở giờ thứ 4","en":"Both flasks have the same number of cells at hour 4","loi":{"vi":"Hãy tính cụ thể từng bình từ giờ thứ 3 sang giờ thứ 4 rồi trừ hai kết quả cho nhau.","en":"Compute each flask explicitly from hour 3 to hour 4, then compare the two values."}}],
          {"vi":"Sau 4 giờ, Bình A có 3⁴ = 27 · 3 = 81 tế bào, còn Bình B có 70 + 20 = 90 tế bào. Vậy Bình B vẫn nhiều hơn Bình A là 90 − 81 = 9 tế bào.","en":"At hour 4, Flask A has 3⁴ = 81 cells and Flask B has 70 + 20 = 90 cells. Flask B still leads by 90 − 81 = 9 cells."},
          {"loai":"bang","cot":[{"vi":"Giờ","en":"Hour"},{"vi":"Bình A","en":"Flask A"},{"vi":"Bình B","en":"Flask B"}],"hang":[[{"vi":"0 giờ","en":"0 h"},{"vi":"1","en":"1"},{"vi":"10","en":"10"}],[{"vi":"1 giờ","en":"1 h"},{"vi":"3","en":"3"},{"vi":"30","en":"30"}],[{"vi":"2 giờ","en":"2 h"},{"vi":"9","en":"9"},{"vi":"50","en":"50"}],[{"vi":"3 giờ","en":"3 h"},{"vi":"27","en":"27"},{"vi":"70","en":"70"}]],"alt":{"vi":"Bảng tế bào nấm men: 0 giờ A 1 B 10; 1 giờ A 3 B 30; 2 giờ A 9 B 50; 3 giờ A 27 B 70.","en":"Yeast cell table: 0 h A 1 B 10; 1 h A 3 B 30; 2 h A 9 B 50; 3 h A 27 B 70."}})
      ]
    },
    {
      id: "toan7-hb-so-thuc", title: {"vi":"Toán 7 · Hai bước: căn bậc hai và số thực","en":"Maths 7 · Two steps: square roots and real numbers"}, goal: GOAL,
      levels: [
        lv("real-sqrt", "Căn bậc hai số học", "Arithmetic square roots"),
        lv("real-sets", "Số vô tỉ, số thực và giá trị tuyệt đối", "Irrational numbers, real numbers and absolute value"),
        lv("real-line", "Vị trí số thực trên trục số", "Placing real numbers on the number line"),
        lv("real-round", "Cách làm tròn số", "Rounding numbers")
      ],
      questions: [
        q("real-sqrt-tt3", "m7-real", 2,
          {"vi":"Một khung ảnh hình vuông có diện tích lớn hơn tấm ảnh vuông bên trong đúng 36 cm². Biết tấm ảnh bên trong có cạnh 8 cm. Cạnh của khung ảnh ngoài dài bao nhiêu?","en":"A square photo frame has an area 36 cm² larger than the square photo inside. The inner photo has side 8 cm. How long is the outer frame's side?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"14 cm","en":"14 cm","loi":{"vi":"Không thể lấy căn từng phần rồi cộng 8 + √36. Hãy tính tổng diện tích hình vuông lớn trước rồi mới lấy căn bậc hai.","en":"You cannot take square roots separately and add 8 + √36. Find the outer square's total area first, then take its square root."}},
            {"vi":"50 cm","en":"50 cm","loi":{"vi":"Tìm cạnh hình vuông từ diện tích không phải là chia đôi diện tích. Hãy thử bình phương số đo này xem có ra 100 cm² không.","en":"Finding a square's side from its area is not halving the area. Square this value to see if it gives 100 cm²."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Nếu cạnh khung ngoài là 12 cm thì diện tích là 144 cm², lớn hơn tấm ảnh tới 80 cm². Hãy tính lại diện tích khung ngoài.","en":"A 12 cm side gives area 144 cm², which is 80 cm² larger than the photo. Recalculate the outer frame's area."}}],
          {"vi":"Diện tích tấm ảnh là 8² = 64 cm², nên diện tích khung ngoài là 64 + 36 = 100 cm². Cạnh khung ngoài là √100 = 10 cm.","en":"Photo area is 8² = 64 cm², so outer frame area is 64 + 36 = 100 cm². Outer side is √100 = 10 cm. The 15 g hook is extra."}),
        q("real-sqrt-tt4", "m7-real", 0,
          {"vi":"Nhìn bảng diện tích hai tấm thảm vuông. Bạn Nga muốn may một tấm thảm vuông có diện tích bằng tổng hai tấm đó và nói: \"Cạnh tấm mới dài √9 + √16 = 7 m.\" Nhận xét nào đúng?","en":"Look at the areas of two square rugs. Nga wants one square rug with the same total area and says: \"Its side is √9 + √16 = 7 m.\" Which statement is right?"},
          {"vi":"Sai, cạnh tấm mới dài 5 m","en":"Wrong, the new side is 5 m"},
          [{"vi":"Đúng, cạnh tấm mới dài 7 m","en":"Right, the new side is 7 m","loi":{"vi":"Hãy tính diện tích hình vuông cạnh 7 m rồi so với tổng diện tích hai tấm thảm.","en":"Find the area of a 7 m square and compare it with the total area of the two rugs."}},
            {"vi":"Sai, cạnh tấm mới dài 12,5 m","en":"Wrong, the new side is 12.5 m","loi":{"vi":"Cách này chia đôi tổng diện tích. Hãy bình phương số này xem có ra tổng diện tích không.","en":"This halves the total area. Square this number. Do you get the total area?"}},
            {"vi":"Sai, cạnh tấm mới dài 1 m","en":"Wrong, the new side is 1 m","loi":{"vi":"Tấm mới phải to hơn từng tấm cũ. Hãy so cạnh này với cạnh của tấm nhỏ nhất.","en":"The new rug must be bigger than each old one. Compare this side with the smallest rug."}}],
          {"vi":"Tổng diện tích là 9 + 16 = 25 m² nên cạnh là √25 = 5 m. √9 + √16 = 7 khác √(9 + 16) = 5.","en":"The total area is 9 + 16 = 25 m², so the side is √25 = 5 m. √9 + √16 = 7 is not √(9 + 16) = 5."},
          {"loai":"bang","cot":[{"vi":"Tấm thảm","en":"Rug"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Thảm 1","en":"Rug 1"},{"vi":"9 m²","en":"9 m²"}],[{"vi":"Thảm 2","en":"Rug 2"},{"vi":"16 m²","en":"16 m²"}]],"alt":{"vi":"Bảng: thảm 1 rộng 9 m², thảm 2 rộng 16 m².","en":"Table: rug 1 has area 9 m², rug 2 has area 16 m²."}}),
        q("real-sets-tt3", "m7-real", 3,
          {"vi":"Trên trục số đo sai số (mm) của hai chi tiết máy A và B so với mốc 0 (mỗi đơn vị chia 2 phần), tổng độ lệch ba chi tiết là |A| + |B| + |C| = 6 mm. Biết C lệch về phía âm, giá trị của C là bao nhiêu?","en":"On a number line showing errors (mm) of parts A and B from 0 (2 parts per unit), the total absolute error |A| + |B| + |C| = 6 mm. Given C is negative, what is C?"},
          {"vi":"−2 mm","en":"−2 mm"},
          [{"vi":"2 mm","en":"2 mm","loi":{"vi":"Khoảng cách tới 0 là 2 mm nhưng đề bài cho biết C lệch về phía âm. Hãy chú ý dấu của C.","en":"The distance from 0 is 2 mm, yet the problem states C is negative. Check the sign of C."}},
            {"vi":"−7 mm","en":"−7 mm","loi":{"vi":"Giá trị tuyệt đối của số âm luôn là số dương. Hãy thay |A| bằng khoảng cách dương tới 0 trước khi tính.","en":"The absolute value of a negative number is always positive. Use the positive distance for |A| first."}},
            {"vi":"−5 mm","en":"−5 mm","loi":{"vi":"Hãy tính riêng khoảng cách tới 0 của A và B rồi thử cộng với |−5| xem có vượt quá 6 mm không.","en":"Find the positive distances of A and B from 0, then add |−5| to see if it exceeds 6 mm."}}],
          {"vi":"Trên trục số, A = −2,5 nên |A| = 2,5; B = 1,5 nên |B| = 1,5. Do đó |C| = 6 − 2,5 − 1,5 = 2. Vì C âm nên C = −2 mm.","en":"On the line, A = −2.5 so |A| = 2.5, and B = 1.5 so |B| = 1.5. Thus |C| = 6 − 2.5 − 1.5 = 2. Since C is negative, C = −2 mm."},
          {"loai":"truc","tu":-4,"den":4,"chia":2,"diem":[{"vach":3,"nhan":{"vi":"A","en":"A"}},{"vach":11,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Trục số từ −4 đến 4, mỗi đơn vị chia 2 phần: A ở vạch 3 (−2,5) và B ở vạch 11 (1,5).","en":"Number line from −4 to 4 with 2 parts per unit: A at tick 3 (−2.5) and B at tick 11 (1.5)."}}),
        q("real-sets-tt4", "m7-real", 1,
          {"vi":"Bạn Huy khẳng định: \"Mọi số thập phân vô hạn đều là số vô tỉ vì phần thập phân kéo dài mãi không hết.\" Nhận xét nào đúng về câu nói của bạn Huy?","en":"Huy claims: \"Every infinite decimal is an irrational number because its digits never end.\" Which statement about Huy's claim is right?"},
          {"vi":"Sai, số thập phân vô hạn tuần hoàn như 0,(3) vẫn là số hữu tỉ","en":"Wrong, repeating infinite decimals like 0.(3) are still rational"},
          [{"vi":"Đúng, chỉ số thập phân hữu hạn mới viết được thành phân số","en":"Right, only terminating decimals can be written as fractions","loi":{"vi":"Hãy thử chia 1 cho 3 xem thương viết dưới dạng thập phân có dừng lại không, dù 1/3 rõ ràng là phân số.","en":"Divide 1 by 3 to see whether the decimal stops, even though 1/3 is clearly a fraction."}},
            {"vi":"Sai, mọi số thập phân vô hạn đều là số hữu tỉ hết","en":"Wrong, every infinite decimal is actually a rational number","loi":{"vi":"Vẫn có những số thập phân vô hạn không lặp theo chu kì nào như √2 hay π. Những số đó không viết được thành phân số.","en":"Infinite non-repeating decimals like √2 or π cannot be written as fractions and are irrational."}},
            {"vi":"Đúng, vì số hữu tỉ không thể có vô hạn chữ số sau dấu phẩy","en":"Right, because rational numbers cannot have infinitely many digits","loi":{"vi":"Hãy kiểm tra lại phân số 2/3 hay 1/9 khi đổi ra số thập phân để thấy một số hữu tỉ vẫn có thể vô hạn.","en":"Convert 2/3 or 1/9 to a decimal to see that a rational number can have infinite repeating digits."}}],
          {"vi":"Số thập phân vô hạn tuần hoàn như 0,(3) = 1/3 vẫn viết được dưới dạng phân số nên là số hữu tỉ. Chỉ số thập phân vô hạn không tuần hoàn mới là số vô tỉ.","en":"Repeating infinite decimals like 0.(3) = 1/3 can be written as fractions, so they are rational. Only non-repeating infinite decimals are irrational."}),
        q("real-line-tt3", "m7-real", 1,
          {"vi":"Nhìn điểm K trên trục số từ 2 đến 6 (mỗi đơn vị chia 2 phần). Một mảnh đất hình vuông có diện tích là số nguyên S (m²) sao cho cạnh √S nằm giữa 4 và K. Giá trị lớn nhất của S là bao nhiêu?","en":"Look at point K on the number line from 2 to 6 (2 parts per unit). A square plot has whole-number area S (m²) such that its side √S lies between 4 and K. What is the greatest possible value of S?"},
          {"vi":"20","en":"20"},
          [{"vi":"21","en":"21","loi":{"vi":"Hãy bình phương giá trị điểm K rồi so sánh với 21 xem √21 nằm bên trái hay bên phải K.","en":"Square the value of point K and compare with 21 to see whether √21 lies left or right of K."}},
            {"vi":"24","en":"24","loi":{"vi":"Giá trị này so với mốc 5 chứ không phải điểm K nằm giữa 4 và 5. Hãy đọc đúng toạ độ điểm K trước.","en":"This compares against 5 rather than point K between 4 and 5. Read point K's position carefully first."}},
            {"vi":"17","en":"17","loi":{"vi":"17 là giá trị nguyên nhỏ nhất thoả mãn, trong khi đề bài hỏi giá trị lớn nhất của S. Hãy đọc kỹ yêu cầu.","en":"17 is the smallest whole number that fits, whereas the question asks for the greatest value of S."}}],
          {"vi":"Điểm K ứng với 4,5. Vì 4² = 16 và 4,5² = 20,25 nên S phải lớn hơn 16 và nhỏ hơn 20,25. Số nguyên lớn nhất thoả mãn là S = 20.","en":"Point K is 4.5. Since 4² = 16 and 4.5² = 20.25, S lies between 16 and 20.25. The greatest whole number is S = 20."},
          {"loai":"truc","tu":2,"den":6,"chia":2,"diem":[{"vach":5,"nhan":{"vi":"K","en":"K"}}],"alt":{"vi":"Trục số từ 2 đến 6, mỗi đơn vị chia 2 phần, điểm K nằm ở vạch 5 kể từ 2 (tức 4,5).","en":"Number line from 2 to 6 with 2 parts per unit; point K is at tick 5 from 2 (4.5)."}}),
        q("real-line-tt4", "m7-real", 3,
          {"vi":"Để so sánh −√11 và −3,5 trên trục số, bạn An nói −√11 nằm bên trái −3,5, còn bạn Bình nói −√11 nằm bên phải −3,5. Ai đúng và vì sao?","en":"To compare −√11 and −3.5 on the number line, An says −√11 is to the left of −3.5, while Binh says it is to the right. Who is right and why?"},
          {"vi":"Bình đúng vì 3,5² = 12,25 lớn hơn 11 nên −√11 lớn hơn −3,5","en":"Binh is right since 3.5² = 12.25 exceeds 11, so −√11 exceeds −3.5"},
          [{"vi":"An đúng vì 11 lớn hơn 3,5 nên −√11 nằm xa 0 hơn","en":"An is right since 11 exceeds 3.5, so −√11 is farther from 0","loi":{"vi":"Không thể so trực tiếp số 11 trong dấu căn với 3,5 ở ngoài dấu căn. Hãy bình phương cả hai số dương √11 và 3,5 để so.","en":"You cannot compare 11 under the root directly with 3.5 outside it. Square both √11 and 3.5 to compare."}},
            {"vi":"An đúng vì 3,5² = 12,25 lớn hơn 11 nên −√11 nhỏ hơn −3,5","en":"An is right since 3.5² = 12.25 exceeds 11, so −√11 is smaller","loi":{"vi":"Khi đổi sang số âm, chiều so sánh bị đảo ngược: số dương bé hơn khi thêm dấu trừ sẽ nằm gần 0 hơn (bên phải hơn).","en":"Adding minus signs reverses the order: the smaller positive magnitude becomes closer to 0 (further right)."}},
            {"vi":"Cả hai đều sai vì không đặt được số vô tỉ lên trục số","en":"Both are wrong because irrational numbers cannot go on a number line","loi":{"vi":"Mỗi số thực, kể cả số vô tỉ như −√11, đều ứng với đúng một điểm xác định trên trục số thực.","en":"Every real number, including irrational numbers like −√11, has an exact position on the real number line."}}],
          {"vi":"Ta có 3,5² = 12,25 lớn hơn 11 nên √11 nhỏ hơn 3,5. Đổi dấu suy ra −√11 lớn hơn −3,5, tức nằm bên phải −3,5 trên trục số. Vậy Bình đúng.","en":"3.5² = 12.25 exceeds 11, so √11 is less than 3.5. Negating reverses the order: −√11 is greater than −3.5, lying to its right. Binh is right."}),
        q("real-round-tt3", "m7-real", 0,
          {"vi":"Một số thập phân x có đúng hai chữ số sau dấu phẩy. Khi làm tròn x đến hàng phần mười (độ chính xác 0,05), ta thu được 6,4. Giá trị nhỏ nhất có thể của x là bao nhiêu?","en":"A decimal number x has exactly two digits after the decimal point. Rounding x to the nearest tenth gives 6.4. What is the smallest possible value of x?"},
          {"vi":"6,35","en":"6.35"},
          [{"vi":"6,34","en":"6.34","loi":{"vi":"Hãy thử làm tròn 6,34 đến hàng phần mười: chữ số phần trăm nhỏ hơn 5 nên kết quả không tăng lên 6,4 được.","en":"Try rounding 6.34 to the nearest tenth: the hundredths digit is under 5, so it cannot round up to 6.4."}},
            {"vi":"6,36","en":"6.36","loi":{"vi":"Số này làm tròn ra 6,4 nhưng chưa phải nhỏ nhất. Hãy kiểm tra xem chữ số hàng phần trăm bằng đúng 5 thì làm tròn thế nào.","en":"This rounds to 6.4 but is not the smallest. Check how a hundredths digit of 5 rounds."}},
            {"vi":"6,41","en":"6.41","loi":{"vi":"Vẫn còn các số nhỏ hơn 6,4 nhưng khi làm tròn lên vẫn cho kết quả 6,4. Hãy thử các số bắt đầu bằng 6,3.","en":"Numbers below 6.4 can also round up to 6.4. Test numbers starting with 6.3."}}],
          {"vi":"Để làm tròn đến hàng phần mười ra 6,4, số có hai chữ số thập phân nằm từ 6,35 đến 6,44. Vì chữ số phần trăm bằng 5 được làm tròn lên, giá trị nhỏ nhất là 6,35.","en":"Two-decimal numbers rounding to 6.4 range from 6.35 to 6.44. Since 5 rounds up, the smallest possible value is 6.35."}),
        q("real-round-tt4", "m7-real", 2,
          {"vi":"Muốn ước lượng nhanh tiền mua 4,85 kg cam giá 29,4 nghìn đồng/kg, bạn Khoa làm tròn mỗi số đến hàng đơn vị theo sơ đồ như hình. Bạn Khoa sai ở đâu?","en":"To estimate the cost of 4.85 kg of oranges at 29.4 thousand dong/kg, Khoa rounded each number to the nearest whole number as shown. Where is Khoa wrong?"},
          {"vi":"Làm tròn 29,4 lên 30 dù chữ số phần mười bé hơn 5","en":"Rounded 29.4 up to 30 even though its tenths digit is under 5"},
          [{"vi":"Làm tròn 4,85 lên 5 thay vì giữ nguyên thành 4","en":"Rounded 4.85 up to 5 instead of keeping 4","loi":{"vi":"4,85 nằm giữa 4 và 5. Hãy đặt từng số lên trục số, xem nó gần số nguyên nào hơn.","en":"4.85 lies between 4 and 5. Place each number on a number line. Which whole number is it nearer?"}},
            {"vi":"Nhân nhầm 5 · 30 vì kết quả đúng phải là 145","en":"Miscalculated 5 · 30 instead of getting 145","loi":{"vi":"5 · 30 = 150 không sai. Hãy đặt từng số lên trục số, xem nó gần số nguyên nào hơn.","en":"5 · 30 = 150 is right. Place each number on a number line. Which whole number is it nearer?"}},
            {"vi":"Bạn Khoa làm đúng vì ước lượng hợp lí là 150 nghìn","en":"Khoa is right because 150 thousand is the rounded estimate","loi":{"vi":"Hãy đặt từng số lên trục số, xem nó gần số nguyên nào hơn.","en":"Place each number on a number line. Which whole number is it nearer?"}}],
          {"vi":"Làm tròn đến hàng đơn vị: 4,85 thành 5 (vì 8 từ 5 trở lên), còn 29,4 thành 29 (vì 4 bé hơn 5). Tích ước lượng đúng là 5 · 29 = 145 nghìn đồng.","en":"Rounding to whole numbers gives 4.85 → 5 and 29.4 → 29 (since 4 is below 5). The proper estimate is 5 · 29 = 145 thousand dong."},
          {"loai":"day","o":[{"vi":"4,85 kg → 5 kg","en":"4.85 kg → 5 kg"},{"vi":"29,4 nghìn → 30 nghìn","en":"29.4k → 30k"},{"vi":"5 · 30 = 150","en":"5 · 30 = 150"},{"vi":"Ước lượng: 150 nghìn","en":"Estimate: 150k"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Khoa: 4,85 kg thành 5 kg; 29,4 nghìn thành 30 nghìn; 5 · 30 = 150; Ước lượng 150 nghìn.","en":"Four-box flow of Khoa's work: 4.85 kg to 5 kg; 29.4k to 30k; 5 · 30 = 150; Estimate 150k."}})
      ]
    },
    {
      id: "toan7-hb-ti-le", title: {"vi":"Toán 7 · Hai bước: tỉ lệ thức, thuận và nghịch","en":"Maths 7 · Two steps: proportions, direct and inverse"}, goal: GOAL,
      levels: [
        lv("prop-cross", "Nhân chéo trong tỉ lệ thức", "Cross products in a proportion"),
        lv("prop-share", "Chia theo tỉ lệ", "Sharing in a ratio"),
        lv("pq-kind", "Tỉ lệ thuận hay tỉ lệ nghịch", "Direct or inverse proportion"),
        lv("pq-direct", "Cách tính với đại lượng tỉ lệ thuận", "Working with directly proportional quantities"),
        lv("pq-inverse", "Tính với tỉ lệ nghịch", "Working with inverse proportion")
      ],
      questions: [
        q("prop-cross-tt3", "m7-proportion", 2,
          {"vi":"Trên bản vẽ tỉ lệ 1 : 400 của một sân chơi hình chữ nhật, chiều rộng đo được 5 cm và tỉ số rộng : dài bằng 2 : 3. Chiều dài thật của sân chơi ngoài đời là bao nhiêu mét?","en":"On a 1 : 400 scale drawing of a rectangular playground, the width is 5 cm and the width-to-length ratio is 2 : 3. What is the actual length of the playground in metres?"},
          {"vi":"30 m","en":"30 m"},
          [{"vi":"20 m","en":"20 m","loi":{"vi":"Số đo này là chiều rộng thật của sân chơi, chưa phải chiều dài. Hãy dùng tỉ số rộng : dài để tìm chiều dài trước.","en":"This is the actual width of the playground, not the length. Use the width-to-length ratio to find the length first."}},
            {"vi":"300 m","en":"300 m","loi":{"vi":"Số đo bị lệch do đổi sai giữa xăng-ti-mét và mét. Hãy kiểm tra xem 1 mét bằng bao nhiêu xăng-ti-mét.","en":"This is off from converting centimetres to metres incorrectly. Recall how many centimetres make 1 metre."}},
            {"vi":"24 m","en":"24 m","loi":{"vi":"Tỉ số 2 : 3 không có nghĩa là chiều dài chỉ hơn chiều rộng 1 cm. Hãy kiểm tra lại bằng tích chéo của hai tỉ số.","en":"A 2 : 3 ratio does not mean length is just 1 cm more than width. Check using cross products."}}],
          {"vi":"Từ 2/3 = 5/d, nhân chéo được d = 5 · 3 : 2 = 7,5 cm trên bản vẽ. Chiều dài thật là 7,5 · 400 = 3 000 cm = 30 m.","en":"From 2/3 = 5/d, cross-multiplying gives d = 5 · 3 ÷ 2 = 7.5 cm on the plan. Actual length is 7.5 · 400 = 3 000 cm = 30 m."}),
        q("prop-cross-tt4", "m7-proportion", 0,
          {"vi":"Công thức pha nước cam chuẩn dùng 4 thìa đường cho 7 cốc nước. Khi có 16 thìa đường, bạn Bảo tìm số cốc nước theo sơ đồ như hình. Bạn Bảo sai ở đâu?","en":"An orange-drink recipe uses 4 spoons of sugar for 7 cups of water. With 16 spoons of sugar, Bao finds the cups of water as shown. Where is Bao wrong?"},
          {"vi":"Cộng thêm 12 vào cả hai số làm đổi tỉ số","en":"Adding 12 to both numbers changes the ratio"},
          [{"vi":"Tính sai hiệu 16 − 4 vì kết quả đúng phải là 11","en":"Miscalculated 16 − 4 instead of getting 11","loi":{"vi":"Phép trừ 16 − 4 = 12 không sai. Hãy thử xem mỗi thìa đường ứng với bao nhiêu cốc nước ở hai lần pha.","en":"16 − 4 = 12 is right. Find how much water goes with each spoon in both mixes."}},
            {"vi":"Cộng nhầm 7 + 12 vì kết quả đúng phải là 20","en":"Miscalculated 7 + 12 instead of getting 20","loi":{"vi":"Phép cộng 7 + 12 = 19 đúng, nhưng tỉ số 16/19 không bằng 4/7. Hãy kiểm tra xem hai tỉ số có lập thành tỉ lệ thức không.","en":"7 + 12 = 19 is right, yet 16/19 does not equal 4/7. Check whether the two ratios form a proportion."}},
            {"vi":"Bạn Bảo làm đúng vì hai tỉ số cùng tăng 12","en":"Bao is right because both numbers increased by 12","loi":{"vi":"Hãy so sánh hai tích chéo 4 · 19 và 7 · 16 xem hai tỉ số có bằng nhau không.","en":"Compare the cross products 4 · 19 and 7 · 16 to see if the two ratios are equal."}}],
          {"vi":"Muốn giữ đúng tỉ lệ 4/7 = 16/x, phải dùng tích chéo: x = 7 · 16 : 4 = 28 cốc. Cộng thêm 12 vào cả tử và mẫu làm đổi tỉ số.","en":"To keep 4/7 = 16/x, cross-multiply: x = 7 · 16 ÷ 4 = 28 cups. Adding 12 to both terms changes the ratio."},
          {"loai":"day","o":[{"vi":"Chuẩn: 4 thìa, 7 cốc","en":"Base: 4 spoons, 7 cups"},{"vi":"16 − 4 = 12 (thìa)","en":"16 − 4 = 12 (spoons)"},{"vi":"7 + 12 = 19 (cốc)","en":"7 + 12 = 19 (cups)"},{"vi":"Cần 19 cốc nước","en":"Need 19 cups"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Bảo: Chuẩn 4 thìa, 7 cốc; 16 − 4 = 12 (thìa); 7 + 12 = 19 (cốc); Cần 19 cốc nước.","en":"Four-box flow of Bao's work: Base 4 spoons, 7 cups; 16 − 4 = 12; 7 + 12 = 19; Need 19 cups."}}),
        q("prop-share-tt3", "m7-proportion", 3,
          {"vi":"Ba đội tình nguyện chia số túi hạt giống theo tỉ lệ 2 : 3 : 5 và dùng 4 xe đẩy để chở. Biết đội nhiều nhất nhận hơn đội ít nhất 36 túi. Tổng số túi hạt giống của cả ba đội là bao nhiêu?","en":"Three volunteer teams share seed bags in the ratio 2 : 3 : 5 using 4 carts. The largest share has 36 more bags than the smallest. How many seed bags are there in total?"},
          {"vi":"120 túi","en":"120 bags"},
          [{"vi":"180 túi","en":"180 bags","loi":{"vi":"Số túi ứng với một phần bị tính quá lớn. Hãy kiểm tra xem hiệu giữa đội nhiều nhất và ít nhất ứng với mấy phần.","en":"The value of one part was calculated too large. Check how many parts the difference between largest and smallest represents."}},
            {"vi":"72 túi","en":"72 bags","loi":{"vi":"Cách tính này chưa tìm đúng giá trị một phần từ hiệu số phần. Hãy thử chia 72 theo tỉ lệ 2 : 3 : 5 để tự kiểm tra.","en":"This does not find one part correctly from the difference in parts. Try splitting 72 in the ratio 2 : 3 : 5 to check."}},
            {"vi":"60 túi","en":"60 bags","loi":{"vi":"Đây mới là số túi của riêng đội nhận nhiều nhất, chưa phải tổng cả ba đội. Hãy cộng số phần của cả ba đội.","en":"This is only the largest team's share, not all three teams combined. Sum the parts for all three teams."}}],
          {"vi":"Hiệu số phần của đội nhiều nhất và ít nhất là 5 − 2 = 3 phần, ứng với 36 túi, nên 1 phần là 12 túi. Tổng 2 + 3 + 5 = 10 phần là 120 túi. 4 xe đẩy là dữ kiện thừa.","en":"The difference is 5 − 2 = 3 parts = 36 bags, so 1 part is 12 bags. Total is (2 + 3 + 5) · 12 = 120 bags. The 4 carts are extra."}),
        q("prop-share-tt4", "m7-proportion", 1,
          {"vi":"Nhìn bảng bốn cách chia tiền thưởng (nghìn đồng) cho hai nhóm. Cách chia nào đúng tỉ lệ 3 : 4 và có hiệu số tiền giữa hai nhóm đúng 150 nghìn đồng?","en":"Look at the table of four ways to split a prize (thousand dong) between two groups. Which split follows the ratio 3 : 4 and has a difference of 150 thousand dong?"},
          {"vi":"Cách B","en":"Split B"},
          [{"vi":"Cách A","en":"Split A","loi":{"vi":"Cách chia này đúng tỉ lệ 3 : 4 nhưng hiệu giữa hai nhóm chưa đủ 150 nghìn đồng. Hãy kiểm tra cả hai điều kiện.","en":"This split matches 3 : 4, but the difference is under 150 thousand dong. Check both conditions."}},
            {"vi":"Cách C","en":"Split C","loi":{"vi":"Hiệu hai nhóm đúng 150 nghìn đồng nhưng tỉ số hai số không bằng 3 : 4. Hãy thử kiểm tra bằng tích chéo.","en":"The difference is 150 thousand dong, but the ratio is not 3 : 4. Check with cross products."}},
            {"vi":"Cách D","en":"Split D","loi":{"vi":"Cách này giữ đúng tỉ lệ 3 : 4 nhưng chênh lệch hai nhóm lớn hơn 150 nghìn đồng. Hãy tính lại hiệu hai cột.","en":"This keeps the 3 : 4 ratio, but the gap exceeds 150 thousand dong. Recalculate the difference."}}],
          {"vi":"Ở Cách B, 450/600 = 3/4 và 600 − 450 = 150 nghìn đồng, thoả cả hai điều kiện. Ba cách kia đều không đạt một trong hai điều kiện.","en":"In Split B, 450/600 = 3/4 and 600 − 450 = 150 thousand dong, meeting both rules. The other three each fail one condition."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Split"},{"vi":"Nhóm 1","en":"Group 1"},{"vi":"Nhóm 2","en":"Group 2"}],"hang":[[{"vi":"Cách A","en":"Split A"},{"vi":"300","en":"300"},{"vi":"400","en":"400"}],[{"vi":"Cách B","en":"Split B"},{"vi":"450","en":"450"},{"vi":"600","en":"600"}],[{"vi":"Cách C","en":"Split C"},{"vi":"400","en":"400"},{"vi":"550","en":"550"}],[{"vi":"Cách D","en":"Split D"},{"vi":"600","en":"600"},{"vi":"800","en":"800"}]],"alt":{"vi":"Bảng bốn cách chia (nghìn đồng): A 300 và 400; B 450 và 600; C 400 và 550; D 600 và 800.","en":"Table of four splits (thousand dong): A 300 and 400; B 450 and 600; C 400 and 550; D 600 and 800."}}),
        q("pq-kind-tt3", "m7-proportional", 1,
          {"vi":"Một hãng giao hàng thu phí mở đơn cố định cộng thêm 12 nghìn đồng cho mỗi ki-lô-mét (giả sử). Đơn đi 4 km hết 63 nghìn đồng. Phí mở đơn là bao nhiêu và tổng tiền có tỉ lệ thuận với quãng đường không?","en":"A delivery service charges a fixed base fee plus 12 thousand dong per km. A 4 km order costs 63 thousand dong. What is the base fee, and is total cost directly proportional to distance?"},
          {"vi":"15 nghìn đồng, không tỉ lệ thuận","en":"15 thousand dong, not directly proportional"},
          [{"vi":"15 nghìn đồng, có tỉ lệ thuận","en":"15 thousand dong, directly proportional","loi":{"vi":"Phí mở đơn đúng nhưng hãy tính thử thương tiền : quãng đường ở hai mức 1 km và 4 km xem có giữ nguyên không.","en":"The base fee is right, but check whether the ratio cost ÷ distance stays constant for 1 km and 4 km."}},
            {"vi":"12 nghìn đồng, không tỉ lệ thuận","en":"12 thousand dong, not directly proportional","loi":{"vi":"12 nghìn đồng là giá cho mỗi ki-lô-mét, không phải phí mở đơn. Hãy tính tổng tiền cho 4 km trước rồi so với 63 nghìn.","en":"12 thousand dong is the per-km rate, not the base fee. Find the distance charge for 4 km first."}},
            {"vi":"51 nghìn đồng, không tỉ lệ thuận","en":"51 thousand dong, not directly proportional","loi":{"vi":"Cách này mới trừ tiền của 1 km thay vì đủ 4 km. Hãy tính đủ phần tiền theo quãng đường cho cả 4 km.","en":"This subtracts only 1 km instead of all 4 km. Calculate the full distance charge for 4 km."}}],
          {"vi":"Tiền cho 4 km là 4 · 12 = 48 nghìn đồng, nên phí mở đơn là 63 − 48 = 15 nghìn đồng. Vì có thêm 15 nghìn cố định nên tỉ số tiền : km thay đổi, không tỉ lệ thuận.","en":"4 km costs 4 · 12 = 48 thousand dong, so the base fee is 63 − 48 = 15 thousand dong. With a fixed fee, cost ÷ distance varies, so it is not directly proportional."}),
        q("pq-kind-tt4", "m7-proportional", 3,
          {"vi":"Nhìn bảng số trang đã đọc và số trang còn lại của một quyển truyện. Bạn My nói: \"Số trang đã đọc tăng thì số trang còn lại giảm, nên hai đại lượng này tỉ lệ nghịch.\" Bạn My nói đúng hay sai?","en":"Look at the table of pages read and pages left in a book. My says: \"As pages read increase, pages left decrease, so they are inversely proportional.\" Is My right or wrong?"},
          {"vi":"Sai, vì tích hai cột thay đổi dù tổng không đổi","en":"Wrong, because the product changes even though the sum stays constant"},
          [{"vi":"Đúng, vì một đại lượng tăng thì đại lượng kia giảm","en":"Right, because one quantity increases while the other decreases","loi":{"vi":"Một bên tăng, một bên giảm chưa đủ kết luận tỉ lệ nghịch. Hãy thử nhân hai số ở từng dòng trong bảng rồi so sánh.","en":"One rising while the other falls is not enough for inverse proportion. Multiply the two numbers in each row and compare."}},
            {"vi":"Đúng, vì hai đại lượng có tổng luôn bằng 120","en":"Right, because the two quantities always add up to 120","loi":{"vi":"Tỉ lệ nghịch đòi hỏi tích không đổi chứ không phải tổng không đổi. Hãy kiểm tra tích x · y ở mỗi ngày.","en":"Inverse proportion requires a constant product, not a constant sum. Check the product in each row."}},
            {"vi":"Sai, hai đại lượng này thực ra tỉ lệ thuận với nhau","en":"Wrong, these two quantities are actually directly proportional","loi":{"vi":"Tỉ lệ thuận cần thương hai cột giữ nguyên ở mọi dòng. Hãy thử tính thương hai cột xem có bằng nhau không.","en":"Direct proportion requires a constant ratio across rows. Check whether the quotient stays the same."}}],
          {"vi":"Tích ở ba ngày lần lượt là 20 · 100 = 2 000; 40 · 80 = 3 200; 60 · 60 = 3 600, không bằng nhau. Vậy hai đại lượng không tỉ lệ nghịch dù tổng luôn bằng 120.","en":"The row products are 20 · 100 = 2 000, 40 · 80 = 3 200, and 60 · 60 = 3 600, which are not equal. So they are not inversely proportional."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Đã đọc","en":"Read"},{"vi":"Còn lại","en":"Left"}],"hang":[[{"vi":"Ngày 1","en":"Day 1"},{"vi":"20","en":"20"},{"vi":"100","en":"100"}],[{"vi":"Ngày 2","en":"Day 2"},{"vi":"40","en":"40"},{"vi":"80","en":"80"}],[{"vi":"Ngày 3","en":"Day 3"},{"vi":"60","en":"60"},{"vi":"60","en":"60"}]],"alt":{"vi":"Bảng đọc sách: Ngày 1 đọc 20 còn 100; Ngày 2 đọc 40 còn 80; Ngày 3 đọc 60 còn 60.","en":"Reading table: Day 1 read 20 left 100; Day 2 read 40 left 80; Day 3 read 60 left 60."}}),
        q("pq-direct-tt3", "m7-proportional", 0,
          {"vi":"Tiền mua dây điện tỉ lệ thuận với độ dài dây (giả sử). Bác thợ mua 6 m dây hết 132 nghìn đồng rồi mua thêm cùng loại dây hết 198 nghìn đồng nữa. Bác mua thêm mấy mét dây?","en":"Wire cost is directly proportional to length. An electrician buys 6 m for 132 thousand dong, then buys more of the same wire for 198 thousand dong. How many more metres?"},
          {"vi":"9 m","en":"9 m"},
          [{"vi":"15 m","en":"15 m","loi":{"vi":"Đây là tổng số mét dây cả hai lần mua, nhưng đề chỉ hỏi độ dài mua thêm lần sau. Hãy đọc kỹ câu hỏi.","en":"This is the total length from both purchases, whereas the question asks only for the extra length bought later."}},
            {"vi":"4 m","en":"4 m","loi":{"vi":"Lần sau trả nhiều tiền hơn lần đầu nên độ dài dây phải dài hơn 6 m. Hãy kiểm tra lại tỉ lệ thuận hay nghịch.","en":"More money was spent the second time, so the extra wire must be longer than 6 m. Check direct vs. inverse proportion."}},
            {"vi":"11 m","en":"11 m","loi":{"vi":"Hãy tìm giá tiền đúng của 1 m dây từ lần mua đầu rồi nhân thử với số mét này xem có ra 198 nghìn đồng không.","en":"Find the unit price of 1 m from the first purchase, then multiply by this length to see if it gives 198 thousand."}}],
          {"vi":"Giá 1 m dây là 132 : 6 = 22 nghìn đồng. Độ dài dây mua thêm là 198 : 22 = 9 m.","en":"Each metre costs 132 ÷ 6 = 22 thousand dong. The extra wire is 198 ÷ 22 = 9 m. The 2 pliers are extra information."}),
        q("pq-direct-tt4", "m7-proportional", 2,
          {"vi":"Nhìn bảng giá bán vải tại bốn quầy (tiền tỉ lệ thuận với số mét ở từng quầy, đơn vị nghìn đồng). Quầy nào có giá dưới 50 nghìn/m và mua được 8 m không quá 380 nghìn đồng?","en":"Look at fabric prices at four stalls (cost proportional to metres, in thousand dong). Which stall charges under 50 thousand/m and sells 8 m for at most 380 thousand dong?"},
          {"vi":"Quầy C","en":"Stall C"},
          [{"vi":"Quầy A","en":"Stall A","loi":{"vi":"Tính giá 1 m của quầy này sẽ thấy vượt quá 50 nghìn đồng. Hãy tìm đơn giá từng quầy trước khi so.","en":"The price per metre here exceeds 50 thousand dong. Find each stall's unit price before comparing."}},
            {"vi":"Quầy B","en":"Stall B","loi":{"vi":"Đơn giá quầy này dưới 50 nghìn/m nhưng khi mua đủ 8 m thì tổng tiền lại vượt 380 nghìn đồng. Hãy tính tiền cho 8 m.","en":"The unit price is under 50 thousand/m, yet 8 m exceeds 380 thousand dong. Calculate the cost for 8 m."}},
            {"vi":"Quầy D","en":"Stall D","loi":{"vi":"Giá mỗi mét đạt điều kiện đầu nhưng tổng tiền mua 8 m vẫn hơi quá 380 nghìn đồng. Hãy kiểm tra lại tích với 8.","en":"The unit price meets the first rule, but 8 m still slightly exceeds 380 thousand dong. Recheck the 8 m cost."}}],
          {"vi":"Quầy C có đơn giá 276 : 6 = 46 nghìn/m (dưới 50) và 8 m giá 46 · 8 = 368 nghìn (không quá 380), đạt cả hai điều kiện.","en":"Stall C charges 276 ÷ 6 = 46 thousand/m (under 50) and 8 m costs 46 · 8 = 368 thousand (at most 380), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Quầy","en":"Stall"},{"vi":"Số mét","en":"Metres"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Quầy A","en":"Stall A"},{"vi":"4 m","en":"4 m"},{"vi":"208","en":"208"}],[{"vi":"Quầy B","en":"Stall B"},{"vi":"5 m","en":"5 m"},{"vi":"245","en":"245"}],[{"vi":"Quầy C","en":"Stall C"},{"vi":"6 m","en":"6 m"},{"vi":"276","en":"276"}],[{"vi":"Quầy D","en":"Stall D"},{"vi":"3 m","en":"3 m"},{"vi":"144","en":"144"}]],"alt":{"vi":"Bảng giá vải (nghìn đồng): Quầy A 4 m giá 208; Quầy B 5 m giá 245; Quầy C 6 m giá 276; Quầy D 3 m giá 144.","en":"Fabric price table (thousand dong): Stall A 4 m for 208; B 5 m for 245; C 6 m for 276; D 3 m for 144."}}),
        q("pq-inverse-tt3", "m7-proportional", 2,
          {"vi":"Một nhóm công nhân làm nhanh như nhau dự định lát xong sân trong 15 giờ. Sau khi bổ sung thêm 6 người, cả nhóm làm xong chỉ hết 10 giờ. Số công nhân ban đầu của nhóm là bao nhiêu?","en":"A crew of equally fast workers planned to pave a yard in 15 hours. After adding 6 workers, the crew finished in 10 hours. How many workers were in the original crew?"},
          {"vi":"12 người","en":"12 workers"},
          [{"vi":"18 người","en":"18 workers","loi":{"vi":"Đây là tổng số công nhân sau khi đã bổ sung thêm người, chưa phải số người lúc đầu. Hãy so sánh lại hai mốc thời gian.","en":"This is the total crew size after adding workers, not the original crew. Compare the two time periods."}},
            {"vi":"9 người","en":"9 workers","loi":{"vi":"Số người và số giờ tỉ lệ nghịch nên không lấy thời gian dự định trừ số người thêm. Hãy thử tính tổng công việc ở hai trường hợp.","en":"Workers and hours are inversely proportional, so subtracting added workers from planned hours does not work. Compare total worker-hours."}},
            {"vi":"5 người","en":"5 workers","loi":{"vi":"Hiệu hai mốc thời gian không bằng số công nhân ban đầu. Hãy kiểm tra xem tích số người với số giờ có giữ nguyên không.","en":"The difference between the two times is not the starting crew. Check whether the product of workers and hours stays constant."}}],
          {"vi":"Số người và thời gian tỉ lệ nghịch nên tỉ số người đầu : người sau bằng 10 : 15 = 2 : 3. Hiệu 3 − 2 = 1 phần ứng với 6 người, nên lúc đầu có 2 · 6 = 12 người.","en":"Since workers and hours are inversely proportional, the ratio of initial to final workers is 10 : 15 = 2 : 3. The 1-part gap is 6 workers, so initially there were 2 · 6 = 12 workers."}),
        q("pq-inverse-tt4", "m7-proportional", 0,
          {"vi":"Cần bơm đầy bể chứa 120 m³ nước. Nhìn bảng bốn phương án dùng máy bơm cùng loại. Phương án nào bơm đầy bể trong không quá 5 giờ mà dùng không quá 4 máy?","en":"A 120 m³ tank must be filled using identical pumps. Look at the four plans. Which plan fills the tank in at most 5 hours while using at most 4 pumps?"},
          {"vi":"Cách 3","en":"Plan 3"},
          [{"vi":"Cách 1","en":"Plan 1","loi":{"vi":"Phương án này bơm đầy bể rất nhanh nhưng vượt quá giới hạn 4 máy bơm. Hãy đối chiếu cả hai điều kiện.","en":"This plan fills the tank quickly, but it exceeds the 4-pump limit. Check both conditions."}},
            {"vi":"Cách 2","en":"Plan 2","loi":{"vi":"Số máy nằm trong giới hạn nhưng thời gian bơm đầy bể vượt quá 5 giờ. Hãy tính tổng lưu lượng mỗi giờ rồi chia 120.","en":"The pump count fits, but filling takes over 5 hours. Find total hourly flow and divide 120 by it."}},
            {"vi":"Cách 4","en":"Plan 4","loi":{"vi":"Phương án này dùng ít máy nhất nhưng mất nhiều hơn 5 giờ để đầy bể. Hãy tính thời gian bơm của từng cách.","en":"This uses the fewest pumps, yet takes over 5 hours to fill. Calculate the time for each plan."}}],
          {"vi":"Cách 3 dùng 4 máy, mỗi máy 6 m³/giờ nên tổng 24 m³/giờ, bơm đầy bể trong 120 : 24 = 5 giờ, thoả cả hai điều kiện.","en":"Plan 3 uses 4 pumps at 6 m³/h each (24 m³/h total), filling the tank in 120 ÷ 24 = 5 hours, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Plan"},{"vi":"Số máy","en":"Pumps"},{"vi":"1 máy/h","en":"Per pump"}],"hang":[[{"vi":"Cách 1","en":"Plan 1"},{"vi":"5","en":"5"},{"vi":"6 m³","en":"6 m³"}],[{"vi":"Cách 2","en":"Plan 2"},{"vi":"4","en":"4"},{"vi":"5 m³","en":"5 m³"}],[{"vi":"Cách 3","en":"Plan 3"},{"vi":"4","en":"4"},{"vi":"6 m³","en":"6 m³"}],[{"vi":"Cách 4","en":"Plan 4"},{"vi":"3","en":"3"},{"vi":"5 m³","en":"5 m³"}]],"alt":{"vi":"Bảng bốn phương án bơm: Cách 1 dùng 5 máy 6 m³/h; Cách 2 dùng 4 máy 5 m³/h; Cách 3 dùng 4 máy 6 m³/h; Cách 4 dùng 3 máy 5 m³/h.","en":"Table of four plans: Plan 1 uses 5 pumps at 6 m³/h; Plan 2 uses 4 at 5; Plan 3 uses 4 at 6; Plan 4 uses 3 at 5."}})
      ]
    },
    {
      id: "toan7-hb-xac-suat-du-lieu", title: {"vi":"Toán 7 · Hai bước: xác suất và dữ liệu","en":"Maths 7 · Two steps: probability and data"}, goal: GOAL,
      levels: [
        lv("prob-kind", "Biến cố chắc chắn, không thể, ngẫu nhiên", "Certain, impossible and random events"),
        lv("prob-value", "Xác suất với các phần bằng nhau", "Probability from equal parts"),
        lv("dp-check", "Số liệu vô lí và biểu đồ gây hiểu lầm", "Invalid data and misleading charts"),
        lv("dp-decide", "Cách đặt câu hỏi và quyết định từ dữ liệu", "Asking statistical questions and deciding from data")
      ],
      questions: [
        q("prob-kind-tt3", "m7-probability", 3,
          {"vi":"Một hộp chứa 6 tấm thẻ giống nhau ghi các số 3, 5, 7, 8, 10 và 12. Muốn biến cố \"rút ngẫu nhiên 1 thẻ được số chẵn\" trở thành biến cố chắc chắn, cần lấy bớt ra ít nhất những thẻ nào?","en":"A box holds 6 identical cards numbered 3, 5, 7, 8, 10, and 12. To make \"drawing an even number\" a certain event, which cards must be removed at minimum?"},
          {"vi":"Bỏ ít nhất 3 thẻ là 3, 5 và 7","en":"Remove at least 3 cards: 3, 5, and 7"},
          [{"vi":"Bỏ ít nhất 3 thẻ là 8, 10 và 12","en":"Remove at least 3 cards: 8, 10, and 12","loi":{"vi":"Nếu bỏ nhóm thẻ này thì trong hộp không còn số chẵn nào, biến cố trở thành không thể. Hãy giữ lại các số làm biến cố xảy ra.","en":"Removing these leaves no even numbers, making the event impossible. Keep the cards that make the event happen."}},
            {"vi":"Chỉ cần bỏ 1 thẻ số 3 là đủ","en":"Removing just card 3 is enough","loi":{"vi":"Trong hộp vẫn còn số lẻ khác nên vẫn có khả năng rút trúng số lẻ. Biến cố chắc chắn không được còn ngoại lệ nào.","en":"Odd cards still remain, so drawing an odd number is still possible. A certain event allows no exceptions."}},
            {"vi":"Không thể biến thành biến cố chắc chắn","en":"It cannot become a certain event","loi":{"vi":"Hãy kiểm tra lại: khi mọi thẻ còn lại trong hộp đều là số chẵn thì lần rút nào cũng ra số chẵn.","en":"Check again: once every remaining card in the box is even, every draw must give an even number."}}],
          {"vi":"Để rút được số chẵn luôn xảy ra, trong hộp không được còn thẻ số lẻ nào. Ta phải bỏ hết 3 thẻ lẻ là 3, 5 và 7, chỉ giữ lại 8, 10 và 12.","en":"For drawing an even number to always occur, no odd cards may remain. We must remove all 3 odd cards (3, 5, and 7), leaving only 8, 10, and 12."}),
        q("prob-kind-tt4", "m7-probability", 1,
          {"vi":"Nhìn bảng số thẻ màu giống nhau về kích cỡ trong túi trò chơi. Bạn Linh nói: \"Túi có 3 màu nên xác suất rút được thẻ màu vàng bằng 1/3.\" Nhận xét nào đúng?","en":"Look at the table of equal-sized coloured cards in a game bag. Linh says: \"There are 3 colours, so the probability of drawing yellow is 1/3.\" Which statement is right?"},
          {"vi":"Sai, ba màu không đồng khả năng vì số thẻ khác nhau","en":"Wrong, the three colours are not equally likely because counts differ"},
          [{"vi":"Đúng, có đúng 3 màu nên mỗi màu có xác suất 1/3","en":"Right, with 3 colours each colour has probability 1/3","loi":{"vi":"Quy tắc 1/k chỉ dùng khi k biến cố có khả năng xảy ra như nhau. Hãy so sánh số thẻ của từng màu trong bảng.","en":"The 1/k rule only applies when all k outcomes are equally likely. Compare the card counts for each colour."}},
            {"vi":"Sai, vì thẻ vàng ít nhất nên đó là biến cố không thể","en":"Wrong, yellow has the fewest cards so it is impossible","loi":{"vi":"Trong túi vẫn có thẻ vàng nên vẫn có thể rút trúng. Biến cố ít khả năng vẫn là biến cố ngẫu nhiên.","en":"There are still yellow cards in the bag, so drawing one is possible. A low-chance event is still random."}},
            {"vi":"Sai, xác suất rút thẻ vàng phải là 1/2 vì có 2 thẻ","en":"Wrong, yellow must have probability 1/2 since there are 2 cards","loi":{"vi":"Xác suất cần so số thẻ vàng với tổng số thẻ trong túi, không lấy nghịch đảo của số thẻ vàng.","en":"Probability compares yellow cards to the total cards in the bag, not the reciprocal of the yellow count."}}],
          {"vi":"Túi có 4 đỏ, 4 xanh và 2 vàng (tổng 10 thẻ), nên ba màu không đồng khả năng. Xác suất rút thẻ vàng là 2/10 = 1/5 chứ không phải 1/3.","en":"The bag has 4 red, 4 blue, and 2 yellow (10 total), so the colours are not equally likely. Yellow has probability 2/10 = 1/5, not 1/3."},
          {"loai":"bang","cot":[{"vi":"Màu thẻ","en":"Colour"},{"vi":"Số thẻ","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},{"vi":"4","en":"4"}],[{"vi":"Xanh","en":"Blue"},{"vi":"4","en":"4"}],[{"vi":"Vàng","en":"Yellow"},{"vi":"2","en":"2"}]],"alt":{"vi":"Bảng số thẻ màu trong túi: Đỏ 4 thẻ, Xanh 4 thẻ, Vàng 2 thẻ.","en":"Table of cards in the bag: Red 4, Blue 4, Yellow 2."}}),
        q("prob-value-tt3", "m7-probability", 1,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ các màu phiếu giống hệt nhau trong một hộp bốc thăm (giả sử). Biết trong hộp có đúng 8 phiếu màu Vàng. Hộp có tất cả bao nhiêu phiếu?","en":"The pie chart shows the percentages of identical coloured tickets in a raffle box. There are 8 Yellow tickets in the box. How many tickets are in the box in total?"},
          {"vi":"40 phiếu","en":"40 tickets"},
          [{"vi":"20 phiếu","en":"20 tickets","loi":{"vi":"20 là phần trăm của phiếu Vàng chứ không phải tổng số phiếu. Hãy thử tính 20% của 20 xem có ra đúng 8 phiếu không.","en":"20 is the percentage of Yellow tickets, not the total count. Check whether 20% of 20 equals 8 tickets."}},
            {"vi":"32 phiếu","en":"32 tickets","loi":{"vi":"Hãy kiểm tra lại 20% ứng với mấy phần của cả hình tròn 100%, rồi thử tính lại 20% của 32.","en":"Check what fraction of 100% equals 20%, then test whether 20% of 32 gives 8."}},
            {"vi":"160 phiếu","en":"160 tickets","loi":{"vi":"Cách tính này quên đổi 20% thành 20/100 khi tính ngược. Hãy thử tính 20% của 160 để đối chiếu với 8 phiếu.","en":"This forgets that 20% means 20/100. Test 20% of 160 to see if it matches 8 tickets."}}],
          {"vi":"Phiếu Vàng chiếm 20% = 1/5 tổng số phiếu và có 8 phiếu. Vậy tổng số phiếu trong hộp là 8 · 5 = 40 phiếu.","en":"Yellow tickets make up 20% = 1/5 of the total and count 8 tickets. Thus the total is 8 · 5 = 40 tickets."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Đỏ","en":"Red"}},{"so":25,"nhan":{"vi":"Xanh","en":"Blue"}},{"so":20,"nhan":{"vi":"Vàng","en":"Yellow"}},{"so":15,"nhan":{"vi":"Trắng","en":"White"}}],"alt":{"vi":"Biểu đồ hình quạt tròn tỉ lệ phiếu: Đỏ 40%, Xanh 25%, Vàng 20%, Trắng 15%.","en":"Pie chart of ticket colours: Red 40%, Blue 25%, Yellow 20%, White 15%."}}),
        q("prob-value-tt4", "m7-probability", 3,
          {"vi":"Ở hội chợ có hai hộp bốc thăm cùng có 1 phiếu trúng: Hộp A gồm 15 phiếu, Hộp B gồm 12 phiếu nhưng vừa được bỏ thêm 6 phiếu trắng. Bạn Hải nói Hộp B vẫn dễ trúng hơn. Hải đúng hay sai?","en":"At a fair, two raffle boxes each have 1 winning ticket: Box A has 15 tickets, and Box B had 12 tickets before 6 blank tickets were added. Hai says Box B is still easier to win. Is Hai right?"},
          {"vi":"Sai, Hộp A dễ trúng hơn vì 1/15 lớn hơn 1/18","en":"Wrong, Box A is easier to win since 1/15 exceeds 1/18"},
          [{"vi":"Đúng, vì ban đầu Hộp B chỉ có 12 phiếu ít hơn 15","en":"Right, because Box B originally had 12 tickets, fewer than 15","loi":{"vi":"Khi bỏ thêm phiếu trắng, tổng số phiếu đồng khả năng của Hộp B đã tăng lên. Hãy tính lại xác suất sau khi thêm.","en":"Adding blank tickets increases the total outcomes in Box B. Recalculate its probability after adding them."}},
            {"vi":"Đúng, vì sau khi thêm thì 1/18 lớn hơn 1/15","en":"Right, because after adding tickets 1/18 is larger than 1/15","loi":{"vi":"Với hai phân số cùng tử là 1, mẫu càng lớn thì phân số càng bé. Hãy so sánh lại 1/18 và 1/15.","en":"For fractions with numerator 1, a larger denominator means a smaller value. Compare 1/18 and 1/15 again."}},
            {"vi":"Sai, hai hộp dễ trúng như nhau vì đều có 1 phiếu trúng","en":"Wrong, both boxes are equally likely since each has 1 winner","loi":{"vi":"Cùng có 1 phiếu trúng nhưng tổng số phiếu hai hộp khác nhau nên xác suất trúng không bằng nhau.","en":"Having 1 winning ticket each does not equalise probabilities when the total ticket counts differ."}}],
          {"vi":"Sau khi thêm 6 phiếu trắng, Hộp B có 12 + 6 = 18 phiếu nên xác suất trúng là 1/18. Hộp A có xác suất 1/15 lớn hơn 1/18, nên Hải nói sai.","en":"After adding 6 blank tickets, Box B has 12 + 6 = 18 tickets, giving probability 1/18. Box A has 1/15, which is greater than 1/18, so Hai is wrong."}),
        q("dp-check-tt3", "m7-data-problems", 0,
          {"vi":"Biểu đồ đoạn thẳng ghi doanh thu (triệu đồng) năm tháng đầu năm của một hiệu sách (giả sử). Nếu một tờ quảng cáo vẽ lại biểu đồ này với trục đứng cắt từ 30 triệu, thì chiều cao điểm Tháng 5 gấp mấy lần điểm Tháng 1 trên hình mới?","en":"The line graph shows a bookstore's revenue (million dong) for five months. If an ad redraws it with the vertical axis starting at 30 million, how many times higher will Month 5 look than Month 1?"},
          {"vi":"4 lần","en":"4 times"},
          [{"vi":"2 lần","en":"2 times","loi":{"vi":"Tỉ số gần 2 lần là khi trục đứng bắt đầu từ 0. Khi trục cắt từ 30, chiều cao hiển thị của mỗi điểm đều bị bớt đi 30.","en":"Nearly 2 times is for an axis starting at 0. Starting at 30 subtracts 30 from each point's displayed height."}},
            {"vi":"3 lần","en":"3 times","loi":{"vi":"30 triệu là hiệu giữa Tháng 5 và Tháng 1, không phải chiều cao hiển thị của điểm Tháng 5 tính từ vạch 30. Hãy tính chiều cao từng điểm từ vạch 30.","en":"30 million is the gap between Month 5 and Month 1, not Month 5's height above 30. Measure both heights from 30."}},
            {"vi":"7 lần","en":"7 times","loi":{"vi":"Cả hai điểm đều được đo từ mốc 30 chứ không chỉ riêng điểm Tháng 1. Hãy tính lại độ cao điểm Tháng 5 tính từ vạch 30.","en":"Both points are measured from 30, not just Month 1. Recalculate Month 5's displayed height above 30."}}],
          {"vi":"Tháng 1 là 40 triệu và Tháng 5 là 70 triệu. Khi trục đứng bắt đầu từ 30, độ cao hiển thị lần lượt là 40 − 30 = 10 và 70 − 30 = 40, trông gấp 40 : 10 = 4 lần.","en":"Month 1 is 40 million and Month 5 is 70 million. From an axis base of 30, displayed heights are 10 and 40, looking 40 ÷ 10 = 4 times as tall."},
          {"loai":"gap","donVi":{"vi":"triệu","en":"M"},"vach":10,"diem":[{"so":40,"nhan":{"vi":"T1","en":"M1"}},{"so":50,"nhan":{"vi":"T2","en":"M2"}},{"so":45,"nhan":{"vi":"T3","en":"M3"}},{"so":60,"nhan":{"vi":"T4","en":"M4"}},{"so":70,"nhan":{"vi":"T5","en":"M5"}}],"alt":{"vi":"Biểu đồ đoạn thẳng doanh thu (triệu đồng): T1 là 40, T2 là 50, T3 là 45, T4 là 60, T5 là 70.","en":"Line graph of revenue (million dong): M1 40, M2 50, M3 45, M4 60, M5 70."}}),
        q("dp-check-tt4", "m7-data-problems", 2,
          {"vi":"Nhìn bảng kết quả khảo sát 40 học sinh lớp 7C về cách đi học (mỗi bạn chọn đúng một mục). Bảng số liệu này mắc lỗi vô lí nào?","en":"Look at the survey table of 40 students in Class 7C on how they get to school (one choice each). What error makes this table invalid?"},
          {"vi":"Tổng cột tỉ lệ là 105%, dòng 4 bạn chỉ ứng với 10%","en":"Percentages sum to 105%; 4 students is only 10%"},
          [{"vi":"Tổng cột số bạn không khớp với 40 học sinh lớp 7C","en":"The student counts do not add up to 40 students","loi":{"vi":"Hãy cộng lại bốn số ở cột Số bạn xem tổng có bằng đúng 40 không, rồi kiểm tra tiếp cột Tỉ lệ.","en":"Add the four numbers in the Count column to verify they equal 40, then check the Percent column."}},
            {"vi":"Dòng 18 bạn sai tỉ lệ vì 18 trong 40 bạn phải là 50%","en":"The 18-student row is wrong since 18 of 40 is 50%","loi":{"vi":"Một nửa của 40 bạn là 20 bạn mới ứng với 50%. Hãy thử kiểm tra tỉ lệ của từng dòng so với 40 bạn.","en":"Half of 40 is 20 students for 50%. Check each row's percentage out of 40 students."}},
            {"vi":"Bảng hoàn toàn hợp lệ, không có lỗi số liệu nào","en":"The table is completely valid with no data errors","loi":{"vi":"Hãy cộng tất cả các phần trăm ở cột Tỉ lệ để xem tổng có bằng đúng 100% không.","en":"Add all percentages in the Percent column to see if they equal 100%."}}],
          {"vi":"Tổng số bạn là 18 + 12 + 6 + 4 = 40 (đúng), nhưng 4/40 = 10% chứ không phải 15%, làm tổng cột tỉ lệ thành 45% + 30% + 15% + 15% = 105%.","en":"Counts sum to 18 + 12 + 6 + 4 = 40, yet 4/40 = 10%, not 15%, making percentages total 105%."},
          {"loai":"bang","cot":[{"vi":"Cách đi","en":"Mode"},{"vi":"Số bạn","en":"Count"},{"vi":"Tỉ lệ","en":"Percent"}],"hang":[[{"vi":"Xe đạp","en":"Bike"},{"vi":"18","en":"18"},{"vi":"45%","en":"45%"}],[{"vi":"Đi bộ","en":"Walk"},{"vi":"12","en":"12"},{"vi":"30%","en":"30%"}],[{"vi":"Xe buýt","en":"Bus"},{"vi":"6","en":"6"},{"vi":"15%","en":"15%"}],[{"vi":"Xe máy","en":"Ride"},{"vi":"4","en":"4"},{"vi":"15%","en":"15%"}]],"alt":{"vi":"Bảng khảo sát 40 bạn: Xe đạp 18 (45%), Đi bộ 12 (30%), Xe buýt 6 (15%), Xe máy 4 (15%).","en":"Survey of 40 students: Bike 18 (45%), Walk 12 (30%), Bus 6 (15%), Ride 4 (15%)."}}),
        q("dp-decide-tt3", "m7-data-problems", 2,
          {"vi":"Thư viện khảo sát học sinh khối 7 về thể loại sách muốn bổ sung như biểu đồ quạt tròn (giả sử). Biết số bạn chọn Khoa học nhiều hơn số bạn chọn Lịch sử đúng 12 bạn. Khối 7 có bao nhiêu học sinh tham gia khảo sát?","en":"The library surveyed Grade 7 students on book genres to add, as shown in the pie chart. 12 more students chose Science than History. How many students took the survey?"},
          {"vi":"240 học sinh","en":"240 students"},
          [{"vi":"60 học sinh","en":"60 students","loi":{"vi":"Chênh lệch giữa hai nhóm là 5%, không phải 20%. Hãy thử tính 25% và 20% của 60 xem hiệu có bằng 12 bạn không.","en":"The gap between the two genres is 5%, not 20%. Test 25% and 20% of 60 to see if their difference is 12."}},
            {"vi":"120 học sinh","en":"120 students","loi":{"vi":"5% ứng với 1/20 tổng số chứ không phải 1/10. Hãy thử tính 5% của 120 để kiểm tra lại với 12 bạn.","en":"5% is 1/20 of the total, not 1/10. Calculate 5% of 120 to check against 12 students."}},
            {"vi":"48 học sinh","en":"48 students","loi":{"vi":"48 là số bạn chọn riêng mục Lịch sử, chưa phải tổng số học sinh toàn khối tham gia khảo sát.","en":"48 is only the number of students who chose History, not the total surveyed."}}],
          {"vi":"Hiệu tỉ lệ giữa Khoa học và Lịch sử là 25% − 20% = 5% = 1/20 tổng số bạn. Vì 5% ứng với 12 bạn nên tổng số học sinh là 12 · 20 = 240 học sinh.","en":"The difference between Science and History is 25% − 20% = 5% = 1/20 of the total. Since 5% is 12 students, the total is 12 · 20 = 240 students."},
          {"loai":"quat","phan":[{"so":35,"nhan":{"vi":"Truyện","en":"Fiction"}},{"so":25,"nhan":{"vi":"Khoa học","en":"Science"}},{"so":20,"nhan":{"vi":"Lịch sử","en":"History"}},{"so":20,"nhan":{"vi":"Kĩ năng","en":"Skills"}}],"alt":{"vi":"Biểu đồ quạt tròn thể loại sách: Truyện 35%, Khoa học 25%, Lịch sử 20%, Kĩ năng 20%.","en":"Pie chart of book genres: Fiction 35%, Science 25%, History 20%, Skills 20%."}}),
        q("dp-decide-tt4", "m7-data-problems", 0,
          {"vi":"Nhìn biểu đồ đoạn thẳng số vé bảo tàng bán trong tuần (giả sử). Quản lí muốn tăng cường nhân viên vào những ngày bán trên 100 vé. Nên chọn những ngày nào và tổng vé các ngày đó gấp mấy lần Thứ Hai?","en":"Look at the line graph of weekly museum tickets sold. Management will add staff on days with over 100 tickets. Which days qualify, and how many times Monday's sales is their combined total?"},
          {"vi":"Thứ Sáu và Thứ Bảy, tổng vé gấp 4 lần Thứ Hai","en":"Friday and Saturday, totalling 4 times Monday"},
          [{"vi":"Thứ Năm, Thứ Sáu và Thứ Bảy, tổng gấp 5,25 lần Thứ Hai","en":"Thursday, Friday and Saturday, totalling 5.25 times Monday","loi":{"vi":"Đề chọn những ngày bán trên 100 vé. Hãy đọc lại số vé của từng ngày.","en":"The rule is more than 100 tickets. Read the number for each day again."}},
            {"vi":"Thứ Sáu và Thứ Bảy, tổng vé gấp 3 lần Thứ Hai","en":"Friday and Saturday, totalling 3 times Monday","loi":{"vi":"Hai ngày được chọn đã đúng nhưng tỉ số so với Thứ Hai chưa khớp. Hãy cộng kỹ hai điểm đó rồi chia cho Thứ Hai.","en":"The two days are right, but the ratio to Monday is off. Sum those two days carefully and compare with Monday."}},
            {"vi":"Chỉ Thứ Bảy, số vé gấp 2,25 lần Thứ Hai","en":"Saturday only, with 2.25 times Monday’s tickets","loi":{"vi":"Hãy xem còn điểm nào nằm phía trên vạch 100 không.","en":"Check whether any other point lies above the 100 line."}}],
          {"vi":"Những ngày bán trên 100 vé là Thứ Sáu (140 vé) và Thứ Bảy (180 vé), tổng 140 + 180 = 320 vé. Thứ Hai bán 80 vé nên tổng hai ngày đó gấp 320 : 80 = 4 lần.","en":"Days over 100 tickets are Friday (140) and Saturday (180), totalling 320 tickets. Monday sold 80, so 320 ÷ 80 = 4 times Monday."},
          {"loai":"gap","donVi":{"vi":"vé","en":"tickets"},"vach":20,"diem":[{"so":80,"nhan":{"vi":"T2","en":"Mon"}},{"so":60,"nhan":{"vi":"T3","en":"Tue"}},{"so":70,"nhan":{"vi":"T4","en":"Wed"}},{"so":100,"nhan":{"vi":"T5","en":"Thu"}},{"so":140,"nhan":{"vi":"T6","en":"Fri"}},{"so":180,"nhan":{"vi":"T7","en":"Sat"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số vé: T2 là 80, T3 là 60, T4 là 70, T5 là 100, T6 là 140, T7 là 180.","en":"Line graph of tickets: Mon 80, Tue 60, Wed 70, Thu 100, Fri 140, Sat 180."}})
      ]
    },
    {
      id: "toan7-hb-hinh", title: {"vi":"Toán 7 · Hai bước: tam giác, hình hộp và lăng trụ","en":"Maths 7 · Two steps: triangles, boxes and prisms"}, goal: GOAL,
      levels: [
        lv("gr-measure", "Đo gián tiếp", "Indirect measurement"),
        lv("gr-shortest", "Đường ngắn nhất, khung tam giác", "Shortest path, triangular frame"),
        lv("box-cube", "Hình hộp chữ nhật, hình lập phương: yếu tố và thể tích", "Rectangular prisms and cubes: parts and volume"),
        lv("prism-faces", "Mặt, cạnh và hình khai triển của lăng trụ", "Faces, edges and nets of prisms"),
        lv("prism-volume", "Thể tích lăng trụ đứng", "Volume of right prisms"),
        lv("prism-lateral", "Diện tích xung quanh", "Lateral area")
      ],
      questions: [
        q("gr-measure-tt3", "m7-geo-real", 3,
          {"vi":"Mặt trước một chiếc lều cắm trại có dạng tam giác cân ABC tại đỉnh A như hình, đáy BC dài 14 dm. Tổng độ dài ba cạnh mặt trước là 34 dm. Mỗi cạnh bên AB và AC dài bao nhiêu đề-xi-mét?","en":"The front of a camping tent is an isosceles triangle ABC with AB = AC and base BC = 14 dm as shown. Its perimeter is 34 dm. How long is each side AB and AC?"},
          {"vi":"10 dm","en":"10 dm"},
          [{"vi":"20 dm","en":"20 dm","loi":{"vi":"Hãy vẽ tam giác, ghi số này lên cả hai cạnh bên rồi cộng với đáy xem có ra 34 dm không.","en":"Draw the triangle, write this on both equal sides and add the base. Do you get 34 dm?"}},
            {"vi":"17 dm","en":"17 dm","loi":{"vi":"Cách tính này lấy nửa chu vi mà chưa bỏ đi cạnh đáy BC dài 14 dm. Hãy tách riêng phần đáy trước.","en":"This takes half the perimeter without removing the 14 dm base BC first. Account for the base first."}},
            {"vi":"12 dm","en":"12 dm","loi":{"vi":"Hãy thử cộng hai cạnh bên bằng 12 dm với đáy 14 dm xem tổng ba cạnh có bằng đúng 34 dm không.","en":"Try adding two 12 dm sides with the 14 dm base to see if the perimeter equals 34 dm."}}],
          {"vi":"Tổng độ dài hai cạnh bên AB và AC là 34 − 14 = 20 dm. Vì tam giác cân tại A nên AB = AC = 20 : 2 = 10 dm.","en":"The two equal sides sum to 34 − 14 = 20 dm. Since the triangle is isosceles at A, AB = AC = 20 ÷ 2 = 10 dm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[10,14,10],"chu":["?","14 dm","?"],"alt":{"vi":"Tam giác cân ABC tại A có cạnh đáy BC ghi 14 dm, hai cạnh bên AB và AC đều ghi dấu hỏi.","en":"Isosceles triangle ABC with base BC labelled 14 dm and equal sides AB and AC labelled with question marks."}}),
        q("gr-measure-tt4", "m7-geo-real", 1,
          {"vi":"Để đo khoảng cách AB qua một ao nước, nhóm bạn lấy O là trung điểm AC, trên đường BO lấy D nhưng đo nhầm OD dài hơn OB đúng 2 m. Bạn Tuấn nói chỉ cần lấy CD trừ 2 m là ra AB. Tuấn đúng hay sai?","en":"To measure distance AB across a pond, students pick midpoint O of AC and place D on line BO, but mistakenly make OD 2 m longer than OB. Tuan says AB equals CD minus 2 m. Is Tuan right?"},
          {"vi":"Sai, hai tam giác không bằng nhau nên không trừ 2 m được","en":"Wrong, the triangles are not congruent so subtracting 2 m fails"},
          [{"vi":"Đúng, vì chỉ lệch 2 m ở cạnh OD nên trừ lại 2 m","en":"Right, since OD is off by 2 m, subtracting 2 m fixes it","loi":{"vi":"Kéo dài một cạnh thêm 2 m không làm cạnh đối diện dài thêm đúng 2 m. Muốn đo gián tiếp, hai tam giác phải bằng nhau.","en":"Extending one side by 2 m does not lengthen the opposite side by exactly 2 m. Indirect measurement requires congruent triangles."}},
            {"vi":"Sai, phải cộng thêm 2 m vào CD mới ra đúng AB","en":"Wrong, you must add 2 m to CD to get AB","loi":{"vi":"Cộng hay trừ 2 m đều không cho ra độ dài chính xác khi hai tam giác không bằng nhau. Hãy kiểm tra điều kiện c–g–c.","en":"Neither adding nor subtracting 2 m works when the triangles are not congruent. Check the SAS condition."}},
            {"vi":"Sai, CD vẫn bằng đúng AB vì góc đối đỉnh bằng nhau","en":"Wrong, CD still equals AB because vertical angles are equal","loi":{"vi":"Chỉ có một cặp cạnh OA = OC và một cặp góc đối đỉnh chưa đủ để kết luận hai tam giác bằng nhau.","en":"One equal pair of sides and vertical angles alone are not enough to prove two triangles congruent."}}],
          {"vi":"Để suy ra AB = CD theo trường hợp c–g–c thì bắt buộc phải có OA = OC và OB = OD. Khi OD khác OB, hai tam giác không bằng nhau nên không thể lấy CD − 2 m.","en":"Using SAS to get AB = CD requires both OA = OC and OB = OD. When OD differs from OB, the triangles are not congruent, so CD − 2 m is invalid."}),
        q("gr-shortest-tt3", "m7-geo-real", 1,
          {"vi":"Một khung cờ tam giác MNP có hai cạnh MN = 7 dm và MP = 9 dm như hình. Nếu cạnh NP là số nguyên đề-xi-mét thì độ dài lớn nhất có thể của NP là bao nhiêu?","en":"A triangular flag frame MNP has sides MN = 7 dm and MP = 9 dm as shown. If NP is a whole number of decimetres, what is the greatest possible length of NP?"},
          {"vi":"15 dm","en":"15 dm"},
          [{"vi":"16 dm","en":"16 dm","loi":{"vi":"Khi cạnh thứ ba bằng đúng tổng hai cạnh kia, ba thanh sẽ nằm bẹp thẳng hàng, không tạo thành tam giác.","en":"When the third side equals the sum of the other two, the bars lie flat in a line instead of forming a triangle."}},
            {"vi":"3 dm","en":"3 dm","loi":{"vi":"Đây là độ dài nguyên nhỏ nhất có thể của cạnh NP, trong khi đề hỏi độ dài lớn nhất. Hãy đọc kỹ yêu cầu.","en":"This is the smallest possible whole-number length of NP, whereas the question asks for the greatest."}},
            {"vi":"17 dm","en":"17 dm","loi":{"vi":"Nếu NP dài 17 dm thì tổng hai thanh 7 dm và 9 dm không đủ dài để chạm tới nhau. Hãy thử so tổng hai cạnh với cạnh thứ ba.","en":"If NP is 17 dm, the 7 dm and 9 dm bars cannot reach each other. Compare their sum to the third side."}}],
          {"vi":"Theo bất đẳng thức tam giác, NP phải nhỏ hơn tổng hai cạnh kia là 7 + 9 = 16 dm. Số nguyên lớn nhất nhỏ hơn 16 là 15 dm.","en":"By the triangle inequality, NP must be less than 7 + 9 = 16 dm. The greatest whole number below 16 is 15 dm."},
          {"loai":"tam-giac","dinh":["M","N","P"],"canh":[7,11,9],"chu":["7 dm","?","9 dm"],"alt":{"vi":"Tam giác MNP có cạnh MN ghi 7 dm, cạnh MP ghi 9 dm và cạnh NP ghi dấu hỏi.","en":"Triangle MNP with MN labelled 7 dm, MP labelled 9 dm, and NP labelled with a question mark."}}),
        q("gr-shortest-tt4", "m7-geo-real", 3,
          {"vi":"Xưởng mộc cần chọn 1 trong 4 bộ thanh gỗ (cm) ở bảng để vừa ghép được thành khung tam giác, vừa có chu vi không quá 100 cm. Xưởng chọn bộ nào?","en":"A woodshop needs 1 of the 4 sets of wooden bars (cm) in the table that both forms a triangle frame and has perimeter at most 100 cm. Which set?"},
          {"vi":"Bộ B","en":"Set B"},
          [{"vi":"Bộ A","en":"Set A","loi":{"vi":"Chu vi bộ này vừa đúng 100 cm nhưng tổng hai thanh ngắn chỉ bằng thanh dài nhất nên không khép thành tam giác được.","en":"This set has perimeter 100 cm, but the two shorter bars only equal the longest bar and cannot form a triangle."}},
            {"vi":"Bộ C","en":"Set C","loi":{"vi":"Ba thanh này ghép được tam giác nhưng tổng độ dài cả ba thanh vượt quá 100 cm. Hãy kiểm tra cả hai điều kiện.","en":"These bars form a triangle, but their perimeter exceeds 100 cm. Check both requirements."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Chu vi bộ này nhỏ hơn 100 cm nhưng hai thanh ngắn cộng lại vẫn ngắn hơn thanh dài nhất. Hãy kiểm tra điều kiện ghép tam giác.","en":"The perimeter is under 100 cm, but the two shorter bars add up to less than the longest bar. Check the triangle condition."}}],
          {"vi":"Bộ B có 25 + 35 = 60 lớn hơn 38 (ghép được tam giác) và chu vi 25 + 35 + 38 = 98 cm (không quá 100 cm). Ba bộ kia đều trượt một điều kiện.","en":"Set B satisfies 25 + 35 = 60 greater than 38 (forms a triangle) and perimeter 25 + 35 + 38 = 98 cm (at most 100 cm)."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Set"},{"vi":"Cạnh 1","en":"Side 1"},{"vi":"Cạnh 2","en":"Side 2"},{"vi":"Cạnh 3","en":"Side 3"}],"hang":[[{"vi":"Bộ A","en":"Set A"},{"vi":"20","en":"20"},{"vi":"30","en":"30"},{"vi":"50","en":"50"}],[{"vi":"Bộ B","en":"Set B"},{"vi":"25","en":"25"},{"vi":"35","en":"35"},{"vi":"38","en":"38"}],[{"vi":"Bộ C","en":"Set C"},{"vi":"30","en":"30"},{"vi":"40","en":"40"},{"vi":"45","en":"45"}],[{"vi":"Bộ D","en":"Set D"},{"vi":"15","en":"15"},{"vi":"25","en":"25"},{"vi":"45","en":"45"}]],"alt":{"vi":"Bảng bốn bộ thanh gỗ (cm): A 20, 30, 50; B 25, 35, 38; C 30, 40, 45; D 15, 25, 45.","en":"Table of four bar sets (cm): A 20, 30, 50; B 25, 35, 38; C 30, 40, 45; D 15, 25, 45."}}),
        q("box-cube-tt3", "m7-prisms", 0,
          {"vi":"Một bể kính hình hộp chữ nhật có lòng bể như hình, vỏ kính nặng 12 kg (giả sử). Người ta đổ 180 lít nước vào bể trống (1 lít = 1 dm³). Mực nước trong bể cao bao nhiêu đề-xi-mét?","en":"A rectangular glass tank has inner dimensions as shown, and the glass weighs 12 kg. 180 litres of water are poured into the empty tank (1 litre = 1 dm³). How high is the water level in dm?"},
          {"vi":"3 dm","en":"3 dm"},
          [{"vi":"5 dm","en":"5 dm","loi":{"vi":"Đây là chiều cao cả bể kính chứ không phải mực nước. Hãy tính thể tích khi bể đầy để so với 180 lít.","en":"This is the tank's full height, not the water height. Compare the full tank volume with 180 litres."}},
            {"vi":"2 dm","en":"2 dm","loi":{"vi":"Đây là chiều cao phần trống phía trên mặt nước, không phải chiều cao mực nước trong bể. Hãy đọc kỹ đề hỏi phần nào.","en":"This is the empty space above the water, not the water depth. Check which height is asked."}},
            {"vi":"6 dm","en":"6 dm","loi":{"vi":"Mực nước này còn cao hơn cả thành bể 5 dm. Hãy tính diện tích đáy bể rồi thử nhân ngược với mực nước.","en":"This is taller than the 5 dm tank itself. Find the base area and multiply back to check."}}],
          {"vi":"Diện tích đáy bể là 10 · 6 = 60 dm². Đổ 180 dm³ nước vào bể thì mực nước cao 180 : 60 = 3 dm. Khối lượng vỏ kính 12 kg là dữ kiện thừa.","en":"The base area is 10 · 6 = 60 dm². Pouring 180 dm³ of water gives a height of 180 ÷ 60 = 3 dm. The 12 kg glass weight is extra."},
          {"loai":"hop","dai":10,"rong":6,"cao":5,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Hình hộp chữ nhật biểu diễn lòng bể kính dài 10 dm, rộng 6 dm, cao 5 dm.","en":"Rectangular prism showing inner tank dimensions: length 10 dm, width 6 dm, height 5 dm."}}),
        q("box-cube-tt4", "m7-prisms", 2,
          {"vi":"Một khối gỗ lập phương cạnh 6 cm có thể tích 216 cm³. Bạn Kiên nói nếu giảm độ dài mỗi cạnh đi một nửa (còn 3 cm) thì thể tích cũng giảm một nửa, còn 108 cm³. Kiên đúng hay sai?","en":"A wooden cube of edge 6 cm has volume 216 cm³. Kien says halving each edge to 3 cm halves the volume to 108 cm³. Is Kien right or wrong?"},
          {"vi":"Sai, thể tích giảm 8 lần xuống còn 27 cm³","en":"Wrong, volume drops 8 times down to 27 cm³"},
          [{"vi":"Đúng, cạnh giảm một nửa thì thể tích giảm một nửa","en":"Right, halving the edge halves the volume","loi":{"vi":"Thể tích phụ thuộc cả ba kích thước dài, rộng và cao. Hãy tính trực tiếp thể tích khối lập phương cạnh 3 cm rồi so.","en":"Volume depends on all three dimensions. Compute the volume of a 3 cm cube directly and compare."}},
            {"vi":"Sai, thể tích giảm 4 lần xuống còn 54 cm³","en":"Wrong, volume drops 4 times down to 54 cm³","loi":{"vi":"Giảm 4 lần là của diện tích một mặt, còn thể tích nhân ba cạnh với nhau. Hãy tính 3 · 3 · 3 để kiểm tra.","en":"A 4-time drop is for face area, whereas volume multiplies three edges. Calculate 3 · 3 · 3 to check."}},
            {"vi":"Sai, thể tích giảm 6 lần xuống còn 36 cm³","en":"Wrong, volume drops 6 times down to 36 cm³","loi":{"vi":"Mỗi cạnh giảm 2 lần qua cả 3 chiều không phải là 2 · 3 = 6. Hãy tính trực tiếp thể tích khối cạnh 3 cm.","en":"Halving across 3 dimensions is not 2 · 3 = 6. Calculate the 3 cm cube's volume directly."}}],
          {"vi":"Khối lập phương cạnh 3 cm có thể tích 3 · 3 · 3 = 27 cm³. Vì 216 : 27 = 8, thể tích giảm 8 lần chứ không phải giảm một nửa.","en":"A 3 cm cube has volume 3 · 3 · 3 = 27 cm³. Since 216 ÷ 27 = 8, the volume drops 8 times, not in half."}),
        q("prism-faces-tt3", "m7-prisms", 2,
          {"vi":"Một khối gỗ dạng lăng trụ đứng có tổng cộng 15 cạnh (gồm cạnh đáy và cạnh bên). Mỗi mặt đáy có bao nhiêu cạnh và khối gỗ có bao nhiêu mặt bên?","en":"A wooden right prism has 15 edges in total (base edges and lateral edges). How many sides does each base have, and how many lateral faces does it have?"},
          {"vi":"5 cạnh đáy và 5 mặt bên","en":"5 base sides and 5 lateral faces"},
          [{"vi":"5 cạnh đáy và 7 mặt bên","en":"5 base sides and 7 lateral faces","loi":{"vi":"7 là tổng số mặt gồm cả hai mặt đáy, không phải riêng số mặt bên. Mỗi cạnh của một đáy chỉ ứng với một mặt bên.","en":"7 is the total number of faces including both bases, not just lateral faces. Each base side has one lateral face."}},
            {"vi":"3 cạnh đáy và 5 mặt bên","en":"3 base sides and 5 lateral faces","loi":{"vi":"Ở lăng trụ đứng, số mặt bên luôn bằng số cạnh của một đáy. Hãy thử đếm lại tổng số cạnh của lăng trụ đáy tam giác.","en":"In a right prism, lateral faces always equal base sides. Recount the total edges of a triangular prism."}},
            {"vi":"7 cạnh đáy và 7 mặt bên","en":"7 base sides and 7 lateral faces","loi":{"vi":"Lăng trụ đứng có hai đáy bằng nhau và các cạnh bên nối chúng nên tổng số cạnh gấp 3 lần số cạnh một đáy. Hãy kiểm tra lại.","en":"A right prism has two equal bases plus lateral edges, so total edges are 3 times one base's sides. Recheck."}}],
          {"vi":"Lăng trụ đứng có cạnh đáy trên, cạnh đáy dưới và cạnh bên bằng nhau về số lượng, nên số cạnh một đáy là 15 : 3 = 5. Số mặt bên bằng số cạnh đáy là 5.","en":"Top base edges, bottom base edges, and lateral edges are equal in number, so each base has 15 ÷ 3 = 5 sides, giving 5 lateral faces."}),
        q("prism-faces-tt4", "m7-prisms", 0,
          {"vi":"Nhìn bảng thống kê các yếu tố của một khối lăng trụ đứng tứ giác do bạn Châu ghi. Bạn Châu ghi sai ở mục nào?","en":"Look at Chau's summary table for a rectangular right prism. Which entry did Chau record incorrectly?"},
          {"vi":"Tổng số cạnh (đúng phải là 12)","en":"Total edges (should be 12)"},
          [{"vi":"Số mặt đáy (đúng phải là 4)","en":"Base faces (should be 4)","loi":{"vi":"Mọi lăng trụ đứng đều chỉ có đúng 2 mặt đáy song song và bằng nhau. Hãy kiểm tra các dòng còn lại trong bảng.","en":"Every right prism has exactly 2 parallel equal bases. Check the other rows in the table."}},
            {"vi":"Số mặt bên (đúng phải là 6)","en":"Lateral faces (should be 6)","loi":{"vi":"Đáy là tứ giác có 4 cạnh nên có đúng 4 mặt bên; 6 là tổng số mặt kể cả hai đáy. Hãy kiểm tra lại số cạnh.","en":"A quadrilateral base has 4 sides, so 4 lateral faces; 6 includes both bases. Recheck the edge count."}},
            {"vi":"Tổng số đỉnh (đúng phải là 12)","en":"Total vertices (should be 12)","loi":{"vi":"Mỗi đáy tứ giác có 4 đỉnh nên hai đáy có đúng 8 đỉnh. Hãy đếm cả cạnh đáy trên, đáy dưới và cạnh bên.","en":"Each quadrilateral base has 4 vertices, so 8 total. Count top edges, bottom edges, and lateral edges."}}],
          {"vi":"Lăng trụ đứng tứ giác có 2 mặt đáy, 4 mặt bên, 8 đỉnh và 4 + 4 + 4 = 12 cạnh. Bạn Châu ghi 8 cạnh là thiếu 4 cạnh bên.","en":"A quadrilateral right prism has 2 bases, 4 lateral faces, 8 vertices, and 4 + 4 + 4 = 12 edges. Writing 8 misses 4 edges."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Feature"},{"vi":"Số lượng","en":"Count"}],"hang":[[{"vi":"Số mặt đáy","en":"Base faces"},{"vi":"2","en":"2"}],[{"vi":"Số mặt bên","en":"Lateral faces"},{"vi":"4","en":"4"}],[{"vi":"Tổng số cạnh","en":"Total edges"},{"vi":"8","en":"8"}],[{"vi":"Tổng số đỉnh","en":"Total vertices"},{"vi":"8","en":"8"}]],"alt":{"vi":"Bảng yếu tố lăng trụ tứ giác: Số mặt đáy 2, Số mặt bên 4, Tổng số cạnh 8, Tổng số đỉnh 8.","en":"Quadrilateral prism table: Base faces 2, Lateral faces 4, Total edges 8, Total vertices 8."}}),
        q("prism-volume-tt3", "m7-prisms", 3,
          {"vi":"Bể kính hình hộp chữ nhật có lòng bể như hình đang chứa nước cao 3 dm. Rót hết nước đó sang bể lăng trụ đứng tam giác có diện tích đáy 15 dm². Mực nước ở bể mới cao bao nhiêu?","en":"A rectangular tank with inner dimensions as shown holds water 3 dm deep. All this water is poured into a triangular right prism tank with base area 15 dm². How deep is the water in the new tank?"},
          {"vi":"9 dm","en":"9 dm"},
          [{"vi":"12 dm","en":"12 dm","loi":{"vi":"Số đo này tính thể tích cả bể đầy cao 4 dm thay vì chỉ phần nước cao 3 dm. Hãy dùng đúng chiều cao mực nước.","en":"This uses the full 4 dm tank height instead of the 3 dm water depth. Use the actual water depth."}},
            {"vi":"6 dm","en":"6 dm","loi":{"vi":"Hãy tính lại thể tích lượng nước đã rót bằng cách nhân diện tích đáy bể cũ với mực nước 3 dm, rồi thử nhân ngược với 15 dm².","en":"Recalculate the water volume from the old base and 3 dm depth, then multiply 15 dm² by this height to check."}},
            {"vi":"18 dm","en":"18 dm","loi":{"vi":"Thể tích nước không đổi khi rót sang bể khác. Hãy thử nhân diện tích đáy bể mới 15 dm² với 18 dm xem có khớp thể tích nước không.","en":"Water volume stays the same when poured. Multiply 15 dm² by 18 dm to see if it matches the water volume."}}],
          {"vi":"Thể tích nước là 9 · 5 · 3 = 135 dm³. Rót sang bể lăng trụ đứng có diện tích đáy 15 dm², mực nước cao 135 : 15 = 9 dm. Chiều cao bể cũ 4 dm là dữ kiện thừa.","en":"Water volume is 9 · 5 · 3 = 135 dm³. In the triangular prism tank with base 15 dm², height is 135 ÷ 15 = 9 dm. The 4 dm tank height is extra."},
          {"loai":"hop","dai":9,"rong":5,"cao":4,"donVi":{"vi":"dm","en":"dm"},"alt":{"vi":"Hình hộp chữ nhật biểu diễn lòng bể cũ dài 9 dm, rộng 5 dm, cao 4 dm.","en":"Rectangular prism showing old tank inner dimensions: length 9 dm, width 5 dm, height 4 dm."}}),
        q("prism-volume-tt4", "m7-prisms", 1,
          {"vi":"Một mương dẫn nước dài 12 m có mặt cắt ngang hình thang với hai đáy 3 m và 1 m, sâu 1,5 m. Bạn Long tính thể tích nước khi đầy mương bằng (3 + 1) · 1,5 · 12 = 72 m³. Bạn Long sai ở đâu?","en":"A 12 m irrigation channel has a trapezium-shaped cross-section with bases 3 m and 1 m and depth 1.5 m. Long calculates full volume as (3 + 1) · 1.5 · 12 = 72 m³. Where is Long wrong?"},
          {"vi":"Quên chia 2 khi tính diện tích mặt cắt hình thang","en":"Forgot to divide by 2 for the trapezium cross-section area"},
          [{"vi":"Phải cộng thêm chiều dài 12 m thay vì nhân với 12","en":"Should add the 12 m length instead of multiplying by 12","loi":{"vi":"Thể tích lăng trụ đứng là diện tích đáy nhân với chiều cao. Hãy vẽ mặt cắt trên giấy kẻ ô rồi đếm thử diện tích.","en":"The volume of a right prism is base area times height. Draw the cross-section on grid paper and count its area."}},
            {"vi":"Phải nhân hai đáy 3 · 1 thay vì cộng 3 + 1","en":"Should multiply the two bases 3 · 1 instead of adding","loi":{"vi":"Hãy thử với hình thang có hai đáy bằng nhau: tích hai đáy có cho ra diện tích hình chữ nhật không? Hãy vẽ mặt cắt trên giấy kẻ ô rồi đếm thử diện tích.","en":"Try a trapezium with equal bases: does the product of the bases give the rectangle area? Draw the cross-section on grid paper and count its area."}},
            {"vi":"Bạn Long làm đúng vì mương chứa đúng 72 m³ nước","en":"Long is right because the channel holds 72 m³ of water","loi":{"vi":"Hãy vẽ mặt cắt trên giấy kẻ ô rồi đếm thử diện tích.","en":"Draw the cross-section on grid paper and count its area."}}],
          {"vi":"Diện tích mặt cắt hình thang là (3 + 1) · 1,5 : 2 = 3 m². Thể tích nước khi đầy là 3 · 12 = 36 m³. Bạn Long quên chia 2 ở diện tích đáy.","en":"The trapezium-shaped cross-section area is (3 + 1) · 1.5 ÷ 2 = 3 m². Full volume is 3 · 12 = 36 m³. Long forgot to divide by 2."}),
        q("prism-lateral-tt3", "m7-prisms", 1,
          {"vi":"Một hộp quà hình hộp chữ nhật có kích thước như hình. Người ta muốn làm một hộp lập phương có diện tích xung quanh lớn hơn hộp quà này đúng 16 cm². Cạnh của hộp lập phương mới là bao nhiêu?","en":"A rectangular gift box has dimensions as shown. A cube-shaped box is made with lateral surface area 16 cm² greater than this gift box. What is the edge length of the cube?"},
          {"vi":"8 cm","en":"8 cm"},
          [{"vi":"64 cm","en":"64 cm","loi":{"vi":"64 là diện tích của một mặt vuông (a²), chưa phải độ dài cạnh hình lập phương. Hãy tìm số dương có bình phương bằng 64.","en":"64 is the area of one square face (a²), not the edge length. Find the positive number whose square is 64."}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Hãy tính thử diện tích bốn mặt bên của hình lập phương cạnh 16 cm xem có quá lớn so với 256 cm² không.","en":"Test the lateral area of a 16 cm cube to see if it far exceeds 256 cm²."}},
            {"vi":"6 cm","en":"6 cm","loi":{"vi":"Diện tích xung quanh hình lập phương cạnh 6 cm chỉ là 4 · 36 = 144 cm², nhỏ hơn cả hộp quà ban đầu. Hãy tính lại Sxq hộp quà.","en":"A 6 cm cube has lateral area 4 · 36 = 144 cm², less than the original box. Recalculate the gift box's lateral area."}}],
          {"vi":"Diện tích xung quanh hộp quà là 2 · (12 + 8) · 6 = 240 cm². Hộp lập phương có Sxq = 240 + 16 = 256 cm², nên mỗi mặt 256 : 4 = 64 cm² và cạnh là 8 cm.","en":"Gift box lateral area is 2 · (12 + 8) · 6 = 240 cm². The cube has lateral area 240 + 16 = 256 cm², so each face is 64 cm² and the edge is 8 cm."},
          {"loai":"hop","dai":12,"rong":8,"cao":6,"donVi":{"vi":"cm","en":"cm"},"alt":{"vi":"Hình hộp chữ nhật biểu diễn hộp quà dài 12 cm, rộng 8 cm, cao 6 cm.","en":"Rectangular prism showing a gift box of length 12 cm, width 8 cm, height 6 cm."}}),
        q("prism-lateral-tt4", "m7-prisms", 3,
          {"vi":"Xưởng chọn 1 trong 4 mẫu hộp chữ nhật (cm) trong bảng để bọc giấy bốn mặt bên sao cho tốn không quá 200 cm² giấy mà thể tích hộp ít nhất 240 cm³. Xưởng chọn mẫu nào?","en":"A workshop picks 1 of 4 rectangular boxes (cm) in the table so wrapping its four lateral faces takes at most 200 cm² of paper while volume is at least 240 cm³. Which box?"},
          {"vi":"Mẫu A","en":"Box A"},
          [{"vi":"Mẫu B","en":"Box B","loi":{"vi":"Mẫu này có thể tích lớn nhưng diện tích bốn mặt bên vượt quá 200 cm². Hãy tính lại diện tích xung quanh.","en":"This box has plenty of volume, but its lateral surface area exceeds 200 cm². Recalculate its lateral area."}},
            {"vi":"Mẫu C","en":"Box C","loi":{"vi":"Giấy bọc bốn mặt bên ít hơn 200 cm² nhưng thể tích hộp chưa đạt 240 cm³. Hãy kiểm tra cả hai điều kiện.","en":"Lateral paper stays under 200 cm², but the box volume is below 240 cm³. Check both requirements."}},
            {"vi":"Mẫu D","en":"Box D","loi":{"vi":"Mẫu này tốn ít giấy nhất nhưng thể tích vẫn nhỏ hơn 240 cm³. Hãy tính thể tích từng mẫu trong bảng.","en":"This box uses the least paper, yet its volume is still under 240 cm³. Calculate each box's volume."}}],
          {"vi":"Mẫu A có Sxq = 2 · (10 + 6) · 4 = 128 cm² (không quá 200) và V = 10 · 6 · 4 = 240 cm³ (đạt yêu cầu). Mẫu B quá giấy, mẫu C và D thiếu thể tích.","en":"Box A has lateral area 2 · (10 + 6) · 4 = 128 cm² (at most 200) and volume 10 · 6 · 4 = 240 cm³, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Box"},{"vi":"Dài","en":"Len"},{"vi":"Rộng","en":"Wid"},{"vi":"Cao","en":"Hgt"}],"hang":[[{"vi":"Mẫu A","en":"Box A"},{"vi":"10","en":"10"},{"vi":"6","en":"6"},{"vi":"4","en":"4"}],[{"vi":"Mẫu B","en":"Box B"},{"vi":"12","en":"12"},{"vi":"6","en":"6"},{"vi":"6","en":"6"}],[{"vi":"Mẫu C","en":"Box C"},{"vi":"8","en":"8"},{"vi":"5","en":"5"},{"vi":"5","en":"5"}],[{"vi":"Mẫu D","en":"Box D"},{"vi":"10","en":"10"},{"vi":"5","en":"5"},{"vi":"4","en":"4"}]],"alt":{"vi":"Bảng bốn mẫu hộp (cm): A 10, 6, 4; B 12, 6, 6; C 8, 5, 5; D 10, 5, 4.","en":"Table of four boxes (cm): A 10, 6, 4; B 12, 6, 6; C 8, 5, 5; D 10, 5, 4."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

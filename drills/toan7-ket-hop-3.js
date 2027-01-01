/* Bộ luyện Toán 7 ghép hai bài, phần 3: 28 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-ket-hop-3.test.js.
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
  /** Nhãn bốn góc quanh giao điểm p: góc 1 trên phải, 2 trên trái, 3 dưới trái, 4 dưới phải; nghiêng t so với phương ngang. */
  function marks(h, p, g, from, t) {
    var a = g * Math.PI / 180, s = '', k, c, lo, hi, m, D;
    for (k = 1; k <= 4; k++) {
      c = h.chu[k + from]; if (!c) continue;
      lo = (k > 2 ? Math.PI : 0) + (k % 2 ? 0 : a) - t; hi = lo + (k % 2 ? a : Math.PI - a); m = (lo + hi) / 2; D = Math.max(46, 24 / Math.sin((hi - lo) / 2));
      s += '<path d="M' + r1(p[0] + 22 * Math.cos(lo)) + ' ' + r1(p[1] - 22 * Math.sin(lo)) + ' A22 22 0 0 0 ' + r1(p[0] + 22 * Math.cos(hi)) + ' ' + r1(p[1] - 22 * Math.sin(hi)) + '" fill="none" stroke="' + RED + '" stroke-width="3" data-part="arc"/>' + tx(p[0] + D * Math.cos(m), p[1] - D * Math.sin(m) + 7, c);
    }
    return s;
  }
  function cross(h, x, y, g, from, r) { var a = g * Math.PI / 180; return ln(30, y, 370, y, INK, 3, ' data-part="line"') + ln(x - r / Math.tan(a), y + r, x + r / Math.tan(a), y - r, BLUE, 3, ' data-part="cut"') + marks(h, [x, y], g, from, 0); }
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
    'tam-giac-goc': function (h) {
      var A = h.goc[0] * Math.PI / 180, B = h.goc[1] * Math.PI / 180, C = Math.PI - A - B, c = Math.sin(C) / Math.sin(A), px = c * Math.cos(B), py = c * Math.sin(B), lo = Math.min(0, px), wide = Math.max(1, px) - lo, f = Math.min(280 / wide, 180 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + f, y]], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) {
        var q = P[(i + 1) % 3], r = P[(i + 2) % 3], u = Math.atan2(q[1] - p[1], q[0] - p[0]), v = Math.atan2(r[1] - p[1], r[0] - p[0]), d = v - u, m, R = 24, D;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        m = u + d / 2; D = Math.max(46, 20 / Math.sin(Math.abs(d) / 2));
        if (h.chu[i]) s += '<path d="M' + r1(p[0] + R * Math.cos(u)) + ' ' + r1(p[1] + R * Math.sin(u)) + ' A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r1(p[0] + R * Math.cos(v)) + ' ' + r1(p[1] + R * Math.sin(v)) + '" fill="none" stroke="' + RED + '" stroke-width="3" data-part="arc"/>' + tx(p[0] + D * Math.cos(m), p[1] + D * Math.sin(m) + 7, h.chu[i]);
        s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]);
      });
      return [y + 30, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
    'hai-duong': function (h) {
      var g = h.goc * Math.PI / 180, g2 = (h.goc2 === undefined ? h.goc : h.goc2), t = (g2 - h.goc) * Math.PI / 180, dx = 65 / Math.tan(g), a = [200 + dx, 75], b = [200 - dx, 205], s;
      s = ln(20, a[1], 380, a[1], INK, 3, ' data-part="line"') + ln(20, b[1] + (20 - b[0]) * Math.tan(t), 380, b[1] + (380 - b[0]) * Math.tan(t), INK, 3, ' data-part="line"');
      s += ln(a[0] + 52 / Math.tan(g), a[1] - 52, b[0] - 60 / Math.tan(g), b[1] + 60, BLUE, 3, ' data-part="cut"');
      return [280, s + marks(h, a, h.goc, 0, 0) + marks(h, b, g2, 4, t)];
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan7KetHop3Drills = [
    {
      id: "toan7-kh-goc-song-song", title: {"vi":"Toán 7 · Ghép hai bài: góc, song song và định lí","en":"Maths 7 · Two lessons in one: angles, parallel lines and theorems"}, goal: GOAL,
      levels: [
        lv("ang-pair", "Góc đối đỉnh với góc kề bù", "Vertical angles and supplementary adjacent angles"),
        lv("ang-proof", "Lập luận thay cho đo góc", "Reasoning instead of measuring angles"),
        lv("ang-bisect", "Tia phân giác của góc", "The bisector of an angle"),
        lv("par-pairs", "Cặp góc so le trong, đồng vị", "Alternate and corresponding angle pairs"),
        lv("par-test", "Cách dùng góc để kiểm tra hai đường song song", "Using angles to test whether two lines are parallel"),
        lv("thm-gtkl", "Định lí, giả thiết và kết luận", "Theorems, hypotheses and conclusions"),
        lv("thm-proof", "Chứng minh định lí bằng các bước có căn cứ", "Proving a theorem with reasoned steps")
      ],
      questions: [
        q("ang-pair-tt5", "m7-angles", 1,
          {"vi":"Hai đường thẳng cắt nhau tạo ra hai góc kề bù ∠1 = (2x − 10)° và ∠2 = (3x + 40)° như hình. Tính số đo góc nhọn ∠1.","en":"Two intersecting lines form adjacent supplementary angles ∠1 = (2x − 10)° and ∠2 = (3x + 40)° as shown. Find acute angle ∠1."},
          {"vi":"50°","en":"50°"},
          [{"vi":"30°","en":"30°","loi":{"vi":"Kiểm tra lại xem đề bài hỏi giá trị của x hay số đo góc ∠1 sau khi thay x vào.","en":"Check whether the question asks for x or for ∠1 after substituting x back."}},
            {"vi":"74°","en":"74°","loi":{"vi":"Kiểm tra lại dấu khi chuyển hằng số sang vế phải trong đẳng thức tổng hai góc kề bù.","en":"Recheck the sign when transposing the constant term in the supplementary angle equation."}},
            {"vi":"130°","en":"130°","loi":{"vi":"Kiểm tra lại góc nào là góc nhọn ∠1 và góc nào là góc tù ∠2 trên hình.","en":"Recheck which angle is the acute angle ∠1 and which is obtuse angle ∠2."}}],
          {"vi":"Hai góc kề bù có tổng 180°: (2x − 10) + (3x + 40) = 180, suy ra 5x + 30 = 180, nên 5x = 150 và x = 30. Vậy ∠1 = 2 · 30 − 10 = 50°.","en":"Adjacent supplementary angles sum to 180°: (2x − 10) + (3x + 40) = 180, giving 5x = 150 and x = 30. Thus ∠1 = 2 · 30 − 10 = 50°."},
          {"loai":"goc-giao","goc":50,"chu":{"1":"1","2":"2"},"alt":{"vi":"Hai đường thẳng cắt nhau đánh dấu hai góc kề bù 1 và 2.","en":"Two intersecting lines marking adjacent supplementary angles 1 and 2."}}),
        q("ang-pair-tt6", "m7-angles", 3,
          {"vi":"Cho tam giác ABC vuông tại A, góc kề bù với góc B (góc ngoài tại đỉnh B) bằng 124°. Minh nói góc C bằng 34°. Minh nói đúng hay sai?","en":"In right triangle ABC (right at A), the angle adjacent and supplementary to angle B is 124°. Minh says angle C is 34°. Is Minh right or wrong?"},
          {"vi":"Đúng, vì góc B bằng 56° nên góc nhọn C bằng 90° − 56°","en":"Right, since angle B is 56°, so acute angle C is 90° − 56°"},
          [{"vi":"Sai, vì góc B bằng 124° nên không thể có góc C nhọn","en":"Wrong, since angle B is 124° so angle C cannot be acute","loi":{"vi":"Đọc kĩ xem 124° là góc trong B hay góc kề bù với góc B.","en":"Read carefully whether 124° is interior angle B or the angle supplementary to B."}},
            {"vi":"Sai, vì lấy 180° − 124° = 56° mới ra trực tiếp số đo góc C","en":"Wrong, since 180° − 124° = 56° gives angle C directly","loi":{"vi":"Góc kề bù với góc ngoài tại đỉnh B là góc tại đỉnh nào của tam giác?","en":"Which interior vertex angle is supplementary to the exterior angle at B?"}},
            {"vi":"Đúng, vì lấy 124° − 90° luôn ra trực tiếp số đo góc B","en":"Right, since 124° − 90° directly gives angle B","loi":{"vi":"Kiểm tra lại tổng của góc B và góc ngoài tại đỉnh B bằng bao nhiêu độ.","en":"Recheck the sum of interior angle B and its adjacent exterior angle."}}],
          {"vi":"Góc B kề bù với góc 124° nên ∠B = 180° − 124° = 56°. Trong tam giác vuông tại A, ∠C = 90° − 56° = 34°, nên Minh đúng.","en":"Angle B is supplementary to 124°, so ∠B = 180° − 124° = 56°. In right triangle ABC, ∠C = 90° − 56° = 34°, so Minh is right."}),
        q("ang-proof-tt5", "m7-angles", 0,
          {"vi":"Trong hình bên, hai đường thẳng a và b song song nhau, biết góc 1 bằng 64°. Tính số đo góc 6.","en":"In the figure, lines a and b are parallel and angle 1 equals 64°. Find the measure of angle 6."},
          {"vi":"116°","en":"116°"},
          [{"vi":"64°","en":"64°","loi":{"vi":"Quan sát xem góc 6 trên hình là góc nhọn hay góc tù so với góc 1.","en":"Look at whether angle 6 in the figure is acute or obtuse compared to angle 1."}},
            {"vi":"26°","en":"26°","loi":{"vi":"Kiểm tra lại tổng hai góc trong cùng phía khi hai đường thẳng song song bằng 90° hay 180°.","en":"Recheck whether co-interior angles between parallel lines sum to 90° or 180°."}},
            {"vi":"126°","en":"126°","loi":{"vi":"Tính lại phép trừ từ 180° và thử cộng ngược với 64° để kiểm tra.","en":"Recalculate the subtraction from 180° and add 64° back to verify."}}],
          {"vi":"∠3 = ∠1 = 64° (đối đỉnh). Vì a // b nên ∠3 và ∠6 trong cùng phía bù nhau: ∠6 = 180° − 64° = 116°.","en":"∠3 = ∠1 = 64° (vertical angles). Since a // b, co-interior angles ∠3 and ∠6 sum to 180°: ∠6 = 180° − 64° = 116°."},
          {"loai":"hai-duong","goc":64,"chu":{"1":"64°","6":"?"},"alt":{"vi":"Hai đường thẳng song song a và b bị đường thẳng cắt, góc 1 ghi 64° và góc 6 ghi dấu hỏi.","en":"Two parallel lines a and b cut by a transversal, with angle 1 labelled 64° and angle 6 labelled with a question mark."}}),
        q("ang-proof-tt6", "m7-angles", 2,
          {"vi":"Nam viết giả thiết của định lí «Hai góc đối đỉnh thì bằng nhau» là «Hai góc bằng nhau» và kết luận là «Hai góc đó đối đỉnh». Nam viết đúng hay sai?","en":"For 'Vertical angles are equal', Nam writes hypothesis 'Two angles are equal' and conclusion 'They are vertical angles'. Is Nam right or wrong?"},
          {"vi":"Sai, vì Nam đảo giả thiết và kết luận; góc bằng nhau chưa chắc đối đỉnh","en":"Wrong, because Nam swapped them; equal angles need not be vertical"},
          [{"vi":"Đúng, vì giả thiết và kết luận của định lí luôn đổi chỗ được cho nhau","en":"Right, because a theorem's hypothesis and conclusion can always be swapped","loi":{"vi":"Thử vẽ hai góc 50° ở hai vị trí tách rời xem chúng có đối đỉnh nhau không.","en":"Try drawing two 50° angles at separate spots to see if they are vertical."}},
            {"vi":"Đúng, vì mọi cặp góc có cùng số đo đều là hai góc đối đỉnh nhau","en":"Right, because every pair of equal-measure angles are vertical angles","loi":{"vi":"Hai góc nhọn bằng nhau trong hai hình khác nhau có chung đỉnh và hai cạnh đối nhau không?","en":"Do two equal angles in separate figures share a vertex and opposite rays?"}},
            {"vi":"Sai, vì hai góc đối đỉnh không phải lúc nào cũng có số đo bằng nhau","en":"Wrong, because vertical angles do not always have equal measures","loi":{"vi":"Nhớ lại tính chất của hai góc đối đỉnh và kiểm tra xem Nam nhầm ở phần nào.","en":"Recall the vertical-angles property and check what Nam actually mixed up."}}],
          {"vi":"Giả thiết phải là «hai góc đối đỉnh», kết luận là «hai góc đó bằng nhau». Đảo ngược sẽ sai vì hai góc bằng nhau ở hai nơi khác nhau không đối đỉnh.","en":"The hypothesis is 'two angles are vertical' and the conclusion is 'they are equal'. Swapping fails since equal angles elsewhere need not be vertical."}),
        q("ang-bisect-tt5", "m7-angles", 2,
          {"vi":"Đường thẳng c cắt a tại A và cắt b tại B. Bảng ghi một nửa số đo góc A1 (từ tia phân giác) và góc đồng vị B5. Cặp nào có a song song b?","en":"Line c cuts a at A and b at B. The table lists half of angle A1 (from its bisector) and corresponding angle B5. Which pair has a parallel to b?"},
          {"vi":"Cặp 2","en":"Pair 2"},
          [{"vi":"Cặp 1","en":"Pair 1","loi":{"vi":"Tính lại cả góc A1 từ một nửa góc rồi so với góc đồng vị B5 ở hàng đầu.","en":"Double the half-angle to get full angle A1 and compare with B5 in row 1."}},
            {"vi":"Cặp 3","en":"Pair 3","loi":{"vi":"Gấp đôi số đo nửa góc ở hàng ba rồi đối chiếu xem có khớp góc B5 không.","en":"Double the half-angle in row 3 and check whether it matches angle B5."}},
            {"vi":"Cặp 4","en":"Pair 4","loi":{"vi":"Tính hai lần 45° rồi so sánh với số đo góc B5 ở cùng hàng.","en":"Compute twice 45° and compare with angle B5 in the same row."}}],
          {"vi":"Cặp 2 có ∠A1 = 2 · 38° = 76° = ∠B5. Hai góc đồng vị bằng nhau nên a // b; ba cặp kia đều lệch số đo.","en":"Pair 2 has ∠A1 = 2 · 38° = 76° = ∠B5. Equal corresponding angles give a // b; the other three pairs do not match."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Nửa ∠A1","en":"Half ∠A1"},{"vi":"Góc B5","en":"Angle B5"}],"hang":[[{"vi":"Cặp 1","en":"Pair 1"},{"vi":"34°","en":"34°"},{"vi":"64°","en":"64°"}],[{"vi":"Cặp 2","en":"Pair 2"},{"vi":"38°","en":"38°"},{"vi":"76°","en":"76°"}],[{"vi":"Cặp 3","en":"Pair 3"},{"vi":"41°","en":"41°"},{"vi":"84°","en":"84°"}],[{"vi":"Cặp 4","en":"Pair 4"},{"vi":"45°","en":"45°"},{"vi":"85°","en":"85°"}]],"alt":{"vi":"Bảng bốn cặp đường thẳng ghi nửa góc A1 từ phân giác và góc đồng vị B5 tương ứng.","en":"Table of four line pairs listing half of angle A1 from its bisector and corresponding angle B5."}}),
        q("ang-bisect-tt6", "m7-angles", 0,
          {"vi":"Trong tam giác ABC có góc B bằng 54° và góc C bằng 62° như hình, điểm I là giao điểm ba đường phân giác. Tính số đo góc BAI.","en":"In triangle ABC with angle B equal to 54° and angle C equal to 62° as shown, I is the intersection of the three angle bisectors. Find angle BAI."},
          {"vi":"32°","en":"32°"},
          [{"vi":"64°","en":"64°","loi":{"vi":"Nhớ lại tia AI nối đỉnh A với giao điểm ba đường phân giác chia góc A thành mấy phần bằng nhau.","en":"Recall how ray AI to the incentre divides angle A."}},
            {"vi":"27°","en":"27°","loi":{"vi":"Kiểm tra lại đề bài hỏi một nửa của góc ở đỉnh nào trong tam giác ABC.","en":"Check which vertex angle is being bisected in the question."}},
            {"vi":"31°","en":"31°","loi":{"vi":"Tính số đo cả góc A từ tổng ba góc tam giác trước khi chia đôi.","en":"Find the full measure of angle A from the triangle angle sum before halving."}}],
          {"vi":"∠A = 180° − 54° − 62° = 64°. Vì I là giao ba phân giác nên AI là tia phân giác góc A, suy ra ∠BAI = 64° : 2 = 32°.","en":"∠A = 180° − 54° − 62° = 64°. Since I is the incentre, AI bisects angle A, so ∠BAI = 64° ÷ 2 = 32°."},
          {"loai":"tam-giac-goc","goc":[64,54,62],"dinh":["A","B","C"],"chu":["?","54°","62°"],"alt":{"vi":"Tam giác ABC có góc B bằng 54 độ, góc C bằng 62 độ và góc A ghi dấu hỏi.","en":"Triangle ABC with angle B of 54 degrees, angle C of 62 degrees, and angle A labelled with a question mark."}}),
        q("par-pairs-tt5", "m7-parallel", 3,
          {"vi":"Biết hai đường thẳng a và b song song nhau, hai góc trong cùng phía trên hình có số đo ∠3 = (2x + 12)° và ∠6 = (3x + 8)°. Tính số đo góc 6.","en":"Lines a and b are parallel, and the co-interior angles shown are ∠3 = (2x + 12)° and ∠6 = (3x + 8)°. Find angle 6."},
          {"vi":"104°","en":"104°"},
          [{"vi":"32°","en":"32°","loi":{"vi":"Kiểm tra lại xem đề bài hỏi giá trị x hay số đo góc 6 sau khi thay x vào.","en":"Check whether the question asks for x or for angle 6 after substituting x."}},
            {"vi":"76°","en":"76°","loi":{"vi":"Kiểm tra lại biểu thức nào ứng với góc 6 và biểu thức nào ứng với góc 3.","en":"Recheck which expression belongs to angle 6 and which to angle 3."}},
            {"vi":"128°","en":"128°","loi":{"vi":"Kiểm tra lại dấu khi chuyển hằng số sang vế phải trong đẳng thức tổng 180°.","en":"Recheck the sign when transposing the constant in the 180° sum equation."}}],
          {"vi":"Vì a // b nên ∠3 + ∠6 = 180°: (2x + 12) + (3x + 8) = 180, suy ra 5x = 160 nên x = 32. Vậy ∠6 = 3 · 32 + 8 = 104°.","en":"Since a // b, ∠3 + ∠6 = 180°: (2x + 12) + (3x + 8) = 180, so 5x = 160 and x = 32. Thus ∠6 = 3 · 32 + 8 = 104°."},
          {"loai":"hai-duong","goc":76,"chu":{"3":"3","6":"6"},"alt":{"vi":"Hai đường thẳng song song a và b bị đường thẳng cắt, đánh dấu hai góc trong cùng phía 3 và 6.","en":"Two parallel lines a and b cut by a transversal marking co-interior angles 3 and 6."}}),
        q("par-pairs-tt6", "m7-parallel", 1,
          {"vi":"Cho tam giác ABC vuông tại A. Qua C kẻ tia Cx song song với cạnh AB sao cho góc so le trong ∠BCx bằng 42°. Tính số đo góc ACB.","en":"Triangle ABC is right-angled at A. Ray Cx through C is parallel to AB so that alternate interior angle ∠BCx equals 42°. Find angle ACB."},
          {"vi":"48°","en":"48°"},
          [{"vi":"42°","en":"42°","loi":{"vi":"Góc so le trong với ∠BCx là góc tại đỉnh nào của tam giác vuông ABC?","en":"Which vertex angle of right triangle ABC is alternate interior to ∠BCx?"}},
            {"vi":"58°","en":"58°","loi":{"vi":"Tính lại phép trừ hai góc nhọn phụ nhau trong tam giác vuông và thử cộng ngược lại.","en":"Recalculate the complement of angle B in the right triangle and add back to verify."}},
            {"vi":"138°","en":"138°","loi":{"vi":"Nhớ trừ cả góc vuông 90° tại A khi tìm góc nhọn còn lại của tam giác vuông.","en":"Remember to account for the 90° right angle at A when finding the other acute angle."}}],
          {"vi":"Vì Cx // AB nên ∠B = ∠BCx = 42° (so le trong). Tam giác ABC vuông tại A nên ∠ACB = 90° − 42° = 48°.","en":"Since Cx // AB, ∠B = ∠BCx = 42° (alternate interior). In right triangle ABC, ∠ACB = 90° − 42° = 48°."},
          {"loai":"tam-giac-goc","goc":[90,42,48],"dinh":["A","B","C"],"chu":["90°","","?"],"alt":{"vi":"Tam giác ABC vuông tại A, góc C cần tìm.","en":"Triangle ABC with a right angle at A; angle C is unknown."}}),
        q("par-test-tt5", "m7-parallel", 1,
          {"vi":"Trên hình, đường thẳng cắt a và b tạo ra góc 2 bằng 106° và góc 7 bằng 74°. Lan kết luận a song song b. Lan đúng hay sai?","en":"In the figure, a transversal cuts lines a and b forming angle 2 equal to 106° and angle 7 equal to 74°. Lan concludes a is parallel to b. Is Lan right or wrong?"},
          {"vi":"Đúng, vì góc 3 kề bù góc 2 bằng 74° và đồng vị góc 7","en":"Right, since angle 3 is 74° (supplementary) and corresponds to angle 7"},
          [{"vi":"Sai, vì góc 2 và góc 7 khác nhau nên hai đường cắt nhau","en":"Wrong, since angle 2 and angle 7 are unequal so lines intersect","loi":{"vi":"Tìm góc 3 kề bù với góc 2 trước khi so sánh với góc 7.","en":"Find angle 3 adjacent and supplementary to angle 2 before comparing with angle 7."}},
            {"vi":"Sai, vì góc 2 và góc 7 không phải cặp góc so le trong bằng nhau","en":"Wrong, since angle 2 and angle 7 are not equal alternate interior angles","loi":{"vi":"Thử dùng góc kề bù để chuyển số đo sang góc đồng vị với góc 7.","en":"Use an adjacent supplementary angle to reach an angle corresponding to angle 7."}},
            {"vi":"Đúng, vì mọi cặp góc cộng lại 180° luôn nằm trên hai đường song song","en":"Right, since any two angles summing to 180° lie on parallel lines","loi":{"vi":"Kiểm tra lại căn cứ vị trí đồng vị hoặc so le trong thay vì chỉ cộng hai góc bất kì.","en":"Check the corresponding or alternate-interior angle position rather than any 180° sum."}}],
          {"vi":"Góc 3 kề bù với góc 2 nên ∠3 = 180° − 106° = 74°. Khi đó ∠3 = ∠7 = 74° ở vị trí đồng vị nên a // b; Lan đúng.","en":"Angle 3 is supplementary to angle 2, so ∠3 = 180° − 106° = 74°. Corresponding angles ∠3 and ∠7 are equal, so a // b; Lan is right."},
          {"loai":"hai-duong","goc":74,"chu":{"2":"106°","7":"74°"},"alt":{"vi":"Hai đường thẳng a và b bị đường thẳng cắt, góc 2 ghi 106° và góc 7 ghi 74°.","en":"Two lines a and b cut by a transversal, with angle 2 labelled 106° and angle 7 labelled 74°."}}),
        q("par-test-tt6", "m7-parallel", 3,
          {"vi":"Hai góc so le trong của đường a, b là ∠A3 = 96° − 24 : 4 · 2 và ∠B5 = 84°. Huy kiểm tra song song theo sơ đồ dưới. Lời giải bắt đầu sai từ bước nào?","en":"Two alternate interior angles on lines a and b are ∠A3 = 96° − 24 ÷ 4 · 2 and ∠B5 = 84°. Huy tests parallelism as shown. At which step does the mistake start?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử tự tính riêng 24 : 4 · 2 rồi so với các ô trong sơ đồ.","en":"Work out 24 ÷ 4 · 2 on its own, then compare it with the boxes."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử coi ô trước là đúng rồi xem ô này suy ra có hợp lí không.","en":"Suppose the box before were right. Would this box follow from it?"}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Xem lại trong phép tính có cả chia và nhân không ngoặc thì phép nào làm trước.","en":"Check which operation comes first when division and multiplication appear without brackets."}}],
          {"vi":"Sai từ Bước 1: chia và nhân làm từ trái sang phải, nên 24 : 4 · 2 = 6 · 2 = 12, suy ra ∠A3 = 96° − 12° = 84° = ∠B5, vậy a // b.","en":"Error starts at Step 1: divide and multiply left to right, so 24 ÷ 4 · 2 = 6 · 2 = 12, giving ∠A3 = 96° − 12° = 84° = ∠B5, hence a // b."},
          {"loai":"day","o":[{"vi":"Làm 4·2=8 trước, được 93°","en":"Do 4·2=8 first, get 93°"},{"vi":"So 93° khác 84°","en":"See 93° differs from 84°"},{"vi":"Suy ra a không song song b","en":"Conclude a is not parallel to b"}],"alt":{"vi":"Sơ đồ ba bước kiểm tra song song: tính góc A3 ra 93°, so với 84°, rồi kết luận không song song.","en":"Three-step flowchart testing parallelism: computes angle A3 as 93°, compares with 84°, and concludes not parallel."}}),
        q("thm-gtkl-tt5", "m7-theorems", 0,
          {"vi":"Xét định lí: «Trong một tam giác, giao điểm ba đường trung trực cách đều ba đỉnh của tam giác đó». Cách ghi giả thiết (GT) và kết luận (KL) nào đúng?","en":"Consider the theorem: 'In a triangle, the intersection of the three perpendicular bisectors is equidistant from the three vertices.' Which hypothesis (H) and conclusion (C) are right?"},
          {"vi":"GT: O là giao ba trung trực ΔABC; KL: OA = OB = OC","en":"H: O is the circumcentre of ΔABC; C: OA = OB = OC"},
          [{"vi":"GT: OA = OB = OC; KL: O là giao ba phân giác ΔABC","en":"H: OA = OB = OC; C: O is the incentre of ΔABC","loi":{"vi":"Kiểm tra lại phần nào là điều kiện đã cho và phân biệt trung trực với phân giác.","en":"Recheck which part is given and distinguish perpendicular bisectors from angle bisectors."}},
            {"vi":"GT: O là giao ba trung trực ΔABC; KL: O cách đều ba cạnh","en":"H: O is the circumcentre of ΔABC; C: O is equal to sides","loi":{"vi":"Đọc kĩ xem định lí kết luận điểm O cách đều ba đỉnh hay ba cạnh.","en":"Read carefully whether the theorem concludes equal distance to vertices or sides."}},
            {"vi":"GT: O là giao ba đường cao ΔABC; KL: OA = OB = OC","en":"H: O is the orthocentre of ΔABC; C: OA = OB = OC","loi":{"vi":"Kiểm tra lại trong giả thiết của định lí nêu loại đường nào của tam giác.","en":"Recheck which triangle lines are named in the theorem's hypothesis."}}],
          {"vi":"Điều kiện đã cho (GT) là O là giao ba đường trung trực của ΔABC; điều suy ra (KL) là O cách đều ba đỉnh, tức OA = OB = OC.","en":"The given condition (H) is that O is the intersection of the three perpendicular bisectors; the conclusion (C) is OA = OB = OC."}),
        q("thm-gtkl-tt6", "m7-theorems", 2,
          {"vi":"Minh phát biểu: «Nếu điểm M nằm trên đường trung tuyến AD của tam giác ABC thì MA = 2 · MD» và nói đây là định lí luôn đúng. Minh nói đúng hay sai?","en":"Minh states: 'If point M lies on median AD of triangle ABC, then MA = 2 · MD' and claims this theorem is always true. Is Minh right or wrong?"},
          {"vi":"Sai, vì nếu M là trung điểm của AD thì MA = MD","en":"Wrong, since if M is the midpoint of AD then MA = MD"},
          [{"vi":"Đúng, vì mọi điểm trên trung tuyến đều chia đoạn theo tỉ lệ 2 : 1","en":"Right, since every point on a median divides it in ratio 2 : 1","loi":{"vi":"Thử chọn M là trung điểm của đoạn AD rồi so sánh độ dài MA và MD.","en":"Try taking M as the midpoint of AD and compare lengths MA and MD."}},
            {"vi":"Đúng, vì trung tuyến AD chỉ chứa duy nhất một điểm là trọng tâm","en":"Right, since median AD contains only a single point, the centroid","loi":{"vi":"Đoạn thẳng AD có bao nhiêu điểm và có phải điểm nào cũng là trọng tâm không?","en":"How many points lie on segment AD, and are they all the centroid?"}},
            {"vi":"Sai, vì trọng tâm luôn là trung điểm của đường trung tuyến AD","en":"Wrong, since the centroid is always the midpoint of median AD","loi":{"vi":"Nhớ lại tỉ lệ chia trung tuyến của trọng tâm G so với trung điểm đoạn AD.","en":"Recall the centroid's ratio along a median compared with the midpoint of AD."}}],
          {"vi":"Phát biểu thiếu giả thiết M là trọng tâm của ΔABC. Nếu chọn M là trung điểm AD thì MA = MD, là phản ví dụ bác bỏ; Minh sai.","en":"The statement omits that M is the centroid of ΔABC. Taking M as the midpoint of AD gives MA = MD, a counterexample; Minh is wrong."}),
        q("thm-proof-tt5", "m7-theorems", 2,
          {"vi":"Cho tam giác ABC cân tại A, kẻ đường cao AH vuông góc BC (H thuộc BC). Để chứng minh định lí «HB = HC», lập luận nào đúng và đầy đủ?","en":"In triangle ABC isosceles at A, altitude AH is perpendicular to BC (H on BC). Which proof step validly establishes 'HB = HC'?"},
          {"vi":"ΔAHB và ΔAHC vuông tại H có AB = AC và AH chung nên bằng nhau","en":"Right ΔAHB and ΔAHC have AB = AC and shared leg AH, so congruent"},
          [{"vi":"Vì H là trung điểm BC nên HB = HC, suy ra bằng nhau","en":"Since H is midpoint of BC, HB = HC, giving congruent triangles","loi":{"vi":"Không được lấy chính điều đang cần chứng minh làm căn cứ lập luận.","en":"Do not assume the exact conclusion you are trying to prove."}},
            {"vi":"Chỉ cần góc H vuông và hai góc nhọn ∠B = ∠C là đủ bằng nhau","en":"Right angle at H and equal acute angles ∠B = ∠C alone suffice","loi":{"vi":"Kiểm tra xem hai tam giác vuông chỉ có các góc bằng nhau đã chắc bằng nhau chưa.","en":"Check whether equal angles alone are enough for two right triangles to be congruent."}},
            {"vi":"Chỉ cần biết cạnh huyền AB = AC là hai tam giác vuông luôn bằng nhau","en":"Equal hypotenuses AB = AC alone always make right triangles congruent","loi":{"vi":"Ngoài cạnh huyền AB = AC, hai tam giác vuông này còn chung cạnh nào nữa?","en":"Besides hypotenuses AB = AC, which other side do the two right triangles share?"}}],
          {"vi":"Hai tam giác vuông ΔAHB và ΔAHC có cạnh huyền AB = AC (gt) và cạnh góc vuông AH chung nên bằng nhau, suy ra HB = HC.","en":"Right triangles ΔAHB and ΔAHC have hypotenuse AB = AC and common leg AH, so they are congruent by HL, giving HB = HC."}),
        q("thm-proof-tt6", "m7-theorems", 0,
          {"vi":"Với hai đường thẳng a song song b như hình, Lan chứng minh ∠1 + ∠8 = 180°: «Vì a // b nên ∠5 = ∠1 (đồng vị), mà ∠5 + ∠8 = 180° (kề bù), suy ra ∠1 + ∠8 = 180°». Lan làm đúng hay sai?","en":"For parallel lines a and b as shown, Lan proves ∠1 + ∠8 = 180°: 'Since a // b, ∠5 = ∠1 (corresponding), and ∠5 + ∠8 = 180° (supplementary), so ∠1 + ∠8 = 180°.' Is Lan right or wrong?"},
          {"vi":"Đúng, vì mỗi bước suy luận đều dựa đúng tính chất đồng vị và kề bù","en":"Right, because each step validly uses corresponding and supplementary angles"},
          [{"vi":"Sai, vì góc 1 và góc 5 so le trong chứ không đồng vị","en":"Wrong, because angles 1 and 5 are alternate interior, not corresponding","loi":{"vi":"Quan sát lại vị trí góc 1 và góc 5 ở hai giao điểm trên hình.","en":"Re-examine the positions of angles 1 and 5 at the two intersections."}},
            {"vi":"Sai, vì góc 5 và góc 8 là hai góc đối đỉnh nên bằng nhau","en":"Wrong, because angles 5 and 8 are vertical angles so they are equal","loi":{"vi":"Quan sát hai góc 5 và 8 ở giao điểm dưới xem chúng kề bù hay đối đỉnh.","en":"Look at angles 5 and 8 at the lower intersection: supplementary or vertical?"}},
            {"vi":"Sai, vì muốn chứng minh phải đo cụ thể góc 1 bằng thước đo góc","en":"Wrong, because proving requires measuring angle 1 with a protractor","loi":{"vi":"Nhớ lại chứng minh định lí dựa vào suy luận từ tính chất hay đo trên một hình vẽ.","en":"Recall whether proving a theorem relies on logical properties or measuring one drawing."}}],
          {"vi":"Trên hình, ∠1 và ∠5 đồng vị (bằng nhau do a // b), còn ∠5 và ∠8 kề bù (tổng 180°), nên thay thế suy ra ∠1 + ∠8 = 180° là đúng.","en":"In the diagram, ∠1 and ∠5 are corresponding (equal since a // b), and ∠5 and ∠8 are supplementary (sum 180°), so substitution validly gives ∠1 + ∠8 = 180°."},
          {"loai":"hai-duong","goc":65,"chu":{"1":"1","5":"5","8":"8"},"alt":{"vi":"Hai đường thẳng song song a và b bị đường thẳng cắt, đánh dấu góc 1, góc 5 và góc 8.","en":"Two parallel lines a and b cut by a transversal with angles 1, 5, and 8 marked."}})
      ]
    },
    {
      id: "toan7-kh-so-lieu-do-dac", title: {"vi":"Toán 7 · Ghép hai bài: số liệu và đo đạc","en":"Maths 7 · Two lessons in one: data and measuring"}, goal: GOAL,
      levels: [
        lv("m7-pk-direct", "Độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số", "Stack thickness is proportional to the sheet count; measure many sheets to cut error"),
        lv("m7-pk-cover", "Bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ", "Fixed covers: subtract them or compare two books to find one sheet"),
        lv("gr-measure", "Đo gián tiếp", "Indirect measurement"),
        lv("gr-shortest", "Đường ngắn nhất, khung tam giác", "Shortest path, triangular frame"),
        lv("data-kind", "Loại dữ liệu và cách thu thập cho đại diện", "Kinds of data and collecting a fair sample"),
        lv("data-pie", "Cách đọc và vẽ biểu đồ hình quạt tròn", "Reading and drawing pie charts"),
        lv("data-line", "Cách đọc biểu đồ đoạn thẳng", "Reading line graphs")
      ],
      questions: [
        q("m7-pk-direct-tt5", "m7-paper-stack", 3,
          {"vi":"Một xấp 400 tờ giấy cùng loại (không bìa) dày 32 mm. Sau khi lấy bớt x tờ thì xấp giấy còn lại dày 20 mm. Hỏi đã lấy bớt bao nhiêu tờ giấy?","en":"A coverless stack of 400 identical sheets is 32 mm thick. After removing x sheets, the remaining stack is 20 mm thick. How many sheets were removed?"},
          {"vi":"150 tờ","en":"150 sheets"},
          [{"vi":"250 tờ","en":"250 sheets","loi":{"vi":"Đọc kĩ xem đề bài hỏi số tờ còn lại trong xấp hay số tờ đã lấy bớt.","en":"Read carefully whether the question asks for sheets remaining or sheets removed."}},
            {"vi":"120 tờ","en":"120 sheets","loi":{"vi":"Tính lại độ dày của một tờ giấy từ 32 mm và 400 tờ rồi thử nhân ngược.","en":"Recalculate one sheet's thickness from 32 mm and 400 sheets, then multiply back."}},
            {"vi":"160 tờ","en":"160 sheets","loi":{"vi":"Tính phần độ dày giảm đi trước rồi chia cho độ dày đúng của một tờ giấy.","en":"Find the thickness decrease first, then divide by one sheet's true thickness."}}],
          {"vi":"Độ dày một tờ là 32 : 400 = 0,08 mm. Từ 32 − 0,08x = 20, chuyển vế được 0,08x = 12, suy ra x = 150 tờ.","en":"One sheet is 32 ÷ 400 = 0.08 mm thick. From 32 − 0.08x = 20, transposing gives 0.08x = 12, so x = 150 sheets."}),
        q("m7-pk-direct-tt6", "m7-paper-stack", 1,
          {"vi":"Một ram 500 tờ giấy màu cùng độ dày (không bìa) dày tổng cộng 45 mm, chia tỉ lệ màu như biểu đồ. Riêng chồng giấy vàng dày bao nhiêu mi-li-mét?","en":"A coverless ream of 500 identical-thickness coloured sheets is 45 mm thick, split by colour as shown. How thick is the stack of yellow sheets alone?"},
          {"vi":"13,5 mm","en":"13.5 mm"},
          [{"vi":"9 mm","en":"9 mm","loi":{"vi":"Kiểm tra lại tỉ lệ phần trăm của màu vàng trên biểu đồ quạt.","en":"Recheck the percentage of the yellow sector on the pie chart."}},
            {"vi":"15 mm","en":"15 mm","loi":{"vi":"Ba màu không chiếm phần bằng nhau; hãy tính theo đúng tỉ lệ phần trăm của giấy vàng.","en":"The three colours are not equal shares; use the exact percentage for yellow."}},
            {"vi":"22,5 mm","en":"22.5 mm","loi":{"vi":"Đối chiếu lại tên màu trên biểu đồ xem tỉ lệ đó thuộc giấy trắng hay giấy vàng.","en":"Check the chart labels to see whether that share is White or Yellow."}}],
          {"vi":"Giấy vàng có 30% · 500 = 150 tờ. Mỗi tờ dày 45 : 500 = 0,09 mm, nên chồng giấy vàng dày 150 · 0,09 = 13,5 mm.","en":"Yellow sheets number 30% · 500 = 150. Each sheet is 45 ÷ 500 = 0.09 mm thick, so the yellow stack is 150 · 0.09 = 13.5 mm."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Trắng","en":"White"},"so":50},{"nhan":{"vi":"Vàng","en":"Yellow"},"so":30},{"nhan":{"vi":"Xanh","en":"Blue"},"so":20}],"alt":{"vi":"Biểu đồ hình quạt tỉ lệ màu trong ram 500 tờ giấy: Trắng 50%, Vàng 30%, Xanh 20%.","en":"Pie chart of colour shares in a 500-sheet ream: White 50%, Yellow 30%, Blue 20%."}}),
        q("m7-pk-cover-tt5", "m7-paper-stack", 1,
          {"vi":"Hai cuốn sổ dùng cùng loại giấy ruột và cùng loại bìa có số đo như bảng. Tổng độ dày phần bìa của mỗi cuốn sổ bằng bao nhiêu mi-li-mét?","en":"Two notebooks use the same paper and identical covers, with measurements shown in the table. What is the total cover thickness of each notebook?"},
          {"vi":"3 mm","en":"3 mm"},
          [{"vi":"1,6 mm","en":"1.6 mm","loi":{"vi":"Tính lại độ dày 100 tờ giấy ruột của Sổ A rồi trừ khỏi 11 mm.","en":"Recalculate the thickness of 100 sheets in Book A and subtract from 11 mm."}},
            {"vi":"6,4 mm","en":"6.4 mm","loi":{"vi":"Hiệu độ dày hai cuốn sổ cho biết độ dày của phần giấy chênh thêm, chưa phải độ dày bìa.","en":"The thickness difference between the two books is the extra sheets, not the cover."}},
            {"vi":"8 mm","en":"8 mm","loi":{"vi":"Kiểm tra xem số đó là độ dày 100 tờ giấy ruột hay độ dày phần bìa.","en":"Check whether that value is the 100 inner sheets or the cover thickness."}}],
          {"vi":"80 tờ chênh nhau dày 17,4 − 11 = 6,4 mm nên 1 tờ dày 0,08 mm. Từ 100 · 0,08 + bìa = 11, chuyển vế được bìa dày 3 mm.","en":"80 extra sheets add 17.4 − 11 = 6.4 mm, so 1 sheet is 0.08 mm. From 100 · 0.08 + cover = 11, the cover is 3 mm."},
          {"loai":"bang","cot":[{"vi":"Sổ","en":"Book"},{"vi":"Số tờ","en":"Sheets"},{"vi":"Độ dày","en":"Thick"}],"hang":[[{"vi":"Sổ A","en":"Book A"},{"vi":"100","en":"100"},{"vi":"11 mm","en":"11 mm"}],[{"vi":"Sổ B","en":"Book B"},{"vi":"180","en":"180"},{"vi":"17,4 mm","en":"17.4 mm"}]],"alt":{"vi":"Bảng hai cuốn sổ: Sổ A có 100 tờ dày 11 mm, Sổ B có 180 tờ dày 17,4 mm.","en":"Table of two notebooks: Book A has 100 sheets at 11 mm, Book B has 180 sheets at 17.4 mm."}}),
        q("m7-pk-cover-tt6", "m7-paper-stack", 3,
          {"vi":"Hai quyển vở cùng bìa dày 2,4 mm có độ dày lần lượt là (0,1x + 2,4) mm và (0,1x + 6,4) mm. Khoa lấy hiệu hai đa thức và kết luận độ chênh lệch đúng 4 mm, không phụ thuộc độ dày bìa. Khoa đúng hay sai?","en":"Two notebooks with identical 2.4 mm covers have thicknesses (0.1x + 2.4) mm and (0.1x + 6.4) mm. Khoa subtracts the polynomials and says the difference is 4 mm, independent of cover thickness. Is Khoa right or wrong?"},
          {"vi":"Đúng, vì khi trừ hai đa thức cả 0,1x và phần bìa đều triệt tiêu","en":"Right, because subtracting cancels both 0.1x and the 2.4 mm cover"},
          [{"vi":"Sai, vì hiệu hai đa thức bằng 0,2x + 4 mm nên vẫn còn x","en":"Wrong, because the difference is 0.2x + 4 mm so x remains","loi":{"vi":"Kiểm tra dấu của 0,1x khi bỏ ngoặc phép trừ hai đa thức.","en":"Check the sign of 0.1x when removing brackets in polynomial subtraction."}},
            {"vi":"Sai, vì phải cộng thêm 2,4 mm của bìa thành 8,8 mm","en":"Wrong, because the 2.4 mm cover must be added to get 8.8 mm","loi":{"vi":"Bỏ ngoặc có dấu trừ đằng trước thì dấu của +2,4 đổi thành gì?","en":"When removing brackets after a minus sign, what happens to +2.4?"}},
            {"vi":"Sai, vì chưa biết giá trị x nên không tính được độ chênh lệch","en":"Wrong, because the difference cannot be found without knowing x","loi":{"vi":"Thử đặt phép trừ hai đa thức và thu gọn các hạng tử cùng bậc trước.","en":"Subtract the two polynomials and combine like terms first."}}],
          {"vi":"(0,1x + 6,4) − (0,1x + 2,4) = 0,1x + 6,4 − 0,1x − 2,4 = 4 (mm). Cả 0,1x và phần bìa 2,4 mm đều triệt tiêu, nên Khoa đúng.","en":"(0.1x + 6.4) − (0.1x + 2.4) = 0.1x + 6.4 − 0.1x − 2.4 = 4 (mm). Both 0.1x and the 2.4 mm cover cancel, so Khoa is right."}),
        q("gr-measure-tt5", "m7-geo-real", 0,
          {"vi":"Để đo chiều rộng khúc mương AB, kĩ sư chọn C trên bờ sao cho ∠CAB = 90° và AC = 18 m, rồi dựng ΔA'B'C vuông tại A' có A'C = 18 m, ∠A'CB' = ∠ACB = 52° và đo A'B' = 23 m. Khúc mương rộng bao nhiêu và vì sao?","en":"To measure canal width AB, a surveyor picks C on the bank with ∠CAB = 90° and AC = 18 m, builds right ΔA'B'C (right at A') with A'C = 18 m, ∠A'CB' = ∠ACB = 52°, and measures A'B' = 23 m. What is AB and why?"},
          {"vi":"23 m, vì ΔABC = ΔA'B'C theo cạnh góc vuông − góc nhọn kề","en":"23 m, since ΔABC = ΔA'B'C by leg-acute angle congruence"},
          [{"vi":"18 m, vì hai đoạn AC và A'C đều đo bằng 18 m trên bờ","en":"18 m, since both AC and A'C measure 18 m on the bank","loi":{"vi":"Xác định cạnh tương ứng với AB trong hai tam giác vuông bằng nhau.","en":"Identify the side corresponding to AB in the two congruent right triangles."}},
            {"vi":"23 m, vì hai tam giác chỉ cần chung đỉnh C và có góc vuông","en":"23 m, since two right triangles only need shared vertex C","loi":{"vi":"Góc vuông và đỉnh chung chưa đủ; xem còn những dữ kiện nào bằng nhau nữa.","en":"A right angle and shared vertex are not enough; check the other equal parts."}},
            {"vi":"41 m, vì phải cộng hai số đo 18 m và 23 m trên bờ","en":"41 m, since 18 m and 23 m on the bank must be added","loi":{"vi":"Hai tam giác bằng nhau thì hai cạnh tương ứng có độ dài thế nào?","en":"How do corresponding sides compare in two congruent triangles?"}}],
          {"vi":"ΔABC và ΔA'B'C vuông tại A, A' có AC = A'C = 18 m và góc nhọn kề ∠ACB = ∠A'CB' = 52° nên bằng nhau, suy ra AB = A'B' = 23 m.","en":"Right triangles ΔABC and ΔA'B'C have equal legs AC = A'C = 18 m and adjacent acute angles 52°, so they are congruent and AB = A'B' = 23 m."},
          {"loai":"tam-giac-goc","goc":[90,38,52],"dinh":["A","B","C"],"chu":["90°","","52°"],"alt":{"vi":"Tam giác vuông ABC vuông tại A, góc C bằng 52 độ dùng đo gián tiếp chiều rộng khúc mương.","en":"Right triangle ABC with 90° at A and 52° at C used to measure canal width indirectly."}}),
        q("gr-measure-tt6", "m7-geo-real", 2,
          {"vi":"Một khung mái nhà hình tam giác cân ABC (AB = AC) có góc ở đỉnh A bằng 108° như hình. Thanh giằng ngang DE song song đáy BC (D thuộc AB, E thuộc AC). Tính góc ADE.","en":"An isosceles roof truss ABC (AB = AC) has apex angle A equal to 108° as shown. A horizontal tie beam DE is parallel to base BC (D on AB, E on AC). Find angle ADE."},
          {"vi":"36°","en":"36°"},
          [{"vi":"72°","en":"72°","loi":{"vi":"72° là tổng hai góc ở đáy của tam giác cân; nhớ chia đôi để tìm một góc đáy.","en":"72° is the sum of both base angles; divide by 2 for one base angle."}},
            {"vi":"54°","en":"54°","loi":{"vi":"Tính góc ở đáy B từ tổng ba góc 180°, không lấy một nửa góc đỉnh A.","en":"Find base angle B from the 180° angle sum rather than halving angle A."}},
            {"vi":"108°","en":"108°","loi":{"vi":"Khi DE song song BC thì góc ADE đồng vị với góc nào của tam giác ABC?","en":"When DE is parallel to BC, which angle of ΔABC corresponds to ∠ADE?"}}],
          {"vi":"Tam giác ABC cân tại A nên ∠B = (180° − 108°) : 2 = 36°. Vì DE // BC nên ∠ADE = ∠B = 36° (đồng vị).","en":"In isosceles ΔABC, ∠B = (180° − 108°) ÷ 2 = 36°. Since DE // BC, corresponding angles give ∠ADE = ∠B = 36°."},
          {"loai":"tam-giac-goc","goc":[108,36,36],"dinh":["A","B","C"],"chu":["108°","?",""],"alt":{"vi":"Tam giác cân ABC mô phỏng khung mái nhà có góc đỉnh A bằng 108 độ và góc đáy B ghi dấu hỏi.","en":"Isosceles triangle ABC modelling a roof truss with apex angle A of 108° and a question mark at B."}}),
        q("gr-shortest-tt5", "m7-geo-real", 2,
          {"vi":"Bảng ghi độ dài bốn phương án kéo ống nước từ đường thẳng vào nhà A. Giá ống 40 nghìn đồng/m, cộng 120 nghìn đồng tiền nối; nếu dài không quá 16 m thì được giảm 50 nghìn đồng. Chi phí thấp nhất là bao nhiêu?","en":"The table lists four pipe routes from a straight road to house A. Pipe costs 40 thousand dong/m plus 120 thousand dong for fittings; routes at most 16 m get 50 thousand dong off. What is the minimum cost?"},
          {"vi":"670 nghìn đồng","en":"670 thousand dong"},
          [{"vi":"720 nghìn đồng","en":"720 thousand dong","loi":{"vi":"Kiểm tra xem đoạn ngắn nhất có đủ điều kiện được giảm 50 nghìn đồng không.","en":"Check whether the shortest route qualifies for the 50 thousand dong discount."}},
            {"vi":"800 nghìn đồng","en":"800 thousand dong","loi":{"vi":"So sánh độ dài đường vuông góc và các đường xiên trong bảng để chọn đoạn ngắn nhất.","en":"Compare the perpendicular and oblique routes in the table to pick the shortest one."}},
            {"vi":"750 nghìn đồng","en":"750 thousand dong","loi":{"vi":"Kiểm tra lại độ dài của phương án ngắn nhất và điều kiện giảm giá của nó.","en":"Recheck the length of the shortest route and its discount condition."}}],
          {"vi":"Đường vuông góc AH = 15 m ngắn nhất và được giảm 50 nghìn đồng. Chi phí là 15 · 40 + 120 − 50 = 670 nghìn đồng.","en":"Perpendicular AH = 15 m is shortest and qualifies for the discount. Total cost is 15 · 40 + 120 − 50 = 670 thousand dong."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Độ dài","en":"Length"},{"vi":"Loại","en":"Type"}],"hang":[[{"vi":"H","en":"H"},{"vi":"15 m","en":"15 m"},{"vi":"Vuông góc","en":"Perp."}],[{"vi":"B","en":"B"},{"vi":"17 m","en":"17 m"},{"vi":"Xiên","en":"Oblique"}],[{"vi":"D","en":"D"},{"vi":"20 m","en":"20 m"},{"vi":"Xiên","en":"Oblique"}],[{"vi":"C","en":"C"},{"vi":"25 m","en":"25 m"},{"vi":"Xiên","en":"Oblique"}]],"alt":{"vi":"Bảng bốn phương án nối ống: H dài 15 m vuông góc, còn B, D, C dài 17 m, 20 m, 25 m là đường xiên.","en":"Table of four pipe routes: perpendicular H at 15 m, and oblique routes B, D, C at 17 m, 20 m, and 25 m."}}),
        q("gr-shortest-tt6", "m7-geo-real", 0,
          {"vi":"Cho tam giác tù ABC có góc A bằng 116°, đường cao BD vuông góc đường thẳng AC (chân D nằm ngoài cạnh AC). Phong nói đoạn BC ngắn hơn đường cao BD vì D nằm ngoài cạnh AC. Phong nói đúng hay sai?","en":"In obtuse triangle ABC (∠A = 116°), altitude BD is perpendicular to line AC with foot D outside segment AC. Phong claims BC is shorter than BD because D lies outside AC. Is Phong right or wrong?"},
          {"vi":"Sai, vì BD vuông góc đường thẳng AC nên ngắn hơn đường xiên BC","en":"Wrong, since BD is perpendicular to line AC, shorter than oblique BC"},
          [{"vi":"Đúng, vì chân D nằm ngoài cạnh AC nên đoạn BD bị kéo dài hơn BC","en":"Right, since foot D outside AC makes BD longer than BC","loi":{"vi":"Xét trong tam giác vuông BDC (vuông tại D) xem cạnh nào là cạnh huyền.","en":"In right triangle BDC (right at D), check which side is the hypotenuse."}},
            {"vi":"Đúng, vì trong tam giác tù cạnh đối diện góc nhọn luôn ngắn hơn đường cao","en":"Right, since in an obtuse triangle the side opposite an acute angle is shorter","loi":{"vi":"So sánh độ dài đường vuông góc và đường xiên kẻ từ cùng điểm B tới đường thẳng AC.","en":"Compare the perpendicular and an oblique segment from B to the same line AC."}},
            {"vi":"Sai, vì đường cao BD và cạnh BC luôn có độ dài bằng nhau","en":"Wrong, since altitude BD and side BC always have equal length","loi":{"vi":"Một đoạn vuông góc và một đường xiên từ cùng điểm B xuống đường AC có thể bằng nhau không?","en":"Can a perpendicular and an oblique segment from B to line AC ever be equal?"}}],
          {"vi":"Dù chân D nằm ngoài đoạn AC, BD vẫn là đường vuông góc còn BC là đường xiên kẻ từ B xuống đường thẳng AC, nên BD luôn ngắn hơn BC; Phong sai.","en":"Even with D outside segment AC, BD is perpendicular and BC is oblique from B to line AC, so BD is always shorter than BC; Phong is wrong."}),
        q("data-kind-tt5", "m7-data", 3,
          {"vi":"Bảng thống kê ghi số đo hai góc nhọn của bốn tấm ê-ke hình tam giác vuông do học sinh đo lại. Dữ liệu ở hàng nào không hợp lí?","en":"The table records the two acute angles of four right-triangle set squares measured by students. Which row contains invalid data?"},
          {"vi":"Mẫu 3","en":"Set 3"},
          [{"vi":"Mẫu 1","en":"Set 1","loi":{"vi":"Cộng hai góc nhọn của Mẫu 1 xem có đúng bằng 90° không.","en":"Add the two acute angles in Set 1 to check whether they sum to 90°."}},
            {"vi":"Mẫu 2","en":"Set 2","loi":{"vi":"Thử cộng 47° và 43° rồi đối chiếu với tổng hai góc nhọn tam giác vuông.","en":"Add 47° and 43° and compare with the sum of acute angles in a right triangle."}},
            {"vi":"Mẫu 4","en":"Set 4","loi":{"vi":"Kiểm tra tổng hai góc nhọn ở Mẫu 4 và so với ba mẫu còn lại.","en":"Check the sum of the two acute angles in Set 4 and compare across all rows."}}],
          {"vi":"Trong tam giác vuông, hai góc nhọn cộng lại phải bằng 90°. Mẫu 3 có 64° + 36° = 100° khác 90° nên dữ liệu không hợp lí.","en":"A right triangle's two acute angles must sum to 90°. Set 3 gives 64° + 36° = 100°, so its data is invalid."},
          {"loai":"bang","cot":[{"vi":"Ê-ke","en":"Square"},{"vi":"Góc 1","en":"Angle 1"},{"vi":"Góc 2","en":"Angle 2"}],"hang":[[{"vi":"Mẫu 1","en":"Set 1"},{"vi":"38°","en":"38°"},{"vi":"52°","en":"52°"}],[{"vi":"Mẫu 2","en":"Set 2"},{"vi":"47°","en":"47°"},{"vi":"43°","en":"43°"}],[{"vi":"Mẫu 3","en":"Set 3"},{"vi":"64°","en":"64°"},{"vi":"36°","en":"36°"}],[{"vi":"Mẫu 4","en":"Set 4"},{"vi":"29°","en":"29°"},{"vi":"61°","en":"61°"}]],"alt":{"vi":"Bảng số đo hai góc nhọn của bốn mẫu ê-ke vuông: 38° và 52°, 47° và 43°, 64° và 36°, 29° và 61°.","en":"Table of acute angles for four right set squares: 38° and 52°, 47° and 43°, 64° and 36°, 29° and 61°."}}),
        q("data-kind-tt6", "m7-data", 1,
          {"vi":"Phiếu kiểm tra tấm gỗ tam giác ghi: loại gỗ là «Thông», trung tuyến AM dài 24 cm, trọng tâm G cách A là 16 cm và cách M là 8 cm. Chi nói «loại gỗ» là dữ liệu không phải số và các số đo đều hợp lí. Chi đúng hay sai?","en":"An inspection log lists wood type 'Pine', median AM = 24 cm, and centroid G with AG = 16 cm, GM = 8 cm. Chi says 'wood type' is non-numerical data and all lengths are valid. Is Chi right or wrong?"},
          {"vi":"Đúng, vì loại gỗ không phải số và AG, GM khớp tỉ lệ trọng tâm","en":"Right, since wood type is non-numerical and AG, GM match centroid ratio"},
          [{"vi":"Sai, vì trọng tâm G chia đôi AM nên AG và GM đều 12 cm","en":"Wrong, since centroid G bisects AM so AG and GM are both 12 cm","loi":{"vi":"Nhớ lại tỉ lệ giữa AG và GM trên đường trung tuyến AM của trọng tâm G.","en":"Recall the ratio between AG and GM along median AM for centroid G."}},
            {"vi":"Sai, vì «Thông» vẫn là dữ liệu số đo bằng đơn vị độ dài chuẩn","en":"Wrong, since 'Pine' is still numerical data measured in length units","loi":{"vi":"Giá trị «Thông» được viết bằng chữ hay bằng số đo cụ thể?","en":"Is the entry 'Pine' recorded as a word category or as a number?"}},
            {"vi":"Sai, vì AG ngắn hơn GM nên 16 cm và 8 cm bị ghi ngược","en":"Wrong, since AG is shorter than GM so 16 cm and 8 cm are swapped","loi":{"vi":"Trên trung tuyến AM, đoạn từ đỉnh A tới trọng tâm G hay đoạn tới trung điểm M dài hơn?","en":"On median AM, is the segment from vertex A or from midpoint M longer?"}}],
          {"vi":"«Thông» là dữ liệu không phải số. Với AM = 24 cm, trọng tâm G có AG = (2/3) · 24 = 16 cm và GM = 8 cm là hoàn toàn hợp lí, nên Chi đúng.","en":"'Pine' is non-numerical data. For AM = 24 cm, centroid G gives AG = (2/3) · 24 = 16 cm and GM = 8 cm, which is valid, so Chi is right."}),
        q("data-pie-tt5", "m7-data", 1,
          {"vi":"Biểu đồ quạt biểu diễn tỉ lệ ba loại sách trong tủ sách lớp 7A. Biết nếu cho mượn 18 quyển sách Khoa học thì còn lại 52 quyển sách Khoa học. Tổng số sách trong tủ lúc đầu là bao nhiêu?","en":"The pie chart shows the share of three book genres in class 7A's library. If 18 Science books are lent out, 52 Science books remain. How many books were in the library initially?"},
          {"vi":"200 quyển","en":"200 books"},
          [{"vi":"70 quyển","en":"70 books","loi":{"vi":"Số đó mới là số sách Khoa học ban đầu, chưa phải tổng số sách cả ba loại.","en":"That is only the initial Science books, not the total across all three genres."}},
            {"vi":"150 quyển","en":"150 books","loi":{"vi":"Lấy số sách Khoa học ban đầu chia cho đúng tỉ lệ phần trăm trên biểu đồ quạt.","en":"Divide the initial Science books by the exact percentage shown on the pie chart."}},
            {"vi":"260 quyển","en":"260 books","loi":{"vi":"Thử tính 35% của số này rồi trừ 18 xem có ra 52 không.","en":"Try taking 35% of this total and subtracting 18 to see if you get 52."}}],
          {"vi":"Gọi tổng số sách là x. Từ 0,35x − 18 = 52, chuyển vế được 0,35x = 70, suy ra x = 70 : 0,35 = 200 quyển.","en":"Let x be the total books. From 0.35x − 18 = 52, transposing gives 0.35x = 70, so x = 70 ÷ 0.35 = 200 books."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Truyện","en":"Fiction"},"so":45},{"nhan":{"vi":"Khoa học","en":"Science"},"so":35},{"nhan":{"vi":"Kĩ năng","en":"Skills"},"so":20}],"alt":{"vi":"Biểu đồ hình quạt tỉ lệ sách lớp 7A: Truyện 45%, Khoa học 35%, Kĩ năng 20%.","en":"Pie chart of class 7A library books: Fiction 45%, Science 35%, Skills 20%."}}),
        q("data-pie-tt6", "m7-data", 3,
          {"vi":"Biểu đồ quạt biểu diễn phương tiện đi học của học sinh khối 7. Góc kề bù với góc ở tâm của hình quạt «Xe đạp» có số đo bằng bao nhiêu độ?","en":"The pie chart shows how 7th graders commute to school. What is the measure of the angle adjacent and supplementary to the central angle of the 'Bicycle' sector?"},
          {"vi":"36°","en":"36°"},
          [{"vi":"144°","en":"144°","loi":{"vi":"Kiểm tra lại đề bài hỏi góc ở tâm của hình quạt hay góc kề bù với nó.","en":"Check whether the question asks for the central angle or its supplementary angle."}},
            {"vi":"40°","en":"40°","loi":{"vi":"Đổi 40% sang độ trên cả đường tròn 360° trước khi tìm góc kề bù.","en":"Convert 40% to degrees out of a full 360° circle before finding the supplement."}},
            {"vi":"54°","en":"54°","loi":{"vi":"Tính lại góc ở tâm của 40% rồi lấy 180° trừ đi kết quả đó.","en":"Recalculate 40% of 360°, then subtract it from 180°."}}],
          {"vi":"Góc ở tâm hình quạt Xe đạp là 40% · 360° = 144°. Góc kề bù với góc này bằng 180° − 144° = 36°.","en":"The Bicycle sector's central angle is 40% · 360° = 144°. Its adjacent supplementary angle is 180° − 144° = 36°."},
          {"loai":"quat","phan":[{"nhan":{"vi":"Xe đạp","en":"Bicycle"},"so":40},{"nhan":{"vi":"Đi bộ","en":"Walk"},"so":25},{"nhan":{"vi":"Xe buýt","en":"Bus"},"so":20},{"nhan":{"vi":"Ô tô","en":"Car"},"so":15}],"alt":{"vi":"Biểu đồ quạt phương tiện đi học: Xe đạp 40%, Đi bộ 25%, Xe buýt 20%, Ô tô 15%.","en":"Pie chart of school commute modes: Bicycle 40%, Walk 25%, Bus 20%, Car 15%."}}),
        q("data-line-tt5", "m7-data", 0,
          {"vi":"Biểu đồ ghi lượng điện một cửa hàng dùng trong năm ngày. Giá điện 2 nghìn đồng/kWh, mỗi ngày thêm 5 nghìn đồng phí dịch vụ. Hai ngày dùng nhiều điện nhất hết tất cả bao nhiêu tiền?","en":"The chart shows a shop’s electricity use over five days. Electricity costs 2 thousand dong per kWh, plus a 5 thousand dong service fee each day. What is the total cost of the two days with the highest use?"},
          {"vi":"90 nghìn đồng","en":"90 thousand dong"},
          [{"vi":"85 nghìn đồng","en":"85 thousand dong","loi":{"vi":"Cách này chỉ tính phí dịch vụ một lần. Thử viết riêng tiền của từng ngày.","en":"This counts the service fee only once. Write the cost of each day separately."}},
            {"vi":"80 nghìn đồng","en":"80 thousand dong","loi":{"vi":"Số này mới là tiền điện. Thử đọc lại xem mỗi ngày còn phải trả gì.","en":"This is only the cost of the electricity. What else is paid each day?"}},
            {"vi":"86 nghìn đồng","en":"86 thousand dong","loi":{"vi":"Cách này chọn đúng một ngày, còn ngày kia thì chưa. Thử xếp năm điểm từ cao xuống thấp.","en":"This gets one day right but not the other. Put the five points in order from highest to lowest."}}],
          {"vi":"Hai ngày cao nhất là T6 (22 kWh) và T4 (18 kWh). Tiền phải trả là (22 + 18) · 2 + 2 · 5 = 80 + 10 = 90 nghìn đồng.","en":"The two highest days are Fri (22 kWh) and Wed (18 kWh). The cost is (22 + 18) · 2 + 2 · 5 = 80 + 10 = 90 thousand dong."},
          {"loai":"gap","donVi":{"vi":"kWh","en":"kWh"},"vach":4,"diem":[{"nhan":{"vi":"T2","en":"Mon"},"so":12},{"nhan":{"vi":"T3","en":"Tue"},"so":16},{"nhan":{"vi":"T4","en":"Wed"},"so":18},{"nhan":{"vi":"T5","en":"Thu"},"so":14},{"nhan":{"vi":"T6","en":"Fri"},"so":22}],"alt":{"vi":"Biểu đồ đoạn thẳng điện năng năm ngày: T2 là 12, T3 là 16, T4 là 18, T5 là 14, T6 là 22 kWh.","en":"Line chart of five-day electricity use: Mon 12, Tue 16, Wed 18, Thu 14, Fri 22 kWh."}}),
        q("data-line-tt6", "m7-data", 2,
          {"vi":"Một hiệu sách bán được 14, 20, 26 và x quyển trong bốn tuần liền, tất cả 95 quyển. Nam tìm mức tăng từ Tuần 3 sang Tuần 4 theo sơ đồ. Lời giải sai ở bước nào?","en":"A bookshop sold 14, 20, 26 and x books in four weeks, 95 in all. Nam finds the rise from Week 3 to Week 4 as shown. Which step is wrong?"},
          {"vi":"Không có bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Tự cộng lại số sách bán trong ba tuần đầu rồi so với số ghi trong sơ đồ.","en":"Add the first three weeks yourself and compare with the total shown."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử thay giá trị x vừa tìm lại vào đẳng thức tổng bốn tuần xem có khớp 95 không.","en":"Substitute the resulting x back into the four-week sum to check if it equals 95."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"So sánh số sách của Tuần 4 với Tuần 3 xem mức tăng có khớp không.","en":"Compare Week 4 with Week 3 to verify the amount of increase."}}],
          {"vi":"Tổng ba tuần đầu là 14 + 20 + 26 = 60, suy ra x = 95 − 60 = 35, và 35 − 26 = 9 quyển. Cả ba bước đều đúng.","en":"The first three weeks sum to 14 + 20 + 26 = 60, giving x = 95 − 60 = 35, and 35 − 26 = 9 books. All three steps are right."},
          {"loai":"day","o":[{"vi":"60 + x = 95","en":"60 + x = 95"},{"vi":"Chuyển vế được x = 35","en":"Transpose to get x = 35"},{"vi":"Tuần 4 tăng 9 quyển","en":"Week 4 rises by 9 books"}],"alt":{"vi":"Sơ đồ ba bước: lập 60 + x = 95, chuyển vế được x = 35, kết luận Tuần 4 tăng 9 quyển.","en":"Three-step flowchart: writes 60 + x = 95, transposes to x = 35, concludes Week 4 rises by 9 books."}})
      ]
    },
    {
      id: "toan7-kh-da-thuc", title: {"vi":"Toán 7 · Ghép hai bài: đa thức và chuyển vế","en":"Maths 7 · Two lessons in one: polynomials and rearranging"}, goal: GOAL,
      levels: [
        lv("pop-addsub", "Cộng, trừ đa thức", "Adding and subtracting polynomials"),
        lv("pop-mul", "Nhân đa thức", "Multiplying polynomials"),
        lv("pop-check", "Cách thử lại kết quả bằng một số cụ thể", "Checking a result by putting in a number"),
        lv("pdiv-mono", "Chia cho đơn thức", "Dividing by a monomial"),
        lv("pdiv-long", "Chia đa thức một biến", "Dividing polynomials in one variable"),
        lv("ot-order", "Thứ tự thực hiện các phép tính", "The order of operations"),
        lv("ot-move", "Quy tắc chuyển vế khi tìm x", "The transposing rule when solving for x")
      ],
      questions: [
        q("pop-addsub-tt5", "m7-polynomial-operations", 2,
          {"vi":"Tấm gỗ thứ nhất hình chữ nhật có diện tích 8x³ − 4x² (cm²) và chiều rộng 2x (cm, với x dương). Tấm gỗ thứ hai dài x² − 3x + 5 (cm). Hiệu chiều dài tấm thứ nhất trừ tấm thứ hai là đa thức nào?","en":"Board 1 is a rectangle of area 8x³ − 4x² (cm²) and width 2x (cm, x positive). Board 2 has length x² − 3x + 5 (cm). What polynomial gives Board 1's length minus Board 2's length?"},
          {"vi":"3x² + x − 5","en":"3x² + x − 5"},
          [{"vi":"3x² − 5x + 5","en":"3x² − 5x + 5","loi":{"vi":"Kiểm tra lại dấu của tất cả các hạng tử trong ngoặc khi thực hiện phép trừ đa thức.","en":"Recheck the signs of all terms inside brackets during polynomial subtraction."}},
            {"vi":"3x² + x + 5","en":"3x² + x + 5","loi":{"vi":"Thử thay x = 2 vào cả hai tấm gỗ rồi đối chiếu hiệu độ dài với đa thức vừa chọn.","en":"Substitute x = 2 into both boards and compare the length difference with this polynomial."}},
            {"vi":"5x² − 5x + 5","en":"5x² − 5x + 5","loi":{"vi":"Đọc kĩ xem đề bài yêu cầu tính tổng hay hiệu hai chiều dài.","en":"Read carefully whether the problem asks for the sum or difference of lengths."}}],
          {"vi":"Chiều dài tấm 1 là (8x³ − 4x²) : 2x = 4x² − 2x. Hiệu hai chiều dài là (4x² − 2x) − (x² − 3x + 5) = 3x² + x − 5.","en":"Board 1's length is (8x³ − 4x²) ÷ 2x = 4x² − 2x. The difference is (4x² − 2x) − (x² − 3x + 5) = 3x² + x − 5."}),
        q("pop-addsub-tt6", "m7-polynomial-operations", 0,
          {"vi":"Để tìm đa thức P(x) thoả mãn P(x) + (2x² − 3x + 1) = 5x² + x − 4, Thảo làm theo sơ đồ dưới. Lời giải bắt đầu sai từ bước nào?","en":"To find polynomial P(x) satisfying P(x) + (2x² − 3x + 1) = 5x² + x − 4, Thao follows the steps below. At which step does the mistake start?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Kiểm tra quy tắc chuyển cả đa thức sang vế phải có đúng đổi thành phép trừ không.","en":"Check whether transposing the entire polynomial to the right side properly becomes subtraction."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử thay x = 1 vào từng ô của sơ đồ xem dòng nào bắt đầu lệch giá trị.","en":"Substitute x = 1 into each box to see where the value first diverges."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Thử thay x = 1 vào kết quả cuối rồi cộng với (2x² − 3x + 1) xem có khớp vế phải không.","en":"Substitute x = 1 into the final result and add (2x² − 3x + 1) to check the right side."}}],
          {"vi":"Sai từ Bước 2: bỏ ngoặc có dấu trừ trước phải đổi dấu mọi hạng tử thành −2x² + 3x − 1, nên P(x) = 3x² + 4x − 5.","en":"Error starts at Step 2: removing brackets after a minus sign flips every term to −2x² + 3x − 1, giving P(x) = 3x² + 4x − 5."},
          {"loai":"day","o":[{"vi":"P(x) = (5x²+x−4) − (2x²−3x+1)","en":"P(x) = (5x²+x−4) − (2x²−3x+1)"},{"vi":"Bỏ ngoặc: 5x²+x−4 − 2x²−3x+1","en":"Expand: 5x²+x−4 − 2x²−3x+1"},{"vi":"Thu gọn được 3x²−2x−3","en":"Simplify to 3x²−2x−3"}],"alt":{"vi":"Sơ đồ ba bước tìm P(x): chuyển vế, bỏ ngoặc phép trừ đa thức, rồi thu gọn.","en":"Three-step flowchart to find P(x): transpose, remove brackets in subtraction, and combine like terms."}}),
        q("pop-mul-tt5", "m7-polynomial-operations", 3,
          {"vi":"Một phép chia đa thức A(x) cho đa thức B(x) có các thành phần ghi trong bảng. Đa thức bị chia A(x) là đa thức nào?","en":"A polynomial division of A(x) by B(x) has the components listed in the table. What is the dividend polynomial A(x)?"},
          {"vi":"2x² + x − 11","en":"2x² + x − 11"},
          [{"vi":"2x² + x − 15","en":"2x² + x − 15","loi":{"vi":"Kiểm tra lại hệ thức A = B · Q + R xem đã cộng phần số dư vào chưa.","en":"Check the identity A = B · Q + R to see if the remainder was added."}},
            {"vi":"2x² − x − 11","en":"2x² − x − 11","loi":{"vi":"Tính lại tổng hai hạng tử bậc nhất khi nhân (x + 3) với (2x − 5).","en":"Recalculate the sum of the two linear terms when multiplying (x + 3) by (2x − 5)."}},
            {"vi":"2x² − 11","en":"2x² − 11","loi":{"vi":"Nhân đủ cả bốn cặp hạng tử của hai đa thức trước khi cộng số dư.","en":"Multiply all four pairs of terms in the two polynomials before adding the remainder."}}],
          {"vi":"A(x) = (x + 3)(2x − 5) + 4 = 2x² − 5x + 6x − 15 + 4 = 2x² + x − 11.","en":"A(x) = (x + 3)(2x − 5) + 4 = 2x² − 5x + 6x − 15 + 4 = 2x² + x − 11."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Đa thức chia","en":"Divisor B"},{"vi":"x + 3","en":"x + 3"}],[{"vi":"Thương Q","en":"Quotient Q"},{"vi":"2x − 5","en":"2x − 5"}],[{"vi":"Số dư R","en":"Remainder R"},{"vi":"4","en":"4"}]],"alt":{"vi":"Bảng phép chia đa thức: đa thức chia x + 3, thương 2x − 5, số dư 4.","en":"Table of polynomial division parts: divisor x + 3, quotient 2x − 5, remainder 4."}}),
        q("pop-mul-tt6", "m7-polynomial-operations", 1,
          {"vi":"Thu gọn biểu thức M(x) = (x + 2) · (x − 3) + 2 · 3² theo đúng thứ tự thực hiện phép tính, ta được đa thức nào?","en":"Simplifying M(x) = (x + 2) · (x − 3) + 2 · 3² using the correct order of operations gives which polynomial?"},
          {"vi":"x² − x + 12","en":"x² − x + 12"},
          [{"vi":"x² − x + 30","en":"x² − x + 30","loi":{"vi":"Kiểm tra lại thứ tự tính 2 · 3²: nâng luỹ thừa trước hay nhân 2 · 3 trước?","en":"Recheck the order in 2 · 3²: evaluate the power first or multiply 2 · 3 first?"}},
            {"vi":"x² − x + 6","en":"x² − x + 6","loi":{"vi":"Tính lại giá trị của 3² là 3 · 3 chứ không phải 3 · 2.","en":"Recalculate 3² as 3 · 3 rather than 3 · 2."}},
            {"vi":"x² + 12","en":"x² + 12","loi":{"vi":"Mở đủ bốn tích của phép nhân (x + 2)(x − 3) rồi mới thu gọn.","en":"Expand all four products in (x + 2)(x − 3) before combining terms."}}],
          {"vi":"Ta có (x + 2)(x − 3) = x² − x − 6 và 2 · 3² = 2 · 9 = 18. Cộng lại được M(x) = x² − x + 12.","en":"We get (x + 2)(x − 3) = x² − x − 6 and 2 · 3² = 2 · 9 = 18. Adding gives M(x) = x² − x + 12."}),
        q("pop-check-tt5", "m7-polynomial-operations", 1,
          {"vi":"Bốn bạn chia đa thức A(x) = x² + 6x + 11 cho B(x) = x + 2 và ghi thương Q, dư R vào bảng. Thay x = 1 vào hai vế của A = B · Q + R, kết quả của bạn nào khớp đúng?","en":"Four students divide A(x) = x² + 6x + 11 by B(x) = x + 2 and record quotient Q and remainder R. Substituting x = 1 into A = B · Q + R, whose result matches?"},
          {"vi":"An","en":"An"},
          [{"vi":"Bình","en":"Binh","loi":{"vi":"Thay x = 1 vào B · Q + R ở hàng của Bình rồi so sánh với A(1).","en":"Plug x = 1 into B · Q + R for Binh's row and compare with A(1)."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Tính lại B(1) · Q(1) + R ở hàng của Chi và đối chiếu với giá trị A(1).","en":"Recalculate B(1) · Q(1) + R for Chi's row and compare with A(1)."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Thử thay x = 1 vào cả hai vế ở hàng của Dũng thay vì chỉ thử x = 0.","en":"Test x = 1 on both sides for Dung's row instead of only checking x = 0."}}],
          {"vi":"Tại x = 1, A(1) = 18 và B(1) = 3. Chỉ bài của An cho 3 · (1 + 4) + 3 = 18; ba bạn còn lại ra 20, 17 và 19.","en":"At x = 1, A(1) = 18 and B(1) = 3. Only An gives 3 · (1 + 4) + 3 = 18; the others give 20, 17, and 19."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Thương Q","en":"Quotient"},{"vi":"Dư R","en":"Rem. R"}],"hang":[[{"vi":"An","en":"An"},{"vi":"x + 4","en":"x + 4"},{"vi":"3","en":"3"}],[{"vi":"Bình","en":"Binh"},{"vi":"x + 4","en":"x + 4"},{"vi":"5","en":"5"}],[{"vi":"Chi","en":"Chi"},{"vi":"x + 3","en":"x + 3"},{"vi":"5","en":"5"}],[{"vi":"Dũng","en":"Dung"},{"vi":"x + 5","en":"x + 5"},{"vi":"1","en":"1"}]],"alt":{"vi":"Bảng kết quả chia đa thức của An, Bình, Chi, Dũng gồm thương Q và dư R.","en":"Table of polynomial division results by An, Binh, Chi, and Dung showing quotient Q and remainder R."}}),
        q("pop-check-tt6", "m7-polynomial-operations", 3,
          {"vi":"Tuấn chia (12x³ − 6x²) : 3x (với x khác 0) được 4x² − 2x². Thử x = 1 thấy hai vế đều bằng 2 nên Tuấn kết luận phép chia đúng với mọi x khác 0. Tuấn nói đúng hay sai?","en":"Tuan divides (12x³ − 6x²) ÷ 3x (x nonzero) and writes 4x² − 2x². Testing x = 1 gives 2 on both sides, so Tuan concludes it holds for all nonzero x. Is Tuan right or wrong?"},
          {"vi":"Sai, vì một giá trị khớp chưa đủ; thử x = 2 lệch nhau","en":"Wrong, since one match is not enough; testing x = 2 disagrees"},
          [{"vi":"Đúng, vì thay x = 1 cho hai vế đều cho cùng giá trị bằng 2","en":"Right, because substituting x = 1 gives 2 on both sides","loi":{"vi":"Thử thêm một giá trị khác như x = 2 vào cả hai vế để kiểm tra lại.","en":"Try another value such as x = 2 on both sides to test again."}},
            {"vi":"Đúng, vì chia 6 cho 3 được 2 và giữ nguyên luỹ thừa x²","en":"Right, because 6 ÷ 3 = 2 and the power x² stays unchanged","loi":{"vi":"Nhớ lại quy tắc trừ số mũ khi chia hai đơn thức cùng biến x.","en":"Recall the exponent-subtraction rule when dividing monomials in x."}},
            {"vi":"Sai, vì không được phép thay x = 1 vào phép chia đa thức","en":"Wrong, because x = 1 cannot be substituted into polynomial division","loi":{"vi":"Giá trị x = 1 làm mẫu 3x khác 0 nên vẫn thay được; hãy tìm lỗi thật ở phép chia.","en":"x = 1 keeps 3x nonzero so substitution is valid; look for the actual division error."}}],
          {"vi":"6x² : 3x = 2x chứ không phải 2x². Thử x = 2: vế trái bằng 12 còn vế phải bằng 8, nên Tuấn sai.","en":"6x² ÷ 3x = 2x, not 2x². At x = 2, the left side is 12 while the right side is 8, so Tuan is wrong."}),
        q("pdiv-mono-tt5", "m7-polynomial-division", 0,
          {"vi":"Một thùng chứa hình hộp chữ nhật có thể tích và chiều cao (với x dương) ghi trong bảng. Gọi S(x) là đa thức diện tích mặt đáy (dm²). Tính giá trị S(4) theo đúng thứ tự phép tính.","en":"A rectangular bin has the volume and height (x positive) shown in the table. Let S(x) be its base area polynomial (dm²). Evaluate S(4) using the correct order of operations."},
          {"vi":"41 dm²","en":"41 dm²"},
          [{"vi":"40 dm²","en":"40 dm²","loi":{"vi":"Kiểm tra lại kết quả phép chia hạng tử cuối cùng 3x cho 3x.","en":"Recheck the result of dividing the last term 3x by 3x."}},
            {"vi":"17 dm²","en":"17 dm²","loi":{"vi":"Tính lại luỹ thừa 4² là 4 · 4 trước khi nhân với hệ số 3.","en":"Recalculate 4² as 4 · 4 before multiplying by 3."}},
            {"vi":"137 dm²","en":"137 dm²","loi":{"vi":"Kiểm tra thứ tự phép tính trong 3 · 4²: nâng luỹ thừa trước hay nhân 3 · 4 trước?","en":"Check the order in 3 · 4²: evaluate the exponent first or multiply 3 · 4 first?"}}],
          {"vi":"S(x) = (9x³ − 6x² + 3x) : 3x = 3x² − 2x + 1. Thay x = 4: S(4) = 3 · 4² − 2 · 4 + 1 = 48 − 8 + 1 = 41 dm².","en":"S(x) = (9x³ − 6x² + 3x) ÷ 3x = 3x² − 2x + 1. At x = 4: S(4) = 3 · 4² − 2 · 4 + 1 = 48 − 8 + 1 = 41 dm²."},
          {"loai":"bang","cot":[{"vi":"Đại lượng","en":"Measure"},{"vi":"Biểu thức","en":"Expression"}],"hang":[[{"vi":"Thể tích (dm³)","en":"Volume (dm³)"},{"vi":"9x³ − 6x² + 3x","en":"9x³ − 6x² + 3x"}],[{"vi":"Chiều cao (dm)","en":"Height (dm)"},{"vi":"3x","en":"3x"}]],"alt":{"vi":"Bảng kích thước thùng chứa: thể tích 9x³ − 6x² + 3x (dm³) và chiều cao 3x (dm).","en":"Table of bin dimensions: volume 9x³ − 6x² + 3x (dm³) and height 3x (dm)."}}),
        q("pdiv-mono-tt6", "m7-polynomial-division", 2,
          {"vi":"Để rút gọn E(x) = (10x³ − 5x²) : 5x − (x² − 4x + 2) với x khác 0, Đạt làm theo sơ đồ dưới. Lời giải bắt đầu sai từ bước nào?","en":"To simplify E(x) = (10x³ − 5x²) ÷ 5x − (x² − 4x + 2) for nonzero x, Dat follows the steps below. At which step does the mistake start?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Kiểm tra lại quy tắc trừ số mũ khi chia đa thức đầu tiên cho đơn thức 5x.","en":"Recheck the exponent-subtraction rule when dividing the first polynomial by 5x."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử thay x = 2 vào phép chia (10x³ − 5x²) : 5x rồi so với ô đầu tiên của sơ đồ.","en":"Plug x = 2 into (10x³ − 5x²) ÷ 5x and compare with the first box."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Thử thay x = 2 vào đề bài ban đầu và vào kết quả cuối cùng xem có khớp nhau không.","en":"Substitute x = 2 into the original expression and final result to see if they match."}}],
          {"vi":"Sai từ Bước 1: chia cho 5x phải trừ số mũ, nên (10x³ − 5x²) : 5x = 2x² − x, dẫn tới E(x) = x² + 3x − 2.","en":"Error starts at Step 1: dividing by 5x subtracts exponents, giving (10x³ − 5x²) ÷ 5x = 2x² − x and E(x) = x² + 3x − 2."},
          {"loai":"day","o":[{"vi":"Chia trước: 2x³ − x²","en":"Divide first: 2x³ − x²"},{"vi":"Bỏ ngoặc: 2x³−x² − x²+4x−2","en":"Expand: 2x³−x² − x²+4x−2"},{"vi":"Thu gọn được 2x³−2x²+4x−2","en":"Simplify to 2x³−2x²+4x−2"}],"alt":{"vi":"Sơ đồ ba bước rút gọn E(x): chia đa thức cho đơn thức, bỏ ngoặc phép trừ, rồi thu gọn.","en":"Three-step flowchart simplifying E(x): divide by monomial, remove subtraction brackets, and combine like terms."}}),
        q("pdiv-long-tt5", "m7-polynomial-division", 2,
          {"vi":"Một bức tường hình chữ nhật có diện tích x² + 9x + 14 (m²) và chiều cao x + 2 (m, với x dương). Chu vi bức tường đó là đa thức nào (tính theo mét)?","en":"A rectangular wall has area x² + 9x + 14 (m²) and height x + 2 (m, x positive). What polynomial represents the wall's perimeter (in metres)?"},
          {"vi":"4x + 18","en":"4x + 18"},
          [{"vi":"x + 7","en":"x + 7","loi":{"vi":"Đó mới là chiều dài bức tường; hãy tính chu vi hình chữ nhật từ chiều dài và chiều cao.","en":"That is only the wall's length; compute the rectangle's perimeter from length and height."}},
            {"vi":"2x + 9","en":"2x + 9","loi":{"vi":"Nhớ nhân đôi tổng chiều dài và chiều cao khi tính chu vi hình chữ nhật.","en":"Remember to double the sum of length and height for the rectangle's perimeter."}},
            {"vi":"4x + 14","en":"4x + 14","loi":{"vi":"Kiểm tra lại hệ số tự do khi nhân 2 với cả chiều dài và chiều cao.","en":"Recheck the constant term when doubling both the length and the height."}}],
          {"vi":"Chiều dài là (x² + 9x + 14) : (x + 2) = x + 7 (m). Chu vi là 2(x + 7) + 2(x + 2) = 4x + 18 (m).","en":"The length is (x² + 9x + 14) ÷ (x + 2) = x + 7 (m). The perimeter is 2(x + 7) + 2(x + 2) = 4x + 18 (m)."}),
        q("pdiv-long-tt6", "m7-polynomial-division", 0,
          {"vi":"Tìm số a để đa thức x² + 5x + a chia hết cho đa thức x + 2.","en":"Find the number a so that the polynomial x² + 5x + a is divisible by x + 2."},
          {"vi":"6","en":"6"},
          [{"vi":"−6","en":"−6","loi":{"vi":"Kiểm tra dấu khi chuyển vế từ đẳng thức phần dư bằng 0.","en":"Check the sign when transposing in the equation setting the remainder to 0."}},
            {"vi":"3","en":"3","loi":{"vi":"Nhân hạng tử thứ hai của thương với số 2 trong (x + 2) để tìm đúng phần trừ.","en":"Multiply the second quotient term by 2 in (x + 2) to get the right product to subtract."}},
            {"vi":"10","en":"10","loi":{"vi":"Đặt tính chia x² + 5x + a cho x + 2 từng bước rồi kiểm tra lại phần dư.","en":"Perform long division of x² + 5x + a by x + 2 step by step and check the remainder."}}],
          {"vi":"Chia x² + 5x + a cho x + 2 được thương x + 3 và dư a − 6. Phép chia hết khi a − 6 = 0, chuyển vế được a = 6.","en":"Dividing x² + 5x + a by x + 2 gives quotient x + 3 and remainder a − 6. Divisibility requires a − 6 = 0, so a = 6."}),
        q("ot-order-tt5", "m7-order-transpose", 3,
          {"vi":"Một cuốn sách có 2 bìa dày 1,5 mm mỗi bìa và 100 tờ giấy dày 0,08 mm mỗi tờ. Để tính độ dày chồng 4 cuốn sách rồi bỏ bớt 1 bìa theo biểu thức 4 · (2 · 1,5 + 100 · 0,08) − 1,5, Bình tính theo sơ đồ. Bình bắt đầu sai từ bước nào?","en":"A book has 2 covers of 1.5 mm each and 100 sheets of 0.08 mm each. To find 4 stacked books minus 1 cover via 4 · (2 · 1.5 + 100 · 0.08) − 1.5, Binh follows the steps below. At which step does the mistake start?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Tự tính lại giá trị trong ngoặc gồm 2 bìa và 100 tờ giấy xem có đúng 11 mm không.","en":"Recompute the value inside brackets (2 covers plus 100 sheets) to check if it is 11 mm."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Kiểm tra thứ tự ưu tiên giữa phép nhân 4 và phép trừ 1,5 ngay sau khi tính xong ngoặc.","en":"Check the priority between multiplying by 4 and subtracting 1.5 right after brackets."}},
            {"vi":"Không có bước nào sai","en":"No step is wrong","loi":{"vi":"Tính lại 4 cuốn sách dày bao nhiêu trước rồi mới bỏ bớt một bìa để đối chiếu.","en":"Find the thickness of 4 books first, then subtract one cover to compare."}}],
          {"vi":"Sai từ Bước 2: sau ngoặc phải nhân 4 · 11 = 44 trước rồi mới trừ 1,5, được 42,5 mm.","en":"Error starts at Step 2: after brackets, multiply 4 · 11 = 44 first and then subtract 1.5 to get 42.5 mm."},
          {"loai":"day","o":[{"vi":"Trong ngoặc: 3 + 8 = 11","en":"Inside brackets: 3 + 8 = 11"},{"vi":"Trừ trước: 11 − 1,5 = 9,5","en":"Subtract first: 11 − 1.5 = 9.5"},{"vi":"Nhân 4 được 38 mm","en":"Multiply by 4 to get 38 mm"}],"alt":{"vi":"Sơ đồ ba bước tính độ dày chồng sách: tính ngoặc ra 11, trừ 1,5 còn 9,5, rồi nhân 4 ra 38 mm.","en":"Three-step flowchart for book stack height: evaluates brackets to 11, subtracts 1.5 to get 9.5, then multiplies by 4 to get 38 mm."}}),
        q("ot-order-tt6", "m7-order-transpose", 1,
          {"vi":"Biểu đồ cột ghi độ dài trung tuyến AM của bốn tấm gỗ tam giác (đều có trọng tâm G). Từ thanh gỗ dài 40 cm, bác thợ cắt lần lượt một đoạn bằng AG của Tấm 2 rồi một đoạn bằng GM của Tấm 4. Thanh gỗ còn lại dài bao nhiêu?","en":"The bar chart shows median AM of four triangular boards (each with centroid G). From a 40 cm rod, a carpenter cuts AG of Board 2 and then GM of Board 4. How much rod remains?"},
          {"vi":"20 cm","en":"20 cm"},
          [{"vi":"36 cm","en":"36 cm","loi":{"vi":"Với hai phép trừ liên tiếp không có ngoặc, phải thực hiện từ trái sang phải.","en":"For consecutive subtractions without brackets, evaluate strictly from left to right."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Thử đọc lại xem ở Tấm 4 bác thợ cắt đoạn AG hay GM.","en":"Read again whether AG or GM of Board 4 is cut."}},
            {"vi":"28 cm","en":"28 cm","loi":{"vi":"Kiểm tra xem đã trừ đủ cả hai đoạn cắt từ Tấm 2 và Tấm 4 chưa.","en":"Check whether both cut pieces from Board 2 and Board 4 were subtracted."}}],
          {"vi":"Tấm 2 có AG = (2/3) · 18 = 12 cm; Tấm 4 có GM = (1/3) · 24 = 8 cm. Phần còn lại là 40 − 12 − 8 = 20 cm.","en":"Board 2 has AG = (2/3) · 18 = 12 cm; Board 4 has GM = (1/3) · 24 = 8 cm. Remaining length is 40 − 12 − 8 = 20 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":3,"cot":[{"nhan":{"vi":"Tấm 1","en":"Board 1"},"so":12},{"nhan":{"vi":"Tấm 2","en":"Board 2"},"so":18},{"nhan":{"vi":"Tấm 3","en":"Board 3"},"so":15},{"nhan":{"vi":"Tấm 4","en":"Board 4"},"so":24}],"alt":{"vi":"Biểu đồ cột độ dài trung tuyến AM của bốn tấm gỗ: Tấm 1 là 12, Tấm 2 là 18, Tấm 3 là 15, Tấm 4 là 24 cm.","en":"Bar chart of median AM lengths: Board 1 is 12, Board 2 is 18, Board 3 is 15, Board 4 is 24 cm."}}),
        q("ot-move-tt5", "m7-order-transpose", 1,
          {"vi":"Cho đa thức A(x) = 3x² − 4x + 7 và đa thức B(x) thoả mãn A(x) − B(x) = x² + 2x − 5. Tìm đa thức B(x).","en":"Given A(x) = 3x² − 4x + 7 and polynomial B(x) satisfying A(x) − B(x) = x² + 2x − 5, find B(x)."},
          {"vi":"2x² − 6x + 12","en":"2x² − 6x + 12"},
          [{"vi":"2x² − 6x + 2","en":"2x² − 6x + 2","loi":{"vi":"Kiểm tra lại dấu của hạng tử tự do −5 khi bỏ ngoặc phép trừ đa thức.","en":"Recheck the sign of the constant −5 when removing subtraction brackets."}},
            {"vi":"4x² − 2x + 2","en":"4x² − 2x + 2","loi":{"vi":"Chuyển −B(x) sang vế phải và chuyển vế phải sang vế trái, nhớ đổi dấu.","en":"Transpose −B(x) to the right and the right polynomial to the left, flipping signs."}},
            {"vi":"2x² − 2x + 12","en":"2x² − 2x + 12","loi":{"vi":"Thử thay x = 1 vào A(x) − B(x) để kiểm tra lại hệ số của hạng tử bậc nhất.","en":"Plug x = 1 into A(x) − B(x) to verify the coefficient of the linear term."}}],
          {"vi":"Chuyển vế: B(x) = (3x² − 4x + 7) − (x² + 2x − 5) = 3x² − 4x + 7 − x² − 2x + 5 = 2x² − 6x + 12.","en":"Transposing gives B(x) = (3x² − 4x + 7) − (x² + 2x − 5) = 2x² − 6x + 12."}),
        q("ot-move-tt6", "m7-order-transpose", 3,
          {"vi":"Tia Ot là tia phân giác của góc xOy có số đo 114°. Biết góc xOt bằng (3x − 9)°. Tìm giá trị của x.","en":"Ray Ot bisects angle xOy measuring 114°. If angle xOt equals (3x − 9)°, find x."},
          {"vi":"22","en":"22"},
          [{"vi":"16","en":"16","loi":{"vi":"Kiểm tra dấu khi chuyển −9 từ vế trái sang vế phải của đẳng thức.","en":"Check the sign when transposing −9 from the left side to the right side."}},
            {"vi":"41","en":"41","loi":{"vi":"Tia phân giác chia góc xOy thành hai phần bằng nhau; hãy tính ∠xOt trước.","en":"An angle bisector splits ∠xOy in half; find ∠xOt first."}},
            {"vi":"35","en":"35","loi":{"vi":"Tính một nửa của 114° trước rồi lập đẳng thức và chuyển vế đổi dấu.","en":"Take half of 114° first, then set up the equation and transpose with sign flip."}}],
          {"vi":"Vì Ot là phân giác góc xOy nên ∠xOt = 114° : 2 = 57°. Từ 3x − 9 = 57, chuyển vế được 3x = 66, nên x = 22.","en":"Since Ot bisects ∠xOy, ∠xOt = 114° ÷ 2 = 57°. From 3x − 9 = 57, transposing gives 3x = 66, so x = 22."})
      ]
    },
    {
      id: "toan7-kh-duong-trong-tam-giac", title: {"vi":"Toán 7 · Ghép hai bài: các đường trong tam giác","en":"Maths 7 · Two lessons in one: special lines in triangles"}, goal: GOAL,
      levels: [
        lv("rt-case", "Các trường hợp bằng nhau của tam giác vuông", "The congruence cases for right triangles"),
        lv("rt-angle", "Hai góc nhọn của tam giác vuông", "The two acute angles of a right triangle"),
        lv("tm-centroid", "Trung tuyến và trọng tâm", "Medians and the centroid"),
        lv("tm-bisector", "Giao điểm ba đường phân giác", "The point where the three angle bisectors meet"),
        lv("tm-tell", "Trọng tâm với giao điểm ba đường phân giác", "Telling the centroid from the bisector point"),
        lv("alt-foot", "Đường cao và trực tâm, nhất là trong tam giác tù", "Altitudes and the orthocentre, especially in obtuse triangles"),
        lv("alt-circum", "Điểm cách đều ba đỉnh (giao ba đường trung trực)", "The point equally far from the three vertices (where the perpendicular bisectors meet)")
      ],
      questions: [
        q("rt-case-tt5", "m7-right-triangle-congruence", 0,
          {"vi":"Điểm I là giao điểm ba đường phân giác của tam giác ABC. Kẻ IH vuông góc AB (H thuộc AB) và IK vuông góc AC (K thuộc AC). Hai tam giác vuông ΔAHI và ΔAKI bằng nhau theo trường hợp nào để suy ra IH = IK?","en":"Point I is the intersection of the three angle bisectors of triangle ABC, with IH ⊥ AB and IK ⊥ AC. By which case are right triangles ΔAHI and ΔAKI congruent to give IH = IK?"},
          {"vi":"Cạnh huyền − góc nhọn vì chung cạnh huyền AI và ∠IAH = ∠IAK","en":"Hypotenuse-acute angle with shared AI and ∠IAH = ∠IAK"},
          [{"vi":"Hai cạnh góc vuông vì đã biết sẵn AH = AK từ đầu bài","en":"Two legs because AH = AK is already given in the problem","loi":{"vi":"Kiểm tra lại đề bài đã cho AH = AK hay chỉ cho tia AI là phân giác góc A.","en":"Check whether AH = AK is given or only that AI bisects angle A."}},
            {"vi":"Cạnh huyền − cạnh góc vuông vì đã biết sẵn IH = IK","en":"Hypotenuse-leg because IH = IK is already known beforehand","loi":{"vi":"Không dùng chính điều đang cần suy ra (IH = IK) để chứng minh hai tam giác bằng nhau.","en":"Do not use the conclusion IH = IK itself to prove the triangles congruent."}},
            {"vi":"Hai góc nhọn bằng nhau vì cả hai tam giác đều có góc vuông","en":"Two equal acute angles because both triangles are right-angled","loi":{"vi":"Hai tam giác vuông chỉ có các góc bằng nhau đã đủ kết luận bằng nhau chưa?","en":"Are equal angles alone enough to conclude two right triangles are congruent?"}}],
          {"vi":"AI là tia phân giác góc A nên ∠IAH = ∠IAK. Hai tam giác vuông ΔAHI, ΔAKI có chung cạnh huyền AI và góc nhọn bằng nhau nên bằng nhau theo cạnh huyền − góc nhọn.","en":"AI bisects angle A so ∠IAH = ∠IAK. Right triangles ΔAHI and ΔAKI share hypotenuse AI and have equal acute angles, so they are congruent by HA."}),
        q("rt-case-tt6", "m7-right-triangle-congruence", 2,
          {"vi":"Điểm O nằm trên đường trung trực của cạnh AB (cắt AB tại trung điểm M). An chứng minh OA = OB bằng cách xét hai tam giác vuông ΔOMA và ΔOMB có OM chung, MA = MB nên bằng nhau theo hai cạnh góc vuông. An đúng hay sai?","en":"Point O lies on the perpendicular bisector of AB (meeting AB at midpoint M). An proves OA = OB using right triangles ΔOMA and ΔOMB with common leg OM and MA = MB by two legs. Is An right or wrong?"},
          {"vi":"Đúng, vì đường trung trực tại trung điểm M tạo đủ hai cặp cạnh góc vuông","en":"Right, because the perpendicular bisector at midpoint M gives two equal legs"},
          [{"vi":"Sai, vì đoạn OM là cạnh huyền chứ không phải cạnh góc vuông","en":"Wrong, because segment OM is the hypotenuse rather than a leg","loi":{"vi":"Xác định góc vuông đặt tại đỉnh nào của ΔOMA để tìm đúng cạnh huyền.","en":"Identify which vertex holds the right angle in ΔOMA to locate the hypotenuse."}},
            {"vi":"Sai, vì phải biết trước OA = OB mới kết luận hai tam giác bằng nhau","en":"Wrong, because OA = OB must be known first for congruence","loi":{"vi":"Đếm xem hai tam giác vuông đã có sẵn bao nhiêu cặp cạnh góc vuông bằng nhau rồi.","en":"Count how many pairs of equal legs the two right triangles already have."}},
            {"vi":"Sai, vì đường trung trực không nhất thiết vuông góc với cạnh AB","en":"Wrong, because a perpendicular bisector need not be perpendicular to AB","loi":{"vi":"Nhớ lại định nghĩa đường trung trực của một đoạn thẳng gồm hai điều kiện nào.","en":"Recall the two defining conditions of a segment's perpendicular bisector."}}],
          {"vi":"Đường trung trực đi qua trung điểm M (MA = MB) và vuông góc AB (góc vuông tại M). Với OM chung, ΔOMA = ΔOMB (hai cạnh góc vuông), suy ra OA = OB; An đúng.","en":"The perpendicular bisector passes through midpoint M (MA = MB) and meets AB at 90°. With shared OM, ΔOMA = ΔOMB (two legs), so OA = OB; An is right."}),
        q("rt-angle-tt5", "m7-right-triangle-congruence", 2,
          {"vi":"Tam giác ABC vuông tại A có góc B bằng (x + 12)° và góc C bằng (2x + 12)° như hình. Tính số đo góc C.","en":"Right triangle ABC (right at A) has angle B equal to (x + 12)° and angle C equal to (2x + 12)° as shown. Find angle C."},
          {"vi":"56°","en":"56°"},
          [{"vi":"22°","en":"22°","loi":{"vi":"Kiểm tra xem đề bài hỏi giá trị x hay số đo góc C sau khi thay x vào.","en":"Check whether the question asks for x or for angle C after substituting x."}},
            {"vi":"34°","en":"34°","loi":{"vi":"Kiểm tra lại biểu thức nào là góc B và biểu thức nào là góc C.","en":"Recheck which expression represents angle B and which represents angle C."}},
            {"vi":"68°","en":"68°","loi":{"vi":"Thử thay lại giá trị x vào tổng góc B và góc C xem có đúng bằng 90° không.","en":"Substitute x back into ∠B + ∠C to verify that the sum equals 90°."}}],
          {"vi":"Hai góc nhọn phụ nhau: (x + 12) + (2x + 12) = 90, suy ra 3x = 66 nên x = 22. Vậy ∠C = 2 · 22 + 12 = 56°.","en":"The acute angles sum to 90°: (x + 12) + (2x + 12) = 90, so 3x = 66 and x = 22. Thus ∠C = 2 · 22 + 12 = 56°."},
          {"loai":"tam-giac-goc","goc":[90,34,56],"dinh":["A","B","C"],"chu":["90°","","?"],"alt":{"vi":"Tam giác ABC vuông tại A, góc C ghi dấu hỏi.","en":"Right triangle ABC with 90° at A and a question mark at C."}}),
        q("rt-angle-tt6", "m7-right-triangle-congruence", 0,
          {"vi":"Cho tam giác tù ABC có góc A bằng 112° và góc C bằng 36° như hình. Kẻ đường cao BE vuông góc đường thẳng AC (chân E nằm ngoài cạnh AC). Tính số đo góc EBC.","en":"In obtuse triangle ABC with ∠A = 112° and ∠C = 36° as shown, altitude BE is perpendicular to line AC (foot E outside segment AC). Find angle EBC."},
          {"vi":"54°","en":"54°"},
          [{"vi":"32°","en":"32°","loi":{"vi":"Góc ABC khác góc EBC; hãy xét trực tiếp tam giác vuông BEC tại chân đường cao E.","en":"Angle ABC differs from ∠EBC; examine right triangle BEC with its right angle at E."}},
            {"vi":"22°","en":"22°","loi":{"vi":"Đó mới là góc EBA nằm ngoài tam giác ABC; hãy tìm cả góc nhọn EBC của ΔBEC.","en":"That is only angle EBA outside ΔABC; find the full acute angle EBC in ΔBEC."}},
            {"vi":"144°","en":"144°","loi":{"vi":"Trong tam giác vuông BEC, tổng hai góc nhọn là 90° hay 180°?","en":"In right triangle BEC, do the two acute angles sum to 90° or 180°?"}}],
          {"vi":"Vì BE ⊥ AC tại E nên ΔBEC vuông tại E. Hai góc nhọn phụ nhau cho ∠EBC = 90° − ∠C = 90° − 36° = 54°.","en":"Since BE ⊥ AC at E, ΔBEC is right-angled at E. Its acute angles are complementary, so ∠EBC = 90° − 36° = 54°."},
          {"loai":"tam-giac-goc","goc":[112,32,36],"dinh":["A","B","C"],"chu":["112°","","36°"],"alt":{"vi":"Tam giác tù ABC có góc A bằng 112 độ và góc C bằng 36 độ.","en":"Obtuse triangle ABC with angle A of 112 degrees and angle C of 36 degrees."}}),
        q("tm-centroid-tt5", "m7-triangle-medians-bisectors", 3,
          {"vi":"Tam giác ABC có đường trung tuyến AM và trọng tâm G. Biết độ dài đoạn AG là 3x − 4 (cm) và đoạn GM là x + 1 (cm). Độ dài cả trung tuyến AM bằng bao nhiêu xăng-ti-mét?","en":"Triangle ABC has median AM and centroid G. Given AG = 3x − 4 (cm) and GM = x + 1 (cm), what is the length of the entire median AM?"},
          {"vi":"21 cm","en":"21 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Kiểm tra xem đề bài hỏi giá trị x hay độ dài cả đường trung tuyến AM.","en":"Check whether the question asks for x or the length of the full median AM."}},
            {"vi":"7 cm","en":"7 cm","loi":{"vi":"Đó mới là độ dài đoạn GM; hãy cộng thêm đoạn AG để tìm cả trung tuyến AM.","en":"That is only segment GM; add segment AG to find the full median AM."}},
            {"vi":"14 cm","en":"14 cm","loi":{"vi":"Đó mới là độ dài đoạn AG; cần cộng thêm đoạn GM để ra độ dài cả AM.","en":"That is only segment AG; add segment GM to get the full length of AM."}}],
          {"vi":"Trọng tâm G cho AG = 2 · GM, nên 3x − 4 = 2(x + 1) = 2x + 2, suy ra x = 6. Khi đó GM = 7 cm, AG = 14 cm, nên AM = 21 cm.","en":"Centroid G gives AG = 2 · GM, so 3x − 4 = 2(x + 1) = 2x + 2, giving x = 6. Thus GM = 7 cm, AG = 14 cm, and AM = 21 cm."},
          {"loai":"tam-giac","canh":[21,24,27],"dinh":["A","B","C"],"chu":["21 cm","24 cm","27 cm"],"alt":{"vi":"Tam giác ABC có AB = 21 cm, BC = 24 cm, CA = 27 cm.","en":"Triangle ABC with AB = 21 cm, BC = 24 cm, CA = 27 cm."}}),
        q("tm-centroid-tt6", "m7-triangle-medians-bisectors", 1,
          {"vi":"Tam giác ABC có trọng tâm G với hai đoạn GA và GB (tính theo cm, với x dương) ghi trong bảng. Tổng độ dài hai trung tuyến AM + BN là đa thức nào?","en":"Triangle ABC has centroid G with segments GA and GB (in cm, x positive) shown in the table. What polynomial represents the sum of the two medians AM + BN?"},
          {"vi":"9x + 12","en":"9x + 12"},
          [{"vi":"6x + 8","en":"6x + 8","loi":{"vi":"Đó mới là tổng GA + GB; hãy đổi sang cả trung tuyến AM và BN trước khi cộng.","en":"That is only GA + GB; convert to full medians AM and BN before adding."}},
            {"vi":"12x + 16","en":"12x + 16","loi":{"vi":"Trọng tâm G không phải trung điểm trung tuyến; kiểm tra tỉ lệ giữa AM và GA.","en":"Centroid G is not the midpoint of a median; recheck the ratio between AM and GA."}},
            {"vi":"9x + 8","en":"9x + 8","loi":{"vi":"Khi nhân 3/2 với đa thức, nhớ nhân với cả hệ số tự do trong ngoặc.","en":"When multiplying a polynomial by 3/2, distribute to the constant term too."}}],
          {"vi":"AM = (3/2)(4x + 2) = 6x + 3 và BN = (3/2)(2x + 6) = 3x + 9. Cộng hai đa thức được AM + BN = 9x + 12 (cm).","en":"AM = (3/2)(4x + 2) = 6x + 3 and BN = (3/2)(2x + 6) = 3x + 9. Adding gives AM + BN = 9x + 12 (cm)."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài (cm)","en":"Length (cm)"}],"hang":[[{"vi":"GA","en":"GA"},{"vi":"4x + 2","en":"4x + 2"}],[{"vi":"GB","en":"GB"},{"vi":"2x + 6","en":"2x + 6"}]],"alt":{"vi":"Bảng ghi độ dài đoạn từ trọng tâm G tới hai đỉnh: GA = 4x + 2 và GB = 2x + 6 (cm).","en":"Table listing distances from centroid G to two vertices: GA = 4x + 2 and GB = 2x + 6 (cm)."}}),
        q("tm-bisector-tt5", "m7-triangle-medians-bisectors", 1,
          {"vi":"Công viên hình tam giác ABC có vòi nước I là giao điểm ba đường phân giác, cách lối đi AB đúng 3 m. Một người đi thẳng từ I tới điểm P trên lối đi BC sao cho IP không vuông góc với BC. Độ dài IP có thể là giá trị nào?","en":"A triangular park ABC has a fountain at I (the incentre), 3 m from path AB. A visitor walks straight from I to point P on path BC with IP not perpendicular to BC. Which length is possible for IP?"},
          {"vi":"3,6 m","en":"3.6 m"},
          [{"vi":"2,5 m","en":"2.5 m","loi":{"vi":"So sánh độ dài đường xiên IP với khoảng cách vuông góc từ I tới cạnh BC.","en":"Compare oblique segment IP with the perpendicular distance from I to side BC."}},
            {"vi":"3 m","en":"3 m","loi":{"vi":"Vì IP không vuông góc với BC nên IP là đường xiên, có thể bằng đường vuông góc không?","en":"Since IP is not perpendicular to BC, can an oblique segment equal the perpendicular?"}},
            {"vi":"2,8 m","en":"2.8 m","loi":{"vi":"Tìm khoảng cách từ giao điểm ba phân giác I tới cạnh BC trước, rồi xét đường xiên.","en":"Find the perpendicular distance from incentre I to BC first, then consider oblique paths."}}],
          {"vi":"Vì I cách đều ba cạnh nên khoảng cách vuông góc từ I tới BC bằng 3 m. Đường xiên IP luôn dài hơn đường vuông góc 3 m, nên chọn 3,6 m.","en":"Since I is equidistant from all three sides, the perpendicular distance to BC is 3 m. Oblique segment IP must exceed 3 m, so 3.6 m fits."},
          {"loai":"tam-giac","canh":[9,12,15],"dinh":["A","B","C"],"chu":[{"vi":"9 m","en":"9 m"},{"vi":"12 m","en":"12 m"},{"vi":"15 m","en":"15 m"}],"alt":{"vi":"Tam giác ABC có ba cạnh 9 m, 12 m, 15 m mô phỏng công viên có vòi nước I bên trong.","en":"Triangle ABC with sides 9 m, 12 m, and 15 m modelling the park with fountain I inside."}}),
        q("tm-bisector-tt6", "m7-triangle-medians-bisectors", 3,
          {"vi":"Cho tam giác ABC vuông tại A, góc B bằng 40° như hình. Gọi I là giao điểm ba đường phân giác của tam giác ABC. Tính số đo góc BIC.","en":"In right triangle ABC (right at A) with angle B equal to 40° as shown, I is the intersection of the three angle bisectors. Find angle BIC."},
          {"vi":"135°","en":"135°"},
          [{"vi":"90°","en":"90°","loi":{"vi":"Tính từng nửa góc ∠IBC và ∠ICB rồi trừ khỏi tổng ba góc 180° của ΔBIC.","en":"Find half-angles ∠IBC and ∠ICB and subtract their sum from 180° in ΔBIC."}},
            {"vi":"115°","en":"115°","loi":{"vi":"Tính lại góc C của tam giác vuông trước rồi mới chia đôi góc B và góc C.","en":"Recalculate angle C of the right triangle first before halving angles B and C."}},
            {"vi":"140°","en":"140°","loi":{"vi":"Kiểm tra lại tổng hai góc ∠IBC + ∠ICB trong ΔBIC rồi lấy 180° trừ đi.","en":"Recheck the sum ∠IBC + ∠ICB in ΔBIC and subtract it from 180°."}}],
          {"vi":"ΔABC vuông tại A nên ∠C = 90° − 40° = 50°. Vì BI, CI là phân giác nên ∠IBC = 20°, ∠ICB = 25°, suy ra ∠BIC = 180° − 45° = 135°.","en":"In right ΔABC, ∠C = 90° − 40° = 50°. Bisectors give ∠IBC = 20° and ∠ICB = 25°, so ∠BIC = 180° − 45° = 135°."},
          {"loai":"tam-giac-goc","goc":[90,40,50],"dinh":["A","B","C"],"chu":["90°","40°",""],"alt":{"vi":"Tam giác ABC vuông tại A có góc B bằng 40 độ.","en":"Right triangle ABC with 90° at A and 40° at B."}}),
        q("tm-tell-tt5", "m7-triangle-medians-bisectors", 0,
          {"vi":"Ba ngôi làng A, B, C nằm ở ba đỉnh của một tam giác không cân. Để đặt trạm y tế cách đều cả ba ngôi làng, một cán bộ dựng hai đường phân giác lấy giao điểm I. Cách làm này đúng hay sai?","en":"Three villages A, B, and C form a scalene triangle. To place a clinic equidistant from all three villages, a planner draws two angle bisectors and picks their intersection I. Is this right or wrong?"},
          {"vi":"Sai, vì I cách đều ba cạnh; ba đỉnh cần giao ba trung trực O","en":"Wrong, since I is equal to sides; vertices need circumcentre O"},
          [{"vi":"Đúng, vì giao điểm ba đường phân giác luôn cách đều ba đỉnh tam giác","en":"Right, because the intersection of angle bisectors is equal to vertices","loi":{"vi":"Nhớ lại giao điểm ba đường phân giác cách đều ba cạnh hay cách đều ba đỉnh.","en":"Recall whether the incentre is equidistant from the three sides or the three vertices."}},
            {"vi":"Đúng, miễn là vẽ đủ cả ba đường phân giác của tam giác ABC","en":"Right, as long as all three angle bisectors of ΔABC are drawn","loi":{"vi":"Vẽ hai hay ba phân giác vẫn ra cùng điểm I; kiểm tra lại tính chất của điểm I.","en":"Two or three bisectors give the same point I; recheck what I is equidistant from."}},
            {"vi":"Sai, vì muốn cách đều ba đỉnh phải chọn trọng tâm G của tam giác","en":"Wrong, because being equal to three vertices requires centroid G","loi":{"vi":"Phân biệt vai trò của trọng tâm G (cân bằng) với giao ba đường trung trực O.","en":"Distinguish centroid G (balance point) from circumcentre O (equidistant from vertices)."}}],
          {"vi":"Giao ba phân giác I cách đều ba cạnh, còn cách đều ba đỉnh A, B, C phải là giao ba đường trung trực O; cách làm trên sai.","en":"Incentre I is equidistant from the three sides; equal distance from vertices A, B, C requires circumcentre O, so the method is wrong."}),
        q("tm-tell-tt6", "m7-triangle-medians-bisectors", 2,
          {"vi":"Bảng tóm tắt tính chất bốn điểm đặc biệt trong một tam giác bất kì. Hàng nào ghi sai tính chất?","en":"The table summarises properties of four special points in an arbitrary triangle. Which row states a false property?"},
          {"vi":"Hàng Trực tâm H","en":"Row Orthocentre H"},
          [{"vi":"Hàng Trọng tâm G","en":"Row Centroid G","loi":{"vi":"Kiểm tra lại tỉ lệ khoảng cách từ trọng tâm G đến mỗi đỉnh trên trung tuyến.","en":"Recheck the distance ratio from centroid G to each vertex along its median."}},
            {"vi":"Hàng Điểm I","en":"Row Incentre I","loi":{"vi":"Kiểm tra tính chất cách đều ba cạnh của giao điểm ba đường phân giác I.","en":"Check the property of incentre I being equidistant from all three sides."}},
            {"vi":"Hàng Điểm O","en":"Row Circumcentre O","loi":{"vi":"Kiểm tra lại tính chất của giao điểm ba đường trung trực O với ba đỉnh.","en":"Check the property of circumcentre O relative to the three vertices."}}],
          {"vi":"Trực tâm H không luôn nằm trong tam giác: ở tam giác vuông H trùng đỉnh góc vuông, ở tam giác tù H nằm ngoài tam giác.","en":"Orthocentre H is not always inside: in a right triangle H is at the right-angle vertex, and in an obtuse triangle H lies outside."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Tính chất","en":"Property"}],"hang":[[{"vi":"Trọng tâm G","en":"Centroid G"},{"vi":"Cách đỉnh 2/3","en":"2/3 of median"}],[{"vi":"Điểm I","en":"Incentre I"},{"vi":"Cách đều cạnh","en":"Equal to sides"}],[{"vi":"Trực tâm H","en":"Orthocentre H"},{"vi":"Luôn ở trong Δ","en":"Always inside"}],[{"vi":"Điểm O","en":"Circumcentre O"},{"vi":"Cách đều đỉnh","en":"Equal to vert."}]],"alt":{"vi":"Bảng tính chất bốn điểm đặc biệt G, I, H, O của một tam giác bất kì.","en":"Table of properties for the four special triangle points G, I, H, and O."}}),
        q("alt-foot-tt5", "m7-triangle-perpendicular-altitudes", 2,
          {"vi":"Một khung mái nhà hình tam giác cân ABC (AB = AC) có góc ở đáy B bằng 38° như hình. Trực tâm H (giao điểm ba đường cao) của tam giác ABC nằm ở đâu?","en":"An isosceles roof truss ABC (AB = AC) has base angle B equal to 38° as shown. Where does the orthocentre H of triangle ABC lie?"},
          {"vi":"Nằm bên ngoài tam giác ABC","en":"Outside triangle ABC"},
          [{"vi":"Nằm bên trong tam giác ABC","en":"Inside triangle ABC","loi":{"vi":"Tính góc ở đỉnh A trước để xem tam giác ABC là nhọn, vuông hay tù.","en":"Find apex angle A first to see whether ΔABC is acute, right, or obtuse."}},
            {"vi":"Trùng với đỉnh A của tam giác","en":"At vertex A of the triangle","loi":{"vi":"Trực tâm trùng đỉnh A chỉ xảy ra khi góc A bằng 90°; hãy tính lại góc A.","en":"H coincides with A only when ∠A = 90°; recalculate angle A."}},
            {"vi":"Trùng với trung điểm cạnh BC","en":"At the midpoint of side BC","loi":{"vi":"Trực tâm là giao điểm ba đường cao; xét xem tam giác cân này nhọn hay tù.","en":"Orthocentre H is the intersection of altitudes; check if this triangle is acute or obtuse."}}],
          {"vi":"Tam giác cân tại A có ∠C = ∠B = 38°, nên ∠A = 180° − 76° = 104° (góc tù). Do đó trực tâm H nằm bên ngoài ΔABC.","en":"In isosceles ΔABC, ∠C = ∠B = 38°, so ∠A = 180° − 76° = 104° (obtuse). Therefore orthocentre H lies outside ΔABC."},
          {"loai":"tam-giac-goc","goc":[104,38,38],"dinh":["A","B","C"],"chu":["?","38°","38°"],"alt":{"vi":"Tam giác cân ABC mô phỏng khung mái có hai góc ở đáy bằng 38 độ và góc đỉnh A ghi dấu hỏi.","en":"Isosceles triangle ABC modelling a roof truss with 38° base angles and a question mark at A."}}),
        q("alt-foot-tt6", "m7-triangle-perpendicular-altitudes", 0,
          {"vi":"Cho tam giác ABC. Đường thẳng d qua A song song cạnh BC tạo với AB góc so le trong 35° và tạo với AC góc so le trong 40°. Mai nói tam giác ABC là tam giác nhọn nên trực tâm H nằm bên trong tam giác. Mai đúng hay sai?","en":"In triangle ABC, line d through A parallel to BC makes alternate interior angles of 35° with AB and 40° with AC. Mai says ΔABC is acute so its orthocentre H lies inside. Is Mai right or wrong?"},
          {"vi":"Sai, vì ∠B = 35°, ∠C = 40° nên góc A tù, H ở ngoài","en":"Wrong, since ∠B = 35°, ∠C = 40° give obtuse ∠A = 105°, so H lies outside"},
          [{"vi":"Đúng, vì hai góc 35° và 40° đều nhọn nên tam giác ABC nhọn","en":"Right, since 35° and 40° are both acute so ΔABC is acute","loi":{"vi":"Tính nốt số đo góc thứ ba tại đỉnh A từ tổng ba góc 180° trước khi kết luận.","en":"Compute the third angle at vertex A from the 180° sum before concluding."}},
            {"vi":"Đúng, vì trực tâm H của mọi tam giác luôn nằm bên trong tam giác","en":"Right, since the orthocentre H of every triangle lies inside","loi":{"vi":"Nhớ lại vị trí trực tâm H của tam giác nhọn, tam giác vuông và tam giác tù.","en":"Recall where orthocentre H lies for acute, right, and obtuse triangles."}},
            {"vi":"Sai, vì góc A bằng 90° nên trực tâm H trùng ngay tại đỉnh A","en":"Wrong, since ∠A equals 90° so orthocentre H lies at vertex A","loi":{"vi":"Tính lại tổng 35° + 40° rồi trừ khỏi 180° để tìm đúng số đo góc A.","en":"Recalculate 35° + 40° and subtract from 180° to get the exact angle A."}}],
          {"vi":"Vì d // BC nên ∠B = 35° và ∠C = 40° (so le trong), suy ra ∠A = 180° − 75° = 105° (tù). Vậy trực tâm H nằm ngoài ΔABC; Mai sai.","en":"Since d // BC, ∠B = 35° and ∠C = 40° (alternate interior), so ∠A = 105° (obtuse). Thus H lies outside ΔABC; Mai is wrong."}),
        q("alt-circum-tt5", "m7-triangle-perpendicular-altitudes", 3,
          {"vi":"Ba cột đèn đứng ở ba đỉnh tam giác ABC như hình. Hộp điện O là giao điểm ba đường trung trực của ΔABC, với OA = 2x + 3 (m) và OC = x + 34 (m). Khoảng cách OB bằng bao nhiêu mét?","en":"Three lamp posts stand at the vertices of triangle ABC as shown. Power box O is where the three perpendicular bisectors meet, with OA = 2x + 3 (m) and OC = x + 34 (m). How many metres is OB?"},
          {"vi":"65 m","en":"65 m"},
          [{"vi":"31 m","en":"31 m","loi":{"vi":"Thử đọc lại xem đề hỏi giá trị của x hay hỏi khoảng cách OB.","en":"Does the question ask for x or for the distance OB?"}},
            {"vi":"77 m","en":"77 m","loi":{"vi":"Thử thay x tìm được vào cả OA và OC xem hai khoảng cách có bằng nhau không.","en":"Put your x into both OA and OC. Are the two distances equal?"}},
            {"vi":"71 m","en":"71 m","loi":{"vi":"Thử kiểm tra dấu của số 3 khi chuyển vế, rồi thay x vào lại OA.","en":"Check the sign of 3 when it changes sides, then put x back into OA."}}],
          {"vi":"O là giao điểm ba đường trung trực nên OA = OB = OC. Từ 2x + 3 = x + 34 suy ra x = 31. Vậy OB = 2 · 31 + 3 = 65 m.","en":"O is where the perpendicular bisectors meet, so OA = OB = OC. From 2x + 3 = x + 34 we get x = 31. So OB = 2 · 31 + 3 = 65 m."},
          {"loai":"tam-giac","canh":[104,112,120],"dinh":["A","B","C"],"chu":["104 m","112 m","120 m"],"alt":{"vi":"Tam giác ABC có AB = 104 m, BC = 112 m, CA = 120 m.","en":"Triangle ABC with AB = 104 m, BC = 112 m, CA = 120 m."}}),
        q("alt-circum-tt6", "m7-triangle-perpendicular-altitudes", 1,
          {"vi":"Trạm phát sóng O là giao ba đường trung trực của ΔABC, biết OA = 2x + 5 (m, x dương). Đã có sẵn x + 4 (m) dây cáp. Đa thức nào biểu thị số mét dây cần mua thêm để nối thẳng từ O tới cả ba đỉnh A, B, C?","en":"Transmitter O sits at the circumcentre of triangle ABC with OA = 2x + 5 (m, x positive). With x + 4 (m) of cable on hand, what polynomial gives the extra cable needed to connect O straight to A, B, and C?"},
          {"vi":"5x + 11","en":"5x + 11"},
          [{"vi":"5x + 19","en":"5x + 19","loi":{"vi":"Kiểm tra lại dấu của +4 khi trừ đa thức phần dây đã có sẵn.","en":"Recheck the sign of +4 when subtracting the polynomial for existing cable."}},
            {"vi":"x + 1","en":"x + 1","loi":{"vi":"Cần nối dây tới cả ba đỉnh A, B, C (ba đoạn bằng nhau), không chỉ riêng đoạn OA.","en":"Cable is needed to all three vertices A, B, and C, not just segment OA."}},
            {"vi":"6x + 15","en":"6x + 15","loi":{"vi":"Đó là tổng dây cần dùng; nhớ trừ đi phần dây đã có sẵn.","en":"That is the total cable needed; remember to subtract the cable already on hand."}}],
          {"vi":"Vì OA = OB = OC = 2x + 5 nên tổng ba đoạn là 3(2x + 5) = 6x + 15 (m). Cần mua thêm (6x + 15) − (x + 4) = 5x + 11 (m).","en":"Since OA = OB = OC = 2x + 5, total cable is 3(2x + 5) = 6x + 15 (m). Extra needed is (6x + 15) − (x + 4) = 5x + 11 (m)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7KetHop3Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 7 ước lượng, thử lại và chọn cách làm, phần 2: 28 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-uoc-luong.test.js.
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan7UocLuong2Drills = [
    {
      id: "toan7-ul-goc-song-song", title: {"vi":"Toán 7 · Ước lượng, thử lại: góc, song song và định lí","en":"Maths 7 · Estimate and check: angles, parallel lines and theorems"}, goal: GOAL,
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
        q("ang-pair-tt7", "m7-angles", 1,
          {"vi":"Nhìn hai đường thẳng cắt nhau trên hình, An nói góc 4 không thể bằng 60° vì tổng góc 1 và góc 4 phải đúng bằng 180°. An nói đúng hay sai?","en":"In the intersecting lines shown, An says angle 4 cannot be 60° because angles 1 and 4 must sum to 180°. Is An right or wrong?"},
          {"vi":"Đúng, vì góc 1 và góc 4 kề bù nên góc 4 phải bằng 117°","en":"Right, because angles 1 and 4 are supplementary so angle 4 is 117°"},
          [{"vi":"Sai, vì góc 1 và góc 4 đối đỉnh nên góc 4 gần bằng 63°","en":"Wrong, because angles 1 and 4 are vertical so angle 4 is near 63°","loi":{"vi":"Hãy kiểm tra xem góc 1 và góc 4 nằm đối diện nhau hay chung một cạnh tạo thành góc bẹt.","en":"Check whether angles 1 and 4 sit opposite each other or share a side to form a straight line."}},
            {"vi":"Sai, vì tổng góc 1 và góc 4 chỉ cần bé hơn 180° là hợp lí","en":"Wrong, because angles 1 and 4 only need to sum under 180°","loi":{"vi":"Hai góc kề nhau tạo thành đường thẳng có tổng cố định, không tuỳ ý. Hãy cộng thử 63° + 60°.","en":"Two adjacent angles on a straight line have a fixed sum. Add 63° + 60° to check."}},
            {"vi":"Đúng, vì hai góc kề bù phải có tổng bằng 90° nên góc 4 là 27°","en":"Right, because supplementary angles sum to 90° so angle 4 is 27°","loi":{"vi":"Lí do này nhầm góc bẹt với góc vuông. Hãy nhớ lại tổng hai góc kề bù là bao nhiêu độ.","en":"This confuses a straight angle with a right angle. Recall the sum of supplementary angles."}}],
          {"vi":"Góc 1 và góc 4 là hai góc kề bù nên góc 1 + góc 4 = 180°. Suy ra góc 4 = 180° − 63° = 117°, không thể là 60°. An nói đúng.","en":"Angles 1 and 4 are supplementary, so angle 4 = 180° − 63° = 117°, not 60°. An is right."},
          {"loai":"goc-giao","goc":63,"chu":{"1":"63°","4":"?"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 ở trên bên phải ghi 63°, góc 4 ở dưới bên phải ghi dấu hỏi.","en":"Two intersecting lines: angle 1 top-right is 63°, angle 4 bottom-right is ?."}}),
        q("ang-pair-tt8", "m7-angles", 3,
          {"vi":"Để kiểm tra nhanh xem hai góc 75° và 105° vẽ trên giấy có phải hai góc kề bù không, điều kiện nào cần kiểm tra thêm ngoài tổng 180°?","en":"To verify whether two drawn angles of 75° and 105° are adjacent supplementary angles, what else must be checked beyond summing to 180°?"},
          {"vi":"Chúng có chung một cạnh và hai cạnh còn lại đối nhau không","en":"Whether they share a side with the other two rays opposite"},
          [{"vi":"Chúng có chung đỉnh hay không","en":"Whether they share a vertex","loi":{"vi":"Chung đỉnh mới là một phần. Vẽ thử hai góc chung đỉnh mà không nằm cạnh nhau.","en":"Sharing a vertex is only part of it. Draw two angles that share a vertex but are not next to each other."}},
            {"vi":"Các cạnh của hai góc có độ dài vẽ bằng nhau không","en":"Whether the drawn rays have equal lengths","loi":{"vi":"Cạnh của góc là tia kéo dài mãi, không phụ thuộc độ dài đoạn vẽ trên giấy.","en":"The sides of an angle are rays, so their drawn length does not matter."}},
            {"vi":"Không cần kiểm thêm vì hễ tổng bằng 180° là kề bù","en":"Nothing else, because any two angles summing to 180° are adjacent supplementary","loi":{"vi":"Hai góc vẽ rời nhau ở hai chỗ khác nhau vẫn có thể cộng lại 180° nhưng không kề nhau.","en":"Two separate angles can still sum to 180° without sharing a vertex or side."}}],
          {"vi":"Hai góc có tổng 180° mới chỉ là bù nhau. Để là kề bù, chúng phải chung một cạnh và hai cạnh còn lại là hai tia đối nhau.","en":"Summing to 180° only makes them supplementary. Being adjacent supplementary also requires a shared side and opposite outer rays."}),
        q("ang-proof-tt7", "m7-angles", 0,
          {"vi":"Hai đường thẳng cắt nhau tạo bốn góc như hình. Một bạn đo góc 1 được 78°, góc 3 được 84° rồi ghi vào vở. Kết quả đo này có hợp lí không?","en":"Two lines intersect as shown. A student measures angle 1 as 78° and angle 3 as 84°. Are these measurements reasonable?"},
          {"vi":"Không hợp lí, vì góc 1 và góc 3 đối đỉnh nên phải bằng nhau","en":"Unreasonable, because angles 1 and 3 are vertical and must be equal"},
          [{"vi":"Hợp lí, vì 78° và 84° chỉ lệch nhau 6° do mắt nhìn","en":"Reasonable, because 78° and 84° only differ by 6°","loi":{"vi":"Về mặt tính chất hình học, hai góc ở vị trí này phải có số đo bằng nhau chính xác, không thể khác nhau.","en":"Geometrically, angles in these positions must have the exact same measure."}},
            {"vi":"Không hợp lí, vì góc 1 và góc 3 phải có tổng bằng 180°","en":"Unreasonable, because angles 1 and 3 must sum to 180°","loi":{"vi":"Hãy nhìn vị trí góc 1 và góc 3 trên hình xem chúng kề bù hay đối đỉnh.","en":"Check the positions of angles 1 and 3 to see whether they are supplementary or vertical."}},
            {"vi":"Hợp lí, vì tổng 78° + 84° bé hơn 180° nên có thể xảy ra","en":"Reasonable, because 78° + 84° is under 180° so it can happen","loi":{"vi":"Hai góc đối diện qua giao điểm của hai đường thẳng luôn bằng nhau, không chỉ cần tổng bé hơn 180°.","en":"Opposite angles at an intersection must be equal, not merely sum under 180°."}}],
          {"vi":"Góc 1 và góc 3 là hai góc đối đỉnh nên luôn bằng nhau. Vì 78° khác 84° nên kết quả đo chắc chắn có sai sót.","en":"Angles 1 and 3 are vertical angles, so they must be equal. Since 78° ≠ 84°, the measurement has an error."},
          {"loai":"goc-giao","goc":78,"chu":{"1":"78°","3":"?"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 ở trên bên phải ghi 78°, góc 3 ở dưới bên trái ghi dấu hỏi.","en":"Two intersecting lines: angle 1 top-right is 78°, angle 3 bottom-left is ?."}}),
        q("ang-proof-tt8", "m7-angles", 2,
          {"vi":"Biết hai đường thẳng cắt nhau tại O tạo góc AOB = 47°. Muốn tìm số đo góc BOC kề bên mà không cần thước đo góc, nên dùng căn cứ nào?","en":"Two lines cross at O with angle AOB = 47°. Without a protractor, which property finds the adjacent angle BOC?"},
          {"vi":"Tính chất hai góc kề bù có tổng bằng 180°","en":"The property that adjacent supplementary angles sum to 180°"},
          [{"vi":"Tính chất hai góc đối đỉnh thì bằng nhau","en":"The property that vertical angles are equal","loi":{"vi":"Tính chất đối đỉnh cho góc đối diện với AOB, không phải góc nằm kề bên nó.","en":"Vertical angles give the opposite angle, not the adjacent one next to AOB."}},
            {"vi":"Tính chất hai góc phụ nhau có tổng bằng 90°","en":"The property that complementary angles sum to 90°","loi":{"vi":"Hai tia đối nhau tạo góc bẹt 180°, không phải góc vuông 90°.","en":"Opposite rays form a 180° straight angle, not a 90° right angle."}},
            {"vi":"Tính chất tia phân giác chia đôi một góc","en":"The property that an angle bisector halves an angle","loi":{"vi":"Đề bài chỉ cho hai đường thẳng cắt nhau, không có tia phân giác nào.","en":"The problem only has two intersecting lines, with no angle bisector."}}],
          {"vi":"Góc AOB và góc BOC là hai góc kề bù nên tổng bằng 180°, suy ra BOC = 180° − 47° = 133° mà không cần đo.","en":"AOB and BOC are adjacent supplementary angles, so BOC = 180° − 47° = 133° without measuring."}),
        q("ang-bisect-tt7", "m7-angles", 2,
          {"vi":"Tia Ot là tia phân giác của góc xOy = 96°. Một bạn ghi góc xOt = 52°. Không cần đo lại, kết quả này có hợp lí không?","en":"Ray Ot bisects angle xOy = 96°. A student writes angle xOt = 52°. Without measuring, is this reasonable?"},
          {"vi":"Không hợp lí, vì nhân đôi 52° ra 104°, khác 96°","en":"Unreasonable, because doubling 52° gives 104°, not 96°"},
          [{"vi":"Hợp lí, vì 52° là góc nhọn và bé hơn 96°","en":"Reasonable, because 52° is acute and smaller than 96°","loi":{"vi":"Bé hơn 96° chưa đủ; tia phân giác phải chia góc thành hai phần bằng đúng nhau. Hãy nhân đôi 52° để thử.","en":"Being under 96° is not enough; a bisector splits an angle into two equal halves. Double 52° to check."}},
            {"vi":"Không hợp lí, vì góc xOt phải lớn hơn 96°","en":"Unreasonable, because angle xOt must be greater than 96°","loi":{"vi":"Tia phân giác nằm giữa hai cạnh góc xOy nên góc xOt phải bé hơn góc xOy.","en":"A bisector lies inside the angle, so angle xOt must be smaller than angle xOy."}},
            {"vi":"Hợp lí, vì 96° là góc tù nên mỗi nửa lớn hơn 50°","en":"Reasonable, because 96° is obtuse so each half exceeds 50°","loi":{"vi":"Một nửa của 100° mới là 50°, còn 96° bé hơn 100° nên mỗi nửa phải bé hơn 50°.","en":"Half of 100° is 50°, and 96° is under 100° so each half must be under 50°."}}],
          {"vi":"Tia phân giác chia góc thành hai phần bằng nhau: 96° : 2 = 48°. Thử ngược 52° · 2 = 104° khác 96°, nên 52° sai.","en":"A bisector halves the angle: 96° ÷ 2 = 48°. Checking 52° · 2 = 104° ≠ 96° rules out 52°."}),
        q("ang-bisect-tt8", "m7-angles", 0,
          {"vi":"Bảng ghi bốn cách kiểm tra xem tia Oz (nằm giữa Ox và Oy) có phải tia phân giác của góc xOy không. Cách nào kiểm tra đúng mà không cần thước đo góc?","en":"The table lists four ways to test if ray Oz (between Ox and Oy) bisects angle xOy. Which one works without a protractor?"},
          {"vi":"Cách 2","en":"Method 2"},
          [{"vi":"Cách 1","en":"Method 1","loi":{"vi":"Cách này cần thước đo góc, không phải cách gấp giấy. Hãy đọc lại yêu cầu của đề bài.","en":"This requires a protractor rather than folding paper. Reread the question's condition."}},
            {"vi":"Cách 3","en":"Method 3","loi":{"vi":"Đo độ dài hai đoạn vẽ không chứng minh được hai góc bằng nhau.","en":"Comparing drawn ray lengths does not prove two angles are equal."}},
            {"vi":"Cách 4","en":"Method 4","loi":{"vi":"Gấp cho tia Oz trùng một cạnh không kiểm tra được hai nửa góc có chồng khít nhau không.","en":"Folding Oz onto one side does not check whether the two half-angles match."}}],
          {"vi":"Gấp tờ giấy dọc theo tia Oz sao cho cạnh Ox chồng khít lên cạnh Oy chứng tỏ góc xOz bằng góc zOy mà không cần thước đo góc.","en":"Folding along Oz so ray Ox matches ray Oy directly confirms equal half-angles without a protractor."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Method"},{"vi":"Thao tác","en":"Action"}],"hang":[[{"vi":"Cách 1","en":"Method 1"},{"vi":"Đo bằng thước","en":"Use protractor"}],[{"vi":"Cách 2","en":"Method 2"},{"vi":"Gấp Ox lên Oy","en":"Fold Ox to Oy"}],[{"vi":"Cách 3","en":"Method 3"},{"vi":"Đo dài hai tia","en":"Measure rays"}],[{"vi":"Cách 4","en":"Method 4"},{"vi":"Gấp Oz lên Ox","en":"Fold Oz to Ox"}]],"alt":{"vi":"Bảng 4 cách: Cách 1 Đo bằng thước; Cách 2 Gấp Ox lên Oy; Cách 3 Đo dài hai tia; Cách 4 Gấp Oz lên Ox.","en":"Table of 4 methods: Method 1 Use protractor; Method 2 Fold Ox to Oy; Method 3 Measure rays; Method 4 Fold Oz to Ox."}}),
        q("par-pairs-tt7", "m7-parallel", 3,
          {"vi":"Trên hình, hai đường thẳng a và b song song với nhau, góc 3 bằng 57°. Một bạn tính góc 5 bằng 123°. Không cần đo, kết quả này có hợp lí không?","en":"In the figure, lines a and b are parallel and angle 3 is 57°. A student finds angle 5 as 123°. Is that reasonable?"},
          {"vi":"Không hợp lí, vì góc 3 và góc 5 so le trong nên phải bằng 57°","en":"Unreasonable, because angles 3 and 5 are alternate interior so both are 57°"},
          [{"vi":"Hợp lí, vì góc 3 và góc 5 có tổng bằng 180°","en":"Reasonable, because angles 3 and 5 sum to 180°","loi":{"vi":"Cặp góc có tổng 180° là hai góc trong cùng phía. Hãy kiểm tra góc 3 và góc 5 nằm cùng phía hay hai phía đường cắt.","en":"Same-side interior angles sum to 180°. Check whether angles 3 and 5 are on the same or opposite sides."}},
            {"vi":"Hợp lí, vì góc 5 nằm ở phía dưới nên phải là góc tù","en":"Reasonable, because angle 5 is at the lower intersection so it is obtuse","loi":{"vi":"Khi a song song b, cụm góc dưới giống hệt cụm góc trên. Hãy nhận diện cặp góc chữ Z.","en":"When a is parallel to b, the lower angles match the upper ones. Spot the Z-shaped pair."}},
            {"vi":"Không hợp lí, vì góc 5 phải bằng 90° − 57° = 33°","en":"Unreasonable, because angle 5 must equal 90° − 57° = 33°","loi":{"vi":"Hai góc này không phụ nhau. Hãy dùng tính chất góc so le trong khi hai đường song song.","en":"These angles are not complementary. Use the alternate interior angle property for parallel lines."}}],
          {"vi":"Vì hai đường song song, hai góc so le trong góc 3 và góc 5 bằng nhau nên góc 5 = 57°, không phải 123° (123° là góc 6).","en":"With parallel lines, alternate interior angles 3 and 5 are equal, so angle 5 = 57°, not 123°."},
          {"loai":"hai-duong","goc":57,"chu":{"3":"57°","5":"?"},"alt":{"vi":"Hai đường song song bị một đường xiên cắt: góc 3 ở dưới trái giao điểm trên ghi 57°, góc 5 ở trên phải giao điểm dưới ghi dấu hỏi.","en":"Two parallel lines cut by a transversal: angle 3 is 57°, angle 5 is labelled ?."}}),
        q("par-pairs-tt8", "m7-parallel", 1,
          {"vi":"Cho hai đường thẳng song song a, b bị đường c cắt và đã biết số đo góc 2 (trên bên trái ở giao điểm trên). Để tìm góc 8 (dưới bên phải ở giao điểm dưới), cách nào đúng?","en":"Parallel lines a and b are cut by c, and angle 2 (top-left, upper intersection) is known. How can you find angle 8 (bottom-right, lower intersection)?"},
          {"vi":"Lấy góc 6 đồng vị góc 2, rồi góc 8 đối đỉnh góc 6","en":"Use corresponding angle 6 = angle 2, then vertical angle 8 = angle 6"},
          [{"vi":"Lấy 180° trừ góc 2 vì góc 2 và góc 8 là hai góc kề bù","en":"Subtract angle 2 from 180° because angles 2 and 8 are adjacent supplementary","loi":{"vi":"Hai góc nằm ở hai giao điểm khác nhau thì không thể kề bù. Hãy chuyển góc 2 xuống giao điểm dưới trước.","en":"Angles at different intersections cannot be adjacent. Move angle 2 down to the lower intersection first."}},
            {"vi":"Lấy 90° trừ góc 2 vì hai đường song song tạo cặp góc phụ nhau","en":"Subtract angle 2 from 90° because parallel lines make complementary angles","loi":{"vi":"Hai đường song song tạo các cặp góc bằng nhau hoặc bù nhau, không phải phụ nhau.","en":"Parallel lines yield equal or supplementary pairs, not complementary ones."}},
            {"vi":"Phải đo bằng thước vì góc 2 và 8 không tạo chữ Z hay F","en":"Measure with a protractor since angles 2 and 8 form neither Z nor F","loi":{"vi":"Ta hoàn toàn nối được qua hai bước trung gian là góc đồng vị và góc đối đỉnh.","en":"You can connect them in two steps using corresponding and vertical angles."}}],
          {"vi":"Vì a // b nên góc 6 = góc 2 (đồng vị), mà góc 8 = góc 6 (đối đỉnh), suy ra góc 8 = góc 2.","en":"Since a // b, angle 6 = angle 2 (corresponding), and angle 8 = angle 6 (vertical), so angle 8 = angle 2."}),
        q("par-test-tt7", "m7-parallel", 1,
          {"vi":"Nhìn hình hai thanh ngang bị thanh xiên cắt, Bình nói hai thanh ngang không song song vì hai góc đồng vị lệch nhau 8°. Bình nói đúng hay sai?","en":"In the figure of two horizontal bars cut by a slanted bar, Binh says the bars are not parallel because the corresponding angles differ by 8°. Is Binh right or wrong?"},
          {"vi":"Đúng, vì góc 1 bằng 68° còn góc 5 bằng 76°, không bằng nhau","en":"Right, because angle 1 is 68° while angle 5 is 76°, which differ"},
          [{"vi":"Sai, vì 68° và 76° cùng là góc nhọn nên hai thanh vẫn song song","en":"Wrong, because 68° and 76° are both acute so the bars stay parallel","loi":{"vi":"Hai góc đồng vị phải bằng nhau chính xác, không chỉ cần cùng là góc nhọn.","en":"Corresponding angles must be exactly equal, not just both acute."}},
            {"vi":"Sai, vì nhìn trên hình hai thanh ngang vẫn chưa cắt nhau","en":"Wrong, because the two horizontal bars do not cross in the drawing","loi":{"vi":"Đoạn vẽ ngắn chưa thấy giao điểm không có nghĩa là song song; kéo dài ra chúng sẽ cắt nhau.","en":"Not crossing inside a short drawing does not mean parallel; extending them will make them meet."}},
            {"vi":"Đúng, vì tổng 68° + 76° = 144° khác 180°","en":"Right, because 68° + 76° = 144° does not equal 180°","loi":{"vi":"Góc 1 và góc 5 là hai góc đồng vị nên điều kiện song song là bằng nhau, không phải tổng 180°.","en":"Angles 1 and 5 are corresponding, so the test for parallel lines is equality, not summing to 180°."}}],
          {"vi":"Góc 1 = 68° và góc 5 = 76° là hai góc đồng vị nhưng lệch nhau 76° − 68° = 8°, nên hai đường không song song. Bình nói đúng.","en":"Corresponding angles 1 (68°) and 5 (76°) differ by 8°, so the lines are not parallel. Binh is right."},
          {"loai":"hai-duong","goc":68,"goc2":76,"chu":{"1":"68°","5":"76°"},"alt":{"vi":"Hai đường gần song song bị đường xiên cắt: góc 1 ở trên ghi 68°, góc 5 đồng vị ở dưới ghi 76°.","en":"Two nearly parallel lines cut by a transversal: angle 1 is 68°, corresponding angle 5 is 76°."}}),
        q("par-test-tt8", "m7-parallel", 3,
          {"vi":"Trên hình đã biết góc 3 = 61°. Muốn chứng minh hai đường ngang song song chỉ bằng cách đo thêm đúng góc 6, ta cần kiểm tra điều kiện nào?","en":"In the figure, angle 3 = 61°. To prove the two horizontal lines are parallel by measuring only angle 6, what condition must hold?"},
          {"vi":"Kiểm tra xem góc 3 + góc 6 có bằng 180° hay không","en":"Check whether angle 3 + angle 6 equals 180°"},
          [{"vi":"Kiểm tra xem góc 6 có bằng 61° hay không","en":"Check whether angle 6 equals 61°","loi":{"vi":"Góc 3 và góc 6 nằm cùng phía đường cắt, không phải so le trong. Hãy kiểm tra tổng hay sự bằng nhau của cặp này.","en":"Angles 3 and 6 lie on the same side of the transversal, not alternate sides. Check their proper relation."}},
            {"vi":"Kiểm tra xem góc 3 + góc 6 có bằng 90° hay không","en":"Check whether angle 3 + angle 6 equals 90°","loi":{"vi":"Hai góc trong cùng phía của hai đường song song bù nhau chứ không phụ nhau.","en":"Same-side interior angles of parallel lines are supplementary, not complementary."}},
            {"vi":"Kiểm tra xem góc 6 có lớn hơn góc 3 hay không","en":"Check whether angle 6 is greater than angle 3","loi":{"vi":"Chỉ lớn hơn 61° (ví dụ 100°) vẫn chưa đủ để song song; tổng phải đúng một số cố định.","en":"Merely exceeding 61° (like 100°) is not enough; the sum must hit an exact total."}}],
          {"vi":"Góc 3 và góc 6 là hai góc trong cùng phía. Nếu góc 3 + góc 6 = 180° (tức góc 6 = 119°) thì góc 5 kề bù góc 6 bằng 61° = góc 3, suy ra hai đường song song.","en":"Angles 3 and 6 are same-side interior angles. If they sum to 180° (angle 6 = 119°), then angle 5 = 61° = angle 3, proving the lines parallel."},
          {"loai":"hai-duong","goc":61,"chu":{"3":"61°","6":"?"},"alt":{"vi":"Hai đường ngang bị đường xiên cắt: góc 3 ở giao điểm trên ghi 61°, góc 6 trong cùng phía ở giao điểm dưới ghi dấu hỏi.","en":"Two horizontal lines cut by a transversal: angle 3 is 61°, same-side interior angle 6 is ?."}}),
        q("thm-gtkl-tt7", "m7-theorems", 0,
          {"vi":"Biết định lí \"Nếu một tam giác đều thì nó có ba góc bằng nhau\" đúng, Châu nói đảo lại \"Nếu tam giác có hai góc bằng nhau thì nó là tam giác đều\" cũng đúng. Châu nói đúng hay sai?","en":"Knowing \"If a triangle is equilateral, its three angles are equal\" is true, Chau says \"If two angles are equal, it is equilateral\" is also true. Is Chau right or wrong?"},
          {"vi":"Sai, vì tam giác có góc 50°, 50°, 80° là phản ví dụ","en":"Wrong, because a 50°, 50°, 80° triangle is a counterexample"},
          [{"vi":"Đúng, vì hai góc bằng nhau luôn kéo theo góc thứ ba bằng 60°","en":"Right, because two equal angles always force the third to be 60°","loi":{"vi":"Hãy thử chọn hai góc đáy cùng bằng 50° xem góc thứ ba bằng bao nhiêu độ.","en":"Try choosing two equal angles of 50° and compute the third angle."}},
            {"vi":"Đúng, vì khi đảo mệnh đề đúng thì luôn thu được định lí đúng","en":"Right, because reversing a true theorem always gives a true theorem","loi":{"vi":"Đảo giả thiết và kết luận không phải lúc nào cũng đúng; chỉ cần tìm một phản ví dụ là bác bỏ được.","en":"Reversing a theorem is not always true; a single counterexample disproves it."}},
            {"vi":"Sai, vì tam giác đều không có hai góc nào bằng nhau","en":"Wrong, because an equilateral triangle has no two equal angles","loi":{"vi":"Tam giác đều có cả ba góc bằng 60°, tức là vẫn có hai góc bằng nhau. Hãy thử tìm một tam giác cân không đều.","en":"An equilateral triangle has all three angles equal to 60°. Look for an isosceles triangle that is not equilateral."}}],
          {"vi":"Tam giác có ba góc 50°, 50°, 80° thoả mãn giả thiết (hai góc bằng nhau) nhưng không đều (sai kết luận). Một phản ví dụ đủ bác bỏ lời Châu.","en":"A triangle with angles 50°, 50°, 80° satisfies the hypothesis (two equal angles) but is not equilateral. One counterexample disproves Chau."}),
        q("thm-gtkl-tt8", "m7-theorems", 2,
          {"vi":"Với định lí \"Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau\", cách tách giả thiết (GT) và kết luận (KL) nào đúng?","en":"For \"Two distinct lines parallel to a third line are parallel to each other,\" which split into hypothesis (GT) and conclusion (KL) is right?"},
          {"vi":"GT: a, b phân biệt, a // c và b // c; KL: a // b","en":"GT: distinct a, b with a // c and b // c; KL: a // b"},
          [{"vi":"GT: a // b và a // c; KL: b // c và a khác b","en":"GT: a // b and a // c; KL: b // c and a ≠ b","loi":{"vi":"Cách tách này đưa điều cần chứng minh a // b lên thành giả thiết. Hãy đọc kĩ vế trước và vế sau chữ \"thì\".","en":"This puts the conclusion a // b into the hypothesis. Check what comes before and after \"are\"."}},
            {"vi":"GT: a, b, c là ba đường thẳng bất kì; KL: a // b // c","en":"GT: any three lines a, b, c; KL: a // b // c","loi":{"vi":"Thiếu điều kiện a // c và b // c ở giả thiết thì ba đường bất kì không thể tự song song nhau.","en":"Without a // c and b // c in the hypothesis, three arbitrary lines need not be parallel."}},
            {"vi":"GT: a // b; KL: a // c và b // c","en":"GT: a // b; KL: a // c and b // c","loi":{"vi":"Cách này đảo ngược hoàn toàn giả thiết và kết luận của định lí đã cho.","en":"This completely swaps the hypothesis and the conclusion."}}],
          {"vi":"Phần trước chữ \"thì\" là giả thiết (a, b phân biệt, cùng song song với c), phần sau chữ \"thì\" là kết luận (a // b).","en":"The given conditions (distinct a, b both parallel to c) form the hypothesis, and a // b is the conclusion."}),
        q("thm-proof-tt7", "m7-theorems", 2,
          {"vi":"Cần chứng minh định lí \"Trong tam giác vuông, tổng hai góc nhọn bằng 90°\". Sơ đồ sau là bài làm của một bạn. Cách chứng minh này có hợp lệ không?","en":"To prove \"In a right-angled triangle, the two acute angles sum to 90°,\" a student writes this flow. Is the proof valid?"},
          {"vi":"Không hợp lệ, vì đo vài hình vẽ chỉ là thử nghiệm, không thay chứng minh","en":"Invalid, because measuring a few drawings is only testing, not a proof"},
          [{"vi":"Hợp lệ, vì đo tới 5 tam giác khác nhau đều khớp là đủ chắc chắn","en":"Valid, because 5 different triangles matching is enough certainty","loi":{"vi":"Dù đo 5 hay 100 hình vẫn chỉ kiểm tra vài trường hợp rời rạc và có sai số đo.","en":"Measuring 5 or 100 drawings only checks a few cases and carries measurement error."}},
            {"vi":"Hợp lệ, vì thước đo góc đã kiểm chứng cả ba góc trong tam giác","en":"Valid, because the protractor checked all three angles in each triangle","loi":{"vi":"Chứng minh định lí phải dùng lập luận logic từ định lí tổng ba góc bằng 180°, không dùng thước đo.","en":"A theorem proof must use logical deduction from known facts, not a protractor."}},
            {"vi":"Không hợp lệ, vì phải vẽ ít nhất 10 tam giác vuông mới đủ chứng minh","en":"Invalid, because you must draw at least 10 right-angled triangles to prove it","loi":{"vi":"Số lượng hình vẽ bao nhiêu cũng không thay thế được một lập luận chứng minh cho mọi tam giác vuông.","en":"No number of drawings can replace a general logical proof."}}],
          {"vi":"Đo bằng thước chỉ kiểm tra được vài hình cụ thể và có sai số. Chứng minh đúng phải lập luận từ A + B + C = 180° và A = 90° suy ra B + C = 90°.","en":"Measuring checks only specific cases with error. A valid proof deduces B + C = 90° from A + B + C = 180° and A = 90°."},
          {"loai":"day","o":[{"vi":"1. Vẽ 5 tam giác vuông","en":"1. Draw 5 right-angled triangles"},{"vi":"2. Đo hai góc nhọn","en":"2. Measure acute angles"},{"vi":"3. Thấy tổng 90°, kết luận","en":"3. Sum is 90°, conclude"}],"alt":{"vi":"Sơ đồ 3 ô: Vẽ 5 tam giác vuông, Đo hai góc nhọn, Thấy tổng 90°, kết luận.","en":"3-box flow: Draw 5 right-angled triangles, Measure acute angles, Sum is 90°, conclude."}}),
        q("thm-proof-tt8", "m7-theorems", 0,
          {"vi":"Cần chứng minh: nếu hai góc A và B cùng phụ với góc C thì A = B. Cách làm nào là một chứng minh?","en":"To prove: if angles A and B are both complementary to angle C, then A = B. Which method is a proof?"},
          {"vi":"Viết A = 90° − C, B = 90° − C, suy ra A = B","en":"From A = 90° − C, B = 90° − C, deduce A = B"},
          [{"vi":"C = 30° thì A = 60°, B = 60°, vậy A = B","en":"C = 30° gives A = 60°, B = 60°, so A = B","loi":{"vi":"Một ví dụ mới cho biết một trường hợp. Còn C = 50° hay C = 71,5° thì sao?","en":"One example covers one case. What about C = 50° or C = 71.5°?"}},
            {"vi":"Giả sử A = B, thử lại thấy A + C = B + C","en":"Assume A = B, then check A + C = B + C","loi":{"vi":"Điều cần chứng minh đang nằm ở đâu trong lập luận này: đầu hay cuối?","en":"Where is the statement to be proved in this argument: at the start or at the end?"}},
            {"vi":"Vẽ ba góc A, B, C rồi dùng thước đo góc so A với B","en":"Draw angles A, B, C and compare A with B using a protractor","loi":{"vi":"Thước đo có sai số và chỉ đo được hình đang vẽ. Các hình khác thì sao?","en":"A protractor has errors and only measures this drawing. What about other drawings?"}}],
          {"vi":"Phụ nhau nghĩa là tổng bằng 90°, nên A = 90° − C và B = 90° − C. Hai góc cùng bằng 90° − C thì bằng nhau, với mọi góc C.","en":"Complementary means the sum is 90°, so A = 90° − C and B = 90° − C. Both equal 90° − C, so they are equal for every angle C."})
      ]
    },
    {
      id: "toan7-ul-do-dac-bieu-do", title: {"vi":"Toán 7 · Ước lượng, thử lại: đo đạc và biểu đồ","en":"Maths 7 · Estimate and check: measuring and charts"}, goal: GOAL,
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
        q("m7-pk-direct-tt7", "m7-paper-stack", 3,
          {"vi":"Bảng ghi độ dày các chồng giấy cùng loại (không bìa). Không cần tính hết từng tờ, số đo nào trong bảng chắc chắn đáng ngờ?","en":"The table lists heights of identical coverless paper stacks. Without finding one sheet's exact thickness, which measurement is clearly suspect?"},
          {"vi":"Chồng 180 tờ dày 18 mm","en":"180 sheets at 18 mm"},
          [{"vi":"Chồng 60 tờ dày 9 mm","en":"60 sheets at 9 mm","loi":{"vi":"Hãy so tỉ số độ dày chia số tờ của chồng này với chồng 120 tờ và 240 tờ xem chúng có khớp nhau không.","en":"Compare the thickness-to-sheet ratio of this stack with the 120-sheet and 240-sheet stacks."}},
            {"vi":"Chồng 120 tờ dày 18 mm","en":"120 sheets at 18 mm","loi":{"vi":"Khi số tờ tăng gấp đôi từ 60 lên 120, độ dày 9 mm tăng gấp đôi thành 18 mm là hoàn toàn hợp lí.","en":"Doubling sheets from 60 to 120 doubles 9 mm to 18 mm, which fits direct proportion."}},
            {"vi":"Chồng 240 tờ dày 36 mm","en":"240 sheets at 36 mm","loi":{"vi":"So với chồng 120 tờ dày 18 mm, chồng 240 tờ gấp đôi số tờ nên dày 36 mm là khớp tỉ lệ thuận.","en":"240 sheets is double 120 sheets, so 36 mm being double 18 mm is consistent."}}],
          {"vi":"Không có bìa nên độ dày tỉ lệ thuận với số tờ: 120 tờ đã dày 18 mm thì 180 tờ không thể vẫn dày 18 mm (đúng phải là 27 mm).","en":"Without covers, height is directly proportional to sheets: if 120 sheets are 18 mm, 180 sheets cannot also be 18 mm (it should be 27 mm)."},
          {"loai":"bang","cot":[{"vi":"Số tờ","en":"Sheets"},{"vi":"Độ dày","en":"Height"}],"hang":[["60","9 mm"],["120","18 mm"],["180","18 mm"],["240","36 mm"]],"alt":{"vi":"Bảng 4 chồng giấy không bìa: 60 tờ 9 mm; 120 tờ 18 mm; 180 tờ 18 mm; 240 tờ 36 mm.","en":"Table of 4 coverless stacks: 60 sheets 9 mm; 120 sheets 18 mm; 180 sheets 18 mm; 240 sheets 36 mm."}}),
        q("m7-pk-direct-tt8", "m7-paper-stack", 1,
          {"vi":"Chỉ có một thước kẻ chia vạch 1 mm, muốn ước lượng độ dày 1 tờ giấy in chính xác nhất trong bốn cách sau, em nên chọn cách nào?","en":"With only a 1 mm ruler, which method gives the most accurate estimate for one sheet of printing paper?"},
          {"vi":"Đo chồng 250 tờ không bìa rồi chia kết quả cho 250","en":"Measure a coverless stack of 250 sheets and divide by 250"},
          [{"vi":"Đo chồng 20 tờ không bìa rồi chia kết quả cho 20","en":"Measure a coverless stack of 20 sheets and divide by 20","loi":{"vi":"Đo ít tờ thì sai số đọc thước chia cho 20 vẫn lớn hơn nhiều so với chia cho số tờ lớn hơn.","en":"With fewer sheets, the ruler's reading error divided by 20 stays much larger."}},
            {"vi":"Đo quyển sách 250 tờ có hai bìa cứng rồi chia cho 250","en":"Measure a 250-sheet hardcover book and divide by 250","loi":{"vi":"Chia luôn cả hai bìa cứng vào số tờ sẽ làm độ dày 1 tờ bị tính dôi lên.","en":"Including two hard covers in the division inflates the estimated sheet thickness."}},
            {"vi":"Đo trực tiếp 1 tờ rồi ước chừng bằng mắt giữa vạch 0 và 1 mm","en":"Measure 1 sheet directly and eyeball between 0 and 1 mm","loi":{"vi":"Một tờ giấy mỏng hơn nhiều so với độ chia nhỏ nhất 1 mm nên mắt không đọc chính xác được.","en":"One sheet is far thinner than a 1 mm graduation, so eyeballing is very inaccurate."}}],
          {"vi":"Đo chồng càng nhiều tờ không bìa thì sai số đọc của thước (±0,5 mm) được chia nhỏ đi càng nhiều lần (chia cho 250 nhỏ hơn nhiều chia cho 20).","en":"Measuring more coverless sheets splits the ±0.5 mm reading error across more sheets, giving the smallest error per sheet."}),
        q("m7-pk-cover-tt7", "m7-paper-stack", 1,
          {"vi":"Bảng ghi số đo hai cuốn sổ cùng loại giấy và cùng bộ 2 bìa cứng. Giang nói không cần đo riêng bìa vẫn tính được độ dày 1 tờ giấy. Giang nói đúng hay sai?","en":"The table lists two notebooks with the same paper and identical hard covers. Giang says you can find one sheet's thickness without measuring the covers. Is Giang right or wrong?"},
          {"vi":"Đúng, vì lấy hiệu hai độ dày sẽ triệt tiêu phần bìa giống nhau","en":"Right, because subtracting the two heights cancels the identical covers"},
          [{"vi":"Sai, vì không biết độ dày bìa thì không bao giờ tính được 1 tờ","en":"Wrong, because without cover thickness one sheet can never be found","loi":{"vi":"Điều đó chỉ đúng khi chỉ có 1 cuốn sổ. Khi có 2 cuốn cùng bộ bìa, hãy thử trừ hai độ dày cho nhau.","en":"That is only true for a single book. With two books sharing the same covers, try subtracting their heights."}},
            {"vi":"Đúng, chỉ cần lấy độ dày cuốn 1 chia thẳng cho 70 tờ","en":"Right, just divide Book 1's height directly by 70 sheets","loi":{"vi":"Chia thẳng 11,4 cho 70 là tính gộp cả hai tấm bìa vào từng tờ giấy.","en":"Dividing 11.4 directly by 70 includes the two covers in the sheet thickness."}},
            {"vi":"Sai, vì hai cuốn sổ có số tờ khác nhau nên không so sánh được","en":"Wrong, because the two books have different sheet counts so they cannot be compared","loi":{"vi":"Chính nhờ số tờ khác nhau mà phần chênh lệch độ dày hoàn toàn do phần giấy tăng thêm tạo ra.","en":"Having different sheet counts is exactly why the height difference equals the extra paper."}}],
          {"vi":"Hai cuốn cùng bộ bìa nên hiệu độ dày 17,4 − 11,4 = 6 mm chính là độ dày của 130 − 70 = 60 tờ, suy ra mỗi tờ dày 0,1 mm. Giang nói đúng.","en":"Subtracting cancels the covers: 17.4 − 11.4 = 6 mm is the height of 130 − 70 = 60 sheets, giving 0.1 mm per sheet. Giang is right."},
          {"loai":"bang","cot":[{"vi":"Sổ","en":"Book"},{"vi":"Số tờ","en":"Sheets"},{"vi":"Dày","en":"Height"}],"hang":[[{"vi":"Sổ 1","en":"Book 1"},"70","11,4 mm"],[{"vi":"Sổ 2","en":"Book 2"},"130","17,4 mm"]],"alt":{"vi":"Bảng 2 cuốn sổ cùng giấy, cùng bìa: Sổ 1 có 70 tờ dày 11,4 mm; Sổ 2 có 130 tờ dày 17,4 mm.","en":"Table of 2 notebooks with same paper and covers: Book 1 has 70 sheets, 11.4 mm; Book 2 has 130 sheets, 17.4 mm."}}),
        q("m7-pk-cover-tt8", "m7-paper-stack", 3,
          {"vi":"Một cuốn tập 80 tờ có 2 tấm bìa giống nhau, mỗi tấm bìa dày 1,5 mm, cả cuốn dày 12,6 mm. Phép tính nào tìm đúng độ dày 1 tờ giấy ruột?","en":"An 80-sheet notebook has 2 identical covers of 1.5 mm each, totalling 12.6 mm. Which expression finds one inner sheet's thickness?"},
          {"vi":"(12,6 − 2 · 1,5) : 80","en":"(12.6 − 2 · 1.5) ÷ 80"},
          [{"vi":"(12,6 − 1,5) : 80","en":"(12.6 − 1.5) ÷ 80","loi":{"vi":"Cách này mới trừ đi một tấm bìa, trong khi cuốn tập có cả bìa trước lẫn bìa sau.","en":"This subtracts only one cover, forgetting that a notebook has both front and back covers."}},
            {"vi":"12,6 : 80 − 2 · 1,5","en":"12.6 ÷ 80 − 2 · 1.5","loi":{"vi":"Chia trước rồi trừ 3 mm sẽ ra số âm vô lí. Phải trừ phần bìa khỏi tổng độ dày trước khi chia.","en":"Dividing first and subtracting 3 mm gives an impossible negative number. Subtract the covers before dividing."}},
            {"vi":"(12,6 − 2 · 1,5) : 160","en":"(12.6 − 2 · 1.5) ÷ 160","loi":{"vi":"Cách này chia cho 160 trang thay vì 80 tờ. Hãy phân biệt số tờ với số trang.","en":"This divides by 160 pages instead of 80 sheets. Distinguish sheets from pages."}}],
          {"vi":"Hai tấm bìa dày 2 · 1,5 = 3 mm nên phần giấy ruột dày 12,6 − 3 = 9,6 mm. Chia cho 80 tờ được 9,6 : 80 = 0,12 mm mỗi tờ.","en":"Two covers take 2 · 1.5 = 3 mm, leaving 12.6 − 3 = 9.6 mm of paper. Dividing by 80 sheets gives 0.12 mm per sheet."}),
        q("gr-measure-tt7", "m7-geo-real", 0,
          {"vi":"Mái hiên hình tam giác cân tại A có hai cạnh bên AB = AC = 5 m như hình. Một bạn nói đáy BC có thể rộng 8 m. Nói vậy có hợp lí không?","en":"An awning is an isosceles triangle with AB = AC = 5 m, as shown. A student says the base BC could be 8 m wide. Is that reasonable?"},
          {"vi":"Hợp lí, vì 8 m bé hơn tổng hai cạnh bên 5 + 5","en":"Reasonable, because 8 m is less than the two equal sides, 5 + 5"},
          [{"vi":"Hợp lí, vì đáy của tam giác cân dài bao nhiêu cũng được","en":"Reasonable, because the base of an isosceles triangle can be any length","loi":{"vi":"Thử nối hai thanh 5 m với một thanh 12 m xem hai đầu có chạm nhau không.","en":"Try joining two 5 m rods to a 12 m rod. Do the ends meet?"}},
            {"vi":"Không hợp lí, vì đáy phải ngắn hơn cạnh bên 5 m","en":"Unreasonable, because the base must be shorter than the 5 m sides","loi":{"vi":"Mở rộng dần góc giữa hai cạnh bên thì đáy dài ra hay ngắn lại?","en":"As the angle between the equal sides opens wider, does the base get longer or shorter?"}},
            {"vi":"Không hợp lí, vì đáy phải bằng 5 + 5 = 10 (m)","en":"Unreasonable, because the base must be 5 + 5 = 10 (m)","loi":{"vi":"Khi đáy dài đúng 10 m, đỉnh A nằm ở đâu?","en":"If the base is exactly 10 m, where does vertex A lie?"}}],
          {"vi":"Trong tam giác, mỗi cạnh phải bé hơn tổng hai cạnh kia. 8 bé hơn 5 + 5 = 10, và 5 bé hơn 5 + 8, nên ba cạnh 5 m, 5 m, 8 m ghép được tam giác.","en":"In a triangle, each side is shorter than the other two together. 8 is less than 5 + 5 = 10, and 5 is less than 5 + 8, so sides of 5 m, 5 m and 8 m do form a triangle."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[5,8,5],"chu":["5 m","?","5 m"],"alt":{"vi":"Tam giác cân ABC tại A có AB = 5 m, AC = 5 m, cạnh đáy BC ghi dấu hỏi.","en":"Isosceles triangle ABC at A with AB = 5 m, AC = 5 m, and base BC labelled ?."}}),
        q("gr-measure-tt8", "m7-geo-real", 2,
          {"vi":"Muốn đo khoảng cách giữa hai cây A và B bị một ngôi nhà chắn giữa bằng cách lấy điểm O bên ngoài rồi tạo ΔOAB = ΔOCD (c.g.c), cần đo những đoạn nào trên mặt đất?","en":"To measure distance AB across a house by choosing point O outside and making ΔOAB = ΔOCD (SAS), what must you lay out on the ground?"},
          {"vi":"Trên hai tia đối OA, OB lấy OC = OA, OD = OB rồi đo CD","en":"Mark OC = OA, OD = OB on opposite rays, then measure CD"},
          [{"vi":"Lấy OC = OB, OD = OA tuỳ ý không thẳng hàng rồi đo CD","en":"Set OC = OB and OD = OA in any direction and measure CD","loi":{"vi":"Nếu không nằm trên tia đối thì hai góc tại O không đối đỉnh nên chưa chắc bằng nhau.","en":"Without opposite rays, the angles at O are not vertical and need not be equal."}},
            {"vi":"Chỉ cần đo OA và OB rồi cộng lại là ra khoảng cách AB","en":"Just measure OA and OB and add them to get AB","loi":{"vi":"Trong tam giác OAB, tổng OA + OB luôn lớn hơn AB chứ không bằng AB.","en":"In triangle OAB, OA + OB is always greater than AB, not equal to it."}},
            {"vi":"Lấy trung điểm C của OA, D của OB rồi đo CD","en":"Take midpoints C of OA and D of OB, then CD equals AB","loi":{"vi":"Hai trung điểm tạo tam giác nhỏ bằng một nửa kích thước ban đầu, không bằng ΔOAB.","en":"Midpoints create a smaller triangle, not one congruent to ΔOAB."}}],
          {"vi":"Đặt C trên tia đối OA sao cho OC = OA và D trên tia đối OB sao cho OD = OB. Khi đó góc AOB = góc COD (đối đỉnh), nên ΔOAB = ΔOCD (c.g.c) và AB = CD.","en":"Putting C on opposite OA (OC = OA) and D on opposite OB (OD = OB) makes vertical angles at O equal, so ΔOAB = ΔOCD (SAS) and AB = CD."}),
        q("gr-shortest-tt7", "m7-geo-real", 2,
          {"vi":"Bảng ghi ba phương án kéo dây cáp thẳng từ trạm điện T đến con đường thẳng d (điểm H là chân đường vuông góc). Hải nói phương án TM dài 21 m là hợp lí. Hải nói đúng hay sai?","en":"The table lists three straight cable paths from station T to straight road d (H is the perpendicular foot). Hai says path TM = 21 m is reasonable. Is Hai right or wrong?"},
          {"vi":"Sai, vì đường xiên TM phải dài hơn đường vuông góc TH = 24 m","en":"Wrong, because oblique TM cannot be under perpendicular TH = 24 m"},
          [{"vi":"Đúng, vì TM nằm giữa TH và TN nên có thể chọn số bất kì","en":"Right, because TM sits between TH and TN so any length works","loi":{"vi":"Số 21 m không nằm giữa 24 m và 29 m mà còn bé hơn cả đường vuông góc TH.","en":"21 m is not between 24 m and 29 m; it is even shorter than the perpendicular TH."}},
            {"vi":"Đúng, vì điểm M nằm gần H hơn N nên TM phải ngắn hơn TH","en":"Right, because M is closer to H than N so TM must be shorter than TH","loi":{"vi":"M gần H hơn N giúp TM ngắn hơn TN, nhưng vẫn phải dài hơn đường vuông góc TH.","en":"M being closer to H makes TM shorter than TN, yet still longer than perpendicular TH."}},
            {"vi":"Sai, vì đường xiên TM phải dài hơn cả TN = 29 m","en":"Wrong, because oblique path TM must be longer than TN = 29 m","loi":{"vi":"TM chỉ cần lớn hơn 24 m; nó vẫn có thể ngắn hơn 29 m nếu M gần H hơn N.","en":"TM only needs to exceed 24 m; it can be shorter than 29 m if M is closer to H."}}],
          {"vi":"Đường vuông góc TH = 24 m là đoạn ngắn nhất từ T đến đường thẳng d. Mọi đường xiên như TM đều phải dài hơn 24 m nên 21 m là vô lí. Hải nói sai.","en":"Perpendicular TH = 24 m is the shortest segment from T to line d. Any oblique segment TM must exceed 24 m, so 21 m is impossible. Hai is wrong."},
          {"loai":"bang","cot":[{"vi":"Đoạn","en":"Path"},{"vi":"Loại","en":"Type"},{"vi":"Dài","en":"Length"}],"hang":[["TH",{"vi":"Vuông góc","en":"Perp."},"24 m"],["TM",{"vi":"Đường xiên","en":"Oblique"},"21 m"],["TN",{"vi":"Đường xiên","en":"Oblique"},"29 m"]],"alt":{"vi":"Bảng 3 đoạn nối: TH vuông góc 24 m; TM đường xiên 21 m; TN đường xiên 29 m.","en":"Table of 3 paths: TH perpendicular 24 m; TM oblique 21 m; TN oblique 29 m."}}),
        q("gr-shortest-tt8", "m7-geo-real", 0,
          {"vi":"Thợ mộc có sẵn hai thanh gỗ dài 29 cm và 47 cm, muốn chọn thanh thứ ba để đóng khung tam giác. Điều kiện đúng để chọn độ dài c của thanh thứ ba là gì?","en":"A carpenter has two wood strips of 29 cm and 47 cm and needs a third strip c to form a triangle. What condition must c satisfy?"},
          {"vi":"c lớn hơn hiệu 47 − 29 và bé hơn tổng 47 + 29","en":"c lies between 47 − 29 and 47 + 29"},
          [{"vi":"c phải lớn hơn 29 cm và bé hơn 47 cm","en":"c must be greater than 29 cm and less than 47 cm","loi":{"vi":"Thanh thứ ba vẫn có thể ngắn hơn 29 cm (như 22 cm) hoặc dài hơn 47 cm (như 60 cm) mà vẫn ghép được tam giác.","en":"The third side can be under 29 cm (like 22 cm) or over 47 cm (like 60 cm) and still form a triangle."}},
            {"vi":"c chỉ cần bé hơn tổng 47 + 29 là luôn ghép được","en":"c only needs to be less than 47 + 29 to always work","loi":{"vi":"Hãy thử c = 12 cm xem 12 + 29 có đủ dài hơn 47 cm không.","en":"Try c = 12 cm to see if 12 + 29 exceeds 47 cm."}},
            {"vi":"c có thể bằng đúng 47 + 29 = 76 cm cho khung rộng nhất","en":"c can equal 47 + 29 = 76 cm for the widest frame","loi":{"vi":"Khi c = 76 cm thì ba thanh xếp thẳng hàng nằm bẹp, không tạo thành tam giác.","en":"When c = 76 cm, the three strips lie flat in a straight line and form no triangle."}}],
          {"vi":"Theo hệ quả bất đẳng thức tam giác, cạnh thứ ba phải lớn hơn hiệu hai cạnh kia (47 − 29 = 18 cm) và bé hơn tổng của chúng (47 + 29 = 76 cm).","en":"By the triangle inequality, c must lie strictly between 47 − 29 = 18 cm and 47 + 29 = 76 cm."}),
        q("data-kind-tt7", "m7-data", 3,
          {"vi":"Bảng ghi số phòng học của bốn lớp khối 7. Một bạn cộng bốn số 101 + 102 + 205 + 208 rồi chia 4 để tính \"phòng trung bình\". Cách làm này có hợp lí không?","en":"The table lists room numbers of four Grade 7 classes. A student averages 101, 102, 205, 208 to find the \"average room.\" Is this reasonable?"},
          {"vi":"Không hợp lí, vì số phòng chỉ là tên gọi, không phải số đo","en":"Unreasonable, because room numbers are labels, not quantities"},
          [{"vi":"Hợp lí, vì cả bốn ô đều ghi bằng chữ số nên tính trung bình được","en":"Reasonable, because all four cells use digits so they can be averaged","loi":{"vi":"Dùng chữ số để đánh mã (như số phòng, tuyến buýt) vẫn là dữ liệu không phải số liệu đo đếm.","en":"Codes written with digits (like room or bus numbers) are still qualitative labels, not quantities."}},
            {"vi":"Hợp lí, vì trung bình 154 chỉ ra tầng giữa của khối 7","en":"Reasonable, because the average 154 shows the middle floor of Grade 7","loi":{"vi":"Phòng 154 không hề tồn tại và cũng không thể hiện ý nghĩa thống kê nào.","en":"Room 154 does not even exist and carries no meaningful statistical value."}},
            {"vi":"Không hợp lí, vì chỉ có 4 lớp nên mẫu quá ít để chia 4","en":"Unreasonable, because 4 classes is too small a sample to divide by 4","loi":{"vi":"Với số liệu thật (như sĩ số), 4 lớp vẫn tính trung bình bình thường. Hãy xét bản chất của dữ liệu số phòng.","en":"For real quantities like class sizes, 4 classes can be averaged fine. Consider what room numbers represent."}}],
          {"vi":"Số phòng 101, 102, 205, 208 chỉ là mã định danh (dữ liệu định tính), không phải số đo hay số đếm nên cộng lại chia trung bình là vô nghĩa.","en":"Room numbers 101, 102, 205, 208 are qualitative identifiers, not measurements or counts, so averaging them is meaningless."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Số phòng","en":"Room"}],"hang":[["7A","101"],["7B","102"],["7C","205"],["7D","208"]],"alt":{"vi":"Bảng số phòng bốn lớp: 7A phòng 101, 7B phòng 102, 7C phòng 205, 7D phòng 208.","en":"Table of room numbers: 7A room 101, 7B room 102, 7C room 205, 7D room 208."}}),
        q("data-kind-tt8", "m7-data", 1,
          {"vi":"Để khảo sát mức độ hài lòng về căn tin của cả trường (gồm 4 khối 6, 7, 8, 9), cách chọn mẫu nào sau đây bảo đảm tính đại diện nhất?","en":"To survey cafeteria satisfaction across a whole school (Grades 6–9), which sampling method is most representative?"},
          {"vi":"Chọn ngẫu nhiên 10 học sinh ở mỗi lớp thuộc cả bốn khối","en":"Randomly pick 10 students per class across all four grades"},
          [{"vi":"Hỏi toàn bộ 40 học sinh đang xếp hàng mua đồ ở căn tin","en":"Ask all 40 students currently waiting in line at the cafeteria","loi":{"vi":"Những bạn đang xếp hàng thường đã thích căn tin sẵn, bỏ sót những bạn không ăn ở đó.","en":"Students in line already use the cafeteria, missing those who avoid it."}},
            {"vi":"Hỏi toàn bộ 80 học sinh của hai lớp 9A và 9B","en":"Ask all 80 students in classes 9A and 9B","loi":{"vi":"Chỉ hỏi khối 9 sẽ bỏ qua ý kiến của học sinh các khối 6, 7 và 8.","en":"Surveying only Grade 9 leaves out Grades 6, 7, and 8."}},
            {"vi":"Chỉ hỏi 30 bạn xung phong giơ tay muốn góp ý về căn tin","en":"Ask only 30 students who volunteer to give cafeteria feedback","loi":{"vi":"Người tự nguyện góp ý thường có ý kiến rất mạnh về một phía nên mẫu dễ bị thiên lệch.","en":"Volunteers often hold unusually strong views, biasing the sample."}}],
          {"vi":"Muốn mẫu đại diện cho toàn trường, cần chọn ngẫu nhiên học sinh từ tất cả các lớp ở cả bốn khối, không thiên lệch về một nhóm nhỏ.","en":"A representative school-wide sample requires random selection across all classes in all four grades."}),
        q("data-pie-tt7", "m7-data", 1,
          {"vi":"Biểu đồ quạt tròn ghi cơ cấu sách của thư viện trường (tổng 500 quyển). Kiên nói góc ở tâm của phần Truyện tranh đúng bằng 90°. Kiên nói đúng hay sai?","en":"The pie chart shows the library's 500 books. Kien says the central angle for Comics is exactly 90°. Is Kien right or wrong?"},
          {"vi":"Đúng, vì 25% là một phần tư hình tròn nên góc ở tâm là 90°","en":"Right, because 25% is a quarter of a circle, giving 90°"},
          [{"vi":"Sai, vì góc ở tâm phải bằng đúng 25° theo số phần trăm","en":"Wrong, because the central angle must equal 25° to match 25%","loi":{"vi":"Cả hình tròn là 360° ứng với 100%, không phải 100°. Hãy tính 25% của 360°.","en":"A full circle is 360° for 100%, not 100°. Find 25% of 360°."}},
            {"vi":"Sai, vì phải nhân 25% với 500 quyển để ra góc 125°","en":"Wrong, because 25% times 500 books gives an angle of 125°","loi":{"vi":"25% của 500 cho ra 125 quyển sách, không phải số đo góc ở tâm tính bằng độ.","en":"25% of 500 gives 125 books, not a central angle in degrees."}},
            {"vi":"Đúng, vì thư viện có 500 quyển lớn hơn 360°","en":"Right, because 500 books is greater than 360°","loi":{"vi":"Góc ở tâm chỉ phụ thuộc vào tỉ lệ phần trăm trên 360°, không phụ thuộc tổng 500 quyển.","en":"The central angle depends only on the percentage of 360°, not on the total of 500 books."}}],
          {"vi":"Truyện tranh chiếm 25% tổng số sách nên góc ở tâm là 25 · 3,6° = 90° (đúng một góc vuông). Kiên nói đúng.","en":"Comics take 25% of the books, so the central angle is 25 · 3.6° = 90°. Kien is right."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Văn học","en":"Literature"}},{"so":35,"nhan":{"vi":"Khoa học","en":"Science"}},{"so":25,"nhan":{"vi":"Truyện tranh","en":"Comics"}}],"alt":{"vi":"Biểu đồ hình quạt tròn: Văn học 40%, Khoa học 35%, Truyện tranh 25%.","en":"Pie chart: Literature 40%, Science 35%, Comics 25%."}}),
        q("data-pie-tt8", "m7-data", 3,
          {"vi":"Biểu đồ quạt tròn ghi tỉ lệ ba loại cây trồng ở một trang trại, nhưng không ghi tổng số cây. Từ biểu đồ này, ta chắc chắn tính được điều nào sau đây?","en":"The pie chart shows the shares of three crops on a farm, without giving the total count. What can you still determine for sure?"},
          {"vi":"Tỉ số giữa số cây Cam và số cây Bưởi là 50 : 30","en":"The ratio of Orange trees to Pomelo trees is 50 : 30"},
          [{"vi":"Số cây Cam trong trang trại đúng bằng 50 cây","en":"There are exactly 50 Orange trees on the farm","loi":{"vi":"50% là tỉ lệ phần trăm chứ không phải 50 cây. Không có tổng số cây thì chưa ra số cây cụ thể.","en":"50% is a percentage, not 50 trees. Without the total count, you cannot find the exact number."}},
            {"vi":"Số cây Bưởi nhiều hơn số cây Xoài đúng 10 cây","en":"There are exactly 10 more Pomelo trees than Mango trees","loi":{"vi":"Hiệu 30% − 20% = 10% là hiệu tỉ lệ phần trăm, không phải chênh lệch 10 cây.","en":"30% − 20% = 10% is a percentage difference, not 10 trees."}},
            {"vi":"Tổng số cây trong toàn trang trại là 100 cây","en":"The farm has exactly 100 trees in total","loi":{"vi":"Tổng các phần trăm luôn là 100% dù trang trại có 100, 200 hay 1 000 cây.","en":"Percentages always sum to 100% regardless of whether there are 100, 200, or 1 000 trees."}}],
          {"vi":"Không biết tổng số cây thì không tính được số lượng cụ thể, nhưng vẫn biết chính xác tỉ số giữa hai loại cây chính bằng tỉ số hai phần trăm: 50 : 30 = 5 : 3.","en":"Without the total, exact counts are unknown, but the ratio between any two groups still equals their percentage ratio: 50 : 30 = 5 : 3."},
          {"loai":"quat","phan":[{"so":50,"nhan":{"vi":"Cam","en":"Orange"}},{"so":30,"nhan":{"vi":"Bưởi","en":"Pomelo"}},{"so":20,"nhan":{"vi":"Xoài","en":"Mango"}}],"alt":{"vi":"Biểu đồ hình quạt tròn tỉ lệ cây: Cam 50%, Bưởi 30%, Xoài 20%.","en":"Pie chart of tree shares: Orange 50%, Pomelo 30%, Mango 20%."}}),
        q("data-line-tt7", "m7-data", 0,
          {"vi":"Biểu đồ ghi số khách gửi xe ở một bãi xe theo giờ. Thấy đoạn nối 9h và 10h đi qua mức 50 xe ở giữa, một bạn ghi lúc 9h30 có đúng 50 xe. Kết luận đó có hợp lí không?","en":"The graph records parked bikes by hour. Seeing the line between 9h and 10h pass 50 at the midpoint, a student writes 50 bikes at 9:30. Is that reasonable?"},
          {"vi":"Không hợp lí, vì chỉ đo ở giờ chẵn; đoạn nối tả xu thế","en":"Unreasonable, because data is only at whole hours, not 9:30"},
          [{"vi":"Hợp lí, vì 50 đúng bằng trung bình cộng của 40 và 60","en":"Reasonable, because 50 is the exact average of 40 and 60","loi":{"vi":"Số trung bình cộng chỉ là giá trị trên đoạn thẳng nối hai điểm, không có nghĩa thực tế lúc 9h30 đo được đúng số đó.","en":"The midpoint value lies on the drawn segment, not from an actual 9:30 measurement."}},
            {"vi":"Hợp lí, vì mọi điểm trên đoạn nối đều là số đo thật","en":"Reasonable, because every point on a line graph segment is a real measurement","loi":{"vi":"Hãy nhớ lại ý nghĩa của các đoạn thẳng nối hai điểm liên tiếp trên biểu đồ đoạn thẳng.","en":"Recall what the connecting segments between data points represent on a line graph."}},
            {"vi":"Không hợp lí, vì số xe lúc 9h30 phải bằng 40 xe như lúc 9h","en":"Unreasonable, because the count at 9:30 must stay at 40 bikes like 9h","loi":{"vi":"Ta không có số đo lúc 9h30 nên cũng không khẳng định được nó bằng 40 xe.","en":"Without a 9:30 reading, we cannot claim it stayed at 40 either."}}],
          {"vi":"Biểu đồ chỉ ghi số liệu tại các mốc 7h, 8h, 9h, 10h; đoạn thẳng nối hai mốc chỉ cho thấy xu thế tăng hay giảm chứ không phải số đo thực ở 9h30.","en":"The chart only has readings at 7h, 8h, 9h, and 10h; the connecting segment shows the trend, not an actual 9:30 count."},
          {"loai":"gap","donVi":{"vi":"xe","en":"bikes"},"vach":10,"diem":[{"so":20,"nhan":{"vi":"7h","en":"7h"}},{"so":40,"nhan":{"vi":"8h","en":"8h"}},{"so":40,"nhan":{"vi":"9h","en":"9h"}},{"so":60,"nhan":{"vi":"10h","en":"10h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số xe: 7h là 20 xe, 8h là 40 xe, 9h là 40 xe, 10h là 60 xe.","en":"Line graph of bikes: 7h is 20, 8h is 40, 9h is 40, 10h is 60."}}),
        q("data-line-tt8", "m7-data", 2,
          {"vi":"Biểu đồ số khách của một quán có trục đứng bắt đầu từ 90 chứ không phải 0. Đoạn từ 92 lên 98 khách trông rất dốc. Muốn biết lượng khách tăng nhiều hay ít, nên làm gì?","en":"A café graph has a vertical axis that starts at 90, not 0. The segment from 92 to 98 customers looks very steep. To know if the rise is large or small, what should you do?"},
          {"vi":"Đọc số ở hai đầu đoạn rồi so phần tăng với 92","en":"Read the numbers at both ends and compare the rise with 92"},
          [{"vi":"Nhìn độ dốc, càng dốc thì tăng càng nhiều","en":"Look at the slope: the steeper it is, the bigger the rise","loi":{"vi":"Vẽ lại đoạn này với trục đứng bắt đầu từ 0 rồi so hai hình.","en":"Draw this segment again with an axis that starts at 0, then compare the two pictures."}},
            {"vi":"Đo chiều dài đoạn thẳng bằng thước kẻ","en":"Measure the length of the segment with a ruler","loi":{"vi":"Kéo giãn hình vẽ thì đoạn thẳng dài ra. Số khách có thay đổi theo không?","en":"Stretch the picture and the segment gets longer. Does the number of customers change?"}},
            {"vi":"Chỉ đọc số ở điểm cao nhất rồi kết luận","en":"Read only the number at the highest point and conclude","loi":{"vi":"Một số có cho biết mức tăng không? Tăng là so với lúc nào?","en":"Can one number show a rise? A rise compared with when?"}}],
          {"vi":"Số khách tăng 98 − 92 = 6 người, so với 92 là khá ít. Trục đứng không bắt đầu từ 0 làm đoạn thẳng trông dốc hơn thật.","en":"The number rises by 98 − 92 = 6 customers, which is small next to 92. An axis that does not start at 0 makes the segment look steeper than it should."})
      ]
    },
    {
      id: "toan7-ul-phep-tinh-da-thuc", title: {"vi":"Toán 7 · Ước lượng, thử lại: thứ tự phép tính và phép tính đa thức","en":"Maths 7 · Estimate and check: order of operations and working with polynomials"}, goal: GOAL,
      levels: [
        lv("ot-order", "Thứ tự thực hiện các phép tính", "The order of operations"),
        lv("ot-move", "Quy tắc chuyển vế khi tìm x", "The transposing rule when solving for x"),
        lv("pop-addsub", "Cộng, trừ đa thức", "Adding and subtracting polynomials"),
        lv("pop-mul", "Nhân đa thức", "Multiplying polynomials"),
        lv("pop-check", "Cách thử lại kết quả bằng một số cụ thể", "Checking a result by putting in a number"),
        lv("pdiv-mono", "Chia cho đơn thức", "Dividing by a monomial"),
        lv("pdiv-long", "Chia đa thức một biến", "Dividing polynomials in one variable")
      ],
      questions: [
        q("ot-order-tt7", "m7-order-transpose", 2,
          {"vi":"Khi tính 48 : 6 · 2 − 3², một bạn ra kết quả −5. Không cần bấm máy, dấu hiệu nào cho thấy −5 không hợp lí?","en":"When evaluating 48 ÷ 6 · 2 − 3², a student gets −5. Without a calculator, what shows −5 is unreasonable?"},
          {"vi":"Từ trái sang phải được 16, lớn hơn 3² = 9 nên phải dương","en":"Left to right gives 16, over 3² = 9, so it is positive"},
          [{"vi":"Tính 48 : 6 · 2 − 3 = 13 rồi bình phương nên phải dương","en":"Find 48 ÷ 6 · 2 − 3 = 13, then square it, so it is positive","loi":{"vi":"Số mũ 2 đặt trên số nào? Viết 3² thành một tích rồi tính lại.","en":"Which number does the exponent 2 belong to? Write 3² as a product and work again."}},
            {"vi":"Biểu thức toàn số tự nhiên nên hiệu của chúng không bao giờ ra số âm","en":"An expression with whole numbers can never produce a negative answer","loi":{"vi":"Trừ số lớn hơn vẫn ra số âm được, ví dụ 4 − 9 = −5. Vấn đề là kiểm tra phần đứng trước dấu trừ bằng mấy.","en":"Subtracting a larger number can give a negative result. Check the value before the minus sign."}},
            {"vi":"Gom 6 · 2 = 12 rồi 48 : 12 − 9 = −5 nên đúng","en":"Because 6 · 2 = 12 and 48 ÷ 12 = 4, minus 9 gives −5, so it is reasonable","loi":{"vi":"Phép chia và phép nhân ngang bậc nhau phải tính từ trái sang phải, không gom 6 · 2 trước.","en":"Division and multiplication have equal priority and run left to right; do not group 6 · 2 first."}}],
          {"vi":"Phép chia và nhân tính từ trái sang phải: 48 : 6 · 2 = 8 · 2 = 16. Vì 16 lớn hơn 3² = 9 nên 16 − 9 = 7 (số dương), không thể là −5.","en":"Working left to right, 48 ÷ 6 · 2 = 8 · 2 = 16. Since 16 exceeds 3² = 9, 16 − 9 = 7 (positive), not −5."}),
        q("ot-order-tt8", "m7-order-transpose", 0,
          {"vi":"Để tính đúng giá trị biểu thức 25 − 4 · (1,5 + 2²) : 11, phép tính nào phải thực hiện đầu tiên?","en":"To evaluate 25 − 4 · (1.5 + 2²) ÷ 11 correctly, which operation must be done first?"},
          {"vi":"Tính luỹ thừa 2² ở trong ngoặc trước","en":"Evaluate the power 2² inside the brackets first"},
          [{"vi":"Tính phép trừ 25 − 4 ở đầu biểu thức trước","en":"Subtract 25 − 4 at the start of the expression first","loi":{"vi":"Phép trừ có thứ tự thấp hơn phép nhân, ngoặc và luỹ thừa nên thực hiện sau cùng.","en":"Subtraction has lower priority than brackets, powers, and multiplication, so do it last."}},
            {"vi":"Cộng 1,5 + 2 trong ngoặc trước rồi mới bình phương","en":"Add 1.5 + 2 inside the brackets first, then square","loi":{"vi":"Số mũ 2 chỉ đặt trên số 2, không đặt trên cả tổng (1,5 + 2). Hãy xem lại thứ tự luỹ thừa và cộng.","en":"The exponent 2 applies only to 2, not to the sum (1.5 + 2). Check power vs. addition order."}},
            {"vi":"Nhân 4 với 1,5 trước rồi cộng thêm 2² sau","en":"Multiply 4 by 1.5 first, then add 2² afterward","loi":{"vi":"Số 4 đang nhân với cả biểu thức trong ngoặc, không chỉ nhân riêng với 1,5.","en":"The 4 multiplies the entire bracketed sum, not just 1.5."}}],
          {"vi":"Ưu tiên tính trong ngoặc trước; bên trong ngoặc (1,5 + 2²), phép luỹ thừa 2² = 4 phải làm trước phép cộng.","en":"Work inside brackets first; inside (1.5 + 2²), compute the power 2² = 4 before adding."}),
        q("ot-move-tt7", "m7-order-transpose", 3,
          {"vi":"Để tìm x từ 2x − 9 = 15, Khôi làm theo sơ đồ rồi nói x = 3 là đúng. Khôi nói đúng hay sai?","en":"To solve 2x − 9 = 15, Khoi follows this flow and says x = 3 is right. Is Khoi right or wrong?"},
          {"vi":"Sai, vì thay x = 3 được 6 − 9 = −3, khác 15","en":"Wrong, because x = 3 gives 6 − 9 = −3, not 15"},
          [{"vi":"Đúng, vì chuyển 9 sang phải lấy 15 − 9 rồi chia 2","en":"Right, because moving 9 to the right gives 15 − 9 = 6, then divide by 2","loi":{"vi":"Hãy thử thay chính số x = 3 vào vế trái 2x − 9 xem kết quả có ra 15 không.","en":"Try substituting x = 3 straight back into 2x − 9 to see if it equals 15."}},
            {"vi":"Đúng, vì 2 · 3 + 9 = 15 khớp với số ở vế phải","en":"Right, because 2 · 3 + 9 = 15 matches the right-hand side","loi":{"vi":"Đề bài là 2x − 9 chứ không phải 2x + 9. Hãy thay x = 3 vào đúng biểu thức ban đầu.","en":"The equation has 2x − 9, not 2x + 9. Substitute x = 3 into the exact original left side."}},
            {"vi":"Sai, vì phải lấy 15 − 9 = 6 rồi trừ 2 ra x = 4","en":"Wrong, because 15 − 9 = 6, minus 2, gives x = 4","loi":{"vi":"Thay x = 4 vào 2x − 9 xem được bao nhiêu.","en":"Put x = 4 into 2x − 9. What do you get?"}}],
          {"vi":"Thử lại x = 3 vào 2x − 9 được 6 − 9 = −3, không bằng 15 (khi chuyển −9 sang phải phải đổi dấu thành +9, được 2x = 24, x = 12). Khôi nói sai.","en":"Checking x = 3 in 2x − 9 gives −3, not 15 (moving −9 gives +9, so 2x = 24 and x = 12). Khoi is wrong."},
          {"loai":"day","o":[{"vi":"1. 2x − 9 = 15","en":"1. 2x − 9 = 15"},{"vi":"2. 2x = 15 − 9","en":"2. 2x = 15 − 9"},{"vi":"3. Tìm được x = 3","en":"3. Get x = 3"}],"alt":{"vi":"Sơ đồ 3 ô: 2x − 9 = 15, 2x = 15 − 9, Tìm được x = 3.","en":"3-box flow: 2x − 9 = 15, 2x = 15 − 9, Get x = 3."}}),
        q("ot-move-tt8", "m7-order-transpose", 1,
          {"vi":"Để tìm x từ đẳng thức 3/5 − x = 7/10 mà tránh nhầm dấu của x, bước chuyển vế nào đúng và gọn nhất?","en":"To solve 3/5 − x = 7/10 while avoiding sign errors on x, which transposition step is right and cleanest?"},
          {"vi":"Chuyển −x sang phải thành +x và 7/10 sang trái thành −7/10","en":"Move −x to the right as +x and 7/10 to the left as −7/10"},
          [{"vi":"Chuyển 3/5 sang phải giữ nguyên dấu để được x = 7/10 + 3/5","en":"Move 3/5 to the right with a plus sign to get x = 7/10 + 3/5","loi":{"vi":"Cách này vừa quên đổi dấu 3/5 vừa bỏ mất dấu trừ đứng trước x.","en":"This forgets both to flip the sign of 3/5 and to keep the minus sign before x."}},
            {"vi":"Bỏ dấu trừ trước x rồi chuyển 3/5 sang phải thành −3/5","en":"Drop the minus before x and move 3/5 to the right as −3/5","loi":{"vi":"Khi chuyển 3/5 sang phải, vế trái vẫn còn −x chứ không tự thành +x.","en":"After moving 3/5 to the right, −x remains on the left, not +x."}},
            {"vi":"Chuyển cả −x và 3/5 sang phải nhưng giữ nguyên dấu của cả hai","en":"Move both −x and 3/5 to the right without changing either sign","loi":{"vi":"Mỗi hạng tử khi chuyển từ vế này sang vế kia đều phải đổi dấu (cộng thành trừ, trừ thành cộng).","en":"Every term moved across the equals sign must flip its sign."}}],
          {"vi":"Đổi vế và đổi dấu cùng lúc: 3/5 − 7/10 = x, giúp x đứng riêng mang dấu cộng ngay lập tức (x = −1/10).","en":"Transposing both with sign flips gives 3/5 − 7/10 = x, isolating +x immediately (x = −1/10)."}),
        q("pop-addsub-tt7", "m7-polynomial-operations", 1,
          {"vi":"Để tính hiệu (4x² − 3x + 2) − (2x² − 5x + 6), một bạn làm theo sơ đồ. Cách thử nhanh nào bác bỏ ngay kết quả cuối?","en":"To compute (4x² − 3x + 2) − (2x² − 5x + 6), a student follows this flow. Which quick check disproves the final result?"},
          {"vi":"Thay x = 1 vào đề được 0, còn kết quả ra −10","en":"At x = 1 the prompt gives 0, while the result gives −10"},
          [{"vi":"Thay x = 0 vào đề được −4, và thay vào kết quả cũng ra −4","en":"Substituting x = 0 gives −4 in both the prompt and the result","loi":{"vi":"Hai vế cùng ra −4 tại x = 0 chưa chứng tỏ kết quả đúng, vì các hạng tử chứa x đều biến mất. Hãy thử x = 1.","en":"Matching at x = 0 does not prove it right because all x-terms vanish. Try x = 1."}},
            {"vi":"Thấy bậc của kết quả vẫn là 2 nên phép trừ chắc chắn đã đúng","en":"Seeing degree 2 in the result proves the subtraction is right","loi":{"vi":"Đúng bậc chỉ kiểm tra được hạng tử bậc cao nhất, không phát hiện sai ở hạng tử bậc 1. Hãy thay một số cho x.","en":"Matching degree only checks the leading term, not the linear term. Test with a number for x."}},
            {"vi":"Thay x = 1 vào đề được 6, còn thay vào kết quả lại ra −4","en":"Substituting x = 1 gives 6 in the prompt, but −4 in the result","loi":{"vi":"Hãy tính lại giá trị của từng ngoặc tại x = 1 trước khi lấy hiệu hai số.","en":"Recalculate each bracket at x = 1 before taking their difference."}}],
          {"vi":"Tại x = 1, đề bài bằng (4 − 3 + 2) − (2 − 5 + 6) = 3 − 3 = 0, còn kết quả 2x² − 8x − 4 bằng 2 − 8 − 4 = −10, nên kết quả sai.","en":"At x = 1, the prompt equals (4 − 3 + 2) − (2 − 5 + 6) = 0, while 2x² − 8x − 4 equals −10, so the result is wrong."},
          {"loai":"day","o":[{"vi":"1. Giữ đa thức thứ nhất","en":"1. Keep the first polynomial"},{"vi":"2. Viết −2x² − 5x − 6","en":"2. Write −2x² − 5x − 6"},{"vi":"3. Ra 2x² − 8x − 4","en":"3. Get 2x² − 8x − 4"}],"alt":{"vi":"Sơ đồ 3 ô: Giữ đa thức thứ nhất, Viết −2x² − 5x − 6, Ra 2x² − 8x − 4.","en":"3-box flow: Keep the first polynomial, Write −2x² − 5x − 6, Get 2x² − 8x − 4."}}),
        q("pop-addsub-tt8", "m7-polynomial-operations", 3,
          {"vi":"Một mảnh vườn hình tam giác có chu vi là 6x + 14 (m), hai cạnh đầu dài x + 3 (m) và 2x + 5 (m). Biểu thức nào tính độ dài cạnh thứ ba?","en":"A triangular garden has perimeter 6x + 14 (m), with two sides x + 3 (m) and 2x + 5 (m). Which expression gives the third side?"},
          {"vi":"(6x + 14) − (x + 3) − (2x + 5)","en":"(6x + 14) − (x + 3) − (2x + 5)"},
          [{"vi":"6x + 14 − x + 3 − 2x + 5","en":"6x + 14 − x + 3 − 2x + 5","loi":{"vi":"Khi trừ cả một đa thức mà không đặt ngoặc, các số hạng sau chưa được đổi dấu. Hãy thử với x = 1.","en":"Subtracting a polynomial without brackets leaves the later terms with the wrong sign. Test with x = 1."}},
            {"vi":"(6x + 14) + (x + 3) + (2x + 5)","en":"(6x + 14) + (x + 3) + (2x + 5)","loi":{"vi":"Cách này cộng chu vi với hai cạnh đã biết thay vì lấy chu vi trừ đi chúng.","en":"This adds the two known sides to the perimeter instead of subtracting them."}},
            {"vi":"(x + 3) + (2x + 5) − (6x + 14)","en":"(x + 3) + (2x + 5) − (6x + 14)","loi":{"vi":"Tổng hai cạnh luôn bé hơn chu vi, nên lấy tổng hai cạnh trừ chu vi sẽ ra số âm.","en":"Two sides sum to less than the perimeter, so subtracting the perimeter gives a negative length."}}],
          {"vi":"Cạnh thứ ba bằng chu vi trừ lần lượt hai cạnh kia, có ngoặc bao quanh từng đa thức bị trừ: (6x + 14) − (x + 3) − (2x + 5).","en":"The third side equals the perimeter minus both given sides in brackets: (6x + 14) − (x + 3) − (2x + 5)."}),
        q("pop-mul-tt7", "m7-polynomial-operations", 0,
          {"vi":"Khi nhân (3x − 2)(x + 5), Phong làm theo sơ đồ rồi nói kết quả 3x² − 10 là đúng. Phong nói đúng hay sai?","en":"To multiply (3x − 2)(x + 5), Phong follows this flow and says 3x² − 10 is right. Is Phong right or wrong?"},
          {"vi":"Sai, vì thay x = 1 vào đề được 6 còn 3x² − 10 ra −7","en":"Wrong, because at x = 1 the prompt gives 6 while 3x² − 10 gives −7"},
          [{"vi":"Đúng, vì đã nhân hai hạng tử đầu và hai hạng tử cuối","en":"Right, because the first terms and last terms were each multiplied","loi":{"vi":"Hãy thử thay x = 1 vào cả hai biểu thức (3x − 2)(x + 5) và 3x² − 10 xem có bằng nhau không.","en":"Try substituting x = 1 into both (3x − 2)(x + 5) and 3x² − 10 to see if they match."}},
            {"vi":"Đúng, vì bậc của tích là 2 và hệ số tự do là −10 đều khớp","en":"Right, because degree 2 and constant term −10 both match","loi":{"vi":"Khớp bậc và hệ số tự do chưa bảo đảm phần chứa x ở giữa đã đủ. Hãy thử thay x = 1.","en":"Matching degree and constant term does not guarantee the middle x-term is right. Test with x = 1."}},
            {"vi":"Sai, vì hệ số tự do phải là −2 + 5 = 3 thay vì −10","en":"Wrong, because the constant term should be −2 + 5 = 3 instead of −10","loi":{"vi":"Khi nhân hai đa thức, hai hệ số tự do được nhân với nhau chứ không cộng. Hãy thử x = 0.","en":"Constant terms are multiplied, not added. Check by setting x = 0."}}],
          {"vi":"Thay x = 1: (3 − 2)(1 + 5) = 6, còn 3 · 1² − 10 = −7. Phong đã bỏ sót hai tích chéo 3x · 5 và (−2) · x. Phong nói sai.","en":"At x = 1, (3 − 2)(1 + 5) = 6 while 3 · 1² − 10 = −7. Phong missed the cross terms 3x · 5 and (−2) · x. Phong is wrong."},
          {"loai":"day","o":[{"vi":"1. Nhân 3x với x được 3x²","en":"1. 3x times x gives 3x²"},{"vi":"2. Nhân −2 với 5 được −10","en":"2. −2 times 5 gives −10"},{"vi":"3. Cộng lại ra 3x² − 10","en":"3. Add to get 3x² − 10"}],"alt":{"vi":"Sơ đồ 3 ô: Nhân 3x với x được 3x², Nhân −2 với 5 được −10, Cộng lại ra 3x² − 10.","en":"3-box flow: 3x times x gives 3x², −2 times 5 gives −10, Add to get 3x² − 10."}}),
        q("pop-mul-tt8", "m7-polynomial-operations", 2,
          {"vi":"Một tấm bìa chữ nhật dài (2x + 7) cm, rộng (x − 2) cm (x lớn hơn 2). Cách triển khai diện tích nào đúng trước khi thu gọn?","en":"A rectangular board is (2x + 7) cm long and (x − 2) cm wide (x over 2). Which area expansion is right before simplifying?"},
          {"vi":"2x · x − 2x · 2 + 7 · x − 7 · 2","en":"2x · x − 2x · 2 + 7 · x − 7 · 2"},
          [{"vi":"2x · x + 2x · 2 + 7 · x + 7 · 2","en":"2x · x + 2x · 2 + 7 · x + 7 · 2","loi":{"vi":"Cách này bỏ quên dấu trừ trước số 2 ở thừa số (x − 2). Hãy thử với x = 3.","en":"This drops the minus sign before 2 in (x − 2). Test with x = 3."}},
            {"vi":"2x · x − 7 · 2","en":"2x · x − 7 · 2","loi":{"vi":"Mỗi hạng tử của đa thức thứ nhất phải nhân với mọi hạng tử của đa thức thứ hai, nên cần đủ bốn tích.","en":"Each term of the first polynomial must multiply every term of the second, giving four products."}},
            {"vi":"2x · (x − 2) + 7","en":"2x · (x − 2) + 7","loi":{"vi":"Số 7 cũng phải nhân với cả đa thức (x − 2), không chỉ cộng thêm 7.","en":"The 7 must also multiply the entire (x − 2), not just be added."}}],
          {"vi":"Lấy từng hạng tử của (2x + 7) nhân với từng hạng tử của (x − 2) kèm đúng dấu: 2x · x − 2x · 2 + 7 · x − 7 · 2.","en":"Multiply each term of (2x + 7) by each term of (x − 2) with signs: 2x · x − 2x · 2 + 7 · x − 7 · 2."}),
        q("pop-check-tt7", "m7-polynomial-operations", 2,
          {"vi":"Không cần nhân hết, dấu hiệu nhanh nào bác bỏ ngay kết quả 2x³ + 7x² − 11x + 9 cho tích (2x² − 3x + 4)(x + 5)?","en":"Without fully expanding, which quick sign disproves 2x³ + 7x² − 11x + 9 as the product of (2x² − 3x + 4)(x + 5)?"},
          {"vi":"Hệ số tự do phải là 4 · 5 = 20, không phải 9","en":"The constant term must be 4 · 5 = 20, not 9"},
          [{"vi":"Bậc của tích phải là 2 · 1 = 2, không thể có 2x³","en":"The product degree must be 2 · 1 = 2, so 2x³ is impossible","loi":{"vi":"Khi nhân x² với x, số mũ được cộng lại chứ không nhân. Hãy kiểm tra bậc của x² · x.","en":"When multiplying x² by x, exponents add rather than multiply. Check the degree of x² · x."}},
            {"vi":"Hệ số của x³ phải là 2 + 1 = 3, không thể là 2","en":"The x³ coefficient must be 2 + 1 = 3, not 2","loi":{"vi":"Hệ số của 2x² · x là tích 2 · 1, không phải tổng 2 + 1.","en":"The coefficient of 2x² · x is the product 2 · 1, not the sum 2 + 1."}},
            {"vi":"Tích của đa thức có dấu trừ không thể có hệ số tự do dương","en":"A product with a minus sign cannot have a positive constant term","loi":{"vi":"Thử nhân (x − 1)(x − 2) rồi xem hệ số tự do mang dấu gì.","en":"Multiply (x − 1)(x − 2) and see the sign of the constant term."}}],
          {"vi":"Thay x = 0 vào tích (2x² − 3x + 4)(x + 5) được 4 · 5 = 20, nên hệ số tự do của kết quả không thể là 9 (4 + 5).","en":"Setting x = 0 gives 4 · 5 = 20, so the constant term cannot be 9 (which comes from adding 4 + 5)."}),
        q("pop-check-tt8", "m7-polynomial-operations", 0,
          {"vi":"Để kiểm tra phép nhân (x + 2)(x − 5) = x² − 10, bảng ghi giá trị hai vế tại vài số x. Vì sao chỉ thay x = 0 là chưa đủ tin kết quả đúng?","en":"To check (x + 2)(x − 5) = x² − 10, the table lists both sides at several x values. Why is testing only x = 0 not enough?"},
          {"vi":"Tại x = 0 mọi hạng tử chứa x thành 0 nên dễ sót lỗi","en":"At x = 0 all x-terms vanish, hiding errors in them"},
          [{"vi":"Vì không bao giờ được phép thay x = 0 vào đa thức một biến","en":"Because substituting x = 0 into a polynomial is never allowed","loi":{"vi":"Thay x = 0 vẫn hợp lệ để kiểm tra nhanh hệ số tự do, chỉ là chưa đủ để kiểm tra toàn bộ đa thức.","en":"x = 0 is valid for checking the constant term; it just cannot check the remaining terms."}},
            {"vi":"Vì kết quả tại x = 0 âm nên không so sánh được","en":"Because the value at x = 0 is negative so the two sides cannot be compared","loi":{"vi":"Số âm vẫn so sánh bình thường; vấn đề nằm ở chỗ các hạng tử chứa x không tham gia khi x = 0.","en":"Negative numbers compare just fine; the issue is what happens to terms with x when x = 0."}},
            {"vi":"Vì chỉ khi thay x lớn hơn 10 mới phát hiện được đa thức sai","en":"Because only values of x over 10 can reveal a wrong polynomial","loi":{"vi":"Hãy nhìn các dòng khác trong bảng xem những số nhỏ như 1 hay 2 có phát hiện ra sai ngay không.","en":"Check the other rows in the table to see if small numbers like 1 or 2 already catch the error."}}],
          {"vi":"Khi x = 0, mọi hạng tử chứa x đều bằng 0 nên chỉ kiểm tra được hệ số tự do (−10). Thay thêm x = 1 hoặc x = 2 lập tức thấy hai vế khác nhau.","en":"At x = 0, every x-term vanishes, checking only the constant term (−10). Testing x = 1 or x = 2 immediately exposes the mismatch."},
          {"loai":"bang","cot":[{"vi":"x","en":"x"},{"vi":"Đề bài","en":"Prompt"},{"vi":"Kết quả","en":"Result"}],"hang":[["0","−10","−10"],["1","−12","−9"],["2","−12","−6"]],"alt":{"vi":"Bảng so sánh hai vế: x = 0 cùng ra −10; x = 1 ra −12 và −9; x = 2 ra −12 và −6.","en":"Comparison table: x = 0 gives −10 and −10; x = 1 gives −12 and −9; x = 2 gives −12 and −6."}}),
        q("pdiv-mono-tt7", "m7-polynomial-division", 3,
          {"vi":"Khi chia (14x⁴ − 21x³ + 7x²) : 7x², một bạn viết thương là 2x² − 3x. Không cần chia lại từng bước, cách kiểm tra nào cho thấy thương này sai?","en":"For (14x⁴ − 21x³ + 7x²) ÷ 7x², a student writes quotient 2x² − 3x. Without re-dividing, what shows this quotient is wrong?"},
          {"vi":"Nhân 7x² · (2x² − 3x) chỉ ra 14x⁴ − 21x³, thiếu + 7x²","en":"7x² · (2x² − 3x) gives 14x⁴ − 21x³, missing + 7x²"},
          [{"vi":"Thương phải có bậc 4 − 2 = 2, còn đa thức này thì không","en":"The quotient must have degree 4 − 2 = 2, but this one does not","loi":{"vi":"Hãy tìm bậc của 2x² − 3x rồi so với 4 − 2.","en":"Find the degree of 2x² − 3x and compare it with 4 − 2."}},
            {"vi":"Số mũ đầu đúng là 2, nhưng 14 : 7 phải ra 7","en":"The leading exponent is 2, but 14 ÷ 7 should be 7","loi":{"vi":"Hãy kiểm tra lại 14 : 7 bằng mấy trước khi kết luận chỗ sai.","en":"Recheck what 14 ÷ 7 equals before deciding where the error is."}},
            {"vi":"Vì 7x² chia 7x² bằng 0 nên thương 2x² − 3x thực ra là đúng","en":"Because 7x² ÷ 7x² equals 0, so 2x² − 3x is actually right","loi":{"vi":"Một số khác 0 chia cho chính nó bằng 1, không bằng 0. Hãy thử với x = 1.","en":"Any nonzero quantity divided by itself equals 1, not 0. Test with x = 1."}}],
          {"vi":"Nhân lại thương với số chia: 7x² · (2x² − 3x) = 14x⁴ − 21x³, thiếu hạng tử + 7x² (do quên 7x² : 7x² = 1).","en":"Multiplying back gives 7x² · (2x² − 3x) = 14x⁴ − 21x³, missing + 7x² (since 7x² ÷ 7x² = 1)."}),
        q("pdiv-mono-tt8", "m7-polynomial-division", 1,
          {"vi":"Sau khi chia (15x⁵ − 10x³) : (−5x²) và ra đa thức Q(x), phép thử ngược nào kiểm tra chắc chắn Q(x) đúng?","en":"After computing (15x⁵ − 10x³) ÷ (−5x²) to get Q(x), which reverse check confirms Q(x) is right?"},
          {"vi":"Nhân Q(x) với −5x² xem có ra lại 15x⁵ − 10x³ không","en":"Multiply Q(x) by −5x² and check if it equals 15x⁵ − 10x³"},
          [{"vi":"Chia Q(x) cho −5x² xem có ra lại 15x⁵ − 10x³ không","en":"Divide Q(x) by −5x² to see if it returns 15x⁵ − 10x³","loi":{"vi":"Phép ngược của phép chia là phép nhân, không phải chia thêm lần nữa.","en":"The inverse of division is multiplication, not dividing a second time."}},
            {"vi":"Cộng Q(x) với −5x² xem có bằng 15x⁵ − 10x³ không","en":"Add Q(x) and −5x² to see if the sum is 15x⁵ − 10x³","loi":{"vi":"Phép cộng dùng để thử lại phép trừ, không dùng cho phép chia đa thức.","en":"Addition checks subtraction, not polynomial division."}},
            {"vi":"Chỉ cần kiểm tra bậc của Q(x) bằng 3 là đủ khẳng định đúng","en":"Just checking that Q(x) has degree 3 confirms it is right","loi":{"vi":"Đúng bậc vẫn có thể sai dấu hoặc sai hệ số. Hãy dùng phép tính ngược để kiểm tra đủ mọi hạng tử.","en":"The right degree can still have wrong signs or coefficients. Use the inverse operation."}}],
          {"vi":"Trong phép chia hết A : B = Q, ta luôn thử lại bằng phép nhân Q · B = A, tức lấy Q(x) · (−5x²) so với 15x⁵ − 10x³.","en":"For exact division A ÷ B = Q, verify with Q · B = A, so multiply Q(x) by −5x² and compare with 15x⁵ − 10x³."}),
        q("pdiv-long-tt7", "m7-polynomial-division", 1,
          {"vi":"Bảng ghi kết quả bạn Thảo chia 2x² + 7x + 9 cho x + 2. Thảo thử thấy (x + 2)(2x + 2) + (x + 5) đúng bằng 2x² + 7x + 9 nên nói phép chia đã xong. Thảo nói đúng hay sai?","en":"The table shows Thao's division of 2x² + 7x + 9 by x + 2. Since (x + 2)(2x + 2) + (x + 5) = 2x² + 7x + 9, Thao says the division is finished. Is Thao right or wrong?"},
          {"vi":"Sai, vì bậc số dư x + 5 bằng bậc số chia x + 2","en":"Wrong, because remainder x + 5 matches divisor degree"},
          [{"vi":"Đúng, vì phép nhân thử lại khớp hoàn toàn với đa thức bị chia","en":"Right, because the reverse check matches the dividend exactly","loi":{"vi":"Đẳng thức A = B · Q + R mới là một điều kiện; số dư R còn phải thoả mãn điều kiện về bậc so với số chia B.","en":"A = B · Q + R is only one condition; the remainder R must also satisfy a degree condition."}},
            {"vi":"Đúng, vì số dư x + 5 có bậc bé hơn số bị chia","en":"Right, because remainder x + 5 has lower degree than the dividend","loi":{"vi":"Bậc của số dư phải so với bậc của số chia, không phải so với bậc của số bị chia.","en":"Compare the remainder's degree with the divisor's degree, not the dividend's."}},
            {"vi":"Sai, vì mọi phép chia đa thức đều phải có số dư bằng 0","en":"Wrong, because every polynomial division must end with remainder 0","loi":{"vi":"Phép chia đa thức có thể có dư khác 0, miễn bậc của số dư bé hơn bậc của số chia.","en":"Polynomial division can have a nonzero remainder, as long as its degree is smaller than the divisor's."}}],
          {"vi":"Phép chia đa thức chỉ dừng khi số dư bằng 0 hoặc có bậc bé hơn bậc số chia. Số dư x + 5 cùng bậc 1 với x + 2 nên phải chia tiếp (ra thương 2x + 3, dư 3). Thảo nói sai.","en":"Division stops only when the remainder is 0 or has lower degree than the divisor. Remainder x + 5 has degree 1 like x + 2, so it must continue (quotient 2x + 3, remainder 3). Thao is wrong."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Đa thức","en":"Polynomial"}],"hang":[[{"vi":"Số bị chia","en":"Dividend"},"2x² + 7x + 9"],[{"vi":"Số chia","en":"Divisor"},"x + 2"],[{"vi":"Thương","en":"Quotient"},"2x + 2"],[{"vi":"Số dư","en":"Remainder"},"x + 5"]],"alt":{"vi":"Bảng phép chia đa thức: số bị chia 2x² + 7x + 9, số chia x + 2, thương 2x + 2, số dư x + 5.","en":"Polynomial division table: dividend 2x² + 7x + 9, divisor x + 2, quotient 2x + 2, remainder x + 5."}}),
        q("pdiv-long-tt8", "m7-polynomial-division", 3,
          {"vi":"Khi đặt tính chia (3x² + 5x − 4) cho (x + 2), bước đầu tiên đúng là gì?","en":"When setting up long division of (3x² + 5x − 4) by (x + 2), what is the right first step?"},
          {"vi":"Chia hạng tử bậc cao nhất 3x² cho x để tìm hạng tử đầu","en":"Divide leading term 3x² by x to start the quotient"},
          [{"vi":"Chia hệ số tự do −4 cho 2 trước để tìm phần cuối của thương","en":"Divide constant −4 by 2 first to find the end of the quotient","loi":{"vi":"Chia đa thức một biến thực hiện theo thứ tự từ bậc cao nhất xuống bậc thấp nhất.","en":"Polynomial long division always works from the highest degree down to the lowest."}},
            {"vi":"Chia lần lượt 3x² cho x và −4 cho 2 rồi cộng hai kết quả lại","en":"Divide 3x² by x and −4 by 2 separately, then add them","loi":{"vi":"Không thể tách số chia (x + 2) thành từng hạng tử để chia riêng lẻ. Hãy nhớ quy tắc đặt tính chia.","en":"You cannot split the divisor (x + 2) into separate terms. Recall the long-division algorithm."}},
            {"vi":"Nhân (3x² + 5x − 4) với (x + 2) trước rồi mới trừ dần","en":"Multiply (3x² + 5x − 4) by (x + 2) first, then subtract","loi":{"vi":"Ta chỉ nhân từng hạng tử tìm được của thương với số chia (x + 2), không nhân số bị chia với số chia.","en":"Only multiply each quotient term by the divisor (x + 2), not the dividend by the divisor."}}],
          {"vi":"Hai đa thức đã xếp giảm dần theo luỹ thừa của x, nên bước đầu là lấy hạng tử bậc cao nhất 3x² chia cho x được 3x.","en":"Both polynomials are ordered by decreasing degree, so divide the leading term 3x² by x to get 3x."})
      ]
    },
    {
      id: "toan7-ul-duong-trong-tam-giac", title: {"vi":"Toán 7 · Ước lượng, thử lại: các đường trong tam giác","en":"Maths 7 · Estimate and check: special lines in triangles"}, goal: GOAL,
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
        q("rt-case-tt7", "m7-right-triangle-congruence", 0,
          {"vi":"Tam giác vuông ABC (vuông tại A) có AB = 6 cm, BC = 10 cm như hình. Nếu tam giác vuông DEF (vuông tại D) chỉ biết DE = 6 cm và EF = 10 cm, có đủ kết luận ΔABC = ΔDEF không?","en":"Right-angled triangle ABC (right at A) has AB = 6 cm and BC = 10 cm as shown. If right-angled triangle DEF (right at D) has DE = 6 cm and EF = 10 cm, is that enough to conclude ΔABC = ΔDEF?"},
          {"vi":"Đủ, vì có cạnh huyền và một cạnh góc vuông bằng nhau","en":"Yes, because the hypotenuse and one leg are equal"},
          [{"vi":"Chưa đủ, vì chưa biết góc xen giữa cạnh 6 cm và 10 cm","en":"Not enough, because the angle between 6 cm and 10 cm is unknown","loi":{"vi":"Với tam giác thường cần góc xen giữa, nhưng hai tam giác này đã có góc vuông. Hãy nhớ các trường hợp bằng nhau riêng của tam giác vuông.","en":"General triangles need the included angle, but these are right-angled triangles. Recall the special right-triangle congruence cases."}},
            {"vi":"Chưa đủ, vì phải biết thêm độ dài cạnh góc vuông thứ hai","en":"Not enough, because the second leg length must also be given","loi":{"vi":"Khi đã cố định góc vuông, cạnh huyền và một cạnh góc vuông, hình dạng tam giác vuông đã xác định duy nhất chưa?","en":"Once the right angle, hypotenuse, and one leg are fixed, is the right-angled triangle already uniquely determined?"}},
            {"vi":"Đủ, vì hai cặp cạnh bằng nhau luôn làm hai tam giác bằng nhau","en":"Yes, because any two equal side pairs make two triangles congruent","loi":{"vi":"Hai cạnh bằng nhau chỉ đủ ở đây nhờ có thêm góc vuông và một cạnh là cạnh huyền, không đúng cho mọi tam giác.","en":"Two equal sides work here only because both are right-angled triangles and one side is the hypotenuse."}}],
          {"vi":"Hai tam giác vuông ABC và DEF có cạnh huyền BC = EF = 10 cm và cạnh góc vuông AB = DE = 6 cm, nên ΔABC = ΔDEF theo trường hợp cạnh huyền – cạnh góc vuông.","en":"Right triangles ABC and DEF have equal hypotenuses BC = EF = 10 cm and legs AB = DE = 6 cm, so ΔABC = ΔDEF by hypotenuse–leg."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[6,10,8],"chu":["6 cm","10 cm",""],"alt":{"vi":"Tam giác ABC vuông tại A có cạnh góc vuông AB = 6 cm và cạnh huyền BC = 10 cm.","en":"Right-angled triangle ABC at A with leg AB = 6 cm and hypotenuse BC = 10 cm."}}),
        q("rt-case-tt8", "m7-right-triangle-congruence", 2,
          {"vi":"Cho hai tam giác vuông MNP (vuông tại M) và HKL (vuông tại H) đã biết cạnh góc vuông MN = HK. Chỉ thêm đúng một điều kiện nào sau đây để kết luận ΔMNP = ΔHKL?","en":"Right triangles MNP (right at M) and HKL (right at H) already have leg MN = HK. Which single extra condition proves ΔMNP = ΔHKL?"},
          {"vi":"Thêm góc nhọn N = góc K (cạnh góc vuông – góc nhọn kề)","en":"Add angle N = angle K (leg and adjacent acute angle)"},
          [{"vi":"Thêm góc N = góc L để hai tam giác có hai cặp góc bằng nhau","en":"Add angle N = angle L so the triangles have two equal angles","loi":{"vi":"Hãy đối chiếu đúng đỉnh tương ứng giữa MNP và HKL trước khi ghép cặp góc.","en":"Match the corresponding vertices between MNP and HKL before pairing angles."}},
            {"vi":"Thêm góc M = góc H để có đủ một cạnh và một góc","en":"Add angle M = angle H so there is one side and one angle","loi":{"vi":"Đề đã cho hai góc này vuông. Thêm điều đã biết thì có gì mới không?","en":"You already know both angles are right angles. Does this add anything new?"}},
            {"vi":"Thêm cạnh huyền NP = HL để dùng trường hợp cạnh huyền – cạnh góc vuông","en":"Add NP = HL to use the hypotenuse–leg congruence case","loi":{"vi":"Trong tam giác vuông tại H, cạnh huyền là cạnh đối diện góc vuông H. Hãy kiểm tra lại tên cạnh huyền.","en":"In a triangle right at H, the hypotenuse is opposite vertex H. Check the hypotenuse name again."}}],
          {"vi":"Với góc M = góc H = 90° và MN = HK, chỉ cần thêm góc N = góc K (góc nhọn kề cạnh góc vuông) là đủ kết luận ΔMNP = ΔHKL (g.c.g).","en":"With M = H = 90° and MN = HK, adding angle N = angle K gives ΔMNP = ΔHKL by leg–adjacent acute angle (ASA)."}),
        q("rt-angle-tt7", "m7-right-triangle-congruence", 2,
          {"vi":"Tam giác PQR vuông tại P có góc Q = 28° như hình. Quang nói góc R phải lớn hơn 60° nên không thể bằng 52°. Quang nói đúng hay sai?","en":"Triangle PQR is right at P with angle Q = 28° as shown. Quang says angle R must exceed 60° and cannot be 52°. Is Quang right or wrong?"},
          {"vi":"Đúng, vì hai góc nhọn phụ nhau nên góc R = 90° − 28° = 62°","en":"Right, because acute angles sum to 90°, so angle R = 90° − 28° = 62°"},
          [{"vi":"Sai, vì 28° + 52° = 80° bé hơn 90° nên hợp lệ","en":"Wrong, because 28° + 52° = 80° is under 90° so R can be 52°","loi":{"vi":"Trong tam giác vuông, tổng hai góc nhọn không chỉ bé hơn 90° mà phải bằng đúng một số cố định.","en":"In a right-angled triangle, the two acute angles do not merely stay under 90°; they must sum to an exact total."}},
            {"vi":"Sai, vì chưa biết độ dài các cạnh nên chưa ước lượng được góc R","en":"Wrong, because without side lengths you cannot estimate angle R","loi":{"vi":"Tổng ba góc trong mọi tam giác đều bằng 180°, không phụ thuộc độ dài cạnh. Hãy thử tính tổng góc P và góc Q.","en":"The angle sum is always 180° regardless of side lengths. Check the sum of angles P and Q."}},
            {"vi":"Đúng, vì góc nhọn lớn hơn trong tam giác vuông luôn phải bằng 60°","en":"Right, because the larger acute angle in a right-angled triangle is always 60°","loi":{"vi":"Hãy thử một tam giác vuông có hai góc nhọn bằng nhau xem mỗi góc bằng bao nhiêu độ.","en":"Try a right-angled triangle with two equal acute angles to see if the larger one must be 60°."}}],
          {"vi":"Trong tam giác vuông PQR (vuông tại P), góc Q + góc R = 90°, nên góc R = 90° − 28° = 62°, lớn hơn 60° và khác 52°. Quang nói đúng.","en":"In right-angled triangle PQR (right at P), Q + R = 90°, so R = 90° − 28° = 62°, which exceeds 60° and is not 52°. Quang is right."},
          {"loai":"tam-giac-goc","dinh":["P","Q","R"],"goc":[90,28,62],"chu":["90°","28°","?"],"alt":{"vi":"Tam giác PQR có góc P = 90°, góc Q = 28° và góc R ghi dấu hỏi.","en":"Triangle PQR with angle P = 90°, angle Q = 28°, and angle R labelled ?."}}),
        q("rt-angle-tt8", "m7-right-triangle-congruence", 0,
          {"vi":"Tam giác vuông ABC (vuông tại A) có góc B lớn hơn góc C đúng 22°. Phép tính nào tìm trực tiếp số đo góc C?","en":"Right-angled triangle ABC (right at A) has angle B 22° larger than angle C. Which calculation directly gives angle C?"},
          {"vi":"Tính (90° − 22°) : 2","en":"Compute (90° − 22°) ÷ 2"},
          [{"vi":"Tính (180° − 22°) : 2","en":"Compute (180° − 22°) ÷ 2","loi":{"vi":"Tổng 180° gồm cả góc vuông A = 90°. Hãy trừ góc vuông trước khi chia phần cho hai góc nhọn.","en":"180° includes the 90° right angle A. Account for angle A before splitting between B and C."}},
            {"vi":"Tính (90° + 22°) : 2","en":"Compute (90° + 22°) ÷ 2","loi":{"vi":"Phép tính này ra góc lớn hơn trong hai góc nhọn. Hãy kiểm tra lại đề hỏi góc B hay góc C.","en":"This gives the larger of the two acute angles. Check whether the question asks for B or C."}},
            {"vi":"Tính 90° : 2 − 22°","en":"Compute 90° ÷ 2 − 22°","loi":{"vi":"Nếu trừ cả 22° sau khi chia đôi thì hiệu giữa hai góc sẽ gấp đôi 22°. Hãy thử cộng lại hai góc.","en":"Subtracting the full 22° after halving makes the difference twice as large. Test by adding both angles."}}],
          {"vi":"Vì góc B + góc C = 90° và góc B − góc C = 22°, số đo góc bé hơn C bằng (90° − 22°) : 2 = 34°.","en":"Since B + C = 90° and B − C = 22°, the smaller angle C is (90° − 22°) ÷ 2 = 34°."}),
        q("tm-centroid-tt7", "m7-triangle-medians-bisectors", 3,
          {"vi":"Tam giác ABC có đường trung tuyến AM dài 24 cm và trọng tâm G. Minh nói GA dài 16 cm và gấp đôi GM. Minh nói đúng hay sai?","en":"Triangle ABC has median AM of 24 cm and centroid G. Minh says GA is 16 cm and is twice GM. Is Minh right or wrong?"},
          {"vi":"Đúng, vì GA = (2/3) · 24 = 16 (cm) và GM = 8 (cm)","en":"Right, because GA = (2/3) · 24 = 16 (cm) and GM = 8 (cm)"},
          [{"vi":"Đúng, vì G chia mọi đoạn đi qua nó thành hai phần 2 : 1","en":"Right, because G splits every segment through it in the ratio 2 : 1","loi":{"vi":"Kẻ thử qua G một đoạn song song với BC rồi so hai phần của nó.","en":"Draw a segment through G parallel to BC and compare its two parts."}},
            {"vi":"Sai, vì trọng tâm là trung điểm của AM nên GA = 12 (cm)","en":"Wrong, because the centroid is the midpoint of AM, so GA = 12 (cm)","loi":{"vi":"Vẽ hai đường trung tuyến rồi đo xem giao điểm có nằm chính giữa không.","en":"Draw two medians and measure. Is their meeting point exactly in the middle?"}},
            {"vi":"Sai, vì GA = (1/3) · 24 = 8 (cm)","en":"Wrong, because GA = (1/3) · 24 = 8 (cm)","loi":{"vi":"Trọng tâm gần đỉnh hơn hay gần cạnh đối diện hơn? Vẽ hình rồi so.","en":"Is the centroid nearer the vertex or the opposite side? Draw it and compare."}}],
          {"vi":"Trọng tâm cách đỉnh A bằng 2/3 đường trung tuyến: GA = (2/3) · 24 = 16 (cm), GM = 24 − 16 = 8 (cm), nên GA = 2 · GM.","en":"The centroid is 2/3 of the median away from vertex A: GA = (2/3) · 24 = 16 (cm), GM = 24 − 16 = 8 (cm), so GA = 2 · GM."}),
        q("tm-centroid-tt8", "m7-triangle-medians-bisectors", 1,
          {"vi":"Muốn tìm trọng tâm G của một tấm bìa tam giác ABC bằng thước có chia vạch cm và bút chì, cách làm gọn nhất và đúng là gì?","en":"To locate centroid G of a cardboard triangle ABC using only a cm ruler and pencil, what is the shortest right method?"},
          {"vi":"Đo tìm trung điểm hai cạnh, vẽ hai đường trung tuyến rồi lấy giao điểm","en":"Find midpoints of two sides, draw two medians, and mark their intersection"},
          [{"vi":"Kẻ hai đường cao từ hai đỉnh xuống cạnh đối rồi lấy giao điểm","en":"Draw two altitudes from two vertices and mark their intersection","loi":{"vi":"Giao điểm các đường cao là trực tâm, thường không trùng với trọng tâm của tam giác.","en":"The intersection of altitudes is the orthocentre, usually different from the centroid."}},
            {"vi":"Chia đôi hai góc bằng thước đo góc rồi lấy giao điểm hai tia","en":"Bisect two angles with a protractor and mark where the rays meet","loi":{"vi":"Giao điểm hai đường phân giác là tâm đường tròn nội tiếp, không phải trọng tâm.","en":"Where angle bisectors meet is the incentre, not the centroid."}},
            {"vi":"Nối trung điểm của hai cạnh bất kì rồi lấy trung điểm của đoạn nối đó","en":"Connect the midpoints of two sides and take the midpoint of that segment","loi":{"vi":"Trung tuyến phải nối một đỉnh với trung điểm cạnh đối diện, không nối hai trung điểm với nhau.","en":"A median connects a vertex to the opposite side's midpoint, not two midpoints together."}}],
          {"vi":"Ba đường trung tuyến đồng quy tại trọng tâm G, nên chỉ cần vẽ hai đường trung tuyến rồi lấy giao điểm của chúng là đủ xác định G.","en":"All three medians meet at centroid G, so drawing just two medians and marking their intersection suffices."}),
        q("tm-bisector-tt7", "m7-triangle-medians-bisectors", 1,
          {"vi":"Trong tam giác ABC như hình, tia phân giác góc B và góc C cắt nhau tại I. Một bạn đo được góc BIC = 85°. Không cần tính hết, có thể bác bỏ 85° không?","en":"In triangle ABC as shown, angle bisectors of B and C meet at I. A student measures angle BIC = 85°. Without full calculation, can you rule out 85°?"},
          {"vi":"Bác bỏ được, vì nửa tổng (B + C) bé hơn 90° nên BIC tù","en":"Yes, because half of (B + C) is under 90°, so BIC is obtuse"},
          [{"vi":"Không, vì ba góc tam giác ABC đều nhọn nên góc BIC cũng nhọn","en":"No, because triangle ABC is acute so angle BIC should also be acute","loi":{"vi":"Hãy ước lượng tổng (52° + 48°) : 2 rồi lấy 180° trừ đi xem góc BIC lớn hơn hay bé hơn 90°.","en":"Estimate (52° + 48°) ÷ 2 and subtract from 180° to see whether BIC is above or below 90°."}},
            {"vi":"Không bác bỏ được, vì góc BIC luôn gần bằng góc A = 80°","en":"No, because angle BIC is always close to angle A = 80°","loi":{"vi":"Góc BIC trong tam giác BIC bù với tổng hai nửa góc B và C, lớn hơn góc A rất nhiều.","en":"Angle BIC is supplementary to half of B plus half of C, much larger than angle A."}},
            {"vi":"Bác bỏ được, vì góc BIC phải đúng bằng tổng 52° + 48° = 100°","en":"Yes, because angle BIC must equal 52° + 48° = 100°","loi":{"vi":"Trong tam giác BIC, góc BIC bằng 180° trừ đi nửa tổng (B + C), không bằng B + C.","en":"In triangle BIC, angle BIC equals 180° minus half of (B + C), not B + C."}}],
          {"vi":"Tổng góc IBC + góc ICB = (52° + 48°) : 2 = 50°, bé hơn 90°, nên góc BIC = 180° − 50° = 130° (góc tù). Vì vậy 85° không thể đúng.","en":"IBC + ICB = (52° + 48°) ÷ 2 = 50°, under 90°, so BIC = 180° − 50° = 130° (obtuse). Thus 85° is impossible."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[80,52,48],"chu":["80°","52°","48°"],"alt":{"vi":"Tam giác ABC có góc A = 80°, góc B = 52° và góc C = 48°.","en":"Triangle ABC with angle A = 80°, angle B = 52°, and angle C = 48°."}}),
        q("tm-bisector-tt8", "m7-triangle-medians-bisectors", 3,
          {"vi":"Một sân vườn hình tam giác ABC cần đặt một vòi tưới cách đều cả ba bờ tường AB, BC, CA. Phải đặt vòi tưới ở điểm nào?","en":"A triangular yard ABC needs a sprinkler equally distant from all three walls AB, BC, and CA. Where should it be placed?"},
          {"vi":"Giao điểm ba đường phân giác trong của tam giác ABC","en":"Where the three angle bisectors of ABC meet"},
          [{"vi":"Giao điểm ba đường trung trực của tam giác ABC","en":"Intersection of the three perpendicular bisectors of ABC","loi":{"vi":"Giao điểm ba đường trung trực cách đều ba đỉnh A, B, C, chứ không phải cách đều ba cạnh.","en":"Perpendicular bisectors meet at a point equidistant from the three vertices, not the three sides."}},
            {"vi":"Giao điểm ba đường trung tuyến của tam giác ABC","en":"Intersection of the three medians of ABC","loi":{"vi":"Trọng tâm là điểm cân bằng của tam giác, không có tính chất cách đều ba cạnh.","en":"The centroid is the balance point, not equidistant from the three sides."}},
            {"vi":"Giao điểm ba đường cao của tam giác ABC","en":"Intersection of the three altitudes of ABC","loi":{"vi":"Trực tâm thậm chí có thể nằm ngoài tam giác tù, không phải điểm cách đều ba cạnh.","en":"The orthocentre can even lie outside an obtuse triangle, not equidistant from the sides."}}],
          {"vi":"Mọi điểm trên đường phân giác của một góc cách đều hai cạnh góc đó, nên giao điểm ba đường phân giác trong cách đều cả ba cạnh tam giác.","en":"Every point on an angle bisector is equidistant from its two sides, so the incentre is equidistant from all three walls."}),
        q("tm-tell-tt7", "m7-triangle-medians-bisectors", 0,
          {"vi":"Trong tam giác ABC có AB = 5 cm, AC = 9 cm, một bạn khẳng định đường trung tuyến AM chắc chắn cũng là đường phân giác góc A. Khẳng định này có hợp lí không?","en":"In triangle ABC with AB = 5 cm and AC = 9 cm, a student claims median AM must also bisect angle A. Is this claim reasonable?"},
          {"vi":"Không hợp lí, vì AB khác AC nên tam giác không cân tại A","en":"Unreasonable, because AB ≠ AC so the triangle is not isosceles at A"},
          [{"vi":"Hợp lí, vì trong mọi tam giác trung tuyến luôn chia đôi góc ở đỉnh","en":"Reasonable, because in every triangle a median always bisects the vertex angle","loi":{"vi":"Hãy thử vẽ một tam giác lệch hẳn sang một bên (như AB = 5 cm, AC = 9 cm) rồi nối A với trung điểm M của BC.","en":"Sketch a skewed triangle (like AB = 5 cm, AC = 9 cm) and connect A to the midpoint M of BC."}},
            {"vi":"Hợp lí, vì chỉ cần nối từ đỉnh xuống cạnh đối là hai đường trùng nhau","en":"Reasonable, because any segment from a vertex to the opposite side does both","loi":{"vi":"Trung tuyến chia đôi cạnh đối, còn phân giác chia đôi góc; hai đường này chỉ trùng nhau trong trường hợp đặc biệt.","en":"A median bisects the opposite side while an angle bisector bisects the angle; they coincide only in special cases."}},
            {"vi":"Không hợp lí, vì đường trung tuyến và đường phân giác không bao giờ trùng nhau","en":"Unreasonable, because a median and an angle bisector never coincide","loi":{"vi":"Trong tam giác cân tại A (AB = AC), trung tuyến AM trùng luôn với đường phân giác góc A.","en":"In an isosceles triangle at A (AB = AC), median AM does coincide with the angle bisector."}}],
          {"vi":"Đường trung tuyến xuất phát từ đỉnh A chỉ trùng đường phân giác góc A khi tam giác cân tại A (AB = AC). Ở đây 5 cm khác 9 cm nên hai đường không trùng nhau.","en":"Median AM coincides with the bisector of angle A only when AB = AC. Since 5 cm ≠ 9 cm, they do not coincide."}),
        q("tm-tell-tt8", "m7-triangle-medians-bisectors", 2,
          {"vi":"Trên hình vẽ một tam giác ABC có sẵn đoạn thẳng AD nối từ đỉnh A xuống điểm D thuộc cạnh BC. Chỉ dùng thước thẳng có chia vạch cm, làm sao kiểm tra nhanh AD có phải trung tuyến không?","en":"In a drawing of triangle ABC, segment AD runs from A to point D on BC. Using only a cm ruler, how do you quickly check if AD is a median?"},
          {"vi":"Đo hai đoạn DB và DC xem có bằng nhau không","en":"Measure DB and DC to see whether they are equal"},
          [{"vi":"Đo hai cạnh AB và AC xem có bằng nhau không","en":"Measure sides AB and AC to see whether they are equal","loi":{"vi":"AB = AC chỉ kiểm tra tam giác cân, không cho biết D có phải trung điểm BC hay không.","en":"AB = AC only checks if the triangle is isosceles, not whether D is the midpoint of BC."}},
            {"vi":"Đo đoạn AD xem có bằng một nửa cạnh BC không","en":"Measure AD to see whether it is half of BC","loi":{"vi":"Trung tuyến chỉ bằng nửa cạnh đối trong tam giác vuông tại A, không đúng cho mọi tam giác.","en":"A median equals half the opposite side only in a right-angled triangle at A, not in general."}},
            {"vi":"Đo tổng AB + AC rồi so sánh với hai lần đoạn AD","en":"Measure AB + AC and compare it with twice AD","loi":{"vi":"Định nghĩa đường trung tuyến dựa trực tiếp vào vị trí điểm D trên cạnh BC.","en":"The definition of a median depends directly on where D sits on side BC."}}],
          {"vi":"Đường trung tuyến nối đỉnh A với trung điểm cạnh đối diện BC, nên chỉ cần đo DB và DC xem có bằng nhau hay không.","en":"A median connects vertex A to the midpoint of opposite side BC, so simply check whether DB = DC."}),
        q("alt-foot-tt7", "m7-triangle-perpendicular-altitudes", 2,
          {"vi":"Tam giác ABC có góc A = 118° như hình. Một bạn nói trực tâm H (giao điểm ba đường cao) nằm bên ngoài tam giác. Nói vậy có hợp lí không?","en":"Triangle ABC has angle A = 118°, as shown. A student says the orthocentre H (where the three altitudes meet) lies outside the triangle. Is that reasonable?"},
          {"vi":"Hợp lí, vì chân đường cao kẻ từ B và C nằm ngoài cạnh đối diện","en":"Reasonable, because the altitudes from B and C land outside the opposite sides"},
          [{"vi":"Hợp lí, vì trực tâm của tam giác nào cũng nằm bên ngoài","en":"Reasonable, because the orthocentre of every triangle lies outside it","loi":{"vi":"Vẽ thử ba đường cao của một tam giác đều.","en":"Draw the three altitudes of an equilateral triangle."}},
            {"vi":"Không hợp lí, vì ba đường cao luôn cắt nhau ở bên trong","en":"Unreasonable, because the altitudes always meet inside the triangle","loi":{"vi":"Đặt ê ke để kẻ đường cao từ B xuống đường thẳng AC trên hình này.","en":"Use a set square to draw the altitude from B to line AC in this figure."}},
            {"vi":"Không hợp lí, vì trực tâm trùng với đỉnh A của góc tù","en":"Unreasonable, because the orthocentre is at A, the obtuse vertex","loi":{"vi":"Đường cao kẻ từ B có đi qua A không? Góc giữa BA và AC là bao nhiêu độ?","en":"Does the altitude from B pass through A? What is the angle between BA and AC?"}}],
          {"vi":"Góc A tù nên đường cao kẻ từ B và từ C phải hạ xuống phần kéo dài của AC và AB. Vì vậy ba đường cao gặp nhau ở ngoài tam giác.","en":"Angle A is obtuse, so the altitudes from B and C fall on the extensions of AC and AB. The three altitudes therefore meet outside the triangle."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[118,34,28],"chu":["118°","34°","28°"],"alt":{"vi":"Tam giác tù ABC có góc A = 118°, góc B = 34° và góc C = 28°.","en":"Obtuse triangle ABC with angle A = 118°, angle B = 34°, and angle C = 28°."}}),
        q("alt-foot-tt8", "m7-triangle-perpendicular-altitudes", 0,
          {"vi":"Muốn vẽ đường cao xuất phát từ đỉnh B xuống cạnh AC của tam giác ABC tù tại đỉnh A, việc đầu tiên cần làm là gì?","en":"To draw the altitude from vertex B to side AC of triangle ABC (obtuse at A), what must you do first?"},
          {"vi":"Kéo dài AC về phía A rồi hạ vuông góc từ B xuống","en":"Extend AC past A, then drop a perpendicular from B"},
          [{"vi":"Tìm trung điểm cạnh AC rồi nối thẳng với đỉnh B","en":"Find the midpoint of side AC and connect it straight to B","loi":{"vi":"Đoạn nối đỉnh với trung điểm cạnh đối là đường trung tuyến, không phải đường cao.","en":"Connecting a vertex to the opposite midpoint draws a median, not an altitude."}},
            {"vi":"Đặt ê ke sao cho chân đường cao bắt buộc nằm giữa A và C","en":"Place the set square so the altitude foot stays between A and C","loi":{"vi":"Vì góc A là góc tù, không có đường vuông góc nào từ B rơi vào bên trong đoạn AC.","en":"Because angle A is obtuse, no perpendicular from B can land inside segment AC."}},
            {"vi":"Kéo dài cạnh AC về phía đỉnh C rồi hạ vuông góc từ B xuống","en":"Extend side AC past vertex C, then drop the perpendicular from B","loi":{"vi":"Góc C là góc nhọn còn góc A tù, nên chân đường cao nằm về phía đỉnh góc tù A chứ không về phía C.","en":"Angle C is acute while A is obtuse, so the foot falls past obtuse vertex A, not past C."}}],
          {"vi":"Vì góc A tù, đường cao từ B vuông góc với đường thẳng AC tại điểm nằm ngoài đoạn AC về phía đỉnh A, nên cần kéo dài AC qua A trước.","en":"Since angle A is obtuse, the altitude from B meets line AC beyond vertex A, so extend AC past A first."}),
        q("alt-circum-tt7", "m7-triangle-perpendicular-altitudes", 3,
          {"vi":"Ba cột đèn đặt ở ba đỉnh A, B, C như hình. Điểm O là tâm đường tròn ngoại tiếp, OA = 6,25 m. Đức nói OC cũng bằng 6,25 m. Đức nói đúng hay sai?","en":"Three lamp posts stand at vertices A, B, C, as shown. O is the circumcentre and OA = 6.25 m. Duc says OC is also 6.25 m. Is Duc right or wrong?"},
          {"vi":"Đúng, vì O cách đều cả ba đỉnh của tam giác","en":"Right, because O is equally far from all three vertices"},
          [{"vi":"Đúng, nhưng chỉ vì tam giác này có hai cạnh bằng nhau","en":"Right, but only because this triangle has two equal sides","loi":{"vi":"Vẽ một tam giác ba cạnh khác nhau và hai đường trung trực của nó, rồi đo từ giao điểm tới ba đỉnh.","en":"Draw a triangle with three different sides and two of its perpendicular bisectors. Measure from where they meet to each vertex."}},
            {"vi":"Sai, vì OC phải bằng nửa cạnh AC, tức 5 m","en":"Wrong, because OC must be half of AC, which is 5 m","loi":{"vi":"Điểm cách C đúng 5 m trên cạnh AC là điểm nào? Đó có phải là O không?","en":"Which point on side AC is exactly 5 m from C? Is that point O?"}},
            {"vi":"Sai, vì BC dài hơn AB nên OC phải dài hơn OA","en":"Wrong, because BC is longer than AB, so OC must be longer than OA","loi":{"vi":"A và C có nằm trên cùng một đường tròn tâm O không?","en":"Do A and C lie on the same circle with centre O?"}}],
          {"vi":"O là giao điểm ba đường trung trực nên cách đều ba đỉnh: OA = OB = OC = 6,25 m.","en":"O is where the three perpendicular bisectors meet, so it is equally far from the vertices: OA = OB = OC = 6.25 m."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[10,12,10],"chu":["10 m","12 m","10 m"],"alt":{"vi":"Tam giác ABC: AB dài 10 m, BC dài 12 m, CA dài 10 m.","en":"Triangle ABC: AB is 10 m, BC is 12 m, CA is 10 m."}}),
        q("alt-circum-tt8", "m7-triangle-perpendicular-altitudes", 1,
          {"vi":"Ba ngôi làng A, B, C tạo thành một tam giác. Kĩ sư muốn xây một đài nước cách đều cả ba làng. Cách dựng nào tìm đúng vị trí đài nước?","en":"Three villages A, B, C form a triangle. Engineers want a water tower equally distant from all three villages. Which construction finds the exact spot?"},
          {"vi":"Vẽ hai đường trung trực của hai cạnh rồi lấy giao điểm","en":"Intersect the perpendicular bisectors of two sides of ABC"},
          [{"vi":"Vẽ hai đường phân giác trong của tam giác ABC rồi lấy giao điểm","en":"Draw two interior angle bisectors of ABC and take their intersection","loi":{"vi":"Giao điểm hai đường phân giác cách đều ba cạnh (ba con đường), không phải cách đều ba đỉnh (ba làng).","en":"Angle bisectors meet equidistant from the three sides, not from the three vertices (villages)."}},
            {"vi":"Vẽ hai đường trung tuyến của tam giác ABC rồi lấy giao điểm","en":"Draw two medians of ABC and take their intersection","loi":{"vi":"Trọng tâm không có tính chất cách đều ba đỉnh của tam giác thường.","en":"The centroid is not equidistant from the three vertices of a general triangle."}},
            {"vi":"Vẽ hai đường cao của tam giác ABC rồi lấy giao điểm","en":"Draw two altitudes of ABC and take their intersection","loi":{"vi":"Đường cao đi qua đỉnh và vuông góc cạnh đối, không phải tập hợp các điểm cách đều hai đầu mút cạnh.","en":"Altitudes do not consist of points equidistant from two vertices."}}],
          {"vi":"Điểm nằm trên đường trung trực của một đoạn thẳng cách đều hai đầu mút, nên giao điểm hai đường trung trực của hai cạnh tam giác cách đều cả ba đỉnh A, B, C.","en":"Every point on a side's perpendicular bisector is equidistant from its endpoints, so intersecting two perpendicular bisectors gives a point equidistant from A, B, and C."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7UocLuong2Drills };
})(typeof window === 'undefined' ? globalThis : window);

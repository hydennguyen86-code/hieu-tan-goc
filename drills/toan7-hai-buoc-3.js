/* Bộ luyện Toán 7 hai bước, phần 3: 9 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-hai-buoc-3.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan7HaiBuoc3Drills = [
    {
      id: "toan7-hb-dinh-li-chong-giay", title: {"vi":"Toán 7 · Hai bước: định lí và độ dày một tờ giấy","en":"Maths 7 · Two steps: theorems and the thickness of paper"}, goal: GOAL,
      levels: [
        lv("thm-gtkl", "Định lí, giả thiết và kết luận", "Theorems, hypotheses and conclusions"),
        lv("thm-proof", "Chứng minh định lí bằng các bước có căn cứ", "Proving a theorem with reasoned steps"),
        lv("m7-pk-direct", "Độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số", "Stack thickness is proportional to the sheet count; measure many sheets to cut error"),
        lv("m7-pk-cover", "Bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ", "Fixed covers: subtract them or compare two books to find one sheet")
      ],
      questions: [
        q("thm-gtkl-tt3", "m7-theorems", 1,
          {"vi":"Trong sổ tay hình học có kết luận: «Hai góc đó bằng nhau». Để ghép thành một định lí đúng, giả thiết nào sau đây đi cùng là đủ?","en":"A geometry notebook has the conclusion: 'Those two angles are equal.' Which hypothesis below is enough to form a true theorem?"},
          {"vi":"Hai góc đồng vị khi một đường thẳng cắt hai đường thẳng song song","en":"Two corresponding angles formed by a line cutting two parallel lines"},
          [{"vi":"Hai góc kề bù nằm trên cùng một đường thẳng và chung một cạnh","en":"Two supplementary adjacent angles lying on one line with a common side","loi":{"vi":"Cách này nhớ nhầm tính chất hai góc kề bù. Hãy thử vẽ một góc 50° và góc kề bù với nó xem hai góc có bằng nhau không.","en":"This confuses the property of adjacent supplementary angles. Try drawing a 50° angle and its adjacent supplement to see if they are equal."}},
            {"vi":"Hai góc ở vị trí đồng vị khi hai đường thẳng bất kì bị cắt","en":"Two corresponding angles formed when any two lines are cut by a third","loi":{"vi":"Cách này bỏ sót một điều kiện quan trọng của hai đường thẳng. Hãy vẽ hai đường thẳng cắt nhau rồi kẻ thêm đường thứ ba cắt cả hai để kiểm tra.","en":"This misses a key condition on the two lines. Draw two intersecting lines cut by a third line and compare the corresponding angles."}},
            {"vi":"Hai góc có chung một đỉnh và cùng nằm gọn trong một góc bẹt","en":"Two angles sharing one vertex and lying together inside a straight angle","loi":{"vi":"Cách này gộp chung hai góc có chung đỉnh. Hãy chia một góc bẹt 180° thành hai góc 40° và 140° để thử lại nhận định này.","en":"This only uses a shared vertex. Split a 180° straight angle into 40° and 140° to test whether the conclusion still holds."}}],
          {"vi":"Theo tính chất hai đường thẳng song song, một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau. Ba phương án còn lại đều có thể vẽ phản ví dụ hai góc không bằng nhau.","en":"When a line cuts two parallel lines, corresponding angles are equal. Each of the other three options allows a counterexample with unequal angles."}),
        q("thm-gtkl-tt4", "m7-theorems", 3,
          {"vi":"Tách giả thiết (GT) và kết luận (KL) cho định lí: «Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia». Dòng nào trong bảng viết đúng?","en":"Split the hypothesis (GT) and conclusion (KL) for: 'A line perpendicular to one of two parallel lines is perpendicular to the other.' Which row in the table is right?"},
          {"vi":"Dòng 1 trong bảng","en":"Row 1 in the table"},
          [{"vi":"Dòng 2 trong bảng","en":"Row 2 in the table","loi":{"vi":"Cách này chưa phân biệt điều cho trước với điều phải suy ra. Hãy đọc lại vế trước chữ «thì» và vế sau chữ «thì» trong câu định lí.","en":"This mixes up what is given with what is concluded. Re-read the part before 'is' and the part after it in the theorem."}},
            {"vi":"Dòng 3 trong bảng","en":"Row 3 in the table","loi":{"vi":"Cách này mới lấy một phần điều kiện cho trước. Hãy kiểm tra xem nếu chỉ biết hai đường a và b song song thì đường c có chắc vuông góc với b không.","en":"This uses only part of the given information. Check whether knowing just that a and b are parallel guarantees c is perpendicular to b."}},
            {"vi":"Dòng 4 trong bảng","en":"Row 4 in the table","loi":{"vi":"Cách này ghép lệch cả phần cho trước lẫn phần suy ra. Hãy vẽ hai đường thẳng song song a, b và đường c vuông góc a để xem điều gì cho sẵn.","en":"This mismatches both the given part and the conclusion. Sketch parallel lines a, b and line c perpendicular to a to see what is given."}}],
          {"vi":"Phần cho trước (GT) gồm hai điều kiện: a // b và c ⊥ a. Phần suy ra (KL) là c ⊥ b. Chỉ dòng 1 ghi đủ GT và đúng KL.","en":"The given part (GT) has two conditions: a // b and c ⊥ a. The conclusion (KL) is c ⊥ b. Only row 1 states both accurately."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"GT","en":"GT"},{"vi":"KL","en":"KL"}],"hang":[["1","a//b, c⊥a","c ⊥ b"],["2","c ⊥ b","a//b, c⊥a"],["3","a // b","c ⊥ b"],["4","c ⊥ a","a // b"]],"alt":{"vi":"Bảng 4 dòng ghi GT và KL: dòng 1 GT a//b, c⊥a và KL c⊥b; dòng 2 GT c⊥b và KL a//b, c⊥a; dòng 3 GT a//b và KL c⊥b; dòng 4 GT c⊥a và KL a//b.","en":"A 4-row table of GT and KL: row 1 GT a//b, c⊥a, KL c⊥b; row 2 GT c⊥b, KL a//b, c⊥a; row 3 GT a//b, KL c⊥b; row 4 GT c⊥a, KL a//b."}}),
        q("thm-proof-tt3", "m7-theorems", 0,
          {"vi":"Trong hình có hai đường thẳng song song bị một đường thẳng cắt, biết góc 5 bằng 112°. Để chứng minh góc 2 bằng 68°, bước nối nào sau đây có căn cứ đúng?","en":"Two parallel lines are cut by a transversal as shown, with angle 5 equal to 112°. To prove angle 2 is 68°, which bridging step has valid reasons?"},
          {"vi":"Tính góc 1 bằng 112° nhờ đồng vị, rồi tính góc 2 kề bù","en":"Find angle 1 is 112° as corresponding, then angle 2 as supplementary"},
          [{"vi":"Suy ra góc 2 bằng góc 5 vì đối đỉnh, rồi lấy 180° trừ 112°","en":"Claim angle 2 equals angle 5 as vertical, then take 180° minus 112°","loi":{"vi":"Cách này gọi sai tên cặp góc. Hãy nhìn hai giao điểm trên hình xem góc 2 và góc 5 có chung đỉnh không.","en":"This misnames the angle pair. Look at the two intersections to check whether angle 2 and angle 5 share a vertex."}},
            {"vi":"Dùng luôn góc 2 bằng 68° để suy ra góc 1 bằng 112° vì kề bù","en":"Assume angle 2 is 68° first to deduce angle 1 is 112° as supplementary","loi":{"vi":"Cách này lấy ngay điều cần chứng minh làm bước xuất phát. Trong chứng minh, mỗi bước chỉ được dùng giả thiết đã cho hoặc điều đã suy ra trước đó.","en":"This starts from the statement to be proved. A valid proof can only build on the given facts or earlier proven steps."}},
            {"vi":"Đặt thước đo góc lên hình vẽ thấy góc 2 bằng đúng 68° nên đúng","en":"Place a protractor on the diagram and read angle 2 as 68° to conclude","loi":{"vi":"Cách này dựa vào đo trực tiếp trên một hình minh hoạ. Chứng minh cần lập luận từ giả thiết và tính chất đã học, không dùng phép đo.","en":"This relies on measuring one drawing. A proof must reason from given facts and known properties rather than measuring."}}],
          {"vi":"Vì hai đường thẳng song song nên góc 1 = góc 5 = 112° (đồng vị). Vì góc 1 và góc 2 kề bù nên góc 2 = 180° − 112° = 68°.","en":"Since the lines are parallel, angle 1 = angle 5 = 112° (corresponding). Since angles 1 and 2 are adjacent supplementary, angle 2 = 180° − 112° = 68°."},
          {"loai":"hai-duong","goc":112,"chu":{"1":"1","2":"?","5":"112°"},"alt":{"vi":"Hai đường thẳng song song bị một đường thẳng cắt. Ở giao điểm trên ghi góc 1 và dấu chấm hỏi ở góc 2; ở giao điểm dưới ghi góc 5 là 112°.","en":"Two parallel lines cut by a transversal. At the top intersection angle 1 is labelled 1 and angle 2 is ?; at the bottom intersection angle 5 is 112°."}}),
        q("thm-proof-tt4", "m7-theorems", 2,
          {"vi":"Cho hai đường thẳng cắt nhau tạo bốn góc 1, 2, 3, 4 theo vòng tròn. Thảo chứng minh góc 1 bằng góc 3 theo sơ đồ dưới. Lập luận bắt đầu sai từ bước nào?","en":"Two intersecting lines form angles 1, 2, 3, 4 in order around the vertex. Thao proves angle 1 equals angle 3 in the steps below. Which step first goes wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Cách này nghi ngờ quan hệ hai góc nằm cạnh nhau trên một đường thẳng. Hãy vẽ hai đường cắt nhau với góc 1 bằng 50° rồi kiểm tra từng ô.","en":"This doubts the relation between two adjacent angles on a line. Sketch two intersecting lines with angle 1 at 50° and check each box."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Cách này chưa kiểm tra kĩ tính đúng sai của các ô đứng trước. Hãy thử đặt góc 1 bằng 50°, tính góc 2 và góc 3 rồi rà từng ô.","en":"This skips checking whether earlier boxes hold. Try setting angle 1 to 50°, find angles 2 and 3, and test each box in order."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Cách này thấy kết luận cuối đúng nên tin cả sơ đồ. Hãy lấy ví dụ góc 1 bằng 50°, tính số đo các góc còn lại rồi kiểm tra từng ô.","en":"This accepts every step because the final line is true. Test with angle 1 equal to 50°, find the other angles, and check each box."}}],
          {"vi":"Góc 1 và góc 2 kề bù nên tổng bằng 180° (bước 1 đúng). Nhưng điều đó không suy ra góc 2 bằng góc 3; ví dụ góc 1 = 50° thì góc 2 = 130° còn góc 3 = 50°. Lập luận sai từ bước 2.","en":"Angles 1 and 2 are adjacent supplementary (step 1 is valid). That does not make angle 2 equal angle 3; if angle 1 = 50°, angle 2 = 130° while angle 3 = 50°. The proof fails at step 2."},
          {"loai":"day","o":[{"vi":"B1: Góc 1 kề bù góc 2","en":"S1: Angle 1 & 2 supplementary"},{"vi":"B2: Nên góc 2 bằng góc 3","en":"S2: So angle 2 equals 3"},{"vi":"B3: Vậy góc 1 bằng góc 3","en":"S3: Thus angle 1 equals 3"}],"alt":{"vi":"Sơ đồ ba bước nối bằng mũi tên: B1 góc 1 kề bù góc 2; B2 nên góc 2 bằng góc 3; B3 vậy góc 1 bằng góc 3.","en":"A 3-step flowchart: S1 angle 1 and 2 are supplementary; S2 so angle 2 equals 3; S3 thus angle 1 equals 3."}}),
        q("m7-pk-direct-tt3", "m7-paper-stack", 2,
          {"vi":"Mỗi tấm thẻ bài giấy dày 0,25 mm. Một xấp thẻ giống nhau được đặt dọc theo thước cm như hình vẽ. Xấp thẻ đó có bao nhiêu tấm?","en":"Each paper card is 0.25 mm thick. A stack of identical cards is placed along a cm ruler as shown. How many cards are in the stack?"},
          {"vi":"260 tấm","en":"260 cards"},
          [{"vi":"340 tấm","en":"340 cards","loi":{"vi":"Cách này đọc thẳng vạch cuối của xấp thẻ mà chưa trừ vạch bắt đầu. Hãy nhìn kĩ đầu trái của xấp thẻ đang đặt ở vạch mấy cm.","en":"This reads the right end mark without subtracting the starting mark. Check which cm mark the left end of the stack sits on."}},
            {"vi":"26 tấm","en":"26 cards","loi":{"vi":"Cách này chưa đổi hai số đo về cùng một đơn vị độ dài. Hãy nhớ 1 cm bằng 10 mm trước khi tính số tấm thẻ.","en":"This mixes two different length units. Remember 1 cm equals 10 mm before computing the number of cards."}},
            {"vi":"240 tấm","en":"240 cards","loi":{"vi":"Cách này làm tròn vạch cuối bỏ mất phần nửa cm. Hãy đọc chính xác vạch ở đầu phải của xấp thẻ trên thước rồi tính lại.","en":"This drops the half-centimetre at the right end. Read the exact mark at the right edge of the stack and recalculate."}}],
          {"vi":"Chiều dày xấp thẻ là 8,5 − 2 = 6,5 cm = 65 mm. Số tấm thẻ là 65 : 0,25 = 260 tấm.","en":"The stack thickness is 8.5 − 2 = 6.5 cm = 65 mm. The number of cards is 65 ÷ 0.25 = 260 cards."},
          {"loai":"thuoc","dai":10,"tu":2,"den":8.5,"nhan":{"vi":"Xấp thẻ","en":"Card stack"},"alt":{"vi":"Thước thẳng dài 10 cm, xấp thẻ nằm từ vạch 2 cm tới vạch 8,5 cm.","en":"A 10 cm ruler with a card stack extending from the 2 cm mark to the 8.5 cm mark."}}),
        q("m7-pk-direct-tt4", "m7-paper-stack", 0,
          {"vi":"Dùng thước có sai số đọc 0,5 mm để đo chồng giấy gói quà dày khoảng 0,1 mm mỗi tờ. Muốn sai số của một tờ không quá 0,002 mm và chồng giấy cao không quá 30 mm, nên chọn cách nào?","en":"A ruler with 0.5 mm reading error measures sheets about 0.1 mm thick. To keep per-sheet error at most 0.002 mm and stack height at most 30 mm, which plan works?"},
          {"vi":"Cách C","en":"Plan C"},
          [{"vi":"Cách A","en":"Plan A","loi":{"vi":"Số tờ ở cách này tuy gọn nhưng sai số ứng với mỗi tờ vẫn còn lớn. Hãy kiểm tra lại sai số một tờ giấy khi đo bằng số tờ này.","en":"This stack is compact, but the per-sheet error is still too large. Recheck the error per sheet for this stack size."}},
            {"vi":"Cách B","en":"Plan B","loi":{"vi":"Cách này mới đạt điều kiện chiều cao, còn sai số cho một tờ vẫn vượt mức cho phép. Hãy kiểm tra lại sai số ứng với mỗi tờ ở cách này.","en":"This meets the height limit, but its per-sheet error still exceeds the target. Recheck the error per sheet for this plan."}},
            {"vi":"Cách D","en":"Plan D","loi":{"vi":"Cách này cho sai số rất nhỏ nhưng lại bỏ sót điều kiện thứ hai. Hãy đối chiếu chiều cao chồng giấy ở bảng với giới hạn 30 mm.","en":"This gives a very small error but misses the second requirement. Compare the stack height in the table against the 30 mm limit."}}],
          {"vi":"Để sai số mỗi tờ không quá 0,002 mm cần ít nhất 0,5 : 0,002 = 250 tờ. Trong các cách từ 250 tờ trở lên, chỉ cách C có chiều cao 25 mm không vượt quá 30 mm.","en":"Keeping per-sheet error at most 0.002 mm requires at least 0.5 ÷ 0.002 = 250 sheets. Among plans with at least 250 sheets, only Plan C has height 25 mm within 30 mm."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Plan"},{"vi":"Số tờ","en":"Sheets"},{"vi":"Cao","en":"Height"}],"hang":[["A","125","12,5 mm"],["B","200","20 mm"],["C","250","25 mm"],["D","400","40 mm"]],"alt":{"vi":"Bảng 4 cách đo giấy: A 125 tờ cao 12,5 mm; B 200 tờ cao 20 mm; C 250 tờ cao 25 mm; D 400 tờ cao 40 mm.","en":"Table of 4 plans: A 125 sheets 12.5 mm; B 200 sheets 20 mm; C 250 sheets 25 mm; D 400 sheets 40 mm."}}),
        q("m7-pk-cover-tt3", "m7-paper-stack", 3,
          {"vi":"Một cuốn sổ bìa cứng dày 20,4 mm gồm hai tấm bìa giống nhau, mỗi tấm dày 1,8 mm, và các tờ ruột dày 0,12 mm mỗi tờ. Cuốn sổ có bao nhiêu tờ ruột?","en":"A hardcover notebook is 20.4 mm thick, with two identical covers of 1.8 mm each and inner sheets of 0.12 mm each. How many inner sheets does it have?"},
          {"vi":"140 tờ","en":"140 sheets"},
          [{"vi":"155 tờ","en":"155 sheets","loi":{"vi":"Cách này mới trừ một tấm bìa. Hãy nhớ cuốn sổ có cả bìa trước lẫn bìa sau rồi nhân thử kết quả với 0,12 mm và cộng hai bìa.","en":"This subtracts only one cover. Remember a notebook has both front and back covers, then test by multiplying by 0.12 mm and adding both covers."}},
            {"vi":"170 tờ","en":"170 sheets","loi":{"vi":"Cách này chia thẳng độ dày cả cuốn cho 0,12 mm mà quên phần bìa. Hãy thử cộng thêm độ dày hai tấm bìa xem tổng có vượt 20,4 mm không.","en":"This divides the whole thickness by 0.12 mm without removing the covers. Add the two covers back to see if the total exceeds 20.4 mm."}},
            {"vi":"280 tờ","en":"280 sheets","loi":{"vi":"Số này là số trang (hai mặt) chứ không phải số tờ giấy. Hãy lấy kết quả nhân với 0,12 mm xem phần ruột có vượt cả độ dày cuốn sổ không.","en":"This counts pages (two sides) instead of sheets. Multiply this number by 0.12 mm to see if the paper alone exceeds the notebook thickness."}}],
          {"vi":"Hai tấm bìa dày 2 · 1,8 = 3,6 mm. Phần ruột dày 20,4 − 3,6 = 16,8 mm. Số tờ ruột là 16,8 : 0,12 = 140 tờ.","en":"The two covers are 2 · 1.8 = 3.6 mm thick. The inner sheets are 20.4 − 3.6 = 16.8 mm thick, giving 16.8 ÷ 0.12 = 140 sheets."}),
        q("m7-pk-cover-tt4", "m7-paper-stack", 1,
          {"vi":"Hai cuốn sổ dùng cùng loại bìa và giấy: cuốn 80 tờ dày 12 mm, cuốn 160 tờ dày 20 mm. Tuấn tính độ dày một tấm bìa theo sơ đồ dưới. Lời giải sai ở bước nào?","en":"Two notebooks share the same covers and paper: 80 sheets is 12 mm thick, 160 sheets is 20 mm thick. Tuan finds one cover's thickness below. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Cách này nghi ngờ phép so sánh hai cuốn sổ. Hãy dùng kết quả cuối trong sơ đồ cộng lại hai tấm bìa và 80 tờ ruột rồi so với 12 mm.","en":"This doubts comparing the two notebooks. Use the numbers in the diagram to add two covers plus 80 sheets and compare with 12 mm."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Cách này nghi ngờ độ dày một tờ giấy. Hãy lấy độ dày một tờ và độ dày một bìa trong sơ đồ lắp lại cuốn 80 tờ xem có ra 12 mm không.","en":"This doubts the single-sheet thickness. Reconstruct the 80-sheet notebook using the sheet and cover values from the steps and check against 12 mm."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Cách này tin mọi bước đều khớp. Hãy tự thử cộng hai tấm bìa và 80 tờ giấy theo kết quả trong sơ đồ xem tổng có bằng 12 mm không.","en":"This assumes every step fits. Try adding two covers and 80 sheets using the diagram's values to see if the total equals 12 mm."}}],
          {"vi":"Hiệu hai cuốn là 80 tờ dày 8 mm nên mỗi tờ dày 0,1 mm (bước 1 và 2 đúng). Phần bìa của cuốn 80 tờ là 12 − 8 = 4 mm gồm hai tấm bìa, nên một tấm bìa chỉ dày 2 mm. Bước 3 sai.","en":"The difference is 80 sheets = 8 mm, so one sheet is 0.1 mm (steps 1 and 2 are right). The remaining 12 − 8 = 4 mm is two covers, so one cover is 2 mm. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Hiệu 80 tờ dày 8 mm","en":"S1: 80 extra sheets = 8 mm"},{"vi":"B2: Một tờ dày 0,1 mm","en":"S2: One sheet = 0.1 mm"},{"vi":"B3: Một bìa dày 4 mm","en":"S3: One cover = 4 mm"}],"alt":{"vi":"Sơ đồ ba bước: B1 hiệu 80 tờ dày 8 mm; B2 một tờ dày 0,1 mm; B3 một bìa dày 4 mm.","en":"A 3-step flowchart: S1 80 extra sheets = 8 mm; S2 one sheet = 0.1 mm; S3 one cover = 4 mm."}})
      ]
    },
    {
      id: "toan7-hb-duong-trong-tam-giac", title: {"vi":"Toán 7 · Hai bước: các đường đặc biệt của tam giác","en":"Maths 7 · Two steps: special lines in a triangle"}, goal: GOAL,
      levels: [
        lv("tm-centroid", "Trung tuyến và trọng tâm", "Medians and the centroid"),
        lv("tm-bisector", "Giao điểm ba đường phân giác", "The point where the three angle bisectors meet"),
        lv("tm-tell", "Trọng tâm với giao điểm ba đường phân giác", "Telling the centroid from the bisector point"),
        lv("alt-foot", "Đường cao và trực tâm, nhất là trong tam giác tù", "Altitudes and the orthocentre, especially in obtuse triangles"),
        lv("alt-circum", "Điểm cách đều ba đỉnh (giao ba đường trung trực)", "The point equally far from the three vertices (where the perpendicular bisectors meet)")
      ],
      questions: [
        q("tm-centroid-tt3", "m7-triangle-medians-bisectors", 1,
          {"vi":"Tấm bìa tam giác DEF có trung tuyến DK và trọng tâm G. Biết đoạn GD dài hơn đoạn GK là 9 cm. Độ dài cả trung tuyến DK bằng bao nhiêu?","en":"Triangular cardboard DEF has median DK and centroid G. Segment GD is 9 cm longer than segment GK. What is the full length of median DK?"},
          {"vi":"27 cm","en":"27 cm"},
          [{"vi":"18 cm","en":"18 cm","loi":{"vi":"Số này mới là độ dài một đoạn trên trung tuyến chứ chưa phải cả trung tuyến DK. Hãy vẽ đoạn DK chia làm 3 phần bằng nhau để thử lại.","en":"This is only one part of the median rather than the whole median DK. Draw DK split into 3 equal parts to check."}},
            {"vi":"13,5 cm","en":"13.5 cm","loi":{"vi":"Cách này coi 9 cm là độ dài đoạn GD thay vì hiệu GD − GK. Hãy tính lại GD và GK từ số này xem hiệu của chúng có bằng 9 cm không.","en":"This treats 9 cm as GD instead of the difference GD − GK. Find GD and GK from this value to see if their difference is 9 cm."}},
            {"vi":"36 cm","en":"36 cm","loi":{"vi":"Cách này chia trung tuyến thành 4 phần bằng nhau thay vì 3 phần. Hãy lấy 2/3 và 1/3 của số này rồi trừ nhau xem có ra 9 cm không.","en":"This splits the median into 4 equal parts instead of 3. Take 2/3 and 1/3 of this value and subtract to check against 9 cm."}}],
          {"vi":"Vì G là trọng tâm nên GD = 2/3 · DK và GK = 1/3 · DK. Hiệu GD − GK = 1/3 · DK = 9 cm, suy ra DK = 3 · 9 = 27 cm.","en":"Since G is the centroid, GD = 2/3 · DK and GK = 1/3 · DK. Thus GD − GK = 1/3 · DK = 9 cm, so DK = 3 · 9 = 27 cm."}),
        q("tm-centroid-tt4", "m7-triangle-medians-bisectors", 3,
          {"vi":"Bốn mảnh gỗ tam giác ABC có điểm G nằm trên trung tuyến AM với số đo như bảng. Mảnh nào vừa có G đúng là trọng tâm vừa có trung tuyến AM dài hơn 18 cm?","en":"Four triangular wood pieces ABC have point G on median AM as listed. Which piece has G as the true centroid and median AM longer than 18 cm?"},
          {"vi":"Mảnh P3","en":"Piece P3"},
          [{"vi":"Mảnh P1","en":"Piece P1","loi":{"vi":"Mảnh này thoả tỉ lệ trọng tâm nhưng chưa đạt điều kiện thứ hai. Hãy cộng AG và GM của mảnh này rồi so với 18 cm.","en":"This piece fits the centroid ratio but misses the second requirement. Add AG and GM here and compare with 18 cm."}},
            {"vi":"Mảnh P2","en":"Piece P2","loi":{"vi":"Mảnh này đủ chiều dài trung tuyến nhưng tỉ lệ hai đoạn chưa đúng. Hãy so sánh AG với hai lần GM ở mảnh này.","en":"This piece has a long enough median, but the segment ratio does not match. Compare AG with twice GM in this row."}},
            {"vi":"Mảnh P4","en":"Piece P4","loi":{"vi":"Cách này đảo ngược vị trí đỉnh với trung điểm cạnh đối diện. Trọng tâm nằm gần trung điểm hơn hay gần đỉnh hơn?","en":"This swaps the vertex and the opposite midpoint. Is the centroid closer to the midpoint or to the vertex?"}}],
          {"vi":"Trọng tâm G thoả AG = 2 · GM và AM = AG + GM. Mảnh P3 có 14 = 2 · 7 và AM = 14 + 7 = 21 cm (lớn hơn 18 cm), đạt cả hai điều kiện.","en":"Centroid G satisfies AG = 2 · GM and AM = AG + GM. Piece P3 has 14 = 2 · 7 and AM = 14 + 7 = 21 cm (longer than 18 cm), meeting both conditions."},
          {"loai":"bang","cot":[{"vi":"Mảnh","en":"Piece"},{"vi":"AG","en":"AG"},{"vi":"GM","en":"GM"}],"hang":[["P1","10 cm","5 cm"],["P2","12 cm","8 cm"],["P3","14 cm","7 cm"],["P4","7 cm","14 cm"]],"alt":{"vi":"Bảng 4 mảnh gỗ ghi AG và GM: P1 có 10 cm và 5 cm; P2 có 12 cm và 8 cm; P3 có 14 cm và 7 cm; P4 có 7 cm và 14 cm.","en":"Table of 4 pieces with AG and GM: P1 10 cm, 5 cm; P2 12 cm, 8 cm; P3 14 cm, 7 cm; P4 7 cm, 14 cm."}}),
        q("tm-bisector-tt3", "m7-triangle-medians-bisectors", 0,
          {"vi":"Trong tam giác ABC, hai đường phân giác của góc B và góc C cắt nhau tại I. Biết góc BIC bằng 115°. Số đo góc A bằng bao nhiêu?","en":"In triangle ABC, the angle bisectors of angles B and C meet at I. Given angle BIC is 115°, what is the measure of angle A?"},
          {"vi":"50°","en":"50°"},
          [{"vi":"65°","en":"65°","loi":{"vi":"Số này mới là tổng hai nửa góc B và C trong tam giác IBC. Hãy thử tính ngược lại góc BIC từ số đo này xem có khớp 115° không.","en":"This is only the sum of half of angles B and C inside triangle IBC. Work backward from this angle to see if angle BIC matches 115°."}},
            {"vi":"130°","en":"130°","loi":{"vi":"Số này là tổng góc B và góc C chứ chưa phải góc A. Hãy kiểm tra xem nếu góc A bằng số này thì tổng ba góc tam giác ABC ra sao.","en":"This is the sum of angles B and C rather than angle A. Check what happens to the angle sum of triangle ABC if angle A has this measure."}},
            {"vi":"25°","en":"25°","loi":{"vi":"Cách này chia đôi thêm một lần không cần thiết. Hãy thử tính ngược góc BIC từ số đo góc A này xem có ra 115° không.","en":"This divides by 2 an extra time. Work backward from this angle A to compute angle BIC and check whether you get 115°."}}],
          {"vi":"Trong tam giác IBC có tổng hai góc tại B và C là 180° − 115° = 65°. Do BI, CI là phân giác nên góc B + góc C = 2 · 65° = 130°. Vậy góc A = 180° − 130° = 50°.","en":"In triangle IBC, the two base angles sum to 180° − 115° = 65°. Since BI and CI bisect B and C, B + C = 2 · 65° = 130°. Thus A = 180° − 130° = 50°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[50,70,60],"chu":["?","",""],"alt":{"vi":"Tam giác ABC có dấu chấm hỏi ở góc A, hai góc B và C để trống.","en":"Triangle ABC with a question mark at angle A and angles B and C left blank."}}),
        q("tm-bisector-tt4", "m7-triangle-medians-bisectors", 2,
          {"vi":"Khu vườn tam giác MNP có độ dài ba cạnh như hình. Linh nói: «Giao điểm I của ba đường phân giác nằm gần cạnh MN hơn vì cạnh MN ngắn nhất». Nhận xét của Linh đúng hay sai?","en":"Triangular garden MNP has side lengths as shown. Linh says: 'The meeting point I of the three angle bisectors is closer to MN because MN is shortest.' Is Linh right?"},
          {"vi":"Sai, vì giao điểm ba phân giác luôn cách đều ba cạnh","en":"False, because the three angle bisectors meet equidistant from all sides"},
          [{"vi":"Đúng, vì cạnh dài hơn thì khoảng cách tới I lớn hơn","en":"True, because a longer side has a greater distance to point I","loi":{"vi":"Cách này đoán khoảng cách theo độ dài cạnh. Hãy nhớ lại tính chất chung của điểm nằm trên đường phân giác của một góc.","en":"This guesses distances from side lengths. Recall the property shared by every point on an angle bisector."}},
            {"vi":"Sai, vì I luôn cách đều ba đỉnh M, N và P","en":"False, because point I is always equidistant from vertices M, N, P","loi":{"vi":"Cách này nhầm tính chất của đường phân giác với đường trung trực. Điểm trên phân giác cách đều hai cạnh của góc hay hai đầu đoạn thẳng?","en":"This confuses angle bisectors with perpendicular bisectors. Is a point on an angle bisector equidistant from the sides or the vertices?"}},
            {"vi":"Chưa kết luận được vì đề chưa cho số đo ba góc","en":"Cannot be decided without knowing the measures of the three angles","loi":{"vi":"Tính chất giao điểm ba đường phân giác đúng cho mọi tam giác mà không phụ thuộc số đo góc. Hãy xem lại định lí về ba đường phân giác.","en":"The angle-bisector concurrence property holds for every triangle regardless of angle measures. Review the theorem on three angle bisectors."}}],
          {"vi":"Giao điểm I của ba đường phân giác luôn cách đều ba cạnh của tam giác, dù ba cạnh dài ngắn khác nhau. Vì vậy nhận xét của Linh là sai.","en":"The meeting point I of the three angle bisectors is always equidistant from all three sides, no matter their lengths. So Linh's statement is false."},
          {"loai":"tam-giac","dinh":["M","N","P"],"canh":[8,12,10],"chu":["8 m","12 m","10 m"],"alt":{"vi":"Tam giác MNP có cạnh MN dài 8 m, cạnh NP dài 12 m và cạnh PM dài 10 m.","en":"Triangle MNP with MN = 8 m, NP = 12 m, and PM = 10 m."}}),
        q("tm-tell-tt3", "m7-triangle-medians-bisectors", 2,
          {"vi":"Đặt đầu bút chì vào điểm K trên tấm bìa tam giác ABC thì bìa nằm ngang thăng bằng, đồng thời K cách đều cả ba cạnh AB, BC, CA. Tam giác ABC là loại tam giác nào?","en":"Balancing cardboard triangle ABC on a pencil tip at K keeps it level, and K is also equidistant from sides AB, BC, and CA. What kind of triangle is ABC?"},
          {"vi":"Tam giác đều có ba cạnh bằng nhau","en":"An equilateral triangle with three equal sides"},
          [{"vi":"Tam giác cân bất kì không cần đều","en":"Any isosceles triangle without being equilateral","loi":{"vi":"Trong tam giác cân không đều, hai điểm đó cùng nằm trên trục đối xứng nhưng không trùng nhau. Hãy thử vẽ một tam giác cân thật nhọn để thấy hai điểm tách ra.","en":"In a non-equilateral isosceles triangle, both points lie on the symmetry line but stay apart. Sketch a very tall isosceles triangle to see them separate."}},
            {"vi":"Tam giác vuông tại một đỉnh bất kì","en":"A right triangle at any vertex","loi":{"vi":"Hãy thử vẽ một tam giác vuông có hai cạnh góc vuông dài 6 cm và 8 cm để thấy trọng tâm và giao điểm phân giác nằm ở hai vị trí khác nhau.","en":"Try sketching a right triangle with legs 6 cm and 8 cm to see that the centroid and incentre sit at different spots."}},
            {"vi":"Tam giác nhọn bất kì có ba góc nhọn","en":"Any acute triangle with three acute angles","loi":{"vi":"Hai điểm này chỉ cùng nằm trong tam giác nhọn chứ không tự động trùng nhau. Hãy nhớ trường hợp đặc biệt nào khiến hai điểm đó trùng một chỗ.","en":"Both points lie inside an acute triangle, but they do not automatically coincide. Recall which special triangle makes them the same point."}}],
          {"vi":"Tấm bìa thăng bằng tại K nên K là trọng tâm. Đồng thời K cách đều ba cạnh nên K là giao điểm ba phân giác. Hai điểm này trùng nhau khi tam giác ABC là tam giác đều.","en":"Balancing at K means K is the centroid; being equidistant from all three sides means K is the meeting point of the angle bisectors. They coincide when ABC is equilateral."}),
        q("tm-tell-tt4", "m7-triangle-medians-bisectors", 0,
          {"vi":"Một câu lạc bộ cắt tấm biển gỗ tam giác không đều. Để treo biển nằm ngang tại một điểm, Mai vẽ hai đường phân giác lấy giao điểm I rồi khoan lỗ. Cách làm của Mai sai ở đâu?","en":"A club cuts a scalene wooden triangle sign. To hang it level from one point, Mai finds the meeting point I of two angle bisectors and drills there. What is wrong?"},
          {"vi":"I cách đều ba cạnh chứ không phải trọng tâm giữ thăng bằng","en":"I is equidistant from the sides, not the centroid for balance"},
          [{"vi":"Mai cần vẽ đủ cả ba phân giác mới xác định đúng điểm treo","en":"Mai must draw all three angle bisectors to find the hanging point","loi":{"vi":"Ba đường phân giác đồng quy nên hai đường đã xác định đúng điểm I rồi. Vấn đề là điểm I có phải điểm giữ thăng bằng không.","en":"Three angle bisectors are concurrent, so two already locate I. The issue is whether point I actually balances the sign."}},
            {"vi":"Điểm I nằm ngoài tấm biển gỗ nên không khoan được lỗ treo","en":"Point I lies outside the wooden sign so a hole cannot be drilled","loi":{"vi":"Hãy kiểm tra lại vị trí giao điểm ba đường phân giác trong mọi tam giác xem nó nằm trong hay nằm ngoài tam giác.","en":"Check whether the intersection of three angle bisectors lies inside or outside any triangle."}},
            {"vi":"Điểm treo thăng bằng phải là giao điểm ba đường trung trực","en":"The balance point must be the intersection of perpendicular bisectors","loi":{"vi":"Cách này nhầm sang điểm cách đều ba đỉnh. Hãy phân biệt ba điểm đặc biệt: trọng tâm, giao ba phân giác và giao ba trung trực.","en":"This confuses balance with being equidistant from the three vertices. Distinguish centroid, angle-bisector centre, and circumcentre."}}],
          {"vi":"Để tấm biển nằm ngang thăng bằng, cần khoan tại trọng tâm (giao điểm ba đường trung tuyến). Giao điểm ba phân giác I chỉ cách đều ba cạnh nên biển tam giác không đều sẽ bị nghiêng.","en":"To hang level, the hole must be at the centroid (intersection of medians). The angle-bisector centre I is equidistant from the sides, so a scalene sign will tilt."}),
        q("alt-foot-tt3", "m7-triangle-perpendicular-altitudes", 3,
          {"vi":"Tam giác PQR có góc Q bằng 32° như hình minh hoạ. Để trực tâm H nằm bên ngoài tam giác và góc R nhỏ hơn góc P, số đo góc R có thể là giá trị nào?","en":"Triangle PQR has angle Q equal to 32° as shown. For orthocentre H to lie outside the triangle with angle R smaller than angle P, which value can angle R be?"},
          {"vi":"38°","en":"38°"},
          [{"vi":"58°","en":"58°","loi":{"vi":"Hãy tính số đo góc P ứng với giá trị này rồi kiểm tra xem trực tâm nằm ngoài tam giác hay trùng vào một đỉnh.","en":"Find angle P for this choice and check whether the orthocentre lies outside the triangle or right on a vertex."}},
            {"vi":"68°","en":"68°","loi":{"vi":"Hãy tính góc P còn lại xem tam giác khi đó có góc nào lớn hơn 90° không. Trực tâm nằm ngoài ở loại tam giác nào?","en":"Compute the remaining angle P to see if any angle exceeds 90°. In what type of triangle does the orthocentre lie outside?"}},
            {"vi":"74°","en":"74°","loi":{"vi":"Thử tính góc P từ 180° trừ góc Q và góc R: cả ba góc lúc này đều nhọn nên trực tâm sẽ nằm ở đâu?","en":"Subtract angles Q and R from 180° to find angle P: all three angles are acute here, so where does the orthocentre lie?"}}],
          {"vi":"Trực tâm H nằm ngoài khi tam giác PQR là tam giác tù. Tổng góc P + góc R = 180° − 32° = 148°. Với góc R = 38° thì góc P = 148° − 38° = 110° (góc tù), thoả cả hai điều kiện.","en":"Orthocentre H lies outside when triangle PQR is obtuse. Here P + R = 180° − 32° = 148°. With R = 38°, angle P = 148° − 38° = 110° (obtuse), meeting both conditions."},
          {"loai":"tam-giac-goc","dinh":["P","Q","R"],"goc":[110,32,38],"chu":["","32°","?"],"alt":{"vi":"Tam giác PQR có góc Q ghi 32°, góc R ghi dấu chấm hỏi và góc P để trống.","en":"Triangle PQR with angle Q labelled 32°, angle R labelled ?, and angle P blank."}}),
        q("alt-foot-tt4", "m7-triangle-perpendicular-altitudes", 1,
          {"vi":"Tam giác DEF có cạnh EF dài 12 cm, đường cao từ D xuống EF dài 5 cm và cạnh DF dài 10 cm. Đạt tính đường cao từ E xuống DF theo sơ đồ dưới. Lời giải sai ở bước nào?","en":"Triangle DEF has side EF = 12 cm, altitude from D to EF = 5 cm, and side DF = 10 cm. Dat finds the altitude from E to DF below. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Cách này nghi ngờ bước tính diện tích ban đầu. Hãy lấy cạnh DF nhân với kết quả đường cao cuối rồi chia đôi xem có khớp diện tích tam giác không.","en":"This doubts the initial area step. Multiply side DF by the final altitude result and halve it to see if it matches the triangle's area."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Cách này mới nhìn dòng kết luận mà chưa kiểm tra phép tính trước đó. Hãy thử tính lại diện tích tam giác từ cạnh DF và đường cao 3 cm.","en":"This checks only the final line without testing earlier work. Recalculate the triangle's area using side DF and an altitude of 3 cm."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Cách này tin mọi bước đều khớp. Hãy thử tính diện tích tam giác bằng cạnh DF = 10 cm cùng đường cao 3 cm rồi so với diện tích tính từ cạnh EF.","en":"This assumes all steps match. Compute the area using DF = 10 cm with altitude 3 cm and compare it to the area from side EF."}}],
          {"vi":"Diện tích tam giác DEF là (12 · 5) : 2 = 30 cm² (bước 1 đúng). Khi tìm đường cao hạ xuống DF, phải lấy 2 · 30 : 10 = 6 cm, không phải 30 : 10. Vậy bước 2 sai.","en":"The area of DEF is (12 · 5) ÷ 2 = 30 cm² (step 1 is right). The altitude to DF is 2 · 30 ÷ 10 = 6 cm, not 30 ÷ 10. So step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Diện tích là 30 cm²","en":"S1: Area is 30 cm²"},{"vi":"B2: Đường cao = 30 : 10","en":"S2: Altitude = 30 ÷ 10"},{"vi":"B3: Kết luận đường cao 3 cm","en":"S3: Conclude altitude is 3 cm"}],"alt":{"vi":"Sơ đồ ba bước: B1 diện tích là 30 cm²; B2 đường cao = 30 : 10; B3 kết luận đường cao 3 cm.","en":"A 3-step flowchart: S1 area is 30 cm²; S2 altitude = 30 ÷ 10; S3 conclude altitude is 3 cm."}}),
        q("alt-circum-tt3", "m7-triangle-perpendicular-altitudes", 1,
          {"vi":"Trạm phát wifi đặt tại giao điểm O của ba đường trung trực tam giác ABC. Tổng chiều dài ba đoạn cáp thẳng nối O tới A, B, C là 54 m, đã gồm 1,5 m dây dư ở mỗi đoạn. Khoảng cách OA bằng bao nhiêu?","en":"A Wi-Fi router sits at O, the meeting point of triangle ABC's perpendicular bisectors. Three straight cables from O to A, B, C total 54 m, including 1.5 m extra slack on each. What is distance OA?"},
          {"vi":"16,5 m","en":"16.5 m"},
          [{"vi":"18 m","en":"18 m","loi":{"vi":"Số này là chiều dài mỗi đoạn cáp gồm cả phần dây dư. Hãy cộng thêm 1,5 m cho mỗi đoạn rồi nhân 3 xem tổng có vượt 54 m không.","en":"This is each cable's length including slack. Add 1.5 m to each segment and multiply by 3 to see if the total exceeds 54 m."}},
            {"vi":"17,5 m","en":"17.5 m","loi":{"vi":"Cách này mới trừ 1,5 m dây dư một lần thay vì cho cả ba đoạn. Hãy thử lấy số này cộng 1,5 m rồi nhân 3 để so với 54 m.","en":"This subtracts 1.5 m slack only once instead of for all three cables. Add 1.5 m to this value and multiply by 3 to check against 54 m."}},
            {"vi":"13,5 m","en":"13.5 m","loi":{"vi":"Cách này trừ toàn bộ 4,5 m dây dư vào một đoạn duy nhất. Hãy cộng 1,5 m vào số này rồi nhân 3 xem có đủ 54 m không.","en":"This subtracts all 4.5 m of slack from just one cable. Add 1.5 m to this number and multiply by 3 to check against 54 m."}}],
          {"vi":"Ba đoạn dư dài 3 · 1,5 = 4,5 m, nên tổng OA + OB + OC = 54 − 4,5 = 49,5 m. Vì O là giao ba trung trực nên OA = OB = OC = 49,5 : 3 = 16,5 m.","en":"Three slack pieces total 3 · 1.5 = 4.5 m, leaving OA + OB + OC = 54 − 4.5 = 49.5 m. Since O is the circumcentre, OA = OB = OC = 49.5 ÷ 3 = 16.5 m."}),
        q("alt-circum-tt4", "m7-triangle-perpendicular-altitudes", 3,
          {"vi":"Bốn bản vẽ sân tam giác ABC đánh dấu cột đèn O với khoảng cách tới ba đỉnh như bảng. Bản nào vừa đúng giao điểm ba trung trực vừa nằm trong tầm sáng tối đa 15 m tới mọi đỉnh?","en":"Four triangular courtyard plans mark lamp post O with distances to vertices A, B, C as shown. Which plan is both the true circumcentre and within a 15 m light range of all vertices?"},
          {"vi":"Bản V3","en":"Plan V3"},
          [{"vi":"Bản V1","en":"Plan V1","loi":{"vi":"Các số đo ở bản này đều không vượt quá 15 m nhưng chưa thoả điều kiện cách đều ba đỉnh. Hãy so sánh OA, OB và OC ở dòng V1.","en":"All distances here are within 15 m, but they are not all equal. Compare OA, OB, and OC in row V1."}},
            {"vi":"Bản V2","en":"Plan V2","loi":{"vi":"Bản này đúng là điểm cách đều ba đỉnh nhưng lại bỏ sót giới hạn tầm chiếu sáng. Hãy so sánh số đo ở dòng V2 với 15 m.","en":"This point is equidistant from all three vertices but misses the lighting limit. Compare row V2's distance against 15 m."}},
            {"vi":"Bản V4","en":"Plan V4","loi":{"vi":"Bản này mới có hai khoảng cách bằng nhau chứ chưa đủ ba đỉnh. Giao điểm ba trung trực có tính chất gì với ba đỉnh?","en":"Only two distances are equal here, not all three. What property does the intersection of perpendicular bisectors have with the three vertices?"}}],
          {"vi":"Giao điểm ba đường trung trực cách đều ba đỉnh nên OA = OB = OC. Đồng thời khoảng cách tới mỗi đỉnh không vượt quá 15 m. Chỉ bản V3 (13 m) đạt cả hai điều kiện.","en":"The circumcentre is equidistant from all three vertices, so OA = OB = OC, and each must be at most 15 m. Only Plan V3 (13 m) meets both requirements."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Plan"},{"vi":"OA","en":"OA"},{"vi":"OB","en":"OB"},{"vi":"OC","en":"OC"}],"hang":[["V1","12 m","12 m","15 m"],["V2","18 m","18 m","18 m"],["V3","13 m","13 m","13 m"],["V4","14 m","12 m","14 m"]],"alt":{"vi":"Bảng 4 bản vẽ ghi OA, OB, OC: V1 là 12 m, 12 m, 15 m; V2 là 18 m, 18 m, 18 m; V3 là 13 m, 13 m, 13 m; V4 là 14 m, 12 m, 14 m.","en":"Table of 4 plans with OA, OB, OC: V1 12 m, 12 m, 15 m; V2 18 m, 18 m, 18 m; V3 13 m, 13 m, 13 m; V4 14 m, 12 m, 14 m."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7HaiBuoc3Drills };
})(typeof window === 'undefined' ? globalThis : window);

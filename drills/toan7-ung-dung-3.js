/* Bộ luyện Toán 7 trong đời thực, phần 3: 20 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-ung-dung.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan7UngDung3Drills = [
    {
      id: "toan7-ud-goc-song-song", title: {"vi":"Toán 7 · Góc, đường song song và định lí trong đời thực","en":"Maths 7 · Angles, parallel lines and theorems in real life"}, goal: GOAL,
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
        q("ang-pair-tt1", "m7-angles", 1,
          {"vi":"Hai thanh giá xếp bắt chéo nhau tạo góc 1 bằng 68° như hình (giả sử). Không cần thước đo góc, góc 2 kề bên bằng bao nhiêu độ?","en":"Two crossed folding-stand bars form angle 1 = 68° as shown (sample). Without a protractor, what is the adjacent angle 2 in degrees?"},
          {"vi":"112°","en":"112°"},
          [{"vi":"68°","en":"68°","loi":{"vi":"68° là góc đối đỉnh (góc 3). Góc 2 kề bù với góc 1 nên hai góc có tổng 180°, không bằng nhau.","en":"68° is the vertical angle (angle 3). Angle 2 is supplementary to angle 1, so they sum to 180°."}},
            {"vi":"22°","en":"22°","loi":{"vi":"Cách này lấy 90° − 68° = 22°. Hai góc kề bù tạo thành góc bẹt 180°, không phải góc vuông 90°.","en":"This computed 90° − 68° = 22°. Adjacent supplementary angles form a 180° straight angle, not 90°."}},
            {"vi":"122°","en":"122°","loi":{"vi":"Kiểm tra lại phép trừ 180° − 68°: cộng thử 122° + 68° = 190° bị dư 10°.","en":"Recheck 180° − 68°: adding 122° + 68° gives 190°, which is 10° too high."}}],
          {"vi":"Góc 1 và góc 2 là hai góc kề bù nên tổng bằng 180°. Vậy góc 2 = 180° − 68° = 112° (thử lại: 112° + 68° = 180°).","en":"Angles 1 and 2 form a linear pair, so they sum to 180°. Thus angle 2 = 180° − 68° = 112° (check: 112° + 68° = 180°)."},
          {"loai":"goc-giao","goc":68,"chu":{"1":"68°","2":"?"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 (trên phải) là 68°, góc 2 (trên trái) ghi dấu hỏi.","en":"Two intersecting lines: angle 1 (top right) is 68°, angle 2 (top left) is marked with a question mark."}}),
        q("ang-pair-tt2", "m7-angles", 3,
          {"vi":"Nhìn bảng theo dõi góc mở của hai chân giá phơi chữ X (giả sử). Sau khi mở rộng thêm 18°, góc kề bù ở bên hông bằng bao nhiêu độ?","en":"Look at the sample angle table for an X-shaped drying rack. After opening it 18° wider, what is the supplementary side angle in degrees?"},
          {"vi":"116°","en":"116°"},
          [{"vi":"134°","en":"134°","loi":{"vi":"134° là góc bên hông lúc ban đầu (180° − 46°). Cần cộng thêm 18° vào góc mở trước khi trừ khỏi 180°.","en":"134° is the starting side angle (180° − 46°). Add 18° to the opening angle before subtracting from 180°."}},
            {"vi":"64°","en":"64°","loi":{"vi":"64° là góc mở mới giữa hai chân (46° + 18°). Đề hỏi góc kề bù ở bên hông.","en":"64° is the new opening angle (46° + 18°). Find its supplementary side angle."}},
            {"vi":"152°","en":"152°","loi":{"vi":"Cách này lấy 134° + 18° = 152°. Khi một góc tăng thêm 18° thì góc kề bù với nó phải giảm đi 18°.","en":"This computed 134° + 18° = 152°. When one angle grows by 18°, its supplementary angle shrinks by 18°."}}],
          {"vi":"Góc mở mới là 46° + 18° = 64°. Vì hai góc kề bù có tổng 180°, góc bên hông là 180° − 64° = 116° (thử lại: 116° + 64° = 180°).","en":"The new opening angle is 46° + 18° = 64°. Since adjacent angles sum to 180°, the side angle is 180° − 64° = 116° (check: 116° + 64° = 180°)."},
          {"loai":"bang","cot":[{"vi":"Trạng thái","en":"State"},{"vi":"Góc mở","en":"Angle"}],"hang":[[{"vi":"Lúc đầu","en":"Start"},"46°"],[{"vi":"Mở thêm","en":"Added"},"+18°"]],"alt":{"vi":"Bảng góc mở giá phơi giả sử: Lúc đầu 46°, Mở thêm +18°.","en":"Sample drying rack angle table: Start 46°, Added +18°."}}),
        q("ang-proof-tt1", "m7-angles", 0,
          {"vi":"Hai thanh nẹp gỗ của khung trang trí bắt chéo nhau tạo góc 1 bằng 54° như hình (giả sử). Không cần đo lại, góc 3 đối diện bằng bao nhiêu độ?","en":"Two crossed wooden trim strips form angle 1 = 54° as shown (sample). Without measuring, what is the opposite angle 3 in degrees?"},
          {"vi":"54°","en":"54°"},
          [{"vi":"126°","en":"126°","loi":{"vi":"126° là số đo góc kề bù (180° trừ góc 1). Góc 3 và góc 1 là hai góc đối đỉnh nên bằng nhau.","en":"126° is the supplementary angle (180° minus angle 1). Angles 3 and 1 are vertical angles, so they are equal."}},
            {"vi":"36°","en":"36°","loi":{"vi":"Cách này lấy 90° trừ góc 1. Hai góc đối đỉnh luôn có số đo bằng nhau.","en":"This subtracted angle 1 from 90°. Vertical angles always have equal measures."}},
            {"vi":"108°","en":"108°","loi":{"vi":"Cách này nhân đôi góc 1. Góc đối đỉnh bằng đúng góc ban đầu, không nhân đôi.","en":"This doubled angle 1. A vertical angle equals the original angle, not double."}}],
          {"vi":"Góc 1 và góc 3 là hai góc đối đỉnh (cùng kề bù với góc 2) nên luôn bằng nhau: góc 3 = góc 1 = 54°.","en":"Angles 1 and 3 are vertical angles (both supplementary to angle 2), so they are always equal: angle 3 = 54°."},
          {"loai":"goc-giao","goc":54,"chu":{"1":"54°","3":"?"},"alt":{"vi":"Hai đường thẳng cắt nhau: góc 1 (trên phải) là 54°, góc 3 (dưới trái) ghi dấu hỏi.","en":"Two intersecting lines: angle 1 (top right) is 54°, angle 3 (bottom left) is marked with a question mark."}}),
        q("ang-proof-tt2", "m7-angles", 2,
          {"vi":"Một thanh gỗ dựa nghiêng vào mặt bàn phẳng tạo góc 64° ở phía trái (giả sử). Để tìm góc kề bù ở phía phải, bạn Quang làm như sơ đồ. Bạn Quang làm sai ở đâu?","en":"A wooden bar leans on a flat table, making a 64° angle on the left (sample). To find the adjacent angle on the right, Quang follows the diagram. Where did Quang go wrong?"},
          {"vi":"Tin thước đo hình phác thay vì tính 180° − 64° = 116°","en":"Trusted a hand measurement instead of computing 180° − 64° = 116°"},
          [{"vi":"Quang đo đúng rồi vì 119° chỉ lệch vài độ so với 116°","en":"Quang is right because 119° is close to 116°","loi":{"vi":"Tổng hai góc kề bù phải đúng bằng 180°; ở đây 64° + 119° = 183° nên kết quả đo bị sai.","en":"A linear pair must sum to exactly 180°; here 64° + 119° = 183°, so the measured value is wrong."}},
            {"vi":"Quang phải lấy 90° − 64° = 26° thay vì đo bằng thước","en":"Quang should compute 90° − 64° = 26° instead of measuring","loi":{"vi":"Mặt bàn thẳng tạo góc bẹt 180°, không phải góc vuông 90°. Lấy 180° trừ góc đã biết.","en":"A flat table forms a 180° straight angle, not 90°. Subtract the known angle from 180°."}},
            {"vi":"Góc bên phải cũng phải bằng 64° giống góc bên trái","en":"The right angle must also equal 64° like the left one","loi":{"vi":"Hai góc kề bù chỉ bằng nhau khi cả hai cùng bằng 90°. Góc 64° kề bù với một góc tù.","en":"Adjacent supplementary angles are equal only at 90°. A 64° angle pairs with an obtuse angle."}}],
          {"vi":"Thước đo trên hình phác luôn có sai số. Hai góc nằm trên mặt bàn thẳng nên kề bù, suy ra góc phải là 180° − 64° = 116° (thử lại: 116° + 64° = 180°).","en":"Measuring a sketch introduces error. The two angles form a linear pair on the flat table, so the right angle is 180° − 64° = 116° (check: 116° + 64° = 180°)."},
          {"loai":"day","o":[{"vi":"Góc trái là 64°","en":"Left angle is 64°"},{"vi":"Đo tay hình phác","en":"Measure sketch by hand"},{"vi":"Ghi góc phải 119°","en":"Write right angle 119°"}],"alt":{"vi":"Sơ đồ 3 bước của Quang: Góc trái là 64° → Đo tay hình phác → Ghi góc phải 119°.","en":"Quang's 3-step diagram: Left angle is 64° → Measure sketch by hand → Write right angle 119°."}}),
        q("ang-bisect-tt1", "m7-angles", 2,
          {"vi":"Một chiếc quạt giấy có nan dài 22 cm đang mở rộng góc 112° (giả sử). Con gấp đôi chiếc quạt sao cho hai mép ngoài trùng khít nhau. Nếp gấp tạo với mỗi mép quạt góc bao nhiêu độ?","en":"A paper fan with 22 cm ribs opens to 112° (sample). You fold it in half so both outer edges match. What angle does the crease make with each edge?"},
          {"vi":"56°","en":"56°"},
          [{"vi":"224°","en":"224°","loi":{"vi":"Cách này nhân đôi 112° · 2 = 224°. Tia phân giác chia góc làm hai nửa nên phải chia 2.","en":"This doubled 112° (112° · 2 = 224°). A bisector splits the angle in half, so divide by 2."}},
            {"vi":"68°","en":"68°","loi":{"vi":"68° là góc bù với 112° (180° − 112°), không phải một nửa của góc quạt 112°.","en":"68° is the supplement of 112° (180° − 112°), not half of the 112° fan angle."}},
            {"vi":"34°","en":"34°","loi":{"vi":"Cách này lấy góc bù 68° rồi chia đôi (68° : 2 = 34°). Hãy chia đôi trực tiếp góc mở 112°.","en":"This halved the supplement (68° ÷ 2 = 34°). Halve the 112° fan angle directly."}}],
          {"vi":"Bỏ qua độ dài nan 22 cm. Nếp gấp là tia phân giác chia đôi góc 112°, nên mỗi nửa bằng 112° : 2 = 56° (thử lại: 56° · 2 = 112°).","en":"Ignore the 22 cm rib length. The crease bisects the 112° angle, so each half is 112° ÷ 2 = 56° (check: 56° · 2 = 112°)."}),
        q("ang-bisect-tt2", "m7-angles", 0,
          {"vi":"Một thanh nẹp gắn nghiêng trên mép bàn thẳng tạo góc 44° về phía trái (giả sử). Bác thợ đặt thêm thanh chia đôi góc kề bù ở phía phải. Thanh mới tạo với mép bàn phía phải góc bao nhiêu độ?","en":"A wooden strip meets a straight table edge at 44° on the left (sample). A second strip bisects the adjacent angle on the right. What angle does the new strip make with the right table edge?"},
          {"vi":"68°","en":"68°"},
          [{"vi":"22°","en":"22°","loi":{"vi":"22° là nửa góc bên trái (44° : 2). Thanh mới chia đôi góc kề bù ở bên phải, không phải góc 44°.","en":"22° is half of the left angle (44° ÷ 2). The new strip bisects the right supplementary angle."}},
            {"vi":"136°","en":"136°","loi":{"vi":"136° là toàn bộ góc kề bù bên phải (180° − 44°). Cần chia đôi góc này theo tia phân giác.","en":"136° is the entire right angle (180° − 44°). Divide it by 2 for the angle bisector."}},
            {"vi":"46°","en":"46°","loi":{"vi":"Cách này lấy 90° − 44° = 46°. Hãy tìm góc kề bù trên mép thẳng (tổng 180°) rồi chia 2.","en":"This computed 90° − 44° = 46°. Find the supplementary angle (sum 180°), then divide by 2."}}],
          {"vi":"Góc kề bù bên phải là 180° − 44° = 136°. Thanh mới là tia phân giác góc này nên tạo với mép bàn góc 136° : 2 = 68° (thử lại: 68° · 2 + 44° = 180°).","en":"The right supplementary angle is 180° − 44° = 136°. Its bisector makes an angle of 136° ÷ 2 = 68° with the edge (check: 68° · 2 + 44° = 180°)."}),
        q("par-pairs-tt1", "m7-parallel", 3,
          {"vi":"Hai song cửa sổ nằm ngang song song với nhau bị một thanh nẹp chéo cắt qua như hình (giả sử). Biết góc 3 bằng 62°, hỏi góc 5 (so le trong với góc 3) bằng bao nhiêu độ?","en":"Two parallel horizontal window bars are crossed by a diagonal brace as shown (sample). Given angle 3 = 62°, what is alternate interior angle 5 in degrees?"},
          {"vi":"62°","en":"62°"},
          [{"vi":"118°","en":"118°","loi":{"vi":"118° là góc trong cùng phía (180° trừ góc 3). Khi hai đường song song, hai góc so le trong bằng nhau.","en":"118° is the co-interior angle (180° minus angle 3). With parallel lines, alternate interior angles are equal."}},
            {"vi":"28°","en":"28°","loi":{"vi":"Cách này lấy 90° trừ góc 3. Hai song cửa song song nên hai góc so le trong bằng nhau.","en":"This subtracted angle 3 from 90°. Parallel bars make alternate interior angles equal."}},
            {"vi":"124°","en":"124°","loi":{"vi":"Cách này nhân đôi góc 3. Hai góc so le trong của hai đường song song luôn bằng nhau.","en":"This doubled angle 3. Alternate interior angles on parallel lines are equal."}}],
          {"vi":"Vì hai song cửa song song nên hai góc so le trong bằng nhau: góc 5 = góc 3 = 62°.","en":"Since the two bars are parallel, alternate interior angles are equal: angle 5 = angle 3 = 62°."},
          {"loai":"hai-duong","goc":62,"chu":{"3":"62°","5":"?"},"alt":{"vi":"Hai đường song song bị đường xiên cắt: góc 3 bằng 62°, góc 5 (so le trong với góc 3) ghi dấu hỏi.","en":"Two parallel lines cut by a transversal: angle 3 is 62°, alternate interior angle 5 is marked with a question mark."}}),
        q("par-pairs-tt2", "m7-parallel", 1,
          {"vi":"Hai tầng ngang của giá sách song song với nhau bị một thanh chống chéo cắt qua như hình (giả sử). Biết góc 1 bằng 74°, tính số đo góc 6.","en":"Two parallel horizontal shelves are crossed by a diagonal support as shown (sample). Given angle 1 = 74°, find the measure of angle 6."},
          {"vi":"106°","en":"106°"},
          [{"vi":"74°","en":"74°","loi":{"vi":"74° là số đo góc 5 (đồng vị với góc 1). Góc 6 kề bù với góc 5 nên cần lấy 180° trừ 74°.","en":"74° is angle 5 (corresponding to angle 1). Angle 6 is supplementary to angle 5, so subtract from 180°."}},
            {"vi":"16°","en":"16°","loi":{"vi":"Cách này lấy 90° − 74° = 16°. Góc 5 và góc 6 kề bù nên tổng của chúng bằng 180°.","en":"This computed 90° − 74° = 16°. Angles 5 and 6 form a linear pair summing to 180°."}},
            {"vi":"116°","en":"116°","loi":{"vi":"Kiểm tra lại phép trừ 180° − 74°: thử cộng 116° + 74° = 190° bị dư 10°.","en":"Recheck 180° − 74°: adding 116° + 74° gives 190°, which is 10° too high."}}],
          {"vi":"Vì hai tầng kệ song song nên góc 5 = góc 1 = 74° (đồng vị). Góc 6 kề bù với góc 5 nên góc 6 = 180° − 74° = 106° (thử lại: 106° + 74° = 180°).","en":"Since the shelves are parallel, angle 5 = angle 1 = 74° (corresponding). Angle 6 is supplementary to angle 5, so 180° − 74° = 106° (check: 106° + 74° = 180°)."},
          {"loai":"hai-duong","goc":74,"chu":{"1":"74°","6":"?"},"alt":{"vi":"Hai đường song song bị đường xiên cắt: góc 1 bằng 74°, góc 6 ghi dấu hỏi.","en":"Two parallel lines cut by a transversal: angle 1 is 74°, angle 6 is marked with a question mark."}}),
        q("par-test-tt1", "m7-parallel", 1,
          {"vi":"Bác thợ mộc đặt thước thẳng cắt ngang hai thanh gỗ như hình và đo được hai góc đồng vị lần lượt là 66° và 72° (giả sử). Kết luận nào đúng?","en":"A carpenter lays a straightedge across two wooden rails and measures corresponding angles of 66° and 72° as shown (sample). Which conclusion is right?"},
          {"vi":"Hai thanh không song song vì hai góc đồng vị lệch nhau 6°","en":"The rails are not parallel because the corresponding angles differ by 6°"},
          [{"vi":"Hai thanh song song vì hai góc đồng vị gần bằng nhau","en":"The rails are parallel because the angles are nearly equal","loi":{"vi":"Muốn song song thì hai góc đồng vị phải bằng nhau hoàn toàn. Lệch 6° nghĩa là kéo dài sẽ cắt nhau.","en":"Parallel rails require equal corresponding angles. A 6° difference means they will meet if extended."}},
            {"vi":"Hai thanh không song song vì 66° + 72° không bằng 180°","en":"Not parallel because 66° + 72° does not equal 180°","loi":{"vi":"Tổng 180° là điều kiện của hai góc trong cùng phía, còn hai góc đồng vị cần bằng nhau.","en":"Summing to 180° applies to co-interior angles; corresponding angles must be equal."}},
            {"vi":"Chưa kết luận được, phải kéo dài hai thanh xem có cắt không","en":"Cannot decide without extending both rails to see if they meet","loi":{"vi":"Dấu hiệu góc cho phép kết luận ngay tại chỗ đo: hai góc đồng vị khác nhau thì chắc chắn không song song.","en":"Angle tests decide on the spot: unequal corresponding angles guarantee the rails are not parallel."}}],
          {"vi":"Hai góc đồng vị đo được là 66° và 72°, lệch nhau 72° − 66° = 6° (thử lại: 66° + 6° = 72°). Vậy hai thanh gỗ không song song.","en":"The corresponding angles are 66° and 72°, differing by 72° − 66° = 6° (check: 66° + 6° = 72°). Therefore, the rails are not parallel."},
          {"loai":"hai-duong","goc":66,"goc2":72,"chu":{"1":"66°","5":"72°"},"alt":{"vi":"Hai đường bị một đường xiên cắt: góc 1 bằng 66°, góc 5 đồng vị bằng 72°.","en":"Two lines cut by a transversal: angle 1 is 66°, corresponding angle 5 is 72°."}}),
        q("par-test-tt2", "m7-parallel", 3,
          {"vi":"Kiểm tra hai vạch sơn kẻ sân tập bằng một thước cắt ngang, bạn My đo được hai góc trong cùng phía như bảng (giả sử) rồi kết luận hai vạch song song vì hai góc bằng nhau. Bạn My làm sai ở đâu?","en":"Checking two painted court lines with a straightedge across them, My measures the co-interior angles in the sample table and concludes the lines are parallel because the angles are equal. Where did My go wrong?"},
          {"vi":"Hai góc trong cùng phía phải có tổng 180°, ở đây chỉ là 170°","en":"Co-interior angles must sum to 180°, but here they sum to 170°"},
          [{"vi":"Bạn My kết luận đúng vì mọi cặp góc bằng nhau đều suy ra song song","en":"My is right because any equal angle pair proves parallel lines","loi":{"vi":"Chỉ so le trong hoặc đồng vị mới cần bằng nhau. Với hai góc trong cùng phía, điều kiện là tổng bằng 180°.","en":"Only alternate interior or corresponding angles need to be equal. Co-interior angles must sum to 180°."}},
            {"vi":"My cộng sai, tổng hai góc trong cùng phía là 85° + 85° = 180°","en":"My added wrong; 85° + 85° equals 180°","loi":{"vi":"Kiểm tra lại phép cộng: 85 + 85 = 170, còn thiếu 10° nữa mới đủ 180°.","en":"Recheck the sum: 85 + 85 = 170, which is 10° short of 180°."}},
            {"vi":"Hai vạch chỉ song song khi hai góc trong cùng phía cùng bằng 45°","en":"The lines are parallel only when both co-interior angles equal 45°","loi":{"vi":"45° + 45° = 90° khác 180°. Hai góc trong cùng phía bằng nhau thì mỗi góc phải đúng 90° mới song song.","en":"45° + 45° = 90° ≠ 180°. Equal co-interior angles give parallel lines only when each is 90°."}}],
          {"vi":"Hai góc trong cùng phía bằng 85° và 85° có tổng 85° + 85° = 170° khác 180° (thử lại: 170° − 85° = 85°). Vậy hai vạch sơn không song song.","en":"The two co-interior angles of 85° and 85° sum to 170° ≠ 180° (check: 170° − 85° = 85°). Therefore, the painted lines are not parallel."},
          {"loai":"bang","cot":[{"vi":"Vị trí góc","en":"Angle"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Góc trong 1","en":"Co-interior 1"},"85°"],[{"vi":"Góc trong 2","en":"Co-interior 2"},"85°"]],"alt":{"vi":"Bảng đo hai góc trong cùng phía giả sử: góc 1 là 85°, góc 2 là 85°.","en":"Sample co-interior angles table: angle 1 is 85°, angle 2 is 85°."}}),
        q("thm-gtkl-tt1", "m7-theorems", 0,
          {"vi":"Xét khẳng định: \"Nếu một khung gỗ tam giác có hai cạnh bằng nhau thì hai góc đối diện với hai cạnh đó bằng nhau.\" Đâu là giả thiết (GT) và kết luận (KL)?","en":"Consider the statement: 'If a triangular wooden frame has two equal sides, then the angles opposite those sides are equal.' Which states the hypothesis (GT) and conclusion (KL)?"},
          {"vi":"GT: tam giác có hai cạnh bằng nhau; KL: hai góc đối diện bằng nhau","en":"GT: triangle has two equal sides; KL: opposite angles are equal"},
          [{"vi":"GT: hai góc đối diện bằng nhau; KL: tam giác có hai cạnh bằng nhau","en":"GT: opposite angles are equal; KL: triangle has two equal sides","loi":{"vi":"Cách này đã đổi ngược giả thiết và kết luận. Giả thiết luôn là phần đứng giữa từ 'Nếu' và 'thì'.","en":"This swapped hypothesis and conclusion. The hypothesis always lies between 'If' and 'then'."}},
            {"vi":"GT: khung gỗ làm bằng gỗ; KL: hai cạnh của khung bằng nhau","en":"GT: the frame is made of wood; KL: two sides are equal","loi":{"vi":"Chất liệu gỗ không phải điều kiện toán học. Đọc kĩ phần ngay sau từ 'Nếu' và ngay sau từ 'thì'.","en":"The wood material is not a maths condition. Read the exact clauses after 'If' and after 'then'."}},
            {"vi":"GT: tổng ba góc bằng 180°; KL: hai góc đối diện bằng nhau","en":"GT: the three angles sum to 180°; KL: opposite angles are equal","loi":{"vi":"Tổng ba góc 180° đúng cho mọi tam giác nhưng không phải điều kiện nêu sau từ 'Nếu' ở câu này.","en":"The 180° sum holds for all triangles, not the specific 'If' condition stated here."}}],
          {"vi":"Trong câu dạng 'Nếu … thì …', phần sau 'Nếu' là giả thiết (tam giác có hai cạnh bằng nhau) và phần sau 'thì' là kết luận (hai góc đối diện bằng nhau).","en":"In an 'If … then …' statement, the clause after 'If' is the hypothesis (two equal sides) and the clause after 'then' is the conclusion (opposite angles are equal)."}),
        q("thm-gtkl-tt2", "m7-theorems", 2,
          {"vi":"Bạn Linh khẳng định: \"Nếu hai góc có chung đỉnh và bằng nhau thì hai góc đó đối đỉnh.\" Phản ví dụ nào bác bỏ khẳng định của Linh?","en":"Linh claims: 'If two angles share a vertex and are equal, then they are vertical angles.' Which counterexample disproves Linh's claim?"},
          {"vi":"Hai góc kề nhau cùng bằng 45° tạo bởi các nan chiếc quạt giấy","en":"Two adjacent 45° angles formed by neighbouring ribs of a paper fan"},
          [{"vi":"Hai góc đối đỉnh cùng bằng 50° tạo bởi hai lưỡi kéo cắt giấy","en":"Two vertical 50° angles formed by scissor blades","loi":{"vi":"Trường hợp này thoả cả GT lẫn KL nên không bác bỏ được. Phản ví dụ phải thoả GT nhưng sai KL.","en":"This satisfies both GT and KL, so it does not disprove the claim. A counterexample must fail KL."}},
            {"vi":"Hai góc kề nhau 40° và 60° chung đỉnh của chiếc quạt giấy","en":"Two adjacent angles of 40° and 60° sharing a fan vertex","loi":{"vi":"40° và 60° không bằng nhau nên chưa thoả giả thiết của Linh. Phản ví dụ phải có hai góc bằng nhau.","en":"40° and 60° are unequal, so they do not meet Linh's hypothesis. Pick two equal angles."}},
            {"vi":"Hai góc 60° ở hai tờ giấy rời nhau, không chung đỉnh","en":"Two 60° angles on separate sheets without a shared vertex","loi":{"vi":"Hai góc này không chung đỉnh nên chưa thoả đủ giả thiết 'chung đỉnh và bằng nhau'.","en":"These angles do not share a vertex, so they fail Linh's hypothesis 'share a vertex and are equal'."}}],
          {"vi":"Phản ví dụ hợp lệ cần thoả đúng GT (chung đỉnh và cùng bằng 45°) nhưng làm sai KL (nằm kề nhau, không đối đỉnh).","en":"A valid counterexample meets GT (shared vertex and equal at 45°) while failing KL (adjacent, not vertical)."}),
        q("thm-proof-tt1", "m7-theorems", 2,
          {"vi":"Cho hai thanh nẹp a, b bị thanh c cắt tạo hai góc so le trong ∠3 = ∠5 = 65°. Để chứng minh a // b, bạn Huy lập luận như sơ đồ. Bạn Huy làm sai ở đâu?","en":"Two trim rails a and b are cut by c with alternate interior angles ∠3 = ∠5 = 65°. To prove a // b, Huy argues as shown. Where did Huy go wrong?"},
          {"vi":"Lập luận vòng tròn: dùng chính kết luận a // b ở bước 2","en":"Circular reasoning: used the conclusion a // b in step 2"},
          [{"vi":"Huy đọc sai đề, hai góc so le trong không thể cùng bằng 65°","en":"Huy misread the problem; alternate interior angles cannot both be 65°","loi":{"vi":"∠3 = ∠5 = 65° là giả thiết đề đã cho sẵn. Xem lại căn cứ Huy dùng ở bước thứ hai.","en":"∠3 = ∠5 = 65° is given in the hypothesis. Check the justification Huy used in step 2."}},
            {"vi":"Huy phải đo thêm độ dài hai thanh a và b bằng thước kẻ","en":"Huy must also measure the lengths of rails a and b","loi":{"vi":"Độ dài thanh không dùng để chứng minh song song. Lỗi của Huy là lấy điều cần chứng minh làm lí do.","en":"Rail lengths do not prove parallelism. Huy's error is assuming what needs to be proved."}},
            {"vi":"Bạn Huy chứng minh đúng vì bước cuối suy ra đúng a // b","en":"Huy's proof is valid because the final line states a // b","loi":{"vi":"Chứng minh không được giả sử trước kết luận a // b. Có thể suy ngay a // b từ dấu hiệu so le trong.","en":"A proof cannot assume the conclusion a // b first. Apply the alternate interior angle test directly."}}],
          {"vi":"Ở bước 2, Huy dùng 'Vì a // b' trong khi a // b chính là điều đang cần chứng minh (lập luận vòng tròn). Chỉ cần dùng trực tiếp dấu hiệu hai góc so le trong bằng nhau.","en":"In step 2, Huy assumes 'Because a // b', which is the very conclusion to prove (circular reasoning). Use the alternate interior angles test directly."},
          {"loai":"day","o":[{"vi":"Có ∠3 = ∠5 = 65°","en":"Given ∠3 = ∠5 = 65°"},{"vi":"a // b nên ∠1 = ∠5","en":"Since a // b, ∠1 = ∠5"},{"vi":"Suy ra a // b","en":"Therefore a // b"}],"alt":{"vi":"Sơ đồ 3 bước của Huy: Có ∠3 = ∠5 = 65° → Vì a // b nên ∠1 = ∠5 → Suy ra a // b.","en":"Huy's 3-step argument: Given ∠3 = ∠5 = 65° → Since a // b, ∠1 = ∠5 → Therefore a // b."}}),
        q("thm-proof-tt2", "m7-theorems", 0,
          {"vi":"Trên bản vẽ kĩ thuật, đường thẳng c cắt hai thanh ray a tại A và b tại B, biết góc ∠A1 = 74° (giả sử). Muốn chứng minh a // b, còn thiếu điều gì?","en":"On a blueprint, line c cuts rail a at A and rail b at B, with ∠A1 = 74° (sample). What is missing to prove a // b?"},
          {"vi":"Số đo một góc thích hợp tại giao điểm B (như góc đồng vị 74°)","en":"A matching angle measure at B (such as corresponding angle 74°)"},
          [{"vi":"Số đo góc đối đỉnh ∠A3 tại giao điểm A cũng bằng 74°","en":"The vertical angle ∠A3 at intersection A also equals 74°","loi":{"vi":"∠A3 = 74° tự suy ra được ngay từ ∠A1 và không hề cho thông tin gì về hướng của thanh b.","en":"∠A3 = 74° follows automatically from ∠A1 and gives no information about rail b's direction."}},
            {"vi":"Số đo góc kề bù ∠A2 tại giao điểm A bằng 106°","en":"The supplementary angle ∠A2 at intersection A equals 106°","loi":{"vi":"∠A2 chỉ liên quan đến thanh a và c tại A, chưa có dữ kiện góc nào tại giao điểm B trên thanh b.","en":"∠A2 only involves lines a and c at A, giving no angle information at B on rail b."}},
            {"vi":"Không thiếu gì, nhìn hình thấy a và b không cắt nhau là đủ","en":"Nothing missing; seeing that a and b do not meet on paper is enough","loi":{"vi":"Nhìn bằng mắt không phải căn cứ chứng minh vì hai đường lệch 1° vẫn trông song song. Cần góc tại B.","en":"Visual inspection is not proof because lines off by 1° still look parallel. An angle at B is needed."}}],
          {"vi":"Mới có dữ kiện tại giao điểm A nên chưa biết hướng của thanh b. Cần biết thêm một góc tại B (ví dụ góc đồng vị ∠B1 = 74° hoặc góc trong cùng phía thích hợp) để áp dụng dấu hiệu song song.","en":"Angles at A alone say nothing about rail b's angle. You need a matching angle at B (e.g., corresponding angle ∠B1 = 74°) to apply the parallel-line test."})
      ]
    },
    {
      id: "toan7-ud-tam-giac", title: {"vi":"Toán 7 · Tam giác trong đời thực","en":"Maths 7 · Triangles in real life"}, goal: GOAL,
      levels: [
        lv("gr-measure", "Đo gián tiếp", "Indirect measurement"),
        lv("gr-shortest", "Đường ngắn nhất, khung tam giác", "Shortest path, triangular frame"),
        lv("cong-sum", "Tổng ba góc của tam giác", "The angle sum of a triangle"),
        lv("cong-case", "Các trường hợp bằng nhau của tam giác", "The congruence cases for triangles"),
        lv("rt-case", "Các trường hợp bằng nhau của tam giác vuông", "The congruence cases for right triangles"),
        lv("rt-angle", "Hai góc nhọn của tam giác vuông", "The two acute angles of a right triangle"),
        lv("iso-angle", "Góc ở đáy và góc ở đỉnh của tam giác cân", "Base angles and the apex angle of an isosceles triangle"),
        lv("iso-axis", "Trục đối xứng và đường trung trực của tam giác cân", "The axis of symmetry and perpendicular bisector of an isosceles triangle"),
        lv("tm-centroid", "Trung tuyến và trọng tâm", "Medians and the centroid"),
        lv("tm-bisector", "Giao điểm ba đường phân giác", "The point where the three angle bisectors meet"),
        lv("tm-tell", "Trọng tâm với giao điểm ba đường phân giác", "Telling the centroid from the bisector point"),
        lv("alt-foot", "Đường cao và trực tâm, nhất là trong tam giác tù", "Altitudes and the orthocentre, especially in obtuse triangles"),
        lv("alt-circum", "Điểm cách đều ba đỉnh (giao ba đường trung trực)", "The point equally far from the three vertices (where the perpendicular bisectors meet)")
      ],
      questions: [
        q("gr-measure-tt1", "m7-geo-real", 3,
          {"vi":"Giữa hai cột cờ A và B trên sân trường có một bồn hoa lớn chắn ngang. Nhóm bạn chọn điểm O trên sân sao cho A, O, C thẳng hàng và B, O, D thẳng hàng với số đo như bảng (giả sử). Khoảng cách AB bằng bao nhiêu?","en":"A large flowerbed blocks the line between flagpoles A and B on campus. Students pick O so A, O, C and B, O, D are collinear with the sample table measurements. What is distance AB?"},
          {"vi":"31 m","en":"31 m"},
          [{"vi":"18 m","en":"18 m","loi":{"vi":"18 m là độ dài cạnh OA và OC, không phải cạnh tương ứng với AB trong hai tam giác bằng nhau.","en":"18 m is OA and OC, not the side corresponding to AB in the congruent triangles."}},
            {"vi":"23 m","en":"23 m","loi":{"vi":"23 m là độ dài OB và OD. Tìm cạnh tương ứng với AB khi ΔOAB = ΔOCD (c.g.c).","en":"23 m is OB and OD. Match AB with its corresponding side in ΔOAB = ΔOCD (SAS)."}},
            {"vi":"41 m","en":"41 m","loi":{"vi":"Cách này cộng OA + OB = 18 + 23 = 41 m. Cạnh AB nhỏ hơn tổng OA + OB và bằng cạnh CD.","en":"This added OA + OB = 18 + 23 = 41 m. Side AB is less than OA + OB and equals CD."}}],
          {"vi":"Xét ΔOAB và ΔOCD có OA = OC = 18 m, ∠AOB = ∠COD (đối đỉnh), OB = OD = 23 m nên ΔOAB = ΔOCD (c.g.c). Suy ra AB = CD = 31 m (thử tam giác: 18 + 23 = 41 lớn hơn 31).","en":"In ΔOAB and ΔOCD, OA = OC = 18 m, ∠AOB = ∠COD (vertical), and OB = OD = 23 m, so ΔOAB = ΔOCD (SAS). Thus AB = CD = 31 m (triangle check: 18 + 23 exceeds 31)."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["OA, OC","18 m"],["OB, OD","23 m"],["CD","31 m"]],"alt":{"vi":"Bảng số đo trên sân giả sử: OA = OC = 18 m, OB = OD = 23 m, CD = 31 m.","en":"Sample campus measurements: OA = OC = 18 m, OB = OD = 23 m, CD = 31 m."}}),
        q("gr-measure-tt2", "m7-geo-real", 1,
          {"vi":"Từ hai điểm B và C cách nhau 26 m trên sân phẳng, nhóm bạn ngắm tới gốc cây A ở bên kia bồn cỏ tạo hai góc như hình (giả sử). Khoảng cách từ B đến gốc cây A là bao nhiêu mét?","en":"From points B and C spaced 26 m apart on flat ground, students sight tree A across a lawn at the angles shown (sample). How far is B from tree A in metres?"},
          {"vi":"26 m","en":"26 m"},
          [{"vi":"13 m","en":"13 m","loi":{"vi":"Cách này chia đôi 26 : 2 = 13 m. Hãy tính góc A rồi xem ΔABC cân tại đỉnh nào.","en":"This halved 26 (26 ÷ 2 = 13 m). Find angle A first to see which vertex makes ΔABC isosceles."}},
            {"vi":"52 m","en":"52 m","loi":{"vi":"Cách này nhân đôi 26 · 2 = 52 m. Tính góc A = 180° − (70° + 55°) để so với góc C.","en":"This doubled 26 (26 · 2 = 52 m). Compute angle A = 180° − (70° + 55°) and compare with angle C."}},
            {"vi":"Không tính được vì tam giác ABC không có góc vuông","en":"Cannot be found because triangle ABC has no right angle","loi":{"vi":"Không cần góc vuông: tính góc A rồi dùng tính chất tam giác cân có hai góc bằng nhau.","en":"No right angle is needed: find angle A and use the isosceles triangle property."}}],
          {"vi":"Trong ΔABC có góc A = 180° − (70° + 55°) = 55° (thử lại: 55 + 70 + 55 = 180). Vì góc A = góc C = 55° nên ΔABC cân tại B, suy ra AB = BC = 26 m.","en":"In ΔABC, angle A = 180° − (70° + 55°) = 55° (check: 55 + 70 + 55 = 180). Since angle A = angle C = 55°, ΔABC is isosceles at B, so AB = BC = 26 m."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[55,70,55],"chu":["","70°","55°"],"alt":{"vi":"Tam giác ABC có góc B = 70°, góc C = 55°; góc A chưa ghi số đo.","en":"Triangle ABC with angle B = 70°, angle C = 55°; angle A has no measure."}}),
        q("gr-shortest-tt1", "m7-geo-real", 1,
          {"vi":"Một thợ thủ công ghép khung bìa tam giác ABC có hai cạnh 8 cm và 12 cm như hình (giả sử). Nếu độ dài cạnh BC là số nguyên xăng-ti-mét thì BC ngắn nhất có thể là bao nhiêu?","en":"A crafter makes a cardboard triangle ABC with two sides of 8 cm and 12 cm as shown (sample). If side BC is a whole number of centimetres, what is its shortest possible length?"},
          {"vi":"5 cm","en":"5 cm"},
          [{"vi":"4 cm","en":"4 cm","loi":{"vi":"Nếu BC = 4 cm thì 8 + 4 = 12 cm, ba thanh nằm thẳng hàng chứ không khép thành tam giác. BC phải lớn hơn hẳn 4 cm.","en":"At 4 cm, 8 + 4 = 12 cm, so the strips lie flat instead of forming a triangle. BC must exceed 4 cm."}},
            {"vi":"1 cm","en":"1 cm","loi":{"vi":"Với 1 cm thì 8 + 1 = 9 nhỏ hơn 12, hai thanh ngắn không chạm tới nhau. BC phải lớn hơn hiệu 12 − 8.","en":"At 1 cm, 8 + 1 = 9 is less than 12, so the strips cannot meet. BC must exceed 12 − 8."}},
            {"vi":"19 cm","en":"19 cm","loi":{"vi":"19 cm là độ dài nguyên lớn nhất có thể (bé hơn 8 + 12 = 20). Đề hỏi độ dài ngắn nhất.","en":"19 cm is the longest whole-number length (under 8 + 12 = 20). The question asks for the shortest."}}],
          {"vi":"Theo bất đẳng thức tam giác, 12 − 8 bé hơn BC và BC bé hơn 12 + 8, tức BC lớn hơn 4 và bé hơn 20. Số nguyên nhỏ nhất thoả mãn là 5 cm (thử: 8 + 5 = 13 lớn hơn 12).","en":"By the triangle inequality, BC is strictly between 12 − 8 = 4 and 12 + 8 = 20. The smallest integer is 5 cm (check: 8 + 5 = 13 exceeds 12)."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[8,10,12],"chu":["8 cm","?","12 cm"],"alt":{"vi":"Tam giác ABC có AB = 8 cm, CA = 12 cm, cạnh BC ghi dấu hỏi.","en":"Triangle ABC with AB = 8 cm, CA = 12 cm, and side BC marked with a question mark."}}),
        q("gr-shortest-tt2", "m7-geo-real", 3,
          {"vi":"Từ tủ điện T tới bức tường thẳng d có hai phương án đi dây thẳng như bảng (giả sử), giá dây 30 000 đồng mỗi mét. Chọn phương án ngắn nhất giúp tiết kiệm bao nhiêu tiền so với đi đường xiên?","en":"From electrical box T to straight wall d, two straight wire paths are listed in the sample table, with wire costing 30 000 VND per metre. How much does the shortest path save over the diagonal path?"},
          {"vi":"150 000 đồng","en":"150 000 VND"},
          [{"vi":"420 000 đồng","en":"420 000 VND","loi":{"vi":"420 000 đồng là tiền mua toàn bộ đoạn vuông góc (14 · 30 000), không phải số tiền tiết kiệm được.","en":"420 000 VND is the full cost of the perpendicular wire (14 · 30 000), not the savings."}},
            {"vi":"570 000 đồng","en":"570 000 VND","loi":{"vi":"570 000 đồng là tiền mua cả đoạn xiên (19 · 30 000). Cần tính hiệu tiền giữa hai phương án.","en":"570 000 VND is the cost of the diagonal wire (19 · 30 000). Find the difference between the two costs."}},
            {"vi":"990 000 đồng","en":"990 000 VND","loi":{"vi":"Cách này cộng tổng cả hai đoạn ((14 + 19) · 30 000 = 990 000) thay vì lấy hiệu.","en":"This added both paths ((14 + 19) · 30 000 = 990 000) instead of subtracting."}}],
          {"vi":"Đường vuông góc TH ngắn hơn đường xiên TM là 19 − 14 = 5 m. Số tiền tiết kiệm được là 5 · 30 000 = 150 000 đồng (thử lại: 150 000 : 30 000 = 5).","en":"The perpendicular TH is 19 − 14 = 5 m shorter than diagonal TM. Savings: 5 · 30 000 = 150 000 VND (check: 150 000 ÷ 30 000 = 5)."},
          {"loai":"bang","cot":[{"vi":"Đường dây","en":"Wire path"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Vuông góc TH","en":"Perp. TH"},"14 m"],[{"vi":"Đường xiên TM","en":"Diagonal TM"},"19 m"]],"alt":{"vi":"Bảng hai đường dây giả sử: đường vuông góc TH dài 14 m, đường xiên TM dài 19 m.","en":"Sample wire path table: perpendicular TH is 14 m, diagonal TM is 19 m."}}),
        q("cong-sum-tt1", "m7-congruent-triangles", 0,
          {"vi":"Một tấm biển chỉ dẫn hình tam giác ABC có hai góc đo được như hình (giả sử). Không cần đo, góc C của tấm biển bằng bao nhiêu độ?","en":"A triangular sign ABC has two measured angles as shown (sample). Without measuring, what is angle C of the sign in degrees?"},
          {"vi":"65°","en":"65°"},
          [{"vi":"115°","en":"115°","loi":{"vi":"115° mới là tổng hai góc A và B (48° + 67°). Cần lấy 180° trừ đi 115°.","en":"115° is only the sum of angles A and B (48° + 67°). Subtract 115° from 180°."}},
            {"vi":"75°","en":"75°","loi":{"vi":"Cách này cộng nhầm 48° + 67° = 105° rồi lấy 180° − 105° = 75°. Cộng lại 48 + 67 cho cẩn thận.","en":"This misadded 48° + 67° as 105° (180° − 105° = 75°). Redo 48 + 67 carefully."}},
            {"vi":"19°","en":"19°","loi":{"vi":"19° là hiệu 67° − 48°. Tổng ba góc tam giác bằng 180°, nên lấy 180° trừ tổng hai góc đã biết.","en":"19° is the difference 67° − 48°. Subtract the sum of the two known angles from 180°."}}],
          {"vi":"Tổng ba góc của tam giác bằng 180°. Vậy góc C = 180° − (48° + 67°) = 180° − 115° = 65° (thử lại: 48 + 67 + 65 = 180).","en":"Angles in a triangle sum to 180°. Thus angle C = 180° − (48° + 67°) = 180° − 115° = 65° (check: 48 + 67 + 65 = 180)."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[48,67,65],"chu":["48°","67°","?"],"alt":{"vi":"Tam giác ABC có góc A = 48°, góc B = 67°, góc C ghi dấu hỏi.","en":"Triangle ABC with angle A = 48°, angle B = 67°, and angle C marked with a question mark."}}),
        q("cong-sum-tt2", "m7-congruent-triangles", 2,
          {"vi":"Một miếng gỗ trang trí hình tam giác có góc thứ nhất bằng 38°, góc thứ hai lớn hơn góc thứ nhất 26° (giả sử). Góc thứ ba của miếng gỗ bằng bao nhiêu độ?","en":"A triangular wooden ornament has a first angle of 38°, and a second angle 26° larger than the first (sample). What is the third angle in degrees?"},
          {"vi":"78°","en":"78°"},
          [{"vi":"64°","en":"64°","loi":{"vi":"64° mới là số đo góc thứ hai (38° + 26°). Cần cộng hai góc rồi lấy 180° trừ đi để tìm góc thứ ba.","en":"64° is only the second angle (38° + 26°). Add the first two angles and subtract from 180°."}},
            {"vi":"116°","en":"116°","loi":{"vi":"Cách này chỉ lấy 180° − 64° = 116°, quên trừ thêm góc thứ nhất 38°.","en":"This computed 180° − 64° = 116°, forgetting to subtract the first 38° angle as well."}},
            {"vi":"102°","en":"102°","loi":{"vi":"102° là tổng hai góc đầu (38° + 64°). Lấy 180° trừ 102° mới ra góc thứ ba.","en":"102° is the sum of the first two angles (38° + 64°). Subtract 102° from 180°."}}],
          {"vi":"Góc thứ hai là 38° + 26° = 64°. Góc thứ ba là 180° − (38° + 64°) = 180° − 102° = 78° (thử lại: 38 + 64 + 78 = 180).","en":"The second angle is 38° + 26° = 64°. The third angle is 180° − (38° + 64°) = 78° (check: 38 + 64 + 78 = 180)."}),
        q("cong-case-tt1", "m7-congruent-triangles", 2,
          {"vi":"Hai lá cờ hình tam giác ABC và DEF có AB = DE = 15 cm, AC = DF = 13 cm và ∠B = ∠E = 55° (giả sử). Bạn Tú kết luận hai lá cờ bằng nhau như sơ đồ. Bạn Tú làm sai ở đâu?","en":"Two triangular flags ABC and DEF have AB = DE = 15 cm, AC = DF = 13 cm, and ∠B = ∠E = 55° (sample). Tu concludes they are congruent as shown. Where did Tu go wrong?"},
          {"vi":"Góc B và góc E không nằm xen giữa hai cạnh đã biết","en":"Angles B and E are not included between the two known sides"},
          [{"vi":"Hai cạnh 13 cm và 15 cm không thể cùng nằm trong một tam giác","en":"Sides of 13 cm and 15 cm cannot belong to the same triangle","loi":{"vi":"Hai cạnh 13 cm và 15 cm ghép được rất nhiều tam giác. Kiểm tra vị trí của góc B so với cạnh AB và AC.","en":"Sides 13 cm and 15 cm form many valid triangles. Check where angle B lies relative to AB and AC."}},
            {"vi":"Tú phải dùng trường hợp g.c.g thay cho trường hợp c.g.c","en":"Tu should use ASA instead of SAS","loi":{"vi":"Đề mới cho một cặp góc nên chưa đủ hai góc cho g.c.g. Với c.g.c, góc bằng nhau phải xen giữa hai cạnh.","en":"Only one angle pair is given, not enough for ASA. For SAS, the angle must lie between the two sides."}},
            {"vi":"Bạn Tú làm đúng vì đã có đủ hai cặp cạnh và một cặp góc","en":"Tu is right because two side pairs and one angle pair are enough","loi":{"vi":"Hai cạnh AB, AC gặp nhau ở đỉnh A nên góc xen giữa là góc A, không phải góc B.","en":"Sides AB and AC meet at vertex A, so the included angle is angle A, not angle B."}}],
          {"vi":"Hai cạnh AB và AC cắt nhau tại đỉnh A nên góc xen giữa là ∠A (tương ứng ∠D). Vì ∠B, ∠E không xen giữa hai cạnh đã biết nên chưa kết luận được theo c.g.c.","en":"Sides AB and AC meet at A, so the included angle is ∠A (and ∠D). Since ∠B and ∠E are not included, SAS does not apply."},
          {"loai":"day","o":[{"vi":"AB = DE, AC = DF","en":"AB = DE, AC = DF"},{"vi":"Thêm ∠B = ∠E","en":"Add ∠B = ∠E"},{"vi":"Bằng nhau (c.g.c)","en":"Congruent (SAS)"}],"alt":{"vi":"Sơ đồ 3 bước của Tú: AB = DE, AC = DF → Thêm ∠B = ∠E → Bằng nhau (c.g.c).","en":"Tu's 3-step argument: AB = DE, AC = DF → Add ∠B = ∠E → Congruent (SAS)."}}),
        q("cong-case-tt2", "m7-congruent-triangles", 0,
          {"vi":"Bác thợ cắt hai miếng bìa tam giác MNP và XYZ có MN = XY = 20 cm và MP = XZ = 16 cm (giả sử). Nếu chỉ dùng thước đo góc (không đo cạnh thứ ba), còn thiếu điều gì để chắc chắn hai miếng bìa chồng khít?","en":"A crafter cuts two cardboard triangles MNP and XYZ with MN = XY = 20 cm and MP = XZ = 16 cm (sample). Using only a protractor (not measuring the third side), what is missing to guarantee they match?"},
          {"vi":"Góc xen giữa ∠M và ∠X phải bằng nhau","en":"The included angles ∠M and ∠X must be equal"},
          [{"vi":"Góc ∠N và góc ∠Y phải bằng nhau","en":"Angles ∠N and ∠Y must be equal","loi":{"vi":"Góc N không nằm xen giữa MN và MP. Tìm đỉnh chung của hai cạnh MN và MP.","en":"Angle N is not between MN and MP. Find the vertex shared by MN and MP."}},
            {"vi":"Tổng ba góc của cả hai miếng bìa đều phải bằng 180°","en":"The three angles of both triangles must sum to 180°","loi":{"vi":"Mọi tam giác đều có tổng ba góc bằng 180° nên điều này không giúp cố định hình dạng hai miếng bìa.","en":"Every triangle's angles sum to 180°, so that does not prove the two triangles match."}},
            {"vi":"Không thiếu gì, hai cặp cạnh bằng nhau là đủ chồng khít","en":"Nothing missing; two equal side pairs guarantee congruence","loi":{"vi":"Hai cạnh 16 cm và 20 cm có thể mở rộng hay khép lại tuỳ góc ở đỉnh M. Cần thêm góc xen giữa bằng nhau.","en":"Sides 16 cm and 20 cm can swing wider or narrower at M. The included angle must also match."}}],
          {"vi":"Hai cạnh MN và MP chung đỉnh M, còn XY và XZ chung đỉnh X. Để dùng trường hợp c.g.c thì cần biết thêm góc xen giữa ∠M = ∠X.","en":"MN and MP meet at M, while XY and XZ meet at X. To apply SAS, you need the included angles ∠M = ∠X."}),
        q("rt-case-tt1", "m7-right-triangle-congruence", 3,
          {"vi":"Hai tấm nẹp gỗ hình tam giác vuông đều có cạnh huyền dài 13 cm (giả sử). Bạn Vy lập luận theo sơ đồ rồi kết luận hai tấm nẹp luôn bằng nhau. Bạn Vy làm sai ở đâu?","en":"Two right-triangular wooden braces both have a 13 cm hypotenuse (sample). Vy follows the steps shown and concludes the two braces must be congruent. Where did Vy go wrong?"},
          {"vi":"Thiếu thêm một cạnh góc vuông hoặc một góc nhọn bằng nhau","en":"Still needs one equal leg or one equal acute angle"},
          [{"vi":"Bạn Vy kết luận đúng vì hai tam giác vuông cùng cạnh huyền luôn bằng nhau","en":"Vy is right because right triangles with equal hypotenuses are always congruent","loi":{"vi":"Có thể vẽ nhiều tam giác vuông cùng cạnh huyền 13 cm nhưng hai cạnh góc vuông khác hẳn nhau.","en":"Many right triangles share a 13 cm hypotenuse while having completely different leg lengths."}},
            {"vi":"Cần biết cả ba góc bằng nhau mới suy ra hai tấm bằng nhau","en":"All three angles must be equal before concluding the triangles are congruent","loi":{"vi":"Ba góc bằng nhau chỉ cho hai tam giác cùng hình dạng, kích thước vẫn có thể khác nhau.","en":"Three equal angles only give similar shapes; their sizes can still be different."}},
            {"vi":"Hai tam giác vuông không thể xét bằng nhau theo cạnh huyền","en":"Right triangles cannot be tested for congruence using the hypotenuse","loi":{"vi":"Cạnh huyền vẫn dùng được, nhưng phải đi kèm thêm một cạnh góc vuông hoặc một góc nhọn bằng nhau.","en":"The hypotenuse can be used, as long as it is paired with an equal leg or an equal acute angle."}}],
          {"vi":"Hai tam giác vuông chỉ có chung cạnh huyền 13 cm chưa đủ để bằng nhau; cần thêm một cạnh góc vuông bằng nhau hoặc một góc nhọn bằng nhau.","en":"Sharing only a 13 cm hypotenuse is not enough for right triangles to be congruent; they also need one equal leg or one equal acute angle."},
          {"loai":"day","o":[{"vi":"Hai tam giác vuông","en":"Two right triangles"},{"vi":"Cùng cạnh huyền 13 cm","en":"Same 13 cm hypotenuse"},{"vi":"Kết luận bằng nhau","en":"Conclude congruent"}],"alt":{"vi":"Sơ đồ ba bước của bạn Vy: hai tam giác vuông, cùng cạnh huyền 13 cm, suy ra bằng nhau.","en":"Vy's three-step diagram: two right triangles, same 13 cm hypotenuse, conclude congruent."}}),
        q("rt-case-tt2", "m7-right-triangle-congruence", 1,
          {"vi":"Hai tấm ê-ke gỗ hình tam giác vuông đều có cạnh góc vuông ngắn bằng 15 cm (giả sử). Muốn khẳng định hai ê-ke bằng nhau theo trường hợp cạnh huyền − cạnh góc vuông, còn thiếu điều gì?","en":"Two wooden right-triangular set squares both have a shorter leg of 15 cm (sample). To conclude they are congruent by hypotenuse-leg, what condition is still missing?"},
          {"vi":"Cạnh huyền của hai ê-ke cũng phải bằng nhau","en":"The hypotenuses of both set squares must also be equal"},
          [{"vi":"Hai cạnh góc vuông dài của hai ê-ke phải khác nhau","en":"The longer legs of the two set squares must be different","loi":{"vi":"Nếu hai cạnh góc vuông dài khác nhau thì hai ê-ke không thể trùng khít khi đặt chồng lên nhau.","en":"If the longer legs differ, the two set squares cannot overlap exactly."}},
            {"vi":"Góc vuông của hai ê-ke phải đo lại xem có bằng 90° không","en":"Both right angles must be remeasured to confirm they are 90°","loi":{"vi":"Đề bài đã cho hai ê-ke đều là tam giác vuông nên góc vuông đã mặc định bằng nhau.","en":"Both set squares are already given as right triangles, so their right angles are equal."}},
            {"vi":"Tổng ba góc của mỗi ê-ke phải bằng đúng 180°","en":"The angle sum of each set square must equal 180°","loi":{"vi":"Mọi tam giác đều có tổng ba góc bằng 180°, điều đó không phân biệt hai ê-ke có bằng nhau không.","en":"Every triangle has an angle sum of 180°, so that does not show congruence."}}],
          {"vi":"Đã có hai tam giác vuông và một cạnh góc vuông bằng 15 cm; theo trường hợp cạnh huyền − cạnh góc vuông, chỉ cần thêm điều kiện hai cạnh huyền bằng nhau.","en":"Both triangles are right triangles with one equal 15 cm leg; by the hypotenuse-leg test, they only need equal hypotenuses."}),
        q("rt-angle-tt1", "m7-right-triangle-congruence", 1,
          {"vi":"Thanh đỡ giá sách có dạng tam giác ABC vuông tại A, góc B bằng 37° như hình (giả sử). Tính số đo góc C.","en":"A bookshelf bracket forms triangle ABC right-angled at A with angle B = 37° as shown (sample). Find the measure of angle C."},
          {"vi":"53°","en":"53°"},
          [{"vi":"143°","en":"143°","loi":{"vi":"143° là kết quả 180° − 37°. Vì góc A đã bằng 90°, hai góc nhọn B và C chỉ có tổng 90°.","en":"143° comes from 180° − 37°. Since angle A is already 90°, acute angles B and C sum to 90°."}},
            {"vi":"63°","en":"63°","loi":{"vi":"Kiểm tra lại phép trừ 90° − 37°: thử cộng 63° + 37° = 100° bị dư 10°.","en":"Recheck 90° − 37°: adding 63° + 37° gives 100°, which is 10° too high."}},
            {"vi":"37°","en":"37°","loi":{"vi":"Hai góc nhọn chỉ bằng nhau khi mỗi góc bằng 45°. Ở đây góc B là 37° nên góc C khác góc B.","en":"Two acute angles are equal only when each is 45°. Here angle B is 37°, so angle C differs."}}],
          {"vi":"Trong tam giác vuông tại A, hai góc nhọn phụ nhau nên góc C = 90° − 37° = 53° (thử lại: 53° + 37° = 90°).","en":"In a triangle right-angled at A, the two acute angles are complementary, so angle C = 90° − 37° = 53° (check: 53° + 37° = 90°)."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[90,37,53],"chu":["90°","37°","?"],"alt":{"vi":"Tam giác ABC vuông tại A (90°), góc B bằng 37°, góc C ghi dấu hỏi.","en":"Triangle ABC right-angled at A (90°), angle B is 37°, angle C is marked with a question mark."}}),
        q("rt-angle-tt2", "m7-right-triangle-congruence", 3,
          {"vi":"Một chiếc thang dài 4 m tựa vào bức tường thẳng đứng tạo với mặt sân phẳng một góc 62° (giả sử). Hỏi chiếc thang tạo với bức tường một góc bao nhiêu độ?","en":"A 4 m ladder leans against a vertical wall, making a 62° angle with the flat yard (sample). What angle does the ladder make with the wall?"},
          {"vi":"28°","en":"28°"},
          [{"vi":"118°","en":"118°","loi":{"vi":"118° là kết quả 180° − 62°. Tường vuông góc mặt sân nên hai góc nhọn có tổng bằng 90°.","en":"118° comes from 180° − 62°. Because the wall meets the yard at 90°, the two acute angles sum to 90°."}},
            {"vi":"38°","en":"38°","loi":{"vi":"Kiểm tra lại phép trừ 90° − 62°: thử cộng 38° + 62° = 100° bị dư 10°.","en":"Recheck 90° − 62°: adding 38° + 62° gives 100°, which is 10° too high."}},
            {"vi":"32°","en":"32°","loi":{"vi":"Thử cộng lại 32° + 62° = 94°, vượt 90° tới 4° (chiều dài 4 m không dùng để tính góc).","en":"Check the sum: 32° + 62° = 94°, exceeding 90° by 4° (the 4 m length is not used for the angle)."}}],
          {"vi":"Tường vuông góc với mặt sân tạo thành tam giác vuông, nên góc giữa thang và tường là 90° − 62° = 28° (thử lại: 28° + 62° = 90°; độ dài 4 m là dữ kiện thừa).","en":"The wall and yard meet at 90°, forming a right triangle, so the angle with the wall is 90° − 62° = 28° (check: 28° + 62° = 90°; the 4 m length is extra)."}),
        q("iso-angle-tt1", "m7-isosceles", 0,
          {"vi":"Khung mái hiên có dạng tam giác ABC cân tại A với góc ở đỉnh A bằng 108° như hình (giả sử). Tính số đo góc đáy B.","en":"An awning frame forms triangle ABC isosceles at A with vertex angle A = 108° as shown (sample). Find base angle B."},
          {"vi":"36°","en":"36°"},
          [{"vi":"72°","en":"72°","loi":{"vi":"72° là tổng hai góc ở đáy (180° − 108°). Vì tam giác cân tại A nên hai góc đáy bằng nhau, cần chia đôi.","en":"72° is the sum of both base angles (180° − 108°). Since the triangle is isosceles at A, divide by 2."}},
            {"vi":"54°","en":"54°","loi":{"vi":"54° là lấy 108° : 2. Góc đáy tính từ phần còn lại sau khi lấy 180° trừ góc đỉnh rồi chia 2.","en":"54° comes from 108° ÷ 2. Subtract the vertex angle from 180° first, then divide by 2."}},
            {"vi":"46°","en":"46°","loi":{"vi":"Thử lại: 46° + 46° + 108° = 200°, vượt quá 180°. Kiểm tra lại phép trừ 180° − 108° = 72°.","en":"Check: 46° + 46° + 108° = 200°, over 180°. Recheck 180° − 108° = 72°."}}],
          {"vi":"Tam giác ABC cân tại A nên góc B = góc C = (180° − 108°) : 2 = 72° : 2 = 36° (thử lại: 36° + 36° + 108° = 180°).","en":"Since triangle ABC is isosceles at A, angle B = angle C = (180° − 108°) ÷ 2 = 72° ÷ 2 = 36° (check: 36° + 36° + 108° = 180°)."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[108,36,36],"chu":["108°","?",""],"alt":{"vi":"Tam giác ABC cân tại A: góc đỉnh A bằng 108°, góc đáy B ghi dấu hỏi.","en":"Triangle ABC isosceles at A: vertex angle A is 108°, base angle B is marked with a question mark."}}),
        q("iso-angle-tt2", "m7-isosceles", 2,
          {"vi":"Lá cờ lưu niệm hình tam giác MNP cân tại M có góc ở đáy N bằng 64° (giả sử). Tính số đo góc ở đỉnh M.","en":"A triangular pennant MNP isosceles at M has base angle N = 64° (sample). Find the measure of vertex angle M."},
          {"vi":"52°","en":"52°"},
          [{"vi":"116°","en":"116°","loi":{"vi":"116° là lấy 180° − 64° mà quên trừ thêm góc đáy P cũng bằng 64°.","en":"116° comes from 180° − 64°, forgetting to subtract the other base angle P = 64°."}},
            {"vi":"58°","en":"58°","loi":{"vi":"58° là lấy (180° − 64°) : 2 như khi 64° là góc đỉnh. Ở đây N là góc ở đáy.","en":"58° comes from (180° − 64°) ÷ 2 as if 64° were the vertex angle. Here N is a base angle."}},
            {"vi":"62°","en":"62°","loi":{"vi":"Thử cộng lại: 62° + 64° + 64° = 190°, dư 10° so với tổng 180°.","en":"Check the sum: 62° + 64° + 64° = 190°, which is 10° over 180°."}}],
          {"vi":"Tam giác MNP cân tại M nên hai góc đáy bằng nhau: góc P = góc N = 64°. Góc ở đỉnh M = 180° − 2 · 64° = 180° − 128° = 52° (thử lại: 52° + 64° + 64° = 180°).","en":"Since MNP is isosceles at M, base angles are equal: angle P = angle N = 64°. Vertex angle M = 180° − 2 · 64° = 52° (check: 52° + 64° + 64° = 180°)."}),
        q("iso-axis-tt1", "m7-isosceles", 2,
          {"vi":"Khung diều tam giác ABC cân tại A có AB = AC = 10 dm như hình (giả sử). Trục đối xứng đi qua A cắt cạnh đáy BC tại M với BM = 4 dm. Tính độ dài cạnh đáy BC.","en":"A kite frame forms triangle ABC isosceles at A with AB = AC = 10 dm as shown (sample). Its symmetry axis through A meets base BC at M with BM = 4 dm. Find base length BC."},
          {"vi":"8 dm","en":"8 dm"},
          [{"vi":"4 dm","en":"4 dm","loi":{"vi":"4 dm mới là nửa cạnh đáy BM. Trục đối xứng đi qua trung điểm của BC nên cả cạnh đáy dài gấp đôi.","en":"4 dm is only half-base BM. The symmetry axis passes through the midpoint of BC, so BC is twice as long."}},
            {"vi":"10 dm","en":"10 dm","loi":{"vi":"10 dm là độ dài cạnh bên AB, không nhất thiết bằng cạnh đáy BC của tam giác cân.","en":"10 dm is leg AB, which does not have to equal base BC in an isosceles triangle."}},
            {"vi":"14 dm","en":"14 dm","loi":{"vi":"14 dm là lấy 10 + 4. Cạnh đáy BC không bằng tổng cạnh bên với nửa đáy mà bằng hai lần BM.","en":"14 dm comes from 10 + 4. Base BC is twice BM, not the sum of a leg and half-base."}}],
          {"vi":"Trục đối xứng của tam giác cân ABC là đường trung trực của cạnh đáy BC nên M là trung điểm BC. Vậy BC = 4 · 2 = 8 dm (thử lại: 8 : 2 = 4 dm; AB = AC = 10 dm là dữ kiện thừa).","en":"The symmetry axis of isosceles triangle ABC is the perpendicular bisector of base BC, so M is its midpoint. Thus BC = 4 · 2 = 8 dm (check: 8 ÷ 2 = 4 dm; AB = AC = 10 dm is extra)."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[10,8,10],"chu":["10 dm","?","10 dm"],"alt":{"vi":"Tam giác ABC cân tại A: cạnh AB và AC đều ghi 10 dm, cạnh đáy BC ghi dấu hỏi.","en":"Triangle ABC isosceles at A: sides AB and AC are labelled 10 dm, base BC is marked with a question mark."}}),
        q("iso-axis-tt2", "m7-isosceles", 0,
          {"vi":"Khi gấp đôi tấm thiệp hình tam giác DEF cân tại D sao cho đỉnh E trùng khít đỉnh F, nếp gấp tạo thành đường nào đối với cạnh đáy EF?","en":"When folding an isosceles triangular card DEF (isosceles at D) in half so vertex E meets vertex F exactly, what line does the crease form relative to base EF?"},
          {"vi":"Đường trung trực của cạnh EF và đi qua đỉnh D","en":"The perpendicular bisector of base EF passing through vertex D"},
          [{"vi":"Đường song song với cạnh EF và đi qua đỉnh D","en":"A line parallel to base EF passing through vertex D","loi":{"vi":"Khi E trùng khít F thì nếp gấp phải cắt EF và vuông góc với EF, không thể song song.","en":"When E folds onto F, the crease must cross EF at a right angle, never run parallel."}},
            {"vi":"Đường đi qua đỉnh D nhưng chỉ vuông góc cạnh bên DE","en":"A line through vertex D perpendicular to side DE","loi":{"vi":"Gấp E trùng F là đối xứng hai đầu cạnh đáy EF, nên nếp gấp vuông góc với EF chứ không phải DE.","en":"Folding E onto F mirrors the endpoints of base EF, so the crease is perpendicular to EF, not DE."}},
            {"vi":"Đường đi qua trung điểm EF nhưng không qua đỉnh D","en":"A line through the midpoint of EF missing vertex D","loi":{"vi":"Vì DE = DF nên đỉnh D cách đều E và F, suy ra D luôn nằm trên đường trung trực của EF.","en":"Since DE = DF, vertex D is equidistant from E and F and must lie on the perpendicular bisector of EF."}}],
          {"vi":"Gấp E trùng khít F tạo ra trục đối xứng của đoạn EF, chính là đường trung trực của EF. Vì DE = DF nên đỉnh D cũng nằm trên đường trung trực này.","en":"Folding E onto F creates the symmetry axis of segment EF, which is its perpendicular bisector. Since DE = DF, vertex D lies on that same line."}),
        q("tm-centroid-tt1", "m7-triangle-medians-bisectors", 3,
          {"vi":"Tấm bìa cứng hình tam giác ABC nặng 120 g có đường trung tuyến AM dài 21 cm (giả sử). Để đặt đầu bút giữ tấm bìa thăng bằng tại trọng tâm G, điểm G cách đỉnh A bao nhiêu xăng-ti-mét?","en":"A 120 g triangular cardboard sheet ABC has median AM of length 21 cm (sample). To balance the sheet on a pencil tip at centroid G, how far is G from vertex A?"},
          {"vi":"14 cm","en":"14 cm"},
          [{"vi":"7 cm","en":"7 cm","loi":{"vi":"7 cm là khoảng cách GM từ trọng tâm tới trung điểm M (1/3 · 21). Khoảng cách từ đỉnh A gấp đôi đoạn đó.","en":"7 cm is GM from the centroid to midpoint M (1/3 · 21). The distance from vertex A is twice as long."}},
            {"vi":"10,5 cm","en":"10.5 cm","loi":{"vi":"10,5 cm là lấy 21 : 2 như trung điểm. Trọng tâm chia đường trung tuyến theo tỉ lệ 2/3 tính từ đỉnh.","en":"10.5 cm comes from 21 ÷ 2 as a midpoint. The centroid lies 2/3 of the median away from the vertex."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Thử lại: 18 : 21 không bằng 2/3. Hãy chia 21 cm thành 3 phần bằng nhau rồi lấy 2 phần.","en":"Check: 18 ÷ 21 is not 2/3. Divide 21 cm into 3 equal parts and take 2 parts."}}],
          {"vi":"Trọng tâm G cách đỉnh A một khoảng bằng 2/3 đường trung tuyến AM: AG = 2/3 · 21 = 14 cm (thử lại: 14 : 2 · 3 = 21 cm; khối lượng 120 g là dữ kiện thừa).","en":"Centroid G is 2/3 of median AM from vertex A: AG = 2/3 · 21 = 14 cm (check: 14 ÷ 2 · 3 = 21 cm; the 120 g mass is extra)."}),
        q("tm-centroid-tt2", "m7-triangle-medians-bisectors", 1,
          {"vi":"Tấm bảng trang trí tam giác có trung tuyến BN dài 18 cm (giả sử). Bạn Khang tìm trọng tâm G theo sơ đồ và đánh dấu G cách đỉnh B đúng 9 cm. Bạn Khang làm sai ở đâu?","en":"A triangular display board has median BN = 18 cm (sample). Khang finds centroid G using the steps shown and marks G at 9 cm from vertex B. Where did Khang go wrong?"},
          {"vi":"Khang nhầm trọng tâm với trung điểm, đúng ra BG bằng 2/3 của BN","en":"Khang took the midpoint instead of 2/3 of BN from vertex B"},
          [{"vi":"Khang làm đúng vì trọng tâm chia đôi đường trung tuyến BN","en":"Khang is right because the centroid bisects median BN","loi":{"vi":"Trọng tâm không nằm ở giữa đường trung tuyến mà cách đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến.","en":"The centroid is not the midpoint of a median; it lies 2/3 of the median length from the vertex."}},
            {"vi":"Khang chia nhầm, đúng ra 18 : 2 phải bằng 6 cm","en":"Khang divided wrong; 18 ÷ 2 should be 6 cm","loi":{"vi":"18 : 2 = 9 là đúng phép tính, nhưng công thức tìm trọng tâm phải nhân 2/3 chứ không chia 2.","en":"18 ÷ 2 = 9 is right arithmetic, but the centroid formula multiplies by 2/3 instead of dividing by 2."}},
            {"vi":"Trọng tâm G phải cách đỉnh B đúng 1/3 của BN là 6 cm","en":"Centroid G should lie 1/3 of BN, or 6 cm, from vertex B","loi":{"vi":"6 cm là khoảng cách từ trọng tâm đến trung điểm N. Khoảng cách từ đỉnh B chiếm 2/3 đường trung tuyến.","en":"6 cm is the distance from the centroid to midpoint N. The distance from vertex B is 2/3 of the median."}}],
          {"vi":"Trọng tâm G cách đỉnh B bằng 2/3 đường trung tuyến BN, tức là 2/3 · 18 = 12 cm (thử lại: 12 : 2 · 3 = 18 cm). Bạn Khang chia đôi 18 : 2 = 9 cm là lấy nhầm trung điểm.","en":"Centroid G is 2/3 of median BN from vertex B, giving 2/3 · 18 = 12 cm (check: 12 ÷ 2 · 3 = 18 cm). Dividing 18 ÷ 2 = 9 cm gives the midpoint instead."},
          {"loai":"day","o":[{"vi":"Trung tuyến BN = 18 cm","en":"Median BN = 18 cm"},{"vi":"Lấy 18 : 2 = 9 cm","en":"Compute 18 ÷ 2 = 9 cm"},{"vi":"Đặt G cách B 9 cm","en":"Mark G 9 cm from B"}],"alt":{"vi":"Sơ đồ ba bước của Khang: trung tuyến BN dài 18 cm, chia 2 được 9 cm, đặt G cách B 9 cm.","en":"Khang's three-step diagram: median BN = 18 cm, divide by 2 for 9 cm, mark G 9 cm from B."}}),
        q("tm-bisector-tt1", "m7-triangle-medians-bisectors", 1,
          {"vi":"Mảnh vườn tam giác ABC có điểm đặt vòi tưới I là giao điểm ba đường phân giác, cách hàng rào AB là 7 m (giả sử). Hỏi tổng khoảng cách từ I đến cả ba hàng rào AB, BC và CA là bao nhiêu mét?","en":"In triangular garden ABC, sprinkler I is at the intersection of the three angle bisectors, 7 m from fence AB (sample). What is the sum of distances from I to all three fences?"},
          {"vi":"21 m","en":"21 m"},
          [{"vi":"7 m","en":"7 m","loi":{"vi":"7 m mới là khoảng cách từ I đến một hàng rào. Đề hỏi tổng khoảng cách đến cả ba hàng rào.","en":"7 m is the distance to just one fence. The question asks for the sum to all three fences."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"14 m là cộng hai hàng rào (7 · 2). Mảnh vườn tam giác có ba hàng rào cùng cách đều điểm I.","en":"14 m counts only two fences (7 · 2). A triangular garden has three fences equidistant from I."}},
            {"vi":"28 m","en":"28 m","loi":{"vi":"28 m là lấy 7 · 4 như hình tứ giác. Mảnh vườn hình tam giác chỉ có ba cạnh.","en":"28 m comes from 7 · 4 as for a quadrilateral. A triangular garden has only three sides."}}],
          {"vi":"Giao điểm ba đường phân giác I cách đều ba cạnh nên khoảng cách đến mỗi hàng rào đều là 7 m. Tổng khoảng cách đến ba hàng rào là 7 · 3 = 21 m (thử lại: 21 : 3 = 7 m).","en":"The incenter I is equidistant from all three sides, so it is 7 m from each fence. The total distance is 7 · 3 = 21 m (check: 21 ÷ 3 = 7 m)."}),
        q("tm-bisector-tt2", "m7-triangle-medians-bisectors", 3,
          {"vi":"Trên bản vẽ mái tam giác PQR, điểm I là giao điểm ba đường phân giác với số đo hai góc như bảng (giả sử). Tính số đo góc PRI.","en":"On a triangular roof plan PQR, point I is the intersection of the three angle bisectors with two angles given in the sample table. Find the measure of angle PRI."},
          {"vi":"32°","en":"32°"},
          [{"vi":"64°","en":"64°","loi":{"vi":"64° là cả góc R (180° − 64° − 52°). Tia RI là tia phân giác nên cần chia đôi góc R.","en":"64° is the full angle R (180° − 64° − 52°). Ray RI bisects angle R, so divide by 2."}},
            {"vi":"26°","en":"26°","loi":{"vi":"26° là nửa góc Q (52° : 2). Đề hỏi góc PRI ở đỉnh R, cần tính góc R trước rồi chia đôi.","en":"26° is half of angle Q (52° ÷ 2). Angle PRI is at vertex R, so find angle R first."}},
            {"vi":"58°","en":"58°","loi":{"vi":"58° là trung bình cộng (64° + 52°) : 2. Cần lấy 180° trừ tổng góc P và Q rồi chia đôi.","en":"58° is the average (64° + 52°) ÷ 2. Subtract the sum of P and Q from 180° first, then halve."}}],
          {"vi":"Góc R = 180° − 64° − 52° = 64° (thử lại: 64° + 52° + 64° = 180°). Vì RI là tia phân giác góc R nên góc PRI = 64° : 2 = 32° (thử lại: 32° · 2 = 64°).","en":"Angle R = 180° − 64° − 52° = 64° (check: 64° + 52° + 64° = 180°). Since RI bisects angle R, angle PRI = 64° ÷ 2 = 32° (check: 32° · 2 = 64°)."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Angle"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Góc P","en":"Angle P"},"64°"],[{"vi":"Góc Q","en":"Angle Q"},"52°"]],"alt":{"vi":"Bảng số đo hai góc của tam giác PQR (giả sử): góc P bằng 64°, góc Q bằng 52°.","en":"Sample angle table for triangle PQR: angle P is 64°, angle Q is 52°."}}),
        q("tm-tell-tt1", "m7-triangle-medians-bisectors", 0,
          {"vi":"Khi làm mô hình sân chơi tam giác không cân, nhóm bạn cần chọn một điểm đặt trụ giữ thăng bằng tấm mô hình và một điểm đặt đèn cách đều ba mép sân. Nên chọn cặp điểm nào?","en":"Building a non-isosceles triangular park model, students need one point to balance the board and one point for a lamp equidistant from all three edges. Which pair should they choose?"},
          {"vi":"Thăng bằng ở trọng tâm, đèn cách đều ba mép ở giao ba phân giác","en":"Balance at the centroid; lamp equidistant from edges at the incenter"},
          [{"vi":"Thăng bằng ở giao ba phân giác, đèn ở trọng tâm","en":"Balance at the incenter; lamp equidistant from edges at the centroid","loi":{"vi":"Hai vai trò bị đổi ngược: trọng tâm là điểm cân bằng tấm phẳng, còn giao ba phân giác cách đều ba cạnh.","en":"The roles are swapped: the centroid balances the flat board, while the incenter is equidistant from the sides."}},
            {"vi":"Đặt cả trụ thăng bằng lẫn đèn tại cùng một trọng tâm","en":"Place both the balance pin and the lamp at the centroid","loi":{"vi":"Trong tam giác không cân, trọng tâm và giao ba phân giác là hai điểm khác nhau nên không dùng chung được.","en":"In a non-isosceles triangle, the centroid and incenter are distinct points, so one spot cannot serve both."}},
            {"vi":"Đặt cả hai tại giao điểm ba đường trung trực","en":"Place both at the intersection of the three perpendicular bisectors","loi":{"vi":"Giao ba đường trung trực cách đều ba đỉnh chứ không phải điểm thăng bằng hay điểm cách đều ba cạnh.","en":"The circumcenter is equidistant from the vertices, not the balance point or equidistant from the edges."}}],
          {"vi":"Trọng tâm là điểm giữ thăng bằng tấm tam giác đồng chất; giao điểm ba đường phân giác là điểm cách đều ba cạnh (ba mép sân).","en":"The centroid balances a uniform triangular board; the incenter (intersection of angle bisectors) is equidistant from all three edges."}),
        q("tm-tell-tt2", "m7-triangle-medians-bisectors", 2,
          {"vi":"Xưởng mộc làm tấm biển tam giác đều cạnh 30 cm (giả sử), cần một lỗ treo thăng bằng và một lỗ gắn chốt cách đều ba mép biển. Hỏi thực tế chỉ cần khoan ít nhất mấy lỗ?","en":"A workshop makes an equilateral triangular sign with 30 cm sides (sample), needing a balance hole and a peg hole equidistant from all three edges. What is the fewest holes needed?"},
          {"vi":"1 lỗ vì trong tam giác đều, trọng tâm trùng giao ba phân giác","en":"1 hole because the centroid and incenter coincide in an equilateral triangle"},
          [{"vi":"2 lỗ vì trọng tâm và giao ba phân giác luôn tách rời","en":"2 holes because the centroid and incenter are always distinct","loi":{"vi":"Hai điểm này tách rời ở tam giác thường, nhưng trong tam giác đều mỗi đường trung tuyến cũng là đường phân giác.","en":"They are separate in general triangles, but in an equilateral triangle every median is also an angle bisector."}},
            {"vi":"3 lỗ tương ứng với ba cạnh của tấm biển tam giác","en":"3 holes corresponding to the three edges of the triangular sign","loi":{"vi":"Cả trọng tâm lẫn giao ba phân giác đều là điểm duy nhất bên trong tam giác, không phải ba điểm.","en":"Both the centroid and the incenter are single points inside the triangle, not three separate points."}},
            {"vi":"Không xác định được vì chưa biết độ dày tấm gỗ","en":"Cannot tell without knowing the thickness of the wooden board","loi":{"vi":"Vị trí trọng tâm và giao ba phân giác chỉ phụ thuộc hình dạng mặt tam giác, không phụ thuộc độ dày.","en":"The centroid and incenter positions depend only on the triangular face, not on the board's thickness."}}],
          {"vi":"Trong tam giác đều, ba đường trung tuyến trùng với ba đường phân giác nên trọng tâm trùng với giao điểm ba đường phân giác. Do đó chỉ cần khoan đúng 1 lỗ.","en":"In an equilateral triangle, the medians coincide with the angle bisectors, so the centroid and incenter are the exact same point. Only 1 hole is needed."}),
        q("alt-foot-tt1", "m7-triangle-perpendicular-altitudes", 2,
          {"vi":"Trên mô hình tam giác tù MNP có góc M bằng 115° (giả sử), bạn Đức nối đỉnh N với trung điểm cạnh MP rồi gọi đó là đường cao hạ từ N. Bạn Đức làm sai ở đâu?","en":"On an obtuse triangle model MNP with angle M = 115° (sample), Duc connects vertex N to the midpoint of side MP and calls it the altitude from N. Where did Duc go wrong?"},
          {"vi":"Đức vẽ đường trung tuyến; đường cao phải vuông góc đường thẳng MP","en":"Duc drew a median; the altitude must be perpendicular to line MP"},
          [{"vi":"Đức vẽ đúng vì đường cao luôn đi qua trung điểm cạnh đối diện","en":"Duc is right because an altitude always meets the opposite midpoint","loi":{"vi":"Đường đi qua trung điểm cạnh đối diện là đường trung tuyến, chỉ trùng đường cao khi tam giác cân tại N.","en":"A segment to the opposite midpoint is a median; it matches the altitude only when isosceles at N."}},
            {"vi":"Tam giác tù không có đường cao hạ từ đỉnh N","en":"An obtuse triangle has no altitude from vertex N","loi":{"vi":"Mọi tam giác đều có đủ ba đường cao; với góc M tù, chân đường cao hạ từ N nằm ngoài đoạn MP.","en":"Every triangle has three altitudes; with obtuse angle M, the foot from N falls outside segment MP."}},
            {"vi":"Đường cao hạ từ N phải song song với cạnh MP","en":"The altitude from N must be parallel to side MP","loi":{"vi":"Đường cao phải vuông góc với đường thẳng chứa cạnh đối diện chứ không bao giờ song song.","en":"An altitude must be perpendicular to the line of the opposite side, never parallel."}}],
          {"vi":"Đoạn nối N với trung điểm MP là đường trung tuyến. Đường cao hạ từ N phải kẻ vuông góc với đường thẳng chứa MP (vì góc M = 115° tù nên chân đường cao rơi ra ngoài đoạn MP).","en":"The segment from N to the midpoint of MP is a median. The altitude from N must be perpendicular to line MP (since angle M = 115° is obtuse, its foot falls outside segment MP)."}),
        q("alt-foot-tt2", "m7-triangle-perpendicular-altitudes", 0,
          {"vi":"Một khung kèo gỗ có dạng tam giác ABC vuông tại đỉnh A. Hỏi trực tâm H (giao điểm ba đường cao) của khung tam giác này nằm ở vị trí nào?","en":"A wooden roof truss forms triangle ABC right-angled at vertex A. Where is the orthocenter H (intersection of the three altitudes) of this triangular truss located?"},
          {"vi":"Trùng ngay tại đỉnh góc vuông A","en":"Right at the right-angle vertex A"},
          [{"vi":"Nằm ở trung điểm cạnh huyền BC","en":"At the midpoint of hypotenuse BC","loi":{"vi":"Trung điểm cạnh huyền là giao ba đường trung trực (tâm đường tròn ngoại tiếp), không phải trực tâm.","en":"The hypotenuse midpoint is the circumcenter (perpendicular bisectors), not the orthocenter."}},
            {"vi":"Nằm hẳn bên ngoài tam giác ABC","en":"Strictly outside triangle ABC","loi":{"vi":"Trực tâm chỉ nằm ngoài tam giác khi tam giác có một góc tù. Ở đây tam giác vuông tại A.","en":"The orthocenter lies outside only in an obtuse triangle. Here triangle ABC is right-angled at A."}},
            {"vi":"Nằm ở chính giữa bên trong tam giác","en":"Strictly inside the middle of the triangle","loi":{"vi":"Hai cạnh góc vuông AB và AC chính là hai đường cao cắt nhau ngay tại A, nên trực tâm không nằm bên trong.","en":"Legs AB and AC are themselves two altitudes meeting right at A, so the orthocenter is not inside."}}],
          {"vi":"Vì tam giác ABC vuông tại A nên AB vuông góc AC; hai cạnh góc vuông chính là hai đường cao cắt nhau tại A. Do đó trực tâm H trùng ngay đỉnh A.","en":"Since triangle ABC is right-angled at A, legs AB and AC are perpendicular and serve as two altitudes meeting at A. Thus orthocenter H is at vertex A."}),
        q("alt-circum-tt1", "m7-triangle-perpendicular-altitudes", 3,
          {"vi":"Ba cột đèn A, B, C đứng ở ba góc sân (không thẳng hàng) với số đo như bảng (giả sử). Hộp điện O là giao điểm ba đường trung trực của tam giác ABC. Hỏi O cách cột đèn C bao nhiêu mét?","en":"Three lampposts A, B, C stand at three non-collinear yard corners with measurements in the sample table. Junction box O is the intersection of the three perpendicular bisectors of ABC. How far is O from lamppost C?"},
          {"vi":"14 m","en":"14 m"},
          [{"vi":"18 m","en":"18 m","loi":{"vi":"18 m là khoảng cách giữa hai cột A và B. Giao điểm ba đường trung trực cách đều ba đỉnh theo đoạn OA.","en":"18 m is the distance between posts A and B. The circumcenter is equidistant from all three vertices at distance OA."}},
            {"vi":"9 m","en":"9 m","loi":{"vi":"9 m là nửa cạnh AB (18 : 2). Khoảng cách từ O tới C bằng khoảng cách từ O tới A.","en":"9 m is half of AB (18 ÷ 2). The distance from O to C equals the distance from O to A."}},
            {"vi":"7 m","en":"7 m","loi":{"vi":"7 m là lấy 14 : 2. Vì O cách đều cả ba đỉnh A, B, C nên OC bằng đúng OA.","en":"7 m comes from 14 ÷ 2. Since O is equidistant from A, B, and C, OC equals OA."}}],
          {"vi":"Giao điểm ba đường trung trực O cách đều ba đỉnh A, B, C nên OC = OA = 14 m (khoảng cách AB = 18 m là dữ kiện thừa).","en":"The circumcenter O is equidistant from vertices A, B, and C, so OC = OA = 14 m (distance AB = 18 m is extra)."},
          {"loai":"bang","cot":[{"vi":"Đoạn đo","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["AB","18 m"],["OA","14 m"]],"alt":{"vi":"Bảng khoảng cách sân (giả sử): AB bằng 18 m, OA bằng 14 m.","en":"Sample yard distance table: AB is 18 m, OA is 14 m."}}),
        q("alt-circum-tt2", "m7-triangle-perpendicular-altitudes", 1,
          {"vi":"Ba ngôi nhà A, B, C nằm ở ba vị trí không thẳng hàng trong khu dân cư. Ban quản lí muốn đặt một trạm nước sạch cách đều cả ba ngôi nhà thì nên chọn giao điểm của ba đường nào?","en":"Three houses A, B, and C sit at non-collinear spots in a neighbourhood. To place a clean-water station equidistant from all three houses, which three lines' intersection should managers pick?"},
          {"vi":"Ba đường trung trực của tam giác ABC","en":"The three perpendicular bisectors of triangle ABC"},
          [{"vi":"Ba đường phân giác của tam giác ABC","en":"The three angle bisectors of triangle ABC","loi":{"vi":"Giao ba đường phân giác cách đều ba cạnh (ba con đường nối nhà) chứ không cách đều ba đỉnh.","en":"The angle bisectors meet at a point equidistant from the three sides, not the three vertices."}},
            {"vi":"Ba đường trung tuyến của tam giác ABC","en":"The three medians of triangle ABC","loi":{"vi":"Giao ba đường trung tuyến là trọng tâm cân bằng diện tích, không cách đều ba đỉnh ở tam giác thường.","en":"The medians meet at the centroid (balance point), which is not equidistant from the vertices in general."}},
            {"vi":"Ba đường cao của tam giác ABC","en":"The three altitudes of triangle ABC","loi":{"vi":"Giao ba đường cao là trực tâm, không có tính chất cách đều ba đỉnh của tam giác.","en":"The altitudes meet at the orthocenter, which is not equidistant from the three vertices."}}],
          {"vi":"Điểm cách đều ba đỉnh A, B, C của tam giác chính là giao điểm ba đường trung trực (tâm đường tròn ngoại tiếp tam giác ABC).","en":"The point equidistant from all three vertices A, B, and C is the intersection of the three perpendicular bisectors (the circumcenter of triangle ABC)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7UngDung3Drills };
})(typeof window === 'undefined' ? globalThis : window);

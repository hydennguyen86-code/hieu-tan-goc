/* Bộ luyện Toán 6 hai bước, phần 2: 23 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan6-hai-buoc-2.test.js.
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

  KL.toan6HaiBuoc2Drills = [
    {
      id: "toan6-hb-phan-so", title: {"vi":"Toán 6 · Hai bước: phân số và phép tính","en":"Maths 6 · Two steps: fractions and operations"}, goal: GOAL,
      levels: [
        lv("m6-fr-cmp", "Rút gọn và so sánh phân số", "Simplifying and comparing fractions"),
        lv("m6-fr-mixed", "Hỗn số và dấu của phân số", "Mixed numbers and signs of fractions"),
        lv("m6-fr-apply", "Dùng phân số để chia phần và tính giờ", "Fractions for sharing and time"),
        lv("m6-fo-calc", "Cộng, trừ, nhân, chia phân số", "The four operations with fractions"),
        lv("m6-fo-problems", "Hai bài toán về phân số", "The two kinds of fraction problems")
      ],
      questions: [
        q("m6-fr-cmp-tt3", "m6-fractions", 1,
          {"vi":"Trên trục số, mỗi đơn vị được chia thành 6 phần bằng nhau và điểm P biểu diễn một phân số. Nếu viết phân số đó với mẫu là 18 thì tử số bằng bao nhiêu?","en":"On the number line, each unit is split into 6 equal parts and point P represents a fraction. If written with denominator 18, what is its numerator?"},
          {"vi":"−15","en":"−15"},
          [{"vi":"−21","en":"−21","loi":{"vi":"Hãy đếm khoảng cách từ điểm 0 sang bên trái tới điểm P, thay vì đếm từ đầu trái của trục số.","en":"Count the steps from 0 to the left to point P, rather than counting from the far left end."}},
            {"vi":"15","en":"15","loi":{"vi":"Hãy nhìn vị trí của điểm P so với điểm 0 để xác định đúng dấu của phân số.","en":"Look at which side of 0 point P lies on to get the correct sign."}},
            {"vi":"−5","en":"−5","loi":{"vi":"Đó là tử số khi mẫu bằng 6; khi đổi sang mẫu mới, tử số cũng phải thay đổi cùng tỉ lệ.","en":"That is the numerator for denominator 6; scale the numerator by the same factor for the new denominator."}}],
          {"vi":"Điểm 0 ở vạch thứ 12 kể từ −2, nên điểm P ở vạch 7 nằm bên trái 0 đúng 5 phần nhỏ, biểu diễn −5/6. Nhân cả tử và mẫu với 3 được −15/18, vậy tử số là −15.","en":"Zero is 12 ticks from −2, so P at tick 7 is 5 sixths left of 0, giving −5/6. Multiplying numerator and denominator by 3 gives −15/18, so the numerator is −15."},
          {"loai":"truc","tu":-2,"den":1,"chia":6,"diem":[{"vach":7,"nhan":{"vi":"P","en":"P"}}],"alt":{"vi":"Trục số từ −2 đến 1, mỗi đơn vị chia 6 phần bằng nhau, điểm P nằm ở vạch thứ 7 kể từ −2.","en":"Number line from −2 to 1 with each unit split into 6 equal parts, showing point P at the 7th tick from −2."}}),
        q("m6-fr-cmp-tt4", "m6-fractions", 3,
          {"vi":"Trong bảng có bốn phân số (giả sử). Phân số nào vừa lớn hơn −2/3, vừa nhỏ hơn −1/2?","en":"The table lists four fractions (made up). Which fraction is both greater than −2/3 and less than −1/2?"},
          {"vi":"Thẻ B","en":"Card B"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Hãy đưa các phân số về cùng mẫu dương 12 rồi nhớ lại quy tắc so sánh hai số âm.","en":"Rewrite the fractions with positive denominator 12 and recall how negative numbers compare."}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Phân số này nằm bên phải hay bên trái −1/2 trên trục số khi cùng viết với mẫu 12?","en":"Does this fraction lie to the right or to the left of −1/2 when written over 12?"}},
            {"vi":"Thẻ D","en":"Card D","loi":{"vi":"Với hai phân số âm cùng mẫu dương, phân số nào có phần số lớn hơn thì nằm xa 0 hơn về bên trái.","en":"For negative fractions with the same positive denominator, the one further left of 0 is smaller."}}],
          {"vi":"Quy đồng mẫu 12: −2/3 = −8/12 và −1/2 = −6/12. Xét từng thẻ: A là −9/12, B là −7/12, C là −5/12, D là −10/12. Chỉ −7/12 nằm giữa −8/12 và −6/12.","en":"With denominator 12: −2/3 = −8/12 and −1/2 = −6/12. The cards are A = −9/12, B = −7/12, C = −5/12, and D = −10/12. Only −7/12 lies between −8/12 and −6/12."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phân số","en":"Fraction"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"−3/4"],[{"vi":"Thẻ B","en":"Card B"},"−7/12"],[{"vi":"Thẻ C","en":"Card C"},"−5/12"],[{"vi":"Thẻ D","en":"Card D"},"−5/6"]],"alt":{"vi":"Bảng ghi bốn thẻ phân số âm: Thẻ A là −3/4, Thẻ B là −7/12, Thẻ C là −5/12, Thẻ D là −5/6.","en":"Table showing four negative fraction cards: Card A −3/4, Card B −7/12, Card C −5/12, and Card D −5/6."}}),
        q("m6-fr-mixed-tt3", "m6-fractions", 0,
          {"vi":"Một hỗn số có phần phân số là 3/5 và khi viết dưới dạng phân số thì được 28/5. Nếu tăng phần nguyên của hỗn số đó thêm 2 đơn vị thì phân số mới nhận được là bao nhiêu?","en":"A mixed number has fractional part 3/5 and equals 28/5 as an improper fraction. If its whole-number part increases by 2, what improper fraction do you get?"},
          {"vi":"38/5","en":"38/5"},
          [{"vi":"30/5","en":"30/5","loi":{"vi":"Mỗi đơn vị ở phần nguyên tương ứng với bao nhiêu phần năm khi viết thành phân số?","en":"How many fifths does each whole unit represent when converted into a fraction?"}},
            {"vi":"34/5","en":"34/5","loi":{"vi":"Hãy tìm lại phần nguyên ban đầu của hỗn số rồi kiểm tra xem tăng thêm 2 đơn vị sẽ thêm bao nhiêu phần năm.","en":"Find the original whole part first, then check how many fifths adding 2 wholes contributes."}},
            {"vi":"38/7","en":"38/7","loi":{"vi":"Khi thay đổi phần nguyên của hỗn số, mẫu số của phần phân số có thay đổi theo không?","en":"When the whole-number part changes, does the denominator of the fraction change?"}}],
          {"vi":"Vì 28 : 5 = 5 dư 3 nên hỗn số ban đầu là 5 3/5. Tăng phần nguyên thêm 2 được 7 3/5. Đổi ra phân số: (7 · 5 + 3)/5 = 38/5.","en":"Since 28 : 5 = 5 remainder 3, the original mixed number is 5 3/5. Increasing the whole part by 2 gives 7 3/5, which equals (7 · 5 + 3)/5 = 38/5."}),
        q("m6-fr-mixed-tt4", "m6-fractions", 2,
          {"vi":"Muốn đổi hỗn số 5 4/6 ra phân số tối giản, Minh làm theo ba bước trong hình. Minh bắt đầu sai ở bước nào?","en":"To convert the mixed number 5 4/6 into a fraction in simplest form, Minh follows the three steps shown. At which step does Minh first go wrong?"},
          {"vi":"Sai ở Bước 2","en":"Wrong at Step 2"},
          [{"vi":"Sai ở Bước 1","en":"Wrong at Step 1","loi":{"vi":"Hãy kiểm tra lại xem rút gọn phần phân số trước khi đổi hỗn số có làm thay đổi giá trị không.","en":"Check whether simplifying the fractional part first changes the value of the mixed number."}},
            {"vi":"Sai ở Bước 3","en":"Wrong at Step 3","loi":{"vi":"Hãy thử ước lượng xem 5 4/6 lớn hơn 5, còn phân số ở cuối lời giải lớn hơn hay nhỏ hơn 5.","en":"Estimate the size of 5 4/6 against 5, and check where the calculation actually drifted away."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử đổi kết quả cuối cùng ngược lại thành hỗn số xem có ra đúng 5 2/3 không.","en":"Try converting the final fraction back into a mixed number to see if it matches 5 2/3."}}],
          {"vi":"Rút gọn 4/6 = 2/3 là đúng. Khi đổi 5 2/3 ra phân số, phải lấy phần nguyên nhân mẫu rồi cộng tử: 5 · 3 + 2 = 17, không phải 5 · 2 + 3. Kết quả đúng là 17/3.","en":"Simplifying 4/6 = 2/3 is right. To convert 5 2/3, multiply the whole part by the denominator and add the numerator: 5 · 3 + 2 = 17, not 5 · 2 + 3. The right answer is 17/3."},
          {"loai":"day","o":[{"vi":"B1: Rút gọn 4/6 = 2/3","en":"S1: Simplify 4/6 = 2/3"},{"vi":"B2: Tử = 5·2+3 = 13","en":"S2: Num = 5·2+3 = 13"},{"vi":"B3: Viết 13/3","en":"S3: Write 13/3"}],"alt":{"vi":"Dãy ba bước Minh đổi hỗn số 5 4/6: rút gọn 4/6 thành 2/3, tính tử số 5 · 2 + 3 = 13, viết 13/3.","en":"Three-step box showing Minh converting 5 4/6: simplify 4/6 to 2/3, compute numerator 5 · 2 + 3 = 13, write 13/3."}}),
        q("m6-fr-apply-tt3", "m6-fractions", 2,
          {"vi":"Dũng đi bộ từ nhà ra bến xe hết 18 phút, bằng 3/5 tổng thời gian đi từ nhà đến thư viện (giả sử). Tổng thời gian Dũng đi từ nhà đến thư viện là bao nhiêu giờ (viết dưới dạng phân số tối giản)?","en":"Dung walks from home to the bus stop in 18 minutes, which is 3/5 of the total travel time to the library (made up). What is the total travel time in hours, as a simplified fraction?"},
          {"vi":"1/2 giờ","en":"1/2 hour"},
          [{"vi":"3/10 giờ","en":"3/10 hour","loi":{"vi":"18 phút mới chỉ là một phần của cả chuyến đi; hãy tìm tổng số phút trước khi đổi ra giờ.","en":"18 minutes is only part of the trip; find the full trip duration in minutes before converting to hours."}},
            {"vi":"1/10 giờ","en":"1/10 hour","loi":{"vi":"Số này mới là một phần nhỏ của chuyến đi. Thử so nó với 18 phút Dũng đã đi bộ.","en":"This is only a small part of the trip. Compare it with the 18 minutes Dung has already walked."}},
            {"vi":"9/50 giờ","en":"9/50 hour","loi":{"vi":"Tổng thời gian đi cả quãng đường phải lớn hơn hay nhỏ hơn 18 phút?","en":"Should the total travel time for the whole journey be longer or shorter than 18 minutes?"}}],
          {"vi":"18 phút chiếm 3/5 tổng thời gian nên 1/5 tổng thời gian là 18 : 3 = 6 phút. Tổng thời gian là 6 · 5 = 30 phút. Đổi ra giờ: 30/60 = 1/2 giờ.","en":"Since 18 minutes is 3/5 of the total time, 1/5 is 18 : 3 = 6 minutes, so the total is 6 · 5 = 30 minutes. In hours, 30/60 = 1/2 hour."}),
        q("m6-fr-apply-tt4", "m6-fractions", 0,
          {"vi":"Bảng ghi lượng nước trái cây ở bốn bình và số cốc rót đều ra từ mỗi bình (giả sử). Bình nào cho mỗi cốc chứa nhiều hơn 1/4 lít nhưng ít hơn 1/3 lít?","en":"The table shows the volume of fruit juice in four jugs and the number of equal cups poured from each (made up). Which jug gives more than 1/4 litre and less than 1/3 litre per cup?"},
          {"vi":"Bình B","en":"Jug B"},
          [{"vi":"Bình A","en":"Jug A","loi":{"vi":"Hãy so sánh phần nước của mỗi cốc từ bình này với 1/4 lít.","en":"Compare the amount in one cup from this jug against 1/4 litre."}},
            {"vi":"Bình C","en":"Jug C","loi":{"vi":"Hãy quy đồng lượng nước mỗi cốc của bình này với 1/3 lít để kiểm tra giới hạn trên.","en":"Compare one cup from this jug with 1/3 litre using a common denominator to check the upper limit."}},
            {"vi":"Bình D","en":"Jug D","loi":{"vi":"Hãy so sánh lượng nước mỗi cốc của bình này với 1/4 lít bằng cách quy đồng mẫu.","en":"Compare one cup from this jug with 1/4 litre using a common denominator."}}],
          {"vi":"Mỗi cốc: Bình A là 1/5 (bé hơn 1/4); Bình B là 2/7, lớn hơn 1/4 (8/28 so với 7/28) và bé hơn 1/3 (6/21 so với 7/21); Bình C là 3/8 (lớn hơn 1/3); Bình D là 2/9 (bé hơn 1/4). Chỉ Bình B thoả cả hai.","en":"Per cup: Jug A is 1/5 (under 1/4); Jug B is 2/7, above 1/4 (8/28 vs 7/28) and under 1/3 (6/21 vs 7/21); Jug C is 3/8 (over 1/3); Jug D is 2/9 (under 1/4). Only Jug B fits."},
          {"loai":"bang","cot":[{"vi":"Bình","en":"Jug"},{"vi":"Lít","en":"Litres"},{"vi":"Số cốc","en":"Cups"}],"hang":[[{"vi":"Bình A","en":"Jug A"},1,5],[{"vi":"Bình B","en":"Jug B"},2,7],[{"vi":"Bình C","en":"Jug C"},3,8],[{"vi":"Bình D","en":"Jug D"},2,9]],"alt":{"vi":"Bảng ghi lượng nước và số cốc rót đều của bốn bình: Bình A 1 lít 5 cốc, Bình B 2 lít 7 cốc, Bình C 3 lít 8 cốc, Bình D 2 lít 9 cốc.","en":"Table showing juice volume and equal cups poured for four jugs: Jug A 1 L / 5 cups, Jug B 2 L / 7 cups, Jug C 3 L / 8 cups, Jug D 2 L / 9 cups."}}),
        q("m6-fo-calc-tt3", "m6-fraction-ops", 3,
          {"vi":"Khi lấy một phân số x chia cho −3/4 thì thu được thương là −8/9. Phân số x tối giản là bao nhiêu?","en":"When a fraction x is divided by −3/4, the quotient is −8/9. What is x in simplest form?"},
          {"vi":"2/3","en":"2/3"},
          [{"vi":"−2/3","en":"−2/3","loi":{"vi":"Hãy kiểm tra lại quy tắc dấu khi nhân hai phân số cùng dấu âm.","en":"Check the sign rule when multiplying two negative fractions together."}},
            {"vi":"32/27","en":"32/27","loi":{"vi":"Thử lấy phân số này chia cho −3/4 xem kết quả có ra đúng −8/9 không.","en":"Try dividing this fraction by −3/4 to see if you get −8/9."}},
            {"vi":"3/2","en":"3/2","loi":{"vi":"Để tìm số bị chia, hãy nghĩ xem ta cần nhân với số chia hay nhân với nghịch đảo của nó.","en":"To find the dividend, think whether you multiply by the divisor itself or by its reciprocal."}}],
          {"vi":"Muốn tìm số bị chia x, ta lấy thương nhân với số chia: x = (−8/9) · (−3/4) = 24/36 = 2/3.","en":"To find the dividend x, multiply the quotient by the divisor: x = (−8/9) · (−3/4) = 24/36 = 2/3."}),
        q("m6-fo-calc-tt4", "m6-fraction-ops", 1,
          {"vi":"Để tính giá trị biểu thức −2/5 + 3/4 · 2/3, Quân làm theo ba bước trong hình. Quân bắt đầu sai ở bước nào?","en":"To evaluate −2/5 + 3/4 · 2/3, Quan follows the three steps shown. At which step does Quan first go wrong?"},
          {"vi":"Sai ở Bước 3","en":"Wrong at Step 3"},
          [{"vi":"Sai ở Bước 1","en":"Wrong at Step 1","loi":{"vi":"Thử đổi 3/4 và 2/3 ra phần của một thanh 12 ô rồi kiểm tra phép nhân.","en":"Use a 12-box bar for 3/4 and 2/3, then check the multiplication."}},
            {"vi":"Sai ở Bước 2","en":"Wrong at Step 2","loi":{"vi":"Thử rút gọn từng phân số trong ô này xem có khớp với số ban đầu không.","en":"Simplify each fraction in this box and see whether it matches the numbers before it."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử đổi các phân số ra số thập phân, tính lại rồi so với kết quả trong hình.","en":"Change the fractions to decimals, work it out again, and compare with the picture."}}],
          {"vi":"Bước 1 nhân trước và Bước 2 quy đồng mẫu 10 đều đúng. Ở Bước 3, cộng hai số khác dấu −4 + 5 phải được +1, nên kết quả đúng là 1/10 chứ không phải −9/10.","en":"Step 1 (multiplying first) and Step 2 (common denominator 10) are right. In Step 3, adding opposite signs −4 + 5 gives +1, so the sum is 1/10, not −9/10."},
          {"loai":"day","o":[{"vi":"B1: 3/4·2/3 = 1/2","en":"S1: 3/4·2/3 = 1/2"},{"vi":"B2: −4/10 và 5/10","en":"S2: −4/10 and 5/10"},{"vi":"B3: −4/10 + 5/10 = −9/10","en":"S3: −4/10 + 5/10 = −9/10"}],"alt":{"vi":"Dãy ba bước Quân tính −2/5 + 3/4 · 2/3: nhân ra 1/2, quy đồng thành −4/10 và 5/10, rồi cộng ra −9/10.","en":"Three-step box showing Quan evaluating −2/5 + 3/4 · 2/3: multiply to 1/2, rewrite as −4/10 and 5/10, then add to −9/10."}}),
        q("m6-fo-problems-tt3", "m6-fraction-ops", 1,
          {"vi":"Một đội thợ lát đường trong ba ngày: ngày đầu lát 1/3 quãng đường, ngày thứ hai lát 1/4 quãng đường, ngày cuối lát nốt 150 m còn lại (giả sử). Cả quãng đường dài bao nhiêu mét?","en":"A crew paves a road in three days: 1/3 on day 1, 1/4 on day 2, and the remaining 150 m on day 3 (made up). How long is the entire road?"},
          {"vi":"360 m","en":"360 m"},
          [{"vi":"210 m","en":"210 m","loi":{"vi":"Số này coi hai ngày đầu chỉ lát 2/7 con đường. Thử vẽ thanh 12 ô rồi tô phần của từng ngày.","en":"This treats the first two days as only 2/7 of the road. Draw a 12-box bar and shade each day."}},
            {"vi":"1800 m","en":"1800 m","loi":{"vi":"Hãy kiểm tra xem phần còn lại của cả quãng đường là 1/12 hay mấy phần 12.","en":"Check how many twelfths of the road remain after the first two days."}},
            {"vi":"225 m","en":"225 m","loi":{"vi":"Số này mới bớt phần lát của một ngày. Thử kể lại đội thợ làm trong mấy ngày.","en":"This takes away only one day of paving. How many days did the crew work?"}}],
          {"vi":"Hai ngày đầu lát được 1/3 + 1/4 = 7/12 quãng đường, nên ngày cuối còn 1 − 7/12 = 5/12 quãng đường. Cả quãng đường dài 150 : (5/12) = 360 m.","en":"The first two days cover 1/3 + 1/4 = 7/12 of the road, leaving 1 − 7/12 = 5/12. The total length is 150 : (5/12) = 360 m."}),
        q("m6-fo-problems-tt4", "m6-fraction-ops", 3,
          {"vi":"Bảng ghi tổng số sách quyên góp và phần sách khoa học của bốn lớp (giả sử). Lớp nào vừa có nhiều hơn 20 quyển sách khoa học, vừa có ít hơn 35 quyển thuộc các loại sách khác?","en":"The table lists total donated books and the fraction of science books for four classes (made up). Which class donated more than 20 science books and fewer than 35 non-science books?"},
          {"vi":"Lớp 6B","en":"Class 6B"},
          [{"vi":"Lớp 6A","en":"Class 6A","loi":{"vi":"Hãy tính riêng số sách khoa học của lớp này xem có vượt qua 20 quyển không.","en":"Calculate the number of science books for this class to see if it exceeds 20."}},
            {"vi":"Lớp 6C","en":"Class 6C","loi":{"vi":"Lớp này đạt điều kiện về sách khoa học, nhưng hãy kiểm tra phần sách còn lại.","en":"This class meets the science book condition, but check how many other books remain."}},
            {"vi":"Lớp 6D","en":"Class 6D","loi":{"vi":"Hãy tính lại số sách khoa học của lớp này từ tổng số sách và phân số đã cho.","en":"Recalculate this class's science books from its total and given fraction."}}],
          {"vi":"6A có 15 sách khoa học (không quá 20). 6B có 56 · 3/7 = 24 sách khoa học (hơn 20) và 32 sách khác (ít hơn 35). 6C có 24 sách khoa học nhưng 36 sách khác. 6D có 18 sách khoa học.","en":"6A has 15 science books (at most 20). 6B has 56 · 3/7 = 24 science books (over 20) and 32 other books (under 35). 6C has 24 science and 36 other books. 6D has 18 science books."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Tổng","en":"Total"},{"vi":"Khoa học","en":"Science"}],"hang":[["6A",45,"1/3"],["6B",56,"3/7"],["6C",60,"2/5"],["6D",48,"3/8"]],"alt":{"vi":"Bảng số sách bốn lớp: 6A 45 quyển (1/3 khoa học), 6B 56 quyển (3/7 khoa học), 6C 60 quyển (2/5 khoa học), 6D 48 quyển (3/8 khoa học).","en":"Table of donated books: 6A 45 (1/3 science), 6B 56 (3/7 science), 6C 60 (2/5 science), and 6D 48 (3/8 science)."}})
      ]
    },
    {
      id: "toan6-hb-thap-phan-phan-tram", title: {"vi":"Toán 6 · Hai bước: số thập phân và phần trăm","en":"Maths 6 · Two steps: decimals and percentages"}, goal: GOAL,
      levels: [
        lv("m6-de-calc", "So sánh và tính với số thập phân", "Comparing and computing with decimals"),
        lv("m6-de-round", "Làm tròn và ước lượng", "Rounding and estimating"),
        lv("m6-pc-def", "Tỉ số, tỉ số phần trăm và cách đổi", "Ratios, percentages and converting"),
        lv("m6-pc-calc", "Tìm phần trăm của một số, tìm cả số", "Finding a percentage or the whole"),
        lv("m6-pc-apply", "Phần trăm khi mua bán", "Percentages when shopping")
      ],
      questions: [
        q("m6-de-calc-tt3", "m6-decimals", 0,
          {"vi":"Nhiệt độ trong một kho lạnh giảm đi 1,75 °C so với buổi sáng nên lúc trưa dừng ở điểm K trên trục số (giả sử, đơn vị °C). Nhiệt độ buổi sáng của kho lạnh là bao nhiêu độ C?","en":"The temperature in a cold store drops by 1.75 °C from morning, reaching point K on the number line at noon (assumed, in °C). What was the morning temperature?"},
          {"vi":"−2,5 °C","en":"−2.5 °C"},
          [{"vi":"−6 °C","en":"−6 °C","loi":{"vi":"Nếu buổi sáng kho lạnh ấm hơn buổi trưa, nhiệt độ buổi sáng phải nằm bên phải hay bên trái điểm K?","en":"If the cold store was warmer in the morning than at noon, should the morning value be right or left of K?"}},
            {"vi":"−2 °C","en":"−2 °C","loi":{"vi":"Hãy đếm lại mỗi khoảng nhỏ trên trục số ứng với bao nhiêu độ C để đọc đúng điểm K.","en":"Recheck how many degrees each small interval represents so you read point K accurately."}},
            {"vi":"−3 °C","en":"−3 °C","loi":{"vi":"Thử lấy nhiệt độ này giảm đi 1,75 °C xem có dừng đúng vào vạch của điểm K không.","en":"Try reducing this temperature by 1.75 °C to see if it lands exactly on point K."}}],
          {"vi":"Mỗi khoảng nhỏ là 0,25 °C nên điểm K ở vạch 7 kể từ −6 ứng với −6 + 7 · 0,25 = −4,25 °C. Buổi sáng ấm hơn 1,75 °C nên nhiệt độ là −4,25 + 1,75 = −2,5 °C.","en":"Each small tick is 0.25 °C, so K at tick 7 from −6 is −4.25 °C. Morning was 1.75 °C warmer: −4.25 + 1.75 = −2.5 °C."},
          {"loai":"truc","tu":-6,"den":-2,"chia":4,"diem":[{"vach":7,"nhan":{"vi":"K","en":"K"}}],"alt":{"vi":"Trục số từ −6 đến −2, mỗi đơn vị chia 4 phần bằng nhau, điểm K ở vạch thứ 7 kể từ −6.","en":"Number line from −6 to −2 with each unit split into 4 equal parts, showing point K at the 7th tick from −6."}}),
        q("m6-de-calc-tt4", "m6-decimals", 2,
          {"vi":"Để tính thương (−3,6) : (−0,12), Khoa làm theo ba bước trong hình. Khoa bắt đầu sai ở bước nào?","en":"To compute (−3.6) : (−0.12), Khoa follows the three steps shown. At which step does Khoa first go wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Sai ở Bước 1","en":"Wrong at Step 1","loi":{"vi":"Hãy kiểm tra lại quy tắc dấu khi chia hai số thập phân cùng dấu âm.","en":"Check the sign rule for dividing two negative decimal numbers."}},
            {"vi":"Sai ở Bước 2","en":"Wrong at Step 2","loi":{"vi":"Khi nhân cả số bị chia và số chia với cùng một số 100, thương có bị thay đổi không?","en":"When multiplying both dividend and divisor by 100, does the quotient change?"}},
            {"vi":"Sai ở Bước 3","en":"Wrong at Step 3","loi":{"vi":"Thử nhân ngược kết quả 30 với −0,12 xem có ra đúng số bị chia ban đầu không.","en":"Try multiplying 30 back by −0.12 to see if you recover the original dividend."}}],
          {"vi":"Hai số cùng âm nên thương dương. Nhân cả hai phần số với 100 để số chia thành số nguyên cho 360 : 12 = 30. Thử lại 30 · (−0,12) = −3,6, nên cả ba bước đều đúng.","en":"Two negatives give a positive quotient. Multiplying both parts by 100 yields 360 : 12 = 30. Checking 30 · (−0.12) = −3.6 confirms every step is right."},
          {"loai":"day","o":[{"vi":"B1: Cùng dấu, thương dương","en":"S1: Same signs, positive"},{"vi":"B2: Nhân 100 thành 360:12","en":"S2: Times 100: 360:12"},{"vi":"B3: 360 : 12 = 30","en":"S3: 360 : 12 = 30"}],"alt":{"vi":"Dãy ba bước Khoa tính (−3,6) : (−0,12): xác định thương dương, đổi thành 360 : 12, và ra kết quả 30.","en":"Three-step box showing Khoa computing (−3.6) : (−0.12): positive quotient, rewrite as 360 : 12, and get 30."}}),
        q("m6-de-round-tt3", "m6-decimals", 2,
          {"vi":"Một số thập phân âm có đúng hai chữ số ở phần thập phân. Khi làm tròn đến hàng phần mười, số đó cho kết quả −8,4. Số thập phân lớn nhất thoả mãn điều kiện đó là số nào?","en":"A negative decimal has exactly two decimal places and rounds to −8.4 to the nearest tenth. What is the greatest such decimal?"},
          {"vi":"−8,35","en":"−8.35"},
          [{"vi":"−8,44","en":"−8.44","loi":{"vi":"Số này làm tròn ra −8,4, nhưng với hai số âm hãy xem số nào nằm gần 0 hơn thì lớn hơn.","en":"This rounds to −8.4, but for negative numbers remember that the one closer to 0 is greater."}},
            {"vi":"−8,45","en":"−8.45","loi":{"vi":"Hãy thử làm tròn phần số 8,45 đến hàng phần mười trước khi gắn lại dấu trừ.","en":"Try rounding 8.45 to the nearest tenth first before putting the minus sign back."}},
            {"vi":"−8,34","en":"−8.34","loi":{"vi":"Hãy thử làm tròn số này đến hàng phần mười xem chữ số 3 có tăng lên thành 4 không.","en":"Try rounding this number to the nearest tenth to see whether the 3 rounds up to 4."}}],
          {"vi":"Các số có hai chữ số thập phân làm tròn đến hàng phần mười ra −8,4 nằm từ −8,44 đến −8,35. Vì hai số âm thì số có phần số bé hơn sẽ lớn hơn, số lớn nhất là −8,35.","en":"Two-decimal-place numbers rounding to −8.4 run from −8.44 to −8.35. For negative numbers, the smaller magnitude is greater, so the greatest is −8.35."}),
        q("m6-de-round-tt4", "m6-decimals", 0,
          {"vi":"Bảng ghi cân nặng bốn quả dưa (giả sử). Quả nào làm tròn đến hàng phần mười thì được 2,5 kg, còn làm tròn đến hàng đơn vị thì được 3 kg?","en":"The table shows the mass of four melons (made up). Which one rounds to 2.5 kg to the nearest tenth, but to 3 kg to the nearest whole number?"},
          {"vi":"Quả B","en":"Melon B"},
          [{"vi":"Quả A","en":"Melon A","loi":{"vi":"Thử đặt số này lên trục số, xem nó gần 2 hay gần 3 hơn.","en":"Put this number on a number line. Is it nearer to 2 or to 3?"}},
            {"vi":"Quả C","en":"Melon C","loi":{"vi":"Thử xem chữ số ngay bên phải hàng phần mười của số này rồi làm tròn lại.","en":"Look at the digit just right of the tenths in this number, then round again."}},
            {"vi":"Quả D","en":"Melon D","loi":{"vi":"Thử làm tròn số này đến hàng phần mười rồi so với điều đề cần.","en":"Round this number to the nearest tenth and compare with what is needed."}}],
          {"vi":"Quả B nặng 2,54 kg: đến hàng phần mười được 2,5, đến hàng đơn vị được 3. Quả A cũng ra 2,5 nhưng đến hàng đơn vị chỉ được 2. Quả C ra 2,6 và quả D ra 2,4.","en":"Melon B is 2.54 kg: 2.5 to the nearest tenth and 3 to the nearest whole. Melon A also gives 2.5, but only 2 to the nearest whole. C gives 2.6 and D gives 2.4."},
          {"loai":"bang","cot":[{"vi":"Quả dưa","en":"Melon"},{"vi":"Cân nặng (kg)","en":"Mass (kg)"}],"hang":[[{"vi":"A","en":"A"},{"vi":"2,46","en":"2.46"}],[{"vi":"B","en":"B"},{"vi":"2,54","en":"2.54"}],[{"vi":"C","en":"C"},{"vi":"2,55","en":"2.55"}],[{"vi":"D","en":"D"},{"vi":"2,44","en":"2.44"}]],"alt":{"vi":"Bảng cân nặng bốn quả dưa: A 2,46 kg, B 2,54 kg, C 2,55 kg, D 2,44 kg.","en":"Table of melon masses: A 2.46 kg, B 2.54 kg, C 2.55 kg, D 2.44 kg."}}),
        q("m6-pc-def-tt3", "m6-percent", 3,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ các loại sách trên một giá sách (giả sử). Biết trên giá có 18 quyển sách Lịch sử. Cả giá sách có tất cả bao nhiêu quyển?","en":"The pie chart shows the percentage of each book type on a shelf (made up). There are 18 History books on the shelf. How many books are on the shelf in total?"},
          {"vi":"120 quyển","en":"120 books"},
          [{"vi":"102 quyển","en":"102 books","loi":{"vi":"18 quyển là phần đã biết của cả giá sách, không cần bớt đi khỏi tổng số sách.","en":"Those 18 books are already part of the whole shelf rather than something to take away."}},
            {"vi":"270 quyển","en":"270 books","loi":{"vi":"Hãy thử tính ngược lại 15% của số này xem có đúng bằng 18 quyển không.","en":"Try checking what 15% of this total equals to see if it matches 18 books."}},
            {"vi":"90 quyển","en":"90 books","loi":{"vi":"Hãy kiểm tra xem 18 quyển ứng với đúng phần trăm nào trên hình rồi thử lại.","en":"Check which exact percentage on the chart corresponds to 18 books and test your total."}}],
          {"vi":"18 quyển sách Lịch sử chiếm 15% tổng số sách. Vậy 1% là 18 : 15 = 1,2 quyển, và cả giá sách có 1,2 · 100 = 120 quyển.","en":"The 18 History books make up 15% of the shelf. Thus 1% is 18 : 15 = 1.2 books, giving 1.2 · 100 = 120 books in total."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Truyện","en":"Comics"}},{"so":25,"nhan":{"vi":"Khoa học","en":"Science"}},{"so":20,"nhan":{"vi":"Văn học","en":"Literature"}},{"so":15,"nhan":{"vi":"Lịch sử","en":"History"}}],"alt":{"vi":"Biểu đồ hình quạt tròn gồm bốn phần: Truyện 40%, Khoa học 25%, Văn học 20%, Lịch sử 15%.","en":"Pie chart with four slices: Comics 40%, Science 25%, Literature 20%, and History 15%."}}),
        q("m6-pc-def-tt4", "m6-percent", 1,
          {"vi":"Bảng ghi kết quả thi đấu của bốn đội bóng đá học sinh (giả sử). Đội nào vừa có tỉ số phần trăm trận thắng từ 60% trở lên, vừa đã thi đấu hơn 15 trận?","en":"The table shows the match records of four school football teams (made up). Which team both won at least 60% of its matches and played more than 15 matches?"},
          {"vi":"Đội C","en":"Team C"},
          [{"vi":"Đội A","en":"Team A","loi":{"vi":"Đội này có tỉ lệ thắng cao, nhưng hãy kiểm tra thêm yêu cầu về số trận đã đấu.","en":"This team has a high win rate, but check the other requirement on total matches played."}},
            {"vi":"Đội B","en":"Team B","loi":{"vi":"Hãy đổi tỉ số trận thắng của đội này ra phần trăm xem có đạt mức yêu cầu không.","en":"Convert this team's win ratio to a percentage to see if it reaches the threshold."}},
            {"vi":"Đội D","en":"Team D","loi":{"vi":"Thử tính lại tỉ số phần trăm trận thắng của đội này trên tổng số trận đã đấu.","en":"Recalculate this team's winning percentage out of its total matches played."}}],
          {"vi":"Đội A thắng 9/12 = 75% nhưng mới đấu 12 trận. Đội B thắng 11/20 = 55%. Đội D thắng 14/25 = 56%. Chỉ Đội C đấu 25 trận (hơn 15 trận) và thắng 15/25 = 60%.","en":"Team A won 9/12 = 75% but played only 12 matches. Team B won 11/20 = 55%. Team D won 14/25 = 56%. Only Team C played over 15 matches (25) and won 15/25 = 60%."},
          {"loai":"bang","cot":[{"vi":"Đội","en":"Team"},{"vi":"Thắng","en":"Wins"},{"vi":"Số trận","en":"Matches"}],"hang":[[{"vi":"Đội A","en":"Team A"},9,12],[{"vi":"Đội B","en":"Team B"},11,20],[{"vi":"Đội C","en":"Team C"},15,25],[{"vi":"Đội D","en":"Team D"},14,25]],"alt":{"vi":"Bảng ghi số trận thắng và tổng số trận của bốn đội: Đội A 9/12, Đội B 11/20, Đội C 15/25, Đội D 14/25.","en":"Table of wins and total matches for four teams: Team A 9/12, Team B 11/20, Team C 15/25, and Team D 14/25."}}),
        q("m6-pc-calc-tt3", "m6-percent", 1,
          {"vi":"Buổi sáng, cửa hàng bán hết 30% số vở mới nhập về nên trên kệ còn lại 140 quyển (giả sử). Lúc đầu cửa hàng nhập về bao nhiêu quyển vở?","en":"In the morning, a shop sells 30% of its new delivery of notebooks, leaving 140 notebooks on the shelf (made up). How many notebooks were delivered initially?"},
          {"vi":"200 quyển","en":"200 notebooks"},
          [{"vi":"182 quyển","en":"182 notebooks","loi":{"vi":"30% được tính theo số vở lúc đầu, không phải tính theo số vở còn lại trên kệ.","en":"The 30% is based on the original delivery, not on the notebooks left on the shelf."}},
            {"vi":"170 quyển","en":"170 notebooks","loi":{"vi":"30% là tỉ số phần trăm của tổng số vở, không phải là 30 quyển vở.","en":"30% is a percentage of the total stock, not 30 individual notebooks."}},
            {"vi":"420 quyển","en":"420 notebooks","loi":{"vi":"Hãy kiểm tra xem 140 quyển còn lại ứng với bao nhiêu phần trăm của số vở ban đầu.","en":"Check what percentage of the original delivery the remaining 140 notebooks represent."}}],
          {"vi":"Bán 30% thì còn lại 100% − 30% = 70% số vở ban đầu. Vì 70% bằng 140 quyển nên lúc đầu cửa hàng nhập 140 : 70 · 100 = 200 quyển.","en":"Selling 30% leaves 100% − 30% = 70% of the stock. Since 70% is 140 notebooks, the initial delivery was 140 : 70 · 100 = 200 notebooks."}),
        q("m6-pc-calc-tt4", "m6-percent", 3,
          {"vi":"Biết 36 học sinh tham gia câu lạc bộ Toán chiếm 18% số học sinh cả khối 6 (giả sử). Để tìm số học sinh cả khối 6, Tuấn làm như hình. Tuấn bắt đầu sai ở bước nào?","en":"Suppose 36 students in the Maths club make up 18% of all Grade 6 students. To find the total number of Grade 6 students, Tuan follows the steps shown. At which step does Tuan first go wrong?"},
          {"vi":"Sai ở Bước 1","en":"Wrong at Step 1"},
          [{"vi":"Sai ở Bước 2","en":"Wrong at Step 2","loi":{"vi":"Thử tự giải bài này ra giấy rồi so từng bước với hình.","en":"Solve it yourself on paper, then compare each step with the picture."}},
            {"vi":"Sai ở Bước 3","en":"Wrong at Step 3","loi":{"vi":"Làm tròn chỉ đổi số một chút. Thử nghĩ số trước khi làm tròn đã hợp lí chưa.","en":"Rounding changes a number only a little. Was the number sensible before rounding?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử tưởng tượng cả khối 6 đứng trong sân, câu lạc bộ Toán là một nhóm trong đó.","en":"Picture all of Grade 6 in the yard, with the Maths club as one group among them."}}],
          {"vi":"Tuấn đã dùng nhầm cách tìm 18% của 36 thay vì tìm một số biết 18% của nó là 36. Phép tính đúng ngay từ đầu phải là 36 : (18/100) = 200 học sinh.","en":"Tuan mistakenly found 18% of 36 instead of finding the whole whose 18% is 36. The correct first calculation is 36 : (18/100) = 200 students."},
          {"loai":"day","o":[{"vi":"B1: Tính 36·18 : 100","en":"S1: Compute 36·18 : 100"},{"vi":"B2: Kết quả 6,48","en":"S2: Get 6.48"},{"vi":"B3: Làm tròn thành 6 bạn","en":"S3: Round to 6 students"}],"alt":{"vi":"Dãy ba bước Tuấn giải bài toán phần trăm: tính 36 · 18 : 100, được 6,48, làm tròn thành 6 bạn.","en":"Three-step box showing Tuan's solution: compute 36 · 18 : 100, get 6.48, round to 6 students."}}),
        q("m6-pc-apply-tt3", "m6-percent", 0,
          {"vi":"Một chiếc áo khoác được giảm giá 20% nên khách mua với giá 360 000 đồng (giả sử). Giá niêm yết ban đầu của chiếc áo là bao nhiêu?","en":"A jacket is discounted by 20% and sells for 360 000 dong (made up). What was its original listed price?"},
          {"vi":"450 000 đồng","en":"450 000 dong"},
          [{"vi":"432 000 đồng","en":"432 000 dong","loi":{"vi":"Thử giảm 20% trên số tiền này xem giá sau khi giảm có đúng bằng 360 000 đồng không.","en":"Try taking 20% off this amount to see whether the sale price lands on 360 000 dong."}},
            {"vi":"380 000 đồng","en":"380 000 dong","loi":{"vi":"Giảm 20% là giảm theo tỉ lệ phần trăm của giá ban đầu, không phải giảm 20 000 đồng.","en":"A 20% discount is a percentage of the original price, not a fixed 20 000 dong off."}},
            {"vi":"480 000 đồng","en":"480 000 dong","loi":{"vi":"Sau khi giảm 20%, khách trả bao nhiêu phần trăm giá niêm yết? Hãy thử lại với số tiền này.","en":"After a 20% discount, what percentage of the listed price do you pay? Test this amount."}}],
          {"vi":"Giảm 20% nghĩa là giá bán 360 000 đồng bằng 80% giá niêm yết. Giá ban đầu là 360 000 : 80 · 100 = 450 000 đồng.","en":"A 20% discount means 360 000 dong is 80% of the listed price. The original price is 360 000 : 80 · 100 = 450 000 dong."}),
        q("m6-pc-apply-tt4", "m6-percent", 2,
          {"vi":"Biểu đồ ghi giá niêm yết bốn mẫu cặp sách đều được giảm 25% (giả sử). Mẫu nào sau khi giảm có giá không quá 200 000 đồng và số tiền được giảm nhiều hơn 55 000 đồng?","en":"The bar chart shows listed prices of four schoolbags, all 25% off (made up). Which bag costs at most 200 000 dong after the discount and saves more than 55 000 dong?"},
          {"vi":"Mẫu B","en":"Bag B"},
          [{"vi":"Mẫu A","en":"Bag A","loi":{"vi":"Mẫu này có giá sau giảm thấp, nhưng hãy kiểm tra xem số tiền được giảm có vượt mức yêu cầu không.","en":"This bag has a low sale price, but check whether the amount saved exceeds the required amount."}},
            {"vi":"Mẫu C","en":"Bag C","loi":{"vi":"Hãy tính lại giá khách phải trả sau khi giảm 25% xem có vượt quá 200 000 đồng không.","en":"Recalculate the sale price after 25% off to see if it stays within 200 000 dong."}},
            {"vi":"Mẫu D","en":"Bag D","loi":{"vi":"Mẫu này giảm nhiều tiền nhất, nhưng giá còn lại phải trả có phù hợp ngân sách không?","en":"This bag saves the most money, but does the remaining price fit within the budget?"}}],
          {"vi":"Giảm 25%: Mẫu A giảm 50 nghìn còn 150 nghìn (tiền giảm chưa hơn 55 nghìn); Mẫu B giảm 60 nghìn còn 180 nghìn (đạt cả hai); Mẫu C còn 210 nghìn và Mẫu D còn 240 nghìn (đều quá 200 nghìn).","en":"With 25% off: Bag A saves 50k, costs 150k (saving too small); Bag B saves 60k, costs 180k (fits both); Bag C costs 210k and Bag D costs 240k (both over 200k)."},
          {"loai":"cot","donVi":{"vi":"nghìn đồng","en":"thousand dong"},"vach":40,"cot":[{"so":200,"nhan":{"vi":"Mẫu A","en":"Bag A"}},{"so":240,"nhan":{"vi":"Mẫu B","en":"Bag B"}},{"so":280,"nhan":{"vi":"Mẫu C","en":"Bag C"}},{"so":320,"nhan":{"vi":"Mẫu D","en":"Bag D"}}],"alt":{"vi":"Biểu đồ cột giá niêm yết bốn mẫu cặp tính bằng nghìn đồng: Mẫu A 200, Mẫu B 240, Mẫu C 280, Mẫu D 320.","en":"Bar chart of listed prices in thousand dong: Bag A 200, Bag B 240, Bag C 280, and Bag D 320."}})
      ]
    },
    {
      id: "toan6-hb-hinh", title: {"vi":"Toán 6 · Hai bước: hình, góc và đối xứng","en":"Maths 6 · Two steps: shapes, angles and symmetry"}, goal: GOAL,
      levels: [
        lv("m6-sh-kinds", "Nhận biết hình theo cạnh, góc, đường chéo", "Shapes by sides, angles and diagonals"),
        lv("m6-sh-measure", "Tính diện tích các hình phẳng", "Finding areas of plane shapes"),
        lv("m6-sy-axis", "Tìm trục đối xứng", "Finding axes of symmetry"),
        lv("m6-sy-center", "Tìm tâm đối xứng", "Finding centres of symmetry"),
        lv("m6-sy-apply", "Dùng đối xứng vào cắt giấy, hoa văn", "Symmetry in paper cutting and patterns"),
        lv("m6-li-objects", "Điểm, đường thẳng và tia", "Points, lines and rays"),
        lv("m6-li-segments", "Độ dài đoạn thẳng và trung điểm", "Segment lengths and midpoints"),
        lv("m6-an-kinds", "Góc nhọn, góc vuông, góc tù, góc bẹt", "Acute, right, obtuse and straight angles"),
        lv("m6-an-measure", "Đo góc và tính số đo góc", "Measuring and finding angles")
      ],
      questions: [
        q("m6-sh-kinds-tt3", "m6-shapes", 2,
          {"vi":"Một tấm bìa hình chữ nhật có hai cạnh kề dài 13 cm và 8 cm. Muốn cắt thẳng một nhát song song với cạnh ngắn để phần còn lại là hình vuông lớn nhất có thể, phần bị cắt bỏ rộng bao nhiêu xăng-ti-mét?","en":"A rectangular piece of card has adjacent sides of 13 cm and 8 cm. To make one straight cut parallel to the shorter side so the remaining piece is the largest possible square, how wide is the cut-off strip?"},
          {"vi":"5 cm","en":"5 cm"},
          [{"vi":"8 cm","en":"8 cm","loi":{"vi":"Đó là độ dài cạnh của hình vuông giữ lại, không phải bề rộng của dải bìa bị cắt bỏ.","en":"That is the side length of the square kept, not the width of the strip cut off."}},
            {"vi":"6,5 cm","en":"6.5 cm","loi":{"vi":"Nếu cắt đôi theo chiều dài, phần còn lại có bốn cạnh bằng nhau thành hình vuông không?","en":"If you cut the length in half, would the remaining piece have four equal sides?"}},
            {"vi":"3 cm","en":"3 cm","loi":{"vi":"Hãy kiểm tra xem sau khi bớt đi dải bìa đó, hai cạnh kề của phần còn lại có bằng nhau không.","en":"Check whether the two adjacent sides of the remaining piece are equal after removing that width."}}],
          {"vi":"Hình vuông có bốn cạnh bằng nhau nên cạnh lớn nhất có thể lấy bằng cạnh ngắn 8 cm. Do đó dải bị cắt dọc theo chiều dài rộng 13 − 8 = 5 cm.","en":"A square has four equal sides, so its largest possible side is the shorter side, 8 cm. The cut-off strip is therefore 13 − 8 = 5 cm wide."}),
        q("m6-sh-kinds-tt4", "m6-shapes", 0,
          {"vi":"Hà nói: “Hình vuông vừa có đủ tính chất của hình chữ nhật, vừa có đủ tính chất của hình thoi.” Nhận xét nào dưới đây là đúng?","en":"Ha says: \"A square has all the properties of a rectangle and all the properties of a rhombus.\" Which statement is correct?"},
          {"vi":"Hà đúng, vì hình vuông có bốn góc vuông và bốn cạnh bằng nhau","en":"Ha is right, because a square has four right angles and four equal sides"},
          [{"vi":"Hà sai, vì hai đường chéo của hình vuông không vuông góc với nhau","en":"Ha is wrong, because the diagonals of a square are not perpendicular","loi":{"vi":"Hãy nhớ lại góc tạo bởi hai đường chéo của hình vuông khi gấp tờ giấy hình vuông theo hai đường chéo.","en":"Recall the angle between the diagonals of a square when folding a square sheet along both diagonals."}},
            {"vi":"Hà sai, vì hình thoi luôn có hai góc nhọn và hai góc tù","en":"Ha is wrong, because a rhombus always has two acute and two obtuse angles","loi":{"vi":"Điều kiện để một hình là hình thoi nằm ở độ dài bốn cạnh hay ở việc các góc phải khác góc vuông?","en":"Does being a rhombus depend on having four equal sides or on avoiding right angles?"}},
            {"vi":"Hà sai, vì hình chữ nhật phải có chiều dài lớn hơn chiều rộng","en":"Ha is wrong, because a rectangle must have a length longer than its width","loi":{"vi":"Hãy kiểm tra xem hình vuông có thoả mãn mọi đặc điểm về góc và cạnh đối của hình chữ nhật không.","en":"Check whether a square satisfies all angle and opposite-side properties of a rectangle."}}],
          {"vi":"Hình vuông có bốn góc vuông (đủ tính chất hình chữ nhật, hai đường chéo bằng nhau) và bốn cạnh bằng nhau (đủ tính chất hình thoi, hai đường chéo vuông góc). Vậy Hà nói đúng.","en":"A square has four right angles (so it has all rectangle properties, including equal diagonals) and four equal sides (so it has all rhombus properties, including perpendicular diagonals). Ha is right."}),
        q("m6-sh-measure-tt3", "m6-shapes", 3,
          {"vi":"Một bồn hoa hình thang có diện tích 42 m², chiều cao 6 m và đáy ngắn dài 5 m (giả sử). Đáy dài của bồn hoa dài bao nhiêu mét?","en":"A trapezium-shaped flower bed has an area of 42 m², a height of 6 m, and a shorter base of 5 m (made up). How long is its longer base?"},
          {"vi":"9 m","en":"9 m"},
          [{"vi":"2 m","en":"2 m","loi":{"vi":"Hãy nhớ lại trong công thức tính diện tích hình thang có bước chia đôi tổng hai đáy nhân chiều cao.","en":"Remember that the trapezium area formula halves the product of the height and the sum of the two bases."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"Con số này là tổng độ dài của cả hai đáy cộng lại; hãy thử tính lại diện tích để kiểm tra.","en":"That number is the sum of both bases together; try plugging it back into the area formula to check."}},
            {"vi":"19 m","en":"19 m","loi":{"vi":"Thử thay độ dài này cùng đáy ngắn 5 m và chiều cao 6 m vào công thức diện tích xem có ra 42 m² không.","en":"Try substituting this base with 5 m and height 6 m into the area formula to see if you get 42 m²."}}],
          {"vi":"Tổng hai đáy của hình thang là 42 · 2 : 6 = 14 m. Đáy dài của bồn hoa là 14 − 5 = 9 m.","en":"The sum of the two bases is 42 · 2 : 6 = 14 m. The longer base is 14 − 5 = 9 m."}),
        q("m6-sh-measure-tt4", "m6-shapes", 1,
          {"vi":"Bảng ghi kích thước bốn mảnh đất hình chữ nhật (giả sử). Mảnh đất nào vừa có chu vi không quá 28 m, vừa có diện tích ít nhất 48 m²?","en":"The table gives the dimensions of four rectangular garden plots (made up). Which plot has a perimeter of at most 28 m and an area of at least 48 m²?"},
          {"vi":"Mảnh C","en":"Plot C"},
          [{"vi":"Mảnh A","en":"Plot A","loi":{"vi":"Mảnh này đạt yêu cầu về chu vi, nhưng hãy kiểm tra lại diện tích của nó.","en":"This plot meets the perimeter limit, but check its area again."}},
            {"vi":"Mảnh B","en":"Plot B","loi":{"vi":"Mảnh này đủ diện tích, nhưng hãy tính lại chu vi cả bốn cạnh của nó.","en":"This plot has enough area, but recalculate the perimeter around all four sides."}},
            {"vi":"Mảnh D","en":"Plot D","loi":{"vi":"Hãy kiểm tra cả hai số đo của mảnh này xem diện tích có đạt mức tối thiểu không.","en":"Check both measurements for this plot to see if the area meets the minimum requirement."}}],
          {"vi":"Mảnh A có chu vi 28 m, diện tích 40 m². Mảnh B có chu vi 30 m (quá 28 m), diện tích 54 m². Mảnh C có chu vi 2 · (8 + 6) = 28 m và diện tích 8 · 6 = 48 m² (đạt cả hai). Mảnh D có diện tích 33 m².","en":"Plot A has perimeter 28 m and area 40 m². Plot B has perimeter 30 m (over 28 m) and area 54 m². Plot C has perimeter 28 m and area 48 m² (meets both). Plot D has area 33 m²."},
          {"loai":"bang","cot":[{"vi":"Mảnh","en":"Plot"},{"vi":"Dài (m)","en":"Len (m)"},{"vi":"Rộng (m)","en":"Wid (m)"}],"hang":[[{"vi":"Mảnh A","en":"Plot A"},10,4],[{"vi":"Mảnh B","en":"Plot B"},9,6],[{"vi":"Mảnh C","en":"Plot C"},8,6],[{"vi":"Mảnh D","en":"Plot D"},11,3]],"alt":{"vi":"Bảng kích thước bốn mảnh đất hình chữ nhật: Mảnh A 10 m và 4 m, Mảnh B 9 m và 6 m, Mảnh C 8 m và 6 m, Mảnh D 11 m và 3 m.","en":"Table of dimensions of four rectangular plots: Plot A 10 m by 4 m, Plot B 9 m by 6 m, Plot C 8 m by 6 m, and Plot D 11 m by 3 m."}}),
        q("m6-sy-axis-tt3", "m6-symmetry", 1,
          {"vi":"Một tấm bìa hình vuông ban đầu có 4 trục đối xứng. An dán thêm đúng 2 chấm tròn giống nhau lên bìa sao cho tấm bìa mới còn đúng 2 trục đối xứng. An có thể đã dán hai chấm đó ở vị trí nào?","en":"A square card initially has 4 axes of symmetry. An sticks 2 identical circular dots on it so the finished card has exactly 2 axes of symmetry. Where could An have placed the two dots?"},
          {"vi":"Tại hai đỉnh đối diện của hình vuông","en":"At two opposite vertices of the square"},
          [{"vi":"Tại hai đỉnh kề nhau của hình vuông","en":"At two adjacent vertices of the square","loi":{"vi":"Hãy tưởng tượng gấp tấm bìa theo đường chéo xem hai chấm có chồng khít lên nhau không.","en":"Imagine folding the card along each diagonal to check if the two dots match up."}},
            {"vi":"Tại chính tâm giao nhau hai đường chéo","en":"At the exact intersection of the two diagonals","loi":{"vi":"Nếu hai chấm cùng nằm tại điểm giữa, hãy thử gấp bìa theo cả bốn nếp gấp ban đầu.","en":"If both dots lie at the middle point, try folding along all four original fold lines."}},
            {"vi":"Tại trung điểm của hai cạnh kề nhau","en":"At the midpoints of two adjacent sides","loi":{"vi":"Thử gấp bìa theo đường nối trung điểm hai cạnh đối diện xem hai chấm có trùng nhau không.","en":"Try folding along the line joining opposite midpoints to see if the two dots coincide."}}],
          {"vi":"Dán hai chấm ở hai đỉnh đối diện thì tấm bìa vẫn đối xứng qua hai đường chéo, còn hai đường nối trung điểm cạnh đối diện không còn là trục đối xứng nữa, nên còn đúng 2 trục.","en":"Placing two dots at opposite vertices keeps both diagonals as axes of symmetry, while the two lines joining opposite midpoints stop being axes, leaving exactly 2 axes."}),
        q("m6-sy-axis-tt4", "m6-symmetry", 3,
          {"vi":"Châu nói: “Hình thang cân có hai cạnh bên bằng nhau nên có 2 trục đối xứng giống như hình chữ nhật.” Nhận xét nào dưới đây là đúng?","en":"Chau says: \"An isosceles trapezium has two equal legs, so it has 2 axes of symmetry just like a rectangle.\" Which statement is correct?"},
          {"vi":"Châu sai, vì hai đáy dài khác nhau nên chỉ có 1 trục đối xứng","en":"Chau is wrong, because its two bases differ in length so it has only 1 axis"},
          [{"vi":"Châu đúng, vì có thể gấp đôi theo cả chiều dọc và chiều ngang","en":"Chau is right, because it can be folded evenly both vertically and horizontally","loi":{"vi":"Hãy thử tưởng tượng gấp hình thang cân theo đường ngang đi qua trung điểm hai cạnh bên.","en":"Try imagining folding an isosceles trapezium horizontally through the midpoints of its legs."}},
            {"vi":"Châu sai, vì hình thang cân không có trục đối xứng nào cả","en":"Chau is wrong, because an isosceles trapezium has no axis of symmetry at all","loi":{"vi":"Hãy thử gấp hình thang cân theo đường thẳng đi qua trung điểm hai đáy của nó.","en":"Try folding an isosceles trapezium along the line passing through the midpoints of both bases."}},
            {"vi":"Châu đúng, vì mọi tứ giác có hai cạnh bằng nhau đều có 2 trục","en":"Chau is right, because every quadrilateral with two equal sides has 2 axes","loi":{"vi":"Hai cạnh bằng nhau chưa đủ để gấp khít hai đáy khi gập theo chiều ngang.","en":"Having two equal sides is not enough for the two bases to match when folded horizontally."}}],
          {"vi":"Hình thang cân chỉ có 1 trục đối xứng là đường thẳng đi qua trung điểm hai đáy. Khi gấp theo đường nối trung điểm hai cạnh bên, đáy ngắn không thể trùng khít với đáy dài.","en":"An isosceles trapezium has only 1 axis of symmetry, through the midpoints of its two bases. Folding horizontally cannot match the shorter base with the longer base."}),
        q("m6-sy-center-tt3", "m6-symmetry", 0,
          {"vi":"Một viên gạch sân vườn hình vuông có tâm đối xứng O. Thợ đặt một viên sỏi trắng cách O 15 cm về phía đông và 8 cm về phía bắc. Muốn viên gạch vẫn có tâm đối xứng O, viên sỏi trắng thứ hai phải đặt cách O thế nào?","en":"A square garden tile has centre of symmetry O. A builder places a white pebble 15 cm east and 8 cm north of O. To keep O as the centre of symmetry, where must a second identical pebble go?"},
          {"vi":"Cách O 15 cm về phía tây và 8 cm về phía nam","en":"15 cm west and 8 cm south of O"},
          [{"vi":"Cách O 15 cm về phía tây và 8 cm về phía bắc","en":"15 cm west and 8 cm north of O","loi":{"vi":"Hãy tưởng tượng quay viên gạch nửa vòng quanh điểm O xem hướng bắc xoay về đâu.","en":"Imagine rotating the tile half a turn around O to see where north ends up."}},
            {"vi":"Cách O 15 cm về phía đông và 8 cm về phía nam","en":"15 cm east and 8 cm south of O","loi":{"vi":"Khi quay nửa vòng quanh điểm O, cả hai hướng đông và bắc đều thay đổi thế nào?","en":"When rotating half a turn around O, how do both the east and north directions change?"}},
            {"vi":"Cách O 8 cm về phía tây và 15 cm về phía nam","en":"8 cm west and 15 cm south of O","loi":{"vi":"Quay nửa vòng quanh điểm O có làm đổi chỗ khoảng cách theo chiều ngang và chiều dọc không?","en":"Does a half-turn around O swap the horizontal and vertical distances?"}}],
          {"vi":"Quay nửa vòng (180°) quanh tâm O làm hướng đông thành hướng tây và hướng bắc thành hướng nam, còn khoảng cách mỗi chiều giữ nguyên: 15 cm về phía tây và 8 cm về phía nam.","en":"A half-turn (180°) around O sends east to west and north to south while keeping each distance unchanged: 15 cm west and 8 cm south."}),
        q("m6-sy-center-tt4", "m6-symmetry", 2,
          {"vi":"Bảo nói: “Trong hình chữ nhật, giao điểm O của hai đường chéo vừa là giao điểm hai trục đối xứng, vừa là tâm đối xứng của hình.” Nhận xét nào đúng?","en":"Bao says: \"In a rectangle, the intersection O of the two diagonals is both the intersection of its two axes of symmetry and its centre of symmetry.\" Which statement is correct?"},
          {"vi":"Bảo đúng, vì quay 180° quanh O và gấp qua hai trục đều khít","en":"Bao is right, because rotating 180° about O and folding both axes fit"},
          [{"vi":"Bảo sai, vì hình chữ nhật chỉ có trục đối xứng chứ không có tâm","en":"Bao is wrong, because a rectangle has axes of symmetry but no centre","loi":{"vi":"Hãy thử tưởng tượng xoay một tờ giấy hình chữ nhật nửa vòng quanh điểm giữa của nó.","en":"Try imagining turning a rectangular sheet of paper half a turn around its middle point."}},
            {"vi":"Bảo sai, vì hai trục đối xứng của hình chữ nhật chính là hai đường chéo","en":"Bao is wrong, because the two axes of a rectangle are its two diagonals","loi":{"vi":"Thử gấp một tờ giấy hình chữ nhật không vuông theo đường chéo xem hai nửa có trùng nhau không.","en":"Try folding a non-square rectangular sheet along a diagonal to see if the halves match."}},
            {"vi":"Bảo sai, vì chỉ hình vuông mới có tâm đối xứng ở giao hai đường chéo","en":"Bao is wrong, because only a square has a centre of symmetry","loi":{"vi":"Hãy kiểm tra xem hình bình hành và hình chữ nhật có trùng khít khi quay nửa vòng quanh giao điểm hai đường chéo không.","en":"Check whether a parallelogram or rectangle maps onto itself after a half-turn around the diagonal intersection."}}],
          {"vi":"Hai trục đối xứng của hình chữ nhật đi qua trung điểm các cạnh đối diện và cắt nhau tại đúng giao điểm O của hai đường chéo. Quay hình 180° quanh O cũng cho hình trùng khít với chính nó.","en":"The two axes of symmetry pass through midpoints of opposite sides and meet at O, the diagonal intersection. Rotating the rectangle 180° about O also maps it onto itself."}),
        q("m6-sy-apply-tt3", "m6-symmetry", 2,
          {"vi":"Hoa gấp đôi tờ giấy theo chiều dọc rồi gấp đôi tiếp theo chiều ngang. Tại góc hai nếp gấp, Hoa cắt một tam giác vuông có hai cạnh dọc nếp gấp dài 3 cm và 4 cm. Mở phẳng giấy, lỗ thủng hình thoi có hai đường chéo dài bao nhiêu?","en":"Hoa folds a rectangular sheet in half vertically, then horizontally. At the folded corner, she cuts off a right triangle with legs 3 cm and 4 cm along the creases. When unfolded, how long are the rhombus hole's diagonals?"},
          {"vi":"6 cm và 8 cm","en":"6 cm and 8 cm"},
          [{"vi":"3 cm và 4 cm","en":"3 cm and 4 cm","loi":{"vi":"Mỗi nếp gấp chia lỗ thủng thành hai nửa đối xứng nhau; hãy nghĩ xem độ dài ban đầu là cả đường chéo hay mới một nửa.","en":"Each crease splits the hole into two symmetric halves; think whether the cut edge is a full diagonal or just half."}},
            {"vi":"12 cm và 16 cm","en":"12 cm and 16 cm","loi":{"vi":"Tờ giấy mở ra thành 4 lớp, nhưng mỗi đường chéo của lỗ thủng chỉ trải dài qua mấy nửa đối xứng?","en":"Unfolding reveals 4 layers, but how many symmetric halves make up each single diagonal?"}},
            {"vi":"6 cm và 10 cm","en":"6 cm and 10 cm","loi":{"vi":"Hãy đối chiếu từng cạnh cắt dọc theo hai nếp gấp khi mở giấy sang hai phía đối diện.","en":"Trace each cut edge along the two creases as the paper unfolds to opposite sides."}}],
          {"vi":"Mỗi nếp gấp là một trục đối xứng của lỗ thủng nên hai cạnh cắt dọc theo nếp gấp chính là hai nửa đường chéo. Khi mở ra, hai đường chéo dài 3 · 2 = 6 cm và 4 · 2 = 8 cm.","en":"Each crease is an axis of symmetry of the hole, so the two cut legs are half-diagonals. Unfolding doubles each leg to 3 · 2 = 6 cm and 4 · 2 = 8 cm."}),
        q("m6-sy-apply-tt4", "m6-symmetry", 0,
          {"vi":"Xưởng gạch chọn mẫu hoa văn vừa có tâm đối xứng, vừa có ít nhất 2 trục đối xứng. Dựa vào bảng (giả sử), xưởng nên chọn mẫu nào?","en":"A tile workshop wants a pattern with both a centre of symmetry and at least 2 axes of symmetry. Based on the table (made up), which pattern should they choose?"},
          {"vi":"Mẫu C","en":"Pattern C"},
          [{"vi":"Mẫu A","en":"Pattern A","loi":{"vi":"Hãy kiểm tra xem mẫu này có đáp ứng đồng thời cả hai yêu cầu của xưởng gạch không.","en":"Check whether this pattern meets both requirements of the workshop at the same time."}},
            {"vi":"Mẫu B","en":"Pattern B","loi":{"vi":"Mẫu này thoả một yêu cầu, nhưng yêu cầu về số trục đối xứng có đạt không?","en":"This pattern satisfies one requirement, but does it meet the condition on axes of symmetry?"}},
            {"vi":"Mẫu D","en":"Pattern D","loi":{"vi":"Ngoài số trục đối xứng, hãy kiểm tra thêm điều kiện quay nửa vòng quanh tâm.","en":"Besides the number of axes, check the other condition about a half-turn around a centre."}}],
          {"vi":"Mẫu A thiếu cả hai điều kiện. Mẫu B không có trục đối xứng. Mẫu D có 3 trục nhưng không có tâm đối xứng. Chỉ Mẫu C có tâm đối xứng và có 2 trục (đạt mức ít nhất 2 trục).","en":"Pattern A fails both conditions. Pattern B has no axes. Pattern D has 3 axes but no centre of symmetry. Only Pattern C has a centre and at least 2 axes."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Pattern"},{"vi":"Số trục","en":"Axes"},{"vi":"Tâm ĐX","en":"Centre"}],"hang":[[{"vi":"Mẫu A","en":"Pattern A"},1,{"vi":"Không","en":"No"}],[{"vi":"Mẫu B","en":"Pattern B"},0,{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu C","en":"Pattern C"},2,{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu D","en":"Pattern D"},3,{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng thống kê số trục đối xứng và việc có tâm đối xứng của bốn mẫu gạch A, B, C, D.","en":"Table showing the number of axes of symmetry and whether a centre of symmetry exists for patterns A, B, C, and D."}}),
        q("m6-li-objects-tt3", "m6-lines", 3,
          {"vi":"Trên một đường thẳng, người ta đánh dấu một số điểm phân biệt. Biết rằng có đúng 3 điểm trong số đó nằm giữa hai điểm khác (tạo được cặp tia đối nhau từ các điểm đã chấm). Có tất cả bao nhiêu điểm đã được đánh dấu?","en":"Several distinct points are marked on a straight line. Exactly 3 of them lie between other marked points (each forming a pair of opposite rays with the marked points). How many points were marked in total?"},
          {"vi":"5 điểm","en":"5 points"},
          [{"vi":"3 điểm","en":"3 points","loi":{"vi":"Nếu chỉ có 3 điểm thẳng hàng, có mấy điểm nằm ở giữa và mấy điểm nằm ở hai đầu ngoài cùng?","en":"With 3 points on a line, how many lie in between and how many are at the two outer ends?"}},
            {"vi":"6 điểm","en":"6 points","loi":{"vi":"Thử vẽ 6 điểm thẳng hàng rồi đếm xem có bao nhiêu điểm nằm ở phần giữa, trừ hai điểm đầu mút.","en":"Try sketching 6 points in a line and counting how many lie strictly between the two outer ends."}},
            {"vi":"4 điểm","en":"4 points","loi":{"vi":"Hai điểm ngoài cùng không nằm giữa hai điểm nào cả; hãy cộng thêm hai điểm ngoài cùng đó.","en":"The two outermost points do not lie between any others; include both ends in your total."}}],
          {"vi":"Trên một đường thẳng, ngoài các điểm nằm giữa luôn có đúng 2 điểm nằm ở hai đầu ngoài cùng. Vì có 3 điểm nằm giữa nên tổng số điểm đã đánh dấu là 3 + 2 = 5 điểm.","en":"On a straight line, there are always 2 outermost points besides the interior ones. With 3 points in between, there are 3 + 2 = 5 points in total."}),
        q("m6-li-objects-tt4", "m6-lines", 1,
          {"vi":"Tâm nói: “Hai đường thẳng phân biệt trên cùng một mặt phẳng có nhiều nhất là một điểm chung.” Nhận xét nào dưới đây là đúng?","en":"Tam says: \"Two distinct straight lines in the same plane have at most one point in common.\" Which statement is correct?"},
          {"vi":"Tâm đúng, vì chúng chỉ có thể song song hoặc cắt nhau tại một điểm","en":"Tam is right, because they either are parallel or meet at one point"},
          [{"vi":"Tâm sai, vì hai đường thẳng phân biệt có thể cắt nhau tại hai điểm","en":"Tam is wrong, because two distinct lines can intersect at two points","loi":{"vi":"Hãy nhớ lại có bao nhiêu đường thẳng đi qua cùng hai điểm phân biệt cho trước.","en":"Recall how many straight lines can pass through two given distinct points."}},
            {"vi":"Tâm sai, vì hai đường thẳng song song có vô số điểm chung với nhau","en":"Tam is wrong, because two parallel lines share infinitely many points","loi":{"vi":"Hãy kiểm tra lại định nghĩa hai đường thẳng song song có bao nhiêu điểm chung.","en":"Recheck the definition of parallel lines and how many points they share."}},
            {"vi":"Tâm sai, vì hai đường thẳng bất kì trên mặt phẳng luôn phải cắt nhau","en":"Tam is wrong, because any two lines in a plane must always intersect","loi":{"vi":"Ngoài trường hợp cắt nhau, hai đường thẳng phân biệt trên cùng mặt phẳng còn vị trí nào khác?","en":"Besides intersecting, what other position can two distinct lines in a plane have?"}}],
          {"vi":"Qua hai điểm phân biệt chỉ có duy nhất một đường thẳng, nên hai đường thẳng phân biệt không thể có từ hai điểm chung trở lên. Chúng hoặc song song (0 điểm chung), hoặc cắt nhau (1 điểm chung). Vậy Tâm nói đúng.","en":"Only one line passes through two distinct points, so two distinct lines cannot share two points. They are either parallel (0 common points) or intersecting (1 common point). Tam is right."}),
        q("m6-li-segments-tt3", "m6-lines", 1,
          {"vi":"Trên một đường chạy thẳng được đánh số như trục số (đơn vị mét), vạch xuất phát ở điểm A và điểm M là trung điểm của đoạn AB. Điểm B nằm ở vạch số mấy?","en":"On a straight track marked like a number line (in metres), the start is at point A and M is the midpoint of segment AB. At which mark is point B?"},
          {"vi":"Vạch 6","en":"Mark 6"},
          [{"vi":"Vạch 4","en":"Mark 4","loi":{"vi":"Hãy đếm khoảng cách từ điểm A đến điểm M, nhớ tính cả phần từ −2 đến 0.","en":"Count the full distance from A to M, including the segment from −2 to 0."}},
            {"vi":"Vạch 0","en":"Mark 0","loi":{"vi":"Điểm M là trung điểm của AB nên B phải nằm về phía đối diện với A qua điểm M.","en":"Since M is the midpoint of AB, point B must lie on the opposite side of M from A."}},
            {"vi":"Vạch 5","en":"Mark 5","loi":{"vi":"Thử đo lại hai đoạn AM và MB khi đặt B tại vạch này xem chúng có bằng nhau không.","en":"Check whether AM and MB have the same length if B is placed at this mark."}}],
          {"vi":"Điểm A ở vạch −2 và trung điểm M ở vạch 2, nên đoạn AM dài 2 − (−2) = 4 đơn vị. Vì M là trung điểm của AB nên B nằm bên phải M thêm 4 đơn vị: 2 + 4 = 6.","en":"Point A is at −2 and midpoint M is at 2, so AM = 2 − (−2) = 4 units. Since M is the midpoint, B lies 4 units to the right of M: 2 + 4 = 6."},
          {"loai":"truc","tu":-3,"den":7,"chia":1,"diem":[{"vach":1,"nhan":{"vi":"A","en":"A"}},{"vach":5,"nhan":{"vi":"M","en":"M"}}],"alt":{"vi":"Trục số từ −3 đến 7, mỗi đơn vị 1 vạch, điểm A ở vạch −2 và trung điểm M ở vạch 2.","en":"Number line from −3 to 7 with unit ticks, showing point A at −2 and midpoint M at 2."}}),
        q("m6-li-segments-tt4", "m6-lines", 3,
          {"vi":"Bảng ghi độ dài ba đoạn thẳng EK, KF và EF trong bốn trường hợp (giả sử, đơn vị cm). Trường hợp nào K vừa là trung điểm của đoạn EF, vừa có đoạn EF dài hơn 14 cm?","en":"The table lists the lengths of EK, KF, and EF in four cases (assumed, in cm). In which case is K the midpoint of segment EF and EF longer than 14 cm?"},
          {"vi":"Mẫu 3","en":"Case 3"},
          [{"vi":"Mẫu 1","en":"Case 1","loi":{"vi":"Trường hợp này thoả điều kiện trung điểm, nhưng hãy kiểm tra thêm độ dài đoạn EF.","en":"This case satisfies the midpoint condition, but check the length requirement on EF."}},
            {"vi":"Mẫu 2","en":"Case 2","loi":{"vi":"Hãy so sánh khoảng cách từ điểm K đến hai đầu mút E và F.","en":"Compare the distances from point K to the two endpoints E and F."}},
            {"vi":"Mẫu 4","en":"Case 4","loi":{"vi":"Muốn K nằm giữa hai đầu mút E và F thì tổng độ dài hai đoạn nhỏ phải liên hệ thế nào với EF?","en":"For K to lie on segment EF, how must the sum of the two shorter lengths compare with EF?"}}],
          {"vi":"Mẫu 1 có EF = 12 cm (không hơn 14 cm). Mẫu 2 có EK ≠ KF. Mẫu 4 có 8 + 8 = 16 ≠ 15 nên K không nằm trên đoạn EF. Chỉ Mẫu 3 có 9 + 9 = 18 và EF = 18 cm, dài hơn 14 cm.","en":"Case 1 has EF = 12 cm (not over 14 cm). Case 2 has EK ≠ KF. Case 4 has 8 + 8 ≠ 15, so K is not on segment EF. Only Case 3 has 9 + 9 = 18 and EF over 14 cm."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Case"},{"vi":"EK","en":"EK"},{"vi":"KF","en":"KF"},{"vi":"EF","en":"EF"}],"hang":[["1",6,6,12],["2",8,7,15],["3",9,9,18],["4",8,8,15]],"alt":{"vi":"Bảng bốn trường hợp độ dài EK, KF, EF: Mẫu 1 (6, 6, 12), Mẫu 2 (8, 7, 15), Mẫu 3 (9, 9, 18), Mẫu 4 (8, 8, 15).","en":"Table of EK, KF, EF lengths: Case 1 (6, 6, 12), Case 2 (8, 7, 15), Case 3 (9, 9, 18), and Case 4 (8, 8, 15)."}}),
        q("m6-an-kinds-tt3", "m6-angles", 0,
          {"vi":"Chiếc đồng hồ trong hình đang chỉ đúng 1 giờ. Ta chỉ xem hai kim vào các giờ đúng: 2 giờ, 3 giờ, 4 giờ… Sau mấy giờ nữa thì hai kim tạo góc tù lần đầu tiên?","en":"The clock shows exactly 1 o’clock. We look at the hands only on the hour: 2, 3, 4 o’clock… After how many hours do the hands first make an obtuse angle?"},
          {"vi":"3 giờ","en":"3 hours"},
          [{"vi":"4 giờ","en":"4 hours","loi":{"vi":"Đó là số giờ hiện trên mặt đồng hồ khi tạo góc tù, không phải số giờ cần trôi qua kể từ lúc 1 giờ.","en":"That is the clock hour when the obtuse angle appears, not the hours elapsed since 1 o'clock."}},
            {"vi":"2 giờ","en":"2 hours","loi":{"vi":"Sau 2 giờ nữa đồng hồ chỉ đúng mấy giờ, và góc giữa hai kim lúc đó là góc gì?","en":"What time will the clock show after 2 hours, and what type of angle do the hands form then?"}},
            {"vi":"5 giờ","en":"5 hours","loi":{"vi":"Hãy kiểm tra góc giữa hai kim vào lúc 6 giờ xem đó là góc tù hay góc bẹt.","en":"Check the angle between the hands at 6 o'clock to see whether it is obtuse or straight."}}],
          {"vi":"Mỗi khoảng giữa hai số liên tiếp ứng với 30°. Lúc 2 giờ là 60° (góc nhọn), lúc 3 giờ là 90° (góc vuông), lúc 4 giờ là 120° (góc tù đầu tiên). Từ 1 giờ đến 4 giờ cần trôi qua 4 − 1 = 3 giờ.","en":"Each hour mark is 30°. At 2:00 it is 60° (acute), at 3:00 it is 90° (right), and at 4:00 it is 120° (first obtuse). From 1:00 to 4:00 is 4 − 1 = 3 hours."},
          {"loai":"dong-ho","mat":[{"gio":1,"phut":0,"nhan":{"vi":"Lúc đầu","en":"Start"}}],"alt":{"vi":"Mặt đồng hồ kim chỉ đúng 1 giờ 0 phút với nhãn Lúc đầu.","en":"Analogue clock face showing 1:00 labelled Start."}}),
        q("m6-an-kinds-tt4", "m6-angles", 2,
          {"vi":"Đức ghép hai góc 50° và 60° cạnh nhau, được góc 110°. Đức nói: “Ghép hai góc nhọn cạnh nhau thì luôn được góc tù.” Nhận xét nào đúng?","en":"Duc puts a 50° angle next to a 60° angle and gets 110°. Duc says, “Two acute angles side by side always make an obtuse angle.” Which comment is right?"},
          {"vi":"Đức sai, vì 20° và 30° ghép lại chỉ được 50°","en":"Duc is wrong, because 20° and 30° make only 50°"},
          [{"vi":"Đức đúng, vì 50° và 60° ghép lại được 110°","en":"Duc is right, because 50° and 60° make 110°","loi":{"vi":"Một ví dụ đúng chưa đủ cho chữ “luôn”. Thử ghép hai góc nhọn thật hẹp.","en":"One true example is not enough for “always”. Try two very narrow acute angles."}},
            {"vi":"Đức đúng, vì hai góc cộng lại luôn lớn hơn 90°","en":"Duc is right, because two angles always add to over 90°","loi":{"vi":"Thử gấp giấy làm hai góc thật hẹp, đặt cạnh nhau rồi so với góc vuông.","en":"Fold paper into two very narrow angles, put them together and compare with a right angle."}},
            {"vi":"Đức sai, vì hai góc nhọn không ghép được góc tù","en":"Duc is wrong, because acute angles cannot make an obtuse one","loi":{"vi":"Thử đọc lại hai góc Đức vừa ghép và số đo nhận được.","en":"Read again which two angles Duc joined and what the result was."}}],
          {"vi":"Góc 50° và 60° ghép lại được góc tù 110°, nhưng 20° và 30° ghép lại được 50°, vẫn là góc nhọn. Chỉ cần một ví dụ như thế là chữ “luôn” sai.","en":"50° and 60° make 110°, an obtuse angle, but 20° and 30° make 50°, still acute. One example like that is enough to show “always” is wrong."}),
        q("m6-an-measure-tt3", "m6-angles", 2,
          {"vi":"Hai đường thẳng cắt nhau tạo thành bốn góc như hình, biết góc ở vị trí 2 bằng 125°. Cần mở rộng góc ở vị trí 1 thêm bao nhiêu độ để nó trở thành góc vuông?","en":"Two straight lines intersect to form four angles as shown, with angle 2 measuring 125°. By how many degrees must angle 1 increase to become a right angle?"},
          {"vi":"35°","en":"35°"},
          [{"vi":"55°","en":"55°","loi":{"vi":"Đó là số đo hiện tại của góc ở vị trí 1; hãy tìm phần độ cần tăng thêm để đạt góc vuông.","en":"That is the current measure of angle 1; find how much more is needed to reach a right angle."}},
            {"vi":"65°","en":"65°","loi":{"vi":"Hãy kiểm tra lại tổng hai góc kề nhau trên cùng một đường thẳng bằng bao nhiêu độ.","en":"Recheck the sum of two adjacent angles lying along a straight line."}},
            {"vi":"125°","en":"125°","loi":{"vi":"Hai góc nằm kề nhau tạo thành góc bẹt không bằng nhau khi một góc đã là góc tù.","en":"Two adjacent angles forming a straight angle cannot be equal when one is obtuse."}}],
          {"vi":"Góc ở vị trí 1 và vị trí 2 ghép lại thành góc bẹt 180°, nên góc ở vị trí 1 bằng 180° − 125° = 55°. Để thành góc vuông 90°, cần mở rộng thêm 90° − 55° = 35°.","en":"Angles 1 and 2 form a straight angle (180°), so angle 1 is 180° − 125° = 55°. To reach 90°, it must increase by 90° − 55° = 35°."},
          {"loai":"goc-giao","goc":55,"chu":{"1":"?","2":"125°"},"alt":{"vi":"Hai đường thẳng cắt nhau tạo bốn góc, vị trí 2 ghi 125°, vị trí 1 kề với nó ghi dấu hỏi chấm.","en":"Two intersecting lines forming four angles, with position 2 labelled 125° and adjacent position 1 labelled ?."}}),
        q("m6-an-measure-tt4", "m6-angles", 0,
          {"vi":"Hai đường thẳng cắt nhau tạo thành bốn góc như hình, biết góc ở vị trí 1 bằng 72°. Khẳng định nào sau đây là đúng?","en":"Two straight lines intersect to form four angles as shown, with angle 1 measuring 72°. Which statement is correct?"},
          {"vi":"Góc ở vị trí 2 và vị trí 4 đều là góc tù 108°","en":"Angles at positions 2 and 4 are both 108° obtuse angles"},
          [{"vi":"Góc ở vị trí 3 là góc tù 108° vì nằm đối diện vị trí 1","en":"Angle 3 is a 108° obtuse angle because it lies opposite position 1","loi":{"vi":"Hãy ghép góc ở vị trí 2 với góc ở vị trí 3 xem chúng tạo thành góc bẹt bằng bao nhiêu độ.","en":"Pair angle 2 with angle 3 along the straight line to find what angle 3 must measure."}},
            {"vi":"Góc ở vị trí 2 là góc nhọn 18° vì ghép với 72° ra 90°","en":"Angle 2 is an 18° acute angle because it adds to 72° for 90°","loi":{"vi":"Hai tia đối nhau trên cùng một đường thẳng tạo thành góc vuông hay góc bẹt?","en":"Do two opposite rays along a straight line form a right angle or a straight angle?"}},
            {"vi":"Cả ba góc ở vị trí 2, 3, 4 đều bằng nhau và bằng 72°","en":"All three angles at positions 2, 3, and 4 equal 72°","loi":{"vi":"Quan sát hình xem góc ở vị trí 2 mở rộng hơn hay hẹp hơn góc vuông của ê ke.","en":"Look at the diagram to see whether angle 2 opens wider or narrower than a right angle."}}],
          {"vi":"Vị trí 1 và vị trí 2 ghép thành góc bẹt 180° nên góc 2 bằng 180° − 72° = 108° (góc tù). Tương tự góc 4 cũng bằng 108°, còn góc 3 bằng 180° − 108° = 72°.","en":"Positions 1 and 2 form a 180° straight angle, so angle 2 is 180° − 72° = 108° (obtuse). Likewise angle 4 is 108°, while angle 3 is 72°."},
          {"loai":"goc-giao","goc":72,"chu":{"1":"72°","2":"2","3":"3","4":"4"},"alt":{"vi":"Hai đường thẳng cắt nhau tạo bốn góc đánh dấu theo vòng: vị trí 1 ghi 72°, tiếp theo là 2, 3, 4.","en":"Two intersecting lines forming four angles around the vertex: position 1 is 72°, followed by 2, 3, and 4."}})
      ]
    },
    {
      id: "toan6-hb-du-lieu-xac-suat", title: {"vi":"Toán 6 · Hai bước: dữ liệu và xác suất","en":"Maths 6 · Two steps: data and chance"}, goal: GOAL,
      levels: [
        lv("m6-da-collect", "Thu thập và kiểm tra dữ liệu", "Collecting and checking data"),
        lv("m6-da-charts", "Đọc biểu đồ tranh, cột và cột kép", "Reading pictographs and bar charts"),
        lv("m6-ch-outcomes", "Kết quả có thể và sự kiện", "Possible outcomes and events"),
        lv("m6-ch-experimental", "Tính xác suất thực nghiệm", "Finding experimental probability")
      ],
      questions: [
        q("m6-da-collect-tt3", "m6-data", 3,
          {"vi":"Lớp 6A có 38 học sinh, hôm nay có 2 bạn nghỉ học. Mỗi bạn có mặt ghi đúng một loại quả thích nhất vào bảng (giả sử). Có bao nhiêu bạn đã chọn quả Nho?","en":"Class 6A has 38 students, with 2 absent today. Each student present votes for exactly one favourite fruit in the table (made up). How many students chose Grapes?"},
          {"vi":"6 bạn","en":"6 students"},
          [{"vi":"8 bạn","en":"8 students","loi":{"vi":"Hãy kiểm tra lại tổng số bạn có mặt nộp phiếu trong lớp hôm nay.","en":"Recheck how many students were actually present to vote today."}},
            {"vi":"10 bạn","en":"10 students","loi":{"vi":"Thử cộng tất cả số bạn của bốn loại quả lại xem có khớp đúng số học sinh đi học không.","en":"Try adding all four fruit counts to see whether they match the number of students present."}},
            {"vi":"4 bạn","en":"4 students","loi":{"vi":"Hãy cộng lại số bạn chọn ba loại quả đã biết trước khi tìm phần còn thiếu.","en":"Recalculate the sum of the three known fruit counts before finding the missing number."}}],
          {"vi":"Số bạn có mặt nộp phiếu là 38 − 2 = 36 bạn. Ba loại quả đã biết có 11 + 9 + 10 = 30 bạn chọn. Vậy số bạn chọn Nho là 36 − 30 = 6 bạn.","en":"The students present are 38 − 2 = 36. The three known fruits account for 11 + 9 + 10 = 30 votes, leaving 36 − 30 = 6 students for Grapes."},
          {"loai":"bang","cot":[{"vi":"Loại quả","en":"Fruit"},{"vi":"Số bạn","en":"Students"}],"hang":[[{"vi":"Cam","en":"Orange"},11],[{"vi":"Táo","en":"Apple"},9],[{"vi":"Xoài","en":"Mango"},10],[{"vi":"Nho","en":"Grapes"},"?"]],"alt":{"vi":"Bảng khảo sát loại quả thích nhất của lớp 6A: Cam 11, Táo 9, Xoài 10, Nho dấu hỏi chấm.","en":"Survey table of favourite fruits in Class 6A: Orange 11, Apple 9, Mango 10, Grapes ?."}}),
        q("m6-da-collect-tt4", "m6-data", 1,
          {"vi":"Nhóm học sinh muốn thu thập dữ liệu về lượng nước máy dùng mỗi ngày trong một tuần của gia đình sao cho vừa thu được số liệu, vừa phản ánh đúng thực tế. Cách làm nào phù hợp nhất?","en":"A group wants data on a family's daily tap water use over one week that is both numerical data and reflects actual usage. Which method is best?"},
          {"vi":"Đọc và ghi chỉ số đồng hồ nước vào cùng một giờ mỗi ngày","en":"Read and record the water meter at the same time each day"},
          [{"vi":"Hỏi từng người trong nhà xem hôm nay dùng nước nhiều hay ít","en":"Ask each family member whether they used a lot or a little water","loi":{"vi":"Cách ghi nhận “nhiều” hay “ít” có tạo ra dữ liệu dạng số liệu không?","en":"Does recording \"a lot\" or \"a little\" produce numerical data?"}},
            {"vi":"Tra cứu mức dùng nước trung bình một ngày trên mạng rồi nhân 7","en":"Look up an average daily figure online and multiply it by 7","loi":{"vi":"Số liệu chung trên mạng có phản ánh đúng lượng nước riêng của gia đình mình dùng từng ngày không?","en":"Does a general online average reflect this specific family's actual daily usage?"}},
            {"vi":"Ghi lại loại vòi nước và màu bình chứa nước ở từng phòng trong nhà","en":"Record the tap types and water tank colours in each room","loi":{"vi":"Thông tin đó có trả lời được câu hỏi về lượng nước dùng hằng ngày dưới dạng số liệu không?","en":"Does that information answer how much water is used each day as numerical data?"}}],
          {"vi":"Đọc chỉ số đồng hồ nước vào cùng một giờ mỗi ngày cho ra số liệu đo trực tiếp và tính được chính xác lượng nước dùng trong từng ngày của gia đình.","en":"Reading the water meter at the same hour daily gives direct numerical measurements and accurately tracks each day's actual usage."}),
        q("m6-da-charts-tt3", "m6-data", 1,
          {"vi":"Biểu đồ tranh ghi số hạc giấy ba tổ đã gấp, mỗi hình ứng với 6 con hạc (giả sử). Cả lớp đặt mục tiêu gấp đủ 81 con hạc. Tổ 4 cần vẽ thêm mấy hình trên biểu đồ để vừa đủ mục tiêu?","en":"The pictogram shows origami cranes folded by three groups, with each symbol standing for 6 cranes (made up). The class target is 81 cranes. How many symbols must Group 4 draw to reach the exact target?"},
          {"vi":"3 hình nguyên và nửa hình","en":"3 whole symbols and half a symbol"},
          [{"vi":"3 hình nguyên","en":"3 whole symbols","loi":{"vi":"Thử tính tổng số hạc của cả bốn tổ nếu Tổ 4 chỉ vẽ 3 hình xem đã đủ 81 con chưa.","en":"Try adding all four groups' cranes with 3 symbols for Group 4 to see if it reaches 81."}},
            {"vi":"4 hình nguyên","en":"4 whole symbols","loi":{"vi":"Hãy kiểm tra lại phần hạc còn thiếu: 21 con hạc ứng với đúng mấy lần của 6 con?","en":"Check how many groups of 6 cranes make up the remaining cranes needed."}},
            {"vi":"2 hình nguyên và nửa hình","en":"2 whole symbols and half a symbol","loi":{"vi":"Hãy đếm lại tổng số hình của cả ba tổ đầu, nhớ tính đúng mỗi nửa hình là 3 con hạc.","en":"Recount the total symbols of the first three groups, remembering half a symbol equals 3 cranes."}}],
          {"vi":"Ba tổ đầu có 3,5 + 2,5 + 4 = 10 hình, tức là 10 · 6 = 60 con hạc. Còn thiếu 81 − 60 = 21 con hạc. Vì 21 = 3 · 6 + 3 nên Tổ 4 cần vẽ 3 hình nguyên và nửa hình.","en":"The first three groups have 3.5 + 2.5 + 4 = 10 symbols, or 60 cranes. That leaves 81 − 60 = 21 cranes. Since 21 = 3 · 6 + 3, Group 4 needs 3 whole symbols and half a symbol."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"hạc","en":"cranes"},"hang":[{"soHinh":3.5,"nhan":{"vi":"Tổ 1","en":"Group 1"}},{"soHinh":2.5,"nhan":{"vi":"Tổ 2","en":"Group 2"}},{"soHinh":4,"nhan":{"vi":"Tổ 3","en":"Group 3"}}],"alt":{"vi":"Biểu đồ tranh số hạc giấy (mỗi hình 6 hạc): Tổ 1 có 3,5 hình, Tổ 2 có 2,5 hình, Tổ 3 có 4 hình.","en":"Pictogram of origami cranes (1 symbol = 6 cranes): Group 1 has 3.5 symbols, Group 2 has 2.5, Group 3 has 4."}}),
        q("m6-da-charts-tt4", "m6-data", 3,
          {"vi":"Biểu đồ cột ghi số quyển truyện lớp 6B mượn ở thư viện trong bốn tuần (giả sử). Cặp hai tuần nào có tổng số truyện mượn từ 90 quyển trở lên và chênh lệch giữa hai tuần không quá 10 quyển?","en":"The bar chart shows storybooks borrowed by Class 6B over four weeks (made up). Which pair of weeks has a total of at least 90 books and a difference of at most 10 books?"},
          {"vi":"Tuần 2 và Tuần 3","en":"Week 2 and Week 3"},
          [{"vi":"Tuần 1 và Tuần 2","en":"Week 1 and Week 2","loi":{"vi":"Hãy kiểm tra cả tổng số truyện lẫn mức chênh lệch giữa hai tuần này.","en":"Check both the combined total and the difference between these two weeks."}},
            {"vi":"Tuần 3 và Tuần 4","en":"Week 3 and Week 4","loi":{"vi":"Cặp này có tổng lớn, nhưng hãy kiểm tra độ chênh lệch giữa hai tuần đó.","en":"This pair has a high total, but check how far apart the two weeks are."}},
            {"vi":"Tuần 1 và Tuần 3","en":"Week 1 and Week 3","loi":{"vi":"Độ chênh lệch của hai tuần này đạt yêu cầu, nhưng tổng số truyện có đủ 90 quyển không?","en":"The difference between these two weeks fits, but does their total reach 90 books?"}}],
          {"vi":"Tuần 2 và 3 có tổng 50 + 40 = 90 và chênh 10, đạt cả hai. Tuần 1 và 2 có tổng 80; Tuần 1 và 3 có tổng 70, đều chưa tới 90. Tuần 3 và 4 chênh 30, quá 10.","en":"Weeks 2 and 3 total 50 + 40 = 90 and differ by 10, so both conditions hold. Weeks 1 and 2 total 80 and Weeks 1 and 3 total 70, both under 90. Weeks 3 and 4 differ by 30, more than 10."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":50,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":40,"nhan":{"vi":"Tuần 3","en":"Week 3"}},{"so":70,"nhan":{"vi":"Tuần 4","en":"Week 4"}}],"alt":{"vi":"Biểu đồ cột số truyện đã mượn: Tuần 1 là 30, Tuần 2 là 50, Tuần 3 là 40, Tuần 4 là 70 quyển.","en":"Bar chart of books borrowed: Week 1 30, Week 2 50, Week 3 40, Week 4 70."}}),
        q("m6-ch-outcomes-tt3", "m6-chance", 0,
          {"vi":"Một hộp đựng các thẻ đánh số tự nhiên liên tiếp từ 1 đến n. Khi rút ngẫu nhiên một thẻ, có đúng 4 kết quả làm xảy ra sự kiện “số trên thẻ chia hết cho 3”. Giá trị nhỏ nhất của n là bao nhiêu?","en":"A box holds cards numbered consecutively from 1 to n. When drawing one card at random, exactly 4 outcomes make the event \"the number is divisible by 3\" occur. What is the smallest possible value of n?"},
          {"vi":"12","en":"12"},
          [{"vi":"14","en":"14","loi":{"vi":"Với số này vẫn có 4 bội của 3, nhưng đề hỏi giá trị nhỏ nhất có thể của n.","en":"This value also gives 4 multiples of 3, but the question asks for the smallest possible n."}},
            {"vi":"15","en":"15","loi":{"vi":"Hãy liệt kê tất cả các số chia hết cho 3 từ 1 đến 15 xem có đúng 4 số không.","en":"List every multiple of 3 from 1 to 15 to see whether there are exactly 4."}},
            {"vi":"9","en":"9","loi":{"vi":"Hãy đếm xem từ 1 đến 9 có bao nhiêu số chia hết cho 3.","en":"Count how many numbers from 1 to 9 are divisible by 3."}}],
          {"vi":"Bốn số tự nhiên dương nhỏ nhất chia hết cho 3 là 3, 6, 9, 12. Muốn hộp có đủ 4 thẻ này và n nhỏ nhất thì n phải bằng 12 (nếu n = 11 chỉ có 3 thẻ, còn n = 15 có tới 5 thẻ).","en":"The four smallest positive multiples of 3 are 3, 6, 9, and 12. For the box to contain all four with n as small as possible, n must be 12."}),
        q("m6-ch-outcomes-tt4", "m6-chance", 2,
          {"vi":"Trong túi có 3 bóng đỏ, 2 bóng xanh và 1 bóng vàng. Nam lấy ngẫu nhiên 1 bóng rồi bỏ lại túi, lặp lại 8 lần đều không gặp bóng vàng. Nam nói: “Bóng vàng không phải kết quả có thể.” Nhận xét nào đúng?","en":"A bag holds 3 red, 2 blue, and 1 yellow ball. Nam draws one ball and puts it back 8 times without ever getting yellow, then says: \"Yellow is not a possible outcome.\" Which statement is correct?"},
          {"vi":"Nam sai, vì bóng vàng vẫn có trong túi dù 8 lần đầu chưa gặp","en":"Nam is wrong, because yellow is still in the bag even if not drawn yet"},
          [{"vi":"Nam đúng, vì sau 8 lần thử mà không ra nghĩa là không thể gặp","en":"Nam is right, because not appearing in 8 draws means it cannot occur","loi":{"vi":"Các kết quả có thể phụ thuộc vào những vật có trong túi hay phụ thuộc vào kết quả vài lần thử đầu?","en":"Do possible outcomes depend on what is inside the bag or on what happened in a few draws?"}},
            {"vi":"Nam sai, vì lần thứ 9 chắc chắn phải lấy ra được bóng màu vàng","en":"Nam is wrong, because the 9th draw is guaranteed to be the yellow ball","loi":{"vi":"Mỗi lần Nam đều bỏ bóng lại túi nên lần thứ 9 có bắt buộc phải ra màu vàng không?","en":"Since Nam puts each ball back, does the 9th draw have to be yellow?"}},
            {"vi":"Nam đúng, vì chỉ có 1 bóng vàng nên quá ít để tính thành kết quả","en":"Nam is right, because a single yellow ball is too few to count","loi":{"vi":"Chỉ cần có ít nhất 1 quả bóng vàng trong túi thì khi nhắm mắt lấy có khả năng chạm trúng nó không?","en":"As long as one yellow ball is in the bag, is it still possible to pick it at random?"}}],
          {"vi":"Các kết quả có thể dựa vào những màu bóng có trong túi (đỏ, xanh, vàng), kể cả màu chưa xuất hiện trong vài lần thử đầu. Vì trong túi vẫn có bóng vàng nên Nam nói sai.","en":"Possible outcomes depend on the colours in the bag (red, blue, yellow), including outcomes not yet seen in early draws. Since yellow is in the bag, Nam is wrong."}),
        q("m6-ch-experimental-tt3", "m6-chance", 2,
          {"vi":"Ở trò chơi ném vòng hội chợ, Mai đạt xác suất thực nghiệm ném trúng đích là 0,4 với 18 lần ném trúng (giả sử). Mai đã ném vòng tất cả bao nhiêu lần?","en":"At a school fair ring-toss game, Mai achieves an experimental probability of 0.4 with 18 successful tosses (made up). How many times did Mai toss the ring in total?"},
          {"vi":"45 lần","en":"45 times"},
          [{"vi":"72 lần","en":"72 times","loi":{"vi":"Thử lấy 18 lần trúng chia cho 72 lần ném xem xác suất thực nghiệm có đúng bằng 0,4 không.","en":"Try dividing 18 hits by 72 tosses to see if the experimental probability equals 0.4."}},
            {"vi":"36 lần","en":"36 times","loi":{"vi":"Nếu ném 36 lần mà trúng 18 lần thì xác suất thực nghiệm bằng một nửa, tức 0,5.","en":"If 18 out of 36 tosses hit, the experimental probability would be one half, or 0.5."}},
            {"vi":"27 lần","en":"27 times","loi":{"vi":"Đó là số lần ném trượt, chưa cộng thêm 18 lần ném trúng để ra tổng số lần ném.","en":"That is the number of misses, without adding the 18 hits to get total tosses."}}],
          {"vi":"Xác suất thực nghiệm bằng số lần trúng chia tổng số lần ném: 18 : n = 0,4. Do đó tổng số lần ném là n = 18 : 0,4 = 180 : 4 = 45 lần.","en":"Experimental probability is hits divided by total tosses: 18 : n = 0.4. Therefore n = 18 : 0.4 = 180 : 4 = 45 times."}),
        q("m6-ch-experimental-tt4", "m6-chance", 0,
          {"vi":"Biểu đồ cột ghi kết quả 50 lần quay một vòng quay bốn màu (giả sử). Màu nào có xác suất thực nghiệm lớn hơn 0,25 nhưng nhỏ hơn 0,35?","en":"The bar chart shows the results of 50 spins of a four-colour spinner (made up). Which colour has an experimental probability greater than 0.25 and less than 0.35?"},
          {"vi":"Màu Đỏ","en":"Red"},
          [{"vi":"Màu Xanh","en":"Blue","loi":{"vi":"Hãy tính xác suất thực nghiệm của màu này trên 50 lượt rồi so với mốc 0,35.","en":"Compute this colour's experimental probability out of 50 spins and compare it with 0.35."}},
            {"vi":"Màu Vàng","en":"Yellow","loi":{"vi":"Hãy tính tỉ số số lần trúng màu này trên 50 lượt xem đã vượt qua 0,25 chưa.","en":"Calculate this colour's ratio out of 50 spins to check if it exceeds 0.25."}},
            {"vi":"Màu Tím","en":"Purple","loi":{"vi":"Số lần xuất hiện của màu này trên 50 lượt cho tỉ số nhỏ hơn hay lớn hơn 0,25?","en":"Does this colour's count out of 50 give a ratio below or above 0.25?"}}],
          {"vi":"Đỏ: 14 : 50 = 0,28, nằm giữa 0,25 và 0,35. Xanh: 18 : 50 = 0,36, vượt 0,35. Vàng 0,2 và Tím 0,16 đều dưới 0,25. Chỉ màu Đỏ thoả cả hai.","en":"Red: 14 ÷ 50 = 0.28, between 0.25 and 0.35. Blue: 18 ÷ 50 = 0.36, above 0.35. Yellow 0.2 and Purple 0.16 are both below 0.25. Only Red fits both."},
          {"loai":"cot","donVi":{"vi":"lần","en":"times"},"vach":2,"cot":[{"so":14,"nhan":{"vi":"Đỏ","en":"Red"}},{"so":18,"nhan":{"vi":"Xanh","en":"Blue"}},{"so":10,"nhan":{"vi":"Vàng","en":"Yellow"}},{"so":8,"nhan":{"vi":"Tím","en":"Purple"}}],"alt":{"vi":"Biểu đồ cột 50 lần quay: Đỏ 14, Xanh 18, Vàng 10, Tím 8 lần.","en":"Bar chart of 50 spins: Red 14, Blue 18, Yellow 10, Purple 8."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);

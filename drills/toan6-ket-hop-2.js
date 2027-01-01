/* Bộ luyện Toán 6 ghép hai bài, phần 2: 23 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop6-ket-hop.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan6KetHop2Drills = [
    {
      id: "toan6-kh-phan-so-thap-phan", title: {"vi":"Toán 6 · Ghép hai bài: phân số và số thập phân","en":"Maths 6 · Two lessons in one: fractions and decimals"}, goal: GOAL,
      levels: [
        lv("m6-fr-cmp", "Rút gọn và so sánh phân số", "Simplifying and comparing fractions"),
        lv("m6-fr-mixed", "Hỗn số và dấu của phân số", "Mixed numbers and signs of fractions"),
        lv("m6-fr-apply", "Dùng phân số để chia phần và tính giờ", "Fractions for sharing and time"),
        lv("m6-fo-calc", "Cộng, trừ, nhân, chia phân số", "The four operations with fractions"),
        lv("m6-fo-problems", "Hai bài toán về phân số", "The two kinds of fraction problems"),
        lv("m6-de-calc", "So sánh và tính với số thập phân", "Comparing and computing with decimals"),
        lv("m6-de-round", "Làm tròn và ước lượng", "Rounding and estimating")
      ],
      questions: [
        q("m6-fr-cmp-tt5", "m6-fractions", 1,
          {"vi":"Bảng ghi phần bài tập đã làm xong của bốn học sinh trong cùng một bộ đề. Bạn nào đã hoàn thành được nhiều bài tập nhất?","en":"The table lists the share of a worksheet completed by four students. Who has finished the largest share?"},
          {"vi":"Chi","en":"Chi"},
          [{"vi":"An","en":"An","loi":{"vi":"7/10 bằng 70%; hãy đổi cả bốn số về cùng dạng phần trăm hoặc số thập phân rồi so sánh.","en":"7/10 equals 70%; convert all four values to percentages or decimals to compare."}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"65% tương ứng 0,65, nhỏ hơn cả 0,72 lẫn 7/10.","en":"65% is 0.65, which is less than both 0.72 and 7/10."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"0,72 bằng 72%; hãy thử đổi phân số 3/4 ra phần trăm để so với 72%.","en":"0.72 is 72%; convert 3/4 to a percentage and compare with 72%."}}],
          {"vi":"Đổi về phần trăm: An 7/10 = 70%, Bình 65%, Chi 3/4 = 75%, Dũng 0,72 = 72%. Nhiều nhất là Chi (75%).","en":"As percentages: An 70%, Binh 65%, Chi 3/4 = 75%, Dung 72%. Chi finished the most."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Phần làm","en":"Done"}],"hang":[["An","7/10"],[{"vi":"Bình","en":"Binh"},"65%"],["Chi","3/4"],[{"vi":"Dũng","en":"Dung"},{"vi":"0,72","en":"0.72"}]],"alt":{"vi":"Bảng 2 cột 4 hàng: An 7/10, Bình 65%, Chi 3/4, Dũng 0,72.","en":"2-column 4-row table: An 7/10, Binh 65%, Chi 3/4, Dung 0.72."}}),
        q("m6-fr-cmp-tt6", "m6-fractions", 3,
          {"vi":"So sánh −5/8 và −0,6, Huy đổi −5/8 = −0,625 rồi nói −5/8 lớn hơn −0,6 vì 0,625 lớn hơn 0,6. Huy nói đúng hay sai?","en":"Comparing −5/8 and −0.6, Huy converts −5/8 = −0.625 and claims −5/8 is greater than −0.6 because 0.625 is greater than 0.6. Is Huy right or wrong?"},
          {"vi":"Sai, vì hai số âm thì số có phần số lớn hơn lại nhỏ hơn","en":"Wrong, because for two negative numbers, the larger magnitude is smaller"},
          [{"vi":"Đúng, vì 0,625 lớn hơn 0,600 nên −0,625 lớn hơn −0,6","en":"Right, because 0.625 exceeds 0.600 so −0.625 exceeds −0.6","loi":{"vi":"Với hai số âm, số nào có phần số lớn hơn sẽ nằm xa số 0 hơn về bên trái trục số.","en":"For negative numbers, a larger magnitude lies further left on the number line."}},
            {"vi":"Sai, vì −5/8 đổi sang số thập phân phải bằng −0,58","en":"Wrong, because −5/8 as a decimal must equal −0.58","loi":{"vi":"Thử đặt tính chia 5 : 8 hoặc nhân cả tử và mẫu với 125 để đổi 5/8 sang số thập phân.","en":"Divide 5 by 8 or multiply top and bottom by 125 to convert 5/8 to a decimal."}},
            {"vi":"Đúng, vì đổi về cùng dạng số thập phân thì số dài hơn lớn hơn","en":"Right, because as decimals the longer number is greater","loi":{"vi":"Hãy đặt cả hai số lên trục số. Số nào nằm gần số 0 hơn?","en":"Place both numbers on a number line. Which one is nearer to 0?"}}],
          {"vi":"Ta có −5/8 = −0,625 và −0,6 = −0,600. Vì 0,625 lớn hơn 0,600 nên −0,625 nhỏ hơn −0,6. Vậy Huy nói sai.","en":"−5/8 = −0.625 and −0.6 = −0.600. Since 0.625 is greater than 0.600, −0.625 is less than −0.6. Huy is wrong."}),
        q("m6-fr-mixed-tt5", "m6-fractions", 0,
          {"vi":"Trên trục số, điểm A và điểm B biểu diễn độ dài (m) hai sợi dây. Sợi dây A dài hơn sợi dây B bao nhiêu mét (viết dạng số thập phân)?","en":"On the number line, points A and B show the lengths (m) of two ropes. How many metres longer is rope A than rope B (as a decimal)?"},
          {"vi":"1,5 m","en":"1.5 m"},
          [{"vi":"3 m","en":"3 m","loi":{"vi":"3 m là tổng độ dài 2,25 + 0,75 của hai sợi dây, chưa phải phần dài hơn.","en":"3 m is the sum 2.25 + 0.75 of both ropes, not their difference."}},
            {"vi":"1,75 m","en":"1.75 m","loi":{"vi":"Hãy đếm lại xem điểm B nằm ở vạch phần tư thứ mấy kể từ số 0.","en":"Recount which quarter-unit tick point B sits on from 0."}},
            {"vi":"1,25 m","en":"1.25 m","loi":{"vi":"Cách này tính 2 − 0,75 = 1,25 mà quên phần 1/4 sau vạch 2 của điểm A.","en":"This computed 2 − 0.75 = 1.25, leaving out the extra 1/4 past 2 for point A."}}],
          {"vi":"Mỗi đơn vị chia 4 phần, nên A là 2 1/4 = 2,25 m và B là 3/4 = 0,75 m. Sợi A dài hơn sợi B: 2,25 − 0,75 = 1,5 m.","en":"Each unit has 4 parts, so A = 2 1/4 = 2.25 m and B = 3/4 = 0.75 m. Difference: 2.25 − 0.75 = 1.5 m."},
          {"loai":"truc","tu":0,"den":3,"chia":4,"diem":[{"vach":3,"nhan":{"vi":"B","en":"B"}},{"vach":9,"nhan":{"vi":"A","en":"A"}}],"alt":{"vi":"Trục số từ 0 đến 3, mỗi đơn vị chia 4 phần bằng nhau; điểm B ở vạch nhỏ thứ 3 (3/4), điểm A ở vạch nhỏ thứ 9 (2 1/4).","en":"Number line from 0 to 3 split into quarters; point B at tick 3 (3/4), point A at tick 9 (2 1/4)."}}),
        q("m6-fr-mixed-tt6", "m6-fractions", 2,
          {"vi":"Để tính hiệu 2 3/4 − 1 1/2, Linh làm theo sơ đồ ba bước dưới đây. Linh sai ở bước nào?","en":"To compute 2 3/4 − 1 1/2, Linh follows this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử quy đồng phân số 3/2 về mẫu số 4 bằng cách nhân cả tử và mẫu với 2.","en":"Convert 3/2 to fourths by multiplying both numerator and denominator by 2."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử trừ tử cho tử và giữ nguyên mẫu 4 để kiểm tra phép trừ hai phân số cùng mẫu.","en":"Subtract the numerators while keeping denominator 4 to check that subtraction."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Thử ước lượng nhanh: 2 3/4 lớn hơn 1 1/2 nên kết quả cuối cùng phải lớn hơn hay nhỏ hơn 0?","en":"Estimate quickly: since 2 3/4 is greater than 1 1/2, should the final result be positive or negative?"}}],
          {"vi":"Đổi hỗn số 2 3/4 phải lấy (2 · 4 + 3)/4 = 11/4, không phải (2 + 3)/4 = 5/4. Hiệu đúng là 11/4 − 6/4 = 5/4. Bước 1 sai.","en":"Converting 2 3/4 gives (2 · 4 + 3)/4 = 11/4, not 5/4. The true difference is 11/4 − 6/4 = 5/4. Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. 2 3/4=5/4; 1 1/2=3/2","en":"1. 2 3/4=5/4; 1 1/2=3/2"},{"vi":"2. Quy đồng: 5/4 − 6/4","en":"2. Common den: 5/4 − 6/4"},{"vi":"3. Kết quả: −1/4","en":"3. Result: −1/4"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 đổi 2 3/4 = 5/4 và 1 1/2 = 3/2; Bước 2 quy đồng 5/4 − 6/4; Bước 3 kết quả −1/4.","en":"3-step diagram: Step 1 2 3/4 = 5/4 and 1 1/2 = 3/2; Step 2 5/4 − 6/4; Step 3 −1/4."}}),
        q("m6-fr-apply-tt5", "m6-fractions", 2,
          {"vi":"Đồng hồ kim chỉ đúng 2 giờ chiều như hình. Góc nhỏ tạo bởi kim giờ và kim phút lúc này bằng bao nhiêu phần của một vòng tròn 360° (viết phân số tối giản)?","en":"The clock shows 2:00 PM as drawn. What fraction of a full 360° circle is the smaller angle between the hands (in simplest form)?"},
          {"vi":"1/6 vòng tròn","en":"1/6 of a circle"},
          [{"vi":"1/12 vòng tròn","en":"1/12 of a circle","loi":{"vi":"1/12 vòng tròn ứng với 1 khoảng giờ (30°); lúc 2 giờ hai kim cách nhau mấy khoảng giờ?","en":"1/12 of a circle is one hour space (30°); how many spaces apart are the hands at 2:00?"}},
            {"vi":"1/4 vòng tròn","en":"1/4 of a circle","loi":{"vi":"1/4 vòng tròn là góc vuông 90° (như lúc 3 giờ), còn lúc 2 giờ góc giữa hai kim nhỏ hơn.","en":"1/4 of a circle is a 90° right angle (at 3:00), whereas at 2:00 the angle is smaller."}},
            {"vi":"1/3 vòng tròn","en":"1/3 of a circle","loi":{"vi":"Cách này lấy 60 : 180. Một vòng tròn đầy đủ là bao nhiêu độ?","en":"This is 60 : 180. How many degrees are in a full circle?"}}],
          {"vi":"Lúc 2 giờ, hai kim cách nhau 2 khoảng giờ nên tạo góc 2 · 30° = 60°. Tỉ số so với cả vòng tròn là 60/360 = 1/6 vòng tròn.","en":"At 2:00 the hands span 2 spaces, making 2 · 30° = 60°. As a fraction of 360°, 60/360 = 1/6."},
          {"loai":"dong-ho","mat":[{"gio":2,"phut":0,"nhan":{"vi":"2 giờ chiều","en":"2:00 PM"}}],"alt":{"vi":"Mặt đồng hồ kim chỉ đúng 2 giờ chiều: kim phút chỉ số 12, kim giờ chỉ số 2.","en":"Analogue clock showing 2:00 PM: minute hand on 12, hour hand on 2."}}),
        q("m6-fr-apply-tt6", "m6-fractions", 0,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ thời gian tự học trong 120 phút buổi tối của Hoa. Thời gian Hoa học môn Văn bằng bao nhiêu phần của một giờ (viết phân số tối giản)?","en":"The pie chart shows how Hoa splits 120 minutes of evening study. What fraction of one hour does Hoa spend on Literature (in simplest form)?"},
          {"vi":"1/2 giờ","en":"1/2 hour"},
          [{"vi":"1/4 giờ","en":"1/4 hour","loi":{"vi":"25% bằng 1/4 của tổng 120 phút (tức 2 giờ), chứ không phải 1/4 của một giờ.","en":"25% is 1/4 of 120 minutes (2 hours), not 1/4 of one hour."}},
            {"vi":"2/5 giờ","en":"2/5 hour","loi":{"vi":"2/5 giờ là 24 phút (ứng với 20% của 120 phút); hãy xem lại tỉ lệ phần trăm của môn Văn.","en":"2/5 hour is 24 minutes (20% of 120 min); recheck the percentage for Literature."}},
            {"vi":"4/5 giờ","en":"4/5 hour","loi":{"vi":"4/5 giờ là 48 phút, đó là thời gian học môn Toán (40% của 120 phút).","en":"4/5 hour is 48 minutes, which is the time spent on Maths (40% of 120 min)."}}],
          {"vi":"Thời gian học Văn là 25% · 120 = 30 phút. Đổi ra giờ: 30/60 = 1/2 giờ.","en":"Literature takes 25% of 120 = 30 minutes. As a fraction of an hour, 30/60 = 1/2 hour."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Toán","en":"Maths"}},{"so":25,"nhan":{"vi":"Văn","en":"Lit"}},{"so":20,"nhan":{"vi":"Anh","en":"Eng"}},{"so":15,"nhan":{"vi":"Khoa học","en":"Sci"}}],"alt":{"vi":"Biểu đồ hình quạt tròn tỉ lệ tự học: Toán 40%, Văn 25%, Anh 20%, Khoa học 15%.","en":"Pie chart of study time: Maths 40%, Literature 25%, English 20%, Science 15%."}}),
        q("m6-fo-calc-tt5", "m6-fraction-ops", 3,
          {"vi":"Nhà A, trạm B và trường C nằm trên một con đường thẳng, B ở giữa A và C. Sơ đồ ghi độ dài hai chặng. Gọi M là trung điểm đoạn AC. Đoạn AM dài bao nhiêu ki-lô-mét, viết bằng phân số tối giản?","en":"Home A, stop B and school C lie on one straight road, with B between A and C. The diagram gives the two distances. M is the midpoint of AC. How long is AM in kilometres, in simplest form?"},
          {"vi":"19/24 km","en":"19/24 km"},
          [{"vi":"19/12 km","en":"19/12 km","loi":{"vi":"19/12 km là toàn bộ quãng đường AC, chưa chia đôi để tìm đoạn AM đến trung điểm M.","en":"19/12 km is the whole path AC, not yet halved to find AM to midpoint M."}},
            {"vi":"4/5 km","en":"4/5 km","loi":{"vi":"Cách này cộng tử với tử (3 + 5 = 8) và mẫu với mẫu (4 + 6 = 10); cần quy đồng mẫu trước khi cộng.","en":"This added numerators and denominators directly (8/10); find a common denominator first."}},
            {"vi":"19/6 km","en":"19/6 km","loi":{"vi":"Cách này nhân 19/12 với 2 thay vì chia 19/12 cho 2 để tìm nửa quãng đường.","en":"This multiplied 19/12 by 2 instead of dividing 19/12 by 2 for the midpoint."}}],
          {"vi":"Tổng độ dài AC = 3/4 + 5/6 = 9/12 + 10/12 = 19/12 km. Vì M là trung điểm AC nên AM = (19/12) : 2 = 19/24 km.","en":"Total AC = 3/4 + 5/6 = 19/12 km. Since M is the midpoint, AM = (19/12) : 2 = 19/24 km."},
          {"loai":"duong","duong":[{"ten":{"vi":"Nhà A tới C","en":"Home A to C"},"chang":[{"vi":"3/4 km","en":"3/4 km"},{"vi":"5/6 km","en":"5/6 km"}]}],"alt":{"vi":"Đường đi Nhà A đến trường C gồm 2 chặng: chặng đầu 3/4 km, chặng sau 5/6 km.","en":"Route from Home A to School C with 2 legs: 3/4 km and 5/6 km."}}),
        q("m6-fo-calc-tt6", "m6-fraction-ops", 1,
          {"vi":"Để tính tổng 3/5 + 0,25, Minh đổi 3/5 = 0,6 rồi cộng 0,6 + 0,25 = 0,31. Minh tính đúng hay sai?","en":"To evaluate 3/5 + 0.25, Minh converts 3/5 = 0.6 and adds 0.6 + 0.25 = 0.31. Is Minh right or wrong?"},
          {"vi":"Sai, vì 0,6 bằng 0,60 nên 0,60 + 0,25 = 0,85","en":"Wrong, because 0.6 equals 0.60 so 0.60 + 0.25 = 0.85"},
          [{"vi":"Đúng, vì 6 + 25 = 31 nên kết quả là 0,31","en":"Right, because 6 + 25 = 31 so the result is 0.31","loi":{"vi":"Chữ số 6 nằm ở hàng phần mười, không cùng hàng với chữ số 5; hãy đặt thẳng cột dấu phẩy.","en":"The digit 6 is in the tenths place, not hundredths; align the decimal points."}},
            {"vi":"Sai, vì 3/5 đổi ra số thập phân phải bằng 0,35","en":"Wrong, because 3/5 as a decimal must equal 0.35","loi":{"vi":"Thử nhân cả tử và mẫu của 3/5 với 2 xem 3/5 bằng mấy phần mười.","en":"Multiply top and bottom of 3/5 by 2 to see how many tenths it equals."}},
            {"vi":"Đúng, vì tổng hai số bé hơn 1 nên ra 0,31 là hợp lí","en":"Right, because adding two numbers under 1 gives 0.31","loi":{"vi":"Tổng của hai số dương luôn lớn hơn từng số hạng, mà 0,31 lại nhỏ hơn cả 0,6.","en":"The sum of two positive numbers must exceed each addend, yet 0.31 is less than 0.6."}}],
          {"vi":"Đổi 3/5 = 0,6 = 0,60 là đúng, nhưng khi cộng cần viết dấu phẩy thẳng cột: 0,60 + 0,25 = 0,85. Minh cộng lệch hàng nên sai.","en":"3/5 = 0.60 is right, but aligning decimal points gives 0.60 + 0.25 = 0.85. Minh misaligned digits, so he is wrong."}),
        q("m6-fo-problems-tt5", "m6-fraction-ops", 1,
          {"vi":"Biểu đồ tranh ghi số quyển truyện ở ba tủ, mỗi hình ứng với 8 quyển. Học sinh đã mượn 3/8 tổng số truyện. Còn lại bao nhiêu quyển trong ba tủ?","en":"The pictogram shows storybooks on three shelves, 8 books per icon. Students borrowed 3/8 of all books. How many books remain on the shelves?"},
          {"vi":"50 quyển","en":"50 books"},
          [{"vi":"30 quyển","en":"30 books","loi":{"vi":"30 quyển là số truyện đã được mượn (3/8 của 80); đề hỏi số truyện còn lại trong tủ.","en":"30 books is the borrowed share (3/8 of 80); the question asks how many remain."}},
            {"vi":"70 quyển","en":"70 books","loi":{"vi":"Cách này nhầm tổng số hình (10 hình) là số quyển đã mượn rồi lấy 80 − 10 = 70.","en":"This subtracted the 10 icons from 80 instead of finding 3/8 of 80."}},
            {"vi":"56 quyển","en":"56 books","loi":{"vi":"Cách này tính 80 − 3 · 8 = 56 như thể mượn 3 hình, trong khi học sinh mượn 3/8 tổng số truyện.","en":"This subtracted 3 icons (24 books) instead of 3/8 of the total 80 books."}}],
          {"vi":"Tổng số hình là 4 + 3,5 + 2,5 = 10 hình, ứng với 10 · 8 = 80 quyển. Đã mượn 80 · 3/8 = 30 quyển, nên còn lại 80 − 30 = 50 quyển.","en":"Total icons = 4 + 3.5 + 2.5 = 10, so 10 · 8 = 80 books. Borrowed = 30, leaving 80 − 30 = 50 books."},
          {"loai":"tranh","moiHinh":8,"vat":{"vi":"quyển","en":"books"},"hang":[{"soHinh":4,"nhan":{"vi":"Tủ 1","en":"Shelf 1"}},{"soHinh":3.5,"nhan":{"vi":"Tủ 2","en":"Shelf 2"}},{"soHinh":2.5,"nhan":{"vi":"Tủ 3","en":"Shelf 3"}}],"alt":{"vi":"Biểu đồ tranh số quyển truyện, mỗi hình 8 quyển: Tủ 1 có 4 hình, Tủ 2 có 3,5 hình, Tủ 3 có 2,5 hình.","en":"Pictogram of books, 8 per icon: Shelf 1 has 4 icons, Shelf 2 has 3.5 icons, Shelf 3 has 2.5 icons."}}),
        q("m6-fo-problems-tt6", "m6-fraction-ops", 3,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ bốn loại cây ăn quả trong vườn. Biết 3/5 số cây Xoài là 42 cây. Cả khu vườn có tất cả bao nhiêu cây?","en":"The pie chart shows the shares of four fruit trees in an orchard. Given that 3/5 of the Mango trees is 42 trees, how many trees are in the whole orchard?"},
          {"vi":"200 cây","en":"200 trees"},
          [{"vi":"70 cây","en":"70 trees","loi":{"vi":"70 cây mới là tổng số cây Xoài (chiếm 35% cả vườn), chưa tìm tổng số cây cả khu vườn.","en":"70 trees is only the Mango count (35% of the orchard), not the whole orchard."}},
            {"vi":"120 cây","en":"120 trees","loi":{"vi":"Cách này tính 42 : 35% = 120, nhưng 42 cây chỉ là 3/5 số cây Xoài chứ không phải toàn bộ cây Xoài.","en":"This computed 42 : 35%, yet 42 is only 3/5 of the Mango trees, not all of them."}},
            {"vi":"245 cây","en":"245 trees","loi":{"vi":"Cách này tính nhầm 70 · 3,5 = 245; biết 35% của tổng là 70 thì cần chia 70 cho 35/100.","en":"This multiplied 70 · 3.5 instead of dividing 70 by 35/100."}}],
          {"vi":"Số cây Xoài là 42 : (3/5) = 70 cây. Vì cây Xoài chiếm 35% cả vườn nên tổng số cây là 70 : (35/100) = 200 cây.","en":"Mango trees = 42 : (3/5) = 70. Since Mango is 35% of the orchard, total trees = 70 : (35/100) = 200."},
          {"loai":"quat","phan":[{"so":35,"nhan":{"vi":"Xoài","en":"Mango"}},{"so":25,"nhan":{"vi":"Cam","en":"Orange"}},{"so":25,"nhan":{"vi":"Ổi","en":"Guava"}},{"so":15,"nhan":{"vi":"Nhãn","en":"Longan"}}],"alt":{"vi":"Biểu đồ hình quạt tròn tỉ lệ cây ăn quả: Xoài 35%, Cam 25%, Ổi 25%, Nhãn 15%.","en":"Pie chart of orchard trees: Mango 35%, Orange 25%, Guava 25%, Longan 15%."}}),
        q("m6-de-calc-tt5", "m6-decimals", 0,
          {"vi":"Một thanh đồng đặt dọc theo chiếc thước như hình. Người thợ cưa đôi thanh đồng tại đúng trung điểm của nó. Mỗi nửa thanh đồng dài bao nhiêu xăng-ti-mét?","en":"A copper bar lies along a ruler as shown. A worker cuts it in half at its exact midpoint. How many centimetres long is each half?"},
          {"vi":"3,6 cm","en":"3.6 cm"},
          [{"vi":"7,2 cm","en":"7.2 cm","loi":{"vi":"7,2 cm là chiều dài toàn bộ thanh đồng, chưa chia đôi tại trung điểm.","en":"7.2 cm is the full length of the bar, not yet halved at the midpoint."}},
            {"vi":"4,35 cm","en":"4.35 cm","loi":{"vi":"Cách này lấy vạch cuối 8,7 chia 2 mà quên trừ vạch bắt đầu 1,5 cm.","en":"This divided the end mark 8.7 by 2 without subtracting the start mark 1.5 cm."}},
            {"vi":"5,1 cm","en":"5.1 cm","loi":{"vi":"5,1 cm là vị trí vạch trung điểm trên thước (1,5 + 3,6), không phải độ dài mỗi nửa.","en":"5.1 cm is the midpoint mark on the ruler, not the length of each half."}}],
          {"vi":"Thanh đồng nằm từ vạch 1,5 cm đến 8,7 cm nên dài 8,7 − 1,5 = 7,2 cm. Cưa tại trung điểm thì mỗi nửa dài 7,2 : 2 = 3,6 cm.","en":"The bar runs from 1.5 cm to 8.7 cm, so its length is 8.7 − 1.5 = 7.2 cm. Each half is 7.2 : 2 = 3.6 cm."},
          {"loai":"thuoc","dai":10,"tu":1.5,"den":8.7,"nhan":{"vi":"Thanh đồng","en":"Copper bar"},"alt":{"vi":"Thước dài 10 cm, thanh đồng đặt từ vạch 1,5 cm đến vạch 8,7 cm.","en":"10 cm ruler with a copper bar from 1.5 cm to 8.7 cm."}}),
        q("m6-de-calc-tt6", "m6-decimals", 2,
          {"vi":"Một tấm bảng chữ nhật dài 2,5 m, rộng 1,2 m, cần 0,4 lít sơn mỗi m², giá 50 000 đồng một lít. Tính tiền sơn, Hà làm theo sơ đồ ba bước. Hà sai ở bước nào?","en":"A rectangular board is 2.5 m by 1.2 m, needs 0.4 L of paint per m², and paint costs 50 000 dong per litre. To find the paint cost, Ha uses this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử đặt tính nhân 25 · 12 rồi tách hai chữ số sau dấu phẩy để kiểm tra diện tích.","en":"Multiply 25 · 12 and place two decimal digits to verify the area."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử nhân 12 với 50 nghìn đồng trên giấy để kiểm tra phép tính thành tiền ở bước này.","en":"Multiply 12 by 50 thousand dong on paper to verify the multiplication in that step."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy ước lượng nhanh: 3 m² mà mỗi m² dùng chưa tới nửa lít sơn thì tổng tiền khoảng bao nhiêu?","en":"Estimate quickly: if 3 m² each uses under half a litre, roughly how much should the paint cost?"}}],
          {"vi":"Diện tích 2,5 · 1,2 = 3 m² đúng. Lượng sơn phải là 3 · 0,4 = 1,2 lít (không phải 12 lít), nên tiền sơn là 60 000 đồng. Bước 2 sai.","en":"Area 2.5 · 1.2 = 3 m² is right. Paint needed is 3 · 0.4 = 1.2 L (not 12 L), costing 60 000 dong. Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. S = 2,5·1,2 = 3 m²","en":"1. A = 2.5·1.2 = 3 m²"},{"vi":"2. Sơn: 3 · 0,4 = 12 lít","en":"2. Paint: 3 · 0.4 = 12 L"},{"vi":"3. 12 · 50 000 = 600 000 (đ)","en":"3. 12 · 50 000 = 600 000 (VND)"}],"alt":{"vi":"Sơ đồ ba bước nối bằng mũi tên: Bước 1 diện tích 2,5 · 1,2 = 3 m². Bước 2 sơn 3 · 0,4 = 12 lít. Bước 3 tiền 12 · 50 000 = 600 000 đồng.","en":"Three-step arrow diagram: Step 1 area 2.5 · 1.2 = 3 m². Step 2 paint 3 · 0.4 = 12 L. Step 3 cost 12 · 50 000 = 600 000 dong."}}),
        q("m6-de-round-tt5", "m6-decimals", 2,
          {"vi":"Một mảnh sân hình bình hành có cạnh đáy 7,8 m và chiều cao ứng với đáy đó là 4,2 m. Diện tích mảnh sân làm tròn đến hàng đơn vị là bao nhiêu mét vuông?","en":"A parallelogram yard has base 7.8 m and corresponding height 4.2 m. What is its area rounded to the nearest whole square metre?"},
          {"vi":"33 m²","en":"33 m²"},
          [{"vi":"32 m²","en":"32 m²","loi":{"vi":"Hãy nhân ra số đầy đủ rồi nhìn chữ số hàng phần mười: từ 5 trở lên thì làm gì?","en":"Work out the exact product, then look at the tenths digit. What do you do when it is 5 or more?"}},
            {"vi":"24 m²","en":"24 m²","loi":{"vi":"24 là kết quả của 2 · (7,8 + 4,2); diện tích hình bình hành bằng cạnh đáy nhân chiều cao.","en":"24 comes from 2 · (7.8 + 4.2); parallelogram area is base times height."}},
            {"vi":"16 m²","en":"16 m²","loi":{"vi":"Cách này chia đôi diện tích hình bình hành như hình tam giác; hình bình hành không chia 2.","en":"This divided by 2 as for a triangle; parallelogram area does not divide by 2."}}],
          {"vi":"Diện tích mảnh sân là 7,8 · 4,2 = 32,76 m². Vì chữ số hàng phần mười là 7 nên làm tròn đến hàng đơn vị được 33 m².","en":"Area = 7.8 · 4.2 = 32.76 m². With 7 in the tenths place, rounding to the nearest whole number gives 33 m²."}),
        q("m6-de-round-tt6", "m6-decimals", 0,
          {"vi":"Bốn gói gạo đều nặng chưa tới 5 kg. Bảng ghi cân nặng của chúng, trong đó có một số viết nhầm dấu phẩy. Trong ba số viết đúng, có bao nhiêu số làm tròn đến hàng phần mười thì được 4,6?","en":"Four bags of rice each weigh less than 5 kg. The table gives their masses, but one number has its decimal point in the wrong place. Of the three correct numbers, how many round to 4.6 to the nearest tenth?"},
          {"vi":"2 số","en":"2 numbers"},
          [{"vi":"3 số","en":"3 numbers","loi":{"vi":"Đề nói mỗi gói nặng chưa tới 5 kg. Hãy tìm số không khớp rồi bỏ ra trước khi đếm.","en":"Each bag weighs less than 5 kg. Find the number that does not fit and leave it out before counting."}},
            {"vi":"1 số","en":"1 number","loi":{"vi":"Hãy xét lại từng số: chữ số hàng phần trăm từ 5 trở lên thì hàng phần mười thay đổi thế nào?","en":"Check each number again. When the hundredths digit is 5 or more, what happens to the tenths digit?"}},
            {"vi":"4 số","en":"4 numbers","loi":{"vi":"Hãy làm tròn riêng từng số, và nhớ có một số viết nhầm phải bỏ ra.","en":"Round each number separately, and remember to leave out the one written wrongly."}}],
          {"vi":"Gói C ghi 46,0 kg là vô lí vì các gói nặng chưa tới 5 kg. Làm tròn: 4,64 ≈ 4,6; 4,58 ≈ 4,6; 4,52 ≈ 4,5. Vậy có 2 số.","en":"Bag C cannot be 46.0 kg because every bag is under 5 kg. Rounding: 4.64 ≈ 4.6; 4.58 ≈ 4.6; 4.52 ≈ 4.5. So there are 2 numbers."},
          {"loai":"bang","cot":[{"vi":"Gói","en":"Bag"},{"vi":"Nặng kg","en":"Weight kg"}],"hang":[[{"vi":"Gói A","en":"Bag A"},{"vi":"4,64","en":"4.64"}],[{"vi":"Gói B","en":"Bag B"},{"vi":"4,58","en":"4.58"}],[{"vi":"Gói C","en":"Bag C"},{"vi":"46,0","en":"46.0"}],[{"vi":"Gói D","en":"Bag D"},{"vi":"4,52","en":"4.52"}]],"alt":{"vi":"Bảng cân nặng: Gói A 4,64 kg; Gói B 4,58 kg; Gói C 46,0 kg; Gói D 4,52 kg.","en":"Table of masses: Bag A 4.64 kg; Bag B 4.58 kg; Bag C 46.0 kg; Bag D 4.52 kg."}})
      ]
    },
    {
      id: "toan6-kh-phan-tram-du-lieu", title: {"vi":"Toán 6 · Ghép hai bài: phần trăm, dữ liệu và xác suất","en":"Maths 6 · Two lessons in one: percentages, data and probability"}, goal: GOAL,
      levels: [
        lv("m6-pc-def", "Tỉ số, tỉ số phần trăm và cách đổi", "Ratios, percentages and converting"),
        lv("m6-pc-calc", "Tìm phần trăm của một số, tìm cả số", "Finding a percentage or the whole"),
        lv("m6-pc-apply", "Phần trăm khi mua bán", "Percentages when shopping"),
        lv("m6-da-collect", "Thu thập và kiểm tra dữ liệu", "Collecting and checking data"),
        lv("m6-da-charts", "Đọc biểu đồ tranh, cột và cột kép", "Reading pictographs and bar charts"),
        lv("m6-ch-outcomes", "Kết quả có thể và sự kiện", "Possible outcomes and events"),
        lv("m6-ch-experimental", "Tính xác suất thực nghiệm", "Finding experimental probability")
      ],
      questions: [
        q("m6-pc-def-tt5", "m6-percent", 3,
          {"vi":"Biểu đồ cột ghi số học sinh khối 6 đăng kí bốn câu lạc bộ (mỗi bạn chọn đúng một môn). Số bạn chọn Cờ vua chiếm bao nhiêu phần trăm tổng số học sinh?","en":"The bar chart shows Grade 6 sign-ups for four clubs (each student picks one). What percent of all students chose Chess?"},
          {"vi":"30%","en":"30%"},
          [{"vi":"60%","en":"60%","loi":{"vi":"60 là số bạn chọn Cờ vua, chưa chia cho tổng số học sinh rồi nhân 100%.","en":"60 is the number of Chess students, not yet divided by the total times 100%."}},
            {"vi":"25%","en":"25%","loi":{"vi":"25% ứng với 50/200 bạn (cột Vẽ hoặc Bơi); hãy đọc lại chiều cao cột Cờ vua.","en":"25% corresponds to 50/200 students (Art or Swim); recheck the Chess bar."}},
            {"vi":"20%","en":"20%","loi":{"vi":"20% là tỉ số phần trăm của cột Nhạc (40/200), không phải cột Cờ vua.","en":"20% is the percentage for Music (40/200), not Chess."}}],
          {"vi":"Tổng số học sinh là 40 + 50 + 60 + 50 = 200 bạn. Cờ vua có 60 bạn, chiếm 60/200 · 100% = 30%.","en":"Total students = 40 + 50 + 60 + 50 = 200. Chess has 60 students, so 60/200 · 100% = 30%."},
          {"loai":"cot","donVi":{"vi":"bạn","en":"students"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Nhạc","en":"Music"}},{"so":50,"nhan":{"vi":"Vẽ","en":"Art"}},{"so":60,"nhan":{"vi":"Cờ vua","en":"Chess"}},{"so":50,"nhan":{"vi":"Bơi","en":"Swim"}}],"alt":{"vi":"Biểu đồ cột số bạn đăng kí, mỗi vạch 10: Nhạc 40, Vẽ 50, Cờ vua 60, Bơi 50.","en":"Bar chart of sign-ups, 10 per tick: Music 40, Art 50, Chess 60, Swim 50."}}),
        q("m6-pc-def-tt6", "m6-percent", 1,
          {"vi":"Lan quay vòng quay 40 lần và ghi kết quả vào bảng. Xác suất thực nghiệm mũi tên chỉ vào màu Đỏ viết dưới dạng tỉ số phần trăm là bao nhiêu?","en":"Lan spins a wheel 40 times and records the counts. What is the experimental probability of landing on Red written as a percent?"},
          {"vi":"35%","en":"35%"},
          [{"vi":"14%","en":"14%","loi":{"vi":"14 là số lần ra màu Đỏ trong 40 lần quay, không phải trong 100 lần quay.","en":"14 is the count out of 40 spins, not out of 100 spins."}},
            {"vi":"25%","en":"25%","loi":{"vi":"25% ứng với 10/40 (màu Xanh) hoặc giả định 4 màu đều nhau, chưa tính theo số lần ra màu Đỏ.","en":"25% matches 10/40 (Blue) or equal chances, not the observed Red count."}},
            {"vi":"65%","en":"65%","loi":{"vi":"65% là tỉ lệ không ra màu Đỏ (26/40), còn đề hỏi xác suất chỉ vào màu Đỏ.","en":"65% is the rate of not landing on Red (26/40), not landing on Red."}}],
          {"vi":"Xác suất thực nghiệm ra màu Đỏ là 14 : 40 = 0,35. Đổi sang phần trăm: 0,35 · 100% = 35%.","en":"Experimental probability for Red is 14 : 40 = 0.35, which equals 35%."},
          {"loai":"bang","cot":[{"vi":"Màu","en":"Colour"},{"vi":"Số lần","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},"14"],[{"vi":"Xanh","en":"Blue"},"10"],[{"vi":"Vàng","en":"Yellow"},"9"],[{"vi":"Tím","en":"Purple"},"7"]],"alt":{"vi":"Bảng 2 cột 4 hàng số lần quay trong 40 lần: Đỏ 14, Xanh 10, Vàng 9, Tím 7.","en":"2-column 4-row table of 40 spins: Red 14, Blue 10, Yellow 9, Purple 7."}}),
        q("m6-pc-calc-tt5", "m6-percent", 1,
          {"vi":"Một đôi giày thể thao có giá niêm yết 345 000 đồng, được giảm 15%. Số tiền được giảm, làm tròn đến hàng nghìn đồng, là bao nhiêu?","en":"A pair of trainers listed at 345 000 dong is discounted by 15%. What is the discount amount rounded to the nearest thousand dong?"},
          {"vi":"52 000 đồng","en":"52 000 dong"},
          [{"vi":"51 000 đồng","en":"51 000 dong","loi":{"vi":"Hãy tính số tiền giảm trước khi làm tròn, rồi nhìn chữ số hàng trăm: từ 5 trở lên thì làm gì?","en":"Find the exact discount first, then look at the hundreds digit. What do you do when it is 5 or more?"}},
            {"vi":"293 000 đồng","en":"293 000 dong","loi":{"vi":"293 000 đồng là giá phải trả sau khi giảm (đã làm tròn), còn đề chỉ hỏi số tiền được giảm.","en":"293 000 dong is the rounded sale price, whereas the question asks only for the discount."}},
            {"vi":"50 000 đồng","en":"50 000 dong","loi":{"vi":"Số này làm tròn đến hàng chục nghìn. Hãy đọc lại đề xem cần làm tròn đến hàng nào.","en":"This is rounded to the nearest ten thousand. Which place does the question ask for?"}}],
          {"vi":"Số tiền được giảm là 345 000 · 15/100 = 51 750 đồng. Chữ số hàng trăm là 7 nên làm tròn đến hàng nghìn được 52 000 đồng.","en":"Discount = 345 000 · 15/100 = 51 750 dong. Rounding to the nearest thousand gives 52 000 dong."}),
        q("m6-pc-calc-tt6", "m6-percent", 3,
          {"vi":"Cửa hàng có 240 quyển sách. Sáng bán 25% tổng số sách, chiều bán 1/3 số sách còn lại. Tìm số sách còn cuối ngày, Nam làm theo sơ đồ ba bước. Nam sai ở bước nào?","en":"A shop has 240 books. Morning sales take 25% of all books; afternoon sales take 1/3 of the remaining books. To find books left, Nam uses this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử đổi 25% thành phân số 1/4 rồi tính 240 : 4 để tự kiểm tra lượng bán buổi sáng.","en":"Convert 25% to 1/4 and compute 240 : 4 to verify the morning sales."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử cộng ba số 60, 80 và 100 lại để kiểm tra phép trừ hai lần ở bước này.","en":"Add 60, 80, and 100 together to check the subtraction in that step."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đọc kĩ lại đề xem từng lần bán được tính theo tổng ban đầu hay theo số còn lại rồi tự tính lại.","en":"Reread whether each sale is taken from the original total or the remainder, then recompute all steps."}}],
          {"vi":"Sau buổi sáng còn 240 − 60 = 180 quyển. Buổi chiều bán 1/3 số còn lại là 180 · 1/3 = 60 quyển, không phải 240 · 1/3. Bước 2 sai.","en":"After morning, 240 − 60 = 180 books remain. Afternoon sales are 180 · 1/3 = 60, not 240 · 1/3. Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Sáng: 240 · 25% = 60","en":"1. AM: 240 · 25% = 60"},{"vi":"2. Chiều: 240 · 1/3 = 80","en":"2. PM: 240 · 1/3 = 80"},{"vi":"3. Còn lại: 240−60−80 = 100","en":"3. Left: 240−60−80 = 100"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Sáng 240 · 25% = 60; Bước 2 Chiều 240 · 1/3 = 80; Bước 3 Còn lại 240−60−80 = 100.","en":"3-step diagram: Step 1 AM 240 · 25% = 60; Step 2 PM 240 · 1/3 = 80; Step 3 Left 240−60−80 = 100."}}),
        q("m6-pc-apply-tt5", "m6-percent", 0,
          {"vi":"Một mảnh sân hình chữ nhật dài 15 m, rộng 6 m. Người ta dành 40% diện tích để trồng hoa, phần còn lại lát gạch. Diện tích lát gạch là bao nhiêu?","en":"A rectangular yard is 15 m long and 6 m wide. 40% of its area is for flowers and the rest is paved. What area is paved?"},
          {"vi":"54 m²","en":"54 m²"},
          [{"vi":"36 m²","en":"36 m²","loi":{"vi":"Số này là phần trồng hoa. Đề hỏi phần nào?","en":"This is the flower area. Which part does the question ask for?"}},
            {"vi":"50 m²","en":"50 m²","loi":{"vi":"Cách này lấy 90 − 40. Số 40 trong đề là mét vuông hay phần trăm?","en":"This is 90 − 40. Is the 40 in the question square metres or a percentage?"}},
            {"vi":"25,2 m²","en":"25.2 m²","loi":{"vi":"Cách này lấy 60% của 42, mà 42 m là chu vi. Lát gạch thì cần tính chu vi hay diện tích?","en":"This is 60% of 42, but 42 m is the perimeter. Does paving need the perimeter or the area?"}}],
          {"vi":"Diện tích sân là 15 · 6 = 90 m². Phần lát gạch chiếm 100% − 40% = 60%, tức là 90 · 60 : 100 = 54 m².","en":"The yard has an area of 15 · 6 = 90 m². The paved part is 100% − 40% = 60%, which is 90 · 60 : 100 = 54 m²."}),
        q("m6-pc-apply-tt6", "m6-percent", 2,
          {"vi":"Pin điện thoại đang còn 40%. Cứ mỗi giờ xem phim, điện thoại dùng hết 1/10 lượng pin đầy. Sau bao nhiêu giờ xem phim thì pin còn 15%?","en":"A phone battery is at 40%. Each hour of watching films uses 1/10 of a full battery. After how many hours of films is the battery at 15%?"},
          {"vi":"2,5 giờ","en":"2.5 hours"},
          [{"vi":"4 giờ","en":"4 hours","loi":{"vi":"Cách này tính tới lúc hết sạch pin. Đề hỏi lúc pin còn bao nhiêu?","en":"This is the time until the battery is empty. What level does the question ask about?"}},
            {"vi":"1,5 giờ","en":"1.5 hours","loi":{"vi":"Cách này lấy 15 : 10. Số 15% là phần đã dùng hay phần còn lại?","en":"This is 15 : 10. Is 15% the part used or the part left?"}},
            {"vi":"5,5 giờ","en":"5.5 hours","loi":{"vi":"Cách này cộng 40 với 15. Pin tăng lên hay giảm đi khi xem phim?","en":"This adds 40 and 15. Does the battery go up or down while watching?"}}],
          {"vi":"1/10 pin đầy là 10%. Pin giảm từ 40% xuống 15% là 25%. Thời gian là 25 : 10 = 2,5 giờ.","en":"1/10 of a full battery is 10%. Going from 40% down to 15% uses 25%. The time is 25 : 10 = 2.5 hours."}),
        q("m6-da-collect-tt5", "m6-data", 2,
          {"vi":"Lớp 6A có 40 học sinh, mỗi bạn chọn đúng một môn thể thao vào bảng thống kê. Số bạn chọn môn Bơi chiếm bao nhiêu phần trăm cả lớp?","en":"Class 6A has 40 students, each picking one sport in the table. What percent of the class chose Swimming?"},
          {"vi":"20%","en":"20%"},
          [{"vi":"8%","en":"8%","loi":{"vi":"8 là số bạn chọn môn Bơi trong 40 bạn, chưa chia cho 40 rồi nhân 100%.","en":"8 is the count of swimmers out of 40, not yet divided by 40 times 100%."}},
            {"vi":"80%","en":"80%","loi":{"vi":"80% là tỉ lệ của ba môn đã ghi số (32/40), chưa lấy phần còn lại của môn Bơi.","en":"80% is the combined share of the other three sports (32/40), not Swimming."}},
            {"vi":"25%","en":"25%","loi":{"vi":"25% ứng với 10/40 (môn Cầu lông); hãy trừ tổng ba môn đã biết khỏi 40 để tìm đúng số bạn Bơi.","en":"25% matches Badminton (10/40); subtract the three known counts from 40 to find Swimming."}}],
          {"vi":"Số bạn chọn Bơi là 40 − (16 + 10 + 6) = 8 bạn. Tỉ số phần trăm của môn Bơi là 8/40 · 100% = 20%.","en":"Swimmers = 40 − (16 + 10 + 6) = 8 students. Percentage = 8/40 · 100% = 20%."},
          {"loai":"bang","cot":[{"vi":"Môn","en":"Sport"},{"vi":"Số bạn","en":"Count"}],"hang":[[{"vi":"Bóng đá","en":"Football"},"16"],[{"vi":"Cầu lông","en":"Badminton"},"10"],[{"vi":"Bơi","en":"Swimming"},"?"],[{"vi":"Cờ vua","en":"Chess"},"6"]],"alt":{"vi":"Bảng 2 cột 4 hàng môn thể thao của 40 bạn: Bóng đá 16, Cầu lông 10, Bơi dấu hỏi, Cờ vua 6.","en":"2-column 4-row table for 40 students: Football 16, Badminton 10, Swimming ?, Chess 6."}}),
        q("m6-da-collect-tt6", "m6-data", 0,
          {"vi":"Trong hộp có 3 bi đỏ, 2 bi xanh và 1 bi vàng. Sau 10 lần rút bi (có trả lại) không gặp bi vàng, Chi ghi 0 vào bảng thống kê rồi kết luận sự kiện lấy được bi vàng không thể xảy ra. Chi nói đúng hay sai?","en":"A box holds 3 red, 2 blue, and 1 yellow marble. After 10 draws with replacement yield no yellow, Chi records 0 in the table and claims drawing yellow is impossible. Is Chi right or wrong?"},
          {"vi":"Sai, vì ghi 0 lần là hợp lí nhưng bi vàng vẫn có trong hộp","en":"Wrong, because recording 0 is valid yet yellow is still in the box"},
          [{"vi":"Đúng, vì bảng thống kê ghi 0 lần nghĩa là không thể xảy ra","en":"Right, because a 0 in the table means the event is impossible","loi":{"vi":"Số 0 chỉ cho biết kết quả chưa xuất hiện trong 10 lượt đã thử, không có nghĩa hộp không có bi vàng.","en":"0 only shows yellow did not appear in those 10 trials, not that it is absent from the box."}},
            {"vi":"Sai, vì bảng thống kê không được phép ghi số 0 cho một mục","en":"Wrong, because a statistical table cannot contain 0 for an item","loi":{"vi":"Số lần đếm bằng 0 hoàn toàn hợp lí trong bảng thống kê; chỗ sai nằm ở kết luận về kết quả có thể.","en":"A count of 0 is completely valid in a table; the mistake is the conclusion about possible outcomes."}},
            {"vi":"Đúng, vì đã rút đủ 10 lần nên chắc chắn không gặp được bi vàng","en":"Right, because 10 draws are enough to prove yellow cannot appear","loi":{"vi":"Các kết quả có thể phụ thuộc vào vật thật sự có trong hộp, không phụ thuộc 10 lần thử đầu.","en":"Possible outcomes depend on what is inside the box, not on the first 10 trials."}}],
          {"vi":"Ghi 0 lần vào bảng cho 10 lượt thử là hợp lí, nhưng trong hộp vẫn có 1 bi vàng nên lấy được bi vàng vẫn là kết quả có thể xảy ra. Chi sai.","en":"Recording 0 for 10 trials is valid, yet the box still has a yellow marble, so drawing yellow remains possible. Chi is wrong."}),
        q("m6-da-charts-tt5", "m6-data", 3,
          {"vi":"Biểu đồ cột ghi kết quả 50 lần gieo một con xúc xắc theo ba nhóm số chấm. Xác suất thực nghiệm của sự kiện số chấm lớn hơn 2 là bao nhiêu?","en":"The bar chart shows 50 die rolls grouped into three ranges. What is the experimental probability of rolling a number greater than 2?"},
          {"vi":"0,7","en":"0.7"},
          [{"vi":"0,3","en":"0.3","loi":{"vi":"0,3 là xác suất của nhóm 1–2 chấm (15/50); số chấm lớn hơn 2 gồm cả hai nhóm còn lại.","en":"0.3 is for 1–2 dots (15/50); greater than 2 includes both remaining groups."}},
            {"vi":"0,4","en":"0.4","loi":{"vi":"0,4 mới tính riêng nhóm 3–4 chấm (20/50), chưa cộng thêm nhóm 5–6 chấm.","en":"0.4 counts only the 3–4 group (20/50), leaving out the 5–6 group."}},
            {"vi":"0,35","en":"0.35","loi":{"vi":"Cách này chia 35 lần cho 100 thay vì chia cho tổng số 50 lần gieo.","en":"This divided 35 by 100 instead of the total 50 rolls."}}],
          {"vi":"Số lần ra mặt lớn hơn 2 là 20 + 15 = 35 lần trong tổng 50 lần gieo. Xác suất thực nghiệm là 35 : 50 = 0,7.","en":"Rolls greater than 2 total 20 + 15 = 35 out of 50. Experimental probability = 35 : 50 = 0.7."},
          {"loai":"cot","donVi":{"vi":"lần","en":"rolls"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"1–2 chấm","en":"1–2 dots"}},{"so":20,"nhan":{"vi":"3–4 chấm","en":"3–4 dots"}},{"so":15,"nhan":{"vi":"5–6 chấm","en":"5–6 dots"}}],"alt":{"vi":"Biểu đồ cột 50 lần gieo xúc xắc, mỗi vạch 5: nhóm 1–2 chấm 15 lần, 3–4 chấm 20 lần, 5–6 chấm 15 lần.","en":"Bar chart of 50 rolls, 5 per tick: 1–2 dots 15, 3–4 dots 20, 5–6 dots 15."}}),
        q("m6-da-charts-tt6", "m6-data", 1,
          {"vi":"Biểu đồ tranh ghi số cây bốn tổ đã trồng, mỗi hình ứng với 4 cây. Kế hoạch là cả bốn tổ trồng 40 cây. Các bạn đã trồng vượt kế hoạch bao nhiêu phần trăm?","en":"The picture graph shows the trees planted by four teams, with 4 trees per symbol. The plan was 40 trees in all. By what percentage did the teams beat the plan?"},
          {"vi":"25%","en":"25%"},
          [{"vi":"125%","en":"125%","loi":{"vi":"Số này so tất cả cây đã trồng với kế hoạch. Đề hỏi riêng phần nào?","en":"This compares all the trees planted with the plan. Which part does the question ask about?"}},
            {"vi":"20%","en":"20%","loi":{"vi":"Cách này chia phần vượt cho số cây đã trồng. Đề so với số nào?","en":"This divides the extra trees by the trees planted. Which number is it compared with?"}},
            {"vi":"10%","en":"10%","loi":{"vi":"Số 10 ở đây là số cây hay số phần trăm?","en":"Is the 10 here a number of trees or a percentage?"}}],
          {"vi":"Có 3 + 2,5 + 4 + 3 = 12,5 hình, tức là 12,5 · 4 = 50 cây. Vượt 50 − 40 = 10 cây. So với kế hoạch: 10 : 40 = 25%.","en":"There are 3 + 2.5 + 4 + 3 = 12.5 symbols, so 12.5 · 4 = 50 trees. That is 50 − 40 = 10 extra. Compared with the plan: 10 : 40 = 25%."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"cây","en":"trees"},"hang":[{"soHinh":3,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":2.5,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":4,"nhan":{"vi":"Tổ 3","en":"Team 3"}},{"soHinh":3,"nhan":{"vi":"Tổ 4","en":"Team 4"}}],"alt":{"vi":"Biểu đồ tranh số cây, mỗi hình 4 cây: Tổ 1 có 3 hình, Tổ 2 có 2,5 hình, Tổ 3 có 4 hình, Tổ 4 có 3 hình.","en":"Pictogram of trees, 4 per icon: Team 1 has 3, Team 2 has 2.5, Team 3 has 4, Team 4 has 3."}}),
        q("m6-ch-outcomes-tt5", "m6-chance", 1,
          {"vi":"Trong hộp có năm tấm thẻ ghi phân số như bảng. Rút ngẫu nhiên một thẻ, có bao nhiêu kết quả làm xảy ra sự kiện phân số trên thẻ lớn hơn 1/2?","en":"A box holds five fraction cards as listed. Drawing one card at random, how many outcomes make the event 'fraction is greater than 1/2' occur?"},
          {"vi":"3 kết quả","en":"3 outcomes"},
          [{"vi":"2 kết quả","en":"2 outcomes","loi":{"vi":"2 kết quả là số thẻ nhỏ hơn 1/2 (2/5 và 1/3); hãy so từng phân số với 1/2 lại lần nữa.","en":"2 outcomes are less than 1/2 (2/5 and 1/3); compare all five fractions with 1/2 again."}},
            {"vi":"4 kết quả","en":"4 outcomes","loi":{"vi":"Hãy so sánh 2/5 với 1/2 (quy đồng thành 4/10 và 5/10) xem 2/5 có lớn hơn 1/2 không.","en":"Compare 2/5 and 1/2 (4/10 vs 5/10) to check if 2/5 exceeds 1/2."}},
            {"vi":"5 kết quả","en":"5 outcomes","loi":{"vi":"5 là tổng số kết quả có thể của cả hộp, không phải số kết quả lớn hơn 1/2.","en":"5 is the total number of possible outcomes, not those greater than 1/2."}}],
          {"vi":"So với 1/2: 3/4, 5/8 và 7/10 đều lớn hơn 1/2; còn 2/5 và 1/3 nhỏ hơn 1/2. Vậy có 3 kết quả làm sự kiện xảy ra.","en":"Comparing to 1/2: 3/4, 5/8, and 7/10 are greater than 1/2, while 2/5 and 1/3 are less. So 3 outcomes occur."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phân số","en":"Fraction"}],"hang":[[{"vi":"Thẻ 1","en":"Card 1"},"3/4"],[{"vi":"Thẻ 2","en":"Card 2"},"2/5"],[{"vi":"Thẻ 3","en":"Card 3"},"5/8"],[{"vi":"Thẻ 4","en":"Card 4"},"1/3"],[{"vi":"Thẻ 5","en":"Card 5"},"7/10"]],"alt":{"vi":"Bảng 2 cột 5 hàng: Thẻ 1 là 3/4, Thẻ 2 là 2/5, Thẻ 3 là 5/8, Thẻ 4 là 1/3, Thẻ 5 là 7/10.","en":"2-column 5-row table: Card 1 3/4, Card 2 2/5, Card 3 5/8, Card 4 1/3, Card 5 7/10."}}),
        q("m6-ch-outcomes-tt6", "m6-chance", 3,
          {"vi":"Trong hộp có bốn tấm thẻ vẽ bốn hình: hình vuông, hình thoi, hình bình hành và hình thang cân. Rút ngẫu nhiên một thẻ, có bao nhiêu kết quả làm xảy ra sự kiện hình có ít nhất 2 trục đối xứng?","en":"A box holds four cards showing a square, a rhombus, a parallelogram, and an isosceles trapezium. Drawing one card, how many outcomes show a shape with at least 2 axes of symmetry?"},
          {"vi":"2 kết quả","en":"2 outcomes"},
          [{"vi":"3 kết quả","en":"3 outcomes","loi":{"vi":"Hình thang cân chỉ có 1 trục đối xứng dọc, chưa đạt mức ít nhất 2 trục.","en":"An isosceles trapezium has only 1 axis of symmetry, not at least 2."}},
            {"vi":"1 kết quả","en":"1 outcome","loi":{"vi":"Ngoài hình vuông (4 trục), hãy kiểm tra xem hình thoi có mấy trục đối xứng.","en":"Besides the square (4 axes), check how many axes of symmetry a rhombus has."}},
            {"vi":"4 kết quả","en":"4 outcomes","loi":{"vi":"Hình bình hành thường không có trục đối xứng nào, nên không thể cả bốn thẻ đều đạt.","en":"A general parallelogram has 0 axes of symmetry, so not all four cards qualify."}}],
          {"vi":"Số trục đối xứng: hình vuông 4, hình thoi 2, hình bình hành 0, hình thang cân 1. Chỉ có hình vuông và hình thoi đạt ít nhất 2 trục (2 kết quả).","en":"Axes counts: square 4, rhombus 2, parallelogram 0, isosceles trapezium 1. Only square and rhombus have at least 2 (2 outcomes)."}),
        q("m6-ch-experimental-tt5", "m6-chance", 0,
          {"vi":"Trong 60 lần ném bóng vào rổ, Tuấn ném trúng 41 lần. Xác suất thực nghiệm Tuấn ném trúng, làm tròn đến hàng phần trăm, là bao nhiêu?","en":"Out of 60 basketball shots, Tuan scores 41 times. What is the experimental probability of scoring, rounded to the nearest hundredth?"},
          {"vi":"0,68","en":"0.68"},
          [{"vi":"0,69","en":"0.69","loi":{"vi":"Khi chia 41 : 60, chữ số hàng phần nghìn là 3 (nhỏ hơn 5) thì hàng phần trăm giữ nguyên hay tăng?","en":"When dividing 41 : 60, the thousandths digit is 3 (under 5); should the hundredths digit stay or round up?"}},
            {"vi":"0,7","en":"0.7","loi":{"vi":"0,7 là làm tròn đến hàng phần mười; đề bài yêu cầu làm tròn đến hàng phần trăm.","en":"0.7 is rounded to the tenths place; the question asks for the hundredths place."}},
            {"vi":"0,32","en":"0.32","loi":{"vi":"0,32 là xác suất thực nghiệm ném trượt (19 : 60 ≈ 0,32), còn đề hỏi xác suất ném trúng.","en":"0.32 is the probability of missing (19 : 60 ≈ 0.32), not scoring."}}],
          {"vi":"Xác suất thực nghiệm ném trúng là 41 : 60 = 0,6833... Chữ số hàng phần nghìn là 3 nên làm tròn đến hàng phần trăm được 0,68.","en":"Experimental probability = 41 : 60 = 0.6833... With 3 in the thousandths place, rounding to hundredths gives 0.68."}),
        q("m6-ch-experimental-tt6", "m6-chance", 2,
          {"vi":"Biểu đồ cột ghi số lần ném trúng đích trong 40 lượt thử của bốn bạn. Bạn nào có xác suất thực nghiệm ném trúng bằng đúng 7/10?","en":"The bar chart shows hits out of 40 throws for four students. Who has an experimental probability of hitting equal to exactly 7/10?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"An trúng 24/40 lần; hãy rút gọn phân số 24/40 về mẫu 10 hoặc tối giản để so với 7/10.","en":"An hit 24/40; simplify 24/40 to tenths to compare with 7/10."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Chi trúng 32/40 = 8/10 lần, cao hơn mức 7/10 mà đề bài hỏi.","en":"Chi hit 32/40 = 8/10, which is higher than 7/10."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Dũng trúng 20/40 = 5/10 lần, thấp hơn 7/10.","en":"Dung hit 20/40 = 5/10, which is lower than 7/10."}}],
          {"vi":"Quy đồng 7/10 = 28/40. Nhìn biểu đồ, Bình ném trúng 28 lần trong 40 lượt, nên xác suất thực nghiệm đúng bằng 7/10. Chọn Bình.","en":"7/10 = 28/40. From the chart, Binh scored 28 hits in 40 throws, matching 7/10. Choose Binh."},
          {"loai":"cot","donVi":{"vi":"lần","en":"hits"},"vach":4,"cot":[{"so":24,"nhan":{"vi":"An","en":"An"}},{"so":28,"nhan":{"vi":"Bình","en":"Binh"}},{"so":32,"nhan":{"vi":"Chi","en":"Chi"}},{"so":20,"nhan":{"vi":"Dũng","en":"Dung"}}],"alt":{"vi":"Biểu đồ cột số lần ném trúng trong 40 lượt, mỗi vạch 4: An 24, Bình 28, Chi 32, Dũng 20.","en":"Bar chart of hits in 40 throws, 4 per tick: An 24, Binh 28, Chi 32, Dung 20."}})
      ]
    },
    {
      id: "toan6-kh-hinh-doi-xung", title: {"vi":"Toán 6 · Ghép hai bài: hình phẳng và đối xứng","en":"Maths 6 · Two lessons in one: flat shapes and symmetry"}, goal: GOAL,
      levels: [
        lv("m6-sh-kinds", "Nhận biết hình theo cạnh, góc, đường chéo", "Shapes by sides, angles and diagonals"),
        lv("m6-sh-measure", "Tính diện tích các hình phẳng", "Finding areas of plane shapes"),
        lv("m6-sy-axis", "Tìm trục đối xứng", "Finding axes of symmetry"),
        lv("m6-sy-center", "Tìm tâm đối xứng", "Finding centres of symmetry"),
        lv("m6-sy-apply", "Dùng đối xứng vào cắt giấy, hoa văn", "Symmetry in paper cutting and patterns")
      ],
      questions: [
        q("m6-sh-kinds-tt5", "m6-shapes", 2,
          {"vi":"Bảng ghi đặc điểm bốn khung tứ giác có các cặp cạnh đối song song. Khung nào là hình thoi có góc tù?","en":"The table lists four quadrilateral frames with opposite sides parallel. Which frame is a rhombus with an obtuse angle?"},
          {"vi":"Khung B","en":"Frame B"},
          [{"vi":"Khung A","en":"Frame A","loi":{"vi":"Khung này có bốn cạnh bằng nhau nhưng góc 90° là góc vuông, nên đây là hình vuông không có góc tù.","en":"This has four equal sides but a 90° right angle, so it is a square with no obtuse angle."}},
            {"vi":"Khung C","en":"Frame C","loi":{"vi":"Khung này chỉ có hai cặp cạnh đối bằng nhau và góc 90° nên là hình chữ nhật, không phải hình thoi.","en":"This has two equal pairs and 90°, so it is a rectangle rather than a rhombus."}},
            {"vi":"Khung D","en":"Frame D","loi":{"vi":"Khung này chỉ có hai cặp cạnh đối bằng nhau nên là hình bình hành thường, chưa chắc bốn cạnh bằng nhau.","en":"This only has two pairs of equal opposite sides, not four equal sides."}}],
          {"vi":"Hình thoi cần bốn cạnh bằng nhau (Khung A hoặc B). Góc 110° lớn hơn 90° và nhỏ hơn 180° nên là góc tù. Chọn Khung B.","en":"A rhombus needs four equal sides (A or B). 110° is between 90° and 180°, so it is obtuse. Choose Frame B."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Cạnh","en":"Sides"},{"vi":"Một góc","en":"Angle"}],"hang":[[{"vi":"Khung A","en":"Frame A"},{"vi":"4 bằng","en":"4 equal"},"90°"],[{"vi":"Khung B","en":"Frame B"},{"vi":"4 bằng","en":"4 equal"},"110°"],[{"vi":"Khung C","en":"Frame C"},{"vi":"2 cặp","en":"2 pairs"},"90°"],[{"vi":"Khung D","en":"Frame D"},{"vi":"2 cặp","en":"2 pairs"},"75°"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Khung A 4 cạnh bằng góc 90°; Khung B 4 cạnh bằng góc 110°; Khung C 2 cặp cạnh bằng góc 90°; Khung D 2 cặp cạnh bằng góc 75°.","en":"3-column 4-row table: Frame A 4 equal sides 90°; B 4 equal sides 110°; C 2 pairs 90°; D 2 pairs 75°."}}),
        q("m6-sh-kinds-tt6", "m6-shapes", 0,
          {"vi":"Trong một hình lục giác đều, An kẻ ba đường chéo chính nối các cặp đỉnh đối diện rồi nói cả ba đường đó đều là trục đối xứng của hình. An nói đúng hay sai?","en":"In a regular hexagon, An draws the three main diagonals joining opposite vertices and says all three are axes of symmetry. Is An right or wrong?"},
          {"vi":"Đúng, vì gấp lục giác đều theo mỗi đường chéo chính thì hai nửa chồng khít","en":"Right, because folding along each main diagonal matches both halves"},
          [{"vi":"Sai, vì đường chéo của đa giác đều không bao giờ là trục đối xứng","en":"Wrong, because diagonals of regular polygons are never symmetry axes","loi":{"vi":"Hãy thử gấp hình vuông theo một đường chéo xem hai nửa có chồng khít không.","en":"Try folding a square along a diagonal to see if its two halves match."}},
            {"vi":"Sai, vì hình lục giác đều chỉ có hai trục đối xứng giống hình chữ nhật","en":"Wrong, because a regular hexagon has only two axes like a rectangle","loi":{"vi":"Lục giác đều có 6 cạnh và 6 góc bằng nhau nên có nhiều trục hơn hình chữ nhật.","en":"A regular hexagon has 6 equal sides and angles, giving more axes than a rectangle."}},
            {"vi":"Đúng, vì lục giác đều chỉ có đúng ba trục là ba đường chéo này","en":"Right, because those three diagonals are its only axes of symmetry","loi":{"vi":"Ngoài ba đường qua hai đỉnh đối diện, hãy thử gấp lục giác đều qua trung điểm hai cạnh đối diện.","en":"Besides opposite vertices, test folding through midpoints of opposite sides too."}}],
          {"vi":"Lục giác đều có 6 trục đối xứng: 3 đường chéo chính nối hai đỉnh đối diện và 3 đường qua trung điểm hai cạnh đối diện. Vậy An nói đúng.","en":"A regular hexagon has 6 axes of symmetry: the 3 main diagonals plus 3 lines through opposite side midpoints. An is right."}),
        q("m6-sh-measure-tt5", "m6-shapes", 3,
          {"vi":"Một mảnh vườn hình thang có hai đáy dài 8,4 m và 11,6 m, chiều cao 5,5 m. Diện tích mảnh vườn là bao nhiêu mét vuông?","en":"A trapezium garden has bases 8.4 m and 11.6 m and height 5.5 m. What is its area in square metres?"},
          {"vi":"55 m²","en":"55 m²"},
          [{"vi":"110 m²","en":"110 m²","loi":{"vi":"110 m² là diện tích của hai hình thang ghép lại; nhớ chia đôi sau khi nhân tổng hai đáy với chiều cao.","en":"110 m² is the area of two trapeziums combined; remember to divide by 2."}},
            {"vi":"46,2 m²","en":"46.2 m²","loi":{"vi":"Cách này lấy 8,4 · 5,5 = 46,2 mà bỏ qua đáy dài 11,6 m và bước chia 2.","en":"This computed 8.4 · 5.5, ignoring the longer base and dividing by 2."}},
            {"vi":"25,5 m²","en":"25.5 m²","loi":{"vi":"25,5 là tổng ba số đo 8,4 + 11,6 + 5,5; diện tích hình thang dùng phép nhân tổng hai đáy với chiều cao rồi chia 2.","en":"25.5 is the sum of the three lengths, not the trapezium area formula."}}],
          {"vi":"Tổng hai đáy là 8,4 + 11,6 = 20 m. Diện tích hình thang là 20 · 5,5 : 2 = 55 m².","en":"Sum of bases = 8.4 + 11.6 = 20 m. Area = 20 · 5.5 : 2 = 55 m²."}),
        q("m6-sh-measure-tt6", "m6-shapes", 1,
          {"vi":"Một mảnh đất hình bình hành có cạnh đáy 15 m, chiều cao bằng 4/5 cạnh đáy; người ta dành 2/3 diện tích để trồng rau. Tính diện tích trồng rau, Bình làm theo sơ đồ ba bước. Bình sai ở bước nào?","en":"A parallelogram plot has base 15 m and height 4/5 of the base; 2/3 of its area grows vegetables. To find the vegetable area, Binh uses this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử chia 15 cho 5 rồi nhân với 4 để tự kiểm tra chiều cao của mảnh đất.","en":"Divide 15 by 5 and multiply by 4 to verify the height."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử đặt tính nhân cạnh đáy 15 m với chiều cao 12 m để kiểm tra diện tích hình bình hành.","en":"Multiply the 15 m base by the 12 m height on paper to verify the parallelogram's area."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy so sánh diện tích phần trồng rau ở kết quả cuối với diện tích cả mảnh đất xem có hợp lí không.","en":"Compare the final vegetable area with the total plot area to check whether it makes sense."}}],
          {"vi":"Chiều cao 12 m và diện tích cả mảnh 180 m² đều đúng. Tìm 2/3 của 180 m² phải nhân 180 · 2/3 = 120 m², không chia cho 2/3. Bước 3 sai.","en":"Height 12 m and total area 180 m² are right. Taking 2/3 of 180 m² requires multiplying (120 m²), not dividing. Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Cao: 15 · 4/5 = 12 m","en":"1. Height: 15 · 4/5 = 12 m"},{"vi":"2. Diện tích: 15 · 12 = 180","en":"2. Area: 15 · 12 = 180"},{"vi":"3. Rau: 180 : 2/3 = 270 m²","en":"3. Veg: 180 : 2/3 = 270 m²"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Cao 15 · 4/5 = 12 m; Bước 2 Diện tích 15 · 12 = 180; Bước 3 Rau 180 : 2/3 = 270 m².","en":"3-step diagram: Step 1 Height 15 · 4/5 = 12 m; Step 2 Area 15 · 12 = 180; Step 3 Veg 180 : 2/3 = 270 m²."}}),
        q("m6-sy-axis-tt5", "m6-symmetry", 1,
          {"vi":"Một khu vườn hình vuông có chu vi 32 m. Người ta kẻ một trục đối xứng đi qua trung điểm hai cạnh đối diện để chia vườn thành hai mảnh chữ nhật bằng nhau. Diện tích mỗi mảnh chữ nhật là bao nhiêu?","en":"A square garden has perimeter 32 m. Drawing an axis of symmetry through the midpoints of two opposite sides splits it into two equal rectangles. What is the area of each rectangle?"},
          {"vi":"32 m²","en":"32 m²"},
          [{"vi":"64 m²","en":"64 m²","loi":{"vi":"64 m² là diện tích cả khu vườn hình vuông; trục đối xứng chia vườn thành mấy mảnh bằng nhau?","en":"64 m² is the whole square's area; how many equal parts does the axis split it into?"}},
            {"vi":"16 m²","en":"16 m²","loi":{"vi":"Cách này lấy nửa chu vi 32 : 2 = 16; hãy tìm cạnh hình vuông rồi tính diện tích trước khi chia đôi.","en":"This halved the perimeter (32 : 2); find the side length and area first before halving."}},
            {"vi":"24 m²","en":"24 m²","loi":{"vi":"24 là chu vi của một mảnh chữ nhật 2 · (8 + 4), không phải diện tích của mảnh đó.","en":"24 is the perimeter 2 · (8 + 4) of one rectangle, not its area."}}],
          {"vi":"Cạnh hình vuông là 32 : 4 = 8 m, nên diện tích cả vườn là 8 · 8 = 64 m². Trục đối xứng chia vườn thành hai mảnh bằng nhau, mỗi mảnh rộng 64 : 2 = 32 m².","en":"Side = 32 : 4 = 8 m, total area = 8 · 8 = 64 m². The axis halves the square, giving 64 : 2 = 32 m² each."}),
        q("m6-sy-axis-tt6", "m6-symmetry", 3,
          {"vi":"Bảng ghi hình dạng và độ dài cạnh của bốn tấm bìa có các cạnh bằng nhau. Tấm B không có góc vuông. Tấm nào có chu vi 24 cm và có nhiều hơn 3 trục đối xứng?","en":"The table gives the shape and side length of four cutouts with equal sides. Cutout B has no right angles. Which cutout has a perimeter of 24 cm and more than 3 axes of symmetry?"},
          {"vi":"Tấm D","en":"Cutout D"},
          [{"vi":"Tấm A","en":"Cutout A","loi":{"vi":"Hình vuông có 4 trục đối xứng, nhưng hãy tính chu vi 4 · 5 xem có bằng 24 cm không.","en":"A square has 4 axes of symmetry, yet check whether 4 · 5 equals 24 cm."}},
            {"vi":"Tấm B","en":"Cutout B","loi":{"vi":"Hình thoi cạnh 6 cm có chu vi 24 cm, nhưng hình thoi không vuông chỉ có mấy trục đối xứng?","en":"A rhombus with side 6 cm has perimeter 24 cm, but how many axes of symmetry does it have?"}},
            {"vi":"Tấm C","en":"Cutout C","loi":{"vi":"Tam giác đều cạnh 8 cm có chu vi 24 cm và đúng 3 trục, chưa nhiều hơn 3 trục.","en":"An equilateral triangle of side 8 cm has perimeter 24 cm and 3 axes, not more than 3."}}],
          {"vi":"Tấm A có chu vi 20 cm; Tấm B có 2 trục; Tấm C có 3 trục. Chỉ Tấm D (lục giác đều cạnh 4 cm) có chu vi 6 · 4 = 24 cm và 6 trục đối xứng.","en":"A has perimeter 20 cm; B has 2 axes; C has 3 axes. Only D (regular hexagon, side 4 cm) has perimeter 24 cm and 6 axes."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Piece"},{"vi":"Hình","en":"Shape"},{"vi":"Cạnh cm","en":"Side cm"}],"hang":[[{"vi":"Tấm A","en":"Cutout A"},{"vi":"Vuông","en":"Square"},"5"],[{"vi":"Tấm B","en":"Cutout B"},{"vi":"Thoi","en":"Rhombus"},"6"],[{"vi":"Tấm C","en":"Cutout C"},{"vi":"Tam đều","en":"Eq tri"},"8"],[{"vi":"Tấm D","en":"Cutout D"},{"vi":"Lục đều","en":"Reg hex"},"4"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Tấm A hình vuông cạnh 5 cm; Tấm B hình thoi cạnh 6 cm; Tấm C tam giác đều cạnh 8 cm; Tấm D lục giác đều cạnh 4 cm.","en":"3-column 4-row table: Cutout A square 5 cm; B rhombus 6 cm; C equilateral triangle 8 cm; D regular hexagon 4 cm."}}),
        q("m6-sy-center-tt5", "m6-symmetry", 0,
          {"vi":"Trên một bảng gỗ hình chữ nhật có tâm đối xứng O, người thợ đóng đinh A cách O 12,5 cm. Để bảng giữ nguyên tâm đối xứng O, đinh B được đóng đối xứng với A qua O. Đoạn thẳng AB dài bao nhiêu xăng-ti-mét?","en":"On a rectangular board with centre of symmetry O, nail A is placed 12.5 cm from O. To keep centre O, nail B is placed symmetric to A across O. How long is segment AB?"},
          {"vi":"25 cm","en":"25 cm"},
          [{"vi":"12,5 cm","en":"12.5 cm","loi":{"vi":"12,5 cm mới là khoảng cách từ O đến một chiếc đinh; O nằm giữa A và B nên AB gồm hai đoạn bằng nhau.","en":"12.5 cm is only the distance from O to one nail; O is the midpoint of AB."}},
            {"vi":"6,25 cm","en":"6.25 cm","loi":{"vi":"Cách này lấy 12,5 : 2 = 6,25; khoảng cách giữa hai đinh ở hai phía của O phải dài hơn OA.","en":"This halved 12.5 instead of doubling it; AB spans both sides of O."}},
            {"vi":"50 cm","en":"50 cm","loi":{"vi":"Cách này nhân 12,5 với 4; đoạn thẳng AB chỉ gồm hai đoạn OA và OB bằng nhau.","en":"This multiplied 12.5 by 4; AB consists of just two equal segments OA and OB."}}],
          {"vi":"Vì A và B đối xứng qua tâm O nên O là trung điểm của đoạn AB, suy ra OA = OB = 12,5 cm. Do đó AB = 12,5 · 2 = 25 cm.","en":"Since A and B are symmetric about O, O is the midpoint of AB, so OA = OB = 12.5 cm and AB = 12.5 · 2 = 25 cm."}),
        q("m6-sy-center-tt6", "m6-symmetry", 2,
          {"vi":"Hùng kẻ hai đường chéo của một hình thang cân cắt nhau tại O, rồi khẳng định O là tâm đối xứng của hình vì hai đường chéo bằng nhau. Hùng nói đúng hay sai?","en":"Hung draws the two diagonals of an isosceles trapezium meeting at O and claims O is its centre of symmetry because the diagonals are equal. Is Hung right or wrong?"},
          {"vi":"Sai, vì quay nửa vòng quanh O thì hai đáy khác nhau không chồng khít","en":"Wrong, because a half turn swaps its unequal bases so it does not match"},
          [{"vi":"Đúng, vì hình thang cân có hai đường chéo dài bằng nhau","en":"Right, because an isosceles trapezium has equal diagonals","loi":{"vi":"Hai đường chéo bằng nhau không có nghĩa là O là trung điểm mỗi đường chéo; hãy thử quay nửa vòng hình thang cân.","en":"Equal diagonals do not mean O bisects them; try turning an isosceles trapezium by 180°."}},
            {"vi":"Sai, vì hai đường chéo của hình thang cân không bằng nhau","en":"Wrong, because an isosceles trapezium's diagonals are unequal","loi":{"vi":"Hai đường chéo hình thang cân thật sự bằng nhau, nhưng cần kiểm tra xem quay 180° hình có chồng khít không.","en":"An isosceles trapezium does have equal diagonals; test whether a 180° turn matches the shape."}},
            {"vi":"Đúng, vì hình thang cân có trục đối xứng nên luôn có tâm đối xứng","en":"Right, because any shape with an axis of symmetry has a centre","loi":{"vi":"Có trục đối xứng chưa chắc có tâm đối xứng; hãy thử so sánh với tam giác đều hay chữ A.","en":"Having an axis does not guarantee a centre of symmetry; compare with an equilateral triangle."}}],
          {"vi":"Hình thang cân có hai đáy dài khác nhau nên khi quay nửa vòng 180° quanh O, đáy lớn và đáy nhỏ đổi chỗ, không chồng khít chính nó. Hùng nói sai.","en":"An isosceles trapezium has unequal bases, so a 180° turn around O flips them and does not match itself. Hung is wrong."}),
        q("m6-sy-apply-tt5", "m6-symmetry", 2,
          {"vi":"Minh gấp đôi tờ giấy theo chiều dọc rồi gấp đôi tiếp theo chiều ngang. Tại góc hai nếp gấp, Minh cắt một tam giác vuông có hai cạnh dọc nếp gấp dài 4,5 cm và 6 cm. Mở phẳng giấy, diện tích lỗ thủng hình thoi là bao nhiêu?","en":"Minh folds a sheet in half vertically, then horizontally. At the fold corner, Minh cuts a right triangle with legs 4.5 cm and 6 cm along the folds. Unfolded, what is the area of the rhombus hole?"},
          {"vi":"54 cm²","en":"54 cm²"},
          [{"vi":"108 cm²","en":"108 cm²","loi":{"vi":"Cách này tính tích hai đường chéo 9 · 12 = 108 nhưng quên chia đôi theo công thức diện tích hình thoi.","en":"This computed the product of diagonals 9 · 12 = 108 and forgot to divide by 2."}},
            {"vi":"13,5 cm²","en":"13.5 cm²","loi":{"vi":"13,5 cm² mới là diện tích của một phần tư hình thoi trước khi mở hai nếp gấp ra.","en":"13.5 cm² is only one quarter of the rhombus before unfolding both folds."}},
            {"vi":"27 cm²","en":"27 cm²","loi":{"vi":"Cách này lấy 4,5 · 6 = 27 mà chưa nhân đôi mỗi cạnh cắt để có đủ độ dài hai đường chéo.","en":"This computed 4.5 · 6 = 27 without doubling each cut edge to get the full diagonals."}}],
          {"vi":"Mở hai nếp gấp đối xứng, hai đường chéo hình thoi dài 4,5 · 2 = 9 cm và 6 · 2 = 12 cm. Diện tích lỗ thủng là 9 · 12 : 2 = 54 cm².","en":"Unfolding doubles each cut leg into diagonals of 9 cm and 12 cm. Area = 9 · 12 : 2 = 54 cm²."}),
        q("m6-sy-apply-tt6", "m6-symmetry", 0,
          {"vi":"Một hoa văn bông hoa 6 cánh giống hệt nhau xếp cách đều quanh tâm O. Mai nói nếu xoay bông hoa quanh O đúng 180° thì hình chồng khít chính nó. Mai nói đúng hay sai?","en":"A floral pattern has 6 identical petals spaced evenly around centre O. Mai says rotating it by 180° around O matches the pattern onto itself. Is Mai right or wrong?"},
          {"vi":"Đúng, vì mỗi cánh ứng với 60° nên quay 180° khớp đúng 3 cánh","en":"Right, as each petal spans 60° so a 180° turn shifts by 3 petals"},
          [{"vi":"Sai, vì chỉ khi quay đủ 360° bông hoa mới chồng khít lại","en":"Wrong, because it only matches itself after a full 360° turn","loi":{"vi":"Mỗi lần xoay một góc 360° : 6 = 60°, một cánh sẽ sang đúng vị trí cánh kế tiếp; hãy kiểm tra góc 180°.","en":"Every 360° : 6 = 60° turn aligns each petal with the next; check 180°."}},
            {"vi":"Sai, vì 180° chỉ bằng một phần tư vòng nên các cánh bị lệch","en":"Wrong, because 180° is only a quarter turn so the petals misalign","loi":{"vi":"Một vòng tròn là 360°; hãy chia 180° cho 360° xem 180° là mấy phần vòng tròn.","en":"A full turn is 360°; check what fraction of a full turn 180° represents."}},
            {"vi":"Đúng, vì mọi bông hoa có các cánh đều nhau đều có tâm đối xứng","en":"Right, because every evenly spaced flower has a centre of symmetry","loi":{"vi":"Hãy thử nghĩ với bông hoa 5 cánh đều: quay nửa vòng 180° thì cánh trên cùng có khớp cánh nào không?","en":"Test a 5-petal flower: does a 180° turn line up its petals?"}}],
          {"vi":"6 cánh chia đều 360° thành 6 góc 60°. Vì 180° = 3 · 60° nên xoay 180° đưa mỗi cánh sang đúng cánh đối diện, hình chồng khít chính nó. Mai đúng.","en":"6 petals divide 360° into 60° steps. Since 180° = 3 · 60°, every petal lands on an opposite petal. Mai is right."})
      ]
    },
    {
      id: "toan6-kh-doan-thang-goc", title: {"vi":"Toán 6 · Ghép hai bài: đoạn thẳng, tia và góc","en":"Maths 6 · Two lessons in one: segments, rays and angles"}, goal: GOAL,
      levels: [
        lv("m6-li-objects", "Điểm, đường thẳng và tia", "Points, lines and rays"),
        lv("m6-li-segments", "Độ dài đoạn thẳng và trung điểm", "Segment lengths and midpoints"),
        lv("m6-an-kinds", "Góc nhọn, góc vuông, góc tù, góc bẹt", "Acute, right, obtuse and straight angles"),
        lv("m6-an-measure", "Đo góc và tính số đo góc", "Measuring and finding angles")
      ],
      questions: [
        q("m6-li-objects-tt5", "m6-lines", 3,
          {"vi":"Trên đường thẳng xy lấy điểm O. Kẻ tia Oz sao cho góc xOz bằng 65°. Góc zOy ở phía bên kia là loại góc nào?","en":"Point O lies on straight line xy. Ray Oz is drawn so that angle xOz equals 65°. What type of angle is angle zOy?"},
          {"vi":"Góc tù","en":"Obtuse angle"},
          [{"vi":"Góc nhọn","en":"Acute angle","loi":{"vi":"65° là góc nhọn, nhưng hai tia Ox và Oy đối nhau tạo góc 180° nên phần còn lại lớn hơn 90°.","en":"65° is acute, but opposite rays Ox and Oy form 180°, so the remaining angle exceeds 90°."}},
            {"vi":"Góc vuông","en":"Right angle","loi":{"vi":"Góc zOy chỉ là góc vuông 90° nếu góc xOz cũng bằng 90°.","en":"Angle zOy would only be a 90° right angle if angle xOz were also 90°."}},
            {"vi":"Góc bẹt","en":"Straight angle","loi":{"vi":"Góc bẹt 180° là cả góc xOy tạo bởi hai tia đối nhau, còn góc zOy nhỏ hơn 180°.","en":"180° is the full straight angle xOy; angle zOy is smaller than 180°."}}],
          {"vi":"Hai tia Ox và Oy đối nhau nên góc xOy bằng 180°. Suy ra góc zOy = 180° − 65° = 115°, lớn hơn 90° và nhỏ hơn 180°, nên là góc tù.","en":"Opposite rays Ox and Oy form 180°. Thus angle zOy = 180° − 65° = 115°, which is obtuse."}),
        q("m6-li-objects-tt6", "m6-lines", 1,
          {"vi":"Cho đoạn thẳng AB có trung điểm M. Lan nói quay đoạn thẳng AB nửa vòng (180°) quanh M thì tia MA và tia MB đổi chỗ cho nhau nên M là tâm đối xứng của đoạn AB. Lan nói đúng hay sai?","en":"Segment AB has midpoint M. Lan says rotating AB by 180° around M swaps rays MA and MB onto each other, so M is the centre of symmetry of AB. Is Lan right or wrong?"},
          {"vi":"Đúng, vì MA và MB là hai tia đối nhau và MA bằng MB","en":"Right, because MA and MB are opposite rays with MA equal to MB"},
          [{"vi":"Sai, vì đoạn thẳng chỉ có trục đối xứng chứ không có tâm đối xứng","en":"Wrong, because a line segment has only an axis, not a centre","loi":{"vi":"Hãy thử quay một chiếc thước thẳng nửa vòng quanh chính giữa thước xem hình có chồng khít không.","en":"Rotate a straight strip by 180° around its midpoint to see if it lands right back on itself."}},
            {"vi":"Sai, vì quay 180° thì tia MA chỉ sang vị trí vuông góc với MB","en":"Wrong, because a 180° turn moves ray MA perpendicular to MB","loi":{"vi":"Góc vuông là 90°, còn quay 180° là quay đúng một góc bẹt sang phía tia đối.","en":"90° is perpendicular; a 180° turn goes straight across to the opposite ray."}},
            {"vi":"Đúng, vì bất kì điểm nào nằm giữa A và B đều là tâm đối xứng","en":"Right, because any point between A and B is a centre of symmetry","loi":{"vi":"Nếu điểm M lệch về phía A (MA khác MB) thì khi quay nửa vòng đầu A có trùng đầu B không?","en":"If MA differed from MB, would endpoint A still land on endpoint B after a 180° turn?"}}],
          {"vi":"M là trung điểm AB nên MA và MB là hai tia đối nhau (tạo góc 180°) và MA = MB. Quay 180° quanh M đưa A tới B và B tới A, nên M là tâm đối xứng. Lan đúng.","en":"Since M is the midpoint, MA and MB are opposite rays with equal length. A 180° turn swaps A and B, making M the centre of symmetry. Lan is right."}),
        q("m6-li-segments-tt5", "m6-lines", 1,
          {"vi":"Một tấm bìa hình vuông ABCD có cạnh dài 9,6 cm. Gọi M là trung điểm AB và N là trung điểm CD; cắt theo đoạn MN được hai hình chữ nhật bằng nhau. Chu vi mỗi hình chữ nhật nhỏ là bao nhiêu?","en":"A square cardboard ABCD has side 9.6 cm. Midpoints M of AB and N of CD are joined to cut it into two equal rectangles. What is the perimeter of each smaller rectangle?"},
          {"vi":"28,8 cm","en":"28.8 cm"},
          [{"vi":"19,2 cm","en":"19.2 cm","loi":{"vi":"19,2 cm là nửa chu vi hình vuông ban đầu (38,4 : 2), quên tính thêm độ dài cạnh cắt MN.","en":"19.2 cm is half the square's perimeter, leaving out the newly cut side MN."}},
            {"vi":"14,4 cm","en":"14.4 cm","loi":{"vi":"14,4 cm mới là nửa chu vi (9,6 + 4,8) của hình chữ nhật nhỏ; nhớ nhân đôi để ra chu vi.","en":"14.4 cm is only the semi-perimeter (9.6 + 4.8); double it to get the perimeter."}},
            {"vi":"38,4 cm","en":"38.4 cm","loi":{"vi":"38,4 cm là chu vi của cả hình vuông ABCD ban đầu (4 · 9,6).","en":"38.4 cm is the perimeter of the original square ABCD."}}],
          {"vi":"M là trung điểm AB nên AM = 9,6 : 2 = 4,8 cm. Mỗi hình chữ nhật nhỏ có hai cạnh 9,6 cm và 4,8 cm, nên chu vi là 2 · (9,6 + 4,8) = 28,8 cm.","en":"AM = 9.6 : 2 = 4.8 cm. Each rectangle has sides 9.6 cm and 4.8 cm, so its perimeter is 2 · (9.6 + 4.8) = 28.8 cm."}),
        q("m6-li-segments-tt6", "m6-lines", 3,
          {"vi":"Trên trục số, điểm P và điểm Q biểu diễn hai mốc vị trí. Trung điểm M của đoạn thẳng PQ biểu diễn số thập phân nào?","en":"On the number line, points P and Q mark two positions. What decimal does the midpoint M of segment PQ represent?"},
          {"vi":"0,5","en":"0.5"},
          [{"vi":"2","en":"2","loi":{"vi":"2 là độ dài của nửa đoạn PQ (4 : 2), chưa cộng vào vị trí bắt đầu −1,5 của điểm P.","en":"2 is half the length of PQ, not yet added to the starting position −1.5 of P."}},
            {"vi":"1","en":"1","loi":{"vi":"Cách này tính tổng −1,5 + 2,5 = 1 mà quên chia đôi để lấy vị trí ở chính giữa.","en":"This found the sum −1.5 + 2.5 = 1 without dividing by 2 for the midpoint."}},
            {"vi":"−0,5","en":"−0.5","loi":{"vi":"Thử đo khoảng cách từ số này tới P (−1,5) và tới Q (2,5) xem hai đoạn có bằng nhau không.","en":"Compare the distances from this number to P (−1.5) and to Q (2.5) to check if they are equal."}}],
          {"vi":"Mỗi đơn vị chia 2 phần nên P ở −1,5 và Q ở 2,5. Đoạn PQ dài 2,5 − (−1,5) = 4, nửa đoạn là 2. Từ P tiến sang phải 2 đơn vị được −1,5 + 2 = 0,5.","en":"P is at −1.5 and Q is at 2.5. Length PQ = 4, so half is 2. Moving 2 units right from −1.5 gives 0.5."},
          {"loai":"truc","tu":-2,"den":3,"chia":2,"diem":[{"vach":1,"nhan":{"vi":"P","en":"P"}},{"vach":9,"nhan":{"vi":"Q","en":"Q"}}],"alt":{"vi":"Trục số từ −2 đến 3, mỗi đơn vị chia 2 phần bằng nhau; điểm P ở vạch −1,5 và điểm Q ở vạch 2,5.","en":"Number line from −2 to 3 in halves; point P at −1.5 and point Q at 2.5."}}),
        q("m6-an-kinds-tt5", "m6-angles", 0,
          {"vi":"Một góc có số đo bằng 40% của góc bẹt 180°. Góc đó thuộc loại góc nào?","en":"An angle measures 40% of a 180° straight angle. What type of angle is it?"},
          {"vi":"Góc nhọn","en":"Acute angle"},
          [{"vi":"Góc vuông","en":"Right angle","loi":{"vi":"Góc vuông 90° chiếm đúng 50% của góc bẹt 180°, còn góc này chỉ chiếm 40%.","en":"A 90° right angle is 50% of 180°, whereas this angle is only 40%."}},
            {"vi":"Góc tù","en":"Obtuse angle","loi":{"vi":"Góc tù phải lớn hơn 90° (tức lớn hơn 50% của 180°); hãy tính 40% của 180° xem bằng bao nhiêu độ.","en":"An obtuse angle exceeds 90° (over 50% of 180°); compute 40% of 180° first."}},
            {"vi":"Góc bẹt","en":"Straight angle","loi":{"vi":"Góc bẹt là trọn vẹn 100% của 180°, không phải 40%.","en":"A straight angle is 100% of 180°, not 40%."}}],
          {"vi":"Số đo góc là 180° · 40/100 = 72°. Vì 72° nhỏ hơn 90° nên đây là góc nhọn.","en":"Angle = 180° · 40/100 = 72°. Since 72° is less than 90°, it is an acute angle."}),
        q("m6-an-kinds-tt6", "m6-angles", 2,
          {"vi":"Ghép sáu tam giác đều bằng nhau quanh một điểm thì được một hình lục giác đều. Mỗi góc của tam giác đều bằng 60°. Minh nói góc ở mỗi đỉnh của lục giác là góc tù. Minh nói đúng hay sai?","en":"Six equal equilateral triangles fitted around one point make a regular hexagon. Each angle of an equilateral triangle is 60°. Minh says the angle at each corner of the hexagon is obtuse. Is Minh right or wrong?"},
          {"vi":"Đúng, vì ở mỗi đỉnh có hai góc 60° ghép lại","en":"Right, because two 60° angles meet at each corner"},
          [{"vi":"Sai, vì góc của tam giác đều là góc nhọn","en":"Wrong, because the triangle angles are acute","loi":{"vi":"Hãy vẽ hình ra giấy rồi đếm xem ở mỗi đỉnh của lục giác có mấy tam giác gặp nhau.","en":"Draw the shape and count how many triangles meet at each corner of the hexagon."}},
            {"vi":"Sai, vì sáu góc 60° ghép lại thành góc bẹt","en":"Wrong, because six 60° angles make a straight angle","loi":{"vi":"Hãy tính 6 · 60° rồi so với góc bẹt. Và sáu góc đó gặp nhau ở đỉnh hay ở tâm hình?","en":"Work out 6 · 60° and compare it with a straight angle. Do those six angles meet at a corner or in the centre?"}},
            {"vi":"Đúng, vì góc nào lớn hơn 60° cũng là góc tù","en":"Right, because any angle over 60° is obtuse","loi":{"vi":"Hãy thử với góc 75°: nó nhọn hay tù?","en":"Try an angle of 75°. Is it acute or obtuse?"}}],
          {"vi":"Ở mỗi đỉnh của lục giác có hai tam giác gặp nhau nên góc đó bằng 60° + 60° = 120°. Góc 120° lớn hơn 90° và nhỏ hơn 180° nên là góc tù.","en":"Two triangles meet at each corner of the hexagon, so the angle is 60° + 60° = 120°. It is more than 90° and less than 180°, so it is obtuse."}),
        q("m6-an-measure-tt5", "m6-angles", 2,
          {"vi":"Hai đường thẳng cắt nhau tạo bốn góc như hình, biết góc ở vị trí 2 bằng 120°. Góc ở vị trí 1 bằng bao nhiêu phần của góc bẹt 180° (viết phân số tối giản)?","en":"Two intersecting lines form four angles as shown, with angle 2 equal to 120°. What fraction of a 180° straight angle is angle 1 (in simplest form)?"},
          {"vi":"1/3 góc bẹt","en":"1/3 of a straight angle"},
          [{"vi":"2/3 góc bẹt","en":"2/3 of a straight angle","loi":{"vi":"2/3 là tỉ số của góc 120° so với 180°; đề bài hỏi góc ở vị trí 1.","en":"2/3 is the fraction for the 120° angle; the question asks about angle 1."}},
            {"vi":"1/6 góc bẹt","en":"1/6 of a straight angle","loi":{"vi":"Cách này so góc 1 với cả vòng tròn 360°. Đề so với góc nào?","en":"This compares angle 1 with a full turn of 360°. Which angle does the question compare it with?"}},
            {"vi":"1/2 góc bẹt","en":"1/2 of a straight angle","loi":{"vi":"Một nửa góc bẹt là góc vuông. Hãy nhìn hình xem góc 1 có vuông không.","en":"Half a straight angle is a right angle. Does angle 1 look like a right angle in the picture?"}}],
          {"vi":"Góc ở vị trí 1 và 2 kề nhau tạo thành góc bẹt 180°, nên góc 1 bằng 180° − 120° = 60°. Tỉ số so với góc bẹt là 60/180 = 1/3.","en":"Angles 1 and 2 form 180°, so angle 1 = 180° − 120° = 60°. As a fraction of 180°, 60/180 = 1/3."},
          {"loai":"goc-giao","goc":60,"chu":{"1":"?","2":"120°"},"alt":{"vi":"Hai đường thẳng cắt nhau tạo 4 góc: góc 2 trên bên trái ghi 120°, góc 1 trên bên phải ghi dấu hỏi.","en":"Two intersecting lines: top-left angle 2 is 120°, top-right angle 1 is ?."}}),
        q("m6-an-measure-tt6", "m6-angles", 0,
          {"vi":"Hai đồng hồ cho thấy lúc bắt đầu và lúc kết thúc giờ đọc sách. Trong thời gian đó, kim phút quay được một góc bao nhiêu độ?","en":"The two clocks show the start and the end of reading time. Through what angle does the minute hand turn in that time?"},
          {"vi":"120°","en":"120°"},
          [{"vi":"20°","en":"20°","loi":{"vi":"Số này là số phút đã trôi qua. Kim phút quay cả vòng 360° thì hết bao nhiêu phút?","en":"This is the number of minutes. How many minutes does a full 360° turn take?"}},
            {"vi":"90°","en":"90°","loi":{"vi":"Góc này ứng với một phần tư giờ. Hãy đếm lại xem đã qua mấy phút.","en":"This matches a quarter of an hour. Count again how many minutes passed."}},
            {"vi":"240°","en":"240°","loi":{"vi":"Góc này là phần kim phút chưa quay để đủ một vòng.","en":"This is what is left for the minute hand to finish a full turn."}}],
          {"vi":"Từ 8 giờ đến 8 giờ 20 phút là 20 phút, bằng 20/60 = 1/3 giờ. Kim phút quay 1/3 vòng: 360° : 3 = 120°.","en":"From 8:00 to 8:20 is 20 minutes, which is 20/60 = 1/3 of an hour. The minute hand makes 1/3 of a turn: 360° : 3 = 120°."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":0,"nhan":{"vi":"Bắt đầu","en":"Start"}},{"gio":8,"phut":20,"nhan":{"vi":"Kết thúc","en":"End"}}],"alt":{"vi":"Hai đồng hồ: lúc bắt đầu kim phút chỉ số 12, kim giờ chỉ số 8; lúc kết thúc kim phút chỉ số 4, kim giờ đi quá số 8 một chút.","en":"Two clocks: at the start the minute hand is on 12 and the hour hand on 8; at the end the minute hand is on 4 and the hour hand is just past 8."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan6: KL.toan6KetHop2Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện bổ sung Tự nhiên và Xã hội 3, phần 1: 20 kĩ năng, mỗi kĩ năng 2 câu (thông hiểu, vận dụng).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-bo-sung.test.js.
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
      s += icon(30, 30).replace('data-part="icon"', 'data-part="key"') + sw(50, 37, { vi: '= ' + h.moiHinh + ' ' + two(h.vat).vi, en: '= ' + h.moiHinh + ' ' + two(h.vat).en }, 'start') + ln(12, 52, 388, 52, LINE, 1.5);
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
    var x = { id: id, type: 'mcq', kind: /sai ở|làm sai|thiếu hoặc sai|sai hoặc thiếu/.test(prompt.vi) ? 'find-error' : /^[\d ]+(?:$| )/.test(right.vi) ? 'compute' : /-de1$/.test(id) ? 'explain' : 'real-world', level: id.replace(/-de\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  KL.tnxh3BoSung1Drills = [
    {
      id: "tnxh3-bs-co-the", title: {"vi":"TNXH 3 · Răng, nhịp tim, giấc ngủ và phản ứng","en":"Science 3 · Teeth, heart rate, sleep and reactions"}, goal: GOAL,
      levels: [
        lv("s3-bt-count", "Đếm răng theo bốn góc hàm", "Counting teeth in four jaw quarters"),
        lv("s3-bt-care", "Chăm sóc răng sữa và răng vĩnh viễn", "Caring for baby and permanent teeth"),
        lv("s3-pc-count", "Đếm mạch 15 giây", "Counting a pulse for 15 seconds"),
        lv("s3-pc-table", "Đọc bảng nhịp tim", "Reading a heart rate table"),
        lv("s3-sh-hours", "Tính giờ ngủ qua nửa đêm", "Sleep hours across midnight"),
        lv("s3-sh-enough", "Ngủ đủ giấc", "Getting enough sleep"),
        lv("s3-rc-read", "Đọc thước, đổi ra mm", "Reading a ruler in mm"),
        lv("s3-rc-react", "Mắt, não và tay phản ứng", "Eyes, brain and hand reacting")
      ],
      questions: [
        q("s3-bt-count-de1", "s3-baby-teeth", 1,
          {"vi":"Giả sử bảng ghi số răng ở bốn góc hàm của bé Na. Miệng bé Na đang có tất cả bao nhiêu chiếc răng?","en":"Suppose the table shows the teeth in Na's four jaw quarters. How many teeth does Na have in total?"},
          {"vi":"22 chiếc răng","en":"22 teeth"},
          [{"vi":"11 chiếc răng","en":"11 teeth","loi":{"vi":"Số này mới tính hai góc hàm. Thử cộng đủ cả bốn góc trong bảng.","en":"This only counts two quarters. Try adding all four quarters in the table."}},
            {"vi":"20 chiếc răng","en":"20 teeth","loi":{"vi":"Số này là khi mỗi góc đều có 5 răng. Nhìn kĩ hai góc có 6 răng.","en":"This assumes 5 teeth per quarter. Look closely at the two quarters with 6."}},
            {"vi":"24 chiếc răng","en":"24 teeth","loi":{"vi":"Số này tính như cả bốn góc đều có 6 răng. Xem lại hai góc bên phải.","en":"This assumes all four quarters have 6 teeth. Check the two right quarters again."}}],
          {"vi":"Cộng số răng ở cả bốn góc hàm: 6 + 5 + 6 + 5 = 22 chiếc răng.","en":"Add the teeth in all four jaw quarters: 6 + 5 + 6 + 5 = 22 teeth."},
          {"loai":"bang","cot":[{"vi":"Góc hàm","en":"Jaw quarter"},{"vi":"Số răng","en":"Teeth"}],"hang":[[{"vi":"Trên trái","en":"Upper left"},"6"],[{"vi":"Trên phải","en":"Upper right"},"5"],[{"vi":"Dưới trái","en":"Lower left"},"6"],[{"vi":"Dưới phải","en":"Lower right"},"5"]],"alt":{"vi":"Bảng 2 cột ghi số răng giả sử bốn góc hàm bé Na: Trên trái 6, Trên phải 5, Dưới trái 6, Dưới phải 5.","en":"2-column table of Na's teeth in four jaw quarters: Upper left 6, Upper right 5, Lower left 6, Lower right 5."}}),
        q("s3-bt-count-de2", "s3-baby-teeth", 3,
          {"vi":"Giả sử bé Vy 8 tuổi có 6 chiếc răng ở góc trên trái. Muốn biết cả miệng bé Vy có bao nhiêu răng, còn thiếu điều gì?","en":"Suppose 8-year-old Vy has 6 teeth in her upper left quarter. What else is needed to find her total teeth?"},
          {"vi":"Số răng ở ba góc hàm còn lại","en":"Teeth in the other three quarters"},
          [{"vi":"Số răng sữa bé Vy đã rụng","en":"How many baby teeth Vy has lost","loi":{"vi":"Răng đã rụng không còn trong miệng, chỗ đó có thể đã mọc răng mới. Nghĩ xem cả miệng gồm mấy góc hàm.","en":"Lost teeth are no longer in the mouth, and new ones may have grown there. Think how many quarters a mouth has."}},
            {"vi":"Số răng vĩnh viễn ở góc trên trái","en":"Permanent teeth in the upper left quarter","loi":{"vi":"Điều này chỉ nói thêm về góc đã đếm rồi. Xem còn những góc nào chưa biết số răng.","en":"This only tells more about the quarter already counted. Check which quarters are still unknown."}},
            {"vi":"Không thiếu gì, chỉ cần lấy 6 nhân 4","en":"Nothing missing, just multiply 6 by 4","loi":{"vi":"Cách này giả định bốn góc bằng nhau, nhưng trẻ 8 tuổi đang thay răng nên các góc có thể khác nhau.","en":"This assumes all four quarters match, but 8-year-olds lose teeth at different times."}}],
          {"vi":"Ở tuổi thay răng, mỗi góc hàm có thể đang có số răng khác nhau nên cần biết số răng của ba góc còn lại mới cộng được.","en":"During tooth replacement, each jaw quarter can have a different number of teeth, so we need the counts for the other three quarters."}),
        q("s3-bt-care-de1", "s3-baby-teeth", 0,
          {"vi":"Bé Hà thấy một chiếc răng hàm mới mọc ở phía sau cùng khi chưa rụng răng sữa nào. Bé nên chăm sóc chiếc răng này ra sao?","en":"Ha notices a new back molar growing in without losing any baby teeth. How should Ha care for this tooth?"},
          {"vi":"Chải kĩ mỗi ngày vì đó là răng vĩnh viễn","en":"Brush it well daily because it is permanent"},
          [{"vi":"Không cần chải kĩ vì vài năm nữa sẽ rụng","en":"Skip brushing well because it will fall out soon","loi":{"vi":"Cách nghĩ này nhầm sang răng sữa. Nhớ lại chiếc răng hàm mọc thêm phía sau có thay nữa không.","en":"This confuses it with a baby tooth. Recall whether the extra back molar is ever replaced."}},
            {"vi":"Chỉ súc miệng nước lọc để răng khỏi mòn","en":"Only rinse with plain water so it stays safe","loi":{"vi":"Nước lọc không làm sạch hết mảng bám ở răng hàm sau. Cần dùng bàn chải chải sạch đều.","en":"Plain water cannot clean back molars thoroughly. Use a toothbrush to clean all sides."}},
            {"vi":"Đợi mọc xong hết răng cửa mới bắt đầu chải","en":"Wait until all front teeth grow before brushing","loi":{"vi":"Chờ lâu dễ khiến răng hàm mới bị sâu. Nên chải sạch ngay từ khi răng vừa mọc.","en":"Waiting lets the new molar decay. Start brushing it clean right away."}}],
          {"vi":"Răng hàm mọc thêm phía sau lúc khoảng 6 tuổi là răng vĩnh viễn, không mọc lại nếu mất nên phải chải sạch mỗi ngày.","en":"The extra back molar that appears around age 6 is a permanent tooth that will not grow back, so it needs daily brushing."}),
        q("s3-bt-care-de2", "s3-baby-teeth", 2,
          {"vi":"Nhìn sơ đồ các bước chăm sóc răng buổi tối của bạn Khôi. Bạn Khôi làm thiếu hoặc sai ở chỗ nào?","en":"Look at Khoi's bedtime tooth care steps. What did Khoi miss or do wrong?"},
          {"vi":"Chưa chải hai góc hàm dưới","en":"Skipped the two lower jaw quarters"},
          [{"vi":"Không nên ăn tối trước khi chải răng","en":"Should not eat dinner before brushing","loi":{"vi":"Chải răng sau bữa tối là đúng thứ tự. Nhìn lại bước chải xem đã đủ bốn góc hàm chưa.","en":"Brushing after dinner is the right order. Check if the brushing step covers all four quarters."}},
            {"vi":"Không cần súc miệng sau khi chải răng","en":"Should skip rinsing after brushing teeth","loi":{"vi":"Súc miệng sạch sau khi chải không phải lỗi. Đọc kĩ ô thứ hai trong sơ đồ.","en":"Rinsing after brushing is not the error. Read the second box in the chart closely."}},
            {"vi":"Không thiếu gì, chải hàm trên là đủ","en":"Nothing missing, the upper teeth are enough","loi":{"vi":"Cung hàm có bốn góc gồm cả trên và dưới. Chỉ chải nửa trên sẽ bỏ sót nửa còn lại.","en":"The mouth has four quarters, top and bottom. Brushing only the top misses the lower teeth."}}],
          {"vi":"Cung hàm chia thành bốn góc (trên trái, trên phải, dưới trái, dưới phải) nên phải chải sạch cả hai góc hàm dưới nữa.","en":"The mouth has four quarters (upper left, upper right, lower left, lower right), so the two lower quarters must be brushed too."},
          {"loai":"day","o":[{"vi":"Ăn tối xong","en":"Finish dinner"},{"vi":"Chải hai góc hàm trên","en":"Brush two upper quarters"},{"vi":"Súc miệng nước sạch","en":"Rinse with clean water"},{"vi":"Lên giường đi ngủ","en":"Go to bed"}],"alt":{"vi":"Sơ đồ 4 bước nối mũi tên: Ăn tối xong, Chải hai góc hàm trên, Súc miệng nước sạch, Lên giường đi ngủ.","en":"4-step arrow chart: Finish dinner, Brush two upper quarters, Rinse with clean water, Go to bed."}}),
        q("s3-pc-count-de1", "s3-pulse-count", 2,
          {"vi":"Giả sử khi ngồi nghỉ, bé Hân đếm được 21 nhịp mạch cổ tay trong 15 giây. Nhịp tim của Hân trong 1 phút là bao nhiêu?","en":"Suppose while resting, Han counts 21 wrist pulse beats in 15 seconds. What is Han's heart rate per minute?"},
          {"vi":"84 lần/phút","en":"84 beats/min"},
          [{"vi":"25 lần/phút","en":"25 beats/min","loi":{"vi":"Cách này cộng 21 + 4 thay vì nhân. Một phút gấp 4 lần 15 giây nên phải làm phép nhân.","en":"This added 21 + 4 instead of multiplying. One minute is 4 times 15 seconds, so multiply."}},
            {"vi":"36 lần/phút","en":"36 beats/min","loi":{"vi":"Cách này cộng 21 + 15. Hãy nhân số nhịp đếm trong 15 giây với 4.","en":"This added 21 + 15. Multiply the 15-second beat count by 4."}},
            {"vi":"63 lần/phút","en":"63 beats/min","loi":{"vi":"Số này mới nhân với 3. Kiểm tra lại 60 giây bằng mấy lần 15 giây rồi nhân lại.","en":"This only multiplied by 3. Check how many 15-second parts make 60 seconds, then multiply."}}],
          {"vi":"Vì 1 phút = 60 giây = 4 × 15 giây nên nhịp tim của Hân là 21 × 4 = 84 lần/phút.","en":"Since 1 minute = 60 seconds = 4 × 15 seconds, Han's heart rate is 21 × 4 = 84 beats/min."}),
        q("s3-pc-count-de2", "s3-pulse-count", 0,
          {"vi":"Nhìn sơ đồ cách tính nhịp tim giả sử của bạn Sơn. Bạn Sơn làm sai ở bước nào?","en":"Look at Son's sample steps for finding heart rate. Which step did Son do wrong?"},
          {"vi":"Cộng thêm 4 thay vì nhân với 4","en":"Adding 4 instead of multiplying by 4"},
          [{"vi":"Đếm mạch trong 15 giây thay vì 10 giây","en":"Counting beats for 15 seconds instead of 10","loi":{"vi":"Đếm mạch cổ tay trong 15 giây là đúng cách. Xem phép tính ở ô thứ hai trong sơ đồ.","en":"Counting wrist beats for 15 seconds is correct. Check the maths in the second box."}},
            {"vi":"Tính sai phép cộng 24 + 4 thành 28","en":"Adding 24 + 4 wrongly to get 28","loi":{"vi":"Phép cộng 24 + 4 = 28 không sai về tính nhẩm, mà sai ở chỗ chọn nhầm phép tính.","en":"24 + 4 = 28 is added right, but the chosen operation itself is wrong. Check what to do with 4."}},
            {"vi":"Không sai, nhịp tim của Sơn là 28 lần/phút","en":"No mistake, Son's rate is 28 beats/min","loi":{"vi":"Một phút có bốn khoảng 15 giây. Kiểm tra lại ô thứ hai xem nên cộng hay nhân 4.","en":"One minute has four 15-second periods. Recheck box two to see whether to add or multiply by 4."}}],
          {"vi":"Đếm trong 15 giây được 24 nhịp thì phải nhân 4 mới ra 1 phút: 24 × 4 = 96 lần/phút, không phải cộng 4.","en":"24 beats in 15 seconds must be multiplied by 4 to get 1 minute: 24 × 4 = 96 beats/min, not plus 4."},
          {"loai":"day","o":[{"vi":"Đếm mạch 15 giây: 24 nhịp","en":"Count 15 s: 24 beats"},{"vi":"Cộng thêm 4: 24 + 4","en":"Add 4: 24 + 4"},{"vi":"Ghi bảng: 28 lần/phút","en":"Write: 28 beats/min"}],"alt":{"vi":"Sơ đồ 3 bước: Đếm mạch 15 giây được 24 nhịp, Cộng thêm 4 là 24 + 4, Ghi bảng 28 lần/phút.","en":"3-step chart: Count 15 s for 24 beats, Add 4: 24 + 4, Write 28 beats/min."}}),
        q("s3-pc-table-de1", "s3-pulse-count", 3,
          {"vi":"Nhìn bảng nhịp tim giả sử (lần/phút) của ba bạn. Sau khi chạy nhẹ, nhịp tim bạn nào tăng thêm nhiều nhất?","en":"Look at the sample heart rate table (beats/min). After light jogging, whose heart rate increased the most?"},
          {"vi":"Kiên (tăng 44 lần/phút)","en":"Kien (up 44 beats/min)"},
          [{"vi":"Hà (tăng 36 lần/phút)","en":"Ha (up 36 beats/min)","loi":{"vi":"Hà tăng 36 lần/phút, nhưng vẫn còn bạn tăng nhiều hơn. Tính phần tăng của cả ba bạn rồi so.","en":"Ha rose by 36 beats/min, but another child rose more. Find all three increases and compare."}},
            {"vi":"Trâm (tăng 32 lần/phút)","en":"Tram (up 32 beats/min)","loi":{"vi":"Trâm có nhịp nghỉ cao nhất nhưng mức tăng lại ít nhất. Lấy Sau chạy trừ Nghỉ cho từng bạn.","en":"Tram had the highest resting rate, not the biggest jump. Subtract Resting from After run for each."}},
            {"vi":"Kiên (tăng 128 lần/phút)","en":"Kien (up 128 beats/min)","loi":{"vi":"128 là nhịp tim sau chạy chứ chưa trừ nhịp lúc nghỉ. Lấy 128 trừ 84 để ra phần tăng.","en":"128 is the rate after running, not the increase. Subtract 84 from 128."}}],
          {"vi":"Hà tăng 116 − 80 = 36; Kiên tăng 128 − 84 = 44; Trâm tăng 124 − 92 = 32. Vậy Kiên tăng nhiều nhất.","en":"Ha rose 116 − 80 = 36; Kien rose 128 − 84 = 44; Tram rose 124 − 92 = 32. Kien rose the most."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Nghỉ","en":"Resting"},{"vi":"Sau chạy","en":"After run"}],"hang":[["Hà","80","116"],["Kiên","84","128"],["Trâm","92","124"]],"alt":{"vi":"Bảng nhịp tim giả sử (lần/phút): Hà nghỉ 80 sau chạy 116; Kiên nghỉ 84 sau chạy 128; Trâm nghỉ 92 sau chạy 124.","en":"Sample heart rate table (beats/min): Ha 80 resting, 116 after run; Kien 84, 128; Tram 92, 124."}}),
        q("s3-pc-table-de2", "s3-pulse-count", 1,
          {"vi":"Nhìn biểu đồ nhịp tim giả sử của bé Lâm. Sau khi dừng chạy và ngồi nghỉ lại, nhịp tim Lâm giảm đi bao nhiêu lần/phút?","en":"Look at Lam's sample heart rate chart. After stopping to rest, by how many beats/min did Lam's heart rate drop?"},
          {"vi":"40 lần/phút","en":"40 beats/min"},
          [{"vi":"60 lần/phút","en":"60 beats/min","loi":{"vi":"Số này là phần tăng từ Trước chạy lên Vừa chạy. Đề hỏi phần giảm từ Vừa chạy sang Nghỉ lại.","en":"This is the rise from Before run to Just ran. Find the drop from Just ran to Resting again."}},
            {"vi":"20 lần/phút","en":"20 beats/min","loi":{"vi":"Số này là chênh lệch giữa Nghỉ lại và Trước chạy. Lấy cột Vừa chạy trừ cột Nghỉ lại.","en":"This compares Resting again with Before run. Subtract Resting again from Just ran."}},
            {"vi":"100 lần/phút","en":"100 beats/min","loi":{"vi":"Số này là nhịp tim khi ngồi nghỉ lại, chưa phải phần giảm đi. So hai cột Vừa chạy và Nghỉ lại.","en":"This is the rate after resting, not the drop. Compare the Just ran and Rested bars."}}],
          {"vi":"Vừa chạy xong là 140 lần/phút, ngồi nghỉ lại còn 100 lần/phút. Nhịp tim giảm 140 − 100 = 40 lần/phút.","en":"Just after running it was 140 beats/min, then dropped to 100 while resting. 140 − 100 = 40 beats/min."},
          {"loai":"cot","donVi":{"vi":"lần/phút","en":"beats/min"},"vach":20,"cot":[{"so":80,"nhan":{"vi":"Trước chạy","en":"Before run"}},{"so":140,"nhan":{"vi":"Vừa chạy","en":"Just ran"}},{"so":100,"nhan":{"vi":"Nghỉ lại","en":"Rested"}}],"alt":{"vi":"Biểu đồ cột nhịp tim giả sử của Lâm (lần/phút), mỗi vạch 20: Trước chạy 80, Vừa chạy 140, Nghỉ lại 100.","en":"Bar chart of Lam's sample heart rate (beats/min), step 20: Before run 80, Just ran 140, Rested 100."}}),
        q("s3-sh-hours-de1", "s3-sleep-hours", 1,
          {"vi":"Nhìn hai đồng hồ ghi giờ ngủ giả sử của bé Nhi. Bé Nhi đã ngủ được mấy giờ?","en":"Look at the two clocks showing Nhi's sample sleep times. How many hours did Nhi sleep?"},
          {"vi":"9 giờ","en":"9 hours"},
          [{"vi":"15 giờ","en":"15 hours","loi":{"vi":"Cách này trừ thẳng 22 − 7 mà quên đi qua nửa đêm. Tách mốc 24 giờ rồi cộng giờ sáng.","en":"This subtracted 22 − 7 without crossing midnight. Count to 24:00 first, then add morning hours."}},
            {"vi":"3 giờ","en":"3 hours","loi":{"vi":"Số này trừ 10 − 7 trên mặt đồng hồ kim. Nhớ 10 giờ là buổi tối, còn 7 giờ là sáng hôm sau.","en":"This subtracted 10 − 7 on the clock face. Remember 10 is at night and 7 is the next morning."}},
            {"vi":"10 giờ","en":"10 hours","loi":{"vi":"Kiểm tra lại từ 22 giờ đến 24 giờ là mấy giờ rồi cộng thêm 7 giờ sáng.","en":"Recheck how many hours are from 10 PM to midnight, then add 7 morning hours."}}],
          {"vi":"Tách qua 24 giờ: từ 22 giờ đến 24 giờ là 2 giờ, cộng thêm 7 giờ sáng thành 2 + 7 = 9 giờ.","en":"Split at midnight: from 10 PM to midnight is 2 hours, plus 7 hours to 7 AM makes 2 + 7 = 9 hours."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":0,"nhan":{"vi":"Đi ngủ (22 giờ)","en":"Bedtime (10 PM)"}},{"gio":7,"phut":0,"nhan":{"vi":"Thức dậy (7 giờ sáng)","en":"Wake up (7 AM)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ Đi ngủ chỉ 10 giờ (22 giờ tối), đồng hồ Thức dậy chỉ 7 giờ (7 giờ sáng).","en":"Two analogue clocks: Bedtime shows 10:00 (10 PM), Wake up shows 7:00 (7 AM)."}}),
        q("s3-sh-hours-de2", "s3-sleep-hours", 3,
          {"vi":"Nhìn hai đồng hồ (giả sử): bé Toàn ngủ từ 22 giờ tối đến 5 giờ sáng. Toàn đếm 22 đến 24 giờ là 2 giờ, rồi tính 5 − 2 = 3 giờ. Toàn sai ở đâu?","en":"Look at the clocks (sample): Toan sleeps from 10 PM to 5 AM. Toan counts 2 hours to midnight, then does 5 − 2 = 3 hours. Where is Toan wrong?"},
          {"vi":"Trừ 5 cho 2 thay vì cộng 2 với 5","en":"Subtracting 5 − 2 instead of adding 2 + 5"},
          [{"vi":"Đếm từ 22 giờ đến 24 giờ là 2 giờ bị sai","en":"Counting 2 hours from 10 PM to midnight is wrong","loi":{"vi":"Từ 22 giờ đến 24 giờ đúng là 2 giờ. Xem lại phép tính bước sau khi ghép với 5 giờ sáng.","en":"From 10 PM to midnight really is 2 hours. Check the next step combining it with 5 AM."}},
            {"vi":"Quên lấy thẳng 22 trừ 5 để ra 17 giờ","en":"Forgetting to subtract 22 − 5 to get 17 hours","loi":{"vi":"Không trừ thẳng 22 − 5 khi đi qua nửa đêm. Phải gộp giờ trước nửa đêm và sau nửa đêm.","en":"Never subtract 22 − 5 across midnight. Combine hours before and after midnight."}},
            {"vi":"Không sai, bé Toàn đã ngủ đúng 3 giờ","en":"No mistake, Toan really slept 3 hours","loi":{"vi":"Toàn ngủ 2 giờ trước nửa đêm rồi ngủ thêm 5 giờ sau nửa đêm. Hai khoảng thời gian phải cộng lại.","en":"Toan slept 2 hours before midnight plus 5 hours after. Two sleep parts must be added together."}}],
          {"vi":"Hai khoảng ngủ trước và sau nửa đêm phải cộng lại: 2 + 5 = 7 giờ, không phải trừ.","en":"The sleep before and after midnight must be added: 2 + 5 = 7 hours, not subtracted."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":0,"nhan":{"vi":"Đi ngủ (22 giờ)","en":"Bedtime (10 PM)"}},{"gio":5,"phut":0,"nhan":{"vi":"Thức dậy (5 giờ sáng)","en":"Wake up (5 AM)"}}],"alt":{"vi":"Hai đồng hồ kim: Đi ngủ chỉ 10 giờ (22 giờ tối), Thức dậy chỉ 5 giờ (5 giờ sáng).","en":"Two analogue clocks: Bedtime shows 10:00 (10 PM), Wake up shows 5:00 (5 AM)."}}),
        q("s3-sh-enough-de1", "s3-sleep-hours", 0,
          {"vi":"Giả sử biểu đồ ghi số giờ ngủ mỗi đêm của bốn bạn lớp 3. Có mấy bạn ngủ đủ mức 9–12 giờ cho não nghỉ ngơi?","en":"Suppose the chart shows nightly sleep hours for four third graders. How many get the 9–12 hours needed for brain rest?"},
          {"vi":"2 bạn","en":"2 students"},
          [{"vi":"3 bạn","en":"3 students","loi":{"vi":"Số 8 giờ vẫn ít hơn mức 9–12 giờ. Đếm lại các cột có số từ 9 đến 12.","en":"8 hours is still below 9–12 hours. Recount the bars between 9 and 12."}},
            {"vi":"1 bạn","en":"1 student","loi":{"vi":"Mức đủ giấc gồm cả 10 giờ lẫn 12 giờ. Xem lại chiều cao cả bốn cột trên biểu đồ.","en":"Both 10 hours and 12 hours are within 9–12. Check all four bars again."}},
            {"vi":"4 bạn","en":"4 students","loi":{"vi":"Có bạn chỉ ngủ 6 giờ hoặc 8 giờ, chưa tới 9 giờ. So từng cột với mốc 9–12 giờ.","en":"Some sleep 6 or 8 hours, which is under 9. Compare each bar to the 9–12 hour range."}}],
          {"vi":"Chỉ có Cúc (10 giờ) và My (12 giờ) nằm trong mức 9–12 giờ; Duy (8 giờ) và Tâm (6 giờ) chưa đủ giấc.","en":"Only Cuc (10 h) and My (12 h) fall in the 9–12 hour range; Duy (8 h) and Tam (6 h) do not."},
          {"loai":"cot","donVi":{"vi":"giờ","en":"hours"},"vach":2,"cot":[{"so":10,"nhan":{"vi":"Cúc","en":"Cuc"}},{"so":8,"nhan":{"vi":"Duy","en":"Duy"}},{"so":12,"nhan":{"vi":"My","en":"My"}},{"so":6,"nhan":{"vi":"Tâm","en":"Tam"}}],"alt":{"vi":"Biểu đồ cột số giờ ngủ giả sử, mỗi vạch 2 giờ: Cúc 10 giờ, Duy 8 giờ, My 12 giờ, Tâm 6 giờ.","en":"Bar chart of sample sleep hours, step 2 hours: Cuc 10, Duy 8, My 12, Tam 6."}}),
        q("s3-sh-enough-de2", "s3-sleep-hours", 2,
          {"vi":"Bạn Quân nói: \"Sáng nay tớ dậy lúc 6 giờ sáng, chắc chắn tớ ngủ đủ 9–12 giờ rồi.\" Còn thiếu điều gì để biết Quân ngủ đủ giấc không?","en":"Quan says: \"I woke up at 6 AM today, so I definitely got 9–12 hours of sleep.\" What else is needed to know if Quan slept enough?"},
          {"vi":"Giờ bạn Quân đi ngủ tối hôm trước","en":"What time Quan went to bed last night"},
          [{"vi":"Giờ bạn Quân đến trường sáng nay","en":"The time Quan got to school today","loi":{"vi":"Lúc đến trường thì Quân đã dậy rồi. Muốn tính giấc ngủ, cần biết lúc nào bắt đầu ngủ.","en":"Quan was already awake by then. To work out sleep time, find out when the sleep began."}},
            {"vi":"Giờ Quân đặt báo thức cho sáng mai","en":"The alarm time Quan set for tomorrow","loi":{"vi":"Giờ của ngày mai không cho biết giấc ngủ đêm qua. Cần thêm một mốc giờ của đêm qua.","en":"Tomorrow's alarm does not tell about last night. One more time from last night is needed."}},
            {"vi":"Không thiếu gì, dậy lúc 6 giờ là đủ giấc","en":"Nothing missing, waking at 6 AM is enough","loi":{"vi":"Nếu Quân ngủ lúc 23 giờ thì tới 6 giờ chỉ được 7 giờ. Chỉ biết giờ dậy thì chưa tính được.","en":"Going to bed at 11 PM and waking at 6 AM gives only 7 hours. Wake time alone is not enough."}}],
          {"vi":"Muốn tính số giờ ngủ qua nửa đêm, cần biết cả giờ đi ngủ tối hôm trước lẫn giờ thức dậy sáng hôm sau.","en":"To calculate sleep hours across midnight, we need both bedtime the night before and wake-up time."}),
        q("s3-rc-read-de1", "s3-ruler-catch", 2,
          {"vi":"Nhìn chiếc thước đo đoạn rơi giả sử của bé Phúc (tính từ vạch 0 cm). Vạch bắt trên thước bằng bao nhiêu mi-li-mét?","en":"Look at the ruler showing Phuc's sample catch (measured from 0 cm). How many millimetres is the catch mark?"},
          {"vi":"85 mm","en":"85 mm"},
          [{"vi":"80 mm","en":"80 mm","loi":{"vi":"Số này mới đổi 8 cm mà bỏ quên 5 vạch nhỏ phía sau. Cộng thêm phần mi-li-mét lẻ.","en":"This only converted 8 cm and dropped the extra 5 mm. Add the remaining millimetres."}},
            {"vi":"13 mm","en":"13 mm","loi":{"vi":"Cách này cộng 8 + 5 thay vì đổi 1 cm = 10 mm trước. Đổi 8 cm ra mm rồi cộng 5 mm.","en":"This added 8 + 5 instead of converting 1 cm = 10 mm first. Convert 8 cm to mm, then add 5."}},
            {"vi":"95 mm","en":"95 mm","loi":{"vi":"Kiểm tra lại vạch kết thúc nằm giữa 8 cm và 9 cm, chưa tới 9 cm.","en":"Check the mark again: it lies between 8 cm and 9 cm, not past 9 cm."}}],
          {"vi":"Vạch bắt nằm ở 8 cm 5 mm. Đổi 8 cm = 80 mm, cộng thêm 5 mm được 85 mm.","en":"The catch mark is at 8 cm 5 mm. Convert 8 cm = 80 mm, then add 5 mm to get 85 mm."},
          {"loai":"thuoc","dai":12,"tu":0,"den":8.5,"nhan":{"vi":"Đoạn thước rơi","en":"Ruler drop"},"alt":{"vi":"Thước kẻ dài 12 cm, đoạn thước rơi kéo dài từ vạch 0 cm đến vạch 8,5 cm (8 cm 5 mm).","en":"12 cm ruler with the drop segment running from 0 cm to 8.5 cm (8 cm 5 mm)."}}),
        q("s3-rc-read-de2", "s3-ruler-catch", 0,
          {"vi":"Nhìn vạch bắt thước giả sử của bạn Huy (từ 0 cm đến 9 cm 4 mm). Huy ghi kết quả là 13 mm. Bạn Huy làm sai ở đâu?","en":"Look at Huy's sample catch on the ruler (from 0 cm to 9 cm 4 mm). Huy writes 13 mm. Where is Huy wrong?"},
          {"vi":"Cộng 9 + 4 thay vì đổi 9 cm ra 90 mm","en":"Adding 9 + 4 instead of changing 9 cm to 90 mm"},
          [{"vi":"Bỏ quên phần 4 mm nên chỉ ghi 9 cm","en":"Dropping the 4 mm and writing only 9 cm","loi":{"vi":"Huy không bỏ 4 mm mà lại gộp 9 với 4 thành 13. Nhớ quy tắc đổi 1 cm bằng 10 mm.","en":"Huy did not drop 4 mm; Huy added 9 and 4 to get 13. Recall that 1 cm = 10 mm."}},
            {"vi":"Đặt ngón tay bắt đầu từ vạch 0 cm","en":"Starting the fingers at the 0 cm mark","loi":{"vi":"Đặt ngón tay ở vạch 0 cm là đúng quy tắc. Xem lại cách Huy đổi 9 cm 4 mm sang mm.","en":"Starting at 0 cm is the right rule. Check how Huy converted 9 cm 4 mm into mm."}},
            {"vi":"Phải lấy 9 trừ 4 để ra kết quả 5 mm","en":"Should subtract 9 − 4 to get 5 mm","loi":{"vi":"9 cm và 4 mm khác đơn vị nên không trừ trực tiếp. Phải đổi cm sang mm rồi cộng lại.","en":"9 cm and 4 mm have different units. Convert cm to mm first, then add."}}],
          {"vi":"Vì 1 cm = 10 mm nên 9 cm 4 mm = 90 mm + 4 mm = 94 mm; Huy cộng thẳng 9 + 4 = 13 là sai.","en":"Since 1 cm = 10 mm, 9 cm 4 mm = 90 mm + 4 mm = 94 mm; adding 9 + 4 = 13 is wrong."},
          {"loai":"thuoc","dai":12,"tu":0,"den":9.4,"nhan":{"vi":"Vạch bắt của Huy","en":"Huy's catch"},"alt":{"vi":"Thước kẻ dài 12 cm, vạch bắt của Huy kéo dài từ 0 cm đến 9,4 cm (9 cm 4 mm).","en":"12 cm ruler with Huy's catch running from 0 cm to 9.4 cm (9 cm 4 mm)."}}),
        q("s3-rc-react-de1", "s3-ruler-catch", 3,
          {"vi":"Nhìn sơ đồ quá trình phản ứng khi bắt thước của bạn Đạt. Thứ tự các bước của Đạt sai ở đâu?","en":"Look at Dat's reaction steps for catching a falling ruler. What is wrong with Dat's order?"},
          {"vi":"Não phải nhận tin và ra lệnh trước khi tay bóp","en":"The brain must get the message before the hand squeezes"},
          [{"vi":"Tay phải bóp thước trước khi mắt nhìn thấy thước rơi","en":"The hand must squeeze before the eyes see the drop","loi":{"vi":"Mắt phải thấy thước rơi trước tiên. Xem lại hai bước sau xem não hay tay làm việc trước.","en":"Eyes must see the drop first. Check whether the brain or the hand acts next."}},
            {"vi":"Mắt không cần tham gia vào quá trình bắt thước","en":"The eyes are not needed in catching a ruler","loi":{"vi":"Mắt nhìn thấy thước bắt đầu rơi là bước đầu tiên. Kiểm tra lại bước hai và bước ba.","en":"Eyes spotting the drop is the first step. Recheck steps two and three."}},
            {"vi":"Sơ đồ đúng rồi, tay tự bóp trước rồi mới báo não","en":"The order is right; hand squeezes before brain knows","loi":{"vi":"Tay không tự bóp khi chưa có lệnh. Nhớ đường truyền: mắt thấy, não lệnh, tay bắt.","en":"The hand needs a command first. Recall the path: eyes see, brain commands, hand catches."}}],
          {"vi":"Đường phản ứng đúng là: mắt thấy thước rơi → não xử lý và gửi lệnh xuống tay → tay bóp bắt thước.","en":"The right reaction path is: eyes see the drop → brain processes and sends a signal → hand squeezes the ruler."},
          {"loai":"day","o":[{"vi":"Mắt thấy thước rơi","en":"Eyes see ruler drop"},{"vi":"Tay tự bóp thước trước","en":"Hand squeezes ruler first"},{"vi":"Não mới nhận tin","en":"Brain gets signal last"}],"alt":{"vi":"Sơ đồ 3 bước của Đạt: Mắt thấy thước rơi, Tay tự bóp thước trước, Não mới nhận tin.","en":"Dat's 3-step chart: Eyes see ruler drop, Hand squeezes ruler first, Brain gets signal last."}}),
        q("s3-rc-react-de2", "s3-ruler-catch", 1,
          {"vi":"Nhìn bảng kết quả bắt thước giả sử của bé Phương. Lượt nào Phương phản ứng nhanh nhất và nhanh hơn lượt chậm nhất bao nhiêu mm?","en":"Look at Phuong's sample ruler-catch table. Which try was fastest, and by how many mm over the slowest try?"},
          {"vi":"Lượt 2, nhanh hơn 44 mm","en":"Try 2, faster by 44 mm"},
          [{"vi":"Lượt 3, nhanh hơn 44 mm","en":"Try 3, faster by 44 mm","loi":{"vi":"Số mm lớn nghĩa là thước rơi đoạn dài hơn nên phản ứng chậm hơn. Tìm lượt có số mm nhỏ nhất.","en":"A larger mm means the ruler fell farther, so it is slower. Pick the try with the smallest mm."}},
            {"vi":"Lượt 2, nhanh hơn 27 mm","en":"Try 2, faster by 27 mm","loi":{"vi":"27 mm là hiệu giữa Lượt 1 và Lượt 2. Đề hỏi so với lượt chậm nhất là Lượt 3 (162 mm).","en":"27 mm compares Try 1 and Try 2. Compare with the slowest try, Try 3 (162 mm)."}},
            {"vi":"Lượt 1, nhanh hơn 17 mm","en":"Try 1, faster by 17 mm","loi":{"vi":"Lượt 1 chưa phải số mm nhỏ nhất trong bảng. Tìm số nhỏ nhất và số lớn nhất rồi trừ.","en":"Try 1 is not the smallest number in the table. Find the smallest and largest, then subtract."}}],
          {"vi":"Số mm nhỏ nhất là nhanh nhất: Lượt 2 (118 mm) nhanh nhất, Lượt 3 (162 mm) chậm nhất. Hiệu: 162 − 118 = 44 mm.","en":"Smallest mm is fastest: Try 2 (118 mm) is fastest and Try 3 (162 mm) is slowest. 162 − 118 = 44 mm."},
          {"loai":"bang","cot":[{"vi":"Lượt thử","en":"Try"},{"vi":"Vạch bắt","en":"Catch mark"}],"hang":[[{"vi":"Lượt 1","en":"Try 1"},"145 mm"],[{"vi":"Lượt 2","en":"Try 2"},"118 mm"],[{"vi":"Lượt 3","en":"Try 3"},"162 mm"]],"alt":{"vi":"Bảng kết quả bắt thước giả sử của Phương: Lượt 1 là 145 mm, Lượt 2 là 118 mm, Lượt 3 là 162 mm.","en":"Phuong's sample catch table: Try 1 is 145 mm, Try 2 is 118 mm, Try 3 is 162 mm."}})
      ]
    },
    {
      id: "tnxh3-bs-bau-troi", title: {"vi":"TNXH 3 · Bóng nắng, ngày đêm và khí hậu","en":"Science 3 · Shadows, daytime and climate"}, goal: GOAL,
      levels: [
        lv("s3-ss-shadow", "Hướng của bóng nắng", "Which way shadows point"),
        lv("s3-ss-clock", "Giờ và độ dài bóng", "Time and shadow length"),
        lv("s3-ct-read", "Đọc nhiệt kế", "Reading a thermometer"),
        lv("s3-ct-zones", "Ba đới khí hậu", "Three climate zones"),
        lv("s3-dl-time", "Độ dài ban ngày", "How long daytime lasts"),
        lv("s3-dl-season", "Ngày dài, ngày ngắn theo mùa", "Long and short days by season")
      ],
      questions: [
        q("s3-ss-shadow-de1", "s3-sun-shadow", 1,
          {"vi":"Nhìn biểu đồ đo bóng cây cọc trên sân trong ngày nắng (giả sử). Lúc 16 giờ chiều, bóng đổ về phía nào và dài mấy cm?","en":"Look at the chart of a pole's shadow on a sunny day (sample). At 4 PM, which way does the shadow point and how long is it?"},
          {"vi":"Phía đông, dài 100 cm","en":"East, 100 cm long"},
          [{"vi":"Phía tây, dài 100 cm","en":"West, 100 cm long","loi":{"vi":"Độ dài đã đúng, nhưng hướng bóng buổi chiều bị ngược. Nhớ xem buổi chiều Mặt Trời ở phía nào.","en":"The length is right, but the afternoon direction is reversed. Recall where the Sun is in the afternoon."}},
            {"vi":"Phía đông, dài 120 cm","en":"East, 120 cm long","loi":{"vi":"Hướng bóng đã đúng, nhưng số đo này là của cột 8 giờ sáng. Xem lại đúng cột 16 giờ.","en":"The direction is right, but 120 cm is for 8 AM. Read the 4 PM bar again."}},
            {"vi":"Phía tây, dài 60 cm","en":"West, 60 cm long","loi":{"vi":"Số 60 cm là bóng lúc 10 giờ sáng. Đọc cột 16 giờ và nhớ bóng luôn ngược phía Mặt Trời.","en":"60 cm is the 10 AM shadow. Check the 4 PM bar and recall shadows point away from the Sun."}}],
          {"vi":"Lúc 16 giờ chiều, Mặt Trời ở phía tây nên bóng đổ về phía đông; cột 16 giờ trên biểu đồ cao 100 cm.","en":"At 4 PM, the Sun is in the west so the shadow points east; the 4 PM bar reads 100 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":20,"cot":[{"so":120,"nhan":{"vi":"8 giờ","en":"8 AM"}},{"so":60,"nhan":{"vi":"10 giờ","en":"10 AM"}},{"so":20,"nhan":{"vi":"12 giờ","en":"12 PM"}},{"so":100,"nhan":{"vi":"16 giờ","en":"4 PM"}}],"alt":{"vi":"Biểu đồ cột độ dài bóng cây cọc (cm), mỗi vạch 20 cm: 8 giờ là 120 cm, 10 giờ là 60 cm, 12 giờ là 20 cm, 16 giờ là 100 cm.","en":"Bar chart of pole shadow length (cm), step 20 cm: 8 AM is 120 cm, 10 AM is 60 cm, 12 PM is 20 cm, 4 PM is 100 cm."}}),
        q("s3-ss-shadow-de2", "s3-sun-shadow", 3,
          {"vi":"Lúc 8 giờ sáng trời nắng, bạn Quang nhìn bóng chiếc cột rồi ghi: \"Mặt Trời ở phía đông nên bóng cột cũng đổ về phía đông.\" Quang sai ở đâu?","en":"At 8 AM on a sunny morning, Quang looks at a pole's shadow and writes: \"The Sun is east, so the shadow points east too.\" Where is Quang wrong?"},
          {"vi":"Bóng luôn đổ ngược phía Mặt Trời, về phía tây","en":"Shadows always point opposite the Sun, toward the west"},
          [{"vi":"Buổi sáng Mặt Trời mọc ở phía tây chứ không phải đông","en":"In the morning the Sun rises in the west, not east","loi":{"vi":"Mặt Trời mọc ở phía đông vào buổi sáng là đúng. Xem lại bóng đổ cùng phía hay ngược phía Mặt Trời.","en":"The Sun does rise in the east. Check whether shadows fall on the same or opposite side of the Sun."}},
            {"vi":"Lúc 8 giờ sáng Mặt Trời lên cao nên không có bóng","en":"At 8 AM the Sun is high so there is no shadow","loi":{"vi":"8 giờ sáng bóng còn khá dài, không biến mất. Kiểm tra lại hướng bóng so với Mặt Trời.","en":"At 8 AM shadows are still quite long. Check the shadow's direction relative to the Sun."}},
            {"vi":"Bóng buổi sáng luôn đổ về phía bắc chứ không về đông","en":"Morning shadows always point north, never east","loi":{"vi":"Phía bắc không phải là phía ngược lại với phía đông. Con kiểm tra lại hướng ngược nắng nhé.","en":"North is not the opposite of east. Check the direction opposite the Sun again."}}],
          {"vi":"Ánh nắng chiếu từ phía đông sẽ đẩy bóng của vật ngả sang phía đối diện là phía tây.","en":"Sunlight coming from the east casts the pole's shadow toward the opposite side, which is west."}),
        q("s3-ss-clock-de1", "s3-sun-shadow", 0,
          {"vi":"Nhìn hai đồng hồ đo bóng nắng (giả sử): lúc 10 giờ sáng bóng dài 55 cm, lúc 3 giờ chiều bóng dài 95 cm. Hai lần đo cách nhau mấy giờ và bóng dài thêm mấy cm?","en":"Look at the two clocks (sample): at 10 AM the shadow is 55 cm, at 3 PM it is 95 cm. How many hours apart are they and how much longer is the shadow?"},
          {"vi":"Cách 5 giờ, dài thêm 40 cm","en":"5 hours apart, 40 cm longer"},
          [{"vi":"Cách 7 giờ, dài thêm 40 cm","en":"7 hours apart, 40 cm longer","loi":{"vi":"Cách tính giờ này lấy 10 − 3 thay vì đếm qua 12 giờ trưa. Đếm từ 10 giờ sáng đến 3 giờ chiều.","en":"This subtracted 10 − 3 instead of counting past noon. Count from 10 AM to 12 PM, then to 3 PM."}},
            {"vi":"Cách 5 giờ, dài thêm 50 cm","en":"5 hours apart, 50 cm longer","loi":{"vi":"Số giờ đã đúng, nhưng phép trừ độ dài bóng chưa khớp. Thử đặt tính lại 95 − 55.","en":"The hours are right, but the shadow difference is off. Recalculate 95 − 55."}},
            {"vi":"Cách 7 giờ, dài thêm 150 cm","en":"7 hours apart, 150 cm longer","loi":{"vi":"Cách này cộng hai độ dài thay vì trừ và tính sai khoảng giờ qua buổi trưa. Tính lại cả hai phép.","en":"This added the lengths instead of subtracting and miscounted past noon. Redo both steps."}}],
          {"vi":"Từ 10 giờ sáng đến 12 giờ trưa là 2 giờ, thêm 3 giờ chiều thành 5 giờ. Bóng dài thêm 95 − 55 = 40 cm.","en":"From 10 AM to 12 PM is 2 hours, plus 3 hours to 3 PM makes 5 hours. Shadow grew 95 − 55 = 40 cm."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":0,"nhan":{"vi":"Lần 1 (10 giờ sáng)","en":"1st (10 AM)"}},{"gio":3,"phut":0,"nhan":{"vi":"Lần 2 (3 giờ chiều)","en":"2nd (3 PM)"}}],"alt":{"vi":"Hai mặt đồng hồ kim: đồng hồ thứ nhất chỉ 10 giờ đúng (10 giờ sáng), đồng hồ thứ hai chỉ 3 giờ đúng (3 giờ chiều).","en":"Two analogue clocks: the first shows 10:00 (10 AM), the second shows 3:00 (3 PM)."}}),
        q("s3-ss-clock-de2", "s3-sun-shadow", 2,
          {"vi":"Nhìn biểu đồ đo bóng cây cọc trong ngày nắng (giả sử). Bóng lúc 16 giờ dài gấp mấy lần bóng lúc 12 giờ?","en":"Look at the chart of a pole's shadow on a sunny day (sample). How many times as long is the 4 PM shadow as the 12 PM shadow?"},
          {"vi":"Gấp 6 lần","en":"6 times"},
          [{"vi":"Gấp 8 lần","en":"8 times","loi":{"vi":"Số này là so bóng lúc 8 giờ (120 cm) với lúc 12 giờ. Đọc lại đúng cột 16 giờ trên biểu đồ.","en":"This compares 8 AM (120 cm) with 12 PM. Read the 4 PM bar again."}},
            {"vi":"Gấp 4 lần","en":"4 times","loi":{"vi":"Số này là so bóng lúc 10 giờ (60 cm) với lúc 12 giờ. Xem lại cột 16 giờ cao bao nhiêu cm.","en":"This compares 10 AM (60 cm) with 12 PM. Check the height of the 4 PM bar."}},
            {"vi":"Gấp 75 lần","en":"75 times","loi":{"vi":"Cách này lấy 90 trừ 15 thay vì chia. Muốn biết gấp mấy lần, ta làm phép chia.","en":"This subtracted 90 − 15 instead of dividing. Divide to find how many times as long."}}],
          {"vi":"Bóng lúc 16 giờ dài 90 cm, lúc 12 giờ dài 15 cm. Lấy 90 : 15 = 6 lần.","en":"The 4 PM shadow is 90 cm and the 12 PM shadow is 15 cm. 90 ÷ 15 = 6 times."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":15,"cot":[{"so":120,"nhan":{"vi":"8 giờ","en":"8 AM"}},{"so":60,"nhan":{"vi":"10 giờ","en":"10 AM"}},{"so":15,"nhan":{"vi":"12 giờ","en":"12 PM"}},{"so":90,"nhan":{"vi":"16 giờ","en":"4 PM"}}],"alt":{"vi":"Biểu đồ cột độ dài bóng (cm), mỗi vạch 15 cm: 8 giờ là 120 cm, 10 giờ là 60 cm, 12 giờ là 15 cm, 16 giờ là 90 cm.","en":"Bar chart of shadow length (cm), step 15 cm: 8 AM is 120 cm, 10 AM is 60 cm, 12 PM is 15 cm, 4 PM is 90 cm."}}),
        q("s3-dl-time-de1", "s3-day-length", 2,
          {"vi":"Nhìn hai đồng hồ ghi giờ Mặt Trời mọc và lặn (giả sử). Ban ngày hôm đó dài bao nhiêu?","en":"Look at the two clocks for sunrise and sunset (sample). How long is the daytime on that day?"},
          {"vi":"12 giờ 20 phút","en":"12 hours 20 minutes"},
          [{"vi":"13 giờ 40 phút","en":"13 hours 40 minutes","loi":{"vi":"Cách này trừ ngược 45 − 5 mà quên mượn 1 giờ = 60 phút. Thử nhảy từ 5:45 tới 17:45 rồi đếm tiếp.","en":"This subtracted 45 − 5 backwards without borrowing 60 minutes. Jump 5:45 to 17:45, then count on."}},
            {"vi":"12 giờ 40 phút","en":"12 hours 40 minutes","loi":{"vi":"Từ 17 giờ 45 đến 18 giờ 05 là bao nhiêu phút? Đếm từng 5 phút từ 45 lên 60 rồi thêm 5 phút.","en":"How many minutes from 5:45 PM to 6:05 PM? Count from 45 to 60, then add 5."}},
            {"vi":"13 giờ 20 phút","en":"13 hours 20 minutes","loi":{"vi":"Số giờ bị dư 1 giờ vì quên đã mượn 1 giờ khi trừ phút. Kiểm tra lại từ 5:45 tới 17:45.","en":"This has 1 extra hour from forgetting the borrowed hour. Check the jump from 5:45 AM to 5:45 PM."}}],
          {"vi":"Nhảy giờ tròn từ 5:45 đến 17:45 là 12 giờ, thêm 20 phút tới 18:05 thành 12 giờ 20 phút.","en":"Jumping from 5:45 AM to 5:45 PM is 12 hours, plus 20 minutes to 6:05 PM makes 12 hours 20 minutes."},
          {"loai":"dong-ho","mat":[{"gio":5,"phut":45,"nhan":{"vi":"Mọc (5 giờ 45 sáng)","en":"Sunrise (5:45 AM)"}},{"gio":6,"phut":5,"nhan":{"vi":"Lặn (18 giờ 05 chiều)","en":"Sunset (6:05 PM)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ Mọc chỉ 5 giờ 45 sáng, đồng hồ Lặn chỉ 6 giờ 05 chiều (18 giờ 05).","en":"Two analogue clocks: Sunrise shows 5:45 AM, Sunset shows 6:05 PM."}}),
        q("s3-dl-time-de2", "s3-day-length", 0,
          {"vi":"Nhìn bảng giờ Mặt Trời mọc và lặn (giả sử). Ban ngày ở Ngày 1 dài hơn Ngày 2 bao nhiêu phút?","en":"Look at the sunrise and sunset table (sample). How many minutes longer is daytime on Day 1 than on Day 2?"},
          {"vi":"80 phút","en":"80 minutes"},
          [{"vi":"120 phút","en":"120 minutes","loi":{"vi":"120 phút là 2 giờ, nhưng hiệu hai ngày ít hơn 2 giờ. Tính độ dài ban ngày từng dòng rồi trừ lại.","en":"120 minutes is 2 hours, but the gap is less. Find each day's length first, then subtract."}},
            {"vi":"60 phút","en":"60 minutes","loi":{"vi":"Số này mới tính phần giờ tròn, còn sót phần phút lẻ. Tính lại độ dài ban ngày của từng ngày.","en":"This counts only the full hour and leaves out the extra minutes. Work out each day length again."}},
            {"vi":"50 phút","en":"50 minutes","loi":{"vi":"50 phút chỉ là chênh lệch giữa hai giờ mọc. Cần tính trọn độ dài ban ngày của cả hai ngày.","en":"50 minutes is only the gap between sunrises. Compute the full daytime of both days first."}}],
          {"vi":"Ngày 1 dài 12 giờ 40 phút (5:30 → 18:10); Ngày 2 dài 11 giờ 20 phút (6:20 → 17:40). Chênh 1 giờ 20 phút = 80 phút.","en":"Day 1 is 12 h 40 min (5:30 to 18:10); Day 2 is 11 h 20 min (6:20 to 17:40). Difference: 1 h 20 min = 80 minutes."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Mọc","en":"Rise"},{"vi":"Lặn","en":"Set"}],"hang":[[{"vi":"Ngày 1","en":"Day 1"},"5:30","18:10"],[{"vi":"Ngày 2","en":"Day 2"},"6:20","17:40"]],"alt":{"vi":"Bảng giờ Mặt Trời mọc và lặn giả sử: Ngày 1 mọc 5:30 lặn 18:10; Ngày 2 mọc 6:20 lặn 17:40.","en":"Sample sunrise and sunset table: Day 1 rises 5:30, sets 18:10; Day 2 rises 6:20, sets 17:40."}}),
        q("s3-dl-season-de1", "s3-day-length", 3,
          {"vi":"Bảng ghi độ dài ban ngày giả sử ở miền Bắc nước ta vào hai mùa. Mùa A và Mùa B lần lượt là mùa nào?","en":"The table shows sample daytime lengths in northern Vietnam in two seasons. Which seasons are Season A and Season B?"},
          {"vi":"Mùa hè và mùa đông","en":"Summer and winter"},
          [{"vi":"Mùa đông và mùa hè","en":"Winter and summer","loi":{"vi":"Thứ tự hai mùa bị đảo. Nhớ lại ở miền Bắc, mùa nào ban ngày dài hơn 12 giờ.","en":"The seasons are reversed. Recall which season in northern Vietnam has daytime over 12 hours."}},
            {"vi":"Cả hai đều là mùa hè","en":"Both are summer","loi":{"vi":"Mùa B chỉ sáng gần 11 giờ, ngắn hơn 12 giờ nên không phải mùa hè. So lại hai dòng trong bảng.","en":"Season B has under 11 hours of light, shorter than 12 hours. Compare both rows again."}},
            {"vi":"Cả hai đều là mùa đông","en":"Both are winter","loi":{"vi":"Mùa A sáng hơn 13 giờ, dài hơn hẳn mùa đông ở miền Bắc. Xem lại mùa có ngày dài.","en":"Season A has over 13 hours of daylight, much longer than winter. Check which season has long days."}}],
          {"vi":"Ở miền Bắc, mùa hè ban ngày dài hơn 12 giờ (Mùa A: 13 giờ 10 phút), còn mùa đông ngắn hơn 12 giờ (Mùa B: 10 giờ 55 phút).","en":"In northern Vietnam, summer days exceed 12 hours (Season A: 13 h 10 min) and winter days are under 12 hours (Season B: 10 h 55 min)."},
          {"loai":"bang","cot":[{"vi":"Mùa","en":"Season"},{"vi":"Ban ngày","en":"Daytime"}],"hang":[[{"vi":"Mùa A","en":"Season A"},{"vi":"13 giờ 10 phút","en":"13 h 10 min"}],[{"vi":"Mùa B","en":"Season B"},{"vi":"10 giờ 55 phút","en":"10 h 55 min"}]],"alt":{"vi":"Bảng độ dài ban ngày giả sử ở miền Bắc: Mùa A là 13 giờ 10 phút, Mùa B là 10 giờ 55 phút.","en":"Sample daytime table for northern Vietnam: Season A is 13 h 10 min, Season B is 10 h 55 min."}}),
        q("s3-dl-season-de2", "s3-day-length", 1,
          {"vi":"Giả sử một ngày mùa đông ở Hà Nội, Mặt Trời mọc lúc 6 giờ 35 phút sáng. Muốn tính ban ngày hôm đó dài mấy giờ mấy phút, còn thiếu dữ kiện nào?","en":"Suppose on a winter day in Hanoi, the Sun rises at 6:35 AM. What information is still missing to find how long daytime lasts?"},
          {"vi":"Giờ Mặt Trời lặn trong ngày hôm đó","en":"The sunset time on that same day"},
          [{"vi":"Nhiệt độ ngoài trời lúc buổi trưa","en":"The outdoor temperature at noon","loi":{"vi":"Nhiệt độ không giúp tính khoảng thời gian ban ngày. Muốn tính độ dài ban ngày cần hai mốc giờ.","en":"Temperature does not give daytime length. Calculating daytime requires both start and end times."}},
            {"vi":"Phía Mặt Trời mọc vào buổi sáng","en":"Which direction the Sun rises from","loi":{"vi":"Ta đã biết Mặt Trời mọc phía đông, nhưng điều đó không cho ra số giờ sáng. Cần thêm mốc giờ kết thúc.","en":"We already know the Sun rises east, which does not give hours. We need the ending time."}},
            {"vi":"Không thiếu gì, ban ngày luôn dài 12 giờ","en":"Nothing missing, daytime is always 12 hours","loi":{"vi":"Vào mùa đông ở Hà Nội, ban ngày ngắn hơn 12 giờ và thay đổi theo ngày. Phải biết giờ lặn mới tính được.","en":"Winter days in Hanoi are shorter than 12 hours and vary by date. Sunset time is needed."}}],
          {"vi":"Độ dài ban ngày tính từ giờ Mặt Trời mọc đến giờ Mặt Trời lặn, nên biết giờ mọc rồi vẫn cần giờ lặn.","en":"Daytime runs from sunrise to sunset, so knowing sunrise alone still requires the sunset time."}),
        q("s3-ct-read-de1", "s3-climate-temps", 1,
          {"vi":"Nhìn hai nhiệt kế giả sử (mỗi vạch nhỏ là 2 °C). Nơi A nóng hơn Nơi B bao nhiêu °C?","en":"Look at the two sample thermometers (each small mark is 2 °C). How many °C warmer is Place A than Place B?"},
          {"vi":"22 °C","en":"22 °C"},
          [{"vi":"20 °C","en":"20 °C","loi":{"vi":"Kiểm tra lại số đọc trên hai cột đỏ, nhớ mỗi vạch nhỏ ứng với 2 °C.","en":"Recheck the readings on both red columns; remember each small mark is 2 °C."}},
            {"vi":"50 °C","en":"50 °C","loi":{"vi":"Cách này cộng hai nhiệt độ thay vì trừ. Muốn biết nóng hơn bao nhiêu, lấy số lớn trừ số bé.","en":"This added the two temperatures instead of subtracting. Subtract the lower from the higher."}},
            {"vi":"18 °C","en":"18 °C","loi":{"vi":"Thử đọc lại từng vạch 2 °C ở Nơi A (36 °C) và Nơi B (14 °C) rồi trừ lại.","en":"Re-read Place A (36 °C) and Place B (14 °C) by 2 °C marks, then subtract again."}}],
          {"vi":"Nơi A chỉ 36 °C, Nơi B chỉ 14 °C. Nơi A nóng hơn Nơi B là 36 − 14 = 22 °C.","en":"Place A reads 36 °C and Place B reads 14 °C. Place A is warmer by 36 − 14 = 22 °C."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Nơi A","en":"Place A"}},{"do":14,"nhan":{"vi":"Nơi B","en":"Place B"}}],"alt":{"vi":"Hai nhiệt kế độ C (vạch chia 2 °C): Nơi A chỉ 36 °C, Nơi B chỉ 14 °C.","en":"Two Celsius thermometers (2 °C scale): Place A shows 36 °C, Place B shows 14 °C."}}),
        q("s3-ct-read-de2", "s3-climate-temps", 3,
          {"vi":"Nhìn ba nhiệt kế giả sử đo trong cùng một ngày. Nơi nóng nhất cao hơn nơi lạnh nhất bao nhiêu °C?","en":"Look at the three sample thermometers from the same day. How many °C higher is the hottest place than the coldest?"},
          {"vi":"34 °C","en":"34 °C"},
          [{"vi":"18 °C","en":"18 °C","loi":{"vi":"Số này là chênh lệch giữa Nơi X và Nơi Y. Hãy chọn nơi nóng nhất và nơi lạnh nhất.","en":"This is the difference between Place X and Place Y. Pick the hottest and the coldest."}},
            {"vi":"16 °C","en":"16 °C","loi":{"vi":"Số này là chênh lệch giữa Nơi Y và Nơi Z. Xem lại nhiệt kế cao nhất là Nơi X.","en":"This is the difference between Place Y and Place Z. The hottest thermometer is Place X."}},
            {"vi":"42 °C","en":"42 °C","loi":{"vi":"Cách này cộng 38 + 4 thay vì trừ. Lấy nhiệt độ cao nhất trừ nhiệt độ thấp nhất.","en":"This added 38 + 4 instead of subtracting. Subtract the lowest from the highest."}}],
          {"vi":"Nơi nóng nhất là Nơi X (38 °C), nơi lạnh nhất là Nơi Z (4 °C). Hiệu nhiệt độ: 38 − 4 = 34 °C.","en":"The hottest is Place X (38 °C) and the coldest is Place Z (4 °C). Difference: 38 − 4 = 34 °C."},
          {"loai":"nhiet-ke","cot":[{"do":38,"nhan":{"vi":"Nơi X","en":"Place X"}},{"do":20,"nhan":{"vi":"Nơi Y","en":"Place Y"}},{"do":4,"nhan":{"vi":"Nơi Z","en":"Place Z"}}],"alt":{"vi":"Ba nhiệt kế độ C (vạch chia 2 °C): Nơi X chỉ 38 °C, Nơi Y chỉ 20 °C, Nơi Z chỉ 4 °C.","en":"Three Celsius thermometers (2 °C scale): Place X 38 °C, Place Y 20 °C, Place Z 4 °C."}}),
        q("s3-ct-zones-de1", "s3-climate-temps", 0,
          {"vi":"Nhìn ba nhiệt kế đo vào một ngày mùa hè (giả sử). Vùng nào nhiều khả năng thuộc đới ôn hoà?","en":"Look at three thermometers on a summer day (sample). Which zone is most likely in the temperate zone?"},
          {"vi":"Vùng 2 (20 °C)","en":"Zone 2 (20 °C)"},
          [{"vi":"Vùng 1 (4 °C)","en":"Zone 1 (4 °C)","loi":{"vi":"Mùa hè chỉ 4 °C là đặc trưng của vùng gần cực (đới lạnh). Tìm vùng có nhiệt độ ở mức giữa.","en":"4 °C in summer fits a polar cold zone. Look for the zone with a middle temperature."}},
            {"vi":"Vùng 3 (34 °C)","en":"Zone 3 (34 °C)","loi":{"vi":"34 °C là mức nóng nhất, phù hợp với đới nóng gần xích đạo. Tìm vùng có nhiệt độ ôn hoà ở giữa.","en":"34 °C is the hottest, fitting the tropical zone. Find the middle temperature."}},
            {"vi":"Cả Vùng 1 và Vùng 3","en":"Both Zone 1 and Zone 3","loi":{"vi":"Hai vùng này là mức lạnh nhất và nóng nhất. Đới ôn hoà nằm ở khoảng giữa hai đới kia.","en":"Those are the coldest and hottest extremes. The temperate zone sits in between."}}],
          {"vi":"Đới ôn hoà nằm giữa đới nóng (34 °C) và đới lạnh (4 °C), nên Vùng 2 (20 °C) phù hợp nhất.","en":"The temperate zone sits between the hot zone (34 °C) and cold zone (4 °C), matching Zone 2 (20 °C)."},
          {"loai":"nhiet-ke","cot":[{"do":4,"nhan":{"vi":"Vùng 1","en":"Zone 1"}},{"do":20,"nhan":{"vi":"Vùng 2","en":"Zone 2"}},{"do":34,"nhan":{"vi":"Vùng 3","en":"Zone 3"}}],"alt":{"vi":"Ba nhiệt kế độ C (vạch chia 2 °C): Vùng 1 chỉ 4 °C, Vùng 2 chỉ 20 °C, Vùng 3 chỉ 34 °C.","en":"Three Celsius thermometers (2 °C scale): Zone 1 is 4 °C, Zone 2 is 20 °C, Zone 3 is 34 °C."}}),
        q("s3-ct-zones-de2", "s3-climate-temps", 2,
          {"vi":"Một vùng gần xích đạo quanh năm nắng nóng, còn một vùng nằm ở giữa có bốn mùa xuân, hạ, thu, đông rõ rệt. Hai vùng đó lần lượt thuộc đới nào?","en":"One region near the equator is hot all year, and a middle region has four clear seasons. Which two climate zones are they?"},
          {"vi":"Đới nóng và đới ôn hoà","en":"Tropical and temperate zones"},
          [{"vi":"Đới ôn hoà và đới nóng","en":"Temperate and tropical zones","loi":{"vi":"Thứ tự hai đới bị đảo ngược. Đọc lại xem đề nhắc vùng gần xích đạo trước hay sau.","en":"The order is flipped. Check whether the equator region is mentioned first or second."}},
            {"vi":"Đới nóng và đới lạnh","en":"Tropical and polar zones","loi":{"vi":"Đới lạnh nằm gần hai cực và có mùa đông rất rét, không phải vùng ở giữa có bốn mùa rõ rệt.","en":"The polar zone is near the poles and freezing, not the middle zone with four clear seasons."}},
            {"vi":"Đới lạnh và đới ôn hoà","en":"Polar and temperate zones","loi":{"vi":"Gần xích đạo là vùng nóng nhất trên Trái Đất, không phải đới lạnh. Xem lại tên đới thứ nhất.","en":"Near the equator is the warmest zone on Earth, not polar. Recheck the first zone."}}],
          {"vi":"Vùng gần xích đạo thuộc đới nóng; vùng nằm giữa có bốn mùa rõ rệt thuộc đới ôn hoà.","en":"Near the equator is the tropical (hot) zone; the middle zone with four clear seasons is the temperate zone."})
      ]
    },
    {
      id: "tnxh3-bs-di-duong-va-la", title: {"vi":"TNXH 3 · Đi đường an toàn và diện tích lá","en":"Science 3 · Safe travel and leaf area"}, goal: GOAL,
      levels: [
        lv("s3-hf-fit", "Chọn cỡ mũ và cài quai", "Choosing a helmet size and buckling up"),
        lv("s3-hf-protect", "Lớp xốp và mũ đạt chuẩn", "Helmet foam and safety standards"),
        lv("s3-sr-length", "Độ dài đường đến trường", "Length of the way to school"),
        lv("s3-sr-safe", "Chọn đường đi an toàn", "Choosing a safe route"),
        lv("s3-la-count", "Đếm ô để biết diện tích lá", "Counting squares for leaf area"),
        lv("s3-la-shade", "Lá râm, lá nắng, lá dài", "Shade, sun and long leaves")
      ],
      questions: [
        q("s3-hf-fit-de1", "s3-helmet-fit", 2,
          {"vi":"Giả sử vòng đầu bé Đức đo được 55 cm. Nhìn bảng cỡ mũ, Đức nên chọn cỡ nào cho vừa vặn?","en":"Suppose Duc's head measures 55 cm around. Looking at the size chart, which helmet size should Duc choose?"},
          {"vi":"Cỡ Lớn (55–58 cm)","en":"Large (55–58 cm)"},
          [{"vi":"Cỡ Vừa (51–54 cm)","en":"Medium (51–54 cm)","loi":{"vi":"Cỡ này tối đa là 54 cm, nhỏ hơn vòng đầu của Đức. Tìm dòng có chứa số 55 cm.","en":"This size only goes up to 54 cm, smaller than Duc's head. Find the row that includes 55 cm."}},
            {"vi":"Cỡ Nhỏ (47–50 cm)","en":"Small (47–50 cm)","loi":{"vi":"Cỡ này quá chật so với 55 cm. So số 55 với khoảng số đo từng dòng trong bảng.","en":"This size is much too tight for 55 cm. Compare 55 with the range in each row."}},
            {"vi":"Cỡ nào cũng được nếu cài quai chặt","en":"Any size works if strapped tight","loi":{"vi":"Mũ sai cỡ dễ kênh hoặc xoay dù đã cài quai. Cần chọn đúng cỡ khớp với số đo vòng đầu.","en":"A wrong-sized helmet tilts or shifts even when buckled. Match the size to the head measurement."}}],
          {"vi":"Số đo 55 cm nằm trong khoảng 55–58 cm (vượt cỡ Vừa 1 cm) nên Đức cần chọn cỡ Lớn.","en":"55 cm falls in the 55–58 cm range (1 cm above Medium), so Duc needs size Large."},
          {"loai":"bang","cot":[{"vi":"Cỡ mũ","en":"Helmet size"},{"vi":"Vòng đầu","en":"Head size"}],"hang":[[{"vi":"Nhỏ","en":"Small"},"47–50 cm"],[{"vi":"Vừa","en":"Medium"},"51–54 cm"],[{"vi":"Lớn","en":"Large"},"55–58 cm"]],"alt":{"vi":"Bảng cỡ mũ bảo hiểm giả sử gồm 3 dòng: Nhỏ 47–50 cm, Vừa 51–54 cm, Lớn 55–58 cm.","en":"Sample helmet size chart with 3 rows: Small 47–50 cm, Medium 51–54 cm, Large 55–58 cm."}}),
        q("s3-hf-fit-de2", "s3-helmet-fit", 0,
          {"vi":"Nhìn sơ đồ cách đội mũ bảo hiểm của bạn Nga. Bạn Nga làm sai ở bước nào?","en":"Look at Nga's steps for putting on a helmet. Which step did Nga do wrong?"},
          {"vi":"Cài quai rộng 4 ngón tay","en":"Buckling strap with 4 fingers gap"},
          [{"vi":"Đặt vành mũ nằm ngang che trán","en":"Placing the brim flat over forehead","loi":{"vi":"Đặt vành mũ nằm ngang che trán là đúng. Xem lại quy tắc khe hở ở quai cằm.","en":"Keeping the brim flat over the forehead is correct. Check the rule for the chin strap gap."}},
            {"vi":"Để vành cách chân mày 2 ngón tay","en":"Leaving 2 fingers above eyebrows","loi":{"vi":"Cách chân mày khoảng 2 ngón tay là vừa đẹp. Kiểm tra tiếp ô thứ ba trong sơ đồ.","en":"Two fingers above the eyebrows is the right height. Check the third box in the chart."}},
            {"vi":"Chỉnh xong mũ rồi mới lên xe","en":"Adjusting helmet before getting on","loi":{"vi":"Đội và chỉnh xong trước khi lên xe là rất tốt. So lại số ngón tay ở bước cài quai.","en":"Fixing the helmet before boarding is good practice. Recheck the finger count at the strap step."}}],
          {"vi":"Theo quy tắc 2 ngón – 1 ngón, quai dưới cằm chỉ nên vừa khoảng 1 ngón tay; rộng 4 ngón là quá lỏng.","en":"By the 2-finger, 1-finger rule, the chin strap should fit about 1 finger; a 4-finger gap is too loose."},
          {"loai":"day","o":[{"vi":"Đặt mũ ngang trán","en":"Set helmet level"},{"vi":"Cách chân mày 2 ngón","en":"2 fingers above brows"},{"vi":"Cài quai rộng 4 ngón","en":"Strap loose by 4 fingers"},{"vi":"Lên xe cùng bố","en":"Ride with dad"}],"alt":{"vi":"Sơ đồ 4 bước: Đặt mũ ngang trán, Cách chân mày 2 ngón, Cài quai rộng 4 ngón, Lên xe cùng bố.","en":"4-step chart: Set helmet level, 2 fingers above brows, Strap loose by 4 fingers, Ride with dad."}}),
        q("s3-hf-protect-de1", "s3-helmet-fit", 3,
          {"vi":"Giả sử biểu đồ đo độ dày lớp xốp mũ của Quân trước và sau cú ngã mạnh (vỏ ngoài không nứt). Quân nên làm gì?","en":"Suppose the chart shows Quan's helmet foam before and after a hard fall (outer shell not cracked). What should Quan do?"},
          {"vi":"Nhờ bố mẹ thay mũ mới vì xốp đã lún","en":"Ask parents for a new helmet as foam crushed"},
          [{"vi":"Đội tiếp vì vỏ ngoài vẫn còn nguyên vẹn","en":"Keep wearing it since the shell looks fine","loi":{"vi":"Vỏ không nứt không có nghĩa lớp xốp còn nguyên. Nhìn hai cột xem lớp xốp đã mỏng đi mấy mm.","en":"An unbroken shell does not mean intact foam. Check how many mm thinner the foam became."}},
            {"vi":"Nhét thêm bông vào chỗ xốp bị mỏng đi","en":"Stuff cotton where the foam got thinner","loi":{"vi":"Bông xẹp ngay khi va đập nên không thay được lớp xốp chuẩn. Nghĩ xem lớp xốp lún rồi có dùng lại không.","en":"Cotton flattens on impact and cannot replace EPS foam. Recall if crushed foam can be reused."}},
            {"vi":"Phơi mũ ngoài nắng cho lớp xốp phồng lại","en":"Leave it in the sun so foam puffs back","loi":{"vi":"Xốp lún không tự phồng lại, còn nắng gắt làm hại mũ. Chọn cách giữ an toàn nhất cho đầu.","en":"Crushed foam never puffs back, and hot sun damages helmets. Pick the safest option for the head."}}],
          {"vi":"Lớp xốp giảm từ 28 mm xuống 20 mm (lún 8 mm). Xốp chỉ đỡ lực va mạnh tốt một lần nên cần thay mũ mới.","en":"The foam shrank from 28 mm to 20 mm (8 mm crushed). Foam only absorbs one hard impact well, so replace the helmet."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":4,"cot":[{"so":28,"nhan":{"vi":"Trước ngã","en":"Before fall"}},{"so":20,"nhan":{"vi":"Sau ngã","en":"After fall"}}],"alt":{"vi":"Biểu đồ cột độ dày lớp xốp (mm), mỗi vạch 4 mm: Trước ngã 28 mm, Sau ngã 20 mm.","en":"Bar chart of helmet foam thickness (mm), step 4 mm: Before fall 28 mm, After fall 20 mm."}}),
        q("s3-hf-protect-de2", "s3-helmet-fit", 1,
          {"vi":"Mẹ xem một chiếc mũ đi xe máy có vỏ nhựa cứng và quai cài chắc. Còn thiếu điều gì để biết mũ đạt chuẩn?","en":"Mum checks a motorbike helmet with a hard shell and strong strap. What else is needed to know it meets safety standards?"},
          {"vi":"Kiểm tra lớp xốp bên trong và tem CR","en":"Check for inside EPS foam and CR stamp"},
          [{"vi":"Xem vành mũ có che được nắng không","en":"Check if the brim blocks the sun","loi":{"vi":"Che nắng tốt chưa cho biết mũ đỡ va đập ra sao. Nhớ lại bốn đặc điểm của mũ đạt chuẩn.","en":"Blocking the sun does not show how it handles a knock. Recall the four features of a certified helmet."}},
            {"vi":"Thử gập mũ xem có bỏ vừa cặp không","en":"Try folding it to fit inside a backpack","loi":{"vi":"Mũ bảo hiểm chuẩn có vỏ cứng, không gập được. Tìm bộ phận hấp thụ lực và tem chứng nhận.","en":"A real helmet has a rigid shell and cannot fold. Look for the impact-absorbing layer and stamp."}},
            {"vi":"Không thiếu gì, vỏ cứng và quai chắc là đủ","en":"Nothing missing, hard shell and strap suffice","loi":{"vi":"Vỏ cứng và quai chắc mới là hai phần; con nhớ lại mũ đạt chuẩn còn cần gì nữa.","en":"A hard shell and strong strap are only two parts; recall the other two essential safety features."}}],
          {"vi":"Mũ bảo hiểm đạt chuẩn cần đủ vỏ cứng, lớp xốp bên trong, quai chắc và tem hợp quy CR.","en":"A certified helmet needs a hard shell, inner EPS foam, a sturdy strap, and the CR safety stamp."}),
        q("s3-sr-length-de1", "s3-school-route", 1,
          {"vi":"Nhìn sơ đồ tuyến đường đi bộ từ nhà bé Khang đến trường (giả sử). Cả tuyến đường này dài bao nhiêu mét?","en":"Look at the walking route from Khang's home to school (sample). How many metres long is the whole route?"},
          {"vi":"1 070 m","en":"1 070 m"},
          [{"vi":"650 m","en":"650 m","loi":{"vi":"Số này mới cộng hai chặng đầu. Thử cộng thêm chặng thứ ba trên sơ đồ.","en":"This only adds the first two segments. Try adding the third segment on the diagram."}},
            {"vi":"970 m","en":"970 m","loi":{"vi":"Số này bị thiếu 1 trăm khi cộng có nhớ. Đặt tính lại 260 + 390 rồi cộng 420.","en":"This missed carrying 1 hundred. Recalculate 260 + 390, then add 420."}},
            {"vi":"810 m","en":"810 m","loi":{"vi":"Số này mới cộng hai chặng sau. Nhớ cộng đủ cả ba chặng của tuyến đường.","en":"This only adds the last two segments. Make sure to add all three segments."}}],
          {"vi":"Cộng cả ba chặng: 260 + 390 = 650 m; 650 + 420 = 1 070 m.","en":"Add all three segments: 260 + 390 = 650 m; 650 + 420 = 1 070 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Nhà đến Trường","en":"Home to School"},"chang":[{"vi":"260 m","en":"260 m"},{"vi":"390 m","en":"390 m"},{"vi":"420 m","en":"420 m"}]}],"alt":{"vi":"Sơ đồ tuyến đường Nhà đến Trường gồm ba chặng liên tiếp: 260 m, 390 m và 420 m.","en":"Route diagram from Home to School with three consecutive segments: 260 m, 390 m, and 420 m."}}),
        q("s3-sr-length-de2", "s3-school-route", 3,
          {"vi":"Nhìn hai tuyến đường đến trường (giả sử) trên hình. Đường Vàng dài hơn Đường Xanh bao nhiêu mét?","en":"Look at the two sample routes to school. How many metres longer is the Yellow Route than the Green Route?"},
          {"vi":"150 m","en":"150 m"},
          [{"vi":"250 m","en":"250 m","loi":{"vi":"Kiểm tra lại phép cộng Đường Xanh: 540 + 490 có nhớ sang hàng nghìn không nhé.","en":"Recheck the Green Route sum: remember to carry into the thousands for 540 + 490."}},
            {"vi":"850 m","en":"850 m","loi":{"vi":"Số này quên đổi 1 km ra 1 000 m trước khi trừ. Đổi 1 km 180 m ra mét trước nhé.","en":"This forgot to convert 1 km to 1 000 m first. Convert 1 km 180 m to metres before subtracting."}},
            {"vi":"180 m","en":"180 m","loi":{"vi":"Số này mới trừ 1 000 m, chưa tính phần 30 m lẻ của Đường Xanh. Tính lại tổng Đường Xanh.","en":"This only subtracted 1 000 m and ignored the extra 30 m. Recompute the Green Route total."}}],
          {"vi":"Đường Xanh: 540 + 490 = 1 030 m. Đổi Đường Vàng: 1 km 180 m = 1 180 m. Hiệu: 1 180 − 1 030 = 150 m.","en":"Green Route: 540 + 490 = 1 030 m. Yellow Route: 1 km 180 m = 1 180 m. Difference: 1 180 − 1 030 = 150 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường Xanh","en":"Green Route"},"chang":[{"vi":"540 m","en":"540 m"},{"vi":"490 m","en":"490 m"}]},{"ten":{"vi":"Đường Vàng","en":"Yellow Route"},"chang":[{"vi":"1 km","en":"1 km"},{"vi":"180 m","en":"180 m"}]}],"alt":{"vi":"Sơ đồ hai tuyến đường: Đường Xanh gồm 540 m và 490 m; Đường Vàng gồm 1 km và 180 m.","en":"Two routes diagram: Green Route has 540 m and 490 m; Yellow Route has 1 km and 180 m."}}),
        q("s3-sr-safe-de1", "s3-school-route", 0,
          {"vi":"Nhìn bảng hai tuyến đường đi bộ đến trường (giả sử). Con nên cùng người lớn chọn tuyến nào?","en":"Look at the table of two sample walking routes to school. Which route should you take with an adult?"},
          {"vi":"Tuyến B vì có vỉa hè an toàn","en":"Route B because it has a pavement"},
          [{"vi":"Tuyến A vì ngắn hơn 110 m","en":"Route A because it is 110 m shorter","loi":{"vi":"Cách chọn này chỉ nhìn độ dài mà bỏ qua an toàn. Xem cột Vỉa hè ở cả hai dòng.","en":"This choice only looks at distance and ignores safety. Check the Pavement column for both rows."}},
            {"vi":"Tuyến A vì đi nhanh không cần vỉa hè","en":"Route A since walking fast needs no pavement","loi":{"vi":"Đi bộ dưới lòng đường không có vỉa hè rất nguy hiểm. Ưu tiên lối đi an toàn trước.","en":"Walking on a road without a pavement is unsafe. Always put safety ahead of speed."}},
            {"vi":"Hai tuyến đều an toàn như nhau","en":"Both routes are equally safe to walk","loi":{"vi":"Nhìn cột thứ ba trong bảng: một tuyến có vỉa hè còn tuyến kia thì không.","en":"Look at the third column: one route has a pavement and the other does not."}}],
          {"vi":"Dù Tuyến B dài hơn 110 m (960 − 850 = 110 m), nhưng có vỉa hè nên an toàn hơn cho người đi bộ.","en":"Even though Route B is 110 m longer (960 − 850 = 110 m), it has a pavement and is safer for walking."},
          {"loai":"bang","cot":[{"vi":"Tuyến","en":"Route"},{"vi":"Độ dài","en":"Length"},{"vi":"Vỉa hè","en":"Pavement"}],"hang":[[{"vi":"Tuyến A","en":"Route A"},"850 m",{"vi":"Không","en":"No"}],[{"vi":"Tuyến B","en":"Route B"},"960 m",{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng 3 cột hai tuyến đường giả sử: Tuyến A dài 850 m, không có vỉa hè; Tuyến B dài 960 m, có vỉa hè.","en":"3-column table of two routes: Route A is 850 m with no pavement; Route B is 960 m with a pavement."}}),
        q("s3-sr-safe-de2", "s3-school-route", 2,
          {"vi":"Nhìn sơ đồ hai đường đi bộ đến trường (giả sử). Muốn chọn đường an toàn hơn, con còn thiếu thông tin gì?","en":"Look at the two sample walking routes to school. What information is still missing to pick the safer route?"},
          {"vi":"Đường nào có vỉa hè và đèn tín hiệu","en":"Which route has pavements and traffic lights"},
          [{"vi":"Độ dài từng chặng của hai tuyến đường","en":"The length of each segment on both routes","loi":{"vi":"Sơ đồ đã ghi đủ số mét từng chặng rồi. Nghĩ xem yếu tố nào quyết định đường an toàn.","en":"The diagram already lists every segment's length. Think what makes a walking route safe."}},
            {"vi":"Đường nào có nhiều bóng cây mát hơn","en":"Which route has more shady trees","loi":{"vi":"Bóng mát giúp dễ chịu, chưa cho biết người đi bộ có tránh được xe không. Nhớ lại tiêu chí chọn đường đi bộ.","en":"Shade is pleasant, but it does not show if walkers are kept away from traffic. Recall how to choose a walking route."}},
            {"vi":"Không thiếu gì, cứ chọn Đường 1 vì ngắn hơn","en":"Nothing missing, just pick shorter Route 1","loi":{"vi":"Đường ngắn hơn chưa chắc an toàn hơn. Cần biết thêm điều kiện dành cho người đi bộ.","en":"A shorter route is not always safer. We need to know about pedestrian safety features."}}],
          {"vi":"Sơ đồ mới cho biết độ dài (Đường 1 là 760 m, Đường 2 là 850 m), chưa cho biết đường nào có vỉa hè và đèn tín hiệu.","en":"The diagram only gives distances (Route 1 is 760 m, Route 2 is 850 m), not which route has pavements and traffic lights."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường 1","en":"Route 1"},"chang":[{"vi":"350 m","en":"350 m"},{"vi":"410 m","en":"410 m"}]},{"ten":{"vi":"Đường 2","en":"Route 2"},"chang":[{"vi":"420 m","en":"420 m"},{"vi":"430 m","en":"430 m"}]}],"alt":{"vi":"Sơ đồ hai đường giả sử: Đường 1 gồm 350 m và 410 m; Đường 2 gồm 420 m và 430 m.","en":"Two routes diagram: Route 1 has 350 m and 410 m; Route 2 has 420 m and 430 m."}}),
        q("s3-la-count-de1", "s3-leaf-area", 2,
          {"vi":"Nhìn hình chiếc lá đặt trên lưới ô vuông 1 cm² (giả sử, mỗi ô tô kín là 1 cm²). Diện tích chiếc lá là bao nhiêu cm²?","en":"Look at the leaf on the 1 cm² grid (sample, each shaded square is 1 cm²). What is the area of the leaf?"},
          {"vi":"16 cm²","en":"16 cm²"},
          [{"vi":"14 cm²","en":"14 cm²","loi":{"vi":"Số này bị đếm sót 2 ô tô kín. Thử đếm số ô ở từng hàng từ trên xuống rồi cộng lại.","en":"This missed 2 shaded squares. Count the shaded squares row by row from top to bottom."}},
            {"vi":"15 cm²","en":"15 cm²","loi":{"vi":"Số này thiếu 1 ô tô kín ở hàng dưới cùng. Đếm lại đủ cả năm hàng trên lưới.","en":"This missed 1 shaded square on the bottom row. Recount all five rows on the grid."}},
            {"vi":"30 cm²","en":"30 cm²","loi":{"vi":"30 là tổng số ô của cả khung lưới, gồm cả ô trống. Chỉ đếm những ô lá che kín.","en":"30 is every square in the whole grid, including empty ones. Count only the shaded squares."}}],
          {"vi":"Đếm từng hàng từ trên xuống: 2 + 4 + 6 + 3 + 1 = 16 ô vuông 1 cm², vậy diện tích lá là 16 cm².","en":"Count row by row from top to bottom: 2 + 4 + 6 + 3 + 1 = 16 squares of 1 cm², so the area is 16 cm²."},
          {"loai":"luoi","dong":["..##..",".####.","######",".###..","..#..."],"alt":{"vi":"Lưới ô vuông 1 cm² gồm 5 hàng 6 cột có các ô tô kín lần lượt từ trên xuống: 2, 4, 6, 3 và 1 ô.","en":"5-by-6 grid of 1 cm² squares with shaded counts from top to bottom: 2, 4, 6, 3, and 1."}}),
        q("s3-la-count-de2", "s3-leaf-area", 0,
          {"vi":"Bảng ghi số ô một chiếc lá che trên lưới 1 cm² (giả sử). Bạn Lộc cộng 11 + 6 + 5 = 22 cm². Bạn Lộc làm sai ở đâu?","en":"The table shows squares covered by a leaf on a 1 cm² grid (sample). Loc adds 11 + 6 + 5 = 22 cm². Where is Loc wrong?"},
          {"vi":"Cộng thêm cả 5 ô dưới nửa","en":"Adding the 5 under-half squares too"},
          [{"vi":"Cộng thêm cả 6 ô quá nửa","en":"Adding the 6 over-half squares too","loi":{"vi":"Theo quy tắc đếm ô, ô quá nửa được tính. Xem lại loại ô nào cần bỏ qua.","en":"By the counting rule, over-half squares are counted. Check which type should be skipped."}},
            {"vi":"Quên lấy 11 trừ 6 thay vì cộng","en":"Forgetting to subtract 11 − 6 instead","loi":{"vi":"Ô trọn và ô quá nửa phải cộng lại với nhau. Kiểm tra xem Lộc đã cộng thừa dòng nào.","en":"Full and over-half squares must be added together. Check which extra row Loc included."}},
            {"vi":"Tính sai phép cộng 11 + 6 + 5","en":"Adding 11 + 6 + 5 incorrectly","loi":{"vi":"11 + 6 + 5 đúng bằng 22, nhưng quy tắc ước lượng không cộng đủ cả ba dòng.","en":"11 + 6 + 5 does equal 22, but the rule does not include all three rows."}}],
          {"vi":"Quy tắc chỉ cộng ô trọn và ô quá nửa (11 + 6 = 17 cm²), bỏ qua 5 ô bị che dưới nửa.","en":"The rule adds only full and over-half squares (11 + 6 = 17 cm²) and skips the 5 under-half squares."},
          {"loai":"bang","cot":[{"vi":"Loại ô","en":"Square type"},{"vi":"Số ô","en":"Count"}],"hang":[[{"vi":"Ô trọn","en":"Full"},"11"],[{"vi":"Ô quá nửa","en":"Over half"},"6"],[{"vi":"Ô dưới nửa","en":"Under half"},"5"]],"alt":{"vi":"Bảng 2 cột ghi số ô lá che trên lưới 1 cm²: Ô trọn 11, Ô quá nửa 6, Ô dưới nửa 5.","en":"2-column table of squares covered: Full 11, Over half 6, Under half 5."}}),
        q("s3-la-shade-de1", "s3-leaf-area", 3,
          {"vi":"Nhìn biểu đồ tranh đo diện tích hai chiếc lá giả sử trên cùng một cây (mỗi hình ứng với 4 cm²). Lá cành râm lớn hơn lá ngọn nắng bao nhiêu cm²?","en":"Look at the pictograph of two sample leaves from one tree (each icon equals 4 cm²). How many cm² larger is the shade leaf than the sun leaf?"},
          {"vi":"10 cm²","en":"10 cm²"},
          [{"vi":"12 cm²","en":"12 cm²","loi":{"vi":"Kiểm tra lại hàng Lá ngọn nắng có 4 hình rưỡi, nửa hình bằng 2 cm² chứ không bỏ đi.","en":"Check the Sun leaf row: it has 4.5 icons, and half an icon equals 2 cm²."}},
            {"vi":"18 cm²","en":"18 cm²","loi":{"vi":"18 cm² là diện tích của Lá ngọn nắng, chưa phải phần chênh lệch giữa hai lá.","en":"18 cm² is the area of the sun leaf, not the difference between the two leaves."}},
            {"vi":"28 cm²","en":"28 cm²","loi":{"vi":"28 cm² là diện tích của Lá cành râm. Lấy diện tích Lá cành râm trừ Lá ngọn nắng.","en":"28 cm² is the shade leaf's area. Subtract the sun leaf's area from 28 cm²."}}],
          {"vi":"Lá ngọn nắng: 4 hình là 16 cm² thêm nửa hình (2 cm²) bằng 18 cm². Lá cành râm: 7 × 4 = 28 cm². Hiệu: 28 − 18 = 10 cm².","en":"Sun leaf: 4 icons (16 cm²) plus half an icon (2 cm²) = 18 cm². Shade leaf: 7 × 4 = 28 cm². Difference: 28 − 18 = 10 cm²."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"cm²","en":"cm²"},"hang":[{"soHinh":4.5,"nhan":{"vi":"Lá ngọn nắng","en":"Sun leaf"}},{"soHinh":7,"nhan":{"vi":"Lá cành râm","en":"Shade leaf"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình bằng 4 cm²: Lá ngọn nắng có 4 hình rưỡi, Lá cành râm có 7 hình.","en":"Pictograph where each icon equals 4 cm²: Sun leaf has 4.5 icons, Shade leaf has 7 icons."}}),
        q("s3-la-shade-de2", "s3-leaf-area", 1,
          {"vi":"Nhìn bảng đo giả sử hai chiếc lá. Vì sao lá tre dài hơn nhưng diện tích lại nhỏ hơn lá trầu?","en":"Look at the table of two sample leaves. Why is the bamboo leaf longer yet smaller in area than the betel leaf?"},
          {"vi":"Vì lá tre hẹp nên phủ ít ô cm² hơn","en":"Because it is narrow and covers fewer cm² squares"},
          [{"vi":"Vì lá dài hơn thì diện tích luôn nhỏ hơn","en":"Because longer leaves always have smaller areas","loi":{"vi":"Diện tích phụ thuộc cả chiều dài lẫn bề rộng, không phải cứ dài hơn là nhỏ hơn.","en":"Area depends on both length and width; longer does not always mean smaller."}},
            {"vi":"Vì lá tre không thể đo bằng ô vuông cm²","en":"Because bamboo leaves cannot use cm² squares","loi":{"vi":"Mọi chiếc lá có viền cong đều đặt lên lưới 1 cm² để ước lượng diện tích được.","en":"Any curved leaf can be estimated on a 1 cm² grid. Compare width and surface covered."}},
            {"vi":"Vì bảng ghi nhầm, lá 12 cm phải to hơn lá 9 cm","en":"Because the table is wrong; 12 cm must be larger","loi":{"vi":"Bảng không nhầm: lá dài nhưng mảnh có thể phủ ít ô vuông hơn lá ngắn mà bản rộng.","en":"The table is right: a long, thin leaf can cover fewer squares than a shorter, wide leaf."}}],
          {"vi":"Diện tích phụ thuộc cả chiều dài lẫn bề rộng. Lá tre dài 12 cm nhưng hẹp nên chỉ phủ 16 cm², ít hơn lá trầu rộng bản (27 cm²).","en":"Area depends on both length and width. The narrow 12 cm bamboo leaf covers only 16 cm², less than the wider 27 cm² betel leaf."},
          {"loai":"bang","cot":[{"vi":"Lá","en":"Leaf"},{"vi":"Dài","en":"Length"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Lá tre","en":"Bamboo"},"12 cm","16 cm²"],[{"vi":"Lá trầu","en":"Betel"},"9 cm","27 cm²"]],"alt":{"vi":"Bảng đo hai chiếc lá giả sử: Lá tre dài 12 cm, diện tích 16 cm²; Lá trầu dài 9 cm, diện tích 27 cm².","en":"Table of two sample leaves: Bamboo 12 cm long, 16 cm² area; Betel 9 cm long, 27 cm² area."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3BoSung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

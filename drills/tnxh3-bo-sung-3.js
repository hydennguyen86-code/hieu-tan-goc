/* Bộ luyện bổ sung Tự nhiên và Xã hội 3, phần 3: 18 kĩ năng, mỗi kĩ năng 2 câu (thông hiểu, vận dụng).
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

  KL.tnxh3BoSung3Drills = [
    {
      id: "tnxh3-bs-truong-hoc", title: {"vi":"TNXH 3 · Trường học và đôi mắt","en":"Science 3 · School and eye care"}, goal: GOAL,
      levels: [
        lv("s3-ss-safe", "An toàn ở trường", "Staying safe at school"),
        lv("s3-ss-clean", "Giữ vệ sinh ở trường", "Keeping school clean"),
        lv("s3-ec-habit", "Khoảng cách và ánh sáng khi đọc", "Reading distance and light"),
        lv("s3-ec-plan", "Giờ nghỉ mắt, giờ chơi ngoài trời", "Eye breaks and outdoor time"),
        lv("s3-st-know", "Tìm hiểu truyền thống trường", "Learning about school traditions"),
        lv("s3-st-keep", "Giữ gìn truyền thống trường", "Keeping school traditions")
      ],
      questions: [
        q("s3-ss-safe-de1", "s3-school-safety", 1,
          {"vi":"Nhìn bảng an toàn ở trường học. Việc làm nào có nguy cơ gây tai nạn cần dừng ngay?","en":"Look at the school safety table. Which action risks an accident and must stop right away?"},
          {"vi":"Chồm người ra cửa sổ tầng 2","en":"Leaning out the 2nd-floor window"},
          [{"vi":"Đi chậm bên phải ở cầu thang","en":"Walking slowly on the right side of stairs","loi":{"vi":"Đi chậm từng bậc bên phải là cách đi cầu thang an toàn. Xem lại hàng cuối trong bảng.","en":"Walking slowly on the right is safe on stairs. Check the last row of the table."}},
            {"vi":"Đi tránh chỗ sàn hành lang ướt","en":"Avoiding wet spots on the hallway floor","loi":{"vi":"Tránh sàn ướt giúp không bị trượt ngã. Tìm việc làm dễ gây mất thăng bằng trên tầng cao.","en":"Avoiding wet floors prevents slips. Find the action that risks falling from upstairs."}},
            {"vi":"Cả ba việc làm đều an toàn ở trường","en":"All three actions are safe at school","loi":{"vi":"Có một việc ở tầng cao rất dễ làm mất thăng bằng. Đọc kĩ hàng thứ ba trong bảng.","en":"One upstairs action can easily cause a fall. Read the third row closely."}}],
          {"vi":"Chồm người ra cửa sổ tầng 2 rất dễ mất thăng bằng và rơi ngã; cần đứng cách xa mép cửa sổ, lan can.","en":"Leaning out a 2nd-floor window risks losing balance and falling; stay away from window edges and railings."},
          {"loai":"bang","cot":[{"vi":"Khu vực","en":"Area"},{"vi":"Việc làm","en":"Action"}],"hang":[[{"vi":"Cầu thang","en":"Stairs"},{"vi":"Đi chậm phải","en":"Walk slow"}],[{"vi":"Hành lang","en":"Hallway"},{"vi":"Tránh sàn ướt","en":"Avoid wet"}],[{"vi":"Cửa sổ tầng 2","en":"2nd window"},{"vi":"Chồm người ra","en":"Lean outside"}]],"alt":{"vi":"Bảng an toàn ở trường: Cầu thang đi chậm bên phải, Hành lang tránh sàn ướt, Cửa sổ tầng 2 chồm người ra.","en":"School safety table: Stairs walk slow, Hallway avoid wet floor, 2nd-floor window lean outside."}}),
        q("s3-ss-safe-de2", "s3-school-safety", 3,
          {"vi":"Trong giờ trực nhật, bạn Vũ thấy cửa kính trên cao bị mờ nên định trèo lên mặt bàn học lau cho sạch. Bạn Vũ làm sai ở đâu?","en":"During classroom duty, Vu sees a high window is dusty and plans to climb onto a desk to wipe it. Where is Vu wrong?"},
          {"vi":"Trèo lên bàn dễ ngã, việc trên cao để người lớn làm","en":"Climbing desks risks falls; leave high jobs to adults"},
          [{"vi":"Chỉ nên đứng trên ghế gỗ thay vì đứng trên mặt bàn","en":"Should stand on a wooden chair instead of a desk","loi":{"vi":"Đứng trên ghế hay bàn để với lên cao đều rất dễ mất thăng bằng. Học sinh chỉ làm việc vừa sức.","en":"Standing on a chair or desk to reach high risks falling. Students should only do safe tasks."}},
            {"vi":"Cần rủ thêm một bạn cùng trèo lên bàn lau cho nhanh","en":"Should ask a friend to climb up together to finish faster","loi":{"vi":"Hai bạn cùng trèo lên bàn càng dễ chênh vênh và ngã mạnh hơn. Việc trên cao báo thầy cô xử lí.","en":"Two students on a desk makes it even less stable. Report high cleaning tasks to adults."}},
            {"vi":"Không sai, miễn là Vũ cởi giày trước khi trèo lên bàn","en":"No mistake, as long as Vu takes off shoes first","loi":{"vi":"Cởi giày vẫn không tránh được nguy cơ trượt ngã từ trên bàn xuống sàn cứng.","en":"Taking off shoes does not prevent slipping and falling from a desk onto the hard floor."}}],
          {"vi":"Trực nhật an toàn chỉ làm việc vừa sức như quét lớp, xếp bàn ghế; không trèo lên bàn lau cửa kính trên cao.","en":"Safe classroom duty means age-appropriate tasks like sweeping; never climb desks to clean high glass."}),
        q("s3-ss-clean-de1", "s3-school-safety", 0,
          {"vi":"Nhìn sơ đồ các bước sau khi đi vệ sinh ở trường của bạn My. Bạn My làm sai ở chỗ nào?","en":"Look at My's steps after using the school restroom. What did My do wrong?"},
          {"vi":"Rửa tay trước khi nhấn nút xả nước","en":"Washing hands before pressing the flush button"},
          [{"vi":"Dùng xà phòng khi rửa tay ở trường","en":"Using soap when washing hands at school","loi":{"vi":"Rửa tay bằng xà phòng là rất đúng. Kiểm tra lại thứ tự giữa bước rửa tay và bước xả nước.","en":"Washing with soap is right. Check the order between handwashing and flushing."}},
            {"vi":"Nhấn nút xả nước sau khi đi vệ sinh","en":"Pressing the flush button after using the toilet","loi":{"vi":"Xả nước sau khi dùng là việc cần làm, nhưng cần đặt đúng thứ tự trước khi rửa tay.","en":"Flushing is necessary, just make sure it happens before washing your hands."}},
            {"vi":"Không sai, thứ tự nào cũng sạch như nhau","en":"No mistake, either order keeps hands just as clean","loi":{"vi":"Nút xả nước có thể dính vi khuẩn; chạm nút xả sau khi rửa sẽ làm bẩn lại đôi tay.","en":"The flush button can hold germs; touching it after washing gets hands dirty again."}}],
          {"vi":"Nút xả nước có nhiều vi khuẩn nên cần xả nước trước, rồi mới rửa tay bằng xà phòng và lau khô.","en":"The flush button carries germs, so flush first, then wash your hands with soap and dry them."},
          {"loai":"day","o":[{"vi":"Đi vệ sinh xong","en":"Finish using toilet"},{"vi":"Rửa tay với xà phòng","en":"Wash hands with soap"},{"vi":"Nhấn nút xả nước","en":"Press flush button"},{"vi":"Ra khỏi nhà vệ sinh","en":"Leave the restroom"}],"alt":{"vi":"Sơ đồ 4 bước của My: Đi vệ sinh xong, Rửa tay với xà phòng, Nhấn nút xả nước, Ra khỏi nhà vệ sinh.","en":"My's 4-step chart: Finish using toilet, Wash hands with soap, Press flush button, Leave the restroom."}}),
        q("s3-ss-clean-de2", "s3-school-safety", 2,
          {"vi":"Cuối buổi trực nhật, bé Quỳnh quét xong lớp học. Cách xử lí đống rác vừa quét nào giúp lớp sạch và giữ vệ sinh chung?","en":"At the end of classroom duty, Quynh finishes sweeping. How should Quynh handle the swept rubbish to keep the school clean?"},
          {"vi":"Hót gọn bỏ đúng thùng rác rồi rửa tay với xà phòng","en":"Scoop it into the right bin, then wash hands with soap"},
          [{"vi":"Quét gọn rác vào gầm bàn cuối lớp cho khuất mắt","en":"Sweep the rubbish under the back desk out of sight","loi":{"vi":"Giấu rác dưới gầm bàn làm lớp vẫn bẩn và có mùi. Cần hót bỏ vào thùng rác.","en":"Hiding rubbish under desks leaves the room dirty. Scoop it into the bin instead."}},
            {"vi":"Đổ đống rác ra chân cầu thang để cô lao công quét","en":"Dump the rubbish by the stairs for the janitor to sweep","loi":{"vi":"Đổ rác ra cầu thang gây bẩn lối đi chung và dễ trượt ngã. Bỏ rác đúng vào thùng.","en":"Dumping rubbish near stairs dirties shared walkways and can cause slips. Use the bin."}},
            {"vi":"Bỏ rác vào thùng xong chỉ phủi tay vào áo cho sạch bụi","en":"Put it in the bin and just wipe dust off on clothes","loi":{"vi":"Bỏ rác vào thùng là đúng, nhưng sau khi cầm chổi và rác cần rửa tay với xà phòng.","en":"Using the bin is right, but hands still need soap and water after handling rubbish."}}],
          {"vi":"Hót rác bỏ đúng thùng giúp lớp và sân trường sạch sẽ, sau đó rửa tay bằng xà phòng giúp tránh vi khuẩn.","en":"Putting rubbish in the right bin keeps school clean, and washing with soap removes germs afterward."}),
        q("s3-st-know-de1", "s3-school-tradition", 2,
          {"vi":"Nhìn bảng năm thành lập giả sử của hai trường tiểu học. Trường Hoa Sen được thành lập trước trường Bình Minh bao nhiêu năm?","en":"Look at the sample founding years of two primary schools. How many years earlier was Hoa Sen founded than Binh Minh?"},
          {"vi":"8 năm","en":"8 years"},
          [{"vi":"12 năm","en":"12 years","loi":{"vi":"Có thể bị nhầm khi trừ qua mốc năm 2000. Hãy đếm từ 1996 lên 2000 rồi cộng thêm số năm sau đó.","en":"Crossing the year 2000 can cause a borrowing slip. Count from 1996 up to 2000, then add the rest."}},
            {"vi":"6 năm","en":"6 years","loi":{"vi":"Số năm này còn thiếu so với khoảng cách giữa hai năm. Kiểm tra lại số năm từ 2000 đến 2004.","en":"That is too small for the gap between the two years. Re-check the years from 2000 to 2004."}},
            {"vi":"18 năm","en":"18 years","loi":{"vi":"Chênh lệch bị thừa 10 năm do quên nhớ khi đặt tính trừ qua mốc 2000. Thử tính lại cẩn thận.","en":"This is 10 years too high from a regrouping slip across 2000. Recalculate carefully."}}],
          {"vi":"Từ 1996 đến 2000 là 4 năm, từ 2000 đến 2004 là 4 năm nữa; vậy trường Hoa Sen thành lập trước 2004 − 1996 = 8 năm.","en":"From 1996 to 2000 is 4 years, and from 2000 to 2004 is 4 more years, so Hoa Sen was founded 2004 − 1996 = 8 years earlier."},
          {"loai":"bang","cot":[{"vi":"Tên trường","en":"School"},{"vi":"Năm lập","en":"Founded"}],"hang":[["Hoa Sen","1996"],["Bình Minh","2004"]],"alt":{"vi":"Bảng năm thành lập giả sử: Hoa Sen năm 1996, Bình Minh năm 2004.","en":"Sample founding years table: Hoa Sen 1996, Binh Minh 2004."}}),
        q("s3-st-know-de2", "s3-school-tradition", 0,
          {"vi":"Giả sử bạn Ngân đọc thấy tấm ảnh ghi trường Mùa Xuân tổ chức lễ kỉ niệm 25 năm thành lập. Muốn tính trường thành lập năm nào, Ngân còn thiếu thông tin gì?","en":"Suppose Ngan sees a photo of Mua Xuan School's 25th founding anniversary. What information is missing to calculate the school's founding year?"},
          {"vi":"Năm diễn ra lễ kỉ niệm 25 năm đó","en":"The year that 25th anniversary took place"},
          [{"vi":"Số lớp học hiện nay của trường Mùa Xuân","en":"The current number of classes at Mua Xuan","loi":{"vi":"Số lớp học không liên quan đến năm thành lập trường. Cần biết mốc thời gian chụp tấm ảnh kỉ niệm.","en":"The number of classes does not give the founding year. We need the year of the anniversary photo."}},
            {"vi":"Tên cô hiệu trưởng trong tấm ảnh kỉ niệm","en":"The principal's name in the anniversary photo","loi":{"vi":"Biết tên người trong ảnh chưa đủ để tính lùi 25 năm. Cần biết mốc năm diễn ra buổi lễ.","en":"Knowing a person's name does not let us count back 25 years. We need the year of the event."}},
            {"vi":"Không thiếu gì, chỉ cần biết mốc 25 năm là tính được","en":"Nothing missing, 25 years alone is enough","loi":{"vi":"Chỉ biết khoảng cách 25 năm mà không rõ lễ tổ chức vào năm nào thì chưa thể tìm ra năm thành lập.","en":"Knowing a 25-year span without the anniversary year is not enough to find the founding year."}}],
          {"vi":"Muốn tính lùi 25 năm để ra năm thành lập, Ngân cần biết lễ kỉ niệm 25 năm đó diễn ra vào năm nào.","en":"To count back 25 years to the founding year, Ngan needs to know which year the 25th anniversary happened."}),
        q("s3-st-keep-de1", "s3-school-tradition", 3,
          {"vi":"Nhìn bảng cách tham gia hoạt động truyền thống giả sử của ba nhóm học sinh. Cách làm nào chưa đúng?","en":"Look at the sample table of how three student groups joined school tradition activities. Which action is not proper?"},
          {"vi":"Tự ý sờ vào cúp trưng bày ở phòng ảnh","en":"Touching display trophies in the photo room"},
          [{"vi":"Đi giày vừa chân khi thi chạy Hội khoẻ","en":"Wearing well-fitting shoes for Sports Day","loi":{"vi":"Đi giày vừa chân giúp chạy an toàn và tránh chấn thương. Tìm hành động có thể làm hỏng đồ trưng bày.","en":"Well-fitting shoes keep runners safe from injury. Look for an action that risks display items."}},
            {"vi":"Ngồi ngay ngắn lắng nghe trong lễ kỉ niệm","en":"Sitting neatly and listening during the ceremony","loi":{"vi":"Ngồi ngay ngắn và lắng nghe thể hiện sự tôn trọng buổi lễ. Xem lại hàng thứ hai trong bảng.","en":"Sitting neatly and listening shows respect at the ceremony. Check the second row of the table."}},
            {"vi":"Cả ba cách làm trong bảng đều rất đúng","en":"All three actions in the table are proper","loi":{"vi":"Trong phòng truyền thống, học sinh chỉ nên quan sát, không tự ý chạm vào cúp hay hiện vật trưng bày.","en":"In a school history room, students should observe without touching display trophies or artifacts."}}],
          {"vi":"Khi thăm phòng truyền thống, không tự ý sờ vào cúp hay đồ trưng bày để tránh rơi vỡ, hư hại; đi giày vừa và ngồi nghe nghiêm túc đều đúng.","en":"Do not touch display trophies in the tradition room to prevent damage; wearing fit shoes and listening neatly are both proper."},
          {"loai":"bang","cot":[{"vi":"Hoạt động","en":"Activity"},{"vi":"Cách làm","en":"Action"}],"hang":[[{"vi":"Hội khoẻ","en":"Sports Day"},{"vi":"Đi giày vừa","en":"Wear fit shoes"}],[{"vi":"Phòng ảnh","en":"Photo room"},{"vi":"Tự sờ cúp cổ","en":"Touch old cup"}],[{"vi":"Lễ kỉ niệm","en":"Ceremony"},{"vi":"Ngồi lắng nghe","en":"Listen quietly"}]],"alt":{"vi":"Bảng hoạt động truyền thống giả sử: Hội khoẻ đi giày vừa, Phòng ảnh tự sờ cúp cổ, Lễ kỉ niệm ngồi lắng nghe.","en":"Sample tradition table: Sports Day wear fit shoes, Photo room touch old cup, Ceremony listen quietly."}}),
        q("s3-st-keep-de2", "s3-school-tradition", 1,
          {"vi":"Giả sử bạn Đức nói chỉ những học sinh đoạt giải cấp thành phố mới góp phần giữ gìn truyền thống của trường. Nhận xét nào đúng về ý kiến của Đức?","en":"Suppose Duc says only students who win city-level awards help uphold school traditions. Which comment about Duc's idea is right?"},
          {"vi":"Chưa đúng vì học chăm, lễ phép, giữ trường sạch đều góp sức","en":"Incorrect: studying well, politeness, and tidiness all contribute"},
          [{"vi":"Đúng vì chỉ có cúp và giấy khen mới làm đẹp truyền thống","en":"Correct because only trophies and awards build tradition","loi":{"vi":"Truyền thống trường không chỉ có giải thưởng mà còn là nếp sống tốt, lễ phép và đoàn kết của mọi bạn.","en":"School tradition is not only awards; it also includes good habits, politeness, and teamwork by everyone."}},
            {"vi":"Đúng vì học sinh lớp nhỏ chưa thể góp phần cho trường","en":"Correct because younger students cannot contribute yet","loi":{"vi":"Học sinh lớp nào cũng góp sức được bằng việc học chăm, hoà đồng và giữ trường lớp sạch đẹp.","en":"Students of every grade can contribute by studying hard, being kind, and keeping school clean."}},
            {"vi":"Chưa đúng vì chỉ đội văn nghệ mới xây dựng truyền thống","en":"Incorrect because only the arts team builds tradition","loi":{"vi":"Cách nói này vẫn bỏ sót các học sinh khác. Mọi học sinh đều có thể đóng góp bằng việc làm hằng ngày.","en":"That still leaves out other students. Every student can contribute through daily positive actions."}}],
          {"vi":"Mọi học sinh đều góp phần giữ gìn và phát huy truyền thống trường qua việc học chăm, lễ phép, giúp đỡ bạn và giữ trường lớp sạch đẹp.","en":"Every student upholds school traditions by studying diligently, being polite, helping peers, and keeping the school clean."}),
        q("s3-ec-habit-de1", "s3-eye-care", 1,
          {"vi":"Nhìn biểu đồ khoảng cách mắt đến vở giả sử của bốn bạn. Khoảng cách của bạn Linh còn thiếu bao nhiêu cm nữa thì đạt mốc 25 cm đã học?","en":"Look at the sample eye-to-book distance chart for four students. How many more cm does Linh need to reach the 25 cm benchmark?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"5 cm","en":"5 cm","loi":{"vi":"5 cm là phần còn thiếu của bạn Vy. Dóng lại đúng cột bạn Linh trên biểu đồ.","en":"5 cm is what Vy needs. Read Linh's bar on the chart instead."}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"15 cm là khoảng cách hiện tại của Linh, chưa phải phần còn thiếu để tới mốc 25 cm.","en":"15 cm is Linh's current distance, not how much more is needed to reach 25 cm."}},
            {"vi":"40 cm","en":"40 cm","loi":{"vi":"Cách này cộng hai số đo thay vì tìm phần còn thiếu. So sánh cột Linh với mốc 25 cm.","en":"This added the two numbers instead of finding the gap. Compare Linh's bar to 25 cm."}}],
          {"vi":"Cột bạn Linh chỉ 15 cm. Để đạt mốc 25 cm đã học, Linh cần ngồi xa thêm 25 − 15 = 10 cm.","en":"Linh's bar reads 15 cm. To reach the 25 cm benchmark, Linh needs 25 − 15 = 10 cm more."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Linh","en":"Linh"}},{"so":25,"nhan":{"vi":"Quân","en":"Quan"}},{"so":30,"nhan":{"vi":"Huy","en":"Huy"}},{"so":20,"nhan":{"vi":"Vy","en":"Vy"}}],"alt":{"vi":"Biểu đồ cột khoảng cách mắt đến vở giả sử (cm), mỗi vạch 5 cm: Linh 15 cm, Quân 25 cm, Huy 30 cm, Vy 20 cm.","en":"Sample eye-to-book distance chart (cm), step 5 cm: Linh 15, Quan 25, Huy 30, Vy 20."}}),
        q("s3-ec-habit-de2", "s3-eye-care", 3,
          {"vi":"Nhìn bảng góc học tập giả sử của ba bạn. Bạn nào đặt đèn bàn bị chính tay cầm bút che bóng xuống trang vở?","en":"Look at the sample study-desk table for three students. Whose desk lamp casts a hand shadow onto the notebook?"},
          {"vi":"Bình (viết tay phải, đèn bên phải)","en":"Binh (right-handed, lamp on right)"},
          [{"vi":"An (viết tay phải, đèn bên trái)","en":"An (right-handed, lamp on left)","loi":{"vi":"Đèn đặt phía ngược với tay cầm bút sẽ giúp vở sáng rõ, không bị bóng tay che.","en":"A lamp on the opposite side of the writing hand avoids shadows. Find the same-side lamp."}},
            {"vi":"Chi (viết tay trái, đèn bên phải)","en":"Chi (left-handed, lamp on right)","loi":{"vi":"Chi viết tay trái và đặt đèn bên phải là đúng chiều sáng. Tìm bạn đặt đèn cùng phía tay viết.","en":"Chi writes left-handed with the lamp on the right, which is ideal. Find the same-side pair."}},
            {"vi":"Không bạn nào bị che bóng xuống vở","en":"No student casts a shadow on the page","loi":{"vi":"Nếu đèn đặt cùng bên với tay cầm bút, bàn tay sẽ chắn ánh sáng. Kiểm tra lại hàng thứ hai.","en":"A lamp on the same side as the writing hand casts a shadow. Check the second row."}}],
          {"vi":"Đèn bàn cần đặt ngược phía tay cầm bút; Bình viết tay phải mà đặt đèn bên phải nên tay sẽ che bóng xuống vở.","en":"Place the lamp opposite the writing hand; Binh writes right-handed with the lamp on the right, casting a shadow."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Tay viết","en":"Hand"},{"vi":"Đèn bàn","en":"Lamp"}],"hang":[["An",{"vi":"Tay phải","en":"Right"},{"vi":"Bên trái","en":"Left"}],["Bình",{"vi":"Tay phải","en":"Right"},{"vi":"Bên phải","en":"Right"}],["Chi",{"vi":"Tay trái","en":"Left"},{"vi":"Bên phải","en":"Right"}]],"alt":{"vi":"Bảng góc học tập giả sử: An viết tay phải đèn bên trái, Bình viết tay phải đèn bên phải, Chi viết tay trái đèn bên phải.","en":"Sample desk table: An right hand lamp left, Binh right hand lamp right, Chi left hand lamp right."}}),
        q("s3-ec-plan-de1", "s3-eye-care", 0,
          {"vi":"Giả sử bé Nga bắt đầu đọc sách vào buổi tối theo giờ trên đồng hồ và áp dụng quy tắc 20-20-20 (cứ 20 phút nghỉ mắt 20 giây). Lần nghỉ mắt thứ hai là lúc mấy giờ?","en":"Suppose Nga starts reading in the evening at the time shown on the clock and follows the 20-20-20 rule (rest every 20 minutes). What time is the second eye break?"},
          {"vi":"8 giờ 45 phút tối","en":"8:45 PM"},
          [{"vi":"8 giờ 25 phút tối","en":"8:25 PM","loi":{"vi":"Mốc này mới là lần nghỉ mắt thứ nhất sau 20 phút đầu. Cộng thêm một khoảng 20 phút nữa.","en":"That is only the first break after 20 minutes. Add one more 20-minute interval."}},
            {"vi":"8 giờ 35 phút tối","en":"8:35 PM","loi":{"vi":"Số phút cộng thêm chưa đủ hai lần 20 phút. Đếm kĩ hai khoảng 20 phút từ giờ bắt đầu.","en":"The added minutes are less than two 20-minute blocks. Count two 20-minute blocks from the start."}},
            {"vi":"9 giờ 05 phút tối","en":"9:05 PM","loi":{"vi":"Mốc này là sau 60 phút, tức lần nghỉ thứ ba. Đề hỏi lần nghỉ mắt thứ hai.","en":"That is 60 minutes later, which is the third break. Find the second break instead."}}],
          {"vi":"Đồng hồ chỉ 8 giờ 05 phút tối. Lần nghỉ thứ nhất sau 20 phút là 8 giờ 25 phút; lần nghỉ thứ hai sau thêm 20 phút nữa là 8 giờ 45 phút tối.","en":"The clock shows 8:05 PM. The first break is 20 minutes later at 8:25 PM; the second break is 20 minutes after that at 8:45 PM."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":5,"nhan":{"vi":"Bắt đầu (tối)","en":"Start (PM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 8 giờ 05 phút với nhãn Bắt đầu (tối).","en":"Analogue clock showing 8:05 with label Start (PM)."}}),
        q("s3-ec-plan-de2", "s3-eye-care", 2,
          {"vi":"Nhiều bác sĩ mắt khuyên trẻ chơi ngoài trời khoảng 120 phút mỗi ngày. Biểu đồ mới ghi thời gian bé Khoa chơi buổi sáng và trưa (giả sử). Muốn biết Khoa đã đủ 120 phút chưa, còn thiếu điều gì?","en":"Eye doctors recommend about 120 minutes of outdoor play daily. The chart only shows Khoa's morning and noon play (sample). What is missing to know if Khoa reached 120 minutes?"},
          {"vi":"Số phút Khoa chơi ngoài trời vào buổi chiều","en":"Minutes Khoa played outdoors in the afternoon"},
          [{"vi":"Số phút Khoa đọc sách trong nhà vào buổi tối","en":"Minutes Khoa read books indoors at night","loi":{"vi":"Đọc sách trong nhà không tính vào giờ chơi ngoài trời. Cần biết thêm phần chơi ngoài sân còn lại trong ngày.","en":"Indoor reading does not count toward outdoor play. We need the remaining outdoor time of the day."}},
            {"vi":"Khoảng cách từ mắt đến vở của Khoa là mấy cm","en":"Khoa's eye-to-book distance in centimetres","loi":{"vi":"Khoảng cách mắt–vở không cho biết tổng số phút chơi ngoài trời. Xem ngày còn buổi nào chưa ghi.","en":"Eye-to-book distance does not give outdoor minutes. Check which part of the day is missing."}},
            {"vi":"Không thiếu gì, hai buổi sáng và trưa đã đủ 120 phút","en":"Nothing missing, morning and noon already total 120","loi":{"vi":"Hai cột cộng lại mới được 60 phút, chưa tới 120 phút. Còn buổi nào chưa ghi nhỉ?","en":"Adding the two bars gives only 60 minutes, short of 120 minutes. Check which part of the day is not recorded yet."}}],
          {"vi":"Sáng và trưa Khoa mới chơi 45 + 15 = 60 phút, nên cần biết thêm số phút Khoa chơi ngoài trời buổi chiều mới kết luận được.","en":"Morning and noon total only 45 + 15 = 60 minutes, so we still need Khoa's afternoon outdoor minutes."},
          {"loai":"cot","donVi":{"vi":"phút","en":"minutes"},"vach":15,"cot":[{"so":45,"nhan":{"vi":"Buổi sáng","en":"Morning"}},{"so":15,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Biểu đồ cột số phút Khoa chơi ngoài trời giả sử, mỗi vạch 15 phút: Buổi sáng 45 phút, Buổi trưa 15 phút.","en":"Bar chart of Khoa's sample outdoor play (minutes), step 15: Morning 45, Noon 15."}})
      ]
    },
    {
      id: "tnxh3-bs-cong-dong", title: {"vi":"TNXH 3 · Sản xuất, cộng đồng và gom vỏ chai","en":"Science 3 · Local work, community and bottles"}, goal: GOAL,
      levels: [
        lv("s3-lp-groups", "Nông nghiệp, thủ công, công nghiệp", "Farming, handicraft, industry"),
        lv("s3-lp-respect", "Dùng tiết kiệm, quý công người làm", "Using less, valuing work"),
        lv("s3-ca-join", "Chọn việc cộng đồng vừa sức", "Choosing community tasks that fit"),
        lv("s3-ca-safe", "An toàn khi đi hoạt động", "Staying safe at activities"),
        lv("s3-bd-picto", "Đọc biểu đồ tranh", "Reading a pictograph"),
        lv("s3-bd-recycle", "Làm sạch và gom vỏ chai", "Cleaning and collecting bottles")
      ],
      questions: [
        q("s3-lp-groups-de1", "s3-local-production", 2,
          {"vi":"Nhìn bảng ba sản phẩm ở địa phương. Sản phẩm nào thuộc nhóm sản xuất thủ công?","en":"Look at the table of three local products. Which product comes from handicraft production?"},
          {"vi":"Tượng gỗ đục đẽo bằng tay","en":"Wooden statue carved by hand"},
          [{"vi":"Áo sơ mi may hàng loạt bằng máy","en":"Shirt sewn in bulk by machines","loi":{"vi":"May hàng loạt bằng máy móc trong nhà máy thuộc sản xuất công nghiệp. Tìm đồ làm tỉ mỉ bằng tay.","en":"Mass production by factory machines is industrial. Find the item shaped carefully by hand."}},
            {"vi":"Tôm tươi nuôi trong đầm nước","en":"Fresh shrimp raised in a pond","loi":{"vi":"Nuôi trồng thuỷ sản thuộc nhóm sản xuất nông nghiệp. Xem lại sản phẩm làm bằng đôi tay người thợ.","en":"Raising shrimp in ponds is agricultural. Look for the product crafted by hand."}},
            {"vi":"Cả tượng gỗ và áo sơ mi may máy","en":"Both the wooden statue and machine shirt","loi":{"vi":"Áo sơ mi làm hàng loạt bằng máy là công nghiệp, khác với đồ thủ công làm bằng tay.","en":"Machine-made shirts are industrial, unlike handicrafts made mainly by hand."}}],
          {"vi":"Tượng gỗ làm chủ yếu bằng đôi tay khéo léo và dụng cụ đơn giản là thủ công; áo may máy là công nghiệp; tôm nuôi là nông nghiệp.","en":"Hand-carved wooden statues are handicrafts; machine-sewn shirts are industrial; pond-raised shrimp are agricultural."},
          {"loai":"bang","cot":[{"vi":"Sản phẩm","en":"Product"},{"vi":"Cách làm","en":"How made"}],"hang":[[{"vi":"Áo sơ mi","en":"Shirt"},{"vi":"May bằng máy","en":"Machine sewn"}],[{"vi":"Tượng gỗ","en":"Wood statue"},{"vi":"Đục bằng tay","en":"Hand carved"}],[{"vi":"Tôm tươi","en":"Fresh shrimp"},{"vi":"Nuôi trong đầm","en":"Pond raised"}]],"alt":{"vi":"Bảng ba sản phẩm: Áo sơ mi may bằng máy, Tượng gỗ đục bằng tay, Tôm tươi nuôi trong đầm.","en":"Table of three products: Shirt machine sewn, Wood statue hand carved, Fresh shrimp pond raised."}}),
        q("s3-lp-groups-de2", "s3-local-production", 0,
          {"vi":"Mẹ mua bó rau cải tươi trong siêu thị. Bạn Long nói: \"Rau này bán ở siêu thị nên là sản phẩm công nghiệp.\" Bạn Long nhầm ở đâu?","en":"Mum buys fresh greens at a supermarket. Long says: \"These greens are sold in a supermarket, so they are industrial products.\" Where is Long wrong?"},
          {"vi":"Siêu thị chỉ bày bán, còn nông dân trồng ra rau","en":"Supermarkets only sell them; farmers grew the greens"},
          [{"vi":"Rau cải trồng ngoài ruộng là sản phẩm thủ công","en":"Greens grown in fields are handicraft products","loi":{"vi":"Trồng trọt rau củ thuộc nhóm sản xuất nông nghiệp, không phải thủ công.","en":"Growing vegetables in fields is agriculture, not handicraft."}},
            {"vi":"Siêu thị tự chế tạo rau cải bằng máy móc bên trong","en":"Supermarkets make fresh greens using machines inside","loi":{"vi":"Siêu thị là nơi bán hàng, không sản xuất rau bằng máy. Nghĩ xem ai đã trồng ra rau cải.","en":"Supermarkets sell goods rather than making greens by machine. Think who grew the greens."}},
            {"vi":"Không nhầm, cứ đóng gói bán ở siêu thị là công nghiệp","en":"No mistake, anything packed at a supermarket is industrial","loi":{"vi":"Rau quả tươi dù bán ở chợ hay siêu thị vẫn do hoạt động trồng trọt nông nghiệp tạo ra.","en":"Fresh vegetables sold at a market or supermarket still come from agricultural farming."}}],
          {"vi":"Rau cải tươi do người nông dân trồng trọt nên thuộc sản xuất nông nghiệp; siêu thị chỉ là nơi bày bán.","en":"Fresh greens are grown by farmers (agriculture); the supermarket is only the place that sells them."}),
        q("s3-lp-respect-de1", "s3-local-production", 3,
          {"vi":"Nhìn bảng một số việc trong sản xuất và dùng đồ hằng ngày. Việc nào gây hại môi trường cần sửa ngay?","en":"Look at the table of production and daily-use habits. Which action harms the environment and must be fixed?"},
          {"vi":"Xả nước thải chưa xử lí thẳng ra sông","en":"Dumping untreated wastewater into rivers"},
          [{"vi":"Tận dụng giấy trắng còn thừa ở vở cũ","en":"Reusing blank pages left in old notebooks","loi":{"vi":"Tận dụng giấy trắng là thói quen tiết kiệm tốt cho môi trường. Kiểm tra hàng cuối trong bảng.","en":"Reusing blank paper saves resources and helps the environment. Check the last row."}},
            {"vi":"Lấy phần cơm vừa đủ để ăn hết, không bỏ thừa","en":"Taking just enough rice to finish without waste","loi":{"vi":"Ăn hết phần cơm là tiết kiệm và quý công người trồng lúa. Xem lại việc ở dòng thứ ba.","en":"Finishing food respects farmers and avoids waste. Check the third row."}},
            {"vi":"Cả ba việc đều không ảnh hưởng môi trường","en":"None of the three actions harms the environment","loi":{"vi":"Nước thải bẩn chưa qua xử lí sẽ làm ô nhiễm nguồn nước và hại sinh vật. Xem hàng cuối.","en":"Untreated wastewater pollutes rivers and harms fish and crops. Look at the last row."}}],
          {"vi":"Xả nước thải bẩn chưa xử lí thẳng ra sông làm ô nhiễm nước, gây hại cho cá tôm, cây trồng và sức khoẻ con người.","en":"Untreated wastewater pollutes rivers, harming fish, crops, and people's health."},
          {"loai":"bang","cot":[{"vi":"Món đồ / Nơi","en":"Item / Place"},{"vi":"Cách xử lí","en":"Action"}],"hang":[[{"vi":"Vở viết dở","en":"Old notebook"},{"vi":"Tận dụng giấy","en":"Reuse pages"}],[{"vi":"Bữa cơm","en":"Rice meal"},{"vi":"Ăn vừa đủ","en":"No leftovers"}],[{"vi":"Nước thải","en":"Wastewater"},{"vi":"Xả thẳng sông","en":"Dump in river"}]],"alt":{"vi":"Bảng cách xử lí: Vở viết dở tận dụng giấy, Bữa cơm ăn vừa đủ, Nước thải xả thẳng sông.","en":"Action table: Old notebook reuse pages, Rice meal no leftovers, Wastewater dump in river."}}),
        q("s3-lp-respect-de2", "s3-local-production", 1,
          {"vi":"Chiếc nón lá đan tay của bé bị sút một đoạn quai vải nhỏ, còn vành nón vẫn bền đẹp. Cách làm nào thể hiện tiết kiệm và quý công người thợ?","en":"A handmade leaf hat has a loose chin strap, while the brim is still sturdy. Which choice shows saving and respect for the maker?"},
          {"vi":"Nhờ người lớn khâu lại quai để đội tiếp","en":"Ask an adult to sew the strap back on"},
          [{"vi":"Vứt chiếc nón lá đi rồi mua chiếc mũ nhựa mới","en":"Throw the leaf hat away and buy a plastic cap","loi":{"vi":"Nón chỉ hỏng nhẹ ở quai nên bỏ đi sẽ rất lãng phí công sức người thợ thủ công.","en":"Throwing away a hat with a minor loose strap wastes the craftsperson's hard work."}},
            {"vi":"Cứ đội tiếp mà không sửa cho đến khi rách hẳn","en":"Keep wearing it unfixed until it falls apart","loi":{"vi":"Không sửa sớm dễ làm quai đứt hẳn hoặc gió thổi bay hỏng nón. Sửa sớm để giữ nón bền.","en":"Leaving it unfixed can tear it worse or let wind ruin the hat. Repairing early keeps it lasting."}},
            {"vi":"Tự lấy kim khâu sắc nhọn khâu lại một mình","en":"Use a sharp sewing needle alone without asking","loi":{"vi":"Sửa nón là ý tốt nhưng kim nhọn dễ chọc vào tay; nên nhờ người lớn khâu giúp.","en":"Fixing the hat is great, but sharp needles can prick fingers; ask an adult to help."}}],
          {"vi":"Nhờ người lớn sửa chỗ hỏng nhẹ để dùng tiếp vừa an toàn, vừa tiết kiệm và trân trọng công người làm nón.","en":"Asking an adult to repair a minor tear is safe, saves resources, and respects the hat maker."}),
        q("s3-ca-join-de1", "s3-community-action", 1,
          {"vi":"Nhìn bảng các việc dự kiến trong ngày hội cộng đồng. Việc nào vừa sức và an toàn với học sinh lớp 3?","en":"Look at the planned tasks for community day. Which task is age-appropriate and safe for a third grader?"},
          {"vi":"Tưới nước chăm sóc bồn hoa","en":"Watering the flower beds"},
          [{"vi":"Khiêng kệ sách gỗ lớn sang phòng khác","en":"Carrying a heavy wooden bookshelf","loi":{"vi":"Kệ sách lớn rất nặng, quá sức học sinh lớp 3 và dễ làm kẹt tay, đau lưng. Chọn việc nhẹ hơn.","en":"A large bookshelf is too heavy for third graders and risks injury. Pick a lighter task."}},
            {"vi":"Đẩy xe rác đầy nặng ra tận đầu ngõ","en":"Pushing a heavy full rubbish cart to the alley end","loi":{"vi":"Xe rác nặng và gần đường xe cộ nên để người lớn làm. Chọn việc nhẹ vừa sức ở bảng.","en":"A heavy rubbish cart near traffic is a job for adults. Choose the light task in the table."}},
            {"vi":"Cả ba việc đều vừa sức với lớp 3","en":"All three tasks fit third graders","loi":{"vi":"Khiêng kệ nặng và đẩy xe rác đầy đều quá sức trẻ 8–9 tuổi. Chỉ chọn việc nhẹ, an toàn.","en":"Heavy shelves and full carts are too much for 8–9-year-olds. Pick only the safe light task."}}],
          {"vi":"Học sinh lớp 3 nên chọn việc nhẹ, vừa sức như tưới hoa, nhặt lá khô; việc nặng như khiêng kệ, đẩy xe rác để người lớn làm.","en":"Third graders should choose light tasks like watering flowers; leave heavy lifting and carts to adults."},
          {"loai":"bang","cot":[{"vi":"Hoạt động","en":"Activity"},{"vi":"Việc dự kiến","en":"Planned task"}],"hang":[[{"vi":"Vườn hoa","en":"Flower bed"},{"vi":"Tưới nước cây","en":"Water plants"}],[{"vi":"Thư viện","en":"Library"},{"vi":"Khiêng kệ gỗ","en":"Lift bookshelf"}],[{"vi":"Khu phố","en":"Alleyway"},{"vi":"Đẩy xe rác đầy","en":"Push full cart"}]],"alt":{"vi":"Bảng việc dự kiến: Vườn hoa tưới nước cây, Thư viện khiêng kệ gỗ, Khu phố đẩy xe rác đầy.","en":"Planned tasks table: Flower bed water plants, Library lift bookshelf, Alleyway push full cart."}}),
        q("s3-ca-join-de2", "s3-community-action", 3,
          {"vi":"Hưởng ứng ngày hội sẻ chia, bé Hà muốn góp truyện tranh cũ cho thư viện xóm. Cách chuẩn bị nào đúng và tôn trọng người đọc?","en":"For a sharing day, Ha wants to donate old comics to the neighbourhood library. Which preparation is right and respectful?"},
          {"vi":"Chọn truyện sạch, đủ trang và xin phép bố mẹ trước","en":"Pick clean, intact comics and ask parents first"},
          [{"vi":"Gom cả những cuốn rách bìa, mất trang cho được nhiều","en":"Include torn, missing-page books to donate more","loi":{"vi":"Đồ quyên góp cần sạch và còn dùng tốt để người nhận đọc được ngay, không cốt lấy số lượng.","en":"Donated books should be clean and readable, not damaged just to raise the count."}},
            {"vi":"Lấy truyện mới của anh chị ở nhà đem tặng không cần hỏi","en":"Take siblings' new comics to donate without asking","loi":{"vi":"Chỉ tặng đồ của mình hoặc đồ đã xin phép người thân và được bố mẹ đồng ý.","en":"Only donate items with permission from your family and parents."}},
            {"vi":"Viết tên lớp mình thật to lên bìa mỗi cuốn trước khi nộp","en":"Write the class name huge on every cover first","loi":{"vi":"Viết lên bìa làm bẩn sách chung của thư viện. Giữ sách sạch đẹp để mọi người cùng đọc.","en":"Writing on covers ruins shared library books. Keep them clean for everyone."}}],
          {"vi":"Đồ quyên góp cho cộng đồng cần sạch sẽ, nguyên vẹn và được sự đồng ý của bố mẹ để người nhận dùng được ngay.","en":"Community donations should be clean, intact, and approved by parents so readers can enjoy them right away."}),
        q("s3-ca-safe-de1", "s3-community-action", 0,
          {"vi":"Nhìn sơ đồ cách xử lí khi bị lạc lớp ở công viên của bạn Kiên. Bạn Kiên làm sai ở đâu?","en":"Look at Kien's steps when separated from the class in a park. What did Kien do wrong?"},
          {"vi":"Chạy đi khắp nơi và tự về nhà thay vì đứng yên gọi cô","en":"Running around and walking home instead of staying put"},
          [{"vi":"Nhận ra mình đang không thấy cô giáo và các bạn","en":"Noticing the teacher and classmates are out of sight","loi":{"vi":"Nhận ra bị lạc là bước đầu để kịp xử lí. Xem lại hai hành động tiếp theo của Kiên.","en":"Noticing you are separated is the first step. Check Kien's next two actions."}},
            {"vi":"Quên chạy nhanh hơn ra cổng lớn tìm xe buýt","en":"Forgetting to run faster to the gate for a bus","loi":{"vi":"Càng chạy đi xa thì thầy cô càng khó tìm thấy con. Khi bị lạc, cần đứng yên một chỗ.","en":"Running farther makes it harder for teachers to find you. Stay in one spot."}},
            {"vi":"Không sai, tự đi bộ về nhà là cách nhanh nhất","en":"No mistake, walking home alone is the fastest way","loi":{"vi":"Trẻ lớp 3 không tự đi về một mình ngoài đường. Đứng yên, gọi to tên cô hoặc nhờ bảo vệ công viên.","en":"Third graders must not walk home alone. Stay put, shout the teacher's name, or ask park staff."}}],
          {"vi":"Khi bị lạc ở công viên, con đứng yên tại chỗ, gọi to tên cô hoặc nhờ bác bảo vệ mặc đồng phục, không chạy lung tung hay tự về nhà.","en":"If separated in a park, stay put, call out the teacher's name, or ask uniformed park staff; never wander or walk home alone."},
          {"loai":"day","o":[{"vi":"Không thấy cô và lớp","en":"Cannot see teacher"},{"vi":"Chạy khắp công viên tìm","en":"Run all over park"},{"vi":"Tự đi bộ về nhà","en":"Walk home alone"}],"alt":{"vi":"Sơ đồ 3 bước của Kiên: Không thấy cô và lớp, Chạy khắp công viên tìm, Tự đi bộ về nhà.","en":"Kien's 3-step chart: Cannot see teacher, Run all over park, Walk home alone."}}),
        q("s3-ca-safe-de2", "s3-community-action", 2,
          {"vi":"Cuối tuần, một người chưa quen đứng trước cổng rủ bé đi phát quà từ thiện ở khu phố bên cạnh. Bé nên làm gì?","en":"On the weekend, a stranger at the gate invites a child to hand out charity gifts in the next neighbourhood. What should the child do?"},
          {"vi":"Từ chối ngay, vào nơi đông người và báo bố mẹ","en":"Refuse right away, go to a busy area, and tell parents"},
          [{"vi":"Đi theo vì làm từ thiện là việc tốt cho cộng đồng","en":"Go along because charity work helps the community","loi":{"vi":"Chỉ tham gia hoạt động cộng đồng khi có cha mẹ, thầy cô đồng ý và đi cùng; không đi theo người lạ.","en":"Only join community work with parents or teachers; never go with a stranger."}},
            {"vi":"Đứng nói chuyện thêm để hỏi họ tên trường của mình","en":"Keep chatting to ask if they know your school's name","loi":{"vi":"Dù người lạ nói gì cũng không đứng lại trò chuyện hay đi theo. Báo ngay cho người lớn tin cậy.","en":"Do not linger to chat with a stranger. Move to safety and alert a trusted adult."}},
            {"vi":"Rủ thêm một bạn cùng xóm đi theo cho đông vui","en":"Bring a neighbour friend along so there are two kids","loi":{"vi":"Có hai bạn nhỏ đi cùng người lạ vẫn rất nguy hiểm. Phải từ chối và báo bố mẹ ngay.","en":"Even two children going with a stranger is unsafe. Refuse immediately and tell parents."}}],
          {"vi":"Tuyệt đối không đi theo người lạ dù họ nói đi làm từ thiện; cần từ chối ngay, về nơi đông người và báo cha mẹ.","en":"Never go with a stranger even for charity; refuse right away, go where people are, and tell parents."}),
        q("s3-bd-picto-de1", "s3-bottle-drive", 2,
          {"vi":"Nhìn biểu đồ tranh gom vỏ chai sạch của ba lớp (giả sử, mỗi hình ứng với 10 vỏ chai). Cả ba lớp gom được tất cả bao nhiêu vỏ chai?","en":"Look at the clean-bottle pictograph for three classes (sample, each icon equals 10 bottles). How many bottles did all three classes collect?"},
          {"vi":"140 vỏ chai","en":"140 bottles"},
          [{"vi":"14 vỏ chai","en":"14 bottles","loi":{"vi":"Số này mới đếm tổng số hình vẽ mà quên đổi theo chú thích mỗi hình bằng 10 vỏ chai.","en":"This only counted the icons and forgot that each icon stands for 10 bottles."}},
            {"vi":"130 vỏ chai","en":"130 bottles","loi":{"vi":"Số này bỏ quên hai nửa hình ở Lớp 3D và Lớp 3G. Hai nửa hình ghép lại thêm một hình trọn.","en":"This skipped the two half-icons in 3D and 3G. Two half-icons combine into one full icon."}},
            {"vi":"150 vỏ chai","en":"150 bottles","loi":{"vi":"Cách này làm tròn mỗi nửa hình thành một hình trọn. Nhớ mỗi nửa hình chỉ bằng 5 vỏ chai.","en":"This counted each half-icon as a full icon. Remember each half-icon equals 5 bottles."}}],
          {"vi":"Lớp 3D: 45 chai; Lớp 3E: 60 chai; Lớp 3G: 35 chai. Tổng cả ba lớp: 45 + 60 + 35 = 140 vỏ chai.","en":"Class 3D: 45; Class 3E: 60; Class 3G: 35. Total for all three classes: 45 + 60 + 35 = 140 bottles."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"vỏ chai","en":"bottles"},"hang":[{"soHinh":4.5,"nhan":{"vi":"Lớp 3D","en":"Class 3D"}},{"soHinh":6,"nhan":{"vi":"Lớp 3E","en":"Class 3E"}},{"soHinh":3.5,"nhan":{"vi":"Lớp 3G","en":"Class 3G"}}],"alt":{"vi":"Biểu đồ tranh gom vỏ chai giả sử, 1 hình = 10 vỏ chai: Lớp 3D có 4 hình rưỡi, Lớp 3E có 6 hình, Lớp 3G có 3 hình rưỡi.","en":"Bottle pictograph, 1 icon = 10 bottles: Class 3D has 4.5 icons, Class 3E has 6 icons, Class 3G has 3.5 icons."}}),
        q("s3-bd-picto-de2", "s3-bottle-drive", 0,
          {"vi":"Bảng ghi số hình chai vẽ trên biểu đồ tranh giả sử của hai lớp. Muốn tính cả hai lớp gom được tổng cộng bao nhiêu vỏ chai thật, còn thiếu điều gì?","en":"The table lists the number of bottle icons drawn for two classes (sample). What is missing to find the real total of bottles collected?"},
          {"vi":"Chú thích cho biết một hình ứng với mấy vỏ chai","en":"The key showing how many bottles one icon equals"},
          [{"vi":"Số tuần hai lớp đã thực hiện đợt gom chai","en":"How many weeks the two classes collected bottles","loi":{"vi":"Biết số tuần vẫn chưa đổi được số hình vẽ ra số vỏ chai thật. Cần xem giá trị của mỗi hình.","en":"Knowing the number of weeks does not convert icons into real bottles. We need the icon value."}},
            {"vi":"Tổng số hình chai của cả hai lớp trong bảng","en":"The total number of bottle icons in the table","loi":{"vi":"Tổng số hình chai đã cộng được ngay từ bảng. Điều chưa biết là một hình đại diện cho mấy chai.","en":"The total icons can already be added from the table. What is missing is each icon's value."}},
            {"vi":"Không thiếu gì, hai lớp gom được đúng 12 vỏ chai","en":"Nothing missing, the two classes got 12 bottles","loi":{"vi":"12 là số hình vẽ, chưa chắc là số vỏ chai thật vì một hình có thể bằng 5, 10 hoặc 20 chai.","en":"12 is the icon count, not necessarily real bottles since one icon might stand for 5, 10, or 20."}}],
          {"vi":"Khi đọc biểu đồ tranh, luôn phải có chú thích \"1 hình = ?\" mới đổi số hình vẽ ra số vỏ chai thật được.","en":"Reading a pictograph always requires the key (1 icon = ?) to convert drawn icons into real bottle counts."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Số hình vẽ","en":"Icons drawn"}],"hang":[[{"vi":"Lớp 3A","en":"Class 3A"},{"vi":"5 hình","en":"5 icons"}],[{"vi":"Lớp 3B","en":"Class 3B"},{"vi":"7 hình","en":"7 icons"}]],"alt":{"vi":"Bảng số hình chai trên biểu đồ tranh giả sử: Lớp 3A có 5 hình, Lớp 3B có 7 hình.","en":"Table of drawn bottle icons: Class 3A has 5 icons, Class 3B has 7 icons."}}),
        q("s3-bd-recycle-de1", "s3-bottle-drive", 3,
          {"vi":"Nhìn sơ đồ chuẩn bị vỏ chai nhựa theo hướng dẫn điểm thu gom của bạn Thảo. Bạn Thảo làm sai hoặc thiếu ở bước nào?","en":"Look at Thao's steps for preparing plastic bottles for recycling. Which step did Thao do wrong?"},
          {"vi":"Vặn chặt nắp, không bóp dẹp thân chai","en":"Screwing the cap tight without flattening the bottle"},
          [{"vi":"Đổ hết nước ngọt còn thừa trong chai ra ngoài","en":"Pouring out all leftover drink from the bottle","loi":{"vi":"Đổ hết nước thừa giúp tránh mùi hôi và kiến ruồi là rất đúng. Kiểm tra ô thứ ba.","en":"Emptying leftover liquid prevents odours and bugs. Check the third box in the chart."}},
            {"vi":"Tráng sạch vỏ chai và để ráo trước khi gom","en":"Rinsing the bottle clean and letting it drain","loi":{"vi":"Tráng sạch và để ráo giúp chai dễ tái chế hơn. Xem lại bước xử lí nắp và thân chai.","en":"Rinsing and draining helps recycling. Check the step about the cap and bottle body."}},
            {"vi":"Bỏ vỏ chai đã chuẩn bị vào thùng thu gom","en":"Placing the prepared bottle in the collection bin","loi":{"vi":"Bỏ vào thùng thu gom là bước cuối đúng. Nhớ lại cách xử lí nắp chai và thân chai ở bước ba.","en":"Putting it in the bin is the right final step. Recall what to do with the cap and body."}}],
          {"vi":"Nắp chai thường khác loại nhựa thân chai nên cần tháo để riêng, và bóp dẹp thân chai giúp thùng thu gom gọn hơn.","en":"Bottle caps are often a different plastic so separate them, and flattening bottles saves bin space."},
          {"loai":"day","o":[{"vi":"Đổ hết nước thừa","en":"Pour out liquid"},{"vi":"Tráng sạch để ráo","en":"Rinse and drain"},{"vi":"Vặn chặt nắp, không bóp","en":"Cap tight, unflattened"},{"vi":"Bỏ vào thùng gom","en":"Put in bin"}],"alt":{"vi":"Sơ đồ 4 bước của Thảo: Đổ hết nước thừa, Tráng sạch để ráo, Vặn chặt nắp không bóp, Bỏ vào thùng gom.","en":"Thao's 4-step chart: Pour out liquid, Rinse and drain, Cap tight unflattened, Put in bin."}}),
        q("s3-bd-recycle-de2", "s3-bottle-drive", 1,
          {"vi":"Lớp 3H gom vỏ chai sạch trong 3 tuần như biểu đồ (giả sử). Biết 20 vỏ chai sạch đổi được 1 chậu cây nhỏ. Cả 3 tuần lớp đổi được mấy chậu cây?","en":"Class 3H collected clean bottles over 3 weeks as shown (sample). Every 20 bottles trade for 1 small plant. How many plants can the class get?"},
          {"vi":"7 chậu cây","en":"7 plants"},
          [{"vi":"5 chậu cây","en":"5 plants","loi":{"vi":"Số này mới tính tổng hai tuần đầu. Cộng đủ số vỏ chai của cả ba tuần rồi chia cho 20.","en":"This only counted the first two weeks. Add all three weeks before dividing by 20."}},
            {"vi":"3 chậu cây","en":"3 plants","loi":{"vi":"3 chậu chỉ là số cây đổi từ riêng Tuần 2. Hãy gom tổng cả ba tuần lại rồi đổi.","en":"3 plants only comes from Week 2 alone. Combine all three weeks first."}},
            {"vi":"14 chậu cây","en":"14 plants","loi":{"vi":"Số này chia theo mức 10 chai mỗi chậu. Đọc lại đề xem cần bao nhiêu vỏ chai cho một chậu cây.","en":"This used 10 bottles per plant. Recheck how many bottles are needed for one plant."}}],
          {"vi":"Tổng 3 tuần: 40 + 60 + 40 = 140 vỏ chai. Cứ 20 vỏ đổi 1 chậu nên lớp đổi được 140 : 20 = 7 chậu cây.","en":"Three-week total: 40 + 60 + 40 = 140 bottles. At 20 bottles per plant, 140 ÷ 20 = 7 plants."},
          {"loai":"cot","donVi":{"vi":"vỏ chai","en":"bottles"},"vach":20,"cot":[{"so":40,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":60,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":40,"nhan":{"vi":"Tuần 3","en":"Week 3"}}],"alt":{"vi":"Biểu đồ cột số vỏ chai sạch lớp 3H, mỗi vạch 20 chai: Tuần 1 là 40, Tuần 2 là 60, Tuần 3 là 40.","en":"Bar chart of Class 3H clean bottles, step 20: Week 1 is 40, Week 2 is 60, Week 3 is 40."}})
      ]
    },
    {
      id: "tnxh3-bs-gia-dinh-tham-quan", title: {"vi":"TNXH 3 · Họ hàng, di tích và bảo tàng","en":"Science 3 · Family, landmarks and museums"}, goal: GOAL,
      levels: [
        lv("s3-lm-tell", "Di tích và cảnh quan thiên nhiên", "Historic sites and natural places"),
        lv("s3-lm-care", "Cư xử khi tham quan", "Good manners when visiting"),
        lv("s3-mv-time", "Giờ tham quan", "Visiting times"),
        lv("s3-mv-ticket", "Tiền vé và khoản chi", "Tickets and costs"),
        lv("s3-fr-kin", "Họ nội, họ ngoại", "Both sides of the family"),
        lv("s3-fr-days", "Ngày kỉ niệm của gia đình", "Family special days")
      ],
      questions: [
        q("s3-fr-kin-de1", "s3-family-relatives", 1,
          {"vi":"Nhìn bảng danh sách người thân giả sử trong gia đình bé Nam. Những ai trong bảng thuộc họ ngoại của Nam?","en":"Look at the sample list of Nam's relatives. Who in the table belongs to Nam's maternal side (ho ngoai)?"},
          {"vi":"Cậu Minh và Dì Lan","en":"Uncle Minh and Aunt Lan"},
          [{"vi":"Bà nội và Bác Hoa","en":"Grandma and Aunt Hoa","loi":{"vi":"Bà nội và Bác Hoa đều ở bên bố nên thuộc họ nội. Họ ngoại là những người thân bên mẹ.","en":"Grandma and Aunt Hoa are on Dad's side (paternal). Maternal relatives are on Mum's side."}},
            {"vi":"Bà nội, Bác Hoa và Dì Lan","en":"Grandma, Aunt Hoa, and Aunt Lan","loi":{"vi":"Không phân chia họ nội, họ ngoại theo nam hay nữ. Hãy xem trong bảng ai là người thân bên mẹ.","en":"Family sides are not split by gender. Check the table for relatives on Mum's side."}},
            {"vi":"Chỉ có Dì Lan vì cậu là nam giới","en":"Only Aunt Lan because an uncle is male","loi":{"vi":"Em trai của mẹ vẫn thuộc họ ngoại dù là nam giới. Kiểm tra lại cả hai người bên mẹ trong bảng.","en":"Mum's brother is still on the maternal side even though he is male. Include both relatives on Mum's side."}}],
          {"vi":"Họ ngoại gồm người thân bên mẹ; theo bảng, Cậu Minh (em trai mẹ) và Dì Lan (em gái mẹ) đều thuộc họ ngoại của Nam.","en":"Maternal relatives are on Mum's side; in the table, Uncle Minh (Mum's brother) and Aunt Lan (Mum's sister) are maternal relatives."},
          {"loai":"bang","cot":[{"vi":"Người thân","en":"Relative"},{"vi":"Quan hệ","en":"Relation"}],"hang":[[{"vi":"Bà nội","en":"Grandma"},{"vi":"Mẹ của bố","en":"Dad's mum"}],[{"vi":"Cậu Minh","en":"Uncle Minh"},{"vi":"Em trai mẹ","en":"Mum's bro"}],[{"vi":"Bác Hoa","en":"Aunt Hoa"},{"vi":"Chị gái bố","en":"Dad's sis"}],[{"vi":"Dì Lan","en":"Aunt Lan"},{"vi":"Em gái mẹ","en":"Mum's sis"}]],"alt":{"vi":"Bảng người thân giả sử của Nam: Bà nội (mẹ của bố), Cậu Minh (em trai mẹ), Bác Hoa (chị gái bố), Dì Lan (em gái mẹ).","en":"Sample relatives table for Nam: Grandma (Dad's mum), Uncle Minh (Mum's bro), Aunt Hoa (Dad's sis), Aunt Lan (Mum's sis)."}}),
        q("s3-fr-kin-de2", "s3-family-relatives", 3,
          {"vi":"Giả sử bạn Quân và em họ Trang có chung ông bà nội. Bố của Quân là anh ruột của bố bạn Trang. Vậy Quân gọi bố của Trang là gì?","en":"Suppose Quan and his cousin Trang share paternal grandparents. Quan's father is the older brother of Trang's father. What does Quan call Trang's father?"},
          {"vi":"Gọi là chú","en":"Paternal younger uncle (chu)"},
          [{"vi":"Gọi là cậu","en":"Maternal uncle (cau)","loi":{"vi":"Cậu là anh hoặc em trai của mẹ. Ở đây bố bạn Trang là em trai của bố bạn Quân.","en":"Cau is Mum's brother. Here, Trang's father is the younger brother of Quan's father."}},
            {"vi":"Gọi là bác","en":"Older uncle (bac)","loi":{"vi":"Bác dùng để gọi anh trai của bố; còn bố Trang là em trai của bố Quân.","en":"Bac is used for Dad's older brother, while Trang's father is Dad's younger brother."}},
            {"vi":"Gọi là dượng","en":"Uncle by marriage (duong)","loi":{"vi":"Dượng thường dùng cho chồng của cô hoặc dì, không phải em trai ruột của bố.","en":"Duong is usually an aunt's husband, not Dad's blood younger brother."}}],
          {"vi":"Bố của Quân là anh ruột của bố Trang, nên bố Trang là em trai ruột của bố Quân; theo cách gọi thông thường, Quân gọi là chú.","en":"Quan's father is older, so Trang's father is the younger brother of Quan's father, whom Quan calls chu."}),
        q("s3-fr-days-de1", "s3-family-relatives", 0,
          {"vi":"Nhìn bảng các việc chuẩn bị giả sử cho sinh nhật bà ngoại. Việc nào học sinh lớp 3 không nên tự làm một mình để giữ an toàn?","en":"Look at the sample prep table for Grandma's birthday. Which task should a Grade 3 student not do alone for safety?"},
          {"vi":"Tự dùng bật lửa châm nến trên bánh","en":"Lighting the birthday candles with fire alone"},
          [{"vi":"Tự vẽ thiệp chúc mừng để tặng bà","en":"Drawing a handmade birthday card for grandma","loi":{"vi":"Vẽ thiệp là việc nhẹ nhàng, an toàn và rất ý nghĩa. Tìm việc có liên quan đến lửa nóng.","en":"Drawing a card is safe and thoughtful. Look for the task that involves open flame."}},
            {"vi":"Dùng khăn sạch lau bàn ăn đón khách","en":"Wiping the dining table clean for guests","loi":{"vi":"Lau bàn ăn là việc vừa sức để phụ giúp gia đình. Kiểm tra lại việc cuối trong bảng.","en":"Wiping the table is a safe, helpful chore. Check the last task in the table."}},
            {"vi":"Cả ba việc đều an toàn để tự làm","en":"All three tasks are safe to do alone","loi":{"vi":"Trẻ nhỏ tự dùng lửa hoặc bật lửa rất dễ bị bỏng. Việc liên quan đến lửa cần để người lớn làm.","en":"Using fire or a lighter alone risks burns. Tasks with flame should be left to adults."}}],
          {"vi":"Học sinh lớp 3 không nên tự châm nến, dùng bật lửa vì dễ bỏng; hãy nhờ người lớn làm việc liên quan đến lửa và chọn việc nhẹ như vẽ thiệp, lau bàn.","en":"Grade 3 students should not light candles alone due to burn risk; leave flame to adults and help with safe tasks like cards or wiping tables."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Task"},{"vi":"Chuẩn bị","en":"Prep"}],"hang":[[{"vi":"Vẽ thiệp","en":"Draw card"},{"vi":"Tặng bà","en":"For grandma"}],[{"vi":"Lau bàn ăn","en":"Wipe table"},{"vi":"Đón khách","en":"For guests"}],[{"vi":"Châm nến","en":"Light candle"},{"vi":"Bánh sinh nhật","en":"Birthday cake"}]],"alt":{"vi":"Bảng chuẩn bị sinh nhật bà ngoại giả sử: Vẽ thiệp tặng bà, Lau bàn ăn đón khách, Châm nến bánh sinh nhật.","en":"Sample prep table for Grandma's birthday: Draw card for grandma, Wipe table for guests, Light candle on birthday cake."}}),
        q("s3-fr-days-de2", "s3-family-relatives", 2,
          {"vi":"Dịp ngày giỗ ông cố, họ hàng xa gần về sum họp và kể nhiều chuyện xưa của gia đình. Cách cư xử nào thể hiện sự kính trọng và gắn bó?","en":"At a great-grandfather's memorial gathering, relatives meet and share family stories. Which behaviour shows respect and closeness?"},
          {"vi":"Chào hỏi lễ phép, lắng nghe và phụ việc nhẹ","en":"Greet respectfully, listen, and help with light chores"},
          [{"vi":"Cầm điện thoại chơi riêng trong phòng đến hết buổi","en":"Stay in a room playing on a phone all day","loi":{"vi":"Ngồi riêng chơi điện thoại sẽ bỏ lỡ dịp hỏi thăm và gắn kết với họ hàng. Hãy ra chào hỏi mọi người.","en":"Playing alone on a phone misses the chance to bond with relatives. Come out and greet everyone."}},
            {"vi":"Chỉ chào người quen gần nhà, không chào họ hàng xa","en":"Greet only nearby relatives, ignoring distant ones","loi":{"vi":"Họ hàng dù ở xa vẫn là người thân của gia đình, cần chào hỏi lễ phép như nhau.","en":"Distant relatives are still family and deserve the same polite greeting."}},
            {"vi":"Ngắt lời người lớn để kể chuyện trò chơi của mình","en":"Interrupt elders to talk about your own games","loi":{"vi":"Ngắt lời khi người lớn đang kể chuyện xưa là thiếu lễ phép. Nên chăm chú lắng nghe trước.","en":"Interrupting elders during family stories is impolite. Listen attentively first."}}],
          {"vi":"Chào hỏi lễ phép, lắng nghe chuyện gia đình và phụ việc nhẹ vừa sức thể hiện lòng kính trọng và giữ gìn tình cảm họ hàng.","en":"Polite greetings, listening to family stories, and helping with light chores show respect and strengthen family ties."}),
        q("s3-lm-tell-de1", "s3-landmarks", 2,
          {"vi":"Nhìn bảng ba địa danh ở Việt Nam. Địa danh nào trong bảng là cảnh quan thiên nhiên?","en":"Look at the table of three landmarks in Vietnam. Which place in the table is a natural landscape?"},
          {"vi":"Động Phong Nha","en":"Phong Nha Cave"},
          [{"vi":"Phố cổ Hội An","en":"Hoi An Ancient Town","loi":{"vi":"Phố cổ do con người xây dựng qua nhiều thế hệ, thuộc di tích lịch sử – văn hoá. Tìm nơi do tự nhiên tạo nên.","en":"An ancient town was built by people, so it is a historic–cultural site. Find the place formed by nature."}},
            {"vi":"Bến Nhà Rồng","en":"Nha Rong Wharf","loi":{"vi":"Bến Nhà Rồng là công trình kiến trúc gắn với lịch sử, không phải cảnh quan thiên nhiên. Xem lại cột đặc điểm.","en":"Nha Rong Wharf is a historic building, not a natural landscape. Check the feature column again."}},
            {"vi":"Cả ba địa danh trong bảng","en":"All three places in the table","loi":{"vi":"Không phải mọi địa danh nổi tiếng đều là cảnh quan thiên nhiên. Phân biệt nơi do người xây với nơi tự nhiên tạo ra.","en":"Not every famous landmark is natural. Separate human-built places from those formed by nature."}}],
          {"vi":"Động Phong Nha là hang đá do tự nhiên tạo nên (cảnh quan thiên nhiên); Phố cổ Hội An và Bến Nhà Rồng do con người xây dựng (di tích lịch sử – văn hoá).","en":"Phong Nha Cave was formed by nature (a natural landscape); Hoi An and Nha Rong Wharf were built by people (historic–cultural sites)."},
          {"loai":"bang","cot":[{"vi":"Địa danh","en":"Place"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Động Phong Nha","en":"Phong Nha Cave"},{"vi":"Hang tự nhiên","en":"Natural cave"}],[{"vi":"Phố cổ Hội An","en":"Hoi An Town"},{"vi":"Nhà cổ xưa","en":"Old houses"}],[{"vi":"Bến Nhà Rồng","en":"Nha Rong Wharf"},{"vi":"Toà nhà cổ","en":"Historic hall"}]],"alt":{"vi":"Bảng ba địa danh: Động Phong Nha (hang tự nhiên), Phố cổ Hội An (nhà cổ xưa), Bến Nhà Rồng (toà nhà cổ).","en":"Table of three landmarks: Phong Nha Cave (natural cave), Hoi An Town (old houses), Nha Rong Wharf (historic hall)."}}),
        q("s3-lm-tell-de2", "s3-landmarks", 0,
          {"vi":"Gia đình bé Hà đi thăm Thác Bản Giốc (dòng thác tự nhiên) rồi ghé một ngôi chùa cổ do người xưa xây trên núi. Hai nơi đó lần lượt thuộc loại nào?","en":"Ha's family visits Ban Gioc Waterfall (a natural waterfall) and then an ancient temple built by people on a mountain. What type is each place, in order?"},
          {"vi":"Cảnh quan thiên nhiên và di tích lịch sử – văn hoá","en":"A natural landscape and a historic–cultural site"},
          [{"vi":"Cả hai đều là cảnh quan thiên nhiên vì đều ở trên núi","en":"Both are natural landscapes because both are on a mountain","loi":{"vi":"Ngôi chùa cổ dù nằm trên núi vẫn là công trình do con người xây dựng. Xét xem ai tạo nên từng nơi.","en":"Even on a mountain, an ancient temple was built by people. Check how each place was formed."}},
            {"vi":"Cả hai đều là di tích lịch sử – văn hoá của nước ta","en":"Both are historic–cultural sites of our country","loi":{"vi":"Thác Bản Giốc do tự nhiên tạo thành, không phải công trình do con người xây. Kiểm tra lại nơi đến trước.","en":"Ban Gioc Waterfall was formed by nature, not built by people. Re-check the first place."}},
            {"vi":"Di tích lịch sử – văn hoá và cảnh quan thiên nhiên","en":"A historic–cultural site and a natural landscape","loi":{"vi":"Thứ tự hai loại đang bị ngược với hành trình đi thăm thác trước, ghé chùa cổ sau.","en":"The order is reversed: the family visited the waterfall first and the ancient temple second."}}],
          {"vi":"Thác Bản Giốc do tự nhiên tạo nên nên là cảnh quan thiên nhiên; ngôi chùa cổ do người xưa xây dựng nên là di tích lịch sử – văn hoá.","en":"Ban Gioc Waterfall is formed by nature (natural landscape); the ancient temple was built by people (historic–cultural site)."}),
        q("s3-lm-care-de1", "s3-landmarks", 3,
          {"vi":"Nhìn bảng ghi việc làm giả sử của ba bạn khi đi thăm di tích cổ. Bạn nào đã làm việc gây hại cho di tích?","en":"Look at the table of sample actions by three students visiting a historic site. Who did something that damages the site?"},
          {"vi":"Tuấn vì khắc tên lên đá cổ","en":"Tuan for carving on old stone"},
          [{"vi":"Hải vì chỉ đi theo đúng lối quy định","en":"Hai for staying on the marked path","loi":{"vi":"Đi đúng lối quy định giúp bảo vệ cảnh vật và giữ an toàn. Tìm hành động làm hư hại bề mặt di tích.","en":"Staying on the marked path protects the site and keeps visitors safe. Find the harmful action."}},
            {"vi":"Lan vì gom rác bỏ đúng chỗ quy định","en":"Lan for putting rubbish in the bin","loi":{"vi":"Bỏ rác đúng nơi quy định giúp di tích luôn sạch đẹp. Đọc lại hàng cuối trong bảng.","en":"Putting rubbish in the bin keeps the site clean. Re-read the last row of the table."}},
            {"vi":"Không bạn nào làm hỏng di tích cổ","en":"No student damaged the historic site","loi":{"vi":"Viết hoặc khắc chữ lên đá cổ làm hỏng bề mặt di tích không thể phục hồi. Xem kĩ lại từng hàng.","en":"Carving on ancient stone causes permanent damage. Check each row carefully."}}],
          {"vi":"Khắc tên lên đá làm hỏng di tích và mất vẻ trang nghiêm; đi đúng lối và bỏ rác đúng chỗ là những việc làm đẹp.","en":"Carving names on stone damages the historic site; staying on the path and binning rubbish are respectful habits."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Việc làm","en":"Action"}],"hang":[["Hải",{"vi":"Đi đúng lối","en":"Stays on path"}],["Lan",{"vi":"Gom rác sạch","en":"Bins litter"}],["Tuấn",{"vi":"Khắc tên đá","en":"Carves rock"}]],"alt":{"vi":"Bảng việc làm giả sử khi thăm di tích: Hải đi đúng lối, Lan gom rác sạch, Tuấn khắc tên lên đá.","en":"Sample site-visit table: Hai stays on path, Lan bins litter, Tuan carves rock."}}),
        q("s3-lm-care-de2", "s3-landmarks", 1,
          {"vi":"Khi vào thăm một ngôi đền cổ, bé Mai thấy em nhỏ đi cùng đang chạy nhảy và nói rất to. Mai nên làm gì để giữ nét đẹp nơi tham quan?","en":"Inside an ancient temple, Mai sees a younger child running and shouting loudly. What should Mai do to keep the site respectful?"},
          {"vi":"Nhẹ nhàng nhắc em đi khẽ và nói nhỏ","en":"Gently remind them to walk and speak softly"},
          [{"vi":"Quát lớn để em sợ và dừng lại ngay","en":"Shout loudly so they stop right away","loi":{"vi":"Quát lớn càng làm nơi đền cổ ồn ào và khiến em nhỏ hoảng sợ. Cần nhắc nhở lịch sự, nhỏ nhẹ.","en":"Shouting makes the temple even noisier and scares the child. Use a calm, quiet reminder."}},
            {"vi":"Chạy đuổi theo em quanh sân đền để bắt lại","en":"Chase them around the temple yard to stop them","loi":{"vi":"Chạy đuổi theo dễ va vào người khác và làm mất trật tự hơn. Nên đi tới gần và nói khẽ với em.","en":"Chasing can bump into others and create more noise. Walk over calmly and speak softly."}},
            {"vi":"Mặc kệ em vì trẻ nhỏ được quyền vui đùa thoải mái","en":"Ignore them since kids can play anywhere freely","loi":{"vi":"Ở đền chùa cần giữ yên tĩnh và trang nghiêm; anh chị nên hướng dẫn em nhỏ cư xử đúng phép.","en":"Temples require quiet respect; older kids should kindly guide younger ones to behave properly."}}],
          {"vi":"Ở nơi thờ tự, di tích cần giữ trật tự và trang nghiêm; nhắc nhẹ nhàng giúp em nhỏ hiểu cách cư xử đúng mà không gây thêm ồn ào.","en":"Historic temples need calm respect; a gentle reminder helps the child behave well without adding noise."}),
        q("s3-mv-time-de1", "s3-museum-visit", 1,
          {"vi":"Giả sử lớp bé Khôi bắt đầu tham quan bảo tàng vào buổi sáng theo giờ trên đồng hồ. Cả lớp tham quan trong 50 phút thì xong lúc mấy giờ?","en":"Suppose Khoi's class starts a morning museum tour at the time shown on the clock. If the tour lasts 50 minutes, when does it finish?"},
          {"vi":"10 giờ 15 phút sáng","en":"10:15 AM"},
          [{"vi":"9 giờ 75 phút sáng","en":"9:75 AM","loi":{"vi":"1 giờ chỉ có 60 phút nên không viết quá 60 phút. Hãy đổi 60 phút thành 1 giờ rồi xem phần phút dư.","en":"One hour has 60 minutes, so never write more than 60. Convert 60 minutes into 1 hour and keep the remainder."}},
            {"vi":"10 giờ 05 phút sáng","en":"10:05 AM","loi":{"vi":"Phần phút dư sau mốc 10 giờ đúng đang bị thiếu. Kiểm tra cần thêm mấy phút từ giờ bắt đầu để tròn 10 giờ.","en":"The minutes left after 10:00 are too few. Check how many minutes it takes to reach 10:00 first."}},
            {"vi":"10 giờ 25 phút sáng","en":"10:25 AM","loi":{"vi":"Mốc này đã cộng tròn 1 giờ (60 phút) thay vì 50 phút. Lùi lại một chút cho đúng thời lượng tham quan.","en":"That adds a full 60 minutes instead of 50 minutes. Adjust back to match the tour length."}}],
          {"vi":"Đồng hồ chỉ 9 giờ 25 phút. Cộng 35 phút để tròn 10 giờ, còn lại 15 phút nữa nên xong lúc 10 giờ 15 phút sáng.","en":"The clock shows 9:25 AM. Adding 35 minutes reaches 10:00, and the remaining 15 minutes bring it to 10:15 AM."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":25,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (AM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 9 giờ 25 phút với nhãn Bắt đầu (sáng).","en":"Analogue clock showing 9:25 with label Start (AM)."}}),
        q("s3-mv-time-de2", "s3-museum-visit", 3,
          {"vi":"Giả sử khu di tích nghỉ trưa lúc 11 giờ 30 sáng. Gia đình bé Yến rời nhà vào giờ chỉ trên đồng hồ. Muốn biết tới nơi có kịp trước giờ nghỉ trưa không, còn thiếu điều gì?","en":"Suppose a historic site closes for lunch at 11:30 AM. Yen's family leaves home at the time shown. What is missing to know if they arrive before lunch?"},
          {"vi":"Thời gian đi từ nhà đến cổng khu di tích","en":"Travel time from home to the site gate"},
          [{"vi":"Giá vé vào cổng của người lớn và trẻ em","en":"Adult and child entrance ticket prices","loi":{"vi":"Giá vé không cho biết gia đình sẽ tới nơi lúc mấy giờ. Cần biết quãng đường đi mất bao lâu.","en":"Ticket prices do not tell when the family arrives. We need to know how long the trip takes."}},
            {"vi":"Số người trong gia đình bé Yến cùng đi","en":"Number of family members going together","loi":{"vi":"Số người đi cùng không quyết định giờ tới cổng. Cần thêm thông tin về thời gian di chuyển.","en":"Group size does not determine arrival time. We still need the travel duration."}},
            {"vi":"Không thiếu gì, chắc chắn tới kịp vì còn 50 phút","en":"Nothing missing, 50 minutes is always enough","loi":{"vi":"Nếu đường xa hoặc kẹt xe mất hơn 50 phút thì vẫn không kịp. Chưa biết thời gian đi đường thì chưa kết luận được.","en":"If the ride takes over 50 minutes, they will be late. Without travel time, we cannot decide."}}],
          {"vi":"Từ 10 giờ 40 đến 11 giờ 30 còn 50 phút, nhưng chưa biết thời gian đi đường nên chưa xác định được có tới trước giờ nghỉ trưa hay không.","en":"From 10:40 to 11:30 is 50 minutes, but without knowing the travel time we cannot tell if they will arrive in time."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":40,"nhan":{"vi":"Rời nhà (sáng)","en":"Leave home (AM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 10 giờ 40 phút với nhãn Rời nhà (sáng).","en":"Analogue clock showing 10:40 with label Leave home (AM)."}}),
        q("s3-mv-ticket-de1", "s3-museum-visit", 0,
          {"vi":"Nhìn bảng giá vé tham quan giả sử. Nếu gia đình gồm 2 người lớn và 2 trẻ em cùng vào cổng thì hết tất cả bao nhiêu tiền vé?","en":"Look at the sample ticket price table. How much do tickets cost in total for 2 adults and 2 children?"},
          {"vi":"74 000 đồng","en":"74 000 VND"},
          [{"vi":"37 000 đồng","en":"37 000 VND","loi":{"vi":"Số tiền này mới tính cho 1 người lớn và 1 trẻ em. Hãy tính đủ cho cả 2 người lớn và 2 trẻ em.","en":"That is only for 1 adult and 1 child. Remember to count all 2 adults and 2 children."}},
            {"vi":"62 000 đồng","en":"62 000 VND","loi":{"vi":"Cách tính này bị sót tiền vé của 1 trẻ em. Kiểm tra lại số lượng vé trẻ em trong gia đình.","en":"This misses 1 child ticket. Re-check how many child tickets the family needs."}},
            {"vi":"100 000 đồng","en":"100 000 VND","loi":{"vi":"Mức này đã tính cả 4 người theo giá vé người lớn. Trẻ em có mức giá riêng thấp hơn trong bảng.","en":"That charges all 4 people at the adult rate. Children have a lower price in the table."}}],
          {"vi":"2 vé người lớn hết 50 000 đồng, 2 vé trẻ em hết 24 000 đồng; tổng tiền vé là 50 000 + 24 000 = 74 000 đồng.","en":"2 adult tickets cost 50 000 VND and 2 child tickets cost 24 000 VND; total is 50 000 + 24 000 = 74 000 VND."},
          {"loai":"bang","cot":[{"vi":"Loại vé","en":"Ticket"},{"vi":"Giá vé","en":"Price"}],"hang":[[{"vi":"Người lớn","en":"Adult"},{"vi":"25 000 đồng","en":"25 000 VND"}],[{"vi":"Trẻ em","en":"Child"},{"vi":"12 000 đồng","en":"12 000 VND"}]],"alt":{"vi":"Bảng giá vé giả sử: Người lớn 25 000 đồng, Trẻ em 12 000 đồng.","en":"Sample ticket table: Adult 25 000 VND, Child 12 000 VND."}}),
        q("s3-mv-ticket-de2", "s3-museum-visit", 2,
          {"vi":"Nhìn bảng các khoản chi giả sử của nhà bạn Tùng khi đi bảo tàng. Mẹ đưa tờ 100 000 đồng, Tùng tính sẽ nhận lại 45 000 đồng tiền thừa. Bạn Tùng làm sai ở đâu?","en":"Look at Tung's family sample museum expenses. Mum pays with a 100 000 VND bill, and Tung calculates 45 000 VND in change. Where did Tung go wrong?"},
          {"vi":"Quên cộng thêm tiền gửi xe vào tổng tiền phải trả","en":"Forgot to include the parking fee in the total cost"},
          [{"vi":"Tính nhầm tổng hai khoản vé thành 65 000 đồng","en":"Misadded the two ticket items as 65 000 VND","loi":{"vi":"Nếu tổng chi là 65 000 đồng thì tiền thừa phải ít hơn 45 000 đồng. Xem Tùng đã bỏ sót dòng nào trong bảng.","en":"If the total were 65 000 VND, the change would be less than 45 000 VND. Check which row Tung skipped."}},
            {"vi":"Quên tính tiền của 1 vé trẻ em trong bảng","en":"Forgot to include the 1 child ticket from the table","loi":{"vi":"Nếu chỉ trả vé người lớn thì tiền thừa sẽ nhiều hơn 45 000 đồng. So lại cả ba dòng chi phí.","en":"Paying only for adult tickets would leave more than 45 000 VND. Compare all three rows in the table."}},
            {"vi":"Bạn Tùng tính đúng, không sai ở bước nào","en":"Tung calculated correctly with no mistake","loi":{"vi":"45 000 đồng chỉ là tiền thừa sau khi trả hai khoản vé, chưa tính khoản cuối cùng trong bảng.","en":"45 000 VND is the change after only the two ticket rows, leaving out the last row."}}],
          {"vi":"Hai khoản vé hết 55 000 đồng nên Tùng tính thừa 45 000 đồng vì quên cộng 5 000 đồng gửi xe (tổng đúng 60 000 đồng, thừa 40 000 đồng).","en":"Tickets alone total 55 000 VND, so Tung got 45 000 VND change by forgetting the 5 000 VND parking fee (true total 60 000 VND, change 40 000 VND)."},
          {"loai":"bang","cot":[{"vi":"Khoản chi","en":"Item"},{"vi":"Số tiền","en":"Cost"}],"hang":[[{"vi":"2 vé lớn","en":"2 adult tix"},{"vi":"40 000 đồng","en":"40 000 VND"}],[{"vi":"1 vé trẻ em","en":"1 child tix"},{"vi":"15 000 đồng","en":"15 000 VND"}],[{"vi":"Gửi xe","en":"Parking"},{"vi":"5 000 đồng","en":"5 000 VND"}]],"alt":{"vi":"Bảng khoản chi giả sử: 2 vé lớn 40 000 đồng, 1 vé trẻ em 15 000 đồng, Gửi xe 5 000 đồng.","en":"Sample expense table: 2 adult tix 40 000 VND, 1 child tix 15 000 VND, Parking 5 000 VND."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3BoSung3Drills };
})(typeof window === 'undefined' ? globalThis : window);

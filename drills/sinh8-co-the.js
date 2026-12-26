/* Ôn tập kĩ năng Sinh học 8 (KHTN 8), phần cơ thể người: 33 kĩ năng b8-*, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 66 câu, 6 bộ.
 * Câu, số liệu và hình tự soạn, chỉ dùng điều đã dạy trong 11 bài lessons/b8-* về cơ thể người. Số liệu tự đặt đều ghi “giả sử”.
 * Mốc y tế (đường huyết, uric acid, thân nhiệt, bỏng, 115, 111) lấy đúng từ bài gốc.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/hoa8-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên, ba lựa chọn sai theo sau; `at` là vị trí hiện của đáp án đúng (0 = A … 3 = D).
 * Chú thích "lỗi" cạnh lựa chọn sai là nhầm lẫn mà lựa chọn đó bắt được.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ số đo, không ghi đáp án.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-sinh8-co-the.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-de\d$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu thông hiểu, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, a, fill, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn song ngữ, dòng tiếng Anh ở dưới 23. */
  function t2(x, y, vi, en, a) { return '<g class="bi-svg">' + tx(x, y, vi, a, INK, 'vi') + tx(x, y + 23, en, a, SOFT, 'en') + '</g>'; }
  /** Số thập phân: tiếng Việt dấu phẩy, tiếng Anh dấu chấm, cùng một chỗ. */
  function num(x, y, s, a) {
    if (s.indexOf(',') < 0) return tx(x, y, s, a);
    return '<g class="bi-svg">' + tx(x, y, s, a, INK, 'vi') + tx(x, y, s.replace(',', '.'), a, INK, 'en en-swap') + '</g>';
  }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: heads [[vi, en], …], rows [[ô, …], …]; ô là chuỗi hoặc cặp [vi, en]; edges = mép trái các cột và mép phải cuối. */
  function table(edges, heads, rows, rowH) {
    var H0 = 58, x0 = edges[0], x1 = edges[edges.length - 1], y0 = 14, s = box(x0, y0, x1 - x0, H0, '#e0f2fe', LINE), rh = rowH || 40;
    var mid = function (i) { return (edges[i] + edges[i + 1]) / 2; };
    heads.forEach(function (h, i) { s += h[0] === h[1] ? tx(mid(i), y0 + 36, h[0]) : t2(mid(i), y0 + 24, h[0], h[1]); });
    rows.forEach(function (row, k) {
      var y = y0 + H0 + k * rh;
      s += box(x0, y, x1 - x0, rh, '#ffffff', LINE);
      row.forEach(function (c, i) { s += Array.isArray(c) ? t2(mid(i), y + rh / 2 - 5, c[0], c[1]) : num(mid(i), y + rh / 2 + 7, c); });
    });
    edges.slice(1, -1).forEach(function (x) { s += ln(x, y0, x, y0 + H0 + rows.length * rh, LINE, 2); });
    return s;
  }

  var FIG = {};

  var HEAD = '#e2e8f0';
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 11 * Math.cos(a + t)) + ' ' + r1(y2 - 11 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 3.5) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 3.5);
  }
  /** Số trong vòng tròn. */
  function tag(x, y, s) { return dot(x, y, 17, '#fef08a', INK, ' data-tag="' + s + '"') + tx(x, y + 7, s); }
  /** Ô có nhãn song ngữ, hoặc ô dấu hỏi khi vi = '?'. */
  function cell(x, y, w, h, vi, en, fill) {
    return vi === '?' ? box(x, y, w, h, HEAD, INK, 10, ' stroke-dasharray="6 5"') + tx(x + w / 2, y + h / 2 + 7, '?') : box(x, y, w, h, fill || '#ffffff', INK, 10) + t2(x + w / 2, y + h / 2 - 4, vi, en);
  }
  /** Tờ ghi: mỗi dòng một cặp vi/en. */
  function note(lines) {
    return box(20, 16, 360, lines.length * 54 + 14, '#fefce8', '#a16207', 10) + lines.map(function (l, i) { return t2(36, 46 + i * 54, l[0], l[1], 'start'); }).join('');
  }
  function axes(x0, y0, x1, y1) { return ln(x0, y0, x1, y0, INK, 2.5) + ln(x0, y0, x0, y1, INK, 2.5) + path('M' + (x1 - 9) + ' ' + (y0 - 6) + ' L' + x1 + ' ' + y0 + ' L' + (x1 - 9) + ' ' + (y0 + 6) + ' M' + (x0 - 6) + ' ' + (y1 + 9) + ' L' + x0 + ' ' + y1 + ' L' + (x0 + 6) + ' ' + (y1 + 9), 'none', INK, 2.5); }
  function poly(pts, c, part) { return '<polyline data-part="' + part + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round"/>'; }
  function bar(x, y0, w, h, fill, key) { return box(x, y0 - h, w, h, fill, INK, 0, ' data-bar="' + key + '"'); }

  /* Mặt cắt ngang cánh tay: bốn lớp đồng tâm, tâm (150, 130). */
  FIG.arm = fig(260,
    dot(150, 130, 110, '#fcd9bd', INK, ' data-ring="1"') + dot(150, 130, 98, '#fef3c7', INK, ' data-ring="2"') + dot(150, 130, 80, '#fca5a5', INK, ' data-ring="3"') + dot(150, 130, 27, '#ffffff', INK, ' data-ring="4"') +
      [[230, 62, 50], [236, 106, 102], [207, 140, 154], [160, 138, 206]].map(function (p, i) { return ln(p[0], p[1], 330, p[2], INK, 2) + dot(p[0], p[1], 4, INK, INK, ' data-tip="' + (i + 1) + '"') + tag(347, p[2], String(i + 1)); }).join(''),
    'Mặt cắt ngang cánh tay vẽ đơn giản, bốn phần đồng tâm đánh số từ ngoài vào trong: 1, 2, 3, 4.',
    'A simple cross-section of an arm with four parts, one inside another, numbered from the outside in: 1, 2, 3, 4.');

  /* Thân người nhìn từ trước, cơ hoành hình vòm; nhãn Thận đặt nhầm phía trên. */
  FIG.torso = fig(290,
    box(20, 18, 250, 254, '#fff7ed', INK, 30) + path('M20 176 Q145 106 270 176', 'none', '#dc2626', 5, ' data-part="diaphragm"') +
      '<g data-organ="kidney">' + t2(84, 74, 'Thận', 'Kidneys') + '</g><g data-organ="heart">' + t2(190, 74, 'Tim', 'Heart') + '</g>' +
      '<g data-organ="liver">' + t2(84, 206, 'Gan', 'Liver') + '</g><g data-organ="stomach">' + t2(200, 206, 'Dạ dày', 'Stomach') + '</g>' +
      ln(272, 176, 296, 176, '#dc2626', 2.5) + t2(334, 206, 'Cơ hoành', 'Diaphragm'),
    'Sơ đồ thân người nhìn từ trước. Phía trên cơ hoành ghi Thận và Tim. Phía dưới cơ hoành ghi Gan và Dạ dày.',
    'A diagram of the trunk seen from the front. Above the diaphragm: Kidneys and Heart. Below the diaphragm: Liver and Stomach.');

  FIG.organTable = fig(302, table([14, 74, 240, 386], [['Dòng', 'Row'], ['Cơ quan', 'Organ'], ['Hệ cơ quan', 'System']],
    [['1', ['Tuỷ sống', 'Spinal cord'], ['Thần kinh', 'Nervous']], ['2', ['Khí quản', 'Windpipe'], ['Hô hấp', 'Respiratory']], ['3', ['Mạch máu', 'Blood vessels'], ['Tuần hoàn', 'Circulatory']], ['4', ['Ruột già', 'Large intestine'], ['Bài tiết', 'Excretory']]], 54),
    'Bảng bốn dòng. 1: tuỷ sống, hệ thần kinh. 2: khí quản, hệ hô hấp. 3: mạch máu, hệ tuần hoàn. 4: ruột già, hệ bài tiết.',
    'Table with four rows. 1: spinal cord, nervous system. 2: windpipe, respiratory system. 3: blood vessels, circulatory system. 4: large intestine, excretory system.');

  FIG.rope = fig(248, table([14, 158, 272, 386], [['Lúc đo', 'When'], ['Nhịp tim', 'Heartbeats'], ['Nhịp thở', 'Breaths']],
    [[['Trước', 'Before'], '78', '18'], [['Đang nhảy', 'Skipping'], '136', '34'], [['Nghỉ 10 phút', '10 min rest'], '81', '19']], 54),
    'Bảng số lần mỗi phút. Trước khi nhảy: nhịp tim 78, nhịp thở 18. Đang nhảy: 136 và 34. Nghỉ 10 phút: 81 và 19.',
    'Table of counts per minute. Before: 78 heartbeats, 18 breaths. Skipping: 136 and 34. After 10 minutes of rest: 81 and 19.');

  FIG.boneTest = fig(248, table([14, 96, 242, 386], [['Mẫu', 'Sample'], ['Uốn nhẹ', 'Bend gently'], ['Gõ nhẹ', 'Tap gently']],
    [['1', ['vẫn cứng', 'stays stiff'], ['không nứt', 'no crack']], ['2', ['cong được', 'bends'], ['không nứt', 'no crack']], ['3', ['vẫn cứng', 'stays stiff'], ['nứt vỡ', 'cracks']]], 54),
    'Bảng thử ba mẫu xương. Mẫu 1: uốn vẫn cứng, gõ không nứt. Mẫu 2: uốn cong được, gõ không nứt. Mẫu 3: uốn vẫn cứng, gõ thì nứt vỡ.',
    'Test table for three bone samples. Sample 1: stays stiff, no crack. Sample 2: bends, no crack. Sample 3: stays stiff, cracks when tapped.');

  /* Cánh tay gập: khuỷu (110, 226), cơ trước bám cách khuỷu 40, bàn tay cách khuỷu 220. */
  FIG.elbow = fig(300,
    ln(110, 50, 110, 226, '#e7d8b1', 20, ' stroke-linecap="round"') + ln(110, 226, 330, 226, '#e7d8b1', 16, ' stroke-linecap="round" data-part="forearm"') +
      path('M118 56 C176 96 172 170 150 224 C140 176 122 120 118 56 Z', '#f87171', '#991b1b', 2) + box(296, 180, 72, 36, '#93c5fd', INK, 4) +
      dot(110, 226, 9, INK, INK, ' data-pt="1"') + dot(150, 222, 6, INK, INK, ' data-pt="2"') + dot(330, 226, 6, INK, INK, ' data-pt="3"') + dot(110, 50, 6, INK, INK, ' data-pt="4"') +
      ln(110, 226, 82, 254, INK, 2) + tag(70, 266, '1') + ln(150, 222, 172, 256, INK, 2) + tag(182, 270, '2') + ln(330, 226, 330, 250, INK, 2) + tag(330, 267, '3') + ln(110, 50, 76, 50, INK, 2) + tag(60, 50, '4'),
    'Cánh tay gập ở khuỷu, bàn tay đỡ một quyển sách. Số 1 ở khớp khuỷu, số 2 ở chỗ cơ trước bám vào xương cẳng tay, số 3 ở bàn tay, số 4 ở vai.',
    'An arm bent at the elbow, the hand holding a book. 1 is at the elbow joint, 2 where the front muscle joins the forearm bone, 3 at the hand, 4 at the shoulder.');

  /* Cột đôi: 6 đơn vị vẽ cho 1 cm. */
  FIG.muscles = (function () {
    var s = box(18, 16, 18, 18, '#cbd5e1', INK) + t2(46, 32, 'Tư thế 1', 'Position 1', 'start') + box(208, 16, 18, 18, '#34d399', INK) + t2(236, 32, 'Tư thế 2', 'Position 2', 'start') + ln(30, 256, 370, 256, INK, 2.5);
    [['front', 25, 21, 'Cơ trước', 'Front muscle'], ['back', 22, 27, 'Cơ sau', 'Back muscle']].forEach(function (m, i) {
      var x = 58 + i * 170;
      s += bar(x, 256, 54, m[1] * 6, '#cbd5e1', m[0] + '1') + bar(x + 58, 256, 54, m[2] * 6, '#34d399', m[0] + '2') + tx(x + 27, 250 - m[1] * 6, String(m[1])) + tx(x + 85, 250 - m[2] * 6, String(m[2])) + t2(x + 56, 280, m[3], m[4]);
    });
    return fig(316, s, 'Biểu đồ chiều dài hai cơ ở cánh tay trên, theo cm. Cơ trước: tư thế 1 dài 25, tư thế 2 dài 21. Cơ sau: tư thế 1 dài 22, tư thế 2 dài 27.',
      'Bar chart of the length of two upper-arm muscles, in cm. Front muscle: 25 in position 1, 21 in position 2. Back muscle: 22 in position 1, 27 in position 2.');
  })();

  FIG.fallNote = fig(262, note([['1. Bảo bạn giữ yên cánh tay', '1. Ask them to keep the arm still'], ['2. Nắn nhẹ cho tay thẳng lại', '2. Gently push the arm straight'], ['3. Gọi người lớn hoặc 115', '3. Call an adult or 115'], ['4. Ở cạnh bạn chờ người tới', '4. Stay with them until help comes']]),
    'Tờ ghi bốn dòng. 1: bảo bạn giữ yên cánh tay. 2: nắn nhẹ cho tay thẳng lại. 3: gọi người lớn hoặc 115. 4: ở cạnh bạn chờ người tới.',
    'A note with four lines. 1: ask them to keep the arm still. 2: gently push the arm straight. 3: call an adult or 115. 4: stay with them until help comes.');

  FIG.tract = fig(196,
    cell(14, 18, 104, 62, 'Miệng', 'Mouth') + arr(120, 49, 146, 49) + cell(150, 18, 104, 62, 'Hầu', 'Pharynx') + arr(256, 49, 282, 49) + cell(286, 18, 100, 62, '?') +
      path('M336 82 L336 100 L92 100 L92 112', 'none', SOFT, 3.5) + arr(92, 100, 92, 116) + cell(14, 118, 156, 62, 'Dạ dày', 'Stomach') + arr(172, 149, 202, 149) + cell(206, 118, 180, 62, 'Ruột non', 'Small intestine'),
    'Sơ đồ đường đi của thức ăn: miệng, hầu, một ô dấu hỏi, dạ dày, ruột non.', 'A flow chart of the path of food: mouth, pharynx, a box with a question mark, stomach, small intestine.');

  /* Hai ống nghiệm dầu và nước, chỉ ống 2 có dịch mật; đã lắc rồi để yên. */
  FIG.bile = (function () {
    var tube = function (x) { return path('M' + (x - 34) + ' 26 L' + (x - 34) + ' 166 A34 34 0 0 0 ' + (x + 34) + ' 166 L' + (x + 34) + ' 26', 'none', INK, 3); };
    var body = function (x, f) { return path('M' + (x - 34) + ' 58 L' + (x - 34) + ' 166 A34 34 0 0 0 ' + (x + 34) + ' 166 L' + (x + 34) + ' 58 Z', f, 'none', 0); }, s = body(110, '#dbeafe') + '<rect data-part="oil" x="76" y="58" width="68" height="34" fill="#facc15"/>' + tube(110) + body(290, '#dbeafe');
    [66, 82, 98, 114, 130, 146, 162, 178].forEach(function (y, k) { for (var i = 0; i < 4; i++) { var x = 266 + i * 15 + (k % 2) * 5; if (y < 170 || (i > 0 && i < 3)) s += '<circle data-part="drop" cx="' + x + '" cy="' + y + '" r="3.5" fill="#facc15" stroke="#a16207" stroke-width="1"/>'; } });
    return fig(266, s + tube(290) + t2(110, 226, '1: không có mật', '1: no bile') + t2(290, 226, '2: có mật', '2: with bile'),
      'Hai ống nghiệm sau khi lắc. Ống 1 không có mật: dầu nổi thành một lớp trên mặt nước. Ống 2 có mật: rất nhiều chấm dầu li ti nằm rải khắp ống.',
      'Two test tubes after shaking. Tube 1 has no bile: the oil floats as one layer on the water. Tube 2 has bile: many tiny dots of oil are spread all through it.');
  })();

  /* Dải giấy phẳng 320 đơn vị ứng với 20 cm; dải gấp nếp: 8 nếp, mỗi nếp rộng 40, cao h, dài tổng 1440 đơn vị ứng với 90 cm. */
  FIG.folds = (function () {
    var h = 20 * Math.sqrt(4.5 * 4.5 - 1), p = [[40, 266]], i;
    for (i = 0; i < 8; i++) { p.push([60 + i * 40, 266 - h]); p.push([80 + i * 40, 266]); }
    return fig(286, t2(200, 34, 'Khay 1: dải giấy dài 20 cm', 'Tray 1: strip 20 cm long') + path('M34 72 L34 94 L366 94 L366 72', 'none', LINE, 4) + poly([[40, 88], [360, 88]], '#db2777', 'flat') +
      t2(200, 126, 'Khay 2: dải giấy dài 90 cm', 'Tray 2: strip 90 cm long') + path('M34 172 L34 271 L366 271 L366 172', 'none', LINE, 4) + poly(p, '#db2777', 'fold'),
      'Hai khay dài bằng nhau. Khay 1 lót một dải giấy phẳng dài 20 cm. Khay 2 lót một dải giấy gấp nếp, duỗi ra dài 90 cm.',
      'Two trays of the same length. Tray 1 is lined with a flat paper strip 20 cm long. Tray 2 is lined with a folded strip that is 90 cm long when straightened.');
  })();

  FIG.trays = fig(302, table([14, 84, 386], [['Khay', 'Tray'], ['Các món', 'Food']],
    [['A', ['Cơm, bánh mì, bún', 'Rice, bread, noodles']], ['B', ['Tôm, trứng, đậu phụ', 'Shrimp, egg, tofu']], ['C', ['Cơm, cam, rau muống', 'Rice, orange, greens']], ['D', ['Bún, trứng, rau cải', 'Noodles, egg, greens']]], 54),
    'Bảng bốn khay. A: cơm, bánh mì, bún. B: tôm, trứng, đậu phụ. C: cơm, cam, rau muống. D: bún, trứng, rau cải.',
    'Table of four trays. A: rice, bread, noodles. B: shrimp, egg, tofu. C: rice, orange, greens. D: noodles, egg, greens.');

  /* Ống máu để lắng: cao 200, huyết tương 110, tế bào máu 90. */
  FIG.blood = fig(270,
    '<rect data-part="plasma" x="70" y="36" width="80" height="110" fill="#fde68a"/><rect data-part="cells" x="70" y="146" width="80" height="90" fill="#b91c1c"/>' + path('M70 22 L70 236 L150 236 L150 22', 'none', INK, 4) +
      ln(152, 91, 190, 91, INK, 2) + t2(200, 86, 'Huyết tương: 55%', 'Plasma: 55%', 'start') + ln(152, 191, 190, 191, INK, 2) + t2(200, 186, 'Tế bào máu: 45%', 'Blood cells: 45%', 'start'),
    'Ống máu để lắng. Phần trên vàng nhạt là huyết tương, 55%. Phần dưới đỏ là tế bào máu, 45%.', 'A tube of settled blood. The pale yellow top part is plasma, 55%. The red bottom part is blood cells, 45%.');

  FIG.gap = fig(262,
    box(30, 20, 340, 62, '#fecaca', '#991b1b', 8) + t2(120, 46, 'Máu', 'Blood') + box(30, 86, 340, 74, HEAD, INK, 8, ' stroke-dasharray="6 5"') + tx(120, 130, '?') + box(30, 164, 340, 78, '#dcfce7', '#15803d', 24) + t2(120, 198, 'Tế bào', 'Body cell') +
      arr(270, 56, 270, 190, '#2563eb') + tx(300, 50, 'O₂', 'middle', '#2563eb'),
    'Ba lớp chồng nhau: máu trong mao mạch ở trên, một lớp ghi dấu hỏi ở giữa, tế bào ở dưới. Mũi tên O₂ đi từ máu qua lớp giữa vào tế bào.',
    'Three layers: blood in a capillary on top, a layer with a question mark in the middle, a body cell below. An O₂ arrow goes from the blood through the middle layer into the cell.');

  FIG.fluids = fig(248, table([14, 208, 386], [['Môi trường trong', 'Internal'], ['Không thuộc', 'Not internal']],
    [[['Máu', 'Blood'], ['Dịch vị', 'Gastric juice']], [['Nước bọt', 'Saliva'], ['Nước tiểu', 'Urine']], [['Bạch huyết', 'Lymph'], ['Mồ hôi', 'Sweat']]], 54),
    'Bảng hai cột của Huy. Môi trường trong: máu, nước bọt, bạch huyết. Không thuộc: dịch vị, nước tiểu, mồ hôi.',
    'Huy’s two-column table. Internal environment: blood, saliva, lymph. Not internal: gastric juice, urine, sweat.');

  FIG.pressure = (function () {
    var s = t2(14, 32, 'Huyết áp', 'Blood pressure', 'start') + ln(40, 236, 370, 236, INK, 2.5);
    [['X', 160], ['Y', 18], ['Z', 60]].forEach(function (b, i) { s += bar(76 + i * 100, 236, 56, b[1], '#fca5a5', b[0]) + tx(104 + i * 100, 262, b[0]); });
    return fig(278, s, 'Biểu đồ cột huyết áp ở ba loại mạch, vẽ minh hoạ. Cột X cao nhất, cột Z thấp hơn nhiều, cột Y thấp nhất.',
      'Bar chart of blood pressure in three kinds of vessel, for illustration. Bar X is the highest, bar Z much lower, bar Y the lowest.');
  })();

  /* Hai vòng tuần hoàn, tim nhìn từ trước: bên trái hình là nửa phải của tim. Mạch 1 → 4 chỉ có mũi tên, không tô màu giàu hay nghèo O₂. */
  FIG.loops = fig(334,
    cell(130, 16, 140, 60, 'Phổi', 'Lungs') + box(120, 132, 160, 70, '#fee2e2', INK, 10) + ln(200, 132, 200, 202, INK, 3) + t2(160, 162, 'Phải', 'Right') + t2(240, 162, 'Trái', 'Left') + cell(116, 258, 168, 60, 'Các cơ quan', 'Body organs') +
      path('M120 150 L60 150 L60 46 L112 46', 'none', INK, 4) + arr(100, 46, 128, 46, INK) + path('M270 46 L340 46 L340 150 L296 150', 'none', INK, 4) + arr(300, 150, 282, 150, INK) +
      path('M280 184 L340 184 L340 288 L300 288', 'none', INK, 4) + arr(304, 288, 286, 288, INK) + path('M116 288 L60 288 L60 184 L104 184', 'none', INK, 4) + arr(100, 184, 118, 184, INK) +
      tag(60, 98, '1') + tag(340, 98, '2') + tag(340, 236, '3') + tag(60, 236, '4'),
    'Sơ đồ hai vòng tuần hoàn, tim nhìn từ trước. Mạch 1 từ nửa phải tim lên phổi. Mạch 2 từ phổi về nửa trái tim. Mạch 3 từ nửa trái tim tới các cơ quan. Mạch 4 từ các cơ quan về nửa phải tim.',
    'Diagram of the two circulations, heart seen from the front. Vessel 1 goes from the right half of the heart to the lungs. Vessel 2 from the lungs to the left half. Vessel 3 from the left half to the body organs. Vessel 4 from the body organs to the right half.');

  FIG.air = fig(194, table([14, 90, 194, 282, 386], [['Mẫu', 'Sample'], ['Nhiệt độ', 'Temp.'], ['Bụi', 'Dust'], ['Hơi nước', 'Moisture']],
    [['1', '15 °C', ['nhiều', 'lots'], ['ít', 'little']], ['2', '32 °C', ['ít', 'little'], ['nhiều', 'lots']]], 54),
    'Bảng hai mẫu khí. Mẫu 1: 15 độ C, nhiều bụi, ít hơi nước. Mẫu 2: 32 độ C, ít bụi, nhiều hơi nước.', 'Table of two air samples. Sample 1: 15 degrees C, lots of dust, little moisture. Sample 2: 32 degrees C, little dust, lots of moisture.');

  /* Khí trong phổi: 0–2 s tăng 2,4 → 2,9 L, 2–5 s giảm về 2,4 L. */
  FIG.lungs = (function () {
    var X = function (t) { return 66 + t * 58; }, Y = function (v) { return 250 - (v - 2.4) * 280; }, s = t2(14, 32, 'Khí trong phổi (L)', 'Air in the lungs (L)', 'start'), p = [], t;
    ['2,4', '2,6', '2,8', '3,0'].forEach(function (l) { var y = Y(+l.replace(',', '.')); s += ln(66, y, 366, y, '#cbd5e1', 1.5) + num(58, y + 7, l, 'end'); });
    for (t = 0; t < 6; t++) s += ln(X(t), 250, X(t), 256, INK, 2) + tx(X(t), 276, String(t));
    for (t = 0; t <= 5.001; t += 0.25) p.push([X(t), Y(t <= 2 ? 2.4 + 0.25 * (1 - Math.cos(Math.PI * t / 2)) : 2.4 + 0.25 * (1 + Math.cos(Math.PI * (t - 2) / 3)))]);
    return fig(334, s + axes(66, 250, 384, 66) + poly(p, '#2563eb', 'vol') + t2(216, 300, 'Thời gian (giây)', 'Time (seconds)'),
      'Đồ thị lượng khí trong phổi. Từ giây 0 đến giây 2 đường đi lên từ 2,4 L tới 2,9 L. Từ giây 2 đến giây 5 đường đi xuống về 2,4 L.',
      'Graph of the air in the lungs. From second 0 to 2 the line rises from 2.4 L to 2.9 L. From second 2 to 5 it falls back to 2.4 L.');
  })();

  FIG.gasX = (function () {
    var L = [[70, 80], [130, 130]], R = [[238, 62], [288, 78], [342, 60], [252, 112], [312, 120], [350, 146], [264, 154]], s = box(24, 28, 172, 150, '#e0f2fe', INK, 8) + box(204, 28, 172, 150, '#fecaca', INK, 8);
    L.forEach(function (p) { s += dot(p[0], p[1], 11, '#f97316', INK, ' data-gas="air"'); });
    R.forEach(function (p) { s += dot(p[0], p[1], 11, '#f97316', INK, ' data-gas="blood"'); });
    return fig(236, s + t2(110, 202, 'Phế nang', 'Air sac') + t2(290, 202, 'Máu tới phổi', 'Blood arriving'),
      'Hai ngăn cách nhau một thành mỏng. Trong phế nang có 2 chấm khí X, trong máu vừa tới phổi có 7 chấm khí X.', 'Two spaces with a thin wall between them. The air sac has 2 dots of gas X, the blood arriving at the lungs has 7 dots of gas X.');
  })();

  FIG.waste = fig(248, table([14, 112, 200, 288, 386], [['Cơ quan', 'Organ'], ['CO₂', 'CO₂'], ['Muối', 'Salt'], ['Urea', 'Urea']],
    [['P', ['nhiều', 'lots'], '–', '–'], ['Q', '–', ['có', 'some'], ['rất ít', 'a trace']], ['R', '–', ['nhiều', 'lots'], ['nhiều', 'lots']]], 54),
    'Bảng chất thải ra của ba cơ quan. P: nhiều CO₂. Q: có muối, rất ít urea. R: nhiều muối, nhiều urea.', 'Table of what three organs get rid of. P: lots of CO₂. Q: some salt, a trace of urea. R: lots of salt, lots of urea.');

  /* Urea minh hoạ: tăng 25 đơn vị mỗi ngày, mỗi lần lọc (ngày 0, 2, 4) đưa về 35. */
  FIG.urea = (function () {
    var X = function (d) { return 40 + d * 47; }, Y = function (v) { return 246 - v * 1.2; }, s = t2(14, 32, 'Urea trong máu', 'Urea in the blood', 'start') + path('M244 20 L260 20 L252 34 Z', '#7c3aed', '#7c3aed', 1) + t2(270, 32, 'Lọc máu', 'Dialysis', 'start');
    for (var d = 0; d <= 7; d++) s += ln(X(d), 246, X(d), 252, INK, 2) + tx(X(d), 272, String(d));
    [[0, 110], [2, 85], [4, 85]].forEach(function (p) { s += path('M' + (X(p[0]) - 8) + ' ' + (Y(p[1]) - 24) + ' L' + (X(p[0]) + 8) + ' ' + (Y(p[1]) - 24) + ' L' + X(p[0]) + ' ' + (Y(p[1]) - 10) + ' Z', '#7c3aed', '#7c3aed', 1, ' data-dialysis="' + p[0] + '"'); });
    return fig(326, s + axes(40, 246, 386, 74) + poly([[0, 110], [0, 35], [2, 85], [2, 35], [4, 85], [4, 35], [7, 110]].map(function (p) { return [X(p[0]), Y(p[1])]; }), '#ea580c', 'urea') + t2(210, 294, 'Ngày', 'Day'),
      'Đồ thị lượng urea trong máu trong 7 ngày, vẽ minh hoạ. Mỗi lần lọc máu, ở ngày 0, 2 và 4, đường tụt xuống. Giữa hai lần lọc, đường đi lên đều.',
      'Graph of urea in the blood over 7 days, for illustration. At each dialysis, on days 0, 2 and 4, the line drops. Between sessions it climbs steadily.');
  })();

  FIG.urinary = fig(312,
    path('M128 84 C140 150 172 160 184 196 M272 84 C260 150 228 160 216 196', 'none', '#a16207', 6) + ln(200, 240, 200, 290, '#a16207', 9) +
      '<ellipse cx="112" cy="72" rx="34" ry="48" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/><ellipse cx="288" cy="72" rx="34" ry="48" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/><ellipse cx="200" cy="216" rx="48" ry="34" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>' +
      tag(112, 72, '1') + ln(253, 140, 312, 160, INK, 2) + tag(326, 164, '2') + tag(200, 216, '3') + ln(204, 276, 270, 276, INK, 2) + tag(286, 276, '4'),
    'Sơ đồ đơn giản: hai khối hình hạt đậu ở trên ghi số 1; hai ống nhỏ đi xuống ghi số 2; một túi ở giữa ghi số 3; một ống ngắn đi ra ngoài ghi số 4.',
    'A simple diagram: two bean shapes at the top, number 1; two thin tubes going down, number 2; one bag in the middle, number 3; one short tube leading out, number 4.');

  FIG.habits = fig(302, table([14, 86, 196, 288, 386], [['Bạn', 'Name'], ['Uống nước', 'Water'], ['Món ăn', 'Food'], ['Nhịn tiểu', 'Holds on']],
    [['An', ['đủ', 'enough'], ['vừa', 'mild'], ['hay nhịn', 'often']], ['Nam', ['đủ', 'enough'], ['vừa', 'mild'], ['không', 'no']], ['Chi', ['rất ít', 'very little'], ['vừa', 'mild'], ['không', 'no']], ['Lan', ['đủ', 'enough'], ['rất mặn', 'salty'], ['không', 'no']]], 54),
    'Bảng thói quen. An: uống đủ nước, ăn vừa, hay nhịn tiểu. Nam: uống đủ nước, ăn vừa, không nhịn tiểu. Chi: uống rất ít nước, ăn vừa, không nhịn tiểu. Lan: uống đủ nước, ăn rất mặn, không nhịn tiểu.',
    'Table of habits. An: enough water, mild food, often holds on. Nam: enough water, mild food, does not hold on. Chi: very little water, mild food, does not hold on. Lan: enough water, salty food, does not hold on.');

  /* 0,5 đơn vị vẽ cho 1 mL. */
  FIG.urine = (function () {
    var s = t2(14, 32, 'Nước tiểu tạo ra (mL)', 'Urine made (mL)', 'start') + ln(30, 270, 380, 270, INK, 2.5);
    [[7, 60], [8, 300], [9, 350], [10, 120], [11, 60]].forEach(function (b, i) { var x = 44 + i * 66; s += bar(x, 270, 48, b[1] * 0.5, '#fde68a', b[0]) + tx(x + 24, 264 - b[1] * 0.5, String(b[1])) + tx(x + 24, 294, String(b[0])); });
    return fig(352, s + t2(200, 318, 'Giờ bắt đầu đo', 'Start of the hour'),
      'Biểu đồ nước tiểu tạo ra trong từng giờ. Giờ 7: 60 mL. Giờ 8: 300 mL. Giờ 9: 350 mL. Giờ 10: 120 mL. Giờ 11: 60 mL.',
      'Bar chart of urine made in each hour. Hour 7: 60 mL. Hour 8: 300 mL. Hour 9: 350 mL. Hour 10: 120 mL. Hour 11: 60 mL.');
  })();

  /* Thang glucose 3–8 mmol/L, 64 đơn vị vẽ cho 1 mmol/L, vạch nhỏ 0,2. */
  FIG.glucose = (function () {
    var X = function (v) { return 40 + (v - 3) * 64; }, s = t2(200, 32, 'Glucose lúc đói (mmol/L)', 'Fasting glucose (mmol/L)') + box(40, 124, 320, 22, HEAD, INK), i;
    for (i = 0; i <= 25; i++) s += ln(X(3 + i / 5), 146, X(3 + i / 5), i % 5 ? 154 : 162, INK, i % 5 ? 1.5 : 2.5) + (i % 5 ? '' : tx(X(3 + i / 5), 184, String(3 + i / 5)));
    [['A', 6.8], ['B', 3.4], ['C', 4.6], ['D', 7.2]].forEach(function (m) { var x = X(m[1]); s += tx(x, 88, m[0]) + path('M' + r1(x) + ' 122 L' + r1(x - 7) + ' 100 L' + r1(x + 7) + ' 100 Z', '#7c3aed', '#7c3aed', 1, ' data-g="' + m[0] + '"'); });
    return fig(200, s, 'Thang glucose lúc đói từ 3 đến 8 mmol/L, mỗi vạch nhỏ 0,2. Kim A ở 6,8; kim B ở 3,4; kim C ở 4,6; kim D ở 7,2.',
      'Fasting glucose scale from 3 to 8 mmol/L, small marks every 0.2. Pointer A is at 6.8, B at 3.4, C at 4.6, D at 7.2.');
  })();

  FIG.slip = fig(210, note([['Phiếu xét nghiệm máu', 'Blood test report'], ['Tuổi: 41', 'Age: 41'], ['Uric acid: 380 μmol/L', 'Uric acid: 380 μmol/L']]),
    'Phiếu xét nghiệm máu ghi: tuổi 41, uric acid 380 μmol/L.', 'A blood test report reads: age 41, uric acid 380 μmol/L.');

  FIG.reflex = fig(196,
    cell(14, 18, 90, 62, 'Da tay', 'Skin') + arr(106, 49, 124, 49) + cell(128, 18, 156, 62, 'Dây cảm giác', 'Sensory nerve') + arr(286, 49, 304, 49) + cell(308, 18, 78, 62, '?') +
      path('M347 82 L347 100 L94 100 L94 112', 'none', SOFT, 3.5) + arr(94, 100, 94, 116) + cell(14, 118, 160, 62, 'Dây vận động', 'Motor nerve') + arr(176, 149, 202, 149) + cell(206, 118, 150, 62, 'Cơ tay', 'Arm muscle'),
    'Sơ đồ đường tín hiệu: da tay, dây cảm giác, một ô dấu hỏi, dây vận động, cơ tay.', 'A flow chart of the signal: skin, sensory nerve, a box with a question mark, motor nerve, arm muscle.');

  /* Mắt nhìn vật ở gần: hai tia qua thể thuỷ tinh cắt nhau ở (336, 136), sau màng lưới (x = 290 trên trục). */
  FIG.eye = (function () {
    var F = [336, 136], s = dot(200, 136, 90, '#f0f9ff', INK, ' data-part="ball"') + path('M263.6 72.4 A90 90 0 0 1 263.6 199.6', 'none', '#dc2626', 7) + '<ellipse cx="136" cy="136" rx="13" ry="42" fill="#bae6fd" stroke="' + INK + '" stroke-width="2"/>';
    [104, 168].forEach(function (y) {
      var k = (F[1] - y) / (F[0] - 136), a = 1 + k * k, b = -64 + k * (y - 136), c = 64 * 64 + (y - 136) * (y - 136) - 8100, t = (-b + Math.sqrt(b * b - a * c)) / a;
      s += ln(30, 136, 136, y, '#ca8a04', 3) + ln(136, y, 136 + t, y + k * t, '#ca8a04', 3, ' data-ray="in"') + ln(136 + t, y + k * t, F[0], F[1], '#ca8a04', 3, ' stroke-dasharray="5 5" data-ray="out"');
    });
    return fig(262, s + dot(30, 136, 6, INK) + dot(F[0], F[1], 7, '#dc2626', INK, ' data-part="focus"') + t2(14, 34, 'Vật ở gần', 'Near object', 'start') + ln(30, 64, 30, 126, INK, 1.5) + t2(330, 34, 'Màng lưới', 'Retina') + ln(312, 64, 280, 92, INK, 1.5) + t2(334, 206, 'Hội tụ ở đây', 'Rays meet'),
      'Mặt cắt cầu mắt. Hai tia sáng từ một vật ở gần đi qua thể thuỷ tinh. Điểm hội tụ nằm phía sau màng lưới.', 'A cross-section of an eyeball. Two light rays from a near object pass through the lens. The point where they meet is behind the retina.');
  })();

  FIG.desk = fig(262, note([['Đèn: đủ sáng', 'Lamp: bright enough'], ['Mắt tới vở: 28 cm', 'Eyes to notebook: 28 cm'], ['Học liền một mạch: 90 phút', 'Study without a break: 90 min'], ['Tai nghe: âm lượng vừa phải', 'Earphones: moderate volume']]),
    'Phiếu tự kiểm tra: đèn đủ sáng; mắt tới vở 28 cm; học liền một mạch 90 phút; tai nghe âm lượng vừa phải.', 'Self-check card: lamp bright enough; eyes to notebook 28 cm; study without a break 90 minutes; earphones at moderate volume.');

  FIG.skin = fig(248,
    '<rect data-layer="1" x="30" y="24" width="270" height="22" fill="#fdba74" stroke="' + INK + '" stroke-width="2"/><rect data-layer="2" x="30" y="46" width="270" height="96" fill="#fecaca" stroke="' + INK + '" stroke-width="2"/><rect data-layer="3" x="30" y="142" width="270" height="84" fill="#fef08a" stroke="' + INK + '" stroke-width="2"/>' +
      [[35, 1], [94, 2], [184, 3]].map(function (p) { return ln(290, p[0], 334, p[0], INK, 2) + tag(351, p[0], String(p[1])); }).join(''),
    'Mặt cắt da vẽ đơn giản, ba lớp đánh số từ mặt da vào sâu: lớp 1 mỏng, lớp 2 dày hơn, lớp 3 ở dưới cùng.', 'A simple cross-section of skin, three layers numbered from the surface inwards: layer 1 is thin, layer 2 thicker, layer 3 at the bottom.');

  /* 0,11 đơn vị vẽ cho 1 mL mỗi phút. */
  FIG.skinFlow = (function () {
    var s = t2(14, 32, 'Máu qua da (mL mỗi phút)', 'Blood through the skin (mL per min)', 'start') + ln(40, 262, 370, 262, INK, 2.5);
    [[10, 150], [25, 400], [38, 1500]].forEach(function (b, i) { var x = 70 + i * 104; s += bar(x, 262, 60, b[1] * 0.11, '#fca5a5', b[0]) + tx(x + 30, 256 - b[1] * 0.11, String(b[1])) + tx(x + 30, 288, b[0] + ' °C'); });
    return fig(304, s, 'Biểu đồ lượng máu qua da mỗi phút. Phòng 10 độ C: 150 mL. Phòng 25 độ C: 400 mL. Phòng 38 độ C: 1500 mL.',
      'Bar chart of blood flowing through the skin each minute. Room at 10 degrees C: 150 mL. At 25 degrees C: 400 mL. At 38 degrees C: 1500 mL.');
  })();

  /* 4,8 đơn vị vẽ cho 1 °C, trục đứng từ 10 °C. */
  FIG.temps = (function () {
    var X = function (r) { return 86 + (r - 12) * 11; }, Y = function (t) { return 236 - (t - 10) * 4.8; }, s = t2(14, 32, 'Nhiệt độ đo được (°C)', 'Measured temperature (°C)', 'start');
    [10, 20, 30, 40].forEach(function (t) { s += ln(56, Y(t), 366, Y(t), '#cbd5e1', 1.5) + tx(48, Y(t) + 7, String(t), 'end'); });
    [12, 24, 36].forEach(function (r) { s += ln(X(r), 236, X(r), 242, INK, 2) + tx(X(r), 262, String(r)); });
    return fig(320, s + axes(56, 236, 384, 74) + poly([[12, 37], [24, 37], [36, 37]].map(function (p) { return [X(p[0]), Y(p[1])]; }), '#dc2626', 't1') + poly([[12, 22], [24, 30], [36, 35]].map(function (p) { return [X(p[0]), Y(p[1])]; }), '#2563eb', 't2') +
      tx(72, Y(37) + 7, '1', 'middle', '#dc2626') + tx(72, Y(22) + 7, '2', 'middle', '#2563eb') + t2(216, 286, 'Nhiệt độ phòng (°C)', 'Room temperature (°C)'),
      'Đồ thị hai đường theo nhiệt độ phòng 12, 24 và 36 độ C. Đường 1 nằm ngang ở 37 độ C. Đường 2 đi lên: 22, 30 rồi 35 độ C.',
      'Graph with two lines for rooms at 12, 24 and 36 degrees C. Line 1 stays flat at 37 degrees C. Line 2 climbs: 22, 30, then 35 degrees C.');
  })();

  FIG.glands = fig(302, table([14, 194, 386], [['Tuyến', 'Gland'], ['Việc', 'Job']],
    [[['Tuyến yên', 'Pituitary'], ['giúp tăng trưởng', 'helps growth']], [['Tuyến giáp', 'Thyroid'], ['tạo hormone TH', 'makes TH']], [['Tuyến trên thận', 'Adrenal glands'], ['tạo insulin', 'make insulin']], [['Tuyến sinh dục', 'Sex glands'], ['điều hoà dậy thì', 'guide puberty']]], 54),
    'Bảng bốn tuyến và việc của tuyến. Tuyến yên: giúp tăng trưởng. Tuyến giáp: tạo hormone TH. Tuyến trên thận: tạo insulin. Tuyến sinh dục: điều hoà dậy thì.',
    'Table of four glands and their jobs. Pituitary: helps growth. Thyroid: makes TH. Adrenal glands: make insulin. Sex glands: guide puberty.');

  /* Hai hormone của tuyến tuỵ quanh một bữa cơm ở giờ 1 (minh hoạ). */
  FIG.pancreas = (function () {
    var X = function (t) { return 40 + t * 54; }, Y = function (v) { return 242 - v * 1.7; }, P = function (l) { return l.map(function (p) { return [X(p[0]), Y(p[1])]; }); }, s = t2(14, 32, 'Lượng hormone', 'Hormone level', 'start');
    for (var t = 0; t <= 6; t++) s += ln(X(t), 242, X(t), 248, INK, 2) + tx(X(t), 268, String(t));
    return fig(324, s + axes(40, 242, 386, 74) + ln(X(1), 242, X(1), 84, '#ea580c', 2.5, ' stroke-dasharray="6 5" data-part="meal"') + t2(212, 84, 'Bữa cơm lúc giờ 1', 'Meal at hour 1', 'start') +
      poly(P([[0, 18], [1, 18], [1.5, 60], [2, 72], [3, 42], [4, 24], [5, 18], [6, 16]]), '#2563eb', 'X') + poly(P([[0, 56], [1, 58], [1.5, 40], [2, 28], [3, 32], [4, 46], [5, 60], [6, 68]]), '#dc2626', 'Y') +
      tx(X(2) + 4, Y(72) - 10, 'X', 'middle', '#2563eb') + tx(X(6) + 14, Y(68) + 7, 'Y', 'middle', '#dc2626') + t2(202, 292, 'Thời gian (giờ)', 'Time (hours)'),
      'Đồ thị hai hormone X và Y của tuyến tuỵ, vẽ minh hoạ. Bữa cơm lúc giờ 1. Sau bữa cơm X tăng vọt rồi giảm dần. Y giảm sau bữa cơm rồi tăng dần tới giờ 6.',
      'Graph of two pancreas hormones, X and Y, for illustration. A meal is at hour 1. After the meal X shoots up, then falls. Y drops after the meal, then climbs until hour 6.');
  })();

  FIG.signals = fig(194, table([14, 124, 256, 386], [['Tín hiệu', 'Signal'], ['Tới nơi sau', 'Arrives in'], ['Tác dụng', 'Lasts']],
    [['P', ['0,03 giây', '0.03 s'], ['1 giây', '1 s']], ['Q', ['40 giây', '40 s'], ['30 phút', '30 min']]], 54),
    'Bảng hai tín hiệu. P: tới nơi sau 0,03 giây, tác dụng 1 giây. Q: tới nơi sau 40 giây, tác dụng 30 phút.', 'Table of two signals. P: arrives in 0.03 s, lasts 1 s. Q: arrives in 40 s, lasts 30 min.');

  FIG.drink = fig(222, box(172, 14, 56, 30, '#94a3b8', INK, 6) + path('M176 44 L224 44 L224 58 C300 66 344 80 344 104 L344 206 L56 206 L56 104 C56 80 100 66 176 58 Z', '#fecaca', INK, 2) + box(66, 86, 268, 112, '#ffffff', INK, 6) +
    t2(200, 116, 'Chai 400 mL', '400 mL bottle') + t2(200, 166, '100 mL có 9 g đường', '9 g of sugar per 100 mL'),
    'Chai nước ngọt, nhãn ghi: chai 400 mL, 100 mL có 9 g đường.', 'A bottle of soft drink. The label reads: 400 mL bottle, 9 g of sugar per 100 mL.');

  FIG.female = fig(100, cell(14, 18, 138, 62, 'Buồng trứng', 'Ovary') + arr(154, 49, 174, 49) + cell(178, 18, 72, 62, '?') + arr(252, 49, 272, 49) + cell(276, 18, 110, 62, 'Tử cung', 'Uterus'),
    'Sơ đồ khối: buồng trứng, một ô dấu hỏi, tử cung.', 'A block diagram: ovary, a box with a question mark, uterus.');

  /* Niêm mạc tử cung, chu kì giả sử 28 ngày, rụng trứng ngày 14. */
  FIG.lining = (function () {
    var X = function (d) { return 34 + d * 9.4; }, Y = function (v) { return 246 - v * 14; }, P = function (l) { return l.map(function (p) { return [X(p[0]), Y(p[1])]; }); }, s = t2(14, 32, 'Độ dày niêm mạc', 'Lining thickness', 'start');
    [7, 14, 21, 28, 35].forEach(function (d) { s += ln(X(d), 246, X(d), 252, INK, 2) + tx(X(d), 272, String(d)); });
    return fig(326, s + axes(34, 246, 386, 74) + ln(X(14), 246, X(14), 112, '#ea580c', 2.5, ' stroke-dasharray="6 5" data-part="ovulation"') + t2(X(14) - 8, 96, 'Rụng trứng', 'Ovulation', 'end') +
      poly(P([[5, 2], [14, 7.5], [21, 10], [28, 10.2]]), '#475569', 'both') + poly(P([[28, 10.2], [29, 8], [31, 4], [33, 2], [35, 2]]), '#2563eb', 'A') + poly(P([[28, 10.2], [35, 10.8]]), '#dc2626', 'B') +
      tx(X(35) + 14, Y(2) + 7, 'A', 'middle', '#2563eb') + tx(X(35) + 14, Y(10.8) + 7, 'B', 'middle', '#dc2626') + t2(202, 294, 'Ngày', 'Day'),
      'Đồ thị độ dày niêm mạc tử cung theo ngày, vẽ minh hoạ. Niêm mạc dày dần, rụng trứng ngày 14. Từ ngày 28, đường A tụt xuống mỏng, đường B vẫn dày.',
      'Graph of the thickness of the uterus lining by day, for illustration. The lining thickens; ovulation is on day 14. From day 28, line A drops to thin while line B stays thick.');
  })();

  FIG.steps = fig(258, cell(80, 16, 240, 60, '1. Trứng rụng', '1. Egg released') + arr(200, 78, 200, 96) + cell(80, 99, 240, 60, '2. Thụ tinh', '2. Fertilisation') + arr(200, 161, 200, 179) + cell(80, 182, 240, 60, '3. Phôi làm tổ', '3. Implantation'),
    'Ba khâu nối tiếp: 1, trứng rụng; 2, thụ tinh; 3, phôi làm tổ.', 'Three steps in order: 1, egg released; 2, fertilisation; 3, implantation.');

  /* ---------- câu hỏi ---------- */
  KL.sinh8CoTheDrills = [
    { id: 'sinh8-ct-khai-quat-van-dong', title: { vi: 'Sinh học 8 · Cơ thể người và hệ vận động', en: 'Biology 8 · The human body and movement' }, goal: GOAL,
      levels: [
        lv('b8-bo-parts', 'Các phần, các lớp và khoang cơ thể', 'Body parts, layers and cavities'),
        lv('b8-bo-organs', 'Cơ quan thuộc hệ cơ quan nào', 'Which system each organ belongs to'),
        lv('b8-bo-systems', 'Các hệ cơ quan phối hợp', 'Organ systems working together'),
        lv('b8-mv-structure', 'Cấu tạo hệ vận động, thành phần của xương', 'Locomotor system parts and bone composition'),
        lv('b8-mv-lever', 'Cơ kéo xương như đòn bẩy', 'Muscles working bones like levers'),
        lv('b8-mv-health', 'Giữ xương khoẻ, xử trí khi nghi gãy xương', 'Healthy bones and suspected fractures')],
      questions: [
        q('b8-bo-parts-de1', 'explain', 'b8-body-overview', 2,
          'Hình vẽ đơn giản mặt cắt ngang cánh tay. Khi con gập khuỷu, phần nào co ngắn lại để kéo xương?', 'The picture is a simple cross-section of an arm. When you bend your elbow, which part shortens to pull the bone?',
          [
            o('Số 3', 'Number 3', 'Đây là lớp cơ, nằm dưới lớp mỡ và bám vào xương.', 'This is the muscle layer. It lies under the fat and is attached to the bone.'),
            o('Số 1', 'Number 1', 'Phần ngoài cùng là da. Da che chở cho cánh tay chứ không kéo xương.', 'The outermost part is skin. It protects the arm but does not pull the bone.'), // lỗi: nhầm da với cơ
            o('Số 2', 'Number 2', 'Lớp nằm ngay dưới da là mỡ. Mỡ không tự co được, con đi sâu thêm một lớp.', 'The layer just under the skin is fat. Fat cannot contract, so go one layer deeper.'), // lỗi: quên lớp mỡ
            o('Số 4', 'Number 4', 'Phần trong cùng là xương. Xương bị kéo chứ không tự co ngắn.', 'The innermost part is bone. It gets pulled; it does not shorten.')], // lỗi: nghĩ xương tự cử động
          'Từ ngoài vào trong là da, lớp mỡ, cơ rồi xương. Trong bốn phần này, cơ co ngắn lại để kéo xương.', 'From the outside in: skin, fat, muscle, then bone. Of the four, muscle is the part that shortens and pulls the bone.', FIG.arm),
        q('b8-bo-parts-de2', 'find-error', 'b8-body-overview', 0,
          'Trang viết tên bốn cơ quan lên sơ đồ thân người. Tên nào bị đặt nhầm khoang?', 'Trang writes four organ names on a diagram of the trunk. Which name is in the wrong cavity?',
          [
            o('Thận', 'Kidneys', 'Hai quả thận nằm trong khoang bụng, tức là phía dưới cơ hoành.', 'The kidneys are in the abdominal cavity, below the diaphragm.'),
            o('Tim', 'Heart', 'Cơ quan này nằm cùng khoang với phổi, phía trên cơ hoành. Trang ghi đúng chỗ.', 'This organ shares a cavity with the lungs, above the diaphragm. Trang has it right.'), // lỗi: không nhớ khoang ngực
            o('Gan', 'Liver', 'Cơ quan này nằm ngay dưới cơ hoành, bên phải của người trong hình. Con xem lại nửa trên của sơ đồ.', 'This organ sits just below the diaphragm, on the person’s right. Look again at the top half.'), // lỗi: nghĩ gan ở ngực vì gần xương sườn
            o('Dạ dày', 'Stomach', 'Cơ quan này nằm trong khoang bụng, lệch trái. Con xem lại các tên ở phía trên cơ hoành.', 'This organ is in the abdominal cavity, towards the left. Check the names above the diaphragm.')], // lỗi: nhầm khoang của dạ dày
          'Cơ hoành ngăn thân người thành hai khoang. Khoang ngực có tim và phổi; gan, dạ dày, ruột, thận nằm trong khoang bụng.', 'The diaphragm splits the trunk into two cavities. The heart and lungs are in the chest; the liver, stomach, intestines and kidneys are in the abdomen.', FIG.torso),
        q('b8-bo-organs-de1', 'explain', 'b8-body-overview', 1,
          'Nhóm nào gồm toàn cơ quan của cùng một hệ?', 'In which group do all the organs belong to the same system?',
          [
            o('Thận, bóng đái, ống đái', 'Kidneys, bladder, urethra', 'Cả ba đều tham gia tạo, chứa và đưa nước tiểu ra ngoài.', 'All three help to make, store or carry out urine.'),
            o('Tim, phổi, mạch máu', 'Heart, lungs, blood vessels', 'Trong nhóm này có một cơ quan lo trao đổi khí, thuộc hệ hô hấp.', 'One organ in this group handles gas exchange and belongs to the respiratory system.'), // lỗi: gộp phổi vào hệ tuần hoàn vì gần tim
            o('Dạ dày, ruột non, thận', 'Stomach, small intestine, kidneys', 'Hai cơ quan đầu xử lí thức ăn, còn cơ quan cuối lọc máu nên thuộc hệ khác.', 'The first two deal with food, but the last one filters blood, so it is in another system.'), // lỗi: xếp theo khoang bụng
            o('Não, tuỷ sống, tuyến giáp', 'Brain, spinal cord, thyroid', 'Cơ quan cuối tạo hormone nên thuộc hệ nội tiết. Con xét việc của từng cơ quan nhé.', 'The last one makes hormones, so it is in the endocrine system. Check what each organ does.')], // lỗi: gộp hai hệ điều khiển
          'Muốn xếp cơ quan vào hệ, con hỏi cơ quan đó làm việc gì. Nằm gần nhau chưa chắc đã cùng một hệ.', 'To place an organ in a system, ask what job it does. Being close together does not make organs part of one system.'),
        q('b8-bo-organs-de2', 'find-error', 'b8-body-overview', 3,
          'Khoa ghép mỗi cơ quan với một hệ cơ quan. Dòng nào trong bảng sai?', 'Khoa matches each organ with a system. Which row of the table is wrong?',
          [
            o('Dòng 4', 'Row 4', 'Ruột già lấy bớt nước từ chất bã rồi tạo phân, đó là việc của hệ tiêu hoá.', 'The large intestine takes water from the leftovers and forms faeces. That is the job of the digestive system.'),
            o('Dòng 1', 'Row 1', 'Tuỷ sống cùng não điều khiển cơ thể bằng xung thần kinh, nên ghép vậy là đúng.', 'The spinal cord, with the brain, controls the body using nerve impulses, so this match is right.'), // lỗi: nghĩ tuỷ sống là xương
            o('Dòng 2', 'Row 2', 'Khí quản dẫn không khí xuống phổi, nên ghép vậy là đúng.', 'The windpipe leads air to the lungs, so this match is right.'), // lỗi: nhầm khí quản với thực quản
            o('Dòng 3', 'Row 3', 'Mạch máu chở máu đi khắp nơi, nên ghép vậy là đúng.', 'Blood vessels carry blood everywhere, so this match is right.')], // lỗi: không chắc mạch máu là cơ quan
          'Hệ bài tiết đưa ra ngoài chất thải do tế bào tạo ra và chất dư trong máu. Phân chủ yếu là phần thức ăn còn lại, nên ruột già thuộc hệ tiêu hoá.', 'The excretory system removes waste made by cells and extra substances from the blood. Faeces are mostly leftover food, so the large intestine belongs to the digestive system.', FIG.organTable),
        q('b8-bo-systems-de1', 'real-world', 'b8-body-overview', 1,
          'Con đang xâu kim. Mắt nhìn lỗ kim, ngón tay chỉnh sợi chỉ theo từng chút. Hệ nào nhận tin từ mắt rồi ra lệnh ngay cho ngón tay?', 'You are threading a needle. Your eyes watch the hole and your fingers keep adjusting the thread. Which system takes the message from your eyes and commands your fingers at once?',
          [
            o('Hệ thần kinh', 'Nervous system', 'Tin từ mắt về não, rồi lệnh từ não theo dây thần kinh tới các cơ ngón tay.', 'The message goes from the eyes to the brain, then the command travels along nerves to the finger muscles.'),
            o('Hệ vận động', 'Locomotor system', 'Hệ này làm ngón tay cử động, nhưng phải có lệnh thì cơ mới co.', 'This system moves the fingers, but the muscles contract only when they are told to.'), // lỗi: nhầm bộ phận làm với bộ phận điều khiển
            o('Hệ nội tiết', 'Endocrine system', 'Hệ này cũng điều khiển cơ thể, nhưng bằng hormone đi theo máu, chậm hơn nhiều.', 'This system also controls the body, but with hormones carried in the blood, which is much slower.'), // lỗi: nhầm hai hệ điều khiển
            o('Hệ tuần hoàn', 'Circulatory system', 'Máu chở oxygen tới ngón tay. Máu không mang hình ảnh lỗ kim tới đó.', 'Blood brings oxygen to the fingers. It does not carry the picture of the needle there.')], // lỗi: nghĩ máu truyền mọi tin
          'Ba hệ cùng làm việc: giác quan và thần kinh nhận tin, ra lệnh; hệ vận động làm; hệ tuần hoàn nuôi cả hai.', 'Three systems work together: the senses and nerves take in news and give orders, the locomotor system acts, and the circulatory system feeds both.'),
        q('b8-bo-systems-de2', 'explain', 'b8-body-overview', 0,
          'Vy đếm nhịp tim và nhịp thở trong một phút: trước, đang và sau khi nhảy dây (số liệu giả sử). Nhận xét nào đúng với bảng?', 'Vy counts heartbeats and breaths per minute before, during and after skipping (made-up data). Which statement fits the table?',
          [
            o('Hai nhịp cùng tăng khi nhảy, cùng giảm khi nghỉ', 'Both rise while skipping and fall with rest', 'Tim và phổi thay đổi theo nhau vì cùng lo đưa oxygen tới cơ.', 'The heart and lungs change together because both help bring oxygen to the muscles.'),
            o('Chỉ nhịp tim tăng, còn nhịp thở giữ nguyên', 'Only the heartbeat rises; breathing stays the same', 'So hai số ở cột bên phải, dòng đầu và dòng giữa, con sẽ thấy chúng khác nhau nhiều.', 'Compare the first two numbers in the right-hand column. They are quite different.'), // lỗi: chỉ đọc một cột
            o('Sau 10 phút nghỉ, hai nhịp vẫn như lúc nhảy', 'After 10 min of rest both are as high as when skipping', 'Dòng cuối gần với dòng đầu hơn là dòng giữa. Con so lại từng cột nhé.', 'The last row is closer to the first row than to the middle one. Compare each column again.'), // lỗi: đọc nhầm dòng
            o('Nhịp thở tăng thì nhịp tim phải giảm để bù lại', 'When breathing speeds up, the heart slows to make up', 'Từ dòng đầu sang dòng giữa, cả hai cột đều đổi cùng một chiều.', 'From the first row to the middle one, both columns change in the same direction.')], // lỗi: nghĩ hai hệ làm thay nhau
          'Hệ hô hấp lấy oxygen, hệ tuần hoàn chở đi. Cơ làm việc nhiều thì cả hai hệ cùng tăng tốc, nghỉ thì cùng chậm lại.', 'The respiratory system takes in oxygen and the circulatory system carries it. When muscles work hard both speed up, and with rest both slow down.', FIG.rope),
        q('b8-mv-structure-de1', 'real-world', 'b8-movement', 3,
          'Phong trẹo cổ chân khi đá cầu. Bác sĩ nói phần nối xương với xương ở khớp bị kéo dãn quá mức. Đó là phần nào?', 'Phong twists an ankle while playing shuttlecock. The doctor says the part joining bone to bone at the joint was overstretched. Which part is it?',
          [
            o('Dây chằng', 'Ligament', 'Dây chằng nối xương với xương, giữ cho khớp khỏi lệch.', 'Ligaments join bone to bone and keep the joint in place.'),
            o('Gân', 'Tendon', 'Phần này nối cơ với xương. Con đọc lại xem bác sĩ nói nối cái gì với cái gì.', 'This joins muscle to bone. Read again what the doctor says is being joined.'), // lỗi: nhầm gân với dây chằng
            o('Bắp chân', 'Calf muscle', 'Bắp chân là cơ. Cơ tạo lực kéo chứ không nối hai xương ở khớp.', 'The calf is a muscle. It makes the pulling force; it does not join two bones at a joint.'), // lỗi: nhầm cơ với phần nối
            o('Tuỷ xương', 'Bone marrow', 'Phần này nằm bên trong xương, không nối ra bên ngoài.', 'This lies inside the bone and does not join anything outside.')], // lỗi: nhầm tên có chữ xương
          'Dây chằng nối xương với xương, gân nối cơ với xương. Trẹo chân thì con dừng chơi và báo ngay người lớn.', 'Ligaments join bone to bone; tendons join muscle to bone. If you twist an ankle, stop playing and tell an adult at once.'),
        q('b8-mv-structure-de2', 'explain', 'b8-movement', 2,
          'Thầy cô có ba mẫu xương động vật: một mẫu bình thường, một mẫu đã mất chất khoáng, một mẫu đã mất chất hữu cơ. Dựa vào bảng thử, mẫu nào đã mất chất hữu cơ?', 'A teacher has three animal bone samples: one normal, one without its minerals, one without its organic matter. From the test table, which sample has lost its organic matter?',
          [
            o('Mẫu 3', 'Sample 3', 'Mẫu này vẫn cứng nhưng gõ là nứt vỡ, tức là đã hết đàn hồi.', 'It is still stiff but cracks when tapped, so it is no longer springy.'),
            o('Mẫu 1', 'Sample 1', 'Mẫu này vừa cứng vừa không nứt, nên còn đủ cả hai thành phần.', 'It is stiff and does not crack, so it still has both parts.'), // lỗi: nghĩ cứng là thiếu chất hữu cơ
            o('Mẫu 2', 'Sample 2', 'Uốn cong được nghĩa là xương hết cứng. Con nhớ lại chất nào làm xương cứng.', 'It bends, so it has lost its stiffness. Which substance makes bone stiff?'), // lỗi: đổi vai trò hai thành phần
            o('Cả mẫu 1 và mẫu 2', 'Both samples 1 and 2', 'Hai mẫu này uốn cho kết quả khác nhau, nên không thể mất cùng một chất.', 'These two behave differently when bent, so they cannot have lost the same substance.')], // lỗi: chỉ nhìn cột gõ nhẹ
          'Chất khoáng làm xương cứng, chất hữu cơ làm xương đàn hồi. Mất chất hữu cơ thì xương vẫn cứng nhưng giòn.', 'Minerals make bone stiff; organic matter makes it springy. Without organic matter bone is still stiff but brittle.', FIG.boneTest),
        q('b8-mv-lever-de1', 'explain', 'b8-movement', 0,
          'Coi cẳng tay trong hình là một đòn bẩy đang nâng quyển sách. Điểm tựa nằm ở đâu?', 'Think of the forearm in the picture as a lever lifting a book. Where is the fulcrum?',
          [
            o('Số 1', 'Number 1', 'Xương cẳng tay quay quanh khớp khuỷu, nên khớp là điểm tựa.', 'The forearm turns around the elbow joint, so the joint is the fulcrum.'),
            o('Số 2', 'Number 2', 'Đây là chỗ cơ bám vào xương, nơi lực kéo tác dụng. Con tìm chỗ xương quay quanh.', 'This is where the muscle joins the bone and the pull acts. Find the spot the bone turns around.'), // lỗi: nhầm điểm đặt lực với điểm tựa
            o('Số 3', 'Number 3', 'Đây là chỗ đỡ quyển sách, tức là vật cần nâng.', 'This is where the book rests, the load being lifted.'), // lỗi: nhầm vật nâng với điểm tựa
            o('Số 4', 'Number 4', 'Vai ở đầu kia của xương cánh tay. Cẳng tay không quay quanh chỗ này.', 'The shoulder is at the far end of the upper arm. The forearm does not turn around it.')], // lỗi: chọn khớp to nhất
          'Trong đòn bẩy này, khớp khuỷu là điểm tựa, xương cẳng tay là thanh, cơ trước tạo lực kéo, quyển sách là vật cần nâng.', 'In this lever the elbow joint is the fulcrum, the forearm is the bar, the front muscle gives the pull and the book is the load.', FIG.elbow),
        q('b8-mv-lever-de2', 'explain', 'b8-movement', 1,
          'Biểu đồ cho chiều dài (cm, số giả sử) của hai cơ ở cánh tay trên. Khi chuyển từ tư thế 1 sang tư thế 2, khuỷu tay làm gì, nhờ cơ nào?', 'The chart shows the length (cm, made-up data) of two upper-arm muscles. Going from position 1 to position 2, what does the elbow do, and thanks to which muscle?',
          [
            o('Gập lại, nhờ cơ trước kéo', 'It bends; the front muscle pulls', 'Cơ trước ngắn lại tức là đang co và kéo cẳng tay lên.', 'The front muscle gets shorter, so it is contracting and pulling the forearm up.'),
            o('Gập lại, nhờ cơ sau đẩy', 'It bends; the back muscle pushes', 'Cơ chỉ kéo được, không đẩy được. Cơ sau dài ra vì đang dãn.', 'Muscles can only pull, not push. The back muscle gets longer because it is relaxing.'), // lỗi: nghĩ cơ đẩy được
            o('Duỗi ra, nhờ cơ sau kéo', 'It straightens; the back muscle pulls', 'Cơ đang kéo thì phải ngắn lại. Con so hai cột của cơ sau.', 'A muscle that pulls must get shorter. Compare the two bars for the back muscle.'), // lỗi: nghĩ cơ dài ra là đang co
            o('Duỗi ra, nhờ cơ trước đẩy', 'It straightens; the front muscle pushes', 'Cơ trước ngắn lại nên đang kéo. Con nghĩ xem lực kéo ấy đưa cẳng tay về phía nào.', 'The front muscle is shorter, so it is pulling. Which way does that move the forearm?')], // lỗi: ngược chiều và nghĩ cơ đẩy
          'Cơ nào ngắn lại là cơ đang co và kéo xương. Cơ ở phía bên kia dãn ra, nên dài thêm.', 'The muscle that gets shorter is the one contracting and pulling the bone. The one on the other side relaxes and gets longer.', FIG.muscles),
        q('b8-mv-health-de1', 'find-error', 'b8-movement', 1,
          'Linh viết tờ ghi nhớ “Khi bạn ngã, nghi gãy xương cẳng tay”. Dòng nào phải bỏ?', 'Linh writes a reminder: “When a friend falls and may have broken a forearm”. Which line must go?',
          [
            o('Dòng 2', 'Line 2', 'Nắn hay kéo chỗ nghi gãy có thể làm hỏng thêm mạch máu và dây thần kinh.', 'Pushing or pulling a possible break can damage blood vessels and nerves.'),
            o('Dòng 1', 'Line 1', 'Giữ yên thì chỗ đau không bị thương thêm, nên dòng này cần giữ.', 'Keeping still stops the injury from getting worse, so this line should stay.'), // lỗi: nghĩ phải cử động cho đỡ
            o('Dòng 3', 'Line 3', 'Người lớn và nhân viên y tế biết cách nẹp và đưa bạn đi khám, nên cần gọi sớm.', 'Adults and medical staff know how to splint the arm and get help, so calling early is right.'), // lỗi: nghĩ tự lo được
            o('Dòng 4', 'Line 4', 'Bạn đang đau và lo, có người ở cạnh sẽ yên tâm hơn. Dòng này không gây hại.', 'Your friend is hurt and worried, and company helps. This line does no harm.')], // lỗi: nghĩ phải tránh xa
          'Nghi gãy xương thì không nắn, không kéo, không cho cử động. Con gọi người lớn hoặc 115; người đã học sơ cứu mới đặt nẹp.', 'With a possible fracture, do not push, pull or move the arm. Call an adult or 115; only someone trained in first aid should put on a splint.', FIG.fallNote),
        q('b8-mv-health-de2', 'real-world', 'b8-movement', 3,
          'Bà của Mai bị loãng xương, bác sĩ dặn cẩn thận kẻo gãy xương. Việc nào ở nhà giúp bà nhiều nhất?', 'Mai’s grandmother has osteoporosis and the doctor warns about fractures. What helps her most at home?',
          [
            o('Dọn lối đi và lau khô sàn để bà khỏi ngã', 'Clear the path and dry the floor so she does not fall', 'Xương loãng dễ gãy dù chỉ ngã nhẹ, nên tránh ngã là việc rất đáng làm.', 'Thin bones can break even in a light fall, so preventing falls is well worth doing.'),
            o('Để bà nằm nghỉ suốt ngày cho xương khỏi mỏi', 'Let her lie down all day so her bones can rest', 'Xương cần được vận động vừa sức mới giữ được độ chắc. Nằm mãi không có lợi.', 'Bones need gentle exercise to stay strong. Lying down all the time does not help.'), // lỗi: nghĩ xương cần nghỉ hẳn
            o('Nhắc bà ăn thật ít để người nhẹ, xương đỡ nặng', 'Tell her to eat very little so her bones carry less', 'Xương cần calcium và vitamin D từ bữa ăn. Ăn quá ít thì xương thiếu chất.', 'Bones need calcium and vitamin D from food. Eating too little leaves them short.'), // lỗi: nghĩ nhẹ người là xương khoẻ
            o('Lấy thuốc xương của bác hàng xóm cho bà uống thử', 'Give her a neighbour’s bone medicine to try', 'Thuốc của người khác có thể không hợp với bà. Chuyện thuốc để bác sĩ của bà quyết định.', 'Someone else’s medicine may not suit her. Her own doctor decides about medicine.')], // lỗi: dùng thuốc người khác
          'Loãng xương làm vách xương mỏng và thưa. Nhà cửa gọn, sàn khô, ăn đủ chất và vận động theo lời bác sĩ đều giúp bà.', 'Osteoporosis makes the walls inside bone thin and sparse. A tidy home, dry floors, good food and exercise as the doctor advises all help.')
      ]
    },
    { id: 'sinh8-ct-tieu-hoa-mau', title: { vi: 'Sinh học 8 · Tiêu hoá, máu và môi trường trong', en: 'Biology 8 · Digestion, blood and the internal environment' }, goal: GOAL,
      levels: [
        lv('b8-dg-organs', 'Ống tiêu hoá và tuyến tiêu hoá', 'Digestive tract and glands'),
        lv('b8-dg-process', 'Tiêu hoá cơ học, hoá học và hấp thụ', 'Mechanical and chemical digestion, absorption'),
        lv('b8-dg-nutrition', 'Bữa ăn cân đối, thực phẩm an toàn', 'Balanced meals and safe food'),
        lv('b8-cr-blood', 'Thành phần máu, việc của tế bào máu', 'Blood components and blood cell jobs'),
        lv('b8-ho-internal', 'Các dịch của môi trường trong', 'Fluids of the internal environment')],
      questions: [
        q('b8-dg-organs-de1', 'explain', 'b8-digestion', 2,
          'Sơ đồ vẽ đường đi của miếng thịt. Ô dấu hỏi là phần nào?', 'The diagram shows the path of a bite of meat. What goes in the box with the question mark?',
          [
            o('Thực quản', 'Oesophagus', 'Ống này co bóp từng đợt, đẩy thức ăn từ hầu xuống dạ dày.', 'This tube squeezes in waves and pushes food from the pharynx down to the stomach.'),
            o('Khí quản', 'Windpipe', 'Ống này dẫn không khí xuống phổi. Khi con nuốt, lối vào ống được đậy lại.', 'This tube carries air to the lungs. Its entrance is covered when you swallow.'), // lỗi: nhầm hai ống ở cổ
            o('Ruột già', 'Large intestine', 'Phần này nằm sau ruột non. Con tìm phần nối hầu với dạ dày.', 'This comes after the small intestine. Find the part that joins the pharynx to the stomach.'), // lỗi: sai thứ tự
            o('Gan', 'Liver', 'Thức ăn không đi qua cơ quan này. Đây là tuyến nằm ngoài ống tiêu hoá.', 'Food does not pass through this organ. It is a gland outside the tract.')], // lỗi: nghĩ thức ăn đi qua gan
          'Thức ăn đi một chiều: miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn.', 'Food moves one way: mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus.', FIG.tract),
        q('b8-dg-organs-de2', 'real-world', 'b8-digestion', 0,
          'Theo chỉ định của bác sĩ, một người nuốt viên nang có camera. Viên nang trôi như thức ăn và chụp hình dọc đường. Nó không chụp được bên trong cơ quan nào?', 'On a doctor’s orders, a person swallows a capsule with a camera. It travels like food and takes pictures on the way. Which organ can it not photograph from the inside?',
          [
            o('Gan', 'Liver', 'Thức ăn không đi qua gan, nên viên nang cũng không vào đó.', 'Food does not pass through the liver, so the capsule never enters it.'),
            o('Thực quản', 'Oesophagus', 'Viên nang vừa nuốt xong là trôi qua ống này để xuống dạ dày.', 'Right after being swallowed, the capsule slides through this tube to the stomach.'), // lỗi: quên thực quản là ống
            o('Ruột non', 'Small intestine', 'Đoạn ống dài này nằm ngay sau dạ dày, viên nang có đi qua.', 'This long stretch comes right after the stomach, so the capsule does pass through it.'), // lỗi: nghĩ thức ăn dừng ở dạ dày
            o('Ruột già', 'Large intestine', 'Viên nang ra ngoài cùng phân, nên phải qua đoạn này.', 'The capsule leaves with the faeces, so it must pass here.')], // lỗi: quên đoạn cuối
          'Ống tiêu hoá là chỗ thức ăn đi qua. Gan và tuỵ là tuyến nằm ngoài ống, chỉ gửi dịch vào ruột non.', 'The digestive tract is where food passes. The liver and pancreas are glands outside it; they only send juices into the small intestine.'),
        q('b8-dg-process-de1', 'explain', 'b8-digestion', 3,
          'Thầy cô cho dầu ăn và nước vào hai ống nghiệm, thêm dịch mật vào ống 2, lắc đều rồi để yên. Dịch mật đã làm gì với dầu?', 'A teacher puts cooking oil and water in two test tubes, adds bile to tube 2, shakes both and lets them stand. What has the bile done to the oil?',
          [
            o('Chia dầu thành giọt nhỏ', 'Split it into small drops', 'Ở ống 2, dầu thành các chấm li ti, không còn dồn lại một lớp.', 'In tube 2 the oil is in tiny dots and no longer gathers in one layer.'),
            o('Cắt dầu thành acid béo', 'Cut it into fatty acids', 'Muốn cắt thành chất mới phải có enzyme, mà dịch mật không có enzyme.', 'Cutting it into new substances takes an enzyme, and bile contains none.'), // lỗi: nghĩ mật có enzyme
            o('Đổi dầu thành glucose', 'Turn it into glucose', 'Glucose có từ tinh bột. Trong ống 2 vẫn thấy các chấm dầu màu vàng.', 'Glucose comes from starch. Yellow dots of oil are still visible in tube 2.'), // lỗi: nhầm sản phẩm của lipid
            o('Làm dầu biến mất hẳn', 'Made it disappear', 'Dầu vẫn còn trong ống 2, chỉ nằm rải khắp ống. Con nhìn kĩ các chấm vàng.', 'The oil is still there in tube 2, only spread out. Look closely at the yellow dots.')], // lỗi: thấy mất lớp dầu thì nghĩ hết dầu
          'Dịch mật chia dầu thành giọt nhỏ, nhờ đó enzyme của dịch tuỵ và dịch ruột tiếp xúc được nhiều hơn để cắt lipid.', 'Bile splits oil into small drops. The enzymes in pancreatic and intestinal juice then touch more of it and can cut the lipids.', FIG.bile),
        q('b8-dg-process-de2', 'compute', 'b8-digestion', 1,
          'Thầy cô làm mô hình thành ruột non bằng hai dải giấy cùng bề rộng, lót vừa hai khay dài bằng nhau. Diện tích giấy ở khay 2 gấp bao nhiêu lần khay 1?', 'A teacher models the wall of the small intestine with two paper strips of the same width, lining two trays of equal length. The paper in tray 2 has how many times the area of the paper in tray 1?',
          [
            o('4,5 lần', '4.5 times', '90 : 20 = 4,5. Cùng bề rộng nên chỉ cần chia hai chiều dài.', '90 ÷ 20 = 4.5. The widths match, so you only divide the lengths.'),
            o('1 lần', '1 time', 'Hai khay dài bằng nhau, nhưng câu hỏi là về dải giấy. Con xem chiều dài của từng dải.', 'The trays are equally long, but the question is about the paper. Look at the length of each strip.'), // lỗi: so hai khay
            o('70 lần', '70 times', 'Số này là hiệu của hai chiều dài. Hỏi gấp bao nhiêu lần thì phải chia.', 'This is the difference between the lengths. “How many times” calls for division.'), // lỗi: trừ thay vì chia
            o('110 lần', '110 times', 'Số này là tổng của hai chiều dài. Con so sánh chứ không gộp hai dải lại.', 'This is the sum of the lengths. You are comparing the strips, not joining them.')], // lỗi: cộng
          'Gấp nếp giúp nhét nhiều bề mặt hơn vào cùng một chỗ. Ruột non có nếp gấp và vô số lông ruột nên mặt hấp thụ rất rộng.', 'Folding packs more surface into the same space. The small intestine has folds and countless villi, so its absorbing surface is very large.', FIG.folds),
        q('b8-dg-nutrition-de1', 'real-world', 'b8-digestion', 3,
          'Trong bốn khay cơm trưa, khay nào có đủ tinh bột, chất đạm và rau quả?', 'Which of the four lunch trays has starch, protein, and vegetables or fruit?',
          [
            o('Khay D', 'Tray D', 'Bún cho tinh bột, trứng cho chất đạm, rau cải cho vitamin và chất xơ.', 'Noodles give starch, egg gives protein, greens give vitamins and fibre.'),
            o('Khay A', 'Tray A', 'Cả ba món này đều thuộc nhóm tinh bột. Con tìm khay có nhiều nhóm hơn.', 'All three foods are in the starch group. Look for a tray with more groups.'), // lỗi: thấy đủ ba món thì cho là đủ
            o('Khay B', 'Tray B', 'Cả ba món này đều thuộc nhóm chất đạm, chưa có tinh bột và rau quả.', 'All three foods are in the protein group; starch and vegetables are missing.'), // lỗi: nghĩ nhiều đạm là đủ
            o('Khay C', 'Tray C', 'Khay này có tinh bột và rau quả, nhưng thiếu một nhóm giúp cơ thể lớn lên.', 'This has starch, vegetables and fruit, but the group that helps you grow is missing.')], // lỗi: bỏ sót nhóm đạm
          'Nhiều món chưa chắc đã đủ chất. Con xếp từng món vào nhóm rồi mới xem khay thiếu nhóm nào.', 'Many dishes do not always make a balanced meal. Put each food in its group first, then see which group is missing.', FIG.trays),
        q('b8-dg-nutrition-de2', 'real-world', 'b8-digestion', 0,
          'Sau tiệc sinh nhật, đĩa thịt gà bị để quên trên bàn suốt đêm, không đậy. Sáng ra ngửi chưa thấy mùi lạ. Nên làm gì?', 'After a birthday party, a plate of chicken is left uncovered on the table all night. In the morning it does not smell odd. What should you do?',
          [
            o('Bỏ đĩa thịt đi và kể với người lớn', 'Throw it away and tell an adult', 'Thức ăn để qua đêm không đậy có thể gây ngộ độc, nên bỏ đi là an toàn nhất.', 'Food left uncovered overnight can cause food poisoning, so throwing it away is safest.'),
            o('Ăn luôn, vì chưa có mùi lạ là còn tốt', 'Eat it, since no odd smell means it is fine', 'Mầm bệnh có thể đã nhiều lên mà chưa có mùi. Mũi không kiểm tra được việc đó.', 'Germs may have multiplied without any smell. Your nose cannot check for that.'), // lỗi: tin vào mùi
            o('Rửa qua nước lạnh rồi cất vào tủ để ăn tối', 'Rinse it in cold water and save it for dinner', 'Nước lạnh không diệt được mầm bệnh, để đến tối thì thịt càng lâu.', 'Cold water does not kill germs, and by dinner the meat is even older.'), // lỗi: nghĩ rửa là sạch mầm bệnh
            o('Gắp phần bên trong ăn, bỏ lớp mặt ngoài', 'Eat the inside and throw away the surface', 'Không nhìn được mầm bệnh đã vào tới đâu, nên không biết phần nào an toàn.', 'You cannot see how far the germs have spread, so you cannot tell which part is safe.')], // lỗi: nghĩ mầm bệnh chỉ ở mặt ngoài
          'Thức ăn ôi thiu hoặc để qua đêm không đậy đều có thể gây ngộ độc, dù nhìn vẫn ngon. Ăn xong mà đau bụng dữ dội hay nôn nhiều thì con báo ngay người lớn.', 'Spoiled food, or food left uncovered overnight, can cause food poisoning even if it still looks nice. If you get a bad stomach ache or keep vomiting after eating, tell an adult at once.'),
        q('b8-cr-blood-de1', 'compute', 'b8-circulation', 2,
          'Hình vẽ một ống máu để lắng của người trưởng thành. Giả sử ống chứa 200 mL máu thì có bao nhiêu mL huyết tương?', 'The picture shows a tube of settled adult blood. If the tube holds 200 mL of blood, how many mL are plasma?',
          [
            o('110 mL', '110 mL', '200 × 55 : 100 = 110.', '200 × 55 ÷ 100 = 110.'),
            o('55 mL', '55 mL', 'Đây là số phần trăm, tức là số mL trong 100 mL máu. Ống này chứa nhiều hơn 100 mL.', 'This is the percentage, the mL in every 100 mL of blood. This tube holds more than 100 mL.'), // lỗi: lấy luôn số phần trăm
            o('90 mL', '90 mL', 'Số này là phần tế bào máu, màu đỏ ở dưới. Con tính phần màu vàng nhạt.', 'This is the red part at the bottom, the blood cells. Work out the pale yellow part.'), // lỗi: tính nhầm phần
            o('145 mL', '145 mL', 'Cách này lấy 200 trừ 55. Phần trăm không trừ thẳng cho mL được.', 'This takes 55 from 200. You cannot subtract a percentage from mL.')], // lỗi: trừ phần trăm khỏi thể tích
          'Huyết tương chiếm khoảng 55% máu, tế bào máu khoảng 45%. Hai phần cộng lại phải đúng bằng 200 mL.', 'Plasma is about 55% of blood and blood cells about 45%. The two parts must add up to 200 mL.', FIG.blood),
        q('b8-cr-blood-de2', 'what-if', 'b8-circulation', 1,
          'Giả sử một người có ít hồng cầu hơn hẳn bình thường, còn bạch cầu và tiểu cầu vẫn đủ. Khi leo cầu thang, người đó dễ gặp điều gì?', 'Suppose a person has far fewer red blood cells than usual, but enough white cells and platelets. What is likely when climbing stairs?',
          [
            o('Nhanh mệt, vì cơ nhận được ít O₂', 'Tiring fast, as muscles get less O₂', 'Hồng cầu chở O₂. Ít hồng cầu thì mỗi lượt máu mang tới cơ ít O₂ hơn.', 'Red cells carry O₂. With fewer of them, each round of blood brings less O₂ to the muscles.'),
            o('Dễ nhiễm khuẩn, vì thiếu tế bào bảo vệ', 'Catching germs, as defence cells are few', 'Bảo vệ cơ thể là việc của bạch cầu, mà loại này vẫn đủ.', 'Defending the body is the job of white cells, and there are enough of those.'), // lỗi: nhầm việc của bạch cầu
            o('Chảy máu lâu, vì máu khó đông lại', 'Bleeding for long, as blood clots slowly', 'Giúp máu đông là việc của tiểu cầu, mà loại này vẫn đủ.', 'Helping blood clot is the job of platelets, and there are enough of those.'), // lỗi: nhầm việc của tiểu cầu
            o('Máu đổi sang màu xanh, vì ít hồng cầu', 'Blood turning blue, as red cells are few', 'Máu luôn màu đỏ. Màu xanh trên sơ đồ chỉ là màu quy ước.', 'Blood is always red. The blue in diagrams is only a convention.')], // lỗi: tin máu có màu xanh
          'Mỗi loại tế bào máu lo một việc nên thiếu loại nào thì việc ấy kém đi. Người hay mệt cần bác sĩ khám, không tự đoán bệnh.', 'Each kind of blood cell has its own job, so that job suffers when the cell is short. Someone who is often tired should see a doctor, not guess.'),
        q('b8-ho-internal-de1', 'explain', 'b8-homeostasis', 0,
          'Hình phóng to vùng quanh một mao mạch. O₂ rời máu, đi qua lớp ghi dấu hỏi rồi mới vào tế bào. Lớp đó là gì?', 'The picture zooms in on the area around a capillary. O₂ leaves the blood and crosses the layer with the question mark before it enters the cell. What is that layer?',
          [
            o('Nước mô', 'Tissue fluid', 'Nước mô nằm giữa các tế bào, là nơi trung gian giữa máu và tế bào.', 'Tissue fluid lies between the cells and links the blood with them.'),
            o('Dịch vị', 'Gastric juice', 'Dịch này nằm trong dạ dày để tiêu hoá, không bao quanh tế bào cơ thể.', 'This is in the stomach for digestion; it does not surround body cells.'), // lỗi: nhầm dịch tiêu hoá
            o('Mồ hôi', 'Sweat', 'Dịch này được tiết ra mặt da để thải ra ngoài.', 'This is released onto the skin and leaves the body.'), // lỗi: nhầm dịch bài tiết
            o('Nước tiểu', 'Urine', 'Dịch này chỉ có từ thận tới ống đái, không nằm cạnh các tế bào khác.', 'This is found only from the kidneys to the urethra, not around other cells.')], // lỗi: nhầm dịch bài tiết
          'Tế bào không chạm thẳng vào máu. Oxygen và chất dinh dưỡng từ máu qua nước mô rồi mới tới tế bào.', 'Cells do not touch the blood directly. Oxygen and nutrients go from the blood through the tissue fluid to the cells.', FIG.gap),
        q('b8-ho-internal-de2', 'find-error', 'b8-homeostasis', 2,
          'Huy xếp sáu chất dịch vào hai cột. Dịch nào bị xếp nhầm cột?', 'Huy sorts six fluids into two columns. Which one is in the wrong column?',
          [
            o('Nước bọt', 'Saliva', 'Nước bọt được tiết vào khoang miệng để tiêu hoá, nên không thuộc môi trường trong.', 'Saliva is released into the mouth for digestion, so it is not part of the internal environment.'),
            o('Bạch huyết', 'Lymph', 'Dịch này chảy trong mạch bạch huyết, cùng nhóm với máu và nước mô. Huy xếp đúng.', 'This flows in lymph vessels and goes with blood and tissue fluid. Huy is right here.'), // lỗi: thấy tên lạ nên loại
            o('Dịch vị', 'Gastric juice', 'Dịch này nằm trong lòng dạ dày, không bao quanh tế bào. Huy xếp đúng.', 'This is inside the stomach, not around the cells. Huy is right here.'), // lỗi: nghĩ dịch nào trong người cũng là môi trường trong
            o('Nước tiểu', 'Urine', 'Dịch này đang trên đường ra ngoài cơ thể. Huy xếp đúng.', 'This is on its way out of the body. Huy is right here.')], // lỗi: nghĩ còn trong bóng đái là môi trường trong
          'Môi trường trong chỉ gồm máu, nước mô và bạch huyết. Các dịch nằm trong ống tiêu hoá hoặc sắp thải ra ngoài thì không tính.', 'The internal environment is only blood, tissue fluid and lymph. Fluids inside the digestive tract or on their way out do not count.', FIG.fluids)
      ]
    },
    { id: 'sinh8-ct-tuan-hoan-ho-hap', title: { vi: 'Sinh học 8 · Tim mạch và hô hấp', en: 'Biology 8 · Heart, vessels and breathing' }, goal: GOAL,
      levels: [
        lv('b8-cr-vessels', 'Tim, van và ba loại mạch máu', 'The heart, valves and three kinds of vessel'),
        lv('b8-cr-loops', 'Hai vòng tuần hoàn', 'The two circulations'),
        lv('b8-br-airway', 'Đường dẫn khí và cách bảo vệ', 'Airways and how they are protected'),
        lv('b8-br-ventilate', 'Cơ hoành, lồng ngực khi hít thở', 'The diaphragm and chest in breathing'),
        lv('b8-br-exchange', 'Trao đổi khí ở phổi và tế bào', 'Gas exchange in lungs and cells')],
      questions: [
        q('b8-cr-vessels-de1', 'explain', 'b8-circulation', 3,
          'Biểu đồ minh hoạ huyết áp ở ba loại mạch: động mạch, mao mạch và tĩnh mạch. Cột Y là loại mạch nào?', 'The chart illustrates blood pressure in three kinds of vessel: arteries, capillaries and veins. Which kind is bar Y?',
          [
            o('Tĩnh mạch', 'Veins', 'Máu đi hết một vòng, tới đây thì áp suất đã giảm nhiều nhất.', 'By the time blood gets here, near the end of the loop, its pressure has dropped the most.'),
            o('Động mạch', 'Arteries', 'Máu vừa được tim đẩy vào đây nên áp suất rất cao. Con xem cột cao nhất.', 'The heart has just pushed blood in here, so the pressure is very high. Look at the tallest bar.'), // lỗi: đảo ngược
            o('Mao mạch', 'Capillaries', 'Máu qua loại mạch này rồi vẫn còn phải về tim. Con tìm loại ở cuối đường.', 'After this kind of vessel, blood still has to return to the heart. Find the last one on the way.'), // lỗi: nghĩ mạch nhỏ nhất thì áp suất nhỏ nhất
            o('Chưa đủ dữ kiện để biết', 'There is not enough information', 'Biết máu càng xa tim thì áp suất càng giảm là đủ để xếp ba cột.', 'Pressure falls as blood gets farther from the heart. That is enough to match the bars.')], // lỗi: không dùng quy luật
          'Huyết áp giảm dần từ động mạch, qua mao mạch, tới tĩnh mạch. Vì áp suất ở tĩnh mạch thấp, tĩnh mạch chân cần van và cơ chân giúp đưa máu lên.', 'Blood pressure falls from arteries, through capillaries, to veins. As it is low in veins, those in the legs need valves and leg muscles to move blood up.', FIG.pressure),
        q('b8-cr-vessels-de2', 'real-world', 'b8-circulation', 1,
          'Đứng chào cờ lâu, thỉnh thoảng con nhón gót vài lần. Việc đó giúp máu ở chân về tim thế nào?', 'Standing through a long flag ceremony, you rise onto your toes a few times. How does that help blood in your legs return to the heart?',
          [
            o('Cơ chân co, ép máu trong tĩnh mạch đi lên', 'Leg muscles contract and squeeze blood up the veins', 'Van tĩnh mạch giữ cho máu đã lên thì không chảy ngược xuống.', 'Valves in the veins stop the blood from flowing back down.'),
            o('Van tĩnh mạch tự co bóp, đẩy máu đi lên', 'The vein valves squeeze by themselves and push blood up', 'Van chỉ đóng mở như cánh cửa một chiều, không tự tạo lực đẩy.', 'Valves only open and close like one-way doors. They make no push.'), // lỗi: nghĩ van là bơm
            o('Gót chân bơm máu thẳng vào động mạch chủ', 'The heels pump blood straight into the aorta', 'Máu ở chân về tim theo tĩnh mạch. Động mạch chủ dẫn máu đi khỏi tim.', 'Blood in the legs returns through veins. The aorta carries blood away from the heart.'), // lỗi: nhầm chiều động mạch
            o('Chân cao hơn tim nên máu tự chảy xuống tim', 'The legs are above the heart, so blood flows down to it', 'Nhón gót thì chân vẫn ở dưới tim. Máu vẫn phải đi ngược lên.', 'On tiptoe your legs are still below your heart. Blood still has to go up.')], // lỗi: hiểu sai vị trí
          'Máu tĩnh mạch ở chân đi lên nhờ cơ chân ép và van một chiều. Nếu đứng lâu mà choáng, con ngồi xuống và báo ngay thầy cô.', 'Blood in leg veins moves up thanks to squeezing muscles and one-way valves. If you feel dizzy after standing long, sit down and tell a teacher at once.'),
        q('b8-cr-loops-de1', 'explain', 'b8-circulation', 0,
          'Trong sơ đồ, tim được nhìn từ phía trước. Hai mạch nào chở máu giàu O₂?', 'In the diagram, the heart is seen from the front. Which two vessels carry oxygen-rich blood?',
          [
            o('Mạch 2 và mạch 3', 'Vessels 2 and 3', 'Máu vừa rời phổi ở mạch 2, qua nửa trái tim rồi ra mạch 3.', 'Blood has just left the lungs in vessel 2, passes the left half of the heart and goes out through vessel 3.'),
            o('Mạch 1 và mạch 3', 'Vessels 1 and 3', 'Hai mạch này đều đi khỏi tim, tức là động mạch. Nhưng con xem mạch 1 đã qua phổi chưa.', 'Both lead away from the heart, so they are arteries. But has the blood in vessel 1 been to the lungs yet?'), // lỗi: nghĩ động mạch nào cũng giàu O₂
            o('Mạch 1 và mạch 4', 'Vessels 1 and 4', 'Máu ở hai mạch này vừa từ các cơ quan về, đã nhường bớt O₂.', 'Blood in these two has just come from the body organs and has given up O₂.'), // lỗi: đảo giàu và nghèo
            o('Mạch 2 và mạch 4', 'Vessels 2 and 4', 'Hai mạch này đều về tim, tức là tĩnh mạch. Nhưng máu ở mạch 4 vừa đi qua đâu?', 'Both lead back to the heart, so they are veins. But where has the blood in vessel 4 just been?')], // lỗi: phân theo tĩnh mạch
          'Muốn biết máu giàu hay nghèo O₂, con hỏi máu vừa đi qua phổi hay vừa đi qua các cơ quan. Tên động mạch, tĩnh mạch chỉ cho biết chiều máu chảy.', 'To tell whether blood is rich in O₂, ask if it has just been through the lungs or the body organs. The names artery and vein only tell the direction of flow.', FIG.loops),
        q('b8-cr-loops-de2', 'what-if', 'b8-circulation', 2,
          'Giả sử vách ngăn giữa hai nửa tim có một lỗ, và một phần máu ở nửa phải lẫn sang nửa trái. Máu tim đẩy vào động mạch chủ khi đó thế nào?', 'Suppose the wall between the two halves of the heart has a hole, and some blood from the right half mixes into the left. What is the blood pushed into the aorta like?',
          [
            o('Có ít O₂ hơn, vì lẫn máu chưa qua phổi', 'It has less O₂, mixed with blood that skipped the lungs', 'Nửa phải chứa máu nghèo O₂. Trộn vào thì máu nửa trái bớt O₂.', 'The right half holds oxygen-poor blood. Mixing it in lowers the O₂ on the left.'),
            o('Có nhiều O₂ hơn, vì được góp thêm máu', 'It has more O₂, because extra blood is added', 'Thêm máu chưa chắc đã thêm O₂. Con xem máu nửa phải vừa từ đâu về.', 'More blood does not always mean more O₂. Where has the blood in the right half come from?'), // lỗi: nhiều máu là nhiều O₂
            o('Không đổi gì, vì tim tự tạo thêm O₂', 'No change, because the heart makes extra O₂', 'Tim chỉ bơm máu. O₂ vào máu ở phổi.', 'The heart only pumps blood. O₂ enters the blood in the lungs.'), // lỗi: nghĩ tim tạo O₂
            o('Không đổi, vì máu động mạch luôn giàu O₂', 'No change, as artery blood is always rich in O₂', 'Động mạch chỉ là mạch đưa máu đi khỏi tim. Máu trong đó có gì là do nguồn máu vào tim.', 'An artery is just a vessel leading away from the heart. What it carries depends on the blood that entered.')], // lỗi: gắn O₂ với tên động mạch
          'Vách ngăn giữ cho máu nghèo O₂ và máu giàu O₂ không trộn vào nhau. Đây là câu “nếu… thì”, không phải cách đoán bệnh.', 'The wall keeps oxygen-poor and oxygen-rich blood apart. This is a “what if” question, not a way to diagnose anyone.'),
        q('b8-br-airway-de1', 'real-world', 'b8-breathing', 1,
          'Vừa nhai cơm vừa cười đùa, Bi bị sặc. Bộ phận nào lúc đó không kịp đậy lối vào khí quản?', 'Laughing with a mouthful of rice, Bi chokes. Which part did not cover the entrance to the windpipe in time?',
          [
            o('Nắp thanh quản', 'Epiglottis', 'Bình thường, nắp này gập xuống mỗi khi con nuốt.', 'Normally this flap folds down each time you swallow.'),
            o('Vòng sụn', 'Rings of cartilage', 'Bộ phận này giữ cho khí quản luôn mở, không đậy lối vào.', 'These keep the windpipe open. They do not cover the entrance.'), // lỗi: nhầm bộ phận của khí quản
            o('Cơ hoành', 'Diaphragm', 'Cơ này nằm dưới phổi, giúp hít thở. Con tìm bộ phận ở cổ.', 'This muscle lies under the lungs and helps you breathe. Look for a part in the throat.'), // lỗi: nhầm vị trí
            o('Lông mũi', 'Nose hairs', 'Bộ phận này giữ bụi ở cửa mũi, cách xa chỗ nuốt.', 'These catch dust at the nostrils, far from where you swallow.')], // lỗi: nghĩ lông mũi chặn cơm
          'Họng là chỗ hai đường gặp nhau: đường thở và đường ăn. Con ăn chậm, không đùa khi ăn. Ai bị sặc mà khó thở thì gọi ngay người lớn và 115.', 'The throat is where the airway and the food path meet. Eat slowly and do not play while eating. If someone chokes and cannot breathe, call an adult and 115 at once.'),
        q('b8-br-airway-de2', 'explain', 'b8-breathing', 0,
          'Khi hít vào, người ta lấy một mẫu khí ở ngay cửa mũi và một mẫu ở họng, sau khoang mũi (số liệu giả sử). Mẫu nào lấy ở họng?', 'During a breath in, one air sample is taken at the nostrils and one in the throat, after the nose (made-up data). Which sample is from the throat?',
          [
            o('Mẫu 2, vì mũi đã lọc bụi và làm ấm khí', 'Sample 2: the nose has cleaned and warmed it', 'Khí qua mũi thì ít bụi hơn, ấm hơn và ẩm hơn.', 'After the nose, air has less dust and is warmer and moister.'),
            o('Mẫu 2, vì họng tự tạo ra thêm khí ấm', 'Sample 2: the throat makes extra warm air', 'Đường thở không tạo ra không khí. Khí ấm lên nhờ máu trong thành mũi.', 'Airways do not make air. It is warmed by blood in the walls of the nose.'), // lỗi: nghĩ đường thở tạo khí
            o('Mẫu 1, vì mũi làm khí lạnh và khô đi', 'Sample 1: the nose has cooled and dried it', 'Mao mạch trong mũi sưởi ấm khí, chất nhầy làm ẩm khí. Con xem lại chiều thay đổi.', 'Capillaries in the nose warm the air and mucus moistens it. Check which way things change.'), // lỗi: ngược việc của mũi
            o('Mẫu 1, vì bụi trong mũi trôi hết xuống họng', 'Sample 1: all the dust in the nose has slid down', 'Lông mũi và chất nhầy giữ bụi lại, nên khí đi tiếp ít bụi hơn.', 'Nose hairs and mucus hold dust back, so the air going on has less of it.')], // lỗi: nghĩ bụi dồn xuống
          'Mũi lọc bụi, làm ấm và làm ẩm không khí trước khi khí xuống phổi. Vì thế thở bằng mũi tốt hơn thở bằng miệng.', 'The nose cleans, warms and moistens air before it reaches the lungs. That is why breathing through the nose is better than through the mouth.', FIG.air),
        q('b8-br-ventilate-de1', 'explain', 'b8-breathing', 2,
          'Đồ thị vẽ lượng khí trong phổi suốt một nhịp thở (số liệu giả sử). Từ giây 0 đến giây 2, cơ hoành thế nào?', 'The graph shows the air in the lungs during one breath (made-up data). What does the diaphragm do from second 0 to second 2?',
          [
            o('Co và hạ xuống', 'It contracts and moves down', 'Khí trong phổi tăng nghĩa là đang hít vào, lồng ngực đang rộng ra.', 'The air in the lungs increases, so this is breathing in and the chest is getting bigger.'),
            o('Co và nâng lên', 'It contracts and moves up', 'Cơ hoành co thì dẹt lại. Con nghĩ xem khi đó cơ di chuyển về phía ngực hay phía bụng.', 'When the diaphragm contracts it flattens. Does it then move towards the chest or the belly?'), // lỗi: đúng cơ co, sai chiều
            o('Dãn và nâng lên', 'It relaxes and moves up', 'Đây là lúc thở ra. Con xem đường đồ thị trong hai giây đầu đi lên hay đi xuống.', 'This is breathing out. Does the graph go up or down in the first two seconds?'), // lỗi: nhầm hít vào với thở ra
            o('Dãn và hạ xuống', 'It relaxes and moves down', 'Cơ hoành dãn thì cong lên như cái vòm. Con xem lại khi nào cơ này dẹt.', 'A relaxed diaphragm curves up like a dome. When does it become flat?')], // lỗi: ghép sai cặp
          'Đường đi lên là hít vào: cơ hoành co, hạ xuống, lồng ngực rộng ra. Đường đi xuống là thở ra, mọi thứ ngược lại.', 'The rising part is breathing in: the diaphragm contracts and moves down, and the chest widens. The falling part is breathing out, with everything reversed.', FIG.lungs),
        q('b8-br-ventilate-de2', 'explain', 'b8-breathing', 3,
          'Nấc là lúc cơ hoành bất chợt co mạnh. Vì sao mỗi lần nấc, một ít không khí bị hút vào?', 'A hiccup is a sudden strong contraction of the diaphragm. Why is a little air sucked in with each hiccup?',
          [
            o('Lồng ngực bỗng rộng ra, phổi nở theo', 'The chest suddenly widens and the lungs follow', 'Cơ hoành co thì hạ xuống, khoang ngực rộng thêm nên khí tràn vào.', 'A contracting diaphragm moves down, the chest cavity gets bigger and air rushes in.'),
            o('Phổi tự co bóp mạnh để hút khí vào', 'The lungs squeeze hard and suck air in', 'Phổi không có cơ nên không tự co bóp. Con xem thứ gì quanh phổi thay đổi.', 'Lungs have no muscle and cannot squeeze. What changes around them?'), // lỗi: nghĩ phổi có cơ
            o('Dạ dày co lại, đẩy hơi lên phổi', 'The stomach shrinks and pushes gas to the lungs', 'Dạ dày thuộc ống tiêu hoá, không có đường thông sang phổi.', 'The stomach is part of the digestive tract and has no passage to the lungs.'), // lỗi: nhầm hai đường ống
            o('Cơ hoành nâng lên, ép khí vào phổi', 'The diaphragm rises and presses air into the lungs', 'Cơ hoành nâng lên thì lồng ngực nhỏ lại, khí bị đẩy ra chứ không vào.', 'When the diaphragm rises the chest gets smaller, so air is pushed out, not in.')], // lỗi: ngược chiều cơ hoành
          'Khí vào phổi vì lồng ngực rộng ra, dù con chủ động hít hay chỉ bị nấc.', 'Air enters the lungs because the chest gets bigger, whether you breathe in on purpose or just hiccup.'),
        q('b8-br-exchange-de1', 'explain', 'b8-breathing', 1,
          'Hình vẽ một khí X ở hai bên thành phế nang. X là khí nào trong hai khí O₂, CO₂ và đi theo chiều nào?', 'The picture shows gas X on both sides of an air sac wall. Which gas is X, O₂ or CO₂, and which way does it move?',
          [
            o('CO₂, từ máu ra phế nang', 'CO₂, from the blood to the air sac', 'Máu vừa tới phổi có nhiều CO₂, nên khí này đi sang phế nang.', 'Blood arriving at the lungs has a lot of CO₂, so it moves into the air sac.'),
            o('CO₂, từ phế nang vào máu', 'CO₂, from the air sac to the blood', 'Khí đi từ nơi nhiều sang nơi ít. Con đếm chấm ở hai bên.', 'A gas moves from where there is more to where there is less. Count the dots on each side.'), // lỗi: ngược chiều khuếch tán
            o('O₂, từ máu ra phế nang', 'O₂, from the blood to the air sac', 'Chiều đi thì hợp với số chấm. Nhưng máu vừa tới phổi giàu khí nào, nghèo khí nào?', 'The direction fits the dots. But which gas is blood arriving at the lungs rich in, and which is it short of?'), // lỗi: nhầm khí
            o('O₂, từ phế nang vào máu', 'O₂, from the air sac to the blood', 'Muốn đi theo chiều này thì phế nang phải có nhiều X hơn máu. Con đếm lại các chấm.', 'To move this way, the air sac must hold more X than the blood. Count the dots again.')], // lỗi: thuộc lòng chiều O₂, không đọc hình
          'Mỗi khí đi từ nơi có nhiều sang nơi có ít. Ở phổi, O₂ vào máu còn CO₂ ra phế nang.', 'Each gas moves from where there is more to where there is less. In the lungs O₂ enters the blood and CO₂ goes to the air sac.', FIG.gasX),
        q('b8-br-exchange-de2', 'what-if', 'b8-breathing', 0,
          'Giả sử thành phế nang dày lên nhiều lần, còn việc hít thở vẫn như thường. Máu rời phổi sẽ thế nào?', 'Suppose the air sac walls became many times thicker while breathing stayed normal. What would the blood leaving the lungs be like?',
          [
            o('Ít O₂ hơn, vì khí khó thấm qua thành dày', 'Less O₂, as gas passes a thick wall slowly', 'Thành mỏng thì khí mới khuếch tán kịp trong lúc máu chảy qua.', 'Only through a thin wall can enough gas diffuse while the blood flows past.'),
            o('Đủ O₂ như cũ, vì vẫn hít thở bình thường', 'As much O₂ as before, as breathing is normal', 'Hít thở mới đưa khí tới phế nang. Khí còn một bước nữa mới vào được máu.', 'Breathing only brings air to the air sacs. There is one more step before the gas is in the blood.'), // lỗi: nghĩ hô hấp chỉ là hít thở
            o('Nhiều O₂ hơn, vì thành dày giữ khí lại', 'More O₂, as a thick wall holds the gas', 'Khí nằm lại ở thành thì chưa vào máu. Máu cần khí đi qua, không cần khí bị giữ.', 'Gas held in the wall has not reached the blood. It needs to pass through, not be held.'), // lỗi: nghĩ thành là kho chứa
            o('Không còn CO₂, vì thành dày chặn hết CO₂', 'No CO₂ left, as the thick wall blocks it all', 'CO₂ đã có sẵn trong máu. Bị chặn thì khí này ở lại, không mất đi.', 'CO₂ is already in the blood. If it is blocked it stays there; it does not vanish.')], // lỗi: nhầm phía của CO₂
          'Thông khí và trao đổi khí là hai khâu khác nhau. Thành phế nang và mao mạch rất mỏng nên khí mới qua lại đủ nhanh.', 'Ventilation and gas exchange are two different steps. Air sac and capillary walls are very thin, so gases can cross fast enough.')
      ]
    },
    { id: 'sinh8-ct-bai-tiet-can-bang', title: { vi: 'Sinh học 8 · Bài tiết và cân bằng cơ thể', en: 'Biology 8 · Excretion and keeping the body in balance' }, goal: GOAL,
      levels: [
        lv('b8-ex-role', 'Vai trò của các cơ quan bài tiết', 'What the excretory organs do'),
        lv('b8-ex-pathway', 'Đường đi của nước tiểu', 'The path of urine'),
        lv('b8-ex-health', 'Bảo vệ thận và đường tiết niệu', 'Looking after the kidneys and urinary tract'),
        lv('b8-ho-balance', 'Giữ cân bằng môi trường trong', 'Keeping the internal environment steady'),
        lv('b8-ho-tests', 'Đọc kết quả xét nghiệm', 'Reading blood test results')],
      questions: [
        q('b8-ex-role-de1', 'explain', 'b8-excretion', 3,
          'Bảng ghi những chất ba cơ quan P, Q, R thải ra; dấu gạch là không đáng kể. R là cơ quan nào?', 'The table shows what organs P, Q and R get rid of; a dash means a negligible amount. Which organ is R?',
          [
            o('Thận', 'Kidneys', 'Phần lớn urea và muối dư rời máu ở đây rồi theo nước tiểu ra ngoài.', 'Most urea and extra salt leave the blood here and go out in the urine.'),
            o('Phổi', 'Lungs', 'Cơ quan này thải khí CO₂ theo hơi thở. Con xem dòng nào có nhiều CO₂.', 'This organ gets rid of CO₂ in the breath. Which row has lots of CO₂?'), // lỗi: không đọc cột CO₂
            o('Da', 'Skin', 'Mồ hôi có muối nhưng chỉ có rất ít urea. Con so hai dòng Q và R ở cột cuối.', 'Sweat has salt but only a trace of urea. Compare rows Q and R in the last column.'), // lỗi: chỉ nhìn cột muối
            o('Ruột già', 'Large intestine', 'Cơ quan này thải phần thức ăn còn lại, thuộc hệ tiêu hoá chứ không lọc chất thải khỏi máu.', 'This gets rid of leftover food. It belongs to the digestive system and does not filter blood.')], // lỗi: coi phân là sản phẩm bài tiết
          'Phổi thải CO₂, da thải mồ hôi, còn thận thải phần lớn chất thải hoà tan như urea. Mỗi cơ quan lo một phần việc.', 'The lungs remove CO₂, the skin releases sweat, and the kidneys remove most dissolved waste such as urea. Each organ does its share.', FIG.waste),
        q('b8-ex-role-de2', 'explain', 'b8-excretion', 0,
          'Đồ thị minh hoạ lượng urea trong máu của một người có thận suy nặng, phải lọc máu định kì. Vì sao đường đi lên giữa hai lần lọc?', 'The graph illustrates urea in the blood of a person with severe kidney failure who needs regular dialysis. Why does the line climb between two sessions?',
          [
            o('Cơ thể vẫn tạo ra urea mỗi ngày', 'The body still makes urea every day', 'Chất thải sinh ra liên tục mà thận không lọc kịp, nên urea dồn lại dần.', 'Waste is made all the time and the kidneys cannot keep up, so urea builds up.'),
            o('Máy lọc đã đưa thêm urea vào máu', 'The machine has added urea to the blood', 'Mỗi lần dùng máy, đường tụt xuống. Con xem lại đồ thị ở ngày 0, 2 và 4.', 'Each time the machine is used, the line drops. Look at days 0, 2 and 4.'), // lỗi: hiểu ngược việc của máy
            o('Phổi thải urea chậm hơn mọi khi', 'The lungs remove urea more slowly than usual', 'Phổi thải khí CO₂, không phải nơi thải urea.', 'The lungs remove CO₂ gas. They are not where urea leaves.'), // lỗi: nhầm cơ quan
            o('Tế bào máu biến dần thành urea', 'Blood cells slowly turn into urea', 'Tế bào máu không biến thành urea. Con nghĩ xem chất thải này sinh ra từ đâu.', 'Blood cells do not turn into urea. Where does this waste come from?')], // lỗi: sai nguồn gốc urea
          'Trao đổi chất không dừng nên chất thải lúc nào cũng sinh ra. Vì thế người bệnh lọc máu đều đặn theo lịch của bác sĩ.', 'Metabolism never stops, so waste is always being made. That is why patients have dialysis regularly, on the schedule set by their doctor.', FIG.urea),
        q('b8-ex-pathway-de1', 'explain', 'b8-excretion', 2,
          'Sơ đồ đơn giản của hệ bài tiết nước tiểu có bốn phần đánh số. Phần nào chỉ chứa tạm nước tiểu?', 'A simple diagram of the urinary system has four numbered parts. Which part only stores urine for a while?',
          [
            o('Số 3', 'Number 3', 'Đây là bóng đái, một túi cơ dãn ra khi nước tiểu đầy dần.', 'This is the bladder, a muscular bag that stretches as it fills.'),
            o('Số 1', 'Number 1', 'Phần này lọc máu và tạo ra nước tiểu. Con lần theo đường nước tiểu đi xuống.', 'This part filters blood and makes urine. Follow the urine downwards.'), // lỗi: nhầm thận với bóng đái
            o('Số 2', 'Number 2', 'Đây là ống dẫn, nước tiểu chỉ chảy qua để xuống phần tiếp theo.', 'This is a tube; urine only flows through it to the next part.'), // lỗi: nghĩ ống là chỗ chứa
            o('Số 4', 'Number 4', 'Đây là đường nước tiểu ra ngoài, không giữ nước tiểu lại.', 'This is the way out for urine. It does not hold any back.')], // lỗi: nhầm ống đái với bóng đái
          'Nước tiểu được tạo ở thận, theo ống dẫn nước tiểu xuống bóng đái, rồi qua ống đái ra ngoài.', 'Urine is made in the kidneys, runs down the ureters to the bladder, then leaves through the urethra.', FIG.urinary),
        q('b8-ex-pathway-de2', 'compute', 'b8-excretion', 1,
          'Một mô hình giả sử có 200 mL dịch lọc đi vào ống thận, cuối cùng chỉ còn 3 mL thành nước tiểu. Bao nhiêu mL đã được trả về máu?', 'In a made-up model, 200 mL of filtrate enters the kidney tubules and only 3 mL ends up as urine. How many mL went back to the blood?',
          [
            o('197 mL', '197 mL', '200 − 3 = 197. Phần không thành nước tiểu đã được ống thận trả về máu.', '200 − 3 = 197. What did not become urine was returned to the blood by the tubules.'),
            o('3 mL', '3 mL', 'Số này là phần nước tiểu, tức là phần ra ngoài. Con tìm phần ở lại cơ thể.', 'This is the urine, the part that leaves. Find the part that stays in the body.'), // lỗi: nhầm phần thải với phần giữ
            o('200 mL', '200 mL', 'Nếu trả về hết thì không còn giọt nước tiểu nào. Con xem lại đề.', 'If all of it went back there would be no urine at all. Read the question again.'), // lỗi: nghĩ trả về hết
            o('203 mL', '203 mL', 'Số này lớn hơn cả lượng dịch lọc ban đầu, nên không thể đúng. Con xem nên cộng hay trừ.', 'This is more than the filtrate at the start, so it cannot be right. Should you add or subtract?')], // lỗi: cộng
          'Cầu thận lọc, rồi ống thận lấy lại nước, glucose và muối còn cần. Phần dư cùng chất thải mới thành nước tiểu.', 'The glomeruli filter, then the tubules take back the water, glucose and salt the body still needs. The extra and the waste become urine.'),
        q('b8-ex-health-de1', 'real-world', 'b8-excretion', 1,
          'Bảng ghi thói quen của bốn bạn khoẻ mạnh. Bạn nào đang giữ thận tốt nhất?', 'The table shows the habits of four healthy friends. Who is looking after their kidneys best?',
          [
            o('Nam', 'Nam', 'Bạn này uống đủ nước, ăn vừa mặn và đi tiểu kịp lúc.', 'This friend drinks enough, eats mildly salted food and goes to the toilet in time.'),
            o('An', 'An', 'Hai cột đầu tốt rồi. Cột cuối cho thấy nước tiểu hay bị ứ lại lâu, dễ nhiễm khuẩn.', 'The first two columns are fine. The last one shows urine is often held for long, which makes infection easier.'), // lỗi: bỏ qua cột nhịn tiểu
            o('Chi', 'Chi', 'Uống rất ít thì nước tiểu đặc, muối khoáng dễ kết tinh thành sỏi.', 'Drinking very little makes urine concentrated, so minerals form stones more easily.'), // lỗi: nghĩ uống ít cho thận nghỉ
            o('Lan', 'Lan', 'Ăn rất mặn làm thận phải thải nhiều muối hơn. Con xem kĩ cột món ăn.', 'Very salty food makes the kidneys remove more salt. Look at the food column.')], // lỗi: chỉ nhìn cột nước
          'Ba thói quen cần đi cùng nhau: uống đủ nước, ăn vừa mặn, không nhịn tiểu. Người có bệnh thận thì uống theo lời bác sĩ.', 'Three habits go together: drink enough, go easy on salt, do not hold urine. People with kidney disease drink as their doctor advises.', FIG.habits),
        q('b8-ex-health-de2', 'real-world', 'b8-excretion', 3,
          'Hai hôm nay Phúc đi tiểu thấy buốt và cứ phải đi liên tục. Phúc ngại nên chưa kể với ai. Phúc nên làm gì?', 'For two days it has stung when Phuc urinates, and Phuc keeps needing to go. Embarrassed, Phuc has told nobody. What should Phuc do?',
          [
            o('Kể với bố mẹ để được đưa đi khám', 'Tell a parent and get taken to a doctor', 'Đi tiểu buốt là dấu hiệu cần khám. Nói sớm thì được giúp sớm.', 'Stinging is a sign that needs a check-up. Speaking up early means getting help early.'),
            o('Uống bớt nước để đỡ phải đi nhiều lần', 'Drink less so as not to go so often', 'Uống ít thì nước tiểu đặc hơn, không giúp hết buốt.', 'Drinking less makes urine more concentrated and does not stop the stinging.'), // lỗi: chữa phần ngọn
            o('Uống thuốc còn thừa của chị cho nhanh khỏi', 'Take a sister’s leftover medicine to heal fast', 'Thuốc của người khác có thể không hợp và gây hại. Cần biết nguyên nhân trước đã.', 'Someone else’s medicine may not suit you and may do harm. The cause must be found first.'), // lỗi: tự dùng thuốc
            o('Đợi thêm vài tuần xem có tự hết không', 'Wait a few weeks to see if it goes away', 'Để lâu thì bệnh có thể nặng thêm. Dấu hiệu này không nên chờ.', 'It may get worse if left. This is not a sign to wait on.')], // lỗi: trì hoãn vì ngại
          'Đi tiểu buốt, nước tiểu hồng, đỏ hoặc nâu, hay đau lưng dữ dội thì báo ngay người lớn. Đây là chuyện sức khoẻ bình thường, không có gì phải xấu hổ.', 'If urinating stings, urine is pink, red or brown, or your back hurts badly, tell an adult at once. It is an ordinary health matter, nothing to be ashamed of.'),
        q('b8-ho-balance-de1', 'explain', 'b8-homeostasis', 0,
          'Giả sử một người khoẻ uống 600 mL nước lúc 8 giờ. Biểu đồ ghi lượng nước tiểu tạo ra trong từng giờ. Vì sao các cột cao lên rồi thấp lại?', 'Suppose a healthy person drinks 600 mL of water at 8 o’clock. The chart shows the urine made in each hour. Why do the bars rise and then fall again?',
          [
            o('Thận thải bớt nước dư, đủ rồi thì giảm lại', 'The kidneys remove extra water, then slow down', 'Nước trong máu về mức cũ thì lượng nước tiểu cũng về mức cũ.', 'Once the water in the blood is back to its usual level, so is the amount of urine.'),
            o('Bóng đái bị căng nên tự tạo thêm nước tiểu', 'The full bladder makes extra urine by itself', 'Bóng đái chỉ chứa nước tiểu. Con tìm cơ quan tạo ra nước tiểu từ máu.', 'The bladder only stores urine. Find the organ that makes it from blood.'), // lỗi: nhầm bóng đái tạo nước tiểu
            o('Nước uống chảy thẳng từ dạ dày xuống bóng đái', 'The water runs straight from stomach to bladder', 'Dạ dày không nối với bóng đái. Nước phải vào máu trước rồi mới được lọc.', 'The stomach is not joined to the bladder. Water enters the blood first and is then filtered.'), // lỗi: nghĩ có đường tắt
            o('Thận mệt dần nên càng về sau lọc càng ít', 'The kidneys get tired and filter less and less', 'Cột cuối bằng đúng cột đầu, lúc chưa uống nước. Vậy đó là mức thường ngày.', 'The last bar equals the first, before the drink. So that is the usual level.')], // lỗi: hiểu mức thường là suy yếu
          'Cơ thể không giữ mọi thứ đứng yên mà luôn chỉnh về mức cũ. Thừa nước thì thận tạo nhiều nước tiểu, đủ rồi thì tạo ít lại.', 'The body does not hold everything still; it keeps steering back to its usual level. With extra water the kidneys make more urine, then less once the balance is back.', FIG.urine),
        q('b8-ho-balance-de2', 'explain', 'b8-homeostasis', 2,
          'Ngủ cả đêm không ăn gì, vậy mà sáng ra trong máu người khoẻ vẫn có đủ glucose. Nhờ đâu?', 'After a whole night without food, a healthy person still has enough glucose in the blood in the morning. How?',
          [
            o('Gan đưa glucose dự trữ ra máu', 'The liver releases stored glucose', 'Sau bữa ăn gan cất bớt glucose, tới lúc thiếu thì đưa ra dùng.', 'After meals the liver stores some glucose, then releases it when levels drop.'),
            o('Tế bào ngừng dùng glucose khi ngủ', 'Cells stop using glucose during sleep', 'Tim, não, phổi vẫn làm việc cả đêm nên tế bào vẫn cần năng lượng.', 'The heart, brain and lungs work all night, so cells still need energy.'), // lỗi: nghĩ ngủ là ngừng trao đổi chất
            o('Dạ dày giữ cơm lại tới tận sáng', 'The stomach keeps the rice until morning', 'Cơm chỉ ở dạ dày vài giờ rồi xuống ruột non. Con tìm nơi cất glucose.', 'Rice stays in the stomach for a few hours, then moves on. Find where glucose is stored.'), // lỗi: nghĩ dạ dày là kho
            o('Phổi lấy glucose từ không khí', 'The lungs take glucose from the air', 'Không khí không có glucose. Phổi chỉ trao đổi khí.', 'Air has no glucose in it. The lungs only exchange gases.')], // lỗi: nhầm nguồn chất
          'Đường huyết được giữ trong một khoảng: sau bữa ăn thì cất bớt, lúc đói thì đưa ra. Nhờ vậy tế bào lúc nào cũng có năng lượng.', 'Blood glucose is kept within a range: some is stored after meals and released when you are hungry. That way cells always have energy.'),
        q('b8-ho-tests-de1', 'explain', 'b8-homeostasis', 2,
          'Bốn người trưởng thành đo glucose máu lúc đói. Khoảng tham khảo theo SGK là 3,9–6,4 mmol/L. Kim nào chỉ kết quả nằm trong khoảng này?', 'Four adults have a fasting blood glucose test. The textbook reference range is 3.9–6.4 mmol/L. Which pointer shows a result inside the range?',
          [
            o('Kim C', 'Pointer C', 'Mỗi vạch nhỏ là 0,2. Kim này ở vạch thứ ba sau số 4, tức là 4,6.', 'Each small mark is 0.2. This pointer is at the third mark after 4, which is 4.6.'),
            o('Kim A', 'Pointer A', 'Kim này đã qua số 6 tới bốn vạch nhỏ. Con đổi ra số rồi so với đầu trên của khoảng.', 'This pointer is four small marks past 6. Turn that into a number and compare it with the top of the range.'), // lỗi: coi gần 6 là đạt
            o('Kim B', 'Pointer B', 'Kim này chưa tới số 4. Con đếm vạch từ số 3 rồi so với đầu dưới của khoảng.', 'This pointer has not reached 4. Count the marks from 3 and compare with the bottom of the range.'), // lỗi: quên cận dưới
            o('Kim D', 'Pointer D', 'Kim này đã qua số 7, cao hơn hẳn đầu trên của khoảng.', 'This pointer is past 7, well above the top of the range.')], // lỗi: đọc nhầm thang
          'Một kết quả ngoài khoảng chưa nói lên bệnh gì. Mỗi phòng xét nghiệm có khoảng hơi khác, và bác sĩ mới là người kết luận.', 'One result outside the range does not mean a disease. Ranges differ a little between labs, and only a doctor can draw conclusions.', FIG.glucose),
        q('b8-ho-tests-de2', 'explain', 'b8-homeostasis', 3,
          'Khoảng tham khảo uric acid máu ở người trưởng thành: nam 210–420, nữ 150–350 μmol/L. Muốn biết kết quả trên phiếu có nằm trong khoảng hay không, cần biết thêm điều gì?', 'Adult reference ranges for blood uric acid: men 210–420, women 150–350 μmol/L. To tell whether the result on the report is inside the range, what else must you know?',
          [
            o('Người đó là nam hay nữ', 'Whether it is a man or a woman', '380 nằm trong khoảng của nam nhưng cao hơn khoảng của nữ.', '380 is inside the range for men but above the range for women.'),
            o('Người đó cao bao nhiêu', 'How tall the person is', 'Hai khoảng trong đề không chia theo chiều cao. Con xem chúng chia theo điều gì.', 'The two ranges are not split by height. What are they split by?'), // lỗi: thêm dữ kiện không liên quan
            o('Người đó thuộc nhóm máu nào', 'Which blood group the person has', 'Nhóm máu cần biết khi truyền máu, không dùng để đọc uric acid.', 'Blood group matters for transfusions, not for reading uric acid.'), // lỗi: nhầm loại xét nghiệm
            o('Không cần, vì 380 là quá cao', 'Nothing, since 380 is too high', 'Con so 380 với cả hai khoảng trong đề. Có khoảng nào chứa số này không?', 'Compare 380 with both ranges. Does either of them contain it?')], // lỗi: chỉ so với một khoảng
          'Đọc một con số phải chọn đúng khoảng để so. Một lần đo chưa đủ kết luận, kết quả của người nhà thì để bác sĩ đọc.', 'To read a number, compare it with the right range. One test is not enough to conclude, so let a doctor read your family’s results.', FIG.slip)
      ]
    },
    { id: 'sinh8-ct-than-kinh-da', title: { vi: 'Sinh học 8 · Thần kinh, giác quan và da', en: 'Biology 8 · Nerves, senses and skin' }, goal: GOAL,
      levels: [
        lv('b8-ns-pathway', 'Đường truyền tín hiệu thần kinh', 'The path of nerve signals'),
        lv('b8-ns-eye-ear', 'Mắt nhận ánh sáng, tai nhận âm thanh', 'How eyes take in light and ears take in sound'),
        lv('b8-ns-protect', 'Bảo vệ hệ thần kinh và giác quan', 'Protecting the nerves and senses'),
        lv('b8-st-skin', 'Ba lớp da và vai trò của da', 'The three layers and the roles of skin'),
        lv('b8-st-thermo', 'Điều hoà thân nhiệt', 'Keeping body temperature steady'),
        lv('b8-st-care', 'Bảo vệ da, phòng nóng lạnh', 'Caring for skin, staying safe in heat and cold')],
      questions: [
        q('b8-ns-pathway-de1', 'explain', 'b8-nerves-senses', 0,
          'Chạm phải gai xương rồng, con rụt tay lại trước cả khi kịp nghĩ. Trong sơ đồ, phần nào ở ô dấu hỏi ra lệnh rụt tay?', 'You touch a cactus spine and pull your hand away before you can think. In the diagram, which part in the box with the question mark gives the order?',
          [
            o('Tuỷ sống', 'Spinal cord', 'Tuỷ sống ra lệnh ngay, nên tay rụt lại rồi não mới biết đau.', 'The spinal cord gives the order at once, so your hand moves before your brain feels the pain.'),
            o('Não', 'Brain', 'Chờ phần này xử lí thì lâu hơn, đủ để con kịp nghĩ. Con đọc lại đề.', 'If you waited for this part to decide, you would have had time to think. Read the question again.'), // lỗi: nghĩ mọi lệnh đều từ não
            o('Cơ cánh tay', 'Arm muscle', 'Cơ chỉ làm theo lệnh, và đã có ở ô cuối của sơ đồ.', 'Muscles only follow orders, and this is already the last box of the diagram.'), // lỗi: nghĩ cơ tự quyết định
            o('Thụ quan ở da', 'Skin receptors', 'Phần này nhận cảm giác đau ở đầu đường truyền, không ra lệnh.', 'These detect the pain at the start of the path. They give no orders.')], // lỗi: nhầm nơi nhận với nơi ra lệnh
          'Phản xạ rụt tay đi đường ngắn qua tuỷ sống nên rất nhanh. Việc có suy nghĩ, như cầm chậu cây đặt sang chỗ khác, thì não xử lí trước.', 'The withdrawal reflex takes a short path through the spinal cord, so it is very fast. For deliberate actions, such as moving the pot aside, the brain decides first.', FIG.reflex),
        q('b8-ns-pathway-de2', 'what-if', 'b8-nerves-senses', 2,
          'Giả sử các dây vận động tới bàn tay tạm ngừng dẫn truyền, còn dây cảm giác vẫn tốt. Đặt một cục đá vào lòng bàn tay ấy thì sao?', 'Suppose the motor nerves to a hand stop working for a while, but the sensory nerves are fine. What happens when an ice cube is placed in that hand?',
          [
            o('Thấy lạnh, nhưng tay không cử động', 'It feels cold, but the hand cannot move', 'Tin lạnh vẫn lên tới não, còn lệnh từ não không xuống được tới cơ.', 'The cold message still reaches the brain, but the brain’s order cannot reach the muscles.'),
            o('Không thấy lạnh, tay vẫn cử động', 'It does not feel cold, but the hand moves', 'Đây là khi dây cảm giác bị ngừng. Con xem lại dây nào đang tốt.', 'That would happen if the sensory nerves stopped. Which nerves are working?'), // lỗi: đổi vai trò hai loại dây
            o('Không thấy lạnh, tay cũng không cử động', 'It does not feel cold and the hand cannot move', 'Vế sau thì đúng, nhưng dây dẫn tin về não vẫn tốt nên vẫn có cảm giác.', 'The second half is right, but the nerves to the brain still work, so there is feeling.'), // lỗi: nghĩ hỏng một là hỏng cả hai
            o('Thấy lạnh, tay vẫn cử động như thường', 'It feels cold and the hand moves as usual', 'Muốn cử động thì lệnh phải tới được cơ. Con xem dây nào mang lệnh.', 'To move, an order must reach the muscles. Which nerves carry orders?')], // lỗi: bỏ qua dữ kiện
          'Dây cảm giác đưa tin về, dây vận động đưa lệnh đi. Hai chiều dùng hai đường riêng nên có thể mất chiều này mà còn chiều kia.', 'Sensory nerves bring messages in and motor nerves take orders out. The two directions use separate paths, so one can fail while the other works.'),
        q('b8-ns-eye-ear-de1', 'explain', 'b8-nerves-senses', 3,
          'Hình vẽ mắt của một người khi nhìn vật ở gần. Người đó cần đeo loại kính nào để thấy rõ?', 'The picture shows a person’s eye looking at a near object. Which glasses does this person need to see it clearly?',
          [
            o('Kính hội tụ, giữa dày hơn mép', 'Converging lenses, thicker in the middle', 'Kính này làm tia sáng chụm sớm hơn, đưa điểm hội tụ về đúng màng lưới.', 'These bring the rays together sooner, moving the meeting point onto the retina.'),
            o('Kính hội tụ, giữa mỏng hơn mép', 'Converging lenses, thinner in the middle', 'Tên kính và hình dạng không khớp nhau. Con nhớ lại loại kính nào có giữa mỏng.', 'The name and the shape do not match. Which lenses are thin in the middle?'), // lỗi: nhớ sai hình dạng kính
            o('Kính phân kì, giữa dày hơn mép', 'Diverging lenses, thicker in the middle', 'Tên kính và hình dạng không khớp nhau. Con xem điểm hội tụ cần dời ra trước hay lùi ra sau.', 'The name and the shape do not match. Must the meeting point move forward or back?'), // lỗi: nhớ sai hình dạng kính
            o('Kính phân kì, giữa mỏng hơn mép', 'Diverging lenses, thinner in the middle', 'Kính này đẩy điểm hội tụ lùi thêm ra sau, dùng cho mắt cận. Con xem lại điểm đỏ.', 'These push the meeting point even farther back and are for short sight. Look at the red dot.')], // lỗi: nhầm viễn thị với cận thị
          'Ảnh rơi sau màng lưới là viễn thị, cần kính hội tụ. Ảnh rơi trước màng lưới là cận thị, cần kính phân kì. Số kính do người đo mắt xác định.', 'An image behind the retina means long sight and needs converging lenses. An image in front means short sight and needs diverging lenses. An eye specialist decides the strength.', FIG.eye),
        q('b8-ns-eye-ear-de2', 'real-world', 'b8-nerves-senses', 1,
          'Có loại máy trợ thính truyền rung động qua xương sọ thẳng tới ốc tai, không cần đi qua màng nhĩ. Máy này hợp nhất với người nghe kém vì lí do nào?', 'Some hearing aids send vibrations through the skull straight to the cochlea, skipping the eardrum. Whose hearing problem does this suit best?',
          [
            o('Chuỗi xương tai truyền rung động kém', 'The small ear bones pass on vibrations poorly', 'Máy đi vòng qua chỗ kém đó, còn ốc tai và dây thần kinh vẫn làm việc.', 'The aid goes around the weak spot, while the cochlea and nerve still do their jobs.'),
            o('Ốc tai không còn tế bào thụ cảm', 'The cochlea has no receptor cells left', 'Rung động tới được ốc tai nhưng không có gì đổi thành xung thần kinh.', 'Vibrations reach the cochlea, but nothing there turns them into nerve impulses.'), // lỗi: nghĩ tới ốc tai là nghe được
            o('Dây thần kinh thính giác không dẫn xung', 'The hearing nerve carries no impulses', 'Phần này nằm sau ốc tai. Máy đưa rung động tới ốc tai rồi thì tin vẫn bị kẹt lại.', 'This comes after the cochlea. The message would still get stuck there.'), // lỗi: không xét thứ tự đường truyền
            o('Vùng thính giác ở não không làm việc', 'The hearing area of the brain does not work', 'Não mới xử lí để ta nghe được. Máy này chỉ thay phần trước ốc tai.', 'The brain does the work of hearing. This aid only replaces the part before the cochlea.')], // lỗi: nghĩ tai tự nghe
          'Âm thanh đi theo chuỗi: ống tai, màng nhĩ, xương tai, ốc tai, dây thần kinh, não. Muốn giúp đúng thì phải biết khâu nào kém, việc đó do bác sĩ kiểm tra.', 'Sound follows a chain: ear canal, eardrum, ear bones, cochlea, nerve, brain. To help, you must know which link is weak, and a doctor checks that.'),
        q('b8-ns-protect-de1', 'real-world', 'b8-nerves-senses', 2,
          'Khoa ghi phiếu tự kiểm tra buổi học tối. Khoa nên đổi điều gì trước tiên?', 'Khoa fills in a self-check card about evening study. What should Khoa change first?',
          [
            o('Thỉnh thoảng nghỉ, nhìn ra xa cho mắt đỡ mỏi', 'Pause now and then and look far away', 'Học liền 90 phút là quá lâu, mắt cứ phải nhìn gần mãi.', 'Ninety minutes in one go is too long; the eyes keep focusing close up.'),
            o('Cúi sát vở hơn để nhìn chữ cho rõ', 'Lean closer to the notebook to see better', '28 cm là khoảng cách hợp lí. Cúi sát hơn thì mắt càng mỏi.', '28 cm is a good distance. Leaning closer tires the eyes more.'), // lỗi: nghĩ gần là rõ
            o('Tắt bớt đèn đi để mắt khỏi bị chói', 'Turn off some lights to avoid glare', 'Phiếu ghi đèn đủ sáng, không ghi là chói. Thiếu sáng thì mắt mỏi hơn.', 'The card says the light is enough, not that it glares. Dim light tires the eyes more.'), // lỗi: sửa chỗ đang tốt
            o('Vặn to tai nghe lên để học cho tập trung', 'Turn the earphones up to concentrate', 'Nghe to lâu ngày làm hại tế bào ở ốc tai. Mức vừa phải đang là tốt.', 'Loud sound over time harms cells in the cochlea. The moderate level is good as it is.')], // lỗi: nghĩ to hơn là tốt
          'Góc học tốt cần đủ sáng, mắt cách vở khoảng 25–30 cm và cứ khoảng 20 phút lại nhìn ra xa một lúc.', 'A good study corner has enough light, about 25–30 cm from eyes to notebook, and a look into the distance about every 20 minutes.', FIG.desk),
        q('b8-ns-protect-de2', 'real-world', 'b8-nerves-senses', 0,
          'Ở đám cưới, một người họ hàng đưa cốc bia cho Kiên, học lớp 8, và bảo: “Lớn rồi, uống thử đi.” Kiên nên làm gì?', 'At a wedding, a relative hands a glass of beer to Kien, who is in grade 8, and says, “You’re big now, try it.” What should Kien do?',
          [
            o('Cảm ơn, từ chối rồi ra chỗ bố mẹ', 'Say no thanks and go to a parent', 'Từ chối lịch sự mà dứt khoát, rồi tới chỗ người lớn tin cậy là an toàn.', 'A polite, firm no, then going to an adult you trust, is the safe choice.'),
            o('Uống nửa cốc thôi thì không hại gì', 'Drink half a glass, which does no harm', 'Rượu bia tác động lên não, mà não tuổi này còn đang phát triển. Ít cũng không nên thử.', 'Alcohol acts on the brain, which is still growing at this age. Even a little is not worth trying.'), // lỗi: nghĩ ít là vô hại
            o('Uống rồi uống nhiều nước cho bia loãng ra', 'Drink it, then lots of water to dilute it', 'Bia đã vào máu thì nước lọc không ngăn được tác động lên não.', 'Once alcohol is in the blood, water cannot stop it acting on the brain.'), // lỗi: nghĩ nước rửa được
            o('Cầm lấy rồi chuyển cho em họ uống thay', 'Take it and pass it to a younger cousin', 'Em nhỏ hơn thì càng dễ bị hại. Con đừng nhận hộ, cũng đừng đưa cho ai.', 'A younger child is harmed even more easily. Do not take it or pass it on.')], // lỗi: đẩy nguy cơ sang người khác
          'Rượu bia có thể gây nghiện và hại hệ thần kinh. Người quen mời thì con vẫn có quyền nói không.', 'Alcohol can be addictive and harms the nervous system. You have the right to say no, even to someone you know.'),
        q('b8-st-skin-de1', 'explain', 'b8-skin-temperature', 1,
          'Mặt cắt da vẽ đơn giản có ba lớp đánh số từ ngoài vào trong. Các tuyến mồ hôi và cơ chân lông nằm ở lớp nào?', 'A simple cross-section of skin has three layers numbered from the outside in. Which layer holds the sweat glands and hair muscles?',
          [
            o('Lớp 2', 'Layer 2', 'Đây là lớp bì, nơi còn có mạch máu và thụ quan.', 'This is the dermis, which also holds blood vessels and receptors.'),
            o('Lớp 1', 'Layer 1', 'Đây là biểu bì, lớp mỏng ngăn vi khuẩn. Mồ hôi chỉ đi qua đây để ra mặt da.', 'This is the epidermis, a thin layer that keeps germs out. Sweat only passes through it.'), // lỗi: thấy mồ hôi ở mặt da nên chọn lớp ngoài
            o('Lớp 3', 'Layer 3', 'Đây là lớp mỡ, giúp giữ ấm và làm đệm. Con tìm lớp nằm phía trên.', 'This is the fat layer, for warmth and cushioning. Look at the layer above it.'), // lỗi: nghĩ tuyến ở sâu nhất
            o('Cả ba lớp', 'All three layers', 'Mỗi lớp da có việc riêng, các bộ phận không rải đều ở mọi lớp.', 'Each layer has its own job; the parts are not spread evenly through all of them.')], // lỗi: không phân biệt lớp
          'Biểu bì ở ngoài cùng che chở, lớp bì có tuyến mồ hôi, mạch máu, thụ quan và cơ chân lông, lớp mỡ ở dưới giữ ấm và làm đệm.', 'The epidermis protects on the outside, the dermis has sweat glands, blood vessels, receptors and hair muscles, and the fat below keeps warmth in and cushions.', FIG.skin),
        q('b8-st-skin-de2', 'real-world', 'b8-skin-temperature', 3,
          'Một người bị bỏng rộng, mất một mảng da lớn. Ở bệnh viện, bác sĩ lo nhất hai chuyện là nhiễm khuẩn và mất nước. Vì sao?', 'A person with a large burn has lost a big patch of skin. In hospital, the doctors worry most about infection and water loss. Why?',
          [
            o('Chỗ đó không còn lớp che chắn', 'That area has lost its barrier', 'Da ngăn vi khuẩn từ ngoài vào và giữ nước ở bên trong.', 'Skin keeps germs out and keeps water in.'),
            o('Da ở chỗ đó không còn tạo ra máu', 'The skin there no longer makes blood', 'Da không tạo ra máu, mạch máu trong da chỉ dẫn máu đi qua.', 'Skin does not make blood. Its blood vessels only carry blood through.'), // lỗi: gán sai việc cho da
            o('Cơ thể không còn thải được CO₂', 'The body can no longer remove CO₂', 'CO₂ ra ngoài chủ yếu qua phổi, không phải qua da.', 'CO₂ leaves mainly through the lungs, not the skin.'), // lỗi: nhầm da với phổi
            o('Mỡ dưới da tan ra thành nước', 'The fat under the skin melts into water', 'Mỡ không biến thành nước. Con nhớ lại vai trò bảo vệ của da.', 'Fat does not turn into water. Think about how skin protects the body.')], // lỗi: giải thích sai nguồn nước
          'Da vừa che chở, vừa điều hoà thân nhiệt, nhận cảm giác và bài tiết mồ hôi. Mất một mảng da lớn thì các việc đó đều kém đi.', 'Skin protects, controls temperature, senses touch and releases sweat. Losing a large patch weakens all of these.'),
        q('b8-st-thermo-de1', 'explain', 'b8-skin-temperature', 0,
          'Biểu đồ cho lượng máu chảy qua da của một người ngồi yên trong ba phòng (số liệu giả sử). Vì sao cột ở phòng 38 °C cao nhất?', 'The chart shows blood flow through the skin of a person sitting still in three rooms (made-up data). Why is the bar for the 38 °C room the tallest?',
          [
            o('Mạch máu dưới da dãn để toả nhiệt', 'Skin blood vessels widen to give off heat', 'Máu ấm ra gần mặt da nhiều hơn thì cơ thể toả nhiệt nhanh hơn.', 'With more warm blood near the surface, the body loses heat faster.'),
            o('Mạch máu dưới da co lại để giữ nhiệt', 'Skin blood vessels narrow to keep heat', 'Mạch co thì máu qua da ít đi. Con xem cột nào hợp với việc đó.', 'When vessels narrow, less blood flows through the skin. Which bar fits that?'), // lỗi: ngược phản ứng
            o('Cơ run liên tục để sinh thêm nhiệt', 'Muscles keep shivering to make more heat', 'Run là phản ứng khi rất lạnh. Phòng này đang nóng.', 'Shivering happens in the cold. This room is hot.'), // lỗi: nhầm phản ứng khi lạnh
            o('Tim chỉ bơm máu tới da khi trời nóng', 'The heart sends blood to the skin only in heat', 'Hai phòng kia vẫn có máu qua da, chỉ ít hơn. Con đọc lại số trên hai cột đầu.', 'Blood still reaches the skin in the other two rooms, only less. Read the first two bars.')], // lỗi: đọc biểu đồ thành có hoặc không
          'Nóng thì mạch máu dưới da dãn và đổ mồ hôi để toả nhiệt. Lạnh thì mạch co lại để giữ nhiệt cho bên trong.', 'In heat, skin vessels widen and you sweat to lose heat. In cold, the vessels narrow to keep heat inside.', FIG.skinFlow),
        q('b8-st-thermo-de2', 'explain', 'b8-skin-temperature', 2,
          'Một người khoẻ lần lượt ngồi trong ba phòng. Người ta đo nhiệt độ bên trong cơ thể và nhiệt độ da bàn tay (số liệu giả sử). Đường nào là nhiệt độ bên trong cơ thể?', 'A healthy person sits in three rooms in turn. The temperature inside the body and of the skin on the hand is measured (made-up data). Which line shows the temperature inside the body?',
          [
            o('Đường 1, vì giữ quanh 37 °C', 'Line 1, as it stays near 37 °C', 'Phòng lạnh hay nóng thì bên trong cơ thể vẫn gần như không đổi.', 'Whether the room is cold or hot, the inside of the body hardly changes.'),
            o('Đường 1, vì phòng nào cũng nóng', 'Line 1, as every room is hot', 'Chọn đường thì hợp lí, nhưng con đọc lại nhiệt độ ba phòng ở trục ngang.', 'The line makes sense, but read the three room temperatures on the horizontal axis.'), // lỗi: lí do sai, không đọc trục ngang
            o('Đường 2, vì tăng theo nhiệt độ phòng', 'Line 2, as it rises with the room', 'Cơ thể khoẻ giữ bên trong ổn định. Phần thay đổi theo phòng là phần ở ngoài.', 'A healthy body keeps its inside steady. The part that follows the room is on the outside.'), // lỗi: nghĩ thân nhiệt chạy theo môi trường
            o('Đường 2, vì bên trong luôn mát hơn da', 'Line 2, as the inside is always cooler', 'Nhiệt sinh ra ở bên trong rồi mới toả qua da. Con so hai đường ở phòng 12 °C.', 'Heat is made inside and leaves through the skin. Compare the lines for the 12 °C room.')], // lỗi: ngược chiều truyền nhiệt
          'Da có thể lạnh đi nhiều để giữ nhiệt cho bên trong. Nhờ da và hệ thần kinh, thân nhiệt người khoẻ luôn quanh 37 °C.', 'The skin can cool a lot to save heat for the inside. Thanks to the skin and nervous system, a healthy body stays near 37 °C.', FIG.temps),
        q('b8-st-care-de1', 'real-world', 'b8-skin-temperature', 3,
          'Em trai bị canh nóng đổ vào mu bàn tay. Con gọi người lớn, rồi dùng thứ gì trong bếp trước tiên?', 'Hot soup spills on your little brother’s hand. You call an adult. Which thing in the kitchen do you use first?',
          [
            o('Vòi nước mát, sạch', 'Cool, clean tap water', 'Xả nước mát liên tục 20 phút giúp chỗ bỏng nguội dần.', 'Running cool water for 20 minutes gradually cools the burn.'),
            o('Khay đá trong tủ lạnh', 'Ice from the freezer', 'Đá quá lạnh, chườm thẳng lên có thể làm da bị thương thêm.', 'Ice is too cold and can injure the skin further.'), // lỗi: nghĩ càng lạnh càng tốt
            o('Tuýp kem đánh răng', 'A tube of toothpaste', 'Kem đánh răng không chữa bỏng, lại làm vết bỏng dễ bẩn và khó khám.', 'Toothpaste does not treat burns. It makes the burn dirty and hard to check.'), // lỗi: mẹo truyền miệng
            o('Khăn len dày, khô', 'A thick, dry wool cloth', 'Ủ kín thì nhiệt ở lại lâu hơn. Chỗ bỏng cần được làm mát.', 'Wrapping it up keeps the heat in. The burn needs cooling.')], // lỗi: ủ ấm vết bỏng
          'Bị bỏng thì gọi người lớn, xả nước mát sạch 20 phút, không chườm đá, không bôi kem đánh răng. Bỏng sâu, rộng hoặc ở mặt thì gọi 115.', 'For a burn, call an adult and run cool clean water for 20 minutes. No ice, no toothpaste. If it is deep, large or on the face, call 115.'),
        q('b8-st-care-de2', 'real-world', 'b8-skin-temperature', 1,
          'Trưa hè, bố dừng xe ô tô để vào cửa hàng “năm phút thôi”. Em bé đang ngủ ở ghế sau. Con nên nói gì với bố?', 'On a hot noon, Dad parks to pop into a shop “for just five minutes”. The baby is asleep in the back seat. What should you tell Dad?',
          [
            o('“Mình bế em vào cùng bố nhé.”', '“Let’s carry the baby in with us.”', 'Không ai ở lại trong xe đóng kín, dù chỉ vài phút.', 'Nobody should stay in a closed car, even for a few minutes.'),
            o('“Con đóng kín cửa cho em ngủ yên.”', '“I’ll shut the doors so the baby can sleep.”', 'Xe đóng kín dưới nắng nóng lên rất nhanh. Em bé ngủ thì không kêu được.', 'A closed car in the sun heats up very fast, and a sleeping baby cannot call out.'), // lỗi: chỉ lo tiếng ồn
            o('“Con để chai nước mát cạnh em rồi đi.”', '“I’ll leave a cool bottle by the baby and come.”', 'Chai nước không làm mát được cả xe, em bé cũng chưa tự uống được.', 'A bottle cannot cool a whole car, and a baby cannot drink from it alone.'), // lỗi: nghĩ có nước là an toàn
            o('“Con đắp chăn cho em rồi mình đi nhanh.”', '“I’ll cover the baby and we’ll be quick.”', 'Chăn làm em nóng thêm, và đi nhanh vẫn là để em lại trong xe.', 'A blanket makes the baby hotter, and being quick still leaves the baby in the car.')], // lỗi: nghĩ nhanh thì không sao
          'Xe đóng kín dưới nắng rất nguy hiểm. Nếu ai rất nóng kèm nói lẫn, co giật hoặc ngất, gọi ngay người lớn và 115, đưa vào chỗ mát.', 'A closed car in the sun is very dangerous. If someone is very hot and confused, has a seizure or faints, call an adult and 115 at once and move them to a cool place.')
      ]
    },
    { id: 'sinh8-ct-noi-tiet-sinh-san', title: { vi: 'Sinh học 8 · Nội tiết và sinh sản ở người', en: 'Biology 8 · Hormones and human reproduction' }, goal: GOAL,
      levels: [
        lv('b8-hm-glands', 'Tuyến nội tiết và hormone', 'Endocrine glands and hormones'),
        lv('b8-hm-compare', 'So sánh hormone với thần kinh', 'Comparing hormones with nerves'),
        lv('b8-hm-health', 'Phòng bệnh nội tiết', 'Preventing hormone-related illness'),
        lv('b8-rp-organs', 'Cơ quan sinh dục và chức năng', 'Reproductive organs and their jobs'),
        lv('b8-rp-process', 'Thụ tinh, làm tổ và chu kì', 'Fertilisation, implantation and the cycle'),
        lv('b8-rp-health', 'Bảo vệ sức khoẻ sinh sản', 'Protecting reproductive health')],
      questions: [
        q('b8-hm-glands-de1', 'find-error', 'b8-hormones', 2,
          'Thảo ghép mỗi tuyến nội tiết với một việc. Tuyến nào bị ghép sai?', 'Thao matches each endocrine gland with a job. Which gland is matched wrongly?',
          [
            o('Tuyến trên thận', 'Adrenal glands', 'Tuyến này tiết adrenaline. Insulin là do tuyến tuỵ tạo ra.', 'These release adrenaline. Insulin is made by the pancreas.'),
            o('Tuyến yên', 'Pituitary', 'Tuyến này ở não và tiết hormone tăng trưởng, nên Thảo ghép đúng.', 'This gland is at the brain and releases growth hormone, so Thao is right.'), // lỗi: không nhớ tuyến yên
            o('Tuyến giáp', 'Thyroid', 'Tuyến này ở cổ, dùng iodine để tạo hormone TH, nên Thảo ghép đúng.', 'This gland is in the neck and uses iodine to make TH, so Thao is right.'), // lỗi: nhầm tuyến giáp
            o('Tuyến sinh dục', 'Sex glands', 'Hormone của tuyến này làm cơ thể thay đổi ở tuổi dậy thì, nên Thảo ghép đúng.', 'Hormones from these change the body at puberty, so Thao is right.')], // lỗi: không gắn với dậy thì
          'Tuyến tuỵ tạo insulin và glucagon để giữ đường huyết. Tuyến trên thận tiết adrenaline khi con hồi hộp hay vận động mạnh.', 'The pancreas makes insulin and glucagon to keep blood glucose steady. The adrenal glands release adrenaline when you are nervous or very active.', FIG.glands),
        q('b8-hm-glands-de2', 'explain', 'b8-hormones', 0,
          'Đồ thị minh hoạ hai hormone của tuyến tuỵ quanh một bữa cơm. Hormone Y là chất nào?', 'The graph illustrates two hormones from the pancreas around a meal. Which one is hormone Y?',
          [
            o('Glucagon', 'Glucagon', 'Y tăng dần khi đói, đúng lúc cơ thể cần nâng đường huyết.', 'Y climbs as hunger sets in, just when the body needs to raise blood glucose.'),
            o('Insulin', 'Insulin', 'Chất này tăng ngay sau bữa ăn để hạ đường huyết. Con xem đường nào vọt lên sau giờ 1.', 'This rises right after a meal to lower blood glucose. Which line shoots up after hour 1?'), // lỗi: đảo hai hormone
            o('Adrenaline', 'Adrenaline', 'Chất này do tuyến trên thận tiết ra, không phải tuyến tuỵ.', 'This comes from the adrenal glands, not the pancreas.'), // lỗi: nhầm tuyến
            o('Thyroxine', 'Thyroxine', 'Chất này do tuyến giáp tạo ra. Con tìm hormone của tuyến tuỵ.', 'This is made by the thyroid. Look for a hormone from the pancreas.')], // lỗi: nhầm tuyến
          'Sau bữa ăn, insulin tăng để hạ đường huyết. Lúc đói, glucagon tăng để gan đưa glucose ra máu. Hai hormone làm việc ngược chiều nhau.', 'After a meal insulin rises to lower blood glucose. When you are hungry, glucagon rises so the liver releases glucose. The two hormones work in opposite directions.', FIG.pancreas),
        q('b8-hm-compare-de1', 'explain', 'b8-hormones', 1,
          'Bảng cho hai tín hiệu trong cơ thể (số liệu giả sử). Một là xung thần kinh, một là hormone. Cách ghép nào đúng?', 'The table shows two signals in the body (made-up data). One is a nerve impulse and one is a hormone. Which match is right?',
          [
            o('P là xung thần kinh, Q là hormone', 'P is a nerve impulse, Q is a hormone', 'P tới rất nhanh và hết nhanh; Q tới chậm hơn nhưng tác dụng lâu.', 'P arrives and fades very fast; Q arrives later but lasts much longer.'),
            o('P là hormone, Q là xung thần kinh', 'P is a hormone, Q is a nerve impulse', 'Hormone phải theo máu đi nên mất thời gian. Con so cột “Tới nơi sau”.', 'Hormones travel in the blood, which takes time. Compare the “Arrives in” column.'), // lỗi: đảo ngược
            o('Cả hai là hormone, vì đều có tác dụng', 'Both are hormones, as both have an effect', 'Đề cho biết có một tín hiệu thuộc loại kia. Con so thời gian để tách hai loại.', 'The question says one is of the other kind. Use the times to tell them apart.'), // lỗi: bỏ qua đề
            o('Chưa ghép được, vì chưa biết tuyến nào', 'You cannot tell without knowing the gland', 'Tốc độ và thời gian tác dụng đã đủ để phân biệt hai loại tín hiệu.', 'Speed and how long the effect lasts are enough to tell the two kinds apart.')], // lỗi: không dùng dữ kiện
          'Xung thần kinh đi theo dây thần kinh nên rất nhanh, tác dụng ngắn. Hormone đi theo máu, chậm hơn nhưng tác dụng kéo dài.', 'Nerve impulses run along nerves: very fast, short effect. Hormones travel in the blood: slower, but the effect lasts.', FIG.signals),
        q('b8-hm-compare-de2', 'what-if', 'b8-hormones', 3,
          'Trong một mô hình, máu ngừng chảy từ tuyến X tới cơ quan đích, còn dây thần kinh giữa hai nơi vẫn nguyên vẹn. Hormone của tuyến X có tới được cơ quan đích không?', 'In a model, blood stops flowing from gland X to its target organ, but the nerves between them are whole. Can the hormone of gland X reach the target?',
          [
            o('Không, vì hormone đi theo máu', 'No, hormones travel in the blood', 'Máu là đường đi của hormone. Đường ấy dừng thì hormone không tới nơi.', 'Blood is the hormone’s road. If the road is cut, the hormone does not arrive.'),
            o('Có, vì dây thần kinh sẽ dẫn hormone', 'Yes, the nerves will carry it', 'Dây thần kinh dẫn xung điện chứ không chở chất. Con tìm đường đi khác của hormone.', 'Nerves carry electrical impulses, not substances. What does a hormone really travel in?'), // lỗi: nhầm hai đường truyền
            o('Có, vì mỗi tuyến có ống dẫn riêng', 'Yes, each gland has its own duct', 'Ống dẫn là của tuyến ngoại tiết như tuyến nước bọt. Tuyến nội tiết không có ống dẫn.', 'Ducts belong to glands such as salivary glands. Endocrine glands have none.'), // lỗi: nhầm nội tiết với ngoại tiết
            o('Có, vì hormone đi qua dạ dày và ruột', 'Yes, it goes through the stomach and gut', 'Đó là đường đi của thức ăn. Tuyến nội tiết không đổ hormone vào ống tiêu hoá.', 'That is the path of food. Endocrine glands do not release hormones into the digestive tract.')], // lỗi: nhầm với đường thức ăn
          'Tuyến nội tiết không có ống dẫn. Hormone vào thẳng máu, theo máu đi khắp nơi và chỉ tế bào đích mới nhận ra.', 'Endocrine glands have no ducts. Hormones go straight into the blood, travel everywhere, and only target cells recognise them.'),
        q('b8-hm-health-de1', 'find-error', 'b8-hormones', 0,
          'Bạn Long bị đái tháo đường típ 1. Trong lớp có bạn nói: “Chắc tại Long ăn nhiều kẹo.” Câu nào sửa lại đúng nhất?', 'Long has type 1 diabetes. A classmate says, “It must be from eating too many sweets.” Which reply is right?',
          [
            o('Típ 1 không do ăn đồ ngọt, Long không có lỗi', 'Sweets do not cause type 1; Long is not to blame', 'Cơ thể Long tạo quá ít insulin, việc này không phải do thói quen ăn uống.', 'Long’s body makes too little insulin, and eating habits did not cause that.'),
            o('Típ 1 là do lười vận động, không phải do kẹo', 'Type 1 comes from too little exercise, not sweets', 'Vận động giúp giảm nguy cơ típ 2. Câu này vẫn đổ lỗi cho Long.', 'Exercise lowers the risk of type 2. This still puts the blame on Long.'), // lỗi: nhầm típ 1 với típ 2
            o('Típ 1 là do thiếu iodine, nên ăn muối iodine', 'Type 1 comes from lack of iodine; use iodised salt', 'Iodine cần cho tuyến giáp. Bệnh này liên quan tới insulin của tuyến tuỵ.', 'Iodine is for the thyroid. This illness is about insulin from the pancreas.'), // lỗi: nhầm với bướu cổ
            o('Típ 1 lây từ người khác, không phải do kẹo', 'Type 1 is caught from others, not from sweets', 'Đái tháo đường không lây. Các bạn vẫn học và chơi cùng Long như thường.', 'Diabetes is not catching. Friends can study and play with Long as usual.')], // lỗi: nghĩ bệnh lây
          'Người bệnh theo dõi cùng bác sĩ thì vẫn học, vẫn chơi được. Ăn cân đối và vận động đều giúp mọi người giảm nguy cơ típ 2.', 'With a doctor’s care, people with diabetes can still study and play. Balanced meals and regular exercise lower everyone’s risk of type 2.'),
        q('b8-hm-health-de2', 'compute', 'b8-hormones', 2,
          'Nhãn trên một chai nước ngọt (số liệu giả sử) như hình vẽ. Uống hết cả chai là đưa vào người bao nhiêu gam đường?', 'The label on a bottle of soft drink (made-up data) is shown. How many grams of sugar do you take in if you drink the whole bottle?',
          [
            o('36 g', '36 g', '400 : 100 = 4 phần, mỗi phần 9 g nên có 4 × 9 = 36 g.', '400 ÷ 100 = 4 portions of 9 g each, so 4 × 9 = 36 g.'),
            o('9 g', '9 g', 'Số này mới là đường trong 100 mL. Con xem cả chai có bao nhiêu mL.', 'This is only the sugar in 100 mL. How many mL are in the whole bottle?'), // lỗi: lấy số trên nhãn
            o('13 g', '13 g', 'Cách này cộng 4 với 9. Mỗi 100 mL đều có 9 g, nên phải nhân.', 'This adds 4 and 9. Every 100 mL has 9 g, so you should multiply.'), // lỗi: cộng thay vì nhân
            o('3600 g', '3600 g', 'Cách này nhân 400 với 9 mà quên rằng 9 g ứng với 100 mL. Số này nặng hơn cả chai nước.', 'This multiplies 400 by 9 and forgets that 9 g goes with 100 mL. It weighs more than the drink itself.')], // lỗi: quên chia 100
          'Đọc nhãn phải xem lượng đường ứng với bao nhiêu mL. Khát thì nước lọc là hợp nhất; bớt nước ngọt giúp bữa ăn cân đối hơn.', 'When reading a label, check how many mL the sugar figure is for. Plain water is best for thirst, and fewer soft drinks help keep your diet balanced.', FIG.drink),
        q('b8-rp-organs-de1', 'explain', 'b8-reproduction', 3,
          'Sơ đồ vẽ đường đi của trứng sau khi rụng. Ô dấu hỏi là cơ quan nào?', 'The diagram shows the path of an egg after it is released. Which organ goes in the box with the question mark?',
          [
            o('Ống dẫn trứng', 'Fallopian tube', 'Ống này đón trứng và đưa về phía tử cung.', 'This tube catches the egg and carries it towards the uterus.'),
            o('Ống dẫn tinh', 'Sperm duct', 'Ống này thuộc hệ sinh dục nam, dẫn tinh trùng.', 'This belongs to the male system and carries sperm.'), // lỗi: nhầm hai ống dẫn
            o('Ống đái', 'Urethra', 'Ống này dẫn nước tiểu từ bóng đái ra ngoài, trứng không đi qua.', 'This carries urine out of the bladder. The egg does not pass through it.'), // lỗi: nhầm với hệ bài tiết
            o('Tinh hoàn', 'Testis', 'Cơ quan này tạo tinh trùng ở nam. Con tìm phần nối buồng trứng với tử cung.', 'This makes sperm in males. Find the part between the ovary and the uterus.')], // lỗi: nhầm hệ nam và nữ
          'Trứng rụng khỏi buồng trứng, vào ống dẫn trứng rồi đi về tử cung. Thụ tinh, nếu có, xảy ra ở ống dẫn trứng.', 'The egg leaves the ovary, enters the Fallopian tube and moves towards the uterus. Fertilisation, if it happens, takes place in the tube.', FIG.female),
        q('b8-rp-organs-de2', 'what-if', 'b8-reproduction', 0,
          'Giả sử cả hai ống dẫn trứng của một người bị tắc, còn buồng trứng và tử cung vẫn khoẻ. Việc nào khó xảy ra?', 'Suppose both of a woman’s Fallopian tubes are blocked, but the ovaries and uterus are healthy. What is unlikely to happen?',
          [
            o('Tinh trùng gặp được trứng', 'Sperm meeting the egg', 'Hai giao tử gặp nhau ở ống dẫn trứng, mà đường ấy đang tắc.', 'The two gametes meet in the Fallopian tube, and that way is blocked.'),
            o('Buồng trứng tạo ra trứng', 'The ovaries making eggs', 'Buồng trứng vẫn khoẻ nên việc này vẫn diễn ra. Con xem việc nào cần tới ống dẫn.', 'The ovaries are healthy, so this goes on. Which event needs the tubes?'), // lỗi: nghĩ tắc ống thì buồng trứng ngừng
            o('Buồng trứng tiết hormone', 'The ovaries releasing hormones', 'Hormone vào thẳng máu, không đi qua ống dẫn trứng.', 'Hormones go straight into the blood, not through the tubes.'), // lỗi: nghĩ hormone đi theo ống
            o('Niêm mạc tử cung dày lên', 'The uterus lining getting thicker', 'Niêm mạc dày lên theo hormone trong máu, mà hormone vẫn tới được tử cung.', 'The lining thickens in response to hormones in the blood, and these still reach the uterus.')], // lỗi: nghĩ tử cung cần ống dẫn mới hoạt động
          'Mỗi cơ quan lo một khâu: buồng trứng tạo trứng và hormone, ống dẫn trứng là nơi thụ tinh, tử cung đón phôi. Khám và chữa là việc của bác sĩ.', 'Each organ has its part: ovaries make eggs and hormones, the tubes are where fertilisation happens, the uterus receives the embryo. Diagnosis and treatment are for doctors.'),
        q('b8-rp-process-de1', 'explain', 'b8-reproduction', 1,
          'Đồ thị minh hoạ độ dày niêm mạc tử cung, giả sử chu kì dài 28 ngày. Từ ngày 28 có hai khả năng A và B. Khả năng B cho biết điều gì?', 'The graph illustrates the thickness of the uterus lining, supposing a 28-day cycle. From day 28 there are two possibilities, A and B. What does B tell you?',
          [
            o('Phôi đã làm tổ ở niêm mạc', 'An embryo has implanted in the lining', 'Hormone vẫn được giữ ở mức cao nên niêm mạc không bong ra.', 'Hormone levels stay high, so the lining is not shed.'),
            o('Trứng đã không được thụ tinh', 'The egg was not fertilised', 'Khi đó niêm mạc sẽ bong ra và mỏng đi. Con xem đường nào giống vậy.', 'Then the lining would be shed and become thin. Which line looks like that?'), // lỗi: nhầm A với B
            o('Trứng chưa rụng khỏi buồng trứng', 'The egg has not left the ovary yet', 'Đồ thị đã ghi lúc rụng trứng ở ngày 14, trước chỗ tách làm hai.', 'The graph marks ovulation (the egg’s release) on day 14, before the lines split.'), // lỗi: không đọc mốc trên đồ thị
            o('Progesterone đã giảm hẳn xuống', 'Progesterone has dropped sharply', 'Hormone này giảm thì niêm mạc bong ra. Đường B vẫn ở trên cao.', 'When this hormone drops, the lining is shed. Line B stays high.')], // lỗi: ngược tác dụng hormone
          'Không có thai thì progesterone giảm, niêm mạc bong ra thành kinh nguyệt. Có phôi làm tổ thì niêm mạc vẫn dày để nuôi phôi. Chu kì mỗi người dài ngắn khác nhau.', 'Without pregnancy, progesterone falls and the lining is shed as a period. If an embryo implants, the lining stays thick to feed it. Cycle length differs from person to person.', FIG.lining),
        q('b8-rp-process-de2', 'what-if', 'b8-reproduction', 3,
          'Có khi hai trứng cùng rụng. Giả sử mỗi trứng kết hợp với một tinh trùng. Ngay lúc đó có bao nhiêu hợp tử?', 'Sometimes two eggs are released together. Suppose each egg joins with one sperm. How many zygotes are there at that moment?',
          [
            o('Hai hợp tử', 'Two zygotes', 'Mỗi trứng kết hợp với một tinh trùng thành một hợp tử riêng.', 'Each egg joins with one sperm to form its own zygote.'),
            o('Một hợp tử', 'One zygote', 'Hai trứng không nhập vào nhau. Con đếm số lần thụ tinh.', 'The two eggs do not merge. Count how many times fertilisation happens.'), // lỗi: nghĩ hai trứng gộp lại
            o('Bốn hợp tử', 'Four zygotes', 'Cách này đếm cả trứng lẫn tinh trùng. Hai giao tử hợp lại mới thành một hợp tử.', 'This counts eggs and sperm separately. It takes two gametes joining to make one zygote.'), // lỗi: đếm giao tử
            o('Chưa có hợp tử nào', 'No zygotes yet', 'Hợp tử có ngay khi thụ tinh, không phải đợi tới lúc làm tổ.', 'A zygote exists as soon as fertilisation happens, not only after implantation.')], // lỗi: nhầm thụ tinh với thụ thai
          'Một trứng và một tinh trùng tạo thành một hợp tử. Đây là một cách có thể sinh đôi: hai phôi cùng làm tổ trong tử cung.', 'One egg and one sperm make one zygote. This is one way twins can happen: both embryos implant in the uterus.'),
        q('b8-rp-health-de1', 'explain', 'b8-reproduction', 1,
          'Mỗi biện pháp tránh thai chặn một khâu trong sơ đồ. Bao cao su giữ tinh trùng lại, không cho gặp trứng. Biện pháp này chặn khâu nào?', 'Each method of contraception blocks one step in the diagram. A condom holds sperm back so that it does not meet the egg. Which step does it block?',
          [
            o('Khâu 2', 'Step 2', 'Tinh trùng không gặp trứng thì không tạo thành hợp tử.', 'If sperm does not meet the egg, no zygote forms.'),
            o('Khâu 1', 'Step 1', 'Khâu này diễn ra ở buồng trứng và do hormone điều khiển. Con xem khâu nào cần tinh trùng.', 'This step happens in the ovary and is controlled by hormones. Which step needs sperm?'), // lỗi: nhầm với thuốc tránh thai
            o('Khâu 3', 'Step 3', 'Tới khâu này thì phôi đã có rồi. Con xem khâu nào bị dừng sớm hơn.', 'By this step an embryo already exists. Which earlier step is stopped?'), // lỗi: nhầm với chống làm tổ
            o('Cả ba khâu', 'All three steps', 'Trứng vẫn có thể rụng như thường. Con xem việc “gặp nhau” thuộc khâu nào.', 'An egg can still be released as usual. Which step is the “meeting”?')], // lỗi: nghĩ chặn mọi khâu
          'Có ba nguyên tắc: ngăn trứng rụng, ngăn thụ tinh, ngăn phôi làm tổ. Đây là kiến thức để hiểu cơ thể; cần lời khuyên thì hỏi bác sĩ hoặc cơ sở y tế.', 'There are three principles: stop the egg being released, stop fertilisation, stop implantation. This is for understanding the body; for advice, ask a doctor or clinic.', FIG.steps),
        q('b8-rp-health-de2', 'real-world', 'b8-reproduction', 2,
          'Một người quen trên mạng xin Vy gửi ảnh riêng tư và dặn: “Đừng kể với ai nhé.” Vy nên làm gì?', 'Someone Vy knows online asks for a private photo and adds, “Don’t tell anyone.” What should Vy do?',
          [
            o('Không gửi, rồi kể ngay với người lớn tin cậy', 'Send nothing and tell a trusted adult at once', 'Bị xin ảnh riêng tư và bị bắt giữ bí mật là dấu hiệu không an toàn.', 'Being asked for private photos and told to keep it secret is a sign of danger.'),
            o('Gửi một tấm không thấy mặt cho người ta khỏi giận', 'Send one without a face so they will not be upset', 'Ảnh đã gửi thì không lấy lại được. Vy không có trách nhiệm làm người kia vui.', 'A photo cannot be taken back once sent. It is not Vy’s job to please that person.'), // lỗi: nghĩ giấu mặt là an toàn
            o('Không gửi, nhưng giữ kín vì sợ bị mắng', 'Send nothing but keep quiet for fear of a scolding', 'Vế đầu đúng rồi. Nhưng giữ kín thì Vy phải lo một mình, mà đây không phải lỗi của Vy.', 'The first half is right. But staying silent leaves Vy alone with it, and Vy did nothing wrong.'), // lỗi: im lặng vì sợ
            o('Hẹn gặp người đó để nói chuyện cho rõ', 'Arrange to meet that person and talk it over', 'Gặp riêng người đang gây áp lực thì càng nguy hiểm.', 'Meeting someone who is pressuring you is even more dangerous.')], // lỗi: tự giải quyết một mình
          'Cơ thể của con là của con. Ai xin ảnh riêng tư hay bắt con giữ bí mật thì con nói không, dừng lại, kể với người lớn tin cậy hoặc gọi 111.', 'Your body belongs to you. If anyone asks for private photos or tells you to keep secrets, say no, stop, and tell a trusted adult or call 111.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc8: KL.sinh8CoTheDrills };
})(typeof window === 'undefined' ? globalThis : window);

/* Lesson: b10-signals — Truyền tin tế bào (Sinh học 10, Chương 3, Bài 12). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-signals/message-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var shape = M.shape, cell = M.cell, TEAL = '#0e7490', VIO = '#7c3aed';
  function sig(k, x, y, r) { return shape(k, x, y, r || 11, '#f97316', '#9a3412'); }
  function heart(x, y, k) { return '<path d="M' + x + ',' + (y + 24 * k) + ' C' + (x - 50 * k) + ',' + (y - 8 * k) + ' ' + (x - 22 * k) + ',' + (y - 38 * k) + ' ' + x + ',' + (y - 14 * k) + ' C' + (x + 22 * k) + ',' + (y - 38 * k) + ' ' + (x + 50 * k) + ',' + (y - 8 * k) + ' ' + x + ',' + (y + 24 * k) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>'; }
  function liver(x, y, k) { return '<path d="M' + (x - 38 * k) + ',' + (y - 8 * k) + ' Q' + (x - 30 * k) + ',' + (y - 30 * k) + ' ' + (x + 38 * k) + ',' + (y - 22 * k) + ' Q' + (x + 30 * k) + ',' + (y + 4 * k) + ' ' + (x - 6 * k) + ',' + (y + 10 * k) + ' Q' + (x - 30 * k) + ',' + (y + 30 * k) + ' ' + (x - 38 * k) + ',' + (y - 8 * k) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function hexa(x, y, r) { var s = [], i; for (i = 0; i < 6; i++) s.push((x + r * Math.cos(i * Math.PI / 3)).toFixed(1) + ',' + (y + r * Math.sin(i * Math.PI / 3)).toFixed(1)); return '<polygon points="' + s.join(' ') + '" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>'; }
  function wall(x, h) { return path('M' + x + ',12 V' + h, TEAL, 8); }

  var figHook = card(sig('R', 44, 66, 16) + go(72, 58, 128, 40, INK) + go(72, 76, 128, 98, INK) + heart(170, 36, 0.85) + liver(172, 104, 0.8) + go(210, 38, 236, 38, INK) + go(210, 102, 236, 102, INK) + lab(318, 38, 'đập nhanh', 'beats faster', RED) + lab(318, 100, 'thả đường', 'frees sugar', ORANGE), 140);

  /* learning part 1 */
  var figWays = card('<circle cx="46" cy="40" r="24" fill="#e0f2fe" stroke="' + TEAL + '" stroke-width="3"/><circle cx="92" cy="40" r="24" fill="#e0f2fe" stroke="' + TEAL + '" stroke-width="3"/>' + '<circle cx="164" cy="40" r="20" fill="#e0f2fe" stroke="' + TEAL + '" stroke-width="3"/><circle cx="234" cy="40" r="20" fill="#e0f2fe" stroke="' + TEAL + '" stroke-width="3"/>' + dot(192, 32, 4, '#f97316') + dot(200, 46, 4, '#f97316') + dot(208, 36, 4, '#f97316') + '<rect x="280" y="26" width="108" height="28" rx="10" fill="#fecaca" stroke="#dc2626" stroke-width="2.5"/>' + sig('R', 304, 40, 6) + sig('R', 334, 40, 6) + sig('R', 364, 40, 6) + lab(69, 98, 'chạm', 'touching') + lab(199, 98, 'gần', 'nearby') + lab(334, 98, 'theo máu', 'by blood', RED), 134);
  var figBind = card(sig('T', 74, 22, 14) + go(74, 42, 74, 60, INK) + cell('T', 74, 110, 40, false) + go(130, 100, 180, 100, INK) + cell('T', 240, 110, 40, true) + sig('T', 240, 76, 11) + lab(334, 96, 'có tin!', 'got it!', ORANGE), 160);
  var figTwo = card(path('M20,72 H380', TEAL, 9) + sig('S', 90, 24, 12) + '<rect x="74" y="52" width="32" height="38" rx="7" fill="#fff" stroke="' + TEAL + '" stroke-width="4"/>' + sig('R', 300, 24, 10) + go(300, 40, 300, 104, ORANGE) + '<rect x="326" y="98" width="34" height="26" rx="7" fill="#fff" stroke="' + TEAL + '" stroke-width="4"/>' + lab(176, 32, 'tan nước', 'water', BLUE) + lab(218, 112, 'tan dầu', 'oily', ORANGE), 146);

  /* learning part 2 */
  var figDomino = card(wall(56, 104) + sig('T', 28, 58, 13) + [100, 158, 216, 274].map(function (x, i) { return dot(x, 58, 17, i < 3 ? '#a78bfa' : '#ddd6fe') + (i < 3 ? dot(x + 14, 40, 7, '#fde047') : ''); }).join('') + go(120, 58, 138, 58, INK) + go(178, 58, 196, 58, INK) + go(236, 58, 254, 58, INK) + lab(190, 104, 'gắn phosphate: bật', 'phosphate on: go', VIO), 140);
  function fan(x, y, n, c, r) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + (i % 5) * r * 2.5, y + (i / 5 | 0) * r * 2.5, r, c); return s; }
  var figAmp = card(sig('T', 34, 60, 13) + go(56, 60, 86, 60, INK) + fan(108, 46, 1, '#a78bfa', 9) + fan(108, 74, 1, '#a78bfa', 9) + go(130, 60, 160, 60, INK) + fan(178, 32, 5, VIO, 6) + fan(178, 60, 5, VIO, 6) + fan(178, 88, 5, VIO, 6) + go(254, 60, 284, 60, INK) + fan(302, 24, 40, '#f59e0b', 5) + big(34, 112, '1', INK, 24) + lab(322, 142, 'rất nhiều', 'a great many', ORANGE), 176);
  var figAct = card('<circle cx="92" cy="54" r="40" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + path('M66,44 q13,-16 26,0 q13,16 26,0 M66,66 q13,16 26,0 q13,-16 26,0', '#1d4ed8', 4) + hexa(278, 40, 13) + hexa(304, 40, 13) + go(326, 46, 356, 46, INK) + path('M290,60 l-8,14 M290,60 l8,14', RED, 5) + lab(92, 124, 'bật gene', 'gene on', '#1d4ed8') + lab(300, 124, 'bật enzyme', 'enzyme on', RED), 160);

  /* learning part 3 */
  var figOff = card(dot(80, 54, 22, '#a78bfa') + dot(100, 32, 9, '#fde047') + go(130, 54, 186, 54, INK) + dot(230, 54, 22, '#e2e8f0') + dot(300, 32, 9, '#fde047') + go(262, 42, 284, 36, INK) + lab(80, 104, 'đang bật', 'on', VIO) + lab(252, 104, 'gỡ ra: tắt', 'taken off', INK), 140);
  var figDrug = card(cell('T', 82, 70, 38, true) + sig('T', 82, 38, 10) + cell('t', 280, 70, 38, false) + sig('T', 340, 24, 12) + lab(94, 134, 'giả tín hiệu', 'copy it', ORANGE) + lab(290, 134, 'bịt thụ thể', 'cap it', INK), 170);

  /* questions */
  var figC1 = card(path('M150,12 V112', TEAL, 9) + sig('S', 84, 60, 16) + '<rect x="270" y="42" width="36" height="42" rx="7" fill="#fff" stroke="' + TEAL + '" stroke-width="4"/>' + lab(74, 112, 'tới cửa', 'at the door') + lab(290, 114, 'ở tận trong', 'deep inside', TEAL), 150);
  var figC2 = card('<path d="M40,34 h70 v40 q0,22 -22,22 h-26 q-22,0 -22,-22 Z" fill="#92400e" stroke="' + INK + '" stroke-width="3"/><path d="M110,44 q24,0 20,20 q-4,16 -22,14" fill="none" stroke="' + INK + '" stroke-width="5"/>' + go(150, 64, 196, 64, INK) + cell('r', 262, 74, 40, false) + sig('R', 336, 30, 13) + lab(76, 128, 'cà phê', 'coffee') + big(366, 90, '?', RED, 36), 164);
  var figP1 = card(cell('T', 100, 86, 42, false) + sig('T', 100, 24, 13) + cell('T', 290, 86, 42, false) + sig('T', 290, 86, 13) + big(196, 96, '?', RED, 44), 144);
  var figP2 = card(wall(150, 116) + '<rect x="132" y="42" width="36" height="46" rx="8" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + [208, 256].map(function (x) { return dot(x, 65, 15, '#a78bfa'); }).join('') + go(278, 65, 316, 65, INK) + big(344, 76, '?', RED, 36) + lab(66, 58, 'trống', 'empty', INK), 130);
  var figP3 = card(tile(20, 18, 160, 96, '#0f172a') + dot(70, 60, 9, '#64748b') + dot(134, 82, 9, '#64748b') + tile(220, 18, 160, 96, '#0f172a') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return dot(246 + (i % 4) * 36, 40 + (i / 4 | 0) * 26, 9, '#5eead4'); }).join('') + lab(100, 140, 'ít: tối', 'few: dark') + lab(300, 140, 'đông: sáng', 'many: glow', TEAL), 176);
  var figP4 = card(sig('T', 34, 54, 14) + go(54, 54, 78, 54, INK) + big(125, 64, '× 20', VIO, 25) + go(166, 54, 182, 54, INK) + big(231, 64, '× 50', RED, 25) + go(270, 54, 286, 54, INK) + big(342, 64, '× 100', ORANGE, 27), 90);
  var figP5 = card([['A', hexa(34, 46, 10) + hexa(66, 60, 10) + hexa(48, 82, 10)], ['B', path('M151,56 V104', TEAL, 7) + sig('T', 151, 38, 12)], ['C', dot(222, 60, 10, '#a78bfa') + dot(248, 60, 10, '#a78bfa') + dot(274, 60, 10, '#a78bfa')], ['D', hexa(322, 48, 10) + hexa(342, 48, 10) + hexa(362, 48, 10) + path('M352,66 l-10,22 M352,66 l10,22', RED, 5)]].map(function (r, i) { return tile(8 + i * 97, 14, 93, 98, '#f8fafc') + r[1] + big(54.5 + i * 97, 140, r[0], INK, 26); }).join(''), 156);
  var figP6 = card([80, 40, 20].map(function (h, i) { return '<rect x="' + (50 + i * 86) + '" y="' + (108 - h) + '" width="48" height="' + h + '" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>'; }).slice(0, 1).join('') + big(74, 78, '80', INK, 24) + go(120, 74, 266, 74, INK) + S.t(192, 40, '18 phút', '18 min', { size: 23, weight: 800, fill: RED }) + big(316, 88, '?', RED, 44), 124);
  var figA1 = card('<circle cx="62" cy="50" r="16" fill="#fde047" stroke="' + INK + '" stroke-width="2.5"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return dot(+(62 + 27 * Math.cos(a)).toFixed(1), +(50 + 27 * Math.sin(a)).toFixed(1), 10, '#f9a8d4'); }).join('') + [112, 130, 122, 148].map(function (x, i) { return dot(x, 30 + i * 12, 4, '#ca8a04'); }).join('') + go(166, 54, 206, 54, INK) + cell('R', 262, 74, 40, false) + sig('R', 318, 24, 10) + sig('R', 346, 40, 10) + lab(80, 124, 'phấn hoa', 'pollen') + lab(300, 144, 'tín hiệu ngứa', 'itch signal', ORANGE), 180);
  var figA2 = card(dot(60, 46, 18, '#334155') + dot(60, 46, 7, '#ef4444') + go(88, 46, 136, 46, INK) + tile(148, 24, 78, 44, '#bbf7d0') + path('M160,46 h16 l6,-10 l8,20 l6,-10 h18', '#15803d', 4) + go(236, 46, 284, 46, INK) + '<circle cx="324" cy="42" r="22" fill="#fde047" stroke="' + INK + '" stroke-width="3"/><rect x="314" y="64" width="20" height="14" fill="#64748b"/>' + lab(66, 108, 'mắt thần', 'sensor') + lab(188, 108, 'mạch', 'circuit') + lab(324, 108, 'đèn', 'lamp'), 142);
  var figA3 = card(path('M20,50 H110', '#fbbf24', 10) + dot(118, 50, 16, '#fbbf24') + [146, 156, 150, 164].map(function (x, i) { return dot(x, 30 + i * 13, 5, '#f97316'); }).join('') + tile(180, 18, 80, 66, '#fca5a5') + path('M194,34 h52 M194,50 h52 M194,66 h52', '#b91c1c', 4) + '<circle cx="324" cy="54" r="26" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' + path('M300,32 l48,44 M348,32 l-48,44', RED, 7) + lab(74, 112, 'thần kinh', 'nerve') + lab(214, 112, 'cơ', 'muscle', RED) + lab(319, 112, 'enzyme dọn', 'the cleaner'), 148);
  var figSummary = card(wall(64, 108) + sig('T', 34, 58, 13) + '<rect x="48" y="38" width="32" height="42" rx="7" fill="#fff" stroke="' + TEAL + '" stroke-width="4"/>' + [122, 162, 202].map(function (x) { return dot(x, 58, 14, '#a78bfa'); }).join('') + go(222, 58, 262, 58, INK) + '<circle cx="310" cy="58" r="30" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + path('M296,58 l10,12 l18,-22', GREEN, 6) + lab(64, 138, 'nhận', 'get') + lab(162, 138, 'chuyển', 'pass', VIO) + lab(310, 138, 'làm', 'do', GREEN), 174);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-signals',
    version: 1,
    minutes: 40,
    summary: q('Con theo một mẩu tin hoá học đi từ ngoài vào trong tế bào, và hiểu vì sao nhiều loại thuốc hoạt động được.', 'Follow a chemical message into a cell and learn why so many medicines work.'),
    terms: [q('truyền tin tế bào', 'cell signalling'), q('thụ thể', 'receptor'), q('chuỗi truyền tin', 'signalling cascade'), q('đáp ứng', 'response')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 10 Bài 12: Truyền tin tế bào', 'Grade 10 biology lesson 12: Cell signalling (Vietnamese)'), url: 'https://www.youtube.com/watch?v=02xXHMT15N4' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Mở đầu về truyền tin tế bào (tiếng Anh)', 'Intro to Cell Signaling'), url: 'https://www.youtube.com/watch?v=-dbRterutHY' }
    ],
    steps: {
      hook: {
        scenario: q('Chó sủa bất ngờ sau lưng. Cùng một chất adrenaline chạy khắp người, vậy mà tim thì đập nhanh, còn gan thì thả đường vào máu.', 'A dog barks right behind you. The same adrenaline runs through your whole body, yet your heart beats faster while your liver pours out sugar.'),
        prompt: q('Một chất, sao mỗi nơi làm một việc?', 'One substance: why does each place do a different job?'),
        figure: { svg: figHook, alt: q('Một chất tới tim và gan; tim đập nhanh, gan thả đường.', 'One substance reaches heart and liver; one beats faster, one frees sugar.') },
        options: [
          { text: q('Mỗi nơi nhận một loại adrenaline khác nhau', 'Each place gets a different kind of adrenaline') },
          { text: q('Bộ máy bên trong mỗi loại tế bào khác nhau', 'Each kind of cell has different machinery inside') },
          { text: q('Não gọi điện cho từng tế bào một', 'The brain calls every cell one by one') }
        ],
        answer: 1,
        reveal: q('Adrenaline chỉ gõ cửa, nó không tự làm việc gì. Tế bào tim nghe tiếng gõ thì co mạnh hơn, vì trong nó có sẵn máy co. Tế bào gan nghe cùng tiếng ấy thì cắt kho đường. Vậy tin được nghe, chuyển và làm theo ra sao? Ta đi theo nó.', 'Adrenaline just knocks on the door; it does no work itself. A heart cell hears the knock and squeezes harder, as it is full of squeezing machinery. A liver cell hears the same knock and cuts up its sugar store. So how is a message heard, passed on and obeyed? Let us follow it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-signals/message-lab',
        tasks: [
          { id: 'b10sg-t1', auto: true, text: q('Mở Ai nghe được tin? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gets the message? Get 4 cases right on the first guess.') },
          { id: 'b10sg-t2', auto: true, text: q('Mở Tin kẹt ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it stuck? Get 4 cases right on the first guess.') },
          { id: 'b10sg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nếu tế bào nào cũng có mọi loại thụ thể thì cơ thể sẽ thế nào?', 'Answer for yourself, then tick: what if every cell had every kind of receptor?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tin tới cửa', 'The message arrives'),
            items: [
              { svg: figWays, alt: q('Ba cách: chạm nhau, chất gửi sang bên cạnh, theo dòng máu.', 'Three ways: touching, sent next door, carried by blood.'), text: q('Tế bào nhắn nhau bằng ba cách: chạm trực tiếp, thả chất sang tế bào gần, hoặc gửi **hormone** theo máu đi xa.', 'Cells send messages in three ways: by touch, by substances to near neighbours, or by **hormones** carried far in the blood.') },
              { svg: figBind, alt: q('Tín hiệu lọt vào thụ thể, tế bào sáng lên.', 'The signal slots into the receptor and the cell lights up.'), text: q('**Tiếp nhận**: tín hiệu lọt vừa vào **thụ thể**. Thụ thể đổi dáng, và cái đổi dáng ấy chính là tin.', '**Reception**: the signal slots into its **receptor**. The receptor changes shape, and that change is the message.') },
              { svg: figTwo, alt: q('Chất tan trong nước dừng ở thụ thể trên màng; chất tan trong dầu đi thẳng vào.', 'A water-loving one stops at the membrane; an oily one goes straight in.'), text: q('Chất tan trong nước phải dừng ngoài màng. Chất tan trong dầu, như hormone steroid, đi xuyên qua và gặp thụ thể bên trong.', 'Water-loving signals stop at the membrane. Oily ones, such as steroid hormones, slip through and meet a receptor inside.') }
            ]
          },
          { type: 'check', question: mc('b10sg-c1', 'predict',
            q('Insulin là protein tan trong nước. Giả sử một tế bào chỉ có thụ thể insulin nằm sâu bên trong, trên màng không có cái nào. Insulin tới thì sao?', 'Insulin is a water-loving protein. Suppose a cell has insulin receptors just deep inside and none on its membrane. What happens when insulin arrives?'),
            [
              [q('Tế bào phản ứng mạnh gấp đôi bình thường', 'The cell answers twice as strongly as usual'), q('Insulin có chạm được vào thụ thể không?', 'Can insulin touch the receptor?')],
              [q('Hai bên không gặp nhau, tế bào im lặng', 'The two never meet; the cell stays silent'), q('Insulin không qua được lớp lipid của màng.', 'Insulin cannot get through the lipid of the membrane.'), true],
              [q('Insulin đục thủng màng để vào', 'Insulin drills a hole to get in'), q('Tín hiệu gõ cửa hay phá cửa?', 'Does a signal knock or break in?')],
              [q('Tế bào chết vì thừa insulin', 'The cell dies of too much insulin'), q('Tế bào có biết là insulin đang ở ngoài không?', 'Does the cell even know insulin is there?')]
            ],
            q('Vì vậy tế bào phải liên tục đưa thụ thể ra màng. Thiếu bước ấy cũng gây tiểu đường.', 'So cells must keep moving receptors to the membrane. Failing at that can also cause diabetes.'),
            { svg: figC1, alt: q('Insulin ở ngoài màng, thụ thể ở tận bên trong.', 'Insulin outside the membrane; the receptor deep inside.') }) },
          {
            type: 'chain',
            title: q('Tin chạy vào trong', 'The message runs inside'),
            items: [
              { svg: figDomino, alt: q('Các protein bật nhau lần lượt như quân domino.', 'Proteins switch each other on like dominoes.'), text: q('**Truyền tin**: protein này bật protein kia như domino. Công tắc thường là một nhóm phosphate lấy từ ATP.', '**Transduction**: one protein switches on the next, like dominoes. The switch is often a phosphate group taken from ATP.') },
              { svg: figAmp, alt: q('Một tín hiệu, hai protein, mười lăm, rồi rất nhiều.', 'One signal, two proteins, fifteen, then a great many.'), text: q('Mỗi protein bật được nhiều protein sau nó, nên tin càng đi càng to. Đó là **khuếch đại**.', 'Each protein can switch on many after it, so the message gets louder as it goes. That is **amplification**.') },
              { svg: figAct, alt: q('Một nhánh bật gene trong nhân, một nhánh bật enzyme cắt đường.', 'One branch turns on a gene, another an enzyme that cuts sugar.'), text: q('**Đáp ứng**: tế bào bật một gene, hoặc bật ngay enzyme có sẵn. Bật enzyme thì nhanh, bật gene thì lâu hơn.', '**Response**: the cell turns on a gene, or an enzyme it already has. Enzymes are quick; genes take longer.') }
            ]
          },
          { type: 'check', question: mc('b10sg-c2', 'explain',
            q('Thức lâu, não tích chất adenosine. Chất này vào thụ thể thì ta buồn ngủ. Caffeine có hình giống adenosine nhưng không làm thụ thể đổi dáng. Vì sao uống cà phê thì tỉnh?', 'The longer you are awake, the more adenosine builds up in your brain. It fits a receptor and makes you sleepy. Caffeine looks like it but does not change the receptor’s shape. Why does coffee keep you awake?'),
            [
              [q('Vì caffeine cho não rất nhiều năng lượng', 'Because caffeine gives the brain lots of energy'), q('Cà phê đen không đường có bao nhiêu năng lượng?', 'How much energy is in black coffee?')],
              [q('Vì caffeine phá huỷ hết adenosine', 'Because caffeine destroys all the adenosine'), q('Hết cà phê thì cơn buồn ngủ có ập lại không?', 'Does the sleepiness rush back when coffee wears off?')],
              [q('Vì caffeine giành ghế mà không báo tin', 'Because caffeine takes the seat silently'), q('Adenosine vẫn đầy, nhưng hết ghế.', 'There is still plenty of adenosine, but no free seat.'), true],
              [q('Vì cà phê đắng nên ta giật mình', 'Because coffee is so bitter that it startles us'), q('Viên caffeine nuốt không thấy đắng có làm tỉnh không?', 'Does a tasteless caffeine pill keep you awake?')]
            ],
            q('Caffeine mất chừng 5 giờ mới tan đi một nửa. Uống chiều muộn thì tối khó ngủ.', 'It takes about 5 hours for half the caffeine to go. Late-afternoon coffee can ruin your night.'),
            { svg: figC2, alt: q('Cốc cà phê; thụ thể bị nắp xám bịt, tín hiệu tròn ở ngoài.', 'A cup of coffee; a capped receptor with the round signal outside.') }) },
          {
            type: 'chain',
            title: q('Tắt tin và sửa tin', 'Switching off and stepping in'),
            items: [
              { svg: figOff, alt: q('Gỡ nhóm phosphate thì protein tắt.', 'Take the phosphate off and the protein stops.'), text: q('Tin phải **tắt** được. Tín hiệu bị dọn đi, phosphate bị gỡ ra. Nhờ vậy tế bào sẵn sàng nghe tin mới.', 'A message must be able to **stop**. The signal is cleared and phosphates come off, so the cell can hear the next one.') },
              { svg: figDrug, alt: q('Một thuốc giả làm tín hiệu, một thuốc bịt thụ thể.', 'One drug copies the signal; another caps the receptor.'), text: q('Nhiều loại thuốc làm một trong hai việc: **giả** làm tín hiệu, hoặc **bịt** thụ thể lại.', 'Many medicines do one of two things: they **copy** the signal or they **block** its receptor.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Ma tuý cũng giả tín hiệu trong não. Não bù lại bằng cách bớt thụ thể, nên người nghiện càng dùng càng thiếu.', 'Illegal drugs also fake signals in the brain. The brain cuts its receptors to make up, so users need more and more.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba khâu: nhận, chuyển, làm.', 'Three stages: get, pass, do.') },
        keyPoints: [
          { svg: figBind, alt: q('Tín hiệu khớp thụ thể.', 'Signal fits receptor.'), text: q('Có thụ thể khớp mới nghe được tin.', 'Only a matching receptor hears the message.') },
          { svg: figAmp, alt: q('Khuếch đại.', 'Amplification.'), text: q('Tin càng chuyển càng to.', 'The message grows as it is passed on.') },
          { svg: figAct, alt: q('Bật gene hay enzyme.', 'Turns on a gene or enzyme.'), text: q('Đáp ứng tuỳ máy móc trong tế bào.', 'The response depends on the cell’s own tools.') }
        ],
        links: [
          { lesson: 'b10-membrane', note: q('Chất nào qua được màng thì thụ thể có thể nằm bên trong.', 'If a signal can cross the membrane, its receptor may sit inside.') },
          { lesson: 'b10-enzyme', note: q('Nhiều đáp ứng là bật hay tắt một enzyme.', 'Many responses switch an enzyme on or off.') },
          { lesson: 'b8-hormones', note: q('Lớp 8 con biết hormone đi khắp cơ thể; nay biết tế bào nghe nó ra sao.', 'In grade 8 you met hormones; now you know how a cell hears them.') }
        ]
      },
      practice: {
        questions: [
          mc('b10sg-p1', 'find-error',
            q('Minh nói: “Muốn ra lệnh cho tế bào thì chất ấy phải chui được vào trong.” Minh sai ở đâu?', 'Minh says: “To give a cell an order, a substance has to get inside it.” What is wrong?'),
            [
              [q('Không chất nào vào được trong tế bào', 'Nothing can get into a cell'), q('Glucose và oxygen vào tế bào bằng cách nào?', 'How do glucose and oxygen get in?')],
              [q('Tế bào không nhận lệnh từ bên ngoài', 'Cells take no orders from outside'), q('Vậy tiêm insulin để làm gì?', 'Then why inject insulin?')],
              [q('Chỉ não mới có quyền ra lệnh cho tế bào khác', 'Just the brain may give orders to other cells'), q('Tuyến tuỵ có gửi tín hiệu không?', 'Does the pancreas send signals?')],
              [q('Chạm vào mặt ngoài thôi cũng đủ báo tin', 'A touch on the outside is enough'), q('Thụ thể xuyên qua màng, đổi dáng ngoài thì trong cũng đổi.', 'A receptor spans the membrane: change outside, change inside.'), true]
            ],
            q('Giống bấm chuông cửa: ngón tay ở ngoài, tiếng kêu ở trong nhà.', 'Like a doorbell: your finger is outside, the ring is inside the house.'),
            { svg: figP1, alt: q('Một tín hiệu ở ngoài, một tín hiệu trong tế bào.', 'One signal outside a cell, one inside.') }),
          mc('b10sg-p2', 'what-if',
            q('Một thụ thể có việc báo “hãy chia đôi”. Đột biến làm nó luôn giữ dáng như đang có tín hiệu, dù chỗ ấy trống. Tế bào sẽ thế nào?', 'One receptor has the job of saying “divide”. A mutation locks it in the shape it has when a signal is there, though the slot is empty. What will the cell do?'),
            [
              [q('Không bao giờ chia nữa', 'It never divides again'), q('Dáng ấy có nghĩa là “chia” hay “dừng”?', 'Does that shape mean “divide” or “stop”?')],
              [q('Đợi tới khi có tín hiệu thật rồi mới chia', 'It waits for a real signal before it divides'), q('Bên trong có phân biệt được tin thật với tin giả không?', 'Can the inside tell a real message from a false one?')],
              [q('Chia hoài dù không ai gửi tin', 'It divides on and on though nobody asked'), q('Đây là một con đường dẫn tới ung thư.', 'This is one road to cancer.'), true],
              [q('Thụ thể tự rơi khỏi màng', 'The receptor drops off the membrane'), q('Đột biến đổi dáng hay đổi chỗ của nó?', 'Did the mutation change its shape or its place?')]
            ],
            q('Một số thuốc ung thư mới được thiết kế để khoá đúng thụ thể hỏng ấy, ít hại tế bào lành.', 'Some new cancer drugs are designed to lock exactly that faulty receptor and spare healthy cells.'),
            { svg: figP2, alt: q('Thụ thể trống mà vẫn sáng, tin vẫn chạy vào trong.', 'An empty receptor is lit and the message still runs inside.') }),
          mc('b10sg-p3', 'explain',
            q('Trong bụng một loài mực có vi khuẩn phát sáng. Con nào cũng thả ra cùng một chất. Thưa thì tối om, đông thì cả đám sáng cùng lúc. Vì sao?', 'Glowing bacteria live inside a kind of squid. Each one lets out the same substance. When few they are dark; when crowded they all light up at once. Why?'),
            [
              [q('Vì đông thì ấm hơn nên phát sáng', 'Because a crowd is warmer and so it glows'), q('Nước ấm không có vi khuẩn đông có sáng không?', 'Would warm water make a few of them glow?')],
              [q('Vì chất ấy đủ đặc để thụ thể nhận ra', 'Because it is then thick enough to notice'), q('Chúng đếm nhau bằng cách “ngửi” chất chung.', 'They count each other by “smelling” the shared substance.'), true],
              [q('Vì một con làm chỉ huy ra lệnh cho cả đám', 'Because one of them commands the whole crowd'), q('Đề bài có nói con nào khác con nào không?', 'Does the question say any of them is different?')],
              [q('Vì con mực bật công tắc đèn', 'Because the squid turns on a switch'), q('Nuôi riêng trong bình, chúng vẫn sáng khi đông.', 'Grown alone in a flask they still glow when crowded.')]
            ],
            q('Vi khuẩn gây bệnh cũng đợi đủ đông mới tấn công. Người ta đang tìm thuốc làm chúng “điếc”.', 'Some disease germs also wait for a crowd before attacking. People are looking for drugs to make them “deaf”.'),
            { svg: figP3, alt: q('Vài vi khuẩn tối; nhiều vi khuẩn sáng.', 'A few dark bacteria; many glowing ones.') }),
          {
            id: 'b10sg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một phân tử tín hiệu bật 20 protein. Mỗi protein bật 50 enzyme. Mỗi enzyme cắt ra 100 glucose. Tất cả được bao nhiêu glucose?', 'A signal molecule turns on 20 proteins. Each protein turns on 50 enzymes. Each enzyme cuts free 100 glucose. How many glucose in all?'),
            figure: { svg: figP4, alt: q('Nhân 20, nhân 50, nhân 100.', 'Times 20, times 50, times 100.') },
            answer: 100000, tolerance: 0, unit: q('glucose', 'glucose'),
            commonErrors: [
              { value: 170, feedback: q('Con đã cộng. Mỗi protein bật riêng một nhóm enzyme, nên phải nhân.', 'You added. Each protein turns on its own group of enzymes, so multiply.') },
              { value: 1000, feedback: q('Đó là số enzyme. Còn một chặng nữa.', 'That is the number of enzymes. There is one more stage.') }
            ],
            wrongFeedback: q('Tính số enzyme trước, rồi mới tới glucose.', 'Work out the enzymes first, then the glucose.'),
            hint: q('20 × 50 = 1000 enzyme.', '20 × 50 = 1000 enzymes.'),
            explain: q('20 × 50 × 100 = 100000. Vì vậy chỉ một chút hormone cũng đủ lay động cả cơ thể.', '20 × 50 × 100 = 100000. That is why a trace of hormone can stir the whole body.')
          },
          {
            id: 'b10sg-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình kể chuyện trong một tế bào gan khi con giật mình. Xếp theo thứ tự xảy ra.', 'Four pictures tell what happens in a liver cell when you get a fright. Put them in order.'),
            figure: { svg: figP5, alt: q('A: các glucose rời nhau. B: tín hiệu chạm màng. C: ba protein cạnh nhau. D: kéo cắt chuỗi glucose.', 'A: loose glucose. B: a signal at the membrane. C: three proteins in a row. D: scissors cutting a glucose chain.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình C', 'Picture C') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') }
            ],
            wrongFeedback: q('Việc cắt đường chỉ xảy ra khi tin đã chạy vào trong.', 'Sugar is cut just after the message has run inside.'),
            hint: q('Ngoài màng trước, đường rời ra sau cùng.', 'Outside the membrane first, loose sugar last.'),
            explain: q('Cả bốn bước xong trong chưa đầy một phút, vì enzyme đã có sẵn, không cần bật gene.', 'All four take less than a minute, as the enzymes are ready and no gene is needed.')
          },
          mc('b10sg-p6', 'compute',
            q('Hết hoảng sợ, cơ thể dọn adrenaline. Cứ 6 phút thì lượng trong máu còn một nửa. Lúc đầu có 80 đơn vị. Sau 18 phút còn bao nhiêu?', 'The scare is over and the body clears adrenaline. Every 6 minutes the amount in the blood halves. It starts at 80 units. How much is left after 18 minutes?'),
            [
              [q('10 đơn vị', '10 units'), q('80, 40, 20, 10: ba lần giảm nửa.', '80, 40, 20, 10: three halvings.'), true],
              [q('40 đơn vị', '40 units'), q('Đó mới là một lần 6 phút.', 'That is after just one 6 minutes.')],
              [q('62 đơn vị', '62 units'), q('Con lấy 80 trừ 18. Phút có trừ được cho đơn vị không?', 'You took 18 from 80. Can you take minutes from units?')],
              [q('0 đơn vị', '0 units'), q('Giảm một nửa mãi thì có về đúng số không được không?', 'Does halving again and again ever reach nothing?')]
            ],
            q('Vì vậy hết sợ rồi mà tay vẫn run thêm một lúc. Thở chậm và ngồi xuống sẽ dễ chịu hơn.', 'That is why your hands go on shaking for a while. Sitting down and breathing slowly helps.'),
            { svg: figP6, alt: q('Cột 80 đơn vị, sau 18 phút chưa biết.', 'A bar of 80 units; unknown after 18 minutes.') })
        ]
      },
      apply: {
        intro: q('Viên thuốc dị ứng, đèn cầu thang, bình phun thuốc sâu: ở đâu cũng có chuyện nhận tin và tắt tin.', 'An allergy pill, a stairway lamp, a pesticide sprayer: each is about getting a message and switching it off.'),
        questions: [
          mc('b10sg-a1', 'real-world',
            q('Phấn hoa làm cơ thể thả histamine, gây ngứa và sổ mũi. Bác sĩ dặn người dị ứng uống thuốc trước khi ra đồng, đừng đợi sổ mũi mới uống. Vì sao?', 'Pollen makes the body let out histamine, which causes itching and a runny nose. A doctor tells an allergy patient to take the pill before going to the fields, not after sneezing starts. Why?'),
            [
              [q('Để thuốc ngồi vào thụ thể trước histamine', 'So the pill takes the receptors before histamine'), q('Ghế đã có người thì histamine tới cũng không báo tin được.', 'With the seats taken, histamine can say nothing.'), true],
              [q('Để thuốc diệt hết phấn hoa trên đồng', 'So the pill can kill all the pollen in the fields'), q('Thuốc ở trong bụng con hay ở ngoài đồng?', 'Is the pill in your body or in the field?')],
              [q('Để thuốc tiêu hết trước khi ngứa', 'So the pill is used up before the itch'), q('Thuốc hết rồi thì còn tác dụng không?', 'Does a used-up pill still work?')],
              [q('Vì thuốc chỉ có tác dụng vào buổi sáng', 'Because the pill works just in the morning'), q('Thụ thể có biết xem đồng hồ không?', 'Can receptors read a clock?')]
            ],
            q('Có loại thuốc dị ứng cũ gây buồn ngủ, vì nó bịt cả thụ thể histamine trong não. Đọc tờ hướng dẫn trước khi dùng.', 'Some older allergy pills make you sleepy, as they block histamine receptors in the brain too. Read the leaflet first.'),
            { svg: figA1, alt: q('Phấn hoa; tế bào có thụ thể tròn, tín hiệu tròn đang tới.', 'Pollen; a cell with a round receptor and round signals coming.') }),
          mc('b10sg-a2', 'connect',
            q('Đèn cầu thang tự sáng khi có người đi qua: mắt thần, mạch điện, bóng đèn. Vì sao nói nó giống tế bào nhận tin?', 'A stairway lamp lights up when someone walks by: a sensor, a circuit and a bulb. Why is it like a cell getting a message?'),
            [
              [q('Vì cả hai đều dùng điện nhà', 'Because both use mains electricity'), q('Tế bào có cắm vào ổ điện không?', 'Is a cell plugged into a socket?')],
              [q('Vì cả hai đều phát sáng', 'Because both glow'), q('Tế bào gan nghe tin thì phát sáng hay thả đường?', 'Does a liver cell glow or free sugar?')],
              [q('Vì cả hai đều phải có người bấm nút mới chạy', 'Because both need a person to press a button'), q('Đèn này có nút bấm không?', 'Does this lamp have a button?')],
              [q('Vì có ba phần: nhận, chuyển, làm việc', 'Because it senses, passes on and acts'), q('Thay bóng bằng chuông thì cùng một tin, việc khác.', 'Swap the bulb for a bell: same message, new job.'), true]
            ],
            q('Kĩ sư cũng gắn bộ phận tự tắt sau vài chục giây, đúng như tế bào phải tắt tin.', 'Engineers also add a timer that turns it off, just as a cell must end its message.'),
            { svg: figA2, alt: q('Mắt thần, mạch điện, bóng đèn nối nhau.', 'A sensor, a circuit and a lamp in a line.') }),
          {
            id: 'b10sg-a3', type: 'open', kind: 'explain',
            prompt: q('Dây thần kinh thả một chất bảo cơ co lại, rồi một enzyme dọn chất ấy đi. Một số thuốc trừ sâu làm hỏng enzyme này. Con giải thích vì sao người phun thuốc không mang đồ bảo hộ có thể bị co giật.', 'A nerve lets out a substance that tells a muscle to tighten; then an enzyme clears it away. Some pesticides ruin this enzyme. Explain why a person spraying without protection may have convulsions.'),
            figure: { svg: figA3, alt: q('Dây thần kinh thả chất tới cơ; enzyme dọn bị gạch chéo.', 'A nerve sends a substance to a muscle; the cleaning enzyme is crossed out.') },
            points: [
              q('Thuốc vào qua da và đường thở, làm hỏng enzyme dọn.', 'The spray gets in through skin and lungs and ruins the enzyme.'),
              q('Tín hiệu không được dọn, thụ thể cứ bị bật.', 'The signal is not cleared, so receptors stay switched on.'),
              q('Cơ co mãi không giãn ra được, kể cả cơ thở.', 'Muscles stay tight and cannot relax, even those for breathing.')
            ],
            model: q('Thuốc ngấm qua da, mũi, miệng rồi làm hỏng enzyme dọn tín hiệu. Tín hiệu bảo cơ co nằm lại, thụ thể bị bật mãi. Cơ co liên tục, không giãn được nên người co giật, khó thở. Vì vậy phải mang găng, khẩu trang; ai bị ngộ độc thì gọi 115 ngay.', 'The spray soaks in through skin, nose and mouth and ruins the clearing enzyme. The “tighten” signal stays and the receptors remain on. Muscles keep tightening and cannot relax, so the person has convulsions and struggles to breathe. Wear gloves and a mask; for poisoning, call 115 at once.'),
            explain: q('Con sâu cũng chết theo cách ấy. Thuốc hại sâu được là vì sâu và người dùng chung một kiểu tín hiệu.', 'The insects die in the same way. The poison works on them because insects and people share this kind of signal.')
          }
        ],
        mission: q('Chơi trò truyền tin với cả nhà: một người gõ vai người kế, mỗi người được gõ phải gõ tiếp hai người khác. Mấy lượt thì cả nhà biết tin? Thử thêm luật “ai giơ tay thì dừng”: vì sao cần luật ấy?', 'Play the message game at home: one person taps a shoulder, and everyone tapped must tap two more. How many rounds until all know? Add the rule “a raised hand means stop”. Why is that rule needed?')
      },
      review: {
        cards: [
          { id: 'b10sg-r1', front: q('Ba giai đoạn của truyền tin tế bào là gì?', 'What are the three stages of cell signalling?'), back: q('Tiếp nhận, truyền tin, đáp ứng.', 'Reception, transduction, response.') },
          { id: 'b10sg-r2', front: q('Vì sao hormone chỉ tác động tới vài loại tế bào?', 'Why does a hormone act on just some cells?'), back: q('Chỉ tế bào có thụ thể khớp mới nhận được tin.', 'Just cells with a matching receptor get the message.') },
          { id: 'b10sg-r3', front: q('Thụ thể của hormone steroid nằm ở đâu?', 'Where is the receptor for a steroid hormone?'), back: q('Bên trong tế bào, vì steroid đi qua được màng.', 'Inside the cell, as steroids can cross the membrane.') },
          { id: 'b10sg-r4', front: q('Khuếch đại tín hiệu nghĩa là gì?', 'What does amplification mean?'), back: q('Mỗi khâu bật nhiều phân tử ở khâu sau.', 'Each stage switches on many molecules in the next.') },
          { id: 'b10sg-r5', front: q('Vì sao tín hiệu phải tắt được?', 'Why must a signal be switched off?'), back: q('Để tế bào không làm mãi và nghe được tin mới.', 'So the cell does not go on for ever and can hear new messages.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

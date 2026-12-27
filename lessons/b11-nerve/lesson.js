/* Lesson: b11-nerve — Cảm ứng ở động vật (Sinh học 11, Chương 2, Bài 17). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-nerve/pulse-lab'].model, D = M.draw;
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
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function fish(x, y) { return '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 6) + ',' + (y - 38) + ' ' + (x + 30) + ',' + y + ' L' + (x + 50) + ',' + (y - 18) + ' V' + (y + 18) + ' L' + (x + 30) + ',' + y + ' Q' + (x - 6) + ',' + (y + 38) + ' ' + (x - 44) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 28, y - 4, 4, '#fff') + path('M' + (x - 12) + ',' + (y - 13) + ' Q' + (x - 4) + ',' + y + ' ' + (x - 12) + ',' + (y + 13), '#dc2626', 4); }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + y + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + (x + 40) + ',' + (y - 8), '#f472b6', 14); }
  function lungs(x, y) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * 23) + '" cy="' + (y + 10) + '" rx="18" ry="32" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + path('M' + x + ',' + (y - 44) + ' V' + (y - 14) + ' M' + x + ',' + (y - 14) + ' L' + (x - 17) + ',' + y + ' M' + x + ',' + (y - 14) + ' L' + (x + 17) + ',' + y, INK, 5); }
  function sacs(x, y) { return [[0, -16], [-15, -2], [15, -2], [-8, 15], [9, 15]].map(function (p) { return dot(x + p[0], y + p[1], 12, '#fda4af'); }).join(''); }
  function insect(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="48" ry="22" fill="#bef264" stroke="' + INK + '" stroke-width="3"/>' + [-26, 0, 26].map(function (d) { return dot(x + d, y + 14, 4, INK) + path('M' + (x + d) + ',' + (y + 12) + ' V' + (y - 10), '#0369a1', 4); }).join(''); }

  function germ(x, y, r) { var k = r * 1.6, d = k * 0.7; return path('M' + (x - k) + ',' + y + ' H' + (x + k) + ' M' + x + ',' + (y - k) + ' V' + (y + k) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), '#7c3aed', 4) + dot(x, y, r, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 18) + ' V' + y + ' L' + (x - 12) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 12) + ',' + (y - 13), '#0369a1', 6); }
  function needle(x, y) { return tile(x, y - 11, 60, 22, '#bae6fd') + path('M' + (x + 60) + ',' + y + ' H' + (x + 92), INK, 4) + path('M' + (x - 18) + ',' + y + ' H' + x + ' M' + (x - 18) + ',' + (y - 12) + ' V' + (y + 12), INK, 5); }

  function kidney(x, y, k) { return '<path d="M' + (x - 7 * k) + ',' + (y - 34) + ' C' + (x + 27 * k) + ',' + (y - 42) + ' ' + (x + 27 * k) + ',' + (y + 42) + ' ' + (x - 7 * k) + ',' + (y + 34) + ' C' + (x - 19 * k) + ',' + (y + 22) + ' ' + x + ',' + (y + 14) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 14) + ' ' + (x - 19 * k) + ',' + (y - 22) + ' ' + (x - 7 * k) + ',' + (y - 34) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return path('M' + (x - 22) + ',' + (y - 32) + ' L' + (x - 15) + ',' + (y + 32) + ' H' + (x + 15) + ' L' + (x + 22) + ',' + (y - 32), INK, 4) + '<path d="M' + (x - 17) + ',' + (y - 6) + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 28) + ' H' + (x - 13) + ' Z" fill="' + c + '"/>'; }

  function brain(x, y) { return '<path d="M' + (x - 34) + ',' + (y + 14) + ' Q' + (x - 44) + ',' + (y - 22) + ' ' + (x - 8) + ',' + (y - 28) + ' Q' + (x + 36) + ',' + (y - 30) + ' ' + (x + 36) + ',' + (y + 4) + ' Q' + (x + 30) + ',' + (y + 26) + ' ' + (x - 4) + ',' + (y + 22) + ' Q' + (x - 24) + ',' + (y + 30) + ' ' + (x - 34) + ',' + (y + 14) + ' Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 18) + ',' + (y - 8) + ' Q' + (x - 4) + ',' + (y - 18) + ' ' + (x + 4) + ',' + (y - 4) + ' Q' + (x + 14) + ',' + (y + 8) + ' ' + (x + 24) + ',' + (y - 6), '#be185d', 4); }
  function pot(x, y) { return '<rect x="' + (x - 34) + '" y="' + (y - 14) + '" width="68" height="40" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 14) + ',' + (y - 24) + ' Q' + (x - 20) + ',' + (y - 34) + ' ' + (x - 14) + ',' + (y - 42) + ' M' + (x + 14) + ',' + (y - 24) + ' Q' + (x + 8) + ',' + (y - 34) + ' ' + (x + 14) + ',' + (y - 42), RED, 4); }
  function nerve(x, y, n) { var s = path('M' + (x - 24) + ',' + (y - 22) + ' L' + x + ',' + y + ' M' + (x - 30) + ',' + y + ' H' + x + ' M' + (x - 24) + ',' + (y + 22) + ' L' + x + ',' + y, '#0369a1', 5) + path('M' + x + ',' + y + ' H' + (x + 34 * n + 14), '#0369a1', 5) + dot(x, y, 14, '#7dd3fc'), i; for (i = 0; i < n; i += 1) s += '<rect x="' + (x + 20 + 34 * i) + '" y="' + (y - 9) + '" width="26" height="18" rx="7" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>'; return s; }

  var figHook = card(pot(60, 74) + dot(132, 60, 12, '#fcd9b6') + go(154, 60, 204, 60, INK) + brain(262, 62) + big(352, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figNets = card(path('M56,62 L30,34 M56,62 L84,34 M56,62 L30,92 M56,62 L84,92 M30,34 H84 M30,92 H84', '#0369a1', 5) + dots([[56, 62], [30, 34], [84, 34], [30, 92], [84, 92]], '#7dd3fc') + sep(122) + path('M148,62 H236', '#0369a1', 5) + dots([[152, 62], [178, 62], [204, 62], [232, 62]], '#7dd3fc') + sep(262) + brain(326, 44) + path('M326,72 V114', '#0369a1', 9), 124);
  var figNeuron = card(nerve(56, 62, 6) + path('M274,62 H300 M300,62 L322,40 M300,62 L326,62 M300,62 L322,84', '#0369a1', 5) + dots([[334, 34], [342, 62], [334, 90]], '#fde047'), 124);

  /* learning part 2 */
  var figPulse = card(path('M24,96 H376', '#94a3b8', 3) + path('M24,72 H376', '#d97706', 3) + path('M30,96 H120 L156,16 L190,108 L212,96 H370', RED, 6), 124);
  var figJump = card(nerve(50, 62, 8) + path('M56,34 Q73,14 88,34 M90,34 Q107,14 122,34 M124,34 Q141,14 156,34 M158,34 Q175,14 190,34', RED, 4) + go(330, 62, 376, 62, RED), 124);
  var figGap = card('<path d="M20,62 H90 Q110,24 140,20 V104 Q110,100 90,62 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + dots([[118, 50], [118, 76], [166, 42], [178, 64], [166, 88]], '#fde047') + path('M210,20 V104', '#0369a1', 14) + go(230, 62, 284, 62, RED) + nerve(326, 62, 0), 124);

  /* learning part 3 */
  var figArc = card(pot(46, 72) + go(92, 50, 150, 50, BLUE) + '<ellipse cx="190" cy="62" rx="26" ry="36" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M174,50 H190 V74 H174', '#0369a1', 5) + go(230, 62, 288, 62, RED) + '<ellipse cx="332" cy="62" rx="36" ry="20" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>', 126);
  var figTrain = card(brain(60, 62) + go(110, 62, 146, 62, INK) + path('M166,86 Q196,40 228,62', GREEN, 3) + sep(248) + path('M270,86 Q304,40 366,62', GREEN, 14), 124);
  var figSense = card('<path d="M20,62 Q58,24 96,62 Q58,100 20,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(58, 62, 14, '#0369a1') + go(110, 62, 158, 62, INK) + path('M174,62 H186 L194,40 L204,86 L212,62 H232', RED, 5) + go(246, 62, 284, 62, INK) + brain(334, 62), 124);

  /* questions */
  var figC1 = card(path('M24,62 H190', '#0369a1', 6) + dots([[110, 62]], RED) + path('M118,14 L102,34 H118 L108,52', '#f59e0b', 5) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(nerve(44, 40, 3) + path('M58,94 H168', '#0369a1', 5) + dot(44, 94, 14, '#7dd3fc') + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(path('M20,96 H110 M20,96 L44,96 L56,60 L68,96', '#16a34a', 6) + sep(134) + path('M156,96 H180 L192,24 L204,96 H236', RED, 6) + big(330, 84, '?', RED, 54), 126);
  var figP2 = card(dot(40, 62, 14, '#fcd9b6') + path('M58,62 H96 M136,62 H176', '#0369a1', 7) + path('M106,44 L126,80 M126,44 L106,80', RED, 6) + brain(222, 62) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<ellipse cx="60" cy="62" rx="22" ry="34" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + sep(104) + brain(158, 62) + big(330, 84, '?', RED, 54), 126);
  var figP4 = card(path('M24,62 H120', '#0369a1', 7) + big(78, 40, '1 m', INK, 27) + big(206, 73, '50 m/s', INK, 27) + big(340, 84, '?', RED, 54), 126);
  var figP5 = card('<ellipse cx="66" cy="62" rx="36" ry="20" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + path('M160,100 H232', INK, 5) + '<path d="M180,98 L196,26 L212,98 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + sep(262) + '<ellipse cx="330" cy="62" rx="26" ry="38" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>', 126);
  var figP6 = card(big(64, 73, '−70', BLUE, 30) + go(108, 62, 156, 62, INK) + big(208, 73, '+30', RED, 30) + big(330, 84, '?', RED, 54), 126);
  var figA1 = card('<ellipse cx="60" cy="62" rx="40" ry="15" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M44,54 Q60,40 76,54', '#ef4444', 4) + path('M150,96 L190,28 L230,96 Z', INK, 5) + path('M190,52 V72 M190,82 V85', RED, 6) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(22, 44, 38, 36, '#bae6fd') + tile(68, 44, 38, 36, '#bbf7d0') + tile(114, 44, 38, 36, '#fecaca') + tile(160, 44, 38, 36, '#fde68a') + go(30, 26, 190, 26, RED) + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(tile(40, 22, 48, 82, '#334155') + tile(46, 32, 36, 58, '#7dd3fc') + brain(154, 62) + big(244, 73, '1 h', INK, 28) + big(340, 84, '?', RED, 54), 126);
  var figSummary = card(nerve(46, 62, 2) + sep(146) + path('M162,84 H180 L194,28 L208,94 L218,84 H234', RED, 5) + sep(252) + brain(318, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-nerve',
    version: 1,
    minutes: 45,
    summary: q('Tay con rụt khỏi nồi nóng trước khi con kịp thấy đau. Tin nhắn trong người chạy bằng ion, nhảy qua khe hở bằng hoá chất, và có khi khỏi cần hỏi não.', 'Your hand leaves a hot pot before you feel pain. Messages in your body run on ions, cross gaps by chemicals, and sometimes skip asking the brain.'),
    terms: [q('nơron', 'neuron'), q('điện thế hoạt động', 'action potential'), q('synapse', 'synapse'), q('cung phản xạ', 'reflex arc')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 17: Cảm ứng ở động vật', 'Grade 11 biology: how animals respond (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CrkMs1tsXU4' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Điện thế hoạt động (tiếng Anh)', 'Action potential'), url: 'https://www.youtube.com/watch?v=-uty1gne6zs' }
    ],
    steps: {
      hook: {
        scenario: q('Con chạm phải nồi canh đang sôi. Tay giật ra. Chừng nửa giây sau con mới thấy đau.', 'You touch a pot of boiling soup. Your hand jerks away. About half a second later you feel the pain.'),
        prompt: q('Ai ra lệnh rụt tay?', 'Who ordered the hand away?'),
        figure: { svg: figHook, alt: q('Nồi nóng, ngón tay, bộ não và dấu hỏi.', 'A hot pot, a finger, a brain and a question mark.') },
        options: [
          { text: q('Não, vì não điều khiển tất cả', 'The brain, as it runs everything') },
          { text: q('Chính các cơ ở bàn tay', 'The muscles in the hand itself') },
          { text: q('Tuỷ sống, trước khi não biết', 'The spinal cord, before the brain knew') }
        ],
        answer: 2,
        reveal: q('Tin nóng chạy từ da vào tuỷ sống. Tại đó nó được chuyển ngay sang dây ra cơ, tay rụt lại. Một bản tin khác vẫn đi lên não, tới sau, nên con thấy đau khi tay đã an toàn.', 'News of heat runs from skin to spinal cord. There it is passed straight to a nerve leading to muscle, and the hand jerks back. A copy still travels up to the brain and arrives later, so pain comes when the hand is safe.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-nerve/pulse-lab',
        tasks: [
          { id: 'b11nv-t1', auto: true, text: q('Mở Đường nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which path. Get 4 cases right on the first guess.') },
          { id: 'b11nv-t2', auto: true, text: q('Mở Có phát xung không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it fire? Get 4 cases right on the first guess.') },
          { id: 'b11nv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: đau nhiều và đau ít khác nhau ở xung như thế nào?', 'Answer for yourself, then tick: how do pulses differ between a lot of pain and a little?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mạng dây trong người', 'The wiring inside'),
            items: [
              { svg: figNets, alt: q('Lưới, chuỗi hạch, não với tuỷ sống.', 'A net, a chain of knots, a brain with a cord.'), text: q('Thuỷ tức có **lưới** thần kinh, chạm một chỗ co cả người. Côn trùng có **chuỗi hạch**. Người có não, tuỷ sống dạng **ống**.', 'Hydras have a nerve **net**: touch one spot and all contracts. Insects have a **chain of ganglia**. Vertebrates have a **tube**: brain and cord.') },
              { svg: figNeuron, alt: q('Tế bào thần kinh có tua ngắn, sợi dài bọc myelin.', 'A nerve cell with short branches and a long wrapped fibre.'), text: q('**Nơron** nhận tin ở các tua ngắn, đẩy tin dọc sợi trục dài. Nhiều sợi trục được bọc **myelin** từng đoạn.', 'A **neuron** takes in news at short branches and sends it along its long axon. Many axons are wrapped in pieces of **myelin**.') }
            ]
          },
          { type: 'check', question: mc('b11nv-c1', 'predict',
            q('Người ta kích điện vào giữa một sợi trục tách rời đặt trên bàn thí nghiệm. Xung sẽ chạy thế nào?', 'On a lab bench, a single separate axon is given a shock at its middle. Which way does the pulse run?'),
            [
              [q('Chỉ chạy về phía thân tế bào', 'Towards the cell body and nowhere else'), q('Màng ở hai bên chỗ kích có khác nhau không?', 'Is the membrane different on the two sides?')],
              [q('Chạy ra cả hai phía', 'Out both ways at once'), q('Trong cơ thể, synapse mới là chỗ bắt đi một chiều.', 'In the body it is the synapse that makes it one-way.'), true],
              [q('Đứng yên tại chỗ kích', 'It stays where it began'), q('Màng bên cạnh có bị kích theo không?', 'Is the neighbouring membrane set off too?')],
              [q('Bay qua không khí tới sợi kế bên', 'Through the air to the next fibre'), q('Xung là ion qua màng hay là tia lửa?', 'Is a pulse ions crossing a membrane, or a spark?')]
            ],
            q('Trong người, xung bắt đầu ở một đầu, và đoạn vừa phát phải nghỉ một chút nên không dội lại được.', 'In a body pulses begin at one end, and a stretch that has just fired must rest briefly, so they cannot bounce back.'),
            { svg: figC1, alt: q('Tia điện đánh vào giữa sợi trục.', 'A shock hits the middle of an axon.') }) },
          {
            type: 'chain',
            title: q('Xung thần kinh', 'The nerve pulse'),
            items: [
              { svg: figPulse, alt: q('Đường điện thế vọt qua ngưỡng rồi tụt về.', 'A voltage line shoots past the threshold and falls back.'), text: q('Lúc nghỉ, trong màng âm hơn ngoài khoảng 70 mV. Tới **ngưỡng** thì cửa Na⁺ mở, điện thế đảo dấu, rồi K⁺ kéo về.', 'At rest the inside is about 70 mV more negative. At **threshold** Na⁺ gates open, voltage flips, then K⁺ restores it.') },
              { svg: figJump, alt: q('Xung nhảy từng khe giữa các đoạn bọc.', 'The pulse jumps from gap to gap between wraps.'), text: q('Sợi có myelin: xung **nhảy cóc** qua từng eo hở, nhanh tới khoảng 100 mét mỗi giây. Sợi trần thì chậm hơn nhiều.', 'In wrapped fibres the pulse **jumps** from gap to gap, up to about 100 metres a second. Bare fibres are far slower.') },
              { svg: figGap, alt: q('Đầu sợi thả hạt hoá chất qua khe tới tế bào sau.', 'A nerve ending releases chemicals across a gap.'), text: q('Hết sợi là khe **synapse**. Xung làm đầu sợi thả **chất truyền tin**; chất ấy bám tế bào sau và khởi động xung mới.', 'At the end lies a gap, the **synapse**. The pulse releases a **transmitter**, which binds the next cell and starts a new pulse.') }
            ]
          },
          { type: 'check', question: mc('b11nv-c2', 'explain',
            q('Bệnh đa xơ cứng làm tróc lớp bọc myelin. Người bệnh yếu chân, nhìn mờ, dù cơ và mắt vẫn tốt. Vì sao?', 'Multiple sclerosis strips off myelin. Patients have weak legs and blurred sight, though muscles and eyes are fine. Why?'),
            [
              [q('Máu không tới nuôi được chân và mắt', 'Blood cannot reach the legs and eyes'), q('Myelin bọc mạch máu hay bọc sợi trục?', 'Does myelin wrap vessels or axons?')],
              [q('Myelin là thức ăn của cơ và mắt', 'Myelin is food for muscle and eyes'), q('Cơ lấy năng lượng từ chất nào?', 'What does muscle use for energy?')],
              [q('Xung đi chậm hẳn hoặc tắt giữa đường', 'Pulses crawl or die out on the way'), q('Mất lớp bọc thì không nhảy cóc được.', 'With no wrap there is no jumping.'), true],
              [q('Các nơron mọc quá nhiều chen nhau', 'Too many neurons grow and crowd'), q('Bệnh này làm mất đi hay thêm vào?', 'Does this illness take away or add?')]
            ],
            q('Đây là bệnh tự miễn: hệ miễn dịch đánh nhầm myelin của chính mình. Hiện có thuốc làm bệnh tiến chậm lại.', 'It is an autoimmune disease: the immune system wrongly attacks its own myelin. Drugs can now slow it down.'),
            { svg: figC2, alt: q('Sợi có myelin và sợi trần.', 'A wrapped fibre and a bare one.') }) },
          {
            type: 'chain',
            title: q('Từ cảm giác tới phản xạ', 'From sense to reflex'),
            items: [
              { svg: figSense, alt: q('Mắt, xung, não.', 'An eye, pulses, a brain.'), text: q('**Thụ thể** đổi ánh sáng, âm thanh, sức ép thành xung. Xung nào cũng giống nhau; não phân biệt nhờ đường dây.', '**Receptors** turn light, sound and pressure into pulses. All pulses look alike; the brain goes by which wire they use.') },
              { svg: figArc, alt: q('Nồi nóng, tuỷ sống, cơ.', 'A hot pot, the spinal cord, a muscle.'), text: q('**Cung phản xạ**: thụ thể, dây vào, trung ương, dây ra, cơ. **Phản xạ không điều kiện** có sẵn từ lúc sinh ra.', '**Reflex arc**: receptor, nerve in, centre, nerve out, muscle. **Unconditioned reflexes** are there from birth.') },
              { svg: figTrain, alt: q('Đường mảnh trong não thành đường đậm.', 'A thin path in the brain becomes a thick one.'), text: q('**Phản xạ có điều kiện** do lặp lại mà có. Synapse dùng nhiều thì mạnh lên, bỏ lâu thì yếu đi.', '**Conditioned reflexes** come from repetition. Synapses used often grow stronger; left alone they weaken.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ta hay ví dây thần kinh với dây điện. Nhưng trong đó không có dòng electron chạy, chỉ có ion qua lại màng, nên chậm hơn điện rất nhiều.', 'We compare nerves to wires. But no electrons stream along them; ions cross a membrane, so they are far slower than electricity.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nơron, xung, não.', 'A neuron, a pulse, a brain.') },
        keyPoints: [
          { svg: figPulse, alt: q('Xung.', 'A pulse.'), text: q('Tới ngưỡng thì phát trọn một xung; dưới ngưỡng thì im.', 'At threshold it fires fully; below, nothing.') },
          { svg: figGap, alt: q('Synapse.', 'A synapse.'), text: q('Trong sợi là điện, qua synapse là hoá chất, một chiều.', 'Electric in the fibre, chemical at the synapse, one way.') },
          { svg: figArc, alt: q('Cung phản xạ.', 'A reflex arc.'), text: q('Phản xạ có sẵn đi tắt; phản xạ tập nhờ lặp lại.', 'Inborn reflexes take a short cut; trained ones need practice.') }
        ],
        links: [
          { lesson: 'b11-plant-response', note: q('Cây trả lời kích thích mà không có nơron.', 'Plants respond without any neurons.') },
          { lesson: 'b11-circulation', note: q('Thần kinh làm tim đập nhanh hay chậm.', 'Nerves speed up or slow the heart.') }
        ]
      },
      practice: {
        questions: [
          mc('b11nv-p1', 'find-error',
            q('Lan nói: “Véo mạnh thì mỗi xung thần kinh cao hơn, véo nhẹ thì xung thấp hơn.” Lan sai ở đâu?', 'Lan says: “A hard pinch makes each nerve pulse taller, a soft one makes it lower.” What is wrong?'),
            [
              [q('Véo nhẹ thì xung cao hơn', 'A soft pinch makes taller pulses'), q('Vậy chạm nhẹ phải đau hơn véo mạnh sao?', 'Then would a light touch hurt more?')],
              [q('Da không có dây thần kinh', 'Skin has no nerves'), q('Vậy sao con biết mình bị véo?', 'Then how do you know you were pinched?')],
              [q('Mỗi người chỉ có một xung cả đời', 'Each person gets one pulse for a lifetime'), q('Con cảm nhận được bao nhiêu thứ trong một phút?', 'How many things do you feel in a minute?')],
              [q('Xung nào cũng cao bằng nhau', 'All pulses are equally tall'), q('Mạnh thì nhiều xung mỗi giây, thêm nhiều sợi cùng phát.', 'A strong cue gives more per second, on more fibres.'), true]
            ],
            q('Giống trống báo: đánh dồn dập nghĩa là gấp, chứ không cần cái trống to hơn.', 'It is like a warning drum: rapid beats mean urgent, without needing a bigger drum.'),
            { svg: figP1, alt: q('Một xung thấp và một xung cao.', 'A low pulse and a tall pulse.') }),
          mc('b11nv-p2', 'what-if',
            q('Một người bị đứt tuỷ sống ở lưng. Bác sĩ gõ đầu gối, chân vẫn đá lên. Người đó có thấy gì không?', 'A person’s spinal cord is cut at the back. The doctor taps the knee and the leg still kicks. Does the person feel it?'),
            [
              [q('Có, vì chân đã động thì phải cảm thấy', 'Yes; if the leg moved then it must be felt'), q('Cảm giác được tạo ra ở chân hay ở não?', 'Is feeling made in the leg or in the brain?')],
              [q('Có, nhưng cảm giác ở chân bên kia', 'Yes, but in the other leg'), q('Tin có đường nào lên não không?', 'Is there any road up to the brain?')],
              [q('Không, vì tin chẳng lên tới não', 'No, as the news never gets to the brain'), q('Đường tắt ở dưới chỗ đứt vẫn còn nguyên.', 'The short cut below the break is still whole.'), true],
              [q('Không, vì cơ chân đã chết hẳn', 'No, as the leg muscle has fully died'), q('Cơ chết thì chân có đá lên được không?', 'Could a dead muscle kick?')]
            ],
            q('Gặp người té ngã nghi gãy cổ hay lưng, đừng đỡ ngồi dậy. Giữ yên đầu, cổ và gọi 115: xê dịch có thể làm đứt tuỷ.', 'If someone falls and may have broken the neck or back, do not sit them up. Keep head and neck still and call 115: moving them can cut the cord.'),
            { svg: figP2, alt: q('Đường tin bị đứt trước khi tới não.', 'The path is broken before the brain.') }),
          mc('b11nv-p3', 'explain',
            q('Vì sao phản xạ rụt tay đi qua tuỷ sống mà không chờ não quyết?', 'Why does the hand-jerk reflex go by the spinal cord and not wait for the brain?'),
            [
              [q('Vì não chỉ lo việc học bài', 'The brain is just for studying'), q('Ai giữ nhịp thở khi con ngủ?', 'Who keeps you breathing in your sleep?')],
              [q('Đường ngắn, ít synapse nên nhanh hơn', 'A short road with few synapses is faster'), q('Mỗi synapse làm tin trễ thêm một chút.', 'Every synapse adds a small delay.'), true],
              [q('Vì tuỷ sống thông minh hơn não nhiều', 'The spinal cord is much cleverer than the brain'), q('Tuỷ sống có cân nhắc được đúng sai không?', 'Can the cord weigh right and wrong?')],
              [q('Vì não không có dây nào nối với tay', 'No nerve joins the brain to the hand'), q('Con viết chữ bằng cách nào?', 'How do you write?')]
            ],
            q('Não vẫn chen vào được: bưng tô phở nóng của bà nấu, con ráng giữ cho khỏi đổ. Lệnh từ não đè lên phản xạ.', 'The brain can still step in: carrying grandma’s hot noodle soup, you hold on so it will not spill. Its order overrides the reflex.'),
            { svg: figP3, alt: q('Tuỷ sống và não.', 'The spinal cord and the brain.') }),
          {
            id: 'b11nv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Từ ngón chân tới tuỷ sống dài 1 m. Xung chạy 50 m mỗi giây. Tin đi hết đoạn này trong bao nhiêu mili giây? (1 giây = 1000 mili giây)', 'From toe to spinal cord is 1 m. The pulse travels 50 m each second. How many milliseconds does this stretch take? (1 second = 1000 milliseconds)'),
            figure: { svg: figP4, alt: q('1 m, 50 m/s.', '1 m, 50 m/s.') },
            answer: 20, tolerance: 0, unit: q('mili giây', 'milliseconds'),
            commonErrors: [
              { value: 50, feedback: q('Đó là số mét đi trong một giây. Ở đây chỉ cần đi 1 m.', 'That is the metres covered in a second. Here it goes just 1 m.') },
              { value: 0.02, feedback: q('Con tính ra giây rồi. Đổi sang mili giây.', 'You have seconds. Change to milliseconds.') }
            ],
            wrongFeedback: q('Thời gian bằng quãng đường chia tốc độ.', 'Time is distance divided by speed.'),
            hint: q('Lấy 1000 mili giây chia cho số mét đi được trong một giây.', 'Divide 1000 milliseconds by the metres covered in one second.'),
            explain: q('1000 : 50 = 20 mili giây. Dây báo đau âm ỉ không có myelin, chỉ khoảng 1 mét mỗi giây, nên vấp chân xong một lát mới thấy nhức.', '1000 : 50 = 20 milliseconds. Dull-ache fibres have no myelin and manage about 1 metre a second, so a stubbed toe starts to throb a moment later.')
          },
          {
            id: 'b11nv-p5', type: 'order', kind: 'predict',
            prompt: q('Con đạp trúng vật nhọn. Xếp thứ tự đường đi của phản xạ co chân.', 'You step on something sharp. Put the path of the leg-withdrawal reflex in order.'),
            figure: { svg: figP5, alt: q('Cơ, vật nhọn, tuỷ sống.', 'A muscle, a sharp spike, a spinal cord.') },
            items: [
              { text: q('Thụ thể ở da đổi cú chích thành xung', 'Skin receptors turn the prick into pulses') },
              { text: q('Dây cảm giác đưa xung vào tuỷ sống', 'A sensory nerve brings pulses to the cord') },
              { text: q('Nơron ở tuỷ chuyển tin sang dây vận động', 'Neurons in the cord pass news to a motor nerve') },
              { text: q('Cơ đùi co lại, nhấc chân lên', 'Thigh muscle contracts and lifts the leg') }
            ],
            wrongFeedback: q('Dây nào đưa tin vào, dây nào đưa lệnh ra?', 'Which nerve brings news in, which takes orders out?'),
            hint: q('Da, dây vào, tuỷ, cơ.', 'Skin, nerve in, cord, muscle.'),
            explain: q('Cùng lúc đó chân bên kia tự duỗi cứng để con không ngã. Tuỷ sống lo cả hai chân một lượt.', 'At the same moment the other leg stiffens so you do not fall. The cord handles both legs at once.')
          },
          mc('b11nv-p6', 'compute',
            q('Trong màng đang ở −70 mV. Khi có xung, nó lên tới +30 mV. Điện thế đã đổi bao nhiêu?', 'The inside sits at −70 mV. During a pulse it rises to +30 mV. By how much did the voltage change?'),
            [
              [q('100 mV', '100 mV'), q('Đi qua số 0 nên phải cộng hai đoạn.', 'It crosses 0, so add both stretches.'), true],
              [q('40 mV', '40 mV'), q('Từ −70 lên 0 là bao nhiêu rồi?', 'How much is it from −70 to 0 alone?')],
              [q('70 mV', '70 mV'), q('Tới 0 rồi nó có dừng không?', 'Does it stop at 0?')],
              [q('30 mV', '30 mV'), q('Đó là chỗ tới. Còn chỗ xuất phát?', 'That is where it ends. Where did it start?')]
            ],
            q('30 − (−70) = 100 mV, tức một phần mười vôn, trên lớp màng mỏng vài phần triệu mi-li-mét. Máy đo điện tim, điện não bắt được tổng của rất nhiều xung như thế.', '30 − (−70) = 100 mV, a tenth of a volt, over a membrane a few millionths of a millimetre thick. Heart and brain monitors pick up the sum of many such pulses.'),
            { svg: figP6, alt: q('Từ −70 lên +30.', 'From −70 to +30.') })
        ]
      },
      apply: {
        intro: q('Bữa nhậu có cá nóc, hàng quân domino, cái điện thoại trước giờ ngủ.', 'A dinner with pufferfish, a row of dominoes, a phone before bed.'),
        questions: [
          mc('b11nv-a1', 'real-world',
            q('Ăn cá nóc được một lúc, chú thấy tê môi, tê tay, nói líu lại. Độc cá nóc bịt cửa Na⁺. Làm gì?', 'Soon after eating pufferfish, a man’s lips and hands go numb and his speech slurs. Its poison plugs Na⁺ gates. What now?'),
            [
              [q('Gọi 115 ngay, theo sát xem chú còn thở không', 'Call 115 now and keep watching his breathing'), q('Khi xung tới cơ thở bị chặn thì người ta ngạt.', 'When pulses to breathing muscles stop, he suffocates.'), true],
              [q('Cho uống nước đậu xanh, nằm nghỉ rồi chờ hết tê', 'Give mung bean water and wait for it to pass'), q('Nước đậu có mở lại được cửa Na⁺ không?', 'Can bean water reopen Na⁺ gates?')],
              [q('Cho uống thêm rượu để giải độc cá', 'Give more alcohol to cancel the poison'), q('Rượu làm nhịp thở khoẻ lên hay yếu đi?', 'Does alcohol strengthen breathing or weaken it?')],
              [q('Đợi tới sáng, tê không phải là bệnh nặng', 'Wait until morning; numbness is not serious'), q('Tê đang lan từ môi sang tay, tiếp theo là gì?', 'Numbness has spread from lips to hands. What is next?')]
            ],
            q('Độc cá nóc không có thuốc giải, nấu chín cũng không hết. Bệnh viện cứu bằng máy thở cho tới khi độc thải ra. Tốt nhất là đừng ăn.', 'There is no antidote and cooking does not remove it. Hospitals save people with a breathing machine until the poison leaves. Best never to eat it.'),
            { svg: figA1, alt: q('Đĩa cá và dấu cảnh báo.', 'A dish of fish and a warning sign.') }),
          mc('b11nv-a2', 'connect',
            q('Một hàng quân domino dựng sẵn. Đẩy quân đầu quá nhẹ thì không đổ; đẩy đủ mạnh thì đổ tới cuối, quân nào cũng đổ hết cỡ. Giống điều gì trong bài?', 'A row of dominoes stands ready. Too light a push and nothing falls; enough, and it runs to the end, each one falling fully. What is this like?'),
            [
              [q('Chất truyền tin bơi qua khe', 'A transmitter crossing a gap'), q('Giữa các quân có chất gì trôi qua không?', 'Does any substance drift between the dominoes?')],
              [q('Myelin bọc sợi trục', 'Myelin wrapping an axon'), q('Có gì bọc quanh hàng domino không?', 'Is anything wrapped around the row?')],
              [q('Synapse mạnh lên nhờ tập', 'A synapse made stronger by practice'), q('Đổ nhiều lần thì quân có đổ giỏi hơn không?', 'Do dominoes get better at falling?')],
              [q('Xung phát khi tới ngưỡng', 'A pulse fired at threshold'), q('Chưa đủ thì không có gì, đủ thì trọn vẹn.', 'Not enough gives nothing; enough gives everything.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: domino đổ rồi phải có người dựng lại, còn màng tế bào tự trở về sau vài mili giây.', 'The picture breaks at one point: someone must stand the dominoes up again, while the membrane resets itself in milliseconds.'),
            { svg: figA2, alt: q('Hàng domino và mũi tên.', 'A row of dominoes and an arrow.') }),
          {
            id: 'b11nv-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Học khuya xem điện thoại thêm một tiếng cho đỡ mệt, sáng dậy vẫn nhớ bài.” Con khuyên gì?', 'Your friend says: “After studying late I scroll my phone for an hour to relax; I still remember it all next day.” What do you advise?'),
            figure: { svg: figA3, alt: q('Điện thoại, não, 1 h.', 'A phone, a brain, 1 h.') },
            points: [
              q('Khi ngủ, não làm chắc các synapse vừa dùng lúc học.', 'During sleep the brain firms up synapses used while studying.'),
              q('Màn hình sáng và tin mới làm khó ngủ, mất một giờ ngủ.', 'A bright screen and new posts delay sleep and cost an hour.'),
              q('Cất điện thoại xa giường; ôn ngắn, lặp lại nhiều ngày.', 'Keep the phone away from bed; review briefly over many days.')
            ],
            model: q('Lúc ngủ não mới làm chắc các synapse mình vừa dùng khi học. Lướt thêm một tiếng thì màn hình sáng với tin mới làm khó ngủ, mất luôn một giờ ngủ. Bạn thử để điện thoại ngoài phòng, học xong ngủ liền, mai ôn lại mười phút. Nhớ lâu hơn thức khuya nhiều.', 'While you sleep the brain firms up the synapses you used in study. An extra hour of bright screen and new posts makes it hard to doze off and costs you that sleep. Try leaving the phone outside, sleep right after studying, and review for ten minutes tomorrow.'),
            explain: q('Tuổi mười mấy cần khoảng tám tới mười giờ ngủ. Thiếu ngủ thì phản xạ chậm đi, chạy xe cũng nguy hiểm hơn.', 'Teenagers need about eight to ten hours of sleep. Short sleep slows reactions, which makes riding more dangerous too.')
          }
        ],
        mission: q('Nhờ người khác thả cây thước, con kẹp hai ngón để bắt. Ghi lại thước rơi mấy cm. Làm mười lần, rồi thử lại lúc buồn ngủ. So hai lần.', 'Have someone drop a ruler while you catch it with two fingers. Note how many cm it fell. Do it ten times, then again when sleepy, and compare.')
      },
      review: {
        cards: [
          { id: 'b11nv-r1', front: q('Khi nào nơron phát xung?', 'When does a neuron fire?'), back: q('Khi kích thích đưa màng tới ngưỡng; mỗi xung cao như nhau.', 'When a cue brings the membrane to threshold; all pulses are equally tall.') },
          { id: 'b11nv-r2', front: q('Vì sao sợi có myelin dẫn nhanh?', 'Why are wrapped fibres fast?'), back: q('Xung nhảy cóc qua các eo hở.', 'The pulse jumps from gap to gap.') },
          { id: 'b11nv-r3', front: q('Tin qua synapse bằng gì?', 'How does news cross a synapse?'), back: q('Bằng chất truyền tin, theo một chiều.', 'By a chemical transmitter, one way.') },
          { id: 'b11nv-r4', front: q('Cung phản xạ gồm những khâu nào?', 'What are the parts of a reflex arc?'), back: q('Thụ thể, dây vào, trung ương, dây ra, cơ hoặc tuyến.', 'Receptor, nerve in, centre, nerve out, muscle or gland.') },
          { id: 'b11nv-r5', front: q('Té ngã nghi gãy cổ, làm gì?', 'A fall, maybe a broken neck. What do you do?'), back: q('Không xê dịch, giữ yên đầu cổ, gọi 115.', 'Do not move them, keep head and neck still, call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

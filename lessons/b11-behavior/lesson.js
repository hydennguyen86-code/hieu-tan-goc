/* Lesson: b11-behavior — Tập tính ở động vật (Sinh học 11, Chương 2, Bài 18). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-behavior/learn-lab'].model, D = M.draw;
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

  function duck(x, y, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 22 * k + '" ry="' + 14 * k + '" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 28 * k) + ',' + (y - 16 * k) + ' H' + (x + 36 * k), '#ea580c', 6) + dot(x + 18 * k, y - 16 * k, 10 * k, '#fde047'); }
  function man(x) { return dot(x, 28, 13, '#fcd9b6') + path('M' + x + ',44 V78 M' + (x - 16) + ',56 H' + (x + 16) + ' M' + x + ',78 L' + (x - 12) + ',106 M' + x + ',78 L' + (x + 12) + ',106', INK, 5); }
  function bee(x, y) { return '<ellipse cx="' + (x - 6) + '" cy="' + (y - 14) + '" rx="10" ry="8" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="12" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 6) + ',' + (y - 9) + ' V' + (y + 9) + ' M' + (x + 5) + ',' + (y - 9) + ' V' + (y + 9), INK, 4); }
  function flower(x, y) { return [[0, -13], [12, -4], [8, 11], [-8, 11], [-12, -4]].map(function (p) { return dot(x + p[0], y + p[1], 9, '#f9a8d4'); }).join('') + dot(x, y, 8, '#fde047'); }

  var figHook = card(duck(40, 86, 0.8) + duck(104, 86, 0.8) + duck(168, 86, 0.8) + man(244) + big(336, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhat = card(sun(42, 62) + go(72, 62, 112, 62, INK) + duck(156, 72, 1) + go(206, 62, 246, 62, INK) + path('M262,62 Q282,44 302,62 Q322,80 342,62 Q362,44 382,62', '#0284c7', 6), 124);
  var figInborn = card(path('M36,20 Q92,34 84,62 Q36,90 44,110 M84,20 Q28,34 36,62 Q84,90 76,110', BLUE, 6) + sep(124) + path('M150,62 H270 M210,14 V110 M168,24 L252,100 M252,24 L168,100', '#64748b', 3) + path('M188,42 L210,34 L232,42 L240,62 L232,82 L210,90 L188,82 L180,62 Z', '#64748b', 3) + dot(330, 62, 14, INK) + path('M316,54 L296,40 M316,70 L296,84 M344,54 L364,40 M344,70 L364,84', INK, 4), 124);
  var figLearned = card(man(50) + go(82, 56, 118, 56, INK) + dot(150, 74, 20, '#d6a56b') + dot(174, 50, 13, '#d6a56b') + sep(214) + path('M236,106 H376', INK, 4) + path('M256,102 V88 M286,102 V74 M316,102 V54 M346,102 V28', '#16a34a', 14), 124);

  /* learning part 2 */
  var figHabit = card(path('M24,106 H180', INK, 4) + path('M44,102 V26 M74,102 V50 M104,102 V72 M134,102 V88 M164,102 V96', '#7c3aed', 14) + sep(204) + duck(238, 82, 0.8) + duck(298, 82, 0.8) + dot(358, 56, 20, '#fcd9b6'), 124);
  var figCond = card('<path d="M28,78 Q30,34 56,32 Q82,34 84,78 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + dot(56, 88, 7, INK) + big(118, 72, '+', INK, 28) + '<path d="M140,62 H200 L190,94 H150 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + dots([[156, 52], [170, 48], [184, 52]], '#b45309') + go(216, 62, 256, 62, INK) + dot(290, 58, 20, '#d6a56b') + drop(326, 68) + drop(348, 84), 124);
  var figCopy = card(man(44) + man(92) + path('M60,34 H76', INK, 3) + sep(130) + tile(156, 62, 44, 44, '#d6a56b') + tile(200, 62, 44, 44, '#d6a56b') + tile(178, 18, 44, 44, '#d6a56b') + go(262, 76, 300, 50, INK) + '<path d="M322,28 Q340,60 372,56 Q348,82 316,52 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>', 124);

  /* learning part 3 */
  var figUses = card(flower(46, 62) + sep(88) + path('M104,104 V24 M104,24 H150 L138,38 L150,52 H104', RED, 5) + sep(172) + '<ellipse cx="216" cy="86" rx="30" ry="14" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + dot(206, 68, 10, '#fff') + dot(226, 68, 10, '#fff') + sep(260) + path('M276,84 L306,58 L336,44 L366,58 L388,84', '#0284c7', 5), 124);
  var figDance = card(bee(60, 66) + path('M100,62 L112,48 L124,76 L136,48 L148,76 L160,48 L172,62', '#ca8a04', 5) + go(196, 62, 250, 62, INK) + bee(290, 66) + flower(356, 62), 124);

  /* questions */
  var figC1 = card(dot(60, 66, 22, '#b45309') + dot(86, 44, 13, '#b45309') + path('M40,70 Q8,40 34,20', '#b45309', 12) + tile(114, 96, 90, 10, '#94a3b8') + dot(150, 84, 9, '#78350f') + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(path('M24,76 Q100,130 176,76', '#92400e', 9) + dot(76, 72, 14, '#fff') + dot(110, 66, 17, '#fda4af') + go(140, 50, 184, 26, INK) + dot(204, 24, 12, '#fff') + big(320, 84, '?', RED, 54), 126);
  var figP1 = card(path('M150,106 V20', '#92400e', 16) + '<ellipse cx="66" cy="66" rx="38" ry="20" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + dot(28, 46, 16, '#b45309') + drop(120, 62) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(man(60).replace('#fcd9b6', '#fde68a') + path('M20,56 H100', '#92400e', 5) + dot(150, 86, 11, '#92400e') + dot(180, 86, 11, '#92400e') + dot(210, 86, 11, '#92400e') + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(bee(50, 66) + go(86, 62, 126, 62, RED) + dot(164, 62, 24, '#d6a56b') + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(bee(40, 66) + big(118, 73, '3 s', '#ca8a04', 28) + flower(188, 62) + big(262, 73, '8 m/s', INK, 26) + big(350, 84, '?', RED, 54), 126);
  var figP5 = card(path('M34,62 L46,46 L58,78 L70,46 L82,78 L96,62', '#ca8a04', 5) + sep(130) + flower(196, 62) + sep(262) + '<path d="M330,16 L370,39 V85 L330,108 L290,85 V39 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>', 124);
  var figP6 = card(path('M24,106 H180', INK, 4) + path('M48,102 V24 M90,102 V63', '#7c3aed', 20) + big(238, 73, '64', INK, 30) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(man(46) + '<ellipse cx="150" cy="74" rx="36" ry="18" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + dot(112, 54, 16, '#d6a56b') + path('M184,64 L202,40', '#d6a56b', 8) + path('M126,88 V106 M172,88 V106', INK, 5) + big(320, 84, '?', RED, 54), 126);
  var figA2 = card(dot(66, 62, 34, '#fff') + path('M66,62 V40 M66,62 L82,70', INK, 5) + go(112, 62, 152, 62, INK) + '<path d="M190,30 L199,52 L222,54 L204,68 L210,92 L190,78 L170,92 L176,68 L158,54 L181,52 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + big(320, 84, '?', RED, 54), 126);
  var figA3 = card(tile(30, 20, 48, 86, '#334155') + tile(36, 30, 36, 60, '#bae6fd') + dot(54, 60, 13, '#b45309') + path('M120,24 V104 M144,24 V104 M168,24 V104 M192,24 V104 M112,24 H200 M112,104 H200', INK, 5) + big(320, 84, '?', RED, 54), 126);
  var figSummary = card(path('M30,20 Q80,34 74,62 Q30,90 38,110 M74,20 Q24,34 30,62 Q74,90 66,110', BLUE, 6) + sep(110) + path('M126,106 H232', INK, 4) + path('M142,102 V84 M168,102 V62 M194,102 V40 M220,102 V20', '#16a34a', 13) + sep(254) + bee(290, 66) + flower(356, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-behavior',
    version: 1,
    minutes: 45,
    summary: q('Có việc con vật làm được ngay từ lúc nở, có việc phải học cả đời. Con phân biệt hai thứ đó, và xem chính mình đang học theo kiểu nào.', 'Some things an animal can do the moment it hatches; others take a lifetime to learn. Tell the two apart, and see which kinds of learning you use.'),
    terms: [q('tập tính', 'behaviour'), q('quen nhờn', 'habituation'), q('in vết', 'imprinting'), q('điều kiện hoá', 'conditioning')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 18: Tập tính ở động vật', 'Grade 11 biology: animal behaviour (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4GTMoUJBy1Q' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Tập tính bẩm sinh (tiếng Anh)', 'Innate behaviour'), url: 'https://www.youtube.com/watch?v=OJsE6KneH4c' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà khoa học Lorenz ngồi cạnh ổ trứng ngỗng lúc chúng nở. Từ hôm đó cả đàn ngỗng con đi theo ông, bơi theo ông, bỏ mặc ngỗng mẹ.', 'The scientist Lorenz sat by a nest of goose eggs as they hatched. From then on the goslings walked and swam after him and ignored their mother.'),
        prompt: q('Vì sao chúng chọn ông?', 'Why did they choose him?'),
        figure: { svg: figHook, alt: q('Ba con chim non đi theo một người.', 'Three chicks following a man.') },
        options: [
          { text: q('Ông cho chúng ăn ngon hơn', 'He fed them better') },
          { text: q('Chúng thấy ông giống ngỗng', 'They thought he looked like a goose') },
          { text: q('Ông là vật động đầu tiên chúng thấy', 'He was the first moving thing they saw') }
        ],
        answer: 2,
        reveal: q('Trong ít giờ đầu đời, não ngỗng con ghi hình vật động đầu tiên và coi đó là mẹ. Ngoài tự nhiên vật ấy gần như luôn là mẹ thật, nên cách này rất tốt. Lần này nó gặp một ông giáo sư.', 'In the first hours of life a gosling’s brain records the first moving thing and takes it for its mother. In the wild that is almost always true, so it works well. This time it was a professor.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-behavior/learn-lab',
        tasks: [
          { id: 'b11bh-t1', auto: true, text: q('Mở Từ đâu có. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where from. Get 4 cases right on the first guess.') },
          { id: 'b11bh-t2', auto: true, text: q('Mở Học kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it learned. Get 4 cases right on the first guess.') },
          { id: 'b11bh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: một thói quen của con được tạo ra theo kiểu nào?', 'Answer for yourself, then tick: which kind of learning made one of your habits?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Có sẵn hay phải học', 'Inborn or learned'),
            items: [
              { svg: figWhat, alt: q('Kích thích, con vật, chuỗi động tác.', 'A cue, an animal, a chain of moves.'), text: q('**Tập tính** là chuỗi hành động con vật dùng để trả lời môi trường, nhờ đó nó sống sót và có con.', '**Behaviour** is the chain of actions an animal uses to answer its surroundings, so it survives and has young.') },
              { svg: figInborn, alt: q('Chuỗi DNA, mạng nhện, con nhện.', 'DNA, a web, a spider.'), text: q('**Bẩm sinh**: có trong gene, cả loài làm giống nhau, lần đầu đã đúng. Loài sống ngắn dựa vào nó nhiều.', '**Inborn**: written in genes, the same in the whole species, right first time. Short-lived animals rely on it.') },
              { svg: figLearned, alt: q('Người dạy chó; các cột cao dần.', 'A person training a dog; rising bars.'), text: q('**Học được**: có nhờ kinh nghiệm, mỗi con một khác, đổi được. Não càng phát triển, sống càng lâu thì học càng nhiều.', '**Learned**: gained by experience, different in each animal, open to change. Bigger brains and longer lives mean more learning.') }
            ]
          },
          { type: 'check', question: mc('b11bh-c1', 'predict',
            q('Một con sóc nuôi từ bé trong lồng sàn sắt, chỉ ăn cháo, chưa từng thấy đất hay hạt. Lần đầu được cho hạt dẻ, no rồi nó làm gì?', 'A squirrel raised in a metal-floored cage on porridge has never seen soil or nuts. Given nuts for the first time, what does it do once full?'),
            [
              [q('Bỏ mặc, vì không biết hạt là gì', 'Ignore them, not knowing what nuts are'), q('Chưa ai dạy thì có làm được gì không?', 'With no teacher, can nothing be done?')],
              [q('Cào sàn sắt như đang đào lỗ để chôn', 'Scratch the metal floor as if to dig and bury'), q('Đủ cả bài: cào, đặt hạt, lấp, dù chẳng có đất.', 'The full routine: scratch, place, cover, with no soil.'), true],
              [q('Mang hạt ra trả lại cho người nuôi', 'Carry the nuts back to the keeper'), q('Việc đó giúp sóc hoang sống sót không?', 'Would that help a wild squirrel survive?')],
              [q('Chờ xem con sóc khác làm rồi làm theo', 'Wait to see another squirrel do it, then copy it'), q('Nó được nuôi cùng ai không?', 'Was it raised with any others?')]
            ],
            q('Đây là thí nghiệm nuôi cách li: cách tốt nhất để biết một tập tính có sẵn hay do học.', 'This is a rearing-alone experiment: the best way to tell if a behaviour is inborn or learned.'),
            { svg: figC1, alt: q('Con sóc, sàn sắt và một hạt.', 'A squirrel, a metal floor and a nut.') }) },
          {
            type: 'chain',
            title: q('Các kiểu học', 'Ways of learning'),
            items: [
              { svg: figHabit, alt: q('Cột phản ứng thấp dần; vịt con theo người.', 'Shrinking bars; ducklings follow a person.'), text: q('**Quen nhờn**: kích thích lặp lại mà vô hại thì thôi phản ứng. **In vết**: con non bám theo vật động thấy đầu tiên.', '**Habituation**: ignoring a cue that repeats and does no harm. **Imprinting**: the young attach to the first moving thing seen.') },
              { svg: figCond, alt: q('Chuông cộng thức ăn, chó chảy nước miếng.', 'A bell plus food, and a dog drools.'), text: q('**Điều kiện hoá**: Pavlov rung chuông rồi cho chó ăn, sau nghe chuông là chó chảy nước miếng. Được thưởng thì lặp lại.', '**Conditioning**: Pavlov rang a bell, then fed a dog; later the bell alone made it drool. Rewarded actions also repeat.') },
              { svg: figCopy, alt: q('Hai người giống nhau; ba thùng xếp chồng với quả chuối.', 'Two people alike; three stacked boxes and a banana.'), text: q('**Bắt chước** con khác, và **giải quyết vấn đề**: tinh tinh chồng thùng lên nhau để với tới chuối treo cao.', '**Copying** others, and **solving problems**: a chimpanzee stacks boxes to reach bananas hung high.') }
            ]
          },
          { type: 'check', question: mc('b11bh-c2', 'explain',
            q('Tu hú đẻ trứng vào tổ chim khác. Tu hú con vừa nở, mắt chưa mở, đã hất trứng của chủ nhà ra. Điều gì cho thấy đó không phải do học?', 'A cuckoo lays in another bird’s nest. Its chick, just hatched and blind, pushes out the host’s eggs. What shows this was not learned?'),
            [
              [q('Nó làm việc đó rất khéo và rất mạnh', 'It does this with very great skill and force'), q('Việc học được có thể làm khéo không?', 'Can learned things be done with skill?')],
              [q('Việc đó có lợi cho nó', 'It is useful to the chick'), q('Việc học được có thể có lợi không?', 'Can learned things be useful?')],
              [q('Nó chưa kịp thấy ai làm việc đó', 'It has seen no one do it and never tried'), q('Con nào nở ra cũng làm y như vậy.', 'Every such chick does just the same.'), true],
              [q('Chim chủ nhà không phạt nó', 'The host birds do not punish it'), q('Không bị phạt thì có nghĩa là có sẵn không?', 'Does “not punished” mean “inborn”?')]
            ],
            q('Chim chủ nhà vẫn nuôi nó vì chúng cũng theo bản năng: thấy miệng há to đỏ trong tổ là đút mồi.', 'The hosts still feed it because they follow instinct too: a wide red mouth in the nest means “feed me”.'),
            { svg: figC2, alt: q('Chim non hất một quả trứng ra khỏi tổ.', 'A chick pushing an egg out of a nest.') }) },
          {
            type: 'chain',
            title: q('Để làm gì', 'What it is for'),
            items: [
              { svg: figUses, alt: q('Hoa, cờ lãnh thổ, tổ trứng, đàn chim bay.', 'A flower, a territory flag, a nest, a flock.'), text: q('Kiếm ăn, giữ lãnh thổ, tìm bạn tình, nuôi con, **di cư** theo mùa: tập tính nào còn lại đều từng giúp sống sót.', 'Feeding, holding territory, mating and raising young, seasonal **migration**: behaviours seen today once helped survival.') },
              { svg: figDance, alt: q('Ong múa, rồi ong khác bay tới hoa.', 'A bee dances, then another flies to the flower.'), text: q('Sống bầy thì phải báo tin: ong múa chỉ chỗ có hoa, kiến để lại mùi **pheromone**, khỉ kêu báo động.', 'Living in groups needs messages: bees dance to show flowers, ants lay **pheromone** trails, monkeys call alarms.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Chia đôi bẩm sinh và học được cho dễ nhớ thôi. Phần lớn tập tính là hai thứ trộn lại, mỗi loài một tỉ lệ.', 'Splitting inborn from learned is just for memory. Most behaviour mixes the two, in a different share for each species.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('DNA, các cột cao dần, ong và hoa.', 'DNA, rising bars, a bee and a flower.') },
        keyPoints: [
          { svg: figInborn, alt: q('Mạng nhện.', 'A spider web.'), text: q('Bẩm sinh: lần đầu đã đúng, cả loài giống nhau.', 'Inborn: right first time, the same in all the species.') },
          { svg: figCond, alt: q('Chuông và thức ăn.', 'A bell and food.'), text: q('Học được: quen nhờn, in vết, điều kiện hoá, bắt chước.', 'Learned: habituation, imprinting, conditioning, copying.') },
          { svg: figDance, alt: q('Ong múa.', 'A dancing bee.'), text: q('Tập tính giúp kiếm ăn, tự vệ, sinh con, sống bầy.', 'Behaviour helps with food, defence, young and group life.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Synapse mạnh lên khi dùng nhiều: gốc của việc học.', 'Synapses grow stronger with use: the root of learning.') },
          { lesson: 'b11-plant-response', note: q('Cây cũng trả lời môi trường theo cách của nó.', 'Plants answer their surroundings in their own way.') }
        ]
      },
      practice: {
        questions: [
          mc('b11bh-p1', 'find-error',
            q('Tuấn xem phim rồi nói: “Sư tử đực tè lên gốc cây vì nó ở dơ.” Tuấn sai ở đâu?', 'Tuan watches a film and says: “The male lion pees on trees because he is dirty.” What is wrong?'),
            [
              [q('Nó làm vậy để tưới cho cây mau lớn', 'He does it to water the tree so it grows'), q('Sư tử có ăn lá cây không?', 'Do lions eat leaves?')],
              [q('Nó bị bệnh thận', 'He has a kidney disease'), q('Con đực nào cũng làm vậy, bệnh hết sao?', 'All males do this. Are they all ill?')],
              [q('Nó tưởng gốc cây là kẻ thù', 'He takes the tree for an enemy'), q('Nó có cắn hay gầm với cái cây không?', 'Does he bite or roar at the tree?')],
              [q('Mùi ấy là biển báo: chỗ này có chủ', 'The smell says: this place is taken'), q('Nhờ biển báo, hai con đực khỏi phải đánh nhau.', 'With a sign, two males need not fight.'), true]
            ],
            q('Mèo dụi má vào chân con cũng là để lại mùi. Nó đang ghi: người này của tôi.', 'When a cat rubs its cheek on your leg it leaves scent too. It is writing: this person is mine.'),
            { svg: figP1, alt: q('Sư tử và gốc cây.', 'A lion and a tree trunk.') }),
          mc('b11bh-p2', 'what-if',
            q('Nhà nông cắm một con bù nhìn đứng yên giữa ruộng, để suốt vụ. Vài tuần sau, lũ chim sẻ sẽ thế nào?', 'A farmer puts one motionless scarecrow in the field for the whole season. How will the sparrows act after some weeks?'),
            [
              [q('Càng ngày càng sợ, rồi bỏ đi hết', 'More and more afraid, until they all leave'), q('Trong mấy tuần đó nó có làm đau con nào không?', 'Did it hurt any of them in those weeks?')],
              [q('Coi nó là mẹ và đi theo', 'Take it for their mother and follow it'), q('Chim sẻ này vừa mới nở à?', 'Have these sparrows just hatched?')],
              [q('Hết sợ, đậu luôn lên vai nó', 'Lose their fear and perch on it'), q('Đứng yên, vô hại, thì não bỏ qua.', 'Still and harmless, so the brain lets it go.'), true],
              [q('Sinh ra chim con sợ bù nhìn', 'Have chicks that fear scarecrows'), q('Điều chim mẹ học có ghi vào gene không?', 'Is what a mother learns written into genes?')]
            ],
            q('Muốn bù nhìn có tác dụng lâu thì phải đổi chỗ, đổi áo, thêm dây lấp lánh hay tiếng động thất thường.', 'To keep it working, move it, change its clothes, and add shiny tape or noises at odd times.'),
            { svg: figP2, alt: q('Bù nhìn và ba con chim.', 'A scarecrow and three birds.') }),
          mc('b11bh-p3', 'explain',
            q('Ong thợ chích kẻ phá tổ rồi chết. Nó không có con. Vì sao tập tính tự hi sinh ấy vẫn còn tới nay?', 'A worker bee stings an intruder and dies. She has no young. Why has this self-sacrifice lasted to this day?'),
            [
              [q('Vì ong thợ không biết đau', 'Because worker bees feel no pain'), q('Không đau thì tập tính ấy truyền lại bằng cách nào?', 'Even so, how would the behaviour be passed on?')],
              [q('Tổ sống sót thì gene giống nó vẫn được truyền', 'If the hive survives, genes like hers live on'), q('Ong chúa và chị em mang phần lớn gene giống nó.', 'The queen and her sisters share most of those genes.'), true],
              [q('Vì ong chúa dạy từng con ong thợ phải làm vậy', 'The queen teaches every single worker to do so'), q('Một tổ có mấy chục nghìn con, dạy nổi không?', 'With tens of thousands in a hive, could she?')],
              [q('Vì ong thợ chết rồi sống lại', 'Dead workers come back to life'), q('Con đã thấy con ong nào như vậy chưa?', 'Have you ever seen that?')]
            ],
            q('Ong chỉ chích khi thấy tổ bị đe doạ. Ong bay ngang người con thì đứng yên hoặc đi chậm ra, đừng xua tay.', 'Bees sting when they feel the hive is threatened. If one flies around you, stand still or walk off slowly and do not wave your arms.'),
            { svg: figP3, alt: q('Con ong và kẻ phá tổ.', 'A bee and an intruder.') }),
          {
            id: 'b11bh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ong múa lắc 3 giây để chỉ hoa. Ở loài này mỗi giây múa ứng với 800 m. Ong bay 8 m mỗi giây. Bay từ tổ tới hoa hết bao nhiêu giây?', 'A bee waggles for 3 seconds to point out flowers. In this species each second stands for 800 m. Bees fly 8 m a second. How many seconds is the flight from the hive?'),
            figure: { svg: figP4, alt: q('Múa 3 s, bay 8 m/s.', 'A 3 s dance, 8 m/s flight.') },
            answer: 300, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 2400, feedback: q('Đó là quãng đường. Đề hỏi thời gian bay.', 'That is the distance. The question asks for flight time.') },
              { value: 100, feedback: q('Con mới tính cho một giây múa.', 'You worked out one second of dance.') }
            ],
            wrongFeedback: q('Đổi điệu múa ra mét trước, rồi mới tính thời gian.', 'Turn the dance into metres first, then find the time.'),
            hint: q('Hai bước: quãng đường, rồi chia cho tốc độ.', 'Two steps: distance, then divide by speed.'),
            explain: q('3 × 800 = 2400 m; 2400 : 8 = 300 giây, tức năm phút. Hướng múa còn cho biết hoa nằm lệch mặt trời bao nhiêu.', '3 × 800 = 2400 m; 2400 : 8 = 300 seconds, or five minutes. The angle of the dance also tells how far to turn from the sun.')
          },
          {
            id: 'b11bh-p5', type: 'order', kind: 'predict',
            prompt: q('Cả tổ ong kéo tới một vườn nhãn vừa nở hoa. Xếp thứ tự.', 'A whole hive ends up at a longan orchard in bloom. Put it in order.'),
            figure: { svg: figP5, alt: q('Điệu múa, bông hoa, tổ ong.', 'A dance, a flower, a hive.') },
            items: [
              { text: q('Một con trinh sát tìm thấy hoa', 'One scout finds the blossom') },
              { text: q('Nó mang mật và mùi hoa về tổ', 'She brings nectar and scent home') },
              { text: q('Nó múa trên cầu ong trong bóng tối', 'She dances on the comb in the dark') },
              { text: q('Các con khác chạm theo, rồi bay đi', 'Others follow by touch, then fly out') }
            ],
            wrongFeedback: q('Muốn báo tin thì con ong phải biết tin trước đã.', 'To give news, a bee must have it first.'),
            hint: q('Tìm, về, múa, đi.', 'Find, return, dance, go.'),
            explain: q('Con về sau cũng múa, nên chỗ nhiều mật được nhiều con múa. Chỗ cạn mật thì tự nhiên không ai múa nữa.', 'Later arrivals dance too, so rich spots get many dancers. When nectar runs out, the dancing simply stops.')
          },
          mc('b11bh-p6', 'compute',
            q('Ngày đầu nghe tiếng loa, bầy cò giật mình bay lên 64 lần. Mỗi ngày sau chỉ còn một nửa hôm trước. Ngày thứ tư chúng bay lên mấy lần?', 'On the first day a loudspeaker startles egrets into flight 64 times. Each later day it is half the day before. How many times on the fourth day?'),
            [
              [q('8 lần', '8 times'), q('Từ ngày đầu tới ngày thứ tư chỉ có ba lần chia đôi.', 'From day one to day four there are just three halvings.'), true],
              [q('4 lần', '4 times'), q('Ngày đầu có bị chia chưa? Đếm lại.', 'Was the first day halved? Count again.')],
              [q('16 lần', '16 times'), q('Đó là ngày thứ mấy?', 'Which day is that?')],
              [q('32 lần', '32 times'), q('Con mới chia đôi một lần.', 'You halved just once.')]
            ],
            q('64, 32, 16, 8. Quen nhờn giúp đỡ phí sức, nhưng cũng nguy hiểm: thú quen người thì dễ bị săn.', '64, 32, 16, 8. Habituation saves energy but has a danger: animals used to people are easy to hunt.'),
            { svg: figP6, alt: q('Hai cột: cột sau thấp bằng nửa cột trước; 64.', 'Two bars: the second is half the first; 64.') })
        ]
      },
      apply: {
        intro: q('Con chó gầm trong hẻm, thói quen đi học sớm, con khỉ rao bán trên mạng.', 'A growling dog in an alley, a habit of being early, a monkey for sale online.'),
        questions: [
          mc('b11bh-a1', 'real-world',
            q('Con đi bộ trong hẻm, một con chó lạ đứng chắn, gầm gừ, lông gáy dựng lên. Nên làm gì?', 'You walk down an alley. A strange dog blocks the way, growling, neck hair raised. What should you do?'),
            [
              [q('Đứng yên, nhìn chỗ khác, rồi lùi chậm từng bước', 'Stand still, look aside, back off slowly'), q('Nó đang giữ chỗ; con lùi thì hết lí do cắn.', 'It guards its place; as you back off, it has no cause to bite.'), true],
              [q('Quay lưng chạy thật nhanh ra đầu hẻm', 'Turn round and run as fast as you can'), q('Vật chạy trốn gợi cho chó tập tính gì?', 'What instinct does a fleeing thing set off in a dog?')],
              [q('Nhìn thẳng vào mắt nó, hét thật to', 'Stare into its eyes and shout loudly'), q('Với chó, nhìn chằm chằm có nghĩa là gì?', 'To a dog, what does a stare mean?')],
              [q('Đưa tay ra vuốt đầu cho nó đỡ sợ mình', 'Reach out and pat its head to make it calmer'), q('Tay đưa qua đầu làm nó yên hay lo hơn?', 'Does a hand over its head calm or worry it?')]
            ],
            q('Nếu bị xô ngã: cuộn tròn, hai tay che gáy và tai, nằm im. Để cặp sách ở giữa con và nó cũng tốt.', 'If you are knocked down: curl up, cover neck and ears with your hands, lie still. Keeping your bag between you and the dog helps too.'),
            { svg: figA1, alt: q('Một người và một con chó đuôi dựng.', 'A person and a dog with its tail up.') }),
          mc('b11bh-a2', 'connect',
            q('Lớp cho mỗi bạn tới sớm một ngôi sao, đủ sao thì được chọn chỗ ngồi. Sau một tháng ai cũng quen tới sớm. Giống điều gì trong bài?', 'A class gives a star to anyone early, and enough stars let you pick a seat. After a month everyone comes early. What is this like?'),
            [
              [q('Quen nhờn với tiếng ồn', 'Getting used to noise'), q('Các bạn làm việc này nhiều lên hay bớt đi?', 'Did they do this more or less?')],
              [q('In vết lúc mới nở', 'Imprinting at hatching'), q('Có phải chỉ xảy ra lúc mới sinh không?', 'Does it happen just at birth?')],
              [q('Nhện con giăng tơ', 'A young spider spinning'), q('Việc tới sớm có sẵn trong gene không?', 'Is being early written in genes?')],
              [q('Chuột đạp cần được hạt', 'A rat pressing for a grain'), q('Hành động, phần thưởng, rồi lặp lại.', 'Action, reward, repeat.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con người còn tự hiểu lí do. Hết sao rồi mà vẫn tới sớm mới là thói quen của chính mình.', 'The picture breaks at one point: people also understand reasons. If you still come early with no stars, the habit is truly yours.'),
            { svg: figA2, alt: q('Đồng hồ và ngôi sao.', 'A clock and a star.') }),
          {
            id: 'b11bh-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con định mua một con khỉ con rao trên mạng: “Nuôi từ bé thì nó hiền như chó thôi.” Con nói gì?', 'Your friend plans to buy a baby monkey advertised online: “Raised from a baby, it will be as gentle as a dog.” What do you say?'),
            figure: { svg: figA3, alt: q('Con khỉ trên màn hình và cái lồng.', 'A monkey on a screen and a cage.') },
            points: [
              q('Khỉ con cần mẹ và bầy để học; tách ra thì nó lớn lên rối loạn.', 'Baby monkeys learn from mother and troop; apart, they grow up disturbed.'),
              q('Tập tính hoang vẫn còn: lớn lên nó cắn, giữ chỗ, truyền bệnh.', 'Wild behaviour stays: once grown it bites, guards and may spread disease.'),
              q('Mua bán thú hoang là trái luật; báo số 1800 1522.', 'Trading wild animals is illegal; report it to 1800 1522.')
            ],
            model: q('Đừng mua nha. Khỉ con phải học từ mẹ và bầy, người ta bắt nó thường là giết mẹ nó. Chó đã sống với người hàng vạn năm, còn khỉ vẫn là thú hoang, lớn lên nó cắn và giữ chỗ. Mua bán như vậy trái luật. Mình chụp lại bài rao rồi gọi 1800 1522 đi.', 'Please do not. A baby monkey must learn from its mother and troop, and catching it often means killing her. Dogs have lived with us for many thousands of years; a monkey is still wild and will bite once grown. The trade is illegal. Let us save the advert and call 1800 1522.'),
            explain: q('Số 1800 1522 là đường dây nóng miễn phí về bảo vệ thú hoang ở Việt Nam. Chụp màn hình bài rao trước khi gọi.', '1800 1522 is a free wildlife protection hotline in Viet Nam. Take a screenshot of the advert before you call.')
          }
        ],
        mission: q('Chọn một con vật quanh nhà: mèo, chim sẻ, kiến. Ngồi yên xem mười phút, ghi lại từng việc nó làm. Việc nào con nghĩ là có sẵn, việc nào là học?', 'Pick an animal near home: a cat, a sparrow, ants. Sit still for ten minutes and note each thing it does. Which do you think are inborn, which learned?')
      },
      review: {
        cards: [
          { id: 'b11bh-r1', front: q('Làm sao biết một tập tính là bẩm sinh?', 'How can you tell a behaviour is inborn?'), back: q('Nuôi cách li từ bé mà nó vẫn làm đúng.', 'Raised alone from birth, the animal still does it right.') },
          { id: 'b11bh-r2', front: q('Quen nhờn là gì?', 'What is habituation?'), back: q('Thôi phản ứng với kích thích lặp lại mà vô hại.', 'Ceasing to respond to a repeated harmless cue.') },
          { id: 'b11bh-r3', front: q('In vết xảy ra lúc nào?', 'When does imprinting happen?'), back: q('Trong ít giờ đầu đời của con non.', 'In the first hours of a young animal’s life.') },
          { id: 'b11bh-r4', front: q('Pavlov làm chó chảy nước miếng khi nghe chuông bằng cách nào?', 'How did Pavlov make a bell cause drooling?'), back: q('Rung chuông rồi cho ăn, lặp lại nhiều lần.', 'He rang it before feeding, again and again.') },
          { id: 'b11bh-r5', front: q('Gặp chó gầm gừ thì làm gì?', 'A dog growls at you. What do you do?'), back: q('Đứng yên, không nhìn vào mắt nó, lùi chậm.', 'Stand still, avoid its eyes, back away slowly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

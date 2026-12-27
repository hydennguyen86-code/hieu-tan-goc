/* Lesson: b11-breathing — Hô hấp ở động vật (Sinh học 11, Chương 1, Bài 9). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-breathing/gas-lab'].model, D = M.draw;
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

  var figHook = card(fish(74, 56) + path('M20,100 H150', INK, 6) + big(214, 74, 'O₂', BLUE, 34) + big(330, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDiffuse = card(dots([[34, 30], [66, 44], [30, 64], [64, 78], [34, 98], [96, 28], [100, 62], [94, 96]], '#38bdf8') + path('M150,14 V110', '#f472b6', 9) + go(172, 62, 232, 62, BLUE) + dots([[268, 40], [310, 84]], '#38bdf8') + path('M246,14 H380 M246,110 H380', '#ef4444', 6), 124);
  var figGood = card(path('M24,96 V34 H46 V84 H68 V34 H90 V84 H112 V34 H134 V96', '#f472b6', 7) + sep(166) + path('M196,18 V106', '#f472b6', 5) + path('M222,18 V106', '#ef4444', 14) + sep(256) + drop(310, 40) + drop(290, 80) + drop(332, 80), 124);
  var figFlow = card(go(24, 34, 120, 34, BLUE) + go(280, 34, 376, 34, BLUE) + path('M24,62 H376', '#f472b6', 6) + go(24, 92, 120, 92, RED) + go(280, 92, 376, 92, RED) + big(200, 44, 'O₂', BLUE, 27) + big(200, 102, 'O₂', RED, 27), 126);

  /* learning part 2 */
  var figSkin = card(worm(80, 62) + go(80, 14, 80, 40, BLUE) + go(170, 20, 142, 44, BLUE) + sep(206) + path('M236,46 H376', '#f472b6', 9) + path('M236,86 H376', '#ef4444', 11) + drop(306, 26), 124);
  var figTubes = card(insect(84, 56) + sep(164) + path('M196,62 H262 M262,62 L300,32 M262,62 L300,92 M300,32 L330,22 M300,32 L330,44 M300,92 L330,80 M300,92 L330,102', '#0369a1', 6) + dots([[346, 22], [346, 46], [346, 78], [346, 102]], '#fdba74'), 124);
  var figGill = card(fish(64, 62) + sep(134) + go(158, 34, 376, 34, BLUE) + path('M158,62 H376', '#f472b6', 6) + go(376, 92, 158, 92, RED), 126);

  /* learning part 3 */
  var figLung = card(lungs(66, 62) + sep(136) + sacs(196, 62) + go(236, 62, 272, 62, BLUE) + path('M288,46 Q330,30 372,46 M288,82 Q330,98 372,82', '#ef4444', 7) + dot(330, 62, 12, '#ef4444'), 124);
  var figBird = card('<path d="M30,70 Q60,30 110,54 L136,44 L124,66 Q104,98 64,92 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + dot(118, 54, 3, INK) + sep(166) + dot(206, 62, 18, '#bae6fd') + go(230, 62, 258, 62, BLUE) + '<rect x="268" y="42" width="44" height="40" rx="8" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + go(322, 62, 346, 62, BLUE) + dot(368, 62, 16, '#bae6fd'), 124);

  /* questions */
  var figC1 = card(tile(24, 30, 160, 78, '#93c5fd') + fish(104, 74) + big(236, 74, '35 °C', RED, 27) + big(344, 84, '?', RED, 54), 126);
  var figC2 = card(path('M90,20 V104', '#15803d', 9) + '<ellipse cx="54" cy="46" rx="34" ry="11" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><ellipse cx="126" cy="46" rx="34" ry="11" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + big(230, 74, '70 cm', INK, 26) + big(344, 84, '?', RED, 54), 126);
  var figP1 = card(lungs(80, 62) + go(150, 62, 196, 62, INK) + path('M30,112 Q80,98 130,112', '#b45309', 6) + big(320, 84, '?', RED, 54), 126);
  var figP2 = card(sun(54, 50) + worm(150, 78) + path('M94,102 H214', '#94a3b8', 7) + big(320, 84, '?', RED, 54), 126);
  var figP3 = card(go(30, 40, 216, 40, BLUE) + path('M30,62 H216', '#f472b6', 6) + go(216, 86, 30, 86, RED) + big(320, 84, '?', RED, 54), 126);
  var figP4 = card(lungs(54, 62) + big(160, 46, '500', INK, 28) + big(160, 100, '150', RED, 28) + big(246, 73, '× 12', INK, 28) + big(344, 84, '?', RED, 54), 126);
  var figP5 = card(sacs(66, 62) + sep(130) + dot(196, 62, 26, '#ef4444') + sep(262) + path('M330,16 V72 M330,72 L304,104 M330,72 L356,104', '#0369a1', 10), 124);
  var figP6 = card(go(24, 38, 80, 38, BLUE) + big(128, 47, '21%', BLUE, 27) + go(80, 88, 24, 88, INK) + big(128, 98, '16%', INK, 27) + big(232, 73, '100 L', INK, 27) + big(344, 84, '?', RED, 54), 126);
  var figA1 = card(path('M24,60 L90,16 L156,60 M36,54 V108 H144 V54', INK, 5) + tile(62, 74, 50, 28, '#fbbf24') + big(222, 74, 'CO', RED, 32) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(24, 58, 170, 22, '#fcd34d') + [44, 76, 108, 140, 172].map(function (x) { return dot(x, 100, 11, '#fcd9b6') + dot(x, 38, 11, '#93c5fd'); }).join('') + big(320, 84, '?', RED, 54), 126);
  var figA3 = card('<rect x="30" y="50" width="84" height="26" rx="10" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + tile(114, 56, 18, 14, '#cbd5e1') + [[158, 52], [180, 36], [186, 66]].map(function (p) { return dot(p[0], p[1], 12, '#e2e8f0'); }).join('') + lungs(256, 62) + big(352, 84, '?', RED, 54), 126);
  var figSummary = card(worm(56, 62) + insect(162, 60) + fish(262, 62) + lungs(354, 62), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-breathing',
    version: 1,
    minutes: 45,
    summary: q('Giun, ong, cá, chim và con thở bằng những bộ phận rất khác nhau, nhưng cùng theo một luật: mặt trao đổi phải rộng, mỏng, ẩm và luôn có dòng chảy.', 'Worms, bees, fish, birds and you breathe with very different parts, yet by one rule: the surface must be wide, thin, moist and always have flow.'),
    terms: [q('bề mặt trao đổi khí', 'gas exchange surface'), q('ống khí', 'tracheae'), q('mang', 'gills'), q('phế nang', 'alveoli'), q('thông khí', 'ventilation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 9: Hô hấp ở động vật', 'Grade 11 biology: breathing in animals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bOHEyiAL4hg' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Trao đổi khí ở các loài động vật (tiếng Anh)', 'Gas exchange in different animals'), url: 'https://www.youtube.com/watch?v=LXGG-HgtJoI' }
    ],
    steps: {
      hook: {
        scenario: q('Con cá chép nhảy khỏi chậu, há miệng ngáp trên sàn. Quanh nó không khí nhiều oxygen hơn nước tới vài chục lần.', 'A carp leaps out of its tub and gapes on the floor. The air around it holds dozens of times more oxygen than water.'),
        prompt: q('Vì sao nó lại ngạt?', 'So why does it suffocate?'),
        figure: { svg: figHook, alt: q('Con cá trên sàn, xung quanh là O₂, và dấu hỏi.', 'A fish on the floor, O₂ around it, and a question mark.') },
        options: [
          { text: q('Không khí là chất độc với cá', 'Air is poison to fish') },
          { text: q('Cá không cần oxygen', 'Fish do not need oxygen') },
          { text: q('Phiến mang xẹp, dính vào nhau', 'Its gill plates collapse and stick') }
        ],
        answer: 2,
        reveal: q('Trong nước, hàng trăm phiến mang mỏng nổi xoè ra như trang sách. Lên cạn chúng xẹp lại thành một mảng và khô dần. Oxygen đầy quanh nó, nhưng cửa vào gần như đóng hết.', 'In water hundreds of thin gill plates float apart like pages. On land they collapse into one lump and dry. Oxygen is everywhere, but almost every door is shut.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-breathing/gas-lab',
        tasks: [
          { id: 'b11br-t1', auto: true, text: q('Mở Thở bằng gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it breathes. Get 4 cases right on the first guess.') },
          { id: 'b11br-t2', auto: true, text: q('Mở Nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow. Get 4 cases right on the first guess.') },
          { id: 'b11br-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ong và cá đưa oxygen tới cơ khác nhau ra sao?', 'Answer for yourself, then tick: how do bees and fish differ in getting oxygen to muscle?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một luật cho mọi loài', 'One rule for all'),
            items: [
              { svg: figDiffuse, alt: q('Nhiều O₂ ngoài, ít O₂ trong; O₂ đi qua màng.', 'Much O₂ outside, little inside; O₂ crosses the membrane.'), text: q('Khí tự đi từ chỗ nhiều sang chỗ ít, qua một **bề mặt trao đổi**. O₂ vào, CO₂ ra, không tốn ATP.', 'Gas moves by itself from more to less across an **exchange surface**. O₂ enters and CO₂ leaves, at no cost in ATP.') },
              { svg: figGood, alt: q('Mặt gấp nếp rộng; lớp mỏng sát mạch máu; ẩm.', 'A folded wide surface; a thin layer beside blood; moist.'), text: q('Bề mặt tốt thì **rộng**, **mỏng**, **ẩm**, và có nhiều mạch máu sát bên.', 'A good surface is **wide**, **thin** and **moist**, with many blood vessels right beside it.') },
              { svg: figFlow, alt: q('Dòng khí và dòng máu cùng chảy hai bên màng.', 'Air and blood flow on either side of the membrane.'), text: q('Hai bên phải luôn chảy: khí mới tới, máu mới tới. Đứng yên thì hết chênh lệch, khí ngừng qua.', 'Both sides must keep flowing: fresh air, fresh blood. Stand still and the difference ends, so gas stops crossing.') }
            ]
          },
          { type: 'check', question: mc('b11br-c1', 'predict',
            q('Trưa hè, nước ao lên 35 °C. Nước ấm giữ được ít oxygen hơn nước mát. Cá trong ao sẽ làm gì?', 'On a summer noon the pond reaches 35 °C. Warm water holds less oxygen than cool. What will the fish do?'),
            [
              [q('Thở chậm hẳn lại vì nước ấm rất dễ chịu', 'Breathe slower, as warmth is pleasant'), q('Nước ấm làm cơ thể cá cần ít hay nhiều oxygen hơn?', 'Does a warmer body need less or more oxygen?')],
              [q('Đớp ở mặt nước, quạt mang nhanh hơn', 'Gulp at the surface and fan gills faster'), q('Lớp nước sát mặt giàu oxygen nhất.', 'The top layer of water holds the most oxygen.'), true],
              [q('Lặn sát bùn, nơi oxygen nhiều nhất', 'Dive to the mud, where oxygen is richest'), q('Oxygen vào ao từ đáy hay từ mặt?', 'Does oxygen enter a pond from below or above?')],
              [q('Vẫn thế, vì cá tự làm ra oxygen', 'Nothing, as fish make their own oxygen'), q('Cá có quang hợp không?', 'Do fish photosynthesise?')]
            ],
            q('Người nuôi cá thấy cá nổi đầu là bật quạt nước ngay. Quạt đánh nước lên để oxygen tan vào thêm.', 'When farmers see fish gasping at the top, they switch on paddle wheels, which splash in more oxygen.'),
            { svg: figC1, alt: q('Con cá trong ao 35 °C.', 'A fish in a 35 °C pond.') }) },
          {
            type: 'chain',
            title: q('Da, ống, mang', 'Skin, tubes, gills'),
            items: [
              { svg: figSkin, alt: q('Con giun; khí qua da ẩm vào mạch máu.', 'A worm; gas crosses wet skin into blood.'), text: q('Con vật nhỏ hoặc dẹp thở **qua da**: giun, thuỷ tức. Da phải luôn ẩm để khí tan vào.', 'Small or flat animals breathe **through skin**: worms, hydras. It must stay moist so gas can dissolve.') },
              { svg: figTubes, alt: q('Lỗ thở dẫn vào ống chia nhánh tới từng tế bào.', 'Breathing holes lead to tubes branching to each cell.'), text: q('Côn trùng có **ống khí** chia nhánh tới từng tế bào. Khí đi thẳng, không nhờ máu.', 'Insects have **air tubes** branching to every cell. Air goes direct, without help from blood.') },
              { svg: figGill, alt: q('Nước và máu chảy ngược chiều nhau trong mang.', 'Water and blood flow opposite ways in a gill.'), text: q('Cá, tôm có **mang**. Ở cá xương, nước chảy một chiều, ngược chiều máu, lấy được phần lớn oxygen trong nước.', 'Fish and shrimp have **gills**. In bony fish water flows one way, against the blood, giving up most of its oxygen.') }
            ]
          },
          { type: 'check', question: mc('b11br-c2', 'explain',
            q('Xưa có loài giống chuồn chuồn sải cánh 70 cm, khi không khí giàu oxygen hơn nay. Giờ không còn côn trùng to vậy. Lời giải thích nào hợp nhất?', 'Dragonfly-like insects once spanned 70 cm, when air was richer in oxygen. None that big live now. Which explanation fits best?'),
            [
              [q('Côn trùng ngày nay không cần oxygen', 'Insects today need no oxygen'), q('Nhốt dế trong lọ thật kín thì sao?', 'What happens to a cricket in a sealed jar?')],
              [q('Chuồn chuồn ngày nay thở bằng phổi', 'Dragonflies now breathe with lungs'), q('Hàng lỗ dọc bụng chúng dẫn vào đâu?', 'Where do the holes along the belly lead?')],
              [q('Ống khí chỉ đưa oxygen đi được đoạn ngắn', 'Air tubes carry oxygen only a short way'), q('Thân to thì tế bào ở sâu bị đói oxygen.', 'In a big body the deep cells would starve of oxygen.'), true],
              [q('Trọng lực Trái Đất nay mạnh hơn xưa', 'Gravity is stronger now than back then'), q('Khối lượng Trái Đất có thay đổi nhiều không?', 'Has the Earth’s mass changed much?')]
            ],
            q('Các nhà khoa học còn xét thêm một lí do: chim xuất hiện và săn côn trùng to. Một chuyện có thể có nhiều nguyên nhân.', 'Scientists weigh another reason too: birds appeared and hunted large insects. One event can have several causes.'),
            { svg: figC2, alt: q('Côn trùng sải cánh 70 cm.', 'An insect with a 70 cm wingspan.') }) },
          {
            type: 'chain',
            title: q('Phổi', 'Lungs'),
            items: [
              { svg: figLung, alt: q('Phổi, chùm phế nang, mạch máu có hồng cầu.', 'Lungs, a cluster of alveoli, a vessel with a red cell.'), text: q('Phổi người có hàng trăm triệu **phế nang**, rộng gần bằng sân cầu lông. Cơ hoành, cơ sườn làm ngực nở để hút khí.', 'Human lungs hold hundreds of millions of **alveoli**, nearly a badminton court in all. Diaphragm and rib muscles widen the chest to draw air.') },
              { svg: figBird, alt: q('Khí từ túi khí sau qua phổi tới túi khí trước.', 'Air from rear sacs through the lung to front sacs.'), text: q('Chim có thêm **túi khí**. Khí giàu oxygen qua phổi cả lúc hít vào lẫn lúc thở ra, nên bay cao được.', 'Birds add **air sacs**. Oxygen-rich air crosses the lungs on both breathing in and out, so they can fly high.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ta xếp mỗi loài một kiểu cho gọn. Ếch thở bằng cả phổi lẫn da; cá rô đồng có mang và thêm cơ quan thở khí trời.', 'We give each animal one type for neatness. Frogs use lungs and skin; climbing perch have gills plus an air-breathing organ.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Giun, côn trùng, cá, phổi.', 'A worm, an insect, a fish, lungs.') },
        keyPoints: [
          { svg: figGood, alt: q('Rộng, mỏng, ẩm.', 'Wide, thin, moist.'), text: q('Mặt trao đổi khí: rộng, mỏng, ẩm, luôn có dòng chảy.', 'Exchange surface: wide, thin, moist, always with flow.') },
          { svg: figTubes, alt: q('Ống khí.', 'Air tubes.'), text: q('Da, ống khí, mang, phổi: bốn cách theo cùng một luật.', 'Skin, tubes, gills, lungs: four ways, one rule.') },
          { svg: figGill, alt: q('Hai dòng ngược chiều.', 'Two opposite flows.'), text: q('Dòng ngược chiều giúp cá vắt gần hết oxygen của nước.', 'Opposite flows let fish wring most oxygen from water.') }
        ],
        links: [
          { lesson: 'b11-digestion', note: q('Ruột cũng cần mặt rộng, mỏng để hấp thụ.', 'The gut also needs a wide, thin surface to absorb.') },
          { lesson: 'b10-respiration', note: q('Oxygen vào tế bào để làm gì.', 'What oxygen does once inside a cell.') }
        ]
      },
      practice: {
        questions: [
          mc('b11br-p1', 'find-error',
            q('Minh nói: “Khi hít vào, phổi tự phồng lên nên không khí mới ùa vào.” Minh sai ở đâu?', 'Minh says: “When we breathe in, the lungs swell by themselves and so air rushes in.” What is wrong?'),
            [
              [q('Không khí vào qua da ngực trước', 'Air first enters through chest skin'), q('Bịt mũi và miệng thì sao?', 'What if nose and mouth are shut?')],
              [q('Hít vào không cần cơ nào hết', 'Breathing in needs no muscle at all'), q('Vì sao ho nhiều thì đau tức ngực?', 'Why does the chest ache after much coughing?')],
              [q('Máu dồn vào làm phổi phồng to', 'Blood pours in and swells the lungs'), q('Trong phế nang chứa khí hay máu?', 'Do alveoli hold air or blood?')],
              [q('Phổi không có cơ, lồng ngực kéo nó nở', 'Lungs have no muscle; the chest pulls them'), q('Ngực nở, áp suất trong phổi giảm, khí vào.', 'The chest widens, pressure falls, and air flows in.'), true]
            ],
            q('Vì vậy vết thương thủng ngực rất nguy hiểm: khí lọt vào quanh phổi, ngực vẫn nở mà phổi thì xẹp.', 'So a hole in the chest is grave: air leaks in around the lung, the chest still widens but the lung collapses.'),
            { svg: figP1, alt: q('Hai lá phổi và cơ hoành.', 'Two lungs and the diaphragm.') }),
          mc('b11br-p2', 'what-if',
            q('Sau mưa đêm, giun bò lên mặt đường. Sáng ra nắng gắt, da giun khô lại. Giun sẽ thế nào?', 'After night rain a worm crawls onto the road. Morning sun dries its skin. What happens to the worm?'),
            [
              [q('Chuyển sang thở bằng miệng', 'It switches to breathing by mouth'), q('Giun có phổi nối với miệng không?', 'Does a worm have lungs joined to its mouth?')],
              [q('Thở dễ hơn, vì khô thì thoáng', 'It breathes more easily, being dry and airy'), q('Oxygen cần tan vào đâu trước khi qua da?', 'What must oxygen dissolve in before crossing skin?')],
              [q('Ngạt, dù xung quanh đầy không khí', 'It suffocates with air all around'), q('Da khô thì khí không tan để thấm vào.', 'With dry skin, gas cannot dissolve and seep in.'), true],
              [q('Mọc vảy để giữ nước', 'It grows scales to hold water'), q('Một buổi sáng có đủ để đổi da không?', 'Is one morning enough to change skin?')]
            ],
            q('Thấy giun trên đường nắng, con nhúng tay ướt rồi thả nó về chỗ đất ẩm có bóng râm là cứu được.', 'If you see a worm on a sunny road, wet your hand and move it to damp shaded soil. That saves it.'),
            { svg: figP2, alt: q('Con giun trên đường dưới nắng.', 'A worm on a road in the sun.') }),
          mc('b11br-p3', 'explain',
            q('Trong mang cá, máu chảy ngược chiều với nước. Nếu chảy cùng chiều, cá chỉ lấy được khoảng một nửa oxygen. Ngược chiều hơn ở chỗ nào?', 'In fish gills blood flows against the water. If both flowed the same way, only about half the oxygen could be taken. Why is opposite better?'),
            [
              [q('Nước đẩy cho máu chạy nhanh hơn', 'Water pushes the blood along faster'), q('Hai dòng ngược nhau thì đẩy hay cản?', 'Do opposite flows push or resist?')],
              [q('Chỗ nào nước cũng còn giàu oxygen hơn máu', 'Water is richer than blood at every point'), q('Còn chênh lệch là khí còn đi qua.', 'While there is a difference, gas keeps crossing.'), true],
              [q('Nước chảy ngược thì chứa nhiều oxygen hơn hẳn', 'Water flowing backwards carries far more oxygen'), q('Hướng chảy có đổi lượng khí tan trong nước không?', 'Does direction change how much gas is dissolved?')],
              [q('Máu đứng yên nên có nhiều thời gian', 'The blood stands still and has more time'), q('Tim cá có ngừng bơm không?', 'Does the heart stop pumping?')]
            ],
            q('Kĩ sư chép lại ý này trong bộ trao đổi nhiệt: hai dòng ngược nhau lấy lại được nhiều nhiệt hơn hẳn.', 'Engineers copy this in heat exchangers: opposite flows recover far more heat.'),
            { svg: figP3, alt: q('Dòng nước và dòng máu ngược chiều.', 'Water and blood in opposite directions.') }),
          {
            id: 'b11br-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lần con hít 500 mL khí, 150 mL nằm lại ở đường dẫn khí. Con thở 12 lần mỗi phút. Mỗi phút có bao nhiêu mL khí mới tới phế nang?', 'You breathe in 500 mL each time and 150 mL stays in the airways. You take 12 breaths a minute. How many mL of fresh air reach the alveoli each minute?'),
            figure: { svg: figP4, alt: q('500 và 150, nhân 12.', '500 and 150, times 12.') },
            answer: 4200, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 6000, feedback: q('Có phải tất cả khí hít vào đều tới phế nang không?', 'Does all the air you take in reach the alveoli?') },
              { value: 350, feedback: q('Đó là một lần thở. Còn cả phút?', 'That is one breath. What about a whole minute?') }
            ],
            wrongFeedback: q('Tìm phần tới được phế nang trong một lần thở trước.', 'First find what reaches the alveoli in one breath.'),
            hint: q('Bớt phần nằm lại, rồi mới nhân số lần.', 'Remove what stays behind, then multiply by the breaths.'),
            explain: q('(500 − 150) × 12 = 4200 mL. Thở nông và nhanh thì phần nằm lại chiếm gần hết, nên khi mệt con hãy thở sâu, chậm.', '(500 − 150) × 12 = 4200 mL. With shallow fast breaths the wasted part takes nearly all, so when tired breathe deep and slow.')
          },
          {
            id: 'b11br-p5', type: 'order', kind: 'predict',
            prompt: q('Một phân tử oxygen đi từ không khí vào máu con. Xếp thứ tự.', 'An oxygen molecule travels from the air into your blood. Put it in order.'),
            figure: { svg: figP5, alt: q('Chùm phế nang, hồng cầu, khí quản chia nhánh.', 'Alveoli, a red cell, a branching windpipe.') },
            items: [
              { text: q('Qua mũi, xuống khí quản', 'Through the nose, down the windpipe') },
              { text: q('Vào phế quản nhỏ dần', 'Into ever narrower bronchi') },
              { text: q('Tới phế nang, tan vào lớp ẩm', 'To an alveolus, dissolving in its moist lining') },
              { text: q('Thấm qua vách, gắn vào hemoglobin', 'Through the wall, binding to haemoglobin') }
            ],
            wrongFeedback: q('Phế nang ở cuối đường ống. Hồng cầu ở trong hay ngoài phế nang?', 'Alveoli are at the end of the tubes. Are red cells inside or outside them?'),
            hint: q('Ống to trước, ống nhỏ sau, rồi túi, rồi máu.', 'Big tube, small tubes, sac, then blood.'),
            explain: q('Mũi lọc bụi, làm ấm và ẩm khí trước khi xuống phổi. Vì vậy ngoài trời lạnh, thở bằng mũi ít rát họng hơn miệng.', 'The nose filters, warms and moistens air first. That is why nose breathing in cold weather hurts the throat less than mouth breathing.')
          },
          mc('b11br-p6', 'compute',
            q('Khí hít vào có 21% oxygen, khí thở ra còn 16%. Con thở qua phổi 100 lít khí. Cơ thể giữ lại khoảng bao nhiêu lít oxygen?', 'Air breathed in is 21% oxygen; air breathed out is 16%. You breathe 100 litres. About how many litres of oxygen does the body keep?'),
            [
              [q('5 lít', '5 litres'), q('Hiệu của hai lượng là phần đã vào máu.', 'The difference is what went into the blood.'), true],
              [q('16 lít', '16 litres'), q('Đó là phần ra hay phần giữ lại?', 'Is that what leaves or what stays?')],
              [q('21 lít', '21 litres'), q('Khí thở ra còn oxygen không?', 'Is there still oxygen in the air you breathe out?')],
              [q('37 lít', '37 litres'), q('Vào và ra thì cộng hay trừ?', 'In and out: add or subtract?')]
            ],
            q('21 − 16 = 5 lít. Khí thở ra vẫn còn 16% oxygen, nên thổi ngạt mới cứu được người ngừng thở.', '21 − 16 = 5 litres. Breath still holds 16% oxygen, which is why rescue breaths can save someone.'),
            { svg: figP6, alt: q('Vào 21%, ra 16%, 100 lít.', 'In 21%, out 16%, 100 litres.') })
        ]
      },
      apply: {
        intro: q('Máy phát điện đêm bão, quầy cơm đông khách, một lời mời khó từ chối.', 'A generator on a stormy night, a busy lunch counter, an offer that is hard to refuse.'),
        questions: [
          mc('b11br-a1', 'real-world',
            q('Bão làm mất điện. Nhà định chạy máy phát điện chạy xăng để sáng cả đêm. Đặt máy ở đâu?', 'A storm cuts the power. The family plans to run a petrol generator all night. Where should it go?'),
            [
              [q('Ngoài trời, xa cửa sổ và cửa ra vào', 'Outdoors, far from windows and doors'), q('Khói máy có CO, khí không màu, không mùi.', 'The exhaust holds CO, a gas with no colour or smell.'), true],
              [q('Trong bếp, mở hé cửa sổ là đủ thoáng', 'In the kitchen with a window slightly open'), q('Máy nhả khí cả đêm, khe cửa hẹp có kịp thoát không?', 'With exhaust all night, can a small gap keep up?')],
              [q('Trong nhà tắm, đóng cửa cho đỡ ồn', 'In the bathroom, door shut against the noise'), q('Khí có luồn qua khe cửa không?', 'Can gas slip under a door?')],
              [q('Ở phòng khách, bật thêm quạt máy', 'In the living room with a fan on'), q('Quạt đưa khí ra ngoài hay chỉ trộn đều?', 'Does a fan remove the gas or just mix it?')]
            ],
            q('CO bám vào hemoglobin chặt hơn oxygen khoảng 200 lần, chiếm hết chỗ. Nhức đầu, buồn nôn cùng lúc cả nhà: ra ngoài ngay, gọi 115.', 'CO grips haemoglobin some 200 times more tightly than oxygen and takes every seat. If the whole family has headache and nausea: get out at once and call 115.'),
            { svg: figA1, alt: q('Máy phát điện trong nhà và khí CO.', 'A generator indoors and CO gas.') }),
          mc('b11br-a2', 'connect',
            q('Quán cơm muốn phục vụ nhanh: quầy thật dài, khách đứng sát quầy, món mới ra liên tục, ai xong đi ngay. Giống điều gì trong bài?', 'A lunch shop wants speed: a very long counter, customers right up against it, fresh dishes all the time, people leaving at once. What in the lesson is like this?'),
            [
              [q('Côn trùng không cần máu để chở khí oxygen', 'Insects need no blood to carry air'), q('Quán có đưa cơm tới tận nhà từng người không?', 'Does the shop deliver to each home?')],
              [q('Chim có túi khí trước và sau', 'Birds have front and rear air sacs'), q('Chuyện này tả quầy cơm hay chỗ chứa cơm?', 'Is this about the counter or a store room?')],
              [q('Mũi làm ấm không khí', 'The nose warms the air'), q('Trong chuyện có gì được làm ấm không?', 'Does anything get warmed in the story?')],
              [q('Mặt trao đổi rộng, mỏng, có dòng chảy', 'A wide, thin surface with flow'), q('Quầy dài là rộng, đứng sát là mỏng.', 'A long counter is wide; standing close is thin.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người bán đưa cơm bằng tay, còn khí tự đi nhờ chênh lệch, không ai đưa.', 'The picture breaks at one point: staff hand over the food, but gas moves by itself because of a difference.'),
            { svg: figA2, alt: q('Quầy dài, người đứng hai bên.', 'A long counter with people on both sides.') }),
          {
            id: 'b11br-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn chìa thuốc lá điện tử: “Hơi nước có mùi thôi, thử một hơi đi, không hại phổi đâu.” Con trả lời thế nào?', 'A friend holds out a vape: “It is just flavoured steam. One puff will not hurt your lungs.” How do you answer?'),
            figure: { svg: figA3, alt: q('Thuốc lá điện tử, khói, lá phổi.', 'A vape, its cloud, and lungs.') },
            points: [
              q('Đó không chỉ là hơi nước: có nicotine, hạt mịn, hoá chất tạo mùi.', 'It is not just steam: it has nicotine, fine particles and flavouring chemicals.'),
              q('Chúng làm viêm mặt trao đổi mỏng manh trong phổi.', 'They inflame the delicate exchange surface in the lungs.'),
              q('Nicotine gây nghiện nhanh ở tuổi mới lớn; từ chối rõ ràng.', 'Nicotine hooks teenagers fast; say no clearly.')
            ],
            model: q('Mình không thử đâu. Đó không chỉ là hơi nước: trong đó có nicotine, hạt mịn và hoá chất tạo mùi, chúng làm viêm lớp mỏng nơi oxygen vào máu. Nicotine lại gây nghiện rất nhanh ở tuổi tụi mình. Bạn muốn bỏ thì mình đi cùng tới gặp thầy cô.', 'No thanks. It is not just steam: it holds nicotine, fine particles and flavouring chemicals that inflame the thin layer where oxygen enters blood. Nicotine hooks people our age very fast. If you want to quit, I will go with you to a teacher.'),
            explain: q('Việt Nam đã cấm thuốc lá điện tử từ năm 2025. Từ chối một câu ngắn rồi đổi chuyện thường dễ hơn tranh cãi.', 'Viet Nam has banned vapes since 2025. A short no and a change of subject is often easier than an argument.')
          }
        ],
        mission: q('Đếm nhịp thở trong một phút lúc ngồi yên. Nhảy tại chỗ một phút rồi đếm lại. Tăng mấy lần, và mất bao lâu mới trở về như cũ?', 'Count your breaths for one minute at rest. Jump on the spot for a minute and count again. How many times faster is it, and how long until it returns to normal?')
      },
      review: {
        cards: [
          { id: 'b11br-r1', front: q('Mặt trao đổi khí tốt có đặc điểm gì?', 'What makes a good gas exchange surface?'), back: q('Rộng, mỏng, ẩm, nhiều mạch máu, luôn có dòng chảy.', 'Wide, thin, moist, rich in blood vessels, always flowing.') },
          { id: 'b11br-r2', front: q('Côn trùng đưa oxygen tới tế bào bằng gì?', 'How do insects get oxygen to cells?'), back: q('Bằng ống khí chia nhánh, không nhờ máu.', 'By branching air tubes, not blood.') },
          { id: 'b11br-r3', front: q('Vì sao cá ngạt trên cạn?', 'Why do fish suffocate on land?'), back: q('Phiến mang xẹp, dính và khô nên mặt trao đổi mất gần hết.', 'Gill plates collapse, stick and dry, so almost no surface is left.') },
          { id: 'b11br-r4', front: q('Không khí vào phổi nhờ đâu?', 'What makes air enter the lungs?'), back: q('Cơ hoành và cơ sườn làm ngực nở, áp suất trong phổi giảm.', 'Diaphragm and rib muscles widen the chest, lowering lung pressure.') },
          { id: 'b11br-r5', front: q('Vì sao khí CO nguy hiểm?', 'Why is CO dangerous?'), back: q('Nó chiếm chỗ của oxygen trên hemoglobin mà không có mùi.', 'It takes oxygen’s place on haemoglobin and has no smell.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

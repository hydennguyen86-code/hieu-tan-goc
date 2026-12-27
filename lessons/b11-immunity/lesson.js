/* Lesson: b11-immunity — Miễn dịch ở người và động vật (Sinh học 11, Chương 1, Bài 12). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-immunity/guard-lab'].model, D = M.draw;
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

  var figHook = card(germ(60, 62, 14) + go(94, 62, 140, 62, INK) + big(222, 72, '1970', INK, 30) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWall = card(germ(46, 40, 10) + germ(46, 90, 10) + path('M112,14 V112', '#b45309', 16) + path('M190,30 Q214,50 238,30 Q262,10 286,30 M190,62 Q214,82 238,62 Q262,42 286,62 M190,94 Q214,114 238,94 Q262,74 286,94', '#60a5fa', 5) + drop(340, 60), 124);
  var figEat = card('<path d="M150,62 L196,28 Q150,0 104,30 Q76,62 104,94 Q150,124 196,96 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + dot(116, 62, 11, '#f59e0b') + germ(212, 62, 9) + germ(280, 40, 9) + germ(320, 86, 9), 126);
  var figFever = card(path('M50,20 V74', '#cbd5e1', 18) + dot(50, 90, 18, RED) + path('M50,88 V40', RED, 8) + big(130, 73, '39 °C', RED, 27) + sep(200) + tile(226, 38, 150, 46, '#fecaca') + path('M240,110 L252,92 M290,110 L296,92 M340,110 L342,92', '#ef4444', 5), 124);

  /* learning part 2 */
  var figKey = card(germ(70, 62, 17) + wye(150, 58) + sep(196) + dot(240, 40, 16, '#bfdbfe') + dot(296, 40, 16, '#fbcfe8') + dot(352, 40, 16, '#bbf7d0') + dot(296, 92, 16, '#fbcfe8') + path('M296,58 V74', INK, 5) + dot(330, 92, 16, '#fbcfe8') + path('M308,52 L320,76', INK, 5), 124);
  var figAnti = card(dot(54, 62, 28, '#bfdbfe') + go(90, 62, 128, 62, BLUE) + wye(164, 36) + wye(208, 78) + wye(248, 36) + germ(330, 62, 16) + wye(290, 88), 124);
  var figKill = card(dot(86, 62, 36, '#fda4af') + go(130, 62, 176, 62, RED) + '<circle cx="246" cy="62" r="46" fill="#fed7aa" stroke="' + INK + '" stroke-width="3" stroke-dasharray="14 10"/>' + germ(246, 62, 12), 126);

  /* learning part 3 */
  var figMemory = card(path('M30,106 H376 M30,106 V16', INK, 4) + path('M46,100 H90 Q120,96 136,78 Q156,74 180,98', '#d97706', 6) + path('M214,98 Q236,94 246,28 Q270,18 366,44', '#16a34a', 6), 124);
  var figVaccine = card(needle(46, 62) + sep(166) + '<circle cx="220" cy="62" r="16" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3" stroke-dasharray="6 5"/>' + go(250, 62, 290, 62, INK) + dot(324, 44, 15, '#bfdbfe') + dot(358, 74, 15, '#bfdbfe'), 124);

  /* questions */
  var figC1 = card(path('M30,62 H180', '#fcd9b6', 40) + path('M100,42 L112,82', RED, 7) + dot(130, 62, 9, '#ef4444') + germ(214, 62, 9) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(needle(36, 62) + big(196, 73, '× 1', INK, 28) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M50,20 V74', '#cbd5e1', 18) + dot(50, 90, 18, RED) + path('M50,88 V36', RED, 8) + germ(130, 62, 12) + big(330, 84, '?', RED, 54), 126);
  var figP2 = card(dot(54, 62, 26, '#fef08a') + path('M30,38 L78,86 M78,38 L30,86', RED, 7) + go(92, 62, 126, 62, INK) + wye(156, 58) + dot(206, 62, 18, '#fda4af') + big(330, 84, '?', RED, 54), 126);
  var figP3 = card(dot(56, 40, 20, '#fcd9b6') + tile(32, 62, 48, 46, '#f9a8d4') + go(90, 80, 128, 80, INK) + wye(150, 46) + dot(184, 76, 15, '#fcd9b6') + big(330, 84, '?', RED, 54), 126);
  var figP4 = card(dot(34, 62, 13, '#bfdbfe') + go(56, 62, 88, 62, INK) + dot(112, 40, 13, '#bfdbfe') + dot(112, 86, 13, '#bfdbfe') + big(204, 73, '12 h', INK, 28) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(wye(66, 58) + sep(130) + germ(196, 62, 14) + sep(262) + '<path d="M344,62 L372,40 Q340,14 308,38 Q290,62 308,86 Q340,112 372,86 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>', 124);
  var figP6 = card([0, 1, 2, 3, 4].map(function (i) { return dot(36 + 34 * i, 62, 13, i < 4 ? '#86efac' : '#fca5a5'); }).join('') + big(254, 73, '15', INK, 30) + big(340, 84, '?', RED, 54), 126);
  var figA1 = card('<ellipse cx="66" cy="66" rx="36" ry="28" fill="#d6a56b" stroke="' + INK + '" stroke-width="3"/>' + path('M40,44 L30,18 L56,36 M92,44 L102,18 L76,36', INK, 4) + dot(54, 58, 4, INK) + dot(78, 58, 4, INK) + path('M52,80 L60,88 L66,80 L72,88 L80,80', INK, 4) + path('M130,74 H230', '#fcd9b6', 26) + dots([[170, 74], [190, 70]], '#ef4444') + big(330, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 26, 70, 72, '#fff') + dot(65, 54, 13, '#fcd9b6') + path('M46,84 Q65,64 84,84', INK, 4) + go(118, 62, 160, 62, INK) + dot(206, 42, 14, '#fcd9b6') + path('M206,58 V88 M188,68 H224 M206,88 L194,108 M206,88 L218,108', INK, 5) + big(330, 84, '?', RED, 54), 126);
  var figA3 = card(needle(36, 62) + big(196, 73, '38 °C', RED, 27) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(path('M46,20 V106', '#b45309', 16) + sep(92) + wye(148, 58) + sep(200) + dot(250, 62, 24, '#fda4af') + sep(300) + needle(322, 62).replace('H414', 'H384'), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-immunity',
    version: 1,
    minutes: 45,
    summary: q('Cơ thể có hàng rào chung chặn mọi thứ, và một đội quân nhắm riêng từng loại mầm bệnh rồi nhớ mặt nó nhiều năm. Vaccine là cách tập trước mà không phải bệnh.', 'Your body has general barriers for anything, plus an army that aims at one germ and remembers its face for years. A vaccine is practice without the illness.'),
    terms: [q('miễn dịch không đặc hiệu', 'innate immunity'), q('miễn dịch đặc hiệu', 'adaptive immunity'), q('kháng nguyên, kháng thể', 'antigen, antibody'), q('tế bào nhớ', 'memory cells')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 12: Miễn dịch ở người và động vật', 'Grade 11 biology: immunity in humans and animals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CLT7rk6LF1E' },
      { kind: 'video', lang: 'en', source: 'Science ABC', verified: '2026-12-27', title: q('Miễn dịch bẩm sinh và thu được (tiếng Anh)', 'Innate and adaptive immunity explained'), url: 'https://www.youtube.com/watch?v=PzunOgYHeyg' }
    ],
    steps: {
      hook: {
        scenario: q('Bà ngoại mắc sởi năm 1970. Mấy chục năm sau bà chăm cháu bị sởi suốt tuần mà không lây.', 'Grandma caught measles in 1970. Decades later she nursed a child with measles all week and did not catch it.'),
        prompt: q('Vì sao bà không bị nữa?', 'Why did she not get it again?'),
        figure: { svg: figHook, alt: q('Mầm bệnh, năm 1970 và dấu hỏi.', 'A germ, the year 1970 and a question mark.') },
        options: [
          { text: q('Virus sởi nay đã yếu đi', 'Measles is weaker nowadays') },
          { text: q('Người già không mắc sởi', 'Old people never get measles') },
          { text: q('Cơ thể bà còn nhớ mặt virus', 'Her body still remembers the virus') }
        ],
        answer: 2,
        reveal: q('Sau lần mắc đầu, một số tế bào ở lại canh chừng hàng chục năm. Gặp đúng virus cũ, chúng nhân lên rất nhanh và dọn sạch trước khi bà kịp sốt. Người già chưa từng mắc hay tiêm thì vẫn lây như thường.', 'After the first illness some cells stay on guard for decades. When the same virus returns they multiply fast and clear it before any fever. Old people never infected or vaccinated can still catch it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-immunity/guard-lab',
        tasks: [
          { id: 'b11im-t1', auto: true, text: q('Mở Ai ra tay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who acts. Get 4 cases right on the first guess.') },
          { id: 'b11im-t2', auto: true, text: q('Mở Gặp lần mấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Met before? Get 4 cases right on the first guess.') },
          { id: 'b11im-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao kháng thể không với tới virus đã chui vào tế bào?', 'Answer for yourself, then tick: why can antibodies not reach a virus inside a cell?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hàng rào chung', 'General barriers'),
            items: [
              { svg: figWall, alt: q('Mầm bệnh bị chặn trước bức tường, dòng nhầy và giọt acid.', 'Germs stopped by a wall, slime and a drop of acid.'), text: q('**Miễn dịch không đặc hiệu** có từ lúc sinh ra. Da, nước nhầy, nước mắt, acid dạ dày chặn mọi kẻ lạ như nhau.', '**Innate immunity** is there from birth. Skin, slime, tears and stomach acid stop every stranger alike.') },
              { svg: figEat, alt: q('Tế bào lớn há miệng nuốt mầm bệnh.', 'A large cell opens up and swallows germs.'), text: q('Kẻ nào lọt qua thì gặp **đại thực bào**: tế bào nuốt chửng mầm bệnh rồi tiêu hoá nó.', 'Anything that slips through meets **macrophages**: cells that swallow germs whole and digest them.') },
              { svg: figFever, alt: q('Nhiệt kế 39 °C và vùng da đỏ nóng.', 'A thermometer at 39 °C and hot red skin.'), text: q('**Viêm** kéo thêm máu và bạch cầu tới chỗ hở. **Sốt** làm nhiều mầm bệnh sinh sôi chậm lại.', '**Inflammation** draws extra blood and white cells to the breach. **Fever** slows the growth of many germs.') }
            ]
          },
          { type: 'check', question: mc('b11im-c1', 'predict',
            q('Con đứt tay lúc gọt xoài. Hôm sau quanh vết cắt đỏ, ấm và hơi sưng. Chuyện gì đang diễn ra?', 'You cut a finger peeling a mango. Next day the skin around it is red, warm and slightly swollen. What is going on?'),
            [
              [q('Máu bị hỏng và đọng lại dưới da', 'Spoiled blood is stuck under the skin'), q('Máu đọng thì ấm lên hay nguội đi?', 'Would stuck blood get warmer or cooler?')],
              [q('Mạch nở ra, bạch cầu kéo tới dọn dẹp', 'Vessels widen and white cells arrive'), q('Đỏ và ấm vì có thêm máu dồn về.', 'It is red and warm from the extra blood.'), true],
              [q('Kháng thể nhuộm đỏ da để báo động', 'Antibodies dye the skin red as an alarm'), q('Kháng thể có phải chất màu không?', 'Are antibodies a dye?')],
              [q('Nước xoài làm bỏng chỗ da bị đứt', 'Mango juice has burnt the cut skin'), q('Đứt tay do dao sạch thì có đỏ không?', 'Does a cut from a clean knife turn red?')]
            ],
            q('Rửa nước sạch, băng lại là đủ. Nếu vệt đỏ lan rộng, chảy mủ, hoặc con sốt thì phải đi khám.', 'Clean water and a plaster are enough. If the red spreads, pus appears or you get a fever, see a doctor.'),
            { svg: figC1, alt: q('Ngón tay bị cắt và mầm bệnh.', 'A cut finger and a germ.') }) },
          {
            type: 'chain',
            title: q('Đội quân nhắm riêng', 'An army that aims'),
            items: [
              { svg: figKey, alt: q('Mầm bệnh và chữ Y khớp nhau; một tế bào được chọn nhân lên.', 'A germ and a matching Y; one chosen cell multiplies.'), text: q('Mỗi mầm bệnh có dấu riêng, gọi là **kháng nguyên**. Trong hàng tỉ tế bào lympho, chỉ tế bào khớp dấu mới nhân lên.', 'Each germ carries its own marks, **antigens**. Among billions of lymphocytes, only those that fit multiply.') },
              { svg: figAnti, alt: q('Tế bào B thả nhiều chữ Y về phía mầm bệnh.', 'A B cell releases many Ys towards a germ.'), text: q('**Tế bào B** thả **kháng thể** vào máu. Chúng bám mầm bệnh ở ngoài tế bào, khoá nó lại chờ đại thực bào.', '**B cells** release **antibodies** into blood. These grip germs outside cells and hold them for macrophages.') },
              { svg: figKill, alt: q('Tế bào T tấn công tế bào có virus bên trong.', 'A T cell attacks a cell with a virus inside.'), text: q('**Tế bào T độc** diệt tế bào đã nhiễm virus. **Tế bào T hỗ trợ** ra hiệu cho cả hai cánh quân.', '**Killer T cells** destroy cells holding a virus. **Helper T cells** signal both branches to act.') }
            ]
          },
          { type: 'check', question: mc('b11im-c2', 'explain',
            q('Vaccine sởi tiêm hai mũi là bền nhiều năm. Vaccine cúm thì năm nào cũng nên tiêm lại. Vì sao khác nhau?', 'Two measles shots last for many years. The flu shot should be repeated every year. Why the difference?'),
            [
              [q('Vaccine cúm được làm cẩu thả hơn hẳn', 'Flu vaccine is made far more carelessly'), q('Hai loại có cùng phải qua kiểm định không?', 'Do both have to pass the same checks?')],
              [q('Cúm là vi khuẩn còn sởi là virus', 'Flu is a bacterium and measles a virus'), q('Cúm do loại mầm bệnh nào gây ra?', 'What kind of germ causes flu?')],
              [q('Virus cúm đổi dấu trên vỏ rất nhanh', 'Flu virus keeps changing its coat marks'), q('Trí nhớ cũ không khớp khuôn mặt mới.', 'The old memory does not fit the new face.'), true],
              [q('Cơ thể chỉ nhớ được một bệnh thôi', 'The body can remember only one illness'), q('Con đã tiêm ngừa được mấy bệnh rồi?', 'How many illnesses are you vaccinated against?')]
            ],
            q('Mỗi năm các phòng thí nghiệm khắp thế giới theo dõi chủng cúm đang lan rồi chọn lại thành phần vaccine.', 'Each year laboratories around the world track the spreading strains and choose the vaccine’s contents again.'),
            { svg: figC2, alt: q('Ống tiêm và số lần mỗi năm.', 'A syringe and shots per year.') }) },
          {
            type: 'chain',
            title: q('Trí nhớ', 'Memory'),
            items: [
              { svg: figMemory, alt: q('Lần đầu đường thấp và muộn; lần sau vọt cao ngay.', 'The first curve is low and late; the second shoots up.'), text: q('Lần đầu mất một tới hai tuần mới đủ kháng thể. **Tế bào nhớ** ở lại, nên lần sau nhanh và mạnh hơn nhiều.', 'The first time, enough antibody takes one to two weeks. **Memory cells** stay, so next time is far faster and stronger.') },
              { svg: figVaccine, alt: q('Ống tiêm, mảnh mầm bệnh vô hại, tế bào nhớ.', 'A syringe, a harmless germ piece, memory cells.'), text: q('**Vaccine** đưa vào mầm bệnh đã bất hoạt, làm yếu, hoặc chỉ một mẩu của nó. Đủ tạo trí nhớ, tránh được bệnh nặng.', '**Vaccines** carry a killed or weakened germ, or just a piece of it. That builds memory and avoids serious illness.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ta hay kể như có quân lính biết suy nghĩ. Thật ra tế bào không biết gì: phân tử nào khớp nhau thì dính, dính thì phản ứng.', 'We talk as if soldiers could think. In truth cells know nothing: molecules that fit will stick, and sticking sets off reactions.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bức tường, kháng thể, tế bào T, ống tiêm.', 'A wall, an antibody, a T cell, a syringe.') },
        keyPoints: [
          { svg: figWall, alt: q('Hàng rào.', 'Barriers.'), text: q('Rào chung có sẵn, chặn mọi loại như nhau.', 'General barriers are ready made and treat all germs alike.') },
          { svg: figKill, alt: q('Tế bào T độc.', 'A killer T cell.'), text: q('Kháng thể lo bên ngoài, tế bào T độc lo tế bào đã nhiễm.', 'Antibodies work outside; killer T cells handle infected cells.') },
          { svg: figMemory, alt: q('Lần hai cao hơn.', 'The second time is higher.'), text: q('Tế bào nhớ làm lần sau nhanh hơn; vaccine tạo ra chúng.', 'Memory cells speed up the next response; vaccines create them.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Máu chở bạch cầu tới khắp nơi.', 'Blood carries white cells everywhere.') },
          { lesson: 'b11-breathing', note: q('Cửa vào phổi được lớp nhầy canh giữ.', 'The way into the lungs is guarded by slime.') }
        ]
      },
      practice: {
        questions: [
          mc('b11im-p1', 'find-error',
            q('Tí nói: “Sốt là do virus đốt nóng người mình lên.” Tí sai ở đâu?', 'Ti says: “Fever is the virus heating up our body.” What is wrong?'),
            [
              [q('Virus chỉ làm người ta lạnh đi thôi', 'A virus can only make people colder'), q('Đo nhiệt kế lúc cúm thấy số nào?', 'What does the thermometer show during flu?')],
              [q('Sốt chỉ do trời nóng gây ra mà thôi', 'Fever is caused only by hot weather'), q('Mùa đông có ai sốt không?', 'Does anyone get a fever in winter?')],
              [q('Khi sốt thì thân nhiệt không hề tăng', 'Body heat does not rise during a fever'), q('Sờ trán người sốt thấy sao?', 'How does a feverish forehead feel?')],
              [q('Chính não chỉnh thân nhiệt lên cao', 'The brain itself turns the heat up'), q('Vì thế lúc bắt đầu sốt con lại thấy rét run.', 'That is why you shiver as a fever begins.'), true]
            ],
            q('Sốt nhẹ là một cách chống trả. Nhưng sốt cao trên 39 °C, co giật, li bì hay kéo dài quá hai ngày thì phải đi khám.', 'A mild fever is part of the defence. But above 39 °C, with fits or drowsiness, or beyond two days, see a doctor.'),
            { svg: figP1, alt: q('Nhiệt kế và mầm bệnh.', 'A thermometer and a germ.') }),
          mc('b11im-p2', 'what-if',
            q('HIV phá dần tế bào T hỗ trợ. Không điều trị thì sau nhiều năm người bệnh sẽ ra sao?', 'HIV slowly destroys helper T cells. Without treatment, what happens to the patient after many years?'),
            [
              [q('Khoẻ hơn, vì ít tế bào phải nuôi', 'Fitter, with fewer cells to feed'), q('Ai ra hiệu cho tế bào B và T độc?', 'Who signals the B cells and killer T cells?')],
              [q('Chỉ da bị yếu, bên trong vẫn vậy', 'Only the skin weakens, nothing inside'), q('Tế bào T nằm ở da hay đi khắp máu?', 'Are T cells in skin or all through blood?')],
              [q('Mầm bệnh xoàng cũng gây bệnh nặng', 'Even mild germs cause grave illness'), q('Mất người ra hiệu, cả hai cánh quân đều đứng yên.', 'Without the signal both branches stand idle.'), true],
              [q('Bị dị ứng với mọi loại thức ăn', 'Allergic to every kind of food'), q('Dị ứng là phản ứng quá mạnh hay quá yếu?', 'Is allergy too strong a response or too weak?')]
            ],
            q('Ngày nay uống thuốc đều mỗi ngày thì người có HIV sống khoẻ, và khi lượng virus xuống dưới mức phát hiện được thì không lây qua đường tình dục. Bắt tay, ăn chung không lây.', 'Today daily medicine keeps people with HIV healthy, and once the virus is undetectable it is not passed on sexually. Handshakes and shared meals never spread it.'),
            { svg: figP2, alt: q('Tế bào T hỗ trợ bị gạch bỏ, kháng thể và T độc.', 'A crossed-out helper T cell, an antibody and a killer T cell.') }),
          mc('b11im-p3', 'explain',
            q('Em bé hai tháng tuổi chưa tiêm sởi, nhưng nhà có người mắc mà em không lây. Mẹ em đã tiêm đủ. Điều gì che chở em?', 'A two-month-old has had no measles shot, yet stays well when someone at home has it. The mother was vaccinated. What protects the baby?'),
            [
              [q('Em tự nhớ mặt virus từ trong bụng', 'The baby remembers the virus from the womb'), q('Em đã gặp virus sởi bao giờ chưa?', 'Has the baby ever met measles?')],
              [q('Kháng thể của mẹ đã truyền sang em', 'Antibodies handed down from the mother'), q('Đồ mượn nên vài tháng là hết.', 'They are borrowed, so they run out in months.'), true],
              [q('Virus sởi thường tránh trẻ sơ sinh', 'Measles virus tends to avoid newborns'), q('Virus có biết chọn tuổi không?', 'Can a virus choose an age?')],
              [q('Da em bé dày hơn da của người lớn', 'A baby’s skin is thicker than an adult’s'), q('Virus sởi vào qua da hay đường thở?', 'Does measles enter by skin or by breathing?')]
            ],
            q('Khi đồ mượn cạn thì em cần trí nhớ của riêng mình, nên lịch tiêm sởi bắt đầu từ chín tháng tuổi.', 'When the borrowed supply runs out the baby needs its own memory, so measles shots start at nine months.'),
            { svg: figP3, alt: q('Mẹ, kháng thể và em bé.', 'A mother, an antibody and a baby.') }),
          {
            id: 'b11im-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 10 tế bào lympho khớp với virus. Cứ 12 giờ mỗi tế bào chia đôi. Sau 3 ngày có bao nhiêu tế bào?', 'There are 10 lymphocytes that fit a virus. Every 12 hours each one splits in two. How many cells are there after 3 days?'),
            figure: { svg: figP4, alt: q('Một tế bào thành hai sau 12 giờ.', 'One cell becomes two after 12 hours.') },
            answer: 640, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 80, feedback: q('Mỗi ngày chia mấy lần? Xem lại 12 giờ.', 'How many splits in a day? Look at the 12 hours again.') },
              { value: 120, feedback: q('Lần sau chia đôi cả đám mới, không chỉ đám ban đầu.', 'Each split doubles the new crowd, not just the first cells.') }
            ],
            wrongFeedback: q('Đếm số lần chia trước, rồi nhân đôi từng lần.', 'Count the splits first, then double step by step.'),
            hint: q('Ba ngày có mấy khoảng 12 giờ?', 'How many 12-hour spans fit in three days?'),
            explain: q('72 : 12 = 6 lần chia. 10 × 2 × 2 × 2 × 2 × 2 × 2 = 640. Có sẵn nhiều tế bào nhớ thì đạt đủ quân sớm hơn hẳn.', '72 : 12 = 6 splits. 10 × 2 × 2 × 2 × 2 × 2 × 2 = 640. Starting with many memory cells, the army is ready far sooner.')
          },
          {
            id: 'b11im-p5', type: 'order', kind: 'predict',
            prompt: q('Một vi khuẩn lạ lọt qua vết xước, lần đầu cơ thể gặp nó. Xếp thứ tự.', 'A strange bacterium slips in by a scratch; the body meets it for the first time. Put it in order.'),
            figure: { svg: figP5, alt: q('Kháng thể, mầm bệnh, đại thực bào.', 'An antibody, a germ, a macrophage.') },
            items: [
              { text: q('Đại thực bào nuốt nó, trưng dấu ra ngoài', 'A macrophage eats it and shows its marks') },
              { text: q('Tế bào T hỗ trợ khớp dấu, ra hiệu', 'A helper T cell fits the marks and signals') },
              { text: q('Tế bào B nhân lên, thả kháng thể', 'B cells multiply and release antibodies') },
              { text: q('Hết bệnh, tế bào nhớ ở lại', 'The illness ends; memory cells stay') }
            ],
            wrongFeedback: q('Tế bào T cần nhìn thấy dấu trước. Ai đưa dấu cho nó xem?', 'A T cell must see the marks first. Who shows them?'),
            hint: q('Nuốt, báo, đánh, nhớ.', 'Eat, tell, fight, remember.'),
            explain: q('Lần đầu mỗi bước đều mất thời gian, nên con mệt cả tuần. Hạch cổ sưng lên chính là nơi tế bào đang nhân lên.', 'The first time every step takes a while, so you feel ill for a week. Swollen neck glands are where the cells are multiplying.')
          },
          mc('b11im-p6', 'compute',
            q('Khi chưa ai miễn dịch, một người mắc sởi lây cho khoảng 15 người. Nếu 80% số người quanh họ đã miễn dịch, họ lây cho khoảng mấy người?', 'With nobody immune, one measles patient infects about 15 people. If 80% of those around are immune, about how many are infected?'),
            [
              [q('3 người', '3 people'), q('Chỉ phần chưa miễn dịch mới bị lây.', 'Only the part that is not immune can be infected.'), true],
              [q('12 người', '12 people'), q('Đó là số người được che hay số người bị lây?', 'Is that the protected number or the infected number?')],
              [q('15 người', '15 people'), q('Miễn dịch rồi thì có tính vào không?', 'Do immune people still count?')],
              [q('0 người', '0 people'), q('80% có phải là tất cả không?', 'Is 80% everyone?')]
            ],
            q('15 × 20% = 3, vẫn lớn hơn 1 nên dịch còn lan. Với sởi phải khoảng 95% người miễn dịch thì dịch mới tắt.', '15 × 20% = 3, still above 1, so the outbreak goes on. For measles about 95% must be immune before it dies out.'),
            { svg: figP6, alt: q('Bốn người xanh, một người đỏ, số 15.', 'Four green people, one red, and 15.') })
        ]
      },
      apply: {
        intro: q('Một con chó lạ, tấm ảnh ở phòng bảo vệ, cơn sốt sau mũi tiêm.', 'A strange dog, a photo in the guard room, a fever after a shot.'),
        questions: [
          mc('b11im-a1', 'real-world',
            q('Con bị chó lạ cắn xước chân, chỉ rớm máu. Việc cần làm là gì?', 'A strange dog nips your leg; it barely bleeds. What should you do?'),
            [
              [q('Rửa xà phòng 15 phút, đi tiêm dại ngay', 'Wash with soap 15 minutes, get rabies shots now'), q('Virus dại đi chậm, tiêm ngay thì trí nhớ kịp có.', 'Rabies travels slowly, so prompt shots win the race.'), true],
              [q('Đắp thuốc lá rồi theo dõi con chó vài tuần', 'Put on herbs and watch the dog for some weeks'), q('Có triệu chứng dại rồi thì còn chữa được không?', 'Once rabies shows, can it still be cured?')],
              [q('Vết xước nhỏ, chỉ cần dán băng cá nhân là đủ', 'It is a small scratch, so a plaster is enough'), q('Virus cần vết to hay chỉ cần nước bọt dính vào?', 'Does the virus need a big wound, or just saliva?')],
              [q('Giấu bố mẹ, đợi khi nào sốt mới đi khám', 'Hide it from your parents and wait for a fever'), q('Đợi tới lúc sốt thì virus đã tới đâu?', 'By the time of fever, where is the virus?')]
            ],
            q('Bệnh dại khi đã phát thì gần như chắc chắn tử vong, nhưng tiêm sớm sau khi bị cắn thì phòng được. Bị mèo cào, chó liếm vết xước cũng phải hỏi bác sĩ.', 'Once rabies shows it is almost always fatal, but prompt shots after a bite prevent it. A cat scratch or a dog licking a graze also needs a doctor’s advice.'),
            { svg: figA1, alt: q('Con chó và vết cắn trên chân.', 'A dog and a bite on a leg.') }),
          mc('b11im-a2', 'connect',
            q('Kẻ trộm lẻn vào chung cư, bảo vệ mất cả buổi mới tìm ra. Họ dán ảnh ở cổng. Lần sau hắn vừa tới là bị chặn. Giống điều gì trong bài?', 'A thief sneaks into a block of flats and guards take hours to find him. They post his photo at the gate. Next time he is stopped on arrival. What is this like?'),
            [
              [q('Da chặn mọi thứ từ bên ngoài', 'Skin stops everything from outside'), q('Người lạ khác có bị chặn không?', 'Would other strangers be stopped?')],
              [q('Sốt làm mầm bệnh chậm lại', 'Fever slows germs down'), q('Trong chuyện có gì nóng lên không?', 'Does anything heat up in the story?')],
              [q('Dị ứng với phấn hoa', 'An allergy to pollen'), q('Bảo vệ có bắt nhầm người không?', 'Did the guards catch the wrong person?')],
              [q('Tế bào nhớ nhận ra kẻ cũ', 'Memory cells spot an old foe'), q('Tấm ảnh chính là trí nhớ.', 'The photo is the memory.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kẻ trộm cạo râu bảo vệ vẫn có thể nhận ra, còn mầm bệnh đổi dấu thì trí nhớ cũ có thể trượt.', 'The picture breaks at one point: guards may know a thief who has shaved, but a germ with new marks can slip past old memory.'),
            { svg: figA2, alt: q('Tấm ảnh và một người đang tới.', 'A photo and a person arriving.') }),
          {
            id: 'b11im-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con sốt nhẹ 38 °C một ngày sau mũi tiêm và nói: “Vaccine làm mình bệnh, mình bỏ mũi hai.” Con nói gì?', 'Your friend has a mild 38 °C fever a day after a shot and says: “The vaccine made me ill, I will skip the second.” What do you say?'),
            figure: { svg: figA3, alt: q('Ống tiêm và 38 °C.', 'A syringe and 38 °C.') },
            points: [
              q('Sốt nhẹ là dấu hiệu cơ thể đang tập, thường hết sau một hai ngày.', 'A mild fever shows the body is training; it usually ends in a day or two.'),
              q('Mũi hai làm trí nhớ mạnh và bền hơn.', 'The second dose makes memory stronger and longer lasting.'),
              q('Khó thở, sưng mặt, sốt cao thì đi viện ngay và báo bác sĩ.', 'Trouble breathing, a swollen face or high fever: go to hospital at once.')
            ],
            model: q('Sốt nhẹ là lúc cơ thể bạn đang tập nhận mặt mầm bệnh, không phải mắc bệnh thật, thường một hai ngày là hết. Mũi hai giúp trí nhớ mạnh và bền hơn, bỏ thì tiếc lắm. Nếu khó thở, sưng mặt hay sốt cao thì đi viện ngay và kể cho bác sĩ.', 'A mild fever means your body is learning the germ’s face. It is not the real illness and usually ends in a day or two. The second dose makes the memory stronger. If you have trouble breathing, a swollen face or a high fever, go to hospital and tell the doctor.'),
            explain: q('Vì vậy sau khi tiêm người ta mời con ngồi lại 30 phút: phản ứng nặng rất hiếm, nhưng nếu có thì hay tới sớm.', 'That is why they ask you to stay 30 minutes after a shot: severe reactions are very rare, but they tend to come early.')
          }
        ],
        mission: q('Xin bố mẹ cho xem sổ tiêm chủng của con. Đếm xem con đã có trí nhớ về mấy bệnh, và mũi nào còn thiếu hay cần nhắc lại.', 'Ask your parents to show you your vaccination record. Count how many illnesses your body remembers, and see which shots are missing or due again.')
      },
      review: {
        cards: [
          { id: 'b11im-r1', front: q('Miễn dịch không đặc hiệu gồm những gì?', 'What makes up innate immunity?'), back: q('Da, chất nhầy, acid dạ dày, đại thực bào, viêm, sốt.', 'Skin, slime, stomach acid, macrophages, inflammation, fever.') },
          { id: 'b11im-r2', front: q('Kháng thể làm việc ở đâu?', 'Where do antibodies work?'), back: q('Ngoài tế bào: trong máu và dịch, bám vào kháng nguyên.', 'Outside cells: in blood and fluids, gripping antigens.') },
          { id: 'b11im-r3', front: q('Ai diệt tế bào đã nhiễm virus?', 'What destroys virus-infected cells?'), back: q('Tế bào T độc.', 'Killer T cells.') },
          { id: 'b11im-r4', front: q('Vì sao lần gặp thứ hai nhanh hơn?', 'Why is the second response faster?'), back: q('Vì đã có sẵn tế bào nhớ.', 'Because memory cells are already there.') },
          { id: 'b11im-r5', front: q('Bị chó cắn thì làm gì?', 'A dog bites you. What do you do?'), back: q('Rửa xà phòng 15 phút, đi tiêm phòng dại ngay.', 'Wash with soap for 15 minutes and get rabies shots at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: p10-projectile — Chuyển động ném: tách chuyển động ngang và rơi, ném ngang, ném xiên, tầm xa (Vật lí 10, Chương II, Bài 12). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Đường bay vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-projectile/throw-lab'].model, D = M.draw, num = M.num, flight = M.flight, shot = M.shot;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function bi(x, y, c) { return dot(x, y, 8, c || '#cbd5e1'); }
  function table(x, y, base) { return path('M' + (x - 50) + ',' + y + ' H' + x + ' M' + (x - 42) + ',' + y + ' V' + base + ' M' + (x - 10) + ',' + y + ' V' + base, '#92400e', 5); }
  var DASH = ' stroke-dasharray="6 5"';

  var figHook = card('<rect x="30" y="20" width="320" height="156" rx="18" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="50" y="36" width="70" height="46" rx="6" fill="#bae6fd"/><rect x="262" y="36" width="70" height="46" rx="6" fill="#bae6fd"/>' + person(190, 166, '#7c3aed') + path('M194,134 L214,126', '#f2c79b', 5, ' stroke-linecap="round"') + dot(216, 66, 7, '#fcd34d') + go(216, 112, 216, 82, RED, 5) + dot(94, 182, 15, '#64748b') + dot(286, 182, 15, '#64748b') + ground(198) + go(356, 150, 390, 150, BLUE), 214);

  /* learning part 1: two motions at once. One picture every 0.2 s, 34 px for 1 m, first velocity 4 m/s, table 4.05 m (0.9 s) */
  function strobe(vx, x0, color, k, n) { var s = ''; for (var i = 0; i <= n; i++) s += '<g class="snap" data-i="' + i + '">' + dot(r1(x0 + vx * 0.2 * i * k), r1(26 + 5 * 0.04 * i * i * k), 7, color) + '</g>'; return s; }
  var figTwo = card([0, 1, 2, 3, 4].map(function (i) { var y = r1(26 + 0.2 * i * i * 50); return i ? path('M90,' + y + ' H' + (110 + 50 * i), '#cbd5e1', 2) : ''; }).join('') + strobe(0, 90, '#fcd34d', 50, 4) + strobe(5, 110, '#93c5fd', 50, 4) + ground(204) + lab(200, 230, 'thả và búng ngang', 'dropped and flicked'), 262);
  var figSide = card([0, 1, 2, 3, 4].map(function (i) { var x = 50 + 70 * i; return path('M' + x + ',34 V120', '#cbd5e1', 2) + dot(x, 76, 8, '#93c5fd'); }).join('') + [0, 1, 2, 3].map(function (i) { return '<g class="step" data-w="70">' + path('M' + (54 + 70 * i) + ',128 V138 H' + (116 + 70 * i) + ' V128', BLUE, 3) + '</g>'; }).join('') + same(190, 172, 'x = v₀·t', BLUE, 28), 190);
  var figDown = card(strobe(0, 90, '#fcd34d', 50, 4) + go(130, 30, 130, 60, RED) + go(130, 76, 130, 160, RED) + same(270, 80, 'y = ½g·t²', RED, 28) + lab(270, 130, 'như thả rơi', 'like a dropped one') + ground(204), 220);
  var P = shot(5, 6);
  var figPath = card(table(60, 40, 206) + ground(206) + flight(P, 60, 206, 33.2, 1, RED) + bi(60, 32) + [0.4, 0.8].map(function (t) { var x = r1(60 + 6 * t * 33.2), y = r1(206 - (5 - 5 * t * t) * 33.2); return dot(x, y, 7, '#93c5fd') + go(x + 8, y, x + 58, y, BLUE, 4) + go(x, y + 8, x, r1(y + 8 + 34 * t), ORANGE, 4); }).join('') + lab(320, 40, 'ngang: đều', 'along: steady', BLUE) + lab(132, 164, 'rơi: nhanh', 'down: faster', ORANGE), 222);

  /* learning part 2: ném ngang */
  var figTime = card(table(70, 60, 200) + ground(200) + bi(70, 51) + path('M96,62 V196', GREY, 2, DASH) + same(116, 136, 'h', INK, 26) + same(274, 90, 't² = 2h : g', RED, 28) + lab(274, 134, 'v₀ không có mặt', 'v₀ is not there'), 216);
  var figRange = card(table(70, 60, 170) + ground(170) + flight(shot(5, 11), 70, 170, 22, 1, RED) + bi(70, 51) + go(80, 51, 140, 51, BLUE) + same(166, 58, 'v₀', BLUE, 24) + path('M70,184 V194 H312 V184', INK, 3) + same(191, 222, 'L = v₀·t', RED, 28), 240);
  var figEnd = card(go(120, 40, 260, 40, BLUE) + go(120, 40, 120, 160, ORANGE) + go(120, 40, 260, 160, RED) + path('M260,46 V156 M126,160 H256', GREY, 2, DASH) + same(190, 26, 'v₀', BLUE, 24) + same(84, 106, 'g·t', ORANGE, 24) + same(290, 110, 'v', RED, 26) + same(200, 204, 'v² = v₀² + (g·t)²', RED, 26), 222);

  /* learning part 3: ném xiên */
  var figSplit = card(ground(180) + go(110, 176, 250, 50, RED) + go(110, 176, 250, 176, BLUE) + go(110, 176, 110, 50, ORANGE) + path('M250,56 V170 M116,50 H244', GREY, 2, DASH) + same(290, 48, 'v₀', RED, 24) + lab(320, 150, 'ngang', 'sideways', BLUE) + lab(56, 110, 'lên', 'up', ORANGE), 200);
  var T = shot(0, 6, 10);
  var figTop = card(ground(190) + flight(T, 50, 190, 24, 1, RED) + [0, 0.5, 1, 1.5].map(function (t) { var x = r1(50 + 6 * t * 24), y = r1(190 - (10 * t - 5 * t * t) * 24), u = 10 - 10 * t; return dot(x, y, 6, '#93c5fd') + go(x, y, x + 44, y, BLUE, 4) + (u ? go(x, y, x, r1(y - u * 4.4), ORANGE, 4) : ''); }).join('') + lab(200, 28, 'đỉnh: chỉ còn ngang', 'top: only sideways', BLUE), 206);
  function lob(deg, color) { var a = deg * Math.PI / 180, v = 17; return flight(shot(0, v * Math.cos(a), v * Math.sin(a)), 40, 186, 10.5, 1, color); }
  var figAngle = card(ground(186) + lob(70, ORANGE) + lob(45, RED) + lob(20, BLUE) + same(166, 26, '70°', ORANGE) + same(226, 90, '45°', RED) + same(170, 150, '20°', BLUE), 202);

  /* questions */
  var figC1 = card(table(90, 70, 190) + ground(190) + flight(shot(4, 7), 90, 190, 30, 1, GREY) + bi(90, 61) + go(100, 61, 180, 61, BLUE) + same(330, 100, '?', RED, 34), 206);
  var figC2 = card(table(60, 60, 180) + ground(180) + bi(60, 51) + go(70, 51, 110, 51, BLUE) + table(260, 60, 180) + bi(260, 51) + go(270, 51, 390, 51, BLUE) + same(92, 34, 'v', BLUE, 24) + same(330, 34, '3v', BLUE, 24), 196);
  var figP1 = card(table(80, 60, 190) + ground(190) + bi(80, 51) + path('M90,60 H260 V188', RED, 5, ' stroke-linejoin="round" stroke-dasharray="10 7"') + same(306, 116, '?', RED, 34), 206);
  var figP2 = card('<path d="M60,40 L74,22 H84 L94,38 H160 Q178,40 180,48 Q176,56 160,56 H76 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + go(194, 46, 270, 46, BLUE) + '<rect x="106" y="70" width="28" height="22" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + ground(194, '#65a30d') + same(300, 184, '?', RED, 34), 210);
  var figP3 = card(ground(190) + flight(shot(0, 8, 8.4), 50, 190, 22, 1, RED) + dot(r1(50 + 8 * 0.84 * 22), r1(190 - 3.528 * 22), 9, '#fb923c') + same(198, 84, 'M', INK, 24), 206);
  var figP4 = card(table(80, 60, 180) + ground(180) + flight(shot(3.2, 9), 80, 180, 36, 1, GREY) + bi(80, 51) + go(90, 51, 150, 51, BLUE) + same(200, 40, '9 m/s', BLUE) + num(130, 124, 3.2, 'm') + path('M80,192 V202 H339 V192', RED, 3) + same(210, 230, 'L = ?', RED), 246);
  var ROWS = [['A', 5, 3], ['B', 1.8, 10], ['C', 20, 2], ['D', 0.8, 5]];
  var figP5 = card(lab(160, 32, 'độ cao', 'height') + lab(300, 32, 'vận tốc ngang', 'sideways') + ROWS.map(function (r, i) { var y = 90 + 50 * i; return path('M20,' + (y - 24) + ' H380', '#cbd5e1', 2) + same(56, y, r[0], BLUE, 26) + num(160, y - 2, r[1], 'm') + same(300, y, r[2] + ' m/s'); }).join(''), 270);
  var figP6 = card(go(110, 40, 280, 40, BLUE) + go(110, 40, 110, 110, ORANGE) + go(110, 40, 280, 110, RED) + path('M280,46 V106 M116,110 H276', GREY, 2, DASH) + same(196, 28, '12 m/s', BLUE) + same(56, 84, '5 m/s', ORANGE) + same(312, 86, '?', RED, 32), 134);
  var figA1 = card('<rect x="20" y="170" width="120" height="16" fill="#fda4af"/><rect x="140" y="170" width="240" height="16" fill="#fde68a"/>' + person(70, 168, '#0d9488') + go(84, 140, 130, 140, BLUE) + flight(shot(0, 6, 4), 140, 166, 28, 1, RED) + flight(shot(0, 9, 4), 140, 166, 28, 1, ORANGE) + person(220, 126, '#0d9488'), 204);
  var figA2 = card(path('M40,48 H120 M54,38 V54 M106,38 V54', INK, 5) + path('M34,36 H74 M86,36 H126', GREY, 4) + '<rect x="66" y="54" width="30" height="22" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + go(132, 48, 200, 48, BLUE) + same(252, 56, '12 m/s', BLUE) + ground(190, '#65a30d') + dot(320, 184, 16, '#fecaca', RED) + dot(320, 184, 6, RED, RED) + path('M81,84 V186', GREY, 2, DASH) + same(120, 140, '45 m') + path('M81,204 V214 H320 V204', RED, 3) + same(200, 242, '?', RED, 30), 256);
  var figA3 = card(table(90, 70, 180) + ground(180) + flight(shot(4, 7), 90, 180, 27.5, 1, GREY) + bi(90, 61) + go(100, 61, 160, 61, RED) + same(236, 48, 'v₀ = ?', RED) + same(112, 134, 'h', INK, 26) + path('M90,192 V202 H262 V192', BLUE, 3) + same(176, 232, 'L', BLUE, 26), 248);
  var figSummary = card(table(60, 40, 196) + ground(196) + flight(P, 60, 196, 31.2, 1, RED) + bi(60, 32) + go(70, 32, 130, 32, BLUE) + same(250, 40, 'x = v₀·t', BLUE, 26) + same(130, 170, 'y = ½g·t²', ORANGE, 24), 212);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-projectile',
    version: 1,
    minutes: 40,
    summary: q('Con tách đường bay của một vật bị ném thành hai chuyển động dễ hơn, rồi tính nó rơi ở đâu và nhanh cỡ nào.', 'Split the flight of a thrown object into two easier motions, then work out where it lands and how fast.'),
    terms: [q('chuyển động ném', 'projectile motion'), q('ném ngang', 'horizontal throw'), q('ném xiên', 'angled throw'), q('tầm xa', 'range'), q('vận tốc thành phần', 'velocity component')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm', verified: '2026-12-27', title: q('Chuyển động ném, Vật lí lớp 10', 'Projectile motion, grade 10 physics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zRDJ4yvEmIU' },
      { kind: 'video', lang: 'en', source: 'SMUPhysics', verified: '2026-12-27', title: q('Một bi thả, một bi bắn ngang cùng lúc (tiếng Anh)', 'Simultaneous Free Fall'), url: 'https://www.youtube.com/watch?v=p-A-T4Wfu6A' }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng trong toa tàu chạy thẳng, đều 90 km/h, cửa sổ đóng kín. Con tung đồng xu thẳng lên trước mặt.', 'You stand in a train running straight and steadily at 90 km/h, windows shut. You toss a coin straight up in front of you.'),
        prompt: q('Trong lúc đồng xu bay, tàu đi được hơn chục mét. Đồng xu rơi xuống đâu?', 'While the coin is in the air the train covers over ten metres. Where does the coin come down?'),
        figure: { svg: figHook, alt: q('Một bạn đứng trong toa tàu đang chạy, tung đồng xu lên.', 'A pupil in a moving train carriage tosses a coin up.') },
        options: [
          { text: q('Phía sau con, về cuối toa', 'Behind you, towards the back') },
          { text: q('Lại đúng vào tay con', 'Back into your hand') },
          { text: q('Phía trước con, về đầu toa', 'Ahead of you, towards the front') }
        ],
        answer: 1,
        reveal: q('Đồng xu rơi lại vào tay. Lúc rời tay nó đang chạy 90 km/h cùng với tàu, và trên không chẳng có gì hãm nó theo phương ngang. Nó vừa đi ngang vừa lên xuống. Bài này tách riêng hai chuyển động ấy.', 'It falls back into your hand. When it left, it was moving at 90 km/h with the train, and nothing in the air slowed it sideways. It goes along and up and down at once. This lesson takes those two motions apart.')
      },
      explore: {
        intro: q('Con đoán trước, đường bay hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the path. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-projectile/throw-lab',
        tasks: [
          { id: 'p10pj-t1', auto: true, text: q('Mở Bi nào chạm đất trước? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which lands first? Get 4 cases right on the first guess.') },
          { id: 'p10pj-t2', auto: true, text: q('Mở Rơi ở cờ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which flag? Get 4 cases right on the first guess.') },
          { id: 'p10pj-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi ném ngang, cái gì quyết định vật ở trên không bao lâu?', 'Answer for yourself, then tick: in a level throw, what decides how long it stays in the air?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai chuyển động cùng lúc', 'Two motions at once'),
            items: [
              { svg: figTwo, alt: q('Bi thả và bi búng ngang chụp cùng lúc. Ở mỗi ảnh hai bi cao bằng nhau.', 'A dropped marble and a flicked one, photographed together. In every photo they are level.'), text: q('Một bi được thả, một bi bị búng ngang. Chụp lúc nào hai bi cũng cao bằng nhau.', 'One marble is dropped, one is flicked sideways. In every photo they are at the same height.') },
              { svg: figSide, alt: q('Theo phương ngang, bi cách đều nhau sau mỗi khoảng thời gian.', 'Sideways, the marble moves by equal steps in equal times.'), text: q('Bỏ qua không khí thì không có gì kéo hay cản theo phương ngang. Bi đi ngang đều đặn.', 'Ignoring the air, nothing pulls or slows it sideways. It moves along steadily.') },
              { svg: figDown, alt: q('Theo phương đứng, bi rơi thưa dần như thả rơi tự do.', 'Downwards, the marble falls further each time, like free fall.'), text: q('Theo phương thẳng đứng chỉ có trọng lực. Bi rơi y như khi được thả nhẹ.', 'Up and down there is only gravity. The marble falls just as if it had been let go.') },
              { svg: figPath, alt: q('Đường cong từ mép bàn xuống đất. Mũi tên ngang giữ nguyên, mũi tên xuống dài dần.', 'A curve from the table to the floor. The sideways arrow stays the same, the downward one grows.'), text: q('Ghép hai chuyển động lại, đường bay cong xuống. Đường cong ấy là một nhánh **parabol**.', 'Put the two together and the path bends down. The curve is part of a **parabola**.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Bài này bỏ qua không khí. Với viên bi thì gần đúng, còn quả cầu lông thì sai xa.', 'This lesson ignores the air. That is close for a marble but far off for a badminton shuttlecock.') },
          { type: 'check', question: mc('p10pj-c1', 'explain',
            q('Viên bi vừa lăn khỏi mép bàn và đang bay. Vận tốc theo phương ngang của nó thay đổi thế nào?', 'A marble has just rolled off a table and is in the air. What happens to its sideways velocity?'),
            [
              [q('Giảm dần, vì lực đẩy của bàn cạn dần', 'It shrinks, as the push from the table runs out'), q('Rời bàn rồi, bàn còn chạm vào bi nữa không?', 'Once off the table, does the table still touch the marble?')],
              [q('Giữ nguyên, vì không có gì kéo hay cản nó sang ngang', 'It stays, as nothing pulls or slows it sideways'), q('Trọng lực chỉ kéo thẳng xuống, không đụng tới phần ngang.', 'Gravity pulls straight down and leaves the sideways part alone.'), true],
              [q('Tăng dần, vì bi rơi càng lúc càng nhanh', 'It grows, as the marble falls faster and faster'), q('Cái nhanh dần ấy hướng về phía nào?', 'Which way does that growing speed point?')],
              [q('Mất ngay khi rời bàn, bi chỉ còn rơi', 'It vanishes at the edge and the marble only falls'), q('Nếu thế bi sẽ rơi sát chân bàn. Con thử búng một viên xem.', 'Then it would land right at the table’s foot. Flick one and see.')]
            ],
            q('Muốn vận tốc ngang thay đổi phải có lực theo phương ngang. Bỏ qua không khí thì không có lực nào như thế.', 'To change the sideways velocity you need a sideways force. Without air there is none.'),
            { svg: figC1, alt: q('Viên bi rời mép bàn với mũi tên vận tốc nằm ngang.', 'A marble leaves the table edge with a level velocity arrow.') }) },
          {
            type: 'chain',
            title: q('Ném ngang: bao lâu, bao xa, nhanh cỡ nào', 'A level throw: how long, how far, how fast'),
            items: [
              { svg: figTime, alt: q('Bi ở độ cao h. Công thức t² = 2h : g không có v₀.', 'A marble at height h. The formula t² = 2h : g has no v₀.'), text: q('Phần rơi cho thời gian: h = ½gt². Thời gian chỉ tuỳ độ cao, không tuỳ ném mạnh hay nhẹ.', 'The fall gives the time: h = ½gt². It depends only on the height, not on how hard you throw.') },
              { svg: figRange, alt: q('Tầm xa L tính từ chân bàn tới chỗ rơi, L = v₀·t.', 'The range L runs from the table to the landing point, L = v₀·t.'), text: q('Phần ngang cho **tầm xa**: lấy vận tốc ngang nhân với thời gian vừa tìm.', 'The sideways part gives the **range**: multiply the sideways velocity by that time.') },
              { svg: figEnd, alt: q('Mũi tên ngang v₀ và mũi tên xuống g·t ghép thành mũi tên chéo v.', 'The level arrow v₀ and the downward arrow g·t combine into the slanted arrow v.'), text: q('Lúc chạm đất vật có cả hai phần vận tốc. Hai phần vuông góc nên ghép bằng định lí Pythagore.', 'At landing it has both parts of the velocity. They are at right angles, so Pythagoras combines them.') }
            ]
          },
          { type: 'check', question: mc('p10pj-c2', 'predict',
            q('Hai viên bi rời hai bàn cao bằng nhau. Bi thứ hai nhanh gấp ba bi thứ nhất. So với bi thứ nhất, bi thứ hai thế nào?', 'Two marbles leave tables of equal height. The second is three times as fast. How does it compare with the first?'),
            [
              [q('Bay lâu gấp ba, rơi xa gấp ba', 'Three times as long, three times as far'), q('Thời gian tính từ độ cao. Độ cao có khác nhau không?', 'Time comes from the height. Do the heights differ?')],
              [q('Bay lâu gấp ba, rơi xa gấp chín', 'Three times as long, nine times as far'), q('Con cho bi thêm thời gian ở trên không rồi. Cái gì giữ nó lại trên ấy?', 'You gave it extra time in the air. What would hold it up there?')],
              [q('Bay lâu như nhau, rơi xa gấp ba', 'Just as long, three times as far'), q('Cùng độ cao nên cùng thời gian, mỗi giây đi ngang xa hơn.', 'Equal height means equal time, with more ground covered each second.'), true],
              [q('Bay ngắn hơn, rơi xa như nhau', 'Not as long, just as far'), q('Đi nhanh theo phương ngang có làm bi rơi xuống sớm hơn không?', 'Does moving fast sideways make it come down sooner?')]
            ],
            q('Hai bàn cao bằng nhau nên t như nhau. L = v₀t, mà v₀ gấp ba nên L gấp ba.', 'The tables are equally high, so t is the same. L = v₀t, and v₀ is three times as large, so L is too.'),
            { svg: figC2, alt: q('Hai bàn cao bằng nhau, mũi tên vận tốc của bi bên phải dài gấp ba.', 'Two tables of equal height. The arrow on the right is three times as long.') }) },
          {
            type: 'chain',
            title: q('Ném xiên', 'Throwing at an angle'),
            items: [
              { svg: figSplit, alt: q('Mũi tên v₀ chếch lên được tách thành phần ngang và phần hướng lên.', 'The slanted arrow v₀ is split into a sideways and an upward part.'), text: q('Ném chếch lên thì tách vận tốc đầu thành hai phần: phần ngang giữ nguyên, phần hướng lên giảm dần.', 'For a slanted throw, split the first velocity: the sideways part stays, the upward part shrinks.') },
              { svg: figTop, alt: q('Đường bay vòng cung. Mũi tên ngang không đổi, mũi tên đứng ngắn dần, hết ở đỉnh rồi quay xuống.', 'An arched path. The level arrow stays, the upright one shrinks to nothing at the top, then points down.'), text: q('Ở đỉnh, phần đứng bằng 0 trong chốc lát rồi quay xuống. Phần ngang vẫn còn nguyên.', 'At the top the upright part is 0 for an instant, then turns downward. The sideways part is untouched.') },
              { svg: figAngle, alt: q('Ba đường bay ném nhanh như nhau, góc 20°, 45° và 70°. Đường 45° đi xa nhất.', 'Three equally fast throws at 20°, 45° and 70°. The 45° one goes furthest.'), text: q('Cùng một vận tốc đầu, trên đất phẳng, góc 45° cho tầm xa lớn nhất. Dốc quá hay thoải quá đều gần hơn.', 'At one speed on level ground, 45° gives the longest range. Steeper or flatter throws fall shorter.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Con số 45° chỉ đúng khi chỗ ném và chỗ rơi cao bằng nhau và bỏ qua không khí.', 'The 45° rule holds only when start and landing are level with each other and the air is ignored.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường bay cong xuống từ mép bàn, ghi x = v₀·t và y = ½g·t².', 'A path bending down from a table, with x = v₀·t and y = ½g·t².') },
        keyPoints: [
          { svg: figSide, alt: q('Các bước ngang bằng nhau.', 'Equal sideways steps.'), text: q('Phương ngang: chuyển động đều.', 'Sideways: steady motion.') },
          { svg: figDown, alt: q('Rơi thưa dần.', 'Falling further each time.'), text: q('Phương thẳng đứng: rơi tự do.', 'Up and down: free fall.') },
          { svg: figRange, alt: q('Tầm xa L.', 'The range L.'), text: q('Độ cao cho thời gian, thời gian cho tầm xa.', 'Height gives the time, time gives the range.') }
        ],
        links: [
          { lesson: 'p10-free-fall', note: q('Phần rơi của vật bị ném dùng lại y nguyên công thức rơi tự do.', 'The falling part of a throw uses the free-fall formulas unchanged.') },
          { lesson: 'm9-parabola', note: q('Đường bay là parabol, đồ thị của y = ax² con gặp ở lớp 9.', 'The path is a parabola, the graph of y = ax² from grade 9.') }
        ]
      },
      practice: {
        questions: [
          mc('p10pj-p1', 'find-error',
            q('Nam vẽ viên bi rời bàn, bay thẳng ngang một đoạn rồi mới rơi thẳng đứng. Hình của Nam sai ở đâu?', 'Nam draws a marble leaving a table, flying straight along for a while and then dropping straight down. What is wrong?'),
            [
              [q('Bi phải bay lên một chút trước đã', 'The marble should rise a little first'), q('Lúc rời bàn bi có vận tốc hướng lên không?', 'Does it have any upward velocity at the edge?')],
              [q('Đoạn bay ngang phải dài hơn', 'The level stretch should be longer'), q('Trong lúc bay ngang như hình, trọng lực đi đâu?', 'During that level stretch, where has gravity gone?')],
              [q('Bi phải rơi sát chân bàn', 'It should land at the foot of the table'), q('Rời bàn, bi còn vận tốc ngang mà.', 'It still has its sideways velocity after the edge.')],
              [q('Bi rơi ngay từ lúc rời bàn, không chờ', 'It starts falling at once, without waiting'), q('Trọng lực kéo suốt, nên đường bay cong xuống ngay từ mép bàn.', 'Gravity pulls all the time, so the path bends down right from the edge.'), true]
            ],
            q('Hai chuyển động xảy ra cùng một lúc, không phải cái này xong mới tới cái kia.', 'The two motions happen at the same time, not one after the other.'),
            { svg: figP1, alt: q('Hình của Nam: đường ngang rồi gập thẳng xuống.', 'Nam’s drawing: a level line, then a sharp turn straight down.') }),
          mc('p10pj-p2', 'what-if',
            q('Máy bay cứu trợ bay thẳng, đều và thả một thùng hàng. Bỏ qua không khí. Khi thùng chạm đất thì máy bay ở đâu?', 'A relief plane flies straight and steadily and drops a crate. Ignore the air. Where is the plane when the crate lands?'),
            [
              [q('Xa phía trước thùng', 'Far ahead of the crate'), q('Muốn bị bỏ lại thì thùng phải chậm đi theo phương ngang. Cái gì làm nó chậm?', 'To be left behind, the crate must slow down sideways. What would slow it?')],
              [q('Phía sau thùng', 'Behind the crate'), q('Thùng có được đẩy cho nhanh hơn máy bay không?', 'Was the crate pushed to go faster than the plane?')],
              [q('Ngay phía trên thùng', 'Right above the crate'), q('Thùng giữ nguyên vận tốc ngang của máy bay, nên hai thứ luôn thẳng hàng dọc.', 'The crate keeps the plane’s sideways velocity, so they stay one above the other.'), true],
              [q('Ngay trên chỗ đã thả thùng', 'Above the point of release'), q('Máy bay có dừng lại chờ đâu.', 'The plane did not stop and wait.')]
            ],
            q('Ngoài đời không khí hãm thùng lại, nên thùng rơi hơi tụt về sau. Nếu có dù thì tụt nhiều.', 'In real life the air slows the crate, so it falls a little behind, and far behind with a parachute.'),
            { svg: figP2, alt: q('Máy bay bay sang phải, thùng hàng vừa rời bụng máy bay.', 'A plane flies to the right with a crate just below it.') }),
          mc('p10pj-p3', 'explain',
            q('Quả bóng được đá chếch lên, đang ở điểm cao nhất M của đường bay. Lúc ấy vận tốc của nó thế nào?', 'A ball kicked at a slant is at M, the highest point of its path. What is its velocity at that moment?'),
            [
              [q('Bằng 0, vì bóng dừng lại rồi mới rơi', '0, since it stops before falling'), q('Đá thẳng đứng thì mới dừng. Ở đây bóng còn phần nào của vận tốc?', 'Only a straight-up kick stops. Which part of the velocity remains here?')],
              [q('Khác 0 và nằm ngang', 'Not 0, and level'), q('Phần đứng vừa hết, phần ngang vẫn nguyên.', 'The upright part has just run out, the sideways part is whole.'), true],
              [q('Khác 0 và hướng thẳng xuống', 'Not 0, and straight down'), q('Đường bay ở M nằm ngang hay dốc xuống?', 'Is the path at M level or sloping down?')],
              [q('Lớn nhất trên cả đường bay', 'The largest of the whole flight'), q('Từ lúc đá tới M, phần hướng lên tăng hay giảm?', 'From the kick to M, does the upward part grow or shrink?')]
            ],
            q('Vận tốc luôn nằm dọc theo đường bay. Ở M đường bay nằm ngang, và đó là lúc bóng chậm nhất.', 'Velocity always points along the path. At M the path is level, and there the ball is at its slowest.'),
            { svg: figP3, alt: q('Đường bay vòng cung của quả bóng với điểm cao nhất M.', 'The arched path of a ball with its highest point M.') }),
          {
            id: 'p10pj-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một viên bi rời mép sân thượng cao 3,2 m với vận tốc ngang 9 m/s. Lấy g = 10 m/s². Nó rơi cách chân tường bao nhiêu mét?', 'A marble leaves the edge of a flat roof 3.2 m up at 9 m/s, level. Take g = 10 m/s². How many metres from the wall does it land?'),
            figure: { svg: figP4, alt: q('Bi rời mép ở độ cao 3,2 m, vận tốc ngang 9 m/s, tầm xa L chưa biết.', 'A marble leaves an edge 3.2 m up at 9 m/s, level. The range L is unknown.') },
            answer: 7.2, tolerance: 0.05, unit: q('m', 'm'),
            commonErrors: [
              { value: 28.8, feedback: q('Con nhân vận tốc với độ cao. Phải nhân với thời gian chứ.', 'You multiplied the velocity by the height. It should be by the time.') },
              { value: 5.76, feedback: q('0,64 mới là t². Con còn phải lấy căn bậc hai.', '0.64 is t². You still need the square root.') }
            ],
            wrongFeedback: q('Con làm hai bước: độ cao cho thời gian, rồi thời gian cho quãng ngang.', 'Take two steps: the height gives the time, then the time gives the distance.'),
            hint: q('3,2 = 5t². Vậy t bằng mấy?', '3.2 = 5t². So what is t?'),
            explain: q('t² = 2 × 3,2 : 10 = 0,64 nên t = 0,8 s. Tầm xa là 9 × 0,8 = 7,2 m.', 't² = 2 × 3.2 : 10 = 0.64, so t = 0.8 s. The range is 9 × 0.8 = 7.2 m.')
          },
          {
            id: 'p10pj-p5', type: 'order', kind: 'compute',
            prompt: q('Bốn viên bi bị ném ngang từ bốn độ cao. Lấy g = 10 m/s². Xếp theo tầm xa, từ gần tới xa.', 'Four marbles are thrown level from four heights. Take g = 10 m/s². Order them by range, shortest first.'),
            figure: { svg: figP5, alt: q('A cao 5 m, 3 m/s. B cao 1,8 m, 10 m/s. C cao 20 m, 2 m/s. D cao 0,8 m, 5 m/s.', 'A: 5 m high, 3 m/s. B: 1.8 m, 10 m/s. C: 20 m, 2 m/s. D: 0.8 m, 5 m/s.') },
            items: [
              { text: q('Viên D', 'Marble D') },
              { text: q('Viên A', 'Marble A') },
              { text: q('Viên C', 'Marble C') },
              { text: q('Viên B', 'Marble B') }
            ],
            wrongFeedback: q('Cao nhất hay nhanh nhất chưa đủ để xa nhất. Con tìm thời gian rơi của từng viên trước.', 'Highest or fastest alone does not mean furthest. Find each falling time first.'),
            hint: q('Rơi 5 m mất 1 s. Rơi 20 m mất gấp đôi.', 'Falling 5 m takes 1 s. Falling 20 m takes twice that.'),
            explain: q('Thời gian rơi: D 0,4 s, A 1 s, C 2 s, B 0,6 s. Nhân với vận tốc ngang được 2 m, 3 m, 4 m, 6 m.', 'Falling times: D 0.4 s, A 1 s, C 2 s, B 0.6 s. Times the sideways velocity: 2 m, 3 m, 4 m, 6 m.')
          },
          mc('p10pj-p6', 'connect',
            q('Ngay trước khi chạm đất, một viên sỏi có vận tốc ngang 12 m/s và vận tốc rơi 5 m/s. Nó đang chuyển động nhanh cỡ nào?', 'Just before landing, a pebble has 12 m/s sideways and 5 m/s downwards. How fast is it moving?'),
            [
              [q('13 m/s', '13 m/s'), q('12² + 5² = 169 = 13².', '12² + 5² = 169 = 13².'), true],
              [q('17 m/s', '17 m/s'), q('Cộng thẳng chỉ được khi hai phần cùng hướng.', 'Plain adding works only when both parts point the same way.')],
              [q('7 m/s', '7 m/s'), q('Hai phần này có ngược chiều nhau đâu mà trừ.', 'The two parts are not opposite, so why subtract?')],
              [q('12 m/s', '12 m/s'), q('Con quên phần rơi rồi.', 'You left out the falling part.')]
            ],
            q('Hai phần vuông góc, nên vận tốc là cạnh huyền của tam giác vuông có hai cạnh 12 và 5.', 'The parts are at right angles, so the velocity is the hypotenuse of a right triangle with legs 12 and 5.'),
            { svg: figP6, alt: q('Mũi tên ngang 12 m/s, mũi tên xuống 5 m/s, mũi tên chéo có dấu hỏi.', 'A level arrow of 12 m/s, a downward one of 5 m/s and a slanted one with a question mark.') })
        ]
      },
      apply: {
        intro: q('Thể thao, cứu trợ, phòng thí nghiệm: chỗ nào cũng chỉ cần tách đường bay làm hai.', 'Sport, relief flights, the lab: each time you just split the flight in two.'),
        questions: [
          mc('p10pj-a1', 'real-world',
            q('Một vận động viên nhảy xa bật lên lần nào cũng cao như nhau. Chạy đà nhanh hơn thì nhảy được xa hơn. Vì sao?', 'A long jumper springs up equally high every time. A faster run-up gives a longer jump. Why?'),
            [
              [q('Thời gian trên không như cũ, mỗi giây đi ngang được nhiều hơn', 'The time in the air is the same, but each second covers more ground'), q('Bật cao như nhau nên thời gian không đổi. Phần ngang lớn hơn thì xa hơn.', 'The same spring means the same time. A larger sideways part goes further.'), true],
              [q('Chạy nhanh thì trọng lực kéo yếu đi', 'Gravity pulls less on a fast runner'), q('Con đứng yên hay chạy trên cân thì trọng lượng có đổi không?', 'Does your weight change when you run?')],
              [q('Chạy nhanh giúp ở trên không lâu hơn', 'A fast run keeps the jumper up longer'), q('Phần nào của vận tốc quyết định thời gian trên không?', 'Which part of the velocity sets the time in the air?')],
              [q('Không khí phía sau đẩy người tới trước', 'The air behind pushes the jumper on'), q('Con đạp xe nhanh thì gió tạt vào mặt hay vào lưng?', 'When you cycle fast, does the wind hit your face or your back?')]
            ],
            q('Vì thế vận động viên nhảy xa luyện chạy nước rút rất nhiều.', 'That is why long jumpers train so much sprinting.'),
            { svg: figA1, alt: q('Vận động viên chạy đà rồi bay qua hố cát, hai đường bay cao bằng nhau, một đường xa hơn.', 'A jumper runs up and flies over the sand. Two paths equally high, one longer.') }),
          mc('p10pj-a2', 'connect',
            q('Máy bay không người lái bay ngang 12 m/s ở độ cao 45 m, chở một túi nước chữa cháy. Lấy g = 10 m/s². Phải thả túi khi còn cách đích bao xa theo phương ngang?', 'A drone flies level at 12 m/s, 45 m up, with a bag of water for a small fire. Take g = 10 m/s². How far before the target, measured along the ground, must it let go?'),
            [
              [q('0 m, ngay trên đích', '0 m, right above it'), q('Lúc rời máy bay, túi nước đứng yên hay đang bay?', 'When it leaves, is the bag at rest or moving?')],
              [q('45 m', '45 m'), q('Đó là độ cao. Quãng ngang tính từ thời gian rơi.', 'That is the height. The ground distance comes from the falling time.')],
              [q('12 m', '12 m'), q('Thế thì túi phải rơi xong trong 1 s. Rơi 45 m có nhanh thế không?', 'Then it would have to fall in 1 s. Is falling 45 m that quick?')],
              [q('36 m', '36 m'), q('Túi rơi mất 3 s, trong lúc ấy đi ngang 12 × 3.', 'It falls for 3 s and meanwhile goes 12 × 3 along.'), true]
            ],
            q('t² = 2 × 45 : 10 = 9 nên t = 3 s, quãng ngang 36 m. Thật ra có gió và không khí cản nên người lái còn phải chỉnh thêm.', 't² = 2 × 45 : 10 = 9, so t = 3 s and the distance is 36 m. With real wind and air, the pilot must adjust further.'),
            { svg: figA2, alt: q('Máy bay không người lái ở độ cao 45 m, vận tốc 12 m/s, đích ở phía trước.', 'A drone 45 m up at 12 m/s with the target ahead.') }),
          {
            id: 'p10pj-a3', type: 'open', kind: 'explain',
            prompt: q('Con muốn biết viên bi lăn khỏi mép bàn nhanh bao nhiêu, nhưng chỉ có một cái thước dây. Con làm thế nào?', 'You want to know how fast a marble rolls off a table, but all you have is a tape measure. What do you do?'),
            figure: { svg: figA3, alt: q('Bi rời bàn cao h, rơi cách chân bàn một đoạn L, vận tốc đầu chưa biết.', 'A marble leaves a table of height h and lands a distance L away. Its first velocity is unknown.') },
            points: [
              q('Đo độ cao h của mặt bàn và quãng ngang L tới chỗ rơi.', 'Measure the table height h and the distance L to the landing point.'),
              q('Từ h tìm thời gian rơi: t² = 2h : g.', 'Find the falling time from h: t² = 2h : g.'),
              q('Lấy L chia cho t để được vận tốc.', 'Divide L by t to get the velocity.')
            ],
            model: q('Con đo mặt bàn cao h và chỗ bi rơi cách chân bàn L. Từ h tính thời gian rơi, t² = 2h : g. Trong thời gian ấy bi đi ngang đều được L, nên vận tốc là L : t. Con rải ít bột để thấy rõ chỗ rơi, làm vài lần rồi lấy trung bình.', 'Measure the table height h and the landing distance L. From h find the falling time, t² = 2h : g. In that time the marble goes L along steadily, so its velocity is L : t. Sprinkle flour to mark the spot, repeat and average.'),
            explain: q('Độ cao đóng vai chiếc đồng hồ. Phòng thí nghiệm ở trường cũng đo theo cách này.', 'The height acts as the clock. School labs measure it this way too.')
          }
        ],
        mission: q('Con đặt hai đồng xu ở mép bàn. Một tay búng ngang đồng này, cùng lúc gạt cho đồng kia rơi thẳng. Con nghe xem có mấy tiếng cạch. Thử vài lần, lần sau búng mạnh hơn.', 'Put two coins at the edge of a table. Flick one sideways and at the same moment nudge the other straight off. Listen: how many clicks? Try again with a harder flick.')
      },
      review: {
        cards: [
          { id: 'p10pj-r1', front: q('Vật bị ném gồm hai chuyển động nào?', 'Which two motions make up a throw?'), back: q('Ngang: chuyển động đều. Thẳng đứng: chỉ chịu trọng lực, như rơi tự do.', 'Sideways: steady motion. Up and down: gravity alone, as in free fall.') },
          { id: 'p10pj-r2', front: q('Ném ngang thì thời gian trên không tuỳ vào gì?', 'What sets the time in the air for a level throw?'), back: q('Chỉ tuỳ độ cao: t² = 2h : g. Ném mạnh hay nhẹ không đổi.', 'Only the height: t² = 2h : g. Throwing harder changes nothing.') },
          { id: 'p10pj-r3', front: q('Tính tầm xa của vật ném ngang thế nào?', 'How do you find the range of a level throw?'), back: q('Tìm t từ độ cao, rồi L = v₀t.', 'Find t from the height, then L = v₀t.') },
          { id: 'p10pj-r4', front: q('Ở điểm cao nhất của đường ném xiên, vận tốc còn lại gì?', 'What is left of the velocity at the top of a slanted throw?'), back: q('Còn phần ngang. Phần đứng bằng 0 trong chốc lát.', 'The sideways part. The upright part is 0 for an instant.') },
          { id: 'p10pj-r5', front: q('Khi nào ném góc 45° đi xa nhất?', 'When does a 45° throw go furthest?'), back: q('Khi chỗ ném và chỗ rơi cao bằng nhau, cùng vận tốc đầu và bỏ qua không khí.', 'When start and landing are level, the speed is the same and the air is ignored.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: p11-resonance — Dao động tắt dần, cưỡng bức, cộng hưởng (Vật lí 11, Chương I, Bài 6). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-resonance/push-lab'].model, D = M.draw;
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
  var swing = M.swing, trace = M.trace, reply = M.reply, r1 = M.draw.r1;
  function person(x, y, k, c) { return '<circle cx="' + x + '" cy="' + r1(y - 46 * k) + '" r="' + r1(11 * k) + '" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + r1(y - 34 * k) + ' V' + r1(y - 14 * k) + ' l' + r1(-9 * k) + ',' + r1(14 * k) + ' M' + x + ',' + r1(y - 14 * k) + ' l' + r1(9 * k) + ',' + r1(14 * k) + ' M' + r1(x - 13 * k) + ',' + r1(y - 26 * k) + ' h' + r1(26 * k), c || INK, 5); }
  function shock(x, y, c) { return '<rect x="' + (x - 13) + '" y="' + (y + 24) + '" width="26" height="40" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + y + ' v24 M' + (x - 16) + ',' + y + ' h32', INK, 5) + '<circle cx="' + x + '" cy="' + (y + 80) + '" r="16" fill="#fff" stroke="' + INK + '" stroke-width="6"/>'; }
  function house(x, y, w, h, c) { var s = '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="' + (c || '#cbd5e1') + '" stroke="' + INK + '" stroke-width="3"/>', i; for (i = 1; i < h / 26; i++) s += path('M' + (x + 8) + ',' + (y - i * 26 + 8) + ' h' + (w - 16), '#64748b', 3); return s; }
  /** Response curve: swing width against pushing beat, peak at k = 1. */
  function curve(x, y, w, h, c) { var d = '', i, k, N = 80; for (i = 0; i <= N; i++) { k = 2.2 * i / N; d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - h * reply(k, 1) / 3.4); } return path(d, c, 5); }

  var figHook = card(swing(96, 14, 80, 40, '#93c5fd') + person(222, 104, 0.8, RED) + go(196, 78, 164, 78, RED) + person(320, 104, 1.6, BLUE) + lab(192, 134, 'em 15 kg', 'child, 15 kg', RED) + lab(324, 134, 'ba 75 kg', 'dad, 75 kg', BLUE), 170);

  /* learning part 1 */
  var figFade = card(path('M30,14 V122 M30,68 H380', INK, 3) + trace(30, 68, 330, 52, 3, 6, '#2563eb') + go(120, 18, 260, 44, RED) + lab(316, 26, 'yếu dần', 'fading', RED) + lab(200, 144, 'ma sát ăn dần', 'friction eats it up'), 180);
  var figShock = card(shock(70, 12, '#fde68a') + path('M130,72 H380', '#94a3b8', 2.5) + trace(136, 72, 230, 50, 0, 1.5, GREEN) + lab(92, 142, 'giảm xóc', 'shock absorber') + lab(284, 142, 'nhún rồi êm', 'one bounce, calm', GREEN), 178);
  var figKeep = card(path('M30,68 H380', INK, 3) + trace(30, 68, 330, 34, 34, 5, '#2563eb') + [63, 129, 195, 261, 327].map(function (x) { return go(x - 16, 12, x - 16, 30, GREEN); }).join('') + lab(200, 134, 'mỗi vòng bù một chút', 'a small top-up each cycle', GREEN), 170);

  /* learning part 2 */
  var figOwn = card(swing(100, 14, 40, 24, '#fda4af') + swing(290, 14, 92, 24, '#93c5fd') + lab(100, 90, 'nhịp nhanh', 'quick beat', RED) + lab(290, 146, 'nhịp chậm', 'slow beat', BLUE), 182);
  var figForced = card(tile(20, 44, 78, 54, '#fde68a') + '<circle cx="59" cy="71" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M59,71 l10,-10', RED, 5) + path('M98,71 H132', INK, 4) + trace(140, 71, 230, 20, 20, 5, '#2563eb') + lab(62, 126, 'máy f', 'motor f', ORANGE) + lab(250, 126, 'rung cũng nhịp f', 'shakes at f too', BLUE), 162);
  var figPeak = card(path('M40,14 V116 H380', INK, 4) + curve(40, 116, 320, 96, '#2563eb') + path('M185.5,116 V24', RED, 4) + lab(316, 34, 'cộng hưởng', 'resonance', RED) + go(228, 28, 202, 28, RED) + lab(186, 142, 'f bằng f₀', 'f equals f₀', RED), 178);

  /* learning part 3 */
  var figGuitar = card('<ellipse cx="96" cy="66" rx="60" ry="46" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/><circle cx="96" cy="66" r="17" fill="#78350f"/>' + path('M96,58 H252 M96,66 H252 M96,74 H252', INK, 2.5) + '<rect x="250" y="52" width="30" height="28" rx="4" fill="#78350f"/>' + path('M304,46 q14,20 0,40 M322,36 q20,30 0,60 M342,26 q26,40 0,80', BLUE, 5) + lab(96, 142, 'hộp đàn', 'the hollow body', ORANGE) + lab(304, 142, 'vang to', 'loud sound', BLUE), 178);
  var figTower = card(house(60, 122, 64, 108) + '<circle cx="92" cy="40" r="13" fill="' + '#f59e0b' + '" stroke="' + INK + '" stroke-width="3"/>' + go(16, 40, 50, 40, BLUE) + path('M150,68 H380', '#94a3b8', 2.5) + trace(160, 68, 206, 44, 6, 4, GREEN) + lab(96, 150, 'quả nặng', 'heavy ball', ORANGE) + lab(270, 144, 'nhà đỡ lắc', 'the tower calms', GREEN), 186);

  /* questions */
  var figC1 = card(swing(110, 14, 78, 28, '#64748b') + swing(290, 14, 78, 28, '#fff') + lab(110, 128, 'bi thép', 'steel ball') + lab(290, 128, 'bóng bàn', 'ping-pong ball', ORANGE), 164);
  var figC2 = card(path('M20,20 V110 M380,20 V110 M20,24 Q200,130 380,24', INK, 5) + path('M20,104 H380', '#92400e', 9) + [110, 150, 190, 230, 270].map(function (x) { return person(x, 98, 0.75, GREEN); }).join(''), 122);
  var figP1 = card(swing(110, 14, 84, 36, '#93c5fd') + person(240, 108, 1, RED) + go(210, 70, 174, 74, RED) + go(210, 90, 174, 94, RED) + big(322, 78, '2 × f₀', RED, 28), 124);
  function glass(x, y, w) { return (w ? '<path d="M' + (x - 24 + 24 * w * 0.14) + ',' + (y - 50 * w) + ' h' + (48 - 48 * w * 0.14) + ' L' + (x + 16) + ',' + y + ' h-32 Z" fill="#7dd3fc"/>' : '') + path('M' + (x - 27) + ',' + (y - 62) + ' L' + (x - 16) + ',' + y + ' h32 L' + (x + 27) + ',' + (y - 62), INK, 4); }
  var figP2 = card(glass(80, 92, 0) + path('M126,40 l-12,10 l12,10 l-12,10', RED, 4) + go(150, 62, 200, 62, INK) + glass(256, 92, 0.6) + big(330, 74, '?', RED, 40) + lab(90, 122, 'ly rỗng: vỡ', 'empty: breaks', RED) + lab(256, 122, 'nửa nước', 'half full', BLUE), 158);
  var figP3 = card(shock(60, 10, '#fff') + path('M120,66 H380', '#94a3b8', 2.5) + trace(130, 66, 236, 44, 32, 6, RED) + lab(66, 138, 'hết dầu', 'no oil', RED) + lab(256, 138, 'nhún mãi', 'keeps bouncing', RED), 174);
  var figP4 = card(path('M20,92 H380', '#64748b', 12) + path('M90,84 v16 M310,84 v16', '#fff', 6) + tile(150, 40, 100, 34, '#93c5fd') + '<circle cx="172" cy="78" r="11" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="228" cy="78" r="11" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + go(110, 120, 92, 120, RED) + go(290, 120, 308, 120, RED) + big(200, 130, '12 m', RED, 27) + big(312, 48, 'T₀', BLUE, 28), 144);
  var figP5 = card([['A', 60], ['B', 30], ['C', 45], ['D', 34]].map(function (r, i) { return tile(8 + i * 97, 12, 93, 52, '#f8fafc') + big(54.5 + i * 97, 49, String(r[1]), BLUE, 30) + big(54.5 + i * 97, 96, r[0], INK, 26); }).join(''), 112);
  var figP6 = card(path('M30,72 H380', INK, 3) + path('M34,72 V16', RED, 8) + path('M130,72 V44', ORANGE, 8) + big(78, 36, '64', RED, 28) + big(170, 58, '32', ORANGE, 28) + big(330, 58, '?', RED, 36) + path('M34,80 v10 M130,80 v10 M226,80 v10 M322,80 v10', INK, 3) + [0, 1, 2, 3].map(function (i) { return big(34 + i * 96, 118, String(i), INK, 24); }).join(''), 132);
  var figA1 = card(tile(140, 14, 116, 88, '#e2e8f0') + '<circle cx="198" cy="60" r="30" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>' + path('M124,34 q-12,14 0,28 M108,28 q-18,20 0,40 M272,34 q12,14 0,28 M288,28 q18,20 0,40', RED, 5) + path('M40,110 H360', '#92400e', 10) + lab(200, 142, 'sàn gỗ', 'wooden floor'), 178);
  var figA2 = card(tile(30, 34, 110, 62, '#fde68a') + path('M50,34 L30,8', INK, 4) + '<circle cx="112" cy="65" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M44,54 h36 M44,66 h36 M44,78 h36', INK, 3) + go(200, 24, 154, 44, BLUE) + swing(300, 14, 80, 36, '#93c5fd') + lab(86, 124, 'dò đài', 'tuning a radio', ORANGE) + lab(300, 128, 'đẩy đúng nhịp', 'pushing in time', BLUE), 164);
  var figA3 = card(house(150, 128, 90, 116) + path('M195,20 V46', INK, 4) + '<circle cx="195" cy="58" r="17" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' + go(30, 40, 130, 40, BLUE) + go(30, 70, 130, 70, BLUE) + lab(76, 104, 'gió bão', 'storm wind', BLUE) + lab(320, 56, 'quả nặng', 'heavy ball', ORANGE), 142);
  var figSummary = card(trace(16, 60, 104, 40, 2, 5, '#2563eb') + trace(148, 60, 104, 14, 14, 5, '#2563eb') + trace(280, 60, 104, 3, 46, 5, RED) + lab(68, 128, 'tắt dần', 'damped') + lab(182, 128, 'cưỡng bức', 'forced') + lab(320, 128, 'cộng hưởng', 'resonance', RED), 166);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-resonance',
    version: 1,
    minutes: 40,
    summary: q('Con xem vì sao xích đu tự dừng, và vì sao đẩy nhẹ đúng nhịp lại mạnh hơn đẩy thật khoẻ.', 'See why swings stop by themselves, and why gentle pushes in time beat strong ones.'),
    terms: [q('dao động tắt dần', 'damped oscillation'), q('dao động cưỡng bức', 'forced oscillation'), q('cộng hưởng', 'resonance'), q('tần số riêng', 'natural frequency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Vật lí 11, Bài 6: Tắt dần, cưỡng bức, cộng hưởng', 'Grade 11 physics: damping, forcing and resonance (Vietnamese)'), url: 'https://www.youtube.com/watch?v=prWyHxr-bGA' },
      { kind: 'video', lang: 'en', source: 'FoliumPotentiam', verified: '2026-12-27', title: q('Làm vỡ ly bằng cộng hưởng (tiếng Anh)', 'Shattering Glass with Resonance'), url: 'https://www.youtube.com/watch?v=AFqYUtJujEU' }
    ],
    steps: {
      hook: {
        scenario: q('Ba nặng 75 kg ngồi trên xích đu. Em nặng 15 kg đứng phía sau. Đẩy một cái, ba chỉ nhúc nhích.', 'Dad, 75 kg, sits on a swing. The little one, 15 kg, stands behind. One push barely moves Dad.'),
        prompt: q('Em có làm ba đu thật cao được không?', 'Can the little one ever make Dad swing really high?'),
        figure: { svg: figHook, alt: q('Xích đu, em bé 15 kg đẩy, ba 75 kg.', 'A swing, a 15 kg child pushing, a 75 kg dad.') },
        options: [
          { text: q('Không, em quá nhẹ', 'No, the child is too light') },
          { text: q('Được, nếu đẩy nhẹ đúng nhịp nhiều lần', 'Yes, with many gentle pushes in time') },
          { text: q('Được, nếu dồn sức đẩy một cú', 'Yes, with one all-out push') }
        ],
        answer: 1,
        reveal: q('Được. Mỗi cú đẩy chỉ thêm một chút năng lượng. Đẩy đúng lúc ba bắt đầu đi tới thì chút ấy cộng vào mãi. Đẩy sai lúc lại thành hãm. Bài này kể vì sao nhịp quan trọng hơn sức, trong xích đu, trong đàn, và cả trong những toà nhà cao.', 'Yes. Each push adds just a little energy. Given as Dad starts forward, the little bits keep adding up. Given at the wrong time, they act as a brake. This lesson shows why timing beats strength, in swings, in guitars and even in tall buildings.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-resonance/push-lab',
        tasks: [
          { id: 'p11re-t1', auto: true, text: q('Mở Đẩy nhịp nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which beat? Get 4 cases right on the first guess.') },
          { id: 'p11re-t2', auto: true, text: q('Mở Rung kiểu gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of shaking? Get 4 cases right on the first guess.') },
          { id: 'p11re-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con có gì hay rung lên khi máy chạy?', 'Answer for yourself, then tick: what in your home starts to rattle when a machine runs?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao rồi cũng dừng?', 'Why does it always stop?'),
            items: [
              { svg: figFade, alt: q('Đồ thị dao động nhỏ dần.', 'An oscillation graph getting smaller.'), text: q('Ma sát và sức cản không khí đổi dần năng lượng thành nhiệt. Biên độ giảm từng vòng: **dao động tắt dần**.', 'Friction and air drag slowly turn the energy into heat. The amplitude shrinks each cycle: a **damped oscillation**.') },
              { svg: figShock, alt: q('Giảm xóc xe; đường nhún một cái rồi phẳng.', 'A shock absorber; the line bounces once and goes flat.'), text: q('Có khi ta muốn tắt thật nhanh. Pít-tông trong giảm xóc phải đẩy dầu qua lỗ nhỏ, nên xe thôi nhún.', 'Sometimes we want it to stop fast. The piston in a shock absorber forces oil through small holes, so the bouncing ends.') },
              { svg: figKeep, alt: q('Dao động đều, mỗi vòng được thêm một chút.', 'A steady oscillation, topped up a little each cycle.'), text: q('Muốn đồng hồ chạy mãi, mỗi vòng dây cót hay pin bù đúng phần đã mất: **dao động duy trì**.', 'To keep a clock going, a spring or battery replaces just what each cycle loses: a **maintained oscillation**.') }
            ]
          },
          { type: 'check', question: mc('p11re-c1', 'predict',
            q('Treo viên bi thép và quả bóng bàn to bằng nhau trên hai sợi dây dài như nhau. Kéo lệch như nhau rồi thả. Quả nào dừng trước?', 'Hang a steel ball and a ping-pong ball of the same size on strings of the same length. Pull both aside equally and let go. Which stops first?'),
            [
              [q('Bi thép, vì nặng nên mau mệt', 'The steel ball, as heavy things tire sooner'), q('Bi thép mang nhiều năng lượng hơn hay ít hơn?', 'Does the steel ball carry more energy or less?')],
              [q('Quả nhẹ hơn, dù to như nhau', 'The lighter one, though the size is the same'), q('Gió cản như nhau, mà nó có ít năng lượng để mất.', 'The air drag is alike, yet it has little energy to lose.'), true],
              [q('Cùng lúc, vì dây dài như nhau', 'Together, as the strings are equal'), q('Dây dài như nhau thì nhịp giống nhau. Còn năng lượng?', 'Equal strings give equal beats. What about energy?')],
              [q('Không quả nào dừng', 'Neither ever stops'), q('Không khí quanh hai quả có cản không?', 'Does the air around them resist?')]
            ],
            q('Vì vậy quả lắc đồng hồ làm bằng kim loại nặng và dẹt để lách gió.', 'That is why clock pendulums are heavy metal, and flat to slip through the air.'),
            { svg: figC1, alt: q('Bi thép và bóng bàn treo trên dây dài như nhau.', 'A steel ball and a ping-pong ball on equal strings.') }) },
          {
            type: 'chain',
            title: q('Khi có người lay', 'When something shakes it'),
            items: [
              { svg: figOwn, alt: q('Con lắc ngắn nhịp nhanh, con lắc dài nhịp chậm.', 'A short pendulum has a quick beat, a long one a slow beat.'), text: q('Vật nào thả ra cũng tự dao động theo một nhịp của nó: **tần số riêng** f₀. Dây dài có f₀ nhỏ.', 'Let go, everything swings at a beat of its own: its **natural frequency** f₀. A long string has a small f₀.') },
              { svg: figForced, alt: q('Máy quay với tần số f, vật nối vào cũng rung với tần số f.', 'A motor runs at frequency f; what it shakes also moves at f.'), text: q('Bị lay đều đều, vật phải theo nhịp của lực lay, không theo nhịp mình: **dao động cưỡng bức**.', 'Shaken steadily, a thing must follow the shaker’s beat, not its own: a **forced oscillation**.') },
              { svg: figPeak, alt: q('Biên độ vọt lên khi f bằng f₀.', 'The amplitude leaps up where f equals f₀.'), text: q('Khi f bằng f₀, cú đẩy nào cũng trúng lúc nên năng lượng dồn lại, biên độ vọt lên: **cộng hưởng**.', 'When f equals f₀, every push is well timed, energy piles up and the amplitude leaps: **resonance**.') }
            ]
          },
          { type: 'check', question: mc('p11re-c2', 'explain',
            q('Đoàn người đi đều bước, tới cầu treo thì được dặn bước tự do, mỗi người một nhịp. Vì sao?', 'A troop marches in step. At a hanging bridge they are told to walk freely, each at their own pace. Why?'),
            [
              [q('Để đoàn nhẹ hơn lúc qua cầu', 'So that the troop weighs less on the bridge'), q('Bước lệch nhau có làm ai nhẹ đi không?', 'Does walking out of step make anyone lighter?')],
              [q('Để qua cầu nhanh hơn', 'To get across faster'), q('Lời dặn nói về nhịp chân hay về tốc độ?', 'Is the order about rhythm or about speed?')],
              [q('Để nhịp chân khỏi trùng nhịp riêng của cầu', 'So their steps cannot match the bridge’s own beat'), q('Mỗi người một nhịp thì các cú giậm triệt bớt nhau.', 'With mixed rhythms, the stamps partly cancel out.'), true],
              [q('Để chân đỡ mỏi vì cầu dài và dốc hơn đường thường', 'To rest their legs, as bridges are longer and steeper than roads'), q('Cầu ngắn và phẳng thì có cần dặn không?', 'Would a short, flat bridge need the order?')]
            ],
            q('Năm 2000, một cầu đi bộ ở London lắc ngang ngay ngày khai trương, phải đóng cửa để gắn thêm giảm chấn.', 'In 2000 a London footbridge swayed on opening day and had to close for dampers to be fitted.'),
            { svg: figC2, alt: q('Đoàn người đi trên cầu treo.', 'People walking over a hanging bridge.') }) },
          {
            type: 'chain',
            title: q('Bạn hay thù?', 'Friend or foe?'),
            items: [
              { svg: figGuitar, alt: q('Dây đàn làm hộp đàn và không khí rung theo, tiếng to.', 'Strings set the guitar body and its air shaking, making a loud sound.'), text: q('Dây đàn tự nó kêu rất nhỏ. Hộp gỗ và khối khí bên trong cộng hưởng theo, tiếng mới vang to.', 'A string alone is very quiet. The wooden body and the air inside resonate with it, and the sound grows loud.') },
              { svg: figTower, alt: q('Toà nhà có quả nặng trên cao, độ lắc giảm nhanh.', 'A tower with a heavy ball near the top; its sway fades quickly.'), text: q('Với cầu, nhà, máy bay thì phải tránh: đổi nhịp riêng cho lệch nhịp ngoài, hoặc thêm bộ phận nuốt năng lượng.', 'Bridges, towers and planes must avoid it: move their own beat away from outside beats, or add parts that absorb energy.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Cầu Tacoma sập năm 1940 vì gió thổi đúng nhịp.” Chưa đúng hẳn: gió thổi đều, chính cầu vặn mình rồi tự hút thêm năng lượng từ gió.', '“The Tacoma bridge fell in 1940 because gusts matched its beat.” Not quite: the wind was steady; the twisting deck itself drew more energy from it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba đồ thị: tắt dần, cưỡng bức, cộng hưởng.', 'Three graphs: dying down, forced, resonance.') },
        keyPoints: [
          { svg: figFade, alt: q('Tắt dần.', 'Damping.'), text: q('Ma sát lấy năng lượng, biên độ giảm dần.', 'Friction takes energy; the amplitude shrinks.') },
          { svg: figForced, alt: q('Cưỡng bức.', 'Forcing.'), text: q('Bị lay thì rung theo nhịp của lực lay.', 'Shaken things follow the shaker’s beat.') },
          { svg: figPeak, alt: q('Cộng hưởng.', 'Resonance.'), text: q('Lay đúng nhịp riêng thì biên độ vọt lên.', 'Shake at its own beat and it leaps up.') }
        ],
        links: [
          { lesson: 'p11-oscillation', note: q('Dao động điều hoà là mô hình không ma sát. Ở đây thêm ma sát và lực lay.', 'Simple harmonic motion is the model without friction. Here we add friction and pushing.') },
          { lesson: 'p10-energy', note: q('Tắt dần là cơ năng đổi thành nhiệt.', 'Damping is mechanical energy turning into heat.') }
        ]
      },
      practice: {
        questions: [
          mc('p11re-p1', 'find-error',
            q('Tú nói: “Muốn em đu cao, cứ đẩy dày gấp đôi nhịp của xích đu, năng lượng vào gấp đôi.” Tú sai ở đâu?', 'Tu says: “To get the swing high, push twice as often as it swings; twice the energy goes in.” What is wrong?'),
            [
              [q('Đẩy dày thì tay mỏi nên lực yếu', 'Pushing often tires the arms'), q('Nếu là máy đẩy, không biết mỏi, thì có được không?', 'What if a tireless machine did it?')],
              [q('Đẩy bao nhiêu cũng không thêm năng lượng', 'Pushing never adds any energy'), q('Vậy ai đưa xích đu lên cao?', 'Then what takes the swing up?')],
              [q('Phải đẩy thật mạnh một cú duy nhất mới đúng cách', 'The right way is one single, very strong push'), q('Em bé trong câu chuyện mở đầu có làm vậy không?', 'Did the child in the opening story do that?')],
              [q('Một nửa số cú đẩy sẽ hãm xích đu lại', 'Half of the pushes will slow the swing'), q('Cú đẩy lúc xích đu đang lùi là đẩy ngược chiều.', 'A push while the swing comes back is against its motion.'), true]
            ],
            q('Đẩy thưa hơn thì được: cứ hai vòng đẩy một cú vẫn trúng lúc, chỉ lên chậm hơn.', 'Pushing less often works: once every two cycles is still in time, only slower to build up.'),
            { svg: figP1, alt: q('Người đẩy xích đu với nhịp gấp đôi f₀.', 'Someone pushes a swing at twice f₀.') }),
          mc('p11re-p2', 'what-if',
            q('Loa phát một nốt làm vỡ cái ly rỗng. Giữ nguyên nốt ấy, thay bằng ly y hệt nhưng đổ nửa nước. Chuyện gì dễ xảy ra?', 'A speaker plays a note that breaks an empty glass. Keep the note, but use an identical glass half full of water. What is likely?'),
            [
              [q('Ly vỡ nhanh hơn, vì nước cũng rung', 'It breaks sooner, as the water shakes too'), q('Gõ ly có nước, tiếng kêu trầm xuống. Nốt cũ còn khớp không?', 'Tap a glass with water and the note is lower. Does the old note still fit?')],
              [q('Nước sôi lên', 'The water boils'), q('Âm thanh có mang nhiều nhiệt đến thế không?', 'Does sound carry that much heat?')],
              [q('Ly chỉ rung nhẹ, không vỡ', 'It trembles a little but does not break'), q('Có nước thì nhịp riêng chậm đi, lệch khỏi nốt cũ.', 'Water slows its own beat, away from the old note.'), true],
              [q('Y như ly rỗng, vì cùng một loại ly', 'Just like the empty one, as the glass is the same'), q('Gõ hai ly, có nghe cùng một nốt không?', 'Tap both; do you hear the same note?')]
            ],
            q('Nhạc cụ bằng ly dựa vào điều này: đổ nước nhiều ít khác nhau để có nốt cao thấp.', 'Glass harps rely on this: different amounts of water give higher and lower notes.'),
            { svg: figP2, alt: q('Ly rỗng vỡ; ly nửa nước chưa biết.', 'The empty glass breaks; the half-full one is unknown.') }),
          mc('p11re-p3', 'explain',
            q('Giảm xóc xe máy của cô Mai chảy hết dầu. Giờ qua một ổ gà là xe nhún mãi không thôi. Vì sao?', 'The oil has leaked from the shock absorbers of Ms Mai’s motorbike. Now one pothole sets it bouncing on and on. Why?'),
            [
              [q('Vì xe nhẹ đi nên bay cao hơn', 'Because the bike is lighter and flies higher'), q('Vài muỗng dầu nặng bao nhiêu so với cả chiếc xe?', 'How heavy are a few spoons of oil next to a bike?')],
              [q('Vì không còn gì lấy bớt năng lượng', 'Because nothing drains the energy now'), q('Lò xo chỉ cất rồi trả. Dầu mới biến năng lượng thành nhiệt.', 'A spring only stores and returns. The oil turned energy into heat.'), true],
              [q('Vì lò xo đã gãy', 'Because the spring has snapped'), q('Lò xo gãy thì xe còn nhún được không?', 'Could it bounce at all on a snapped spring?')],
              [q('Vì ổ gà lay xe liên tục', 'Because the pothole keeps shaking the bike'), q('Qua khỏi ổ gà rồi, còn gì lay xe nữa?', 'Once past the pothole, what still shakes it?')]
            ],
            q('Cách thử: nhấn mạnh đuôi xe rồi buông. Nhún hơn hai lần thì nên đi thay giảm xóc.', 'A quick test: press the back down and let go. If it bounces more than twice, see a mechanic.'),
            { svg: figP3, alt: q('Giảm xóc hết dầu; đường nhún gần như không giảm.', 'A shock absorber with no oil; the bounce hardly fades.') }),
          {
            id: 'p11re-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đường bê tông cứ 12 m có một khe nối. Xe nhún riêng mỗi vòng mất T₀ = 0,8 giây. Chạy bao nhiêu mét mỗi giây thì xóc nhất?', 'A concrete road has a joint every 12 m. The car’s own bounce takes T₀ = 0.8 seconds a cycle. At how many metres a second is the ride worst?'),
            figure: { svg: figP4, alt: q('Xe chạy trên đường có hai khe cách nhau 12 m, chu kì riêng T₀.', 'A car on a road with joints 12 m apart, own period T₀.') },
            answer: 15, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 9.6, feedback: q('Nhân mét với giây không ra tốc độ.', 'Metres times seconds do not give a speed.') },
              { value: 54, feedback: q('Con đổi sang km/h rồi. Đề hỏi mét mỗi giây.', 'You turned it into km/h. The question asks for metres a second.') }
            ],
            wrongFeedback: q('Xóc nhất khi thời gian đi từ khe này tới khe kia bằng đúng chu kì riêng.', 'It is worst when the time from joint to joint equals the car’s own period.'),
            hint: q('Trong T₀ xe phải đi đúng khoảng cách hai khe.', 'In a time T₀ the car must cover just the gap between joints.'),
            explain: q('12 : 0,8 = 15 m/s, tức 54 km/h. Chạy chậm hơn hoặc nhanh hơn đều êm hơn.', '12 ÷ 0.8 = 15 m/s, or 54 km/h. Slower or faster are both smoother.')
          },
          {
            id: 'p11re-p5', type: 'order', kind: 'predict',
            prompt: q('Xích đu tự đu 30 vòng mỗi phút. Bốn bạn đẩy với lực như nhau, số cú mỗi phút ghi trên thẻ. Xếp từ đu cao nhất đến thấp nhất.', 'A swing’s own beat is 30 cycles a minute. Four friends push equally hard; the cards show pushes a minute. Order them from highest swing to lowest.'),
            figure: { svg: figP5, alt: q('Thẻ A ghi 60, B ghi 30, C ghi 45, D ghi 34.', 'Card A says 60, B 30, C 45, D 34.') },
            items: [
              { text: q('Bạn B', 'Friend B') },
              { text: q('Bạn D', 'Friend D') },
              { text: q('Bạn C', 'Friend C') },
              { text: q('Bạn A', 'Friend A') }
            ],
            wrongFeedback: q('Đừng nhìn ai đẩy nhiều cú. Nhìn ai gần nhịp riêng.', 'Do not look for the most pushes. Look for the closest beat.'),
            hint: q('Tính xem mỗi số lệch 30 bao nhiêu.', 'Work out how far each number is from 30.'),
            explain: q('Lệch 0, 4, 15, 30: càng lệch xa nhịp riêng thì đu càng thấp.', 'Off by 0, 4, 15, 30: the further from its own beat, the lower the swing.')
          },
          mc('p11re-p6', 'compute',
            q('Con lắc nhúng trong dầu, cứ sau mỗi vòng biên độ chỉ còn một nửa. Lúc đầu biên độ 64 mm. Sau 3 vòng còn bao nhiêu?', 'A pendulum in oil keeps only half its amplitude after each cycle. It starts at 64 mm. What is left after 3 cycles?'),
            [
              [q('8 mm', '8 mm'), q('Chia đôi ba lần: 32, 16, 8.', 'Halve three times: 32, 16, 8.'), true],
              [q('16 mm', '16 mm'), q('Đó mới là sau hai vòng.', 'That is after only two cycles.')],
              [q('0 mm', '0 mm'), q('Chia đôi mãi có ra đúng 0 không?', 'Does halving ever give exactly 0?')],
              [q('4 mm', '4 mm'), q('Con chia đôi thừa một lần.', 'You halved once too often.')]
            ],
            q('Năng lượng còn giảm nhanh hơn: biên độ còn một nửa thì năng lượng chỉ còn một phần tư.', 'Energy falls even faster: half the amplitude means only a quarter of the energy.'),
            { svg: figP6, alt: q('Biên độ 64, rồi 32, hai vòng sau chưa biết.', 'Amplitude 64, then 32; two cycles on is unknown.') })
        ]
      },
      apply: {
        intro: q('Máy giặt, đài radio, toà nhà cao: tìm nhịp riêng là hiểu ngay.', 'Washing machines, radios, tall towers: find the natural beat and it all makes sense.'),
        questions: [
          mc('p11re-a1', 'real-world',
            q('Máy giặt nhà Hoa đặt trên sàn gỗ. Lúc vắt, tới một tốc độ thì máy và sàn rung ầm ầm. Nên làm gì?', 'Hoa’s washing machine stands on a wooden floor. While spinning, at one speed the machine and floor shake wildly. What should they do?'),
            [
              [q('Dàn đều quần áo, kê máy lên đệm cao su', 'Spread the clothes evenly and set it on rubber pads'), q('Lay nhẹ hơn, và cao su nuốt bớt năng lượng.', 'Less shaking force, and rubber absorbs energy.'), true],
              [q('Buộc máy thật chặt vào cửa kính', 'Tie the machine tightly to a glass door'), q('Rồi cửa kính sẽ bị thứ gì lay?', 'What will then shake the glass door?')],
              [q('Giữ máy chạy mãi ở đúng tốc độ ấy cho nó quen', 'Keep it at that very speed until it gets used to it'), q('Ở tốc độ ấy năng lượng đang dồn lại hay tan đi?', 'At that speed, is energy piling up or draining away?')],
              [q('Dồn hết đồ ướt về một bên', 'Push all the wet clothes to one side'), q('Lồng quay lệch thì lay sàn mạnh hơn hay nhẹ hơn?', 'Does a lopsided drum shake the floor more or less?')]
            ],
            q('Máy giặt tốt vọt nhanh qua tốc độ xấu ấy, không dừng lại ở đó.', 'Good machines rush through that bad speed and do not linger there.'),
            { svg: figA1, alt: q('Máy giặt rung trên sàn gỗ.', 'A washing machine shaking on a wooden floor.') }),
          mc('p11re-a2', 'connect',
            q('Vặn nút, đài radio bắt được một kênh giữa hàng trăm sóng đang tới cùng lúc. Chuyện này giống đẩy xích đu ở chỗ nào?', 'Turn the knob and a radio picks one station out of hundreds of waves arriving at once. How is that like pushing a swing?'),
            [
              [q('Cả hai đều cần dây dài', 'Both need a long string'), q('Trong đài có gì đu đưa trên dây không?', 'Does anything hang on a string in a radio?')],
              [q('Cả hai đều cần lực rất mạnh', 'Both need a very strong force'), q('Sóng đài tới nhà con mạnh hay yếu?', 'Are radio waves strong or weak when they reach you?')],
              [q('Cả hai đều đáp như nhau với mọi nhịp', 'Both answer every beat in just the same way'), q('Vậy đài sẽ phát mấy kênh cùng lúc?', 'Then how many stations would you hear at once?')],
              [q('Cả hai chỉ đáp mạnh với nhịp trùng nhịp riêng', 'Both answer strongly only to their own beat'), q('Vặn nút là đổi nhịp riêng của mạch điện trong đài.', 'Turning the knob changes the natural beat of its circuit.'), true]
            ],
            q('Máy chụp MRI cũng gọi hạt nhân hydrogen trong cơ thể bằng sóng đúng nhịp của chúng.', 'MRI scanners also call to hydrogen nuclei in the body with waves at just their beat.'),
            { svg: figA2, alt: q('Đài radio nhận sóng và xích đu được đẩy đúng nhịp.', 'A radio receiving waves and a swing pushed in time.') }),
          {
            id: 'p11re-a3', type: 'open', kind: 'explain',
            prompt: q('Nhiều toà nhà cao vùng bão treo một quả nặng hàng trăm tấn gần đỉnh, nối với các ống giảm chấn. Con giải thích nó giúp gì.', 'Many tall towers in stormy places hang a ball of hundreds of tonnes near the top, joined to dampers. Explain how it helps.'),
            figure: { svg: figA3, alt: q('Gió bão thổi vào nhà cao có quả nặng treo gần đỉnh.', 'Storm wind blows on a tower with a heavy ball near the top.') },
            points: [
              q('Gió giật có thể lay nhà đúng nhịp riêng, làm nhà lắc mạnh dần.', 'Gusts can shake the tower at its own beat, so the sway builds up.'),
              q('Quả nặng được chỉnh cùng nhịp, lắc ngược chiều nên kéo nhà lại.', 'The ball is tuned to that beat and swings the other way, pulling it back.'),
              q('Giảm chấn biến năng lượng của quả nặng thành nhiệt.', 'The dampers turn the ball’s energy into heat.')
            ],
            model: q('Nhà cao có nhịp riêng rất chậm. Gió giật trúng nhịp ấy thì nhà lắc mạnh dần. Quả nặng được chỉnh cho cùng nhịp nên nó lắc thay cho nhà, theo chiều ngược lại. Ống giảm chấn nuốt năng lượng của nó thành nhiệt, nhờ vậy nhà êm lại.', 'A tall tower has a very slow beat of its own. If gusts hit that beat, the sway grows. The ball is tuned to the same beat, so it swings in place of the tower, the opposite way. The dampers turn its energy into heat, and the tower calms down.'),
            explain: q('Toà Taipei 101 có quả như thế, nặng khoảng 660 tấn, khách tham quan nhìn thấy được.', 'Taipei 101 has such a ball, about 660 tonnes, and visitors can see it.')
          }
        ],
        mission: q('Căng một sợi dây ngang giữa hai ghế. Treo lên ba con lắc: hai cái dài bằng nhau, một cái ngắn. Đu một trong hai cái bằng nhau rồi chờ. Cái nào tự đu theo?', 'Stretch a string between two chairs. Hang three pendulums on it: two of equal length, one shorter. Swing one of the equal pair and wait. Which one joins in?')
      },
      review: {
        cards: [
          { id: 'p11re-r1', front: q('Vì sao dao động tắt dần?', 'Why does an oscillation die down?'), back: q('Ma sát và lực cản đổi cơ năng thành nhiệt.', 'Friction and drag turn mechanical energy into heat.') },
          { id: 'p11re-r2', front: q('Vật bị lay đều đều sẽ rung theo tần số nào?', 'Shaken steadily, at what frequency does a thing move?'), back: q('Theo tần số của lực lay.', 'At the frequency of the shaking force.') },
          { id: 'p11re-r3', front: q('Khi nào có cộng hưởng?', 'When does resonance happen?'), back: q('Khi tần số lực lay bằng tần số riêng của vật.', 'When the shaking frequency equals the natural frequency.') },
          { id: 'p11re-r4', front: q('Kể một cộng hưởng có lợi, một có hại.', 'Name one useful resonance and one harmful.'), back: q('Hộp đàn vang to; cầu hay nhà bị lắc mạnh.', 'A guitar body sounding loud; a bridge or tower swaying hard.') },
          { id: 'p11re-r5', front: q('Làm sao tránh cộng hưởng?', 'How do you avoid resonance?'), back: q('Đổi nhịp riêng, đổi nhịp lay, hoặc thêm giảm chấn.', 'Change the natural beat, change the shaking beat, or add damping.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

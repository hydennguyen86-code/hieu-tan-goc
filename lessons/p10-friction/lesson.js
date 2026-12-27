/* Lesson: p10-friction — Ma sát nghỉ, ma sát trượt F = μ·N (Vật lí 10, Chương III, Bài 18). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-friction/crate-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', crate = M.crate;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A crate on the floor at (x, 130): push to the right (blue), friction to the left (red), 1.2 px per newton. */
  function shoved(x, push, fr) { return crate(x, 128, 76, 56) + '<g class="pair" data-push="' + push + '" data-f="' + fr + '">' + (push ? go(x + 42, 96, x + 42 + push * 1.2, 96, BLUE) : '') + (fr ? go(x - 42, 118, x - 42 - fr * 1.2, 118, RED) : '') + '</g>'; }

  var figHook = card(ground(130) + crate(210, 128, 100, 74) + '<g transform="translate(120 128) scale(1.4)">' + person(0, 0, '#0d9488') + '</g>' + go(130, 60, 156, 60, BLUE) + same(300, 80, '?', RED, 36), 146);

  /* learning part 1: static friction */
  var figBumps = card('<path d="M20,20 H380 V70 L350,92 L320,72 L286,96 L250,74 L214,94 L180,70 L146,92 L110,72 L74,96 L46,74 L20,86 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M20,166 V96 L46,86 L74,108 L110,84 L146,104 L180,82 L214,106 L250,86 L286,108 L320,84 L350,104 L380,88 V166 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + lab(200, 42, 'đáy thùng', 'crate') + lab(200, 136, 'sàn', 'floor'), 184);
  var figRest = card(ground(130) + shoved(110, 20, 20) + shoved(280, 35, 35) + num(184, 80, 20, 'N', BLUE) + num(48, 158, 20, 'N', RED) + num(362, 80, 35, 'N', BLUE) + num(220, 158, 35, 'N', RED) + lab(110, 34, 'yên', 'at rest') + lab(280, 34, 'vẫn yên', 'still at rest'), 174);
  function gx(p) { return 60 + p * 3.8; } function gy(f) { return 190 - f * 3; }
  var figGraph = card(path('M60,30 V190 H370', INK, 3) + path('M' + gx(0) + ',' + gy(0) + ' L' + gx(40) + ',' + gy(40) + ' V' + gy(30) + ' H' + gx(78), RED, 5) + path('M' + gx(40) + ',' + gy(40) + ' H60', GREY, 2, DASH) + same(32, 78, '40') + same(32, 107, '30') + path('M' + gx(40) + ',' + gy(30) + ' H60', GREY, 2, DASH) + lab(130, 218, 'đứng yên', 'at rest') + lab(300, 218, 'đang trượt', 'sliding') + lab(152, 24, 'ma sát (N)', 'friction (N)') + lab(320, 156, 'lực đẩy', 'push', BLUE), 252);

  /* learning part 2: sliding friction */
  var figPress = card(ground(130) + crate(118, 128, 76, 50) + crate(290, 128, 76, 50) + crate(290, 78, 76, 50, '#fed7aa') + go(74, 118, 44, 118, RED) + go(246, 118, 186, 118, RED) + num(37, 90, 30, 'N', RED) + num(214, 98, 60, 'N', RED), 146);
  var figLaw = card(same(200, 56, 'F = μ·N', RED, 42) + lab(70, 110, 'ma sát', 'friction') + lab(196, 110, 'hệ số', 'coefficient') + lab(328, 110, 'lực ép', 'pressing'), 142);
  var MU = [['lốp, đường khô', 'tyre, dry road', 0.8], ['lốp, đường ướt', 'tyre, wet road', 0.5], ['gỗ trên gỗ', 'wood on wood', 0.3], ['thép trên băng', 'steel on ice', 0.03]];
  var figMu = card(MU.map(function (r, i) { var y = 34 + 52 * i; return lab(120, y, r[0], r[1]) + '<rect class="mu" data-mu="' + r[2] + '" x="244" y="' + (y - 14) + '" width="' + r[2] * 100 + '" height="24" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), 220);

  /* learning part 3: friction as a helper */
  var figWalk = card(ground(130) + '<g transform="translate(110 128) scale(1.5)">' + person(0, 0, '#0d9488') + '</g>' + go(130, 118, 180, 118, RED) + dot(300, 92, 36, '#475569') + dot(300, 92, 14, '#e2e8f0') + go(300, 146, 356, 146, RED) + path('M272,50 A52,52 0 0 1 330,50', GREEN, 4), 164);
  var figBall = card(box(40, 40, 130, 34, '#cbd5e1') + box(40, 100, 130, 34, '#94a3b8') + [62, 92, 122, 150].map(function (x) { return dot(x, 87, 12, '#fde68a'); }).join('') + go(180, 57, 220, 57, GREEN) + lab(300, 80, 'viên bi lăn', 'rolling balls'), 150);

  /* questions */
  var figC1 = card(ground(150) + box(180, 30, 90, 118, '#d6a26a') + path('M225,33 V146', INK, 2) + '<g transform="translate(120 148) scale(1.5)">' + person(0, 0, '#7c3aed') + '</g>' + go(130, 60, 174, 60, BLUE) + same(110, 50, '120 N', BLUE) + same(320, 130, '?', RED, 34), 166);
  var figC2 = card(ground(130) + box(50, 88, 110, 40, '#fca5a5') + box(270, 48, 40, 80, '#fca5a5') + go(164, 108, 210, 108, BLUE) + go(314, 108, 360, 108, BLUE), 146);
  var figP1 = card(ground(130, '#38bdf8') + '<g transform="translate(150 128) rotate(-14) scale(1.5)">' + person(0, 0, '#0d9488') + '</g>' + go(180, 80, 240, 80, GREEN) + same(300, 90, '?', RED, 36), 146);
  var figP2 = card(ground(140) + box(40, 104, 220, 14, '#94a3b8') + box(264, 62, 60, 56, '#93c5fd') + dot(80, 130, 11, '#475569') + dot(220, 130, 11, '#475569') + dot(296, 130, 11, '#475569') + box(150, 60, 54, 42) + go(334, 90, 384, 90, GREEN) + same(177, 40, '?', RED, 30), 156);
  var figP3 = card(ground(140) + dot(110, 92, 46, '#475569') + dot(110, 92, 18, '#e2e8f0') + dot(290, 92, 46, '#475569') + dot(290, 92, 18, '#e2e8f0') + path('M80,34 A60,60 0 0 1 144,36', GREEN, 4) + path('M264,24 L316,24', RED, 5) + lab(110, 170, 'vẫn lăn', 'rolling') + lab(290, 170, 'bó cứng', 'locked'), 200);
  var figP4 = card(ground(140) + box(130, 78, 110, 60) + same(185, 116, '24 kg') + go(244, 108, 320, 108, BLUE) + same(300, 90, 'F = ?', RED) + same(70, 70, 'v', GREEN) + go(90, 64, 126, 64, GREEN), 156);
  var ROWS = [['A', 0.5, 40], ['B', 0.2, 300], ['C', 0.1, 150], ['D', 0.3, 150]];
  var figP5 = card(same(150, 38, 'μ', INK, 26) + same(290, 38, 'N (N)') + ROWS.map(function (r, i) { var y = 82 + 58 * i; return path('M20,' + (y - 28) + ' H380', '#cbd5e1', 2) + same(56, y, r[0], BLUE, 26) + lab(150, y, String(r[1]).replace('.', ','), String(r[1])) + same(290, y, String(r[2])); }).join(''), 286);
  var figP6 = card(ground(140) + box(150, 80, 90, 58) + same(195, 116, '5 kg') + go(244, 108, 330, 108, BLUE) + same(300, 90, '55 N', BLUE) + go(146, 126, 100, 126, RED) + same(90, 108, '?', RED, 28), 156);
  var figA1 = card(path('M14,150 H386', '#38bdf8', 7) + dot(110, 90, 54, '#475569') + dot(110, 90, 20, '#e2e8f0') + dot(290, 90, 54, '#475569') + dot(290, 90, 20, '#e2e8f0') + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return path('M' + M.draw.r1(110 + 40 * c) + ',' + M.draw.r1(90 + 40 * s) + ' L' + M.draw.r1(110 + 54 * c) + ',' + M.draw.r1(90 + 54 * s), '#f8fafc', 6); }).join('') + lab(110, 180, 'còn rãnh', 'grooved') + lab(290, 180, 'mòn nhẵn', 'worn'), 212);
  function car(x, c) { return '<path d="M' + x + ',110 V90 H' + (x + 26) + ' L' + (x + 44) + ',68 H' + (x + 84) + ' L' + (x + 100) + ',90 H' + (x + 122) + ' V110 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(x + 28, 114, 10, '#475569') + dot(x + 96, 114, 10, '#475569'); }
  var figA2 = card(ground(126) + car(30, '#fca5a5') + go(158, 84, 220, 84, GREEN) + same(200, 62, '20 m/s', GREEN) + path('M92,140 V150 H350 V140', RED, 3) + same(220, 180, '?', RED, 30) + path('M350,66 V122', INK, 4), 194);
  var figA3 = card(path('M14,126 H386', '#38bdf8', 7) + car(20, '#fca5a5') + car(250, '#93c5fd') + path('M150,90 H242', RED, 3, DASH) + same(196, 76, '?', RED, 30) + path('M60,20 L54,36 M130,24 L124,40 M200,16 L194,32 M270,24 L264,40 M340,18 L334,34', '#38bdf8', 4), 142);
  var figSummary = card(ground(130) + crate(200, 128, 90, 60) + go(248, 96, 330, 96, BLUE) + go(152, 118, 104, 118, RED) + same(90, 96, 'F = μ·N', RED, 24) + go(200, 146, 200, 190, ORANGE) + same(226, 180, 'N', ORANGE, 24), 206);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-friction',
    version: 1,
    minutes: 40,
    summary: q('Con biết ma sát nghỉ tự điều chỉnh thế nào, tính được ma sát trượt F = μ·N, và thấy ma sát vừa cản vừa giúp.', 'Know how static friction adjusts itself, find sliding friction from F = μ·N, and see that friction both resists and helps.'),
    terms: [q('ma sát nghỉ', 'static friction'), q('ma sát trượt', 'sliding friction'), q('hệ số ma sát', 'coefficient of friction'), q('áp lực', 'normal force'), q('ma sát lăn', 'rolling friction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Vật Lý với thầy Khiêm', verified: '2026-12-27', title: q('Lực ma sát nghỉ và ma sát trượt', 'Static and sliding friction (Vietnamese)'), url: 'https://www.youtube.com/watch?v=E2qpm7HM71o' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-12-27', title: q('So sánh ma sát nghỉ và ma sát trượt (tiếng Anh)', 'Intuition on static and kinetic friction comparisons'), url: 'https://www.youtube.com/watch?v=J9BWNiOSGlc' }
    ],
    steps: {
      hook: {
        scenario: q('Con đẩy thùng sách nặng. Đẩy mãi không nhúc nhích, ráng thêm chút nữa thì nó chạy. Chạy rồi lại thấy nhẹ tay hơn.', 'You push a heavy crate of books. It will not budge, then with a little more it goes. Once moving, it feels easier.'),
        prompt: q('Vì sao chạy rồi lại dễ đẩy hơn?', 'Why is it easier once it moves?'),
        figure: { svg: figHook, alt: q('Một bạn đẩy thùng sách to trên sàn.', 'A pupil pushes a big crate of books along the floor.') },
        options: [
          { text: q('Thùng nhẹ đi khi chạy', 'The crate gets lighter as it moves') },
          { text: q('Sàn cản ít hơn khi thùng đang trượt', 'The floor resists less while it slides') },
          { text: q('Tay con khoẻ lên sau khi khởi động', 'Your arms get stronger once warmed up') }
        ],
        answer: 1,
        reveal: q('Khi đứng yên, chỗ lồi lõm của hai mặt có thời gian bám vào nhau, nên phải bứt chúng ra. Lúc đang trượt, chúng lướt qua nhau và bám yếu hơn. Bài này cho con biết sàn cản bao nhiêu, và khi nào.', 'At rest, the tiny bumps on both surfaces have time to grip and must be torn apart. While sliding, they skim past and grip less. This lesson tells you how hard the floor resists, and when.')
      },
      explore: {
        intro: q('Con đoán trước, mũi tên đỏ hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the red arrow. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-friction/crate-lab',
        tasks: [
          { id: 'p10fr-t1', auto: true, text: q('Mở Ma sát bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much friction? Get 4 cases right on the first guess.') },
          { id: 'p10fr-t2', auto: true, text: q('Mở Đổi một thứ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change one thing. Get 4 cases right on the first guess.') },
          { id: 'p10fr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ma sát nghỉ có phải là một con số cố định không?', 'Answer for yourself, then tick: is static friction one fixed number?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đẩy mà không đi, sàn làm gì?', 'You push, it stays. What does the floor do?'),
            items: [
              { svg: figBumps, alt: q('Phóng to chỗ chạm: đáy thùng và sàn đều lồi lõm, gài vào nhau.', 'The contact magnified: crate and floor are both bumpy and interlock.'), text: q('Phóng to chỗ chạm nhau, mặt nào cũng lồi lõm. Chúng gài và dính vào nhau, nên cản lại khi con đẩy.', 'Magnified, every surface is bumpy. The bumps lock and stick together, so they resist your push.') },
              { svg: figRest, alt: q('Đẩy 20 N, ma sát 20 N. Đẩy 35 N, ma sát 35 N. Thùng đều yên.', 'Push 20 N, friction 20 N. Push 35 N, friction 35 N. At rest both times.'), text: q('Thùng yên thì hợp lực bằng 0. Đẩy bao nhiêu, **ma sát nghỉ** cản lại bấy nhiêu.', 'At rest the resultant is 0. However hard you push, **static friction** pushes back just as hard.') },
              { svg: figGraph, alt: q('Đồ thị: ma sát tăng theo lực đẩy tới 40 N, rồi tụt xuống 30 N và nằm ngang.', 'Graph: friction rises with the push to 40 N, then drops to 30 N and stays level.'), text: q('Nhưng nó có mức cao nhất. Vượt mức ấy, thùng trượt, và **ma sát trượt** nhỏ hơn mức ấy một chút.', 'But it has a limit. Beyond it the crate slides, and **sliding friction** is a little below that limit.') }
            ]
          },
          { type: 'check', question: mc('p10fr-c1', 'predict',
            q('Con đẩy ngang cái tủ bằng lực 120 N. Tủ vẫn đứng yên. Ma sát nghỉ lúc ấy lớn thế nào?', 'You push a wardrobe sideways with 120 N. It stays put. How large is static friction then?'),
            [
              [q('Lớn hơn lực đẩy, nên tủ mới yên', 'Larger than the push, so it stays put'), q('Nếu lớn hơn thì tủ phải bị đẩy ngược về phía con.', 'If it were larger, the wardrobe would move back at you.')],
              [q('Đúng bằng lực đẩy', 'Exactly equal to the push'), q('Đứng yên nghĩa là hai lực ngang bù nhau.', 'Staying put means the two sideways forces cancel.'), true],
              [q('Bằng 0, vì tủ có trượt đâu', '0, as nothing is sliding'), q('Nếu không có lực nào cản, 120 N sẽ làm tủ thế nào?', 'With nothing to resist, what would 120 N do?')],
              [q('Luôn là một số cố định của cái tủ', 'Always one fixed number for that wardrobe'), q('Con đẩy nhẹ hơn thì ma sát có còn lớn như thế không?', 'If you pushed more gently, would friction stay as large?')]
            ],
            q('Ma sát nghỉ như một người giữ cửa: ai đẩy bao nhiêu thì giữ bấy nhiêu, cho tới khi quá sức.', 'Static friction is like someone holding a door: it holds as hard as you push, until it is overpowered.'),
            { svg: figC1, alt: q('Một bạn đẩy tủ bằng 120 N, tủ đứng yên.', 'A pupil pushes a wardrobe with 120 N; it does not move.') }) },
          {
            type: 'chain',
            title: q('Đang trượt thì cản bao nhiêu?', 'How hard does it resist while sliding?'),
            items: [
              { svg: figPress, alt: q('Một thùng: ma sát 30 N. Hai thùng chồng: 60 N.', 'One crate: 30 N of friction. Two stacked: 60 N.'), text: q('Chồng thêm một thùng, sàn bị ép gấp đôi, ma sát cũng gấp đôi. Ma sát trượt tỉ lệ với lực ép.', 'Stack another crate: the floor is pressed twice as hard and friction doubles. It is proportional to the pressing force.') },
              { svg: figLaw, alt: q('Công thức F = μ·N: ma sát, hệ số, lực ép.', 'The formula F = μ·N: friction, coefficient, pressing force.'), text: q('**F = μ·N**. N là áp lực, tức lực ép hai mặt vào nhau. μ là **hệ số ma sát**, không đơn vị.', '**F = μ·N**. N presses the surfaces together (the normal force). μ is the **coefficient of friction**, with no unit.') },
              { svg: figMu, alt: q('Hệ số ma sát giảm dần: lốp trên đường khô, đường ướt, gỗ trên gỗ, thép trên băng.', 'Coefficients falling: tyre on dry road, wet road, wood on wood, steel on ice.'), text: q('μ tuỳ vào cặp vật liệu và tình trạng bề mặt. Đường ướt làm nó giảm hẳn.', 'μ depends on the pair of materials and the state of the surfaces. A wet road cuts it a lot.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('N không phải lúc nào cũng bằng trọng lượng. Kéo chếch lên thì N nhỏ hơn, ấn xuống thì N lớn hơn.', 'N is not always the weight. Pulling upwards makes it smaller; pressing down makes it larger.') },
          { type: 'check', question: mc('p10fr-c2', 'explain',
            q('Kéo đều viên gạch nằm trên mặt lớn, rồi trên mặt nhỏ, lực kéo như nhau. Vì sao mặt chạm nhỏ đi mà ma sát không giảm?', 'Drag a brick steadily on its large face, then on its small one: the pull is the same. Why does less area not mean less friction?'),
            [
              [q('Vì mặt nhỏ luôn nhám hơn mặt lớn', 'The small face is always rougher'), q('Cùng một viên gạch, cùng vật liệu mà.', 'It is one brick, one material.')],
              [q('Vì viên gạch nặng thêm khi dựng lên', 'The brick gets heavier standing up'), q('Khối lượng và g có đổi không?', 'Do its mass or g change?')],
              [q('Vì chỗ chạm ít đi nhưng bị ép mạnh hơn', 'Less contact, but pressed harder'), q('Cùng trọng lượng dồn vào diện tích nhỏ hơn, hai ảnh hưởng bù nhau.', 'The same weight on less area: the two effects cancel.'), true],
              [q('Vì ma sát chỉ phụ thuộc tốc độ kéo', 'Friction depends just on the pulling speed'), q('Ở trò Đổi một thứ, kéo nhanh gấp đôi thì ma sát thế nào?', 'In Change one thing, what did twice the speed do?')]
            ],
            q('Vì thế trong công thức F = μ·N không có diện tích.', 'That is why there is no area in F = μ·N.'),
            { svg: figC2, alt: q('Viên gạch nằm trên mặt lớn và viên gạch dựng trên mặt nhỏ, cùng bị kéo.', 'A brick on its large face and one on its small face, both pulled.') }) },
          {
            type: 'chain',
            title: q('Bỏ hết ma sát có tốt không?', 'Would no friction be better?'),
            items: [
              { svg: figWalk, alt: q('Mặt đường đẩy bàn chân và bánh xe về phía trước bằng ma sát.', 'The road pushes a foot and a wheel forwards by friction.'), text: q('Chính ma sát nghỉ đẩy bàn chân và bánh xe tới trước. Không có nó, chân trượt, bánh quay tại chỗ.', 'Static friction at your feet and at the wheels is what drives you and the car forwards. Without it, they just spin.') },
              { svg: figBall, alt: q('Hai tấm kim loại, ở giữa là các viên bi lăn.', 'Two metal plates with rolling balls between them.'), text: q('Chỗ nào ma sát gây hại, ta đổi trượt thành lăn. Ma sát lăn nhỏ hơn nhiều, nên trục xe có ổ bi.', 'Where friction does harm, turn sliding into rolling. Rolling friction is far smaller, so axles have ball bearings.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Vận động viên leo núi bôi bột trắng vào tay: bột hút mồ hôi, tay bám đá chắc hơn.', 'Climbers put white chalk on their hands: it soaks up sweat, so their hands grip better.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thùng bị kéo sang phải, ma sát sang trái F = μ·N, lực ép N xuống sàn.', 'A crate pulled right, friction left F = μ·N, pressing force N on the floor.') },
        keyPoints: [
          { svg: figRest, alt: q('Ma sát nghỉ bằng lực đẩy.', 'Static friction equals the push.'), text: q('Đứng yên: ma sát nghỉ bằng lực đẩy, tới một mức cao nhất.', 'At rest: static friction equals the push, up to a limit.') },
          { svg: figLaw, alt: q('F = μ·N.', 'F = μ·N.'), text: q('Đang trượt: F = μ·N, không kể diện tích và tốc độ.', 'Sliding: F = μ·N, whatever the area or speed.') },
          { svg: figWalk, alt: q('Ma sát đẩy tới trước.', 'Friction drives forwards.'), text: q('Ma sát còn giúp ta đi, xe chạy và xe dừng.', 'Friction also lets us walk, drive and stop.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('Lấy lực kéo trừ ma sát rồi mới dùng a = F : m.', 'Take friction off the pull before using a = F : m.') },
          { lesson: 'p10-weight-tension', note: q('Trên sàn phẳng, kéo ngang, lực ép N bằng trọng lượng m·g.', 'On a level floor with a level pull, N equals the weight m·g.') }
        ]
      },
      practice: {
        questions: [
          mc('p10fr-p1', 'find-error',
            q('Tú nói: “Ma sát chỉ cản trở. Chạy bộ trên sân không ma sát thì sẽ nhanh nhất.” Tú sai ở đâu?', 'Tu says: “Friction only gets in the way. Running on a frictionless track would be fastest.” Where is the mistake?'),
            [
              [q('Chạy bộ thì chân không có ma sát nào cả, vì bàn chân luôn nhấc lên', 'Runners have no friction at all, as their feet keep lifting'), q('Lúc bàn chân đang chạm đất và đạp, nó có bám đất không?', 'While the foot is down and pushing, does it grip?')],
              [q('Sân không ma sát thì người nặng thêm', 'You would weigh more on such a track'), q('Trọng lượng có liên quan tới độ trơn không?', 'Does weight depend on how slippery it is?')],
              [q('Ma sát chỉ có ở sân nhám, sân nhựa thì không', 'Only rough tracks have friction, plastic ones do not'), q('Chạy trên sân nhựa con có trượt chân liên tục không?', 'Do you keep slipping on a plastic track?')],
              [q('Không ma sát thì chân trượt tại chỗ, chẳng tiến lên được', 'With no friction your feet slip and you get nowhere'), q('Đạp đất ra sau, chính ma sát nghỉ đẩy người tới.', 'Push the ground back and static friction drives you on.'), true]
            ],
            q('Giày chạy có đinh để tăng ma sát. Ma sát ở đây cùng chiều với người chạy.', 'Running spikes are there to add friction. Here it points the same way as the runner.'),
            { svg: figP1, alt: q('Một bạn chạy trên mặt băng, người ngả ra sau.', 'A pupil running on ice, tipping backwards.') }),
          mc('p10fr-p2', 'what-if',
            q('Thùng hàng đặt trên sàn xe tải. Xe tăng tốc nhẹ, thùng đi theo xe. Nếu sàn xe trơn tuyệt đối thì sao?', 'A box sits on a truck bed. The truck speeds up gently and the box goes along. What if the bed were perfectly slippery?'),
            [
              [q('Thùng vẫn đi theo xe như cũ', 'The box still goes with the truck'), q('Lực nào đang kéo thùng tăng tốc theo xe?', 'Which force makes the box speed up?')],
              [q('Thùng vọt lên trước đầu xe', 'The box shoots ahead of the truck'), q('Có lực nào đẩy thùng tới trước không?', 'Does anything push the box forwards?')],
              [q('Thùng đứng lại so với đường, xe chạy khỏi nó', 'It stays put on the road as the truck leaves'), q('Không có ma sát thì không gì làm thùng đổi vận tốc.', 'With no friction nothing changes its velocity.'), true],
              [q('Thùng đi theo xe nhưng chậm hơn một nửa', 'It follows at half the speed'), q('Muốn có vận tốc, dù nhỏ, cũng phải có lực.', 'Gaining any speed at all takes a force.')]
            ],
            q('Ma sát nghỉ kéo thùng đi cùng xe. Tăng tốc gấp quá mức ấy thì thùng cũng trượt, nên phải chằng dây.', 'Static friction carries the box along. Speed up too sharply and it slips anyway, so loads are tied down.'),
            { svg: figP2, alt: q('Xe tải tăng tốc sang phải, trên sàn có một thùng hàng.', 'A truck speeding up to the right with a box on its bed.') }),
          mc('p10fr-p3', 'explain',
            q('Phanh gấp làm bánh xe bó cứng thì xe lại trượt xa hơn. Vì sao hệ thống chống bó cứng cố giữ cho bánh vẫn lăn?', 'If hard braking locks the wheels, the car slides further. Why does an anti-lock system keep the wheels turning?'),
            [
              [q('Bánh lăn thì xe nhẹ hơn', 'A car on rolling wheels is lighter'), q('Khối lượng xe có đổi khi bánh lăn không?', 'Does its mass change when wheels turn?')],
              [q('Bánh lăn bám bằng ma sát nghỉ, lớn hơn', 'Rolling tyres grip by static friction, which is larger'), q('Chỗ lốp chạm đường không trượt, nên lực hãm lớn hơn.', 'The patch of tyre on the road does not slip, so braking is stronger.'), true],
              [q('Bánh lăn thì lốp không bị nóng lên chút nào', 'Tyres that keep rolling never get warm at all'), q('Nóng hay nguội có phải lí do chính làm xe dừng sớm không?', 'Is heat the main reason for a shorter stop?')],
              [q('Bánh bó cứng thì không còn ma sát', 'Locked wheels have no friction at all'), q('Vậy vệt đen trên đường do đâu mà có?', 'Then where do the black skid marks come from?')]
            ],
            q('Bánh còn lăn thì tài xế còn bẻ lái được. Bánh đã trượt thì xe cứ trôi thẳng.', 'With wheels turning, the driver can still steer. Once they slide, the car just drifts straight on.'),
            { svg: figP3, alt: q('Một bánh xe vẫn lăn và một bánh xe bị bó cứng.', 'One wheel still rolling and one wheel locked.') }),
          {
            id: 'p10fr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Kéo thùng 24 kg trượt đều trên sàn bằng lực nằm ngang. Hệ số ma sát trượt μ = 0,35, lấy g = 10 m/s². Lực kéo là bao nhiêu niutơn?', 'A 24 kg crate is dragged at a steady speed by a level pull. The coefficient of sliding friction is μ = 0.35; take g = 10 m/s². How many newtons is the pull?'),
            figure: { svg: figP4, alt: q('Thùng 24 kg được kéo trượt đều, lực kéo chưa biết.', 'A 24 kg crate dragged at a steady speed; the pull is unknown.') },
            answer: 84, tolerance: 0.05, unit: q('N', 'N'),
            commonErrors: [
              { value: 8.4, feedback: q('Con nhân μ với khối lượng. Lực ép N phải tính bằng niutơn.', 'You multiplied μ by the mass. The pressing force N must be in newtons.') },
              { value: 240, feedback: q('Đó là lực ép xuống sàn. Ma sát chỉ bằng một phần của nó.', 'That is the force pressing on the floor. Friction is only a part of it.') }
            ],
            wrongFeedback: q('Trượt đều thì lực kéo so với ma sát thế nào? Rồi tính N.', 'At steady speed, how does the pull compare with friction? Then find N.'),
            hint: q('N = m·g trên sàn phẳng, rồi F = μ·N.', 'N = m·g on a level floor, then F = μ·N.'),
            explain: q('N = 24 × 10 = 240 N. Ma sát: 0,35 × 240 = 84 N. Trượt đều nên lực kéo cũng 84 N.', 'N = 24 × 10 = 240 N. Friction: 0.35 × 240 = 84 N. At steady speed the pull is 84 N too.')
          },
          {
            id: 'p10fr-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn vật đang trượt, bảng ghi hệ số μ và lực ép N. Xếp theo ma sát trượt, từ nhỏ tới lớn.', 'Four objects are sliding; the table gives μ and the pressing force N. Order them by sliding friction, smallest first.'),
            figure: { svg: figP5, alt: q('A: 0,5 và 40. B: 0,2 và 300. C: 0,1 và 150. D: 0,3 và 150.', 'A: 0.5 and 40. B: 0.2 and 300. C: 0.1 and 150. D: 0.3 and 150.') },
            items: [
              { text: q('Vật C', 'Object C') },
              { text: q('Vật A', 'Object A') },
              { text: q('Vật D', 'Object D') },
              { text: q('Vật B', 'Object B') }
            ],
            wrongFeedback: q('Mặt nhám nhất chưa chắc cản mạnh nhất. Còn phải xem nó bị ép bao nhiêu.', 'The roughest one need not resist the most. How hard is it pressed?'),
            hint: q('Nhân μ với N ở từng dòng.', 'Multiply μ by N in each row.'),
            explain: q('C: 15. A: 20. D: 45. B: 60 (N). Vật A nhám nhất nhưng bị ép nhẹ nhất.', 'C: 15. A: 20. D: 45. B: 60 (N). A is the roughest but the least pressed.')
          },
          mc('p10fr-p6', 'compute',
            q('Thùng 5 kg đang trượt, bị đẩy ngang 55 N. Hệ số ma sát trượt μ = 0,4, g = 10 m/s². Gia tốc của thùng là bao nhiêu?', 'A 5 kg box is sliding, pushed level with 55 N. The coefficient is μ = 0.4 and g = 10 m/s². What is its acceleration?'),
            [
              [q('7 m/s²', '7 m/s²'), q('Ma sát 20 N, hợp lực 35 N, chia cho 5 kg.', 'Friction 20 N, resultant 35 N, divided by 5 kg.'), true],
              [q('11 m/s²', '11 m/s²'), q('Con quên trừ một lực rồi.', 'You forgot to take one force away.')],
              [q('15 m/s²', '15 m/s²'), q('Ma sát cùng chiều hay ngược chiều với lực đẩy?', 'Does friction point with the push or against it?')],
              [q('35 m/s²', '35 m/s²'), q('Đó là hợp lực, tính bằng niutơn.', 'That is the resultant, in newtons.')]
            ],
            q('N = 50 N nên ma sát 0,4 × 50 = 20 N. a = (55 − 20) : 5.', 'N = 50 N, so friction is 0.4 × 50 = 20 N. a = (55 − 20) : 5.'),
            { svg: figP6, alt: q('Thùng 5 kg bị đẩy 55 N, ma sát chưa biết.', 'A 5 kg box pushed with 55 N, friction unknown.') })
        ]
      },
      apply: {
        intro: q('Lốp xe, đường ướt, khoảng cách an toàn: ma sát quyết định xe dừng ở đâu.', 'Tyres, wet roads, safe distances: friction decides where a car stops.'),
        questions: [
          mc('p10fr-a1', 'real-world',
            q('Trời mưa, xe có lốp mòn nhẵn dễ trượt hơn xe có lốp còn rãnh. Vì sao?', 'In the rain, a car with worn, smooth tyres skids more easily than one with grooved tyres. Why?'),
            [
              [q('Rãnh thoát nước ra để cao su chạm được mặt đường', 'Grooves drain the water so the rubber can touch the road'), q('Lốp nhẵn thì nổi trên lớp nước, hệ số ma sát tụt hẳn.', 'A smooth tyre rides on the water and the coefficient collapses.'), true],
              [q('Rãnh làm bánh xe nhẹ đi, nên bánh bám đường tốt hơn', 'Grooves make the wheel lighter, so it grips the road better'), q('Lực ép nhỏ đi thì ma sát tăng hay giảm?', 'With less pressing force, does friction grow or drop?')],
              [q('Lốp mòn có diện tích chạm đường nhỏ hơn', 'A worn tyre has a smaller area on the road'), q('Lốp nhẵn chạm đường nhiều hơn chứ. Diện tích có trong công thức không?', 'A smooth one touches more. And is area in the formula?')],
              [q('Nước mưa làm cho lốp mòn nặng thêm', 'Rain water makes a worn tyre heavier'), q('Vài giọt nước thêm được bao nhiêu trọng lượng?', 'How much weight can some drops add?')]
            ],
            q('Trên đường khô, lốp nhẵn vẫn bám tốt: xe đua dùng lốp không rãnh, và phải thay ngay khi trời mưa.', 'On a dry road smooth tyres grip well: racing cars use them, and must change them as soon as it rains.'),
            { svg: figA1, alt: q('Hai bánh xe trên đường ướt: một bánh còn rãnh, một bánh mòn nhẵn.', 'Two wheels on a wet road: one grooved, one worn smooth.') }),
          mc('p10fr-a2', 'connect',
            q('Ô tô chạy 20 m/s thì phanh, bốn bánh trượt trên đường khô, μ = 0,8, g = 10 m/s². Xe trượt bao xa mới dừng?', 'A car at 20 m/s brakes and slides on a dry road, μ = 0.8, g = 10 m/s². How far does it slide before stopping?'),
            [
              [q('2,5 m', '2.5 m'), q('Đó là số giây để dừng.', 'That is the number of seconds to stop.')],
              [q('8 m', '8 m'), q('Số ấy là độ lớn gia tốc, chưa phải quãng đường.', 'That number is the size of the acceleration, not a distance.')],
              [q('50 m', '50 m'), q('Con coi xe giữ 20 m/s suốt lúc phanh.', 'You let the car keep 20 m/s while braking.')],
              [q('25 m', '25 m'), q('Dừng sau 2,5 s với vận tốc trung bình 10 m/s.', 'It stops in 2.5 s at an average of 10 m/s.'), true]
            ],
            q('Ma sát μ·m·g chia cho m: a = μ·g = 8 m/s². Khối lượng biến mất, nên xe nặng hay nhẹ đều trượt xa như nhau.', 'Friction μ·m·g divided by m gives a = μ·g = 8 m/s². The mass drops out, so heavy and light cars slide equally far.'),
            { svg: figA2, alt: q('Ô tô chạy 20 m/s bắt đầu phanh, quãng đường trượt chưa biết.', 'A car at 20 m/s starts braking; the sliding distance is unknown.') }),
          {
            id: 'p10fr-a3', type: 'open', kind: 'explain',
            prompt: q('Trời mưa, luật nhắc tài xế giữ khoảng cách với xe trước xa hơn lúc trời khô. Con dùng ma sát và a = F : m giải thích vì sao.', 'In the rain, drivers are told to keep further from the car ahead than on a dry day. Use friction and a = F : m to explain why.'),
            figure: { svg: figA3, alt: q('Hai ô tô chạy nối nhau trên đường ướt dưới mưa.', 'Two cars, one behind the other, on a wet road in the rain.') },
            points: [
              q('Đường ướt làm hệ số ma sát giảm.', 'A wet road lowers the coefficient of friction.'),
              q('Lực hãm nhỏ hơn nên xe chậm lại từ từ hơn.', 'The braking force is smaller, so the car slows more gently.'),
              q('Xe đi thêm một quãng dài hơn mới dừng, nên cần chừa chỗ.', 'The car travels further before it stops, so it needs more room.')
            ],
            model: q('Đường ướt có lớp nước nên hệ số ma sát giảm. Ma sát là lực hãm xe, nó nhỏ đi thì gia tốc hãm F : m cũng nhỏ đi. Xe mất nhiều thời gian hơn mới dừng, và trong lúc ấy vẫn chạy tới, nên phải chừa khoảng cách xa hơn.', 'A film of water lowers the coefficient of friction. Friction is what brakes the car, so with less of it the braking F : m is smaller. The car takes longer to stop and keeps moving meanwhile, so it needs more room.'),
            explain: q('Nếu μ còn một nửa, quãng đường trượt dài gấp đôi, vì a = μ·g.', 'If μ halves, the sliding distance doubles, as a = μ·g.')
          }
        ],
        mission: q('Con đặt đồng xu, cục tẩy và viên đá lạnh lên một tấm bìa phẳng. Nâng dần một đầu tấm bìa. Vật nào trượt trước, vật nào trượt sau cùng? Vì sao?', 'Put a coin, a rubber and an ice cube on a flat board. Slowly lift one end. Which slides first and which last? Why?')
      },
      review: {
        cards: [
          { id: 'p10fr-r1', front: q('Đẩy vật mà vật vẫn yên, ma sát bằng bao nhiêu?', 'You push and it stays put. How large is friction?'), back: q('Bằng đúng lực đẩy.', 'Exactly as large as the push.') },
          { id: 'p10fr-r2', front: q('Công thức ma sát trượt?', 'What is the formula for sliding friction?'), back: q('F = μ·N, với N là lực ép vuông góc giữa hai mặt.', 'F = μ·N, where N is the force pressing the surfaces together.') },
          { id: 'p10fr-r3', front: q('Ma sát trượt có phụ thuộc diện tích chạm không?', 'Does sliding friction depend on contact area?'), back: q('Gần như không. Nó phụ thuộc vật liệu, bề mặt và lực ép.', 'Hardly at all. It depends on materials, surfaces and pressing force.') },
          { id: 'p10fr-r4', front: q('Vì sao vật đang trượt dễ đẩy hơn lúc bắt đầu?', 'Why is a sliding object easier to push than to start?'), back: q('Ma sát trượt nhỏ hơn mức ma sát nghỉ lớn nhất.', 'Sliding friction is below the limit of static friction.') },
          { id: 'p10fr-r5', front: q('Lực nào đẩy xe tới trước?', 'Which force drives a car forwards?'), back: q('Ma sát nghỉ của mặt đường lên bánh xe.', 'Static friction of the road on the wheels.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

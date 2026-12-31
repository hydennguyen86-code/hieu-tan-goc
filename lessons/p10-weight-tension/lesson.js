/* Lesson: p10-weight-tension — Trọng lực, trọng tâm và lực căng dây (Vật lí 10, Chương III, Bài 17). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-weight-tension/rope-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', load = M.load, beam = M.beam, cord = M.cord;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bag(x, y) { return path('M' + (x - 22) + ',' + (y + 4) + ' Q' + x + ',' + (y - 56) + ' ' + (x + 22) + ',' + (y + 4), '#64748b', 4) + '<path d="M' + (x - 36) + ',' + y + ' H' + (x + 36) + ' L' + (x + 44) + ',' + (y + 70) + ' H' + (x - 44) + ' Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  /** The three numbers of a moving load: weight P, tension T (N), drawn 1 px per newton from (x, y). */
  function pull(x, y, T, P) { return '<g class="pull" data-t="' + T + '" data-p="' + P + '">' + go(x, y - 6, x, y - 6 - T, BLUE) + go(x, y + 6, x, y + 6 + P, ORANGE) + dot(x, y, 7, INK) + '</g>'; }

  var figHook = card(bag(110, 90) + go(180, 120, 180, 92, GREEN) + bag(290, 90) + go(360, 150, 360, 50, GREEN) + lab(80, 188, 'nhấc êm', 'gently') + lab(296, 188, 'giật mạnh', 'a hard jerk') + path('M276,54 L288,64 L298,50', RED, 5), 218);

  /* learning part 1: weight */
  var figWeight = card('<circle cx="200" cy="60" r="26" fill="#f87171" stroke="' + INK + '" stroke-width="2.5"/>' + path('M200,36 Q204,24 214,20', '#166534', 4) + go(200, 60, 200, 140, ORANGE) + dot(200, 60, 5, INK) + same(244, 130, 'P', ORANGE, 28) + ground(170, '#65a30d') + same(90, 90, 'P = m·g', ORANGE, 28), 184);
  function world(x, vi, en, r, len) { return '<circle cx="' + x + '" cy="226" r="' + r + '" fill="' + (r > 76 ? '#93c5fd' : '#e5e7eb') + '" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="' + (x - 18) + '" y="' + (226 - r - 84) + '" width="36" height="30" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + go(x, 226 - r - 52, x, 226 - r - 52 + len, ORANGE) + lab(x, 218, vi, en); }
  var figMoon = card(world(100, 'Trái Đất', 'Earth', 78, 48) + world(300, 'Mặt Trăng', 'Moon', 74, 16) + same(100, 40, 'g ≈ 10', ORANGE) + lab(300, 40, 'g ≈ 1,6', 'g ≈ 1.6', ORANGE), 250);
  var figCentre = card('<g transform="translate(110 20)">' + '<path d="M0,10 L60,110 L-60,110 Z" fill="#c7d2fe" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M0,10 V136', RED, 3, DASH) + dot(0, 10, 5, INK) + '</g>' + '<g transform="translate(290 20)">' + '<path d="M0,10 L60,110 L-60,110 Z" fill="#c7d2fe" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M0,10 V110 M-60,110 L30,60', RED, 3, DASH) + dot(-60, 110, 5, INK) + dot(0, 76.7, 8, RED, RED) + '</g>' + same(330, 66, 'G', RED, 28), 172);

  /* learning part 2: tension */
  var figEnds = card(box(20, 60, 60, 60, '#cbd5e1') + path('M80,90 H310', GREY, 5) + dot(320, 90, 11, '#f2c79b') + go(84, 66, 144, 66, BLUE) + go(308, 66, 248, 66, BLUE) + lab(200, 144, 'dây kéo cả hai đầu', 'it pulls both ends', BLUE), 178);
  var figPulley = card(beam(150, 250, 24) + dot(200, 70, 28, '#e2e8f0') + dot(200, 70, 5, INK) + path('M172,70 V140 M228,70 V150', GREY, 4) + load(172, 140, 4) + dot(228, 158, 8, '#f2c79b') + go(140, 134, 140, 94, BLUE) + go(260, 150, 260, 110, BLUE) + num(98, 116, 40, 'N', BLUE) + num(304, 134, 40, 'N', BLUE), 200);

  /* learning part 3: moving load */
  function state(x, v, T, vi, en) { return (v ? go(x + 40, v > 0 ? 116 : 60, x + 40, v > 0 ? 60 : 116, GREEN) : '') + pull(x, 90, T, 40) + lab(x, 164, vi, en); }
  var figRest = card(state(110, 0, 40, 'treo yên', 'at rest') + state(280, 1, 40, 'lên đều', 'steadily up') + same(200, 34, 'T = P', BLUE, 26), 194);
  var figUp = card(state(100, 1, 64, 'lên nhanh dần', 'speeding up') + same(286, 80, 'T − P = m·a', BLUE, 28), 194);
  var figDown = card(state(114, -1, 20, 'xuống nhanh dần', 'speeding down') + same(286, 80, 'P − T = m·a', ORANGE, 28), 194);

  /* questions */
  var figC1 = card('<g transform="translate(110 150) scale(1.7)">' + person(0, 0, '#64748b') + '</g><g transform="translate(290 150) scale(1.7)">' + person(0, 0, '#64748b') + '</g>' + ground(153) + same(110, 44, '60 kg') + same(290, 44, '?', RED, 32) + lab(110, 180, 'Trái Đất', 'Earth') + lab(290, 180, 'Mặt Trăng', 'Moon'), 212);
  var figC2 = card(beam(150, 250, 24) + dot(200, 64, 26, '#e2e8f0') + dot(200, 64, 5, INK) + path('M174,64 V120 M226,64 L276,128', GREY, 4) + '<path d="M152,122 H196 L190,160 H158 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + '<g transform="translate(296 180) scale(1.3)">' + person(0, 0, '#0d9488') + '</g>' + ground(184) + go(326, 90, 326, 140, BLUE), 198);
  var figP1 = card(ground(140) + person(90, 138, '#0d9488') + person(310, 138, '#7c3aed') + path('M96,116 H304', GREY, 5) + go(80, 76, 24, 76, BLUE) + go(320, 76, 376, 76, BLUE) + same(100, 56, '200 N', BLUE) + same(300, 56, '200 N', BLUE) + same(200, 96, '?', RED, 32), 156);
  function cabin(x) { return box(x - 60, 40, 120, 130, '#f8fafc') + path('M' + x + ',43 V86', GREY, 3) + '<path d="M' + (x - 26) + ',112 L' + (x - 10) + ',88 H' + (x + 10) + ' L' + (x + 26) + ',112 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  var figP2 = card(cabin(200) + path('M200,38 V20', INK, 4) + path('M190,14 L200,20 L208,8', RED, 4) + go(300, 70, 300, 150, RED) + same(230, 78, '?', RED, 28), 184);
  var figP3 = card(ground(170) + '<g transform="translate(110 168) scale(1.9)">' + person(0, 0, '#0d9488') + '</g>' + '<g transform="translate(280 168) rotate(14) scale(1.9)">' + person(0, 0, '#0d9488') + '</g>' + '<g transform="rotate(14 280 168)">' + box(236, 108, 32, 42, '#fb923c') + '</g>', 186);
  var figP4 = card(path('M60,176 V30 H250', '#f59e0b', 9) + cord(220, 34, 96) + box(160, 96, 120, 50, '#fdba74') + same(220, 128, '600 kg') + go(310, 140, 310, 70, GREEN) + same(330, 40, 'T = ?', RED) + ground(180), 194);
  var figP5 = card(cabin(130) + path('M130,38 V8', INK, 4) + go(230, 90, 230, 40, GREEN) + go(230, 116, 230, 166, GREEN) + same(290, 110, 'T = ?', RED, 28), 184);
  var figP6 = card(beam(100, 200, 24) + cord(150, 28, 90) + box(110, 90, 80, 50) + same(150, 122, 'm = ?', RED, 21) + go(230, 130, 230, 60, GREEN) + same(300, 104, '5 m/s²', GREEN) + lab(290, 34, 'tối đa 90 N', '90 N at most'), 158);
  var figA1 = card(path('M30,30 V150 M370,30 V150', '#92400e', 8) + path('M34,40 L200,56 L366,40', GREY, 4) + path('M34,86 L200,150 L366,86', GREY, 4) + box(180, 56, 40, 26, '#a5b4fc') + box(180, 150, 40, 26, '#a5b4fc') + same(290, 30, 'A', BLUE, 24) + same(290, 156, 'B', BLUE, 24), 190);
  var figA2 = card(box(140, 60, 120, 90, '#e2e8f0') + path('M200,58 V14', INK, 5) + same(200, 112, '500 kg') + go(300, 140, 300, 60, GREEN) + same(348, 106, '3 m/s', GREEN) + same(250, 34, 'T = ?', RED), 166);
  var figA3 = card(ground(130) + box(30, 80, 100, 38, '#93c5fd') + dot(54, 124, 11, '#475569') + dot(108, 124, 11, '#475569') + box(270, 80, 100, 38, '#fca5a5') + dot(292, 124, 11, '#475569') + dot(346, 124, 11, '#475569') + path('M132,104 Q200,124 268,104', GREY, 4) + go(268, 50, 330, 50, GREEN) + same(200, 90, '?', RED, 30), 146);
  var figSummary = card(beam(60, 160, 24) + cord(110, 28, 80) + load(110, 80, 4) + pull(230, 90, 40, 40) + same(284, 66, 'T', BLUE, 28) + same(284, 130, 'P', ORANGE, 28) + same(200, 180, 'T − P = m·a'), 204);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-weight-tension',
    version: 1,
    minutes: 40,
    summary: q('Con phân biệt trọng lượng với khối lượng, biết dây kéo vật thế nào, và tính được lực căng khi vật đứng yên hay đang tăng tốc.', 'Tell weight from mass, know how a rope pulls, and find its tension for a load at rest or speeding up.'),
    terms: [q('trọng lực', 'gravity'), q('trọng lượng', 'weight'), q('trọng tâm', 'centre of gravity'), q('lực căng', 'tension'), q('ròng rọc cố định', 'fixed pulley')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Trọng lực và lực căng, Vật lí 10', 'Weight and tension, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DJJa6g1wCoI' },
      { kind: 'video', lang: 'en', source: 'Khan Academy Physics', verified: '2026-12-27', title: q('Lực căng dây (tiếng Anh)', 'The force of tension'), url: 'https://www.youtube.com/watch?v=9BJ_WWRgtLc' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ xách túi trái cây quai mảnh. Nhấc êm thì quai chịu được. Giật mạnh lên một cái, quai đứt.', 'Mum carries a fruit bag with thin handles. Lifted gently, they hold. One hard jerk upwards and they snap.'),
        prompt: q('Lúc giật, cái gì tăng lên?', 'During the jerk, what goes up?'),
        figure: { svg: figHook, alt: q('Hai túi giống nhau: một túi nhấc êm, một túi giật mạnh bị đứt quai.', 'Two identical bags: one lifted gently, one jerked so hard that a handle snaps.') },
        options: [
          { text: q('Trọng lượng của túi', 'The bag’s weight') },
          { text: q('Lực căng ở quai', 'The tension in the handles') },
          { text: q('Khối lượng trái cây', 'The mass of the fruit') }
        ],
        answer: 1,
        reveal: q('Trái cây vẫn ngần ấy, Trái Đất vẫn hút như cũ. Nhưng muốn túi vọt lên nhanh, quai phải kéo mạnh hơn trọng lượng, phần dư mới tạo ra gia tốc. Giật càng mạnh, phần dư càng lớn, tới lúc quai không chịu nổi.', 'The fruit is the same and the Earth pulls as before. But to shoot the bag upwards the handles must pull harder than its weight: the extra makes the acceleration. The harder the jerk, the larger the extra, until the handles give way.')
      },
      explore: {
        intro: q('Con đoán trước, số đo lực hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the forces. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-weight-tension/rope-lab',
        tasks: [
          { id: 'p10wt-t1', auto: true, text: q('Mở Dây căng hơn không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the rope tighter? Get 4 cases right on the first guess.') },
          { id: 'p10wt-t2', auto: true, text: q('Mở Dây căng bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much tension? Get 4 cases right on the first guess.') },
          { id: 'p10wt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vật đi lên thì dây có luôn căng hơn không?', 'Answer for yourself, then tick: is the rope always tighter when the load goes up?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trái Đất kéo mạnh cỡ nào?', 'How hard does the Earth pull?'),
            items: [
              { svg: figWeight, alt: q('Quả táo chịu trọng lực P hướng thẳng xuống, P = m·g.', 'An apple with gravity P straight down, P = m·g.'), text: q('**Trọng lực** kéo vật thẳng xuống. Độ lớn của nó gọi là **trọng lượng**: P = m·g, tính bằng niutơn.', '**Gravity** pulls straight down. Its size is the **weight**: P = m·g, in newtons.') },
              { svg: figMoon, alt: q('Cùng một thùng: mũi tên trọng lực trên Mặt Trăng ngắn hơn trên Trái Đất.', 'The same crate: the weight arrow on the Moon is shorter than on Earth.'), text: q('Số g tuỳ nơi. Cùng một cái thùng, lên Mặt Trăng chỉ còn bị kéo bằng khoảng một phần sáu.', 'The value of g depends on where you are. On the Moon the same crate is pulled only about a sixth as hard.') },
              { svg: figCentre, alt: q('Tấm bìa tam giác treo hai lần, hai đường dây dọi cắt nhau tại G.', 'A triangular card hung twice; the two plumb lines cross at G.'), text: q('**Trọng tâm** G là chỗ đặt trọng lực. Treo tấm bìa ở hai lỗ, kẻ hai đường dây dọi, chúng cắt nhau ở G.', 'Gravity acts at the **centre of gravity** G. Hang a card from two holes and draw both plumb lines: they cross at G.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Con nặng 40 kg” là nói khối lượng. Trọng lượng là lực, tính bằng niutơn: khoảng 400 N.', '“I weigh 40 kg” states a mass. Weight is a force, measured in newtons: about 400 N.') },
          { type: 'check', question: mc('p10wt-c1', 'predict',
            q('Phi hành gia 60 kg lên Mặt Trăng, nơi g chỉ còn 1,6 m/s². Khối lượng và trọng lượng thay đổi thế nào?', 'A 60 kg astronaut goes to the Moon, where g is 1.6 m/s². What happens to mass and weight?'),
            [
              [q('Cả hai cùng giảm sáu lần', 'Both become six times smaller'), q('Cơ thể có mất đi phần nào khi bay lên đó không?', 'Does the body lose any part of itself on the way?')],
              [q('Khối lượng y nguyên, trọng lượng giảm', 'Mass stays, weight drops'), q('Lượng chất trong người không đổi, nhưng g nhỏ hơn.', 'The amount of matter is the same, but g is smaller.'), true],
              [q('Trọng lượng y nguyên, khối lượng giảm', 'Weight stays, mass drops'), q('Trọng lượng bằng m·g. Số nào vừa đổi?', 'Weight is m·g. Which of those has just changed?')],
              [q('Cả hai đều không thay đổi', 'Neither of them changes'), q('Vì sao phi hành gia nhảy cao hẳn lên ở đó?', 'Why do astronauts jump so high up there?')]
            ],
            q('Khối lượng vẫn 60 kg. Trọng lượng từ 600 N còn 60 × 1,6 = 96 N.', 'The mass is still 60 kg. The weight goes from 600 N to 60 × 1.6 = 96 N.'),
            { svg: figC1, alt: q('Phi hành gia 60 kg trên Trái Đất, và trên Mặt Trăng với dấu hỏi.', 'A 60 kg astronaut on Earth, and on the Moon with a question mark.') }) },
          {
            type: 'chain',
            title: q('Dây kéo vật thế nào?', 'How does a rope pull?'),
            items: [
              { svg: figEnds, alt: q('Dây nối thùng và tay, hai mũi tên hướng vào giữa dây.', 'A rope joins a crate and a hand; two arrows point to its middle.'), text: q('Dây bị kéo căng thì kéo lại vật ở cả hai đầu, dọc theo dây, hướng về giữa dây. Đó là **lực căng**.', 'A stretched rope pulls back on both ends, along itself, towards its middle. That is **tension**.') },
              { svg: figPulley, alt: q('Dây qua ròng rọc cố định, hai bên cùng căng 40 N.', 'A rope over a fixed pulley with 40 N of tension on both sides.'), text: q('Dây rất nhẹ thì chỗ nào cũng căng như nhau, kể cả khi vắt qua ròng rọc trơn.', 'A very light rope is equally tight everywhere, even when it runs over a smooth pulley.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Dây chỉ kéo được, không đẩy được. Vẽ lực căng, con luôn vẽ mũi tên đi ra khỏi vật, dọc theo dây.', 'A rope can pull but never push. Always draw tension pointing away from the object, along the rope.') },
          { type: 'check', question: mc('p10wt-c2', 'explain',
            q('Kéo xô nước lên cao, bác thợ dùng ròng rọc cố định thay vì đứng trên cao kéo thẳng lên. Cách này lợi ở chỗ nào?', 'To raise a bucket, a builder uses a fixed pulley instead of standing above and pulling up. What is the gain?'),
            [
              [q('Lực kéo chỉ còn một nửa', 'The pull is only half as large'), q('Chỉ có một nhánh dây đỡ xô. Nó phải gánh bao nhiêu?', 'Just one strand holds the bucket. How much does it carry?')],
              [q('Xô nước trở nên nhẹ hơn', 'The bucket of water becomes lighter'), q('Khối lượng nước có đổi không? Còn g thì sao?', 'Does the mass of the water change? Does g?')],
              [q('Được kéo xuống, dùng cả sức nặng cơ thể', 'You pull down and can use your body weight'), q('Lực căng vẫn thế, chỉ có hướng kéo là tiện hơn.', 'The tension is the same; the direction is handier.'), true],
              [q('Dây dài hơn nên đỡ căng hơn', 'The rope is longer, so it is less tight'), q('Dây rất nhẹ thì độ dài có làm đổi lực căng không?', 'For a very light rope, does its length change the tension?')]
            ],
            q('Muốn kéo nhẹ hơn phải dùng ròng rọc động: khi ấy hai nhánh dây cùng gánh xô.', 'To pull with less force you need a moving pulley, where two strands share the bucket.'),
            { svg: figC2, alt: q('Một người kéo dây xuống qua ròng rọc cố định để nâng xô nước.', 'A person pulls a rope down over a fixed pulley to raise a bucket.') }) },
          {
            type: 'chain',
            title: q('Vật tăng tốc thì sao?', 'What if the load speeds up?'),
            items: [
              { svg: figRest, alt: q('Treo yên hay đi lên đều: hai mũi tên T và P dài bằng nhau.', 'At rest or steadily up: arrows T and P have equal lengths.'), text: q('Vận tốc không đổi thì hợp lực bằng 0, nên T = P. Đi lên đều cũng giống treo yên.', 'With constant velocity the resultant is 0, so T = P. Going up steadily is just like hanging still.') },
              { svg: figUp, alt: q('Lên nhanh dần: mũi tên T dài hơn P, T − P = m·a.', 'Speeding up: arrow T is longer than P, T − P = m·a.'), text: q('Nhanh dần lên trên: dây kéo hơn trọng lượng một phần bằng m·a. Đó là lúc quai túi đứt.', 'Speeding up upwards: the rope beats the weight by m·a. That is when bag handles snap.') },
              { svg: figDown, alt: q('Xuống nhanh dần: mũi tên T ngắn hơn P, P − T = m·a.', 'Speeding down: arrow T is shorter than P, P − T = m·a.'), text: q('Nhanh dần xuống dưới: dây kéo kém trọng lượng một phần bằng m·a, nên dây bớt căng.', 'Speeding up downwards: the rope falls short of the weight by m·a, so it slackens.') }
            ]
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vật treo trên dây, lực căng T hướng lên, trọng lực P hướng xuống, T − P = m·a.', 'A load on a rope: tension T up, weight P down, T − P = m·a.') },
        keyPoints: [
          { svg: figWeight, alt: q('P = m·g.', 'P = m·g.'), text: q('P = m·g, đặt ở trọng tâm, hướng thẳng xuống.', 'P = m·g, acting at the centre of gravity, straight down.') },
          { svg: figEnds, alt: q('Dây kéo cả hai đầu.', 'A rope pulls both ends.'), text: q('Lực căng nằm dọc theo dây và luôn là lực kéo.', 'Tension lies along the rope and is always a pull.') },
          { svg: figUp, alt: q('T − P = m·a.', 'T − P = m·a.'), text: q('Gia tốc hướng lên: T lớn hơn P. Hướng xuống: T nhỏ hơn.', 'Upward acceleration: T is larger than P. Downward: T is smaller.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('T − P = m·a chính là a = F : m viết cho vật treo trên dây.', 'T − P = m·a is just a = F : m for a load on a rope.') },
          { lesson: 'p10-action-reaction', note: q('Dây kéo vật lên bao nhiêu thì vật kéo dây xuống bấy nhiêu.', 'As hard as the rope pulls the load up, the load pulls the rope down.') },
          { lesson: 'p10-force-sum', note: q('Hai dây xiên cùng giữ một vật: cộng hai lực căng bằng hình bình hành.', 'Two slanted ropes on one load: add the tensions with a parallelogram.') }
        ]
      },
      practice: {
        questions: [
          mc('p10wt-p1', 'find-error',
            q('Hai bạn kéo hai đầu dây, mỗi bạn 200 N, dây nằm yên. Tú bảo: “Dây căng 400 N, vì cộng hai lực lại.” Tú sai ở đâu?', 'Two friends pull the ends of a rope with 200 N each and it stays still. Tu says: “The tension is 400 N, adding the two.” Where is the mistake?'),
            [
              [q('Dây không căng, vì hai lực ngược chiều bù nhau hết', 'There is no tension, as the opposite forces cancel out'), q('Hợp lực lên dây bằng 0 thật. Nhưng cắt dây ra thì hai bạn có ngã không?', 'The resultant on the rope is 0. But cut it: would they fall over?')],
              [q('Dây căng 100 N, mỗi bạn góp một nửa', 'The tension is 100 N, half from each friend'), q('Mỗi bạn thấy dây kéo mình bao nhiêu niutơn?', 'How hard does each friend feel the rope pull?')],
              [q('Dây chỉ căng 400 N ở đúng điểm giữa', 'It is 400 N, but at the midpoint only'), q('Dây nhẹ thì có chỗ nào căng hơn chỗ khác không?', 'Is any part of a light rope tighter than the rest?')],
              [q('Dây căng 200 N, như khi buộc một đầu vào cột', 'It is 200 N, as if one end were tied to a post'), q('Bạn kia chỉ làm việc của cái cột: giữ cho đầu dây đứng yên.', 'The other friend does the post’s job: holding the end still.'), true]
            ],
            q('Móc một lực kế vào giữa dây sẽ đọc đúng số ấy. Mỗi đầu dây kéo bạn cầm nó 200 N.', 'A spring scale in the middle would read just that. Each end pulls its holder with 200 N.'),
            { svg: figP1, alt: q('Hai bạn kéo hai đầu dây, mỗi bên 200 N.', 'Two friends pull the ends of a rope, 200 N each.') }),
          mc('p10wt-p2', 'what-if',
            q('Đèn 2 kg treo trong buồng thang máy. Giả sử cáp đứt, cả buồng rơi tự do. Lực căng dây treo đèn lúc ấy ra sao?', 'A 2 kg lamp hangs in a lift cabin. Suppose the cable breaks and the cabin falls freely. What is the tension in the lamp’s cord?'),
            [
              [q('Tăng gấp đôi', 'It doubles'), q('Đèn có bị dây kéo vọt lên không, hay cả hai cùng rơi?', 'Is the cord yanking the lamp up, or are both falling?')],
              [q('Vẫn 20 N như lúc đứng yên', 'Still 20 N, as at rest'), q('Nếu T = P thì đèn có gia tốc không? Nó đang rơi mà.', 'If T = P, would the lamp accelerate? It is falling.')],
              [q('Mất hẳn, dây chùng', 'It vanishes; the cord is slack'), q('Đèn tự rơi với gia tốc g, không cần dây kéo gì.', 'The lamp falls at g by itself; the cord does nothing.'), true],
              [q('Đổi chiều, dây đẩy đèn xuống', 'It reverses and pushes the lamp down'), q('Sợi dây mềm có đẩy được vật nào không?', 'Can a limp cord push anything?')]
            ],
            q('P − T = m·a với a = g thì T = 0. Người trong buồng cũng thấy mình lơ lửng, như phi hành gia trên trạm.', 'P − T = m·a with a = g gives T = 0. A person inside would float, like astronauts on a space station.'),
            { svg: figP2, alt: q('Buồng thang máy đứt cáp đang rơi, bên trong có đèn treo.', 'A lift cabin with a broken cable falling, a lamp hanging inside.') }),
          mc('p10wt-p3', 'explain',
            q('Đeo ba lô nặng sau lưng, ai cũng hơi ngả người về trước. Vì sao?', 'With a heavy backpack on, everyone leans forwards a little. Why?'),
            [
              [q('Để ba lô nhẹ bớt đi', 'To make the backpack lighter'), q('Ngả người có làm đổi m hay g của ba lô không?', 'Does leaning change the backpack’s m or g?')],
              [q('Để trọng tâm chung ở trên bàn chân', 'To keep the joint centre of gravity over the feet'), q('Ba lô kéo trọng tâm ra sau, nên người bù lại về trước.', 'The pack shifts the centre back, so the body shifts forwards.'), true],
              [q('Để trọng lực kéo người đi tới nhanh hơn', 'So that gravity pulls the walker along faster'), q('Trọng lực hướng về đâu? Nó có kéo ngang được không?', 'Which way does gravity point? Can it pull sideways?')],
              [q('Để quai ba lô không còn căng nữa', 'So that the straps carry no tension at all'), q('Nếu quai không kéo, cái gì giữ ba lô lại?', 'If the straps did not pull, what would hold the pack?')]
            ],
            q('Trọng tâm mà lệch ra ngoài bàn chân thì ngã. Xách một xô nặng, con cũng nghiêng về phía tay kia.', 'If the centre of gravity leaves your feet, you topple. With one heavy bucket you lean to the other side.'),
            { svg: figP3, alt: q('Một người đứng thẳng, một người đeo ba lô ngả về trước.', 'One person upright, one with a backpack leaning forwards.') }),
          {
            id: 'p10wt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cần cẩu nâng kiện hàng 600 kg đi lên nhanh dần với gia tốc 0,5 m/s². Lấy g = 10 m/s². Lực căng của dây cáp là bao nhiêu niutơn?', 'A crane lifts a 600 kg load, speeding up at 0.5 m/s² upwards. Take g = 10 m/s². What is the tension in the cable, in newtons?'),
            figure: { svg: figP4, alt: q('Cần cẩu nâng kiện 600 kg đi lên, lực căng chưa biết.', 'A crane lifts a 600 kg load; the tension is unknown.') },
            answer: 6300, tolerance: 0.5, unit: q('N', 'N'),
            commonErrors: [
              { value: 6000, feedback: q('Đó là trọng lượng. Với lực ấy kiện hàng chỉ đứng yên hoặc lên đều.', 'That is the weight. With it the load would stay still or rise steadily.') },
              { value: 300, feedback: q('Đó mới là phần dư m·a. Dây còn phải gánh cả trọng lượng.', 'That is the extra m·a alone. The cable carries the weight as well.') },
              { value: 5700, feedback: q('Kiện hàng nhanh dần lên trên thì dây kéo hơn hay kém trọng lượng?', 'The load speeds up upwards: does the cable pull more or less than the weight?') }
            ],
            wrongFeedback: q('Viết hai lực lên kiện hàng rồi dùng T − P = m·a.', 'Write the two forces on the load, then use T − P = m·a.'),
            hint: q('Tìm trọng lượng, tìm phần dư m·a, rồi cộng lại.', 'Find the weight, find the extra m·a, then add.'),
            explain: q('P = 600 × 10 = 6 000 N. Phần dư: 600 × 0,5 = 300 N. T = 6 300 N.', 'P = 600 × 10 = 6,000 N. The extra: 600 × 0.5 = 300 N. T = 6,300 N.')
          },
          {
            id: 'p10wt-p5', type: 'order', kind: 'predict',
            prompt: q('Một chiếc đèn treo trong thang máy. Xếp bốn lúc theo lực căng dây treo đèn, từ nhỏ tới lớn.', 'A lamp hangs in a lift. Order these four moments by the tension in its cord, smallest first.'),
            figure: { svg: figP5, alt: q('Đèn treo trong thang máy, mũi tên lên và xuống, lực căng chưa biết.', 'A lamp in a lift, arrows up and down, tension unknown.') },
            items: [
              { text: q('Thang rơi tự do', 'The lift falls freely') },
              { text: q('Thang đi xuống, nhanh dần 2 m/s²', 'Going down, speeding up at 2 m/s²') },
              { text: q('Thang đi xuống đều', 'Going down steadily') },
              { text: q('Thang đi xuống, chậm dần 2 m/s²', 'Going down, slowing at 2 m/s²') }
            ],
            wrongFeedback: q('Đừng nhìn chiều chuyển động, hãy nhìn chiều gia tốc.', 'Ignore the direction of motion; look at the direction of acceleration.'),
            hint: q('Gia tốc hướng xuống làm dây bớt căng, hướng lên làm dây căng thêm.', 'A downward acceleration slackens the cord, an upward one tightens it.'),
            explain: q('Rơi tự do: T = 0. Nhanh dần xuống: T nhỏ hơn P. Đều: T = P. Chậm dần khi xuống: gia tốc hướng lên, T lớn hơn P.', 'Free fall: T = 0. Speeding down: T below P. Steady: T = P. Slowing on the way down: upward acceleration, T above P.')
          },
          mc('p10wt-p6', 'compute',
            q('Sợi dây chỉ chịu được tối đa 90 N. Kéo vật lên nhanh dần với gia tốc 5 m/s², lấy g = 10 m/s², thì vật nặng nhất là bao nhiêu?', 'A string holds 90 N at most. If a load is pulled up speeding up at 5 m/s², with g = 10 m/s², what is the largest mass?'),
            [
              [q('6 kg', '6 kg'), q('Mỗi kg cần 10 + 5 = 15 N.', 'Each kg needs 10 + 5 = 15 N.'), true],
              [q('9 kg', '9 kg'), q('Số này đúng khi treo yên. Ở đây vật còn đang nhanh dần.', 'That is right at rest. Here the load is speeding up.')],
              [q('18 kg', '18 kg'), q('Kéo nhanh dần lên thì dây đỡ căng hơn hay căng thêm?', 'Speeding up upwards: is the string slacker or tighter?')],
              [q('75 kg', '75 kg'), q('Con trừ niutơn cho m/s². Hai đại lượng ấy không trừ nhau được.', 'You subtracted m/s² from newtons. Those cannot be subtracted.')]
            ],
            q('T = m·(g + a) = 15·m. Để T không quá 90 N thì m không quá 90 : 15.', 'T = m·(g + a) = 15·m. For T to stay within 90 N, m is at most 90 : 15.'),
            { svg: figP6, alt: q('Vật chưa biết khối lượng được kéo lên với gia tốc 5 m/s², dây chịu tối đa 90 N.', 'A load of unknown mass pulled up at 5 m/s² on a string that holds 90 N at most.') })
        ]
      },
      apply: {
        intro: q('Dây phơi, cáp thang máy, dây kéo xe: đứt hay không là do lực căng.', 'Washing lines, lift cables, tow ropes: whether they snap depends on tension.'),
        questions: [
          mc('p10wt-a1', 'real-world',
            q('Phơi cùng một tấm chăn ướt: dây A căng ngang gần thẳng, dây B để võng. Dây A đứt, dây B thì không. Vì sao?', 'The same wet blanket: line A is stretched almost flat, line B sags. Line A snaps, line B holds. Why?'),
            [
              [q('Dây càng ngang, phần kéo lên của nó càng nhỏ', 'The flatter the line, the smaller its upward part'), q('Nên lực căng phải rất lớn mới đủ phần hướng lên để đỡ chăn.', 'So the tension must be huge for its upward part to hold the blanket.'), true],
              [q('Dây càng ngang, tấm chăn càng nặng thêm', 'The flatter the line, the heavier the blanket gets'), q('Trọng lượng chăn là m·g. Cách căng dây có đổi được nó không?', 'The blanket’s weight is m·g. Can the line change that?')],
              [q('Dây võng thì dài hơn nên chịu được lực lớn hơn', 'A sagging line is longer, so it can stand a larger force'), q('Cùng loại dây, dài hơn có bền hơn không?', 'Same kind of line: is a longer piece any stronger?')],
              [q('Dây võng thì không còn bị căng chút nào', 'A sagging line is under no tension at all'), q('Nếu dây không kéo, cái gì giữ chăn khỏi rơi?', 'If the line did not pull, what would hold the blanket up?')]
            ],
            q('Dây điện ngoài đường cũng được mắc hơi võng, vừa để bớt căng, vừa để trời lạnh dây co lại không đứt.', 'Power lines are hung with some sag too: less tension, and room to shrink in the cold.'),
            { svg: figA1, alt: q('Dây A gần thẳng, dây B võng sâu, cùng treo một tấm chăn.', 'Line A almost straight, line B sagging deeply, each with the same blanket.') }),
          mc('p10wt-a2', 'connect',
            q('Thang máy 500 kg từ đứng yên bắt đầu đi lên, sau 2 s đạt 3 m/s. Lấy g = 10 m/s². Lực căng của cáp trong 2 s ấy là bao nhiêu?', 'A 500 kg lift starts from rest and reaches 3 m/s upwards after 2 s. Take g = 10 m/s². What is the cable tension during those 2 s?'),
            [
              [q('5 000 N', '5,000 N'), q('Với lực ấy thang đứng yên mãi. Cái gì làm nó nhanh dần?', 'With that force it would stay at rest. What speeds it up?')],
              [q('4 250 N', '4,250 N'), q('Lực ấy nhỏ hơn trọng lượng. Thang có đi lên được không?', 'That is below the weight. Would the lift go up?')],
              [q('6 500 N', '6,500 N'), q('Con lấy 3 m/s làm gia tốc rồi. Mỗi giây thang nhanh thêm bao nhiêu?', 'You used 3 m/s as the acceleration. How much speed is gained each second?')],
              [q('5 750 N', '5,750 N'), q('Gia tốc 1,5 m/s² cần thêm 750 N ngoài trọng lượng.', 'An acceleration of 1.5 m/s² needs 750 N on top of the weight.'), true]
            ],
            q('a = 3 : 2 = 1,5 m/s². P = 5 000 N, phần dư 500 × 1,5 = 750 N.', 'a = 3 : 2 = 1.5 m/s². P = 5,000 N and the extra is 500 × 1.5 = 750 N.'),
            { svg: figA2, alt: q('Thang máy 500 kg đi lên, đạt 3 m/s, lực căng cáp chưa biết.', 'A 500 kg lift going up, reaching 3 m/s, cable tension unknown.') }),
          {
            id: 'p10wt-a3', type: 'open', kind: 'explain',
            prompt: q('Kéo một xe chết máy, tài xế xe trước phải cho dây căng từ từ rồi mới tăng ga. Vọt đi lúc dây còn chùng thì dây dễ đứt. Con giải thích vì sao.', 'Towing a broken-down car, the driver in front must tighten the rope slowly before speeding up. Shooting off with a slack rope may snap it. Explain why.'),
            figure: { svg: figA3, alt: q('Xe đỏ kéo xe xanh bằng một sợi dây còn chùng.', 'A red car tows a blue one with a slack rope.') },
            points: [
              q('Dây căng đột ngột thì xe sau phải có vận tốc gần như ngay lập tức.', 'If the rope tightens suddenly, the car behind must gain speed almost at once.'),
              q('Vận tốc đổi trong thời gian rất ngắn nên gia tốc rất lớn.', 'A quick change of velocity means a very large acceleration.'),
              q('Lực căng phải lớn theo gia tốc, vượt sức chịu của dây.', 'The tension grows with the acceleration and exceeds what the rope can hold.')
            ],
            model: q('Xe trước vọt đi, tới lúc dây căng thì xe sau vẫn đứng yên. Xe sau phải có vận tốc gần như ngay lập tức, nên gia tốc rất lớn. Lực căng bằng khối lượng xe nhân gia tốc, cũng rất lớn, nên dây đứt. Căng từ từ thì gia tốc nhỏ.', 'The front car shoots off, and when the rope tightens the other is still at rest. It must gain speed almost at once, so its acceleration is huge. The tension is the car’s mass times that acceleration, so the rope snaps. Done slowly, the acceleration is small.'),
            explain: q('Dây leo núi vì thế được làm co giãn: nó kéo dài thời gian hãm khi người leo bị rơi.', 'That is why climbing ropes stretch: they lengthen the stopping time when a climber falls.')
          }
        ],
        mission: q('Con treo chai nước nhỏ vào dây thun. Giữ yên rồi nâng thật nhanh, sau đó hạ thật nhanh. Lúc nào dây thun dài ra, lúc nào co lại?', 'Hang a small water bottle from a rubber band. Hold still, then raise it fast, then lower it fast. When does the band stretch more, and when less?')
      },
      review: {
        cards: [
          { id: 'p10wt-r1', front: q('Trọng lượng khác khối lượng thế nào?', 'How does weight differ from mass?'), back: q('Khối lượng tính bằng kg, ở đâu cũng vậy. Trọng lượng P = m·g tính bằng N, đổi theo g.', 'Mass is in kg and the same everywhere. Weight P = m·g is in N and changes with g.') },
          { id: 'p10wt-r2', front: q('Lực căng dây có phương và chiều thế nào?', 'What is the direction of tension?'), back: q('Dọc theo dây, luôn kéo vật về phía dây.', 'Along the rope, always pulling the object towards it.') },
          { id: 'p10wt-r3', front: q('Vật đi lên đều, lực căng so với trọng lượng?', 'A load rises steadily. Tension against weight?'), back: q('Bằng nhau, vì gia tốc bằng 0.', 'Equal, as the acceleration is 0.') },
          { id: 'p10wt-r4', front: q('Vật đi lên nhanh dần, lực căng tính thế nào?', 'A load speeds up upwards. How do you find the tension?'), back: q('T = P + m·a, tức T = m·(g + a).', 'T = P + m·a, that is T = m·(g + a).') },
          { id: 'p10wt-r5', front: q('Tìm trọng tâm tấm bìa bằng cách nào?', 'How do you find a card’s centre of gravity?'), back: q('Treo ở hai lỗ khác nhau, kẻ hai đường dây dọi. Chỗ cắt nhau là trọng tâm.', 'Hang it from two holes and draw the plumb lines. They cross at the centre of gravity.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

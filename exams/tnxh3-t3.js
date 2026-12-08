/* Thi thử tháng 3 · Tự nhiên và Xã hội 3 (Kết nối tri thức): Chủ đề 5 · Bài 20 Cơ quan tuần hoàn, Bài 21 Chăm sóc và bảo vệ
 * cơ quan tuần hoàn, Bài 22 Cơ quan thần kinh, Bài 23 Chăm sóc và bảo vệ cơ quan thần kinh.
 * Câu viết riêng cho đề. Mỗi phương án sai là một hiểu nhầm hay gặp; phản hồi gọi đúng hiểu nhầm đó.
 * Sơ đồ đánh số: tim (1), mạch máu (2); não (1), tuỷ sống (2), dây thần kinh (3) (tests/exams-t3-5.test.js kiểm số và vị trí).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', SKIN = '#fde7d4', SKIN_LINE = '#c2410c', NERVE = '#ca8a04';
  var LBL = { size: 22, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* ---------- hình: người nhìn từ phía trước (bên phải hình là bên trái người) ---------- */
  function bodyOutline() {
    var limb = '" stroke="' + SKIN_LINE + '" stroke-width="30" stroke-linecap="round" fill="none"/>', fill = '" stroke="' + SKIN + '" stroke-width="25" stroke-linecap="round" fill="none"/>';
    var arms = 'M146,104 L108,222 M254,104 L292,222', legs = 'M176,224 L170,326 M224,224 L230,326';
    var s = '<path d="' + arms + ' ' + legs + limb + '<path d="' + arms + ' ' + legs + fill;
    s += '<path d="M150,92 h100 q12,0 12,12 v112 q0,14 -14,14 h-96 q-14,0 -14,-14 v-112 q0,-12 12,-12 Z" fill="' + SKIN + '" stroke="' + SKIN_LINE + '" stroke-width="2.5"/>';
    s += '<rect x="188" y="74" width="24" height="22" fill="' + SKIN + '"/><circle cx="200" cy="46" r="32" fill="' + SKIN + '" stroke="' + SKIN_LINE + '" stroke-width="2.5"/>';
    return s;
  }
  function badge(n, cx, cy, tx, ty) {
    return '<line x1="' + cx + '" y1="' + cy + '" x2="' + tx + '" y2="' + ty + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle class="badge" data-n="' + n + '" cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + T(cx, cy + 8, String(n), '', { size: 22, weight: 900, fill: INK });
  }
  /** Cơ quan tuần hoàn: tim đỏ ở ngực, lệch về bên trái người (bên phải hình); mạch máu đỏ và xanh đi khắp cơ thể. */
  var HEART = [216, 132];
  function heart(x, y, k) {
    return '<path class="heart" d="M' + x + ',' + (y + 18 * k) + ' C' + (x - 26 * k) + ',' + (y + 2 * k) + ' ' + (x - 22 * k) + ',' + (y - 20 * k) + ' ' + x + ',' + (y - 8 * k) +
      ' C' + (x + 22 * k) + ',' + (y - 20 * k) + ' ' + (x + 26 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y + 18 * k) + ' Z" fill="' + RED + '" stroke="#7f1d1d" stroke-width="2.5"/>';
  }
  function vessels() {
    var red = '" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>', blue = '" stroke="#3b82f6" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return '<path class="vessel" d="M210,122 C206,100 204,84 204,30 M214,140 C186,150 150,140 114,212 M218,140 C250,150 262,150 286,212 M212,146 C204,190 190,220 176,320 M220,146 C224,190 228,220 232,320' + red +
      '<path class="vessel" d="M198,122 C196,100 196,84 196,30 M206,136 C180,140 140,130 104,212 M226,136 C252,140 270,140 296,212 M204,148 C196,190 182,220 166,320 M226,148 C232,190 236,220 238,320' + blue;
  }
  var figCirculation = card(bodyOutline() + vessels() + heart(HEART[0], HEART[1], 1.1) +
    badge(1, 340, 110, HEART[0] + 14, HEART[1]) + badge(2, 50, 170, 135.5, 177.8), 340);   // điểm cuối nằm trên mạch máu đỏ (Bézier t = 0,8)
  var figHeartArrow = card(bodyOutline() + heart(HEART[0], HEART[1], 1.1) + arrow(350, 70, HEART[0] + 22, HEART[1] - 6, RED, 6) + T(366, 66, '?', '', { size: 34, weight: 900, fill: RED }), 340);

  /** Cơ quan thần kinh: não trong đầu, tuỷ sống chạy dọc lưng, dây thần kinh toả ra tay chân. */
  var BRAIN = [200, 40], CORD = [200, 160], NERVE_PT = [118, 196];
  function nervous() {
    var s = '<path class="brain" d="M174,46 C170,26 186,16 200,20 C214,14 232,26 228,44 C232,58 214,66 200,62 C186,68 168,60 174,46 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/>';
    s += '<path d="M186,34 q8,6 0,14 M204,26 q-6,10 4,16 M216,36 q-8,6 2,14" stroke="#9d174d" stroke-width="2" fill="none"/>';
    s += '<line class="cord" x1="200" y1="62" x2="200" y2="226" stroke="' + NERVE + '" stroke-width="9" stroke-linecap="round"/>';
    s += '<path class="nerve" d="M200,104 C180,108 150,120 108,222 M200,104 C220,108 250,120 292,222 M200,220 C190,250 176,280 170,326 M200,220 C210,250 224,280 230,326 M200,140 C186,150 170,156 160,170 M200,140 C214,150 230,156 240,170" stroke="' + NERVE + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    return s;
  }
  var figNervous = card(bodyOutline() + nervous() + badge(1, 330, 40, BRAIN[0] + 26, BRAIN[1]) + badge(2, 340, 150, CORD[0] + 4, CORD[1]) + badge(3, 50, 160, NERVE_PT[0] + 8, NERVE_PT[1] - 10), 340);

  /** Hai ngón tay đặt lên cổ tay (phía ngón cái) để đếm mạch. */
  var figPulse = card('<path d="M30,120 h210 q20,0 34,-10 l40,-24 q14,-8 20,4 q4,10 -8,18 l-20,14 h56 q14,0 14,12 q0,12 -14,12 h-40 q10,10 0,22 q-8,8 -60,8 h-222 Z" fill="' + SKIN + '" stroke="' + SKIN_LINE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="196" y="70" width="22" height="64" rx="11" fill="#fcd9bd" stroke="' + SKIN_LINE + '" stroke-width="3"/><rect x="222" y="66" width="22" height="66" rx="11" fill="#fcd9bd" stroke="' + SKIN_LINE + '" stroke-width="3"/>' +
    '<path d="M190,32 h20 l8,-14 l10,28 l8,-14 h20" stroke="' + RED + '" stroke-width="4" fill="none" stroke-linejoin="round"/>', 200);

  /** Bạn nhỏ chạy nhanh trên sân, mồ hôi, trái tim có dấu hỏi. */
  var LIMB = '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var figRun = card('<rect x="0" y="196" width="400" height="34" fill="#bbf7d0"/>' +
    '<circle cx="150" cy="58" r="20" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M146,78 L132,134' + LIMB + '<path d="M142,92 L110,110 M142,92 L176,80' + LIMB + '<path d="M132,134 L104,164 L88,160 M132,134 L162,164 L168,194' + LIMB +
    '<path d="M72,80 h22 M66,100 h22 M72,120 h22" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M176,50 q4,8 0,12 q-4,-4 0,-12 Z M184,70 q4,8 0,12 q-4,-4 0,-12 Z" fill="#38bdf8"/>' +
    heart(300, 100, 1.8) + T(300, 112, '?', '', { size: 30, weight: 900, fill: '#fff' }), 230);

  /** Tay chạm cốc nước nóng (hơi bốc lên) rồi rụt lại (mũi tên). */
  var figHotCup = card('<path d="M90,90 h90 l-10,100 h-70 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><path d="M180,110 q30,0 26,30 q-4,26 -30,24" stroke="' + INK + '" stroke-width="5" fill="none"/>' +
    '<path d="M108,76 q-10,-14 0,-28 q10,-14 0,-28 M136,76 q-10,-14 0,-28 q10,-14 0,-28 M164,76 q-10,-14 0,-28 q10,-14 0,-28" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M300,104 h-60 q-14,0 -14,12 q0,12 14,12 h60 v24 h70 v-70 h-70 Z" fill="' + SKIN + '" stroke="' + SKIN_LINE + '" stroke-width="3" stroke-linejoin="round"/>' +
    arrow(250, 176, 340, 176, RED, 6) + '<path d="M222,96 l-12,-10 M220,140 l-14,8" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>', 210);

  /** A: bạn ngủ trên giường, chữ Z. B: bạn ngồi trên giường xem điện thoại sáng, trăng ngoài cửa sổ. */
  var figNight = (function () {
    var s = '<rect x="0" y="0" width="400" height="230" rx="16" fill="#1e3a8a"/>';
    s += '<circle cx="200" cy="34" r="16" fill="#fde68a"/><circle cx="208" cy="28" r="14" fill="#1e3a8a"/>';
    s += '<rect x="20" y="130" width="160" height="40" rx="6" fill="#93c5fd"/><rect x="20" y="118" width="40" height="22" rx="8" fill="#fff"/><circle cx="44" cy="112" r="16" fill="#fcd34d" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<path d="M60,126 h118 v14 h-118 Z" fill="#c4b5fd"/>' + T(92, 92, 'Z z', '', { size: 26, weight: 900, fill: '#fff' });
    s += '<rect x="220" y="130" width="160" height="40" rx="6" fill="#93c5fd"/><circle cx="286" cy="78" r="16" fill="#fcd34d" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<path d="M286,94 L292,128 L330,128' + LIMB.replace(INK, '#fff') + '<path d="M290,104 L318,92' + LIMB.replace(INK, '#fff');
    s += '<rect x="316" y="74" width="16" height="28" rx="3" fill="#a5f3fc" stroke="#fff" stroke-width="2"/><path d="M314,76 l-18,-10 M314,88 l-22,0" stroke="#a5f3fc" stroke-width="2"/>';
    return card(s + T(100, 206, 'A', '', { size: 26, weight: 900, fill: '#fff' }) + T(300, 206, 'B', '', { size: 26, weight: 900, fill: '#fff' }), 230);
  })();

  /** Bạn nhỏ đi xe đạp, đội mũ bảo hiểm. */
  var figHelmet = card('<rect x="0" y="196" width="400" height="34" fill="#e2e8f0"/>' +
    '<circle cx="110" cy="160" r="36" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="290" cy="160" r="36" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
    '<path d="M110,160 L170,110 L250,110 L290,160 M170,110 L200,160 L250,110 M200,160 L110,160 M246,96 L250,110 M236,96 h20" stroke="' + RED + '" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
    '<path d="M162,104 h24" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M186,50 L176,104 M180,64 L240,92 M176,104 L200,140 L198,160" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="190" cy="36" r="17" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>' +
    '<path class="helmet" d="M170,34 q0,-26 22,-26 q24,0 24,26 Z" fill="#22c55e" stroke="#14532d" stroke-width="3"/><path d="M178,34 l-6,12" stroke="#14532d" stroke-width="2"/>', 230);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Cơ quan tuần hoàn (Bài 20)', en: 'Part 1 · The circulatory system (Lesson 20)' }, items: [
      q('n3-circ-1', 'explain', 'Hình vẽ cơ quan tuần hoàn. Số 1 chỉ bộ phận nào?', 'The picture shows the circulatory system. What does number 1 point to?', [
        o('Tim', 'The heart', 'Đúng rồi. Tim nằm trong lồng ngực, hơi lệch về bên trái cơ thể.', 'Right. The heart is in the chest, a little to the left of the body.', true),
        o('Phổi', 'A lung', 'Phổi thuộc cơ quan hô hấp, giúp ta thở. Số 1 chỉ quả tim màu đỏ.', 'Lungs belong to breathing. Number 1 points to the red heart.'),
        o('Dạ dày', 'The stomach', 'Dạ dày thuộc cơ quan tiêu hoá và nằm thấp hơn, dưới lồng ngực. Số 1 là tim.', 'The stomach is for digestion and sits lower, under the chest. Number 1 is the heart.')
      ], 'Cơ quan tuần hoàn gồm tim (số 1) và các mạch máu (số 2).', 'The circulatory system is the heart (1) and blood vessels (2).',
        fig(figCirculation, 'Hình người có quả tim màu đỏ ở ngực, đánh số 1. Các đường đỏ và xanh chạy từ tim lên đầu, ra hai tay, xuống hai chân; một đường ở cánh tay đánh số 2.', 'A body with a red heart in the chest, marked 1. Red and blue lines run from the heart to the head, arms and legs; one line in the arm is marked 2.')),
      q('n3-circ-2', 'explain', 'Hình vẽ cơ quan tuần hoàn. Số 2 chỉ những đường màu đỏ, màu xanh chạy khắp cơ thể. Đó là gì?', 'The picture shows the circulatory system. Number 2 points to the red and blue lines all over the body. What are they?', [
        o('Mạch máu', 'Blood vessels', 'Đúng rồi. Mạch máu dẫn máu từ tim đi khắp cơ thể rồi trở về tim.', 'Right. Blood vessels carry blood from the heart round the body and back.', true),
        o('Dây thần kinh', 'Nerves from the brain', 'Dây thần kinh thuộc cơ quan thần kinh, nối với não và tuỷ sống. Các đường nối với tim là mạch máu.', 'Nerves belong to the nervous system and join the brain and spinal cord. Lines joined to the heart are blood vessels.'),
        o('Xương', 'Bones of the skeleton', 'Xương là bộ khung cứng của cơ thể, không chở máu. Các đường nối với tim là mạch máu.', 'Bones are the hard frame of the body and carry no blood. Lines joined to the heart are blood vessels.')
      ], 'Mạch máu nối với tim và đi tới mọi chỗ trong cơ thể.', 'Blood vessels join the heart and reach every part of the body.',
        fig(figCirculation, 'Hình người có quả tim màu đỏ ở ngực, đánh số 1. Các đường đỏ và xanh chạy từ tim lên đầu, ra hai tay, xuống hai chân; một đường ở cánh tay đánh số 2.', 'A body with a red heart in the chest, marked 1. Red and blue lines run from the heart to the head, arms and legs; one line in the arm is marked 2.')),
      q('n3-circ-parts', 'explain', 'Cơ quan tuần hoàn gồm những bộ phận nào?', 'What is the circulatory system made of?', [
        o('Tim và các mạch máu', 'The heart and blood vessels', 'Đúng rồi. Tim bơm máu, mạch máu dẫn máu đi khắp cơ thể.', 'Right. The heart pumps, the vessels carry the blood round.', true),
        o('Tim và hai lá phổi', 'The heart and the lungs', 'Phổi thuộc cơ quan hô hấp. Cơ quan tuần hoàn gồm tim và các mạch máu.', 'Lungs are for breathing. The circulatory system is the heart and blood vessels.'),
        o('Não, tuỷ sống và dây thần kinh', 'The brain, spinal cord and nerves', 'Đó là cơ quan thần kinh. Cơ quan tuần hoàn gồm tim và các mạch máu.', 'That is the nervous system. The circulatory system is the heart and blood vessels.')
      ], 'Cơ quan tuần hoàn gồm tim và các mạch máu.', 'The circulatory system: the heart and blood vessels.'),
      q('n3-heart-arrow', 'explain', 'Mũi tên đỏ chỉ vào bộ phận nào trong lồng ngực?', 'What does the red arrow point to in the chest?', [
        o('Tim', 'The heart', 'Đúng rồi. Tim ở trong lồng ngực, hơi lệch về bên trái.', 'Right. The heart is in the chest, a little to the left.', true),
        o('Não', 'The brain', 'Não nằm trong hộp sọ, ở đầu. Mũi tên chỉ vào ngực.', 'The brain is in the skull, in the head. The arrow points at the chest.'),
        o('Ruột', 'The intestines', 'Ruột nằm ở bụng, thấp hơn ngực nhiều. Mũi tên chỉ vào tim.', 'The intestines are in the belly, much lower. The arrow points at the heart.')
      ], 'Tim nằm trong lồng ngực, giữa hai lá phổi, hơi lệch về bên trái.', 'The heart sits in the chest between the lungs, a little to the left.',
        fig(figHeartArrow, 'Hình người có quả tim màu đỏ trong lồng ngực, mũi tên đỏ có dấu hỏi chỉ vào quả tim.', 'A body with a red heart in the chest; a red arrow with a question mark points at it.')),
      q('n3-heart-job', 'explain', 'Tim có nhiệm vụ gì?', 'What does the heart do?', [
        o('Co bóp, đẩy máu đi khắp cơ thể', 'It squeezes to push blood round the body', 'Đúng rồi. Tim co bóp liên tục, đẩy máu vào mạch máu.', 'Right. The heart squeezes non-stop, pushing blood into the vessels.', true),
        o('Giúp ta hít vào, thở ra', 'It helps us breathe in and out', 'Hít thở là nhiệm vụ của cơ quan hô hấp (mũi, khí quản, phổi). Tim đẩy máu đi.', 'Breathing is done by the nose, windpipe and lungs. The heart pushes blood.'),
        o('Nghiền nhỏ thức ăn', 'It grinds up food', 'Biến đổi thức ăn là nhiệm vụ của cơ quan tiêu hoá. Tim đẩy máu đi khắp cơ thể.', 'Breaking down food is digestion. The heart pushes blood round the body.')
      ], 'Tim co bóp, đẩy máu đi khắp cơ thể. Máu mang chất bổ và khí cần cho sự sống tới mọi nơi.', 'The heart squeezes to push blood round. Blood carries food and air the body needs everywhere.'),
      q('n3-pulse', 'explain', 'Bạn đặt hai ngón tay lên cổ tay như hình để làm gì?', 'Why is the child pressing two fingers on the wrist like this?', [
        o('Để đếm nhịp đập của mạch', 'To count the pulse', 'Đúng rồi. Mỗi lần tim đập, mạch ở cổ tay đập theo, ta đếm được.', 'Right. Each heartbeat makes the wrist pulse beat, so we can count it.', true),
        o('Để đo nhiệt độ cơ thể', 'To take the body temperature', 'Đo nhiệt độ thì dùng nhiệt kế. Ngón tay đặt ở cổ tay để đếm mạch.', 'You take temperature with a thermometer. Fingers on the wrist count the pulse.'),
        o('Để xem cổ tay dài bao nhiêu', 'To see how long the wrist is', 'Đo độ dài thì dùng thước. Ngón tay ấn nhẹ ở cổ tay để cảm nhận mạch đập.', 'You measure length with a ruler. Fingers press the wrist to feel the pulse.')
      ], 'Ấn nhẹ hai ngón tay lên cổ tay, con sẽ thấy mạch đập theo nhịp tim.', 'Press two fingers gently on the wrist and you feel the pulse, in time with the heart.',
        fig(figPulse, 'Một cánh tay ngửa, hai ngón tay của bàn tay kia ấn nhẹ lên cổ tay. Phía trên có đường nhịp đập màu đỏ.', 'An arm palm up; two fingers of the other hand press gently on the wrist. A red pulse line is above.')),
      q('n3-run', 'predict', 'Bạn nhỏ vừa chạy nhanh mấy vòng sân. Lúc này tim bạn đập thế nào so với lúc ngồi yên?', 'The child has just run fast round the yard. How is the heart beating now, compared with sitting still?', [
        o('Nhanh hơn', 'Faster', 'Đúng rồi. Khi chạy, cơ thể cần nhiều máu hơn nên tim đập nhanh hơn.', 'Right. When we run, the body needs more blood, so the heart beats faster.', true),
        o('Chậm hơn', 'Slower', 'Con nghĩ chạy mệt thì tim đập chậm lại. Thật ra lúc vận động, tim đập nhanh hơn để đưa máu đi nhiều hơn.', 'You thought a tired heart slows down. In fact it speeds up to send more blood.'),
        o('Như lúc ngồi yên', 'The same as sitting still', 'Con đặt tay lên ngực sau khi chạy sẽ thấy tim đập nhanh hơn hẳn. Nghỉ một lúc tim mới chậm lại.', 'Feel your chest after running: it beats much faster. It slows down after a rest.')
      ], 'Khi vận động mạnh, tim đập nhanh hơn. Nghỉ ngơi một lúc, nhịp tim chậm lại.', 'Hard exercise makes the heart beat faster; after a rest it slows down again.',
        fig(figRun, 'Bạn nhỏ đang chạy nhanh trên sân, có giọt mồ hôi. Bên cạnh là quả tim đỏ có dấu hỏi.', 'A child running fast on the field, sweating. Next to it is a red heart with a question mark.'))
    ] },
    { title: { vi: 'Phần 2 · Chăm sóc, bảo vệ cơ quan tuần hoàn (Bài 21)', en: 'Part 2 · Caring for the circulatory system (Lesson 21)' }, items: [
      q('n3-circ-good', 'real-world', 'Việc nào tốt cho tim và mạch máu?', 'Which habit is good for the heart and blood vessels?', [
        o('Vận động, chơi thể thao vừa sức', 'Exercise that suits you', 'Đúng rồi. Vận động vừa sức giúp tim khoẻ.', 'Right. Exercise that suits you keeps the heart strong.', true),
        o('Ăn thật nhiều đồ chiên, đồ ngọt', 'Eating lots of fried and sweet food', 'Đồ chiên nhiều mỡ, đồ quá ngọt ăn nhiều thì có hại cho tim và mạch máu.', 'Lots of fatty fried food and sweets is bad for the heart and vessels.'),
        o('Chạy nhảy liên tục, không nghỉ', 'Running about non-stop, no rest', 'Vận động quá sức làm tim mệt. Phải vừa sức, xen kẽ nghỉ ngơi.', 'Too much makes the heart tired. Exercise should suit you, with rests.')
      ], 'Vận động vừa sức, ăn uống hợp lí và nghỉ ngơi đủ giúp cơ quan tuần hoàn khoẻ mạnh.', 'Exercise that suits you, sensible food and enough rest keep the system healthy.'),
      q('n3-tight', 'explain', 'Vì sao không nên mặc quần áo, đi giày dép quá chật?', 'Why should we not wear clothes and shoes that are too tight?', [
        o('Vì máu khó đi qua các mạch máu', 'Blood cannot flow easily in the vessels', 'Đúng rồi. Đồ quá chật bó chặt, làm máu khó lưu thông.', 'Right. Tight things squeeze, so blood cannot flow well.', true),
        o('Vì quần áo chật nhanh rách', 'Because tight clothes tear faster', 'Đồ chật có thể nhanh rách, nhưng quan trọng hơn là đồ chật bó chặt, làm máu khó lưu thông.', 'Tight clothes may tear, but more importantly they squeeze and slow the blood.'),
        o('Vì làm tim ngừng đập', 'Because it stops the heart', 'Đồ chật không làm tim ngừng đập. Đồ chật bó chặt chỗ tay, chân, làm máu ở đó khó đi qua.', 'Tight clothes do not stop the heart. They squeeze arms and legs so blood flows badly there.')
      ], 'Quần áo, giày dép vừa vặn giúp máu lưu thông dễ dàng.', 'Clothes and shoes that fit let the blood flow easily.')
    ] },
    { title: { vi: 'Phần 3 · Cơ quan thần kinh (Bài 22)', en: 'Part 3 · The nervous system (Lesson 22)' }, items: [
      q('n3-nerve-2', 'explain', 'Hình vẽ cơ quan thần kinh. Số 2 chỉ bộ phận nào?', 'The picture shows the nervous system. What does number 2 point to?', [
        o('Tuỷ sống', 'The spinal cord', 'Đúng rồi. Tuỷ sống chạy dọc giữa lưng, nối với não.', 'Right. The spinal cord runs down the middle of the back from the brain.', true),
        o('Não', 'The brain in the head', 'Não nằm trong đầu, đánh số 1. Số 2 là phần chạy dọc lưng.', 'The brain is in the head, number 1. Number 2 runs down the back.'),
        o('Dây thần kinh', 'One of the thin nerves', 'Dây thần kinh là những sợi nhỏ toả ra tay, chân (số 3). Số 2 là tuỷ sống.', 'Nerves are the thin threads to the arms and legs (number 3). Number 2 is the spinal cord.')
      ], 'Cơ quan thần kinh gồm não (1), tuỷ sống (2) và các dây thần kinh (3).', 'The nervous system: brain (1), spinal cord (2) and nerves (3).',
        fig(figNervous, 'Hình người: não màu hồng trong đầu, đánh số 1; tuỷ sống màu vàng chạy dọc giữa thân, đánh số 2; các dây thần kinh nhỏ toả ra tay, chân, một dây ở cánh tay đánh số 3.', 'A body: the pink brain in the head is 1; the yellow spinal cord down the middle is 2; thin nerves spread to the arms and legs, one in the arm is 3.')),
      q('n3-nerve-parts', 'explain', 'Cơ quan thần kinh gồm những bộ phận nào?', 'What is the nervous system made of?', [
        o('Não, tuỷ sống và các dây thần kinh', 'The brain, spinal cord and nerves', 'Đúng rồi. Ba bộ phận này cùng điều khiển cơ thể.', 'Right. These three work together to control the body.', true),
        o('Tim và các mạch máu', 'The heart and blood vessels', 'Đó là cơ quan tuần hoàn. Cơ quan thần kinh gồm não, tuỷ sống và các dây thần kinh.', 'That is the circulatory system. The nervous system is brain, spinal cord and nerves.'),
        o('Não, hai mắt và hai tai', 'The brain, eyes and ears', 'Mắt, tai là giác quan, gửi tin về não qua dây thần kinh. Cơ quan thần kinh gồm não, tuỷ sống, dây thần kinh.', 'Eyes and ears are senses that send messages along nerves. The system is brain, spinal cord and nerves.')
      ], 'Cơ quan thần kinh gồm não, tuỷ sống và các dây thần kinh.', 'The nervous system: brain, spinal cord and nerves.'),
      q('n3-brain-safe', 'explain', 'Bộ phận nào của cơ thể che chở cho não?', 'Which part of the body protects the brain?', [
        o('Hộp sọ', 'The skull', 'Đúng rồi. Não nằm trong hộp sọ cứng.', 'Right. The brain sits inside the hard skull.', true),
        o('Cột sống', 'The backbone', 'Cột sống che chở cho tuỷ sống. Hộp sọ mới che chở cho não.', 'The backbone protects the spinal cord. The skull protects the brain.'),
        o('Lồng ngực', 'The ribcage', 'Lồng ngực che chở tim và phổi. Não nằm trong hộp sọ.', 'The ribcage protects the heart and lungs. The brain is in the skull.')
      ], 'Não nằm trong hộp sọ, tuỷ sống nằm trong cột sống. Xương cứng che chở cho não và tuỷ sống.', 'The brain is in the skull and the spinal cord in the backbone; hard bone protects them.'),
      q('n3-hot-cup', 'explain', 'Lỡ chạm tay vào cốc nước nóng, con rụt tay lại ngay. Cơ quan nào điều khiển việc rụt tay?', 'You touch a hot cup by mistake and pull your hand back at once. Which system controls that?', [
        o('Cơ quan thần kinh', 'The nervous system', 'Đúng rồi. Dây thần kinh báo về, tuỷ sống và não ra lệnh cho tay rụt lại.', 'Right. Nerves send the message; the spinal cord and brain tell the hand to pull back.', true),
        o('Cơ quan tuần hoàn', 'The circulatory system', 'Tim và mạch máu chở máu, không ra lệnh cho tay. Việc điều khiển là của cơ quan thần kinh.', 'The heart and vessels carry blood; they do not give orders. Control is the nervous system.'),
        o('Cơ quan tiêu hoá', 'The digestive system', 'Cơ quan tiêu hoá biến đổi thức ăn. Rụt tay là do cơ quan thần kinh điều khiển.', 'Digestion breaks down food. Pulling back the hand is controlled by the nervous system.')
      ], 'Cơ quan thần kinh điều khiển mọi hoạt động của cơ thể, kể cả những phản ứng rất nhanh như rụt tay khi chạm vật nóng.', 'The nervous system controls everything the body does, even very fast reactions like this.',
        fig(figHotCup, 'Một cốc nước bốc hơi nóng màu đỏ. Bàn tay ở bên cạnh, mũi tên đỏ cho thấy tay rụt ra xa cốc.', 'A cup with red hot steam. A hand beside it; a red arrow shows the hand pulling away.')),
      q('n3-nerve-which', 'explain', 'Bộ phận nào thuộc cơ quan thần kinh?', 'Which part belongs to the nervous system?', [
        o('Tuỷ sống', 'The spinal cord', 'Đúng rồi. Tuỷ sống nối não với các dây thần kinh.', 'Right. The spinal cord links the brain with the nerves.', true),
        o('Mạch máu', 'A blood vessel', 'Mạch máu thuộc cơ quan tuần hoàn.', 'Blood vessels belong to the circulatory system.'),
        o('Thực quản', 'The gullet (food pipe)', 'Thực quản thuộc cơ quan tiêu hoá, đưa thức ăn xuống dạ dày.', 'The gullet belongs to digestion; it takes food to the stomach.')
      ], 'Não, tuỷ sống, dây thần kinh thuộc cơ quan thần kinh.', 'Brain, spinal cord and nerves belong to the nervous system.')
    ] },
    { title: { vi: 'Phần 4 · Chăm sóc, bảo vệ cơ quan thần kinh (Bài 23)', en: 'Part 4 · Caring for the nervous system (Lesson 23)' }, items: [
      q('n3-night', 'real-world', 'Đã 10 giờ đêm. Bạn nào đang bảo vệ cơ quan thần kinh của mình?', 'It is 10 o’clock at night. Which child is looking after their nervous system?', [
        o('Bạn A, vì đi ngủ đúng giờ', 'A, who has gone to sleep on time', 'Đúng rồi. Ngủ đủ giấc giúp não được nghỉ ngơi.', 'Right. Enough sleep lets the brain rest.', true),
        o('Bạn B, vì xem điện thoại là nghỉ ngơi', 'B, because using a phone is resting', 'Xem điện thoại khuya làm não và mắt vẫn phải làm việc, khó ngủ. Đó không phải nghỉ ngơi.', 'A phone late at night keeps the brain and eyes working. That is not rest.'),
        o('Cả hai bạn như nhau', 'Both are the same', 'Bạn B thức khuya nhìn màn hình, não không được nghỉ. Bạn A ngủ đúng giờ mới tốt.', 'B stays up with a screen and the brain gets no rest. A is doing it right.')
      ], 'Ngủ đủ giấc, đúng giờ là cách quan trọng để bảo vệ cơ quan thần kinh.', 'Going to bed on time and sleeping enough protects the nervous system.',
        fig(figNight, 'Ban đêm. Bạn A nằm ngủ trên giường, có chữ Z z. Bạn B ngồi trên giường, cầm điện thoại đang sáng.', 'Night time. Child A is asleep in bed (Z z). Child B sits on the bed holding a glowing phone.')),
      q('n3-helmet', 'explain', 'Bạn nhỏ đội mũ bảo hiểm khi đi xe đạp. Đội mũ bảo hiểm giúp gì?', 'The child wears a helmet on the bike. How does that help?', [
        o('Che chở đầu và não khi bị ngã', 'It protects the head and brain in a fall', 'Đúng rồi. Va đập vào đầu có thể làm não bị thương.', 'Right. A knock on the head can hurt the brain.', true),
        o('Chỉ để che nắng cho đỡ nóng', 'It is only to keep off the sun', 'Mũ có thể che nắng, nhưng việc chính là che chở đầu và não khi bị ngã.', 'A helmet may shade you, but its main job is to protect the head and brain.'),
        o('Giúp xe đạp đi nhanh hơn', 'It makes the bike go faster', 'Mũ không làm xe đi nhanh hơn. Mũ che chở đầu và não khi bị ngã.', 'A helmet does not make you faster. It protects the head and brain.')
      ], 'Tránh va đập mạnh vào đầu, đội mũ bảo hiểm khi đi xe là cách bảo vệ não.', 'Avoiding knocks to the head and wearing a helmet protects the brain.',
        fig(figHelmet, 'Bạn nhỏ đội mũ bảo hiểm màu xanh lá, đang đạp xe đạp màu đỏ.', 'A child in a green helmet riding a red bicycle.')),
      q('n3-study-rest', 'real-world', 'Bi muốn học tốt, đầu óc luôn tỉnh táo. Bi nên làm gì?', 'Bi wants to learn well and keep a clear head. What should Bi do?', [
        o('Học xen kẽ với nghỉ ngơi, vui chơi', 'Mix study with rest and play', 'Đúng rồi. Não cần được nghỉ sau một lúc làm việc.', 'Right. The brain needs a rest after working for a while.', true),
        o('Học thật lâu, không nghỉ', 'Study for hours with no break', 'Học liền nhiều giờ làm não mệt, học kém đi. Nên nghỉ giữa giờ.', 'Hours without a break tire the brain. Take short breaks.'),
        o('Thức khuya để học thêm', 'Stay up late to study more', 'Thức khuya làm thiếu ngủ, sáng hôm sau đầu óc mệt mỏi. Ngủ đủ mới học tốt.', 'Staying up late means too little sleep and a tired head next day.')
      ], 'Học tập, vui chơi, nghỉ ngơi hợp lí và ngủ đủ giấc giúp cơ quan thần kinh khoẻ.', 'Balancing study, play and rest, and sleeping enough, keeps the nervous system healthy.')
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    's3-circulation': 'n3-circ-1 n3-circ-2 n3-circ-parts n3-heart-arrow n3-heart-job n3-pulse n3-run n3-circ-good n3-tight',
    's3-nervous': 'n3-nerve-2 n3-nerve-parts n3-brain-safe n3-hot-cup n3-nerve-which n3-night n3-helmet n3-study-rest'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('tnxh3-t3: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'tnxh3-t3', course: 'tnxh3', grade: 3, month: 3, minutes: 30,
    title: { vi: 'Thi thử tháng 3 · Tự nhiên và Xã hội 3', en: 'March practice test · Grade 3 nature and society' },
    scope: { vi: 'Chủ đề 5 · Cơ quan tuần hoàn, cơ quan thần kinh và cách chăm sóc (Bài 20–23)', en: 'Topic 5 · Circulatory and nervous systems and caring for them (Lessons 20–23)' },
    intro: [{ vi: 'Con nhìn kĩ hình và các số đánh dấu trên hình rồi mới chọn.', en: 'Look carefully at the pictures and the numbers on them before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);

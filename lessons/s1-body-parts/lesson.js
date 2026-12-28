/* [Gemini] s1-body-parts · Các bộ phận của cơ thể (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Con người và sức khoẻ, TN&XH 1),
 * chưa đối chiếu tên bài, số bài và câu chữ cụ thể trong SGK Tự nhiên và Xã hội 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ lời song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  /* ---------- drawing helpers (clothed people, 5-fingered hands) ---------- */
  function childArt(cx, cy, s, opts) {
    opts = opts || {};
    var shirt = opts.shirt || '#38bdf8';
    var pants = opts.pants || '#334155';
    var hair = opts.hair || '#1e293b';
    var hl = opts.hl || '';
    var headFill = hl === 'head' ? '#fde047' : SKIN;
    var trunkFill = hl === 'trunk' ? '#fde047' : shirt;
    var armStroke = hl === 'arms' ? '#d97706' : SKIN;
    var legFill = hl === 'legs' ? '#fde047' : pants;
    return g(cx, cy, s,
      '<rect x="-14" y="32" width="11" height="28" rx="5" fill="' + legFill + '" stroke="#1e293b" stroke-width="2"/>' +
      '<rect x="3" y="32" width="11" height="28" rx="5" fill="' + legFill + '" stroke="#1e293b" stroke-width="2"/>' +
      '<ellipse cx="-9" cy="61" rx="8" ry="4.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>' +
      '<ellipse cx="9" cy="61" rx="8" ry="4.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>' +
      '<line x1="-18" y1="8" x2="-32" y2="26" stroke="' + armStroke + '" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="18" y1="8" x2="32" y2="26" stroke="' + armStroke + '" stroke-width="8" stroke-linecap="round"/>' +
      '<rect x="-19" y="-2" width="38" height="36" rx="10" fill="' + trunkFill + '" stroke="#1e3a8a" stroke-width="2.2"/>' +
      '<rect x="-6" y="-10" width="12" height="10" rx="3" fill="' + headFill + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
      '<circle cx="0" cy="-26" r="18" fill="' + headFill + '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<path d="M-18,-29 Q-15,-47 0,-45 Q15,-47 18,-29 Q10,-36 0,-36 Q-10,-36 -18,-29 Z" fill="' + hair + '"/>' +
      '<circle cx="-6" cy="-27" r="2.6" fill="' + INK + '"/><circle cx="6" cy="-27" r="2.6" fill="' + INK + '"/>' +
      '<path d="M-6,-18 Q0,-12 6,-18" fill="none" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>');
  }

  function hand5Art(cx, cy, s) {
    return g(cx, cy, s, [[-16, 4, -34, -10], [-13, -8, -16, -31], [-3, -8, -3, -35], [7, -8, 10, -32], [15, -4, 22, -24]].map(function (f) {
      var l = '<line x1="' + f[0] + '" y1="' + f[1] + '" x2="' + f[2] + '" y2="' + f[3] + '" stroke-linecap="round" ';
      return [l + 'stroke="' + LINE + '" stroke-width="12.5"/>', l + 'stroke="' + SKIN + '" stroke-width="8"/>'];
    }).reduce(function (o, p) { return [o[0] + p[0], o[1] + p[1]]; }, ['', '<rect x="-20" y="-12" width="40" height="34" rx="14" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.4"/>']).join('') +
      '<rect x="-17" y="-9" width="34" height="28" rx="12" fill="' + SKIN + '"/>');
  }

  function armArt(cx, cy, s) {
    return g(cx, cy, s,
      '<rect x="-46" y="-16" width="22" height="32" rx="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
      '<rect x="-24" y="-10" width="54" height="20" rx="10" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="34" cy="0" r="9" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<line x1="38" y1="-7" x2="46" y2="-11" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="40" y1="-3" x2="49" y2="-4" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="40" y1="2" x2="49" y2="3" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="38" y1="6" x2="45" y2="10" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="33" y1="-8" x2="36" y2="-15" stroke="' + LINE + '" stroke-width="2.2" stroke-linecap="round"/>');
  }

  function legArt(cx, cy, s, focus) {
    var kFill = focus === 'knee' ? '#fde047' : '#fed7aa';
    var kStroke = focus === 'knee' ? '#d97706' : LINE;
    var fFill = focus === 'foot' ? '#fde047' : SKIN;
    var fStroke = focus === 'foot' ? '#d97706' : LINE;
    return g(cx, cy, s,
      '<rect x="-16" y="-38" width="32" height="22" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="-11" y="-16" width="22" height="46" rx="9" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.4"/>' +
      '<circle cx="0" cy="6" r="10" fill="' + kFill + '" stroke="' + kStroke + '" stroke-width="2.4"/>' +
      '<path d="M-10,28 L10,28 L26,34 Q30,42 18,44 L-12,44 Q-16,36 -10,28 Z" fill="' + fFill + '" stroke="' + fStroke + '" stroke-width="2.4"/>');
  }

  function headNeckArt(cx, cy, s) {
    return g(cx, cy, s,
      '<path d="M-24,36 Q0,24 24,36 L28,44 H-28 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>' +
      '<rect x="-9" y="14" width="18" height="18" rx="5" fill="#fde047" stroke="#d97706" stroke-width="2.4"/>' +
      '<circle cx="0" cy="-8" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<path d="M-24,-12 Q-20,-36 0,-34 Q20,-36 24,-12 Q12,-22 0,-22 Q-12,-22 -24,-12 Z" fill="' + INK + '"/>' +
      '<circle cx="-8" cy="-10" r="3" fill="' + INK + '"/><circle cx="8" cy="-10" r="3" fill="' + INK + '"/>' +
      '<path d="M-7,2 Q0,9 7,2" fill="none" stroke="' + LINE + '" stroke-width="2.5" stroke-linecap="round"/>');
  }

  function shouldersArt(cx, cy, s) {
    return g(cx, cy, s,
      '<rect x="-38" y="-4" width="76" height="44" rx="16" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
      '<ellipse cx="-26" cy="0" rx="14" ry="9" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>' +
      '<ellipse cx="26" cy="0" rx="14" ry="9" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>' +
      '<circle cx="0" cy="-24" r="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<path d="M-16,-27 Q-12,-42 0,-40 Q12,-42 16,-27 Z" fill="' + INK + '"/>');
  }

  function ballArt(cx, cy, r) {
    var rad = r || 18;
    return g(cx, cy, 1,
      '<circle cx="0" cy="0" r="' + rad + '" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<polygon points="0,-8 8,-2 5,7 -5,7 -8,-2" fill="' + INK + '"/>');
  }

  function bagArt(cx, cy, s) {
    return g(cx, cy, s,
      '<path d="M-14,-28 Q0,-42 14,-28" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-26" y="-26" width="52" height="58" rx="14" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<rect x="-18" y="2" width="36" height="22" rx="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.2"/>' +
      '<line x1="-14" y1="8" x2="14" y2="8" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>');
  }



  function wheelchairChildArt(cx, cy, s) {
    return g(cx, cy, s,
      '<line x1="-22" y1="-16" x2="-22" y2="20" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="-22" y1="20" x2="18" y2="20" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="18" y1="20" x2="26" y2="42" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="-18" y="-16" width="28" height="32" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>' +
      '<rect x="-12" y="14" width="26" height="12" rx="5" fill="#1e3a8a"/>' +
      '<line x1="-2" y1="-4" x2="18" y2="6" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="-4" cy="-34" r="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<path d="M-20,-37 Q-16,-52 -4,-50 Q8,-52 12,-37 Z" fill="' + INK + '"/>' +
      '<circle cx="-9" cy="-35" r="2.4" fill="' + INK + '"/><circle cx="1" cy="-35" r="2.4" fill="' + INK + '"/>' +
      '<path d="M-8,-27 Q-3,-22 2,-27" fill="none" stroke="' + LINE + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="-12" cy="30" r="24" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
      '<circle cx="-12" cy="30" r="14" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
      '<circle cx="-12" cy="30" r="4" fill="' + INK + '"/>' +
      '<circle cx="26" cy="44" r="8" fill="none" stroke="' + INK + '" stroke-width="3.5"/>');
  }

  /* ---------- lesson figures ---------- */
  var figHook = card(
    '<rect x="16" y="16" width="368" height="188" rx="14" fill="#dcfce7"/>' +
    '<rect x="16" y="150" width="368" height="54" fill="#86efac"/>' +
    '<path d="M286,104 V160 M304,104 V160 M322,104 V160 M340,104 V160 M272,120 H354 M272,138 H354" stroke="#cbd5e1" stroke-width="2"/><path d="M270,162 V100 H356 V162" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>' +
    childArt(118, 126, 0.95, { shirt: '#f97316' }) +
    ballArt(204, 166, 17),
    220
  );

  var chainParts = card(childArt(200, 120, 1.3, { shirt: '#38bdf8' }), 220);
  var chainHand = card(armArt(150, 114, 1.35) + hand5Art(304, 118, 1.25), 220);
  var chainLeg = card(legArt(136, 114, 1.5, 'knee') + legArt(268, 114, 1.5, 'foot'), 220);
  var chainUnique = card(childArt(120, 126, 0.95, { shirt: '#ec4899' }) + wheelchairChildArt(276, 126, 1.0), 220);

  var figSummary = (function () {
    var boxes = [
      { x: 14, y: 14, draw: headNeckArt(102, 60, 0.78), vi: 'Đầu và cổ', en: 'Head, neck' },
      { x: 210, y: 14, draw: childArt(298, 59, 0.62, { hl: 'trunk' }), vi: 'Phần mình', en: 'The trunk' },
      { x: 14, y: 196, draw: hand5Art(102, 256, 0.88), vi: 'Hai tay', en: 'Two arms' },
      { x: 210, y: 196, draw: legArt(298, 243, 0.88, 'foot'), vi: 'Hai chân', en: 'Two legs' }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 114, b.vi, b.en, { size: 26, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kp1 = card(childArt(200, 98, 1.05, { shirt: '#38bdf8' }), 180);
  var kp2 = card(hand5Art(132, 96, 1.1) + legArt(272, 90, 1.25, 'foot'), 180);
  var kp3 = card(childArt(146, 98, 0.95, { shirt: '#22c55e' }) + ballArt(260, 118, 18), 180);
  var kp4 = card(childArt(134, 98, 0.9, { shirt: '#f59e0b' }) + wheelchairChildArt(268, 98, 0.92), 180);

  var figC1 = card(
    '<rect x="16" y="16" width="368" height="168" rx="14" fill="#fef9c3"/>' +
    childArt(136, 112, 0.95, { shirt: '#38bdf8' }) +
    childArt(268, 112, 0.95, { shirt: '#f97316' }),
    200
  );

  var figC2 = card(
    '<rect x="74" y="42" width="166" height="118" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' +
    '<path d="M104,122 Q132,76 164,116 T214,96" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>' +
    '<g transform="translate(292 104) rotate(-30)">' +
    '<rect x="-10" y="-44" width="20" height="72" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>' +
    '<polygon points="-10,28 10,28 0,46" fill="#fed7aa" stroke="#b45309" stroke-width="2"/>' +
    '<polygon points="-3,40 3,40 0,46" fill="' + INK + '"/></g>',
    200
  );

  var figP1 = card('<rect x="44" y="146" width="312" height="16" rx="6" fill="#cbd5e1"/>' + bagArt(200, 102, 1.35), 200);
  var figP3 = card('<rect x="16" y="152" width="368" height="32" rx="8" fill="#bbf7d0"/>' + childArt(146, 110, 0.92, { shirt: '#a855f7' }) + ballArt(268, 146, 17), 200);

  // Hoa faces us, so the left hand is on the right of the picture
  var figA1 = card(
    childArt(200, 104, 1.05, { shirt: '#f472b6' }) +
    '<rect x="56" y="134" width="288" height="50" rx="8" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>' +
    '<path d="M250,120 H296 Q294,140 273,140 Q252,140 250,120 Z" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>' +
    '<line x1="234" y1="130" x2="246" y2="104" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="249" cy="97" rx="6" ry="8.5" transform="rotate(24 249 97)" fill="#94a3b8" stroke="#475569" stroke-width="2"/>',
    200
  );

  var figA2 = card(
    '<rect x="16" y="16" width="368" height="168" rx="14" fill="#e0f2fe"/>' +
    '<rect x="16" y="142" width="368" height="42" fill="#86efac"/>' +
    wheelchairChildArt(200, 114, 1.0),
    200
  );

  function gloveArt(cx, cy, s) {
    return g(cx, cy, s, [[-24, 2, -38, -14], [-14, -8, -16, -34], [-3, -10, -3, -38], [8, -9, 11, -34], [18, -5, 25, -25]].map(function (f) {
      var l = '<line x1="' + f[0] + '" y1="' + f[1] + '" x2="' + f[2] + '" y2="' + f[3] + '" stroke-linecap="round" ';
      return l + 'stroke="#9a3412" stroke-width="15"/>' + l + 'stroke="#fb923c" stroke-width="10.5"/>';
    }).join('') + '<rect x="-24" y="-14" width="48" height="38" rx="13" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/><rect x="-24" y="20" width="48" height="16" rx="5" fill="#16a34a" stroke="#14532d" stroke-width="2.4"/>');
  }
  function elbowArt(cx, cy, s) {
    return armArt(cx, cy, s) + '<circle cx="' + cx + '" cy="' + cy + '" r="' + 13 * s + '" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>';
  }
  var figGlove = card('<rect x="52" y="160" width="296" height="16" rx="8" fill="#a16207"/>' + gloveArt(200, 102, 1.5), 200);
  var figKnee = card('<rect x="16" y="16" width="368" height="168" rx="14" fill="#f0f9ff"/>' + legArt(200, 96, 1.7, 'knee'), 200);

  var lesson = {
    id: 's1-body-parts',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết các bộ phận bên ngoài của cơ thể và sự phối hợp giữa chúng.', 'Recognise external body parts and how they work together.'),
    terms: [
      { vi: 'đầu và cổ', en: 'head and neck' },
      { vi: 'mình', en: 'trunk' },
      { vi: 'cánh tay', en: 'arm' },
      { vi: 'bàn tay', en: 'hand' },
      { vi: 'đầu gối', en: 'knee' },
      { vi: 'bàn chân', en: 'foot' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Các bộ phận của cơ thể lớp 1', 'Parts of the body for Year 1'),
        url: searchUrl('các bộ phận của cơ thể tự nhiên xã hội lớp 1') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tên các bộ phận cơ thể bằng tiếng Anh cho bé', 'Body parts song and words for kids'),
        url: searchUrl('parts of the body for kids head shoulders knees feet') }
    ],
    steps: {
      hook: {
        scenario: q('An đá bóng vào khung thành trên bãi cỏ.', 'An kicks a ball into the goal on the grass.'),
        figure: { svg: figHook, alt: q('Bạn nhỏ mặc áo cam đứng cạnh quả bóng trước khung thành.', 'A child in an orange shirt standing next to a football in front of a goal.') },
        prompt: q('Khi đá bóng, chỉ có chân làm việc đúng không?', 'When kicking a ball, does only the leg work?'),
        options: [
          { text: q('Chỉ có chân', 'Only the leg'), svg: pic(legArt(80, 60, 0.95, 'foot')), alt: q('Hình một chiếc chân.', 'Picture of one leg.') },
          { text: q('Nhiều bộ phận', 'Many body parts'), svg: pic(childArt(80, 62, 0.72, { shirt: '#f97316' })), alt: q('Hình cả cơ thể bạn nhỏ.', 'Picture of the whole child.') }
        ],
        answer: 1,
        reveal: q('Nhiều bộ phận cùng làm: đầu nhìn bóng, tay giữ thăng bằng và chân đá.', 'Many parts work together: the head looks, arms keep balance and the leg kicks.')
      },
      explore: {
        intro: q('Con lắp chú người máy rồi xem nhiều phần cùng sáng lên nhé.', 'Build the robot and watch several parts light up together.'),
        widget: 's1-body-parts/robot',
        tasks: [
          { id: 'assemble', text: q('Lắp đủ đầu, mình, hai tay và hai chân.', 'Fit the head, trunk, two arms and two legs.'), auto: true },
          { id: 'act', text: q('Bấm một việc để xem phần nào sáng lên.', 'Tap an action to see which parts light up.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Xem thử.', 'Open "Predict", guess and press Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Các bộ phận bên ngoài của cơ thể', 'External parts of our body'), items: [
            { text: q('Cơ thể có đầu, cổ, mình, tay, chân.', 'The body has head, neck, trunk, arms, legs.'), svg: chainParts, alt: q('Bạn nhỏ mặc áo xanh hiển thị đủ đầu, mình, tay và chân.', 'A clothed child showing head, trunk, arms and legs.') },
            { text: q('Cuối cánh tay là bàn tay năm ngón.', 'The arm ends in a hand with five fingers.'), svg: chainHand, alt: q('Hình cánh tay và bàn tay xoè đủ năm ngón.', 'An arm and an open hand with five fingers.') },
            { text: q('Chân có đùi, đầu gối và bàn chân.', 'A leg has a thigh, knee and foot.'), svg: chainLeg, alt: q('Hai chiếc chân nổi bật phần đầu gối và phần bàn chân.', 'Two legs highlighting the knee and the foot.') },
            { text: q('Mỗi người mỗi khác, ai cũng đáng quý.', 'Every person is different and equally precious.'), svg: chainUnique, alt: q('Bạn đứng chơi cạnh bạn ngồi xe lăn, cả hai đều mỉm cười.', 'A standing child and a child in a wheelchair, both smiling.') }
          ] },
          { type: 'check', question: {
            id: 'c1', type: 'mcq',
            prompt: q('Phần nào giúp đầu con quay sang nhìn bạn bên cạnh?', 'Which part helps your head turn to a friend beside you?'),
            figure: { svg: figC1, alt: q('Hai bạn nhỏ đứng cạnh nhau.', 'Two children standing side by side.') },
            options: [
              { text: q('Phần cổ', 'The neck'), svg: pic(headNeckArt(80, 62, 0.9)), alt: q('Hình đầu, phần cổ tô vàng.', 'A head with the neck in yellow.'), correct: true, feedback: q('Đúng rồi. Cổ xoay thì đầu quay được sang hai bên.', 'Right. The neck turns, so the head can look both ways.') },
              { text: q('Hai vai', 'Shoulders'), svg: pic(shouldersArt(80, 66, 0.9)), alt: q('Hình hai vai tô vàng.', 'Two shoulders in yellow.'), feedback: q('Con đặt tay lên vai rồi quay đầu. Vai có xoay theo không?', 'Put a hand on your shoulder and turn your head. Does it move?') }
            ],
            explain: q('Cổ nối đầu với mình. Nhờ cổ mà đầu gật, ngửa và quay được.', 'The neck joins the head to the trunk. It lets the head nod, tilt and turn.')
          } },
          { type: 'check', question: {
            id: 'c2', type: 'mcq',
            prompt: q('Con đeo găng tay làm vườn. Găng che kín phần nào?', 'You put on a gardening glove. Which part does it cover?'),
            figure: { svg: figGlove, alt: q('Chiếc găng màu cam có năm ngón đặt trên bàn.', 'An orange glove with five fingers on a table.') },
            options: [
              { text: q('Cánh tay', 'The arm'), svg: pic(armArt(78, 60, 1.0)), alt: q('Hình cả cánh tay từ vai xuống.', 'A whole arm from the shoulder down.'), feedback: q('Con đếm ngón của chiếc găng. Năm ngón ấy khớp với phần nào?', 'Count the glove’s fingers. Which part has five fingers too?') },
              { text: q('Bàn tay', 'The hand'), svg: pic(hand5Art(80, 66, 0.95)), alt: q('Hình bàn tay xoè năm ngón.', 'An open hand with five fingers.'), correct: true, feedback: q('Đúng rồi. Găng có năm ngón, vừa với bàn tay của con.', 'Right. The glove has five fingers, just like your hand.') }
            ],
            explain: q('Cánh tay chạy từ vai xuống. Bàn tay ở cuối, có năm ngón để cầm nắm.', 'The arm runs down from the shoulder. The hand is at the end, with five fingers.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có người tưởng viết tay trái là sai. Thật ra thuận tay nào cũng bình thường.', 'Some think writing with the left hand is wrong. Either hand is fine.') }
        ]
      },
      summary: {
        links: [{ lesson: 's1-senses', note: { vi: 'Các giác quan nằm trên cơ thể giúp bé nhận biết thế giới quanh mình.', en: 'Our senses work on the body to help us explore the world.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô bộ phận cơ thể: đầu và cổ, phần mình, hai tay và hai chân.', 'Four body part boxes: head and neck, trunk, two arms and two legs.') },
        keyPoints: [
          { text: q('Đầu, cổ, mình, tay, chân.', 'Head, neck, trunk, arms, legs.'), svg: kp1, alt: q('Hình bạn nhỏ đủ các bộ phận.', 'A child showing all main body parts.') },
          { text: q('Mỗi phần làm nhiều việc.', 'Each part does many jobs.'), svg: kp2, alt: q('Hình bàn tay năm ngón và bàn chân.', 'A five-fingered hand and a foot.') },
          { text: q('Nhiều phần cùng phối hợp.', 'Many parts work together.'), svg: kp3, alt: q('Bạn nhỏ đứng cạnh quả bóng.', 'A child next to a football.') },
          { text: q('Mỗi người mỗi khác.', 'Every person is unique.'), svg: kp4, alt: q('Bạn đứng cạnh bạn ngồi xe lăn.', 'A standing child beside a child in a wheelchair.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p1', kind: 'compute', type: 'mcq',
            prompt: q('Con đeo cặp hai quai. Quai cặp tựa lên phần nào?', 'You wear a bag with two straps. Where do the straps rest?'),
            figure: { svg: figP1, alt: q('Chiếc cặp sách màu xanh đặt trên bàn.', 'A blue school bag on a desk.') },
            options: [
              { text: q('Hai vai', 'Shoulders'), svg: pic(shouldersArt(80, 66, 0.9)), alt: q('Hình hai vai tô vàng.', 'Two shoulders in yellow.'), correct: true, feedback: q('Đúng rồi. Hai vai cùng đỡ thì cặp cân và đỡ mỏi.', 'Right. With both shoulders the bag is balanced and less tiring.') },
              { text: q('Khuỷu tay', 'The elbow'), svg: pic(elbowArt(80, 60, 1.0)), alt: q('Hình cánh tay, chỗ khuỷu tay tô vàng.', 'An arm with the elbow in yellow.'), feedback: q('Con thử làm động tác đeo cặp. Quai nằm gần cổ hay gần bàn tay?', 'Pretend to put on your bag. Are the straps near your neck or hand?') }
            ],
            explain: q('Hai quai tựa lên hai vai, còn thân cặp nằm sau lưng.', 'The straps rest on both shoulders and the bag sits on your back.')
          },
          {
            id: 'p2', kind: 'find-error', type: 'mcq',
            prompt: q('Nam chỉ chỗ tô vàng và gọi là bàn chân. Đúng không?', 'Nam points to the yellow part and says “foot”. Is that right?'),
            figure: { svg: figKnee, alt: q('Một chiếc chân, chỗ gập ở giữa chân tô vàng.', 'A leg with the bending part in the middle coloured yellow.') },
            options: [
              { text: q('Nam nói đúng', 'Nam is right'), svg: pic('<circle cx="80" cy="60" r="38" fill="#fff" stroke="#94a3b8" stroke-width="4"/><path d="M58,62 L74,78 L102,44" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'), alt: q('Dấu tích màu xám.', 'A grey tick.'), feedback: q('Con chỉ tay vào bàn chân của mình. Nó ở giữa hay ở cuối chân?', 'Point to your own foot. Is it in the middle or at the end of your leg?') },
              { text: q('Nam nhầm rồi', 'Nam is wrong'), svg: pic('<circle cx="80" cy="60" r="38" fill="#fff" stroke="#94a3b8" stroke-width="4"/><path d="M62,42 L98,78 M98,42 L62,78" stroke="#475569" stroke-width="8" stroke-linecap="round"/>'), alt: q('Dấu chéo màu xám.', 'A grey cross.'), correct: true, feedback: q('Đúng rồi. Chỗ tô vàng là đầu gối, ở giữa chân.', 'Right. The yellow part is the knee, in the middle of the leg.') }
            ],
            explain: q('Đầu gối ở giữa chân. Bàn chân ở dưới cùng, chạm đất khi con đứng.', 'The knee is in the middle of the leg. The foot is at the bottom, on the ground.')
          },
          {
            id: 'p3', kind: 'what-if', type: 'mcq',
            prompt: q('Giữ thẳng hai chân, con ngồi xổm nhặt bóng được không?', 'Can you squat for a ball and keep both legs straight?'),
            figure: { svg: figP3, alt: q('Bạn nhỏ đứng thẳng trên bãi cỏ, bên cạnh có quả bóng.', 'A child standing straight on the grass beside a ball.') },
            options: [
              { text: q('Không được', 'No, I can’t'), svg: pic(childArt(56, 62, 0.72, { shirt: '#a855f7' }) + ballArt(118, 92, 13)), alt: q('Bạn nhỏ đứng thẳng, quả bóng dưới đất.', 'A child standing up with the ball on the ground.'), correct: true, feedback: q('Đúng rồi. Đầu gối phải gập thì con mới ngồi xổm được.', 'Right. Your knees must bend before you can squat.') },
              { text: q('Vẫn được', 'Yes, I can'), svg: pic(childArt(56, 62, 0.72, { shirt: '#a855f7' }) + ballArt(94, 72, 13)), alt: q('Bạn nhỏ đứng thẳng, quả bóng trong tay.', 'A child standing up with the ball in one hand.'), feedback: q('Con đứng lên, giữ thẳng chân rồi thử ngồi xuống xem sao nhé.', 'Stand up, keep your legs straight and try to squat. What happens?') }
            ],
            explain: q('Ngồi xổm cần đầu gối gập, mình cúi và tay với. Nhiều phần cùng làm.', 'To squat, knees bend, the trunk leans and arms reach. Many parts work together.')
          },
          {
            id: 'p4', kind: 'connect', type: 'mcq',
            prompt: q('Tay này cầm bút viết. Tay kia con để ở đâu?', 'One hand writes with a pencil. Where does the other hand go?'),
            figure: { svg: figC2, alt: q('Trang giấy có nét vẽ, bên cạnh là chiếc bút chì.', 'A sheet of paper with a drawn line and a pencil beside it.') },
            options: [
              { text: q('Phía dưới bàn', 'Under the desk'), svg: pic('<rect x="14" y="26" width="132" height="14" rx="5" fill="#d6a77a" stroke="#92400e" stroke-width="2.5"/>' + hand5Art(80, 84, 0.68)), alt: q('Bàn tay ở dưới mặt bàn.', 'A hand below a desk top.'), feedback: q('Trang giấy không ai giữ thì khi viết nó nằm yên hay chạy đi?', 'If nobody holds the paper, will it stay still or slide?') },
              { text: q('Trên trang vở', 'On the page'), svg: pic('<rect x="26" y="14" width="108" height="92" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="3"/><path d="M38,34 H122 M38,52 H122 M38,70 H122 M38,88 H122" stroke="#cbd5e1" stroke-width="2.5"/>' + hand5Art(80, 70, 0.68)), alt: q('Bàn tay đặt trên trang vở.', 'A hand resting on a page.'), correct: true, feedback: q('Đúng rồi. Một tay giữ vở, một tay viết thì chữ thẳng hơn.', 'Right. One hand holds the page while the other writes neatly.') }
            ],
            explain: q('Viết bài cũng cần nhiều phần: mắt nhìn, một tay viết, một tay giữ vở.', 'Writing needs many parts too: eyes look, one hand writes, one holds the page.')
          }
        ]
      },
      apply: {
        intro: q('Tôn trọng sự khác biệt của mỗi người quanh con.', 'Respect how every person around you is unique.'),
        questions: [
          {
            id: 'a1', kind: 'real-world', type: 'mcq',
            prompt: q('Hoa cầm thìa tay trái, bạn bảo đổi. Con nói gì?', 'Hoa eats with the left hand. A friend says “Swap!” What do you say?'),
            figure: { svg: figA1, alt: q('Hoa ngồi bên bàn ăn, bát và thìa ở phía tay trái.', 'Hoa at a table with a bowl and spoon by the left hand.') },
            options: [
              { text: q('Tay nào cũng được', 'Both ways are fine'), svg: pic(hand5Art(46, 66, 0.72) + '<g transform="translate(114 66) scale(-0.72 0.72)">' + hand5Art(0, 0, 1) + '</g>'), alt: q('Hình hai bàn tay.', 'Two hands.'), correct: true, feedback: q('Đúng rồi. Có bạn thuận tay trái, có bạn thuận tay phải.', 'Right. Some people use the left hand best, some the right.') },
              { text: q('Nên cầm tay phải', 'Right hand is best'), svg: pic(hand5Art(80, 66, 0.95)), alt: q('Hình một bàn tay.', 'One hand.'), feedback: q('Con thử cầm thìa bằng tay kia. Có dễ như tay con hay dùng không?', 'Try a spoon in your other hand. Is it as easy as your usual hand?') }
            ],
            explain: q('Mỗi người thuận một tay. Bắt đổi tay làm bạn khó ăn, khó viết.', 'Everyone has a hand they use best. Swapping makes eating and writing harder.')
          },
          {
            id: 'a2', kind: 'real-world', type: 'mcq',
            prompt: q('Minh đi xe lăn. Trò nào cả nhóm cùng chơi được?', 'Minh uses a wheelchair. Which game can the whole group play?'),
            figure: { svg: figA2, alt: q('Minh ngồi xe lăn mỉm cười trên bãi cỏ công viên.', 'Minh smiling in a wheelchair on the park grass.') },
            options: [
              { text: q('Nhảy bao bố', 'Sack racing'), svg: pic(childArt(80, 52, 0.72, { shirt: '#f97316' }) + '<path d="M58,66 L102,66 L106,108 L54,108 Z" fill="#d6a77a" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>'), alt: q('Bạn nhỏ đứng trong bao bố.', 'A child standing in a sack.'), feedback: q('Trò này phải nhảy bằng hai chân. Minh có cùng chơi được không?', 'You jump with both legs in this game. Could Minh join in?') },
              { text: q('Chuyền bóng', 'Pass a ball'), svg: pic(ballArt(52, 60, 20) + hand5Art(110, 64, 0.72)), alt: q('Hình quả bóng và bàn tay.', 'A ball and a hand.'), correct: true, feedback: q('Đúng rồi. Chuyền bóng bằng tay thì Minh và cả nhóm cùng vui.', 'Right. Everyone can pass a ball by hand, so Minh joins in too.') }
            ],
            explain: q('Mỗi người mỗi khác. Chọn trò ai cũng tham gia được thì cả nhóm cùng vui.', 'Everyone is different. Pick a game all can join and everyone has fun.')
          }
        ],
        mission: q('Tối nay con cùng bố mẹ chỉ nhanh tên đầu, cổ, vai, tay và chân nhé.', 'Tonight, play a quick point-and-name game with parents for head, neck, shoulders, arms and legs.')
      },
      review: {
        cards: [
          { id: 'r1', front: q('Cơ thể gồm những phần nào?', 'What are the main body parts?'), back: q('Đầu, cổ, mình, tay và chân.', 'Head, neck, trunk, arms and legs.'), figure: { svg: kp1, alt: q('Bạn nhỏ đủ các bộ phận chính.', 'A child showing main body parts.') } },
          { id: 'r2', front: q('Bàn tay nằm ở đâu?', 'Where is the hand?'), back: q('Ở đầu cánh tay, có năm ngón.', 'At the end of the arm, with five fingers.'), figure: { svg: kp2, alt: q('Bàn tay năm ngón và bàn chân.', 'A five-fingered hand and a foot.') } },
          { id: 'r3', front: q('Bàn chân nằm ở đâu?', 'Where is the foot?'), back: q('Ở dưới cùng của chân, giúp đứng vững.', 'At the bottom of the leg. It helps us stand.') },
          { id: 'r4', front: q('Đá bóng cần những phần nào?', 'Which parts do you use to kick a ball?'), back: q('Đầu, mình, tay và chân cùng làm.', 'Head, trunk, arms and legs together.') },
          { id: 'r5', front: q('Cơ thể mỗi người ra sao?', 'How is each person different?'), back: q('Mỗi người mỗi khác, ai cũng đáng quý.', 'Everyone is different and equally precious.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

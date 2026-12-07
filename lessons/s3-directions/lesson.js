/* [Claude] s3-directions · Xác định các phương (TNXH 3, Kết nối tri thức, Bài 26; chủ đề Trái Đất và bầu trời).
 * Lesson number and title from docs/THI-THU-HK2.md (checked against the table of contents).
 * Draft text by Gemini (Gemini sua tieng Viet/tnxh3-hk2/gemini-4-bai.md, "# s3-directions"), with the review fixes of
 * RA-SOAT-claude.md ("Chung", "s3-directions"): title "Xác định các phương"; "đầu kim màu đỏ" points north (chain 4,
 * myth, widget task 3); practice 3 picture is just Lan facing the school gate. Adapted to the schema by Claude.
 * The hook options have no per-option feedback in the schema: the draft's feedback for the wrong guesses is folded
 * into `reveal`. Every right option gives the reason (the app shows its own "Đúng rồi!" heading); each wrong option keeps its own feedback.
 * Pictures: a child seen FROM BEHIND (so the right hand, orange, is on the right of the picture), or FROM ABOVE on a
 * map with north at the top. The child, Sun and compass come from the widget's drawing kit
 * (KL.widgets['s3-directions/yard'].model.draw). Answer pictures never show the answer.
 * Ways (AGENTS.md): no generated questions (A: no computation), no PhET (C), no IM K–5 (D: not maths);
 * YCCĐ (B) not wired here: the brief limits this agent to the lesson files.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var D = KL.widgets['s3-directions/yard'].model.draw, C = D.C;
  var INK = C.INK, RED = C.RED, ORANGE = C.ORANGE, BLUE = C.BLUE, GREEN = C.GREEN;
  var SUNSET = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function lab(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 24, weight: 800, fill: fill || INK }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function pic(a) { return { svg: a.svg, alt: a.alt }; }

  /* Sơ đồ "nối bài": ba ô chữ nối bằng mũi tên, đọc từ trên xuống. */
  function bridge(rows) {
    var C = [['#2563eb', '#eff6ff'], ['#0f766e', '#f0fdfa'], ['#d97706', '#fffbeb']], out = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 115, c = C[i];
      if (i) out += '<path d="M200,' + (y - 34) + ' L200,' + (y - 6) + ' M193,' + (y - 15) + ' L200,' + (y - 6) + ' L207,' + (y - 15) + '" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      out += '<rect x="14" y="' + y + '" width="372" height="75" rx="12" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>' +
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 34) + '" font-size="22">' + r[0] + '</text>' +
        '<text class="en" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 57) + '" font-size="18">' + r[1] + '</text></g>';
    });
    return '<svg viewBox="0 0 400 333" xmlns="http://www.w3.org/2000/svg" role="img">' + out + '</svg>';
  }
  function withText(a, text) { return art(a.svg, a.alt, text); }
  function ground(y) { return '<rect x="0" y="' + y + '" width="400" height="' + (420 - y) + '" fill="#dcfce7"/><path d="M0,' + y + ' H400" stroke="#86efac" stroke-width="3"/>'; }
  function hill(x, y, w, h) { return '<path d="M' + x + ',' + y + ' Q' + (x + w / 2) + ',' + (y - h) + ' ' + (x + w) + ',' + y + ' Z" fill="#86efac" stroke="#16a34a" stroke-width="2"/>'; }
  function cloud(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2">' +
      '<circle cx="-26" cy="6" r="20"/><circle cx="0" cy="-6" r="26"/><circle cx="28" cy="6" r="20"/><rect x="-46" y="6" width="94" height="20" rx="10"/></g>';
  }
  function house(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (fill || '#fde68a') + '" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M' + (x - 4) + ',' + y + ' L' + (x + w / 2) + ',' + (y - h * 0.5) + ' L' + (x + w + 4) + ',' + y + ' Z" fill="#f87171" stroke="#b91c1c" stroke-width="2.5"/>';
  }
  /** Plan seen from above (x0,y0,w,h) with a north arrow in its top-left corner. */
  function plan(x0, y0, w, h, inner) {
    return '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="12" fill="#f0fdf4" stroke="#475569" stroke-width="3"/>' + inner;
  }

  /* ---------------- step-3 and summary pictures ---------------- */
  var rose = art(card(
    arrow(200, 132, 200, 68, RED, 6) + arrow(200, 132, 200, 196, INK, 6) + arrow(200, 132, 300, 132, INK, 6) + arrow(200, 132, 100, 132, INK, 6) +
    '<circle cx="200" cy="132" r="9" fill="' + INK + '"/>' +
    lab(200, 32, 'Bắc', 'North', RED) + lab(200, 226, 'Nam', 'South', INK) +
    lab(346, 132, 'Đông', 'East') + lab(54, 132, 'Tây', 'West'), 266),
    q('Dấu cộng bốn mũi tên: Bắc ở trên, Nam ở dưới, Đông bên phải, Tây bên trái.', 'A plus sign of four arrows: north up, south down, east right, west left.'),
    q('Có bốn phương chính là đông, tây, nam và bắc.', 'There are four main directions: east, west, south and north.'));

  var armsSun = art(card(ground(236) +
    D.kidBack(200, 236, 1.15) + D.halfSun(352, 236, 26) +
    arrow(292, 130, 330, 172, ORANGE, 4) +
    lab(352, 274, 'Đông', 'East', '#b45309') + lab(80, 40, 'Buổi sáng', 'Morning', INK, 22), 310),
    q('Bạn nhỏ nhìn từ phía sau, giang hai tay. Mặt Trời mọc bên tay phải (màu cam): đó là phía đông.', 'A child seen from behind with arms out. The Sun rises at the right hand (orange): that is east.'),
    q('Buổi sáng, giang tay, tay phải chỉ phía Mặt Trời mọc là phía đông.', 'In the morning, stretch your arms: your right hand points east, to the sunrise.'));

  var fourAround = art(card(ground(236) +
    D.kidBack(200, 236, 1.15) +
    lab(344, 136, 'Đông', 'East', '#b45309') + lab(56, 136, 'Tây', 'West', BLUE) +
    lab(200, 30, 'Bắc', 'North', RED) + lab(200, 276, 'Nam', 'South', INK), 310),
    q('Bạn nhỏ nhìn từ phía sau, giang tay. Tay phải ghi Đông, tay trái ghi Tây, phía trước ghi Bắc, sau lưng ghi Nam.', 'The child seen from behind with arms out: right hand east, left hand west, in front north, behind south.'),
    q('Khi đó tay trái là tây, trước mặt là bắc, sau lưng là nam.', 'Then your left hand is west, in front is north, behind you is south.'));

  var compassCard = art(card(
    D.compass(150, 120, 96, 0, false) +
    arrow(250, 56, 168, 40, RED, 4) + lab(310, 70, 'Bắc', 'North', RED) +
    lab(320, 168, 'kim đỏ', 'red end', RED, 22), 236),
    q('La bàn: đầu kim màu đỏ chỉ thẳng về phía Bắc.', 'A compass: the red end of the needle points straight to the north.'),
    q('Đầu kim màu đỏ của la bàn luôn chỉ phương bắc.', 'The red end of a compass needle always points north.'));

  var mapNorthUp = art(card('<g transform="translate(0,26)">' + plan(70, 30, 260, 180,
    '<rect x="185" y="30" width="30" height="180" fill="#e2e8f0"/><rect x="70" y="105" width="260" height="30" fill="#e2e8f0"/>' +
    house(110, 70, 50, 30) + house(240, 160, 50, 30, '#bfdbfe') + house(250, 70, 50, 30, '#bbf7d0')) + '</g>' +
    D.northArrow(30, 110, 36, 52, 66) +
    lab(200, 26, 'Bắc', 'North', RED, 22) + lab(200, 262, 'Nam', 'South', INK, 22) +
    lab(366, 150, 'Đông', 'East', INK, 22) + lab(36, 180, 'Tây', 'West', INK, 22), 292),
    q('Sơ đồ khu nhà nhìn từ trên xuống, mũi tên chữ B chỉ lên trên. Bắc ở trên, Nam ở dưới, Đông bên phải, Tây bên trái.', 'A plan seen from above with an arrow marked N pointing up: north at the top, south at the bottom, east right, west left.'),
    q('Trên sơ đồ, bắc ở trên, nam ở dưới, đông phải, tây trái.', 'On a map, north is up, south down, east right, west left.'));

  /* check pictures (no answers drawn) */
  var checkBack = { svg: card(ground(196) +
    D.kidBack(200, 196, 1.15) + D.halfSun(352, 196, 26) +
    '<circle cx="200" cy="244" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + T(200, 254, '?', '?', { size: 30, weight: 900, fill: INK }), 282),
    alt: q('Bạn nhỏ nhìn từ phía sau, giang tay, Mặt Trời mọc bên tay phải. Dấu hỏi ở phía sau lưng bạn (gần người xem).', 'A child seen from behind, arms out, the Sun rising at the right hand. A question mark behind the child (near the viewer).') };
  var checkMap = { svg: card(plan(90, 20, 240, 190,
    '<rect x="195" y="20" width="30" height="190" fill="#e2e8f0"/><rect x="90" y="100" width="240" height="30" fill="#e2e8f0"/>' +
    house(120, 60, 50, 30) + house(255, 160, 50, 30, '#bfdbfe') + house(125, 160, 44, 30, '#fecaca')) +
    D.northArrow(44, 120, 40, 44, 150), 236),
    alt: q('Sơ đồ khu nhà nhìn từ trên xuống, mũi tên chữ B chỉ lên trên.', 'A plan of some houses seen from above, with an arrow marked N pointing up.') };

  /* ---------------- hook ---------------- */
  var hookPic = { svg: card(
    '<rect x="0" y="0" width="400" height="236" rx="16" fill="#fef9c3"/>' +
    '<circle cx="200" cy="126" r="82" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 8"/>' +
    arrow(268, 172, 252, 188, '#64748b', 4) + arrow(132, 80, 148, 64, '#64748b', 4) +
    D.kidTop(200, 126, 0, 1) + D.northArrow(44, 120, 40, 74, 80), 236),
    alt: q('Bạn nhỏ nhìn từ trên xuống, đứng giữa sân trường, mặt hướng lên phía mũi tên chữ B. Vòng mũi tên quanh chân cho thấy bạn sắp quay người.', 'A child seen from above in the schoolyard, facing the arrow marked N. Circular arrows show the child is about to turn round.') };

  /* ---------------- practice and apply pictures ---------------- */
  var picAnSunrise = { svg: card(
    '<rect width="400" height="236" rx="16" fill="#e0f2fe"/>' + D.halfSun(300, 150, 28) + hill(180, 160, 240, 70) + ground(160) +
    D.kidBack(120, 220, 0.85, { down: true }) + arrow(170, 120, 250, 130, INK, 4), 236),
    alt: q('Sáng sớm, bạn An chỉ tay về phía Mặt Trời đang mọc sau ngọn đồi.', 'Early morning: An points at the Sun rising behind a hill.') };
  var picLanGate = { svg: card(
    '<rect width="400" height="236" rx="16" fill="#e0f2fe"/>' + ground(170) +
    '<rect x="110" y="40" width="22" height="130" fill="#94a3b8"/><rect x="268" y="40" width="22" height="130" fill="#94a3b8"/>' +
    '<rect x="100" y="30" width="200" height="34" rx="8" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' +
    lab(200, 55, 'Cổng trường', 'School gate', INK, 22) +
    '<path d="M136,100 H264 M136,130 H264" stroke="#64748b" stroke-width="4"/>' +
    D.kidBack(200, 228, 0.6, { down: true, pack: true }), 236),
    alt: q('Bạn Lan nhìn từ phía sau, đứng quay mặt ra cổng trường.', 'Lan, seen from behind, stands facing the school gate.') };
  var picWalkCompass = { svg: card(
    '<rect width="400" height="236" rx="16" fill="#e0f2fe"/>' + ground(150) +
    '<path d="M150,236 L190,150 H210 L250,236 Z" fill="#e2e8f0"/>' +
    D.kidBack(200, 220, 0.75, { down: true }) +
    D.compass(326, 76, 52, 0, false), 236),
    alt: q('Bạn nhỏ nhìn từ phía sau, cầm la bàn đi trên con đường thẳng. Góc phải phóng to chiếc la bàn.', 'A child seen from behind walks along a straight path holding a compass. The compass is shown large at the top right.') };
  var picParkMap = { svg: card(plan(90, 16, 240, 200,
    '<path d="M110,60 H310 M210,30 V200" stroke="#d6d3d1" stroke-width="12"/>' +
    '<circle cx="150" cy="40" r="14" fill="#16a34a"/><circle cx="280" cy="100" r="14" fill="#16a34a"/>' +
    '<ellipse cx="210" cy="180" rx="70" ry="24" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/>') +
    D.northArrow(44, 120, 40, 44, 150), 236),
    alt: q('Sơ đồ công viên có mũi tên chữ B chỉ lên trên. Hồ nước màu xanh ở mép dưới.', 'A park map with an arrow marked N pointing up. A blue lake lies along the bottom edge.') };
  var picClouds = { svg: card(
    '<rect width="400" height="236" rx="16" fill="#e2e8f0"/>' + cloud(110, 60, 1.1) + cloud(270, 50, 1.3) + cloud(200, 110, 0.9) + ground(170) +
    '<rect x="170" y="150" width="60" height="70" rx="14" fill="#0f766e" stroke="#134e4a" stroke-width="3"/><rect x="182" y="176" width="36" height="24" rx="6" fill="#14b8a6"/>', 236),
    alt: q('Bầu trời đầy mây xám, không thấy Mặt Trời. Một chiếc ba lô trên bãi cỏ.', 'A sky full of grey clouds, no Sun in sight. A backpack on the grass.') };
  var picFaceSunrise = { svg: card(
    '<rect width="400" height="236" rx="16" fill="#e0f2fe"/>' + D.halfSun(200, 110, 30) + ground(110) +
    D.kidBack(200, 230, 0.62, { down: true }), 236),
    alt: q('Bạn nhỏ nhìn từ phía sau, đứng ngoài sân, Mặt Trời buổi sáng mọc thẳng trước mặt.', 'A child seen from behind in the yard, with the morning Sun rising straight ahead.') };
  var picPlayground = { svg: card(plan(90, 16, 240, 200,
    '<path d="M210,16 V216 M90,116 H330" stroke="#d6d3d1" stroke-width="12"/>' +
    '<path d="M110,150 L110,92 L128,92 L170,150" fill="none" stroke="#c2410c" stroke-width="5" stroke-linejoin="round"/><path d="M104,150 H176" stroke="#78350f" stroke-width="4"/>' +
    '<circle cx="280" cy="60" r="14" fill="#16a34a"/><circle cx="270" cy="170" r="14" fill="#16a34a"/>') +
    D.northArrow(44, 120, 40, 44, 150), 236),
    alt: q('Sơ đồ công viên có mũi tên chữ B chỉ lên trên. Cầu trượt của khu vui chơi ở bên trái sơ đồ.', 'A park map with an arrow marked N pointing up. The playground slide is on the left of the map.') };
  var picSunsetLeft = { svg: card(
    '<rect width="400" height="250" rx="16" fill="#ffedd5"/>' + ground(196) +
    D.kidBack(220, 236, 1.05) + D.halfSun(52, 196, 26, SUNSET), 250),
    alt: q('Chiều muộn, bạn nhỏ nhìn từ phía sau, giang tay. Mặt Trời đỏ đang lặn ngay bên tay trái (màu xanh).', 'Late afternoon: a child seen from behind with arms out. The red Sun is setting right at the left hand (blue).') };

  /* ---------------- summary diagram ---------------- */
  function mini(i, inner) { return '<g transform="translate(40,' + (88 + i * 118) + ')">' + '<rect width="120" height="100" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + inner + '</g>'; }
  var rows = [
    [mini(0, arrow(60, 50, 60, 14, RED, 4) + arrow(60, 50, 60, 86, INK, 4) + arrow(60, 50, 104, 50, INK, 4) + arrow(60, 50, 16, 50, INK, 4)), 'Đông, tây, nam, bắc', 'E, W, S, N'],
    [mini(1, '<path d="M0,78 H120" stroke="#86efac" stroke-width="3"/>' + D.kidBack(54, 78, 0.5) + D.halfSun(104, 78, 12)), 'Giang tay buổi sáng', 'Arms out at sunrise'],
    [mini(2, D.compass(60, 50, 42, 0, false)), 'Kim la bàn chỉ bắc', 'Compass points north'],
    [mini(3, '<rect x="34" y="16" width="76" height="72" rx="6" fill="#f0fdf4" stroke="#475569" stroke-width="2"/>' + arrow(18, 80, 18, 18, RED, 4) + house(52, 50, 22, 16) + house(80, 70, 20, 12, '#bfdbfe')), 'Sơ đồ: bắc ở trên', 'Map: north at the top']
  ];
  var summaryFig = {
    svg: '<svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="560" rx="16" fill="#f8fafc"/>' +
      '<rect x="60" y="10" width="280" height="64" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
      T(200, 40, 'Bốn phương chính', 'Four directions', { size: 24, weight: 900, fill: INK }) +
      '<path d="M22,42 V' + (88 + 3 * 118 + 50) + '" stroke="#b45309" stroke-width="4" fill="none"/><path d="M22,42 H60" stroke="#b45309" stroke-width="4"/>' +
      rows.map(function (r, i) {
        var y = 88 + i * 118;
        return '<path d="M22,' + (y + 50) + ' H40" stroke="#b45309" stroke-width="4"/>' + r[0] + T(276, y + 50, r[1], r[2], { size: 22, weight: 800, fill: INK });
      }).join('') + '</svg>',
    alt: q('Sơ đồ: ý giữa "Bốn phương chính" nối với bốn ô: dấu cộng bốn mũi tên; bạn nhỏ giang tay, Mặt Trời mọc bên tay phải; la bàn kim đỏ chỉ lên; sơ đồ có mũi tên bắc chỉ lên.', 'Diagram: "Four directions" joins four boxes: a plus sign of arrows; a child with arms out and the Sun rising at the right hand; a compass with the red end up; a map with the north arrow up.')
  };

  /* ---------------- questions ---------------- */
  function opt(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function question(id, kind, prompt, options, explain, figure) {
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) o.figure = figure;
    return o;
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }

  KL.registerLesson({
    id: 's3-directions', version: 1, minutes: 20,
    summary: q('Con tìm bốn phương nhờ Mặt Trời mọc, la bàn và sơ đồ.', 'Find the four directions with the sunrise, with a compass and on a map.'),
    terms: [
      { vi: 'phương đông', en: 'east', note: q('Phương Mặt Trời mọc vào buổi sáng.', 'The direction where the Sun rises in the morning.') },
      { vi: 'phương tây', en: 'west', note: q('Phương Mặt Trời lặn vào buổi chiều.', 'The direction where the Sun sets in the afternoon.') },
      { vi: 'phương bắc', en: 'north', note: q('Trước mặt khi tay phải chỉ phương đông; thường ở phía trên sơ đồ.', 'In front when your right hand points east; usually at the top of a map.') },
      { vi: 'phương nam', en: 'south', note: q('Đối diện phương bắc; thường ở phía dưới sơ đồ.', 'Opposite north; usually at the bottom of a map.') },
      { vi: 'la bàn', en: 'compass', note: q('Dụng cụ có đầu kim màu đỏ luôn chỉ phương bắc.', 'A tool whose red needle end always points north.') }
    ],
    videos: [
      { kind: 'search', source: 'YouTube', lang: 'vi', title: q('Xác định các phương lớp 3', 'Finding directions (Vietnamese)'), url: searchUrl('Tự nhiên và Xã hội 3 Kết nối tri thức Bài 26 Xác định các phương') },
      { kind: 'search', source: 'YouTube', lang: 'en', title: q('Bốn phương và la bàn', 'Cardinal directions and the compass'), url: searchUrl('cardinal directions compass for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng giữa sân trường, mặt nhìn về phía bắc.', 'You stand in the schoolyard, facing north.'),
        figure: hookPic,
        prompt: q('Con quay lưng lại. Phương bắc có quay theo mặt con không?', 'You turn round. Does north turn with your face?'),
        options: [
          { text: q('Không, bốn phương vẫn giữ nguyên', 'No, the four directions stay fixed') },
          { text: q('Có, trước mặt luôn là phương bắc', 'Yes, ahead is always north') },
          { text: q('Có, phương bắc đi theo bóng con', 'Yes, north follows your shadow') }
        ],
        answer: 0,
        reveal: q('Không. Đông, tây, nam, bắc cố định, không quay theo con. Con xoay người thì chỉ hướng mặt con đổi. Bóng nắng cũng đổi hướng trong ngày, còn bốn phương thì không.',
          'No. East, west, south and north stay fixed; they do not turn with you. Turning only changes where you face. Shadows shift during the day, but the four directions do not.')
      },
      explore: {
        widget: 's3-directions/yard',
        intro: q('Con xoay bạn nhỏ, chạm vào các ngôi nhà và xoay thử vỏ la bàn.', 'Turn the child, tap the buildings and try turning the compass case.'),
        tasks: [
          { id: 'sunrise', auto: true, text: q('Buổi sáng, con xoay bạn nhỏ để tay phải (màu cam) chỉ phía Mặt Trời mọc.', 'Morning: turn the child so the right hand (orange) points to the sunrise.') },
          { id: 'north', auto: true, text: q('Chạm vào ngôi nhà ở phía bắc trên sơ đồ.', 'Tap the building in the north on the map.') },
          { id: 'west', auto: true, text: q('Con xoay vỏ la bàn, nhìn đầu kim đỏ, rồi chạm vào ngôi nhà phía tây.', 'Turn the compass case, watch the red end, then tap the building in the west.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Tìm bốn phương bằng Mặt Trời', 'Finding directions with the Sun'), items: [rose, armsSun, fourAround] },
        { type: 'check', question: question('c-behind', 'explain',
          q('Buổi sáng, tay phải con chỉ phía Mặt Trời mọc. Vậy sau lưng con là phía nào?', 'In the morning your right hand points to the sunrise. Which direction is behind you?'), [
            opt('Phía nam', 'South', 'Tay phải chỉ đông thì sau lưng là nam.', 'With your right hand pointing east, south is behind you.', true),
            opt('Phía bắc', 'North', 'Phía trước mặt con mới là phía bắc. Sau lưng con là phía nam.', 'North is in front of you. South is behind your back.'),
            opt('Phía tây', 'West', 'Phía tây ở bên tay trái con. Sau lưng con là phía nam.', 'West is at your left hand. Behind your back is south.')
          ], q('Tay phải chỉ đông thì tay trái là tây, trước mặt là bắc, sau lưng là nam.', 'With your right hand pointing east, left is west, front is north and back is south.'), checkBack) },
        { type: 'chain', title: q('La bàn và sơ đồ', 'Compass and maps'), items: [compassCard, mapNorthUp] },
        { type: 'callout', kind: 'myth', text: q('“Kim la bàn chỉ theo hướng mình đi.” Không phải đâu. Con đi hướng nào, đầu kim màu đỏ vẫn chỉ phía bắc.', '“A compass needle points the way you walk.” Not true: whichever way you walk, the red end still points north.') },
        { type: 'check', question: question('c-map-east', 'explain',
          q('Trên sơ đồ khu nhà, mũi tên phía bắc chỉ lên trên. Vậy phía đông ở bên nào?', 'On a plan with the north arrow pointing up, which side is east?'), [
            opt('Bên phải', 'On the right', 'Bắc ở trên thì đông ở bên phải sơ đồ.', 'With north at the top, east is on the right.', true),
            opt('Bên trái', 'On the left', 'Bên trái là phía tây. Bắc ở trên thì đông ở bên phải sơ đồ.', 'The left is west. With north at the top, east is on the right.'),
            opt('Phía dưới', 'At the bottom', 'Phía dưới đối diện phía bắc nên là phía nam. Phía đông ở bên phải.', 'The bottom is opposite north, so it is south. East is on the right.')
          ], q('Sơ đồ có bắc ở trên thì nam ở dưới, đông bên phải, tây bên trái.', 'On a map with north at the top, south is down, east is right and west is left.'), checkMap) },
        { type: 'callout', kind: 'tip', text: q('Không nhìn thẳng vào Mặt Trời. Con chỉ cần biết Mặt Trời ở phía nào.', 'Never look straight at the Sun. You only need to know which side it is on.') }
      ] },
      summary: {
        links: [{ lesson: 's3-day-night', note: q('Bài Ngày và đêm: Trái Đất quay nên Mặt Trời mọc ở đông, lặn ở tây. Bài này con dùng điều đó để tìm phương.', 'Day and night lesson: Earth spins, so the Sun rises in the east and sets in the west. This lesson uses that to find directions.') }],
        figure: summaryFig,
        keyPoints: [
          withText(rose, q('Có bốn phương: đông, tây, nam, bắc.', 'There are four main directions.')),
          withText(armsSun, q('Buổi sáng Mặt Trời mọc ở phía đông.', 'The Sun rises in the east.')),
          withText(compassCard, q('Đầu kim đỏ la bàn chỉ phía bắc.', 'The red compass end points north.')),
          withText(mapNorthUp, q('Trên sơ đồ, phía bắc ở trên.', 'On maps, north is at the top.'))
        ]
      },
      practice: { questions: [
        question('p-four', 'connect', q('Bài Ngày và đêm: Mặt Trời mọc ở phía đông, lặn ở phía tây. Bốn phương chính là những phương nào?', 'Day and night lesson: the Sun rises in the east and sets in the west. What are the four main directions?'), [
          opt('Đông, tây, nam, bắc', 'East, west, south, north', 'Bốn phương chính cố định là đông, tây, nam, bắc.', 'The four fixed directions are east, west, south and north.', true),
          opt('Trên, dưới, trái, phải', 'Up, down, left, right', 'Trái, phải đổi theo hướng con đứng. Bốn phương chính cố định là đông, tây, nam, bắc.', 'Left and right change when you turn. The four fixed directions are east, west, south, north.'),
          opt('Sáng, trưa, chiều, tối', 'Morning, noon, afternoon, night', 'Sáng, trưa, chiều, tối là các buổi trong ngày. Bốn phương là đông, tây, nam, bắc.', 'Those are times of day. The four directions are east, west, south and north.')
        ], q('Bốn phương chính gồm đông, tây, nam và bắc.', 'The four main directions are east, west, south and north.'),
          { svg: bridge([['Mặt Trời mọc: đông', 'Sunrise: east'], ['Mặt Trời lặn: tây', 'Sunset: west'], ['Thêm nam, bắc là đủ', 'Add south and north']]),
            alt: q('Sơ đồ nối bài: Mặt Trời mọc ở phía đông, lặn ở phía tây, thêm nam và bắc là đủ bốn phương.', 'Link diagram: the Sun rises in the east and sets in the west; add south and north for all four directions.') }),
        question('p-an-sunrise', 'find-error', q('Bạn An nói buổi sáng Mặt Trời mọc ở phía tây. Bạn nói đúng hay sai?', 'An says the Sun rises in the west in the morning. Is that right?'), [
          opt('Sai, Mặt Trời mọc ở phía đông', 'Wrong, the Sun rises in the east', 'Buổi sáng Mặt Trời mọc ở phía đông.', 'In the morning the Sun rises in the east.', true),
          opt('Đúng, sáng Mặt Trời mọc phía tây', 'Right, it rises in the west', 'Mặt Trời lặn ở phía tây vào buổi chiều. Buổi sáng Mặt Trời mọc ở phía đông.', 'The Sun sets in the west in the afternoon. In the morning it rises in the east.'),
          opt('Đúng, tuỳ từng ngày mọc đông hay tây', 'Right, it changes each day', 'Ngày nào Mặt Trời cũng mọc ở phía đông và lặn ở phía tây.', 'Every day the Sun rises in the east and sets in the west.')
        ], q('Mặt Trời mọc ở phía đông vào buổi sáng và lặn ở phía tây vào buổi chiều.', 'The Sun rises in the east in the morning and sets in the west in the afternoon.'), picAnSunrise),
        question('p-lan-gate', 'find-error', q('Bạn Lan quay mặt về phía cổng trường rồi nói: trước mặt luôn là phía bắc. Đúng không?', 'Lan faces the school gate and says: straight ahead is always north. Is she right?'), [
          opt('Sai, phía bắc không quay theo mặt', 'Wrong, north does not follow you', 'Bốn phương cố định, không quay theo mặt con.', 'The directions are fixed; they do not turn with your face.', true),
          opt('Đúng, nhìn hướng nào đó là phía bắc', 'Right, wherever you look is north', 'Bốn phương cố định. Phía trước mặt con có thể là đông, tây, nam hoặc bắc.', 'The directions are fixed. Ahead of you could be east, west, south or north.'),
          opt('Đúng, cổng trường nào cũng quay hướng bắc', 'Right, all school gates face north', 'Cổng trường có thể quay về bất kì hướng nào. Cần dùng Mặt Trời hoặc la bàn để biết phương.', 'Gates can face any direction. Use the Sun or a compass to find the directions.')
        ], q('Trước mặt chỉ là phía bắc khi con quay đúng về phía bắc, không phải lúc nào cũng vậy.', 'Ahead is north only when you really face north, not always.'), picLanGate),
        question('p-walk-east', 'what-if', q('Nếu con cầm la bàn đi về phía đông, đầu kim đỏ sẽ chỉ về phía nào?', 'If you hold a compass and walk east, which way does the red end point?'), [
          opt('Vẫn chỉ về phía bắc', 'Still to the north', 'Đầu kim đỏ luôn chỉ phía bắc, dù con đi hướng nào.', 'The red end always points north, whichever way you walk.', true),
          opt('Quay theo chỉ về phía đông', 'Turns to point east', 'Đầu kim đỏ luôn chỉ phương bắc, không quay theo bước chân con.', 'The red end always points north; it does not follow your steps.'),
          opt('Quay ngược chỉ về phía tây', 'Turns back to the west', 'Dù con đi hướng nào, đầu kim đỏ vẫn chỉ về phía bắc.', 'Whichever way you walk, the red end keeps pointing north.')
        ], q('Đầu kim đỏ luôn chỉ phương bắc. Biết phương bắc, con tìm được ba phương còn lại.', 'The red end always points north. Knowing north, you can find the other three.'), picWalkCompass),
        question('p-lake', 'explain', q('Trên sơ đồ công viên có phía bắc ở trên, hồ nước nằm ở phía dưới. Hồ nước ở phía nào?', 'On a park map with north at the top, the lake is at the bottom. Which direction is it?'), [
          opt('Phía đông', 'East', 'Phía đông ở bên phải sơ đồ. Đối diện phía bắc ở trên là phía nam ở dưới.', 'East is on the right. Opposite north at the top is south at the bottom.'),
          opt('Phía nam', 'South', 'Phía dưới sơ đồ là phía nam.', 'The bottom of the map is south.', true),
          opt('Phía tây', 'West', 'Phía tây ở bên trái sơ đồ. Phía dưới của sơ đồ là phía nam.', 'West is on the left. The bottom of the map is south.')
        ], q('Phía nam đối diện phía bắc, nên trên sơ đồ phía nam ở dưới.', 'South is opposite north, so on a map south is at the bottom.'), picParkMap),
        question('p-cloudy', 'what-if', q('Nếu mây che kín Mặt Trời buổi sáng, con dùng đồ vật nào để tìm phương bắc?', 'If clouds hide the morning Sun, which tool can you use to find north?'), [
          opt('Cái đồng hồ đeo tay', 'A wristwatch', 'Đồng hồ cho biết giờ. Khi không thấy Mặt Trời, la bàn giúp con tìm phương bắc.', 'A watch tells the time. When the Sun is hidden, a compass helps you find north.'),
          opt('Cái thước kẻ học sinh', 'A school ruler', 'Thước kẻ chỉ đo độ dài, không chỉ phương hướng. La bàn có kim chỉ phía bắc.', 'A ruler measures length, not direction. A compass needle points north.'),
          opt('Chiếc la bàn', 'A compass', 'Đầu kim đỏ la bàn chỉ phía bắc, cả khi trời nhiều mây.', 'The red end of a compass points north, even on cloudy days.', true)
        ], q('La bàn rất có ích khi trời nhiều mây hoặc trong rừng không thấy Mặt Trời.', 'A compass is very useful on cloudy days or in a forest where the Sun is hidden.'), picClouds)
      ] },
      apply: {
        intro: q('Con dùng Mặt Trời và sơ đồ để tìm phương ngoài đời thật.', 'Use the Sun and maps to find directions in real life.'),
        questions: [
          question('a-face-sunrise', 'real-world', q('Sáng sớm, con đứng ngoài sân và thấy Mặt Trời mọc thẳng trước mặt. Con đang nhìn về phương nào?', 'Early in the morning you see the Sun rising straight ahead. Which direction are you facing?'), [
            opt('Phương bắc', 'North', 'Trước mặt con là nơi Mặt Trời mọc, nên đó là phương đông chứ không phải bắc.', 'The Sun rises straight ahead, so you are facing east, not north.'),
            opt('Phương đông', 'East', 'Mặt Trời mọc ở phương đông, con đang nhìn về phía đó.', 'The Sun rises in the east, and you are facing it.', true),
            opt('Phương tây', 'West', 'Buổi sáng Mặt Trời mọc ở phương đông. Phương tây là nơi Mặt Trời lặn.', 'The Sun rises in the east. West is where it sets.')
          ], q('Mặt Trời mọc ở phương đông, nên nhìn về phía Mặt Trời mọc là nhìn về phương đông.', 'The Sun rises in the east, so facing the sunrise means facing east.'), picFaceSunrise),
          question('a-playground', 'real-world', q('Sơ đồ công viên có mũi tên bắc chỉ lên trên. Khu vui chơi ở bên trái. Khu vui chơi ở phía nào?', 'A park map has the north arrow pointing up. The playground is on the left. Which direction is it?'), [
            opt('Phía đông', 'East', 'Bên phải mới là phía đông. Khu vui chơi ở bên trái nên ở phía tây.', 'East is on the right. The playground is on the left, so it is in the west.'),
            opt('Phía nam', 'South', 'Phía nam ở dưới sơ đồ. Bên trái sơ đồ là phía tây.', 'South is at the bottom. The left side of the map is west.'),
            opt('Phía tây', 'West', 'Bắc ở trên thì bên trái là phía tây.', 'With north at the top, the left is west.', true)
          ], q('Sơ đồ có phía bắc ở trên thì bên trái là phía tây.', 'On a map with north at the top, the left side is west.'), picPlayground),
          question('a-sunset-left', 'real-world', q('Chiều muộn con đi dạo, thấy Mặt Trời lặn ngay bên tay trái. Phía trước mặt con là phía nào?', 'Late in the afternoon the Sun sets right at your left hand. Which direction is ahead of you?'), [
            opt('Phía nam', 'South', 'Tay trái chỉ tây thì tay phải chỉ đông, nên trước mặt con là phía bắc.', 'When your left hand points west, your right points east, so north is ahead.'),
            opt('Phía bắc', 'North', 'Tay trái là tây, tay phải là đông, trước mặt là bắc.', 'Left hand west, right hand east, so ahead is north.', true),
            opt('Phía đông', 'East', 'Bên tay phải mới là phía đông. Trước mặt con là phía bắc.', 'East is at your right hand. Straight ahead is north.')
          ], q('Buổi chiều Mặt Trời lặn ở phía tây. Tay trái chỉ tây thì trước mặt là phía bắc.', 'The Sun sets in the west. When west is at your left hand, north is straight ahead.'), picSunsetLeft)
        ],
        mission: q('Sáng mai, con cùng người lớn ra sân. Con giang hai tay, tay phải chỉ phía Mặt Trời mọc rồi gọi tên bốn phương. Nhớ đừng nhìn thẳng vào Mặt Trời.', 'Tomorrow morning, go outside with a grown-up. Stretch your arms, point your right hand to the sunrise and name the four directions. Never look straight at the Sun.')
      },
      review: { cards: [
        review('four', q('Kể tên bốn phương chính.', 'Name the four main directions.'), q('Đông, tây, nam và bắc.', 'East, west, south and north.')),
        review('sunrise', q('Buổi sáng Mặt Trời mọc ở phía nào?', 'Where does the Sun rise in the morning?'), q('Phía đông.', 'In the east.')),
        review('sunset', q('Buổi chiều Mặt Trời lặn ở phía nào?', 'Where does the Sun set in the afternoon?'), q('Phía tây.', 'In the west.')),
        review('ahead', q('Tay phải chỉ phía đông thì trước mặt là phía nào?', 'If your right hand points east, what is ahead?'), q('Phía bắc.', 'North.')),
        review('compass', q('Đầu kim đỏ của la bàn luôn chỉ về phía nào?', 'Which way does the red end of a compass needle always point?'), q('Phía bắc.', 'North.')),
        review('map', q('Trên sơ đồ, bốn phương thường đặt thế nào?', 'How are the directions usually placed on a map?'), q('Bắc ở trên, nam ở dưới, đông bên phải, tây bên trái.', 'North up, south down, east right, west left.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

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
    [mini(0, arrow(60, 50, 60, 14, RED, 4) + arrow(60, 50, 60, 86, INK, 4) + arrow(60, 50, 104, 50, INK, 4) + arrow(60, 50, 16, 50, INK, 4)), 'Bốn phương cố định', 'Four fixed directions'],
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
    id: 's3-directions', version: 3, minutes: 20,
    summary: q('Con tìm bốn phương nhờ Mặt Trời mọc, la bàn và sơ đồ.', 'Find the four directions with the sunrise, with a compass and on a map.'),
    terms: [
      { vi: 'phương đông', en: 'east', note: q('Phương Mặt Trời mọc vào buổi sáng.', 'The direction where the Sun rises in the morning.') },
      { vi: 'phương tây', en: 'west', note: q('Phương Mặt Trời lặn vào buổi chiều.', 'The direction where the Sun sets in the afternoon.') },
      { vi: 'phương bắc', en: 'north', note: q('Trước mặt khi tay phải chỉ phương đông; thường ở phía trên sơ đồ.', 'In front when your right hand points east; usually at the top of a map.') },
      { vi: 'phương nam', en: 'south', note: q('Đối diện phương bắc; thường ở phía dưới sơ đồ.', 'Opposite north; usually at the bottom of a map.') },
      { vi: 'la bàn', en: 'compass', note: q('Dụng cụ có đầu kim màu đỏ luôn chỉ phương bắc.', 'A tool whose red needle end always points north.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học 1 biết 10', verified: '2026-12-16',
        title: { vi: 'Cầm la bàn, đọc kim để tìm bốn phương', en: 'Holding a compass and reading the needle to find directions' },
        url: 'https://www.youtube.com/watch?v=qAZltd1zEjg' },
      { kind: 'video', lang: 'vi', source: 'Kênh Ba Mẹ Học Sinh Tiểu Học', verified: '2026-12-16',
        title: { vi: 'Tìm phương đông nhờ Mặt Trời mọc', en: 'Finding east from the rising Sun' },
        url: 'https://www.youtube.com/watch?v=xLN0RYeockM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Đông, tây, nam, bắc trên sơ đồ và ngoài trời', en: 'East, west, south and north on a map and outdoors' },
        url: 'https://www.youtube.com/watch?v=kI-PrY1yDC4' },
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
        reveal: q('Không. Bốn phương chính cố định, không quay theo con. Con xoay người thì chỉ hướng mặt con đổi. Bóng nắng cũng đổi hướng trong ngày, còn bốn phương thì không.',
          'No. The four main directions stay fixed; they do not turn with you. Turning only changes where you face. Shadows shift during the day, but the four directions do not.')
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
            opt('Phía bắc', 'North', 'Phía trước mặt mới là phía bắc. Con xem lại hướng sau lưng nhé.', 'North is in front of you. Check the direction behind you again.'),
            opt('Phía tây', 'West', 'Phía tây ở bên tay trái con. Con xem lại hướng sau lưng nhé.', 'West is to your left. Check the direction behind you again.')
          ], q('Tay phải chỉ đông thì tay trái là tây, trước mặt là bắc, sau lưng là nam.', 'With your right hand pointing east, left is west, front is north and back is south.'), checkBack) },
        { type: 'chain', title: q('La bàn và sơ đồ', 'Compass and maps'), items: [compassCard, mapNorthUp] },
        { type: 'callout', kind: 'myth', text: q('“Kim la bàn chỉ theo hướng mình đi.” Không phải đâu. Con đi hướng nào, đầu kim màu đỏ vẫn chỉ phía bắc.', '“A compass needle points the way you walk.” Not true: whichever way you walk, the red end still points north.') },
        { type: 'check', question: question('c-map-east', 'explain',
          q('Trên sơ đồ khu nhà, mũi tên phía bắc chỉ lên trên. Vậy phía đông ở bên nào?', 'On a plan with the north arrow pointing up, which side is east?'), [
            opt('Bên phải', 'On the right', 'Bắc ở trên thì đông ở bên phải sơ đồ.', 'With north at the top, east is on the right.', true),
            opt('Bên trái', 'On the left', 'Bên trái là phía tây rồi. Con nhìn sang phía đối diện trên sơ đồ nhé.', 'The left side is west. Look at the opposite side of the map.'),
            opt('Phía dưới', 'At the bottom', 'Phía dưới đối diện phía bắc nên là phía nam. Con tìm lại phía đông nhé.', 'The bottom is opposite north, so it is south. Look for east again.')
          ], q('Sơ đồ có bắc ở trên thì nam ở dưới, đông bên phải, tây bên trái.', 'On a map with north at the top, south is down, east is right and west is left.'), checkMap) },
        { type: 'callout', kind: 'tip', text: q('Không nhìn thẳng vào Mặt Trời. Con chỉ cần biết Mặt Trời ở phía nào.', 'Never look straight at the Sun. You only need to know which side it is on.') }
      ] },
      summary: {
        links: [{ lesson: 's3-day-night', note: q('Bài Ngày và đêm: Trái Đất quay nên Mặt Trời mọc ở đông, lặn ở tây. Bài này con dùng điều đó để tìm phương.', 'Day and night lesson: Earth spins, so the Sun rises in the east and sets in the west. This lesson uses that to find directions.') }],
        figure: summaryFig,
        keyPoints: [
          withText(rose, q('Có bốn phương chính cố định.', 'There are four fixed directions.')),
          withText(armsSun, q('Buổi sáng Mặt Trời mọc ở phía đông.', 'The Sun rises in the east.')),
          withText(compassCard, q('Đầu kim đỏ la bàn chỉ phía bắc.', 'The red compass end points north.')),
          withText(mapNorthUp, q('Trên sơ đồ, phía bắc ở trên.', 'On maps, north is at the top.'))
        ]
      },
      practice: { questions: [
        question('p-four', 'connect', q('Bài Ngày và đêm: Mặt Trời mọc ở phía đông, lặn ở phía tây. Bốn phương chính là những phương nào?', 'Day and night lesson: the Sun rises in the east and sets in the west. What are the four main directions?'), [
          opt('Đông, tây, nam, bắc', 'East, west, south, north', 'Bốn phương chính cố định là đông, tây, nam, bắc.', 'The four fixed directions are east, west, south and north.', true),
          opt('Trên, dưới, trái, phải', 'Up, down, left, right', 'Trái, phải đổi theo hướng con đứng. Bốn phương chính thì cố định, không đổi theo người.', 'Left and right change as you turn. The four main directions stay fixed.'),
          opt('Sáng, trưa, chiều, tối', 'Morning, noon, afternoon, night', 'Sáng, trưa, chiều, tối là các buổi trong ngày, không phải bốn phương chính.', 'Morning, noon, afternoon and evening are times of day, not directions.')
        ], q('Bốn phương chính gồm đông, tây, nam và bắc.', 'The four main directions are east, west, south and north.'),
          { svg: bridge([['Mặt Trời mọc: đông', 'Sunrise: east'], ['Mặt Trời lặn: tây', 'Sunset: west'], ['Thêm nam, bắc là đủ', 'Add south and north']]),
            alt: q('Sơ đồ nối bài: Mặt Trời mọc ở phía đông, lặn ở phía tây, thêm nam và bắc là đủ bốn phương.', 'Link diagram: the Sun rises in the east and sets in the west; add south and north for all four directions.') }),
        question('p-an-sunrise', 'find-error', q('Bạn An nói buổi sáng Mặt Trời mọc ở phía tây. Bạn nói đúng hay sai?', 'An says the Sun rises in the west in the morning. Is that right?'), [
          opt('Mặt Trời mọc lên từ phía đông', 'The Sun comes up in the east', 'Buổi sáng Mặt Trời mọc ở phía đông.', 'In the morning the Sun rises in the east.', true),
          opt('Sáng Mặt Trời mọc ở phía tây', 'The Sun rises in the west', 'Phía tây là nơi Mặt Trời lặn buổi chiều. Con nhớ lại nơi Mặt Trời mọc nhé.', 'The Sun sets in the west in the afternoon. Think about where it rises.'),
          opt('Tuỳ từng ngày mọc ở phía đông hay tây', 'It rises in the east or west each day', 'Ngày nào Mặt Trời cũng mọc cùng một phía cố định, không đổi tuỳ ngày đâu.', 'The Sun rises in the same fixed direction every day, not changing daily.')
        ], q('Mặt Trời mọc ở phía đông vào buổi sáng và lặn ở phía tây vào buổi chiều.', 'The Sun rises in the east in the morning and sets in the west in the afternoon.'), picAnSunrise),
        question('p-lan-gate', 'find-error', q('Bạn Lan quay mặt về phía cổng trường rồi nói: trước mặt luôn là phía bắc. Đúng không?', 'Lan faces the school gate and says: straight ahead is always north. Is she right?'), [
          opt('Phía bắc không quay theo mặt con', 'North does not turn with you', 'Bốn phương cố định, không quay theo mặt con.', 'The directions are fixed; they do not turn with your face.', true),
          opt('Nhìn về hướng nào đó là phía bắc', 'Wherever you look is north', 'Bốn phương cố định. Phía trước mặt con có thể là đông, tây, nam hoặc bắc.', 'The directions are fixed. Ahead of you could be east, west, south or north.'),
          opt('Cổng trường nào cũng quay về hướng bắc', 'Every school gate faces to the north', 'Cổng trường có thể quay về bất kì hướng nào. Cần dùng Mặt Trời hoặc la bàn để biết phương.', 'Gates can face any direction. Use the Sun or a compass to find the directions.')
        ], q('Trước mặt chỉ là phía bắc khi con quay đúng về phía bắc, không phải lúc nào cũng vậy.', 'Ahead is north only when you really face north, not always.'), picLanGate),
        question('p-walk-east', 'what-if', q('Nếu con cầm la bàn đi về phía đông, đầu kim đỏ sẽ chỉ về phía nào?', 'If you hold a compass and walk east, which way does the red end point?'), [
          opt('Vẫn chỉ về phía bắc', 'Still to the north', 'Đầu kim đỏ luôn chỉ phía bắc, dù con đi hướng nào.', 'The red end always points north, whichever way you walk.', true),
          opt('Quay chỉ phía đông', 'Turns toward east', 'Đầu kim đỏ không quay theo bước chân con. Con nhớ lại hướng cố định của nó.', 'The red tip does not turn with your steps. Recall its fixed direction.'),
          opt('Quay ngược chỉ về phía tây', 'Turns back to the west', 'Dù con đi hướng nào, đầu kim đỏ cũng giữ nguyên một hướng cố định.', 'Whichever way you walk, the red tip always points the same fixed way.')
        ], q('Đầu kim đỏ luôn chỉ phương bắc. Biết phương bắc, con tìm được ba phương còn lại.', 'The red end always points north. Knowing north, you can find the other three.'), picWalkCompass),
        question('p-lake', 'explain', q('Trên sơ đồ công viên có phía bắc ở trên, hồ nước nằm ở phía dưới. Hồ nước ở phía nào?', 'On a park map with north at the top, the lake is at the bottom. Which direction is it?'), [
          opt('Phía đông', 'East', 'Phía đông ở bên phải sơ đồ. Con tìm hướng đối diện với phía bắc ở trên nhé.', 'East is on the right of the map. Find the direction opposite north at the top.'),
          opt('Phía nam', 'South', 'Phía dưới sơ đồ là phía nam.', 'The bottom of the map is south.', true),
          opt('Phía tây', 'West', 'Phía tây ở bên trái sơ đồ. Con tìm hướng đối diện với phía bắc ở trên nhé.', 'West is on the left of the map. Find the direction opposite north at the top.')
        ], q('Phía nam đối diện phía bắc, nên trên sơ đồ phía nam ở dưới.', 'South is opposite north, so on a map south is at the bottom.'), picParkMap),
        question('p-cloudy', 'what-if', q('Nếu mây che kín Mặt Trời buổi sáng, con dùng đồ vật nào để tìm phương bắc?', 'If clouds hide the morning Sun, which tool can you use to find north?'), [
          opt('Đồng hồ đeo tay', 'A wristwatch', 'Đồng hồ chỉ cho biết giờ. Con tìm đồ vật có kim chỉ phương hướng nhé.', 'A watch only tells the time. Look for a tool with a direction needle.'),
          opt('Thước kẻ', 'A ruler', 'Thước kẻ chỉ đo độ dài, không chỉ phương hướng. Con chọn dụng cụ chỉ hướng nhé.', 'A ruler only measures length, not direction. Choose a direction tool.'),
          opt('Chiếc la bàn', 'A compass', 'Đầu kim đỏ la bàn chỉ phía bắc, cả khi trời nhiều mây.', 'The red end of a compass points north, even on cloudy days.', true)
        ], q('La bàn rất có ích khi trời nhiều mây hoặc trong rừng không thấy Mặt Trời.', 'A compass is very useful on cloudy days or in a forest where the Sun is hidden.'), picClouds)
      ] },
      apply: {
        intro: q('Con dùng Mặt Trời và sơ đồ để tìm phương ngoài đời thật.', 'Use the Sun and maps to find directions in real life.'),
        questions: [
          question('a-face-sunrise', 'real-world', q('Sáng sớm, con đứng ngoài sân và thấy Mặt Trời mọc thẳng trước mặt. Con đang nhìn về phương nào?', 'Early in the morning you see the Sun rising straight ahead. Which direction are you facing?'), [
            opt('Phương bắc', 'North', 'Trước mặt con là nơi Mặt Trời mọc, không phải phương bắc. Con nhớ lại phương đó nhé.', 'The Sun rises in front of you, not in the north. Recall that direction.'),
            opt('Phương đông', 'East', 'Mặt Trời mọc ở phương đông, con đang nhìn về phía đó.', 'The Sun rises in the east, and you are facing it.', true),
            opt('Phương tây', 'West', 'Phương tây là nơi Mặt Trời lặn buổi chiều. Con nhớ lại nơi Mặt Trời mọc nhé.', 'West is where the Sun sets in the afternoon. Recall where it rises.')
          ], q('Mặt Trời mọc ở phương đông, nên nhìn về phía Mặt Trời mọc là nhìn về phương đông.', 'The Sun rises in the east, so facing the sunrise means facing east.'), picFaceSunrise),
          question('a-playground', 'real-world', q('Sơ đồ công viên có mũi tên bắc chỉ lên trên. Khu vui chơi ở bên trái. Khu vui chơi ở phía nào?', 'A park map has the north arrow pointing up. The playground is on the left. Which direction is it?'), [
            opt('Phía đông', 'East', 'Bên phải mới là phía đông. Khu vui chơi ở bên trái, con xem lại hướng nhé.', 'East is on the right. The playground is on the left, so check again.'),
            opt('Phía nam', 'South', 'Phía nam ở dưới sơ đồ. Con xem hướng ở bên trái sơ đồ nhé.', 'South is at the bottom of the map. Check the direction on the left.'),
            opt('Phía tây', 'West', 'Bắc ở trên thì bên trái là phía tây.', 'With north at the top, the left is west.', true)
          ], q('Sơ đồ có phía bắc ở trên thì bên trái là phía tây.', 'On a map with north at the top, the left side is west.'), picPlayground),
          question('a-sunset-left', 'real-world', q('Chiều muộn con đi dạo, thấy Mặt Trời lặn ngay bên tay trái. Phía trước mặt con là phía nào?', 'Late in the afternoon the Sun sets right at your left hand. Which direction is ahead of you?'), [
            opt('Phía nam', 'South', 'Tay trái chỉ tây thì tay phải chỉ đông. Con xem lại hướng trước mặt nhé.', 'If west is on your left, east is on your right. Check what is ahead.'),
            opt('Phía bắc', 'North', 'Tay trái là tây, tay phải là đông, trước mặt là bắc.', 'Left hand west, right hand east, so ahead is north.', true),
            opt('Phía đông', 'East', 'Bên tay phải mới là phía đông. Con xem lại hướng trước mặt nhé.', 'East is to your right. Check the direction straight ahead again.')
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
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-directions", {
 "optionPics": {
  "p-four": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"66\" x2=\"100\" y2=\"52\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"100,44 103.6,52 96.4,52\" fill=\"#dc2626\"/><line x1=\"100\" y1=\"74\" x2=\"100\" y2=\"88\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"100,96 96.4,88 103.6,88\" fill=\"#2563eb\"/><line x1=\"94\" y1=\"70\" x2=\"76\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"68,70 76,66.4 76,73.6\" fill=\"#2563eb\"/><line x1=\"106\" y1=\"70\" x2=\"124\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"132,70 124,73.6 124,66.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"22\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Bắc</text><text class=\"en\" x=\"100\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">North</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nam</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">South</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"36\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tây</text><text class=\"en\" x=\"36\" y=\"85\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">West</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"164\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đông</text><text class=\"en\" x=\"164\" y=\"85\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">East</text></g></svg>",
    "alt": {
     "vi": "Hoa phương hướng bốn mũi tên ghi rõ Bắc, Nam, Đông, Tây.",
     "en": "Compass rose with four arrows labelled North, South, East, West."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"66\" x2=\"100\" y2=\"52\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"100,44 103.6,52 96.4,52\" fill=\"#475569\"/><line x1=\"100\" y1=\"74\" x2=\"100\" y2=\"88\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"100,96 96.4,88 103.6,88\" fill=\"#475569\"/><line x1=\"94\" y1=\"70\" x2=\"76\" y2=\"70\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"68,70 76,66.4 76,73.6\" fill=\"#475569\"/><line x1=\"106\" y1=\"70\" x2=\"124\" y2=\"70\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"132,70 124,73.6 124,66.4\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"22\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trên</text><text class=\"en\" x=\"100\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Up</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Dưới</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Down</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"36\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trái</text><text class=\"en\" x=\"36\" y=\"85\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Left</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"164\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Phải</text><text class=\"en\" x=\"164\" y=\"85\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Right</text></g></svg>",
    "alt": {
     "vi": "Bốn mũi tên chỉ hướng ghi Trên, Dưới, Trái, Phải.",
     "en": "Four arrows labelled Up, Down, Left, Right."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"82\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"53\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sáng</text><text class=\"en\" x=\"53\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Morning</text></g><rect x=\"106\" y=\"16\" width=\"82\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"147\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trưa</text><text class=\"en\" x=\"147\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Noon</text></g><rect x=\"12\" y=\"76\" width=\"82\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"53\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chiều</text><text class=\"en\" x=\"53\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Afternoon</text></g><rect x=\"106\" y=\"76\" width=\"82\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"147\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tối</text><text class=\"en\" x=\"147\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Evening</text></g></svg>",
    "alt": {
     "vi": "Bốn thẻ thời gian ghi Sáng, Trưa, Chiều, Tối.",
     "en": "Four time cards labelled Morning, Noon, Afternoon, Evening."
    }
   }
  ]
 },
 "cards": {
  "four": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"46\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"200\" y1=\"102\" x2=\"200\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"200,56 203.6,64 196.4,64\" fill=\"#dc2626\"/><line x1=\"200\" y1=\"118\" x2=\"200\" y2=\"156\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"200,164 196.4,156 203.6,156\" fill=\"#2563eb\"/><line x1=\"192\" y1=\"110\" x2=\"154\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"146,110 154,106.4 154,113.6\" fill=\"#2563eb\"/><line x1=\"208\" y1=\"110\" x2=\"246\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"254,110 246,113.6 246,106.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bắc</text><text class=\"en\" x=\"200\" y=\"47\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">North</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nam</text><text class=\"en\" x=\"200\" y=\"213\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">South</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"84\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tây</text><text class=\"en\" x=\"84\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">West</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đông</text><text class=\"en\" x=\"316\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">East</text></g></svg>",
   "alt": {
    "vi": "Hoa phương hướng bốn cánh ghi đầy đủ Bắc ở trên, Nam ở dưới, Đông bên phải, Tây bên trái.",
    "en": "Compass rose clearly labelled North at top, South at bottom, East on right, West on left."
   }
  },
  "sunrise": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"128\" width=\"368\" height=\"24\" fill=\"#86efac\" opacity=\"0.6\"/><path d=\"M256,128 A42,42 0 0,1 340,128 Z\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"3\"/><line x1=\"298\" y1=\"78\" x2=\"298\" y2=\"52\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"298,44 301.6,52 294.4,52\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"136\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Mọc: phía Đông</text><text class=\"en\" x=\"136\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rises: East</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời vàng cam nhô lên chân trời bên phải gắn nhãn Mọc phía Đông.",
    "en": "Golden orange Sun rising above the right horizon labelled Rises in East."
   }
  },
  "sunset": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"128\" width=\"368\" height=\"24\" fill=\"#fed7aa\" opacity=\"0.7\"/><path d=\"M60,128 A42,42 0 0,1 144,128 Z\" fill=\"#f97316\" stroke=\"#94a3b8\" stroke-width=\"3\"/><line x1=\"102\" y1=\"46\" x2=\"102\" y2=\"72\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"102,80 98.4,72 105.6,72\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"268\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lặn: phía Tây</text><text class=\"en\" x=\"268\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sets: West</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời chiều cam đỏ lặn xuống chân trời bên trái gắn nhãn Lặn phía Tây.",
    "en": "Reddish-orange Sun setting on the left horizon labelled Sets in West."
   }
  },
  "compass": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"112\" r=\"54\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"200,66 209,112 191,112\" fill=\"#ef4444\"/><polygon points=\"200,158 209,112 191,112\" fill=\"#3b82f6\"/><circle cx=\"200\" cy=\"112\" r=\"5\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Bắc</text><text class=\"en\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">North</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Nam (S)</text><text class=\"en\" x=\"200\" y=\"211\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">South</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"111\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đông (E)</text><text class=\"en\" x=\"330\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">East</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"70\" y=\"111\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tây (W)</text><text class=\"en\" x=\"70\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">West</text></g></svg>",
   "alt": {
    "vi": "Chiếc la bàn tròn có kim màu đỏ chỉ thẳng lên chữ Bắc, dưới ghi Kim đỏ luôn chỉ Bắc.",
    "en": "Round compass with red needle pointing straight up to North, labelled Red needle points North."
   }
  },
  "map": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"58\" width=\"172\" height=\"102\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><rect x=\"144\" y=\"78\" width=\"112\" height=\"42\" rx=\"6\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"26\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bắc</text><text class=\"en\" x=\"200\" y=\"47\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">North</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nam</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">South</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"58\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tây</text><text class=\"en\" x=\"58\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">West</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đông</text><text class=\"en\" x=\"342\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">East</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ sân trường đơn giản với bốn cạnh ghi đầy đủ Bắc trên, Nam dưới, Đông phải, Tây trái.",
    "en": "Simple schoolyard map with four edges labelled North top, South bottom, East right, West left."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-dir-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Khi con đứng quay mặt về phía Bắc, xếp mỗi vị trí quanh con vào đúng phương.",
     "en": "When facing North, sort each position around you into the right direction."
    },
    "explain": {
     "vi": "Khi quay mặt về phía Bắc thì sau lưng là Nam, tay phải là Đông, tay trái là Tây.",
     "en": "Facing North puts South behind you, East on your right, and West on your left."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Bắc",
       "en": "North"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Nam",
       "en": "South"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Đông",
       "en": "East"
      }
     },
     {
      "id": "b4",
      "label": {
       "vi": "Tây",
       "en": "West"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Trước mặt con",
       "en": "In front of you"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"42\" x2=\"100\" y2=\"16\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"100,8 93,20 107,20\" fill=\"#1e293b\"/><circle cx=\"100\" cy=\"56\" r=\"14\" fill=\"#1e293b\"/><rect x=\"84\" y=\"72\" width=\"32\" height=\"28\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trước mặt con</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">In front of you</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ nhìn thẳng lên mũi tên phía trước.",
       "en": "A child looking straight ahead along a forward arrow."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Con đang quay mặt về phía Bắc nên trước mặt con là phía Bắc.",
       "en": "You are facing North, so North is right in front of you."
      }
     },
     {
      "text": {
       "vi": "Sau lưng con",
       "en": "Behind your back"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"34\" r=\"14\" fill=\"#1e293b\"/><rect x=\"84\" y=\"50\" width=\"32\" height=\"26\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"78\" x2=\"100\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"100,106 93,94 107,94\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sau lưng con</text><text class=\"en en-swap\" x=\"100\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Behind your back</text></g></svg>",
      "alt": {
       "vi": "Mũi tên chỉ về phía sau lưng bạn nhỏ.",
       "en": "An arrow pointing behind a child."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Đối diện phía Bắc trước mặt là phía Nam ở ngay sau lưng con.",
       "en": "Opposite North in front is South directly behind your back."
      }
     },
     {
      "text": {
       "vi": "Bên tay phải",
       "en": "To your right"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"84\" cy=\"46\" r=\"14\" fill=\"#1e293b\"/><rect x=\"68\" y=\"62\" width=\"32\" height=\"34\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"72\" x2=\"144\" y2=\"72\" stroke=\"#60a5fa\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"146\" y1=\"72\" x2=\"168\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"176,72 164,66 164,78\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Bên tay phải</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">To your right</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ giơ tay phải sang ngang.",
       "en": "A child pointing right with their right hand."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Khi mặt nhìn phía Bắc, tay phải con luôn chỉ về phía Đông.",
       "en": "When facing North, your right hand always points East."
      }
     },
     {
      "text": {
       "vi": "Bên tay trái",
       "en": "To your left"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"116\" cy=\"46\" r=\"14\" fill=\"#1e293b\"/><rect x=\"100\" y=\"62\" width=\"32\" height=\"34\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"72\" x2=\"56\" y2=\"72\" stroke=\"#60a5fa\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"72\" x2=\"32\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"24,72 36,66 36,78\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Bên tay trái</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">To your left</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ giơ tay trái sang ngang.",
       "en": "A child pointing left with their left hand."
      },
      "bucket": "b4",
      "feedback": {
       "vi": "Khi mặt nhìn phía Bắc, tay trái con luôn chỉ về phía Tây.",
       "en": "When facing North, your left hand always points West."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-sun-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn bước dùng la bàn tìm phương Đông ngoài sân theo đúng thứ tự.",
     "en": "Order the four steps to use a compass to find East outdoors."
    },
    "explain": {
     "vi": "Giữ la bàn phẳng, đợi kim đỏ chỉ Bắc, quay mặt về Bắc rồi nhìn sang tay phải sẽ thấy phía Đông.",
     "en": "Hold flat, let the red needle point North, face North, and your right hand points East."
    },
    "items": [
     {
      "text": {
       "vi": "Đặt la bàn phẳng",
       "en": "Hold compass flat"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"64\" width=\"112\" height=\"16\" rx=\"8\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"1.8\"/><circle cx=\"100\" cy=\"48\" r=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"100,28 105,48 95,48\" fill=\"#dc2626\"/><polygon points=\"100,68 105,48 95,48\" fill=\"#94a3b8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đặt la bàn phẳng</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Hold compass flat</text></g></svg>",
      "alt": {
       "vi": "Bàn tay giữ la bàn nằm ngang phẳng.",
       "en": "A hand holding a compass flat and level."
      }
     },
     {
      "text": {
       "vi": "Chờ kim đứng yên",
       "en": "Wait for needle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"54\" r=\"34\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"100,24 107,54 93,54\" fill=\"#dc2626\"/><polygon points=\"100,84 107,54 93,54\" fill=\"#94a3b8\"/><circle cx=\"100\" cy=\"54\" r=\"4\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chờ kim đứng yên</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Wait for needle</text></g></svg>",
      "alt": {
       "vi": "Kim đỏ la bàn đứng yên chỉ hướng.",
       "en": "A compass red needle resting steadily pointing North."
      }
     },
     {
      "text": {
       "vi": "Xoay mặt về Bắc",
       "en": "Face toward North"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"42\" x2=\"100\" y2=\"18\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"100,10 93,22 107,22\" fill=\"#dc2626\"/><circle cx=\"100\" cy=\"56\" r=\"14\" fill=\"#1e293b\"/><rect x=\"84\" y=\"72\" width=\"32\" height=\"28\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Xoay mặt về Bắc</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Face North</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ quay người theo mũi tên đỏ phía Bắc.",
       "en": "A child turning to face the red arrow toward North."
      }
     },
     {
      "text": {
       "vi": "Tay phải là Đông",
       "en": "Right hand is East"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"86\" cy=\"48\" r=\"14\" fill=\"#1e293b\"/><rect x=\"70\" y=\"64\" width=\"32\" height=\"34\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"102\" y1=\"74\" x2=\"146\" y2=\"74\" stroke=\"#60a5fa\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"146\" y1=\"74\" x2=\"170\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><polygon points=\"178,74 166,68 166,80\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tay phải là Đông</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Right hand is East</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ giơ tay phải chỉ về phía Đông.",
       "en": "A child stretching their right hand toward East."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu tiên phải giữ la bàn nằm ngang phẳng để kim quay tự do.",
     "en": "First hold the compass flat so the needle can spin freely."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Sáng đi học, nắng Mặt Trời chiếu thẳng mặt An. Sau lưng An là phía nào? Bên tay trái là phía nào?",
   "en": "Walking to school in the morning, the sunrise shines right on An's face. Which direction is behind An? Which is on An's left?"
  },
  "points": [
   {
    "vi": "Mặt Trời mọc ở phía Đông nên An đang nhìn về phía Đông.",
    "en": "The Sun rises in the East, so An is facing East."
   },
   {
    "vi": "Sau lưng An là phía Tây, còn bên tay trái An là phía Bắc.",
    "en": "Behind An is West, and on An's left is North."
   }
  ],
  "model": {
   "vi": "Sáng sớm Mặt Trời mọc ở phía Đông nên An nhìn phía Đông. Sau lưng An là phía Tây. Bên tay trái An là phía Bắc.",
   "en": "The morning Sun rises in the East, so An faces East. West is behind An, and North is on An's left."
  },
  "explain": {
   "vi": "Mặt Trời luôn mọc ở phía Đông và lặn ở phía Tây giúp con xác định được cả bốn phương.",
   "en": "The Sun always rises in the East and sets in the West, helping you find all four directions."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"326\" cy=\"76\" r=\"28\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><circle cx=\"136\" cy=\"76\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"144\" cy=\"73\" r=\"2.5\" fill=\"#1e293b\"/><path d=\"M124,62 Q136,52 148,60 Q130,58 120,76 Z\" fill=\"#1e293b\"/><rect x=\"122\" y=\"96\" width=\"28\" height=\"48\" rx=\"8\" fill=\"#3b82f6\"/><line x1=\"150\" y1=\"108\" x2=\"188\" y2=\"108\" stroke=\"#fde68a\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"104\" x2=\"278\" y2=\"86\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">An nhìn về Mặt Trời mọc</text><text class=\"en\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">An faces the rising Sun</text></g></svg>",
   "alt": {
    "vi": "Bạn An đi về phía Mặt Trời mọc bên phải.",
    "en": "An walking toward sunrise on the right with question marks behind and on the left."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

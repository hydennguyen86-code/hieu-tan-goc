/* [Claude] s3-harmful · Chất và hoạt động có hại cho cơ quan thần kinh (TNXH 3 · Bài 24, Kết nối tri thức).
 * Draft text by Gemini (Gemini sua tieng Viet/tnxh3-hk2/gemini-4-bai.md, "# s3-harmful"), fixed per RA-SOAT-claude.md:
 *  - chain picture 1 shows THREE crossed-out icons (beer mug, cigarette, unknown packet); no needles, no way of using anything;
 *  - the widget has a fourth task "sort all six cards", tap-then-tap on phones;
 *  - practice p-beer-party: English "Both alcohol and beer".
 * NC-NEON-23: questions ask for a new situation instead of repeating the figure, the widget or the hook;
 *  p-sayno-order is the one question that repeats the three safety steps on purpose.
 * Every right option says "Đúng rồi." with the reason; every wrong option keeps its own feedback (the misconception).
 * Pictures: original inline SVG from the widget's drawing kit (KL.widgets['s3-harmful/shield'].draw). No real brands.
 * Prerequisite s3-nervous (Bài 22–23): summary.links explains the link; p-activity is the "connect" question.
 * Không dùng câu sinh (cách A): không có phép tính. Không PhET (cách C). YCCĐ (cách B): chưa gắn kỹ năng (TNXH 3 chưa có bảng).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = KL.widgets['s3-harmful/shield'].draw, g = D.g;
  var INK = '#1e293b', RED = '#b91c1c', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, opts) {
    opts = opts || {};
    // English at least 18, one line (1.1 x the Vietnamese size) lower
    var size = opts.size || 24, a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '" fill="' + (opts.fill || INK) + '" font-weight="800"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + S.esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.1)) + '" font-size="' + Math.max(18, Math.round(size * 0.8)) + '">' + S.esc(en) + '</text></g>';
  }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }

  /* Sơ đồ "nối bài": ba ô chữ nối bằng mũi tên, đọc từ trên xuống. */
  function bridge(rows) {
    var C = [['#2563eb', '#eff6ff'], ['#0f766e', '#f0fdfa'], ['#d97706', '#fffbeb']], out = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 115, c = C[i];
      if (i) out += '<path d="M200,' + (y - 34) + ' L200,' + (y - 6) + ' M193,' + (y - 15) + ' L200,' + (y - 6) + ' L207,' + (y - 15) + '" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      out += '<rect x="14" y="' + y + '" width="372" height="75" rx="12" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>' +
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 32) + '" font-size="22">' + r[0] + '</text>' +
        '<text class="en" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 57) + '" font-size="18">' + r[1] + '</text></g>';
    });
    return '<svg viewBox="0 0 400 333" xmlns="http://www.w3.org/2000/svg" role="img">' + out + '</svg>';
  }
  function cardText(c, text) { return art(c.svg, c.alt, text); }
  function smokeWisps(x, y, len) {
    return '<path d="M' + x + ',' + y + ' q' + len * 0.25 + ',-24 ' + len * 0.5 + ',-8 q' + len * 0.25 + ',16 ' + len * 0.5 + ',-10" stroke="#94a3b8" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + x + ',' + (y + 16) + ' q' + len * 0.3 + ',-18 ' + len * 0.55 + ',-4 q' + len * 0.2 + ',10 ' + len * 0.4 + ',-6" stroke="#cbd5e1" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }
  function tray(x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="30" ry="8" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' + g(x, y, 0.7, D.cigarette()); }
  function table(x1, x2, y) { return '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="14" rx="4" fill="#d6a77a" stroke="#92400e" stroke-width="2.5"/><path d="M' + (x1 + 16) + ',' + (y + 14) + ' v40 M' + (x2 - 16) + ',' + (y + 14) + ' v40" stroke="#92400e" stroke-width="6"/>'; }
  function ask(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ea580c"/><text x="' + x + '" y="' + (y + 10) + '" text-anchor="middle" font-size="28" font-weight="700" fill="#fff">?</text>'; }
  function candy(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-14,0 L-26,-10 L-26,10 Z M14,0 L26,-10 L26,10 Z" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>' +
      '<ellipse rx="15" ry="11" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/></g>';
  }
  function jug(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M24,-20 q18,0 18,18 q0,18 -18,18" fill="none" stroke="#c2410c" stroke-width="5"/>' +
      '<path d="M-24,-40 L22,-40 L26,40 L-26,40 Z" fill="#fff" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-23,-14 L23,-14 L26,40 L-26,40 Z" fill="#fb923c"/><path d="M-24,-40 L22,-40 L26,40 L-26,40 Z" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/></g>';
  }

  /* ---------- pictures ---------- */
  var hookPic = art(S.card(
    table(20, 380, 160) + tray(80, 140) + smokeWisps(110, 112, 170) +
    g(320, 96, 1, D.kid('awake', '#fca5a5')) +
    label(190, 46, 'Khói thuốc', 'Cigarette smoke', { fill: '#475569' })),
  q('Một điếu thuốc lá đang cháy trong gạt tàn ở đầu bàn. Khói bay sang bạn nhỏ ngồi ở đầu bàn bên kia.', 'A burning cigarette sits in an ash tray at one end of the table. Its smoke drifts to a child at the other end.'),
  q('', ''));

  var harmful = art(S.card(
    g(70, 84, 1, D.beer()) + D.noMark(70, 84, 52) +
    g(200, 90, 1, D.cigarette()) + D.noMark(200, 84, 52) +
    g(330, 84, 0.95, D.packet()) + D.noMark(330, 84, 52) +
    label(70, 172, 'Rượu bia', 'Alcohol') + label(200, 172, 'Thuốc lá', 'Tobacco') + label(330, 172, 'Chất lạ', 'Unknown')),
  q('Ba biểu tượng bị gạch chéo đỏ: cốc bia, điếu thuốc lá và một gói chất lạ có dấu hỏi.', 'Three icons crossed out in red: a beer mug, a cigarette and an unknown packet with a question mark.'),
  q('Rượu, bia, khói thuốc lá và ma tuý đều có hại cho thần kinh.', 'Alcohol, tobacco smoke and drugs all harm the nervous system.'));

  var drinks = art(S.card(
    g(58, 84, 1, D.waterGlass()) + g(134, 84, 1, D.milk()) + D.tick(96, 146) +
    '<path d="M200,24 V196" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="8 8"/>' +
    g(258, 92, 0.85, D.coffee()) + D.noMark(254, 84, 38) +
    g(348, 84, 0.85, D.energyCan()) + D.noMark(348, 84, 38) +
    label(96, 186, 'Nên uống', 'Good to drink', { fill: GREEN }) + label(306, 186, 'Tránh', 'Avoid', { fill: RED }), 230),
  q('Bên trái: cốc nước lọc và hộp sữa có dấu tích xanh. Bên phải: cốc cà phê và lon nước tăng lực bị gạch chéo.', 'Left: a glass of water and a carton of milk with a green tick. Right: a cup of coffee and an energy drink can, crossed out.'),
  q('Cà phê và nước tăng lực không hợp với trẻ em đang lớn.', 'Coffee and energy drinks are not right for growing children.'));

  var lateNight = art(S.card(
    g(110, 104, 1, D.kid('yawn', '#fbbf24')) + g(200, 128, 0.7, D.tablet(true)) +
    g(320, 82, 1, D.clock(11, 0, 36)) + D.moon(360, 30, 13) +
    label(320, 160, '11 giờ đêm', '11 p.m.')),
  q('Bạn nhỏ ngáp ngủ bên chiếc máy tính bảng sáng. Đồng hồ chỉ 11 giờ đêm.', 'A child yawns beside a bright tablet. The clock shows 11 at night.'),
  q('Thức khuya, chơi điện tử lâu và lo sợ kéo dài làm não mệt.', 'Staying up late, long gaming and lasting worry tire the brain.'));

  var sayNo = art(S.card(
    g(110, 104, 1, D.kid('no', '#60a5fa')) +
    '<path d="M196,24 H356 Q370,24 370,38 V92 Q370,106 356,106 H214 L176,124 L200,104 Q196,100 196,92 V38 Q196,24 210,24 Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    label(283, 62, 'Không!', 'No!', { size: 30 }) +
    g(300, 168, 0.6, D.packet()) + D.noMark(300, 168, 32)),
  q('Bạn nhỏ lắc đầu và nói “Không!” với gói chất lạ.', 'A child shakes their head and says “No!” to an unknown packet.'),
  q('Nói “không” thật rõ ràng.', 'Say no clearly.'));

  var walkAway = art(S.card(
    tray(70, 120) + smokeWisps(100, 92, 60) +
    g(260, 96, 1, D.kid('happy', '#60a5fa')) +
    S.arrow(190, 188, 370, 188, GREEN, 7)),
  q('Bạn nhỏ rời xa chỗ có khói thuốc. Mũi tên chỉ hướng đi ra xa.', 'A child moves away from the smoke. The arrow points away.'),
  q('Đi ra xa chỗ đó.', 'Walk away from it.'));

  function family(mood) {
    return S.card(
      '<rect x="30" y="92" width="340" height="62" rx="16" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
      g(90, 98, 1, D.adult('#a78bfa')) + g(310, 98, 1, D.adult('#34d399')) +
      '<rect x="20" y="150" width="360" height="44" rx="14" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>' +
      g(200, 118, 1, D.kid(mood, '#60a5fa')) +
      (mood === 'happy' ? '<path d="M200,56 C188,42 172,54 200,74 C228,54 212,42 200,56 Z" fill="#f43f5e" transform="translate(0 -26)"/>' : ''));
  }
  var talkHappy = art(family('happy'),
    q('Bạn nhỏ ngồi giữa bố và mẹ trên ghế, cả nhà cười vui trò chuyện.', 'A child sits between mum and dad on the sofa, all talking and smiling.'),
    q('Kể ngay với bố mẹ.', 'Tell your parents right away.'));

  var strongTea = art(S.card(
    '<path d="M60,176 H340" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M78,112 Q50,104 44,80" fill="none" stroke="#0f766e" stroke-width="11" stroke-linecap="round"/><path d="M158,102 q34,2 30,30 q-4,22 -34,22" fill="none" stroke="#0f766e" stroke-width="8"/>' +
    '<path d="M80,96 H160 Q178,134 154,172 H86 Q62,134 80,96 Z" fill="#5eead4" stroke="#0f766e" stroke-width="3"/><rect x="88" y="84" width="64" height="13" rx="6" fill="#99f6e4" stroke="#0f766e" stroke-width="3"/><circle cx="120" cy="78" r="7" fill="#0f766e"/>' +
    '<path d="M220,122 H292 L282,172 H230 Z" fill="#fff" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><ellipse cx="256" cy="124" rx="34" ry="8" fill="#7c2d12" stroke="#475569" stroke-width="2.5"/>' +
    '<path d="M290,132 q24,-2 20,14 q-4,14 -24,12" fill="none" stroke="#475569" stroke-width="5"/>' +
    '<path d="M244,106 q-7,-9 0,-17 q7,-9 0,-17 M264,106 q-7,-9 0,-17 q7,-9 0,-17" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    D.moon(340, 46, 18) + ask(350, 116)),
  q('Một ấm trà và một tách trà màu nâu đậm bốc hơi nóng. Bên cạnh có mặt trăng và dấu hỏi.', 'A teapot and a steaming cup of dark brown tea. A moon and a question mark are beside them.'), q('', ''));

  var stranger = art(S.card(
    '<rect x="14" y="40" width="24" height="170" fill="#94a3b8"/><rect x="362" y="40" width="24" height="170" fill="#94a3b8"/><path d="M14,40 Q200,0 386,40" stroke="#64748b" stroke-width="8" fill="none"/>' +
    g(110, 104, 1, D.adult('#9ca3af', false)) + candy(170, 140) +
    g(270, 124, 1, D.kid('awake', '#60a5fa')), 240),
  q('Ở cổng trường, một người lớn đưa cho bạn nhỏ một viên kẹo.', 'At the school gate, an adult holds out a sweet to a child.'), q('', ''));

  var bench = art(S.card(
    '<path d="M0,176 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#bbf7d0"/>' +
    '<rect x="50" y="110" width="190" height="14" rx="4" fill="#a16207"/><rect x="50" y="76" width="190" height="12" rx="4" fill="#a16207"/><rect x="50" y="94" width="190" height="12" rx="4" fill="#a16207"/>' +
    '<path d="M66,124 v52 M224,124 v52" stroke="#78350f" stroke-width="8"/>' +
    '<path d="M320,92 V190" stroke="#64748b" stroke-width="7"/><circle cx="320" cy="64" r="44" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' +
    g(318, 70, 0.7, D.cigarette()) + D.noMark(320, 64, 38)),
  q('Ghế đá trong công viên, bên cạnh có biển cấm hút thuốc lá.', 'A park bench next to a no-smoking sign.'), q('', ''));

  var worry = art(S.card(
    g(130, 110, 1.3, D.kid('sad', '#60a5fa')) +
    '<circle cx="180" cy="74" r="5" fill="#cbd5e1"/><circle cx="198" cy="62" r="8" fill="#cbd5e1"/>' +
    '<ellipse cx="288" cy="66" rx="78" ry="44" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    '<path d="M240,70 q12,-34 28,-4 q10,26 24,-4 q12,-30 24,2 q8,22 20,-2 M250,82 q22,-20 38,2 q14,16 36,-6" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>'),
  q('Một bạn nhỏ buồn, ngồi một mình. Trong bóng nghĩ là những nét rối.', 'A sad child sits alone. The thought bubble is full of tangled lines.'), q('', ''));
  var worryEvening = art(S.card(
    '<rect x="30" y="14" width="86" height="66" rx="5" fill="#1e3a8a" stroke="#78350f" stroke-width="5"/><path d="M73,14 V80 M30,47 H116" stroke="#78350f" stroke-width="4"/>' + D.moon(95, 30, 9) +
    '<rect x="30" y="96" width="340" height="58" rx="16" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/><rect x="20" y="150" width="360" height="44" rx="14" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>' +
    g(200, 118, 1, D.kid('sad', '#60a5fa')) + ask(290, 50)),
  q('Buổi tối, bạn nhỏ buồn ngồi một mình trên ghế dài. Cạnh bạn có dấu hỏi.', 'In the evening, a sad child sits alone on a sofa. A question mark is nearby.'), q('', ''));

  var party = art(S.card(
    table(30, 370, 150) + jug(110, 108) + g(210, 114, 0.95, D.waterGlass()) + g(300, 114, 0.95, D.waterGlass())),
  q('Bàn tiệc gia đình có bình nước cam và hai cốc nước lọc cho trẻ em.', 'A family party table with a jug of orange juice and two glasses of water for the children.'), q('', ''));

  var awake = art(S.card(
    g(150, 128, 1.3, D.bed('awake')) + g(320, 92, 1, D.clock(11, 0, 38)) + D.moon(250, 40, 15)),
  q('Bạn nhỏ nằm trên giường, mắt mở to, nhìn đồng hồ chỉ 11 giờ đêm.', 'A child lies in bed wide awake, looking at a clock showing 11 at night.'), q('', ''));

  var busStop = art(S.card(
    '<path d="M10,187 H390" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/><path d="M38,60 V186" stroke="#475569" stroke-width="6"/>' +
    '<rect x="12" y="20" width="52" height="46" rx="8" fill="#2563eb"/><rect x="21" y="29" width="34" height="23" rx="4" fill="#fff"/><path d="M25,40 H51" stroke="#2563eb" stroke-width="3"/><circle cx="29" cy="54" r="4" fill="#fff"/><circle cx="47" cy="54" r="4" fill="#fff"/>' +
    g(108, 104, 1, D.adult('#9ca3af', false)) + g(160, 136, 0.6, D.cigarette()) + smokeWisps(186, 106, 66) +
    g(284, 124, 1, D.kid('awake', '#60a5fa')) + g(342, 104, 1, D.adult('#f9a8d4', false))),
  q('Ở trạm xe buýt, khói từ điếu thuốc của một người bay sang phía bạn nhỏ và mẹ.', 'At a bus stop, smoke from a person’s cigarette drifts toward a child and Mum.'), q('', ''));
  var body = art(S.card(
    '<path d="M110,220 Q112,132 176,124 H224 Q288,132 290,220 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/><rect x="185" y="98" width="30" height="34" fill="#fef3c7"/>' +
    '<circle cx="200" cy="58" r="48" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' +
    g(200, 50, 1.05, '<path d="M-26,6 C-34,-12 -18,-28 0,-24 C18,-28 34,-12 26,6 C30,18 14,26 0,20 C-14,26 -30,18 -26,6 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/><path d="M0,-22 V18 M-16,-10 Q-8,-2 -14,8 M16,-10 Q8,-2 14,8" fill="none" stroke="#db2777" stroke-width="2" stroke-linecap="round"/>') +
    '<path d="M200,112 V146 M200,146 L180,160 M200,146 L220,160" fill="none" stroke="#be123c" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M186,146 Q150,142 146,206 Q168,216 188,200 Z M214,146 Q250,142 254,206 Q232,216 212,200 Z" fill="#fda4af" stroke="#be123c" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M158,186 q8,-12 16,-3 M226,186 q8,-12 16,-3" stroke="#64748b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M262,48 H306" stroke="#64748b" stroke-width="3"/><path d="M262,178 H306" stroke="#64748b" stroke-width="3"/>' +
    label(342, 52, 'Não?', 'Brain?', { size: 24 }) + label(342, 182, 'Phổi', 'Lungs', { size: 24 })),
  q('Hình cơ thể người có não ở đầu và hai lá phổi ở ngực. Trong phổi có khói xám. Cạnh não có dấu hỏi.', 'A human body with the brain in the head and two lungs in the chest. There is grey smoke in the lungs and a question mark by the brain.'), q('', ''));

  var timer = art(S.card(
    g(100, 104, 1, D.tablet(false)) + g(215, 104, 1, D.clock(0, 15, 40)) +
    '<rect x="282" y="86" width="96" height="62" rx="6" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' +
    [['#ef4444', 292], ['#3b82f6', 310], ['#22c55e', 328], ['#a855f7', 346], ['#f97316', 364]].map(function (c) {
      return '<path d="M' + c[1] + ',90 V58 l4,-10 l4,10 V90 Z" fill="' + c[0] + '" stroke="#475569" stroke-width="1.5"/>';
    }).join('')),
  q('Một máy tính bảng, một đồng hồ hẹn giờ và một hộp bút màu.', 'A tablet, a timer clock and a box of crayons.'), q('', ''));

  var summaryFig = {
    svg: S.card(
      '<rect x="80" y="12" width="240" height="76" rx="18" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/>' +
      label(200, 46, 'Tránh hại thần kinh', 'Protect your nerves', { size: 22, fill: '#3730a3' }) +
      '<path d="M24,88 V387" stroke="#a5b4fc" stroke-width="4"/>' +
      [141, 223, 305, 387].map(function (y) { return '<path d="M24,' + y + ' H34" stroke="#a5b4fc" stroke-width="4"/>'; }).join('') +
      g(64, 141, 0.5, D.beer()) + D.noMark(64, 141, 30) +
      label(108, 140, 'Tránh chất có hại', 'Avoid harmful things', { size: 22, anchor: 'start' }) +
      g(64, 223, 0.5, D.energyCan()) + D.noMark(64, 223, 30) +
      label(108, 222, 'Không cà phê, tăng lực', 'No coffee or energy drinks', { size: 22, anchor: 'start' }) +
      g(66, 305, 0.5, D.bed('sleep')) +
      label(108, 304, 'Ngủ sớm, ít màn hình', 'Sleep early, less screen', { size: 22, anchor: 'start' }) +
      g(52, 383, 0.4, D.adult('#a78bfa')) + g(78, 393, 0.4, D.kid('happy', '#60a5fa')) +
      label(108, 386, 'Nói “không”, kể bố mẹ', 'Say no, tell your parents', { size: 22, anchor: 'start' }), 430),
    alt: q('Sơ đồ: ở giữa là “Tránh hại thần kinh”. Bốn ô: tránh chất có hại; không cà phê, nước tăng lực; ngủ sớm, ít màn hình; nói “không” và kể với bố mẹ.',
      'Diagram: in the middle, “Protect your nerves”. Four boxes: avoid harmful things; no coffee or energy drinks; sleep early, less screen; say no and tell your parents.')
  };

  /* ---------- questions ---------- */
  function right(text, feedback) { return { text: text, feedback: feedback, correct: true }; }
  function wrong(text, feedback) { return { text: text, feedback: feedback, correct: false }; }
  function question(id, kind, prompt, options, explain, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) x.figure = picture(figure);
    return x;
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  KL.registerLesson({
    id: 's3-harmful', version: 4, minutes: 20,
    summary: q('Con xếp thói quen tốt và có hại, rồi học cách nói “không” để bảo vệ thần kinh.', 'Sort good and harmful habits, then learn to say no to protect your nervous system.'),
    terms: [
      Object.assign(q('chất có hại', 'harmful substance'), { note: q('Thứ làm hại cơ thể và cơ quan thần kinh.', 'Something that can hurt the body and nervous system.') }),
      Object.assign(q('khói thuốc lá', 'cigarette smoke'), { note: q('Làn khói từ điếu thuốc, có hại cho cả người hít phải.', 'Smoke from cigarettes that harms anyone who breathes it.') }),
      Object.assign(q('nước tăng lực', 'energy drink'), { note: q('Đồ uống chứa chất kích thích, không phù hợp với trẻ em.', 'A drink that keeps nerves alert and is not for children.') }),
      Object.assign(q('từ chối', 'say no'), { note: q('Nói “không” rõ ràng trước điều không an toàn.', 'Clearly saying no to something unsafe.') })
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16',
        title: { vi: 'Thức khuya, chơi điện tử lâu và cách nói không', en: 'Staying up late, long gaming and how to say no' },
        url: 'https://www.youtube.com/watch?v=GIj_HJbAkfI' },
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Chất có hại cho thần kinh và giấc ngủ lành mạnh', en: 'Things that harm the nerves, and healthy sleep' },
        url: 'https://www.youtube.com/watch?v=KJFzDjamdJI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Việc tốt và thói quen có hại cho bộ não', en: 'Good habits and harmful habits for the brain' },
        url: 'https://www.youtube.com/watch?v=yO0K4tb47cM' },
      search('en', q('Giữ cho não khoẻ mạnh', 'Keeping your brain healthy'), 'healthy habits for your brain for kids')
    ],
    steps: {
      hook: {
        scenario: q('Ở đầu bàn bên kia, có người đang hút thuốc lá. Khói bay sang chỗ con.', 'At the other end of the table, someone is smoking. The smoke drifts toward you.'),
        figure: picture(hookPic),
        prompt: q('Con không hút thuốc. Khói thuốc có hại cho con không?', 'You are not smoking. Does the smoke harm you?'),
        options: [
          { text: q('Có hại, con nên tránh ra xa', 'Yes, it harms you, move away') },
          { text: q('Không sao vì mình không cầm điếu thuốc', 'Fine, since you are not smoking') },
          { text: q('Nín thở vài giây là hết hại', 'Holding your breath briefly stops harm') }
        ],
        answer: 0,
        reveal: q('Có hại. Khói thuốc bay trong không khí, con sẽ hít vào khi thở. Nín thở không đủ đâu, con hãy ra chỗ thoáng khí.', 'Yes. Smoke in the air gets in when you breathe. Holding your breath is not enough: move to fresh air.')
      },
      explore: {
        widget: 's3-harmful/shield',
        intro: q('Chạm một thẻ, rồi chạm giỏ đúng: “Giúp thần kinh khoẻ” hay “Có hại, cần tránh”.', 'Tap a card, then the right basket: “Keeps nerves healthy” or “Harmful, avoid it”.'),
        tasks: [
          { id: 'energy', auto: true, text: q('Xếp thẻ “Uống nước tăng lực” vào đúng giỏ.', 'Put “Energy drink” in the right basket.') },
          { id: 'games', auto: true, text: q('Xếp thẻ “Chơi điện tử suốt tối” vào đúng giỏ.', 'Put “Video games all evening” in the right basket.') },
          { id: 'sleep-water', auto: true, text: q('Xếp thẻ “Ngủ sớm đủ giấc” và “Uống nước lọc” vào đúng giỏ.', 'Put “Sleep early” and “Drink plain water” in the right basket.') },
          { id: 'all', auto: true, text: q('Xếp hết 6 thẻ vào hai giỏ.', 'Sort all 6 cards into the two baskets.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Điều gì có hại cho thần kinh?', 'What harms the nerves?'), items: [harmful, drinks, lateNight] },
        { type: 'callout', kind: 'myth', text: q('“Trẻ em uống thử một ngụm bia hay nước tăng lực không sao.” Sai. Cơ thể trẻ đang lớn rất nhạy cảm, cần tránh hẳn.', '“A sip of beer or energy drink is harmless for kids.” Wrong. Growing bodies are sensitive and should avoid these drinks completely.') },
        { type: 'check', question: question('c-drink', 'explain',
          q('Tối qua An uống trà đặc nên khó ngủ. Đồ uống nào cũng dễ làm An khó ngủ như thế?', 'Last night An drank strong tea and could not sleep. Which drink could also keep An awake?'), [
            right(q('Cốc cà phê sữa', 'A cup of milk coffee'), q('Có thêm sữa thì vẫn là cà phê. Cà phê và trà đặc đều có chất kích thích, dễ gây khó ngủ.', 'Yes. With milk, it is still coffee. Coffee and strong tea both have stimulants that disturb sleep.')),
            wrong(q('Cốc nước lọc ấm', 'A glass of warm water'), q('Nước lọc không có chất kích thích nên không làm An khó ngủ.', 'Plain water has no stimulants, so it does not keep An awake.')),
            wrong(q('Cốc sữa tươi', 'A glass of fresh milk'), q('Sữa tươi không có chất kích thích. Đây là đồ uống hợp với trẻ em.', 'Fresh milk has no stimulants. It is a good drink for children.'))
          ], q('Trà đặc, cà phê và nước tăng lực đều dễ gây khó ngủ, nên không hợp với trẻ em.', 'Strong tea, coffee and energy drinks can all disturb sleep, so they are not right for children.'), strongTea) },
        { type: 'text', text: q('Tránh xa chất có hại, nói “không” và kể với bố mẹ giúp con an toàn.', 'Staying away from harmful things, saying no and telling your parents keeps you safe.') },
        { type: 'chain', title: q('Khi có người mời, con làm gì?', 'If someone offers, what do you do?'), items: [sayNo, walkAway, talkHappy] },
        { type: 'check', question: question('c-stranger', 'explain',
          q('Một cô mà bố mẹ quen mời con viên kẹo lạ ở cổng trường. Con làm gì?', 'A woman your parents know offers you a strange sweet at the school gate. What do you do?'), [
            right(q('Không nhận, hỏi bố mẹ trước', 'Say no and ask my parents first'), q('Người quen cũng vậy: đồ lạ thì con hỏi bố mẹ đã.', 'Yes. Even with people you know, ask your parents about strange things.')),
            wrong(q('Nhận ăn, vì cô là người quen', 'Eat it, because we know her'), q('Quen cô không có nghĩa là con biết trong kẹo có gì. Con hỏi bố mẹ trước nhé.', 'Knowing her does not tell you what is in the sweet. Ask your parents first.')),
            wrong(q('Nhận, rồi chia cho bạn ăn thử', 'Take it and share it with friends'), q('Con chưa biết kẹo có gì. Chia ra thì bạn con cũng có thể gặp nguy.', 'You do not know what is in it. Sharing it could put your friends at risk too.'))
          ], q('Với đồ lạ, dù ai mời con cũng chưa nhận. Con cảm ơn, rồi kể với bố mẹ.', 'Do not take strange things, whoever offers them. Say thank you, then tell your parents.'), stranger) }
      ] },
      summary: {
        figure: summaryFig,
        keyPoints: [
          cardText(harmful, q('Rượu, bia, khói thuốc, ma tuý có hại.', 'Alcohol, smoke and drugs are harmful.')),
          cardText(drinks, q('Trẻ em tránh cà phê, nước tăng lực.', 'Kids avoid coffee and energy drinks.')),
          cardText(lateNight, q('Không thức khuya và chơi điện tử lâu.', 'Avoid late nights and long gaming.')),
          cardText(talkHappy, q('Biết nói “không” và kể với bố mẹ.', 'Say no and talk with your parents.'))
        ],
        links: [{ lesson: 's3-nervous', note: q('Bài trước con học não và dây thần kinh điều khiển cơ thể. Bài này con học tránh điều có hại để giữ chúng khoẻ.', 'Last lesson: the brain and nerves control the body. This lesson: avoid harmful things to keep them healthy.') }]
      },
      practice: { questions: [
        question('p-group', 'explain', q('Một bạn nói: “Khói thuốc lá chỉ vào phổi thôi, không hại não đâu.” Con nghĩ sao?', 'A friend says: “Tobacco smoke only goes into the lungs, so it cannot harm the brain.” What do you think?'), [
          right(q('Sai, chất độc theo máu lên tới não', 'Wrong, blood takes toxins to the brain'), q('Khói vào phổi, chất độc ngấm vào máu. Máu đi khắp cơ thể, lên cả não.', 'Yes. Smoke enters the lungs and its toxins get into the blood. Blood goes everywhere, even to the brain.')),
          wrong(q('Sai, nhưng chỉ người hút mới hại não', 'Wrong, only the smoker’s brain is harmed'), q('Người ngồi gần cũng hít khói vào phổi, nên cũng bị hại như thế.', 'People nearby breathe the smoke into their lungs too, so it harms them as well.')),
          wrong(q('Đúng, vì hộp sọ che kín cho não', 'Right, the skull shields the brain'), q('Hộp sọ che não khỏi va đập, nhưng máu vẫn đi lên não và mang theo chất độc.', 'The skull protects the brain from knocks, but blood still flows in and carries the toxins.'))
        ], q('Khói thuốc lá hại cả phổi lẫn cơ quan thần kinh, vì máu đưa chất độc đi khắp cơ thể.', 'Tobacco smoke harms both the lungs and the nervous system, because blood carries toxins around the body.'), body),
        question('p-tuan-smoke', 'find-error', q('Ở công viên, một người vừa hút thuốc xong rồi đi, khói vẫn còn. Tuấn nói: “Ngồi ghế đó được rồi.” Đúng không?', 'In the park, a smoker has just left, but the smoke still hangs around. Tuan says: “We can sit there now.” Is he right?'), [
          right(q('Sai, khói còn đó thì vẫn có hại', 'Wrong, leftover smoke still harms'), q('Người hút đi rồi nhưng khói còn trong không khí. Các bạn nên chọn ghế khác.', 'Yes. The smoker has gone, but the smoke is still in the air. Pick another bench.')),
          wrong(q('Đúng, người hút đi rồi là hết hại', 'Right, the harm left with the smoker'), q('Cái hại nằm ở khói, không phải ở người. Khói còn thì vẫn có hại.', 'The harm is in the smoke, not the person. While smoke remains, it still harms.')),
          wrong(q('Đúng, ở ngoài trời khói không hại', 'Right, smoke is harmless outdoors'), q('Ngoài trời khói bay loãng dần, nhưng ngồi ngay chỗ có khói thì vẫn hít phải.', 'Smoke thins out outdoors, but sitting right in it still means breathing it in.'))
        ], q('Chỗ nào còn khói thuốc thì chỗ đó chưa an toàn, dù không còn ai hút.', 'A place with smoke is not safe yet, even when nobody is smoking there any more.'), bench),
        question('p-worry', 'what-if', q('Nếu con lo sợ kéo dài mà không kể với ai, điều gì có thể xảy ra?', 'If you feel worried for a long time and tell no one, what might happen?'), [
          right(q('Thần kinh mệt, khó ngủ ngon', 'Tired nerves and poor sleep'), q('Lo sợ kéo dài làm thần kinh căng thẳng và khó ngủ.', 'Yes. Lasting worry strains your nerves and spoils sleep.')),
          wrong(q('Nỗi lo sẽ tự biến mất ngay', 'The worry goes away at once'), q('Nỗi lo giấu kín thường không tự mất. Càng để lâu, đầu óc càng căng thẳng.', 'A hidden worry does not usually vanish by itself. The longer it stays, the more it strains you.')),
          wrong(q('Lo lâu giúp nhớ bài nhanh', 'Long worry speeds up memory'), q('Đầu óc đầy nỗi lo thì khó nhớ bài hơn. Vui vẻ, thoải mái mới dễ học.', 'A mind full of worry finds it harder to remember. Feeling calm and happy helps you learn.'))
        ], q('Lo sợ kéo dài làm cơ quan thần kinh mệt và giấc ngủ kém đi.', 'Lasting worry tires the nervous system and makes sleep worse.'), worry),
        question('p-activity', 'connect', q('Hoạt động nào dưới đây có hại cho cơ quan thần kinh?', 'Which activity below is harmful to the nervous system?'), [
          right(q('Học bài tới khuya nhiều đêm liền', 'Studying late many nights in a row'), q('Học là tốt, nhưng thức khuya nhiều đêm thì não không được nghỉ.', 'Yes. Studying is good, but many late nights give the brain no rest.')),
          wrong(q('Chơi nhảy dây cùng bạn buổi chiều', 'Jumping rope with friends after school'), q('Vận động vừa sức giúp con vui vẻ và ngủ ngon hơn.', 'Active play at a healthy pace lifts your mood and helps you sleep well.')),
          wrong(q('Đọc truyện tranh mười lăm phút', 'Reading comics for fifteen minutes'), q('Đọc một lúc ngắn giúp con thư giãn, không làm não mệt.', 'A short read relaxes you and does not tire the brain.'))
        ], q('Việc tốt như học bài cũng cần dừng đúng giờ để não được nghỉ.', 'Even good things like studying must stop on time so that the brain can rest.'),
          { svg: bridge([['Não điều khiển cơ thể', 'The brain runs the body'], ['Não cần được nghỉ', 'The brain needs rest'], ['Việc gì làm não mệt?', 'What tires the brain?']]),
            alt: q('Sơ đồ nối bài: não điều khiển cơ thể, não cần được nghỉ. Việc gì làm não mệt?', 'Link diagram: the brain runs the body and needs rest. What tires the brain?') }),
        question('p-beer-party', 'explain', q('Trong tiệc, một vị khách đưa con cốc bia: “Uống cho mạnh dạn!” Câu trả lời nào vừa lễ phép vừa an toàn?', 'At a party, a guest hands you a beer: “Drink up, be brave!” Which answer is both polite and safe?'), [
          right(q('Cháu cảm ơn, cháu không uống bia ạ', 'No thank you, I do not drink beer'), q('Con vừa lễ phép vừa nói “không” rõ ràng.', 'Yes. You are polite and you say no clearly.')),
          wrong(q('Cháu chỉ nhấp môi một chút thôi ạ', 'I will only take one little sip'), q('Một chút bia cũng không hợp với trẻ em. Dám nói “không” mới là mạnh dạn.', 'Even a little beer is not for children. Daring to say no is the brave thing.')),
          wrong(q('Cháu xin cầm để lát nữa uống ạ', 'I will keep it and drink it later'), q('Cả rượu lẫn bia đều có hại cho thần kinh, nên con đừng cầm cốc bia.', 'Both alcohol and beer harm the nervous system, so do not keep the glass.'))
        ], q('Trẻ em không uống rượu bia. Nếu khách vẫn mời, con ra chỗ bố mẹ và kể lại.', 'Children do not drink alcohol. If the guest keeps offering, go to your parents and tell them.'), party),
        question('p-energy-night', 'what-if', q('Nếu tối nay Bo uống nước tăng lực, 11 giờ đêm Bo vẫn tỉnh như sáo. Sáng mai ở lớp, Bo dễ thế nào?', 'If Bo has an energy drink tonight, he is still wide awake at 11 p.m. How might he feel in class tomorrow?'), [
          right(q('Mệt, khó tập trung nghe giảng', 'Tired and finding it hard to focus'), q('Tỉnh vào lúc đáng ngủ thì não không được nghỉ, sáng ra sẽ mệt.', 'Yes. Awake at bedtime, his brain gets no rest, so he is tired in the morning.')),
          wrong(q('Vẫn tỉnh táo vì tối qua đã uống', 'Still alert from last night\'s drink'), q('Nước tăng lực không thay được giấc ngủ. Thiếu ngủ thì sáng ra vẫn mệt.', 'An energy drink cannot replace sleep. Without enough sleep he will still be tired.')),
          wrong(q('Khoẻ hơn vì não được thức lâu', 'Stronger, as his brain stayed awake'), q('Não khoẻ lại nhờ ngủ, không phải nhờ thức lâu.', 'The brain recovers by sleeping, not by staying awake.'))
        ], q('Nước tăng lực dễ làm trẻ em mất ngủ, hôm sau mệt. Trẻ em không nên uống.', 'Energy drinks can cost children their sleep and leave them tired. Children should not have them.'), awake)
      ] },
      apply: {
        intro: q('Con áp dụng điều vừa học vào cuộc sống hằng ngày.', 'Use what you learned in everyday moments.'),
        questions: [
          question('a-restaurant', 'real-world', q('Con và mẹ chờ xe buýt. Người bên cạnh hút thuốc, khói bay sang. Con rủ mẹ làm gì?', 'You and Mum are waiting for a bus. Someone nearby is smoking and the smoke drifts over. What do you suggest to Mum?'), [
            right(q('Đứng xa ra, chỗ khói không bay tới', 'Move to where the smoke does not reach'), q('Mẹ con vẫn chờ được xe mà không phải hít khói.', 'Yes. You can still wait for the bus without breathing smoke.')),
            wrong(q('Đứng yên tại chỗ cũ kẻo lỡ mất xe', 'Stay there so we do not miss the bus'), q('Mẹ con đứng xa ra một đoạn vẫn nhìn thấy xe tới. Đứng yên thì phải hít khói.', 'From a little farther away you can still see the bus. Staying means breathing smoke.')),
            wrong(q('Quay mặt đi rồi hít thở nhẹ hơn', 'Turn away and breathe more lightly'), q('Quay đi hay thở nhẹ thì khói vẫn vào phổi.', 'Even if you turn away or breathe lightly, smoke still gets into your lungs.'))
          ], q('Con cùng mẹ đứng xa khói thuốc, nhưng vẫn ở trên vỉa hè và đi cạnh mẹ.', 'Move away from the smoke with Mum, but stay on the pavement and close to her.'), busStop),
          question('a-tablet', 'real-world', q('Cuối tuần con được chơi trò chơi trên máy tính bảng. Cách chơi nào hợp lí nhất?', 'On the weekend you may play on a tablet. Which way is healthiest?'), [
            right(q('Chơi đúng giờ rồi ra ngoài chơi', 'Stop on time, then play outside'), q('Hẹn giờ chơi rồi vận động giúp mắt và thần kinh được nghỉ.', 'Yes. A set play time, then moving around, lets your eyes and nerves rest.')),
            wrong(q('Chơi liền từ sáng đến tận trưa', 'Play nonstop from morning to noon'), q('Dù là cuối tuần, nhìn màn hình nhiều giờ liền vẫn làm mỏi mắt và mệt cơ quan thần kinh.', 'Even on weekends, hours of screen time tire your eyes and nervous system.')),
            wrong(q('Tắt đèn tối om rồi trùm chăn chơi', 'Play in the dark under a blanket'), q('Nhìn màn hình trong bóng tối rất hại mắt và làm con khó ngủ. Con hãy chơi nơi đủ sáng và đúng giờ.', 'Using screens in the dark harms your eyes and sleep. Play briefly in good light.'))
          ], q('Giới hạn thời gian dùng màn hình và xen kẽ vận động ngoài trời giúp thần kinh luôn khoẻ.', 'Limiting screen time and mixing in outdoor play keeps your nervous system healthy.'), timer),
          question('a-worry-home', 'real-world', q('Bố mẹ đi công tác xa, con ở nhà với bà. Mấy tối nay con lo chuyện ở lớp, ngủ không yên. Con nên làm gì?', 'Your parents are away for work and you are at home with Grandma. For several nights a worry about school has spoiled your sleep. What should you do?'), [
            right(q('Kể với bà, hoặc nhờ bà gọi bố mẹ', 'Tell Grandma or ask her to call them'), q('Có người lớn tin cậy lắng nghe, con sẽ nhẹ lòng và dễ ngủ hơn.', 'Yes. When a trusted adult listens, you feel lighter and sleep better.')),
            wrong(q('Chờ mấy hôm nữa bố mẹ về mới kể', 'Wait days until my parents are back'), q('Để thêm mấy ngày thì não càng mệt. Con kể sớm nhé.', 'More days of worry tire your brain more. Tell someone soon.')),
            wrong(q('Thức khuya chơi điện tử để quên đi', 'Stay up late gaming to forget about it'), q('Thức khuya chơi điện tử chỉ làm con mệt thêm, không giải quyết được nỗi lo.', 'Late-night gaming only makes you more tired without solving what worries you.'))
          ], q('Khi lo lắng, con kể sớm với người lớn mình tin cậy: ông bà, bố mẹ hoặc thầy cô.', 'When you are worried, soon tell an adult you trust: a grandparent, a parent or a teacher.'), worryEvening)
        ]
      },
      review: { cards: [
        review('substances', q('Kể tên bốn chất có hại cho cơ quan thần kinh.', 'Name four things that harm the nervous system.'), q('Rượu, bia, khói thuốc lá và ma tuý.', 'Alcohol, beer, cigarette smoke and drugs.')),
        review('drinks', q('Trẻ em có nên uống cà phê hay nước tăng lực không?', 'Should kids drink coffee or energy drinks?'), q('Không, hai đồ uống này không hợp với trẻ em.', 'No, they are not right for children.')),
        review('activities', q('Kể tên ba hoạt động có hại cho cơ quan thần kinh.', 'Name three activities that harm the nervous system.'), q('Thức khuya, chơi điện tử quá lâu và lo sợ kéo dài.', 'Late nights, too much gaming and lasting worry.')),
        review('passive-smoke', q('Hít khói thuốc lá của người khác có hại không?', 'Does breathing someone else\'s smoke harm you?'), q('Có hại, cần tránh ra chỗ thoáng khí.', 'Yes. Move to fresh air.')),
        review('say-no', q('Làm gì khi ai đó mời chất lạ hay đồ uống có hại?', 'What should you do if someone offers you harmful things?'), q('Nói “không”, đi xa và báo ngay cho bố mẹ.', 'Say no, walk away and tell your parents.')),
        review('worry', q('Khi có chuyện lo lắng kéo dài, con nên làm gì?', 'What should you do when a worry lasts?'), q('Chia sẻ với bố mẹ hoặc thầy cô để được giúp.', 'Talk with your parents or teachers for help.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-harmful", {
 "cards": {
  "substances": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"66\" width=\"44\" height=\"72\" rx=\"8\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"59\" y=\"38\" width=\"18\" height=\"28\" rx=\"3\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"57\" y=\"32\" width=\"22\" height=\"8\" rx=\"2\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rượu bia</text><text class=\"en\" x=\"68\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Alcohol</text></g><rect x=\"156\" y=\"106\" width=\"84\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"156\" y=\"106\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#f59e0b\"/><path d=\"M230,100 Q224,88 230,76 Q236,64 230,54\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M242,100 Q236,88 242,76 Q248,64 242,54\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thuốc lá</text><text class=\"en\" x=\"198\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Cigarettes</text></g><g transform=\"translate(330 98) scale(1.05)\"><path d=\"M-26,-30 L26,-30 L24,36 L-24,36 Z\" fill=\"#ddd6fe\" stroke=\"#6d28d9\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-26,-20 L26,-20\" stroke=\"#6d28d9\" stroke-width=\"3\"/><text x=\"0\" y=\"24\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" fill=\"#6d28d9\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chất lạ</text><text class=\"en\" x=\"330\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Unknown</text></g></svg>",
   "alt": {
    "vi": "Ba hình: chai rượu bia, điếu thuốc lá đang bốc khói và gói chất lạ có dấu hỏi.",
    "en": "Three pictures: a bottle of alcohol, a smoking cigarette and an unknown packet with a question mark."
   }
  },
  "drinks": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"68\" width=\"56\" height=\"78\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"74,68 102,42 130,68\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">SỮA</text><text class=\"en en-swap\" x=\"102\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">MILK</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Nên uống</text><text class=\"en\" x=\"102\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Healthy drink</text></g><g transform=\"translate(244 102) scale(1.05)\"><path d=\"M-14,-26 q-6,-8 0,-15 q6,-7 0,-14 M2,-26 q-6,-8 0,-15 q6,-7 0,-14\" stroke=\"#94a3b8\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M14,-4 q18,0 18,12 q0,12 -18,12\" fill=\"none\" stroke=\"#57534e\" stroke-width=\"5\"/><rect x=\"-26\" y=\"-18\" width=\"42\" height=\"50\" rx=\"7\" fill=\"#f5f5f4\" stroke=\"#57534e\" stroke-width=\"3\"/><ellipse cx=\"-5\" cy=\"-12\" rx=\"17\" ry=\"4\" fill=\"#78350f\"/></g><g transform=\"translate(338 98) scale(1)\"><rect x=\"-14\" y=\"-42\" width=\"28\" height=\"7\" rx=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"-18\" y=\"-37\" width=\"36\" height=\"76\" rx=\"7\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M4,-24 L-10,4 L0,4 L-4,26 L12,-6 L2,-6 Z\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Tránh dùng</text><text class=\"en\" x=\"290\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Avoid</text></g></svg>",
   "alt": {
    "vi": "Hộp sữa ghi Nên uống. Tách cà phê và lon nước tăng lực ghi Tránh dùng.",
    "en": "A milk carton labelled Healthy drink. A cup of coffee and an energy drink can labelled Avoid."
   }
  },
  "activities": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"98\" cy=\"82\" r=\"42\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M117,50L119,46M130,64L134,62M135,82L139,82M130,101L134,103M117,114L119,118M98,119L98,123M80,114L78,118M66,101L62,103M61,82L57,82M66,64L62,62M79,50L77,46M98,45L98,41\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"98\" y1=\"82\" x2=\"89\" y2=\"66\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"82\" x2=\"98\" y2=\"53\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"98\" cy=\"82\" r=\"4.5\" fill=\"#1e293b\"/><rect x=\"174\" y=\"48\" width=\"82\" height=\"58\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g transform=\"translate(215 77) scale(0.6)\"><path d=\"M-46,-14 Q-46,-26 -32,-26 L32,-26 Q46,-26 46,-14 L52,18 Q54,32 40,30 L26,14 L-26,14 L-40,30 Q-54,32 -52,18 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-30,-14 v18 M-39,-5 h18\" stroke=\"#e2e8f0\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"5\" fill=\"#f87171\"/><circle cx=\"36\" cy=\"0\" r=\"5\" fill=\"#60a5fa\"/></g><circle cx=\"306\" cy=\"84\" r=\"22\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M295,80 q4,4 8,0 M309,80 q4,4 8,0\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"306\" cy=\"94\" rx=\"5\" ry=\"7\" fill=\"#7f1d1d\"/><path d=\"M286.2,120 Q306,104 325.8,120 Z\" fill=\"#7c3aed\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tránh thức khuya, chơi quá lâu</text><text class=\"en\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Avoid late nights and screens</text></g></svg>",
   "alt": {
    "vi": "Đồng hồ chỉ 11 giờ đêm, màn hình trò chơi và bạn nhỏ đang ngáp vì mệt. Chữ ghi: Tránh thức khuya, chơi quá lâu.",
    "en": "A clock at 11 at night, a game screen and a tired child yawning. The label says: Avoid late nights and screens."
   }
  },
  "passive-smoke": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,98 Q68,66 96,86 Q124,104 146,72\" fill=\"none\" stroke=\"#475569\" stroke-width=\"10\" opacity=\"0.55\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"96\" x2=\"216\" y2=\"96\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"224,96 216,99.6 216,92.4\" fill=\"#16a34a\"/><circle cx=\"262\" cy=\"92\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"255.6\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"268.4\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M257,97 Q262,102 267,97\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M244,126 Q262,110 280,126 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><g transform=\"translate(334,94) scale(1)\"><rect x=\"-6\" y=\"4\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"-12\" r=\"22\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tránh xa khói thuốc</text><text class=\"en\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stay away from smoke</text></g></svg>",
   "alt": {
    "vi": "Làn khói thuốc bay tới và bạn nhỏ bước ra chỗ cây xanh thoáng khí ghi Tránh xa khói thuốc.",
    "en": "Cigarette smoke drifting as a child walks away toward green trees labelled Stay away from smoke."
   }
  },
  "say-no": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"96\" cy=\"96\" r=\"15\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"91\" cy=\"94\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"101\" cy=\"94\" r=\"2\" fill=\"#1e293b\"/><path d=\"M92,101 Q96,104 100,101\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"82\" y=\"112\" width=\"28\" height=\"34\" rx=\"8\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"90\" y1=\"146\" x2=\"90\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><line x1=\"102\" y1=\"146\" x2=\"102\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"142\" y=\"40\" width=\"112\" height=\"66\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Không!</text><text class=\"en\" x=\"198\" y=\"91\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">No!</text></g><line x1=\"262\" y1=\"98\" x2=\"294\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"302,98 292,93 292,103\" fill=\"#64748b\"/><circle cx=\"336\" cy=\"54\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"329\" cy=\"52\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"343\" cy=\"52\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M331,60 Q336,64 341,60\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"314\" y=\"76\" width=\"44\" height=\"54\" rx=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"326\" y1=\"130\" x2=\"326\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"4.5\"/><line x1=\"346\" y1=\"130\" x2=\"346\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"4.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nói Không và báo người lớn</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Say No and tell adults</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ giơ tay dứt khoát nói Không và bước về phía bố mẹ bên cạnh.",
    "en": "A child firmly raising a hand saying No and walking toward parents."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-safe-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi món đồ uống hoặc thói quen vào đúng nhóm: an toàn hay có hại cho thần kinh.",
     "en": "Sort each drink or habit into safe or harmful for your nervous system."
    },
    "explain": {
     "vi": "Nước trái cây và vận động thì tốt. Thức khuya và rượu thì có hại, dù rượu có vị ngọt.",
     "en": "Fruit drinks and exercise are fine. Late nights and alcohol are harmful, even when the alcohol tastes sweet."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "An toàn",
       "en": "Safe"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Có hại",
       "en": "Harmful"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Nước dừa, nước cam",
       "en": "Coconut water, orange juice"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M66,28 L84,10\" stroke=\"#ef4444\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"58\" cy=\"78\" r=\"42\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"3\"/><ellipse cx=\"58\" cy=\"44\" rx=\"24\" ry=\"9\" fill=\"#fff\" stroke=\"#15803d\" stroke-width=\"3\"/><path d=\"M60,44 L70,24\" stroke=\"#ef4444\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M36,70 Q30,90 44,106\" fill=\"none\" stroke=\"#bbf7d0\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M123,60 L128,118 H168 L173,60 Z\" fill=\"#fb923c\"/><path d=\"M120,40 L128,118 H168 L176,40 Z\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"174\" cy=\"40\" r=\"17\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><path d=\"M174,26 V54 M160,40 H188 M164,30 L184,50 M184,30 L164,50\" stroke=\"#ea580c\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Một quả dừa có ống hút và một cốc nước cam.",
       "en": "A coconut with a straw and a glass of orange juice."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Nước dừa và nước cam là nước trái cây, không có rượu hay chất kích thích.",
       "en": "Coconut water and orange juice come from fruit. They have no alcohol or stimulants."
      }
     },
     {
      "text": {
       "vi": "Rượu trái cây ngọt",
       "en": "Sweet fruit wine"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M54,14 H74 V42 Q88,50 88,66 V122 H40 V66 Q40,50 54,42 Z\" fill=\"#a21caf\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"52\" y=\"10\" width=\"24\" height=\"12\" rx=\"3\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"40\" y=\"70\" width=\"48\" height=\"38\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><g fill=\"#7c3aed\"><circle cx=\"56\" cy=\"82\" r=\"5\"/><circle cx=\"66\" cy=\"82\" r=\"5\"/><circle cx=\"76\" cy=\"82\" r=\"5\"/><circle cx=\"61\" cy=\"91\" r=\"5\"/><circle cx=\"71\" cy=\"91\" r=\"5\"/><circle cx=\"66\" cy=\"100\" r=\"5\"/></g><path d=\"M121,66 Q124,86 143,86 Q162,86 165,66 Z\" fill=\"#c026d3\"/><path d=\"M118,40 Q116,87 143,87 Q170,87 168,40 Z\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M143,87 V120 M126,121 H160\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Một chai có nhãn hình chùm nho và một ly chân cao đựng nước màu tím.",
       "en": "A bottle with grapes on its label and a stemmed glass of purple drink."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ngọt và thơm nhưng vẫn là rượu, có hại cho thần kinh.",
       "en": "It is sweet and fruity, but it is still alcohol and harms the nerves."
      }
     },
     {
      "text": {
       "vi": "Xem phim tới khuya",
       "en": "Films until late night"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M38,116 H86\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M62,98 V114\" stroke=\"#1e293b\" stroke-width=\"7\"/><rect x=\"12\" y=\"34\" width=\"100\" height=\"66\" rx=\"7\" fill=\"#1e293b\"/><rect x=\"19\" y=\"41\" width=\"86\" height=\"52\" rx=\"3\" fill=\"#bae6fd\"/><path d=\"M52,52 L78,67 L52,82 Z\" fill=\"#f97316\"/><g transform=\"translate(154 86) scale(1)\"><g class=\"clock\" data-time=\"11:00\"><circle r=\"32\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M0,-27.52 L0,-31.36 M13.76,-23.83 L15.68,-27.16 M23.83,-13.76 L27.16,-15.68 M27.52,0 L31.36,0 M23.83,13.76 L27.16,15.68 M13.76,23.83 L15.68,27.16 M0,27.52 L0,31.36 M-13.76,23.83 L-15.68,27.16 M-23.83,13.76 L-27.16,15.68 M-27.52,0 L-31.36,0 M-23.83,-13.76 L-27.16,-15.68 M-13.76,-23.83 L-15.68,-27.16 \" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M0,0 L-8,-13.86\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M0,0 L0,-24.96\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle r=\"3\" fill=\"#1e293b\"/></g></g><path d=\"M168,15 A13,13 0 1,0 179.7,33.85 A10.4,10.4 0 1,1 168,15 Z\" fill=\"#fde68a\" stroke=\"#ca8a04\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Ti vi đang chiếu phim. Đồng hồ chỉ 11 giờ, ngoài trời có trăng.",
       "en": "A television is showing a film. The clock says 11 and the moon is out."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Phim hay nhưng thức khuya thì não không được nghỉ. Con hẹn xem tiếp hôm khác.",
       "en": "The film may be fun, but a late night gives the brain no rest. Watch the rest another day."
      }
     },
     {
      "text": {
       "vi": "Đá cầu, đi bộ",
       "en": "Kick shuttlecock, walk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M50,84 L24,26 Q36,22 42,34 Q44,16 54,18 Q62,16 62,34 Q72,22 82,28 Z\" fill=\"#f9a8d4\" stroke=\"#be185d\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M52,82 L42,36 M53,82 L62,36\" stroke=\"#be185d\" stroke-width=\"2.5\"/><ellipse cx=\"52\" cy=\"88\" rx=\"17\" ry=\"6\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"2.5\"/><ellipse cx=\"52\" cy=\"98\" rx=\"17\" ry=\"6\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2.5\"/><path d=\"M104,78 Q118,86 130,76 L150,94 Q178,98 180,114 H104 Z\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M102,117 H182\" stroke=\"#1e293b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M132,88 L141,80 M141,96 L150,88\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Một quả cầu đá có lông màu hồng và một chiếc giày thể thao.",
       "en": "A kicking shuttlecock with pink feathers and a sports shoe."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Vận động vừa sức giúp con vui vẻ và ngủ ngon.",
       "en": "Exercise at a healthy pace keeps you happy and helps you sleep well."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-sayno-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Ở ngoài cổng trường, người lạ mời con đồ uống lạ. Xếp ba bước an toàn theo đúng thứ tự.",
     "en": "Outside the school gate, a stranger offers you an unknown drink. Put the three safety steps in order."
    },
    "explain": {
     "vi": "Ba bước vàng khi gặp chất lạ: nói không, đi xa ngay, và báo cho người lớn tin cậy.",
     "en": "Three golden steps: say no, walk away, and tell a trusted adult right away."
    },
    "items": [
     {
      "text": {
       "vi": "Nói “Không” dứt khoát",
       "en": "Say “No” firmly"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(42 46) scale(0.95)\"><path d=\"M-28,80 Q-28,28 0,28 Q28,28 28,80 Z\" fill=\"#9ca3af\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z\" fill=\"#57534e\"/><circle cx=\"-8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-7,11 L7,11\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><path d=\"M81,64 h10 v9 q7,4 7,11 v20 h-24 v-20 q0,-7 7,-11 Z\" fill=\"#c4b5fd\" stroke=\"#6d28d9\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><g transform=\"translate(146 67) scale(0.92)\"><path d=\"M-22,60 Q-22,22 0,22 Q22,22 22,60 Z\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-4\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z\" fill=\"#3f2a1d\"/><circle cx=\"-8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-7,8 L7,8\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M-34,-16 q-8,12 0,24 M-42,-20 q-10,16 0,32 M34,-16 q8,12 0,24 M42,-20 q10,16 0,32\" stroke=\"#64748b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ lắc đầu khi một người lớn đưa chai nước lạ.",
       "en": "A child shakes their head as an adult holds out an unknown bottle."
      }
     },
     {
      "text": {
       "vi": "Đi ra chỗ đông người",
       "en": "Go where other people are"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(24 60) scale(0.62)\"><path d=\"M-28,80 Q-28,28 0,28 Q28,28 28,80 Z\" fill=\"#9ca3af\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z\" fill=\"#57534e\"/><circle cx=\"-8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-7,11 L7,11\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><g transform=\"translate(66 74) scale(0.62)\"><path d=\"M-22,60 Q-22,22 0,22 Q22,22 22,60 Z\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-4\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z\" fill=\"#3f2a1d\"/><circle cx=\"-8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,5 Q0,14 9,5\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g><path d=\"M88,92 H112 M104,84 L113,92 L104,100\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(136 60) scale(0.62)\"><path d=\"M-28,80 Q-28,28 0,28 Q28,28 28,80 Z\" fill=\"#f9a8d4\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z\" fill=\"#57534e\"/><circle cx=\"-8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,9 Q0,17 9,9\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(176 60) scale(0.62)\"><path d=\"M-28,80 Q-28,28 0,28 Q28,28 28,80 Z\" fill=\"#34d399\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z\" fill=\"#57534e\"/><circle cx=\"-8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,9 Q0,17 9,9\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g><g transform=\"translate(156 80) scale(0.58)\"><path d=\"M-22,60 Q-22,22 0,22 Q22,22 22,60 Z\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-4\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z\" fill=\"#3f2a1d\"/><circle cx=\"-8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,5 Q0,14 9,5\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ rời một người lớn để đi về phía ba người khác.",
       "en": "A child walks away from one adult toward three other people."
      }
     },
     {
      "text": {
       "vi": "Báo ngay người lớn tin cậy",
       "en": "Tell a trusted adult at once"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(50 67) scale(0.92)\"><path d=\"M-22,60 Q-22,22 0,22 Q22,22 22,60 Z\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-4\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z\" fill=\"#3f2a1d\"/><circle cx=\"-8\" cy=\"-7\" r=\"4\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"-7\" r=\"4\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-8\" cy=\"-7\" r=\"1.8\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-7\" r=\"1.8\" fill=\"#1e293b\"/><path d=\"M-6,9 L6,9\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><path d=\"M82,18 H114 Q122,18 122,26 V42 Q122,50 114,50 H94 L78,60 L82,50 Q74,50 74,42 V26 Q74,18 82,18 Z\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M84,29 H112 M84,39 H104\" stroke=\"#475569\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><g transform=\"translate(154 46) scale(0.95)\"><path d=\"M-28,80 Q-28,28 0,28 Q28,28 28,80 Z\" fill=\"#a78bfa\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-4 Q-26,-28 0,-27 Q26,-28 24,-4 Q20,-18 0,-17 Q-20,-18 -24,-4 Z\" fill=\"#57534e\"/><circle cx=\"-8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-2\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,9 Q0,17 9,9\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ kể chuyện cho một người lớn đang lắng nghe.",
       "en": "A child tells a story to an adult who is listening."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết con nói “Không” thật rõ ràng và không nhận đồ.",
     "en": "First, say “No” clearly and do not take the drink."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Em con nói: “Lon nước tăng lực có hình tia chớp, uống vào sẽ khoẻ như siêu nhân.” Con giải thích cho em thế nào?",
   "en": "Your little brother says: “The energy drink has a lightning bolt, so it will make me as strong as a superhero.” How do you explain it to him?"
  },
  "points": [
   {
    "vi": "Nước tăng lực có chất kích thích, không hợp với trẻ em.",
    "en": "Energy drinks have stimulants and are not right for children."
   },
   {
    "vi": "Khát thì uống nước lọc hoặc sữa.",
    "en": "When thirsty, drink water or milk."
   }
  ],
  "model": {
   "vi": "Tia chớp chỉ là hình vẽ thôi em. Nước tăng lực làm trẻ em hồi hộp, khó ngủ. Em khát thì mình cùng uống nước lọc nhé!",
   "en": "The lightning is just a picture. Energy drinks make children jittery and unable to sleep. If you are thirsty, let us drink water together!"
  },
  "explain": {
   "vi": "Hình trên lon chỉ để trông cho hay. Muốn khoẻ, con cần ăn đủ, ngủ đủ và vận động.",
   "en": "The picture on the can is only there to look exciting. To be strong, eat well, sleep enough and be active."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M50,186 H350\" stroke=\"#92400e\" stroke-width=\"8\" stroke-linecap=\"round\"/><g transform=\"translate(130 114) scale(1.75)\"><rect x=\"-14\" y=\"-42\" width=\"28\" height=\"7\" rx=\"2\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"-18\" y=\"-37\" width=\"36\" height=\"76\" rx=\"7\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M4,-24 L-10,4 L0,4 L-4,26 L12,-6 L2,-6 Z\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><g transform=\"translate(264 110) scale(1.2)\"><path d=\"M-22,60 Q-22,22 0,22 Q22,22 22,60 Z\" fill=\"#fca5a5\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-4\" r=\"24\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"3\"/><path d=\"M-24,-8 Q-24,-30 0,-30 Q24,-30 24,-8 Q14,-20 0,-20 Q-12,-20 -24,-8 Z\" fill=\"#3f2a1d\"/><circle cx=\"-8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"8\" cy=\"-7\" r=\"3\" fill=\"#1e293b\"/><path d=\"M-9,5 Q0,14 9,5\" stroke=\"#1e293b\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></g><circle cx=\"342\" cy=\"48\" r=\"22\" fill=\"#ea580c\"/><text x=\"342\" y=\"58\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Một lon nước tăng lực có hình tia chớp. Em nhỏ đứng cạnh, phía trên có dấu hỏi.",
    "en": "An energy drink can with a lightning bolt. A little child stands beside it, with a question mark above."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-harmful", [
 {
  "at": "steps.why.blocks.4.items.2",
  "img": "child-talking-parents",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ ngồi giữa bố và mẹ trên ghế phòng khách, cả nhà cười vui trò chuyện.",
   "en": "A smiling Vietnamese child sitting between mother and father on a living room sofa, talking happily together."
  }
 },
 {
  "at": "steps.why.blocks.5.c-stranger.figure",
  "img": "stranger-candy-gate",
  "h": 225,
  "alt": {
   "vi": "Trước cổng trường, một người lớn đưa viên kẹo bọc giấy màu mời một bạn nhỏ đeo cặp sách.",
   "en": "Outside a school gate, an adult offers a wrapped sweet to a child with a backpack."
  }
 },
 {
  "at": "steps.practice.questions.p-tuan-smoke.figure",
  "img": "park-bench-prohibition",
  "h": 225,
  "alt": {
   "vi": "Một chiếc ghế đá dưới tán cây xanh trong công viên, bên cạnh có biển ký hiệu cấm màu đỏ.",
   "en": "An empty stone bench under green trees in a park with a red prohibition sign symbol beside it."
  }
 },
 {
  "at": "steps.practice.questions.p-beer-party.figure",
  "img": "family-party-juice-water",
  "h": 225,
  "alt": {
   "vi": "Bàn tiệc gia đình sáng sủa có một bình nước cam tươi và hai cốc nước lọc trong dành cho trẻ em.",
   "en": "A family dining table with a glass pitcher of orange juice and two glasses of drinking water."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

/* [Claude] s3-harmful · Chất và hoạt động có hại cho cơ quan thần kinh (TNXH 3 · Bài 24, Kết nối tri thức).
 * Draft text by Gemini (Gemini sua tieng Viet/tnxh3-hk2/gemini-4-bai.md, "# s3-harmful"), fixed per RA-SOAT-claude.md:
 *  - chain picture 1 shows THREE crossed-out icons (beer mug, cigarette, unknown packet); no needles, no way of using anything;
 *  - the widget has a fourth task "sort all six cards", tap-then-tap on phones;
 *  - practice p-beer-party: English "Both alcohol and beer".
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
    return S.t(x, y, vi, en, { size: opts.size || 24, weight: 800, fill: opts.fill || INK, anchor: opts.anchor });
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
        '<g class="bi-svg"><text class="vi" x="200" text-anchor="middle" fill="' + c[0] + '" font-weight="700" y="' + (y + 34) + '" font-size="22">' + r[0] + '</text>' +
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
    label(70, 172, 'Rượu bia', 'Alcohol') + label(200, 172, 'Thuốc lá', 'Tobacco') + label(330, 172, 'Chất lạ', 'Unknown stuff')),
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

  var drinkCheck = art(S.card(
    g(64, 84, 1, D.waterGlass()) + g(178, 90, 1, D.coffee()) + g(316, 84, 1, D.energyCan()) +
    label(64, 170, 'Nước lọc', 'Water', { size: 22 }) + label(178, 170, 'Cà phê', 'Coffee', { size: 22 }) + label(316, 170, 'Nước tăng lực', 'Energy drink', { size: 22 })),
  q('Ba đồ uống trên bàn: cốc nước lọc, cốc cà phê đen và lon nước tăng lực.', 'Three drinks on the table: plain water, black coffee and a can of energy drink.'), q('', ''));

  var stranger = art(S.card(
    '<rect x="14" y="40" width="24" height="170" fill="#94a3b8"/><rect x="362" y="40" width="24" height="170" fill="#94a3b8"/><path d="M14,40 Q200,0 386,40" stroke="#64748b" stroke-width="8" fill="none"/>' +
    g(110, 104, 1, D.adult('#9ca3af', false)) + candy(170, 140) +
    g(270, 124, 1, D.kid('awake', '#60a5fa')) +
    label(110, 212, 'Người lạ', 'A stranger', { size: 22 }), 240),
  q('Ở cổng trường, một người lạ đưa cho bạn nhỏ một viên kẹo không rõ nguồn gốc.', 'At the school gate, a stranger holds out an unknown sweet to a child.'), q('', ''));

  var bench = art(S.card(
    '<path d="M0,176 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#bbf7d0"/>' +
    '<rect x="50" y="110" width="190" height="14" rx="4" fill="#a16207"/><rect x="50" y="76" width="190" height="12" rx="4" fill="#a16207"/><rect x="50" y="94" width="190" height="12" rx="4" fill="#a16207"/>' +
    '<path d="M66,124 v52 M224,124 v52" stroke="#78350f" stroke-width="8"/>' +
    '<path d="M320,92 V190" stroke="#64748b" stroke-width="7"/><circle cx="320" cy="64" r="44" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' +
    g(318, 70, 0.7, D.cigarette()) + D.noMark(320, 64, 38)),
  q('Ghế đá trong công viên, bên cạnh có biển cấm hút thuốc lá.', 'A park bench next to a no-smoking sign.'), q('', ''));

  var worry = art(family('sad'),
    q('Bạn nhỏ buồn, ngồi giữa bố và mẹ. Bố mẹ mỉm cười lắng nghe.', 'A sad child sits between mum and dad. They smile and listen.'), q('', ''));

  var party = art(S.card(
    table(30, 370, 150) + jug(110, 108) + g(210, 114, 0.95, D.waterGlass()) + g(300, 114, 0.95, D.waterGlass())),
  q('Bàn tiệc gia đình có bình nước cam và hai cốc nước lọc cho trẻ em.', 'A family party table with a jug of orange juice and two glasses of water for the children.'), q('', ''));

  var awake = art(S.card(
    g(150, 128, 1.3, D.bed('awake')) + g(320, 92, 1, D.clock(11, 0, 38)) + D.moon(250, 40, 15)),
  q('Bạn nhỏ nằm trên giường, mắt mở to, nhìn đồng hồ chỉ 11 giờ đêm.', 'A child lies in bed wide awake, looking at a clock showing 11 at night.'), q('', ''));

  var restaurant = art(S.card(
    table(20, 180, 150) + tray(70, 130) + smokeWisps(96, 100, 120) +
    table(220, 380, 150) + g(300, 86, 1, D.kid('awake', '#60a5fa')) +
    '<path d="M240,140 a22,10 0 0,0 44,0 Z" fill="#fff" stroke="#64748b" stroke-width="2.5"/>'),
  q('Hai bàn trong quán ăn. Khói thuốc từ bàn bên trái bay sang bạn nhỏ ở bàn bên phải.', 'Two tables in a restaurant. Smoke from the left table drifts to a child at the right table.'), q('', ''));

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
      label(200, 46, 'Tránh hại thần kinh', 'Protect your nerves', { fill: '#3730a3' }) +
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
    id: 's3-harmful', version: 3, minutes: 20,
    summary: q('Con xếp thói quen tốt và có hại, rồi học cách nói “không” để bảo vệ thần kinh.', 'Sort good and harmful habits, then learn to say no to protect your nervous system.'),
    terms: [
      Object.assign(q('chất có hại', 'harmful substance'), { note: q('Thứ làm hại cơ thể và cơ quan thần kinh.', 'Something that can hurt the body and nervous system.') }),
      Object.assign(q('khói thuốc lá', 'cigarette smoke'), { note: q('Làn khói từ điếu thuốc, có hại cho cả người hít phải.', 'Smoke from cigarettes that harms anyone who breathes it.') }),
      Object.assign(q('nước tăng lực', 'energy drink'), { note: q('Đồ uống chứa chất kích thích, không phù hợp với trẻ em.', 'A drink that keeps nerves alert and is not for children.') }),
      Object.assign(q('từ chối', 'say no'), { note: q('Nói “không” rõ ràng trước điều không an toàn.', 'Clearly saying no to something unsafe.') })
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Chất và hoạt động có hại cho cơ quan thần kinh: video 1', en: 'Things that harm the nervous system: video 1 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=yO0K4tb47cM' },
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Chất và hoạt động có hại cho cơ quan thần kinh: video 2', en: 'Things that harm the nervous system: video 2 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=KJFzDjamdJI' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16',
        title: { vi: 'Chất và hoạt động có hại cho cơ quan thần kinh: video 3', en: 'Things that harm the nervous system: video 3 (in Vietnamese)' },
        url: 'https://www.youtube.com/watch?v=GIj_HJbAkfI' },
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
          q('Đồ uống nào phù hợp nhất cho học sinh lớp 3 sau giờ ra chơi?', 'Which drink is best for a third grader after break time?'), [
            right(q('Nước lọc mát sạch', 'Clean plain water'), q('Nước lọc tốt cho cơ thể và não của con.', 'Yes. Plain water is good for your body and brain.')),
            wrong(q('Cà phê đặc', 'Strong coffee'), q('Cà phê không hợp với trẻ em và dễ làm con khó ngủ. Nước lọc mới tốt cho cơ thể.', 'Coffee does not suit children and can disturb sleep. Plain water is much healthier.')),
            wrong(q('Lon nước tăng lực', 'A can of energy drink'), q('Nước tăng lực không dành cho trẻ em. Con nên uống nước lọc hoặc sữa để giải khát.', 'Energy drinks are not for children. Drink plain water or milk instead.'))
          ], q('Nước lọc, sữa và nước ép trái cây tươi hợp với trẻ em hơn cà phê hay nước tăng lực.', 'Plain water, milk and fresh fruit juice suit children better than coffee or energy drinks.'), drinkCheck) },
        { type: 'text', text: q('Tránh xa chất có hại, nói “không” và kể với bố mẹ giúp con an toàn.', 'Staying away from harmful things, saying no and telling your parents keeps you safe.') },
        { type: 'chain', title: q('Khi có người mời, con làm gì?', 'If someone offers, what do you do?'), items: [sayNo, walkAway, talkHappy] },
        { type: 'check', question: question('c-stranger', 'explain',
          q('Khi có người lạ mời con một viên kẹo lạ không rõ nguồn gốc, con làm gì?', 'When a stranger offers you an unknown sweet, what should you do?'), [
            right(q('Từ chối, đi xa và báo bố mẹ', 'Say no, walk away, tell parents'), q('Nói “không”, rời đi và báo người lớn tin cậy là an toàn nhất.', 'Yes. Saying no, leaving and telling a trusted adult is safest.')),
            wrong(q('Nhận ăn thử cho lịch sự', 'Take and eat it politely'), q('An toàn quan trọng hơn hết. Con có quyền nói “không” với đồ ăn hay chất lạ từ người lạ.', 'Safety comes first. You always have the right to say no to unknown things from strangers.')),
            wrong(q('Cầm về cất trong cặp sách', 'Put it in your schoolbag'), q('Không nên nhận đồ lạ không rõ nguồn gốc. Con hãy từ chối và báo cho người lớn tin cậy.', 'Never accept unknown things. Say no and tell a trusted adult right away.'))
          ], q('Nói “không”, rời khỏi chỗ đó và báo cho bố mẹ hoặc thầy cô giúp con tránh xa chất có hại.', 'Saying no, walking away and telling parents or teachers keeps you safe from harm.'), stranger) }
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
        question('p-group', 'explain', q('Nhóm chất nào dưới đây có hại cho cơ quan thần kinh, cần tránh xa?', 'Which group below harms the nervous system and should be avoided?'), [
          right(q('Rượu, bia, khói thuốc lá, ma tuý', 'Alcohol, cigarette smoke and drugs'), q('Những chất này đều có hại cho thần kinh.', 'Yes. All of these harm the nerves.')),
          wrong(q('Nước lọc, sữa tươi và rau xanh', 'Water, fresh milk and greens'), q('Nước lọc, sữa và rau xanh rất tốt cho cơ thể. Rượu, bia, khói thuốc và ma tuý mới có hại.', 'Water, milk and greens are healthy. Alcohol, tobacco smoke and drugs are harmful.')),
          wrong(q('Trái cây tươi và cơm nóng', 'Fresh fruit and warm rice'), q('Cơm và trái cây nuôi cơ thể khoẻ mạnh, không gây hại cho cơ quan thần kinh.', 'Rice and fruit nourish your body and do not harm your nervous system.'))
        ], q('Rượu, bia, khói thuốc lá và ma tuý đều gây hại cho cơ quan thần kinh và sức khoẻ.', 'Alcohol, tobacco smoke and drugs all harm the nervous system and your health.')),
        question('p-tuan-smoke', 'find-error', q('Tuấn nói: chỉ cần không hút thuốc thì ngồi cạnh người hút thuốc cũng chẳng sao. Đúng không?', 'Tuan says sitting next to a smoker is fine as long as you do not smoke. Right?'), [
          right(q('Sai, hít khói thuốc vẫn có hại', 'Wrong, breathing smoke still harms'), q('Khói thuốc vào người qua hơi thở, nên vẫn có hại.', 'Yes. Smoke gets in when you breathe, so it still harms.')),
          wrong(q('Đúng, chỉ người hút mới bị hại', 'Right, only the smoker is harmed'), q('Khói thuốc bay trong không khí vào cơ thể người ngồi cạnh nên vẫn có hại.', 'Smoke in the air enters the bodies of people nearby and still causes harm.')),
          wrong(q('Đúng, ngồi ngoài trời khói không bay tới', 'Right, outdoor smoke cannot reach you'), q('Gió vẫn có thể thổi khói thuốc vào mặt con. Con nên chủ động đứng ra xa chỗ có khói.', 'Wind can blow smoke right at you. Always move well away from smoky spots.'))
        ], q('Hít phải khói thuốc lá cũng hại sức khoẻ, nên con cần tránh xa nơi có khói thuốc.', 'Breathing other people\'s smoke is harmful, so always move away from smoky places.'), bench),
        question('p-worry', 'what-if', q('Nếu con lo sợ kéo dài mà không kể với ai, điều gì có thể xảy ra?', 'If you feel worried for a long time and tell no one, what might happen?'), [
          right(q('Thần kinh mệt, khó ngủ ngon', 'Your nerves tire and sleep suffers'), q('Lo sợ kéo dài làm thần kinh căng thẳng và khó ngủ.', 'Yes. Lasting worry strains your nerves and spoils sleep.')),
          wrong(q('Nỗi lo tự biến mất ngay lập tức', 'The worry disappears right away'), q('Giữ nỗi lo quá lâu làm đầu óc căng thẳng. Kể với bố mẹ hoặc thầy cô sẽ giúp con nhẹ lòng hơn.', 'Keeping worries inside stresses your mind. Talking to parents or teachers helps you feel better.')),
          wrong(q('Lo sợ lâu giúp nhớ bài nhanh', 'Long worry helps you remember faster'), q('Lo sợ kéo dài làm con khó tập trung. Tinh thần vui vẻ, thoải mái mới giúp học tốt.', 'Lasting worry makes it hard to focus. A calm, happy mind helps you learn best.'))
        ], q('Lo sợ kéo dài có hại cho cơ quan thần kinh. Con hãy chia sẻ với người thân khi có chuyện buồn.', 'Lasting worry harms the nervous system. Share your feelings with your family when you are upset.'), worry),
        question('p-activity', 'connect', q('Hoạt động nào dưới đây có hại cho cơ quan thần kinh?', 'Which activity below is harmful to the nervous system?'), [
          right(q('Chơi điện tử nhiều giờ liền không nghỉ', 'Gaming for hours without a break'), q('Não cần được nghỉ, chơi liền nhiều giờ làm não mệt.', 'Yes. The brain needs rest, and hours of gaming tire it.')),
          wrong(q('Chơi nhảy dây cùng bạn buổi chiều', 'Jumping rope with friends'), q('Vận động vừa sức ngoài trời giúp tinh thần vui vẻ và ngủ ngon hơn.', 'Outdoor play at a healthy pace lifts your mood and helps you sleep well.')),
          wrong(q('Đọc truyện tranh mười lăm phút rồi nghỉ', 'Reading comics for fifteen minutes'), q('Đọc sách vừa phải giúp con thư giãn, không gây hại như chơi điện tử quá lâu.', 'Short reading sessions relax your mind, unlike hours of nonstop video games.'))
        ], q('Chơi điện tử quá lâu và thức khuya khiến mắt mỏi và cơ quan thần kinh căng thẳng.', 'Long gaming sessions and late nights strain your eyes and nervous system.'),
          { svg: bridge([['Não điều khiển cơ thể', 'The brain runs the body'], ['Não cần được nghỉ', 'The brain needs rest'], ['Việc gì làm não mệt?', 'What tires the brain?']]),
            alt: q('Sơ đồ nối bài: não điều khiển cơ thể, não cần được nghỉ. Việc gì làm não mệt?', 'Link diagram: the brain runs the body and needs rest. What tires the brain?') }),
        question('p-beer-party', 'find-error', q('Trong tiệc gia đình, một người định rót chút bia cho bé lớp 3 uống thử. Việc này đúng hay sai?', 'At a family party, someone wants to pour a little beer for a third grader. Right or wrong?'), [
          right(q('Sai, trẻ em không được uống bia', 'Wrong, children must not drink beer'), q('Trẻ em không uống rượu bia.', 'Yes. Children do not drink alcohol.')),
          wrong(q('Đúng, uống một chút cho vui tiệc', 'Right, a little sip is fine'), q('Rượu bia có hại cho cơ quan thần kinh, nhất là với trẻ em đang lớn. Con hãy chọn nước cam hay nước lọc.', 'Alcohol harms the nervous system, especially in growing kids. Choose juice or water instead.')),
          wrong(q('Đúng, bia nhẹ nên trẻ em uống được', 'Right, beer is mild enough for kids'), q('Cả rượu lẫn bia đều có hại cho thần kinh. Trẻ em không nên uống bia.', 'Both alcohol and beer harm the nervous system. Children should never drink beer.'))
        ], q('Trẻ em không uống rượu bia. Con có thể lễ phép nói “cháu xin uống nước lọc ạ”.', 'Children should not drink alcohol. You can politely ask for water or juice instead.'), party),
        question('p-energy-night', 'what-if', q('Nếu tối nay con uống một lon nước tăng lực, giấc ngủ của con có thể ra sao?', 'If you drink a can of energy drink tonight, what might happen to your sleep?'), [
          right(q('Khó ngủ và sáng mai mệt mỏi', 'Hard to sleep and tired tomorrow'), q('Chất kích thích trong nước tăng lực làm thần kinh khó nghỉ.', 'Yes. The stimulants in energy drinks keep your nerves from resting.')),
          wrong(q('Ngủ sâu và khoẻ hơn bình thường', 'Deeper sleep and more energy'), q('Nước tăng lực không hợp với trẻ em, dễ làm con trằn trọc khó ngủ và mệt vào hôm sau.', 'Energy drinks do not suit kids and can make you restless at night and tired the next day.')),
          wrong(q('Không có thay đổi gì cả', 'No change at all'), q('Nước tăng lực có chất kích thích làm thần kinh khó nghỉ ngơi. Trẻ em nên tránh dùng.', 'Energy drinks keep your nervous system alert when it needs rest. Kids should avoid them.'))
        ], q('Cà phê và nước tăng lực không phù hợp với trẻ em vì dễ gây khó ngủ và mệt thần kinh.', 'Coffee and energy drinks do not suit children because they disturb sleep and tire the nerves.'), awake)
      ] },
      apply: {
        intro: q('Con áp dụng điều vừa học vào cuộc sống hằng ngày.', 'Use what you learned in everyday moments.'),
        questions: [
          question('a-restaurant', 'real-world', q('Ở quán ăn, bàn bên cạnh có người hút thuốc, khói bay sang chỗ con. Con nên làm gì?', 'At a restaurant, smoke drifts from the next table toward you. What should you do?'), [
            right(q('Nói bố mẹ đổi sang bàn thoáng hơn', 'Ask your parents to move to fresh air'), q('Ra chỗ thoáng khí là cách bảo vệ con tốt nhất.', 'Yes. Moving to fresh air protects you best.')),
            wrong(q('Ngồi im chịu đựng suốt bữa ăn', 'Sit quietly through the smoke'), q('Hít khói thuốc suốt bữa ăn có hại cho sức khoẻ. Con nói bố mẹ đổi sang chỗ thoáng khí.', 'Breathing smoke during a meal harms your health. Ask your parents to move to a fresher table.')),
            wrong(q('Lấy khăn giấy che mũi rồi ăn tiếp', 'Hold a tissue to your nose and stay'), q('Khăn giấy không lọc sạch được khói thuốc. Tránh ra chỗ không có khói mới an toàn.', 'A tissue cannot block cigarette smoke. Moving away to clean air is much safer.'))
          ], q('Chủ động rời xa nơi có khói thuốc lá giúp bảo vệ cơ quan thần kinh và đường thở của con.', 'Moving away from cigarette smoke protects your nervous system and breathing.'), restaurant),
          question('a-tablet', 'real-world', q('Cuối tuần con được chơi trò chơi trên máy tính bảng. Cách chơi nào hợp lí nhất?', 'On the weekend you may play on a tablet. Which way is healthiest?'), [
            right(q('Chơi ngắn đúng giờ rồi ra ngoài chơi', 'Play briefly, then go play outside'), q('Hẹn giờ chơi rồi vận động giúp mắt và thần kinh được nghỉ.', 'Yes. A set play time, then moving around, lets your eyes and nerves rest.')),
            wrong(q('Chơi liền từ sáng đến tận trưa', 'Play nonstop from morning to noon'), q('Dù là cuối tuần, nhìn màn hình nhiều giờ liền vẫn làm mỏi mắt và mệt cơ quan thần kinh.', 'Even on weekends, hours of screen time tire your eyes and nervous system.')),
            wrong(q('Tắt đèn tối om rồi trùm chăn chơi', 'Play in the dark under a blanket'), q('Nhìn màn hình trong bóng tối rất hại mắt và làm con khó ngủ. Con hãy chơi nơi đủ sáng và đúng giờ.', 'Using screens in the dark harms your eyes and sleep. Play briefly in good light.'))
          ], q('Giới hạn thời gian dùng màn hình và xen kẽ vận động ngoài trời giúp thần kinh luôn khoẻ.', 'Limiting screen time and mixing in outdoor play keeps your nervous system healthy.'), timer),
          question('a-worry-home', 'real-world', q('Hôm nay ở lớp có chuyện làm con rất lo lắng. Về nhà, con nên làm gì?', 'Something at school made you very worried today. What should you do at home?'), [
            right(q('Kể bố mẹ nghe để cùng giải quyết', 'Tell your parents and work it out together'), q('Chia sẻ với bố mẹ giúp con nhẹ lòng, thần kinh bớt căng thẳng.', 'Yes. Sharing with your parents eases your mind and your nerves.')),
            wrong(q('Giấu kín và tự buồn cả tuần', 'Hide it and stay sad all week'), q('Giữ nỗi lo kéo dài làm thần kinh căng thẳng. Kể với bố mẹ giúp con thấy an tâm hơn nhiều.', 'Holding worries alone stresses your mind. Sharing with parents helps you feel safe and calm.')),
            wrong(q('Thức khuya chơi điện tử để quên đi', 'Stay up gaming to forget it'), q('Thức khuya chơi điện tử chỉ làm con mệt thêm, không giải quyết được nỗi lo.', 'Late-night gaming only makes you more tired without solving what worries you.'))
          ], q('Chia sẻ với bố mẹ hoặc thầy cô giúp giải toả lo âu và bảo vệ sức khoẻ tinh thần của con.', 'Sharing with parents or teachers eases worry and protects your mental health.'), talkHappy)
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
 "figures": {
  "p-group": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><g transform=\"translate(132,112) scale(1.55)\"><path d=\"M-26,6 C-34,-12 -18,-28 0,-24 C18,-28 34,-12 26,6 C30,18 14,26 0,20 C-14,26 -30,18 -26,6 Z\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"2.5\"/><path d=\"M0,-22 L0,18 M-16,-10 Q-8,-2 -14,8 M16,-10 Q8,-2 14,8\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><circle cx=\"118\" cy=\"108\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"146\" cy=\"108\" r=\"3.5\" fill=\"#1e293b\"/><path d=\"M120,122 Q132,132 144,122\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.8\"/><polygon points=\"282,42 352,172 212,172\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><circle cx=\"282\" cy=\"132\" r=\"24\" fill=\"#dc2626\"/><text x=\"282\" y=\"141\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bộ não tươi cười cạnh tấm biển cảnh báo cam ghi dấu hỏi nhóm chất gây hại cần tránh.",
    "en": "A smiling brain next to an orange warning sign with a question mark about harmful substances."
   }
  }
 },
 "optionPics": {
  "p-group": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"52\" y=\"26\" width=\"12\" height=\"18\" rx=\"3\" fill=\"#78350f\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M52,44 L44,58 L44,110 Q44,114 48,114 L68,114 Q72,114 72,110 L72,58 L64,44 Z\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"48\" y=\"68\" width=\"20\" height=\"22\" rx=\"2\" fill=\"#fef3c7\"/><rect x=\"92\" y=\"88\" width=\"66\" height=\"14\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"92\" y=\"88\" width=\"18\" height=\"14\" fill=\"#f59e0b\"/><path d=\"M162,84 Q172,66 156,52\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"50\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\"/><line x1=\"64\" y1=\"34\" x2=\"136\" y2=\"106\" stroke=\"#dc2626\" stroke-width=\"5\"/></svg>",
    "alt": {
     "vi": "Chai rượu bia, điếu thuốc có khói và dấu cấm đỏ.",
     "en": "Alcohol bottle, smoking cigarette, and a red prohibition sign."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M18,52 L24,110 L54,110 L60,52 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M20,66 L24,109 L54,109 L58,66 Z\" fill=\"#93c5fd\"/><polygon points=\"72,50 96,30 120,50\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"72\" y=\"50\" width=\"48\" height=\"60\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">SỮA</text><text class=\"en en-swap\" x=\"96\" y=\"86\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">MILK</text></g><path d=\"M156,110 L156,64 M156,96 L142,80 M156,92 L170,76\" stroke=\"#15803d\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"144\" cy=\"68\" rx=\"12\" ry=\"18\" transform=\"rotate(-24 144 68)\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"168\" cy=\"68\" rx=\"12\" ry=\"18\" transform=\"rotate(24 168 68)\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"156\" cy=\"54\" rx=\"11\" ry=\"16\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/></svg>",
    "alt": {
     "vi": "Cốc nước lọc, hộp sữa tươi và bó rau xanh.",
     "en": "A glass of clean water, a milk carton, and fresh green vegetables."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M22,74 L98,74 L88,110 L32,110 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M28,74 Q60,38 92,74 Z\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"146\" cy=\"106\" rx=\"36\" ry=\"10\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"134\" cy=\"84\" r=\"15\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M134,69 Q138,60 144,62\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"2.2\"/><circle cx=\"158\" cy=\"88\" r=\"13\" fill=\"#f59e0b\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></svg>",
    "alt": {
     "vi": "Bát cơm nóng và đĩa trái cây tươi.",
     "en": "A warm bowl of rice and a plate of fresh fruit."
    }
   }
  ]
 },
 "cards": {
  "substances": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"66\" width=\"44\" height=\"72\" rx=\"8\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"59\" y=\"38\" width=\"18\" height=\"28\" rx=\"3\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"57\" y=\"32\" width=\"22\" height=\"8\" rx=\"2\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rượu bia</text><text class=\"en\" x=\"68\" y=\"191\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Alcohol</text></g><rect x=\"156\" y=\"106\" width=\"84\" height=\"16\" rx=\"3\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"156\" y=\"106\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#f59e0b\"/><path d=\"M230,100 Q224,88 230,76 Q236,64 230,54\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M242,100 Q236,88 242,76 Q248,64 242,54\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thuốc lá</text><text class=\"en\" x=\"198\" y=\"191\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Cigarettes</text></g><rect x=\"304\" y=\"58\" width=\"52\" height=\"80\" rx=\"8\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><polygon points=\"334,70 320,100 332,100 324,126 344,92 332,92\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nước</text><text class=\"vi\" x=\"330\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">tăng lực</text><text class=\"en\" x=\"330\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Energy drink</text></g></svg>",
   "alt": {
    "vi": "Ba chất có hại cho thần kinh: chai rượu bia, điếu thuốc lá đang bốc khói và lon nước tăng lực.",
    "en": "Three substances harmful to the nervous system: alcohol bottle, smoking cigarette, and energy drink can."
   }
  },
  "drinks": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"68\" width=\"56\" height=\"78\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"74,68 102,42 130,68\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">SỮA</text><text class=\"en en-swap\" x=\"102\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">MILK</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Nên uống</text><text class=\"en\" x=\"102\" y=\"196\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Healthy drink</text></g><rect x=\"268\" y=\"64\" width=\"56\" height=\"82\" rx=\"8\" fill=\"#fef08a\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"300,76 286,106 298,106 290,132 310,98 298,98\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Tránh dùng</text><text class=\"en\" x=\"296\" y=\"196\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Avoid</text></g></svg>",
   "alt": {
    "vi": "Tách cà phê và lon nước tăng lực có dấu X đỏ ghi Trẻ em không nên uống.",
    "en": "Coffee cup and energy drink can with red X labeled Kids should avoid."
   }
  },
  "activities": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"98\" cy=\"82\" r=\"42\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M117,50L119,46M130,64L134,62M135,82L139,82M130,101L134,103M117,114L119,118M98,119L98,123M80,114L78,118M66,101L62,103M61,82L57,82M66,64L62,62M79,50L77,46M98,45L98,41\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"98\" y1=\"82\" x2=\"89\" y2=\"66\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"82\" x2=\"98\" y2=\"53\" stroke=\"#94a3b8\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"98\" cy=\"82\" r=\"4.5\" fill=\"#1e293b\"/><rect x=\"174\" y=\"48\" width=\"82\" height=\"58\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"306\" cy=\"84\" r=\"22\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"298.96\" cy=\"82\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"313.04\" cy=\"82\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M301,89 Q306,94 311,89\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M286.2,120 Q306,104 325.8,120 Z\" fill=\"#7c3aed\" stroke=\"#1e293b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tránh thức khuya, chơi quá lâu</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Avoid late nights &amp; screens</text></g></svg>",
   "alt": {
    "vi": "Đồng hồ 23 giờ và bạn nhỏ mệt mỏi bên màn hình ghi Tránh thức khuya, chơi quá lâu.",
    "en": "Clock at 23:00 and tired child at a screen labeled Avoid staying up late."
   }
  },
  "passive-smoke": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,98 Q68,66 96,86 Q124,104 146,72\" fill=\"none\" stroke=\"#475569\" stroke-width=\"10\" opacity=\"0.55\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"96\" x2=\"216\" y2=\"96\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"224,96 216,99.6 216,92.4\" fill=\"#16a34a\"/><circle cx=\"262\" cy=\"92\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"255.6\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"268.4\" cy=\"90\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M257,97 Q262,102 267,97\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M244,126 Q262,110 280,126 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><g transform=\"translate(334,94) scale(1)\"><rect x=\"-6\" y=\"4\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"-12\" r=\"22\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tránh xa khói thuốc</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stay away from smoke</text></g></svg>",
   "alt": {
    "vi": "Làn khói thuốc bay tới và bạn nhỏ bước ra chỗ cây xanh thoáng khí ghi Tránh xa khói thuốc.",
    "en": "Cigarette smoke drifting as a child walks away toward green trees labeled Stay away from smoke."
   }
  },
  "say-no": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"96\" cy=\"96\" r=\"15\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"91\" cy=\"94\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"101\" cy=\"94\" r=\"2\" fill=\"#1e293b\"/><path d=\"M92,101 Q96,104 100,101\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"82\" y=\"112\" width=\"28\" height=\"34\" rx=\"8\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"90\" y1=\"146\" x2=\"90\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><line x1=\"102\" y1=\"146\" x2=\"102\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"142\" y=\"42\" width=\"112\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"70\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Không!</text><text class=\"en\" x=\"198\" y=\"92\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">No!</text></g><line x1=\"262\" y1=\"98\" x2=\"294\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"302,98 292,93 292,103\" fill=\"#64748b\"/><circle cx=\"336\" cy=\"54\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"329\" cy=\"52\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"343\" cy=\"52\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M331,60 Q336,64 341,60\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"314\" y=\"76\" width=\"44\" height=\"54\" rx=\"10\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"326\" y1=\"130\" x2=\"326\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"4.5\"/><line x1=\"346\" y1=\"130\" x2=\"346\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"4.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nói Không và báo người lớn</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Say No and tell adults</text></g></svg>",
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
     "vi": "Chọn nước lọc, sữa tươi, ngủ sớm; tránh xa thuốc lá, rượu bia, cà phê và nước tăng lực.",
     "en": "Choose water, milk, and early sleep; stay away from smoke, alcohol, coffee, and energy drinks."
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
       "vi": "Nước lọc, sữa tươi",
       "en": "Water and milk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M36,48 L42,110 L78,110 L84,48 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M38,64 L42,109 L78,109 L82,64 Z\" fill=\"#93c5fd\"/><polygon points=\"106,46 132,24 158,46\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"106\" y=\"46\" width=\"52\" height=\"64\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"132\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">SỮA</text><text class=\"en en-swap\" x=\"132\" y=\"84\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">MILK</text></g></svg>",
      "alt": {
       "vi": "Cốc nước lọc trong và hộp sữa tươi.",
       "en": "Clean glass of water and fresh milk carton."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Nước lọc và sữa tươi cung cấp nước và dinh dưỡng tốt cho não bộ.",
       "en": "Plain water and milk give healthy hydration and nutrients for your brain."
      }
     },
     {
      "text": {
       "vi": "Hít khói thuốc lá",
       "en": "Cigarette smoke"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"76\" width=\"124\" height=\"18\" rx=\"4\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><rect x=\"34\" y=\"76\" width=\"32\" height=\"18\" fill=\"#f59e0b\"/><path d=\"M162,74 Q174,48 156,30\" fill=\"none\" stroke=\"#475569\" stroke-width=\"6\" opacity=\"0.6\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Điếu thuốc lá bốc khói xám khó chịu.",
       "en": "A lit cigarette giving off gray smoke."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Khói thuốc lá chứa chất độc gây hại cho phổi và cơ quan thần kinh.",
       "en": "Cigarette smoke contains harmful toxins for your lungs and nervous system."
      }
     },
     {
      "text": {
       "vi": "Uống nước tăng lực",
       "en": "Energy drinks"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"70\" y=\"24\" width=\"60\" height=\"92\" rx=\"10\" fill=\"#f97316\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"104,42 88,72 100,72 94,100 114,66 102,66\" fill=\"#fde047\"/></svg>",
      "alt": {
       "vi": "Lon nước tăng lực có tia sét cảnh báo.",
       "en": "An energy drink can with a lightning bolt warning."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Nước tăng lực và cà phê chứa chất kích thích không hợp với trẻ em.",
       "en": "Energy drinks and coffee contain stimulants not suited for children."
      }
     },
     {
      "text": {
       "vi": "Đọc sách, ngủ sớm",
       "en": "Read, sleep early"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"38\" height=\"48\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"58\" y=\"34\" width=\"38\" height=\"48\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M27,46H51 M27,56H51 M27,66H51 M65,46H89 M65,56H89 M65,66H89\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"106\" y=\"76\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"112\" y=\"64\" width=\"24\" height=\"14\" rx=\"5\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"106\" y=\"54\" width=\"8\" height=\"60\" rx=\"2\" fill=\"#78350f\"/><rect x=\"176\" y=\"84\" width=\"6\" height=\"30\" rx=\"2\" fill=\"#78350f\"/></svg>",
      "alt": {
       "vi": "Bạn nhỏ đọc truyện rồi ngủ lúc 9 giờ tối.",
       "en": "A child reading a storybook and going to bed at 9 PM."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Đọc sách nhẹ nhàng và ngủ sớm giúp bộ não nghỉ ngơi rất tốt.",
       "en": "Light reading and early sleep help your brain rest and recover."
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
     "vi": "Nếu người lạ mời đồ uống lạ ngoài cổng trường, xếp ba bước xử lí an toàn theo đúng thứ tự.",
     "en": "If a stranger offers an unknown drink outside school, order the three safety steps."
    },
    "explain": {
     "vi": "Ba bước vàng khi gặp chất lạ: nói không, đi xa ngay, và báo cho người lớn tin cậy.",
     "en": "Three golden steps: say no, walk away, and tell a trusted adult right away."
    },
    "items": [
     {
      "text": {
       "vi": "Nói \"Không\" dứt khoát",
       "en": "Say \"No\" firmly"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"34\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"40\" y=\"47\" width=\"28\" height=\"48\" rx=\"6\" fill=\"#94a3b8\"/><circle cx=\"136\" cy=\"54\" r=\"9\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"126\" y=\"65\" width=\"20\" height=\"30\" rx=\"5\" fill=\"#60a5fa\"/><line x1=\"126\" y1=\"72\" x2=\"104\" y2=\"66\" stroke=\"#fde68a\" stroke-width=\"6\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nói \"Không\"</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Say “No”</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ giơ tay từ chối dứt khoát.",
       "en": "A child raising a hand to say no firmly."
      }
     },
     {
      "text": {
       "vi": "Đi ra chỗ đông",
       "en": "Walk away quickly"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"42\" cy=\"34\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"47\" width=\"28\" height=\"48\" rx=\"6\" fill=\"#94a3b8\"/><circle cx=\"104\" cy=\"54\" r=\"9\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"94\" y=\"65\" width=\"20\" height=\"30\" rx=\"5\" fill=\"#60a5fa\"/><line x1=\"118\" y1=\"74\" x2=\"138\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"145,74 136,69 136,79\" fill=\"#1e293b\"/><rect x=\"148\" y=\"34\" width=\"38\" height=\"12\" rx=\"2\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"154\" y1=\"46\" x2=\"154\" y2=\"96\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"180\" y1=\"46\" x2=\"180\" y2=\"96\" stroke=\"#475569\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đi về cổng trường</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Go to school gate</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ bước nhanh rời khỏi người lạ về phía cổng trường.",
       "en": "A child walking quickly away toward the school gate."
      }
     },
     {
      "text": {
       "vi": "Báo ngay người lớn",
       "en": "Tell parents, teachers"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"64\" cy=\"54\" r=\"9\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"54\" y=\"65\" width=\"20\" height=\"30\" rx=\"5\" fill=\"#60a5fa\"/><circle cx=\"130\" cy=\"34\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"116\" y=\"47\" width=\"28\" height=\"48\" rx=\"6\" fill=\"#94a3b8\"/><ellipse cx=\"96\" cy=\"36\" rx=\"18\" ry=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"96\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">!</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Báo người lớn</text><text class=\"en en-swap\" x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tell an adult</text></g></svg>",
      "alt": {
       "vi": "Bạn nhỏ kể lại chuyện với bố mẹ và cô giáo.",
       "en": "A child telling parents and teacher what happened."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu tiên con cần nói \"Không\" thật rõ ràng và không nhận đồ.",
     "en": "First, say \"No\" clearly and do not take the drink."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Ngồi ở quán ăn, bàn bên cạnh có người hút thuốc lá bay khói sang. Con nên làm gì để bảo vệ sức khoẻ?",
   "en": "At a restaurant, someone at the next table smokes and smoke drifts over. What should you do to stay safe?"
  },
  "points": [
   {
    "vi": "Không hít khói thuốc vì khói hại thần kinh và phổi.",
    "en": "Do not breathe the smoke; it harms your lungs and nerves."
   },
   {
    "vi": "Nói bố mẹ xin đổi sang bàn thoáng khí hoặc xa chỗ có khói.",
    "en": "Ask parents to move to a fresh-air table away from smoke."
   }
  ],
  "model": {
   "vi": "Con sẽ nói bố mẹ đổi sang bàn khác xa chỗ có khói thuốc. Khói thuốc của người khác cũng hại thần kinh và phổi.",
   "en": "I will ask my parents to move to a table away from the smoke. Breathing someone else's cigarette smoke still harms my brain and lungs."
  },
  "explain": {
   "vi": "Khói thuốc lá hít thụ động vẫn mang chất độc vào cơ thể nên cần tránh ra nơi thoáng khí.",
   "en": "Secondhand smoke still brings toxins into your body, so always move to fresh air."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M24,110 Q66,80 112,102 Q146,118 176,90\" fill=\"none\" stroke=\"#475569\" stroke-width=\"10\" opacity=\"0.55\" stroke-linecap=\"round\"/><rect x=\"180\" y=\"156\" width=\"184\" height=\"18\" rx=\"6\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"222\" cy=\"100\" r=\"14\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"217\" cy=\"98\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"227\" cy=\"98\" r=\"2\" fill=\"#1e293b\"/><rect x=\"209\" y=\"116\" width=\"26\" height=\"40\" rx=\"8\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"294\" cy=\"64\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"287\" cy=\"62\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"301\" cy=\"62\" r=\"2.2\" fill=\"#1e293b\"/><rect x=\"272\" y=\"86\" width=\"44\" height=\"70\" rx=\"10\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"354\" cy=\"48\" r=\"22\" fill=\"#ea580c\"/><text x=\"354\" y=\"57\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Bàn ăn gia đình có làn khói thuốc từ bàn bên bay sang.",
    "en": "Family dining table with cigarette smoke drifting from nearby table, child looking at parents with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-harmful", [
 {
  "at": "steps.why.blocks.2.c-drink.figure",
  "img": "three-drinks-table",
  "h": 225,
  "alt": {
   "vi": "Ba đồ uống đặt trên bàn gỗ: một cốc nước lọc trong, một tách cà phê đen và một lon nước tăng lực.",
   "en": "Three drinks on a wooden table: a glass of plain water, a cup of black coffee, and a silver beverage can."
  }
 },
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
   "vi": "Trước cổng trường, một người lạ đưa viên kẹo bọc giấy màu mời một bạn nhỏ đeo cặp sách.",
   "en": "Outside a Vietnamese school gate, an unfamiliar adult offering a wrapped candy to a cautious child with a backpack."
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
  "at": "steps.practice.questions.p-worry.figure",
  "img": "sad-child-with-parents",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ hơi buồn ngồi trên ghế giữa bố và mẹ, bố mẹ mỉm cười hiền hậu lắng nghe.",
   "en": "A worried Vietnamese child sitting on a sofa between mother and father who listen with gentle smiles."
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

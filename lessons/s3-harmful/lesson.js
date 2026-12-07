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
    id: 's3-harmful', version: 1, minutes: 20,
    summary: q('Con xếp thói quen tốt và có hại, rồi học cách nói “không” để bảo vệ thần kinh.', 'Sort good and harmful habits, then learn to say no to protect your nervous system.'),
    terms: [
      Object.assign(q('chất có hại', 'harmful substance'), { note: q('Thứ làm hại cơ thể và cơ quan thần kinh.', 'Something that can hurt the body and nervous system.') }),
      Object.assign(q('khói thuốc lá', 'cigarette smoke'), { note: q('Làn khói từ điếu thuốc, có hại cho cả người hít phải.', 'Smoke from cigarettes that harms anyone who breathes it.') }),
      Object.assign(q('nước tăng lực', 'energy drink'), { note: q('Đồ uống chứa chất kích thích, không phù hợp với trẻ em.', 'A drink that keeps nerves alert and is not for children.') }),
      Object.assign(q('từ chối', 'say no'), { note: q('Nói “không” rõ ràng trước điều không an toàn.', 'Clearly saying no to something unsafe.') })
    ],
    videos: [
      search('vi', q('Chất và hoạt động có hại cho thần kinh', 'Things that harm the nerves (Vietnamese)'), 'Kết nối tri thức TNXH 3 Bài 24 chất và hoạt động có hại cho cơ quan thần kinh'),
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

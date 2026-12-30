/* s3-fire-safety · Phòng tránh hoả hoạn khi ở nhà (TNXH 3 · Bài 2, Kết nối tri thức).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, tap-to-inspect widget s3-fire-safety/hazards.
 * Safety guidance aligned with Học viện PCCC (Bộ Công an) & Công an tỉnh Thanh Hóa (114, cúi thấp sát sàn,
 * không đi thang máy, không quay lại lấy đồ, kiểm tra cửa bằng mu bàn tay).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = KL.widgets['s3-fire-safety/hazards'].draw, g = D.g;
  var INK = '#1e293b', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, opts) {
    opts = opts || {};
    return S.t(x, y, vi, en, { size: opts.size || 22, weight: 800, fill: opts.fill || INK, anchor: opts.anchor });
  }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function pic(c) { return { svg: c.svg, alt: c.alt }; }
  function right(text, feedback) { return { text: text, feedback: feedback, correct: true }; }
  function wrong(text, feedback) { return { text: text, feedback: feedback, correct: false }; }
  function question(id, kind, prompt, options, explain, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) x.figure = pic(figure);
    return x;
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  /* ---------- figures ---------- */
  var hookPic = art(S.card(
    '<rect x="20" y="138" width="360" height="16" rx="4" fill="#e2e8f0"/>' +
    g(165, 114, 1.25, D.outletIcon()) +
    '<path d="M140,62 Q158,36 184,48 Q208,60 228,32" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round" opacity=".65"/>' +
    '<path d="M180,68 Q204,44 232,54 Q256,62 276,40" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" opacity=".65"/>' +
    label(200, 186, 'Ổ cắm bốc khói', 'Smoking socket', { fill: RED }), 236),
  q('Một ổ cắm điện cắm quá nhiều phích đang bốc khói xám và có tia lửa nhỏ.', 'An overloaded power strip with many plugs giving off gray smoke and small sparks.'),
  q('', ''));

  var houseCutaway = art(S.card(
    /* roof + 2-room cutaway house with 5 hazard marks */
    '<polygon points="24,62 200,14 376,62" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
    '<rect x="34" y="62" width="332" height="132" fill="#fff" stroke="#475569" stroke-width="3"/>' +
    '<line x1="200" y1="62" x2="200" y2="194" stroke="#94a3b8" stroke-width="3"/>' +
    g(86, 138, 0.72, D.stoveIcon()) + D.hazardMark(64, 90, 13) +
    g(154, 146, 0.68, D.lighterIcon()) + D.hazardMark(168, 94, 13) +
    g(242, 138, 0.65, D.candleIcon()) + D.hazardMark(238, 90, 13) +
    g(294, 132, 0.58, D.outletIcon()) + D.hazardMark(294, 86, 13) +
    g(324, 170, 0.46, D.wireIcon()) + D.hazardMark(346, 132, 13) +
    label(200, 224, '5 chỗ dễ cháy', '5 fire hazards', { fill: RED }), 268),
  q('Mặt cắt ngôi nhà đánh dấu 5 chỗ nguy cơ cháy: bếp ga gần rèm, bật lửa, nến gần sách, ổ cắm quá tải và dây điện hở.', 'Cutaway house marking 5 fire hazards: gas stove near curtain, lighter, candle near books, overloaded socket and frayed cord.'),
  q('Bếp ga, nến, bật lửa và ổ điện quá tải dễ gây cháy.', 'Gas stoves, candles, lighters and overloaded sockets can start fires.'));

  var call114Pic = art(S.card(
    '<rect x="34" y="34" width="128" height="122" rx="18" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
    '<text x="98" y="106" text-anchor="middle" font-size="44" font-weight="900" fill="#dc2626">114</text>' +
    S.arrow(174, 96, 224, 96, RED, 5) +
    '<rect x="236" y="42" width="132" height="106" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
    '<rect x="256" y="68" width="92" height="44" rx="8" fill="#dc2626"/>' +
    '<circle cx="276" cy="116" r="12" fill="#1e293b"/><circle cx="328" cy="116" r="12" fill="#1e293b"/>' +
    '<rect x="314" y="76" width="24" height="18" rx="3" fill="#bae6fd"/>' +
    label(200, 188, 'Hô to và gọi 114', 'Shout and call 114', { fill: RED }), 236),
  q('Biển số điện thoại khẩn cấp 114 nối mũi tên tới xe cứu hoả màu đỏ.', 'Emergency number 114 with an arrow pointing to a red fire truck.'),
  q('Thấy khói hay mùi khét, con hô to và gọi ngay 114.', 'If you see smoke or smell burning, shout and call 114.'));

  /* same picture for the question: the number is left out */
  var callWhichPic = art(S.card(
    '<rect x="34" y="34" width="128" height="122" rx="18" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
    '<text x="98" y="106" text-anchor="middle" font-size="44" font-weight="900" fill="#dc2626">?</text>' +
    S.arrow(174, 96, 224, 96, RED, 5) +
    '<rect x="236" y="42" width="132" height="106" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
    '<rect x="256" y="68" width="92" height="44" rx="8" fill="#dc2626"/>' +
    '<circle cx="276" cy="116" r="12" fill="#1e293b"/><circle cx="328" cy="116" r="12" fill="#1e293b"/>' +
    '<rect x="314" y="76" width="24" height="18" rx="3" fill="#bae6fd"/>' +
    label(200, 188, 'Có cháy: gọi số nào?', 'Fire: which number?', { fill: RED }), 236),
  q('Biển số điện thoại ghi dấu hỏi, có mũi tên tới xe cứu hoả màu đỏ.', 'A phone number sign with a question mark and an arrow to a red fire truck.'),
  q('Có cháy, ta gọi số nào?', 'In a fire, which number do we call?'));

  var smokeLowPic = art(S.card(
    /* upper gray smoke layer */
    '<rect x="16" y="14" width="368" height="72" rx="12" fill="#94a3b8" opacity=".55"/>' +
    label(200, 48, 'Khói độc ở trên', 'Smoke rises high', { fill: '#334155' }) +
    /* lower clean air zone */
    '<rect x="16" y="96" width="368" height="78" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    /* crawling child silhouette */
    '<circle cx="118" cy="134" r="14" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' +
    '<rect x="130" y="132" width="44" height="16" rx="7" fill="#3b82f6" stroke="#1e293b" stroke-width="2.5"/>' +
    '<path d="M126,148 L120,164 M170,148 L182,164" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>' +
    S.arrow(204, 138, 344, 138, GREEN, 6) +
    label(200, 206, 'Cúi thấp sát sàn', 'Crawl low near floor', { fill: GREEN }), 252),
  q('Phòng có lớp khói xám dày ở phía trên và lớp không khí sạch màu xanh sát sàn, bạn nhỏ cúi thấp bò theo mũi tên.', 'A room with thick gray smoke near the ceiling and clean air near the floor as a child crawls low.'),
  q('Khói bay lên cao, không khí sạch ở sát sàn nhà.', 'Smoke rises high while cleaner air stays near the floor.'));

  var wetTowelPic = art(S.card(
    '<circle cx="110" cy="88" r="34" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="98" cy="78" r="4" fill="#1e293b"/><circle cx="122" cy="78" r="4" fill="#1e293b"/>' +
    '<rect x="84" y="92" width="52" height="24" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' +
    S.arrow(160, 92, 224, 92, BLUE, 5) +
    '<rect x="242" y="42" width="124" height="96" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>' +
    '<rect x="268" y="60" width="44" height="72" rx="4" fill="#fff" stroke="#15803d" stroke-width="3"/>' +
    '<circle cx="304" cy="96" r="4" fill="#15803d"/>' +
    label(200, 178, 'Che mũi, ra cửa', 'Cover nose, exit', { fill: GREEN }), 226),
  q('Bạn nhỏ dùng khăn ướt che mũi miệng và hướng về cửa thoát hiểm màu xanh.', 'A child covers nose and mouth with a wet cloth and heads to the green exit door.'),
  q('Cúi thấp sát sàn, che mũi miệng bằng khăn ướt nếu sẵn có.', 'Stay low and cover your nose with a wet cloth if handy.'));

  var stairsVsLift = art(S.card(
    /* left: stairs (green, ok) */
    '<rect x="20" y="20" width="166" height="148" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="3"/>' +
    '<path d="M44,140 H72 V118 H100 V96 H128 V74 H156" fill="none" stroke="#15803d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
    D.okMark(158, 44) +
    label(103, 198, 'Cầu thang bộ', 'Use stairs', { fill: GREEN }) +
    /* right: elevator (red, crossed out) */
    '<rect x="214" y="20" width="166" height="148" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="3"/>' +
    '<rect x="260" y="54" width="74" height="96" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    '<line x1="297" y1="54" x2="297" y2="150" stroke="#475569" stroke-width="3"/>' +
    D.noMark(297, 102, 42) +
    label(297, 198, 'Không thang máy', 'No elevator', { fill: RED }), 244),
  q('Bên trái là cầu thang bộ có dấu tích xanh; bên phải là thang máy bị gạch chéo đỏ.', 'Left: stairs with a green tick; right: an elevator crossed out in red.'),
  q('Đi cầu thang bộ thoát hiểm, không bao giờ đi thang máy.', 'Take the stairs to escape and never use the elevator.'));

  /* same picture for the question: no tick, no cross, no colour hint */
  var stairsOrLiftAsk = art(S.card(
    /* left: stairs */
    '<rect x="20" y="20" width="166" height="148" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M44,140 H72 V118 H100 V96 H128 V74 H156" fill="none" stroke="#334155" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
    label(103, 198, 'Cầu thang bộ', 'Stairs', { fill: '#334155' }) +
    /* right: lift */
    '<rect x="214" y="20" width="166" height="148" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="260" y="54" width="74" height="96" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    '<line x1="297" y1="54" x2="297" y2="150" stroke="#475569" stroke-width="3"/>' +
    label(297, 198, 'Thang máy', 'Lift', { fill: '#334155' }), 244),
  q('Bên trái là cầu thang bộ, bên phải là thang máy.', 'Left: stairs; right: a lift.'),
  q('Có cháy, con chọn lối nào?', 'In a fire, which way do you choose?'));

  var outSafePic = art(S.card(
    '<rect x="18" y="132" width="364" height="34" rx="10" fill="#bbf7d0"/>' +
    '<rect x="34" y="64" width="106" height="72" rx="6" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
    D.flame(88, 52, 0.75) +
    S.arrow(152, 102, 224, 102, GREEN, 6) +
    '<circle cx="272" cy="86" r="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' +
    '<rect x="256" y="106" width="32" height="36" rx="8" fill="#3b82f6" stroke="#1e293b" stroke-width="2.5"/>' +
    '<rect x="314" y="76" width="54" height="40" rx="8" fill="#dc2626"/>' +
    '<text x="341" y="103" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">114</text>' +
    label(200, 196, 'Ra ngoài an toàn', 'Stay outside safely', { fill: GREEN }), 242),
  q('Bạn nhỏ đã thoát ra sân cỏ xa ngôi nhà có khói lửa và gọi 114.', 'A child stands safely outside on the grass far from the burning house and calls 114.'),
  q('Ra nơi thoáng an toàn, không trốn trong tủ rồi gọi 114.', 'Get outside safely, never hide in a closet, and call 114.'));

  var doorCheckPic = art(S.card(
    '<rect x="116" y="24" width="122" height="148" rx="8" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="220" cy="100" r="6" fill="#78350f"/>' +
    '<circle cx="176" cy="96" r="22" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' +
    '<path d="M254,72 Q268,96 254,120 M274,64 Q292,96 274,128" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>' +
    label(200, 202, 'Thử nóng cửa trước', 'Feel door first', { fill: RED }), 248),
  q('Mu bàn tay chạm nhẹ cánh cửa để kiểm tra xem cửa có nóng không trước khi mở.', 'Back of a hand gently feeling a closed door to check if it is hot before opening.'),
  q('', ''));

  var summaryFig = {
    svg: S.card(
      '<rect x="50" y="14" width="300" height="68" rx="16" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' +
      label(200, 44, 'An toàn khi có cháy', 'Home fire safety', { fill: RED }) +
      '<path d="M28,82 V374" stroke="#fca5a5" stroke-width="4"/>' +
      [130, 212, 294, 374].map(function (y) { return '<path d="M28,' + y + ' H44" stroke="#fca5a5" stroke-width="4"/>'; }).join('') +
      D.hazardMark(64, 130, 14) + label(94, 128, '1. Tránh vật dễ cháy', '1. Avoid fire hazards', { anchor: 'start' }) +
      D.okMark(64, 212) + label(94, 210, '2. Hô to, báo người lớn', '2. Shout, tell adults', { anchor: 'start' }) +
      D.okMark(64, 294) + label(94, 292, '3. Cúi thấp, cầu thang bộ', '3. Stay low, use stairs', { anchor: 'start' }) +
      D.okMark(64, 374) + label(94, 372, '4. Ra ngoài rồi gọi 114', '4. Get out, call 114', { anchor: 'start' }), 424),
    alt: q('Sơ đồ 4 bước an toàn khi có cháy: tránh vật dễ cháy; hô to báo người lớn; cúi thấp đi cầu thang bộ; ra ngoài rồi gọi 114.',
      'Diagram of 4 fire safety steps: avoid hazards; shout and tell adults; crawl low and use stairs; get outside and call 114.')
  };

  KL.registerLesson({
    id: 's3-fire-safety', version: 2, minutes: 20,
    summary: q('Những thứ nào trong nhà dễ gây cháy và con thoát nạn ra sao?', 'What can start a fire at home, and how do you escape safely?'),
    terms: [
      Object.assign(q('hoả hoạn', 'fire'), { note: q('Đám cháy xảy ra ngoài ý muốn, rất nguy hiểm.', 'An unwanted, dangerous fire.') }),
      Object.assign(q('ổ cắm quá tải', 'overloaded socket'), { note: q('Ổ điện cắm quá nhiều phích cùng lúc, dễ nóng cháy.', 'A socket with too many plugs that can overheat.') }),
      Object.assign(q('khói độc', 'toxic smoke'), { note: q('Khói từ đám cháy bay lên cao, hít vào rất hại.', 'Harmful smoke from a fire that rises toward the ceiling.') }),
      Object.assign(q('lối thoát hiểm', 'escape route'), { note: q('Đường cầu thang bộ dẫn nhanh ra ngoài an toàn.', 'A stair path leading safely outside.') }),
      Object.assign(q('số 114', 'number 114'), { note: q('Số điện thoại gọi lực lượng cứu hoả ở Việt Nam.', 'The fire rescue phone number in Vietnam.') })
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV7 KIDS', verified: '2026-12-16',
        title: { vi: 'Các bước thoát khỏi đám cháy an toàn và gọi 114', en: 'Safe fire escape steps and calling 114' },
        url: 'https://www.youtube.com/watch?v=vStS1VwpBgM' },
      { kind: 'video', lang: 'vi', source: 'VTV7 KIDS', verified: '2026-12-16',
        title: { vi: 'Cách bé xử trí và thoát nạn khi gặp hoả hoạn', en: 'How children react and escape in a fire' },
        url: 'https://www.youtube.com/watch?v=k8uMv-KDG_s' },
      { kind: 'video', lang: 'vi', source: 'Thỏ nhí TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình bé tập thoát hiểm khi nhà có khói', en: 'Cartoon: escaping a smoky home' },
        url: 'https://www.youtube.com/watch?v=OCDsmULpZUc' },
      search('en', q('An toàn cháy nổ cho trẻ nhỏ', 'Fire safety tips for kids'), 'fire safety for kids stay low and go'),
      search('en', q('Cách nhận biết nguy cơ cháy ở nhà', 'Spotting fire hazards at home'), 'home fire hazards for kids')
    ],
    steps: {
      hook: {
        scenario: q('Trong phòng khách, ổ cắm điện đang cắm kín phích bỗng bốc khói và có mùi khét.', 'In the living room, a full power strip starts smoking and smells burnt.'),
        figure: pic(hookPic),
        prompt: q('Con làm gì trước tiên khi thấy ổ cắm bốc khói?', 'What should you do first when you see the smoking socket?'),
        options: [
          { text: q('Tránh xa và gọi người lớn ngay', 'Step back and call an adult') },
          { text: q('Lấy ca nước hắt thẳng vào ổ điện', 'Pour water straight onto the socket') },
          { text: q('Dùng tay không rút từng phích cắm', 'Pull out each plug with bare hands') }
        ],
        answer: 0,
        reveal: q('Con tránh xa và báo ngay cho người lớn hoặc gọi 114. Nước dẫn điện gây giật, còn tay không chạm vào ổ nóng rất nguy hiểm.', 'Step away and tell an adult or call 114 right away. Water conducts electricity, and touching a hot socket is dangerous.')
      },
      explore: {
        widget: 's3-fire-safety/hazards',
        intro: q('Bấm vào từng chỗ trong nhà để xem chỗ nào dễ gây cháy và chỗ nào an toàn.', 'Tap each spot in the house to see which ones can start a fire and which are safe.'),
        tasks: [
          { id: 'find-electric', auto: true, text: q('Tìm 2 nguy cơ cháy từ đồ điện.', 'Find the 2 electrical fire hazards.') },
          { id: 'find-flame', auto: true, text: q('Tìm 3 nguy cơ cháy từ lửa gần đồ dễ cháy.', 'Find the 3 open-flame hazards.') },
          { id: 'find-all', auto: true, text: q('Tìm đủ cả 5 chỗ nguy cơ cháy trong nhà.', 'Find all 5 fire hazards in the home.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Cháy bắt đầu từ đâu và khói đi đâu?', 'Where do fires start and where does smoke go?'), items: [houseCutaway, call114Pic, smokeLowPic] },
        { type: 'callout', kind: 'myth', text: q('“Lửa điện cứ tạt nước là tắt.” Sai. Nước dẫn điện gây giật nguy hiểm. Con tránh xa, báo người lớn và gọi 114.', '“Water puts out electrical fires.” Wrong. Water conducts electricity and causes shock. Step away, tell an adult and call 114.') },
        { type: 'check', question: question('s3fs-c1', 'explain',
          q('Vì sao khi có nhiều khói, con nên cúi thấp sát sàn để đi ra ngoài?', 'Why should you crawl low near the floor when there is smoke?'), [
            right(q('Không khí sát sàn ít khói hơn', 'Air near the floor has less smoke'), q('Khói nóng nhẹ nên bay lên cao, còn sát sàn có nhiều không khí sạch hơn.', 'Hot smoke rises up, leaving cleaner air closer to the floor.')),
            wrong(q('Đi sát sàn chạy nhanh hơn', 'Crawling is faster than running'), q('Cúi thấp không nhanh hơn chạy, nhưng giúp con tránh hít khói độc ở trên cao.', 'Crawling is slower than running, but it protects you from toxic smoke above.')),
            wrong(q('Khói độc nặng nên chìm xuống sàn', 'Toxic smoke sinks down to the floor'), q('Ngược lại, khói nóng luôn bốc lên trần nhà trước, nên sát sàn mới ít khói.', 'The opposite is true: hot smoke rises to the ceiling first, so the floor is clearer.'))
          ], q('Khói nóng bốc lên cao, nên cúi thấp sát sàn giúp con hít ít khói độc hơn.', 'Hot smoke rises, so staying low near the floor helps you breathe cleaner air.'), smokeLowPic) },
        { type: 'text', text: q('Khi có cháy, con bình tĩnh thoát ra ngoài ngay và không quay lại lấy đồ.', 'In a fire, stay calm, get out right away and never go back for toys.') },
        { type: 'chain', title: q('Ba bước thoát nạn an toàn', 'Three safe escape steps'), items: [wetTowelPic, stairsVsLift, outSafePic] },
        { type: 'callout', kind: 'warning', text: q('Không nghịch diêm, bật lửa, bếp ga hay ổ điện. Gặp cháy, con không trốn trong tủ và không quay lại lấy đồ.', 'Never play with matches, lighters, stoves or sockets. In a fire, never hide in a closet or go back inside.') },
        { type: 'check', question: question('s3fs-c2', 'explain',
          q('Chuông báo cháy chung cư reo vang. Con chọn lối nào để xuống tầng trệt?', 'The apartment fire alarm rings. Which way should you go downstairs?'), [
            right(q('Đi theo lối cầu thang bộ', 'Take the stairs down'), q('Cầu thang bộ luôn an toàn hơn khi có cháy vì không sợ kẹt điện.', 'Stairs are safer in a fire because they do not get stuck if power fails.')),
            wrong(q('Đi thang máy cho nhanh', 'Take the elevator'), q('Khi cháy dễ mất điện làm kẹt thang máy và khói tràn vào hố thang.', 'Fires can cut power, trap the elevator and fill the shaft with smoke.')),
            wrong(q('Trốn trong tủ chờ người tìm', 'Hide in a closet and wait'), q('Trốn trong tủ làm người cứu hộ khó tìm thấy con và dễ ngạt khói.', 'Hiding in a closet makes you hard to find and puts you in danger from smoke.'))
          ], q('Luôn đi cầu thang bộ theo biển chỉ dẫn thoát hiểm, không bao giờ đi thang máy.', 'Always follow exit signs down the stairs and never use the elevator.'), stairsVsLift) }
      ] },
      summary: {
        links: [
          { lesson: 's3-heat', note: { vi: 'Bài Nhiệt: vật gần nguồn nóng thì nóng lên. Bài này: để đồ dễ cháy xa lửa.', en: 'Heat lesson: things near heat get hot. This lesson: keep things that burn away from flames.' } },
          { lesson: 's3-harmful', note: { vi: 'Bài Chất có hại: tránh xa thứ hại cơ thể. Khói cháy cũng là thứ con phải tránh.', en: 'Harmful things lesson: stay away from what hurts the body. Fire smoke is one of them.' } }
        ],
        figure: summaryFig,
        keyPoints: [
          art(houseCutaway.svg, houseCutaway.alt, q('Tránh xa bếp ga, nến, ổ điện.', 'Stay away from stoves, candles, sockets.')),
          art(call114Pic.svg, call114Pic.alt, q('Thấy cháy: hô to, báo người lớn.', 'See fire: shout and tell adults.')),
          art(stairsVsLift.svg, stairsVsLift.alt, q('Cúi sát sàn, đi cầu thang bộ.', 'Stay low and take the stairs.')),
          art(outSafePic.svg, outSafePic.alt, q('Ra ngoài an toàn rồi gọi 114.', 'Get outside safely and call 114.'))
        ]
      },
      practice: { questions: [
        question('s3fs-p1', 'explain', q('Đồ vật nào dưới đây đặt gần rèm vải sẽ dễ gây cháy nhất?', 'Which item placed near a cloth curtain is most likely to start a fire?'), [
          right(q('Máy sưởi đang bật', 'A heater turned on'), q('Máy sưởi đang bật rất nóng, để sát rèm vải thì rèm dễ bén lửa.', 'A running heater gets very hot; a cloth curtain next to it can catch fire.')),
          wrong(q('Chậu cây xanh tươi', 'A green potted plant'), q('Chậu cây không có lửa hay nhiệt cao nên không gây cháy.', 'A potted plant has no flame or heat, so it will not start a fire.')),
          wrong(q('Chiếc cốc sứ', 'A china mug'), q('Cốc sứ không tự nóng lên và không bắt lửa.', 'A china mug does not heat up by itself and does not burn.'))
        ], q('Luôn để máy sưởi, nến, bếp ga xa rèm cửa, sách vở, chăn màn.', 'Always keep heaters, candles and stoves away from curtains, paper and bedding.')),
        question('s3fs-p2', 'find-error', q('Nam nói: nếu ổ cắm điện bốc lửa thì cứ múc nước tạt vào cho tắt. Nam nói đúng không?', 'Nam says if a power socket catches fire, just throw water on it. Is he right?'), [
          right(q('Nước dẫn điện, tạt vào dễ bị giật', 'Water carries electricity and shocks you'), q('Tạt nước vào lửa điện rất dễ bị điện giật. Con tránh xa và gọi người lớn.', 'Throwing water on an electrical fire can shock you. Step back and call an adult.')),
          wrong(q('Nước dập tắt được lửa điện', 'Water puts out electric fires'), q('Nước dẫn điện nên tạt vào ổ điện đang cháy cực kì nguy hiểm.', 'Water carries electricity, so pouring it on a live socket is very dangerous.')),
          wrong(q('Đứng cách một bước rồi tạt nước', 'Stand one step away and pour water'), q('Đứng gần vẫn có thể bị điện giật qua tia nước. Con tránh xa và báo người lớn.', 'Electricity can still shock you through the water stream. Move away and tell an adult.'))
        ], q('Không bao giờ dùng nước dập lửa điện. Con tránh xa, báo người lớn và gọi 114.', 'Never use water on an electrical fire. Step away, tell an adult and call 114.'), hookPic),
        question('s3fs-p3', 'what-if', q('Nếu phòng đầy khói mà con đứng thẳng chạy nhanh, điều gì dễ xảy ra?', 'If a room is full of smoke and you run upright, what is likely to happen?'), [
          right(q('Dễ hít khói độc và khó nhìn', 'You breathe toxic smoke and cannot see'), q('Khói đặc ở trên cao làm con cay mắt, khó thở và dễ ngất.', 'Thick smoke up high stings your eyes, makes breathing hard and can make you faint.')),
          wrong(q('Không khí trên cao sạch hơn', 'Air up high is much cleaner'), q('Khói nóng nhẹ hơn nên tập trung dày đặc ở phía trên cao.', 'Hot smoke is lighter and gathers thickly near the ceiling.')),
          wrong(q('Chạy nhanh làm khói tan hết', 'Running fast makes all the smoke vanish'), q('Chạy không làm tan khói mà còn khiến con thở gấp và hít nhiều khói hơn.', 'Running does not clear smoke; it makes you breathe harder and take in more smoke.'))
        ], q('Cúi thấp hoặc bò sát sàn giúp tránh lớp khói độc ở phía trên.', 'Crawling low near the floor keeps you under the toxic smoke layer.'), smokeLowPic),
        question('s3fs-p4', 'find-error', q('Lan bảo: nếu nhà có cháy, chui vào tủ quần áo đóng kín cửa sẽ an toàn. Ý kiến này đúng không?', 'Lan says hiding inside a closed wardrobe during a fire is safe. Is she right?'), [
          right(q('Khói vẫn lọt vào, khó thoát, khó tìm', 'Smoke gets in; you are trapped and hidden'), q('Khói vẫn len vào tủ và lính cứu hoả khó tìm thấy con.', 'Smoke still enters the closet and firefighters cannot find you easily.')),
          wrong(q('Cửa tủ gỗ chặn được khói', 'Wooden doors block all the smoke'), q('Khói dễ luồn qua khe tủ và gỗ cũng rất dễ bắt lửa.', 'Smoke slips through cracks and wood burns easily.')),
          wrong(q('Ở yên trong tủ đợi lửa tự tắt dần', 'Stay inside the closet until fire stops'), q('Lửa có thể lan rất nhanh. Con phải thoát ra ngoài càng sớm càng tốt.', 'Fire can spread very quickly. You must get outside as soon as possible.'))
        ], q('Khi có cháy, tuyệt đối không trốn trong tủ hay gầm giường; hãy thoát ra ngoài ngay.', 'Never hide in a wardrobe or under a bed during a fire; get outside right away.')),
        question('s3fs-p5', 'what-if', q('Nếu con đã ra khỏi nhà có cháy nhưng quay lại lấy cặp sách, điều gì có thể xảy ra?', 'If you are already outside a burning home and go back for your schoolbag, what could happen?'), [
          right(q('Bị kẹt lại trong khói lửa nguy hiểm', 'You could get trapped in smoke and fire'), q('Đám cháy lan rất nhanh, chỉ vài giây đã có thể chặn mất lối ra.', 'Fire spreads fast; in seconds it can block the way back out.')),
          wrong(q('Chạy vào vài giây thì an toàn', 'Running in for a moment is safe'), q('Khói độc chỉ cần vài hơi thở đã gây ngạt. Đồ vật mua lại được, tính mạng là quý nhất.', 'A few breaths of toxic smoke can overcome you. Things can be replaced, your life cannot.')),
          wrong(q('Đám cháy sẽ dừng lại khi thấy con vào', 'The fire will pause when you go back in'), q('Lửa lan liên tục và không chờ ai. Đã ra ngoài thì ở yên nơi an toàn.', 'Fire never waits. Once you are outside, stay outside safely.'))
        ], q('Không bao giờ quay lại nhà đang cháy để lấy đồ dùng hay đồ chơi.', 'Never go back into a burning building for bags or toys.'), outSafePic),
        question('s3fs-p6', 'explain', q('Khi phát hiện đám cháy, ta gọi số điện thoại khẩn cấp nào ở Việt Nam?', 'What emergency number do we call for a fire in Vietnam?'), [
          right(q('Số 114', 'Number 114'), q('114 là số điện thoại của lực lượng Cảnh sát phòng cháy chữa cháy và cứu nạn cứu hộ.', '114 reaches the Fire Prevention and Rescue Police in Vietnam.')),
          wrong(q('Số 115', 'Number 115'), q('115 là số cấp cứu y tế. Số gọi cứu hoả là 114.', '115 is for medical ambulance. Fire rescue is 114.')),
          wrong(q('Số 113', 'Number 113'), q('113 là số công an phản ứng nhanh. Số báo cháy chuyên trách là 114.', '113 is general police. The dedicated fire number is 114.'))
        ], q('Ghi nhớ số 114 để báo cháy kịp thời cho lực lượng cứu hoả.', 'Remember 114 to alert firefighters right away.'), callWhichPic)
      ] },
      apply: {
        intro: q('Áp dụng kỹ năng an toàn cháy nổ vào tình huống thật ở nhà.', 'Apply your fire safety skills to real situations at home.'),
        questions: [
          question('s3fs-a1', 'real-world', q('Con thấy em nhỏ đang cầm bật lửa nghịch gần rèm cửa phòng khách. Con làm gì?', 'You see your little sibling playing with a lighter near the curtain. What do you do?'), [
            right(q('Nhắc em dừng và báo ngay bố mẹ', 'Tell them to stop and call parents'), q('Nhờ người lớn cất bật lửa lên cao giúp tránh nguy cơ cháy ngay lập tức.', 'Having an adult put the lighter high away removes the fire risk safely.')),
            wrong(q('Đứng xem em bật có lên lửa', 'Watch to see if it makes a flame'), q('Tia lửa có thể bén vào rèm chỉ trong chớp mắt. Con cần ngăn lại và báo bố mẹ ngay.', 'A spark can ignite a curtain in a second. Stop it and call your parents right away.')),
            wrong(q('Lấy bật lửa mang cất dưới gối ngủ', 'Hide the lighter under your pillow'), q('Không tự giữ bật lửa; hãy báo người lớn cất ở chỗ an toàn xa tầm tay trẻ em.', 'Do not keep lighters yourself; let an adult store them safely out of reach.'))
          ], q('Trẻ em không nghịch diêm, bật lửa; luôn báo người lớn cất giữ an toàn.', 'Children do not play with matches or lighters; always tell an adult to put them away.')),
          question('s3fs-a2', 'real-world', q('Đang ở nhà với bà, con ngửi mùi khét và thấy khói từ bếp. Con làm gì trước?', 'At home with grandma, you smell burning and see kitchen smoke. What do you do first?'), [
            right(q('Hô to báo bà, chạy ra ngoài gọi 114', 'Shout to grandma, get out, call 114'), q('Báo người lớn, thoát ra nơi thoáng khí và gọi 114 là đúng trình tự an toàn.', 'Alerting adults, getting outside and calling 114 is the right safety order.')),
            wrong(q('Chạy vào bếp tự dập lửa ngay', 'Run to fight the fire alone'), q('Trẻ em không tự chữa cháy vì rất dễ bị bỏng và ngạt khói.', 'Children must never fight fires alone due to burn and smoke danger.')),
            wrong(q('Đóng cửa phòng mình rồi ngồi đợi khói', 'Close your room door and wait it out'), q('Khi lối ra còn thoáng, con phải báo bà và thoát ngay ra ngoài trời.', 'When the exit is clear, alert grandma and get outside immediately.'))
          ], q('Phát hiện khói cháy, ưu tiên báo người lớn, thoát ra ngoài an toàn và gọi 114.', 'When you spot fire smoke, alert adults, escape outside and call 114.')),
          question('s3fs-a3', 'real-world', q('Nghe chuông báo cháy ngoài hành lang, trước khi mở cửa phòng con kiểm tra cửa ra sao?', 'You hear a fire alarm in the hall. How should you check your door before opening it?'), [
            right(q('Chạm nhẹ mu bàn tay xem có nóng không', 'Touch lightly with the back of your hand'), q('Dùng mu bàn tay thử nhiệt: nếu cửa nóng thì không mở mà tìm lối thoát khác hoặc ra ban công kêu cứu.', 'Feel with the back of your hand: if hot, keep it shut and signal for help.')),
            wrong(q('Mở tung cửa ngay để nhìn ra ngoài', 'Swing the door open to look outside'), q('Nếu ngoài cửa có lửa lớn, mở tung ngay sẽ làm lửa và khói tạt thẳng vào mặt.', 'If fire is right outside, opening the door lets flames and smoke rush in.')),
            wrong(q('Đạp mạnh cửa xem bên ngoài có ồn không', 'Kick the door hard to listen to the hall'), q('Đạp cửa không kiểm tra được độ nóng. Dùng mu bàn tay chạm nhẹ mặt cửa mới đúng.', 'Kicking does not check heat. Gently feeling the door with the back of your hand does.'))
          ], q('Kiểm tra độ nóng của cửa bằng mu bàn tay giúp biết ngoài hành lang có an toàn không.', 'Checking the door with the back of your hand tells you if the hallway is safe.'), doorCheckPic),
          { id: 's3fs-a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: houseCutaway.svg, alt: houseCutaway.alt },
            prompt: { vi: 'Ở bài Nhiệt, con biết vật để gần nguồn nóng sẽ nóng lên. Vì sao không đặt nến đang cháy sát sách vở hay rèm vải?', en: 'In the Heat lesson, things near something hot get hot. Why must a lit candle not stand next to books or a curtain?' },
            options: [
              { text: { vi: 'Sách, rèm nóng dần lên rồi bắt lửa', en: 'Books or cloth heat up and catch fire' }, feedback: { vi: 'Đúng. Giấy, vải gần ngọn lửa nóng dần lên, tới lúc đủ nóng thì bắt cháy.', en: 'Right. Cloth near the flame keeps heating up, and when it is hot enough it catches fire.' }, correct: true },
              { text: { vi: 'Sách, rèm che làm nến tắt dần', en: 'Books or cloth make the candle go out' }, feedback: { vi: 'Rèm không làm nến tắt. Ngọn lửa vẫn cháy và làm rèm nóng lên.', en: 'The curtain does not put the candle out. The flame keeps burning and heats the curtain.' } },
              { text: { vi: 'Hơi nóng từ nến làm sách, rèm bị ướt', en: 'Heat from the candle makes cloth get wet' }, feedback: { vi: 'Nến không làm vải ướt. Hơi nóng của nến mới là điều nguy hiểm.', en: 'A candle does not make cloth wet. Its heat is what is dangerous.' } }
            ],
            explain: { vi: 'Vật để gần lửa sẽ nóng lên; vải, giấy nóng đủ thì bắt cháy.', en: 'Things near a flame get hot; cloth and paper catch fire when hot enough.' } },
          {
            id: 's3fs-a4', type: 'open', kind: 'real-world',
            prompt: q('Nếu ở nhà có khói bốc lên, con kể 2 việc đầu tiên con làm để giữ an toàn.', 'If smoke rises at home, name the first 2 things you do to stay safe.'),
            points: [
              q('Hô to báo người lớn trong nhà và gọi số 114.', 'Shout to alert adults at home and call 114.'),
              q('Cúi thấp sát sàn thoát ra ngoài, không quay lại lấy đồ.', 'Crawl low to get outside and never go back for belongings.')
            ],
            model: q('Con sẽ hô to báo người lớn, cúi thấp sát sàn đi nhanh ra ngoài an toàn rồi gọi 114, không quay lại lấy đồ.', 'I will shout to alert adults, crawl low to get outside safely, call 114, and never go back for my things.'),
            explain: q('Bình tĩnh báo người lớn, cúi thấp thoát nhanh và gọi 114 giúp bảo vệ an toàn tính mạng.', 'Staying calm, alerting adults, crawling low to exit and calling 114 saves lives.')
          }
        ]
      },
      review: { cards: [
        review('s3fs-r1', q('Kể 4 thứ trong nhà dễ gây cháy.', 'Name 4 things at home that can start a fire.'), q('Bếp ga, nến, bật lửa, ổ cắm quá tải hoặc dây điện hở.', 'Gas stove, candle, lighter, overloaded socket or frayed cord.')),
        review('s3fs-r2', q('Thấy khói và mùi khét ở nhà, con làm gì ngay?', 'What do you do right away if you see smoke at home?'), q('Hô to báo người lớn, thoát ra ngoài và gọi 114.', 'Shout to adults, get outside and call 114.')),
        review('s3fs-r3', q('Vì sao phải cúi thấp sát sàn khi phòng có khói?', 'Why crawl low near the floor in a smoky room?'), q('Vì khói độc bay lên cao, sát sàn có không khí sạch hơn.', 'Toxic smoke rises high; cleaner air stays near the floor.')),
        review('s3fs-r4', q('Có được đi thang máy khi chung cư có cháy không?', 'May you take the elevator during an apartment fire?'), q('Không. Phải đi cầu thang bộ theo lối thoát hiểm.', 'No. Always take the stairs along the escape route.')),
        review('s3fs-r5', q('Có được tạt nước vào ổ cắm điện đang cháy không?', 'Should you pour water on a burning electrical socket?'), q('Không, nước dẫn điện gây giật. Tránh xa và báo người lớn.', 'No, water conducts electricity. Step back and tell an adult.')),
        review('s3fs-r6', q('Khi có cháy, có nên trốn trong tủ hay quay lại lấy đồ không?', 'Should you hide in a closet or go back for bags?'), q('Không. Thoát ngay ra ngoài nơi thoáng và không quay lại.', 'No. Get outside to fresh air right away and stay out.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* s4-drowning-safety · Đi bơi, đi tắm sông: giữ an toàn thế nào? (Khoa học 4, CT GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, 2-screen widget s4-drowning-safety/water-safety.
 * Grounded in CT GDPT 2018 (TT 32/2018/TT-BGDĐT), WHO Global status report on drowning prevention 2024 (2021 data),
 * MoH–WHO Vietnam release (25/7/2025), Decree 200/2025/NĐ-CP (112), Pia (1974) & USCG On Scene (2006), ILS LPS 14 flags.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 21, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="16" y="16" width="368" height="196" rx="14" fill="#ecfdf5" stroke="#86efac" stroke-width="2.5"/>' +
      '<path d="M16,118 Q120,104 200,118 Q280,132 384,114 L384,212 L16,212 Z" fill="#38bdf8" opacity=".78"/>' +
      '<rect class="obj-sign" x="284" y="42" width="76" height="44" rx="8" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(322, 70, 'Sâu', 'Deep', { size: 22, fill: RED }) +
      '<line x1="322" y1="86" x2="322" y2="116" stroke="' + SLATE + '" stroke-width="4"/>' +
      '<circle class="obj-kid" cx="92" cy="76" r="14" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="80" y="92" width="24" height="28" rx="6" fill="#2563eb"/>' +
      '<circle class="obj-kid" cx="148" cy="76" r="14" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="136" y="92" width="24" height="28" rx="6" fill="#16a34a"/>' +
      lbl(200, 174, 'Bờ ao vắng người lớn', 'Pond with no adults', { size: 21, fill: INK }), 228),
    alt: b('Hai bạn nhỏ đứng trên bờ ao nước sâu có biển báo, xung quanh không có người lớn.', 'Two children standing by a deep pond with a warning sign and no adults around.')
  };

  var figSafePool = {
    svg: S.card(
      '<rect x="16" y="16" width="368" height="184" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="28" y="98" width="344" height="86" rx="10" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<circle class="obj-buoy" cx="332" cy="56" r="20" fill="#fff" stroke="' + RED + '" stroke-width="6"/>' +
      '<circle class="obj-adult" cx="76" cy="56" r="15" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="62" y="72" width="28" height="26" rx="6" fill="' + GREEN + '"/>' +
      lbl(200, 148, 'Có người lớn và cứu hộ', 'Adults and lifeguard', { size: 21, fill: INK }), 216),
    alt: b('Bể bơi có phao cứu hộ và người lớn đứng trông bên thành bể.', 'A swimming pool with a rescue ring and an adult watching by the edge.')
  };

  var figFlags = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="206" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<line x1="60" y1="36" x2="60" y2="128" stroke="' + SLATE + '" stroke-width="5"/>' +
      '<rect class="obj-flag-ry" x="64" y="38" width="76" height="24" fill="' + RED + '"/>' +
      '<rect class="obj-flag-ry" x="64" y="62" width="76" height="24" fill="#facc15"/>' +
      lbl(103, 162, 'Vùng cứu hộ', 'Lifeguard zone', { size: 21, fill: GREEN }) +
      '<rect x="208" y="14" width="178" height="206" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<line x1="254" y1="36" x2="254" y2="128" stroke="' + SLATE + '" stroke-width="5"/>' +
      '<rect class="obj-flag-red" x="258" y="38" width="76" height="44" fill="' + RED + '"/>' +
      lbl(297, 162, 'Sóng mạnh', 'High hazard', { size: 21, fill: RED }), 236),
    alt: b('So sánh cờ bãi biển ILS: bên trái cờ nửa đỏ nửa vàng báo vùng có cứu hộ; bên phải cờ đỏ báo sóng dòng nguy hiểm.', 'ILS beach flags: left red-over-yellow marks lifeguard-patrolled zone; right red flag signals high hazard.')
  };

  var figVest = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="206" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<path class="obj-vest" d="M68,42 L138,42 L148,118 L58,118 Z" fill="#f97316" stroke="#9a3412" stroke-width="3"/>' +
      '<rect x="66" y="72" width="74" height="10" fill="#1e293b"/><rect x="64" y="94" width="78" height="10" fill="#1e293b"/>' +
      lbl(103, 162, 'Áo phao vừa', 'Fitted vest', { size: 21, fill: GREEN }) +
      '<rect x="208" y="14" width="178" height="206" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<circle class="obj-toy" cx="297" cy="80" r="34" fill="none" stroke="#f472b6" stroke-width="16"/>' +
      lbl(297, 162, 'Phao đồ chơi', 'Toy inflatable', { size: 21, fill: RED }), 236),
    alt: b('So sánh áo phao có hai dây cài chắc chắn bên trái với phao bơm hơi đồ chơi bên phải.', 'Life vest with sturdy buckle straps on the left versus an inflatable toy ring on the right.')
  };

  var figSilent = {
    svg: S.card(
      '<rect x="16" y="16" width="368" height="194" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>' +
      '<path d="M16,112 Q100,98 200,112 Q300,126 384,110 L384,210 L16,210 Z" fill="#38bdf8" opacity=".75"/>' +
      '<circle cx="200" cy="96" r="18" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      '<line x1="156" y1="112" x2="180" y2="112" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="220" y1="112" x2="244" y2="112" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      lbl(200, 56, 'Im lặng, không vẫy tay', 'Quiet, no waving', { size: 21, fill: RED }) +
      lbl(200, 168, 'Chỉ 20–60 giây trên mặt nước', 'Only 20–60 s at surface', { size: 21, fill: INK }), 226),
    alt: b('Minh hoạ đuối nước lặng lẽ: đầu thấp sát mặt nước, hai tay ấn ngang mặt nước, không kêu hay vẫy tay.', 'Illustration of silent drowning: mouth near water surface, arms pressing sideways, unable to shout or wave.')
  };

  var figRescue = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="226" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="26" y="28" width="348" height="44" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 57, '1. Hô to gọi người lớn', '1. Shout for adults', { size: 21, fill: GREEN }) +
      '<rect x="26" y="82" width="348" height="44" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(200, 111, '2. Ném phao, vật nổi', '2. Toss a float', { size: 21, fill: BLUE }) +
      '<rect x="26" y="136" width="348" height="44" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(200, 165, '3. Gọi 112, 114, 115', '3. Call 112, 114, 115', { size: 21, fill: RED }) +
      lbl(200, 218, 'Trên bờ, không nhảy xuống', 'Stay ashore, never jump', { size: 21, fill: RED }), 256),
    alt: b('Ba bước ứng cứu từ trên bờ: 1. Hô to gọi người lớn; 2. Ném phao hoặc vật nổi; 3. Gọi 112, 114, 115; không nhảy xuống nước.', 'Three shore-rescue steps: 1. Shout for adults; 2. Toss a float; 3. Call 112, 114, 115; never jump in.')
  };

  var figVestLabels = {
    svg: S.card(
      '<rect x="14" y="14" width="114" height="196" rx="12" fill="#fff7ed" stroke="#fb923c" stroke-width="2.5"/>' +
      lbl(71, 56, 'Cỡ S', 'Size S', { size: 21, fill: AMBER }) +
      lbl(71, 118, '15–20 kg', '15–20 kg', { size: 21, fill: INK }) +
      '<rect x="143" y="14" width="114" height="196" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="2.5"/>' +
      lbl(200, 56, 'Cỡ M', 'Size M', { size: 21, fill: GREEN }) +
      lbl(200, 118, '20–30 kg', '20–30 kg', { size: 21, fill: INK }) +
      '<rect x="272" y="14" width="114" height="196" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>' +
      lbl(329, 56, 'Cỡ L', 'Size L', { size: 21, fill: BLUE }) +
      lbl(329, 118, '30–40 kg', '30–40 kg', { size: 21, fill: INK }), 226),
    alt: b('Ba nhãn cỡ áo phao minh hoạ: cỡ S cho 15 đến 20 kg, cỡ M cho 20 đến 30 kg, cỡ L cho 30 đến 40 kg.', 'Three illustrative life-vest tags: Size S for 15-20 kg, Size M for 20-30 kg, Size L for 30-40 kg.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="198" rx="14" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(102, 54, 'Gặp cháy', 'Fire', { size: 21, fill: RED }) +
      lbl(102, 114, 'Gọi 114', 'Call 114', { size: 22, fill: INK }) +
      lbl(102, 166, 'Báo người lớn', 'Tell adults', { size: 21, fill: SLATE }) +
      '<rect x="210" y="14" width="176" height="198" rx="14" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(298, 54, 'Sự cố nước', 'Water hazard', { size: 21, fill: BLUE }) +
      lbl(298, 114, '112, 114, 115', '112, 114, 115', { size: 21, fill: INK }) +
      lbl(298, 166, 'Báo người lớn', 'Tell adults', { size: 21, fill: SLATE }), 228),
    alt: b('So sánh ứng phó khẩn cấp: gặp cháy gọi 114, sự cố sông nước gọi 112, 114 hoặc 115, cả hai đều báo ngay người lớn.', 'Emergency comparison: fire calls 114; water emergency calls 112, 114 or 115; both alert adults first.')
  };

  /* Unique summary map layout for s4-drowning-safety: 2-column vertical split */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="258" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="3"/>' +
      lbl(103, 50, 'PHÒNG TRÁNH', 'PREVENT', { size: 21, fill: GREEN }) +
      lbl(103, 108, 'Có người lớn', 'Adult watches', { size: 21, fill: INK }) +
      lbl(103, 168, 'Tránh ao sông', 'Skip rivers', { size: 21, fill: INK }) +
      lbl(103, 228, 'Áo phao vừa', 'Fitted vest', { size: 21, fill: INK }) +
      '<rect x="208" y="14" width="178" height="258" rx="14" fill="#eff6ff" stroke="#0284c7" stroke-width="3"/>' +
      lbl(297, 50, 'NHẬN BIẾT', 'SPOT SIGNS', { size: 21, fill: BLUE }) +
      lbl(297, 108, 'Đuối lặng lẽ', 'Silent risk', { size: 21, fill: INK }) +
      lbl(297, 168, 'Không la hét', 'No shouting', { size: 21, fill: INK }) +
      lbl(297, 228, 'Báo người lớn', 'Alert adults', { size: 21, fill: RED }), 288),
    alt: b('Sơ đồ 2 cột an toàn nước: cột trái Phòng tránh gồm có người lớn, tránh ao sông, áo phao vừa; cột phải Nhận biết gồm đuối lặng lẽ, không la hét, báo người lớn.', 'Two-column water safety map: left Prevent (adult watching, skip rivers, fitted vest); right Spot signs (silent risk, no shouting, alert adults).')
  };

  KL.registerLesson({
    id: 's4-drowning-safety',
    version: 1,
    minutes: 22,
    summary: b(
      'Biết bơi rồi có chắc an toàn ở sông, ao không? Con chọn chỗ bơi và giúp bạn thế nào?',
      'Does knowing how to swim keep you safe in ponds and rivers? How do you pick a safe spot?'
    ),
    terms: [
      { vi: 'đuối nước', en: 'drowning', note: b('Tình trạng chìm trong nước gây khó thở, rất nguy hiểm.', 'Being submerged in water and unable to breathe.') },
      { vi: 'cứu hộ', en: 'lifeguard', note: b('Người được huấn luyện trông coi và cứu người gặp nạn dưới nước.', 'A trained person who watches swimmers and performs rescues.') },
      { vi: 'áo phao', en: 'life vest', note: b('Đồ bảo hộ nổi đúng cỡ theo cân nặng, có dây cài chắc.', 'A fitted flotation vest with secure straps matched to body weight.') },
      { vi: 'cờ bãi biển', en: 'beach flag', note: b('Cờ báo vùng bơi an toàn hay sóng mạnh theo hệ cờ quốc tế ILS.', 'Flags showing patrolled swim zones or hazards under ILS rules.') },
      { vi: 'tổng đài 112', en: 'hotline 112', note: b('Số khẩn cấp quốc gia tiếp nhận sự cố, tìm kiếm cứu nạn tại Việt Nam.', 'Vietnam national emergency number for rescue and urgent incidents.') }
    ],
    videos: [
      vid('VTV7 KIDS', b('Kỹ năng phòng tránh đuối nước (VTV7 KIDS)', 'Drowning prevention skills (VTV7 KIDS)'), 'twdypKweTkw'),
      vid('Học trực tuyến OLM', b('Bài tập phòng tránh đuối nước (OLM)', 'Drowning prevention practice (OLM)'), 'PnXC_RhpbyI'),
      vid('Tech12h - Kênh học tập tốt nhất', b('Khoa học 4: Phòng tránh đuối nước (Tech12h)', 'Grade 4 Science: Drowning prevention (Tech12h)'), '7xm64wzY9mo'),
      vid('Trường Tiểu học Bàu Sen  - Phường Chợ Quán', b('Phòng tránh đuối nước cho học sinh tiểu học (TH Bàu Sen)', 'Grade 4 Science: Drowning prevention (TH Bau Sen)'), 'z3NO9dydpqQ'),
      search('en', b('Quy tắc an toàn nước cho trẻ em', 'Water safety rules for kids'), 'water safety rules for kids swimming pool beach'),
      search('en', b('Nhận biết cờ bãi biển và áo phao', 'Beach safety flags and life jackets for kids'), 'beach safety flags life jacket safety for kids')
    ],
    steps: {
      hook: {
        scenario: b(
          'Nghỉ hè về quê, hai anh em ra gần ao làng chơi. Anh trai đã học bơi ở bể nên rủ xuống tắm cho mát dù không có người lớn.',
          'Visiting the countryside, two siblings reach a village pond. The older brother learned pool swimming and wants to cool off with no adult around.'
        ),
        figure: figHook,
        prompt: b('Con chọn cách nào khi anh rủ xuống ao làng tắm?', 'What should you choose when invited to swim in the pond?'),
        options: [
          { text: b('Xuống tắm sát bờ vì anh đã biết bơi', 'Swim near the bank since he can swim') },
          { text: b('Từ chối, chỉ bơi nơi có người lớn', 'Say no; swim only with adults') },
          { text: b('Đeo thêm phao tay bơm hơi rồi xuống', 'Put on inflatable arm bands and jump in') }
        ],
        answer: 1,
        reveal: b(
          'Biết bơi ở bể không đảm bảo an toàn ở ao sâu, bờ trơn và vắng người lớn. Con chỉ xuống nước ở nơi được phép và có người lớn biết bơi trông.',
          'Pool swimming does not keep you safe in a deep pond with slippery banks and no adults. Only swim where allowed with a swimming adult watching.'
        )
      },
      explore: {
        widget: 's4-drowning-safety/water-safety',
        intro: b(
          'Bấm qua 2 màn: Màn 1 chọn quyết định cho 4 chỗ nước; Màn 2 xếp thứ tự việc làm khi thấy bạn chới với.',
          'Try both screens: Screen 1 decides for 4 water spots; Screen 2 orders the steps when a friend struggles.'
        ),
        tasks: [
          { id: 'check-one', auto: true, text: b('Ở Màn 1, kiểm tra đúng 1 địa điểm nước.', 'On Screen 1, judge 1 water spot correctly.') },
          { id: 'check-places', auto: true, text: b('Ở Màn 1, quyết định đúng cả 4 địa điểm.', 'On Screen 1, judge all 4 water spots right.') },
          { id: 'order-rescue', auto: true, text: b('Ở Màn 2, xếp đúng thứ tự 4 bước ứng cứu từ trên bờ.', 'On Screen 2, put all 4 shore-rescue steps in order.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Chọn nơi bơi và đồ bảo hộ', 'Safe places and gear'),
            items: [
              { svg: figSafePool.svg, alt: figSafePool.alt, text: b('Chỉ bơi nơi được phép, có cứu hộ hoặc người lớn biết bơi trông.', 'Swim only where allowed with lifeguards or a swimming adult watching.') },
              { svg: figFlags.svg, alt: figFlags.alt, text: b('Bãi biển: cờ đỏ–vàng là vùng cứu hộ; cờ đỏ báo sóng mạnh.', 'Beach: red-yellow marks lifeguard zones; red warns of strong waves.') },
              { svg: figVest.svg, alt: figVest.alt, text: b('Mặc áo phao vừa cân nặng, cài chặt; tránh dùng phao đồ chơi.', 'Wear a buckled life vest for your weight; skip toy inflatables.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Biết bơi rồi thì không đuối nước.” Sai. Đáy sông ao dễ sụt hố sâu, dòng chảy xiết hoặc chuột rút vẫn làm người biết bơi gặp nạn.',
              '“Knowing how to swim prevents drowning.” Wrong. Sudden drop-offs, strong currents or cramps can endanger swimmers too.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4dr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Gia đình con ra sông chơi, nước trông êm và nông gần bờ. Điều gì làm chỗ đó vẫn nguy hiểm?', 'At a river that looks calm and shallow near shore, what still makes it risky?'),
              options: [
                opt('Đáy sông có thể sụt sâu bất ngờ và có dòng ngầm', 'The riverbed can drop suddenly with hidden currents', 'Đúng. Mặt nước êm không cho thấy độ sâu hay dòng chảy mạnh bên dưới.', 'Right. A calm surface hides sudden drop-offs and currents underneath.', true),
                opt('Nước sông lạnh hơn nước ở bể bơi trong nhà', 'River water feels cooler than an indoor pool', 'Nhiệt độ chỉ là một yếu tố nhỏ; nguy cơ lớn nhất là hố sâu và dòng chảy ngầm.', 'Temperature is minor; sudden depth changes and currents are the main risk.'),
                opt('Sông có nhiều cá nhỏ bơi sát mép cỏ ven bờ', 'Small fish swim near the grassy river edge', 'Cá nhỏ không gây đuối nước; đáy sụt hố sâu và dòng xiết mới nguy hiểm.', 'Small fish do not cause drowning; deep drop-offs and currents do.')
              ],
              explain: b('Sông, ao tự nhiên có đáy không đều, dễ sụt hố và có dòng chảy ngầm khó thấy từ trên bờ.', 'Natural rivers and ponds have uneven beds, sudden drop-offs and unseen currents.')
            }
          },
          {
            type: 'chain',
            title: b('Nhận ra đuối nước và ứng cứu từ trên bờ', 'Spot drowning and help from shore'),
            items: [
              { svg: figSilent.svg, alt: figSilent.alt, text: b('Người đuối nước thường im lặng, không la hét hay vẫy tay được.', 'A drowning person is usually silent and cannot shout or wave.') },
              { svg: figRescue.svg, alt: figRescue.alt, text: b('Đứng trên bờ: hô to, ném vật nổi, gọi 112, 114 hoặc 115.', 'Stay ashore: shout, toss a float, call 112, 114 or 115.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: b(
              'Năm 2021, thế giới có khoảng 300 000 người tử vong do đuối nước (WHO). Việt Nam: 4 019 người, 40% là trẻ dưới 14 tuổi (Bộ Y tế–WHO, 25/7/2025).',
              'In 2021 about 300,000 people died from drowning worldwide (WHO). Vietnam: 4,019 deaths, 40% children under 14 (MoH–WHO, 25 July 2025).'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4dr-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Vì sao người đang chới với đuối nước hiếm khi la hét hay giơ tay vẫy cầu cứu?', 'Why can a drowning person rarely shout or wave their arms for help?'),
              options: [
                opt('Vì họ ngại làm phiền những người đang đứng trên bờ', 'Because they feel shy about bothering people ashore', 'Không phải do ngại; cơ thể phản xạ dồn hết sức để thở nên không nói được.', 'Not shyness; the body instinctively focuses all effort on breathing.'),
                opt('Vì miệng chìm nổi gấp để thở và tay ấn mặt nước', 'Because breathing comes first; arms press down', 'Đúng. Phản xạ bản năng buộc tay ấn nước để nâng đầu thở, không kịp nói hay vẫy.', 'Right. Instinctive arms press down to keep the mouth up to breathe, leaving no breath to shout.', true),
                opt('Vì tiếng gió ngoài trời luôn to hơn tiếng kêu cứu', 'Because outdoor wind is louder than any human voice', 'Kể cả trong bể kín gió, người đuối nước vẫn khó phát ra tiếng do miệng ngập nước.', 'Even in calm pools, a drowning person cannot shout while gasping for air.')
              ],
              explain: b('Cơ thể ưu tiên thở trước nói; hai tay theo bản năng ấn ngang mặt nước nên không thể vẫy hay kêu to.', 'Breathing comes before speech; arms instinctively press sideways on water, preventing waving or shouting.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figSafePool.svg, alt: figSafePool.alt, text: b('Chỉ bơi khi có người lớn trông.', 'Swim only with adults watching.') },
          { svg: figFlags.svg, alt: figFlags.alt, text: b('Tuân thủ cờ báo và biển cấm.', 'Obey beach flags and signs.') },
          { svg: figVest.svg, alt: figVest.alt, text: b('Áo phao vừa cỡ, cài chặt dây.', 'Fitted life vest, buckled tight.') },
          { svg: figSilent.svg, alt: figSilent.alt, text: b('Nhận ra bạn đang gặp nạn.', 'Spot a friend in trouble.') }
        ],
        links: [
          { lesson: 's3-fire-safety', note: b('Bài Phòng tránh hoả hoạn: hô to gọi người lớn và gọi 114. Sự cố sông nước cũng báo người lớn và gọi 112, 114, 115.', 'Fire safety: alert adults and call 114. Water incidents also alert adults and call 112, 114 or 115.') },
          { lesson: 's3-school-safety', note: b('Bài An toàn ở trường: nhận biết chỗ trơn trượt, nguy hiểm trước khi đến gần. Gần ao hồ, sông biển cũng cần quan sát trước.', 'School safety: spot hazards before going near. Do the same near ponds, rivers and beaches.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4dr-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Minh đeo phao tay bơm hơi rồi bảo: "Có phao này rồi nên ra chỗ sâu cũng yên tâm." Minh nhầm ở đâu?', 'Minh wears inflatable arm bands and says: "Now deep water is totally safe." What is his mistake?'),
            figure: figVest,
            options: [
              opt('Phao tay có thể xì hơi hoặc tuột, không thay áo phao', 'Arm bands can deflate or slip off, unlike a vest', 'Đúng. Phao bơm hơi là đồ chơi, dễ xì hơi hay tuột khỏi tay nên không dùng thay đồ cứu sinh.', 'Right. Inflatable toys can leak or slip off and are not lifesaving gear.', true),
              opt('Phao tay quá nặng nên kéo người chìm xuống đáy bể', 'Arm bands are too heavy and pull swimmers down', 'Phao tay chứa khí nên nhẹ, nhưng nó dễ xì hơi, tuột tay và không giữ đầu nổi ổn định.', 'Arm bands are light, but they can deflate, slip off or fail to keep your head up.'),
              opt('Phao tay chỉ dùng được khi trời có nắng ấm áp', 'Arm bands only work when the weather is sunny', 'Thời tiết không phải nguyên nhân; phao bơm hơi vốn không phải thiết bị cứu sinh đạt chuẩn.', 'Weather is not the issue; inflatable toys are never certified lifesaving gear.')
            ],
            explain: b('Phao tay hay phao tròn bơm hơi chỉ là đồ chơi, dễ xì hơi hoặc tuột; cần áo phao đúng cỡ và người lớn trông.', 'Inflatable arm bands and rings are toys that can leak or slip; use a fitted life vest and adult supervision.')
          },
          {
            id: 's4dr-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Gia đình con ra bãi biển thấy cắm cờ đỏ đơn theo hệ cờ quốc tế ILS. Gia đình nên quyết định thế nào?', 'At a beach flying a single red ILS flag, what should your family decide?'),
            options: [
              opt('Xuống bơi bình thường vì biển có cắm cờ trang trí', 'Swim normally since the flag is just decoration', 'Cờ đỏ là biển báo nguy hiểm cao, không phải cờ trang trí.', 'A red flag is a high-hazard warning, not decoration.'),
              opt('Không xuống bơi vì sóng lớn và dòng chảy rất mạnh', 'Stay out: rough surf and strong currents', 'Đúng. Theo hệ cờ ILS, cờ đỏ báo nguy hiểm cao (sóng lớn, dòng mạnh), không nên xuống nước.', 'Right. Under ILS rules, a red flag signals high hazard and discourages entering the water.', true),
              opt('Chỉ trẻ em mặc áo phao mới được ra xa bờ chơi', 'Only children in vests may swim far from shore', 'Khi cờ đỏ cảnh báo nguy hiểm cao, mọi người đều nên ở trên bờ an toàn.', 'When a red flag warns of high hazard, everyone should stay safely ashore.')
            ],
            explain: b('Theo hệ cờ ILS: cờ nửa đỏ nửa vàng báo vùng bơi có cứu hộ; cờ đỏ báo sóng mạnh nguy hiểm, nên ở trên bờ.', 'Under ILS flags: red-over-yellow marks lifeguard zones; red warns of high hazard, so stay ashore.')
          },
          {
            id: 's4dr-p3',
            type: 'classify',
            kind: 'explain',
            prompt: b('Phân loại các việc sau thành Nên làm hay Không nên làm khi đi chơi gần nơi có nước.', 'Sort each action into Safe to do or Do not do near water.'),
            buckets: [
              { id: 'do', label: b('Nên làm', 'Safe to do') },
              { id: 'dont', label: b('Không nên làm', 'Do not do') }
            ],
            items: [
              { text: b('Đăng ký lớp học bơi có thầy cô hướng dẫn', 'Join swimming lessons with a trained coach'), bucket: 'do', feedback: b('Học bơi bài bản cùng người lớn giúp tăng kỹ năng an toàn dưới nước.', 'Proper swimming lessons with adults build vital water safety skills.') },
              { text: b('Rủ bạn tự ra hố nước công trình tắm mát', 'Sneak with friends to swim in a construction pit'), bucket: 'dont', feedback: b('Hố công trình có bờ dốc, đáy sâu và không có cứu hộ, cực kỳ nguy hiểm.', 'Construction pits have steep banks, deep water and no rescue support.') },
              { text: b('Cài đủ khoá áo phao khi ngồi đò qua sông', 'Buckle all life-vest straps on a river boat'), bucket: 'do', feedback: b('Đi đò, thuyền phải mặc áo phao đúng cỡ và cài đủ khoá an toàn.', 'Always wear a properly buckled life vest on boats and ferries.') },
              { text: b('Đùa nghịch đẩy bạn xuống bể bơi cho vui', 'Push a friend into the pool as a joke'), bucket: 'dont', feedback: b('Đẩy bạn bất ngờ dễ làm sặc nước hoặc va đầu vào thành bể.', 'Pushing can cause sudden water inhalation or a head injury on the pool edge.') }
            ],
            explain: b('Luôn tuân thủ quy định an toàn, mặc áo phao khi đi thuyền và không chơi gần hố sâu hay xô đẩy quanh bể.', 'Follow water safety rules, wear life vests on boats, and never play near deep pits or push near pools.')
          },
          {
            id: 's4dr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Ở bể bơi, con thấy một bạn nhỏ đầu chìm rồi nổi liên tục, mắt mở to nhưng không hề kêu la. Con nên làm gì?', 'At the pool, a child bobs up and down with wide eyes and makes no sound. What should you do?'),
            figure: figSilent,
            options: [
              opt('Bỏ qua vì nếu gặp nạn bạn ấy đã hét to lên rồi', 'Ignore it because someone in trouble would shout', 'Sai lầm rất hay gặp: người đang đuối nước thường không thể kêu cứu.', 'Common mistake: a drowning person usually cannot shout for help.'),
              opt('Đứng xem thêm hai phút xem bạn có tự bơi vào không', 'Watch for two minutes to see if they swim back', 'Người đuối nước chỉ chới với khoảng 20–60 giây trước khi chìm; không được chờ.', 'A drowning person may struggle for only 20–60 seconds; never wait.'),
              opt('Báo ngay nhân viên cứu hộ và người lớn gần nhất', 'Alert the lifeguard and nearest adult now', 'Đúng. Đó là dấu hiệu đuối nước lặng lẽ, cần gọi cứu hộ và người lớn ngay lập tức.', 'Right. Those are signs of silent drowning; alert the lifeguard and adults at once.', true)
            ],
            explain: b('Đuối nước thường diễn ra lặng lẽ trong 20–60 giây, nên thấy dấu hiệu chới với phải báo cứu hộ ngay.', 'Drowning is often silent and lasts 20–60 seconds, so alert lifeguards immediately.')
          },
          {
            id: 's4dr-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Thấy bạn trượt chân xuống mương sâu, Hùng định nhảy ùm xuống kéo bạn lên. Hùng làm vậy sai ở đâu?', 'A friend slips into a deep canal and Hung plans to jump in to pull them out. Why is that wrong?'),
            options: [
              opt('Người hoảng loạn dễ bám ghì làm cả hai cùng chìm', 'A panicking swimmer can pull the rescuer down too', 'Đúng. Khi chưa được huấn luyện cứu đuối, nhảy xuống rất dễ bị người hoảng loạn ghì chìm theo.', 'Right. Without rescue training, jumping in risks both people being pulled under.', true),
              opt('Hùng chưa kịp cởi giày thể thao trước khi nhảy xuống', 'Hung has not taken off his sneakers before jumping', 'Dù cởi giày, trẻ em chưa qua huấn luyện vẫn tuyệt đối không nhảy xuống cứu người.', 'Even barefoot, untrained children must never jump in to rescue someone.'),
              opt('Nước mương đục nên làm bẩn hết quần áo đi học', 'Canal water is muddy and will stain school clothes', 'Vấn đề không phải bẩn quần áo mà là nguy hiểm tính mạng cho cả hai người.', 'Muddy clothes do not matter; the real danger is both people drowning.')
            ],
            explain: b('Không tự nhảy xuống nước cứu người; hãy đứng chắc trên bờ hô to, ném vật nổi và gọi 112, 114 hoặc 115.', 'Never jump in to rescue; stay safely ashore, shout, throw a float, and call 112, 114 or 115.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng quy tắc an toàn nước vào những tình huống con có thể gặp thật.', 'Apply water safety rules to real situations you may face.'),
        questions: [
          {
            id: 's4dr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Giả sử nhãn áo phao ghi cỡ S (15–20 kg), M (20–30 kg), L (30–40 kg). Con nặng 34 kg, em nặng 24 kg. Chọn cặp áo nào?', 'Suppose vest tags read S (15–20 kg), M (20–30 kg), L (30–40 kg). You weigh 34 kg and your sibling weighs 24 kg. Which pair fits?'),
            figure: figVestLabels,
            options: [
              opt('Con mặc cỡ M, em mặc cỡ S cho gọn nhẹ', 'You wear M and your sibling wears S to stay light', 'Cả hai áo đều chật so với cân nặng, sẽ không đủ sức nâng nổi an toàn.', 'Both vests are too small for your weights and will not float you safely.'),
              opt('Cả hai cùng mặc cỡ L để dùng chung được lâu', 'Both wear size L so the vests last longer', 'Áo cỡ L quá rộng với em 24 kg, xuống nước dễ tuột qua đầu rất nguy hiểm.', 'Size L is too loose for a 24 kg child and can slip over their head in water.'),
              opt('Con mặc cỡ L, em mặc cỡ M rồi cài chặt khoá', 'You wear L and your sibling wears M, buckled snug', 'Đúng. 34 kg thuộc 30–40 kg (cỡ L) và 24 kg thuộc 20–30 kg (cỡ M), cài chặt khoá.', 'Right. 34 kg fits 30–40 kg (L) and 24 kg fits 20–30 kg (M), buckled snugly.', true)
            ],
            explain: b('Chọn đúng cỡ áo phao theo cân nặng thực tế (34 kg → L, 24 kg → M) giúp áo ôm vừa, không tuột khi xuống nước.', 'Matching each vest to actual weight (34 kg → L, 24 kg → M) keeps it snug and safe.')
          },
          {
            id: 's4dr-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Ở bài Phòng tránh hoả hoạn, con nhớ số 114 khi có cháy. Khi gặp sự cố đuối nước trên sông, con báo người lớn và gọi số nào?', 'In Fire Safety you learned 114 for fires. For a river drowning emergency, after alerting adults, which numbers reach rescue help?'),
            options: [
              opt('112 (số chung), 114 (cứu nạn) hoặc 115 (cấp cứu)', '112 (general), 114 (rescue), or 115 (medical)', 'Đúng. Tổng đài 112 (Nghị định 200/2025/NĐ-CP) liên thông với 114 và 115, hoạt động miễn phí 24/7.', 'Right. Hotline 112 connects with 114 and 115 and operates free 24/7.', true),
              opt('Chỉ gọi số 113 vì mọi việc đều gọi một số đó', 'Only call 113 because one number handles everything', '113 là công an trật tự; với sự cố cứu nạn sông nước và cấp cứu, gọi 112, 114 hoặc 115.', '113 is general police; for water rescue and medical aid, call 112, 114 or 115.'),
              opt('Không cần gọi số nào, chỉ chờ người đi qua giúp', 'Do not call any number; just wait for passers-by', 'Mỗi giây đều quý; phải vừa hô to gọi người lớn quanh đó vừa gọi số khẩn cấp ngay.', 'Every second counts; shout for nearby adults and dial emergency numbers right away.')
            ],
            explain: b('Giống ứng phó cháy nổ, gặp sự cố nước con bình tĩnh báo người lớn và gọi 112, 114 hoặc 115.', 'Just like fire emergencies, alert adults and dial 112, 114 or 115 for water incidents.')
          },
          {
            id: 's4dr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Ở bể bơi, một người lớn ngồi trên ghế nhưng cúi xem điện thoại suốt lúc trẻ đang bơi. Vì sao trông như vậy chưa an toàn, và cần thay đổi điều gì?', 'At a pool, an adult sits nearby but keeps looking at a phone while children swim. Why is that unsafe, and what should change?'),
            points: [
              b('Đuối nước thường diễn ra lặng lẽ trong 20–60 giây, cúi xem điện thoại dễ không kịp thấy.', 'Drowning is often silent and takes 20–60 seconds, so a distracted adult can miss it.'),
              b('Theo WHO, giám sát an toàn phải gần trẻ, liên tục và tập trung nhìn mặt nước.', 'Under WHO guidance, safe supervision is close, continuous and focused on the water.'),
              b('Người lớn cần cất điện thoại hoặc nhờ người lớn khác biết bơi thay phiên trông trực tiếp.', 'The adult should put the phone away or hand direct watching to another swimming adult.')
            ],
            model: b(
              'Trông trẻ mà cúi xem điện thoại chưa an toàn vì đuối nước diễn ra rất lặng lẽ chỉ trong 20–60 giây. Người lớn cần cất điện thoại, đứng gần và nhìn liên tục vào trẻ đang bơi, hoặc bàn giao rõ cho người lớn khác trông thay.',
              'Watching while looking at a phone is unsafe because drowning can happen silently in 20–60 seconds. The adult must put the phone away, stay close and keep constant eyes on swimmers, or hand supervision clearly to another adult.'
            ),
            explain: b('Chỉ ngồi gần là chưa đủ: giám sát chủ động đòi hỏi gần trẻ, liên tục và không bị điện thoại hay việc khác làm phân tâm.', 'Simply sitting nearby is not enough: active supervision requires staying close, watching continuously, and avoiding phone distractions.')
          }
        ],
        mission: b(
          'Cùng bố mẹ kiểm tra xem gần nhà có ao hồ, bể nước nào cần che chắn không và đọc lại 3 số 112, 114, 115.',
          'With your parents, check if any nearby ponds or water tanks need covers and review 112, 114 and 115.'
        )
      },
      review: {
        cards: [
          { id: 's4dr-r1', front: b('Khi nào con mới được xuống bơi?', 'When is it safe for you to swim?'), back: b('Ở nơi được phép bơi, có cứu hộ hoặc người lớn biết bơi trông.', 'Where swimming is allowed, with lifeguards or a swimming adult watching.') },
          { id: 's4dr-r2', front: b('Cờ nửa đỏ nửa vàng và cờ đỏ trên bãi biển (hệ ILS) báo gì?', 'What do red-over-yellow and red ILS beach flags mean?'), back: b('Cờ đỏ–vàng: vùng bơi có cứu hộ; cờ đỏ: sóng dòng mạnh, nguy hiểm.', 'Red-yellow: lifeguard swim zone; red: high hazard, stay out.') },
          { id: 's4dr-r3', front: b('Vì sao phao tay bơm hơi không thay được áo phao?', 'Why can inflatable arm bands not replace a life vest?'), back: b('Phao bơm hơi là đồ chơi, dễ xì hơi hoặc tuột; áo phao đúng cân nặng mới an toàn.', 'Inflatables are toys that can leak or slip; a weight-fitted life vest is safer.') },
          { id: 's4dr-r4', front: b('Người đang đuối nước trông như thế nào?', 'What does a drowning person usually look like?'), back: b('Thường im lặng, miệng chìm nổi gấp, tay ấn mặt nước, không kêu hay vẫy.', 'Usually quiet, mouth bobbing, arms pressing water, unable to shout or wave.') },
          { id: 's4dr-r5', front: b('Thấy bạn chới với dưới nước, con làm gì và không làm gì?', 'What do you do—and never do—if a friend struggles in water?'), back: b('Hô to gọi người lớn, ném vật nổi, gọi 112, 114 hoặc 115; không tự nhảy xuống.', 'Shout for adults, toss a float, call 112, 114 or 115; never jump in.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

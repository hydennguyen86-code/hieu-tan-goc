/* KHTN 9, Bài 18–19. Compare observable properties and virtual reactions. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', COPPER = '#b45309', BLUE = '#1d4ed8', GREEN = '#0f766e', RED = '#b91c1c', MUTED = '#475569';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, fill, size) {
    return T(x, y, vi, en, { fill: fill || INK, size: size || 21, weight: 800 });
  }
  function rect(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function beaker(cx, solution, metal, bubbles) {
    var x = cx - 64;
    var s = '<path d="M' + x + ' 87h128v49a12 12 0 0 1-12 12h-104a12 12 0 0 1-12-12z" fill="' + solution + '"/>' +
      '<path d="M' + x + ' 55v81a12 12 0 0 0 12 12h104a12 12 0 0 0 12-12V55" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
      rect(cx - 16, 123, 32, 13, metal, MUTED);
    if (bubbles) {
      [[-4, 115, 4], [10, 100, 5], [-6, 92, 6], [4, 72, 7]].forEach(function (b) {
        s += '<circle class="hydrogen-bubble" cx="' + (cx + b[0]) + '" cy="' + b[1] + '" r="' + b[2] +
          '" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>';
      });
    }
    return s;
  }
  var physical = card('<path d="M60 117H156C182 117 192 98 192 83" fill="none" stroke="#475569" stroke-width="27" stroke-linecap="round"/>' +
    '<path d="M152 117C182 117 192 98 192 83" fill="none" stroke="#d97706" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M219 119H339" stroke="#b45309" stroke-width="4"/>' + label(200, 36, 'Lõi đồng', 'Copper core', COPPER) +
    label(200, 169, 'Dẫn điện', 'Conducts electricity', GREEN), 209);
  var oxide = card(rect(49, 66, 114, 76, '#fdba74', COPPER) + KL.svg.arrow(179, 104, 219, 104, GREEN) +
    rect(236, 66, 114, 76, '#334155', INK) + label(106, 113, 'Cu', 'Cu', COPPER) +
    label(293, 113, 'CuO', 'CuO', '#ffffff') + label(200, 181, '2Cu + O₂ → 2CuO', '2Cu + O₂ → 2CuO', INK), 211);
  var acid = card(beaker(105, '#eff6ff', '#94a3b8', true) + beaker(295, '#eff6ff', '#b45309', false) +
    label(105, 38, 'Zn + HCl', 'Zn + HCl', BLUE) + label(295, 38, 'Cu + HCl', 'Cu + HCl', COPPER) +
    label(105, 181, 'Có H₂', 'H₂ forms', BLUE) + label(295, 181, 'Không có H₂', 'No H₂', MUTED), 221);
  var displacement = card(beaker(105, '#bfdbfe', '#94a3b8', false) + beaker(295, '#dcfce7', '#b45309', false) +
    KL.svg.arrow(171, 106, 226, 106, GREEN) + label(105, 38, 'Fe + CuSO₄', 'Fe + CuSO₄', BLUE) +
    label(295, 38, 'FeSO₄ + Cu', 'FeSO₄ + Cu', GREEN) + label(200, 180, 'Đồng bám trên sắt', 'Copper coats the iron', COPPER), 221);

  var series = card((function () {
    var symbols = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
    var s = label(200, 31, 'Dãy hoạt động hoá học', 'Metal activity series', GREEN);
    symbols.forEach(function (symbol, index) {
      var x = 16 + (index % 6) * 62;
      var y = index < 6 ? 80 : 160;
      var fill = symbol === 'H' ? '#fef3c7' : index < 8 ? '#dbeafe' : '#f1f5f9';
      var ink = symbol === 'H' ? COPPER : index < 8 ? BLUE : MUTED;
      s += '<g data-series="' + symbol + '">' + rect(x, y, 56, 44, fill, ink) +
        label(x + 28, y + 29, symbol, symbol, ink, 20) + '</g>';
    });
    return s + KL.svg.arrow(22, 138, 375, 138, GREEN) + KL.svg.arrow(22, 220, 375, 220, GREEN) +
      label(200, 253, 'Hoạt động giảm dần', 'Activity decreases', GREEN, 18) +
      rect(10, 295, 119, 92, '#f1f5f9', MUTED) + label(69, 325, 'Oxygen', 'Oxygen', MUTED, 18) +
      label(69, 352, 'Cu → CuO', 'Cu → CuO', MUTED, 18) +
      rect(141, 295, 119, 92, '#eff6ff', BLUE) + label(200, 325, 'HCl', 'HCl', BLUE, 18) +
      label(200, 352, 'Zn → H₂', 'Zn → H₂', BLUE, 18) +
      rect(272, 295, 119, 92, '#ecfdf5', GREEN) + label(332, 325, 'Muối', 'Salt', GREEN, 18) +
      label(332, 362, 'Fe đẩy Cu', 'Fe displaces Cu', GREEN, 18);
  })(), 405);

  var figPhysical = { svg: physical, alt: q('Hình cắt một đoạn dây điện cho thấy lớp vỏ bọc và lõi đồng bên trong.', 'A cutaway of a wire shows the insulation and the copper core.'),
    text: q('Đồng dẫn điện. Kim loại thường dẫn nhiệt, dễ dát mỏng hoặc kéo sợi và có ánh kim.',
      'Copper conducts electricity. Metals generally conduct heat, can be shaped or drawn into wire, and have a metallic shine.') };
  var figOxide = { svg: oxide, alt: q('Tấm đồng màu cam phủ lớp copper(II) oxide sẫm màu. Phương trình là 2Cu + O₂ → 2CuO.',
    'An orange copper plate develops a dark copper(II) oxide coating. Equation: 2Cu + O₂ → 2CuO.'),
    text: q('Nhiều kim loại phản ứng với oxygen tạo oxide. Khi đun nóng trong oxygen, đồng tạo CuO.',
      'Many metals react with oxygen to form oxides. When heated in oxygen, copper forms CuO.') };
  var figAcid = { svg: acid, alt: q('Cốc Zn trong HCl có bọt H₂. Cốc Cu trong HCl không có bọt.',
    'The Zn beaker in HCl has H₂ bubbles. The Cu beaker in HCl has no bubbles.'),
    text: q('Zn đứng trước H nên giải phóng H₂ trong HCl loãng. Cu đứng sau H.',
      'Zn is before H, so it releases H₂ in dilute HCl. Cu is after H.') };
  var figSalt = { svg: displacement, alt: q('Sắt trong dung dịch CuSO₄ màu xanh. Sau phản ứng, đồng nâu đỏ bám vào sắt.',
    'Iron sits in blue CuSO₄ solution. After reaction, reddish-brown copper coats the iron.'),
    text: q('Fe hoạt động mạnh hơn Cu. Fe đẩy Cu ra khỏi dung dịch copper(II) sulfate.',
      'Fe is more reactive than Cu. Fe displaces Cu from copper(II) sulfate solution.') };

  function mc(id, kind, prompt, correct, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: explain }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  /* Added 12/12/2026 (idea only from OpenSciEd, CC BY-NC 4.0: linking metal properties to everyday objects and predicting displacement; words and pictures our own) */
  var ORANGE = '#ea580c', SILVER = '#cbd5e1', SILVER_D = '#94a3b8';
  /* Three everyday objects, one property each (copper wire / conductivity is already in figPhysical). */
  var dailyUses = card(
    [12, 140, 268].map(function (x) { return '<rect x="' + x + '" y="22" width="120" height="206" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>'; }).join('') +
    /* 1. aluminium pot on a flame, heat rising */
    '<g class="use-pot"><path d="M40 118h64v34a8 8 0 0 1-8 8h-48a8 8 0 0 1-8-8z" fill="' + SILVER + '" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<path d="M34 118h76M28 124h12M104 124h12" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M56 176l6-12 6 12zM70 176l6-14 6 14zM84 176l6-12 6 12z" fill="' + ORANGE + '"/>' +
    [52, 72, 92].map(function (x) { return '<path d="M' + x + ' 110q-6-7 0-14t0-14" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '</g>' +
    /* 2. polished stainless steel spoon with a bright highlight */
    '<g class="use-spoon"><ellipse cx="200" cy="114" rx="22" ry="30" fill="' + SILVER + '" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<rect x="196" y="142" width="8" height="38" rx="4" fill="' + SILVER_D + '" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<ellipse cx="192" cy="104" rx="6" ry="12" fill="#ffffff"/>' +
    '<path d="M226 88v16M218 96h16M168 128v12M162 134h12" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/></g>' +
    /* 3. a roll of aluminium foil with a thin sheet pulled out */
    '<g class="use-foil"><rect x="294" y="90" width="68" height="20" rx="10" fill="' + SILVER + '" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<path d="M298 106 L294 176 L358 170 L360 106 Z" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="1.5"/>' +
    '<path d="M302 124l20 6 18-4 16 5M300 146l22 4 16-5 18 4" fill="none" stroke="' + SILVER_D + '" stroke-width="1.5"/></g>' +
    T(72, 46, 'Nồi nhôm', 'Aluminium pot', { size: 18, weight: 800, fill: INK }) +
    T(200, 46, 'Thìa inox', 'Steel spoon', { size: 18, weight: 800, fill: INK }) +
    T(328, 46, 'Giấy nhôm', 'Aluminium foil', { size: 18, weight: 800, fill: INK }) +
    T(72, 204, 'Dẫn nhiệt', 'Conducts heat', { size: 18, weight: 800, fill: RED }) +
    T(200, 204, 'Ánh kim', 'Metallic lustre', { size: 18, weight: 800, fill: BLUE }) +
    T(328, 204, 'Tính dẻo', 'Malleable', { size: 18, weight: 800, fill: GREEN }), 240);
  /* What-if on check-salt: Fe in CuSO₄ (copper-coated, left) -> swap to Zn (right, only "?": no copper layer, no bubbles drawn). */
  var zincSaltQ = card(beaker(105, '#bfdbfe', COPPER, false) + beaker(295, '#bfdbfe', SILVER_D, false) +
    KL.svg.arrow(176, 106, 224, 106, ORANGE) +
    label(105, 38, 'Fe + CuSO₄', 'Fe + CuSO₄', BLUE, 19) + label(295, 38, 'Zn + CuSO₄: ?', 'Zn + CuSO₄: ?', INK, 19) +
    '<text x="295" y="114" text-anchor="middle" font-size="30" font-weight="800" fill="' + ORANGE + '">?</text>' +
    label(200, 186, 'Đổi Fe → Zn', 'Swap Fe → Zn', ORANGE, 18), 221);

  KL.registerLesson({
    id: 'c9-metals', version: 7, minutes: 25,
    summary: q('Vì sao sắt đẩy được đồng ra khỏi dung dịch muối đồng? Dãy hoạt động hoá học giúp con dự đoán.',
      'Why can iron displace copper from a copper salt solution? Use the activity series to predict it.'),
    terms: [q('ánh kim', 'metallic lustre'), q('tính dẻo', 'malleability'), q('oxide kim loại', 'metal oxide'),
      q('dãy hoạt động hoá học', 'metal activity series'), q('phản ứng thế', 'displacement reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Ứng dụng vật lí, phản ứng đẩy kim loại và mẹo nhớ dãy', en: 'Physical uses, metal displacement, and reactivity tips' },
        url: 'https://www.youtube.com/watch?v=JlcuZZjkokI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất vật lí của kim loại: dẻo, dẫn điện, ánh kim', en: 'Physical properties of metals: ductility, conductivity' },
        url: 'https://www.youtube.com/watch?v=S63mx47_szg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phản ứng của kim loại với oxygen, phi kim, acid và muối', en: 'Metal reactions with oxygen, nonmetals, acids, and salts' },
        url: 'https://www.youtube.com/watch?v=Wh9jD9cBagc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Kim loại đẩy nhau khỏi dung dịch muối', 'Metal displacement from salt solutions'),
        url: 'https://www.youtube.com/results?search_query=metal+reactivity+series+iron+copper+displacement' }
    ],
    steps: {
      hook: {
        scenario: q('Một chiếc đinh sắt nằm trong dung dịch muối đồng màu xanh. Con đoán mặt đinh sẽ thay đổi thế nào?',
          'An iron nail sits in a blue copper salt solution. What change do you predict on its surface?'),
        prompt: q('Chất gì có thể bám trên đinh?', 'What might coat the nail?'),
        options: [{ text: q('Đồng', 'Copper') }, { text: q('Sắt mới', 'More iron') }, { text: q('Không có lớp mới', 'No new coating') }],
        answer: 0,
        reveal: q('Fe đẩy Cu ra khỏi dung dịch. Đồng tạo thành lớp màu nâu đỏ trên đinh.', 'Fe displaces Cu from the solution. Copper forms a reddish-brown layer on the nail.')
      },
      explore: {
        intro: q('Con chọn từng cặp chất và quan sát cốc mô phỏng. So sánh hai kết quả trong mỗi nhóm.',
          'Choose each pair and look at the virtual beaker. Compare the two results in each group.'),
        widget: 'c9-metals/metal-lab',
        tasks: [
          { id: 'zinc-acid', auto: true, text: q('Chọn Zn + HCl. Mô hình có bọt khí không?', 'Choose Zn + HCl. Does the model show bubbles?') },
          { id: 'copper-acid', auto: true, text: q('Chọn Cu + HCl. Kết quả có giống Zn không?', 'Choose Cu + HCl. Is the outcome the same as for Zn?') },
          { id: 'iron-salt', auto: true, text: q('Chọn Fe + CuSO₄. Chất nào bám trên sắt?', 'Choose Fe + CuSO₄. What coats the iron?') },
          { id: 'copper-salt', auto: true, text: q('Chọn Cu + FeSO₄. Cu có đẩy Fe ra không?', 'Choose Cu + FeSO₄. Does Cu displace Fe?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ dây đồng đến lớp oxide', 'From copper wire to a layer of oxide'), items: [figPhysical, figOxide] },
          { type: 'figure', id: 'c9-met-chain-daily-uses', svg: dailyUses,
            alt: q('Ba ô minh hoạ nồi nhôm dẫn nhiệt, thìa inox có ánh kim sáng bóng và cuộn giấy nhôm có tính dẻo dễ dát mỏng.', 'Three panels showing an aluminium pot conducting heat, a stainless steel spoon with metallic lustre, and malleable aluminium foil.'),
            caption: q('Nhờ dẫn nhiệt, ánh kim và tính dẻo dễ dát mỏng, kim loại được dùng làm nồi nhôm, thìa inox và giấy nhôm.', 'Heat conduction, metallic lustre, and malleability make metals ideal for aluminium pots, stainless steel spoons, and foil.') },
          { type: 'chain', title: q('Dựa vào dãy để dự đoán', 'Use the series to predict'), items: [figAcid, figSalt] },
          { type: 'figure', svg: series, alt: q('Đọc hàng trên rồi hàng dưới từ trái qua phải. Dãy K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au.',
            'Read the top row, then the bottom row, from left to right: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au.') },
          { type: 'text', text: q('K, Na, Ca phản ứng với nước ở nhiệt độ thường. Trong dung dịch muối, các kim loại này có thể phản ứng với nước. Vì vậy, con cần xét riêng chúng.',
            'K, Na and Ca react with water at room temperature. They can react with water in salt solutions, so treat them as separate cases.') },
          { type: 'callout', kind: 'myth', text: q('Dãy này xếp theo mức hoạt động hoá học. Kim loại dẫn điện tốt như Cu vẫn có thể đứng sau Fe.',
            'The series is ordered by chemical reactivity. Copper conducts electricity well even though it is below iron in the series.') },
          { type: 'callout', kind: 'myth', text: q('H là mốc so sánh. Kim loại đứng trước H có thể giải phóng H₂ trong HCl loãng. Kim loại đứng sau H như Cu không làm được vậy.',
            'H is a reference point. Metals before H can release H₂ in dilute HCl. Metals after H, such as Cu, do not.') },
          { type: 'callout', kind: 'warning', text: q('Con chỉ quan sát mô phỏng ở nhà. Thí nghiệm với acid hay nhiệt phải làm cùng bố mẹ hoặc thầy cô. Không thử với lửa hoặc điện lưới.',
            'Use only the simulation at home. Acid or heat experiments must be done with a parent or teacher. Do not use fire or wall power.') },
          { type: 'callout', kind: 'model', text: q('Mô phỏng cho thấy có phản ứng hay không. Tốc độ thật còn phụ thuộc nhiệt độ, nồng độ và lớp phủ trên kim loại.',
            'The model shows whether a reaction happens. The real rate also depends on temperature, concentration and coatings on the metal.') },
          { type: 'check', question: mc('check-salt', 'explain', q('Fe đứng trước Cu. Khi Fe gặp dung dịch CuSO₄, chất gì bám vào Fe?',
            'Fe is before Cu. What coats Fe when it meets CuSO₄ solution?'),
            q('Đồng', 'Copper'), [
              [q('Kẽm', 'Zinc'), q('Dung dịch ban đầu chứa ion đồng, không chứa kẽm.', 'The starting solution contains copper ions, not zinc ions.')],
              [q('Bạc', 'Silver'), q('Chỉ các ion đồng có sẵn có thể tạo đồng ở đây.', 'Copper ions already in the solution are what form copper here.')]
            ], q('Fe đẩy Cu ra. Đồng bám trên sắt.', 'Fe displaces Cu. Copper coats the iron.')) }
        ]
      },
      summary: {
        figure: { svg: series, alt: q('Dãy hoạt động giảm dần gồm K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. H là mốc. Ba ô dưới nêu ví dụ với oxygen, HCl và muối đồng.',
          'Decreasing activity: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. H is a reference. Examples below show reactions with oxygen, HCl and a copper salt.') },
        keyPoints: [
          { svg: physical, alt: figPhysical.alt, text: q('Đồng dẫn điện và kéo được thành sợi.', 'Copper conducts electricity and can be drawn into wire.') },
          { svg: oxide, alt: figOxide.alt, text: q('Nhiều kim loại tạo oxide khi phản ứng với oxygen.', 'Many metals form oxides when they react with oxygen.') },
          { svg: acid, alt: figAcid.alt, text: q('Zn đẩy được hydrogen khỏi HCl loãng.', 'Zn releases hydrogen from dilute HCl.') },
          { svg: displacement, alt: figSalt.alt, text: q('Fe đẩy Cu ra khỏi dung dịch CuSO₄.', 'Fe displaces Cu from CuSO₄ solution.') }
        ]
      ,
        links: [{"lesson":"p8-circuits","note":{"vi":"Tính dẫn điện và tính dẻo của kim loại như đồng giải thích vì sao chúng được chọn làm dây dẫn trong mạch điện.","en":"Conductivity and ductility explain why metals like copper are chosen for circuit wires."}},{"lesson":"c8-acids-bases","note":{"vi":"Phản ứng của kim loại với dung dịch acid nối trực tiếp với kiến thức acid ở Hoá học 8.","en":"Metal reactions with acids build directly on Grade 8 acids and bases."}}]
      },
      practice: {
        questions: [
          mc('p-series', 'explain', q('Trong ba kim loại Fe, Cu, Ag, kim loại nào đứng trước H?', 'Which of Fe, Cu and Ag is before H?'),
            q('Sắt, Fe', 'Iron, Fe'), [
              [q('Đồng, Cu', 'Copper, Cu'), q('Cu nằm ngay sau H.', 'Cu is directly after H.')],
              [q('Bạc, Ag', 'Silver, Ag'), q('Ag đứng sau cả H và Cu.', 'Ag is after both H and Cu.')]
            ], q('Fe đứng trước H. Cu và Ag đều đứng sau.', 'Fe is before H. Cu and Ag are after it.')),
          mc('p-mistake', 'find-error', q('Một bạn nói Cu dẫn điện tốt nên đẩy được Fe khỏi FeSO₄. Bạn ấy nhầm hai tính chất nào?',
            'A friend says Cu conducts so well that it displaces Fe from FeSO₄. Which properties did they confuse?'),
            q('Dẫn điện và hoạt động hoá học', 'Conductivity and chemical reactivity'), [
              [q('Dẫn nhiệt và khả năng kéo sợi', 'Heat conduction and ductility'), q('Bạn ấy dùng khả năng dẫn điện để đoán một phản ứng hoá học.', 'Your friend used electrical conductivity to predict a reaction.')],
              [q('Ánh kim và tính dẫn nhiệt', 'Lustre and heat conduction'), q('Hai tính chất này không phải căn cứ để dự đoán phản ứng thế.', 'Neither of these properties predicts displacement.')]
            ], q('Cu dẫn điện tốt nhưng đứng sau Fe. Dùng dãy hoạt động để dự đoán phản ứng thế.',
              'Cu conducts electricity well but is below Fe. Use the activity series to predict displacement.')),
          mc('p-replace', 'what-if', q('Nếu đổi Zn thành Ag trong mô phỏng với HCl loãng, bọt hydrogen sẽ thế nào?',
            'If you replace Zn with Ag in the dilute HCl model, what happens to the hydrogen bubbles?'),
            q('Không xuất hiện', 'They do not appear'), [
              [q('Nhiều bọt hơn Zn', 'More bubbles than with Zn'), q('Ag nằm sau H, không giải phóng H₂ với HCl loãng.', 'Ag is after H and does not release H₂ with dilute HCl.')],
              [q('Vẫn xuất hiện như Zn', 'The same as with Zn'), q('Zn và Ag nằm về hai phía của H.', 'Zn and Ag are on opposite sides of H.')]
            ], q('Ag đứng sau H nên không giải phóng H₂ trong HCl loãng.', 'Ag is after H, so it does not release H₂ in dilute HCl.')),
          mc('p-oxide', 'explain', q('Lớp màu đen tạo thành khi đồng phản ứng với oxygen trong ví dụ là gì?',
            'What is the dark layer that forms when copper reacts with oxygen in the example?'),
            q('Copper(II) oxide', 'Copper(II) oxide'), [
              [q('Copper(II) sulfate', 'Copper(II) sulfate'), q('Trong ví dụ chỉ có đồng và oxygen, không có nguồn sulfate.', 'The example contains only copper and oxygen, with no source of sulfate.')],
              [q('Sodium chloride', 'Sodium chloride'), q('Đồng và oxygen tạo oxide của đồng.', 'Copper and oxygen form an oxide of copper.')]
            ], q('Đồng phản ứng với oxygen tạo CuO, là copper(II) oxide.', 'Copper reacts with oxygen to form CuO, which is copper(II) oxide.')),
          { id: 'c9-met-whatif-zinc-salt', type: 'mcq', kind: 'what-if',
            prompt: q('Trong cốc mô phỏng chứa dung dịch CuSO₄, đinh sắt (Fe) có lớp đồng bám lên. Nếu thay Fe bằng kẽm (Zn) thì hiện tượng nào xảy ra?', 'In the virtual CuSO₄ beaker, an iron nail (Fe) gets coated with copper. If you replace Fe with zinc (Zn), what happens?'),
            figure: { svg: zincSaltQ, alt: q('Cốc mô phỏng Fe trong CuSO₄ có đồng bám bên trái, mũi tên đổi sang kẽm Zn trong CuSO₄ kèm dấu hỏi bên phải.', 'Virtual Fe in CuSO₄ beaker with copper coating on the left; arrow swapping to Zn in CuSO₄ with a question mark on the right.') },
            options: [
              { text: q('Có lớp đồng nâu đỏ bám trên kẽm', 'A reddish-brown copper layer coats the zinc'), correct: true,
                feedback: q('Đúng! Trong dãy hoạt động hoá học, kẽm (Zn) đứng trước đồng (Cu) nên Zn đẩy được Cu ra khỏi dung dịch CuSO₄.', 'Right! In the activity series, zinc (Zn) is before copper (Cu), so Zn displaces Cu from CuSO₄ solution.') },
              { text: q('Không có gì, vì chỉ sắt mới đẩy được đồng', 'Nothing happens because only iron can displace copper'),
                feedback: q('Không chỉ sắt: mọi kim loại hoạt động hơn đồng (từ Mg đến Pb trong dãy) như Zn đều đẩy được Cu khỏi dung dịch CuSO₄.', 'Not just iron: any metal more active than copper (from Mg to Pb in the series), such as Zn, displaces Cu from CuSO₄.') },
              { text: q('Kẽm sủi bọt khí hydrogen như trong HCl', 'Zinc fizzes with hydrogen gas like in HCl'),
                feedback: q('Sủi bọt khí hydrogen xảy ra khi Zn gặp dung dịch acid HCl, còn đây là dung dịch muối CuSO₄ nên Zn đẩy đồng tạo lớp đồng bám ngoài.', 'Hydrogen fizzing happens when Zn reacts with acid HCl; here in CuSO₄ salt solution, Zn displaces copper instead.') }
            ],
            explain: q('Trong dãy hoạt động hoá học, Zn đứng trước Cu nên Zn cũng đẩy được Cu ra khỏi dung dịch CuSO₄, tạo lớp đồng nâu đỏ bám trên kẽm.', 'Since Zn sits before Cu in the activity series, Zn also displaces Cu from CuSO₄ solution, forming a reddish-brown copper coating.') }
        ]
      },
      apply: {
        intro: q('Con tách riêng câu hỏi về công dụng với câu hỏi về phản ứng.', 'Separate questions about uses from questions about chemical reactions.'),
        questions: [
          Object.assign(mc('a-wire', 'real-world', q('Tính chất nào giúp đồng làm tốt vai trò lõi dây dẫn điện?', 'Which property makes copper work as the core of an electrical wire?'),
            q('Dẫn điện tốt', 'Good electrical conductivity'), [
              [q('Có bề mặt ánh kim', 'A shiny metallic surface'), q('Độ sáng không quyết định dòng điện chạy qua lõi.', 'Shininess does not determine current through the core.')],
              [q('Đứng trước H trong dãy', 'Being before H in the series'), q('Cu đứng sau H. Dãy dự đoán phản ứng, không đo khả năng dẫn điện.', 'Cu is after H. The series predicts reactions, not conductivity.')]
            ], q('Lõi đồng cho dòng điện đi qua dễ dàng.', 'The copper core lets electric current flow easily.')), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối mạch điện lớp 8 với tính dẫn điện và tính dẻo của kim loại đồng lớp 9\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 8: Mạch điện kín</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 8: Closed circuit</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Cần dây dẫn dòng điện</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Needs wires to carry current</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Dễ kéo sợi và uốn cong</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Easy to draw into wires</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Tính chất vật lí kim loại</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Metal properties</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Đồng dẫn điện tốt &amp; dẻo</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Copper conducts well &amp; bends</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Ít hao phí, bền khi nối mạch</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">High conductivity &amp; ductility</text></g></svg>", alt: {"vi":"Đồng vừa dẫn điện rất tốt vừa có tính dẻo dễ kéo sợi nên thích hợp làm lõi dây dẫn điện.","en":"Copper conducts electricity well and is ductile, making it ideal for electric wire cores."} } }),
          mc('a-copper', 'real-world', q('Một tấm sắt tiếp xúc với dung dịch CuSO₄ trong phòng học. Lớp nâu đỏ mới có thể là gì?',
            'An iron plate meets CuSO₄ solution in a classroom. What might the new reddish-brown coating be?'),
            q('Đồng kim loại', 'Copper metal'), [
              [q('Bạc kim loại', 'Silver metal'), q('Dung dịch này chứa ion đồng.', 'This solution contains copper ions.')],
              [q('Một lớp CuSO₄ xanh', 'A layer of blue CuSO₄'), q('Đồng kim loại có màu nâu đỏ. Dung dịch ban đầu có màu xanh.', 'Copper metal is reddish-brown. The starting solution is blue.')]
            ], q('Fe đẩy Cu ra khỏi dung dịch, tạo đồng kim loại trên tấm sắt.', 'Fe displaces Cu from the solution and deposits copper metal on the plate.'))
        ]
      },
      review: {
        cards: [
          { id: 'use', front: q('Vì sao dùng đồng làm lõi dây điện?', 'Why use copper for a wire core?'), back: q('Đồng dẫn điện tốt và kéo được thành sợi.', 'It conducts electricity well and can be drawn into wire.') },
          { id: 'oxygen', front: q('Nhiều kim loại phản ứng với oxygen tạo gì?', 'What do many metals form with oxygen?'), back: q('Oxide kim loại.', 'Metal oxides.') },
          { id: 'h', front: q('H có vai trò gì trong dãy hoạt động?', 'What is the role of H in the activity series?'), back: q('H là mốc dự đoán khả năng giải phóng hydrogen khỏi acid loãng.', 'It is the reference for predicting hydrogen release from dilute acids.') },
          { id: 'salt', front: q('Vì sao Fe đẩy Cu khỏi CuSO₄?', 'Why does Fe displace Cu from CuSO₄?'), back: q('Fe hoạt động hoá học mạnh hơn Cu.', 'Fe is chemically more reactive than Cu.') },
          { id: 'water', front: q('Vì sao cần xét riêng Na trong dung dịch muối?', 'Why do we treat Na separately in a salt solution?'),
            back: q('Na có thể phản ứng ngay với nước trong dung dịch.', 'Na can react directly with the water in the solution.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c9-metals", [
 {
  "at": "steps.why.blocks.0.items.0",
  "img": "copper-wire-core",
  "h": 225,
  "alt": {
   "vi": "Một đoạn dây điện bọc vỏ nhựa đen nằm trên bàn gỗ, một đầu đã tuốt vỏ để lộ rõ các sợi lõi đồng màu nâu đỏ bóng sáng bên trong.",
   "en": "A short black insulated electrical cable on a wooden workbench with one end stripped back to reveal shiny reddish-brown copper wire strands inside."
  }
 },
 {
  "q": "check-salt",
  "img": "iron-nail-blue-solution",
  "h": 225,
  "alt": {
   "vi": "Một chiếc đinh sắt màu xám sạch nhúng ngập nửa thân vào cốc thuỷ tinh đựng dung dịch màu xanh lam trên bàn thí nghiệm trường học.",
   "en": "A clean gray iron nail dipped halfway into a clear glass beaker of bright sky-blue liquid on a school lab desk."
  }
 },
 {
  "q": "a-copper",
  "img": "coated-iron-strip",
  "h": 225,
  "alt": {
   "vi": "Một tấm sắt phẳng màu xám cắm trong cốc thuỷ tinh đựng dung dịch màu xanh nhạt, phần ngập dưới dung dịch phủ lớp kim loại mới màu nâu đỏ.",
   "en": "A flat gray iron strip in a glass beaker of light blue liquid on a lab bench, showing a thin reddish-brown metallic layer on its submerged half."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

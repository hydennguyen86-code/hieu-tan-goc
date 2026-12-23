/* Bài 6: mô hình nhường, nhận và dùng chung electron. Hình và ví dụ tự soạn. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', TEAL = '#0f766e', BLUE = '#1d4ed8', PURPLE = '#6d28d9', AMBER = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color, size) {
    var fs = size || 21, fill = color || INK;
    if (vi === en) return T(x, y, vi, en, { fill: fill, size: fs, weight: 800 });
    var enFs = Math.max(18, Math.round(fs * 0.86));
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + fs + 3) + '" text-anchor="middle" font-size="' + enFs + '" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
  }
  function ring(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function dot(x, y, shared) {
    return '<circle class="' + (shared ? 'shared-electron' : 'outer-electron') + '" cx="' + x + '" cy="' + y +
      '" r="4.5" fill="' + (shared ? AMBER : TEAL) + '"/>';
  }
  function atom(x, y, symbol, outside) {
    var svg = ring(x, y, 38, '#ecfeff', TEAL) + label(x, y + 7, symbol, symbol, INK);
    for (var e = 0; e < outside; e++) {
      var point = KL.svg.onCircle(x, y, 38, -90 + 360 * e / outside);
      svg += dot(point.x, point.y, false);
    }
    return svg;
  }
  function pair(x, y) { return dot(x, y - 7, true) + dot(x, y + 7, true); }
  function segment(x1, x2, y) {
    return '<path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + AMBER + '" stroke-width="2"/>';
  }
  var noble = card(atom(73, 99, 'He', 2) + atom(200, 99, 'Ne', 8) + atom(327, 99, 'Ar', 8) +
    label(73, 171, '2 e', '2 e', TEAL) + label(200, 171, '8 e', '8 e', TEAL) +
    label(327, 171, '8 e', '8 e', TEAL), 195);
  var transfer = card(atom(89, 90, 'Na', 1) + atom(311, 90, 'Cl', 7) +
    KL.svg.arrow(137, 90, 263, 90, BLUE) + label(200, 75, '1 e', '1 e', BLUE) +
    label(200, 160, 'Nhường → nhận', 'Transfer an electron', BLUE), 206);
  var ionic = card(atom(103, 91, 'Na⁺', 8) + atom(297, 91, 'Cl⁻', 8) +
    KL.svg.arrow(150, 91, 183, 91, BLUE) + KL.svg.arrow(250, 91, 217, 91, PURPLE) +
    label(200, 160, 'Hút nhau', 'Attract each other', PURPLE), 208);
  var hydrogen = card(atom(108, 92, 'H', 0) + atom(292, 92, 'H', 0) + segment(146, 254, 92) + pair(200, 92) +
    label(200, 158, '1 cặp chung', '1 shared pair', AMBER), 205);
  // Lewis-style schematic, shown in a line for counting; it does not give the bond angle.
  var water = card(atom(71, 90, 'H', 0) + atom(200, 90, 'O', 0) + atom(329, 90, 'H', 0) +
    dot(193, 52, false) + dot(207, 52, false) + dot(193, 128, false) + dot(207, 128, false) +
    segment(109, 162, 90) + segment(238, 291, 90) + pair(135, 90) + pair(265, 90) +
    label(200, 160, '2 cặp chung', '2 shared pairs', AMBER), 208);

  var figNoble = { svg: noble, alt: q('He có 2 chấm, Ne và Ar mỗi nguyên tử có 8 chấm lớp ngoài cùng.',
    'He has 2 outer-shell dots; Ne and Ar each have 8.'),
    text: q('Lớp ngoài cùng của He có 2 electron. Ne và Ar đều có 8.', 'He has 2 outer-shell electrons. Ne and Ar each have 8.') };
  var figTransfer = { svg: transfer, alt: q('Na có một chấm, Cl có bảy chấm. Mũi tên chỉ một electron đi từ Na sang Cl.',
    'Na has one dot and Cl has seven. An arrow shows one electron moving from Na to Cl.'),
    text: q('Na nhường 1 electron, còn Cl nhận electron đó.', 'Na gives away 1 electron and Cl takes it.') };
  var figIonic = { svg: ionic, alt: q('Na⁺ và Cl⁻, mỗi ion có tám chấm lớp ngoài cùng. Hai mũi tên hướng vào nhau.',
    'Na⁺ and Cl⁻ each have eight outer-shell dots. Two arrows point towards one another.'),
    text: q('Na⁺ và Cl⁻ trái dấu nên hút nhau.', 'Na⁺ and Cl⁻ attract because their charges are opposite.') };
  var figH = { svg: hydrogen, alt: q('Hai kí hiệu H nối với nhau bằng một đoạn có hai chấm cam.',
    'Two H symbols are connected by a line with a pair of orange dots.'),
    text: q('Trong H₂, hai nguyên tử H dùng chung 1 cặp electron.', 'In H₂, the two H atoms share 1 pair of electrons.') };
  var figWater = { svg: water, alt: q('O có bốn chấm riêng. Mỗi đoạn nối O với H có một cặp chấm cam.',
    'O has four unshared dots. Each line from O to H carries a pair of orange dots.'),
    text: q('Trong H₂O, O dùng chung một cặp electron với mỗi H.', 'In H₂O, O shares one electron pair with each H.') };

  var map = card(label(200, 31, 'Liên kết hoá học', 'Chemical bonds', TEAL) +
    KL.svg.arrow(185, 75, 101, 117, BLUE) + KL.svg.arrow(215, 75, 299, 117, AMBER) +
    label(101, 149, 'Liên kết ion', 'Ionic bond', BLUE) + label(299, 149, 'Cộng hoá trị', 'Covalent bond', AMBER) +
    label(101, 213, 'Na⁺  Cl⁻', 'Na⁺  Cl⁻', BLUE, 26) + label(269, 213, 'H', 'H', AMBER, 26) + label(329, 213, 'H', 'H', AMBER, 26) +
    pair(299, 204) + label(101, 250, 'Trái dấu hút nhau', 'Opposites attract', BLUE, 18) +
    label(299, 250, 'Dùng chung cặp', 'Share a pair', AMBER, 18), 296);

  function mc(id, kind, prompt, correct, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: explain }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.1 "Chemical Reactions & Matter", CC BY-NC 4.0; words and pictures our own) */
  var figKtoCl = card(atom(102, 108, 'K', 0) + dot(140, 108, false) + atom(298, 108, 'Cl', 7) + label(200, 117, '?', '?', '#64748b', 30), 220);
  var figWaterCount = card(atom(76, 104, 'H', 0) + atom(200, 104, 'O', 0) + atom(324, 104, 'H', 0) +
    dot(193, 66, false) + dot(207, 66, false) + dot(193, 142, false) + dot(207, 142, false) +
    segment(114, 162, 104) + segment(238, 286, 104) + pair(138, 104) + pair(262, 104) +
    '<rect x="122" y="54" width="156" height="100" rx="14" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    label(200, 190, '? e', '? e', PURPLE, 24), 220);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'c7-bonds', version: 6, minutes: 23,
    summary: q('Muối ăn và nước đều có liên kết hoá học. Con thử xem electron chuyển đi hay được dùng chung.',
      'Salt and water both have chemical bonds. Explore whether their electrons move or are shared.'),
    terms: [q('electron lớp ngoài cùng', 'outer-shell electron'), q('ion dương', 'positive ion'), q('ion âm', 'negative ion'),
      q('liên kết ion', 'ionic bond'), q('liên kết cộng hoá trị', 'covalent bond')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Muối ăn và nước: liên kết ion khác cộng hoá trị thế nào', en: 'Salt and water: how ionic and covalent bonds differ' },
        url: 'https://www.youtube.com/watch?v=dgkiFgfPNV4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Vỏ electron khí hiếm và cách nguyên tử liên kết', en: 'Noble gas shells and how atoms bond' },
        url: 'https://www.youtube.com/watch?v=dWNoHdwiqlU' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Nhường, nhận hay dùng chung electron', en: 'Giving, taking or sharing electrons' },
        url: 'https://www.youtube.com/watch?v=C3NR0ch8rSU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cặp electron dùng chung', 'Shared electron pairs'),
        url: 'https://www.youtube.com/results?search_query=ionic+covalent+bonds+middle+school+electrons' }
    ],
    steps: {
      hook: {
        scenario: q('Một nhúm muối và một giọt nước đều chứa những hạt rất nhỏ liên kết với nhau.',
          'A pinch of salt and a drop of water both contain tiny particles held together by bonds.'),
        prompt: q('Trong muối ăn, Na nhường hay dùng chung electron với Cl?', 'In table salt, does Na give an electron to Cl or share one with it?'),
        options: [{ text: q('Nhường cho Cl', 'Gives one to Cl') }, { text: q('Dùng chung với Cl', 'Shares one with Cl') }],
        answer: 0,
        reveal: q('Na nhường 1 electron cho Cl. Ion Na⁺ và ion Cl⁻ hút nhau.', 'Na gives 1 electron to Cl. The Na⁺ ion and the Cl⁻ ion attract.')
      },
      explore: {
        intro: q('Con chọn chất, bấm nút rồi theo dõi chấm electron. Thử cả ba chất.', 'Choose a substance and press the button. Follow the electron dots. Try all three substances.'),
        widget: 'c7-bonds/bond-lab',
        tasks: [
          { id: 'transfer', auto: true, text: q('Chọn NaCl rồi chuyển electron. Ion nào có dấu cộng?', 'Select NaCl and transfer the electron. Which ion has a plus sign?') },
          { id: 'share-one', auto: true, text: q('Chọn H₂ rồi dùng chung electron. Có mấy cặp chấm cam?', 'Select H₂ and share electrons. How many orange pairs do you see?') },
          { id: 'share-two', auto: true, text: q('Chọn H₂O rồi dùng chung electron. Có mấy cặp chấm cam?', 'Select H₂O and share electrons. How many orange pairs do you see?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhường và nhận electron', 'Transfer electrons'), items: [figNoble, figTransfer, figIonic] },
          { type: 'chain', title: q('Dùng chung electron', 'Share electrons'), items: [figH, figWater] },
          { type: 'text', text: q('Lớp ngoài cùng của các khí hiếm này rất bền: He có 2 electron, Ne và Ar có 8. Khi liên kết, các nguyên tử trong hình đạt cách sắp xếp electron giống vậy.',
            'The outer shells of these noble gases are very stable: He has 2 electrons, Ne and Ar have 8. When the atoms in the figures bond, they reach similar electron arrangements.') },
          { type: 'text', text: q('Muối rắn là mạng nhiều ion Na⁺ và Cl⁻, theo tỉ lệ 1 : 1. Nước gồm các phân tử H₂O riêng biệt.',
            'Solid salt is a lattice of Na⁺ and Cl⁻ ions in a 1 : 1 ratio. Water consists of separate H₂O molecules.') },
          { type: 'callout', kind: 'myth', text: q('Mất electron làm nguyên tử thành ion dương. Electron mang điện âm, nên khi mất electron, điện tích dương của proton trội hơn.',
            'Losing an electron makes a positive ion. Electrons are negative, so removing one leaves more positive charge from the protons.') },
          { type: 'callout', kind: 'myth', text: q('Hai chấm chung thuộc cùng một cặp. Khi đếm electron quanh từng H trong H₂, con tính cả cặp đó cho mỗi H.',
            'The two shared dots form one pair. When counting electrons around each H in H₂, count that pair for each H.') },
          { type: 'callout', kind: 'model', text: q('Hình chỉ vẽ electron lớp ngoài cùng. Hình nước đặt các kí hiệu thẳng hàng để dễ đếm. Phân tử nước thật có dạng gấp khúc.',
            'The pictures show only outer-shell electrons. Water is drawn in a line for easy counting. The actual water molecule is bent.') },
          { type: 'check', question: mc('check-ion', 'explain', q('Nguyên tử S nhận 2 electron. S trở thành hạt nào?', 'An S atom gains 2 electrons. What does it become?'),
            q('Ion S²⁻', 'The S²⁻ ion'), [
              [q('Ion S²⁺', 'The S²⁺ ion'), q('Electron mang điện âm. Nhận thêm electron thì thành ion âm.', 'Electrons are negative. Gaining them makes a negative ion.')],
              [q('Ion S⁻', 'The S⁻ ion'), q('Dấu đúng rồi, nhưng S nhận tới 2 electron nên dư 2 điện tích âm.', 'The sign is right, but S gains 2 electrons, so it has 2 extra negative charges.')]
            ], q('Nhận 2 electron thì dư 2 điện tích âm, thành S²⁻.', 'Gaining 2 electrons leaves 2 extra negative charges, giving S²⁻.')) }
        ]
      },
      summary: {
        figure: { svg: map, alt: q('Sơ đồ tách hai loại liên kết. Nhánh ion có Na⁺ và Cl⁻ hút nhau. Nhánh cộng hoá trị có hai H dùng chung một cặp.',
          'A map of two bond types. The ionic branch shows Na⁺ and Cl⁻ attracting. The covalent branch shows two H atoms sharing one pair.') },
        keyPoints: [figIonic, figH, figWater],
        links: [{ lesson: 'c7-molecules', note: q('Bài trước đếm nguyên tử trong phân tử. Bài này cho thấy cặp electron giữ các nguyên tử trong H₂O gắn với nhau.',
          'The earlier lesson counts atoms in molecules. This lesson shows how electron pairs hold the atoms in H₂O together.') }]
      },
      practice: {
        questions: [
          mc('p-molecule', 'connect', q('Mỗi nguyên tử F có 7 electron lớp ngoài cùng. Trong phân tử F₂, hai nguyên tử dùng chung 1 cặp electron. Quanh mỗi F tính được mấy electron lớp ngoài cùng?',
            'Each F atom has 7 outer electrons. In an F₂ molecule, the two atoms share 1 electron pair. How many outer electrons are counted around each F?'),
            q('8 electron: 6 riêng và 2 chung', '8 electrons: 6 unshared, 2 shared'), [
              [q('9 electron: 7 riêng và 2 chung', '9 electrons: 7 unshared, 2 shared'), q('Mỗi F đã góp 1 trong 7 electron của mình vào cặp chung, nên chỉ còn 6 electron riêng.', 'Each F puts 1 of its 7 electrons into the shared pair, so only 6 stay unshared.')],
              [q('7 electron: 6 riêng và 1 chung', '7 electrons: 6 unshared, 1 shared'), q('Cặp chung có 2 electron. Cả 2 đều được tính cho mỗi nguyên tử F.', 'The shared pair has 2 electrons. Both of them count for each F atom.')]
            ], q('Mỗi F góp 1 electron vào cặp chung nên còn 6 electron riêng. Cặp chung tính cho cả hai bên: 6 + 2 = 8.', 'Each F puts 1 electron into the shared pair and keeps 6 unshared. The pair counts for both atoms: 6 + 2 = 8.')),
          mc('p-error', 'find-error', q('Một bạn nói Na nhường electron nên thành Na⁻. Bạn ấy nhầm ở đâu?', 'A friend says Na loses an electron and becomes Na⁻. What went wrong?'),
            q('Dấu điện tích của ion', 'The sign of the ion charge'), [
              [q('Chiều chuyển electron', 'The direction of electron transfer'), q('Chiều Na sang Cl là đúng.', 'The transfer from Na to Cl is correct.')],
              [q('Kí hiệu của sodium', 'The symbol for sodium'), q('Na đúng là kí hiệu của sodium.', 'Na is the correct symbol for sodium.')]
            ], q('Mất electron mang điện âm nên Na mang điện dương, thành Na⁺.', 'Losing a negative electron gives Na a positive charge, so it becomes Na⁺.')),
          mcFull('c7-bnd-err-h2o-count', 'find-error', q('Nhìn sơ đồ phân tử H₂O trong bài, bạn Linh đếm 4 chấm xanh riêng rồi nói: "Quanh O chỉ có 4 electron lớp ngoài cùng." Linh đếm thiếu gì?', 'Looking at the H₂O diagram, Linh counts the 4 unshared blue dots and says: "O has only 4 outer electrons." What did Linh miss?'),
            { svg: figWaterCount, alt: q('Sơ đồ phân tử H₂O có O ở giữa với 4 chấm xanh riêng và hai cặp chấm cam nối với hai H, dưới O ghi dấu hỏi e.', 'H₂O diagram with O in the middle showing 4 unshared blue dots and two shared orange pairs to H, labelled ? e below.') }, [
              [q('Thiếu 4 electron ở 2 cặp dùng chung với hai nguyên tử H', 'Missing 4 electrons in the 2 pairs shared with the two H atoms'), q('Đúng. Cặp electron dùng chung tính cho cả O và H, nên quanh O có 4 chấm riêng + 4 chấm chung = 8 electron.', 'Right. Shared pairs count for both O and H, so O has 4 unshared + 4 shared = 8 outer electrons.')],
              [q('Thiếu 2 electron vì chỉ tính một nửa mỗi cặp dùng chung', 'Missing 2 electrons from counting just half of each shared pair'), q('Mỗi cặp dùng chung gồm 2 electron và đều tính trọn cho cả hai nguyên tử tham gia, nên 2 cặp chung góp 4 electron quanh O.', 'Each shared pair has 2 electrons counted in full for both atoms, so 2 shared pairs contribute 4 electrons around O.')],
              [q('Linh không đếm thiếu vì cặp dùng chung chỉ thuộc về H', 'Linh missed nothing because the shared pairs belong only to H'), q('Trong liên kết cộng hoá trị, cặp dùng chung thuộc về cả O và H; nhờ vậy O đạt đủ 8 electron lớp ngoài cùng.', 'In a covalent bond, shared pairs count around both O and H, giving O a full 8 outer electrons.')]
            ], q('Khi đếm electron lớp ngoài cùng trong H₂O, O có 4 electron riêng và 2 cặp (4 electron) dùng chung với hai H, tổng cộng 8 electron.', 'Counting outer electrons in H₂O, O has 4 unshared electrons plus 2 shared pairs (4 electrons) with the two H atoms, totalling 8.')),
          mc('p-separated', 'what-if', q('Trong mô hình, nếu Na và Cl chưa chuyển electron thì mỗi nguyên tử mang điện tích gì?', 'In the model, if Na and Cl have not transferred an electron, what charge does each atom have?'),
            q('Cả hai đều không mang điện', 'Both have no overall charge'), [
              [q('Na điện dương, Cl điện âm', 'Na is positive, Cl negative'), q('Đó là hai ion hình thành sau khi chuyển electron.', 'Those are the ions formed after the transfer.')],
              [q('Na điện âm, Cl điện dương', 'Na is negative, Cl positive'), q('Lúc đầu, mỗi nguyên tử có số electron bằng số proton.', 'At first, each atom has equal numbers of electrons and protons.')]
            ], q('Mỗi nguyên tử ban đầu có số electron bằng số proton.', 'Each atom starts with equal numbers of electrons and protons.')),
          mcFull('c7-bnd-whatif-na-to-k', 'what-if', q('Potassium (K) cùng nhóm IA với Na nên cũng có 1 electron lớp ngoài cùng. Nếu thay Na bằng K để liên kết với Cl, điều gì xảy ra?', 'Potassium (K) shares group IA with Na, so it also has 1 outer-shell electron. If K replaces Na to bond with Cl, what happens?'),
            { svg: figKtoCl, alt: q('Nguyên tử K có 1 chấm electron lớp ngoài cùng và nguyên tử Cl có 7 chấm electron, ở giữa đánh dấu hỏi.', 'A K atom with 1 outer-shell electron dot and a Cl atom with 7 outer-shell dots, with a question mark between them.') }, [
              [q('K nhường 1 electron cho Cl tạo ion K⁺ và ion Cl⁻', 'K transfers 1 electron to Cl, forming K⁺ and Cl⁻ ions'), q('Đúng. Giống Na, K có 1 electron lớp ngoài cùng nên nhường 1 electron cho Cl, tạo ion K⁺ và Cl⁻ hút nhau.', 'Right. Like Na, K has 1 outer electron and transfers it to Cl, forming K⁺ and Cl⁻ ions that attract.')],
              [q('K và Cl dùng chung 1 cặp electron như trong H₂', 'K and Cl share 1 electron pair like in H₂'), q('K là kim loại có 1 electron lớp ngoài cùng còn Cl có 7 electron; K nhường hẳn 1 electron cho Cl thay vì dùng chung.', 'K is a metal with 1 outer electron and Cl has 7; K transfers 1 electron to Cl rather than sharing a pair.')],
              [q('K nhận 1 electron từ Cl tạo ion K⁻ và ion Cl⁺', 'K gains 1 electron from Cl, forming K⁻ and Cl⁺ ions'), q('K chỉ có 1 electron lớp ngoài cùng nên dễ nhường 1 electron (thành K⁺), còn Cl có 7 electron nên nhận thêm 1 (thành Cl⁻).', 'K has 1 outer electron so it loses 1 (becoming K⁺), while Cl has 7 so it gains 1 (becoming Cl⁻).')]
            ], q('Các nguyên tử nhóm IA đều có 1 electron lớp ngoài cùng nên K liên kết với Cl giống Na, nhường 1 electron tạo ion K⁺ và Cl⁻.', 'Group IA atoms each have 1 outer electron, so K bonds with Cl just like Na: transferring 1 electron to form K⁺ and Cl⁻ ions.')),
          mc('p-helium', 'explain', q('N có 5 electron lớp ngoài cùng, mỗi H có 1 electron. N cần dùng chung electron với mấy nguyên tử H để có 8 electron như Ne?', 'N has 5 outer electrons and each H has 1. How many H atoms must N share electrons with to have 8, like Ne?'),
            q('3 nguyên tử H', '3 H atoms'), [
              [q('5 nguyên tử H', '5 H atoms'), q('5 là số electron N đã có. Con hãy tính số còn thiếu để đủ 8.', '5 is what N already has. Work out how many are missing to reach 8.')],
              [q('8 nguyên tử H', '8 H atoms'), q('8 là số cần đạt. N đã có sẵn 5 electron.', '8 is the target. N already has 5 electrons.')]
            ], q('N thiếu 8 − 5 = 3 electron. Mỗi H góp 1 electron vào một cặp dùng chung nên cần 3 H.', 'N is short by 8 − 5 = 3 electrons. Each H puts 1 electron into a shared pair, so 3 H atoms are needed.'))
        ]
      },
      apply: {
        intro: q('Con dùng sơ đồ electron để giải thích hai chất quen thuộc.', 'Use electron diagrams to explain two familiar substances.'),
        questions: [
          mc('a-salt', 'real-world', q('Trong hạt muối, một ion Na⁺ nằm giữa nhiều ion Cl⁻. Na⁺ đó hút những ion Cl⁻ nào?', 'In a grain of salt, one Na⁺ ion sits among several Cl⁻ ions. Which Cl⁻ ions does that Na⁺ attract?'),
            q('Mọi ion Cl⁻ nằm xung quanh nó', 'Every Cl⁻ ion that surrounds it'), [
              [q('Ion Cl⁻ đã nhận electron của nó', 'The Cl⁻ ion that took its electron'), q('Lực hút phụ thuộc vào điện tích, không phụ thuộc electron từ đâu tới.', 'The attraction depends on charge, not on where the electron came from.')],
              [q('Ion Cl⁻ cùng phân tử NaCl với nó', 'The Cl⁻ ion in its NaCl molecule'), q('Muối rắn không gồm từng phân tử NaCl riêng. Nó là mạng ion xếp xen kẽ.', 'Solid salt has no separate NaCl molecules. It is a lattice of alternating ions.')]
            ], q('Các ion trái dấu hút nhau theo mọi phía nên hạt muối là một mạng ion bền chắc.', 'Opposite charges attract in every direction, so a salt grain is a strong lattice of ions.')),
          mc('a-water', 'real-world', q('Đun nước sôi, nước hoá hơi bay lên. Hơi nước gồm những hạt nào?', 'Water boils and rises as vapour. What particles is water vapour made of?'),
            q('Các phân tử H₂O, O và H vẫn liên kết', 'H₂O molecules, with O and H still bonded'), [
              [q('Các phân tử H₂ và O₂, do liên kết bị đứt', 'H₂ and O₂ molecules, as the bonds broke'), q('Tách nước thành hai khí đó cần cách khác, ví dụ dùng dòng điện. Đun sôi thì không tách được.', 'Splitting water into those gases takes something else, such as an electric current. Boiling does not do it.')],
              [q('Các ion H⁺ và O²⁻, do phân tử bị tách', 'H⁺ and O²⁻ ions, as the molecules split'), q('O và H dùng chung electron. Đun sôi không biến phân tử nước thành các ion đó.', 'O and H share electrons. Boiling does not turn water molecules into those ions.')]
            ], q('Khi sôi, các phân tử nước rời xa nhau. Cặp electron dùng chung vẫn giữ O và H trong từng phân tử.', 'On boiling, water molecules move apart. Shared electron pairs still hold O and H together inside each one.'))
        ]
      },
      review: {
        cards: [
          { id: 'he', front: q('He đầy lớp ngoài cùng với mấy electron?', 'How many electrons fill the outer shell of He?'), back: q('Hai electron.', 'Two electrons.') },
          { id: 'plus', front: q('Na nhường electron thì thành gì?', 'What does Na become after losing an electron?'), back: q('Ion dương Na⁺.', 'The positive Na⁺ ion.') },
          { id: 'ions', front: q('Vì sao Na⁺ hút Cl⁻?', 'Why does Na⁺ attract Cl⁻?'), back: q('Hai ion mang điện trái dấu.', 'The ions have opposite charges.') },
          { id: 'hydrogen', front: q('Trong H₂, hai nguyên tử H liên kết thế nào?', 'How do two H atoms bond in H₂?'), back: q('Mỗi H góp một electron vào cặp dùng chung.', 'Each H contributes one electron to a shared pair.') },
          { id: 'water', front: q('O trong nước dùng chung mấy cặp electron?', 'How many electron pairs does O share in water?'), back: q('Hai cặp. Mỗi H dùng chung với O một cặp.', 'Two pairs. Each H shares one pair with O.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-bonds", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"72\" cy=\"88\" r=\"22\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"72\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><circle cx=\"132\" cy=\"88\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"132\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cl</text><text x=\"100\" y=\"44\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Muối ăn NaCl</text><text class=\"en\" x=\"100\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" fill=\"#5b21b6\">Table salt</text></g><circle cx=\"300\" cy=\"88\" r=\"24\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><text x=\"300\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">O</text><circle cx=\"268\" cy=\"112\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"268\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"332\" cy=\"112\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"332\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Nước H₂O</text><text class=\"en\" x=\"300\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Water H₂O</text></g></svg>",
  "alt": {
   "vi": "Trái: muối ăn gồm các hạt Na và Cl kèm dấu hỏi; phải: giọt nước gồm cụm H2O.",
   "en": "Left: salt showing Na and Cl particles with ?; right: water drop showing H2O clusters."
  }
 },
 "figures": {
  "p-molecule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"104\" cy=\"110\" r=\"40\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"104\" y=\"117.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">F</text><circle class=\"outer-electron\" cx=\"144\" cy=\"110\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"128.9\" cy=\"141.3\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"95.1\" cy=\"149\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"68\" cy=\"127.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"68\" cy=\"92.6\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"95.1\" cy=\"71\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"128.9\" cy=\"78.7\" r=\"4.5\" fill=\"#0f766e\"/><circle cx=\"296\" cy=\"110\" r=\"40\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"296\" y=\"117.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">F</text><circle class=\"outer-electron\" cx=\"256\" cy=\"110\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"271.1\" cy=\"78.7\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"304.9\" cy=\"71\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"332\" cy=\"92.6\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"332\" cy=\"127.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"304.9\" cy=\"149\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"271.1\" cy=\"141.3\" r=\"4.5\" fill=\"#0f766e\"/><text x=\"200\" y=\"121\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Hai nguyên tử F, mỗi nguyên tử có 7 chấm electron lớp ngoài cùng, ở giữa là dấu hỏi.",
    "en": "Two F atoms, each with 7 outer-electron dots, with a question mark between them."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"102\" cy=\"116\" r=\"20\" fill=\"#ef4444\"/><text x=\"102\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">+11</text><circle cx=\"102\" cy=\"116\" r=\"28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.6\"/><circle cx=\"102\" cy=\"116\" r=\"46\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.6\"/><circle cx=\"102\" cy=\"116\" r=\"64\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"102\" cy=\"88\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"144\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"70\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"162\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"56\" cy=\"116\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"148\" cy=\"116\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"84\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"134\" cy=\"84\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"148\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"134\" cy=\"148\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"166\" cy=\"116\" r=\"5.5\" fill=\"#dc2626\"/><line x1=\"176\" y1=\"116\" x2=\"238\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"246,116 237,121 237,111\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"218\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Nhường 1 e</text><text class=\"en\" x=\"218\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Loses 1 e</text></g><rect x=\"254\" y=\"72\" width=\"132\" height=\"88\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"320\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Thành Na⁻ ?</text><text class=\"en\" x=\"320\" y=\"130\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">Becomes Na⁻?</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử Na nhường 1 electron ra ngoài kèm câu hỏi liệu có thành ion Na âm.",
    "en": "Sodium atom losing 1 outer electron with a question asking if it becomes Na−."
   }
  },
  "p-separated": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"164\" height=\"152\" rx=\"14\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><rect x=\"216\" y=\"34\" width=\"164\" height=\"152\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"102\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><text x=\"102\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">11 p, 11 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Điện tích = ?</text><text class=\"en\" x=\"102\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Charge = ?</text></g><text x=\"298\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Cl</text><text x=\"298\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">17 p, 17 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Điện tích = ?</text><text class=\"en\" x=\"298\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Charge = ?</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử Na (11 p, 11 e) và Cl (17 p, 17 e) tách rời, hỏi điện tích.",
    "en": "Separated Na (11 p, 11 e) and Cl (17 p, 17 e) atoms each asking for total charge."
   }
  },
  "p-helium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"110\" cy=\"110\" r=\"40\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"110\" y=\"117.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">N</text><circle class=\"outer-electron\" cx=\"110\" cy=\"70\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"148\" cy=\"97.6\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"133.5\" cy=\"142.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"86.5\" cy=\"142.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"72\" cy=\"97.6\" r=\"4.5\" fill=\"#0f766e\"/><circle cx=\"236\" cy=\"110\" r=\"32\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"236\" y=\"117.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">H</text><circle class=\"outer-electron\" cx=\"204\" cy=\"110\" r=\"4.5\" fill=\"#0f766e\"/><text x=\"318\" y=\"119\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#c2410c\">× ?</text></svg>",
   "alt": {
    "vi": "Nguyên tử N có 5 chấm, bên cạnh là nguyên tử H có 1 chấm và dấu nhân kèm dấu hỏi.",
    "en": "An N atom with 5 dots beside an H atom with 1 dot, a times sign and a question mark."
   }
  },
  "a-salt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"130\" cy=\"40\" r=\"27\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"130\" y=\"46.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"200\" cy=\"40\" r=\"27\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"46.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><circle cx=\"270\" cy=\"40\" r=\"27\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"270\" y=\"46.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"130\" cy=\"110\" r=\"27\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"130\" y=\"116.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><circle cx=\"200\" cy=\"110\" r=\"27\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"200\" y=\"116.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"270\" cy=\"110\" r=\"27\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"270\" y=\"116.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><circle cx=\"130\" cy=\"180\" r=\"27\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"130\" y=\"186.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"200\" cy=\"180\" r=\"27\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"186.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><circle cx=\"270\" cy=\"180\" r=\"27\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"270\" y=\"186.8\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"200\" cy=\"110\" r=\"32\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><text x=\"235\" y=\"82\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Một lớp ion trong hạt muối: ion Na⁺ ở giữa, bốn ion Cl⁻ ở bốn phía, bốn ion Na⁺ ở góc, kèm dấu hỏi.",
    "en": "One layer of ions in a salt grain: a central Na⁺, four Cl⁻ around it and four Na⁺ at the corners, with a question mark."
   }
  },
  "a-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M132,116 Q84,120 104,150 Q112,170 134,176\" fill=\"none\" stroke=\"#475569\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M262,150 L312,98 L328,106 L268,184 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M146,96 H254 Q276,150 268,200 H132 Q124,150 146,96 Z\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M140,126 H260 Q268,164 261,192 H139 Q132,164 140,126 Z\" fill=\"#dbeafe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"156\" y=\"86\" width=\"88\" height=\"10\" rx=\"5\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"79\" r=\"7\" fill=\"#475569\"/><circle class=\"kettle-o\" cx=\"166\" cy=\"140\" r=\"10\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"156\" cy=\"149\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"176\" cy=\"149\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-o\" cx=\"212\" cy=\"142\" r=\"10\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"202\" cy=\"151\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"222\" cy=\"151\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-o\" cx=\"238\" cy=\"166\" r=\"10\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"228\" cy=\"175\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"248\" cy=\"175\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-o\" cx=\"186\" cy=\"170\" r=\"10\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"176\" cy=\"179\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle class=\"kettle-h\" cx=\"196\" cy=\"179\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><path d=\"M318,88 Q304,72 318,56 Q332,40 318,22 M340,90 Q326,74 340,58 Q354,42 340,24\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"368\" y=\"68\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Ấm nước đang sôi có bốn phân tử nước bên trong, dấu hỏi cạnh làn hơi bay ra từ vòi.",
    "en": "A boiling kettle with four water molecules inside and a question mark beside the vapour leaving the spout."
   }
  }
 },
 "cards": {
  "he": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"106\" cy=\"94\" r=\"42\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"106\" cy=\"52\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"106\" cy=\"136\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"106\" cy=\"94\" r=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"106\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">He</text><circle cx=\"294\" cy=\"94\" r=\"40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"54\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"134\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"94\" r=\"62\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"32\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"250.2\" cy=\"50.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"232\" cy=\"94\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"250.2\" cy=\"137.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"156\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"337.8\" cy=\"137.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"356\" cy=\"94\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"337.8\" cy=\"50.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"94\" r=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"294\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Ne</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Vỏ ngoài bền (2 e / 8 e)</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Stable outer shell (2 / 8 e)</text></g></svg>",
   "alt": {
    "vi": "Mô hình khí hiếm He có 2 e lớp ngoài và Ne có 8 e lớp ngoài bền vững.",
    "en": "Noble gas models of He (2 outer e) and Ne (8 outer e) showing stable outer shells."
   }
  },
  "plus": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"144\" height=\"96\" rx=\"12\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"90\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><text x=\"90\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">11 p, 11 e</text><line x1=\"168\" y1=\"82\" x2=\"224\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"232,82 224,85.6 224,78.4\" fill=\"#dc2626\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−1 e</text><rect x=\"238\" y=\"34\" width=\"144\" height=\"96\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"310\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Na⁺</text><text x=\"310\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">11 p, 10 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Nhường e → ion dương (+)</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Lose e → positive ion (+)</text></g></svg>",
   "alt": {
    "vi": "Na nhường 1 electron thành ion dương Na+ vì số proton nhiều hơn electron.",
    "en": "Sodium loses 1 electron to become positive ion Na+ with more protons than electrons."
   }
  },
  "ions": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"110\" cy=\"96\" r=\"36\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><text x=\"110\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na⁺</text><circle cx=\"290\" cy=\"96\" r=\"36\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"290\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Cl⁻</text><line x1=\"156\" y1=\"96\" x2=\"186\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"194,96 186,99.6 186,92.4\" fill=\"#dc2626\"/><line x1=\"244\" y1=\"96\" x2=\"214\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"206,96 214,92.4 214,99.6\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Liên kết ion (hút trái dấu)</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Ionic bond (opposites attract)</text></g></svg>",
   "alt": {
    "vi": "Electron chuyển từ Na sang Cl tạo ion Na+ và Cl− hút nhau bằng liên kết ion.",
    "en": "Electron transfer from Na to Cl forming Na+ and Cl− ions attracting in an ionic bond."
   }
  },
  "water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"96\" r=\"34\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">O</text><circle cx=\"96\" cy=\"96\" r=\"24\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"96\" y=\"104\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">H</text><circle cx=\"304\" cy=\"96\" r=\"24\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"304\" y=\"104\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">H</text><circle cx=\"144\" cy=\"88\" r=\"5\" fill=\"#2563eb\"/><circle cx=\"144\" cy=\"104\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"256\" cy=\"88\" r=\"5\" fill=\"#2563eb\"/><circle cx=\"256\" cy=\"104\" r=\"5\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Liên kết cộng hoá trị</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Covalent bond (shared e)</text></g></svg>",
   "alt": {
    "vi": "Phân tử H2O gồm nguyên tử O liên kết cộng hoá trị với hai nguyên tử H.",
    "en": "Water molecule with covalent bonds linking O to two H atoms."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-bond-type-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Muối ăn có liên kết ion, nước có liên kết cộng hoá trị. Còn bốn chất sau thuộc kiểu nào?",
     "en": "Table salt has ionic bonds and water has covalent bonds. Which type does each of these four substances have?"
    },
    "explain": {
     "vi": "Liên kết ion thường hình thành giữa kim loại (nhường e) và phi kim (nhận e); liên kết cộng hoá trị hình thành giữa các phi kim dùng chung electron.",
     "en": "Ionic bonds typically form between metals and non-metals via electron transfer; covalent bonds form between non-metals via electron sharing."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Liên kết ion",
       "en": "Ionic bond"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Liên kết cộng hoá trị",
       "en": "Covalent bond"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "NaF (kem đánh răng)",
       "en": "NaF (toothpaste)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"85\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#1e293b\">NaF</text></svg>",
      "alt": {
       "vi": "Thẻ ghi công thức NaF.",
       "en": "A card with the formula NaF."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Na là kim loại, F là phi kim: Na nhường electron cho F.",
       "en": "Na is a metal and F is a nonmetal: Na gives an electron to F."
      }
     },
     {
      "text": {
       "vi": "CO₂ (bọt nước ngọt)",
       "en": "CO₂ (soda bubbles)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"85\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#1e293b\">CO₂</text></svg>",
      "alt": {
       "vi": "Thẻ ghi công thức CO₂.",
       "en": "A card with the formula CO₂."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "C và O đều là phi kim nên dùng chung electron.",
       "en": "C and O are both nonmetals, so they share electrons."
      }
     },
     {
      "text": {
       "vi": "Khí oxygen (O₂)",
       "en": "Oxygen gas (O₂)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"85\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#1e293b\">O₂</text></svg>",
      "alt": {
       "vi": "Thẻ ghi công thức O₂.",
       "en": "A card with the formula O₂."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hai nguyên tử phi kim O dùng chung electron với nhau tạo liên kết cộng hoá trị.",
       "en": "Two non-metal O atoms share electrons to form a covalent bond."
      }
     },
     {
      "text": {
       "vi": "CaCl₂ (gói hút ẩm)",
       "en": "CaCl₂ (moisture absorber)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"85\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"700\" fill=\"#1e293b\">CaCl₂</text></svg>",
      "alt": {
       "vi": "Thẻ ghi công thức CaCl₂.",
       "en": "A card with the formula CaCl₂."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ca là kim loại, Cl là phi kim: Ca nhường 2 electron, mỗi Cl nhận 1.",
       "en": "Ca is a metal and Cl is a nonmetal: Ca gives 2 electrons and each Cl takes 1."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-nacl-steps-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Sắp thứ tự quá trình tạo liên kết ion trong magnesium oxide (MgO).",
     "en": "Order the steps that form the ionic bond in magnesium oxide (MgO)."
    },
    "explain": {
     "vi": "Mg nhường 2 electron, O nhận 2 electron. Hai ion Mg²⁺ và O²⁻ trái dấu nên hút nhau.",
     "en": "Mg gives 2 electrons and O takes them. Mg²⁺ and O²⁻ have opposite charges, so they attract."
    },
    "items": [
     {
      "text": {
       "vi": "Mg (2, 8, 2) gặp O (2, 6)",
       "en": "Mg (2, 8, 2) meets O (2, 6)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"52\" cy=\"70\" r=\"42\" fill=\"#e9d5ff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"52\" y=\"83.7\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e293b\">Mg</text><circle cx=\"148\" cy=\"70\" r=\"42\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"148\" y=\"83.7\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Nguyên tử Mg đứng cạnh nguyên tử O.",
       "en": "An Mg atom beside an O atom."
      }
     },
     {
      "text": {
       "vi": "Mg nhường 2 electron cho O",
       "en": "Mg gives 2 electrons to O"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"100\" y=\"38\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#c2410c\">2 e</text><circle cx=\"40\" cy=\"92\" r=\"36\" fill=\"#e9d5ff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"40\" y=\"105\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e293b\">Mg</text><line x1=\"80\" y1=\"92\" x2=\"113\" y2=\"92\" stroke=\"#c2410c\" stroke-width=\"4\"/><polygon points=\"121,92 110,85 110,99\" fill=\"#c2410c\"/><circle cx=\"160\" cy=\"92\" r=\"36\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"160\" y=\"105\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Mũi tên ghi 2 e đi từ Mg sang O.",
       "en": "An arrow marked 2 e goes from Mg to O."
      }
     },
     {
      "text": {
       "vi": "Tạo ion Mg²⁺ và O²⁻",
       "en": "Mg²⁺ and O²⁻ ions form"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"49\" cy=\"70\" r=\"44\" fill=\"#e9d5ff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"49\" y=\"82.6\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#1e293b\">Mg²⁺</text><circle cx=\"151\" cy=\"70\" r=\"44\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"151\" y=\"82.6\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#1e293b\">O²⁻</text></svg>",
      "alt": {
       "vi": "Ion Mg²⁺ và ion O²⁻ đứng tách nhau.",
       "en": "An Mg²⁺ ion and an O²⁻ ion standing apart."
      }
     },
     {
      "text": {
       "vi": "Hai ion trái dấu hút nhau",
       "en": "The oppositely charged ions attract"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"55\" cy=\"54\" r=\"44\" fill=\"#e9d5ff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"55\" y=\"66.6\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#1e293b\">Mg²⁺</text><circle cx=\"145\" cy=\"54\" r=\"44\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"145\" y=\"66.6\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#1e293b\">O²⁻</text><line x1=\"34\" y1=\"120\" x2=\"84\" y2=\"120\" stroke=\"#c2410c\" stroke-width=\"4\"/><polygon points=\"92,120 81,113 81,127\" fill=\"#c2410c\"/><line x1=\"166\" y1=\"120\" x2=\"116\" y2=\"120\" stroke=\"#c2410c\" stroke-width=\"4\"/><polygon points=\"108,120 119,113 119,127\" fill=\"#c2410c\"/></svg>",
      "alt": {
       "vi": "Ion Mg²⁺ và ion O²⁻ sát nhau, hai mũi tên hướng vào nhau.",
       "en": "Mg²⁺ and O²⁻ ions touching, with two arrows pointing towards each other."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Ban đầu là hai nguyên tử trung hoà. Phải chuyển electron xong mới có ion.",
     "en": "Start with two neutral atoms. Ions exist only after the electrons have moved."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Khôi nói: “Na và H đều có 1 electron lớp ngoài cùng, nên khi gặp Cl cả hai đều nhường hẳn electron.” Khôi sai ở đâu?",
   "en": "Khoi says: \"Na and H both have 1 outer electron, so both give it away completely when they meet Cl.\" Where is Khoi wrong?"
  },
  "points": [
   {
    "vi": "Na là kim loại, nhường hẳn 1 electron cho Cl, tạo Na⁺ và Cl⁻.",
    "en": "Na is a metal. It gives 1 electron away to Cl, forming Na⁺ and Cl⁻."
   },
   {
    "vi": "H là phi kim, dùng chung 1 cặp electron với Cl.",
    "en": "H is a nonmetal. It shares 1 electron pair with Cl."
   },
   {
    "vi": "Vậy NaCl có liên kết ion, còn HCl có liên kết cộng hoá trị.",
    "en": "So NaCl has an ionic bond, while HCl has a covalent bond."
   }
  ],
  "model": {
   "vi": "Khôi đúng khi nói Na và H đều có 1 electron lớp ngoài cùng, nhưng hai nguyên tố này khác loại. Na là kim loại nên nhường hẳn electron, tạo ion Na⁺ và Cl⁻ hút nhau. H là phi kim nên cùng Cl dùng chung một cặp electron.",
   "en": "Khoi is right that Na and H each have 1 outer electron, but they are different kinds of element. Na is a metal, so it gives its electron away, making Na⁺ and Cl⁻ ions that attract. H is a nonmetal, so it shares one electron pair with Cl."
  },
  "explain": {
   "vi": "Muốn đoán kiểu liên kết, xem nguyên tố là kim loại hay phi kim, không chỉ đếm electron.",
   "en": "To predict the bond type, check whether each element is a metal or a nonmetal; do not just count electrons."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"76\" cy=\"60\" r=\"34\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"76\" y=\"67.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Na</text><circle class=\"outer-electron\" cx=\"110\" cy=\"60\" r=\"4.5\" fill=\"#0f766e\"/><text x=\"142\" y=\"69\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+</text><circle cx=\"208\" cy=\"60\" r=\"34\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"208\" y=\"67.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cl</text><circle class=\"outer-electron\" cx=\"174\" cy=\"60\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"186.8\" cy=\"33.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"215.6\" cy=\"26.9\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"238.6\" cy=\"45.2\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"238.6\" cy=\"74.8\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"215.6\" cy=\"93.1\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"186.8\" cy=\"86.6\" r=\"4.5\" fill=\"#0f766e\"/><line x1=\"262\" y1=\"60\" x2=\"308\" y2=\"60\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"316,60 305,53 305,67\" fill=\"#475569\"/><text x=\"348\" y=\"71\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text><circle cx=\"76\" cy=\"160\" r=\"34\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"76\" y=\"167.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">H</text><circle class=\"outer-electron\" cx=\"110\" cy=\"160\" r=\"4.5\" fill=\"#0f766e\"/><text x=\"142\" y=\"169\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+</text><circle cx=\"208\" cy=\"160\" r=\"34\" fill=\"#ecfeff\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"208\" y=\"167.9\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cl</text><circle class=\"outer-electron\" cx=\"174\" cy=\"160\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"186.8\" cy=\"133.4\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"215.6\" cy=\"126.9\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"238.6\" cy=\"145.2\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"238.6\" cy=\"174.8\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"215.6\" cy=\"193.1\" r=\"4.5\" fill=\"#0f766e\"/><circle class=\"outer-electron\" cx=\"186.8\" cy=\"186.6\" r=\"4.5\" fill=\"#0f766e\"/><line x1=\"262\" y1=\"160\" x2=\"308\" y2=\"160\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"316,160 305,153 305,167\" fill=\"#475569\"/><text x=\"348\" y=\"171\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Hai hàng: Na và H, mỗi nguyên tử có 1 chấm, cùng gặp Cl có 7 chấm, kết quả là dấu hỏi.",
    "en": "Two rows: Na and H, each with 1 dot, meet Cl with 7 dots, with question marks for the results."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-bonds", [
 {
  "q": "p-bond-type-sort",
  "img": "salt-and-water",
  "h": 225,
  "alt": {
   "vi": "Một bát sứ nhỏ đựng các tinh thể muối ăn màu trắng đặt cạnh một cốc thuỷ tinh chứa nước trong trên bàn bếp gỗ.",
   "en": "A small ceramic bowl of white table salt crystals beside a clear glass of clean water on a wooden kitchen table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

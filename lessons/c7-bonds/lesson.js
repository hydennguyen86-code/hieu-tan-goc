/* Bài 6: mô hình nhường, nhận và dùng chung electron. Hình và ví dụ tự soạn. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', TEAL = '#0f766e', BLUE = '#1d4ed8', PURPLE = '#6d28d9', AMBER = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { fill: color || INK, size: size || 21, weight: 800 });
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
    pair(299, 204) + label(101, 250, 'Trái dấu hút nhau', 'Opposite ions attract', BLUE, 18) +
    label(299, 250, 'Dùng chung cặp', 'Share a pair', AMBER, 18), 290);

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
    id: 'c7-bonds', version: 5, minutes: 23,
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
          { type: 'text', text: q('Lớp electron ngoài cùng đầy của các khí hiếm này rất bền. Khi liên kết, các nguyên tử trong hình đạt cách sắp xếp electron giống vậy.',
            'The full outer shells of these noble gases are stable. When the atoms in the figures bond, they reach similar electron arrangements.') },
          { type: 'text', text: q('Muối rắn là mạng nhiều ion Na⁺ và Cl⁻, theo tỉ lệ 1 : 1. Nước gồm các phân tử H₂O riêng biệt.',
            'Solid salt is a lattice of Na⁺ and Cl⁻ ions in a 1 : 1 ratio. Water consists of separate H₂O molecules.') },
          { type: 'callout', kind: 'myth', text: q('Mất electron làm nguyên tử thành ion dương. Electron mang điện âm, nên khi mất electron, điện tích dương của proton trội hơn.',
            'Losing an electron makes a positive ion. Electrons are negative, so removing one leaves more positive charge from the protons.') },
          { type: 'callout', kind: 'myth', text: q('Hai chấm chung thuộc cùng một cặp. Khi đếm electron quanh từng H trong H₂, con tính cả cặp đó cho mỗi H.',
            'The two shared dots form one pair. When counting electrons around each H in H₂, count that pair for each H.') },
          { type: 'callout', kind: 'model', text: q('Hình chỉ vẽ electron lớp ngoài cùng. Hình nước đặt các kí hiệu thẳng hàng để dễ đếm. Phân tử nước thật có dạng gấp khúc.',
            'The pictures show only outer-shell electrons. Water is drawn in a line for easy counting. The actual water molecule is bent.') },
          { type: 'check', question: mc('check-ion', 'explain', q('Cl nhận một electron từ Na. Cl trở thành hạt nào?', 'Cl gains one electron from Na. What does it become?'),
            q('Ion Cl⁻', 'The Cl⁻ ion'), [
              [q('Ion Cl⁺', 'The Cl⁺ ion'), q('Electron mang điện âm. Nhận electron làm ion mang điện âm.', 'An electron is negative. Gaining one gives the ion a negative charge.')],
              [q('Nguyên tử Cl trung hoà', 'A neutral Cl atom'), q('Sau khi nhận, Cl có nhiều electron hơn proton.', 'After gaining one, Cl has more electrons than protons.')]
            ], q('Cl có thêm một điện tích âm nên thành Cl⁻.', 'Cl gains one negative charge and becomes Cl⁻.')) }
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
          mc('p-molecule', 'connect', q('H₂O có 2 H và 1 O. O tạo cặp electron chung với những nguyên tử nào?', 'H₂O has 2 H atoms and 1 O atom. Which atoms share an electron pair with O?'),
            q('Với từng nguyên tử H', 'With each H atom'), [
              [q('Chỉ với một nguyên tử H', 'With just one H atom'), q('Hình H₂O có một cặp chung ở mỗi đoạn nối O và H.', 'The H₂O picture has one shared pair on each O–H connection.')],
              [q('Chỉ giữa hai nguyên tử H', 'Only between the two H atoms'), q('Trong nước, hai H đều liên kết với O.', 'In water, both H atoms bond to O.')]
            ], q('O dùng chung một cặp electron với mỗi H.', 'O shares one electron pair with each H.')),
          mc('p-error', 'find-error', q('Một bạn nói Na nhường electron nên thành Na⁻. Bạn ấy nhầm ở đâu?', 'A friend says Na loses an electron and becomes Na⁻. What went wrong?'),
            q('Dấu điện tích của ion', 'The sign of the ion charge'), [
              [q('Chiều chuyển electron', 'The direction of electron transfer'), q('Chiều Na sang Cl là đúng.', 'The transfer from Na to Cl is correct.')],
              [q('Kí hiệu của sodium', 'The symbol for sodium'), q('Na đúng là kí hiệu của sodium.', 'Na is the correct symbol for sodium.')]
            ], q('Mất electron mang điện âm nên Na mang điện dương, thành Na⁺.', 'Losing a negative electron gives Na a positive charge, so it becomes Na⁺.')),
          mcFull('c7-bnd-err-h2o-count', 'find-error', q('Nhìn sơ đồ phân tử H₂O trong bài, bạn Linh đếm 4 chấm xanh riêng rồi nói: "Quanh O chỉ có 4 electron lớp ngoài cùng." Linh đếm thiếu gì?', 'Looking at the H₂O diagram, Linh counts the 4 unshared blue dots and says: "O has only 4 outer electrons." What did Linh miss?'),
            { svg: figWaterCount, alt: q('Sơ đồ phân tử H₂O có O ở giữa với 4 chấm xanh riêng và hai cặp chấm cam nối với hai H, dưới O ghi dấu hỏi e.', 'H₂O diagram with O in the middle showing 4 unshared blue dots and two shared orange pairs to H, labelled ? e below.') }, [
              [q('Thiếu 4 electron ở 2 cặp dùng chung với hai nguyên tử H', 'Missing 4 electrons in the 2 pairs shared with the two H atoms'), q('Đúng. Cặp electron dùng chung tính cho cả O và H, nên quanh O có 4 chấm riêng + 4 chấm chung = 8 electron.', 'Right. Shared pairs count for both O and H, so O has 4 unshared + 4 shared = 8 outer electrons.')],
              [q('Thiếu 2 electron vì chỉ tính một nửa mỗi cặp dùng chung', 'Missing 2 electrons by counting only half of each shared pair'), q('Mỗi cặp dùng chung gồm 2 electron và đều tính trọn cho cả hai nguyên tử tham gia, nên 2 cặp chung góp 4 electron quanh O.', 'Each shared pair has 2 electrons counted in full for both atoms, so 2 shared pairs contribute 4 electrons around O.')],
              [q('Linh không đếm thiếu vì cặp dùng chung chỉ thuộc về H', 'Linh missed nothing because the shared pairs belong only to H'), q('Trong liên kết cộng hoá trị, cặp dùng chung thuộc về cả O và H; nhờ vậy O đạt đủ 8 electron lớp ngoài cùng.', 'In a covalent bond, shared pairs count around both O and H, giving O a full 8 outer electrons.')]
            ], q('Khi đếm electron lớp ngoài cùng trong H₂O, O có 4 electron riêng và 2 cặp (4 electron) dùng chung với hai H, tổng cộng 8 electron.', 'Counting outer electrons in H₂O, O has 4 unshared electrons plus 2 shared pairs (4 electrons) with the two H atoms, totalling 8.')),
          mc('p-separated', 'what-if', q('Trong mô hình, nếu Na và Cl chưa chuyển electron thì mỗi nguyên tử mang điện tích gì?', 'In the model, if Na and Cl have not transferred an electron, what charge does each atom have?'),
            q('Cả hai đều trung hoà', 'Both are neutral'), [
              [q('Na dương, Cl âm', 'Na positive, Cl negative'), q('Đó là hai ion hình thành sau khi chuyển electron.', 'Those are the ions formed after the transfer.')],
              [q('Na âm, Cl dương', 'Na negative, Cl positive'), q('Lúc đầu, mỗi nguyên tử có số electron bằng số proton.', 'At first, each atom has equal numbers of electrons and protons.')]
            ], q('Mỗi nguyên tử ban đầu có số electron bằng số proton.', 'Each atom starts with equal numbers of electrons and protons.')),
          mcFull('c7-bnd-whatif-na-to-k', 'what-if', q('Potassium (K) cùng nhóm IA với Na nên cũng có 1 electron lớp ngoài cùng. Nếu thay Na bằng K để liên kết với Cl, điều gì xảy ra?', 'Potassium (K) shares group IA with Na, so it also has 1 outer-shell electron. If K replaces Na to bond with Cl, what happens?'),
            { svg: figKtoCl, alt: q('Nguyên tử K có 1 chấm electron lớp ngoài cùng và nguyên tử Cl có 7 chấm electron, ở giữa đánh dấu hỏi.', 'A K atom with 1 outer-shell electron dot and a Cl atom with 7 outer-shell dots, with a question mark between them.') }, [
              [q('K nhường 1 electron cho Cl tạo ion K⁺ và ion Cl⁻', 'K transfers 1 electron to Cl, forming K⁺ and Cl⁻ ions'), q('Đúng. Giống Na, K có 1 electron lớp ngoài cùng nên nhường 1 electron cho Cl, tạo ion K⁺ và Cl⁻ hút nhau.', 'Right. Like Na, K has 1 outer electron and transfers it to Cl, forming K⁺ and Cl⁻ ions that attract.')],
              [q('K và Cl dùng chung 1 cặp electron như trong H₂', 'K and Cl share 1 electron pair like in H₂'), q('K là kim loại có 1 electron lớp ngoài cùng còn Cl có 7 electron; K nhường hẳn 1 electron cho Cl thay vì dùng chung.', 'K is a metal with 1 outer electron and Cl has 7; K transfers 1 electron to Cl rather than sharing a pair.')],
              [q('K nhận 1 electron từ Cl tạo ion K⁻ và ion Cl⁺', 'K gains 1 electron from Cl, forming K⁻ and Cl⁺ ions'), q('K chỉ có 1 electron lớp ngoài cùng nên dễ nhường 1 electron (thành K⁺), còn Cl có 7 electron nên nhận thêm 1 (thành Cl⁻).', 'K has 1 outer electron so it loses 1 (becoming K⁺), while Cl has 7 so it gains 1 (becoming Cl⁻).')]
            ], q('Các nguyên tử nhóm IA đều có 1 electron lớp ngoài cùng nên K liên kết với Cl giống Na, nhường 1 electron tạo ion K⁺ và Cl⁻.', 'Group IA atoms each have 1 outer electron, so K bonds with Cl just like Na: transferring 1 electron to form K⁺ and Cl⁻ ions.')),
          mc('p-helium', 'explain', q('He đã đầy lớp thứ nhất. Lớp đó có mấy electron?', 'He has a full first shell. How many electrons does it contain?'),
            q('Hai electron', 'Two electrons'), [
              [q('Tám electron', 'Eight electrons'), q('Ne và Ar có tám ở lớp ngoài cùng; He chỉ có lớp thứ nhất.', 'Ne and Ar have eight in their outer shells. He has only its first shell.')],
              [q('Một electron', 'One electron'), q('Một electron là số electron của H.', 'One electron is the number for H.')]
            ], q('Lớp thứ nhất đầy khi có 2 electron.', 'The first shell is full with 2 electrons.'))
        ]
      },
      apply: {
        intro: q('Con dùng sơ đồ electron để giải thích hai chất quen thuộc.', 'Use electron diagrams to explain two familiar substances.'),
        questions: [
          mc('a-salt', 'real-world', q('Điều gì giữ ion Na⁺ và Cl⁻ gần nhau trong hạt muối?', 'What holds Na⁺ and Cl⁻ close together in a grain of salt?'),
            q('Lực hút giữa hai ion', 'Attraction between the ions'), [
              [q('Cặp electron dùng chung', 'A shared pair of electrons'), q('NaCl tạo ion do đã chuyển electron.', 'NaCl forms ions after electron transfer.')],
              [q('Lực đẩy giữa hai ion', 'Repulsion between the ions'), q('Hai ion trái dấu hút nhau.', 'Ions with opposite charges attract.')]
            ], q('Hai ion trái dấu hút nhau. Đó là liên kết ion.', 'The oppositely charged ions attract. This is an ionic bond.')),
          mc('a-water', 'real-world', q('Trong giọt nước, điều gì giữ H liên kết với O bên trong mỗi phân tử?', 'In a drop of water, what holds H to O inside each molecule?'),
            q('Cặp electron dùng chung', 'A shared pair of electrons'), [
              [q('Một electron chuyển hẳn sang H', 'An electron moved entirely to H'), q('Cặp electron dùng chung này tính cho cả H và O.', 'The electron pair counts around both H and O.')],
              [q('Hai nguyên tử H hút nhau', 'Attraction between two H atoms'), q('Mỗi H liên kết với O.', 'Each H bonds to O.')]
            ], q('Mỗi H dùng chung với O một cặp electron. Đó là liên kết cộng hoá trị.', 'Each H shares an electron pair with O. This is a covalent bond.'))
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
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"72\" cy=\"88\" r=\"22\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"72\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><circle cx=\"132\" cy=\"88\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"132\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cl</text><text x=\"100\" y=\"44\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Muối ăn NaCl</text><text class=\"en\" x=\"100\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#5b21b6\">Table salt</text></g><circle cx=\"300\" cy=\"88\" r=\"24\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><text x=\"300\" y=\"95\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">O</text><circle cx=\"268\" cy=\"112\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"268\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"332\" cy=\"112\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"332\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Nước H₂O</text><text class=\"en\" x=\"300\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Water H₂O</text></g></svg>",
  "alt": {
   "vi": "Trái: muối ăn gồm các hạt Na và Cl kèm dấu hỏi; phải: giọt nước gồm cụm H2O.",
   "en": "Left: salt showing Na and Cl particles with ?; right: water drop showing H2O clusters."
  }
 },
 "figures": {
  "p-molecule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"16\" fill=\"#ef4444\"/><text x=\"200\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">+8</text><circle cx=\"200\" cy=\"110\" r=\"32\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.6\"/><circle cx=\"200\" cy=\"78\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"200\" cy=\"142\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"200\" cy=\"110\" r=\"56\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"192\" cy=\"55\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"208\" cy=\"55\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"192\" cy=\"165\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"208\" cy=\"165\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"144\" cy=\"110\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"256\" cy=\"110\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"72\" cy=\"110\" r=\"14\" fill=\"#3b82f6\"/><text x=\"72\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">H</text><circle cx=\"72\" cy=\"110\" r=\"30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.8\"/><circle cx=\"102\" cy=\"110\" r=\"4\" fill=\"#ea580c\"/><circle cx=\"328\" cy=\"110\" r=\"14\" fill=\"#3b82f6\"/><text x=\"328\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">H</text><circle cx=\"328\" cy=\"110\" r=\"30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.8\"/><circle cx=\"298\" cy=\"110\" r=\"4\" fill=\"#ea580c\"/><text x=\"123\" y=\"117\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"277\" y=\"117\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O (2, 6) dùng chung e với 2 H</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">O (2, 6) shares e with 2 H</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử O ở giữa và hai nguyên tử H hai bên kèm dấu hỏi chỗ dùng chung electron.",
    "en": "Oxygen atom in the middle with two hydrogen atoms on either side and ? at the bond."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"102\" cy=\"116\" r=\"14\" fill=\"#ef4444\"/><text x=\"102\" y=\"121\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">+11</text><circle cx=\"102\" cy=\"116\" r=\"28\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.6\"/><circle cx=\"102\" cy=\"116\" r=\"46\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.6\"/><circle cx=\"102\" cy=\"116\" r=\"64\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"102\" cy=\"88\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"144\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"70\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"102\" cy=\"162\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"56\" cy=\"116\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"148\" cy=\"116\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"84\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"134\" cy=\"84\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"148\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"134\" cy=\"148\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"166\" cy=\"116\" r=\"5.5\" fill=\"#dc2626\"/><line x1=\"176\" y1=\"116\" x2=\"238\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"246,116 237,121 237,111\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"218\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Nhường 1 e</text><text class=\"en\" x=\"218\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" fill=\"#dc2626\">Loses 1 e</text></g><rect x=\"254\" y=\"72\" width=\"132\" height=\"88\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"320\" y=\"110\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Thành Na⁻ ?</text><text class=\"en\" x=\"320\" y=\"128\" text-anchor=\"middle\" font-size=\"14\" fill=\"#9a3412\">Becomes Na⁻?</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử Na nhường 1 electron ra ngoài kèm câu hỏi liệu có thành ion Na âm.",
    "en": "Sodium atom losing 1 outer electron with a question asking if it becomes Na−."
   }
  },
  "p-separated": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"164\" height=\"152\" rx=\"14\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><rect x=\"216\" y=\"34\" width=\"164\" height=\"152\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"102\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><text x=\"102\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">11 p, 11 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Điện tích = ?</text><text class=\"en\" x=\"102\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Charge = ?</text></g><text x=\"298\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Cl</text><text x=\"298\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">17 p, 17 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Điện tích = ?</text><text class=\"en\" x=\"298\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Charge = ?</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử Na (11 p, 11 e) và Cl (17 p, 17 e) tách rời, hỏi điện tích.",
    "en": "Separated Na (11 p, 11 e) and Cl (17 p, 17 e) atoms each asking for total charge."
   }
  },
  "p-helium": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"154\" cy=\"110\" r=\"64\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"154\" cy=\"110\" r=\"24\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"154\" y=\"118\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#991b1b\">+2</text><rect x=\"252\" y=\"76\" width=\"124\" height=\"68\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"314\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#c2410c\">? e</text></svg>",
   "alt": {
    "vi": "Mô hình nguyên tử Helium có hạt nhân +2 và 1 vòng vỏ trống gắn dấu ? e.",
    "en": "Helium atom model with +2 nucleus and one empty shell marked ? e."
   }
  },
  "a-salt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"94\" cy=\"74\" r=\"24\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"94\" y=\"81\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Na⁺</text><circle cx=\"154\" cy=\"74\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"154\" y=\"81\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cl⁻</text><circle cx=\"94\" cy=\"134\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"94\" y=\"141\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cl⁻</text><circle cx=\"154\" cy=\"134\" r=\"24\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"154\" y=\"141\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Na⁺</text><circle cx=\"300\" cy=\"104\" r=\"28\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"114\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Tinh thể muối ăn gồm các ion Na+ tím và Cl− xanh xếp xen kẽ kèm dấu hỏi lực giữ.",
    "en": "Salt crystal of alternating purple Na+ and green Cl− ions with ? asking what holds them."
   }
  },
  "a-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"176\" y1=\"92\" x2=\"118\" y2=\"144\" stroke=\"#475569\" stroke-width=\"5\"/><line x1=\"224\" y1=\"92\" x2=\"282\" y2=\"144\" stroke=\"#475569\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"84\" r=\"32\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">O</text><circle cx=\"110\" cy=\"152\" r=\"22\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"110\" y=\"160\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"290\" cy=\"152\" r=\"22\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"290\" y=\"160\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0369a1\">H</text><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Phân tử nước gồm 1 quả cầu O đỏ nối 2 quả cầu H trắng kèm dấu hỏi chỗ nối.",
    "en": "Water molecule with red O sphere linked to two white H spheres and ? at the bond."
   }
  }
 },
 "cards": {
  "he": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"106\" cy=\"94\" r=\"42\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"106\" cy=\"52\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"106\" cy=\"136\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"106\" cy=\"94\" r=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"106\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">He</text><circle cx=\"294\" cy=\"94\" r=\"40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"54\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"134\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"94\" r=\"62\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"32\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"250.2\" cy=\"50.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"232\" cy=\"94\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"250.2\" cy=\"137.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"156\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"337.8\" cy=\"137.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"356\" cy=\"94\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"337.8\" cy=\"50.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"294\" cy=\"94\" r=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"294\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Ne</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Vỏ ngoài bền (2 e / 8 e)</text><text class=\"en\" x=\"200\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Stable outer shell (2 / 8 e)</text></g></svg>",
   "alt": {
    "vi": "Mô hình khí hiếm He có 2 e lớp ngoài và Ne có 8 e lớp ngoài bền vững.",
    "en": "Noble gas models of He (2 outer e) and Ne (8 outer e) showing stable outer shells."
   }
  },
  "plus": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"144\" height=\"96\" rx=\"12\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"90\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na</text><text x=\"90\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">11 p, 11 e</text><line x1=\"168\" y1=\"82\" x2=\"224\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"232,82 224,85.6 224,78.4\" fill=\"#dc2626\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−1 e</text><rect x=\"238\" y=\"34\" width=\"144\" height=\"96\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"310\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Na⁺</text><text x=\"310\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">11 p, 10 e</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Nhường e → ion dương (+)</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Lose e → positive ion (+)</text></g></svg>",
   "alt": {
    "vi": "Na nhường 1 electron thành ion dương Na+ vì số proton nhiều hơn electron.",
    "en": "Sodium loses 1 electron to become positive ion Na+ with more protons than electrons."
   }
  },
  "ions": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"110\" cy=\"96\" r=\"36\" fill=\"#e9d5ff\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><text x=\"110\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">Na⁺</text><circle cx=\"290\" cy=\"96\" r=\"36\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"290\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Cl⁻</text><line x1=\"156\" y1=\"96\" x2=\"186\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"194,96 186,99.6 186,92.4\" fill=\"#dc2626\"/><line x1=\"244\" y1=\"96\" x2=\"214\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"206,96 214,92.4 214,99.6\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Liên kết ion (hút trái dấu)</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Ionic bond (opposite attract)</text></g></svg>",
   "alt": {
    "vi": "Electron chuyển từ Na sang Cl tạo ion Na+ và Cl− hút nhau bằng liên kết ion.",
    "en": "Electron transfer from Na to Cl forming Na+ and Cl− ions attracting in an ionic bond."
   }
  },
  "water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"96\" r=\"34\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">O</text><circle cx=\"96\" cy=\"96\" r=\"24\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"96\" y=\"104\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">H</text><circle cx=\"304\" cy=\"96\" r=\"24\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"304\" y=\"104\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">H</text><circle cx=\"144\" cy=\"88\" r=\"5\" fill=\"#2563eb\"/><circle cx=\"144\" cy=\"104\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"256\" cy=\"88\" r=\"5\" fill=\"#2563eb\"/><circle cx=\"256\" cy=\"104\" r=\"5\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Liên kết cộng hoá trị</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Covalent bond (shared e)</text></g></svg>",
   "alt": {
    "vi": "Phân tử H2O có hai cặp electron dùng chung giữa O và hai nguyên tử H.",
    "en": "Water molecule with two shared electron pairs forming covalent bonds between O and H."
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
     "vi": "Xếp mỗi chất quen thuộc vào đúng kiểu liên kết hoá học tạo nên nó.",
     "en": "Sort each familiar substance into the type of chemical bond that forms it."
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
       "vi": "Muối ăn (NaCl)",
       "en": "Table salt (NaCl)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"74,40 94,30 114,40 94,50\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"74,40 94,50 94,72 74,62\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"94,50 114,40 114,62 94,72\" fill=\"#7dd3fc\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"104,56 122,48 140,56 122,64\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"104,56 122,64 122,84 104,76\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"122,64 140,56 140,76 122,84\" fill=\"#7dd3fc\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"56,58 72,50 88,58 72,66\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"56,58 72,66 72,84 56,76\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"72,66 88,58 88,76 72,84\" fill=\"#7dd3fc\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">NaCl</text></svg>",
      "alt": {
       "vi": "Các khối tinh thể muối ăn màu xanh nhạt kèm công thức NaCl.",
       "en": "Light blue table salt crystals labelled NaCl."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Na (kim loại) nhường electron cho Cl (phi kim) tạo ion Na⁺ và Cl⁻ hút nhau bằng liên kết ion.",
       "en": "Metal Na transfers an electron to non-metal Cl, forming Na⁺ and Cl⁻ in an ionic bond."
      }
     },
     {
      "text": {
       "vi": "Nước tinh khiết (H₂O)",
       "en": "Pure water (H₂O)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M100,20 Q128,62 100,84 Q72,62 100,20 Z\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M94,38 Q86,56 94,70\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">H₂O</text></svg>",
      "alt": {
       "vi": "Giọt nước màu xanh nhạt kèm công thức H2O.",
       "en": "Light blue water drop labelled H2O."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "H và O đều là phi kim, chúng dùng chung cặp electron tạo liên kết cộng hoá trị.",
       "en": "Both H and O are non-metals that share electron pairs in covalent bonds."
      }
     },
     {
      "text": {
       "vi": "Khí oxygen (O₂)",
       "en": "Oxygen gas (O₂)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"80\" cy=\"54\" r=\"22\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"54\" r=\"22\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"80\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"120\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">O₂</text></svg>",
      "alt": {
       "vi": "Hai quả cầu O màu xanh nhạt ghép đôi ghi O2.",
       "en": "Two light blue oxygen spheres paired as O2."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hai nguyên tử phi kim O dùng chung electron với nhau tạo liên kết cộng hoá trị.",
       "en": "Two non-metal O atoms share electrons to form a covalent bond."
      }
     },
     {
      "text": {
       "vi": "Magnesium oxide (MgO)",
       "en": "Magnesium oxide (MgO)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"76\" rx=\"58\" ry=\"12\" fill=\"#bae6fd\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M54,74 Q100,26 146,74 Z\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"60\" r=\"2.5\" fill=\"#64748b\"/><circle cx=\"100\" cy=\"50\" r=\"2.5\" fill=\"#64748b\"/><circle cx=\"116\" cy=\"60\" r=\"2.5\" fill=\"#64748b\"/><circle cx=\"94\" cy=\"66\" r=\"2.5\" fill=\"#64748b\"/><circle cx=\"108\" cy=\"66\" r=\"2.5\" fill=\"#64748b\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">MgO</text></svg>",
      "alt": {
       "vi": "Đống bột màu xanh nhạt kèm công thức MgO.",
       "en": "Light blue powder mound labelled MgO."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mg (kim loại) nhường 2 electron cho O (phi kim) tạo liên kết ion giữa Mg²⁺ và O²⁻.",
       "en": "Metal Mg gives 2 electrons to non-metal O, forming an ionic bond between Mg²⁺ and O²⁻."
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
     "vi": "Sắp đúng thứ tự quá trình hình thành liên kết ion trong muối ăn (NaCl) từ nguyên tử Na và Cl.",
     "en": "Order the steps showing how an ionic bond forms in table salt (NaCl) from Na and Cl atoms."
    },
    "explain": {
     "vi": "Na nhường 1 electron cho Cl để cả hai đạt lớp vỏ bền giống khí hiếm, tạo ra ion Na⁺ và Cl⁻ hút nhau bằng lực hút tĩnh điện.",
     "en": "Na gives 1 electron to Cl so both reach noble-gas shells, creating Na⁺ and Cl⁻ ions that attract electrostatically."
    },
    "items": [
     {
      "text": {
       "vi": "Na (2,8,1) gặp Cl (2,8,7)",
       "en": "Na (2,8,1) meets Cl (2,8,7)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"58\" cy=\"70\" r=\"26\" fill=\"#e9d5ff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"58\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Na</text><circle cx=\"142\" cy=\"70\" r=\"26\" fill=\"#bbf7d0\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"142\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cl</text></svg>",
      "alt": {
       "vi": "Nguyên tử Na có 1 e ngoài cùng cạnh nguyên tử Cl có 7 e ngoài cùng.",
       "en": "Na atom with 1 outer e beside Cl atom with 7 outer e."
      }
     },
     {
      "text": {
       "vi": "Na nhường 1 e cho Cl",
       "en": "Na transfers 1 electron to Cl"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"48\" cy=\"76\" r=\"22\" fill=\"#e9d5ff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"48\" y=\"83\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Na</text><circle cx=\"152\" cy=\"76\" r=\"22\" fill=\"#bbf7d0\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"152\" y=\"83\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cl</text><line x1=\"74\" y1=\"62\" x2=\"117\" y2=\"62\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"124,62 117,65.2 117,58.9\" fill=\"#dc2626\"/><text x=\"100\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1 e</text></svg>",
      "alt": {
       "vi": "Mũi tên 1 electron bay từ lớp ngoài Na sang lớp ngoài Cl.",
       "en": "Arrow showing 1 electron transferring from Na to Cl."
      }
     },
     {
      "text": {
       "vi": "Tạo ion Na⁺ và Cl⁻",
       "en": "Ions Na⁺ and Cl⁻ form"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"56\" cy=\"64\" r=\"24\" fill=\"#e9d5ff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"56\" y=\"71\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"144\" cy=\"64\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"144\" y=\"71\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><text x=\"56\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">(2,8)</text><text x=\"144\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">(2,8,8)</text></svg>",
      "alt": {
       "vi": "Ion Na+ (2,8) và ion Cl− (2,8,8) đều bền vững 8 e ngoài cùng.",
       "en": "Stable Na+ (2,8) and Cl− (2,8,8) ions with 8 outer electrons."
      }
     },
     {
      "text": {
       "vi": "Hai ion trái dấu hút nhau",
       "en": "Opposite ions attract strongly"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"52\" cy=\"70\" r=\"24\" fill=\"#e9d5ff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"52\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Na⁺</text><circle cx=\"148\" cy=\"70\" r=\"24\" fill=\"#bbf7d0\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"148\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cl⁻</text><line x1=\"80\" y1=\"70\" x2=\"92\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"98,70 92,72.7 92,67.3\" fill=\"#dc2626\"/><line x1=\"120\" y1=\"70\" x2=\"108\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"102,70 108,67.3 108,72.7\" fill=\"#dc2626\"/></svg>",
      "alt": {
       "vi": "Ion Na+ và Cl− hút chặt vào nhau tạo tinh thể NaCl.",
       "en": "Na+ and Cl− ions pulling together into NaCl crystal."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Ban đầu Na có 1 e lớp ngoài cùng và Cl có 7 e lớp ngoài cùng, cả hai chưa bền vững.",
     "en": "Initially Na has 1 outer electron and Cl has 7; neither has a full outer shell."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Khôi nói: “Vì nguyên tử Na nhường bớt 1 electron nên nó bị mất bớt hạt, phải mang dấu trừ (Na⁻).” Khôi sai ở đâu?",
   "en": "Khoi says: \"Since an Na atom gives away 1 electron, it loses a particle and should have a minus sign (Na⁻).\" Where is Khoi wrong?"
  },
  "points": [
   {
    "vi": "Electron mang điện tích âm (−), còn proton trong hạt nhân mang điện tích dương (+).",
    "en": "Electrons carry negative charge (−), while protons in the nucleus carry positive charge (+)."
   },
   {
    "vi": "Khi Na (11 p, 11 e) nhường 1 electron, nó còn 11 proton dương và chỉ 10 electron âm.",
    "en": "When Na (11 p, 11 e) loses 1 electron, it has 11 positive protons and only 10 negative electrons."
   },
   {
    "vi": "Số điện tích dương nhiều hơn âm 1 đơn vị nên Na trở thành ion dương Na⁺, không phải Na⁻.",
    "en": "Having one more positive than negative charge makes it a positive ion Na⁺, not Na⁻."
   }
  ],
  "model": {
   "vi": "Khôi sai vì electron mang điện tích âm. Ban đầu nguyên tử Na có 11 proton (+) và 11 electron (−) nên trung hoà. Khi nhường đi 1 electron âm, Na còn 11 (+) và 10 (−), dư ra 1 điện tích dương nên trở thành ion dương Na⁺.",
   "en": "Khoi is wrong because electrons are negatively charged. Neutral Na has 11 protons (+) and 11 electrons (−). Losing 1 negative electron leaves 11 (+) and 10 (−), a net +1 charge, forming the positive ion Na⁺."
  },
  "explain": {
   "vi": "Mất bớt hạt mang điện âm thì nguyên tử trở nên dư điện dương và tạo thành ion dương.",
   "en": "Losing negatively charged electrons leaves a surplus of positive charge, forming a positive ion."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"42\" width=\"136\" height=\"92\" rx=\"12\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"84\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">11 (+), 11 (−)</text><line x1=\"158\" y1=\"88\" x2=\"216\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"224,88 216,91.6 216,84.4\" fill=\"#dc2626\"/><text x=\"191\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−1 e</text><rect x=\"230\" y=\"42\" width=\"154\" height=\"92\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"307\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">11 (+), 10 (−)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Điện tích ion = ?</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Ion charge = ?</text></g></svg>",
   "alt": {
    "vi": "Na từ 11 (+) và 11 (−) bớt 1 electron còn 11 (+) và 10 (−), hỏi điện tích ion.",
    "en": "Na goes from 11(+) 11(−) minus 1 electron to 11(+) 10(−), asking resulting ion charge."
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

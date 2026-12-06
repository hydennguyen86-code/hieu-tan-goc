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
    pair(299, 204) + label(101, 250, 'Trái dấu hút nhau', 'Opposite ions attract', BLUE, 17) +
    label(299, 250, 'Dùng chung cặp', 'Share a pair', AMBER, 17), 290);

  function mc(id, kind, prompt, correct, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: explain }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  KL.registerLesson({
    id: 'c7-bonds', version: 3, minutes: 23,
    summary: q('Muối ăn và nước đều có liên kết hoá học. Con thử xem electron chuyển đi hay được dùng chung.',
      'Salt and water both have chemical bonds. Explore whether their electrons move or are shared.'),
    terms: [q('electron lớp ngoài cùng', 'outer-shell electron'), q('ion dương', 'positive ion'), q('ion âm', 'negative ion'),
      q('liên kết ion', 'ionic bond'), q('liên kết cộng hoá trị', 'covalent bond')],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Liên kết ion và cộng hoá trị', 'Ionic and covalent bonds in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=KHTN+7+gioi+thieu+ve+lien+ket+hoa+hoc' },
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
          Object.assign(mc('p-molecule', 'connect', q('H₂O có 2 H và 1 O. O tạo cặp electron chung với những nguyên tử nào?', 'H₂O has 2 H atoms and 1 O atom. Which atoms share an electron pair with O?'),
            q('Với từng nguyên tử H', 'With each H atom'), [
              [q('Chỉ với một nguyên tử H', 'With just one H atom'), q('Hình H₂O có một cặp chung ở mỗi đoạn nối O và H.', 'The H₂O picture has one shared pair on each O–H connection.')],
              [q('Chỉ giữa hai nguyên tử H', 'Only between the two H atoms'), q('Trong nước, hai H đều liên kết với O.', 'In water, both H atoms bond to O.')]
            ], q('O dùng chung một cặp electron với mỗi H.', 'O shares one electron pair with each H.')), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối công thức phân tử H₂O với các cặp electron dùng chung\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Bài trước: Phân tử H₂O</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Earlier: H₂O molecule</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">1 nguyên tử O + 2 H</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">Đều là phi kim</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">All non-metal atoms</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Liên kết cộng hoá trị</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Covalent bonds</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">H : O : H</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">O góp 1 cặp chung với mỗi H</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">O shares 1 pair with each H</text></svg>", alt: {"vi":"Trong phân tử H₂O, nguyên tử O tạo một cặp electron dùng chung với từng nguyên tử H.","en":"In an H₂O molecule, the O atom forms one shared electron pair with each H atom."} } }),
          mc('p-error', 'find-error', q('Một bạn nói Na nhường electron nên thành Na⁻. Bạn ấy nhầm ở đâu?', 'A friend says Na loses an electron and becomes Na⁻. What went wrong?'),
            q('Dấu điện tích của ion', 'The sign of the ion charge'), [
              [q('Chiều chuyển electron', 'The direction of electron transfer'), q('Chiều Na sang Cl là đúng.', 'The transfer from Na to Cl is correct.')],
              [q('Kí hiệu của sodium', 'The symbol for sodium'), q('Na đúng là kí hiệu của sodium.', 'Na is the correct symbol for sodium.')]
            ], q('Mất electron mang điện âm nên Na mang điện dương, thành Na⁺.', 'Losing a negative electron gives Na a positive charge, so it becomes Na⁺.')),
          mc('p-separated', 'what-if', q('Trong mô hình, nếu Na và Cl chưa chuyển electron thì mỗi nguyên tử mang điện tích gì?', 'In the model, if Na and Cl have not transferred an electron, what charge does each atom have?'),
            q('Cả hai đều trung hoà', 'Both are neutral'), [
              [q('Na dương, Cl âm', 'Na positive, Cl negative'), q('Đó là hai ion hình thành sau khi chuyển electron.', 'Those are the ions formed after the transfer.')],
              [q('Na âm, Cl dương', 'Na negative, Cl positive'), q('Lúc đầu, mỗi nguyên tử có số electron bằng số proton.', 'At first, each atom has equal numbers of electrons and protons.')]
            ], q('Mỗi nguyên tử ban đầu có số electron bằng số proton.', 'Each atom starts with equal numbers of electrons and protons.')),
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

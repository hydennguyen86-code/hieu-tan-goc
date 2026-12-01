/* [Opus-D] c7-valence - Valence and chemical formulas (Science 7, lesson 7).
 * All explanations, questions and figures are original (no textbook text or pictures).
 * Builds on c7-molecules: valence = number of shared electron pairs.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#16a34a', RED = '#dc2626';
  var ROMAN = ['', 'I', 'II', 'III', 'IV'];

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  /** Static "hands" drawing: x atoms of A (valence vA) on top, y atoms of B (valence vB) below, hands joined in order. */
  function handsSvg(symA, vA, x, symB, vB, y, x0, w, yA, yB, groups) {
    var out = '', tA = [], tB = [], R = 24;
    function tips(cx, cy, v, down, list) {
      var fan = v === 1 ? 0 : Math.min(130, 40 * (v - 1));
      for (var k = 0; k < v; k++) {
        var ang = (down ? 270 : 90) + (v === 1 ? 0 : (-fan / 2 + fan * k / (v - 1))) * (down ? -1 : 1);
        list.push({ b: polar(cx, cy, R, ang), t: polar(cx, cy, R + 22, ang) });
      }
    }
    function atom(cx, cy, sym, v, fill, stroke, down) {
      return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="' + R + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">' + sym + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (down ? cy - R - 8 : cy + R + 20) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#475569">' + ROMAN[v] + '</text>';
    }
    var atoms = '';
    for (var i = 0; i < x; i++) { var ax = x0 + w * (i + 0.5) / x; tips(ax, yA, vA, true, tA); atoms += atom(ax, yA, symA, vA, '#ccfbf1', '#0f766e', true); }
    for (var j = 0; j < y; j++) { var bx = x0 + w * (j + 0.5) / y; tips(bx, yB, vB, false, tB); atoms += atom(bx, yB, symB, vB, '#fee2e2', '#b91c1c', false); }
    tA.sort(function (p, q) { return p.t.x - q.t.x; }); tB.sort(function (p, q) { return p.t.x - q.t.x; });
    tA.concat(tB).forEach(function (p) { out += '<line x1="' + p.b.x.toFixed(1) + '" y1="' + p.b.y.toFixed(1) + '" x2="' + p.t.x.toFixed(1) + '" y2="' + p.t.y.toFixed(1) + '" stroke="#334155" stroke-width="4" stroke-linecap="round"/>'; });
    for (var k = 0; k < Math.min(tA.length, tB.length); k++) {
      var col = groups ? groups[k] : GREEN;
      out += '<line x1="' + tA[k].t.x.toFixed(1) + '" y1="' + tA[k].t.y.toFixed(1) + '" x2="' + tB[k].t.x.toFixed(1) + '" y2="' + tB[k].t.y.toFixed(1) + '" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return out + atoms;
  }

  /* Figure 1 (why): Al2O3 - 6 hands meet 6 hands */
  var figAl = '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="300" fill="#f8fafc"/>' +
    handsSvg('Al', 3, 2, 'O', 2, 3, 40, 420, 74, 214) +
    T(590, 70, '2 Al × III = 6 tay', '2 Al × III = 6 hands', { size: 17, weight: 800, fill: '#0f766e' }) +
    T(590, 150, '=', '=', { size: 26, weight: 800, fill: INK }) +
    T(590, 210, '3 O × II = 6 tay', '3 O × II = 6 hands', { size: 17, weight: 800, fill: '#b91c1c' }) +
    T(590, 268, 'Al₂O₃: không tay nào thừa', 'Al2O3: no free hand', { size: 16, weight: 800, fill: GREEN }) +
    '</svg>';

  /* Figure 2 (practice): 2 C + 4 O is just two CO2 units */
  var figTwo = '<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="280" fill="#f8fafc"/>' +
    '<rect x="30" y="18" width="320" height="230" rx="16" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    '<rect x="370" y="18" width="320" height="230" rx="16" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    handsSvg('C', 4, 1, 'O', 2, 2, 60, 260, 78, 196) + handsSvg('C', 4, 1, 'O', 2, 2, 400, 260, 78, 196) +
    T(360, 272, 'Hai nhóm giống hệt nhau, mỗi nhóm 1 C và 2 O', 'Two identical units, each 1 C and 2 O', { size: 15, weight: 700, fill: '#5b21b6' }) +
    '</svg>';

  /* Figure 3 (summary) */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,96 L380,132"/><path d="M380,238 L380,262"/><path d="M300,300 L190,330"/><path d="M460,300 L570,330"/></g>' +
    box(170, 10, 420, 86, '#ffffff', MUTED) +
    T(380, 40, 'Từ bài Liên kết, số cặp electron dùng chung', 'From the Bonds lesson: shared electron pairs', { size: 16, weight: 800, fill: INK }) +
    T(380, 76, 'H: 1 cặp · O: 2 · N: 3 · C: 4', 'H: 1 pair · O: 2 · N: 3 · C: 4', { size: 15, fill: INK }) +
    box(170, 132, 420, 106, '#ccfbf1', '#0d9488') +
    T(380, 164, 'HOÁ TRỊ = số "tay" của nguyên tử', 'VALENCE = number of "hands" of an atom', { size: 19, weight: 800, fill: '#134e4a' }) +
    T(380, 210, 'số La Mã; quy ước H là I, O là II', 'Roman numerals; by convention H is I, O is II', { size: 15, fill: INK }) +
    box(220, 262, 320, 56, '#fef3c7', '#b45309') +
    T(380, 290, 'QUY TẮC: a × x = b × y', 'RULE: a × x = b × y', { size: 18, weight: 800, fill: '#78350f' }) +
    box(10, 330, 360, 120, '#ffffff', MUTED) +
    T(190, 358, 'Biết công thức → tìm hoá trị', 'Formula known → find valence', { size: 16, weight: 800, fill: INK }) +
    T(190, 396, 'Fe₂O₃: O có 3 × II = 6 tay', 'Fe2O3: O has 3 × II = 6 hands', { size: 15, fill: INK }) +
    T(190, 430, '6 tay chia 2 Fe → Fe hoá trị III', '6 hands over 2 Fe → Fe is III', { size: 15, fill: INK }) +
    box(390, 330, 360, 120, '#ffffff', MUTED) +
    T(570, 358, 'Biết hoá trị → lập công thức', 'Valences known → write formula', { size: 16, weight: 800, fill: INK }) +
    T(570, 396, 'Al(III), O(II): cùng đạt 6 → Al₂O₃', 'Al(III), O(II): both reach 6 → Al2O3', { size: 15, fill: INK }) +
    T(570, 430, 'luôn tối giản (CO₂, không C₂O₄)', 'always simplest: CO2, not C2O4', { size: 15, fill: RED, weight: 700 }) +
    T(380, 480, '% khối lượng = KL nguyên tử × số nguyên tử ÷ KL phân tử × 100%', '% by mass = atomic mass × atoms ÷ molecular mass × 100%', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  KL.registerLesson({
    id: 'c7-valence',
    version: 2,
    minutes: 35,
    summary: { vi: 'Vì sao nước là H₂O mà không phải HO hay H₃O? Mỗi nguyên tử có một số "tay" nhất định, và trong hợp chất không tay nào được để thừa.', en: 'Why is water H₂O and not HO or H₃O? Each atom has a set number of "hands", and in a compound no hand is left free.' },

    terms: [
      { vi: 'công thức hoá học', en: 'chemical formula' },
      { vi: 'chỉ số', en: 'subscript', note: { vi: 'số nhỏ viết dưới, bên phải kí hiệu', en: 'small number written low, after a symbol' } },
      { vi: 'hệ số', en: 'coefficient', note: { vi: 'số viết trước cả công thức: 2H₂O', en: 'number written in front of a formula: 2H₂O' } },
      { vi: 'hoá trị', en: 'valence (valency)', note: { vi: 'viết bằng số La Mã: I, II, III, IV', en: 'written in Roman numerals: I, II, III, IV' } },
      { vi: 'quy tắc hoá trị', en: 'valence rule' },
      { vi: 'tỉ lệ tối giản', en: 'simplest ratio' },
      { vi: 'nhóm nguyên tử', en: 'group of atoms (polyatomic group)' },
      { vi: 'khối lượng phân tử', en: 'molecular mass' },
      { vi: 'phần trăm khối lượng', en: 'percentage by mass' },
      { vi: 'oxide', en: 'oxide', note: { vi: 'hợp chất của một nguyên tố với oxygen', en: 'a compound of an element with oxygen' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hoá trị và công thức hoá học, phần 1', en: 'Valence and chemical formulas, part 1' },
        url: 'https://www.youtube.com/watch?v=pb1wA4aqkLw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Lập công thức hoá học, phần 2', en: 'Writing chemical formulas, part 2' },
        url: 'https://www.youtube.com/watch?v=WVboK7CwyO4' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Hợp chất và công thức hoá học', en: 'Compounds and chemical formulas' },
        url: 'https://www.youtube.com/watch?v=36nlbUdRvUM' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Nước là H₂O, gồm hai nguyên tử hydrogen và một nguyên tử oxygen. Carbon dioxide trong hơi thở là CO₂, còn khí methane trong biogas là CH₄. Những con số nhỏ 2, 4 ấy từ đâu ra? Có thể có một chất tên "HO" hay "H₃O" không?', en: 'Water is H₂O: two hydrogen atoms, one oxygen atom. The carbon dioxide you breathe out is CO₂, while methane in biogas is CH₄. Where do those little numbers 2 and 4 come from? Could there be a substance called "HO" or "H₃O"?' },
        prompt: { vi: 'Con nghĩ vì sao nước là H₂O?', en: 'Why do you think water is H₂O?' },
        options: [
          { text: { vi: 'Các nhà khoa học quy ước đặt như vậy cho dễ nhớ.', en: 'Scientists simply agreed on it to make it easy to remember.' } },
          { text: { vi: 'Nguyên tử O cần đúng 2 liên kết, còn mỗi H chỉ cần 1, nên một O nối vừa đủ với hai H.', en: 'An O atom needs exactly 2 bonds and each H has only 1, so one O fits exactly two H.' } },
          { text: { vi: 'O nặng hơn H nhiều nên cần hai H để cân bằng khối lượng.', en: 'O is much heavier than H, so it needs two H to balance the mass.' } }
        ],
        answer: 1,
        reveal: { vi: 'Công thức không phải quy ước tuỳ ý, cũng không phải để cân khối lượng. Ở bài trước, con thấy O dùng chung đúng 2 cặp electron, còn H dùng chung đúng 1 cặp. Ta hãy coi mỗi cặp là một "cánh tay": O có 2 tay, H có 1 tay. Một O nắm vừa khít hai H nên có H₂O. Với "HO" thì O còn thừa một tay chưa nắm ai. Với "H₃O" thì có một H không còn tay nào của O để nắm. (Lên lớp trên con sẽ gặp ion H₃O⁺ mang điện, nhưng đó không phải phân tử trung hoà.)', en: 'A formula is not an arbitrary agreement, nor a way to balance masses. In the last lesson you saw that O shares exactly 2 electron pairs and H exactly 1. Think of each pair as a "hand": O has 2 hands, H has 1. One O holds exactly two H: H₂O. In "HO", O would have a hand left over; in "H₃O", one H would find no O hand to hold. (Later you will meet the charged ion H₃O⁺, but that is not a neutral molecule.)' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Mỗi nguyên tử có số **tay** bằng số La Mã ghi cạnh nó. Hàng trên là nguyên tố thứ nhất, hàng dưới là nguyên tố thứ hai. Bấm **+** và **−** để thêm, bớt nguyên tử. Tay **đỏ** là tay còn thừa. Chỉ khi không còn tay đỏ nào thì mới thành hợp chất.', en: 'Each atom has as many **hands** as the Roman numeral beside it. The top row is the first element, the bottom row the second. Press **+** and **−** to add or remove atoms. **Red** hands are free hands. Only when no red hand is left is a compound formed.' },
        widget: 'c7-valence/hands',
        tasks: [
          { id: 'water', auto: true, text: { vi: 'Chọn **H – O** và ghép thành nước: cần bao nhiêu H cho một O?', en: 'Choose **H – O** and build water: how many H for one O?' } },
          { id: 'co2', auto: true, text: { vi: 'Chọn **C – O** (carbon có 4 tay). Ghép sao cho không còn tay thừa.', en: 'Choose **C – O** (carbon has 4 hands). Join them so no hand is free.' } },
          { id: 'reduce', auto: true, text: { vi: 'Ở một cặp bất kì, tìm một cách ghép **khác** cũng không thừa tay nhưng dùng nhiều nguyên tử hơn. Công thức hiện ra có đổi không?', en: 'For any pair, find ANOTHER way with no free hands that uses more atoms. Does the formula shown change?' } },
          { id: 'al2o3', auto: true, text: { vi: 'Chọn **Al – O** (III và II). Cần mấy Al và mấy O? Vì sao không thể là 1 và 1?', en: 'Choose **Al – O** (III and II). How many Al and how many O? Why can it not be 1 and 1?' } },
          { id: 'iron', auto: true, text: { vi: 'Chọn **Fe – O**, ghép oxide của sắt khi sắt có hoá trị III, rồi khi sắt có hoá trị II.', en: 'Choose **Fe – O** and build the iron oxide with iron as valence III, then with iron as valence II.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bài trước con đã thấy, trong H₂O oxygen dùng chung 2 cặp electron (mỗi cặp với một H), còn mỗi hydrogen dùng chung 1 cặp. Số cặp mà một nguyên tử dùng chung cho biết nó nối được với bao nhiêu nguyên tử H. Con số ấy có tên riêng là **hoá trị**.', en: 'Recall the last lesson: in H₂O, oxygen shares 2 electron pairs (one with each H), while each hydrogen shares 1 pair. "How many pairs an atom shares" tells how many H atoms it can bond with. That number has a name: **valence**.' } },
          { type: 'chain', title: { vi: 'Hoá trị từ đâu mà ra?', en: 'Where does valence come from?' }, items: [
            { vi: 'H có 1 electron, thiếu 1 để đủ 2 nên dùng chung 1 cặp. Hoá trị của H là **I**.', en: 'H has 1 electron and lacks 1 to reach 2: it shares 1 pair. The valence of H is **I**.' },
            { vi: 'O có 6 electron lớp ngoài, thiếu 2 nên dùng chung 2 cặp. Hoá trị của O là **II**.', en: 'O has 6 outer electrons and lacks 2: it shares 2 pairs. The valence of O is **II**.' },
            { vi: 'N thiếu 3 nên trong NH₃ có hoá trị **III**; C thiếu 4 nên trong CH₄ và CO₂ có hoá trị **IV**.', en: 'N lacks 3, so in NH₃ its valence is **III**; C lacks 4, so in CH₄ and CO₂ its valence is **IV**.' },
            { vi: 'Vậy trong chất cộng hoá trị, **hoá trị = số cặp electron nguyên tử đó dùng chung** với nguyên tử khác. Hoá trị là con số chỉ khả năng liên kết, viết bằng số La Mã.', en: 'So: in a covalent substance, **valence = the number of electron pairs the atom shares** with other atoms. It is a number for bonding power, written in Roman numerals.' },
            { vi: 'Người ta lấy H làm mốc và quy ước hoá trị của H là I, của O là II. Một nguyên tử nối được với bao nhiêu nguyên tử H thì hoá trị bằng bấy nhiêu. Nếu nó nối với O thì mỗi nguyên tử O tính là 2 tay.', en: 'Chemists use H as the reference (I by convention) and O (II). However many H atoms one atom can join, that is its valence. If it joins O instead, each O atom counts as 2.' }
          ] },
          { type: 'check', question: { id: 'c-ph3', type: 'mcq',
            prompt: { vi: 'Phosphine có công thức PH₃: một nguyên tử P liên kết với ba nguyên tử H. Hoá trị của P trong chất này là bao nhiêu?', en: 'Phosphine has the formula PH₃: one P atom bonded to three H atoms. What is the valence of P in it?' },
            options: [
              { text: { vi: 'III', en: 'III' }, correct: true, feedback: { vi: 'Mỗi H có 1 tay. Ba H nắm ba tay của P và không thừa tay nào, nên P có 3 tay, hoá trị III.', en: 'Each H has 1 hand. Three H atoms hold three hands of P, none left free: P has 3 hands, valence III.' } },
              { text: { vi: 'I, vì chỉ có một nguyên tử P', en: 'I, because there is only one P atom' }, feedback: { vi: 'Số nguyên tử P không phải hoá trị. Hãy đếm xem một nguyên tử P phải nắm bao nhiêu tay của H.', en: 'The number of P atoms is not the valence. Count how many H hands one P atom must hold.' } },
              { text: { vi: 'V, vì P có 5 electron lớp ngoài', en: 'V, because P has 5 outer electrons' }, feedback: { vi: 'Hoá trị đếm số cặp **dùng chung**, không phải số electron lớp ngoài. Ở đây P dùng chung 3 cặp, mỗi cặp với một H.', en: 'Valence counts SHARED pairs, not outer electrons. Here P shares 3 pairs, one with each H.' } }
            ],
            explain: { vi: 'Trong hợp chất với hydrogen, hoá trị của nguyên tố bằng số nguyên tử H mà một nguyên tử của nó giữ.', en: 'In a compound with hydrogen, an element\'s valence equals the number of H atoms one of its atoms holds.' } } },
          { type: 'callout', kind: 'model', text: { vi: 'Trong mô hình "tay nắm tay", mỗi cái nắm tay giữa hai nguyên tử là một cặp electron dùng chung. Với hợp chất ion như Al₂O₃ thì không có cặp dùng chung nào, và "tay" chỉ là **cách đếm quy ước** (Al cho 3 electron nên tính III, O nhận 2 nên tính II). Ngay với chất cộng hoá trị, đếm tay cũng chỉ là quy ước, vì phân tử như CO có liên kết phức tạp hơn, lớp trên con sẽ học.', en: 'The "hands" model: each handshake is one shared electron pair. Ionic compounds such as Al₂O₃ have no shared pairs; there a "hand" is only a **counting convention** (Al gives 3 electrons so it counts as III, O takes 2 so it counts as II). Even for covalent substances the counting is a convention: a molecule like CO has more complex bonding, which you will meet in later grades.' } },
          { type: 'chain', title: { vi: 'Quy tắc hoá trị: chỉ là đếm tay', en: 'The valence rule: just counting hands' }, items: [
            { vi: 'Trong một hợp chất gồm hai nguyên tố A và B, không tay nào được để trống: mỗi tay của A phải nắm một tay của B.', en: 'In a compound of just two elements A and B, no hand is left empty: every hand of A must hold a hand of B.' },
            { vi: 'Hợp chất AₓBᵧ có x nguyên tử A, mỗi nguyên tử có a tay, nên bên A có tổng **a × x** tay. Bên B có tổng **b × y** tay.', en: 'A compound AxBy has x atoms of A, each with a hands: **a × x** hands in all. Side B has **b × y** hands.' },
            { vi: 'Không tay nào thừa nghĩa là hai tổng bằng nhau, tức là **a × x = b × y**. Đó là **quy tắc hoá trị**.', en: 'No free hand means the two totals are equal: **a × x = b × y**. That is the **valence rule**.' },
            { vi: 'Muốn lập công thức của Al(III) với O(II), ta tìm số nhỏ nhất mà cả 3 × x và 2 × y cùng đạt được. Số đó là 6, nên x = 2, y = 3 và công thức là **Al₂O₃**.', en: 'Formula for Al(III) with O(II): find the smallest number both 3 × x and 2 × y can reach. It is 6, so x = 2, y = 3: **Al₂O₃**.' },
            { vi: 'Luôn lấy tỉ lệ tối giản. Với C(IV) và O(II), 4 × x = 2 × y cho x : y = 1 : 2, nên viết **CO₂**. Ghép 2 C với 4 O cũng đủ tay, nhưng đó chỉ là hai nhóm CO₂.', en: 'Always take the simplest ratio. C(IV) with O(II): 4 × x = 2 × y gives x : y = 1 : 2, so write **CO₂**. Joining 2 C with 4 O also fills every hand, but that is only two CO₂ units.' }
          ] },
          { type: 'figure', svg: figAl,
            alt: { vi: 'Hai nguyên tử Al, mỗi nguyên tử 3 tay, nối với ba nguyên tử O, mỗi nguyên tử 2 tay. Sáu tay nối sáu tay, không tay nào thừa: Al₂O₃.', en: 'Two Al atoms with 3 hands each joined to three O atoms with 2 hands each. Six hands meet six hands, none free: Al₂O₃.' },
            caption: { vi: 'Mô hình đếm tay, không phải hình dạng thật của chất.', en: 'A hand-counting model, not the real shape of the substance.' } },
          { type: 'check', question: { id: 'c-cacl', type: 'mcq',
            prompt: { vi: 'Calcium có hoá trị II, chlorine có hoá trị I. Công thức hợp chất của chúng là gì?', en: 'Calcium has valence II and chlorine valence I. What is the formula of their compound?' },
            options: [
              { text: { vi: 'CaCl₂', en: 'CaCl₂' }, correct: true, feedback: { vi: 'Một Ca có 2 tay, cần hai Cl, mỗi Cl một tay. Kiểm tra: II × 1 = I × 2 = 2.', en: 'II × 1 = I × 2 = 2. One Ca has 2 hands, so it needs two Cl with one hand each.' } },
              { text: { vi: 'CaCl', en: 'CaCl' }, feedback: { vi: 'Đếm tay: Ca có 2, Cl có 1. Ghép 1 với 1 thì Ca còn thừa một tay.', en: 'Count the hands: Ca has 2, Cl has 1. Joining one with one leaves Ca with a free hand.' } },
              { text: { vi: 'Ca₂Cl', en: 'Ca₂Cl' }, feedback: { vi: 'Hai Ca có 4 tay mà một Cl chỉ có 1: nên còn thừa 3 tay. Con đã đặt chỉ số nhầm phía.', en: 'Two Ca have 4 hands but one Cl has only 1: three hands free. The subscript went on the wrong side.' } }
            ],
            explain: { vi: 'Muốn lập công thức, hãy viết hai hoá trị, tìm số tay chung nhỏ nhất rồi chia ra số nguyên tử mỗi bên.', en: 'To write a formula: note both valences, find the smallest common number of hands, then divide to get the atoms on each side.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cứ bắt chéo hoá trị làm chỉ số là xong."** Mẹo bắt chéo (hoá trị của A thành chỉ số của B) cho Al₂O₃ đúng, nhưng với C(IV) và O(II) lại ra C₂O₄. Phải rút gọn về tỉ lệ tối giản: CO₂. Cũng đừng nhầm theo hướng ngược lại: chỉ số của một nguyên tố không phải hoá trị của chính nó (trong H₂O, chỉ số 2 thuộc H mà H có hoá trị I).', en: '**"Just cross the valences over as subscripts."** The cross-over trick (A\'s valence becomes B\'s subscript) gives Al₂O₃ correctly, but C(IV) with O(II) gives C₂O₄. You must reduce to the simplest ratio: CO₂. And do not mix it up the other way: an element\'s subscript is not its own valence (in H₂O the 2 belongs to H, whose valence is I).' } },
          { type: 'text', text: { vi: 'Ngược lại, biết công thức thì tìm được hoá trị. Trong Fe₂O₃, ba O có 3 × II = 6 tay. Hai Fe phải nắm đủ 6 tay đó, nên mỗi Fe có 3 tay, tức hoá trị **III**. Trong FeO, một O có 2 tay nên Fe hoá trị **II**. Một nguyên tố có thể có nhiều hoá trị: Fe (II, III), Cu (I, II), C (II, IV), S (II, IV, VI). Vì vậy đừng học thuộc một con số, hãy tính từ công thức.', en: 'Going backwards: from a formula you can find a valence. In Fe₂O₃ three O atoms have 3 × II = 6 hands; the two Fe atoms must hold all 6, three each: Fe is **III**. In FeO one O has 2 hands, so Fe is **II**. One element can have several valences: Fe (II, III), Cu (I, II), C (II, IV), S (II, IV, VI). So do not memorise one number; work it out from the formula.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hoá trị chính là điện tích."** Không. Điện tích có dấu + hoặc − và là điện thật của hạt (Na⁺, O²⁻). Hoá trị là một con số đếm, không có dấu, viết bằng số La Mã. Trong phân tử H₂O, tổng điện tích bằng 0 và không có ion nào, vậy mà H vẫn có hoá trị I và O có hoá trị II.', en: '**"Valence is the same as charge."** No. Charge has a + or − sign and is real electricity on a particle (Na⁺, O²⁻). Valence is a counting number with no sign, written in Roman numerals. The H₂O molecule has zero total charge and no ions, yet H still has valence I and O valence II.' } },
          { type: 'callout', kind: 'warning', text: { vi: '**Chỉ số khác hệ số.** Chỉ số nằm trong công thức. H₂O₂ (hydrogen peroxide, dung dịch quen gọi là oxy già) là **một** phân tử của một chất khác hẳn nước. Hệ số đứng trước công thức, và 2H₂O là **hai** phân tử nước. Đổi chỉ số là đổi chất, còn đổi hệ số chỉ là đổi số lượng. (H₂O₂ còn có liên kết O–O nên không theo kiểu "mọi tay O nắm tay H" của quy tắc trên.)', en: '**Subscripts are not coefficients.** A subscript is inside the formula: H₂O₂ (hydrogen peroxide; its dilute solution is sold as a mild disinfectant) is ONE molecule of a substance quite different from water. A coefficient stands in front: 2H₂O is TWO water molecules. Change a subscript and you change the substance; change a coefficient and you only change how many. (H₂O₂ also has an O-O bond, so it does not follow the "every O hand holds an H" pattern of the rule above.)' } },
          { type: 'text', text: { vi: 'Công thức còn cho biết **mỗi nguyên tố chiếm bao nhiêu phần khối lượng**. Lấy CO₂ làm ví dụ. Khối lượng phân tử là 12 + 2 × 16 = 44 amu. Phần của C là 12 trên 44, tức khoảng **27,3%**, còn phần của O là 32 trên 44, khoảng **72,7%**. Cách làm chung là lấy (khối lượng nguyên tử × số nguyên tử), chia cho khối lượng phân tử rồi nhân 100%.', en: 'A formula also tells **what share of the mass each element has**. Take CO₂: molecular mass 12 + 2 × 16 = 44 amu. Carbon\'s share is 12 out of 44, about **27.3%**; oxygen\'s is 32 out of 44, about **72.7%**. The general recipe: (atomic mass × number of atoms) divided by the molecular mass, times 100%.' } },
          { type: 'check', question: { id: 'c-water-percent', type: 'mcq',
            prompt: { vi: 'Trong nước H₂O (H = 1, O = 16), oxygen chiếm khoảng bao nhiêu phần trăm khối lượng?', en: 'In water, H₂O (H = 1, O = 16), about what percentage of the mass is oxygen?' },
            options: [
              { text: { vi: 'Khoảng 88,9%', en: 'About 88.9%' }, correct: true, feedback: { vi: 'Khối lượng phân tử là 18 amu và oxygen góp 16, nên 16 ÷ 18 × 100% ≈ 88,9%. Nước nặng gần như toàn oxygen!', en: 'Molecular mass 18 amu, oxygen gives 16: 16 ÷ 18 × 100% ≈ 88.9%. Water is almost all oxygen by mass!' } },
              { text: { vi: 'Khoảng 33,3%, vì O là 1 trong 3 nguyên tử', en: 'About 33.3%, because O is 1 of the 3 atoms' }, feedback: { vi: 'Đó là phần trăm theo **số nguyên tử**. Nhưng một nguyên tử O nặng gấp 16 lần một nguyên tử H, nên phần khối lượng của nó lớn hơn nhiều.', en: 'That is the percentage by NUMBER OF ATOMS. But one O atom is 16 times heavier than one H atom, so its share of the mass is much bigger.' } },
              { text: { vi: 'Khoảng 11,1%', en: 'About 11.1%' }, feedback: { vi: '11,1% là phần của hydrogen: 2 ÷ 18. Oxygen là phần còn lại.', en: '11.1% is hydrogen\'s share: 2 ÷ 18. Oxygen is the rest.' } }
            ],
            explain: { vi: 'Phần trăm khối lượng tính theo **khối lượng** chứ không theo số nguyên tử, nên nguyên tử nặng chiếm phần lớn dù có ít.', en: 'Percentage by mass is about MASS, not the number of atoms: heavy atoms take a big share even when few.' } } },
          { type: 'callout', kind: 'tip', text: { vi: 'Đôi khi cả một **nhóm nguyên tử** đi cùng nhau như một "nguyên tử lớn" và có hoá trị riêng: OH (I), NO₃ (I), SO₄ (II), CO₃ (II). Quy tắc đếm tay vẫn dùng được. Con sẽ gặp chúng nhiều ở các lớp trên.', en: 'Sometimes a whole **group of atoms** travels together like one "big atom" with its own valence: OH (I), NO₃ (I), SO₄ (II), CO₃ (II). The hand-counting rule still works. You will meet them often in later years.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: từ số cặp electron dùng chung (bài trước) tới hoá trị là số tay của nguyên tử, viết số La Mã, quy ước H là I, O là II. Ở giữa là quy tắc a × x = b × y, tách thành hai việc: biết công thức thì tìm hoá trị (ví dụ Fe₂O₃ cho Fe hoá trị III) và biết hoá trị thì lập công thức (Al₂O₃, luôn tối giản: CO₂ chứ không C₂O₄). Dưới cùng là công thức phần trăm khối lượng.', en: 'Diagram: from shared electron pairs (last lesson) to valence, the number of hands of an atom, written in Roman numerals, with H as I and O as II. In the middle the rule a × x = b × y splits into two jobs: from a formula find a valence (Fe₂O₃ gives Fe as III), and from valences write a formula (Al₂O₃; always simplest: CO₂, not C₂O₄). At the bottom: the percentage by mass recipe.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Công thức hoá học cho biết chất gồm nguyên tố nào và bao nhiêu nguyên tử mỗi loại (chỉ số). Chỉ số 1 thì không viết.', en: 'A chemical formula shows which elements a substance has and how many atoms of each (subscripts); a subscript of 1 is not written.' },
          { vi: 'Hoá trị là số "tay" của nguyên tử. Với chất cộng hoá trị, nó bằng số cặp electron mà nguyên tử dùng chung. Quy ước H là I, O là II.', en: 'Valence is the number of "hands" of an atom: in covalent substances, the number of electron pairs it shares. By convention H is I, O is II.' },
          { vi: 'Quy tắc hoá trị cho hợp chất AₓBᵧ là a × x = b × y, vì không tay nào được để thừa.', en: 'Valence rule for a compound AxBy: a × x = b × y, because no hand may be left free.' },
          { vi: 'Khi lập công thức, ta lấy tỉ lệ tối giản (CO₂, không phải C₂O₄). Một nguyên tố có thể có nhiều hoá trị (Fe II, III).', en: 'Writing a formula, use the simplest ratio (CO₂, not C₂O₄). One element may have several valences (Fe II, III).' },
          { vi: 'Phần trăm khối lượng = khối lượng nguyên tử × số nguyên tử ÷ khối lượng phân tử × 100%.', en: 'Percentage by mass = atomic mass × number of atoms ÷ molecular mass × 100%.' }
        ],
        links: [
          { lesson: 'c7-molecules', note: { vi: 'Hoá trị chính là số cặp electron dùng chung con đã đếm trên bàn ghép liên kết: H₂O, NH₃, CO₂.', en: 'Valence is exactly the number of shared electron pairs you counted on the bonding bench: H₂O, NH₃, CO₂.' } },
          { lesson: 'c7-elements', note: { vi: 'Số nhóm A cho biết số electron lớp ngoài, từ đó đoán được hoá trị của phi kim với hydrogen. Nhóm VIIA là I, VIA là II, VA là III, IVA là IV.', en: 'The group A number gives the outer electrons, which predicts a non-metal\'s valence with hydrogen: group VIIA is I, VIA is II, VA is III, IVA is IV.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cross-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh lập công thức hợp chất của carbon (IV) với oxygen (II) bằng cách bắt chéo và viết ra C₂O₄. Bạn ấy sai ở đâu?', en: 'Minh writes the formula of carbon (IV) with oxygen (II) by crossing the valences over: C₂O₄. What did he get wrong?' },
            figure: { svg: figTwo, alt: { vi: 'Hai C và bốn O ghép tay không thừa tay nào, nhưng tách được thành hai nhóm giống hệt nhau, mỗi nhóm một C và hai O.', en: 'Two C and four O joined with no free hands, but they split into two identical units, each one C and two O.' } },
            options: [
              { text: { vi: 'Chưa rút gọn, tỉ lệ 2 : 4 phải viết tối giản là 1 : 2, tức CO₂', en: 'He did not reduce: the ratio 2 : 4 must be written in simplest form, 1 : 2, so CO₂' }, correct: true, feedback: { vi: 'Hình cho thấy 2 C và 4 O chỉ là hai nhóm CO₂ đặt cạnh nhau. Công thức ghi tỉ lệ tối giản.', en: 'The picture shows 2 C and 4 O are just two CO₂ units side by side. A formula records the simplest ratio.' } },
              { text: { vi: 'Phải viết C₄O₂, vì C có hoá trị IV và O có hoá trị II', en: 'It should be C₄O₂, because C has valence IV and O valence II' }, feedback: { vi: 'Đây là nhầm "chỉ số là hoá trị của chính nó". Thử đếm xem: 4 C có 16 tay, 2 O chỉ có 4 tay, nên thừa 12 tay.', en: 'This is the "a subscript is its own valence" mix-up. Count: 4 C have 16 hands, 2 O only 4, so 12 hands are free.' } },
              { text: { vi: 'Minh đúng, C₂O₄ và CO₂ chỉ là hai cách viết của cùng một công thức', en: 'Minh is right; C₂O₄ and CO₂ are just two ways to write the same formula' }, feedback: { vi: 'Theo quy ước, công thức của carbon dioxide ghi tỉ lệ tối giản là CO₂. Viết C₂O₄ là nói một hạt có 2 C và 4 O, không đúng với carbon dioxide.', en: 'The convention is that carbon dioxide\'s formula records the simplest ratio: CO₂. Writing C₂O₄ claims one particle has 2 C and 4 O, which is not true for carbon dioxide.' } },
              { text: { vi: 'Sai vì carbon chỉ có một hoá trị là II, nên phải là CO', en: 'Wrong because carbon only ever has valence II, so it must be CO' }, feedback: { vi: 'Carbon có hai hoá trị thường gặp: II (trong CO) và IV (trong CO₂). Đề bài nói rõ carbon (IV).', en: 'Carbon has two common valences: II (in CO) and IV (in CO₂). The question says carbon (IV).' } }
            ],
            explain: { vi: 'Bắt chéo chỉ là mẹo nhanh. Bước cuối luôn là rút gọn về tỉ lệ số nguyên tử đơn giản nhất rồi kiểm lại bằng a × x = b × y.', en: 'Crossing over is only a shortcut; the last step is always to reduce to the simplest whole-number ratio and check with a × x = b × y.' } },

          { id: 'p-copper', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đồng tạo hai oxide: Cu₂O màu đỏ và CuO màu đen. Hoá trị của đồng trong hai chất lần lượt là gì?', en: 'Copper forms two oxides: red Cu₂O and black CuO. What is copper\'s valence in each, in that order?' },
            options: [
              { text: { vi: 'I và II', en: 'I and II' }, correct: true, feedback: { vi: 'Trong Cu₂O, một O có 2 tay chia cho 2 Cu nên mỗi Cu có 1 tay (I). Trong CuO, một O có 2 tay và một Cu nắm cả hai (II).', en: 'Cu₂O: one O has 2 hands shared by 2 Cu: one hand each (I). CuO: one O has 2 hands, one Cu holds both (II).' } },
              { text: { vi: 'II và I', en: 'II and I' }, feedback: { vi: 'Con đang lấy chỉ số 2 của Cu₂O làm hoá trị của Cu. Thử đếm tay xem: tổng tay của O là 2, chia cho 2 nguyên tử Cu.', en: 'You read the subscript 2 in Cu₂O as copper\'s valence. Count hands: O has 2 in total, shared between 2 Cu atoms.' } },
              { text: { vi: 'Đều là II, vì mỗi nguyên tố chỉ có một hoá trị', en: 'Both II, because each element has only one valence' }, feedback: { vi: 'Nếu Cu chỉ có hoá trị II thì không thể có Cu₂O, vậy mà chất này có thật (màu đỏ). Một nguyên tố có thể có nhiều hoá trị.', en: 'If Cu could only be II, Cu₂O could not exist; yet it is real (and red). One element can have several valences.' } }
            ],
            explain: { vi: 'Muốn tìm hoá trị từ công thức, lấy tổng tay của nguyên tố đã biết chia cho số nguyên tử của nguyên tố cần tìm.', en: 'To find a valence from a formula: total hands of the known element, divided by the number of atoms of the unknown one.' } },

          { id: 'p-iron-ii', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sắt có hoá trị II, oxygen có hoá trị II. Công thức oxide của sắt(II), viết ở dạng tối giản, là gì?', en: 'Iron has valence II and oxygen has valence II. What is the formula of iron(II) oxide, written in its simplest form?' },
            options: [
              { text: { vi: 'FeO', en: 'FeO' }, correct: true, feedback: { vi: 'Kiểm tra: II × 1 = II × 1. Một Fe có hai tay nắm vừa một O có hai tay.', en: 'II × 1 = II × 1: one Fe with two hands fits one O with two hands.' } },
              { text: { vi: 'Fe₂O₃, vì công thức của sắt oxide lúc nào cũng thế', en: 'Fe₂O₃, because iron oxide is always written that way' }, feedback: { vi: 'Fe₂O₃ ứng với Fe hoá trị III. Đổi hoá trị thì số tay đổi, nên tỉ lệ nguyên tử cũng đổi.', en: 'Fe₂O₃ goes with Fe as III. Change the valence and the hands change, so the atom ratio changes too.' } },
              { text: { vi: 'FeO₂', en: 'FeO₂' }, feedback: { vi: 'Một Fe có 2 tay, hai O có 4 tay, nên còn thừa 2 tay của O.', en: 'One Fe has 2 hands, two O have 4: two O hands are left free.' } },
              { text: { vi: 'Fe₂O₂', en: 'Fe₂O₂' }, feedback: { vi: 'Hai chỉ số 2 và 2 có ước chung nào không? Con chia cả hai cho ước chung đó thử xem.', en: 'What common factor do the two subscripts 2 and 2 share? Try dividing both by it.' } }
            ],
            explain: { vi: 'Cùng hai nguyên tố nhưng khác hoá trị sẽ cho hai hợp chất khác nhau với công thức khác nhau.', en: 'The same two elements with different valences give two different compounds with different formulas.' } },

          { id: 'p-silane', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Silicon (Si) ở nhóm IVA, chu kì 3, có 4 electron lớp ngoài cùng. Nó liên kết với hydrogen để tạo silane SiH₄. Si dùng chung mấy cặp electron, và hoá trị của nó là bao nhiêu?', en: 'Silicon (Si) is in group IVA, period 3, with 4 outer electrons. It bonds with hydrogen to make silane, SiH₄. How many electron pairs does Si share, and what is its valence?' },
            options: [
              { text: { vi: '4 cặp, hoá trị IV', en: '4 pairs, valence IV' }, correct: true, feedback: { vi: 'Si thiếu 4 để đủ 8, nên dùng chung 4 cặp, mỗi cặp với một H. Số cặp dùng chung chính là hoá trị, tức là IV, giống carbon cùng nhóm.', en: 'Si lacks 4 to reach 8, so it shares 4 pairs, one with each H. The number of shared pairs is the valence: IV, like carbon in the same group.' } },
              { text: { vi: '1 cặp, hoá trị I, vì mỗi liên kết Si–H chỉ là một cặp', en: '1 pair, valence I, because each Si-H bond is only one pair' }, feedback: { vi: 'Mỗi liên kết đúng là một cặp, nhưng Si có **bốn** liên kết như thế. Hoá trị đếm tổng số cặp của nguyên tử, không phải của một liên kết.', en: 'Each bond is indeed one pair, but Si has FOUR such bonds. Valence counts all the atom\'s pairs, not one bond\'s.' } },
              { text: { vi: '3 cặp, hoá trị III, vì Si ở chu kì 3', en: '3 pairs, valence III, because Si is in period 3' }, feedback: { vi: 'Chu kì cho biết số **lớp** electron. Số electron lớp ngoài (và từ đó số cặp cần dùng chung) đọc từ số **nhóm**.', en: 'The period gives the number of electron SHELLS. Outer electrons (and so the pairs to share) come from the GROUP number.' } }
            ],
            explain: { vi: 'Với phi kim liên kết với H, hoá trị = số cặp dùng chung = 8 trừ số electron lớp ngoài (đọc từ nhóm A).', en: 'For a non-metal bonded to H: valence = shared pairs = 8 minus the outer electrons (read from group A).' } },

          { id: 'p-coef', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Kí hiệu 3H₂O có tổng cộng bao nhiêu nguyên tử hydrogen?', en: 'How many hydrogen atoms are there in total in 3H₂O?' },
            answer: 6, tolerance: 0, unit: { vi: 'nguyên tử', en: 'atoms' },
            commonErrors: [
              { value: 2, feedback: { vi: '2 là số H trong **một** phân tử nước. Hệ số 3 cho biết có ba phân tử như thế.', en: '2 is the number of H in ONE water molecule. The coefficient 3 says there are three of them.' } },
              { value: 5, feedback: { vi: 'Con không cộng hệ số với chỉ số. Ba phân tử, mỗi phân tử có 2 H, nên phải nhân lại.', en: 'Do not add the coefficient to the subscript. Three molecules with 2 H each: multiply.' } }
            ],
            wrongFeedback: { vi: 'Hệ số đứng trước cho biết số phân tử; chỉ số cho biết số nguyên tử trong mỗi phân tử.', en: 'The coefficient in front gives the number of molecules; the subscript gives the atoms in each molecule.' },
            explain: { vi: '3 phân tử × 2 nguyên tử H = 6 nguyên tử H (và 3 nguyên tử O).', en: '3 molecules × 2 H atoms = 6 H atoms (and 3 O atoms).' } },

          { id: 'p-percent', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ammonia NH₃ dùng để sản xuất phân đạm. Nitrogen chiếm bao nhiêu phần trăm khối lượng của NH₃? (N = 14, H = 1; làm tròn một chữ số thập phân)', en: 'Ammonia, NH₃, is used to make nitrogen fertiliser. What percentage of the mass of NH₃ is nitrogen? (N = 14, H = 1; round to one decimal place)' },
            answer: 82.4, tolerance: 0.05, unit: { vi: '%', en: '%' },
            hint: { vi: 'Bước 1 là tính khối lượng phân tử. Bước 2 là lấy khối lượng của N chia cho khối lượng phân tử.', en: 'Step 1: the molecular mass. Step 2: nitrogen\'s part divided by the molecular mass.' },
            commonErrors: [
              { value: 25, feedback: { vi: '25% là tỉ lệ theo **số nguyên tử** (1 trong 4). Phải tính theo khối lượng, mà N nặng 14 còn cả phân tử nặng 17.', en: '25% is the ratio by NUMBER OF ATOMS (1 of 4). Work with mass: N weighs 14, the whole molecule 17.' } },
              { value: 82.3, feedback: { vi: 'Con đã cắt bớt chữ số thay vì làm tròn: 14 ÷ 17 × 100 = 82,35…, làm tròn một chữ số thập phân là 82,4.', en: 'You cut the digits off instead of rounding: 14 ÷ 17 × 100 = 82.35…, which rounds to 82.4 to one decimal place.' } },
              { value: 17.6, feedback: { vi: '17,6% là phần của hydrogen (3 ÷ 17). Nitrogen là phần còn lại.', en: '17.6% is hydrogen\'s share (3 ÷ 17). Nitrogen is the rest.' } },
              { value: 93.3, feedback: { vi: 'Có vẻ con tính khối lượng phân tử là 15 (chỉ một H). NH₃ có ba H: 14 + 3 = 17.', en: 'It looks like you used a molecular mass of 15 (only one H). NH₃ has three H: 14 + 3 = 17.' } }
            ],
            wrongFeedback: { vi: 'Tính khối lượng phân tử NH₃ trước, rồi lấy 14 chia cho số đó và nhân 100%.', en: 'Work out the molecular mass of NH₃ first, then divide 14 by it and multiply by 100%.' },
            explain: { vi: 'M = 14 + 3 × 1 = 17 amu; %N = 14 ÷ 17 × 100% ≈ 82,4%.', en: 'M = 14 + 3 × 1 = 17 amu; %N = 14 ÷ 17 × 100% ≈ 82.4%.' } },

          { id: 'p-sort-valence', type: 'classify', kind: 'explain',
            prompt: { vi: 'Biết O có hoá trị II. Xếp mỗi oxide theo hoá trị của nguyên tố còn lại.', en: 'O has valence II. Sort each oxide by the valence of the other element.' },
            buckets: [ { id: 'v1', label: { vi: 'Hoá trị I', en: 'Valence I' } }, { id: 'v2', label: { vi: 'Hoá trị II', en: 'Valence II' } }, { id: 'v3', label: { vi: 'Hoá trị III', en: 'Valence III' } }, { id: 'v4', label: { vi: 'Hoá trị IV', en: 'Valence IV' } } ],
            items: [
              { text: { vi: 'Na₂O', en: 'Na₂O' }, bucket: 'v1', feedback: { vi: 'Một O có 2 tay, chia cho 2 Na nên mỗi Na có 1 tay.', en: 'One O has 2 hands shared by 2 Na: 1 hand each.' } },
              { text: { vi: 'Cu₂O', en: 'Cu₂O' }, bucket: 'v1', feedback: { vi: 'Giống Na₂O. Hai Cu chia nhau 2 tay của một O nên mỗi Cu có 1 tay.', en: 'Like Na₂O: two Cu share one O\'s 2 hands, 1 hand each.' } },
              { text: { vi: 'MgO', en: 'MgO' }, bucket: 'v2', feedback: { vi: 'Một Mg nắm cả 2 tay của một O.', en: 'One Mg holds both hands of one O.' } },
              { text: { vi: 'FeO', en: 'FeO' }, bucket: 'v2', feedback: { vi: 'Tỉ lệ 1 : 1 với O nên Fe ở đây là II.', en: 'A 1 : 1 ratio with O, so Fe is II here.' } },
              { text: { vi: 'Al₂O₃', en: 'Al₂O₃' }, bucket: 'v3', feedback: { vi: 'Ba O có 6 tay, chia cho 2 Al nên mỗi Al có 3 tay.', en: 'Three O have 6 hands, shared by 2 Al: 3 hands each.' } },
              { text: { vi: 'Fe₂O₃', en: 'Fe₂O₃' }, bucket: 'v3', feedback: { vi: 'Giống Al₂O₃, Fe ở đây là III. Cùng là sắt nhưng khác với trong FeO.', en: 'Like Al₂O₃: Fe is III here. Same iron, different from FeO.' } },
              { text: { vi: 'CO₂', en: 'CO₂' }, bucket: 'v4', feedback: { vi: 'Hai O có 4 tay và một C nắm hết, nên C là IV.', en: 'Two O have 4 hands, one C holds all of them: IV.' } },
              { text: { vi: 'SiO₂', en: 'SiO₂' }, bucket: 'v4', feedback: { vi: 'Giống CO₂, Si có hoá trị IV. SiO₂ là thành phần chính của cát.', en: 'Like CO₂: Si has valence IV (the main part of sand).' } }
            ],
            explain: { vi: 'Hoá trị = (II × số nguyên tử O) ÷ số nguyên tử của nguyên tố kia. Sắt hay đồng có thể nằm ở hai nhóm khác nhau, tuỳ vào chất.', en: 'Valence = (II × number of O atoms) ÷ number of atoms of the other element. Iron or copper can land in two different groups.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Công thức hoá học có mặt trên bao phân bón, chai thuốc, sách hướng dẫn an toàn. Đọc được chúng là một kĩ năng sống.', en: 'Chemical formulas appear on fertiliser bags, medicine bottles and safety guides. Reading them is a life skill.' },
        questions: [
          { id: 'a-urea', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Phân urê có công thức CO(NH₂)₂, khối lượng phân tử 60 amu, trong đó có 2 nguyên tử N (2 × 14 = 28 amu). Một bao urê 50 kg (coi như urê tinh khiết) chứa khoảng bao nhiêu kg nitrogen?', en: 'Urea fertiliser has the formula CO(NH₂)₂, molecular mass 60 amu, with 2 N atoms (2 × 14 = 28 amu). About how many kg of nitrogen are in a 50 kg bag (treat it as pure urea)?' },
            options: [
              { text: { vi: 'Khoảng 23 kg', en: 'About 23 kg' }, correct: true, feedback: { vi: '%N = 28 ÷ 60 × 100% ≈ 46,7%. 46,7% của 50 kg ≈ 23 kg. Đó là lí do bao urê thường ghi "N 46%".', en: '%N = 28 ÷ 60 × 100% ≈ 46.7%. 46.7% of 50 kg ≈ 23 kg. That is why urea bags usually say "N 46%".' } },
              { text: { vi: 'Khoảng 12,5 kg, vì N là 2 trong 8 nguyên tử', en: 'About 12.5 kg, because N is 2 of the 8 atoms' }, feedback: { vi: 'Đó là tính theo số nguyên tử (2 ÷ 8 = 25%). Nguyên tử N nặng hơn H nhiều, nên phần khối lượng của N lớn hơn 25%.', en: 'That counts atoms (2 ÷ 8 = 25%). N atoms are much heavier than H atoms, so nitrogen\'s mass share is bigger than 25%.' } },
              { text: { vi: '28 kg, vì 2 × 14 = 28', en: '28 kg, because 2 × 14 = 28' }, feedback: { vi: '28 là khối lượng của N trong MỘT phân tử, tính bằng amu, không phải kg trong bao. Phải chia cho 60 để ra tỉ lệ.', en: '28 is the mass of N in ONE molecule, in amu, not kg in the bag. Divide by 60 to get the share.' } },
              { text: { vi: '50 kg, vì đó là phân đạm', en: '50 kg, because it is a nitrogen fertiliser' }, feedback: { vi: 'Phân đạm vẫn chứa C, O, H nữa. Chỉ một phần khối lượng là nitrogen.', en: 'Nitrogen fertiliser still contains C, O and H. Only part of the mass is nitrogen.' } }
            ],
            explain: { vi: 'Con số "N 46%" trên bao phân chính là phần trăm khối lượng tính từ công thức. Nhà nông dựa vào nó để biết bón bao nhiêu.', en: 'The "N 46%" on a fertiliser bag is exactly the percentage by mass from the formula. Farmers use it to decide how much to spread.' } },

          { id: 'a-hematite', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Quặng hematite dùng để luyện gang, chứa Fe₂O₃ (Fe = 56, O = 16). Nếu có 1 tấn Fe₂O₃ tinh khiết thì lấy ra được tối đa bao nhiêu sắt?', en: 'Hematite ore, used to make iron, contains Fe₂O₃ (Fe = 56, O = 16). From 1 tonne of pure Fe₂O₃, what is the most iron you can get?' },
            options: [
              { text: { vi: '700 kg', en: '700 kg' }, correct: true, feedback: { vi: 'M = 2 × 56 + 3 × 16 = 160. %Fe = 112 ÷ 160 = 70%. 70% của 1000 kg là 700 kg.', en: 'M = 2 × 56 + 3 × 16 = 160. %Fe = 112 ÷ 160 = 70%. 70% of 1000 kg is 700 kg.' } },
              { text: { vi: '400 kg, vì Fe là 2 trong 5 nguyên tử', en: '400 kg, because Fe is 2 of the 5 atoms' }, feedback: { vi: 'Lại là tính theo số nguyên tử. Nguyên tử sắt nặng 56, gấp 3,5 lần oxygen, nên sắt chiếm phần khối lượng lớn hơn nhiều.', en: 'That counts atoms again. An iron atom weighs 56, 3.5 times an oxygen atom, so iron has a much larger mass share.' } },
              { text: { vi: '350 kg', en: '350 kg' }, feedback: { vi: '350 kg ứng với 56 ÷ 160, tức con mới tính một nguyên tử Fe. Fe₂O₃ có hai nguyên tử Fe.', en: '350 kg matches 56 ÷ 160: you counted only one Fe atom. Fe₂O₃ has two.' } }
            ],
            explain: { vi: 'M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160, phần sắt là 112 ÷ 160 = 70% nên 1000 kg Fe₂O₃ tinh khiết cho tối đa 700 kg sắt. Quặng thật còn lẫn đất đá và khi luyện có hao hụt, nên thực tế thu được ít hơn.', en: 'M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160; iron is 112 ÷ 160 = 70%, so 1000 kg of pure Fe₂O₃ gives at most 700 kg of iron. Real ore also contains rock and smelting loses some, so the actual yield is lower.' } },

          { id: 'a-co', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Đốt than trong phòng kín sẽ sinh ra khí carbon monoxide CO, một khí rất độc, không màu, không mùi. Còn hơi thở của con thì có CO₂. Hoá trị của carbon trong CO là bao nhiêu?', en: 'Burning charcoal in a closed room makes carbon monoxide, CO: very poisonous, colourless and odourless. Your breath contains CO₂. What is carbon\'s valence in CO?' },
            options: [
              { text: { vi: 'II', en: 'II' }, correct: true, feedback: { vi: 'Một O có 2 tay và một C nắm cả hai, nên C hoá trị II. Trong CO₂ carbon là IV. Cùng hai nguyên tố nhưng chỉ số khác thì chất khác hẳn: một chất cực độc, một chất ta thở ra hằng ngày.', en: 'One O has 2 hands and one C holds both: II. In CO₂ carbon is IV. Same two elements, different subscript, completely different substance: one deadly, one we breathe out every day.' } },
              { text: { vi: 'IV, vì carbon lúc nào cũng có hoá trị IV', en: 'IV, because carbon always has valence IV' }, feedback: { vi: 'Nếu C là IV với một O thì còn thừa 2 tay. Carbon có hai hoá trị thường gặp: II và IV.', en: 'If C were IV with one O, two hands would be free. Carbon has two common valences: II and IV.' } },
              { text: { vi: 'I, vì chỉ có một nguyên tử O', en: 'I, because there is only one O atom' }, feedback: { vi: 'Phải đếm số **tay** của O chứ không phải số nguyên tử O. Một O có 2 tay.', en: 'Count O\'s HANDS, not its atoms. One O has 2 hands.' } }
            ],
            explain: { vi: 'Không bao giờ được đốt than, bếp lò hay chạy máy phát điện trong phòng kín, vì khí CO không màu, không mùi nên không ai nhận ra.', en: 'Never burn charcoal, run a stove or a generator in a closed room: CO has no colour or smell, so nobody notices it.' } },

          { id: 'a-peroxide', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trong tủ thuốc có chai "oxy già" ghi H₂O₂ để sát trùng vết thương. Bạn Nam nói: "H₂O₂ chỉ là hai phân tử nước, uống được." Điều gì sai?', en: 'The medicine cabinet has a bottle of hydrogen peroxide, H₂O₂, for cleaning wounds. Nam says: "H₂O₂ is just two water molecules, so it is safe to drink." What is wrong?' },
            options: [
              { text: { vi: 'H₂O₂ là **một** phân tử của chất khác hẳn nước, hai phân tử nước phải viết 2H₂O', en: 'H₂O₂ is ONE molecule of a substance quite unlike water; two water molecules would be written 2H₂O' }, correct: true, feedback: { vi: 'Chỉ số 2 ở O nằm trong công thức, nên đây là chất mới. Oxy già dùng ngoài da, không được uống.', en: 'The 2 on the O is a subscript inside the formula, so this is a new substance. Hydrogen peroxide is for the skin only, never to drink.' } },
              { text: { vi: 'Không sai, H₂O₂ và 2H₂O là một', en: 'Nothing is wrong: H₂O₂ and 2H₂O are the same' }, feedback: { vi: 'Đếm thử xem: 2H₂O có 4 H và 2 O, còn H₂O₂ có 2 H và 2 O. Số nguyên tử khác nhau nên là chất khác.', en: 'Count: 2H₂O has 4 H and 2 O; H₂O₂ has 2 H and 2 O. Different atoms, different substance.' } },
              { text: { vi: 'Sai vì H₂O₂ phải viết là HO theo tỉ lệ tối giản', en: 'Wrong because H₂O₂ should be written HO in simplest ratio' }, feedback: { vi: 'Mỗi phân tử oxy già thật sự có 2 H và 2 O, nên giữ nguyên H₂O₂. Quy tắc rút gọn dùng cho những chất như CO₂ ở bài này, còn H₂O₂ có thêm liên kết O–O.', en: 'Each hydrogen peroxide molecule really has 2 H and 2 O, so it stays H₂O₂. The reducing rule is for substances like CO₂ in this lesson; H₂O₂ also has an O-O bond.' } }
            ],
            explain: { vi: 'Chỉ số thuộc về chất, còn hệ số chỉ số lượng. Đọc sai một con số nhỏ cũng có thể nguy hiểm.', en: 'Subscripts belong to the substance; coefficients only count. Misreading one small number can be dangerous.' } }
        ],
        mission: { vi: 'Con đi một vòng quanh nhà, tìm 3 công thức hoá học in trên bao bì. Có thể tìm ở bao phân bón, hộp bột nở NaHCO₃, kem đánh răng có NaF, muối i-ốt. Con chỉ đọc nhãn, không nếm, không trộn. Hãy ghi lại chất đó có những nguyên tố nào, mỗi nguyên tố có mấy nguyên tử, và nếu là hợp chất hai nguyên tố thì tìm hoá trị.', en: 'Walk around your home and find 3 chemical formulas printed on packaging (ideas: a fertiliser bag, baking soda NaHCO₃, toothpaste with NaF, iodised salt). Only read the labels: no tasting, no mixing. Write down which elements each contains, how many atoms of each, and if it has just two elements, find the valences.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Hoá trị là gì? Lấy ví dụ trong nước H₂O.', en: 'What is valence? Give the example of water, H₂O.' },
            back: { vi: 'Là số "tay" liên kết của nguyên tử. Với chất cộng hoá trị, đó là số cặp electron nó dùng chung. Trong H₂O, H là I và O là II.', en: 'An atom\'s number of bonding "hands"; in covalent substances, the number of electron pairs it shares. In H₂O: H is I, O is II.' } },
          { id: 'rule', front: { vi: 'Phát biểu quy tắc hoá trị cho hợp chất AₓBᵧ. Vì sao nó đúng?', en: 'State the valence rule for a compound AxBy. Why is it true?' },
            back: { vi: 'a × x = b × y, với hợp chất gồm hai nguyên tố A và B. Quy tắc này đúng vì mỗi tay của A phải nắm một tay của B, không tay nào được thừa.', en: 'a × x = b × y, for a compound of two elements A and B. Because every hand of A must hold a hand of B, with none left over.' },
            figure: { svg: figAl, alt: { vi: 'Hai Al ba tay nối với ba O hai tay: 6 = 6.', en: 'Two Al with three hands joined to three O with two hands: 6 = 6.' } } },
          { id: 'build', front: { vi: 'Lập công thức của Al (III) với O (II). Nói từng bước.', en: 'Write the formula for Al (III) with O (II). Say each step.' },
            back: { vi: 'Số tay chung nhỏ nhất là 6. Al cần 6 ÷ 3 = 2 nguyên tử, O cần 6 ÷ 2 = 3 nguyên tử, nên công thức là Al₂O₃.', en: 'The smallest common number of hands is 6; Al needs 6 ÷ 3 = 2, O needs 6 ÷ 2 = 3: Al₂O₃.' } },
          { id: 'reduce', front: { vi: 'Vì sao công thức của carbon dioxide là CO₂ chứ không phải C₂O₄?', en: 'Why is carbon dioxide CO₂ and not C₂O₄?' },
            back: { vi: 'Công thức ghi tỉ lệ tối giản. 2 C với 4 O chỉ là hai nhóm CO₂.', en: 'A formula records the simplest ratio. 2 C with 4 O is just two CO₂ units.' } },
          { id: 'find', front: { vi: 'Tìm hoá trị của Fe trong Fe₂O₃ như thế nào?', en: 'How do you find the valence of Fe in Fe₂O₃?' },
            back: { vi: 'Ba O có 3 × II = 6 tay. Chia cho 2 Fe thì mỗi Fe có 3 tay, hoá trị III.', en: 'Three O have 3 × II = 6 hands; shared by 2 Fe: 3 hands each, valence III.' } },
          { id: 'many', front: { vi: 'Câu sau đúng hay sai: "Mỗi nguyên tố chỉ có một hoá trị." Hãy cho ví dụ.', en: 'True or false: "Each element has only one valence." Give an example.' },
            back: { vi: 'Sai. Fe là II trong FeO và III trong Fe₂O₃; C là II trong CO và IV trong CO₂.', en: 'False. Fe is II in FeO and III in Fe₂O₃; C is II in CO and IV in CO₂.' } },
          { id: 'coef', front: { vi: 'Phân biệt 2H₂O và H₂O₂.', en: 'Tell 2H₂O and H₂O₂ apart.' },
            back: { vi: '2H₂O là hai phân tử nước (hệ số 2). H₂O₂ là một phân tử hydrogen peroxide (dung dịch quen gọi là oxy già), một chất khác hẳn nước (chỉ số 2 ở O).', en: '2H₂O is two water molecules (coefficient 2). H₂O₂ is one molecule of hydrogen peroxide, a different substance (subscript 2 on O).' } },
          { id: 'percent', front: { vi: 'Tính phần trăm khối lượng một nguyên tố trong hợp chất như thế nào? Vì sao không đếm số nguyên tử?', en: 'How do you find the percentage by mass of an element in a compound? Why not just count atoms?' },
            back: { vi: '(Khối lượng nguyên tử × số nguyên tử) ÷ khối lượng phân tử × 100%. Vì các nguyên tử nặng nhẹ khác nhau.', en: '(Atomic mass × number of atoms) ÷ molecular mass × 100%. Because atoms have different masses.' } },
          { id: 'link-pairs', front: { vi: 'Hoá trị của N trong NH₃ liên quan gì đến electron?', en: 'How is the valence of N in NH₃ linked to electrons?' },
            back: { vi: 'N có 5 electron lớp ngoài, thiếu 3, nên dùng chung 3 cặp với 3 H, vì vậy hoá trị là III.', en: 'N has 5 outer electrons and lacks 3, so it shares 3 pairs with 3 H atoms: valence III.' } },
          { id: 'charge', front: { vi: 'Câu sau đúng hay sai: "Hoá trị chính là điện tích của nguyên tử."', en: 'True or false: "Valence is the electric charge of an atom."' },
            back: { vi: 'Sai. Hoá trị là số đếm không dấu (số La Mã). Trong H₂O chẳng có ion nào mà H vẫn là I, O vẫn là II.', en: 'False. Valence is an unsigned counting number (Roman numeral). H₂O has no ions, yet H is I and O is II.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

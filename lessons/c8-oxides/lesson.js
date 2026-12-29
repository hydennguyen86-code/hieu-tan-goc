/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 10 (Oxide). Tự soạn 100%. */
/* Bản 3 (26/12/2026): ba trò đoán trước, phần Vì sao tách từng ý, mở bài mới. Nguồn, đọc ngày 26/12/2026:
 * - Bốn loại oxide; SO₂, ZnO, Al₂O₃ với NaOH; CO, NO, N₂O trung tính: LibreTexts, Oxides,
 *   https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_(Inorganic_Chemistry)/Descriptive_Chemistry/Main_Group_Reactions/Compounds/Oxides
 * - MgO tan trong HCl loãng, ấm; SiO₂ không phản ứng với acid, chỉ phản ứng với NaOH đặc, nóng: Chemguide, Acid-base behaviour of the Period 3 oxides,
 *   https://www.chemguide.co.uk/inorganic/period3/oxidesh2o.html
 * - CuO đen, tan trong HCl, không tan trong nước; Cu₂O đỏ (hoặc vàng, tuỳ cỡ hạt): Wikipedia, Copper(II) oxide và Copper(I) oxide
 * - Gỉ sắt là iron(III) oxide ngậm nước: OpenStax Chemistry 2e, 17.6 Corrosion, https://openstax.org/books/chemistry-2e/pages/17-6-corrosion
 * - Cát thường gặp chủ yếu là silica SiO₂: Wikipedia, Sand. ZnO trắng, có trong kem chống nắng: Wikipedia, Zinc oxide
 * - Lớp vôi quét tường cứng lại nhờ CO₂ trong không khí: US National Park Service, Limewash,
 *   https://www.nps.gov/articles/000/cemetery-preservation-course-limewash.htm ; tạo CaCO₃: Wikipedia, Limewash
 * - Lớp Al₂O₃ trên nhôm chỉ bền trong khoảng pH 4 đến 9: Hydro, How composition and alloying elements affect corrosion resistance in aluminium,
 *   https://www.shapesbyhydro.com/en/knowledge/how-composition-and-alloying-elements-affect-corrosion-resistance-in-aluminium/ */
(function (root) {
  'use strict';
  var svg = root.KL.svg, T = svg.t, card = svg.card, arrow = svg.arrow;

  /** One label in the same words for both languages (formulas): one line, no language class. */
  function N(x, y, text, fill, size) { return T(x, y, text, text, { size: size || 22, weight: 800, fill: fill }); }
  /** Two-language label, VI 23 and EN 18 unless a size is given. */
  function L(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill }); }

  /* 1. Hook: four everyday things, no formula */
  var picHook = card(
    '<path d="M62,76 V104 H138 V76 Z" fill="#bae6fd"/><path d="M58,22 L64,104 H136 L142,22" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>' + L(100, 134, 'Nước', 'Water') +
    '<path d="M262,40 H338 V60 H262 Z" fill="#b45309" stroke="#7c2d12" stroke-width="3"/><path d="M244,26 H264 V74 H244 Z" fill="#9a3412" stroke="#7c2d12" stroke-width="3"/><path d="M338,40 L358,50 L338,60 Z" fill="#b45309" stroke="#7c2d12" stroke-width="3"/>' +
    '<g fill="#fb923c"><circle cx="278" cy="47" r="4"/><circle cx="300" cy="54" r="4"/><circle cx="322" cy="46" r="4"/><circle cx="253" cy="40" r="4"/><circle cx="256" cy="62" r="4"/></g>' + L(300, 134, 'Gỉ sắt', 'Rust') +
    '<path d="M44,250 Q100,160 156,250 Z" fill="#fef3c7" stroke="#b45309" stroke-width="3"/><g fill="#d6a75c"><circle cx="86" cy="236" r="3"/><circle cx="104" cy="222" r="3"/><circle cx="120" cy="240" r="3"/><circle cx="68" cy="243" r="3"/></g>' + L(100, 280, 'Cát trắng', 'White sand') +
    '<path d="M224,178 Q272,172 274,204 L286,222 L274,226 L276,236 L270,242 Q268,254 246,250 L224,250 Z" fill="#fcd9b6" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><circle cx="258" cy="204" r="4" fill="#475569"/>' +
    '<path d="M288,232 Q304,222 320,232 Q336,242 352,232 M288,246 Q304,238 320,246 Q336,254 352,246" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' + L(300, 280, 'Khí thở ra', 'Breath out'),
    314
  );

  /* 1b. Two jars (CaO, NaOH) with one ball for each element */
  function jar(x, w, powder) {
    var c = x + w / 2;
    return '<rect x="' + (c - 38) + '" y="14" width="76" height="14" rx="4" fill="#334155"/>' +
      '<rect x="' + (c - 28) + '" y="28" width="56" height="14" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<rect x="' + x + '" y="42" width="' + w + '" height="148" rx="16" fill="#f8fafc" stroke="#475569" stroke-width="3"/>' + powder;
  }
  function ball(cx, r, sym, fill, cls) {
    return '<circle class="' + cls + '" cx="' + cx + '" cy="118" r="' + r + '" fill="' + fill + '" stroke="#475569" stroke-width="2"/>' + N(cx, 125, sym, '#0f172a', 21);
  }
  var picJars = card(
    '<rect x="10" y="190" width="380" height="8" rx="4" fill="#94a3b8"/>' +
    jar(26, 154, '<path d="M30,166 Q103,150 176,166 V178 Q176,187 166,187 H40 Q30,187 30,178 Z" fill="#e2e8f0"/>') +
    N(103, 76, 'CaO', '#0f172a', 26) +
    ball(74, 24, 'Ca', '#dbeafe', 'elem-oxide') + ball(132, 24, 'O', '#fecaca', 'elem-oxide') +
    jar(208, 166, [230, 254, 278, 302, 326, 350].map(function (x) { return '<circle cx="' + x + '" cy="178" r="8" fill="#e2e8f0" stroke="#cbd5e1"/>'; }).join('')) +
    N(291, 76, 'NaOH', '#0f172a', 26) +
    ball(241, 24, 'Na', '#fef3c7', 'elem-nonoxide') + ball(291, 24, 'O', '#fecaca', 'elem-nonoxide') + ball(341, 24, 'H', '#ffffff', 'elem-nonoxide') +
    L(103, 226, 'Là oxide', 'An oxide', '#15803d') + L(291, 226, 'Không phải', 'Not an oxide', '#b91c1c'),
    262
  );

  /* 1c. Naming: two oxides of copper */
  function pile(cx, base, w, fill) { return '<path d="M' + (cx - w) + ',' + base + ' Q' + cx + ',' + (base - 1.3 * w) + ' ' + (cx + w) + ',' + base + ' Z" fill="' + fill + '" stroke="#475569" stroke-width="2"/>'; }
  var picNames = card(
    pile(103, 92, 56, '#b91c1c') + pile(297, 92, 56, '#111827') + N(103, 124, 'Cu₂O', '#0f172a', 25) + N(297, 124, 'CuO', '#0f172a', 25) +
    L(103, 162, 'Cu hoá trị I', 'Cu: valence I', '#b91c1c') + L(297, 162, 'Cu hoá trị II', 'Cu: valence II', '#0f172a'),
    202
  );

  /* 1d. CaO + 2HCl -> CaCl₂ + H₂O as balls; the O has a thick red ring on both sides */
  function atom(x, y, sym) {
    var F = { Ca: '#dbeafe', O: '#fecaca', H: '#ffffff', Cl: '#dcfce7' }, o = sym === 'O';
    return '<circle class="atom-' + sym + '" cx="' + x + '" cy="' + y + '" r="23" fill="' + F[sym] + '" stroke="' + (o ? '#b91c1c' : '#475569') + '" stroke-width="' + (o ? 4 : 2) + '"/>' + N(x, y + 7, sym, '#0f172a', 21);
  }
  var picAtoms = card(
    '<g class="left">' + atom(30, 84, 'Ca') + atom(76, 84, 'O') + atom(154, 57, 'H') + atom(200, 57, 'Cl') + atom(154, 111, 'H') + atom(200, 111, 'Cl') + '</g>' + N(115, 92, '+', '#334155', 26) +
    arrow(229, 84, 253, 84, '#334155', 4) +
    '<g class="right">' + atom(276, 36, 'Cl') + atom(323, 36, 'Ca') + atom(370, 36, 'Cl') + atom(276, 150, 'H') + atom(323, 150, 'O') + atom(370, 150, 'H') + '</g>' +
    L(68, 162, 'Vôi sống', 'Quicklime') + L(178, 162, 'Acid', 'HCl acid') + L(323, 88, 'Muối', 'Salt', '#0f766e') + L(323, 200, 'Nước', 'Water', '#0369a1'),
    234
  );

  /* 1e. Limewash: CO₂ from the air meets Ca(OH)₂ on the wall */
  var picWall = card(
    '<rect x="24" y="20" width="150" height="132" fill="#d6a77a" stroke="#7c2d12" stroke-width="3"/><path d="M24,64 H174 M24,108 H174 M74,20 V64 M124,64 V108 M74,108 V152" stroke="#7c2d12" stroke-width="2" fill="none"/>' +
    '<rect x="66" y="20" width="108" height="132" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + N(120, 92, 'Ca(OH)₂', '#334155', 21) +
    [36, 86, 136].map(function (y) { return arrow(258, y, 190, y, '#64748b', 4) + N(298, y + 8, 'CO₂', '#475569', 23); }).join('') +
    '<rect x="12" y="172" width="376" height="48" rx="12" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>' + N(200, 204, 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O', '#b91c1c', 21),
    234
  );

  /* 1f. The Al₂O₃ layer on aluminium, eaten by an acid drop and by a base drop */
  function drop(cx, fill) { return '<path d="M' + cx + ',56 Q' + (cx - 30) + ',96 ' + cx + ',100 Q' + (cx + 30) + ',96 ' + cx + ',56 Z" fill="' + fill + '" stroke="#475569" stroke-width="2"/>'; }
  var picLayer = card(
    '<rect x="24" y="142" width="352" height="66" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' + L(200, 170, 'Nhôm', 'Aluminium', '#334155') +
    '<path d="M24,108 H64 Q100,152 136,108 H264 Q300,152 336,108 H376 V142 H24 Z" fill="#ffffff" stroke="#6d28d9" stroke-width="3"/>' + N(200, 134, 'Al₂O₃', '#6d28d9', 22) +
    drop(100, '#fecaca') + drop(300, '#bfdbfe') + L(100, 26, 'Acid', 'An acid', '#b91c1c') + L(300, 26, 'Base', 'A base', '#1d4ed8'),
    224
  );

  /* 1g. A neutral oxide: no reaction in either tube, but a danger sign */
  function calm(x, label, name) {
    return '<rect x="' + x + '" y="52" width="70" height="110" fill="#e0f2fe"/><path d="M' + x + ',20 V162 H' + (x + 70) + ' V20" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
      [[24, 142], [46, 112], [26, 80], [44, 34]].map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + p[1] + '" r="7" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>'; }).join('') + L(x + 35, 194, label, name);
  }
  var picCO = card(
    calm(24, 'Acid', 'An acid') + calm(136, 'Base', 'A base') +
    '<path d="M308,30 L364,126 H252 Z" fill="#fde047" stroke="#111827" stroke-width="5" stroke-linejoin="round"/><path d="M308,62 V94 M308,109 V111" stroke="#111827" stroke-width="8" stroke-linecap="round"/>' +
    N(308, 160, 'CO', '#0f172a', 26) + L(308, 194, 'rất độc', 'very toxic', '#b91c1c'),
    230
  );

  /* 2. Key point: the 4 classes; powders are heaps (CaO white, CuO black, Al₂O₃ white), gases are bubbles */
  function sample(cx, y, name, powder) {
    var drawn = powder
      ? '<path d="M' + (cx - 26) + ',' + (y + 80) + ' Q' + cx + ',' + (y + 48) + ' ' + (cx + 26) + ',' + (y + 80) + ' Z" fill="' + powder + '" stroke="#475569" stroke-width="2"/>'
      : [[-12, 72], [4, 64], [14, 75]].map(function (p) { return '<circle cx="' + (cx + p[0]) + '" cy="' + (y + p[1]) + '" r="5" fill="#cbd5e1" stroke="#475569"/>'; }).join('');
    return drawn + N(cx, y + 103, name, '#0f172a', 21);
  }
  function classBox(x, y, fill, stroke, vi, en, samples) {
    return '<rect x="' + x + '" y="' + y + '" width="186" height="112" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + L(x + 93, y + 27, vi, en, stroke) + samples;
  }
  var picFourTypes = card(
    classBox(10, 8, '#eff6ff', '#1d4ed8', 'Oxide base', 'Basic oxide', sample(58, 8, 'CaO', '#ffffff') + sample(148, 8, 'CuO', '#111827')) +
    classBox(204, 8, '#fef2f2', '#b91c1c', 'Oxide acid', 'Acidic oxide', sample(252, 8, 'CO₂') + sample(342, 8, 'SO₂')) +
    classBox(10, 128, '#faf5ff', '#6d28d9', 'Lưỡng tính', 'Amphoteric', sample(103, 128, 'Al₂O₃', '#ffffff')) +
    classBox(204, 128, '#f1f5f9', '#475569', 'Trung tính', 'Neutral', sample(252, 128, 'CO') + sample(342, 128, 'NO')),
    248
  );

  /* 3. Key point: black CuO powder in HCl -> clear blue CuCl₂ solution */
  function tube(x, liquid, solid) {
    return '<path d="M' + x + ',20 V100 Q' + x + ',128 ' + (x + 28) + ',128 Q' + (x + 56) + ',128 ' + (x + 56) + ',100 V20" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
      '<path d="M' + (x + 3) + ',56 V100 Q' + (x + 3) + ',125 ' + (x + 28) + ',125 Q' + (x + 53) + ',125 ' + (x + 53) + ',100 V56 Z" fill="' + liquid + '"/>' + solid;
  }
  var picLab = card(
    tube(72, '#eef2f7', '<ellipse cx="100" cy="114" rx="19" ry="8" fill="#111827"/>') +
    arrow(158, 76, 242, 76, '#0369a1', 4) +
    tube(272, '#38bdf8', '') +
    L(100, 156, 'CuO đen + HCl', 'Black CuO + HCl', '#334155') +
    L(300, 156, 'Màu xanh', 'Blue solution', '#0369a1') +
    N(200, 216, 'CuO + 2HCl → CuCl₂ + H₂O', '#1d4ed8'),
    236
  );

  /* 4. Summary map: what an oxide is, and the two reactions that give a salt and water */
  function reaction(y, fill, stroke, vi, en, ink) {
    return '<rect x="8" y="' + y + '" width="248" height="78" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + L(132, y + 34, vi, en, ink, 22) + arrow(260, y + 39, 280, y + 39, '#334155', 4);
  }
  var picSummary = card(
    '<rect x="12" y="10" width="376" height="66" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    L(200, 38, 'Oxide = O + một nguyên tố', 'Oxide = O + one other element', '#15803d', 22) +
    reaction(88, '#eff6ff', '#2563eb', 'Oxide base + acid', 'Basic oxide + acid', '#1d4ed8') +
    reaction(178, '#fef2f2', '#dc2626', 'Oxide acid + base', 'Acidic oxide + base', '#b91c1c') +
    '<rect x="286" y="88" width="102" height="168" rx="12" fill="#fefce8" stroke="#a16207" stroke-width="2"/>' +
    L(337, 142, 'Muối', 'Salt', '#713f12') + L(337, 202, '+ nước', '+ water', '#713f12'),
    268
  );

  /* 5. Connect figure: the balanced aluminium equation of Lesson 5, then phosphorus burning in O₂ with "?" for the coefficients */
  var picConnect = card(
    '<rect x="12" y="10" width="376" height="96" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    L(200, 36, 'Bài 5: Cân bằng hai vế', 'Lesson 5: Balance both sides', '#1d4ed8', 22) +
    N(200, 92, '4Al + 3O₂ → 2Al₂O₃', '#1e293b') +
    arrow(200, 108, 200, 136, '#64748b', 3) +
    '<rect x="12" y="140" width="376" height="122" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<rect x="34" y="156" width="64" height="90" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2"/>' +
    '<rect x="40" y="150" width="52" height="8" rx="3" fill="#475569"/>' +
    '<line x1="66" y1="150" x2="66" y2="212" stroke="#64748b" stroke-width="2.5"/>' +
    '<ellipse cx="66" cy="214" rx="14" ry="5" fill="#b91c1c"/>' +
    '<circle cx="66" cy="198" r="10" fill="#fde047" opacity="0.85"/>' +
    '<circle cx="56" cy="178" r="8" fill="#e2e8f0"/><circle cx="74" cy="174" r="9" fill="#e2e8f0"/>' +
    L(242, 174, 'Đốt P trong bình O₂', 'Burning P in an O₂ jar', '#15803d', 22) +
    N(242, 236, '?P + ?O₂ → ?P₂O₅', '#166534'),
    274
  );

  root.KL.registerLesson({
    id: 'c8-oxides',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao vôi sống CaO khử được chua cho đất, và những chất nào được gọi là oxide?',
      en: 'Why can quicklime, CaO, treat acidic soil, and which substances are called oxides?'
    },
    terms: [
      { vi: 'oxide', en: 'oxide' },
      { vi: 'oxide base', en: 'basic oxide' },
      { vi: 'oxide acid', en: 'acidic oxide' },
      { vi: 'oxide lưỡng tính', en: 'amphoteric oxide' },
      { vi: 'oxide trung tính', en: 'neutral oxide' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Oxide và tính chất hoá học', en: 'Oxides and their reactions' }, url: 'https://www.youtube.com/watch?v=PVBd2seFqgY' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân loại oxide', en: 'Classifying oxides' }, url: 'https://www.youtube.com/watch?v=bnySDrH9YJ8' },
      { kind: 'video', lang: 'vi', source: 'Ms Hạnh', verified: '2026-12-17', title: { vi: 'Bài giảng oxide', en: 'Lesson on oxides' }, url: 'https://www.youtube.com/watch?v=MW8y2Oy-VEs' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phân loại oxide acid, oxide base và oxide lưỡng tính', en: 'Acidic basic amphoteric and neutral oxides chemistry' },
        url: 'https://www.youtube.com/results?search_query=acidic+basic+amphoteric+neutral+oxides+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phản ứng của oxide kim loại với dung dịch acid', en: 'Metal oxide reacting with acid chemistry experiment' },
        url: 'https://www.youtube.com/results?search_query=copper+oxide+hydrochloric+acid+reaction+chemistry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con nhìn bốn thứ quen thuộc: ly nước, gỉ trên chiếc đinh sắt, cát trắng và khí con thở ra. Trông chúng chẳng giống nhau chút nào.',
          en: 'Look at four familiar things: a glass of water, the rust on an iron nail, white sand and the gas you breathe out. They look nothing alike.'
        },
        prompt: {
          vi: 'Vậy mà có một nguyên tố hoá học nằm trong cả bốn thứ. Con đoán là nguyên tố nào?',
          en: 'Yet one chemical element is found in all four. Which element do you think it is?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bốn hình: ly nước, chiếc đinh gỉ, đống cát trắng và một người đang thở ra.',
            en: 'Four pictures: a glass of water, a rusty nail, a heap of white sand and a person breathing out.'
          }
        },
        options: [
          { text: { vi: 'Oxygen (O)', en: 'Oxygen (O)' } },
          { text: { vi: 'Hydrogen (H)', en: 'Hydrogen (H)' } },
          { text: { vi: 'Carbon (C)', en: 'Carbon (C)' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nước là H₂O, gỉ sắt có Fe₂O₃, cát trắng chủ yếu là SiO₂, khí thở ra có CO₂. Mỗi chất gồm oxygen và đúng một nguyên tố khác. Hợp chất như vậy gọi là **oxide**. Cùng là oxide, chúng có phản ứng giống nhau không?',
          en: 'Water is H₂O, rust contains Fe₂O₃, white sand is mostly SiO₂, and your breath contains CO₂. Each is oxygen plus exactly one other element. Such a compound is an **oxide**. But do all oxides react alike?'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò. **Gặp acid**: đoán thu được gì. **Gặp base**: tìm chất phản ứng. **Hai ống nghiệm**: đoán ống nào có phản ứng. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Ngoài đời, chỉ thầy cô làm các thí nghiệm này.',
          en: 'There are three games. **Meet the acid**: guess what forms. **Meet the base**: find what reacts. **Two tubes**: guess which tube shows a reaction. Pick a case, guess, then see the result. Only the first guess of each case counts. In real life only teachers do these experiments.'
        },
        widget: 'c8-oxides/oxide-sort',
        tasks: [
          { id: 't-base', text: { vi: 'Gặp acid: đoán đúng ngay lần đầu 4 câu.', en: 'Meet the acid: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-acid', text: { vi: 'Gặp base: đoán đúng ngay lần đầu 4 câu.', en: 'Meet the base: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-special', text: { vi: 'Hai ống nghiệm: đoán đúng ngay lần đầu 4 câu.', en: 'Two tubes: get 4 cases right on the first guess.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Oxide là hợp chất của oxygen với đúng một nguyên tố khác. CaO là oxide. NaOH có ba nguyên tố nên không phải.', en: 'An oxide is a compound of oxygen with exactly one other element. CaO is an oxide. NaOH has three elements, so it is not.' },
                alt: { vi: 'Lọ CaO có hai quả cầu Ca, O, ghi là oxide. Lọ NaOH có ba quả cầu Na, O, H, ghi không phải.', en: 'The CaO jar shows balls Ca and O and is marked an oxide. The NaOH jar shows Na, O and H and is marked not an oxide.' },
                svg: picJars
              },
              {
                text: { vi: 'Đồng có hai oxide. Ghi hoá trị vào tên để khỏi lẫn: Cu₂O là copper(I) oxide, CuO là copper(II) oxide.', en: 'Copper has two oxides. The valence in the name tells them apart: Cu₂O is copper(I) oxide, CuO is copper(II) oxide.' },
                alt: { vi: 'Đống bột đỏ Cu₂O, đồng hoá trị I. Đống bột đen CuO, đồng hoá trị II.', en: 'A red heap of Cu₂O, copper with valence I. A black heap of CuO, copper with valence II.' },
                svg: picNames
              },
              {
                text: { vi: 'Oxide base gặp acid: O ghép với H thành nước, còn lại là muối. Nhờ vậy vôi sống CaO khử chua cho đất.', en: 'A basic oxide meets an acid: O joins H to make water, and the rest is a salt. So quicklime, CaO, can treat acidic soil.' },
                alt: { vi: 'Các quả cầu: CaO và 2 HCl thành CaCl₂ và H₂O. Nguyên tử O viền đỏ đi từ vôi sống sang nước.', en: 'Balls: CaO and 2 HCl become CaCl₂ and H₂O. The O atom with a red ring moves from quicklime to water.' },
                svg: picAtoms
              },
              {
                text: { vi: 'Oxide acid gặp base cũng tạo muối và nước. Vôi quét tường gặp CO₂ trong không khí thành CaCO₃ nên cứng dần.', en: 'An acidic oxide and a base also make a salt and water. Limewash on a wall meets CO₂ from the air, forms CaCO₃ and hardens.' },
                alt: { vi: 'Bức tường quét vôi Ca(OH)₂, khí CO₂ từ không khí đi tới. Bên dưới là phương trình tạo CaCO₃ và H₂O.', en: 'A wall painted with Ca(OH)₂; CO₂ from the air reaches it. Below is the equation that makes CaCO₃ and H₂O.' },
                svg: picWall
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Không tan trong nước thì acid cũng chịu."** Sai! CuO không tan trong nước mà tan trong HCl, vì acid biến nó thành chất mới, tan được.',
              en: '**"What does not dissolve in water will not dissolve in acid."** Wrong! CuO does not dissolve in water, but HCl turns it into a new substance that does.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** CaO gặp nước rất nóng, gây bỏng da và mắt. Con không đụng vào. Chỉ người lớn có đồ bảo hộ mới dùng.',
              en: '**Safety:** CaO gets very hot with water and burns skin and eyes. Do not touch it. Only adults with protective gear use it.'
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Al₂O₃ phản ứng với cả acid lẫn base nên là oxide lưỡng tính. Vì vậy không ngâm đồ nhôm trong nước vôi.', en: 'Al₂O₃ reacts with both acids and bases, so it is an amphoteric oxide. That is why you do not soak aluminium in limewater.' },
                alt: { vi: 'Lớp Al₂O₃ bọc ngoài nhôm bị giọt acid và giọt base ăn mòn, mỗi giọt một chỗ.', en: 'The Al₂O₃ layer on aluminium is eaten away by a drop of acid in one place and a drop of base in another.' },
                svg: picLayer
              },
              {
                text: { vi: 'CO, NO không phản ứng với acid lẫn base nên là oxide trung tính. Trung tính không có nghĩa là lành, CO rất độc.', en: 'CO and NO react with neither acids nor bases, so they are neutral oxides. Neutral does not mean harmless: CO is very toxic.' },
                alt: { vi: 'Bọt khí đi qua ống acid và ống base mà không phản ứng. Bên cạnh là biển cảnh báo CO rất độc.', en: 'Gas bubbles pass through an acid tube and a base tube with no reaction. Next to them a warning sign: CO is very toxic.' },
                svg: picCO
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Mọi oxide phi kim đều là oxide acid."** Sai! CO và NO là oxide phi kim nhưng thuộc nhóm **oxide trung tính**.',
              en: '**"Every non-metal oxide is acidic."** Wrong! CO and NO are non-metal oxides, but they are **neutral oxides**.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** CO không mùi, gây chết người: không đốt than, nổ máy trong phòng kín. SO₂, NO₂ gây kích ứng. Chỉ thầy cô thử oxide.',
              en: '**Safety:** CO has no smell and kills: never burn charcoal or run an engine in a closed room. SO₂ and NO₂ are irritating. Only teachers test oxides.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8ox-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Chất rắn X là một oxide không tan trong nước, nhưng tan trong cả dung dịch HCl và dung dịch NaOH. X thuộc nhóm oxide nào?',
                en: 'Solid X is an oxide that does not dissolve in water, but dissolves in both HCl solution and NaOH solution. Which class of oxide is X?'
              },
              explain: {
                vi: 'Nước không hoà tan X, nên X tan là do phản ứng với HCl và với NaOH. Oxide tác dụng với cả acid và base là oxide lưỡng tính.',
                en: 'Water does not dissolve X, so X dissolves because it reacts with HCl and with NaOH. An oxide that reacts with both acids and bases is amphoteric.'
              },
              options: [
                {
                  text: { vi: 'Oxide lưỡng tính', en: 'Amphoteric oxide' },
                  feedback: { vi: 'X tác dụng được với cả acid và base, giống Al₂O₃.', en: 'X reacts with both an acid and a base, like Al₂O₃.' },
                  correct: true
                },
                {
                  text: { vi: 'Oxide trung tính', en: 'Neutral oxide' },
                  feedback: { vi: 'Oxide trung tính như CO, NO không tác dụng với acid và cũng không tác dụng với base.', en: 'Neutral oxides such as CO and NO react with neither acids nor bases.' }
                },
                {
                  text: { vi: 'Oxide base', en: 'Basic oxide' },
                  feedback: { vi: 'Oxide base tan được trong dung dịch HCl, nhưng không tác dụng với dung dịch NaOH.', en: 'A basic oxide dissolves in HCl solution, but it does not react with NaOH solution.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ tổng kết: oxide gồm O và một nguyên tố khác; oxide base + acid và oxide acid + base đều có mũi tên chỉ tới muối + nước.',
            en: 'Summary map: an oxide is O and one other element; basic oxide + acid and acidic oxide + base both have an arrow to salt + water.'
          }
        },
        keyPoints: [
          { text: { vi: 'Oxide là hợp chất của 2 nguyên tố, trong đó có oxygen.', en: 'An oxide has 2 elements, one of which is oxygen.' }, svg: picJars, alt: { vi: 'Hai lọ CaO và NaOH với số nguyên tố khác nhau.', en: 'Two jars CaO and NaOH showing different element counts.' } },
          { text: { vi: '4 loại oxide: base, acid, lưỡng tính và trung tính.', en: 'Four oxide types: basic, acidic, amphoteric, and neutral.' }, svg: picFourTypes, alt: { vi: 'Bốn nhóm phân loại oxide.', en: 'Four classes of oxides.' } },
          { text: { vi: 'Oxide base + acid và oxide acid + base đều tạo muối, nước.', en: 'Basic oxide + acid and acidic oxide + base make salt and water.' }, svg: picLab, alt: { vi: 'CuO tác dụng với HCl tạo dung dịch CuCl₂ màu xanh.', en: 'CuO reacting with HCl to form a blue CuCl₂ solution.' } }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: {
              vi: 'Bài Acid – Base dạy cách nhận biết dung dịch acid và base; Bài 10 dùng chính phản ứng với acid và base để phân loại 4 nhóm oxide.',
              en: 'Acids & Bases introduced acidic and basic solutions; Lesson 10 uses reactions with acids and bases to classify the 4 oxide types.'
            }
          },
          {
            lesson: 'c8-conservation',
            note: {
              vi: 'Quy tắc bảo toàn số nguyên tử hai vế ở Bài 5 giúp cân bằng hệ số các phương trình điều chế oxide như 4Al + 3O₂ → 2Al₂O₃.',
              en: 'Atom-count conservation from Lesson 5 lets you balance oxide synthesis equations such as 4Al + 3O₂ → 2Al₂O₃.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8ox-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với Bài 5 (cân bằng phương trình): thầy cô đốt phosphorus trong khí oxygen, tạo ra P₂O₅. Phương trình nào đã cân bằng?',
              en: 'Link to Lesson 5 (balancing equations): a teacher burns phosphorus in oxygen and P₂O₅ forms. Which equation is balanced?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Phương trình mẫu 4Al + 3O₂ → 2Al₂O₃, mũi tên chỉ xuống bình khí O₂ có muỗng phosphorus đang cháy và sơ đồ ?P + ?O₂ → ?P₂O₅.',
                en: 'The sample equation 4Al + 3O₂ → 2Al₂O₃, with an arrow down to an O₂ jar with a spoon of burning phosphorus and the outline ?P + ?O₂ → ?P₂O₅.'
              }
            },
            explain: {
              vi: '4P + 5O₂ → 2P₂O₅ có 4 nguyên tử P và 10 nguyên tử O ở mỗi vế. Khói P₂O₅ gây kích ứng, nên chỉ thầy cô đốt phosphorus trong tủ hút.',
              en: '4P + 5O₂ → 2P₂O₅ has 4 P atoms and 10 O atoms on each side. P₂O₅ smoke is irritating, so only a teacher burns phosphorus, in a fume cupboard.'
            },
            options: [
              {
                text: { vi: '4P + 5O₂ → 2P₂O₅', en: '4P + 5O₂ → 2P₂O₅' },
                feedback: { vi: 'Mỗi vế có 4 nguyên tử P và 10 nguyên tử O.', en: 'Each side has 4 P atoms and 10 O atoms.' },
                correct: true
              },
              {
                text: { vi: '2P + 5O₂ → P₂O₅', en: '2P + 5O₂ → P₂O₅' },
                feedback: { vi: 'P đã bằng nhau, nhưng vế trái có 10 nguyên tử O còn vế phải chỉ có 5.', en: 'P matches, but the left has 10 O atoms and the right has only 5.' }
              },
              {
                text: { vi: '4P + 3O₂ → 2P₂O₅', en: '4P + 3O₂ → 2P₂O₅' },
                feedback: { vi: 'P đã bằng nhau, nhưng vế trái có 6 nguyên tử O còn vế phải có 10. Hệ số 3 là của phương trình nhôm.', en: 'P matches, but the left has 6 O atoms and the right has 10. The 3 belongs to the aluminium equation.' }
              }
            ]
          },
          {
            id: 'c8ox-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Oxide kim loại Y không tan trong nước nhưng tan trong dung dịch HCl. Hùng kết luận ngay: "Y là oxide base." Hùng còn thiếu phép thử nào?',
              en: 'Metal oxide Y does not dissolve in water but dissolves in HCl solution. Hung says at once: "Y is a basic oxide." Which test is still missing?'
            },
            explain: {
              vi: 'Oxide base và oxide lưỡng tính đều tác dụng với acid. Muốn phân biệt phải thử thêm với dung dịch base. Al₂O₃ là oxide kim loại nhưng lưỡng tính.',
              en: 'Basic and amphoteric oxides both react with acids. To tell them apart, test with a base as well. Al₂O₃ is a metal oxide, yet it is amphoteric.'
            },
            options: [
              {
                text: { vi: 'Thử Y với dung dịch NaOH', en: 'Test Y with NaOH solution' },
                feedback: { vi: 'Nếu Y tan cả trong NaOH thì Y là oxide lưỡng tính, không phải oxide base.', en: 'If Y also dissolves in NaOH, it is amphoteric, not basic.' },
                correct: true
              },
              {
                text: { vi: 'Thử Y với dung dịch H₂SO₄', en: 'Test Y with H₂SO₄ solution' },
                feedback: { vi: 'H₂SO₄ cũng là acid. Oxide base và oxide lưỡng tính đều tác dụng với acid nên phép thử này không phân biệt được.', en: 'H₂SO₄ is an acid too. Basic and amphoteric oxides both react with acids, so this test cannot tell them apart.' }
              },
              {
                text: { vi: 'Không thiếu phép thử nào', en: 'No test is missing' },
                feedback: { vi: 'Không phải oxide kim loại nào cũng là oxide base. Tan trong acid mới là một nửa bằng chứng.', en: 'Not every metal oxide is basic. Dissolving in an acid is only half of the evidence.' }
              }
            ]
          },
          {
            id: 'c8ox-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong tủ hút, thầy cô dẫn hỗn hợp khí CO và CO₂ qua bình đựng dung dịch NaOH dư. Khí nào đi ra khỏi bình?',
              en: 'In a fume cupboard, a teacher passes a mixture of CO and CO₂ through excess NaOH solution. Which gas comes out of the bottle?'
            },
            explain: {
              vi: 'CO₂ là oxide acid: CO₂ + 2NaOH → Na₂CO₃ + H₂O. CO là oxide trung tính nên không phản ứng. CO rất độc và không mùi, chỉ thầy cô làm trong tủ hút.',
              en: 'CO₂ is an acidic oxide: CO₂ + 2NaOH → Na₂CO₃ + H₂O. CO is neutral and does not react. CO is very toxic and has no smell, so only a teacher does this, in a fume cupboard.'
            },
            options: [
              {
                text: { vi: 'Chỉ có khí CO', en: 'Only CO' },
                feedback: { vi: 'CO là oxide trung tính, không tác dụng với NaOH nên đi qua bình.', en: 'CO is a neutral oxide. It does not react with NaOH, so it passes through.' },
                correct: true
              },
              {
                text: { vi: 'Chỉ có khí CO₂', en: 'Only CO₂' },
                feedback: { vi: 'CO₂ là oxide acid. Con nhớ lại oxide acid gặp dung dịch base thì sao.', en: 'CO₂ is an acidic oxide. Think back to what an acidic oxide does when it meets a base.' }
              },
              {
                text: { vi: 'Cả CO và CO₂', en: 'Both CO and CO₂' },
                feedback: { vi: 'Hai khí đều là oxide của carbon nhưng khác nhóm. Con xét riêng từng khí khi gặp NaOH.', en: 'Both are oxides of carbon, but in different classes. Look at each gas with NaOH separately.' }
              }
            ]
          },
          {
            id: 'c8ox-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Sắt tạo được hai oxide là FeO và Fe₂O₃. Theo quy tắc gọi tên trong SGK KHTN 8, Fe₂O₃ có tên là gì?',
              en: 'Iron forms two oxides, FeO and Fe₂O₃. By the naming rule in the Grade 8 Science textbook, what is Fe₂O₃ called?'
            },
            explain: {
              vi: 'Sắt có nhiều hoá trị nên phải ghi hoá trị trong ngoặc. Trong Fe₂O₃, 2 × III = 3 × II, vậy Fe hoá trị III: iron(III) oxide.',
              en: 'Iron has more than one valence, so the valence goes in brackets. In Fe₂O₃, 2 × III = 3 × II, so Fe has valence III: iron(III) oxide.'
            },
            options: [
              {
                text: { vi: 'Iron(III) oxide', en: 'Iron(III) oxide' },
                feedback: { vi: 'Đặt hoá trị của Fe là a: 2 × a = 3 × 2, nên a = 3.', en: 'Let the valence of Fe be a: 2 × a = 3 × 2, so a = 3.' },
                correct: true
              },
              {
                text: { vi: 'Iron(II) oxide', en: 'Iron(II) oxide' },
                feedback: { vi: 'Số 2 trong Fe₂O₃ là số nguyên tử Fe, không phải hoá trị. Con tính hoá trị của Fe từ O hoá trị II.', en: 'The 2 in Fe₂O₃ is the number of Fe atoms, not the valence. Work out the valence of Fe from O, which has valence II.' }
              },
              {
                text: { vi: 'Iron oxide', en: 'Iron oxide' },
                feedback: { vi: 'Tên này không cho biết đó là FeO hay Fe₂O₃.', en: 'This name does not tell you whether it is FeO or Fe₂O₃.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Dùng bốn nhóm oxide để giải quyết ba tình huống ngoài đời.',
          en: 'Use the four oxide classes in three real situations.'
        },
        questions: [
          {
            id: 'c8ox-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một thửa ruộng đất chua được người lớn rắc vôi sống (CaO) để cải tạo, nhưng lỡ bón quá liều nhiều lần. Điều gì dễ xảy ra?',
              en: 'Adults spread quicklime (CaO) to treat acidic farmland, but accidentally apply far too much repeatedly. What is likely to happen?'
            },
            explain: {
              vi: 'CaO gặp nước tạo Ca(OH)₂, một base. Bón vừa đủ thì bớt chua; bón thừa thì pH quá cao, rễ khó hút chất dinh dưỡng. Chỉ người lớn có đồ bảo hộ mới rắc vôi, sau khi đo pH.',
              en: 'CaO and water make Ca(OH)₂, a base. The right amount reduces acidity; too much pushes the pH too high and roots struggle to take in nutrients. Only adults with protective gear spread lime, after measuring the pH.'
            },
            options: [
              {
                text: { vi: 'pH của đất tăng quá cao', en: 'Soil pH rises too high' },
                feedback: { vi: 'CaO là oxide base. Bón quá nhiều thì đất từ chua chuyển sang kiềm, hại rễ.', en: 'CaO is a basic oxide. Too much of it turns acidic soil alkaline and harms roots.' },
                correct: true
              },
              {
                text: { vi: 'pH của đất giảm thêm', en: 'Soil pH drops further' },
                feedback: { vi: 'pH chỉ giảm khi thêm chất có tính acid. Con xem CaO thuộc nhóm oxide nào.', en: 'pH drops only when something acidic is added. Check which class of oxide CaO is in.' }
              },
              {
                text: { vi: 'pH của đất không đổi', en: 'Soil pH does not change' },
                feedback: { vi: 'CaO tác dụng với nước và acid trong đất, nên pH của đất thay đổi.', en: 'CaO reacts with the water and acids in the soil, so the pH changes.' }
              }
            ]
          },
          {
            id: 'c8ox-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khí thải nhà máy chưa xử lí có nhiều SO₂ và NO₂. Khi gặp nước trong mây, hai khí này góp phần gây ra hiện tượng nào?',
              en: 'Untreated factory exhaust has a lot of SO₂ and NO₂. When they meet water in clouds, which problem do these two gases contribute to?'
            },
            explain: {
              vi: 'SO₂ và NO₂ hoà tan và phản ứng với nước, tạo acid theo mưa rơi xuống, ăn mòn đá vôi, kim loại và hại cây. Vì là oxide acid nên chúng có thể được giữ lại bằng một chất có tính base trước khi xả khí.',
              en: 'SO₂ and NO₂ dissolve in water and react to form acids that fall with the rain, wear away limestone and metals and harm plants. Because they are acidic oxides, a basic substance can trap them before the gas is released.'
            },
            options: [
              {
                text: { vi: 'Mưa acid', en: 'Acid rain' },
                feedback: { vi: 'SO₂ và NO₂ là oxide acid: chúng hoà tan và phản ứng với nước, tạo thành acid.', en: 'SO₂ and NO₂ are acidic oxides: they dissolve in water and react to form acids.' },
                correct: true
              },
              {
                text: { vi: 'Hiệu ứng nhà kính', en: 'Greenhouse effect' },
                feedback: { vi: 'Hiệu ứng nhà kính là do các khí như CO₂ giữ nhiệt trong khí quyển, không phải do khí phản ứng với nước trong mây.', en: 'The greenhouse effect comes from gases such as CO₂ keeping heat in the air, not from gases reacting with water in clouds.' }
              },
              {
                text: { vi: 'Thủng tầng ozone', en: 'Ozone hole' },
                feedback: { vi: 'Tầng ozone nằm cao hơn mây mưa rất nhiều. Con nghĩ xem chuyện gì xảy ra ngay trong đám mây.', en: 'The ozone layer is far above the rain clouds. Think about what happens inside the cloud itself.' }
              }
            ]
          },
          {
            id: 'c8ox-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nhà máy nhúng thép gỉ (Fe₂O₃) vào dung dịch H₂SO₄ loãng rồi lấy ra ngay khi sạch gỉ. Vì sao gỉ tan? Vì sao không ngâm lâu? Viết phương trình của gỉ.',
              en: 'A factory dips rusty steel (Fe₂O₃) in dilute H₂SO₄ and takes it out as soon as it is clean. Why does the rust dissolve? Why not soak it longer? Write the equation for the rust.'
            },
            explain: {
              vi: 'Oxide base tác dụng với acid tạo muối và nước. Sắt cũng tác dụng với H₂SO₄ loãng nên phải lấy thép ra đúng lúc. Việc này chỉ làm ở nhà máy, không làm ở nhà.',
              en: 'A basic oxide reacts with an acid to form a salt and water. Iron also reacts with dilute H₂SO₄, so the steel must come out in time. This is done only in factories, never at home.'
            },
            model: {
              vi: 'Gỉ Fe₂O₃ là oxide base nên tác dụng với acid, tạo muối tan và nước: Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O. Hết gỉ mà vẫn ngâm thì acid tác dụng tiếp với sắt trong thép, làm thép mòn đi.',
              en: 'Rust, Fe₂O₃, is a basic oxide, so it reacts with the acid to form a soluble salt and water: Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O. Once the rust is gone, the acid goes on to react with the iron in the steel and wears it away.'
            },
            points: [
              { vi: 'Fe₂O₃ là oxide base, tác dụng với acid tạo muối tan và nước', en: 'Fe₂O₃ is a basic oxide and reacts with the acid to form a soluble salt and water' },
              { vi: 'Phương trình cân bằng Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O; ngâm lâu thì acid ăn mòn sắt', en: 'Balanced equation Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O; soaking longer lets the acid attack the iron' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8ox-r1',
            front: { vi: 'Oxide là gì? Vì sao NaOH và H₂SO₄ không phải oxide?', en: 'What is an oxide? Why are NaOH and H₂SO₄ not oxides?' },
            back: { vi: 'Oxide là hợp chất của đúng 2 nguyên tố, trong đó có oxygen. NaOH và H₂SO₄ đều có 3 nguyên tố.', en: 'An oxide has exactly 2 elements including oxygen. NaOH and H₂SO₄ each have 3 elements.' }
          },
          {
            id: 'c8ox-r2',
            front: { vi: 'Kể tên 4 loại oxide theo tính chất hoá học và mỗi loại 1 ví dụ.', en: 'Name the 4 chemical classes of oxides with 1 example each.' },
            back: { vi: 'Oxide base (CaO), oxide acid (CO₂), oxide lưỡng tính (Al₂O₃), oxide trung tính (CO).', en: 'Basic (CaO), acidic (CO₂), amphoteric (Al₂O₃), and neutral (CO).' }
          },
          {
            id: 'c8ox-r3',
            front: { vi: 'Oxide base tác dụng với dung dịch acid tạo ra những sản phẩm nào?', en: 'What products form when a basic oxide reacts with an acid solution?' },
            back: { vi: 'Tạo thành muối và nước (ví dụ: CuO + 2HCl → CuCl₂ + H₂O).', en: 'Salt and water (e.g., CuO + 2HCl → CuCl₂ + H₂O).' }
          },
          {
            id: 'c8ox-r4',
            front: { vi: 'Oxide acid tác dụng với dung dịch base tạo ra gì? Nêu 1 ví dụ.', en: 'What forms when an acidic oxide reacts with a base solution? Give 1 example.' },
            back: { vi: 'Tạo thành muối và nước (ví dụ: CO₂ + 2NaOH → Na₂CO₃ + H₂O).', en: 'Salt and water (e.g., CO₂ + 2NaOH → Na₂CO₃ + H₂O).' }
          },
          {
            id: 'c8ox-r5',
            front: { vi: 'Phân biệt oxide lưỡng tính và oxide trung tính.', en: 'Contrast amphoteric oxides and neutral oxides.' },
            back: { vi: 'Lưỡng tính (Al₂O₃, ZnO) tác dụng với CẢ acid và base; trung tính (CO, NO) KHÔNG tác dụng với acid lẫn base.', en: 'Amphoteric (Al₂O₃, ZnO) react with BOTH acids and bases; neutral (CO, NO) react with NEITHER.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

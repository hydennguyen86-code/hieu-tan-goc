/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 20 (Hiện tượng nhiễm điện do cọ xát). Tự soạn 100%.
 * Version 3 (26/12/2026): two guess-first games, six short why lines with one picture each. Sources opened 2026-12-26:
 *  - Glass + silk: glass positive; the material with the greater affinity for electrons becomes negative; total charge is constant: OpenStax, College Physics 2e, 18.1,
 *    https://openstax.org/books/college-physics-2e/pages/18-1-static-electricity-and-charge-conservation-of-charge
 *  - A charged object attracts neutral paper because charges in its molecules shift slightly and the unlike ones are nearer; charge cannot move easily in insulators; the Earth
 *    accepts excess charge easily: OpenStax, 18.2, https://openstax.org/books/college-physics-2e/pages/18-2-conductors-and-insulators
 *  - Electrostatic painting, static charge and gasoline: OpenStax, 18.8, https://openstax.org/books/college-physics-2e/pages/18-8-applications-of-electrostatics
 *  - Charged powder is drawn to the earthed metal part: Wikipedia, https://en.wikipedia.org/wiki/Powder_coating ; used on aluminium window frames: https://technical.iqglassuk.com/technical-terms/powder-coating/
 *  - Order of materials (glass, wool and silk far above the plastics); the sign depends on the pair: Carolina Knowledge Center,
 *    https://knowledge.carolina.com/uncategorized/the-triboelectric-series-an-introduction-for-static-electricity-labs/
 *  - In humid air a thin film of water on surfaces carries static charge away: University of Kentucky, https://www.pa.uky.edu/sciworks/courses/heat/static.htm */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  var INK = '#334155';
  function label(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 22, weight: 800, fill: fill || '#0f172a' }); }
  /** One charge: a disc with its sign drawn as strokes. */
  function dot(x, y, sign, r, cls) {
    var k = r * 0.55, plus = sign === '+';
    return '<circle class="' + cls + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (plus ? '#dc2626' : '#2563eb') + '"/>' +
      '<path d="M' + (x - k).toFixed(1) + ',' + y.toFixed(1) + ' H' + (x + k).toFixed(1) + (plus ? ' M' + x.toFixed(1) + ',' + (y - k).toFixed(1) + ' V' + (y + k).toFixed(1) : '') + '" fill="none" stroke="#fff" stroke-width="' + (r > 15 ? 4 : 3) + '" stroke-linecap="round"/>';
  }
  /** A plastic comb, 260 wide, its back at y; teeth point down. */
  function comb(y) {
    var d = '';
    for (var x = 90; x <= 310; x += 22) d += (d ? ' ' : '') + 'M' + x + ',' + (y + 22) + ' V' + (y + 46);
    return '<rect class="comb" x="70" y="' + y + '" width="260" height="24" rx="6" fill="#2563eb"/><path d="' + d + '" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>';
  }
  function paper(x, y, tilt) {
    return '<polygon class="paper" points="' + (x - 11) + ',' + (y - 5 + tilt) + ' ' + (x + 9) + ',' + (y - 6 - tilt) + ' ' + (x + 11) + ',' + (y + 6 - tilt) + ' ' + (x - 9) + ',' + (y + 6 + tilt) + '" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
  }
  var TABLE = '<line x1="40" y1="170" x2="360" y2="170" stroke="#94a3b8" stroke-width="3"/>';

  /* 1. Hook figure: the comb is still far from the paper bits on the table */
  var picHook = card(comb(18) + paper(128, 162, 0) + paper(196, 162, 0) + paper(262, 162, 0) + TABLE +
    label(200, 200, 'Đưa lược lại gần giấy vụn', 'Bring the comb near the bits'), 236);

  /* Key point 1: the paper bits have jumped up to the comb */
  var picAttract = card(comb(58) + paper(128, 113, 3) + paper(194, 112, -3) + paper(262, 113, 2) + TABLE +
    label(200, 200, 'Lược hút giấy vụn', 'The comb attracts the bits'), 236);

  /* 2. Why chain 1: after rubbing, plastic rod (4+, 6-) and wool cloth (4+, 2-); net charge = 0 */
  var picTransfer = (function () {
    var body = '<rect x="16" y="22" width="166" height="134" rx="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<path d="M222,26 Q260,18 300,26 Q340,34 378,26 L382,152 Q340,160 300,152 Q260,144 218,152 Z" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>';
    [44, 80, 116, 152].forEach(function (x) { body += dot(x, 52, '+', 11, 'p-plus') + dot(x, 86, '−', 11, 'p-minus'); });
    [62, 134].forEach(function (x) { body += dot(x, 120, '−', 11, 'p-minus'); });
    [246, 282, 318, 354].forEach(function (x) { body += dot(x, 56, '+', 11, 'w-plus'); });
    [282, 318].forEach(function (x) { body += dot(x, 100, '−', 11, 'w-minus'); });
    /* Arrow: electrons moved wool -> plastic */
    body += '<path d="M214,120 H188 M196,113 L187,120 L196,127" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>';
    return card(body + label(99, 188, 'Nhựa (−)', 'Plastic (−)', '#1e3a8a') + label(301, 188, 'Len (+)', 'Wool (+)', '#9a3412'), 224);
  })();

  function arrow(d, color, cls) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* Why 1: a plastic rod before rubbing, 5 plus and 5 minus */
  var picNeutral = card('<rect class="rod" x="40" y="34" width="320" height="92" rx="40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' +
    [80, 140, 200, 260, 320].map(function (x) { return dot(x, 62, '+', 12, 'n-plus') + dot(x, 98, '−', 12, 'n-minus'); }).join('') +
    label(200, 160, 'Trung hoà: + bằng −', 'Neutral: + equals −', INK), 198);

  /* Why 4: the negative comb above one paper bit drawn very large; in each pair the + sits a little nearer to the comb */
  var picPolar = card(comb(12) + [100, 150, 200, 250, 300].map(function (x) { return dot(x, 24, '−', 9, 'c-minus'); }).join('') +
    '<path class="bit" d="M64,112 L236,104 L244,198 L58,206 Z" fill="#fef3c7" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
    [92, 130, 168, 206].map(function (x) { return dot(x, 132, '+', 12, 'g-plus') + dot(x, 176, '−', 12, 'g-minus'); }).join('') +
    arrow('M270,140 V84 M259,96 L270,84 L281,96', '#15803d', 'pull') + arrow('M270,170 V196 M261,187 L270,196 L279,187', '#c2410c', 'push') +
    label(332, 116, 'Hút', 'Pull', '#15803d') + label(332, 180, 'Đẩy', 'Push', '#c2410c'), 222);

  /* Why 5: charge stays at the rubbed end of the plastic rod */
  var picStay = card('<rect class="rod" x="30" y="50" width="340" height="52" rx="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' +
    [[56, 66], [84, 86], [112, 66], [140, 86]].map(function (q) { return dot(q[0], q[1], '−', 10, 's-minus'); }).join('') +
    '<path d="M40,118 V126 H156 V118" fill="none" stroke="#475569" stroke-width="3"/>' + label(100, 156, 'Chỗ đã cọ', 'Rubbed part', INK) + label(286, 156, 'Chưa cọ', 'Not rubbed', INK), 194);

  /* Why 6: charged paint powder flies to an earthed metal window frame, also round to its side */
  var picPaint = card('<path class="gun" d="M20,70 H86 V94 H58 L52,136 H26 L32,94 H20 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    [[112, 82], [146, 64], [146, 100], [182, 48], [182, 82], [182, 116]].map(function (q) { return dot(q[0], q[1], '−', 9, 'powder'); }).join('') +
    arrow('M200,82 H226 M216,73 L226,82 L216,91', '#15803d', 'pull') +
    '<path class="frame" fill-rule="evenodd" d="M240,18 H340 V150 H240 Z M256,34 H324 V134 H256 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M290,34 V134" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
    '<path class="wire" d="M340,130 H366 V210" fill="none" stroke="#15803d" stroke-width="5" stroke-linejoin="round"/>' + arrow('M384,158 V194 M376,185 L384,194 L392,185', '#1d4ed8', 'down') +
    '<rect class="ground" x="14" y="210" width="372" height="16" fill="#a16207"/>' + label(108, 162, 'Bột sơn', 'Paint powder', INK) + label(290, 176, 'Nối đất', 'Earthed', '#166534'), 240);

  /* 3. Why chain 2: two suspended spheres — like repel, unlike attract */
  var picInteract = card(
    '<path d="M70,18 H130 M264,18 H336" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M80,18 L54,84 M120,18 L146,84 M274,18 L278,84 M326,18 L322,84" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    dot(54, 104, '−', 20, 'ball') + dot(146, 104, '−', 20, 'ball') + label(100, 160, 'Cùng dấu: đẩy', 'Like: repel', '#c2410c') +
    dot(278, 104, '−', 20, 'ball') + dot(322, 104, '+', 20, 'ball') + label(300, 160, 'Khác dấu: hút', 'Unlike: attract', '#15803d'),
    198
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="50" y="12" width="300" height="62" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    label(200, 38, 'Nhiễm điện do cọ xát', 'Charging by rubbing', '#1e3a8a') +
    '<path d="M200,74 V90 M94,90 H292 M94,90 V106 M292,90 V106" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="8" y="106" width="172" height="122" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    label(94, 134, 'Nhận e⁻: −', 'Gain e⁻: −', '#1e3a8a') + label(94, 190, 'Mất e⁻: +', 'Lose e⁻: +', '#1d4ed8') +
    '<rect x="192" y="106" width="200" height="122" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    label(292, 134, 'Cùng dấu: đẩy', 'Like: repel', '#047857') + label(292, 190, 'Khác dấu: hút', 'Unlike: attract', '#065f46'),
    242
  );

  /* 5. Practice 1: a neutral atom, 6 protons in the nucleus and 2 + 4 electrons in two shells */
  var picAtom = (function () {
    var cx = 140, cy = 115, i, s = '<circle class="shell" cx="140" cy="115" r="62" fill="none" stroke="#94a3b8" stroke-width="2"/><circle class="shell" cx="140" cy="115" r="98" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
      '<circle class="nucleus" cx="140" cy="115" r="38" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' + dot(cx, cy, '+', 11, 'proton');
    for (i = 0; i < 5; i++) s += dot(cx + 25 * Math.sin(i * 2 * Math.PI / 5), cy - 25 * Math.cos(i * 2 * Math.PI / 5), '+', 11, 'proton');
    s += dot(cx - 62, cy, '−', 11, 'electron') + dot(cx + 62, cy, '−', 11, 'electron');
    for (i = 0; i < 4; i++) s += dot(cx + 98 * Math.cos(Math.PI / 4 + i * Math.PI / 2), cy + 98 * Math.sin(Math.PI / 4 + i * Math.PI / 2), '−', 11, 'electron');
    return card(s + dot(260, 80, '+', 11, 'key') + dot(260, 140, '−', 11, 'key') + T(334, 87, 'proton', 'proton', { size: 22, weight: 800, fill: '#b91c1c' }) + T(334, 147, 'electron', 'electron', { size: 22, weight: 800, fill: '#1d4ed8' }), 230);
  })();

  /* 6. Electroscope for p8ch-p4: the rod touches the knob; the leaves carry no sign: the question asks for it */
  var picElectroscope = card(
    '<rect class="rod" x="34" y="30" width="148" height="20" rx="8" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>' +
    dot(60, 40, '−', 8, 'rod-sign') + dot(96, 40, '−', 8, 'rod-sign') + dot(132, 40, '−', 8, 'rod-sign') + dot(164, 40, '−', 8, 'rod-sign') +
    '<path d="M168,86 H232 L256,196 Q256,210 242,210 H158 Q144,210 144,196 Z" fill="#f0f9ff" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="176" y="74" width="48" height="18" rx="4" fill="#475569"/>' +
    '<line x1="200" y1="58" x2="200" y2="140" stroke="#334155" stroke-width="5"/>' +
    '<circle class="knob" cx="200" cy="40" r="18" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>' +
    '<line class="leaf" x1="200" y1="140" x2="174" y2="188" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>' +
    '<line class="leaf" x1="200" y1="140" x2="226" y2="188" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>' +
    label(310, 44, 'Quả cầu', 'Metal knob', INK) + label(322, 166, 'Hai lá', 'Two leaves', '#92400e'),
    226
  );

  root.KL.registerLesson({
    id: 'p8-charges',
    version: 3,
    minutes: 25,
    summary: {
      vi: 'Vì sao chải tóc ngày hanh khô lại thấy tóc dựng đứng theo lược nhựa, và điện tích từ đâu mà có?',
      en: 'Why does dry hair stand up toward a plastic comb, and where do those electric charges come from?'
    },
    terms: [
      { vi: 'vật nhiễm điện', en: 'charged object' },
      { vi: 'điện tích dương', en: 'positive charge' },
      { vi: 'điện tích âm', en: 'negative charge' },
      { vi: 'electron', en: 'electron' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-17', title: { vi: 'Nhiễm điện do cọ xát: thí nghiệm và giải thích', en: 'Charging by rubbing: experiments and why' }, url: 'https://www.youtube.com/watch?v=AZiY73Bs-pU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Hiện tượng nhiễm điện do cọ xát', en: 'Charging objects by rubbing' }, url: 'https://www.youtube.com/watch?v=1PGsU1Drh6M' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Vật nhiễm điện hút, đẩy nhau thế nào', en: 'How charged objects attract and repel' }, url: 'https://www.youtube.com/watch?v=YaWFnq9QcCA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Nhiễm điện do cọ xát và chuyển electron', en: 'Charging by friction and electron transfer' },
        url: 'https://www.youtube.com/results?search_query=charging+by+friction+electron+transfer+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tương tác giữa các điện tích cùng dấu và khác dấu', en: 'Static electricity attract and repel charges' },
        url: 'https://www.youtube.com/results?search_query=static+electricity+like+charges+repel+opposite+attract'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Vào buổi sáng trời hanh khô, Minh chải tóc bằng lược nhựa rồi đưa lược lại gần vài mẩu giấy vụn trên bàn.',
          en: 'On a dry morning, Minh combs his hair with a plastic comb and holds it near tiny paper scraps on the desk.'
        },
        prompt: {
          vi: 'Điều gì xảy ra với các mẩu giấy vụn khi lược nhựa vừa chải tóc tiến lại gần?',
          en: 'What happens to the paper scraps as the freshly combed plastic comb comes close?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Một chiếc lược nhựa ở phía trên vài mẩu giấy vụn nằm trên mặt bàn.',
            en: 'A plastic comb above a few paper bits lying on a table.'
          }
        },
        options: [
          { text: { vi: 'Các mẩu giấy bị hút dính lên lược nhựa', en: 'The paper scraps are pulled up to the comb' } },
          { text: { vi: 'Các mẩu giấy đứng yên vì lược nhựa không có từ tính', en: 'The scraps stay still since plastic is not magnetic' } },
          { text: { vi: 'Các mẩu giấy bị đẩy văng ra xa lược', en: 'The scraps are pushed away from it' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khi cọ xát với tóc, lược nhựa bị nhiễm điện nên có khả năng hút các vật nhẹ như giấy vụn hay sợi tóc.',
          en: 'Rubbing against hair charges the plastic comb, enabling it to attract light objects like paper scraps or hair.'
        }
      },
      explore: {
        intro: {
          vi: 'Có hai trò, trò 2 cần kết quả của trò 1. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì con đoán đúng một câu mới rồi quay lại. Đúng đủ 4 câu trong một trò thì nhiệm vụ của trò đó mới được tích.',
          en: 'There are two games, and game 2 needs the results of game 1. Only your first guess counts. After a miss, get a new one right, then come back. The tasks of a game tick once 4 of its questions are right.'
        },
        widget: 'p8-charges/friction-lab',
        tasks: [
          { id: 't-plastic', text: { vi: 'Trò 1: đoán đúng 2 câu về đũa nhựa và len.', en: 'Game 1: get 2 questions about plastic and wool right.' }, auto: true },
          { id: 't-glass', text: { vi: 'Trò 1: đoán đúng 2 câu về đũa thuỷ tinh và lụa.', en: 'Game 1: get 2 questions about glass and silk right.' }, auto: true },
          { id: 't-repel', text: { vi: 'Trò 2: đoán đúng 2 câu có hai mẩu đẩy nhau.', en: 'Game 2: get right the 2 questions where the pieces repel.' }, auto: true },
          { id: 't-attract', text: { vi: 'Trò 2: đoán đúng 2 câu có hai mẩu hút nhau.', en: 'Game 2: get right 2 questions where the pieces attract.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Vật chưa cọ có điện tích dương (+) và âm (−) bằng nhau, nên trung hoà. Phần âm nằm ở các electron.', en: 'Before rubbing, an object has equal positive (+) and negative (−) charge, so it is neutral. Electrons carry the negative part.' },
                alt: { vi: 'Một đũa nhựa có 5 dấu cộng và 5 dấu trừ.', en: 'A plastic rod with 5 plus and 5 minus signs.' }, svg: picNeutral },
              { text: { vi: 'Khi cọ xát, vài electron (e⁻) chạy sang vật giữ electron chặt hơn. Vật nhận thêm thành âm, vật mất bớt thành dương.', en: 'Rubbing moves some electrons (e⁻) to the material that holds them more tightly. The gainer becomes negative, the loser positive.' },
                alt: { vi: 'Đũa nhựa có 4 dấu cộng và 6 dấu trừ, mảnh len có 4 dấu cộng và 2 dấu trừ sau khi 2 electron chuyển sang.', en: 'Plastic rod with 4 plus and 6 minus signs, wool cloth with 4 plus and 2 minus signs after 2 electrons move.' }, svg: picTransfer },
              { text: { vi: 'Hai vật nhiễm điện cùng dấu thì đẩy nhau, khác dấu thì hút nhau.', en: 'Two objects with like charges repel; with opposite charges they attract.' },
                alt: { vi: 'Hai quả cầu mang điện âm đẩy nhau và hai quả cầu trái dấu âm dương hút nhau.', en: 'Two negative spheres repelling and a negative and positive sphere attracting.' }, svg: picInteract },
              { text: { vi: 'Lược âm đẩy electron trong mẩu giấy trung hoà lệch ra xa. Phần dương ở gần lược hơn, nên hút mạnh hơn đẩy.', en: 'A negative comb pushes electrons in neutral paper slightly away. The positive part is nearer the comb, so the pull beats the push.' },
                alt: { vi: 'Lược mang dấu trừ ở trên một mẩu giấy vẽ rất to. Trong giấy, các dấu cộng ở gần lược hơn các dấu trừ. Mũi tên hút dài hơn mũi tên đẩy.', en: 'A comb with minus signs above a paper bit drawn very large. In the paper the plus signs are nearer the comb than the minus signs. The pull arrow is longer than the push arrow.' }, svg: picPolar }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: {
              vi: '**Cọ xát tạo ra điện tích mới.** Sai. Cọ xát chỉ làm electron dịch chuyển từ vật này sang vật kia; tổng điện tích hai vật không đổi.',
              en: '**Rubbing creates brand-new charges.** Wrong. It only moves electrons from one object to the other; the total charge of the two stays the same.'
            }
          },
          {
            type: 'callout', kind: 'tip',
            text: {
              vi: 'Quy ước: thuỷ tinh cọ lụa nhiễm điện dương (+), nhựa cọ len nhiễm điện âm (−). Đổi cặp vật thì dấu có thể đổi.',
              en: 'Convention: glass rubbed with silk is positive (+), plastic rubbed with wool is negative (−). With another pair, the sign may change.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ch-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Một vật trung hoà vẽ 8 dấu + và 8 dấu −. Cọ với vải B xong, tổng điện tích của vật là +5. Electron đã dịch chuyển thế nào?', en: 'A neutral object is drawn with 8 plus and 8 minus signs. After rubbing with cloth B, its net charge is +5. How did the electrons move?' },
              explain: { vi: 'Số dấu + không đổi là 8. Tổng +5 nên chỉ còn 3 dấu −: vật đã mất 5 electron sang vải B.', en: 'The number of plus signs stays 8. A net +5 means only 3 minus signs are left: the object lost 5 electrons to cloth B.' },
              options: [
                {
                  text: { vi: '5 electron chuyển từ vật sang vải B', en: '5 electrons moved from it to cloth B' },
                  feedback: { vi: 'Mất 5 electron thì còn 8 dấu + và 3 dấu −, tổng là +5.', en: 'Losing 5 electrons leaves 8 plus and 3 minus signs, a net charge of +5.' },
                  correct: true
                },
                {
                  text: { vi: '5 electron chuyển từ vải B sang vật', en: '5 electrons moved from cloth B to it' },
                  feedback: { vi: 'Nhận thêm 5 electron thì có 8 dấu + và 13 dấu −, tổng là −5.', en: 'Gaining 5 electrons gives 8 plus and 13 minus signs, a net charge of −5.' }
                },
                {
                  text: { vi: 'Vật tự sinh ra 5 điện tích dương mới', en: 'It made 5 new positive charges itself' },
                  feedback: { vi: 'Cọ xát không sinh ra điện tích. Số dấu + của vật vẫn là 8.', en: 'Rubbing does not create charge. The object still has 8 plus signs.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Nhựa và thuỷ tinh cách điện nên điện tích nằm lại chỗ đã cọ. Không khí càng khô, điện tích ở lại càng lâu.', en: 'Plastic and glass are insulators, so charge stays where they were rubbed. The drier the air, the longer it stays.' },
                alt: { vi: 'Đũa nhựa có 4 dấu trừ ở đầu đã cọ, đầu kia không có dấu nào.', en: 'A plastic rod with 4 minus signs at the rubbed end and none at the other end.' }, svg: picStay },
              { text: { vi: 'Bột sơn nhiễm điện bị hút vào khung cửa kim loại. Khung **nối đất** bằng dây dẫn, nên điện tích thừa chạy xuống đất.', en: 'Charged paint powder is pulled onto a metal window frame. The frame is **earthed** by a wire, so extra charge flows into the ground.' },
                alt: { vi: 'Súng phun các hạt bột sơn mang dấu trừ bay tới khung cửa kim loại. Một dây dẫn nối khung xuống đất.', en: 'A gun sprays paint powder with minus signs toward a metal window frame. A wire joins the frame to the ground.' }, svg: picPaint }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: {
              vi: 'Con chỉ thử với lược, giấy và vải khô. Không thử với ổ điện hay đồ đang cắm điện, và không thử ở chỗ có xăng.',
              en: 'Only try this with a comb, paper and dry cloth. Never with sockets or plugged-in devices, and never near gasoline.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ nhiễm điện do cọ xát: electron dịch chuyển (nhận thành âm, mất thành dương) và quy tắc cùng dấu đẩy, khác dấu hút.',
            en: 'Concept map of charging by friction: electron transfer and like repel, opposite attract.'
          }
        },
        keyPoints: [
          { text: { vi: 'Vật nhiễm điện do cọ xát có khả năng hút các vật nhẹ.', en: 'An object charged by friction attracts light objects.' }, svg: picAttract, alt: { vi: 'Các mẩu giấy vụn bị hút lên sát răng lược nhựa.', en: 'Paper bits pulled up to the teeth of a plastic comb.' } },
          { text: { vi: 'Vật nhận thêm electron nhiễm âm (−), mất electron nhiễm dương (+).', en: 'Gaining electrons makes an object negative (−); losing makes it positive (+).' }, svg: picTransfer, alt: { vi: 'Electron chuyển từ mảnh len sang đũa nhựa.', en: 'Electrons moving from wool to plastic rod.' } },
          { text: { vi: 'Hai vật nhiễm điện cùng dấu đẩy nhau, khác dấu hút nhau.', en: 'Like charges repel each other; opposite charges attract.' }, svg: picInteract, alt: { vi: 'Hai quả cầu cùng dấu đẩy, khác dấu hút.', en: 'Like spheres repel and opposite spheres attract.' } }
        ],
        links: [
          {
            lesson: 'c7-atom',
            note: {
              vi: 'Ở Hoá 7 con đã học nguyên tử gồm hạt nhân mang điện dương và lớp vỏ electron mang điện âm.',
              en: 'In Grade 7 chemistry you learned that an atom has a positive nucleus and a shell of negative electrons.'
            }
          },
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Trong vật cách điện, điện tích đứng yên tại chỗ cọ xát; còn trong dây kim loại kín có nguồn, electron dịch chuyển thành dòng điện.',
              en: 'On insulators, charges stay where rubbed; in a closed metal circuit with a cell, electrons flow as electric current.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ch-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Cọ xong, mảnh len nhiễm điện dương. Bình nói: "Len đã nhận proton của đũa nhựa." Kiến thức về nguyên tử ở Hoá 7 cho thấy Bình sai ở đâu?', en: 'After rubbing, the wool is positively charged. Binh says: "The wool took protons from the plastic rod." What from Grade 7 atomic structure shows his mistake?' },
            figure: {
              svg: picAtom,
              alt: {
                vi: 'Mô hình một nguyên tử trung hoà: 6 dấu cộng ở giữa, 6 dấu trừ trên hai vòng tròn bên ngoài.',
                en: 'A model of a neutral atom: 6 plus signs in the middle, 6 minus signs on two circles around it.'
              }
            },
            explain: { vi: 'Proton ở trong hạt nhân, còn electron ở lớp vỏ nên dễ chuyển sang vật khác khi cọ xát. Len mất electron thì số proton nhiều hơn số electron, nên len nhiễm điện dương.', en: 'Protons are inside the nucleus, while shell electrons can pass to another object when rubbed. After losing electrons, the wool has more protons than electrons, so it is positive.' },
            options: [
                {
                  text: { vi: 'Proton nằm trong hạt nhân, không rời đi khi cọ', en: 'Protons sit in the nucleus and stay there' },
                  feedback: { vi: 'Cọ xát không tách được proton khỏi hạt nhân. Len dương vì mất electron.', en: 'Rubbing cannot pull protons out of the nucleus. The wool is positive because it lost electrons.' },
                  correct: true
                },
                {
                  text: { vi: 'Proton mang điện âm nên không làm len dương được', en: 'Protons are negative, so they cannot do this' },
                  feedback: { vi: 'Proton mang điện dương. Hạt mang điện âm là electron.', en: 'Protons are positive. The negative particles are electrons.' }
                },
                {
                  text: { vi: 'Proton chỉ có trong kim loại, không có trong nhựa', en: 'Protons exist only in metals, not in plastic' },
                  feedback: { vi: 'Nguyên tử của chất nào cũng có proton, kể cả nhựa và len.', en: 'Atoms of every substance have protons, plastic and wool included.' }
                }
              ]
          },
          {
            id: 'p8ch-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hùng nói: "Đưa đũa nhựa đã cọ len lại gần một vật X thấy chúng hút nhau, vậy chắc chắn vật X nhiễm điện dương". Hùng vội kết luận chỗ nào?',
              en: 'Hung says: "A wool-rubbed plastic rod attracts object X, so X must be positively charged." Where did Hung jump to a conclusion?'
            },
            explain: {
              vi: 'Vật nhiễm điện vừa hút vật nhiễm điện trái dấu, vừa hút được cả vật nhẹ không nhiễm điện (như giấy vụn).',
              en: 'A charged rod attracts oppositely charged objects AND also light neutral objects like paper scraps.'
            },
            options: [
                {
                  text: { vi: 'Vật X có thể là vật nhẹ trung hoà điện', en: 'Object X could be a light neutral object' },
                  feedback: { vi: 'Vật nhẹ trung hoà cũng bị hút. Muốn biết chắc X nhiễm điện dương, xem X có đẩy đũa thuỷ tinh đã cọ lụa không.', en: 'Light neutral objects are attracted too. To be sure X is positive, check whether it repels a silk-rubbed glass rod.' },
                  correct: true
                },
                {
                  text: { vi: 'Đũa nhựa cọ với vải len luôn nhiễm điện dương chứ không phải âm', en: 'Plastic rubbed with wool becomes positive rather than negative' },
                  feedback: { vi: 'Theo quy ước, đũa nhựa cọ len nhiễm điện âm. Chỗ này Hùng không nhầm.', en: 'By convention, plastic rubbed with wool is negative. Hung is not wrong about this.' }
                },
                {
                  text: { vi: 'Hai vật nhiễm điện không hút nhau', en: 'Charged objects never attract' },
                  feedback: { vi: 'Hai vật nhiễm điện khác dấu vẫn hút nhau bình thường.', en: 'Oppositely charged objects do attract each other.' }
                }
              ]
          },
          {
            id: 'p8ch-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Hai thanh nhựa giống nhau đều được cọ vào mảnh vải len, một thanh treo trên dây. Nếu đưa đầu thanh kia lại gần đầu thanh treo, chuyện gì xảy ra?',
              en: 'Two identical plastic rods are both rubbed with wool, and one hangs from a thread. Bringing the second rod near the hanging one causes what?'
            },
            explain: {
              vi: 'Cả hai thanh nhựa cùng cọ vào len nên đều nhiễm điện âm (cùng dấu) và đẩy nhau ra xa.',
              en: 'Both rods become negatively charged (like charges), so they push each other apart.'
            },
            options: [
              {
                text: { vi: 'Hai thanh nhựa đẩy nhau ra xa hơn', en: 'The two plastic rods repel each other' },
                feedback: { vi: 'Cả hai cùng nhiễm điện âm, tức là cùng dấu.', en: 'Both carry negative charge, so their signs are alike.' },
                correct: true
              },
              {
                text: { vi: 'Hai thanh nhựa hút dính vào nhau', en: 'The two plastic rods pull closer' },
                feedback: { vi: 'Chỉ khi một thanh âm và một thanh dương (như nhựa và thuỷ tinh) mới hút nhau.', en: 'Only opposite charges (like plastic and glass) attract.' }
              },
              {
                text: { vi: 'Hai thanh đứng yên vì cùng chất nhựa nên trung hoà nhau', en: 'Nothing happens because two matching rods cancel out' },
                feedback: { vi: 'Cọ vào len rồi thì mỗi thanh đều nhiễm điện, không còn trung hoà. Con tìm dấu của từng thanh.', en: 'After rubbing with wool, each rod is charged, no longer neutral. Find the sign on each rod.' }
              }
            ]
          },
          {
            id: 'p8ch-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Nhìn hình điện nghiệm: khi chạm đũa nhiễm điện âm vào quả cầu kim loại trên đầu, hai lá kim loại mỏng phía dưới xoè ra vì sao?',
              en: 'Look at the electroscope: when a negatively charged rod touches the metal knob, why do the two thin metal leaves at the bottom spread apart?'
            },
            figure: {
              svg: picElectroscope,
              alt: {
                vi: 'Điện nghiệm gồm quả cầu kim loại, thanh dẫn cắm qua nút cách điện vào bình thuỷ tinh và hai lá kim loại mỏng xoè ra.',
                en: 'An electroscope with a metal knob touched by a negative rod, a stem through a stopper into a glass jar, and two thin metal leaves spread apart.'
              }
            },
            explain: {
              vi: 'Cả hai lá kim loại cùng nhận điện tích âm (cùng dấu) truyền từ quả cầu xuống nên chúng đẩy nhau làm hai lá xoè ra.',
              en: 'Both metal leaves receive negative charge (the same sign) from the knob, so they repel each other and spread apart.'
            },
            options: [
                {
                  text: { vi: 'Hai lá nhiễm điện cùng dấu nên đẩy nhau', en: 'Both leaves gain the same charge and repel' },
                  feedback: { vi: 'Điện tích âm truyền từ đũa qua quả cầu và thanh kim loại xuống cả hai lá.', en: 'Negative charge passes from the rod through the knob and metal stem to both leaves.' },
                  correct: true
                },
                {
                  text: { vi: 'Hai lá trái dấu nên tự đẩy ra', en: 'Opposite charges push leaves apart' },
                  feedback: { vi: 'Trái dấu thì hút nhau, không đẩy nhau.', en: 'Opposite charges attract rather than repel.' }
                },
                {
                  text: { vi: 'Điện tích chỉ xuống một lá rồi kéo lá còn lại dịch chuyển theo', en: 'Charge reaches only one leaf and then pulls the other leaf away' },
                  feedback: { vi: 'Con nhìn lại hình: hai lá cùng gắn vào một thanh kim loại. Điện tích có lí do gì chỉ xuống một lá?', en: 'Look again: both leaves hang from one metal stem. Is there any reason for charge to reach only one?' }
                }
              ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Giải thích và xử lí các hiện tượng nhiễm điện do cọ xát quen thuộc trong đời sống hằng ngày.',
          en: 'Explain and handle everyday static-electricity phenomena at home and around you.'
        },
        questions: [
          {
            id: 'p8ch-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Quạt điện cánh nhựa dùng một thời gian thì mép cánh bám nhiều bụi mịn. Điều nào góp phần giữ bụi ở đó?',
              en: 'After weeks of use, the edges of plastic fan blades hold a lot of fine dust. Which of these helps keep it there?'
            },
            explain: {
              vi: 'Cánh quạt quay nhanh cọ xát liên tục với không khí nên bị nhiễm điện và hút các hạt bụi nhẹ trong phòng. Đây là một phần lí do. Khi lau quạt phải nhờ người lớn rút điện.',
              en: 'Spinning blades rub continuously against air, become charged, and attract light dust particles. This is part of the reason. When a fan needs cleaning, an adult must unplug it first.'
            },
            options: [
              {
                text: { vi: 'Cánh quạt cọ không khí bị nhiễm điện nên hút bụi', en: 'Air friction charges the blades so they attract dust' },
                feedback: { vi: 'Bụi rất nhẹ nên vật nhiễm điện hút được. Nhớ chỉ lau quạt khi người lớn đã rút điện.', en: 'Dust is so light that a charged object can pull it in. Only clean a fan after an adult unplugs it.' },
                correct: true
              },
              {
                text: { vi: 'Cánh quạt quay nhanh thì hoá thành nam châm nên giữ được các hạt bụi', en: 'Spinning fast turns the blades into magnets that hold on to the dust' },
                feedback: { vi: 'Quay nhanh không biến nhựa thành nam châm. Nam châm hút sắt, còn bụi trong nhà phần lớn không phải sắt.', en: 'Spinning does not turn plastic into a magnet. Magnets attract iron, and most house dust is not iron.' }
              },
              {
                text: { vi: 'Dòng điện từ dây quạt truyền ra hút bụi', en: 'Motor current leaks out to attract dust' },
                feedback: { vi: 'Nhựa cách điện nên dòng điện trong động cơ không chạy ra cánh quạt.', en: 'Plastic is an insulator, so current in the motor does not flow out to the blades.' }
              }
            ]
          },
          {
            id: 'p8ch-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Ngày hanh khô, lau gương treo tường (loại không gắn đèn điện) bằng khăn bông khô thì sợi bông cứ bám lại. Cách nào giúp giảm hiện tượng này?', en: 'On a dry day, wiping a wall mirror (one without electric lights) with a dry cotton cloth leaves lint clinging to it. Which step reduces this?' },
            explain: { vi: 'Khăn khô cọ xát làm mặt gương nhiễm điện nên gương hút sợi bông. Khăn hơi ẩm giúp điện tích thoát bớt.', en: 'Dry rubbing charges the mirror, so it attracts lint. A slightly damp cloth lets some of the charge leak away.' },
            options: [
                {
                  text: { vi: 'Lau lại bằng khăn hơi ẩm', en: 'Wipe it with a slightly damp cloth' },
                  feedback: { vi: 'Hơi ẩm giúp điện tích trên mặt gương thoát bớt nên sợi bông ít bị hút lại.', en: 'The slight moisture lets charge leak off the glass, so less lint is pulled back.' },
                  correct: true
                },
                {
                  text: { vi: 'Chà nhanh và mạnh hơn bằng khăn khô', en: 'Rub faster and harder with the dry cloth' },
                  feedback: { vi: 'Cọ xát nhiều hơn bằng khăn khô có thể làm gương nhiễm điện mạnh hơn.', en: 'More rubbing with a dry cloth can charge the glass even more.' }
                },
                {
                  text: { vi: 'Đổi sang khăn len khô', en: 'Switch to a dry wool cloth' },
                  feedback: { vi: 'Khăn len khô cọ vào kính cũng làm kính nhiễm điện, nên không giảm được.', en: 'A dry wool cloth also charges the glass by rubbing, so this does not help.' }
                }
              ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ch-r1',
            front: { vi: 'Vật nhiễm điện có tính chất nổi bật gì?', en: 'What key property does a charged object show?' },
            back: { vi: 'Có khả năng hút các vật nhẹ (như giấy vụn, sợi tóc, bụi).', en: 'It can attract light objects such as paper scraps, hair, or dust.' }
          },
          {
            id: 'p8ch-r2',
            front: { vi: 'Hai vật nhiễm điện tương tác với nhau thế nào?', en: 'How do two charged objects interact?' },
            back: { vi: 'Cùng dấu thì đẩy nhau; khác dấu thì hút nhau.', en: 'Like charges repel; opposite charges attract.' }
          },
          {
            id: 'p8ch-r3',
            front: { vi: 'Quy ước dấu điện tích của đũa thuỷ tinh cọ lụa và đũa nhựa cọ len?', en: 'What is the charge convention for glass+silk and plastic+wool?' },
            back: { vi: 'Đũa thuỷ tinh cọ lụa mang điện dương (+); đũa nhựa cọ len mang điện âm (−).', en: 'Glass rubbed with silk is positive (+); plastic rubbed with wool is negative (−).' }
          },
          {
            id: 'p8ch-r4',
            front: { vi: 'Khi nào một vật trung hoà trở nên nhiễm điện âm hay dương?', en: 'When does a neutral object become negative or positive?' },
            back: { vi: 'Nhận thêm electron thì nhiễm âm (−); mất bớt electron thì nhiễm dương (+).', en: 'Gaining electrons makes it negative (−); losing electrons makes it positive (+).' }
          },
          {
            id: 'p8ch-r5',
            front: { vi: 'Điện nghiệm phát hiện vật nhiễm điện bằng cách nào?', en: 'How does an electroscope detect charge?' },
            back: { vi: 'Chạm vật vào quả cầu kim loại: nếu hai lá kim loại xoè ra thì vật có nhiễm điện.', en: 'Touch the metal knob: if the two metal leaves spread apart, the object is charged.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

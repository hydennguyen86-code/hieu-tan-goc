/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương VI Bài 26–27 (Năng lượng nhiệt và nội năng). Tự soạn 100%. */
/* Version 3 (26/12/2026): three guess-first games, six short why lines with one picture each. Sources opened 2026-12-26:
 *  - Average kinetic energy of molecules follows absolute temperature; speeds shift higher when hotter: OpenStax, College Physics 2e, 13.4, https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature
 *  - Heat as transfer due to a temperature difference; rubbing does work that can also raise the temperature: OpenStax, 14.1, https://openstax.org/books/college-physics-2e/pages/14-1-heat
 *  - Heat proportional to mass and temperature change; water 4186 J/(kg.°C), about 4.2 J/(g.°C) in the games: OpenStax, 14.2, https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity
 *  - Internal energy: microscopic kinetic + potential energy, grows with the amount of matter: Wikipedia, https://en.wikipedia.org/wiki/Internal_energy
 *  - Tiny particles, rock dust too, jitter in water because water molecules hit them: Wikipedia, https://en.wikipedia.org/wiki/Brownian_motion
 *  - Cutting metal heats tool and metal through friction and deformation: Wikipedia, https://en.wikipedia.org/wiki/Cutting_fluid
 *  - Some heat is always lost to the vessel: Wikipedia, https://en.wikipedia.org/wiki/Calorimeter
 * The burn advice is unchanged from version 2. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  var arrow = root.KL.svg.arrow, INK = '#0f172a', LINE = '#334155', RED = '#b91c1c', BLUE = '#0369a1';
  function lab(x, y, vi, en, fill, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return lab(x, y, s, s, fill, size || 24); }
  /* a cup of water: walls from y down to y + h, water from top */
  function cup(x, y, w, h, top, fill) {
    return '<rect class="water" x="' + x + '" y="' + top + '" width="' + w + '" height="' + (y + h - top) + '" fill="' + fill + '"/>' +
      '<path d="M' + x + ',' + y + 'V' + (y + h) + 'H' + (x + w) + 'V' + y + '" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>';
  }
  /* molecules: same number and same size in every cup; only the arrow length changes, in all directions */
  var SPOTS = [[26, 24, 0.3, 1], [74, 20, -1, 0.3], [120, 30, -0.2, 1], [30, 74, 1, 0.15], [78, 72, 0.1, -1], [122, 80, -1, 0.1]];
  function molecules(x, y, col, len, cls) {
    return SPOTS.map(function (p) {
      var a = x + p[0], b = y + p[1], n = Math.sqrt(p[2] * p[2] + p[3] * p[3]);
      return arrow(a, b, +(a + p[2] / n * len).toFixed(1), +(b + p[3] / n * len).toFixed(1), col, 2.5) + '<circle class="' + cls + '" cx="' + a + '" cy="' + b + '" r="7" fill="' + col + '"/>';
    }).join('');
  }
  function coldHot(y) {
    return cup(28, y, 146, 112, y + 8, '#dbeafe') + molecules(28, y + 10, BLUE, 18, 'mol-cold') + cup(226, y, 146, 112, y + 8, '#fee2e2') + molecules(226, y + 10, RED, 32, 'mol-hot');
  }
  function thermometer(x, top, bulbY, level) {
    return '<rect class="glass" x="' + (x - 7) + '" y="' + top + '" width="14" height="' + (bulbY - top) + '" rx="7" fill="#fff" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 3) + '" y="' + level + '" width="6" height="' + (bulbY - level) + '" fill="' + RED + '"/><circle class="bulb" cx="' + x + '" cy="' + bulbY + '" r="10" fill="' + RED + '" stroke="' + LINE + '" stroke-width="2.5"/>';
  }

  /* 1. Hook: two equal amounts of water, two equal ink drops that have just landed */
  var picHook = card([[50, '#dbeafe', 'Nước lạnh', 'Cold water', BLUE], [230, '#fee2e2', 'Nước nóng', 'Hot water', RED]].map(function (c) {
    return cup(c[0], 56, 120, 110, 80, c[1]) + '<circle class="ink" cx="' + (c[0] + 60) + '" cy="89" r="8" fill="#1e3a8a"/>' + lab(c[0] + 60, 196, c[2], c[3], c[4]);
  }).join('') + '<path class="same" d="M174,80H226" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="6 5"/>', 232);

  /* 2. Why chain 1: 6 equal-size molecules in each cup, longer arrows in the hot one */
  var picMotion = card(coldHot(20) + lab(101, 162, 'Lạnh: chậm', 'Cold: slower', BLUE) + lab(299, 162, 'Nóng: nhanh', 'Hot: faster', RED), 198);

  /* 3. Why line 6: 12 V supply -> joulemeter -> coil in the water; part of the energy leaves through the cup */
  var picJoulemeter = card(
    '<rect x="12" y="44" width="72" height="76" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' + same(48, 90, '12 V', '#92400e', 22) +
    '<path class="wire" d="M84,66H100M84,98H100M248,66H258V24H350V108M248,98H266V34H290V108" fill="none" stroke="' + LINE + '" stroke-width="3"/>' +
    '<rect class="meter" x="100" y="40" width="148" height="84" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' + same(174, 72, 'Joulemeter', '#1e3a8a', 21) + same(174, 110, 'J', '#1d4ed8', 26) +
    cup(278, 44, 112, 80, 62, '#fed7aa') + '<path class="coil" d="M290,108L300,96L310,114L320,96L330,114L340,96L350,108" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>' + thermometer(372, 18, 106, 70) +
    [300, 334, 368].map(function (x) { return arrow(x, 130, x, 154, '#ea580c', 4).replace('<path ', '<path class="loss" '); }).join('') +
    lab(48, 154, 'Nguồn', 'Supply', '#92400e') + lab(178, 154, 'Đo điện năng', 'Electric energy', '#1d4ed8') + lab(322, 184, 'Hao phí', 'Lost heat', '#c2410c'), 220);

  /* Why line 1: a speck of dust in water; molecules hit it from every side, so its path is a zigzag */
  var picDust = card(
    '<circle class="view" cx="130" cy="110" r="96" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="5"/>' +
    [[62, 82, 1, 0.35], [104, 38, 0.4, 1], [180, 62, -0.8, 0.6], [200, 126, -1, -0.1], [158, 180, -0.4, -1], [84, 168, 0.7, -0.8]].map(function (p) {
      var n = Math.sqrt(p[2] * p[2] + p[3] * p[3]);
      return arrow(p[0], p[1], +(p[0] + p[2] / n * 26).toFixed(1), +(p[1] + p[3] / n * 26).toFixed(1), BLUE, 2.5) + '<circle class="mol" cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + BLUE + '"/>';
    }).join('') +
    '<path class="track" d="M86,140L92,104L106,136L114,98L134,116" fill="none" stroke="#b45309" stroke-width="2.5" stroke-dasharray="4 4"/><circle class="dust" cx="134" cy="116" r="17" fill="#92400e"/>' +
    '<circle cx="256" cy="68" r="7" fill="' + BLUE + '"/>' + lab(274, 76, 'Phân tử', 'Molecule', BLUE, 23, 'start') +
    '<circle cx="256" cy="144" r="12" fill="#92400e"/>' + lab(278, 152, 'Hạt bụi', 'Dust speck', '#92400e', 23, 'start'), 220);

  /* Why line 4: a teapot (12 molecules) and a cup of tea (3 molecules) at the same temperature: arrows of one length */
  var picTea = (function () {
    function dots(list) {
      return list.map(function (p, i) {
        var a = (45 + 90 * ((i * 3 + Math.floor(i / 4)) % 4)) * Math.PI / 180;
        return arrow(p[0], p[1], +(p[0] + 17 * Math.cos(a)).toFixed(1), +(p[1] + 17 * Math.sin(a)).toFixed(1), RED, 2.5) + '<circle class="mol" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + RED + '"/>';
      }).join('');
    }
    var pot = [], r, c;
    for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) pot.push([82 + c * 34, 82 + r * 32]);
    return card(
      '<path class="spout" d="M54,122 L20,72 L38,66 L58,92 Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/><path d="M212,84 Q252,84 248,116 Q244,146 210,144" fill="none" stroke="' + LINE + '" stroke-width="8"/>' +
      '<path class="pot" d="M66,52 H200 Q222,110 200,174 H66 Q44,110 66,52 Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/><path d="M84,50 Q133,24 182,50 Z" fill="#fbbf24" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/><circle cx="133" cy="28" r="7" fill="' + LINE + '"/>' + dots(pot) +
      '<path class="teacup" d="M284,110 H374 Q372,174 340,174 H318 Q286,174 284,110 Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' + dots([[304, 126], [352, 134], [336, 160]]) +
      lab(133, 206, 'Ấm: 70 °C', 'Pot: 70 °C', RED, 22) + lab(317, 206, 'Chén: 70 °C', 'Cup: 70 °C', RED, 22), 246);
  })();

  /* Why line 5: a drill bit in a steel plate; the rubbed tip is hot, with no flame anywhere */
  var picDrill = card(
    '<rect class="chuck" x="104" y="14" width="52" height="40" rx="6" fill="#64748b" stroke="' + LINE + '" stroke-width="3"/><path class="bit" d="M118,54 H142 V142 L130,156 L118,142 Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M118,70 L142,84 M118,90 L142,104" fill="none" stroke="' + LINE + '" stroke-width="3"/>' +
    '<path class="hot" d="M118,112 H142 V142 L130,156 L118,142 Z" fill="#f97316" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="plate" d="M24,126 H116 V142 L130,158 L144,142 V126 H236 V172 H24 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="turn" d="M88,76 Q92,96 112,98" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' + arrow(148, 98, 172, 78, BLUE, 4) +
    '<path d="M150,118 H236" fill="none" stroke="#b91c1c" stroke-width="2" stroke-dasharray="4 4"/>' +
    lab(248, 124, 'Mũi khoan', 'Drill bit', RED, 23, 'start') + lab(130, 200, 'Tấm thép', 'Steel plate'), 240);

  /* Key point 2: arrows = motion (kinetic), dashed links = attraction between molecules (potential) */
  var picInternal = card(
    cup(24, 24, 146, 112, 32, '#ede9fe') + '<path class="link" d="M50,58L98,54L144,64L146,114L102,106L54,108L50,58M98,54L102,106" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 5"/>' +
    molecules(24, 34, BLUE, 24, 'mol') + arrow(178, 52, 202, 52, BLUE, 3) + lab(214, 60, 'Động năng', 'Kinetic energy', BLUE, 23, 'start') +
    '<path class="link" d="M178,110H202" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 5"/>' + lab(214, 118, 'Thế năng', 'Potential energy', '#6d28d9', 23, 'start') +
    lab(200, 178, 'Tổng của mọi phân tử', 'Total of all molecules'), 212);

  /* 4. Summary: one cup, three quantities */
  var picSummary = card(
    cup(20, 84, 150, 102, 104, '#ffedd5') + thermometer(42, 66, 164, 118) +
    [[74, 130, 1, 0.3], [112, 122, -0.4, 1], [84, 164, 0.9, -0.5]].map(function (p) {
      var n = Math.sqrt(p[2] * p[2] + p[3] * p[3]);
      return arrow(p[0], p[1], +(p[0] + p[2] / n * 22).toFixed(1), +(p[1] + p[3] / n * 22).toFixed(1), BLUE, 2.5) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + BLUE + '"/>';
    }).join('') +
    '<path class="wire" d="M238,104H214V68H130V170M238,128H200V78H156V170" fill="none" stroke="' + LINE + '" stroke-width="3"/><path class="coil" d="M130,170L137,160L143,178L149,160L156,170" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect class="meter" x="238" y="86" width="150" height="60" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' + same(313, 123, 'Joulemeter', '#1e3a8a', 21) +
    lab(95, 28, 'Nhiệt độ: °C', 'Temperature: °C', RED) + lab(292, 28, 'Điện năng: J', 'Electric energy: J', '#1d4ed8') +
    lab(200, 216, 'Nội năng: mọi phân tử', 'Internal energy: all molecules'), 250);

  /* 5. Connect figure (p1): the same flask before and after heating; no molecules drawn, their number is the answer */
  var picConnect = card([[84, '#dbeafe', '25 °C', BLUE, 126], [316, '#fee2e2', '60 °C', RED, 91]].map(function (c) {
    return cup(c[0] - 62, 70, 124, 104, 84, c[1]) + thermometer(c[0], 52, 160, c[4]) + same(c[0], 38, c[2], c[3]);
  }).join('') + arrow(168, 120, 232, 120, LINE, 5) + lab(200, 82, 'Đun', 'Heat'), 194);

  root.KL.registerLesson({
    id: 'p8-thermal-energy',
    version: 3,
    minutes: 25,
    summary: { vi: 'Giọt mực loang trong nước nóng và nước lạnh khác nhau thế nào? Một viên đá lạnh có nội năng không?', en: 'How does an ink drop spread in hot and in cold water? Does a cold ice cube have internal energy?' },
    terms: [
      { vi: 'chuyển động nhiệt', en: 'thermal motion' },
      { vi: 'năng lượng nhiệt', en: 'thermal energy' },
      { vi: 'nội năng', en: 'internal energy' },
      { vi: 'joulemeter', en: 'joulemeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý Vũ Đình Khang', verified: '2026-12-17', title: { vi: 'Đo năng lượng nhiệt bằng joulemeter', en: 'Measuring thermal energy with a joulemeter' }, url: 'https://www.youtube.com/watch?v=uLE3o0CcpPk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Năng lượng nhiệt và nội năng', en: 'Thermal energy and internal energy' }, url: 'https://www.youtube.com/watch?v=6upqE1iLcJQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Nội năng và chuyển động phân tử', en: 'Internal energy and particle motion' }, url: 'https://www.youtube.com/watch?v=HEZt1Dwz7k0' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chuyển động nhiệt và nhiệt độ giải thích bằng phân tử', en: 'Thermal energy and particle motion middle school' },
        url: 'https://www.youtube.com/results?search_query=thermal+energy+and+particle+motion+middle+school+science'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm giọt mực trong nước nóng và nước lạnh', en: 'Food coloring diffusion hot vs cold water molecules' },
        url: 'https://www.youtube.com/results?search_query=food+coloring+hot+vs+cold+water+molecular+motion'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'Người lớn rót sẵn hai cốc có lượng nước bằng nhau, một lạnh, một nóng. Mai nhỏ cùng lúc hai giọt mực giống hệt vào hai cốc rồi để yên, không khuấy.', en: 'An adult fills two cups with equal amounts of water, one cold and one hot. Mai drops identical ink drops into both at the same time and does not stir.' },
        prompt: {
          vi: 'Ở cốc nào giọt mực loang đều ra khắp nước nhanh hơn?',
          en: 'In which cup does the ink spread evenly through the water faster?'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai cốc nước bằng nhau, mỗi cốc có một giọt mực vừa rơi xuống.', en: 'Two cups with equal water, each with an ink drop that has just landed.' }
        },
        options: [
          { text: { vi: 'Cốc nước nóng', en: 'The hot cup' } },
          { text: { vi: 'Cốc nước lạnh', en: 'The cold cup' } },
          { text: { vi: 'Hai cốc nhanh như nhau', en: 'Both at the same rate' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Phân tử nước luôn chuyển động hỗn loạn và va vào các hạt mực. Nước càng nóng, chúng chuyển động trung bình càng nhanh, nên mực loang ra nhanh hơn.',
          en: 'Water molecules are always moving at random and hitting the ink particles. In hotter water they move faster on average, so the ink spreads faster.'
        }
      },
      explore: {
        intro: { vi: 'Có ba trò, mỗi trò 4 câu. Con đoán trước, rồi hình mới hiện kết quả. **Nội năng** của một vật là tổng năng lượng do mọi phân tử của nó chuyển động và hút, đẩy nhau.', en: 'There are three games with 4 cases each. Guess first, then the picture shows the result. The **internal energy** of an object is the total energy all its molecules have from moving and from pulling and pushing on each other.' },
        widget: 'p8-thermal-energy/heat-lab',
        tasks: [
          { id: 't-heat', text: { vi: 'Trò Đun nước: đoán đúng 3 câu xem nước nóng thêm bao nhiêu độ.', en: 'Heat the water: get 3 cases right on how much warmer the water gets.' }, auto: true },
          { id: 't-hot', text: { vi: 'Trò Nhanh hay chậm: đoán đúng 3 câu xem phân tử ở cốc nào nhanh hơn.', en: 'Fast or slow: get 3 cases right on which cup has faster molecules.' }, auto: true },
          { id: 't-mass', text: { vi: 'Trò So nội năng: đoán đúng 3 câu xem nước ở cốc nào có nội năng lớn hơn.', en: 'Compare internal energy: get 3 cases right on which cup of water has more.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Bên trong mọi vật', en: 'Inside every object' },
            items: [
              {
                text: { vi: 'Phân tử, nguyên tử luôn chuyển động hỗn loạn. Hạt bụi trong nước rung lắc dưới kính hiển vi vì bị chúng va vào.', en: 'Molecules and atoms always move at random. Under a microscope, a speck of dust in water jitters because they keep hitting it.' },
                alt: { vi: 'Qua kính hiển vi: sáu phân tử nước từ mọi phía lao vào một hạt bụi, hạt bụi đi theo đường gấp khúc.', en: 'Under a microscope: six water molecules rush at a speck of dust from all sides, and the speck moves along a zigzag.' },
                svg: picDust
              },
              {
                text: { vi: 'Vật càng nóng, phân tử chuyển động trung bình càng nhanh. Năng lượng có nhờ chuyển động ấy gọi là **năng lượng nhiệt**.', en: 'The hotter an object, the faster its molecules move on average. The energy from this motion is called **thermal energy**.' },
                alt: { vi: 'Cốc nước lạnh và cốc nước nóng có các phân tử cùng kích thước; mũi tên chuyển động ở cốc nóng dài hơn.', en: 'A cold cup and a hot cup with molecules of the same size; the motion arrows in the hot cup are longer.' },
                svg: picMotion
              },
              {
                text: { vi: 'Phân tử chuyển động nên có động năng, hút đẩy nhau nên có thế năng. Tổng của mọi phân tử là **nội năng**.', en: 'Molecules have kinetic energy because they move, and potential energy because they pull and push. The total for all of them is **internal energy**.' },
                alt: { vi: 'Các phân tử có mũi tên chỉ chuyển động và nét đứt chỉ lực tương tác giữa chúng.', en: 'Molecules with arrows for their motion and dashed lines for the forces between them.' },
                svg: picInternal
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p8te-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Lan nói: "Khối nước đá 0 °C nằm yên trong tủ đông nên không có nội năng." Lan đã bỏ sót điều gì?', en: 'Lan says: "A 0 °C block of ice lying still in the freezer has no internal energy." What has Lan overlooked?' },
              explain: { vi: 'Cả khối đá đứng yên không có nghĩa là các phân tử đứng yên. Ở 0 °C chúng vẫn dao động và tương tác với nhau, nên khối đá có nội năng.', en: 'A block at rest does not mean molecules at rest. At 0 °C they still vibrate and interact, so the ice has internal energy.' },
              options: [
                { text: { vi: 'Các phân tử trong khối đá vẫn dao động', en: 'The molecules in the ice still vibrate' }, correct: true, feedback: { vi: 'Khối đá nằm yên nhưng các phân tử của nó vẫn dao động và tương tác, nên nó có nội năng.', en: 'The block lies still, but its molecules keep vibrating and interacting, so it has internal energy.' } },
                { text: { vi: 'Khối đá vẫn có khối lượng và thể tích', en: 'The ice still has mass and volume' }, feedback: { vi: 'Điều này đúng nhưng chưa nói tới nội năng. Con nhớ lại xem nội năng là tổng của những gì.', en: 'That is true but says nothing about internal energy. Recall what internal energy is the total of.' } },
                { text: { vi: 'Tủ đông vẫn đang truyền nhiệt cho khối đá', en: 'The freezer keeps giving heat to the ice' }, feedback: { vi: 'Nhiệt không tự truyền từ chỗ lạnh hơn sang khối đá. Dù không nhận nhiệt, khối đá vẫn có nội năng.', en: 'Heat does not flow by itself from a colder place into the ice. Even without gaining heat, the ice has internal energy.' } }
              ]
            }
          },
          {
            type: 'chain',
            title: { vi: 'Nội năng lớn hay nhỏ, đo thế nào?', en: 'How much internal energy, and how to measure?' },
            items: [
              {
                text: { vi: 'Cùng chất, cùng nhiệt độ, nhiều phân tử hơn thì nội năng lớn hơn. Nguội đi, ấm trà toả nhiều nhiệt hơn chén trà.', en: 'For the same substance and temperature, more molecules mean more internal energy. As it cools, a teapot gives off more heat than a cup.' },
                alt: { vi: 'Ấm trà và chén trà cùng 70 độ C, mũi tên của các phân tử dài như nhau; trong ấm có nhiều phân tử hơn.', en: 'A teapot and a cup of tea, both at 70 °C, with arrows of the same length; the pot holds more molecules.' },
                svg: picTea
              },
              {
                text: { vi: 'Vật nhận nhiệt thì nội năng tăng. Cọ xát cũng làm được việc đó. Chú thợ khoan tấm thép, mũi khoan nóng lên.', en: 'An object that takes in heat gains internal energy. Rubbing can do that too. When a worker drills steel, the drill bit gets hot.' },
                alt: { vi: 'Mũi khoan đang quay trong tấm thép; phần đầu cọ vào thép được tô cam vì nóng.', en: 'A drill bit turning in a steel plate; the tip that rubs on the steel is orange because it is hot.' },
                svg: picDrill
              },
              {
                text: { vi: '**Joulemeter** đo điện năng cấp cho dây đốt, theo jun (J). Một phần làm nóng bình và không khí, nên nước nhận ít hơn.', en: 'A **joulemeter** measures the electrical energy supplied to the coil, in joules (J). Some warms the container and air, so the water gets less.' },
                alt: { vi: 'Nguồn 12 V nối qua joulemeter tới dây đốt đặt trong bình nước có nhiệt kế; ba mũi tên cam chỉ nhiệt hao phí ra khỏi bình.', en: 'A 12 V supply connected through a joulemeter to a coil in water with a thermometer; three orange arrows show heat lost from the container.' },
                svg: picJoulemeter
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: { vi: '**Nhiệt độ và năng lượng nhiệt là một.** Sai. Nhiệt kế đo nhiệt độ theo °C. Năng lượng nhiệt tính bằng jun (J) và còn tuỳ lượng chất.', en: '**Temperature and thermal energy are the same.** Wrong. A thermometer measures temperature in °C. Thermal energy is in joules (J) and also depends on the amount of matter.' }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: '**An toàn khi đun nóng:** Chỉ làm cùng người lớn. Không chạm tay vào dây đốt, nước nóng. Tắt nguồn 12 V trước khi tháo dụng cụ.', en: '**Heat safety:** Only work with an adult. Never touch the coil or hot water. Switch off the 12 V supply before handling the gear.' }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: '**Nếu bị bỏng:** báo người lớn, xả nước mát khoảng 20 phút, không chườm đá.', en: '**For a burn:** tell an adult, run cool water over it about 20 minutes, no ice.' }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Cốc nước có nhiệt kế đo nhiệt độ, dây đốt nối với joulemeter đo điện năng, và các phân tử đang chuyển động.', en: 'A cup of water with a thermometer for temperature, a coil connected to a joulemeter for electrical energy, and moving molecules.' }
        },
        keyPoints: [
          { text: { vi: 'Nhiệt độ càng cao, phân tử chuyển động trung bình càng nhanh.', en: 'The higher the temperature, the faster molecules move on average.' }, svg: picMotion, alt: { vi: 'Mũi tên chuyển động của phân tử ngắn trong nước lạnh, dài trong nước nóng.', en: 'Motion arrows of molecules: short in cold water, long in hot water.' } },
          { text: { vi: 'Nội năng là tổng động năng và thế năng của mọi phân tử.', en: 'Internal energy is the total kinetic and potential energy of all molecules.' }, svg: picInternal, alt: { vi: 'Các phân tử có mũi tên chỉ chuyển động và nét đứt chỉ lực tương tác giữa chúng.', en: 'Molecules with arrows for their motion and dashed lines for the forces between them.' } },
          { text: { vi: 'Cùng chất, cùng nhiệt độ: nhiều phân tử hơn thì nội năng lớn hơn.', en: 'Same substance and temperature: more molecules, more internal energy.' }, svg: picTea, alt: { vi: 'Ấm trà có nhiều phân tử hơn chén trà cùng nhiệt độ.', en: 'A teapot holds more molecules than a cup of tea at the same temperature.' } },
          { text: { vi: 'Joulemeter đo điện năng cấp cho dây đốt, đơn vị jun (J).', en: 'A joulemeter measures electrical energy supplied to the coil, in joules (J).' }, svg: picJoulemeter, alt: { vi: 'Nguồn 12 V, joulemeter và dây đốt trong bình nước.', en: 'A 12 V supply, a joulemeter and a coil in the water.' } }
        ],
        links: [
          {
            lesson: 'c7-molecules',
            note: {
              vi: 'Ở Hoá 7 con đã biết mọi chất được tạo từ các phân tử, nguyên tử; lên Lí 8 ta thấy chính chuyển động và tương tác của chúng tạo nên nội năng.',
              en: 'Grade 7 chemistry introduced molecules and atoms; Grade 8 physics shows their motion and forces create thermal and internal energy.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8te-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Phân tử (lớp 7): đun nước trong bình từ 25 °C lên 60 °C, bỏ qua bay hơi. Đại lượng nào của nước không thay đổi?', en: 'Linking to Molecules (Grade 7): water in a flask is heated from 25 °C to 60 °C, ignoring evaporation. Which quantity of the water does not change?' },
            figure: {
              svg: picConnect,
              alt: { vi: 'Hai bình nước cùng lượng, một ở 25 độ C, một ở 60 độ C, mỗi bình có một nhiệt kế.', en: 'Two flasks with the same water, one at 25 °C and one at 60 °C, each with a thermometer.' }
            },
            explain: { vi: 'Đun nóng không tạo thêm phân tử. Các phân tử có sẵn chuyển động nhanh hơn, nên tổng động năng và nội năng đều tăng.', en: 'Heating creates no new molecules. The existing ones move faster, so both total kinetic energy and internal energy rise.' },
            options: [
              { text: { vi: 'Tổng số phân tử nước', en: 'Total number of molecules' }, correct: true, feedback: { vi: 'Không có nước bay hơi nên số phân tử giữ nguyên. Chúng chỉ chuyển động trung bình nhanh hơn.', en: 'No water evaporates, so the number of molecules stays the same. They only move faster on average.' } },
              { text: { vi: 'Tổng động năng phân tử', en: 'Total molecular kinetic energy' }, feedback: { vi: 'Nhiệt độ tăng thì các phân tử chuyển động nhanh hơn, nên tổng động năng của chúng tăng.', en: 'At a higher temperature the molecules move faster, so their total kinetic energy rises.' } },
              { text: { vi: 'Nội năng của nước', en: 'Its internal energy' }, feedback: { vi: 'Nội năng gồm cả động năng của các phân tử. Động năng tăng nên nội năng cũng tăng.', en: 'Internal energy includes the kinetic energy of the molecules. That energy rises, so internal energy rises too.' } }
            ]
          },
          {
            id: 'p8te-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Giả sử cốc chứa 200 g nước nóng 80 °C, còn bể bơi chứa 50 000 kg nước mát 25 °C. Khoa nói cốc có nội năng lớn hơn bể bơi vì 80 °C > 25 °C. Khoa nhầm ở điểm nào?',
              en: 'Suppose a cup holds 200 g of 80 °C water and a pool holds 50,000 kg of 25 °C water. Khoa says the cup has more internal energy since 80 °C > 25 °C. Where is Khoa mistaken?'
            },
            explain: { vi: 'Nội năng là tổng năng lượng của mọi phân tử. Bể có 50 000 kg nước, cốc chỉ có 0,2 kg, nên nội năng của nước trong bể lớn hơn nhiều.', en: 'Internal energy is the total energy of all the molecules. The pool holds 50,000 kg of water and the cup only 0.2 kg, so the pool water has far more internal energy.' },
            options: [
              { text: { vi: 'Chỉ so nhiệt độ, bỏ qua lượng nước', en: 'Compared temperature only, not the mass' }, correct: true, feedback: { vi: 'Bể có lượng nước gấp 250 000 lần cốc. Phân tử trong bể trung bình chậm hơn một chút, nhưng tổng năng lượng của chúng lớn hơn rất nhiều.', en: 'The pool holds 250,000 times as much water as the cup. On average its molecules are a little slower, but their total energy is far greater.' } },
              { text: { vi: 'Phải đổi °C sang jun rồi mới so', en: 'Should convert °C to joules first' }, feedback: { vi: '°C đo nhiệt độ, jun đo năng lượng. Hai đại lượng khác nhau nên không đổi đơn vị qua lại được.', en: '°C measures temperature and joules measure energy. They are different quantities, so one cannot be converted to the other.' } },
              { text: { vi: 'Quên rằng nước 25 °C không có nội năng', en: 'Forgot that 25 °C water has none' }, feedback: { vi: 'Nước ở 25 °C vẫn có nội năng, vì các phân tử của nó luôn chuyển động và tương tác.', en: 'Water at 25 °C does have internal energy, because its molecules always move and interact.' } }
            ]
          },
          {
            id: 'p8te-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Dây đốt cung cấp 4 200 J thì 250 g nước nóng thêm 4 °C (bỏ qua hao phí). Muốn 250 g nước đó nóng thêm 6 °C thì cần cung cấp bao nhiêu?', en: 'A heating coil supplies 4,200 J and 250 g of water warms by 4 °C (no heat loss). How much must it supply to warm the same 250 g by 6 °C?' },
            explain: { vi: 'Cùng 250 g nước, độ tăng nhiệt độ tỉ lệ thuận với năng lượng nước nhận: 4 200 × 6 : 4 = 6 300 J.', en: 'For the same 250 g of water, the temperature rise is proportional to the energy received: 4,200 × 6 ÷ 4 = 6,300 J.' },
            options: [
              { text: { vi: '6 300 J', en: '6,300 J' }, correct: true, feedback: { vi: 'Mỗi 1 °C cần 4 200 : 4 = 1 050 J. Nóng thêm 6 °C cần 6 × 1 050 = 6 300 J.', en: 'Each 1 °C needs 4,200 ÷ 4 = 1,050 J, so 6 °C needs 6 × 1,050 = 6,300 J.' } },
              { text: { vi: '8 400 J', en: '8,400 J' }, feedback: { vi: '8 400 J gấp đôi 4 200 J nên làm nước nóng thêm 8 °C, không phải 6 °C.', en: '8,400 J is twice 4,200 J, so it warms the water by 8 °C, not 6 °C.' } },
              { text: { vi: '2 800 J', en: '2,800 J' }, feedback: { vi: 'Số này còn ít hơn 4 200 J. Muốn nước nóng thêm nhiều hơn thì phải cung cấp nhiều năng lượng hơn.', en: 'That is less than 4,200 J. Warming the water by more takes more energy.' } }
            ]
          },
          {
            id: 'p8te-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Trong bình nhiệt lượng kế, dây đốt đang nóng và nước chưa được khuấy. Bầu nhiệt kế đặt sát dây đốt. So với lúc đã khuấy đều, số chỉ của nhiệt kế thế nào?', en: 'In a calorimeter the coil is hot and the water has not been stirred. The thermometer bulb is right beside the coil. How does its reading compare with the reading after stirring?' },
            explain: { vi: 'Nước gần dây đốt nóng trước. Phải khuấy nhẹ rồi mới đọc thì nhiệt kế mới chỉ nhiệt độ chung của cả bình.', en: 'Water near the coil warms first. Stir gently before reading, so the thermometer shows the common temperature of the whole flask.' },
            options: [
              { text: { vi: 'Cao hơn', en: 'Higher' }, correct: true, feedback: { vi: 'Lớp nước sát dây đốt nóng hơn chỗ khác. Khuấy lên thì số chỉ giảm về nhiệt độ chung.', en: 'Water beside the coil is hotter than elsewhere. After stirring, the reading drops to the common temperature.' } },
              { text: { vi: 'Thấp hơn', en: 'Lower' }, feedback: { vi: 'Nước sát dây đốt là chỗ nhận nhiệt đầu tiên. Con so nó với nước ở xa dây đốt.', en: 'Water beside the coil is the first to receive heat. Compare it with water far from the coil.' } },
              { text: { vi: 'Bằng nhau', en: 'The same' }, feedback: { vi: 'Hai số chỉ bằng nhau khi nhiệt độ mọi chỗ như nhau. Lúc chưa khuấy thì chưa như vậy.', en: 'The readings match only when the temperature is the same everywhere, and that is not so before stirring.' } }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng chuyển động nhiệt, chiều truyền nhiệt và nội năng để giải thích các tình huống hằng ngày.',
          en: 'Apply thermal motion, heat-transfer direction, and internal energy to explain everyday situations.'
        },
        questions: [
          {
            id: 'p8te-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Người lớn đặt một chai sữa đậy kín, đang ở 55 °C, vào bát nước 20 °C. Vài phút sau, nội năng của sữa và của nước đã thay đổi thế nào?', en: 'An adult puts a closed bottle of 55 °C milk into a bowl of 20 °C water. After a few minutes, how have the internal energies of the milk and the water changed?' },
            explain: { vi: 'Nhiệt truyền từ sữa (55 °C) sang nước (20 °C) cho tới khi hai bên cùng nhiệt độ. Sữa mất bớt năng lượng, nước nhận thêm.', en: 'Heat flows from the milk (55 °C) to the water (20 °C) until both reach the same temperature. The milk loses energy and the water gains it.' },
            options: [
              { text: { vi: 'Của sữa giảm, của nước tăng', en: 'Milk down, water up' }, correct: true, feedback: { vi: 'Nhiệt truyền từ sữa nóng hơn sang nước mát hơn, nên sữa nguội đi và nước ấm lên.', en: 'Heat flows from the hotter milk to the cooler water, so the milk cools and the water warms.' } },
              { text: { vi: 'Của sữa và nước đều tăng', en: 'Both milk and water up' }, feedback: { vi: 'Hai bên cùng tăng thì năng lượng thêm vào lấy ở đâu ra? Con xem bên nào nóng hơn.', en: 'If both rise, where does the extra energy come from? Check which side is hotter.' } },
              { text: { vi: 'Của sữa giảm, của nước giữ nguyên', en: 'Milk down, water the same' }, feedback: { vi: 'Năng lượng sữa mất đi không biến mất. Con nghĩ xem nó đã đi đâu.', en: 'The energy the milk loses does not vanish. Think about where it went.' } }
            ]
          },
          {
            id: 'p8te-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi cọ mạnh hai lòng bàn tay vào nhau vào mùa đông lạnh, ta thấy tay ấm lên rõ rệt. Nội năng của da tay đã thay đổi thế nào?',
              en: 'Rubbing your palms briskly together on a cold winter morning warms your hands noticeably. How did the internal energy of the skin change?'
            },
            explain: {
              vi: 'Thực hiện công bằng cách cọ xát làm các phân tử ở bề mặt da chuyển động nhanh hơn, khiến nhiệt độ và nội năng của bàn tay tăng lên.',
              en: 'Doing mechanical work by rubbing speeds up surface molecules, raising both temperature and internal energy.'
            },
            options: [
              { text: { vi: 'Nội năng của da tay tăng', en: 'Internal energy increased' }, correct: true, feedback: { vi: 'Không có vật nóng nào truyền nhiệt cho tay. Cọ xát là thực hiện công, và công cũng làm nội năng tăng.', en: 'No hot object gave heat to the hands. Rubbing does work, and work can also raise internal energy.' } },
              { text: { vi: 'Nội năng của da tay giảm', en: 'Internal energy decreased' }, feedback: { vi: 'Tay ấm lên thì phân tử ở da chuyển động nhanh hơn hay chậm hơn lúc trước?', en: 'When the hands get warmer, do molecules in the skin move faster or slower than before?' } },
              { text: { vi: 'Nội năng của da tay không đổi', en: 'Internal energy did not change' }, feedback: { vi: 'Nếu nội năng giữ nguyên thì lòng bàn tay đã không ấm lên.', en: 'If the internal energy stayed the same, your palms would not have warmed up.' } }
            ]
          },
          {
            id: 'p8te-a3',
            type: 'open',
            kind: 'real-world',
            prompt: { vi: 'Người lớn đun nước trên hai bếp giống hệt nhau, bỏ qua hao phí. Vì sao đun một nồi đầy nước từ 25 °C lên 100 °C lâu hơn và tốn nhiều năng lượng hơn đun một ca nước nhỏ?', en: 'An adult heats water on two identical stoves, ignoring heat loss. Why does heating a full pot from 25 °C to 100 °C take longer and use more energy than heating a small mug of water?' },
            explain: {
              vi: 'Nồi đầy nước có khối lượng và số phân tử nước nhiều hơn nhiều lần so với ca nước nhỏ, nên cần cung cấp lượng năng lượng nhiệt lớn hơn nhiều để đưa toàn bộ nước lên 100 °C.',
              en: 'A full pot contains far more water molecules than a small mug, so it needs much more thermal energy to bring all that water to 100 °C.'
            },
            model: {
              vi: 'Nồi đầy nước chứa khối lượng (và số phân tử nước) lớn hơn nhiều lần so với ca nước nhỏ. Để toàn bộ lượng nước đó cùng tăng từ 25 °C lên 100 °C, bếp phải cung cấp năng lượng nhiệt lớn hơn tương ứng, nên thời gian đun lâu hơn.',
              en: 'A full pot contains many times more water molecules than a small mug. Raising all of them from 25 °C to 100 °C requires proportionally more thermal energy from an identical stove, so it takes longer.'
            },
            points: [
              { vi: 'Nêu được nồi đầy có lượng nước (số phân tử) nhiều hơn ca nhỏ', en: 'Notes the full pot has greater mass / more water molecules' },
              { vi: 'Giải thích nước nhiều hơn cần năng lượng nhiệt lớn hơn nên đun lâu hơn', en: 'Links larger mass to needing more thermal energy and longer time' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8te-r1',
            front: { vi: 'Nhiệt độ của vật liên hệ thế nào với chuyển động của các phân tử?', en: 'How does temperature relate to molecular motion?' },
            back: { vi: 'Nhiệt độ càng cao thì các phân tử, nguyên tử cấu tạo nên vật chuyển động hỗn loạn càng nhanh.', en: 'The higher the temperature, the faster the atoms and molecules move randomly.' }
          },
          {
            id: 'p8te-r2',
            front: { vi: 'Năng lượng nhiệt là gì?', en: 'What is thermal energy?' },
            back: { vi: 'Là năng lượng mà vật có được nhờ chuyển động nhiệt của các phân tử, nguyên tử.', en: 'Energy an object possesses due to the thermal motion of its atoms and molecules.' }
          },
          {
            id: 'p8te-r3',
            front: { vi: 'Nội năng của một vật được định nghĩa thế nào?', en: 'How is internal energy defined?' },
            back: { vi: 'Là tổng động năng và thế năng của các nguyên tử, phân tử cấu tạo nên vật.', en: 'The sum of kinetic and potential energies of all atoms and molecules in the object.' }
          },
          {
            id: 'p8te-r4',
            front: { vi: 'Một viên nước đá ở 0 °C có nội năng không?', en: 'Does an ice cube at 0 °C have internal energy?' },
            back: { vi: 'Có: mọi vật ở bất kì nhiệt độ nào đều có nội năng vì phân tử luôn chuyển động và tương tác.', en: 'Yes: every object at any temperature has internal energy since molecules always move and interact.' }
          },
          {
            id: 'p8te-r5',
            front: { vi: 'Đồng hồ joulemeter trong thí nghiệm dùng để đo đại lượng nào và theo đơn vị gì?', en: 'What does a joulemeter measure in the lab, and in what unit?' },
            back: { vi: 'Đo điện năng cấp cho dây đốt, đơn vị jun (J). Bỏ qua hao phí thì đó cũng là năng lượng nhiệt nước nhận được.', en: 'The electrical energy supplied to the coil, in joules (J). Ignoring losses, this equals the thermal energy the water receives.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

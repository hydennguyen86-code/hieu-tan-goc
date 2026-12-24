/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương VI Bài 26–27 (Năng lượng nhiệt và nội năng). Tự soạn 100%. */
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

  /* 3. Why chain 2: 12 V supply -> joulemeter -> coil in the water */
  var picJoulemeter = card(
    '<rect x="12" y="44" width="72" height="76" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' + same(48, 90, '12 V', '#92400e', 22) +
    '<path class="wire" d="M84,66H112M84,98H112M240,66H252V24H346V108M240,98H262V34H286V108" fill="none" stroke="' + LINE + '" stroke-width="3"/>' +
    '<rect class="meter" x="112" y="40" width="128" height="84" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' + same(176, 72, 'Joulemeter', '#1e3a8a', 21) + same(176, 110, 'J', '#1d4ed8', 26) +
    cup(274, 44, 112, 80, 62, '#fed7aa') + '<path class="coil" d="M286,108L296,96L306,114L316,96L326,114L336,96L346,108" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>' + thermometer(368, 18, 106, 70) +
    lab(48, 154, 'Nguồn', 'Supply', '#92400e') + lab(176, 154, 'Đo điện năng', 'Electrical energy', '#1d4ed8') + lab(329, 154, 'Bình nước', 'Calorimeter', '#9a3412'), 190);

  /* Key point 2: arrows = motion (kinetic), dashed links = attraction between molecules (potential) */
  var picInternal = card(
    cup(24, 24, 146, 112, 32, '#ede9fe') + '<path class="link" d="M50,58L98,54L144,64L146,114L102,106L54,108L50,58M98,54L102,106" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 5"/>' +
    molecules(24, 34, BLUE, 24, 'mol') + arrow(196, 52, 226, 52, BLUE, 3) + lab(236, 60, 'Động năng', 'Kinetic energy', BLUE, 23, 'start') +
    '<path class="link" d="M194,110H226" stroke="#7c3aed" stroke-width="3" stroke-dasharray="5 5"/>' + lab(236, 118, 'Thế năng', 'Potential energy', '#6d28d9', 23, 'start') +
    lab(200, 178, 'Tổng của mọi phân tử', 'Total of all molecules'), 212);

  /* 4. Summary: one cup, three quantities */
  var picSummary = card(
    cup(20, 84, 150, 102, 104, '#ffedd5') + thermometer(42, 66, 164, 118) +
    [[74, 130, 1, 0.3], [112, 122, -0.4, 1], [84, 164, 0.9, -0.5]].map(function (p) {
      var n = Math.sqrt(p[2] * p[2] + p[3] * p[3]);
      return arrow(p[0], p[1], +(p[0] + p[2] / n * 22).toFixed(1), +(p[1] + p[3] / n * 22).toFixed(1), BLUE, 2.5) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + BLUE + '"/>';
    }).join('') +
    '<path class="wire" d="M238,104H214V68H130V170M238,128H200V78H156V170" fill="none" stroke="' + LINE + '" stroke-width="3"/><path class="coil" d="M130,170L137,160L143,178L149,160L156,170" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect class="meter" x="238" y="86" width="124" height="60" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>' + same(300, 123, 'Joulemeter', '#1e3a8a', 21) +
    lab(95, 28, 'Nhiệt độ: °C', 'Temperature: °C', RED) + lab(296, 28, 'Điện năng: J', 'Electrical energy: J', '#1d4ed8') +
    lab(200, 216, 'Nội năng: mọi phân tử', 'Internal energy: all molecules'), 250);

  /* 5. Connect figure (p1): the same molecules at 25 °C and at 60 °C, no answer text */
  var picConnect = card(coldHot(52) + arrow(182, 108, 218, 108, LINE, 4) + same(101, 36, '25 °C', BLUE) + same(299, 36, '60 °C', RED) + lab(200, 192, 'Cùng lượng nước', 'Same water'), 226);

  root.KL.registerLesson({
    id: 'p8-thermal-energy',
    version: 2,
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
          vi: 'Các phân tử luôn chuyển động hỗn loạn không ngừng; nhiệt độ càng cao chúng chuyển động càng nhanh nên va chạm và đẩy các hạt mực lan ra nhanh hơn.',
          en: 'Molecules move randomly all the time; at higher temperatures they move faster, colliding with and spreading ink particles much quicker.'
        }
      },
      explore: {
        intro: { vi: 'Đun nước 1 đến 3 phút: xem mũi tên chuyển động của các phân tử, nhiệt kế và số jun (J) trên joulemeter. Sau đó đổi sang 200 g nước để so sánh.', en: 'Heat the water for 1 to 3 minutes: watch the arrows of the molecules, the thermometer and the joules (J) on the joulemeter. Then switch to 200 g of water and compare.' },
        widget: 'p8-thermal-energy/heat-lab',
        tasks: [
          { id: 't-heat', text: { vi: 'Đun 100 g nước trong 1 phút và đọc số đo trên joulemeter.', en: 'Heat 100 g of water for 1 minute and read the joulemeter.' }, auto: true },
          { id: 't-hot', text: { vi: 'Đun tới 3 phút rồi so độ dài các mũi tên với lúc chưa đun.', en: 'Heat for 3 minutes, then compare the arrow lengths with before heating.' }, auto: true },
          { id: 't-mass', text: { vi: 'Đun 100 g và 200 g nước trong cùng số phút rồi so hai độ tăng nhiệt độ.', en: 'Heat 100 g and 200 g of water for the same number of minutes and compare the two temperature rises.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Năng lượng nhiệt sinh ra từ chuyển động nhiệt: nhiệt độ càng cao, phân tử chuyển động càng nhanh.', en: 'Thermal energy comes from thermal motion: higher temperature means faster molecules.' },
                alt: { vi: 'Cốc nước lạnh và cốc nước nóng có các phân tử cùng kích thước; mũi tên chuyển động ở cốc nóng dài hơn.', en: 'A cold cup and a hot cup with molecules of the same size; the motion arrows in the hot cup are longer.' },
                svg: picMotion
              },
              {
                text: { vi: 'Nội năng là tổng động năng và thế năng của mọi phân tử. Joulemeter đo điện năng cấp cho dây đốt, theo jun (J).', en: 'Internal energy is the total kinetic and potential energy of all molecules. A joulemeter measures electrical energy supplied to the coil, in joules (J).' },
                alt: { vi: 'Nguồn 12 V nối qua joulemeter tới dây đốt đặt trong bình nước có nhiệt kế.', en: 'A 12 V supply connected through a joulemeter to a coil in a calorimeter with a thermometer.' },
                svg: picJoulemeter
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: '**An toàn khi đun nóng:** Chỉ làm cùng người lớn. Không chạm tay vào dây đốt hay nước nóng. Tắt nguồn 12 V trước khi tháo dụng cụ. Nếu bị bỏng: báo người lớn, xả nước mát khoảng 20 phút, không chườm đá.', en: '**Heat safety:** Only work with an adult. Never touch the coil or hot water. Switch off the 12 V supply before handling the gear. For a burn: tell an adult, run cool water over it about 20 minutes, no ice.' }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: { vi: '**Nhiệt độ (°C) và năng lượng nhiệt (J) là một.** Sai. Đó là hai đại lượng khác nhau: nhiệt kế đo nhiệt độ, còn năng lượng tính bằng jun.', en: '**Temperature (°C) and thermal energy (J) are the same.** Wrong. They are different quantities: a thermometer measures temperature, while energy is measured in joules.' }
          },
          {
            type: 'check',
            question: {
              id: 'p8te-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Lan nói: "Khối nước đá 0 °C nằm yên trong tủ đông nên không có nội năng." Lan đã bỏ sót điều gì?', en: 'Lan says: "A 0 °C block of ice lying still in the freezer has no internal energy." What has Lan overlooked?' },
              explain: { vi: 'Cả khối đá đứng yên không có nghĩa là các phân tử đứng yên. Ở 0 °C chúng vẫn dao động và tương tác với nhau, nên khối đá có nội năng.', en: 'A block at rest does not mean molecules at rest. At 0 °C they still vibrate and interact, so the ice has internal energy.' },
              options: [
                { text: { vi: 'Các phân tử trong khối đá vẫn dao động', en: 'The molecules in the ice still vibrate' }, correct: true, feedback: { vi: 'Khối đá nằm yên nhưng các phân tử của nó vẫn dao động và tương tác, nên nó có nội năng.', en: 'The block lies still, but its molecules keep vibrating and interacting, so it has internal energy.' } },
                { text: { vi: 'Khối đá vẫn có khối lượng và thể tích', en: 'The ice still has mass and volume' }, feedback: { vi: 'Điều này đúng nhưng chưa giải thích được. Nội năng đến từ động năng và thế năng của các phân tử.', en: 'That is true but does not explain it. Internal energy comes from the kinetic and potential energy of the molecules.' } },
                { text: { vi: 'Tủ đông vẫn đang truyền nhiệt cho khối đá', en: 'The freezer keeps giving heat to the ice' }, feedback: { vi: 'Nhiệt không tự truyền từ chỗ lạnh hơn sang khối đá. Dù không nhận nhiệt, khối đá vẫn có nội năng.', en: 'Heat does not flow by itself from a colder place into the ice. Even without gaining heat, the ice has internal energy.' } }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Cốc nước có nhiệt kế đo nhiệt độ, dây đốt nối với joulemeter đo điện năng, và các phân tử đang chuyển động.', en: 'A cup of water with a thermometer for temperature, a coil connected to a joulemeter for electrical energy, and moving molecules.' }
        },
        keyPoints: [
          { text: { vi: 'Nhiệt độ càng cao, các phân tử chuyển động càng nhanh.', en: 'The higher the temperature, the faster the molecules move.' }, svg: picMotion, alt: { vi: 'Mũi tên chuyển động của phân tử ngắn trong nước lạnh, dài trong nước nóng.', en: 'Motion arrows of molecules: short in cold water, long in hot water.' } },
          { text: { vi: 'Nội năng là tổng động năng và thế năng của mọi phân tử.', en: 'Internal energy is the total kinetic and potential energy of all molecules.' }, svg: picInternal, alt: { vi: 'Các phân tử có mũi tên chỉ chuyển động và nét đứt chỉ lực hút giữa chúng.', en: 'Molecules with arrows for their motion and dashed lines for the attraction between them.' } },
          { text: { vi: 'Joulemeter đo điện năng cấp cho dây đốt, đơn vị jun (J).', en: 'A joulemeter measures electrical energy supplied to the coil, in joules (J).' }, svg: picJoulemeter, alt: { vi: 'Nguồn 12 V, joulemeter và dây đốt trong bình nước.', en: 'A 12 V supply, a joulemeter and a coil in the water.' } }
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
            prompt: { vi: 'Nối với bài Phân tử (lớp 7): đun nước trong bình từ 25 °C lên 60 °C, bỏ qua bay hơi. Đại lượng nào của nước không thay đổi?', en: 'Linking to Molecules (Grade 7): water in a flask is heated from 25 °C to 60 °C, ignoring evaporation. Which quantity of the water does not change?' },
            figure: {
              svg: picConnect,
              alt: { vi: 'Hai bình nước cùng lượng, một ở 25 độ C, một ở 60 độ C, có vẽ các phân tử và mũi tên chuyển động.', en: 'Two flasks with the same water, one at 25 °C and one at 60 °C, with molecules and their motion arrows.' }
            },
            explain: { vi: 'Đun nóng không tạo thêm phân tử. Các phân tử có sẵn chuyển động nhanh hơn, nên tổng động năng và nội năng đều tăng.', en: 'Heating creates no new molecules. The existing ones move faster, so both total kinetic energy and internal energy rise.' },
            options: [
              { text: { vi: 'Tổng số phân tử nước', en: 'Total number of molecules' }, correct: true, feedback: { vi: 'Không có nước bay hơi nên số phân tử giữ nguyên. Chúng chỉ chuyển động nhanh hơn.', en: 'No water evaporates, so the number of molecules stays the same. They only move faster.' } },
              { text: { vi: 'Tổng động năng phân tử', en: 'Total molecular kinetic energy' }, feedback: { vi: 'Nhiệt độ tăng thì các phân tử chuyển động nhanh hơn, nên tổng động năng của chúng tăng.', en: 'At a higher temperature the molecules move faster, so their total kinetic energy rises.' } },
              { text: { vi: 'Nội năng của nước', en: 'Its internal energy' }, feedback: { vi: 'Nội năng gồm cả động năng của các phân tử. Động năng tăng nên nội năng cũng tăng.', en: 'Internal energy includes the kinetic energy of the molecules. That energy rises, so internal energy rises too.' } }
            ]
          },
          {
            id: 'p8te-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Giả sử cốc chứa 200 g nước nóng 80 °C, còn bể bơi chứa 50 000 kg nước mát 25 °C. Khoa nói cốc có nội năng lớn hơn bể bơi vì 80 °C > 25 °C. Khoa nhầm ở điểm nào?',
              en: 'Suppose a cup holds 200 g of 80 °C water and a pool holds 50 000 kg of 25 °C water. Khoa says the cup has more internal energy since 80 °C > 25 °C. Where is Khoa mistaken?'
            },
            explain: { vi: 'Nội năng là tổng năng lượng của mọi phân tử. Bể có 50 000 kg nước, cốc chỉ có 0,2 kg, nên nội năng của nước trong bể lớn hơn nhiều.', en: 'Internal energy is the total energy of all the molecules. The pool holds 50 000 kg of water and the cup only 0.2 kg, so the pool water has far more internal energy.' },
            options: [
              { text: { vi: 'Chỉ so nhiệt độ, bỏ qua lượng nước', en: 'Compared temperature only, not the mass' }, correct: true, feedback: { vi: 'Bể có lượng nước gấp 250 000 lần cốc. Mỗi phân tử trong bể chậm hơn một chút, nhưng tổng năng lượng của chúng lớn hơn rất nhiều.', en: 'The pool holds 250 000 times as much water as the cup. Each molecule is a little slower, but their total energy is far greater.' } },
              { text: { vi: 'Phải đổi °C sang jun rồi mới so', en: 'Should convert °C to joules first' }, feedback: { vi: '°C đo nhiệt độ, jun đo năng lượng. Hai đại lượng khác nhau nên không đổi đơn vị qua lại được.', en: '°C measures temperature and joules measure energy. They are different quantities, so one cannot be converted to the other.' } },
              { text: { vi: 'Quên rằng nước 25 °C không có nội năng', en: 'Forgot that 25 °C water has none' }, feedback: { vi: 'Nước ở 25 °C vẫn có nội năng, vì các phân tử của nó luôn chuyển động và tương tác.', en: 'Water at 25 °C does have internal energy, because its molecules always move and interact.' } }
            ]
          },
          {
            id: 'p8te-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Dây đốt cung cấp 4 200 J thì 250 g nước nóng thêm 4 °C (bỏ qua hao phí). Muốn 250 g nước đó nóng thêm 6 °C thì cần cung cấp bao nhiêu?', en: 'A heating coil supplies 4 200 J and 250 g of water warms by 4 °C (no heat loss). How much must it supply to warm the same 250 g by 6 °C?' },
            explain: { vi: 'Cùng 250 g nước, độ tăng nhiệt độ tỉ lệ thuận với năng lượng nước nhận: 4 200 × 6 : 4 = 6 300 J.', en: 'For the same 250 g of water, the temperature rise is proportional to the energy received: 4 200 × 6 ÷ 4 = 6 300 J.' },
            options: [
              { text: { vi: '6 300 J', en: '6 300 J' }, correct: true, feedback: { vi: 'Mỗi 1 °C cần 4 200 : 4 = 1 050 J. Nóng thêm 6 °C cần 6 × 1 050 = 6 300 J.', en: 'Each 1 °C needs 4 200 ÷ 4 = 1 050 J, so 6 °C needs 6 × 1 050 = 6 300 J.' } },
              { text: { vi: '8 400 J', en: '8 400 J' }, feedback: { vi: '8 400 J gấp đôi 4 200 J nên làm nước nóng thêm 8 °C, không phải 6 °C.', en: '8 400 J is twice 4 200 J, so it warms the water by 8 °C, not 6 °C.' } },
              { text: { vi: '2 800 J', en: '2 800 J' }, feedback: { vi: 'Số này còn ít hơn 4 200 J. Muốn nước nóng thêm nhiều hơn thì phải cung cấp nhiều năng lượng hơn.', en: 'That is less than 4 200 J. Warming the water by more takes more energy.' } }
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
              { text: { vi: 'Thấp hơn', en: 'Lower' }, feedback: { vi: 'Nước sát dây đốt nhận nhiệt trước nên nóng hơn chỗ khác, không mát hơn.', en: 'Water beside the coil receives heat first, so it is hotter than elsewhere, not cooler.' } },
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
            prompt: { vi: 'Người lớn đặt một chai sữa đậy kín, đang ở 55 °C, vào bát nước 20 °C. Vài phút sau, nội năng của sữa và của nước đã thay đổi thế nào?', en: 'An adult puts a closed bottle of 55 °C milk into a bowl of 20 °C water. After a few minutes, how have the internal energies of the milk and the water changed?' },
            explain: { vi: 'Nhiệt truyền từ sữa (55 °C) sang nước (20 °C) cho tới khi hai bên cùng nhiệt độ. Sữa mất bớt năng lượng, nước nhận thêm.', en: 'Heat flows from the milk (55 °C) to the water (20 °C) until both reach the same temperature. The milk loses energy and the water gains it.' },
            options: [
              { text: { vi: 'Của sữa giảm, của nước tăng', en: 'Milk down, water up' }, correct: true, feedback: { vi: 'Nhiệt truyền từ sữa nóng hơn sang nước mát hơn, nên sữa nguội đi và nước ấm lên.', en: 'Heat flows from the hotter milk to the cooler water, so the milk cools and the water warms.' } },
              { text: { vi: 'Của sữa và nước đều tăng', en: 'Both milk and water up' }, feedback: { vi: 'Sữa truyền nhiệt đi và nguội dần, nên nội năng của sữa giảm.', en: 'The milk gives heat away and cools, so its internal energy falls.' } },
              { text: { vi: 'Của sữa giảm, của nước giữ nguyên', en: 'Milk down, water the same' }, feedback: { vi: 'Phần nhiệt sữa mất đi truyền sang nước, nên nước ấm lên và nội năng của nước tăng.', en: 'The heat lost by the milk goes to the water, so the water warms and its internal energy rises.' } }
            ]
          },
          {
            id: 'p8te-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi cọ mạnh hai lòng bàn tay vào nhau vào mùa đông lạnh, ta thấy tay ấm lên rõ rệt. Nội năng của da tay đã thay đổi thế nào?',
              en: 'Rubbing your palms briskly together on a cold winter morning warms your hands noticeably. How did the hands’ internal energy change?'
            },
            explain: {
              vi: 'Thực hiện công bằng cách cọ xát làm các phân tử ở bề mặt da chuyển động nhanh hơn, khiến nhiệt độ và nội năng của bàn tay tăng lên.',
              en: 'Doing mechanical work by rubbing speeds up surface molecules, raising both temperature and internal energy.'
            },
            options: [
              { text: { vi: 'Nội năng của da tay tăng', en: 'Internal energy increased' }, correct: true, feedback: { vi: 'Đúng rồi: ta có thể làm tăng nội năng của vật bằng cách truyền nhiệt hoặc thực hiện công (như cọ xát).', en: 'Right: internal energy can rise by heating or by doing mechanical work like rubbing.' } },
              { text: { vi: 'Nội năng của da tay giảm', en: 'Internal energy decreased' }, feedback: { vi: 'Tay ấm lên chứng tỏ phân tử chuyển động nhanh hơn và nội năng tăng, không giảm.', en: 'Warmer hands mean faster molecular motion and higher internal energy.' } },
              { text: { vi: 'Nội năng của da tay không đổi', en: 'Internal energy did not change' }, feedback: { vi: 'Lòng bàn tay nóng lên rõ rệt, nên nội năng của da tay đã tăng.', en: 'Your palms clearly warm up, so the internal energy of the skin has risen.' } }
            ]
          },
          {
            id: 'p8te-a3',
            type: 'open',
            kind: 'real-world',
            prompt: { vi: 'Người lớn đun nước trên hai bếp giống hệt nhau, bỏ qua hao phí. Vì sao đun một nồi đầy nước từ 25 °C lên 100 °C lâu hơn và tốn nhiều năng lượng hơn đun một ca nước nhỏ?', en: 'An adult heats water on two identical stoves, ignoring heat loss. Why does heating a full pot from 25 °C to 100 °C take longer and use more energy than heating a small mug of water?' },
            explain: {
              vi: 'Nồi đầy nước có khối lượng và số phân tử nước nhiều hơn nhiều lần so với ca nước nhỏ, nên cần cung cấp lượng năng lượng nhiệt lớn hơn nhiều để đưa toàn bộ nước lên 100 °C.',
              en: 'A full pot contains far more water molecules than a small mug, so it needs much more thermal energy to bring all that water to 100 °C.'
            },
            model: {
              vi: 'Nồi đầy nước chứa khối lượng (và số phân tử nước) lớn hơn nhiều lần so với ca nước nhỏ. Để toàn bộ lượng nước đó cùng tăng từ 25 °C lên 100 °C, bếp phải cung cấp năng lượng nhiệt lớn hơn tương ứng, nên thời gian đun lâu hơn.',
              en: 'A full pot contains many times more water molecules than a small mug. Raising all of them from 25 °C to 100 °C requires proportionally more thermal energy from the same flame, so it takes longer.'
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
            front: { vi: 'Một viên nước đá ở 0 °C có nội năng không?', en: 'Does an ice cube at 0 °C have internal energy?' },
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

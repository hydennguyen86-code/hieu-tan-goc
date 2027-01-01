/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 24–25 (Cường độ dòng điện và hiệu điện thế). Tự soạn 100%. */
/* v3 (26/12/2026). Nguồn đã mở đọc ngày 26/12/2026, chỉ lấy ý, viết lại:
 * - OpenStax, College Physics 2e, §21.4 DC Voltmeters and Ammeters, https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters
 *   (vôn kế mắc song song và cản dòng điện nhiều hơn hẳn vật cần đo; ampe kế mắc nối tiếp và cản rất ít; ampe kế mắc song song thì dòng điện lớn hơn, có thể hỏng).
 * - Wikipedia, Multimeter, https://en.wikipedia.org/wiki/Multimeter (một máy đo cả vôn lẫn ampe; để nhầm chế độ đo ampe rồi nối vào nguồn thì máy dễ hỏng).
 * - SGK KHTN 8, Bài 1, 24, 25: nguồn dưới 40 V, mức 70 mA, 220 V, dòng điện vào chốt dương ra chốt âm, chọn thang đo.
 * Số đo trong trò chơi và 0,3 A trong hình là số giả sử. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* Circuit symbols (same signs as in lesson p8-circuits) */
  var INK = '#334155';
  function wire(d, cls) { return '<path class="' + (cls || 'wire') + '" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  /* short thick plate = negative pole, same symbol as in p8-circuits */
  function minusPlate(d) { return '<path class="cell" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="6"/>'; }
  function label(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || '#0f172a' }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? '#b91c1c' : '#1e3a8a', 26); }
  function hole(x, y) { return '<circle class="gap" cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function node(x, y) { return '<circle class="node" cx="' + x + '" cy="' + y + '" r="6" fill="#c2410c"/>'; }
  /* long plate = positive pole, on the left */
  function symbolCell(x, y) { return wire('M' + (x - 9) + ',' + (y - 16) + ' V' + (y + 16), 'cell') + minusPlate('M' + (x + 9) + ',' + (y - 9) + ' V' + (y + 9)); }
  function symbolSwitch(x, y, closed) { return wire('M' + (x - 19) + ',' + y + ' L' + (x + 19) + ',' + (closed ? y : y - 22), 'switch') + hole(x - 19, y) + hole(x + 19, y); }
  function symbolLamp(x, y, fill) {
    return '<circle class="lamp" cx="' + x + '" cy="' + y + '" r="18" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' +
      wire('M' + (x - 12) + ',' + (y - 12) + ' L' + (x + 12) + ',' + (y + 12) + ' M' + (x + 12) + ',' + (y - 12) + ' L' + (x - 12) + ',' + (y + 12), 'cross');
  }
  /* white disc over the wire first, then the letter; + on the left, toward the positive pole of the source */
  function symbolMeter(x, y, letter, color) {
    return '<circle class="meter" cx="' + x + '" cy="' + y + '" r="19" fill="#fff" stroke="' + color + '" stroke-width="3"/>' + label(x, y + 8, letter, letter, color);
  }

  /* 1. Hook figure: the same lamp on one cell and on three cells */
  function bulb(x, y, fill, rays) {
    return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + fill + '" stroke="#b45309" stroke-width="2.5"/>' +
      '<path d="M' + (x - 9) + ',' + (y + 14) + ' L' + (x - 6) + ',' + (y - 4) + ' L' + x + ',' + (y + 4) + ' L' + (x + 6) + ',' + (y - 4) + ' L' + (x + 9) + ',' + (y + 14) + '" fill="none" stroke="#92400e" stroke-width="2"/>' +
      '<rect x="' + (x - 11) + '" y="' + (y + 22) + '" width="22" height="16" rx="3" fill="#94a3b8"/>' +
      (rays ? '<path d="M' + x + ',' + (y - 40) + ' V' + (y - 31) + ' M' + (x - 42) + ',' + y + ' H' + (x - 32) + ' M' + (x + 32) + ',' + y + ' H' + (x + 42) + ' M' + (x - 30) + ',' + (y - 28) + ' L' + (x - 23) + ',' + (y - 21) + ' M' + (x + 30) + ',' + (y - 28) + ' L' + (x + 23) + ',' + (y - 21) + '" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' : '');
  }
  function battery(x, y) {
    return '<rect class="battery" x="' + (x - 22) + '" y="' + (y - 9) + '" width="40" height="18" rx="3" fill="#fdba74" stroke="#9a3412" stroke-width="2"/><rect x="' + (x + 18) + '" y="' + (y - 4) + '" width="5" height="8" fill="#9a3412"/>';
  }
  var picHook = card(
    '<rect x="14" y="14" width="180" height="186" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    bulb(104, 66, '#fef3c7', false) + battery(104, 126) + label(104, 164, '1,5 V: mờ', '1.5 V: dim', '#475569') +
    '<rect x="206" y="14" width="180" height="186" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    bulb(296, 66, '#facc15', true) + battery(248, 126) + battery(296, 126) + battery(344, 126) + label(296, 164, '4,5 V: sáng', '4.5 V: bright', '#92400e') +
    label(200, 228, 'Cùng một bóng đèn', 'The same lamp'),
    262
  );

  /* 2. Why: ammeter in series, voltmeter in parallel. One big loop each; + of the meter toward the + of the cell */
  function flow(d) { return '<path class="flow" d="' + d + '" fill="none" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var picAmmeter = card(
    wire('M191,180 H50 V70 H101 M139,70 H262 M298,70 H350 V180 H209') + symbolMeter(120, 70, 'A', '#1d4ed8') + sign(84, 60, '+') + sign(156, 60, '−') +
    symbolLamp(280, 70, '#fde68a') + symbolCell(200, 180) + sign(170, 170, '+') + sign(230, 170, '−') +
    flow('M44,132 L50,120 L56,132 M200,63 L212,70 L200,77 M344,120 L350,132 L356,120') +
    label(200, 226, 'Nối tiếp', 'In series', '#1e3a8a'),
    256
  );
  var picVoltmeter = card(
    wire('M191,190 H50 V110 H182 M218,110 H350 V190 H209') + wire('M130,110 V44 H181 M219,44 H270 V110', 'branch') + symbolMeter(200, 44, 'V', '#047857') + sign(162, 34, '+') + sign(238, 34, '−') +
    symbolLamp(200, 110, '#fde68a') + symbolCell(200, 190) + sign(170, 180, '+') + sign(230, 180, '−') +
    node(130, 110) + node(270, 110) + label(200, 236, 'Song song', 'In parallel', '#065f46'),
    266
  );

  /* 2b. Voltmeter: beside the lamp it lets almost nothing through; inside the loop the lamp goes dark */
  var picStrongHold = card(
    '<rect x="14" y="14" width="180" height="196" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    wire('M95,176 H34 V110 H86 M122,110 H174 V176 H113') + wire('M54,110 V50 H85 M123,50 H154 V110', 'branch') + symbolMeter(104, 50, 'V', '#047857') +
    symbolLamp(104, 110, '#facc15') + symbolCell(104, 176) + label(104, 238, 'Đèn sáng', 'Lamp on', '#065f46') +
    '<rect x="206" y="14" width="180" height="196" rx="12" fill="#fff" stroke="#b91c1c" stroke-width="2"/>' +
    wire('M287,176 H226 V80 H241 M279,80 H312 M348,80 H366 V176 H305') + symbolMeter(260, 80, 'V', '#047857') +
    symbolLamp(330, 80, '#e2e8f0') + symbolCell(296, 176) + label(296, 238, 'Đèn tắt', 'Lamp off', '#b91c1c'),
    268
  );

  /* 2c. Ammeter straight across a cell: short circuit, crossed out */
  var picShort = card(
    '<rect x="150" y="136" width="96" height="44" rx="6" fill="#fdba74" stroke="#9a3412" stroke-width="3"/><rect x="246" y="148" width="10" height="20" fill="#9a3412"/>' +
    sign(226, 166, '+') + sign(172, 166, '−') +
    '<path class="hot" d="M150,158 H80 V62 H181 M219,62 H320 V158 H256" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' + symbolMeter(200, 62, 'A', '#1d4ed8') +
    '<path class="heat" d="M56,84 q-8,8 0,16 q8,8 0,16 M344,84 q-8,8 0,16 q8,8 0,16 M120,24 q-8,8 0,16 M280,24 q-8,8 0,16" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>' +
    '<path class="no" d="M182,92 L218,128 M218,92 L182,128" fill="none" stroke="#b91c1c" stroke-width="7" stroke-linecap="round"/>' +
    label(200, 220, 'Đoản mạch: cấm nối', 'Short circuit: never do this', '#b91c1c'),
    250
  );

  /* 2d. Current in at +, out at − */
  var picTerminals = card(
    '<rect x="120" y="22" width="160" height="150" rx="14" fill="#fff" stroke="#1d4ed8" stroke-width="3"/>' +
    '<path d="M148,96 Q200,30 252,96" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M200,104 L226,66" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>' + label(168, 118, 'A', 'A', '#1d4ed8') +
    wire('M20,146 H146') + wire('M254,146 H380') + '<circle class="post" cx="152" cy="146" r="8" fill="#dc2626"/><circle class="post" cx="248" cy="146" r="8" fill="#0f172a"/>' +
    sign(180, 154, '+') + sign(220, 154, '−') + flow('M64,138 L78,146 L64,154 M320,138 L334,146 L320,154') +
    label(66, 208, 'Đi vào', 'In', '#1d4ed8') + label(334, 208, 'Đi ra', 'Out', '#1d4ed8'),
    240
  );

  /* 2e. Multimeter: one knob, V or A, and the ranges */
  function mark(deg) { var c = root.KL.svg.onCircle(200, 158, 44, deg), e = root.KL.svg.onCircle(200, 158, 52, deg); return '<path d="M' + c.x + ',' + c.y + ' L' + e.x + ',' + e.y + '" stroke="#fff" stroke-width="3" fill="none"/>'; }
  var knob = root.KL.svg.onCircle(200, 158, 30, -45);
  var picMulti = card(
    '<rect x="100" y="14" width="200" height="226" rx="18" fill="#334155"/><rect x="124" y="30" width="152" height="50" rx="8" fill="#d9f99d" stroke="#0f172a" stroke-width="2"/>' +
    label(200, 64, '12 V', '12 V', '#14532d', 26) +
    '<circle cx="200" cy="158" r="38" fill="#0f172a"/><path class="knob" d="M200,158 L' + knob.x + ',' + knob.y + '" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>' + [-45, 45].map(mark).join('') +
    label(136, 128, 'V', 'V', '#fff', 26) + label(264, 128, 'A', 'A', '#fff', 26) +
    '<path d="M170,226 Q170,262 60,250 L40,190" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><path d="M230,226 Q230,262 340,250 L360,190" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M40,190 L30,150" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/><path d="M360,190 L370,150" fill="none" stroke="#dc2626" stroke-width="11" stroke-linecap="round"/>' +
    '<circle cx="170" cy="222" r="7" fill="#0f172a" stroke="#fff" stroke-width="2"/><circle cx="230" cy="222" r="7" fill="#dc2626" stroke="#fff" stroke-width="2"/>',
    272
  );

  /* 3. Key point 3: the same current everywhere in an unbranched loop */
  var picSameCurrent = card(
    wire('M44,96 V40 H182 M218,40 H356 V176 H44 V114') + wire('M28,96 H60', 'cell') + minusPlate('M35,114 H53') + sign(76, 98, '+') + sign(76, 132, '−') +
    symbolLamp(200, 40, '#fde68a') +
    '<path class="flow" d="M108,33 L120,40 L108,47 M280,33 L292,40 L280,47 M206,169 L194,176 L206,183" fill="none" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    label(126, 76, '0,3 A', '0.3 A', '#1e3a8a') + label(286, 76, '0,3 A', '0.3 A', '#1e3a8a') + label(200, 130, '0,3 A', '0.3 A', '#1e3a8a') +
    label(200, 212, 'I như nhau ở mọi điểm', 'Same current I everywhere'),
    246
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="14" y="14" width="162" height="196" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    label(95, 42, 'Cường độ', 'Current', '#1e3a8a') + label(95, 96, 'I (A, mA)', 'I (A, mA)', '#1d4ed8') +
    label(95, 132, 'Ampe kế', 'Ammeter', '#1e3a8a') + label(95, 180, 'nối tiếp', 'in series', '#1e3a8a') +
    '<rect x="188" y="14" width="198" height="196" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    label(287, 42, 'Hiệu điện thế', 'Voltage', '#065f46') + label(287, 96, 'U (V, mV, kV)', 'U (V, mV, kV)', '#047857') +
    label(287, 132, 'Vôn kế', 'Voltmeter', '#065f46') + label(287, 180, 'song song', 'in parallel', '#065f46') +
    '<rect x="60" y="222" width="280" height="152" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    label(200, 248, '1 A = 1 000 mA', '1 A = 1,000 mA') + label(200, 295, '1 V = 1 000 mV', '1 V = 1,000 mV') + label(200, 342, '1 kV = 1 000 V', '1 kV = 1,000 V'),
    388
  );

  /* 5. Check: M - lamp 1 - N - lamp 2 - P in one closed loop */
  var picTwoLamps = card(
    wire('M191,190 H60 V80 H102 M138,80 H262 M298,80 H340 V190 H209') + symbolLamp(120, 80, '#fde68a') + symbolLamp(280, 80, '#fde68a') + symbolCell(200, 190) +
    node(60, 80) + node(200, 80) + node(340, 80) + label(60, 58, 'M', 'M', '#c2410c', 24) + label(200, 58, 'N', 'N', '#c2410c', 24) + label(340, 58, 'P', 'P', '#c2410c', 24) +
    label(120, 126, 'Đ1', 'L1') + label(280, 126, 'Đ2', 'L2') + sign(166, 178, '+') + sign(236, 178, '−'),
    224
  );

  /* 6. Practice 1: the gap for the ammeter is between the lamp and the negative pole, switch open */
  var picGap = card(
    wire('M191,190 H60 V64 H91 M129,64 H222 M258,64 H340 V96 M340,150 V190 H209') + hole(340, 96) + hole(340, 150) + symbolSwitch(110, 64, false) + symbolLamp(240, 64) + symbolCell(200, 190) +
    '<circle cx="280" cy="123" r="21" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>' + label(280, 131, 'A', 'A', '#0f172a', 24) + label(318, 131, '?', '?', '#c2410c', 26) +
    sign(166, 178, '+') + sign(236, 178, '−'),
    224
  );

  root.KL.registerLesson({
    id: 'p8-meters',
    version: 3,
    minutes: 25,
    summary: {
      vi: 'Vì sao dùng ampe kế phải mắc nối tiếp, còn vôn kế lại mắc song song, và số ghi trên pin nói lên điều gì?',
      en: 'Why must an ammeter go in series while a voltmeter goes in parallel, and what does the voltage on a battery tell us?'
    },
    terms: [
      { vi: 'cường độ dòng điện', en: 'electric current' },
      { vi: 'ampe kế', en: 'ammeter' },
      { vi: 'hiệu điện thế', en: 'voltage' },
      { vi: 'vôn kế', en: 'voltmeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực hành đo cường độ dòng điện và hiệu điện thế', en: 'Measuring current and voltage in the lab' }, url: 'https://www.youtube.com/watch?v=3mBVqlW8OSo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cường độ dòng điện và hiệu điện thế', en: 'Current and voltage' }, url: 'https://www.youtube.com/watch?v=FPQfb1D2cSY' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Cách mắc ampe kế và vôn kế', en: 'How to connect ammeters and voltmeters' }, url: 'https://www.youtube.com/watch?v=fj6WAOMfp7U' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách mắc ampe kế nối tiếp và vôn kế song song', en: 'How to connect an ammeter in series and voltmeter in parallel' },
        url: 'https://www.youtube.com/results?search_query=how+to+connect+ammeter+in+series+and+voltmeter+in+parallel'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giải thích cường độ dòng điện A và hiệu điện thế V', en: 'Electric current amps and voltage volts explained' },
        url: 'https://www.youtube.com/results?search_query=electric+current+amps+voltage+volts+explained+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Một bóng đèn nhỏ ghi 4,5 V. Nối với một pin 1,5 V, đèn chỉ sáng mờ. Nối với bộ ba pin 4,5 V, đèn sáng rõ.',
          en: 'A small lamp is marked 4.5 V. On one 1.5 V cell it glows dimly. On a 4.5 V pack of three cells it shines brightly.'
        },
        prompt: {
          vi: 'Vẫn là bóng đèn ấy. Vì sao lắp bộ ba pin vào thì đèn sáng hơn?',
          en: 'It is still the same lamp. Why does it shine brighter with the pack of three cells?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cùng một bóng đèn: sáng mờ với một pin 1,5 V, sáng rõ với ba pin 4,5 V.',
            en: 'The same lamp: dim on one 1.5 V cell, bright on three cells giving 4.5 V.'
          }
        },
        options: [
          { text: { vi: 'Bộ ba pin đẩy dòng điện qua đèn mạnh hơn', en: 'The three cells push a stronger current through it' } },
          { text: { vi: 'Dòng điện vẫn thế, chỉ là pin lâu hết hơn', en: 'The current is the same, the cells just last longer' } },
          { text: { vi: 'Ba pin thay phiên nhau nên pin nào cũng khoẻ', en: 'The three cells take turns, so each one stays fresh' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Số vôn (V) ghi trên pin là **hiệu điện thế**, còn gọi là điện áp. Nó cho biết nguồn có khả năng sinh ra dòng điện mạnh tới đâu. Cùng một bóng đèn, nguồn 4,5 V tạo ra dòng điện lớn hơn nguồn 1,5 V nên đèn sáng hơn.',
          en: 'The volts (V) on a cell tell its **voltage**: how strong a current the source can drive. Through the same lamp, 4.5 V drives a larger current than 1.5 V, so the lamp is brighter.'
        }
      },
      explore: {
        intro: {
          vi: 'Có hai trò, mỗi trò 6 câu. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì con đoán đúng một câu mới rồi quay lại. Đúng đủ 4 câu trong một trò thì nhiệm vụ của trò đó mới được tính.',
          en: 'There are two games with 6 questions each. Only your first guess counts. If you miss, get a new question right, then come back. The tasks of a game count once you have 4 right in that game.'
        },
        widget: 'p8-meters/meter-lab',
        tasks: [
          { id: 't-ammeter-series', text: { vi: 'Trò 1: đoán đúng 2 câu đặt ampe kế (Ampe 1, 2, 3).', en: 'Game 1: guess 2 ammeter questions right (Amps 1, 2, 3).' }, auto: true },
          { id: 't-voltmeter-parallel', text: { vi: 'Trò 1: đoán đúng 2 câu đặt vôn kế (Vôn 1, 2, 3).', en: 'Game 1: guess 2 voltmeter questions right (Volts 1, 2, 3).' }, auto: true },
          { id: 't-voltage-6', text: { vi: 'Trò 2: đoán đúng 2 câu về kim đồng hồ (Số chỉ 1, 2, 3).', en: 'Game 2: guess 2 needle questions right (Reading 1, 2, 3).' }, auto: true },
          { id: 't-wrong-place', text: { vi: 'Trò 2: đoán đúng 2 câu mắc nhầm (Nhầm 1, 2, 3). Chỉ xem trong mô phỏng, không thử thật.', en: 'Game 2: guess 2 wrong setups right (Mix-up 1, 2, 3). Simulator only, never for real.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ampe kế chỉ đo dòng điện chạy qua nó: cường độ I, đơn vị ampe (A). Vì vậy phải mắc **nối tiếp** với đèn.', en: 'An ammeter only measures the current passing through it: I, in amperes (A). So it must stand **in series** with the lamp.' },
                alt: { vi: 'Một vòng mạch: dòng điện từ cực dương của pin qua ampe kế, qua đèn rồi về cực âm.', en: 'One loop: the current leaves the plus pole of the cell, passes the ammeter, then the lamp, and returns to the minus pole.' },
                svg: picAmmeter
              },
              {
                text: { vi: 'Vôn kế so hai điểm: hiệu điện thế U, đơn vị vôn (V). Nối hai chốt vào hai đầu đèn là mắc **song song**.', en: 'A voltmeter compares two points: the voltage U, in volts (V). Joining its terminals to both ends of the lamp is **in parallel**.' },
                alt: { vi: 'Vôn kế nằm trên một nhánh riêng, hai chốt nối vào hai đầu đèn.', en: 'The voltmeter is on its own branch, its terminals joined to the two ends of the lamp.' },
                svg: picVoltmeter
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Đèn “dùng hết” dòng điện.** Không. Trong mạch không rẽ nhánh, dòng điện trước và sau đèn bằng nhau. Đèn chỉ lấy năng lượng của nó.',
              en: '**The lamp “uses up” current.** No. In a loop with no branches, the current before and after the lamp is equal. The lamp only takes energy from it.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8me-chk1',
              figure: {
                svg: picTwoLamps,
                alt: {
                  vi: 'Mạch kín: từ cực dương của nguồn tới điểm M, đèn Đ1, điểm N, đèn Đ2, điểm P rồi về cực âm.',
                  en: 'A closed loop: from the positive pole of the source to point M, lamp L1, point N, lamp L2, point P and back to the negative pole.'
                }
              },
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Hai đèn Đ1, Đ2 mắc nối tiếp như hình. Muốn đo hiệu điện thế giữa hai đầu riêng đèn Đ1, con nối hai chốt vôn kế vào hai điểm nào?', en: 'Lamps L1 and L2 are in series as shown. To measure the voltage across lamp L1 alone, which two points do you connect the voltmeter to?' },
              explain: { vi: 'Vôn kế mắc song song với đúng vật cần đo: hai chốt nối vào hai đầu đèn Đ1. Chốt (+) nối vào M, phía cực dương của nguồn.', en: 'A voltmeter goes in parallel with exactly the part you measure: its terminals join the two ends of L1. The (+) terminal goes to M, on the side of the source’s positive pole.' },
              options: [
                {
                  text: { vi: 'Hai điểm M và N', en: 'Points M and N' },
                  feedback: { vi: 'M và N là hai đầu của đèn Đ1. Vôn kế khi đó mắc song song với riêng đèn Đ1.', en: 'M and N are the two ends of lamp L1. The voltmeter is then in parallel with L1 only.' },
                  correct: true
                },
                {
                  text: { vi: 'Hai điểm N và P', en: 'Points N and P' },
                  feedback: { vi: 'N và P là hai đầu của đèn Đ2, nên vôn kế đo cho đèn Đ2.', en: 'N and P are the two ends of lamp L2, so the voltmeter would measure L2.' }
                },
                {
                  text: { vi: 'Hai điểm M và P', en: 'Points M and P' },
                  feedback: { vi: 'M và P nằm hai bên cả hai đèn, nên vôn kế đo chung cho cả hai.', en: 'M and P lie on either side of both lamps, so the voltmeter would measure them together.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Vôn kế cản dòng điện rất mạnh. Mắc song song, nó gần như không lấy bớt gì. Chen vào vòng mạch thì đèn tắt.', en: 'A voltmeter holds back current strongly. In parallel, it takes almost none. Put into the loop, it makes the lamp go dark.' },
                alt: { vi: 'Hai mạch: vôn kế mắc song song thì đèn sáng, vôn kế chen vào vòng mạch thì đèn tắt.', en: 'Two circuits: with the voltmeter in parallel the lamp is on; with the voltmeter inside the loop the lamp is off.' },
                svg: picStrongHold
              },
              {
                text: { vi: 'Ampe kế thì gần như không cản. Nối thẳng hai cực pin là **đoản mạch**: dòng điện vọt lên, dây nóng, đồng hồ hỏng.', en: 'An ammeter hardly holds back current. Straight across a cell it makes a **short circuit**: huge current, hot wires, a broken meter.' },
                alt: { vi: 'Ampe kế nối thẳng vào hai cực pin, dây nóng đỏ, có dấu gạch chéo cấm.', en: 'An ammeter wired straight to both poles of a cell, wires glowing hot, with a cross that forbids it.' },
                svg: picShort
              },
              {
                text: { vi: 'Dòng điện phải đi vào chốt (+) và ra ở chốt (−) của ampe kế. Nối ngược thì kim quay lùi.', en: 'Current must enter an ammeter at (+) and leave at (−). Joined the other way round, the needle turns backwards.' },
                alt: { vi: 'Mặt ampe kế có hai chốt: dòng điện đi vào chốt cộng màu đỏ, đi ra ở chốt trừ màu đen.', en: 'An ammeter with two terminals: current enters the red plus terminal and leaves the black minus terminal.' },
                svg: picTerminals
              },
              {
                text: { vi: 'Đồng hồ vạn năng gộp vôn kế và ampe kế. Thợ điện chọn loại đo và giới hạn đo lớn hơn số cần đo.', en: 'A multimeter is a voltmeter and an ammeter in one. An electrician sets what to measure, then a range larger than the value expected.' },
                alt: { vi: 'Đồng hồ vạn năng có màn hình ghi 12 V, núm vặn đang chỉ chữ V, hai đầu đo màu đen và đỏ.', en: 'A multimeter showing 12 V, its knob on V, with a black and a red probe.' },
                svg: picMulti
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Mặt đồng hồ có hai điều cần xem: **giới hạn đo** là số lớn nhất, **độ chia nhỏ nhất** là khoảng giữa hai vạch liền nhau.',
              en: 'Check two things on the dial: the **range** is the largest value, the **smallest division** is the step between neighbouring marks.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn điện:** Con chỉ thử với pin, nguồn dưới 40 V; quá mức đó, dòng qua người dễ trên 70 mA. Tay ướt càng nguy. Không đo ổ cắm 220 V.',
              en: '**Electrical safety:** Only test with batteries, under 40 V. Above that, more than 70 mA can pass through the body. Wet hands make shocks more likely. Never measure a 220 V outlet.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Bảng tóm tắt cường độ dòng điện I (đơn vị A, mA, ampe kế mắc nối tiếp) và hiệu điện thế U (đơn vị V, mV, kV, vôn kế mắc song song).',
            en: 'Summary card comparing current I (A, mA, ammeter in series) and voltage U (V, mV, kV, voltmeter in parallel).'
          }
        },
        keyPoints: [
          { text: { vi: 'Ampe kế mắc nối tiếp đo cường độ I (đơn vị A, mA).', en: 'Ammeter in series measures current I (in A or mA).' }, svg: picAmmeter, alt: { vi: 'Ampe kế và đèn nằm trên cùng một vòng mạch.', en: 'An ammeter and a lamp in one loop.' } },
          { text: { vi: 'Vôn kế mắc song song đo hiệu điện thế U (V, mV, kV).', en: 'Voltmeter in parallel measures voltage U (V, mV, kV).' }, svg: picVoltmeter, alt: { vi: 'Vôn kế nối vào hai đầu đèn.', en: 'A voltmeter joined to both ends of a lamp.' } },
          { text: { vi: 'Mạch nối tiếp có dòng điện trước và sau đèn bằng nhau.', en: 'In a series loop, current before and after the bulb is equal.' }, svg: picSameCurrent, alt: { vi: 'Mạch nối tiếp có dòng 0,3 A như nhau quanh vòng dây.', en: 'Series loop with uniform 0.3 A current around the wire.' } }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Dùng đúng kí hiệu sơ đồ mạch điện và quy ước chiều dòng điện từ bài Mạch điện để xác định chốt (+) và (−) của ampe kế, vôn kế.',
              en: 'Use circuit symbols and current direction from Electric Circuits to match (+) and (−) terminals on every meter.'
            }
          },
          {
            lesson: 'p8-current-effects',
            note: {
              vi: 'Với cùng một bóng đèn, hiệu điện thế nguồn càng lớn thì dòng điện càng lớn, tác dụng phát sáng và tác dụng nhiệt càng rõ.',
              en: 'For the same lamp, a higher source voltage drives a larger current, so its light and thermal effects are stronger.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8me-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Mạch điện: ampe kế sẽ lắp vào chỗ hở giữa bóng đèn và cực âm của pin. Chốt (+) của ampe kế nối về phía nào?', en: 'Connecting to Electric Circuits: an ammeter will fill the gap between the lamp and the cell’s negative pole. Which way should its (+) terminal face?' },
            figure: {
              svg: picGap,
              alt: {
                vi: 'Mạch có pin, công tắc đang mở và bóng đèn. Giữa bóng đèn và cực âm của pin còn một chỗ hở chờ lắp ampe kế.',
                en: 'A circuit with a cell, an open switch and a lamp. Between the lamp and the negative pole there is a gap waiting for an ammeter.'
              }
            },
            explain: { vi: 'Lần theo dòng điện quy ước: cực dương, bóng đèn, chốt (+), chốt (−), cực âm. Lắp xong, thầy cô kiểm tra rồi mới đóng công tắc.', en: 'Trace the conventional current: positive pole, lamp, (+) terminal, (−) terminal, negative pole. After wiring, a teacher checks it before the switch is closed.' },
            options: [
                {
                  text: { vi: 'Về phía đầu bóng đèn', en: 'Toward the lamp side' },
                  feedback: { vi: 'Dòng điện từ cực dương qua đèn rồi tới ampe kế, nên phải đi vào chốt (+) ở phía đèn.', en: 'Current goes from the positive pole through the lamp to the ammeter, so it must enter the (+) terminal on the lamp side.' },
                  correct: true
                },
                {
                  text: { vi: 'Về phía cực âm pin', en: 'Toward the negative pole' },
                  feedback: { vi: 'Nối như vậy dòng điện đi vào chốt (−), kim quay ngược và có thể hỏng.', en: 'Then current would enter the (−) terminal; the needle turns backwards and may be damaged.' }
                },
                {
                  text: { vi: 'Về phía nào cũng được', en: 'Either way is fine' },
                  feedback: { vi: 'Ampe kế kim phải đúng chiều: dòng điện vào chốt (+), ra chốt (−).', en: 'A needle ammeter needs the right direction: current in at (+), out at (−).' }
                }
              ]
          },
          {
            id: 'p8me-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Dòng điện qua một bóng đèn pin có cường độ I = 0,25 A. Đổi sang miliampe (mA) được bao nhiêu?',
              en: 'The current through a flashlight bulb is I = 0.25 A. How much is that in milliamperes (mA)?'
            },
            explain: {
              vi: 'Vì 1 A = 1 000 mA nên 0,25 A = 0,25 × 1 000 mA = 250 mA.',
              en: 'Since 1 A = 1,000 mA, 0.25 A = 0.25 × 1,000 mA = 250 mA.'
            },
            options: [
              {
                text: { vi: '250 mA', en: '250 mA' },
                feedback: { vi: 'Nhân 0,25 với 1 000 ta được 250 mA.', en: 'Multiplying 0.25 by 1,000 gives 250 mA.' },
                correct: true
              },
              {
                text: { vi: '25 mA', en: '25 mA' },
                feedback: { vi: '1 A bằng 1 000 mA chứ không phải 100 mA.', en: '1 A equals 1,000 mA, not 100 mA.' }
              },
              {
                text: { vi: '2 500 mA', en: '2,500 mA' },
                feedback: { vi: '2 500 mA bằng 2,5 A, lớn gấp 10 lần 0,25 A.', en: '2,500 mA equals 2.5 A, ten times larger than 0.25 A.' }
              }
            ]
          },
          {
            id: 'p8me-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Muốn biết pin 9 V còn tốt không, Bình định nối thẳng ampe kế vào hai cực pin. Thầy giáo ngăn lại ngay. Bình cần sửa thế nào?', en: 'To check whether a 9 V battery is still good, Binh is about to wire an ammeter straight across it. The teacher stops him at once. What should he change?' },
            explain: { vi: 'Không bao giờ nối ampe kế thẳng vào hai cực nguồn điện: dòng điện quá lớn làm nóng dây, hỏng ampe kế và pin. Kiểm tra pin thì dùng vôn kế, có thầy cô bên cạnh.', en: 'Never wire an ammeter straight across a source: the huge current heats the wires and damages the meter and the battery. To check a battery use a voltmeter, with a teacher present.' },
            options: [
                {
                  text: { vi: 'Dùng vôn kế thay cho ampe kế', en: 'Use a voltmeter instead' },
                  feedback: { vi: 'Vôn kế đo hiệu điện thế giữa hai cực pin và được phép mắc thẳng vào hai cực.', en: 'A voltmeter measures the voltage between the two poles and may be connected across them.' },
                  correct: true
                },
                {
                  text: { vi: 'Dùng ampe kế có giới hạn đo lớn hơn', en: 'Use an ammeter with a larger range' },
                  feedback: { vi: 'Ampe kế nào nối thẳng vào hai cực pin cũng gây đoản mạch, dù giới hạn đo lớn.', en: 'Any ammeter wired straight across a battery makes a short circuit, however large its range.' }
                },
                {
                  text: { vi: 'Đổi chỗ hai chốt của ampe kế', en: 'Swap the two ammeter terminals' },
                  feedback: { vi: 'Đổi chỗ hai chốt vẫn là nối thẳng ampe kế vào pin, vẫn gây đoản mạch.', en: 'Swapping terminals still leaves the ammeter straight across the battery, still a short circuit.' }
                }
              ]
          },
          {
            id: 'p8me-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Hai đèn khác loại mắc nối tiếp, Đ1 sáng hơn Đ2. Ampe kế đặt cạnh Đ1 chỉ 0,4 A. Dời ampe kế sang cạnh Đ2 thì số chỉ thế nào?', en: 'Two different lamps are in series, and L1 is brighter than L2. An ammeter next to L1 reads 0.4 A. What does it read when moved next to L2?' },
            explain: { vi: 'Trong mạch nối tiếp, cường độ dòng điện như nhau ở mọi chỗ. Độ sáng còn tuỳ loại đèn, nên không suy ra cường độ dòng điện chỉ từ độ sáng.', en: 'In a series circuit the current is the same everywhere. Brightness also depends on the type of lamp, so you cannot judge current from brightness alone.' },
            options: [
                {
                  text: { vi: 'Vẫn chỉ 0,4 A', en: 'Still 0.4 A' },
                  feedback: { vi: 'Hai đèn nằm trên cùng một vòng không rẽ nhánh nên dòng điện qua hai đèn như nhau.', en: 'Both lamps are on one loop with no branches, so the same current passes through both.' },
                  correct: true
                },
                {
                  text: { vi: 'Nhỏ hơn 0,4 A', en: 'Below 0.4 A' },
                  feedback: { vi: 'Đ2 sáng yếu hơn vì khác loại đèn, không phải vì dòng điện qua nó nhỏ hơn.', en: 'L2 is dimmer because it is a different type of lamp, not because less current passes through it.' }
                },
                {
                  text: { vi: 'Lớn hơn 0,4 A', en: 'Above 0.4 A' },
                  feedback: { vi: 'Không có nhánh nào đưa thêm dòng điện vào chỗ Đ2.', en: 'No branch brings extra current to L2.' }
                }
              ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Đọc số ghi điện áp và dòng điện trên pin, bộ sạc và thiết bị quen thuộc quanh con.',
          en: 'Interpret voltage and current ratings on batteries, chargers, and everyday devices.'
        },
        questions: [
          {
            id: 'p8me-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trên củ sạc điện thoại ghi "Output: 5 V – 2 A". Hai con số này cho biết điều gì?',
              en: 'A phone charger label reads "Output: 5 V – 2 A." What do these two numbers indicate?'
            },
            explain: { vi: '5 V là hiệu điện thế ở đầu ra, 2 A (2 000 mA) là cường độ dòng điện lớn nhất củ sạc cấp được. Phía ổ cắm là 220 V: củ sạc và ổ cắm để người lớn xử lí.', en: '5 V is the output voltage; 2 A (2,000 mA) is the largest current it can supply. The wall side is 220 V, so adults handle the charger and the outlet.' },
            options: [
                {
                  text: { vi: 'Hiệu điện thế 5 V, dòng điện tối đa 2 A', en: 'Voltage 5 V, current up to 2 A' },
                  feedback: { vi: 'V là đơn vị hiệu điện thế, A là đơn vị cường độ dòng điện. 2 A là mức lớn nhất củ sạc cấp được.', en: 'V is the unit of voltage and A the unit of current. 2 A is the most the charger can supply.' },
                  correct: true
                },
                {
                  text: { vi: 'Hiệu điện thế 5 V, dòng điện luôn đúng 2 A', en: 'Voltage 5 V, current always 2 A' },
                  feedback: { vi: 'Khi pin gần đầy, điện thoại thường nhận dòng điện nhỏ hơn. Vậy chữ “luôn” có còn hợp không?', en: 'A nearly full phone usually draws less current. So does the word “always” still fit?' }
                },
                {
                  text: { vi: 'Dòng điện 5 V, hiệu điện thế tối đa 2 A', en: 'Current 5 V, voltage up to 2 A' },
                  feedback: { vi: 'Con xem lại hai chữ V và A. Chữ nào là đơn vị ghi trên mặt ampe kế?', en: 'Look again at the letters V and A. Which one is the unit on an ammeter?' }
                }
              ]
          },
          {
            id: 'p8me-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Giả sử đèn xe đạp ghi "3,8 V – 0,3 A". Muốn đo dòng điện qua đèn khi sáng bình thường, chọn ampe kế nào?', en: 'Suppose a bicycle lamp is marked "3.8 V – 0.3 A". Which ammeter suits measuring the current when the lamp shines normally?' },
            explain: { vi: 'Chọn giới hạn đo lớn hơn giá trị cần đo, rồi chọn độ chia đủ nhỏ. Đổi trước: 0,3 A = 300 mA.', en: 'Choose a range larger than the value, then a division small enough. Convert first: 0.3 A = 300 mA.' },
            options: [
                {
                  text: { vi: 'Giới hạn đo 500 mA, độ chia nhỏ nhất 10 mA', en: 'Range 500 mA, smallest division 10 mA' },
                  feedback: { vi: '0,3 A = 300 mA, nhỏ hơn 500 mA, và vạch chia 10 mA đủ nhỏ để đọc.', en: '0.3 A = 300 mA, below 500 mA, and 10 mA divisions are fine enough to read it.' },
                  correct: true
                },
                {
                  text: { vi: 'Giới hạn đo 200 mA, độ chia nhỏ nhất 5 mA', en: 'Range 200 mA, smallest division 5 mA' },
                  feedback: { vi: 'Vạch chia nhỏ hơn, nhưng 300 mA vượt giới hạn đo 200 mA nên có thể hỏng ampe kế.', en: 'The divisions are finer, but 300 mA is over the 200 mA range and may damage the meter.' }
                },
                {
                  text: { vi: 'Giới hạn đo 10 A, độ chia nhỏ nhất 0,5 A', en: 'Range 10 A, smallest division 0.5 A' },
                  feedback: { vi: 'Không quá giới hạn đo, nhưng 0,3 A còn nhỏ hơn một độ chia nên không đọc được chính xác.', en: 'It is within range, but 0.3 A is less than one division, so it cannot be read accurately.' }
                }
              ]
          },
          {
            id: 'p8me-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao thực hành trên lớp chỉ dùng pin 1,5 V – 4,5 V mà tuyệt đối không dùng ổ cắm điện gia đình 220 V? Con nêu cả mức điện áp giới hạn khi làm thí nghiệm.',
              en: 'Why do school labs use only 1.5 V – 4.5 V batteries and never 220 V wall outlets? Include the voltage limit for school experiments.'
            },
            explain: {
              vi: 'Nguồn dùng để thực hành phải dưới 40 V; tiếp xúc điện áp trên 40 V có thể gây dòng quá 70 mA qua cơ thể, còn lưới điện 220 V dễ gây điện giật chết người. Dưới 40 V không có nghĩa là chạm vào luôn an toàn: dòng khoảng 30 mA đã có thể làm ngừng thở, và da ướt cho dòng qua dễ hơn. Mọi việc với điện lưới 220 V phải do người lớn xử lí.',
              en: 'Lab sources must stay below 40 V; contact above 40 V can send over 70 mA through the body, making 220 V mains extremely lethal. Below 40 V does not mean always safe to touch: about 30 mA can already stop breathing, and wet skin lets current through more easily. Adults must handle anything involving 220 V mains.'
            },
            model: {
              vi: 'Nguồn thực hành phải dưới 40 V (như pin 1,5 V – 4,5 V) để bớt nguy hiểm. Nếu chạm vào nguồn trên 40 V có thể xuất hiện dòng điện quá 70 mA chạy qua cơ thể gây nguy hiểm; mạng điện gia đình 220 V lớn gấp hơn 5 lần ngưỡng này nên tuyệt đối không thử hay chạm vào ổ cắm.',
              en: 'Lab sources must stay below 40 V (like 1.5 V – 4.5 V batteries) to reduce the danger. Touching voltages above 40 V can drive more than 70 mA through the body; 220 V household mains exceed that limit more than fivefold and must never be touched or used for experiments.'
            },
            points: [
              { vi: 'Nêu đúng mức giới hạn khi thực hành: dưới 40 V (trên mức đó dòng có thể quá 70 mA)', en: 'States the lab limit of below 40 V (above it, current can exceed 70 mA)' },
              { vi: 'Giải thích điện gia đình 220 V cao hơn nhiều nên tuyệt đối không thử hay chạm vào', en: 'Explains 220 V mains far exceed safe limits and must never be touched or tested' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8me-r1',
            front: { vi: 'Đơn vị của cường độ dòng điện là gì? Đổi 1 A sang mA.', en: 'What is the unit of electric current? Convert 1 A to mA.' },
            back: { vi: 'Đơn vị là ampe (A) hoặc miliampe (mA); 1 A = 1 000 mA.', en: 'Ampere (A) or milliampere (mA); 1 A = 1,000 mA.' }
          },
          {
            id: 'p8me-r2',
            front: { vi: 'Đơn vị của hiệu điện thế là gì? Đổi 1 kV sang V và 1 mV sang V.', en: 'What is the unit of voltage? Convert 1 kV and 1 mV to V.' },
            back: { vi: 'Đơn vị là vôn (V); 1 kV = 1 000 V; 1 mV = 0,001 V.', en: 'Volt (V); 1 kV = 1,000 V; 1 mV = 0.001 V.' }
          },
          {
            id: 'p8me-r3',
            front: { vi: 'Phân biệt cách mắc ampe kế và vôn kế trong mạch điện.', en: 'Compare how to connect an ammeter versus a voltmeter.' },
            back: { vi: 'Ampe kế mắc nối tiếp; vôn kế mắc song song. Cả hai đều nối chốt (+) về phía cực (+) nguồn.', en: 'Ammeter in series; voltmeter in parallel. Both connect (+) toward the source’s (+) pole.' }
          },
          {
            id: 'p8me-r4',
            front: { vi: 'Vì sao không được mắc trực tiếp ampe kế vào hai cực pin?', en: 'Why must an ammeter never be wired directly across a battery?' },
            back: { vi: 'Sẽ gây đoản mạch, dòng điện tăng vọt làm hỏng ampe kế và nóng pin.', en: 'It causes a short circuit with huge current that damages the meter and overheats the battery.' }
          },
          {
            id: 'p8me-r5',
            front: { vi: 'Trong mạch nối tiếp gồm pin và đèn, cường độ dòng điện trước và sau đèn thế nào?', en: 'In a series loop with a battery and bulb, how do currents before and after the bulb compare?' },
            back: { vi: 'Bằng nhau: bóng đèn không làm giảm cường độ dòng điện.', en: 'They are equal: the bulb does not use up electric current.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

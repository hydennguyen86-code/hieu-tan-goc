/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 24–25 (Cường độ dòng điện và hiệu điện thế). Tự soạn 100%. */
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

  /* 2. Why chain 1: ammeter in series, voltmeter in parallel with the lamp */
  var picMeters = card(
    '<rect x="14" y="14" width="180" height="196" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    wire('M95,170 H34 V84 H51 M89,84 H126 M162,84 H176 V170 H113') + symbolMeter(70, 84, 'A', '#1d4ed8') + sign(42, 72, '+') + sign(101, 72, '−') +
    symbolLamp(144, 84, '#fde68a') + symbolCell(104, 170) + sign(78, 160, '+') + sign(130, 160, '−') +
    label(104, 238, 'Nối tiếp', 'In series', '#1e3a8a') +
    '<rect x="206" y="14" width="180" height="196" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    wire('M287,170 H226 V104 H278 M314,104 H366 V170 H305') + wire('M246,104 V44 H277 M315,44 H346 V104', 'branch') + symbolMeter(296, 44, 'V', '#047857') + sign(263, 36, '+') + sign(329, 36, '−') +
    symbolLamp(296, 104, '#fde68a') + symbolCell(296, 170) + sign(270, 160, '+') + sign(322, 160, '−') +
    label(296, 238, 'Song song', 'In parallel', '#065f46'),
    272
  );

  /* 3. Why chain 2: the same current everywhere in an unbranched loop */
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
    '<rect x="14" y="14" width="180" height="244" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
    label(104, 44, 'Cường độ', 'Current', '#1e3a8a') + label(104, 102, 'I (A, mA)', 'I (A, mA)', '#1d4ed8') + label(104, 138, '1 A = 1 000 mA', '1 A = 1 000 mA') +
    label(104, 174, 'Ampe kế', 'Ammeter', '#1e3a8a') + label(104, 224, 'nối tiếp', 'in series', '#1e3a8a') +
    '<rect x="206" y="14" width="180" height="244" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    label(296, 44, 'Hiệu điện thế', 'Voltage', '#065f46') + label(296, 102, 'U (V, mV, kV)', 'U (V, mV, kV)', '#047857') + label(296, 138, '1 kV = 1 000 V', '1 kV = 1 000 V') +
    label(296, 174, 'Vôn kế', 'Voltmeter', '#065f46') + label(296, 224, 'song song', 'in parallel', '#065f46'),
    272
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
    version: 2,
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
          vi: 'Một bóng đèn nhỏ ghi 4,5 V. Nối với một pin 1,5 V, đèn chỉ sáng mờ. Nối với bộ ba pin 4,5 V, đèn sáng rõ.',
          en: 'A small lamp is marked 4.5 V. On one 1.5 V cell it glows dimly. On a 4.5 V pack of three cells it shines brightly.'
        },
        prompt: {
          vi: 'Khi thay một pin 1,5 V bằng bộ pin 4,5 V, điều gì làm đèn sáng hơn?',
          en: 'When one 1.5 V cell is replaced by the 4.5 V pack, what makes the lamp brighter?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cùng một bóng đèn: sáng mờ với một pin 1,5 V, sáng rõ với ba pin 4,5 V.',
            en: 'The same lamp: dim on one 1.5 V cell, bright on three cells giving 4.5 V.'
          }
        },
        options: [
          { text: { vi: 'Hiệu điện thế tăng làm cường độ dòng điện tăng', en: 'Higher voltage drives a stronger electric current' } },
          { text: { vi: 'Chỉ hiệu điện thế tăng, dòng điện vẫn như cũ', en: 'Only the voltage rises; the current stays the same' } },
          { text: { vi: 'Chỉ dòng điện tăng, hiệu điện thế vẫn như cũ', en: 'Only the current rises; the voltage stays the same' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Số vôn (V) cho biết hiệu điện thế, tức khả năng sinh ra dòng điện của nguồn. Với cùng một bóng đèn, hiệu điện thế lớn hơn tạo ra dòng điện lớn hơn nên đèn sáng hơn.',
          en: 'Volts (V) tell the voltage: the source’s ability to drive a current. For the same lamp, a higher voltage drives a larger current, so the lamp is brighter.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn đồng hồ, cách mắc và nguồn điện. Sau đó đóng công tắc, quan sát bóng đèn và kim đồng hồ.',
          en: 'Choose the meter, the connection and the source. Then close the switch and watch the lamp and the needle.'
        },
        widget: 'p8-meters/meter-lab',
        tasks: [
          { id: 't-ammeter-series', text: { vi: 'Mắc ampe kế (A) nối tiếp, đóng công tắc rồi đọc số.', en: 'Connect the ammeter (A) in series, close the switch and read it.' }, auto: true },
          { id: 't-voltmeter-parallel', text: { vi: 'Đổi sang vôn kế (V), mắc song song với đèn rồi đóng công tắc.', en: 'Change to the voltmeter (V), connect it in parallel with the lamp, then close the switch.' }, auto: true },
          { id: 't-voltage-6', text: { vi: 'Khi đồng hồ mắc đúng cách, tăng nguồn lên 4,5 V rồi đóng công tắc.', en: 'With the meter connected properly, raise the source to 4.5 V, then close the switch.' }, auto: true },
          { id: 't-wrong-place', text: { vi: 'Chỉ trong mô phỏng: mắc sai cách, để vôn kế nối tiếp, rồi đóng công tắc xem bóng đèn.', en: 'Only in the simulator: make a wrong setup with the voltmeter in series, then close the switch and watch the lamp.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ampe kế mắc nối tiếp đo cường độ I (A, mA). Vôn kế mắc song song đo hiệu điện thế U (V).', en: 'Ammeter in series measures current I (A, mA). Voltmeter in parallel measures voltage U (V).' },
                alt: { vi: 'Hai mạch điện: ampe kế nối tiếp với đèn, vôn kế song song với đèn; chốt dương của đồng hồ ở phía cực dương của nguồn.', en: 'Two circuits: an ammeter in series with a lamp, a voltmeter in parallel with a lamp; the plus terminal of each meter faces the plus pole of the source.' },
                svg: picMeters
              },
              {
                text: { vi: 'Trong mạch nối tiếp không rẽ nhánh, cường độ dòng điện như nhau ở mọi điểm: đèn không "ăn bớt" dòng điện.', en: 'In an unbranched series loop, current is the same at every point: bulbs do not consume current.' },
                alt: { vi: 'Mạch nối tiếp có mũi tên chiều dòng điện và giá trị 0,3 A như nhau quanh vòng dây.', en: 'Series loop showing current arrows and the same 0.3 A value around the entire wire.' },
                svg: picSameCurrent
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn điện:** Chỉ dùng pin dưới 40 V (ở đây 1,5–4,5 V); trên 40 V có thể gây dòng điện quá 70 mA qua cơ thể, cấm thử ổ cắm 220 V và cấm nối ampe kế thẳng vào pin.',
              en: '**Electrical safety:** Use only batteries under 40 V (here 1.5–4.5 V); over 40 V can send more than 70 mA through the body. Never test 220 V outlets or wire an ammeter across a battery.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Dòng điện chảy qua bóng đèn bị đèn "dùng hết" nên ra khỏi đèn yếu đi.** Sai. Dòng điện trong mạch nối tiếp có cường độ như nhau ở mọi điểm; bóng đèn chỉ chuyển năng lượng điện thành ánh sáng và nhiệt.',
              en: '**Current gets used up inside the bulb and exits weaker.** Wrong. Current is identical at every point in a series loop; the bulb converts electrical energy into light and heat.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Trước khi đo, xem **giới hạn đo** (số lớn nhất trên mặt đồng hồ) và **độ chia nhỏ nhất** (khoảng cách giữa hai vạch liền nhau). Kim không được vượt giới hạn đo.',
              en: 'Before measuring, check the **range** (the largest value on the scale) and the **smallest division** (the step between neighbouring marks). The needle must never pass the range.'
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
          { text: { vi: 'Ampe kế mắc nối tiếp đo cường độ I (đơn vị A, mA).', en: 'Ammeter in series measures current I (in A or mA).' }, svg: picMeters, alt: { vi: 'Sơ đồ mắc ampe kế nối tiếp và vôn kế song song.', en: 'Ammeter in series and voltmeter in parallel.' } },
          { text: { vi: 'Vôn kế mắc song song đo hiệu điện thế U (V, mV, kV).', en: 'Voltmeter in parallel measures voltage U (V, mV, kV).' }, svg: picHook, alt: { vi: 'Đèn sáng mờ ở 1,5 V và sáng rõ ở 4,5 V.', en: 'Dim lamp at 1.5 V and bright lamp at 4.5 V.' } },
          { text: { vi: 'Mạch nối tiếp có dòng điện trước và sau đèn bằng nhau.', en: 'In a series loop, current before and after the bulb is equal.' }, svg: picSameCurrent, alt: { vi: 'Mạch nối tiếp có dòng 0,3 A như nhau quanh vòng dây.', en: 'Series loop with uniform 0.3 A current around the wire.' } }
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
              vi: 'Dòng điện qua một bóng đèn pin có cường độ I = 0,25 A. Đổi sang miliampe (mA) được bao nhiêu?',
              en: 'The current through a flashlight bulb is I = 0.25 A. How much is that in milliamperes (mA)?'
            },
            explain: {
              vi: 'Vì 1 A = 1 000 mA nên 0,25 A = 0,25 × 1 000 mA = 250 mA.',
              en: 'Since 1 A = 1 000 mA, 0.25 A = 0.25 × 1 000 mA = 250 mA.'
            },
            options: [
              {
                text: { vi: '250 mA', en: '250 mA' },
                feedback: { vi: 'Chính xác: nhân 0,25 với 1 000 ta được 250 mA.', en: 'Correct: multiplying 0.25 by 1 000 gives 250 mA.' },
                correct: true
              },
              {
                text: { vi: '25 mA', en: '25 mA' },
                feedback: { vi: '1 A bằng 1 000 mA chứ không phải 100 mA.', en: '1 A equals 1 000 mA, not 100 mA.' }
              },
              {
                text: { vi: '2 500 mA', en: '2 500 mA' },
                feedback: { vi: '2 500 mA bằng 2,5 A, lớn gấp 10 lần 0,25 A.', en: '2 500 mA equals 2.5 A, ten times larger than 0.25 A.' }
              }
            ]
          },
          {
            id: 'p8me-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Muốn biết pin 9 V còn tốt không, Bình định nối thẳng ampe kế vào hai cực pin. Thầy giáo ngăn lại ngay. Bình cần sửa thế nào?', en: 'To check whether a 9 V battery is still good, Binh is about to wire an ammeter straight across it. The teacher stops him at once. What should he change?' },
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
            prompt: { vi: 'Hai đèn khác loại mắc nối tiếp, Đ1 sáng hơn Đ2. Ampe kế đặt cạnh Đ1 chỉ 0,4 A. Dời ampe kế sang cạnh Đ2 thì số chỉ thế nào?', en: 'Two different lamps are in series, and L1 is brighter than L2. An ammeter next to L1 reads 0.4 A. What does it read when moved next to L2?' },
            explain: { vi: 'Trong mạch nối tiếp, cường độ dòng điện như nhau ở mọi chỗ. Độ sáng còn tuỳ loại đèn, nên không suy ra cường độ dòng điện chỉ từ độ sáng.', en: 'In a series circuit the current is the same everywhere. Brightness also depends on the type of lamp, so you cannot judge current from brightness alone.' },
            options: [
                {
                  text: { vi: 'Vẫn chỉ 0,4 A', en: 'Still 0.4 A' },
                  feedback: { vi: 'Hai đèn nằm trên cùng một vòng không rẽ nhánh nên dòng điện qua hai đèn như nhau.', en: 'Both lamps are on one loop with no branches, so the same current passes through both.' },
                  correct: true
                },
                {
                  text: { vi: 'Nhỏ hơn 0,4 A', en: 'Below 0.4 A' },
                  feedback: { vi: 'Đ2 sáng yếu hơn vì khác loại đèn, không phải vì dòng điện qua nó nhỏ hơn.', en: 'L2 is dimmer because it is a different type of lamp, not because less current passes through it.' }
                },
                {
                  text: { vi: 'Lớn hơn 0,4 A', en: 'Above 0.4 A' },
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
              vi: 'Trên củ sạc điện thoại ghi "Output: 5 V – 2 A". Hai con số này cho biết điều gì?',
              en: 'A phone charger label reads "Output: 5 V – 2 A." What do these two numbers indicate?'
            },
            explain: { vi: '5 V là hiệu điện thế ở đầu ra, 2 A (2 000 mA) là cường độ dòng điện lớn nhất củ sạc cấp được. Phía ổ cắm là 220 V: củ sạc và ổ cắm để người lớn xử lí.', en: '5 V is the output voltage; 2 A (2 000 mA) is the largest current it can supply. The wall side is 220 V, so adults handle the charger and the outlet.' },
            options: [
                {
                  text: { vi: 'Hiệu điện thế 5 V, dòng điện tối đa 2 A', en: 'Voltage 5 V, current up to 2 A' },
                  feedback: { vi: 'V là đơn vị hiệu điện thế, A là đơn vị cường độ dòng điện. 2 A là mức lớn nhất củ sạc cấp được.', en: 'V is the unit of voltage and A the unit of current. 2 A is the most the charger can supply.' },
                  correct: true
                },
                {
                  text: { vi: 'Hiệu điện thế 5 V, dòng điện luôn đúng 2 A', en: 'Voltage 5 V, current always 2 A' },
                  feedback: { vi: '2 A là mức tối đa. Khi pin gần đầy, điện thoại thường nhận dòng điện nhỏ hơn.', en: '2 A is the maximum. A nearly full phone usually draws less current.' }
                },
                {
                  text: { vi: 'Dòng điện 5 V, hiệu điện thế tối đa 2 A', en: 'Current 5 V, voltage up to 2 A' },
                  feedback: { vi: 'Đổi nhầm đơn vị: V đo hiệu điện thế, A đo cường độ dòng điện.', en: 'The units are swapped: V is for voltage and A is for current.' }
                }
              ]
          },
          {
            id: 'p8me-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Giả sử đèn xe đạp ghi "3,8 V – 0,3 A". Muốn đo dòng điện qua đèn khi sáng bình thường, chọn ampe kế nào?', en: 'Suppose a bicycle lamp is marked "3.8 V – 0.3 A". Which ammeter suits measuring the current when the lamp shines normally?' },
            explain: { vi: 'Chọn giới hạn đo lớn hơn giá trị cần đo, rồi chọn độ chia đủ nhỏ. Đổi trước: 0,3 A = 300 mA.', en: 'Choose a range larger than the value, then a division small enough. Convert first: 0.3 A = 300 mA.' },
            options: [
                {
                  text: { vi: 'Giới hạn đo 500 mA, độ chia nhỏ nhất 10 mA', en: 'Range 500 mA, smallest division 10 mA' },
                  feedback: { vi: '0,3 A = 300 mA, nhỏ hơn 500 mA, và vạch chia 10 mA đủ nhỏ để đọc.', en: '0.3 A = 300 mA, below 500 mA, and 10 mA divisions are fine enough to read it.' },
                  correct: true
                },
                {
                  text: { vi: 'Giới hạn đo 200 mA, độ chia nhỏ nhất 5 mA', en: 'Range 200 mA, smallest division 5 mA' },
                  feedback: { vi: 'Vạch chia nhỏ hơn, nhưng 300 mA vượt giới hạn đo 200 mA nên có thể hỏng ampe kế.', en: 'The divisions are finer, but 300 mA is over the 200 mA range and may damage the meter.' }
                },
                {
                  text: { vi: 'Giới hạn đo 10 A, độ chia nhỏ nhất 0,5 A', en: 'Range 10 A, smallest division 0.5 A' },
                  feedback: { vi: 'Không quá giới hạn đo, nhưng 0,3 A còn nhỏ hơn một độ chia nên không đọc được chính xác.', en: 'It is within range, but 0.3 A is less than one division, so it cannot be read accurately.' }
                }
              ]
          },
          {
            id: 'p8me-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao thực hành trên lớp chỉ dùng pin 1,5 V – 4,5 V mà tuyệt đối không dùng ổ cắm điện gia đình 220 V? Hãy nhắc lại ngưỡng điện áp an toàn trong SGK.',
              en: 'Why do school labs use only 1.5 V – 4.5 V batteries and never 220 V wall outlets? Include the safety voltage threshold from the textbook.'
            },
            explain: {
              vi: 'SGK nêu ngưỡng an toàn thực hành là dưới 40 V; tiếp xúc điện áp trên 40 V có thể gây dòng quá 70 mA qua cơ thể, còn lưới điện 220 V dễ gây điện giật chết người. Mọi việc với điện lưới 220 V phải do người lớn xử lí.',
              en: 'The textbook sets the lab safety limit below 40 V; contact above 40 V can send over 70 mA through the body, making 220 V mains extremely lethal. Adults must handle anything involving 220 V mains.'
            },
            model: {
              vi: 'Nguồn thực hành phải dưới 40 V (như pin 1,5 V – 4,5 V) để đảm bảo an toàn. Nếu chạm vào nguồn trên 40 V có thể xuất hiện dòng điện quá 70 mA chạy qua cơ thể gây nguy hiểm; mạng điện gia đình 220 V lớn gấp hơn 5 lần ngưỡng này nên tuyệt đối không thử hay chạm vào ổ cắm.',
              en: 'Lab sources must stay below 40 V (like 1.5 V – 4.5 V batteries) for safety. Touching voltages above 40 V can drive more than 70 mA through the body; 220 V household mains exceed that limit more than fivefold and must never be touched or used for experiments.'
            },
            points: [
              { vi: 'Nêu đúng ngưỡng an toàn dưới 40 V (và dòng nguy hiểm trên 70 mA)', en: 'States the below-40 V safety limit (and > 70 mA hazard)' },
              { vi: 'Giải thích điện gia đình 220 V cao hơn nhiều nên tuyệt đối không thử hay chạm vào', en: 'Explains 220 V mains far exceed safe limits and must never be touched or tested' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8me-r1',
            front: { vi: 'Đơn vị của cường độ dòng điện là gì? Đổi 1 A sang mA.', en: 'What is the unit of electric current? Convert 1 A to mA.' },
            back: { vi: 'Đơn vị là ampe (A) hoặc miliampe (mA); 1 A = 1 000 mA.', en: 'Ampere (A) or milliampere (mA); 1 A = 1 000 mA.' }
          },
          {
            id: 'p8me-r2',
            front: { vi: 'Đơn vị của hiệu điện thế là gì? Đổi 1 kV sang V và 1 mV sang V.', en: 'What is the unit of voltage? Convert 1 kV and 1 mV to V.' },
            back: { vi: 'Đơn vị là vôn (V); 1 kV = 1 000 V; 1 mV = 0,001 V.', en: 'Volt (V); 1 kV = 1 000 V; 1 mV = 0.001 V.' }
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

/* [GPT] KHTN 8 Bài 21–22. Sơ đồ do app vẽ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, M = KL.widgets['p8-circuits/circuit-lab'].model;
  function q(vi, en) { return { vi: vi, en: en }; }
  function figure(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, vi, en, captionVi, captionEn) {
    var item = figure(svg, vi, en);
    item.text = q(captionVi, captionEn);
    return item;
  }
  function option(vi, en, explainVi, explainEn, correct) {
    return { text: q(vi, en), feedback: q(explainVi, explainEn), correct: !!correct };
  }
  function mcq(id, kind, vi, en, options, explainVi, explainEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options,
      explain: explainVi ? q(explainVi, explainEn) : options.filter(function (o) { return o.correct; })[0].feedback };
  }
  var open = M.schematic(false, true, false, false);
  var closed = M.schematic(true, true, false, true);
  var cut = M.schematic(true, false, false, false);
  var reverse = M.schematic(true, true, true, true);

  var symbols = S.card(
    '<rect x="10" y="28" width="380" height="154" rx="14" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(74, 79, false) + M.symbolSwitch(202, 79, false) + M.symbolLamp(326, 79, false) +
    S.t(74, 139, 'Pin', 'Cell', { size: 23, weight: 700 }) +
    S.t(202, 139, 'Công tắc', 'Switch', { size: 23, weight: 700 }) +
    S.t(326, 139, 'Đèn', 'Lamp', { size: 23, weight: 700 }));

  var map = S.card(
    S.t(200, 36, 'Mạch điện', 'Circuit', { size: 24, weight: 800 }) +
    '<path d="M200 68 V80 H72 V102 M200 80 V102 M200 80 H328 V102" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
    '<rect x="12" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="140" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="268" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(72, 134, false) + M.symbolSwitch(200, 134, true) + S.arrow(300, 132, 353, 132, '#0369a1', 4) +
    S.t(72, 174, 'Nguồn', 'Source', { size: 23, weight: 700 }) +
    S.t(200, 174, 'Mạch kín', 'Closed loop', { size: 23, weight: 700 }) +
    S.t(328, 174, '+ → −', '+ → −', { size: 23, weight: 700 }));

  var closeTile = tile(closed, 'Đường nối kín qua pin, công tắc và đèn. Các mũi tên chạy theo vòng từ cực dương sang cực âm.',
    'A complete loop joins the cell, switch and lamp. Arrows follow the loop from positive to negative.',
    'Mạch kín có nguồn thì có dòng điện.', 'A complete loop with a source carries current.');
  var cutTile = tile(cut, 'Công tắc đóng nhưng một đoạn dây bị đứt.',
    'The switch is closed but a wire has a break.',
    'Một chỗ hở làm đèn tắt.', 'One break makes the lamp go out.');
  var directionTile = tile(reverse, 'Đổi cực pin. Mũi tên trong mạch ngoài đảo chiều.',
    'Reverse the cell. All arrows in the external circuit reverse.',
    'Dòng điện quy ước ở mạch ngoài đi từ cực dương sang cực âm.', 'Conventional current goes from positive to negative in the external circuit.');
  var symbolTile = tile(symbols, 'Ba kí hiệu lần lượt là pin, công tắc và bóng đèn.',
    'Three symbols, for a cell, a switch and a lamp.',
    'Sơ đồ dùng kí hiệu cho từng bộ phận.', 'Circuit diagrams use symbols for their parts.');

  var ORANGE = '#c2410c', DARK = '#1e293b';
  function wireP(d) { return '<path d="' + d + '" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'; }
  function holeP(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="#334155" stroke-width="2"/>'; }
  function mark(x, y, text, fill, size) { return S.t(x, y, text, text, { size: size || 24, weight: 800, fill: fill || DARK }); }
  function sign(x, y, plus) { return mark(x, y, plus ? '+' : '−', plus ? '#b91c1c' : '#1e3a8a', 28); }

  /* check-path: the gap is on the right side (A), B is a closed switch, C is the cell symbol with its own space between two lines */
  var figCheckBreak = S.card(
    wireP('M70,185V64H131M169,64H232M268,64H330V104M330,140V185H209M191,185H70') + holeP(330, 104) + holeP(330, 140) +
    M.symbolSwitch(150, 64, true) + M.symbolLamp(250, 64, false) + M.symbolCell(200, 185, false) +
    mark(362, 130, 'A') + mark(150, 38, 'B') + mark(200, 154, 'C'), 220);

  /* one-contact: both lamp ends go to the positive pole (left side of the cell); nothing is joined to the negative pole */
  var figOneContact = S.card(
    wireP('M182,64H70V185H191M218,64H330V130H130V185') + '<circle cx="130" cy="185" r="5" fill="#334155"/>' +
    M.symbolLamp(200, 64, false) + M.symbolCell(200, 185, false) + wireP('M209,185H218') + holeP(222, 185) +
    sign(166, 170, true) + sign(240, 170, false), 220);

  /* reverse: cell on top with its positive pole on the right, lamp at the bottom, no arrow drawn */
  var figReverseQ = S.card(
    wireP('M191,64H70V185H182M218,185H330V64H209') + M.symbolCell(200, 64, true) + M.symbolLamp(200, 185, true) +
    sign(160, 46, false) + sign(240, 46, true) + S.t(200, 122, 'Trước khi đảo pin', 'Before the swap', { size: 23, weight: 800, fill: '#475569' }), 220);

  var check = Object.assign(
    mcq('check-path', 'explain', 'Đèn trong sơ đồ không sáng dù pin và bóng đèn còn tốt. Cần nối lại ở vị trí nào?', 'The lamp in the diagram stays off although the cell and lamp are good. Which spot must be joined again?', [
      option('Vị trí A', 'Spot A', 'Ở A, hai đầu dây không chạm nhau nên mạch bị hở.', 'At A the two wire ends do not touch, so the circuit is open.', true),
      option('Vị trí B', 'Spot B', 'B là công tắc đang đóng: thanh gạt chạm cả hai tiếp điểm.', 'B is a closed switch: its arm touches both contacts.'),
      option('Vị trí C', 'Spot C', 'C là kí hiệu của pin. Khe giữa hai vạch là cách vẽ, không phải chỗ dây đứt.', 'C is the symbol for a cell. The space between the two lines is how it is drawn, not a broken wire.')
    ], 'Lần theo dây từ một cực pin, qua công tắc và đèn, về cực kia. Đường đi chỉ bị ngắt ở A.', 'Trace the wire from one pole, through the switch and the lamp, back to the other pole. The path is broken only at A.'),
    { figure: figure(figCheckBreak, 'Sơ đồ mạch pin có ba nhãn. Vị trí A ở cạnh phải, có hai đầu dây rời nhau. Vị trí B ở cạnh trên, có thanh gạt nối hai tiếp điểm. Vị trí C ở cạnh dưới, có hai vạch dài ngắn cách nhau.', 'Circuit diagram with three labels. Spot A on the right side has two separate wire ends. Spot B on the top side has an arm joining two contacts. Spot C on the bottom side has a long and a short line with a space between them.') }
  );

  /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest), University of Colorado Boulder, and OpenSciEd Middle School Science v2.0, both CC BY-NC 4.0; words and pictures our own) */
  var figRemoveBulbQ = S.card(
    wireP('M60,175V64H172 M208,64H268 M304,64H340V175H209 M60,175H100 M138,175H191') +
    holeP(172, 64) + holeP(208, 64) +
    M.symbolLamp(190, 26, false) + S.arrow(226, 42, 226, 10, ORANGE, 3) +
    M.symbolLamp(286, 64, false).replace('fill="#fff"', 'fill="#ffedd5"') +
    M.symbolSwitch(119, 175, true) + M.symbolCell(200, 175, false) +
    S.t(190, 104, 'Tháo Đ1', 'Remove L1', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(290, 104, 'Đ2: ?', 'L2: ?', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(200, 217, 'Pin', 'Cell', { size: 23, weight: 800 }), 250);

  var figLedQ = S.card(
    wireP('M50,180V100H190 M210,100H262 M298,100H350V180H223 M205,180H179 M161,180H128 M90,180H50') +
    '<path d="M190,86V100 M210,86V100" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M184,78V58Q184,42 200,42Q216,42 216,58V78Z" fill="#fecaca" stroke="#991b1b" stroke-width="2.5"/>' +
    '<rect x="180" y="78" width="40" height="8" rx="2" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>' +
    '<rect class="resistor" x="262" y="93" width="36" height="14" fill="#fff" stroke="#334155" stroke-width="3"/>' +
    S.t(280, 133, 'Điện trở', 'Resistor', { size: 23, weight: 800 }) +
    M.symbolSwitch(109, 180, true) + M.symbolCell(170, 180, false) + M.symbolCell(214, 180, false) +
    S.t(300, 58, 'Đèn LED: ?', 'LED: ?', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(192, 222, 'Hai pin mới', 'Two fresh cells', { size: 23, weight: 800 }), 256);

  /* electrons: a piece of metal wire, + end left, − end right, three electrons; no direction is drawn */
  function electronDot(x) { return '<circle cx="' + x + '" cy="118" r="20" fill="#1d4ed8"/>' + mark(x, 126, 'e⁻', '#fff', 22); }
  var figElectronsQ = S.card(
    S.t(200, 34, 'Electron trong dây kim loại', 'Electrons in a metal wire', { size: 23, weight: 800, fill: '#0369a1' }) +
    '<rect x="24" y="84" width="352" height="68" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
    sign(52, 127, true) + sign(348, 127, false) + electronDot(130) + electronDot(200) + electronDot(270), 176);

  KL.registerLesson({
    id: 'p8-circuits', version: 8, minutes: 28,
    summary: q('Vì sao đèn pin tắt khi chỉ hở một chỗ? Con thử đóng, ngắt và đổi cực pin trong mô phỏng.',
      'Why does one break turn a torch off? Try closing, breaking and reversing a simple circuit.'),
    terms: [q('dòng điện', 'electric current'), q('nguồn điện', 'power source'), q('mạch kín', 'closed circuit'),
      q('công tắc', 'switch'), q('chiều dòng điện quy ước', 'conventional current direction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mạch điện đơn giản và cầu chì, cầu dao, chuông', en: 'Simple circuits, fuses, breakers, and bells' },
        url: 'https://www.youtube.com/watch?v=0AgudISAmA0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dòng điện, nguồn điện, vật dẫn và cách điện', en: 'Electric current, sources, and conductors' },
        url: 'https://www.youtube.com/watch?v=xRaV84tVNIk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Thực hành vẽ và lắp mạch điện đơn giản', en: 'Drawing and building simple electric circuits' },
        url: 'https://www.youtube.com/watch?v=PLlQgzguePE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mạch điện đơn giản và chiều dòng điện', 'Simple circuits and conventional current'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Simple circuits and conventional current') }
    ],
    steps: {
      hook: {
        scenario: q('Con bấm đèn pin mà đèn không sáng. Pin còn tốt, nhưng một đầu lò xo chưa chạm pin.',
          'You press the switch on a torch. The cell is good, but one spring does not touch it.'),
        figure: figure(cut, 'Sơ đồ có một chỗ hở phía dưới cạnh pin.', 'The diagram has a gap beside the cell.'),
        prompt: q('Nếu lò xo chạm lại vào pin, đèn sẽ thế nào?', 'What happens if the spring touches the cell again?'),
        options: [{ text: q('Đèn có thể sáng.', 'It can light.') }, { text: q('Đèn vẫn tắt.', 'It stays off.') }],
        answer: 0,
        reveal: q('Khi lò xo chạm lại, mạch trở nên kín. Nếu pin và bóng còn tốt, dòng điện chạy qua đèn.', 'Contact completes the loop. With a working cell and bulb, current passes through the lamp.')
      },
      explore: {
        widget: 'p8-circuits/circuit-lab',
        intro: q('Con đóng công tắc, ngắt dây rồi nối lại. Sau đó đổi cực pin và so hướng mũi tên ở mạch ngoài.',
          'Close the switch, disconnect the wire, then reconnect it. Reverse the cell and compare the external arrows.'),
        tasks: [
          { id: 'light', auto: true, text: q('Đóng công tắc để đèn sáng.', 'Close the switch to light the lamp.') },
          { id: 'gap', auto: true, text: q('Ngắt dây khi công tắc đang đóng.', 'Disconnect a wire while the switch is closed.') },
          { id: 'reverse', auto: true, text: q('Để mạch kín (nối lại dây nếu đã ngắt), rồi đổi cực pin.', 'With the circuit closed (reconnect the wire if you broke it), reverse the cell.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', items: [
          symbolTile,
          tile(open, 'Công tắc mở, hai tiếp điểm tách nhau.', 'The open switch has separated contacts.',
            'Mở công tắc làm hở đường dẫn.', 'An open switch breaks the path.'),
          closeTile
        ] },
        { type: 'chain', items: [cutTile, directionTile] },
        { type: 'text', text: q('Dòng điện là dòng chuyển dời có hướng của các hạt mang điện. Trong dây kim loại, các electron dịch chuyển ngược chiều dòng điện quy ước.',
          'Electric current is the directed motion of charge. In a metal wire, electrons drift opposite to conventional current.') },
        { type: 'callout', kind: 'myth', text: q('Nối một đầu bóng đèn vào pin thì mạch vẫn hở. Dòng điện cần đường dẫn kín.',
          'Connecting only one lamp contact leaves the loop open. Current needs a complete path.') },
        { type: 'callout', kind: 'myth', text: q('Đóng công tắc chỉ nối một chỗ. Nếu dây đứt ở nơi khác, đèn vẫn không sáng.',
          'Closing the switch completes just one part. A break elsewhere still keeps the lamp off.') },
        { type: 'callout', kind: 'model', text: q('Mô hình dùng pin và bóng đèn sợi đốt lí tưởng. Khi đảo pin, bóng vẫn sáng. Đèn LED chỉ sáng theo một chiều và cần nguồn phù hợp cùng điện trở bảo vệ.',
          'The model uses an ideal cell and filament lamp. Reversing the cell leaves the lamp lit. An LED lights in only one direction and needs a suitable source with a resistor.') },
        { type: 'callout', kind: 'warning', text: q('Chỉ dùng pin khi lắp mạch cùng bố mẹ hoặc thầy cô. Không bao giờ chạm, tháo ổ cắm hay thiết bị đang cắm điện lưới; không nối tắt hai cực pin.',
          'Use only batteries with an adult or teacher. Never touch or open wall outlets or plugged-in devices, and never short-circuit battery terminals.') },
        { type: 'check', question: check }
      ] },
      summary: {
        figure: figure(map, 'Sơ đồ nối mạch điện với nguồn điện, đường kín và chiều từ cực dương đến cực âm ở mạch ngoài.',
          'A map of the source, closed loop and external direction from positive to negative.'),
        keyPoints: [symbolTile, closeTile, cutTile, directionTile],
        links: [
          { lesson: 'c7-atom', note: q('Ở Hoá 7, con đã biết electron mang điện tích âm. Trong dây kim loại, chính các electron dịch chuyển tạo nên dòng điện.', 'In Grade 7 chemistry you learned that electrons carry negative charge. In a metal wire, moving electrons form electric current.') },
          { lesson: 'p7-electromagnet', note: q('Nam châm điện ở lớp 7 cũng cần một mạch kín có nguồn điện — ngắt công tắc là mất dòng điện và mất từ tính.', 'A Grade 7 electromagnet also needs a closed circuit with a power source — opening the switch stops the current and turns off the magnet.') }
        ]
      },
      practice: { questions: [
        Object.assign(mcq('one-contact', 'find-error', 'Trong hình, một bạn nối cả hai đầu bóng đèn vào cực dương của pin nên đèn không sáng. Cần sửa thế nào?', 'In the figure, a friend wired both lamp ends to the positive pole of the cell, so the lamp stays off. How should this be fixed?', [
          option('Chuyển một dây sang cực âm của pin', 'Move one of the wires to the negative pole', 'Khi đó có một đường kín: cực dương, bóng đèn, cực âm, rồi qua pin.', 'That makes a closed path: positive pole, lamp, negative pole, then through the cell.', true),
          option('Nối thêm một dây vào cực dương của pin', 'Add another wire to the positive pole', 'Thêm bao nhiêu dây vào cực dương thì cực âm vẫn chưa được nối.', 'However many wires go to the positive pole, the negative pole is still not connected.'),
          option('Đổi chỗ hai dây ở hai đầu bóng đèn', 'Swap the two wires at the lamp ends', 'Đổi chỗ xong, cả hai dây vẫn về cùng một cực.', 'After the swap, both wires still go to the same pole.')
        ], 'Hai đầu đèn phải nằm trên một đường dẫn kín nối hai cực nguồn.', 'Both lamp terminals must lie on a complete path that joins the two poles of the cell.'), {
          figure: figure(figOneContact, 'Sơ đồ có một pin và một bóng đèn đang tắt. Hai dây từ hai đầu bóng đèn gặp nhau ở phía dấu + của pin. Phía dấu − chưa nối với dây nào.', 'Diagram with a cell and an unlit lamp. The wires from both lamp ends meet on the + side of the cell. Nothing is joined to the − side.')
        }),
        Object.assign(mcq('reverse', 'what-if', 'Hình vẽ mạch kín có bóng đèn sợi đốt, lúc chưa đảo pin. Sau khi đảo hai cực pin, dòng điện quy ước đi qua đèn thế nào?', 'The figure shows a closed circuit with a filament lamp before the cell is reversed. After the cell is reversed, how does conventional current pass through the lamp?', [
          option('Từ trái sang phải', 'From left to right', 'Đảo pin xong, cực dương ở bên trái. Dòng điện xuống cạnh trái rồi qua đèn sang phải.', 'After the swap the positive pole is on the left. Current goes down the left side, then through the lamp to the right.', true),
          option('Từ phải sang trái', 'From right to left', 'Đó là chiều trước khi đảo pin, lúc cực dương còn ở bên phải.', 'That was the direction before the swap, when the positive pole was on the right.'),
          option('Không qua đèn nữa', 'No longer through it', 'Đảo pin không làm hở mạch, nên bóng đèn sợi đốt vẫn sáng.', 'Reversing the cell does not open the circuit, so the filament lamp still lights.')
        ], 'Cực dương và cực âm đổi chỗ nên chiều dòng điện quy ước ở mạch ngoài đảo lại.', 'The positive and negative poles swap, so conventional current in the external circuit reverses.'), {
          figure: figure(figReverseQ, 'Mạch kín: pin ở cạnh trên, dấu − bên trái, dấu + bên phải; bóng đèn sáng ở cạnh dưới. Hình chưa vẽ mũi tên dòng điện.', 'Closed circuit: the cell is on the top side with − on the left and + on the right; the lit lamp is on the bottom side. No current arrow is drawn.')
        }),
        mcq('symbol', 'explain', 'Trong kí hiệu pin theo sơ đồ mạch điện chuẩn, vạch dài mảnh chỉ cực nào?', 'In a standard circuit cell symbol, which terminal is the longer thin line?', [
          option('Cực dương của pin', 'The positive pole', 'Vạch dài chỉ cực dương (+), vạch ngắn chỉ cực âm (−).', 'The long line marks the positive (+) pole and the short line the negative (−) pole.', true),
          option('Cực âm của pin', 'The negative pole', 'Cực âm là vạch ngắn. Con xem dấu − trong mạch ở phần khám phá.', 'The negative pole is the short line. Look at the − sign in the explore circuit.'),
          option('Cực nào cũng được', 'Either of the poles', 'Hai vạch vẽ dài ngắn khác nhau chính là để phân biệt hai cực.', 'The two lines have different lengths precisely to tell the poles apart.')
        ], 'Vạch dài chỉ cực dương (+), vạch ngắn dày hơn chỉ cực âm (−).', 'The long line marks positive (+); the shorter thicker line marks negative (−).'),
        Object.assign(mcq('electrons', 'connect', 'Nối với Hoá 7: electron mang điện tích âm. Trong đoạn dây kim loại ở hình, các electron dịch chuyển về phía nào khi có dòng điện?', 'Connecting to Grade 7 chemistry: electrons carry negative charge. In the metal wire shown, which way do the electrons drift when there is a current?', [
          option('Về phía đầu nối cực dương', 'Toward the positive end', 'Electron mang điện âm nên bị hút về phía cực dương. Dòng điện quy ước thì đi theo chiều ngược lại.', 'Electrons are negative, so they are pulled toward the positive pole. Conventional current points the other way.', true),
          option('Về phía đầu nối cực âm', 'Toward the negative end', 'Đó là chiều của dòng điện quy ước. Electron mang điện âm nên bị cực âm đẩy.', 'That is the direction of conventional current. Electrons are negative, so the negative pole repels them.'),
          option('Về cả hai phía đều như nhau', 'Equally toward both ends', 'Khi có dòng điện, các electron dịch chuyển có hướng, không chia đều hai phía.', 'When there is a current, the electrons drift in one overall direction, not equally both ways.')
        ], 'Electron mang điện âm nên chạy từ cực âm sang cực dương, ngược chiều dòng điện quy ước (+ → −).', 'Electrons are negative and drift from − to +, opposite to conventional current (+ → −).'), {
          figure: figure(figElectronsQ, 'Đoạn dây kim loại, đầu trái ghi dấu +, đầu phải ghi dấu −, bên trong có ba electron e⁻. Hình chưa vẽ chiều chuyển động.', 'Metal wire with a + sign at its left end and a − sign at its right end, and three electrons e⁻ inside. No direction of motion is drawn.')
        }),
        /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest) and OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
        Object.assign(mcq('p8-cir-whatif-remove-bulb', 'what-if', 'Mạch có pin, công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, cả hai đang sáng. Nếu con tháo một bóng ra khỏi đui, bóng còn lại thế nào?', 'A circuit has a cell, a closed switch, and two torch bulbs on one single wire loop, both lit. If you remove one bulb from its holder, what happens to the other?', [
          option('Bóng còn lại cũng tắt theo', 'The other bulb goes out too', 'Hai bóng nằm trên cùng một vòng dây. Đui trống là chỗ hở nên không còn dòng điện qua bóng kia.', 'Both bulbs share one wire loop. The empty holder is a gap, so no current passes through the other bulb.', true),
          option('Bóng còn lại sáng mạnh hơn', 'The other bulb gets brighter', 'Bóng kia không được "nhường" thêm dòng điện. Đui trống làm hở mạch nên không có dòng điện nào chạy.', 'The other bulb does not receive any "spare" current. The empty holder opens the circuit, so no current flows.'),
          option('Bóng còn lại sáng như cũ', 'The other bulb stays the same', 'Chỉ có một vòng dây. Hở ở bất kì chỗ nào thì dòng điện trong cả vòng cũng ngừng.', 'There is only one wire loop. A gap anywhere stops the current in the whole loop.')
        ]), {
          explain: q('Cả hai bóng nằm trên một vòng dây duy nhất. Tháo một bóng làm mạch bị hở nên bóng còn lại tắt ngay.', 'Both bulbs share one single wire loop. Removing one bulb opens the loop, so the other bulb goes out.'),
          figure: figure(figRemoveBulbQ, 'Mạch pin có công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, bóng Đ1 đang được tháo rời, bóng Đ2 có dấu hỏi.', 'Closed battery circuit with two bulbs on one wire loop: bulb L1 is being removed, and bulb L2 has a question mark.')
        })
      ] },
      apply: {
        intro: q('Con quan sát từng bộ phận trong mạch pin để chẩn đoán lỗi hợp lí.', 'Check each part of a battery circuit to troubleshoot sensibly.'),
        questions: [
          mcq('torch', 'real-world', 'Đèn pin không sáng. Bố mẹ thay pin mới, đèn vẫn tắt. Lắp bóng đó sang đèn pin khác thì bóng sáng. Nên kiểm tra gì tiếp theo?', 'A torch will not light. A parent puts in fresh cells, but it stays off. Its bulb lights in another torch. What should be checked next?', [
            option('Công tắc và các chỗ tiếp xúc', 'The switch and all the contacts', 'Pin mới, bóng vẫn tốt. Phần còn lại của mạch là công tắc và các chỗ tiếp xúc.', 'The cells are fresh and the bulb works. What is left in the circuit is the switch and the contacts.', true),
            option('Bóng đèn, thay một bóng mới', 'The bulb; fit a brand-new one', 'Bóng đã sáng khi lắp sang đèn khác, nên bóng không hỏng.', 'The bulb lit up in the other torch, so it is not broken.'),
            option('Pin, thay thêm một lần nữa', 'The cells; change them again', 'Pin vừa được thay mới. Thay thêm lần nữa không cho biết điều gì mới.', 'The cells have just been replaced. Changing them again tells you nothing new.')
          ], 'Mỗi phép thử loại trừ một bộ phận. Pin và bóng đã được thử, nên tìm chỗ hở ở công tắc hoặc chỗ tiếp xúc. Nhờ người lớn mở đèn pin.', 'Each test rules out one part. The cells and the bulb have been tested, so look for a gap at the switch or the contacts. Ask an adult to open the torch.'),
          mcq('power', 'real-world', 'Mô hình chỉ có dây nối, bóng đèn và công tắc đã đóng. Muốn đèn sáng, mạch còn thiếu bộ phận nào?',
            'A model has only wires, a lamp and a closed switch. What part is still needed to light the lamp?', [
            option('Một nguồn điện như pin', 'A power source such as a cell', 'Pin cung cấp năng lượng để duy trì dòng điện trong mạch kín.', 'The cell supplies the energy that keeps current flowing in the closed circuit.', true),
            option('Thêm một bóng đèn nữa', 'One more lamp in the same loop', 'Bóng đèn nhận năng lượng điện chứ không cung cấp.', 'A lamp receives electrical energy; it does not supply it.'),
            option('Thêm một công tắc nữa', 'One more switch in the loop', 'Công tắc chỉ đóng hoặc ngắt mạch, không tạo ra dòng điện.', 'A switch only closes or opens the circuit; it does not produce current.')
          ]),
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0 and PhET "Circuit Construction Kit: DC" (latest), CC BY-NC 4.0; words and pictures our own) */
          Object.assign(mcq('p8-cir-apply-led-polarity', 'real-world', 'Cùng người lớn, con lắp mạch kín gồm hai pin mới phù hợp, công tắc đóng và một đèn LED còn tốt (đã có điện trở bảo vệ đi kèm), nhưng đèn LED không sáng. Con thử cách nào trước?',
            'With an adult, you build a closed circuit with two suitable fresh cells, a closed switch, and a good LED (with its protective resistor), but it stays off. What should you try first?', [
            option('Đảo chiều lắp của đèn LED', 'Turn the LED the other way round', 'Đèn LED chỉ cho dòng điện đi theo một chiều. Mọi bộ phận khác đều tốt nên thử đảo chiều đèn trước.', 'An LED passes current in only one direction. Every other part is fine, so try turning the LED first.', true),
            option('Thay một đèn LED mới khác', 'Replace it with a brand-new LED', 'Đề đã cho biết đèn LED còn tốt. Đèn mới lắp ngược chiều thì cũng không sáng.', 'The LED is known to be good. A new one fitted the wrong way round would stay off too.'),
            option('Thay cả hai viên pin khác', 'Replace both cells with other ones', 'Hai pin đang dùng còn mới và phù hợp, nên chưa phải chỗ cần thử trước.', 'The two cells are fresh and suitable, so they are not the first thing to try.')
          ]), {
            explain: q('Với nguồn phù hợp và điện trở bảo vệ đi kèm, đèn LED chỉ phát sáng khi mạch kín và dòng điện đi đúng chiều hai chân đèn.', 'With a suitable source and protective resistor, an LED lights only in a closed loop when current enters in the allowed direction.'),
            figure: figure(figLedQ, 'Sơ đồ mạch kín gồm hai pin mới, công tắc đóng, một điện trở và một đèn LED chưa sáng kèm dấu hỏi.', 'Closed circuit diagram with two fresh cells, a closed switch, a resistor and an unlit LED with a question mark.')
          })
        ]
      },
      review: { cards: [
        { id: 'current', front: q('Dòng điện là gì?', 'What is electric current?'), back: q('Dòng chuyển dời có hướng của các hạt mang điện.', 'Directed motion of charged particles.') },
        { id: 'path', front: q('Khi nào đèn sợi đốt sáng trong mô hình?', 'When does the filament lamp light in the model?'), back: q('Khi có pin và đường nối kín qua đèn.', 'When a cell powers a complete loop through the lamp.') },
        { id: 'switch', front: q('Mở công tắc làm thay đổi gì?', 'What changes when a switch opens?'), back: q('Hai tiếp điểm tách ra, làm hở đường dẫn.', 'Its contacts separate and open the path.') },
        { id: 'symbol', front: q('Vạch dài của kí hiệu pin chỉ gì?', 'What does the long line in a cell symbol represent?'), back: q('Vạch dài chỉ cực dương.', 'It represents the positive terminal.') },
        { id: 'direction', front: q('Dòng điện quy ước có chiều nào ở mạch ngoài?', 'Which way does conventional current go in the external circuit?'), back: q('Từ cực dương qua các bộ phận rồi về cực âm.', 'From the positive terminal through the circuit to the negative terminal.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-circuits", [
 {
  "q": "torch",
  "img": "handheld-flashlight-off",
  "h": 225,
  "alt": {
   "vi": "Một đèn pin màu xám đậm đang tắt, nằm trên mặt gỗ.",
   "en": "A dark grey torch, switched off, lying on a wooden surface."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

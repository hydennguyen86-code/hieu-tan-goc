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
  function mcq(id, kind, vi, en, options) {
    return { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options,
      explain: options.filter(function (o) { return o.correct; })[0].feedback };
  }
  var open = M.schematic(false, true, false, false);
  var closed = M.schematic(true, true, false, true);
  var cut = M.schematic(true, false, false, false);
  var reverse = M.schematic(true, true, true, true);
  var symbols = S.card(
    '<rect x="10" y="28" width="380" height="154" rx="14" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(74, 79, false) + M.symbolSwitch(202, 79, false) + M.symbolLamp(326, 79, false) +
    S.t(74, 139, 'Pin', 'Cell', { size: 20, weight: 700 }) +
    S.t(202, 139, 'Công tắc', 'Switch', { size: 20, weight: 700 }) +
    S.t(326, 139, 'Đèn', 'Lamp', { size: 20, weight: 700 }));
  var map = S.card(
    S.t(200, 36, 'Mạch điện', 'Circuit', { size: 24, weight: 800 }) +
    '<path d="M200 63 V80 H72 V102 M200 80 V102 M200 80 H328 V102" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
    '<rect x="12" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="140" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="268" y="102" width="120" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(72, 134, false) + M.symbolSwitch(200, 134, true) + S.arrow(300, 132, 353, 132, '#0369a1', 4) +
    S.t(72, 172, 'Nguồn điện', 'Power source', { size: 18, weight: 700 }) +
    S.t(200, 172, 'Mạch kín', 'Closed loop', { size: 18, weight: 700 }) +
    S.t(328, 172, '+ → −', '+ → −', { size: 20, weight: 700 }));
  var closeTile = tile(closed, 'Đường nối kín qua pin, công tắc và đèn. Các mũi tên chạy theo vòng.',
    'A complete loop joins the cell, switch and lamp. Arrows follow the loop.',
    'Mạch kín có nguồn thì có dòng điện.', 'A complete loop with a source carries current.');
  var cutTile = tile(cut, 'Công tắc đóng nhưng một đoạn dây bị đứt.',
    'The switch is closed but a wire has a break.',
    'Một chỗ hở làm đèn tắt.', 'One break makes the lamp go out.');
  var directionTile = tile(reverse, 'Đổi cực pin. Mũi tên trong mạch ngoài đảo chiều.',
    'Reverse the cell. All arrows in the external circuit reverse.',
    'Dòng điện quy ước đi từ cực dương đến cực âm ở mạch ngoài.', 'Conventional current goes from positive to negative in the external circuit.');
  var symbolTile = tile(symbols, 'Ba kí hiệu lần lượt là pin, công tắc và bóng đèn.',
    'Three symbols, for a cell, a switch and a lamp.',
    'Sơ đồ dùng kí hiệu cho từng bộ phận.', 'Circuit diagrams use symbols for their parts.');
  var check = mcq('check-path', 'explain', 'Công tắc đã đóng mà dây bị đứt. Đèn thế nào?', 'The switch is closed but a wire is broken. What does the lamp do?', [
    option('Đèn tắt.', 'It goes out.', 'Chỗ đứt làm đường đi không còn kín.', 'The break opens the loop.', true),
    option('Đèn vẫn sáng.', 'It stays lit.', 'Giữa hai đầu dây bị đứt có một khoảng hở.', 'There is a gap between the broken ends.'),
    option('Đèn sáng hơn.', 'It gets brighter.', 'Không có dòng điện chạy qua đèn khi mạch bị hở.', 'An open loop carries no current through the lamp.')
  ]);

  /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest), University of Colorado Boulder, and OpenSciEd Middle School Science v2.0, both CC BY-NC 4.0; words and pictures our own) */
  /* What-if: one loop with a cell, a closed switch and two bulbs. Bulb 1 is lifted out of its holder (two open contacts);
   * bulb 2 is drawn neither lit (yellow) nor dark: a pale fill and "?" so the picture does not answer the question. */
  var ORANGE = '#c2410c';
  function wireP(d) { return '<path d="' + d + '" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'; }
  function holeP(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="#334155" stroke-width="2"/>'; }
  var figRemoveBulbQ = S.card(
    wireP('M60,175V64H172 M208,64H268 M304,64H340V175H209 M60,175H100 M138,175H191') +
    holeP(172, 64) + holeP(208, 64) +
    M.symbolLamp(190, 26, false) + S.arrow(226, 42, 226, 10, ORANGE, 3) +
    M.symbolLamp(286, 64, false).replace('fill="#fff"', 'fill="#ffedd5"') +
    M.symbolSwitch(119, 175, true) + M.symbolCell(200, 175, false) +
    S.t(190, 104, 'Tháo Đ1', 'Remove L1', { size: 19, weight: 800, fill: ORANGE }) +
    S.t(290, 104, 'Đ2: ?', 'L2: ?', { size: 19, weight: 800, fill: ORANGE }) +
    S.t(200, 214, 'Pin', 'Cell', { size: 19, weight: 800 }), 236);

  /* Apply: two fresh cells, a closed switch and an LED that stays off. The LED is drawn as a small dome with two equal legs,
   * not as a circuit symbol, so its direction (the answer) is not shown. */
  var figLedQ = S.card(
    wireP('M50,180V100H190 M210,100H350V180H223 M205,180H179 M161,180H128 M90,180H50') +
    '<path d="M190,86V100 M210,86V100" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M184,78V58A16,16 0 0 1 216,58V78Z" fill="#fecaca" stroke="#991b1b" stroke-width="2.5"/>' +
    '<rect x="180" y="78" width="40" height="8" rx="2" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>' +
    M.symbolSwitch(109, 180, true) + M.symbolCell(170, 180, false) + M.symbolCell(214, 180, false) +
    S.t(300, 66, 'Đèn LED: ?', 'LED: ?', { size: 19, weight: 800, fill: ORANGE }) +
    S.t(192, 218, 'Hai pin mới', 'Two fresh cells', { size: 19, weight: 800 }), 250);

  KL.registerLesson({
    id: 'p8-circuits', version: 7, minutes: 28,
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
        intro: q('Con đóng công tắc, ngắt dây rồi nối lại. Sau đó đổi cực pin và so hướng mũi tên.',
          'Close the switch, disconnect the wire, then reconnect it. Reverse the cell and compare the arrows.'),
        tasks: [
          { id: 'light', auto: true, text: q('Đóng công tắc để đèn sáng.', 'Close the switch to light the lamp.') },
          { id: 'gap', auto: true, text: q('Ngắt dây khi công tắc đang đóng.', 'Disconnect a wire while the switch is closed.') },
          { id: 'reverse', auto: true, text: q('Nối lại dây rồi đổi cực pin.', 'Reconnect the wire, then reverse the cell.') }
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
        { type: 'callout', kind: 'model', text: q('Mô hình dùng pin và bóng đèn sợi đốt lí tưởng. Khi đảo pin, bóng vẫn sáng. Một số thiết bị như đèn LED chỉ làm việc theo một chiều.',
          'The model uses an ideal cell and filament lamp. Reversing the cell leaves the lamp lit. Some devices, such as LEDs, only work in one direction.') },
        { type: 'callout', kind: 'warning', text: q('Nếu lắp mạch pin thật, con nhớ làm cùng bố mẹ hoặc thầy cô. Không dùng điện lưới và không nối tắt hai cực pin.',
          'Build a real battery circuit only with an adult or teacher. Never use mains electricity or connect the cell terminals directly.') },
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
        mcq('one-contact', 'find-error', 'Một bạn nối một đầu bóng đèn với pin rồi mong đèn sáng. Bạn ấy thiếu gì?', 'A friend connects one lamp terminal to the cell. What is missing?', [
          option('Đường nối về cực kia.', 'A path back to the other terminal.', 'Hai đầu đèn phải nằm trên một đường dẫn kín qua nguồn.', 'Both lamp terminals must be part of a complete loop through the source.', true),
          option('Một dây nữa về cùng cực.', 'Another wire to the same terminal.', 'Hai dây về cùng một cực không tạo đường qua pin.', 'Two wires to the same terminal do not form a loop through the cell.'),
          option('Một công tắc đang mở.', 'An open switch.', 'Công tắc mở sẽ tạo thêm chỗ hở.', 'An open switch would add a break.')
        ]),
        mcq('reverse', 'what-if', 'Đảo pin trong mạch kín với đèn sợi đốt. Mũi tên dòng điện thế nào?', 'Reverse the cell in a closed loop with a filament lamp. What do the current arrows do?', [
          option('Mũi tên đảo chiều.', 'They reverse.', 'Cực dương và cực âm đổi chỗ nên chiều quy ước đảo lại.', 'The positive and negative terminals swap, so conventional current reverses.', true),
          option('Mũi tên giữ nguyên.', 'They stay the same.', 'Chiều dòng điện quy ước phụ thuộc vào vị trí hai cực nguồn.', 'Conventional direction depends on the source polarity.'),
          option('Mũi tên biến mất.', 'They disappear.', 'Mạch vẫn kín, nên đèn sợi đốt vẫn có dòng điện qua.', 'The loop remains closed, so the filament still carries current.')
        ]),
        mcq('symbol', 'explain', 'Vạch dài trong kí hiệu pin chỉ cực nào?', 'Which terminal is the longer line in a cell symbol?', [
          option('Cực dương của pin.', 'The positive terminal.', 'Vạch dài chỉ cực dương.', 'The long line is the positive terminal.', true),
          option('Cực âm của pin.', 'The negative terminal.', 'Vạch ngắn mới chỉ cực âm.', 'The short line is the negative terminal.'),
          option('Tiếp điểm công tắc.', 'A switch contact.', 'Công tắc có các tiếp điểm và cần gạt riêng.', 'A switch has separate contacts and a moving arm.')
        ]),
        Object.assign(mcq('electrons', 'connect', 'Trong dây kim loại, electron dịch chuyển so với chiều dòng điện quy ước thế nào?', 'In a metal wire, how does electron drift compare with conventional current?', [
          option('Theo chiều ngược lại.', 'In the opposite direction.', 'Electron mang điện âm. Chiều dòng điện quy ước ngược chiều dịch chuyển của electron.', 'Electrons carry negative charge. Conventional current is opposite to their drift.', true),
          option('Theo đúng cùng chiều.', 'In the same direction.', 'Quy ước theo chiều chuyển động của điện tích dương.', 'The convention follows the motion of positive charge.'),
          option('Theo hai chiều như nhau.', 'Equally in both directions.', 'Khi có dòng điện, electron có một chiều dịch chuyển trung bình.', 'When current flows, electrons drift on average in one direction.')
        ]), {
          figure: figure(S.card(
            S.t(200, 36, 'Electron (Hoá 7) trong dây', 'Electrons (Chem 7) in a wire', { size: 22, weight: 800, fill: '#0369a1' }) +
            '<rect x="24" y="76" width="352" height="64" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
            '<text x="50" y="118" text-anchor="middle" fill="#b91c1c" font-size="30" font-weight="800">+</text>' +
            '<text x="350" y="118" text-anchor="middle" fill="#1e3a8a" font-size="30" font-weight="800">−</text>' +
            '<circle cx="130" cy="108" r="20" fill="#1d4ed8"/><text x="130" y="115" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">e<tspan dy="-8" font-size="18">−</tspan></text>' +
            '<circle cx="200" cy="108" r="20" fill="#1d4ed8"/><text x="200" y="115" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">e<tspan dy="-8" font-size="18">−</tspan></text>' +
            '<circle cx="270" cy="108" r="20" fill="#1d4ed8"/><text x="270" y="115" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">e<tspan dy="-8" font-size="18">−</tspan></text>' +
            S.arrow(320, 162, 80, 162, '#1d4ed8', 4) +
            S.t(200, 196, 'Electron: cực (−) → cực (+)', 'Electrons: (−) → (+)', { size: 22, weight: 700, fill: '#1e3a8a' }) +
            S.arrow(80, 244, 320, 244, '#b91c1c', 4) +
            S.t(200, 278, 'Dòng điện quy ước: (+) → (−)', 'Conventional current: (+) → (−)', { size: 22, weight: 700, fill: '#991b1b' }), 316),
            'Sơ đồ nối electron mang điện âm (Hoá 7) với dòng điện trong dây kim loại: electron dịch chuyển từ cực âm sang cực dương, ngược chiều dòng điện quy ước (+ sang −).',
            'Diagram linking negatively charged electrons (Chem 7) to metal-wire circuits: electrons drift from negative to positive, opposite to conventional current (+ to −).')
        }),
        /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest) and OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
        Object.assign(mcq('p8-cir-whatif-remove-bulb', 'what-if', 'Mạch có pin, công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, cả hai đang sáng. Nếu con tháo một bóng ra khỏi đui, bóng còn lại thế nào?', 'A circuit has a cell, a closed switch, and two torch bulbs on one single wire loop, both lit. If you remove one bulb from its holder, what happens to the other?', [
          option('Bóng còn lại tắt ngay vì mạch bị hở', 'The other bulb goes out because the circuit opens', 'Đúng! Hai bóng nằm trên cùng một vòng dây. Tháo một bóng tạo khoảng hở nên không còn dòng điện qua bóng kia.', 'Right! Both bulbs share one single wire loop. Removing one creates a gap, stopping electric current through the other.', true),
          option('Bóng còn lại sáng mạnh hơn gấp đôi', 'The other bulb shines twice as bright', 'Đui trống là một khoảng hở. Không còn dòng điện chạy qua bóng kia, nên nó không thể sáng hơn.', 'An empty holder is a gap. No electric current flows through the other bulb, so it cannot shine brighter.'),
          option('Bóng còn lại vẫn sáng bình thường', 'The other bulb stays lit as normal', 'Khi cả hai bóng nằm trên một vòng dây duy nhất, bất kì chỗ hở nào cũng làm dòng điện trong cả vòng ngừng lại.', 'When both bulbs share one single wire loop, any gap stops electric current everywhere in the loop.')
        ]), {
          explain: q('Cả hai bóng nằm trên một vòng dây duy nhất. Tháo một bóng làm mạch bị hở nên bóng còn lại tắt ngay.', 'Both bulbs share one single wire loop. Removing one bulb opens the loop, so the other bulb goes out.'),
          figure: figure(figRemoveBulbQ, 'Mạch pin có công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, bóng Đ1 đang được tháo rời, bóng Đ2 có dấu hỏi.', 'Closed battery circuit with two bulbs on one wire loop: bulb L1 is being removed, and bulb L2 has a question mark.')
        })
      ] },
      apply: {
        intro: q('Con lần theo từng đoạn dây trên mô hình để tìm chỗ hở.', 'Trace each wire in the model to find any gap.'),
        questions: [
          mcq('torch', 'real-world', 'Trong mô hình đèn pin, công tắc đang mở. Muốn đèn sáng, con làm gì?',
            'The switch in a torch model is open. How can you light the lamp?', [
              option('Đóng công tắc.', 'Close the switch.', 'Đóng công tắc giúp nối hai tiếp điểm, làm mạch kín lại.', 'Closing the switch joins its contacts and completes the loop.', true),
              option('Rút pin khỏi mạch.', 'Remove the cell.', 'Không có nguồn điện thì mạch này không hoạt động.', 'This circuit needs its source.'),
              option('Ngắt thêm một dây.', 'Disconnect another wire.', 'Thêm chỗ hở vẫn làm đèn tắt.', 'Another break keeps the lamp off.')
            ]),
          mcq('power', 'real-world', 'Mô hình chỉ có dây nối, bóng đèn và công tắc đã đóng. Muốn đèn sáng, mạch còn thiếu bộ phận nào?',
            'A model has only wires, a lamp and a closed switch. What part is still needed to light the lamp?', [
              option('Nguồn điện.', 'The power source.', 'Pin cung cấp năng lượng để duy trì dòng điện trong mạch.', 'The cell supplies energy to maintain current in the circuit.', true),
              option('Bóng đèn.', 'The lamp.', 'Bóng đèn nhận năng lượng, còn nguồn cung cấp năng lượng.', 'The lamp receives energy. The source supplies it.'),
              option('Công tắc.', 'The switch.', 'Công tắc chỉ đóng hoặc ngắt đường dẫn.', 'A switch only opens or closes the path.')
            ]),
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0 and PhET "Circuit Construction Kit: DC" (latest), CC BY-NC 4.0; words and pictures our own) */
          Object.assign(mcq('p8-cir-apply-led-polarity', 'real-world', 'Con lắp mạch kín với hai pin mới, công tắc đóng và một bóng đèn LED còn tốt (có người lớn đi cùng), nhưng đèn LED không sáng. Con thử cách nào trước?',
            'With an adult, you build a closed circuit with two fresh cells, a closed switch, and a good LED, but the LED stays off. What should you try first?', [
              option('Đảo ngược chiều hai cực pin hoặc hai chân đèn LED', 'Reverse the battery terminals or the two LED legs', 'Đúng! Khác với bóng sợi đốt, đèn LED chỉ cho dòng điện đi qua theo một chiều, nên lắp ngược cực đèn sẽ không sáng.', 'Right! Unlike filament bulbs, an LED only works in one current direction, so reversing polarity fixes it.', true),
              option('Thay đèn LED khác', 'Replace it with another LED', 'Đề đã nói đèn LED còn tốt. Đèn sợi đốt đảo pin vẫn sáng, còn đèn LED thì cần đúng chiều.', 'The question already says the LED is good. A filament bulb lights either way, while an LED needs the right direction.'),
              option('Thay pin khác', 'Replace the cells with other cells', 'Pin mới còn tốt. Lỗi nằm ở chiều lắp đèn LED, không phải ở nguồn.', 'The fresh cells are good. The problem is the LED direction, not the power source.')
            ]), {
            explain: q('Đèn LED chỉ phát sáng khi mạch kín và dòng điện đi đúng chiều quy định của hai chân đèn.', 'An LED lights only in a closed circuit when current enters in its allowed direction.'),
            figure: figure(figLedQ, 'Sơ đồ mạch kín gồm hai pin mới, công tắc đóng và một đèn LED chưa sáng kèm dấu hỏi.', 'Closed circuit diagram with two fresh cells, a closed switch, and an unlit LED with a question mark.')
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
})(typeof window === 'undefined' ? globalThis : window);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-circuits", [
 {
  "q": "torch",
  "img": "handheld-flashlight-off",
  "h": 225,
  "alt": {
   "vi": "Một chiếc đèn pin cầm tay vỏ kim loại xám nằm ngang trên bàn học gỗ, có công tắc trượt bên thân và bóng đèn đang tắt.",
   "en": "A smooth dark gray metal handheld flashlight resting on a wooden desk with its side slide switch visible and its bulb unlit."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

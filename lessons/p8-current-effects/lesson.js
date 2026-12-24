/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 23 (Tác dụng của dòng điện). Tự soạn 100%. */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a', COPPER = '#b45309';

  /* Drawing helpers: the same functions as in widgets.js, so the figures and the widget look alike */
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function wire(d) { return '<path class="wire" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function lever(x, y, on) {
    return '<path class="switch" d="M' + (x - 19) + ',' + y + ' L' + (x + 19) + ',' + (on ? y : y - 22) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + contact(x - 19, y) + contact(x + 19, y);
  }
  /** Wall socket with a plug in it: no poles, nothing open. */
  function socket(x, y) {
    return '<rect class="socket" x="' + x + '" y="' + y + '" width="34" height="44" rx="6" fill="#fff" stroke="#64748b" stroke-width="2.5"/><rect x="' + (x + 8) + '" y="' + (y + 12) + '" width="22" height="20" rx="4" fill="' + INK + '"/>';
  }
  /** Kettle standing on its base; origin = left end of the base, 84 wide, 96 high (steam above when on). */
  function kettle(x, y, on, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' +
      '<path d="M18,-66 Q-12,-64 -8,-38 Q-5,-18 10,-20" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<polygon points="60,-58 80,-68 64,-42" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<polygon points="18,-72 60,-72 70,-10 8,-10" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="22" y="-80" width="34" height="8" rx="3" fill="#94a3b8"/><rect x="0" y="-9" width="78" height="9" rx="3" fill="' + INK + '"/>' +
      '<path class="coil" d="M18,-22 Q24,-32 30,-22 Q36,-12 42,-22 Q48,-32 54,-22 Q57,-17 60,-22" fill="none" stroke="' + (on ? '#dc2626' : '#94a3b8') + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle class="light" cx="39" cy="-52" r="5" fill="' + (on ? '#dc2626' : '#94a3b8') + '"/>' +
      (on ? '<path class="steam" d="M84,-74 Q90,-82 84,-90 M94,-70 Q100,-80 94,-88" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' : '') + '</g>';
  }
  /** An LED: (x, y) = middle of its rim; the long leg (left) goes to +, the short leg to −. */
  function led(x, y, on) {
    return '<path class="dome" d="M' + (x - 15) + ',' + y + ' V' + (y - 20) + ' Q' + (x - 15) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 15) + ',' + (y - 38) + ' ' + (x + 15) + ',' + (y - 20) + ' V' + y + ' Z" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 19) + '" y="' + y + '" width="38" height="6" rx="2" fill="#94a3b8"/>' + wire('M' + (x - 7) + ',' + (y + 6) + ' V' + (y + 44) + ' M' + (x + 7) + ',' + (y + 6) + ' V' + (y + 32)) +
      (on ? '<path class="rays" d="M' + x + ',' + (y - 58) + ' V' + (y - 47) + ' M' + (x - 38) + ',' + (y - 22) + ' H' + (x - 25) + ' M' + (x + 25) + ',' + (y - 22) + ' H' + (x + 38) + ' M' + (x - 29) + ',' + (y - 50) + ' L' + (x - 20) + ',' + (y - 41) + ' M' + (x + 29) + ',' + (y - 50) + ' L' + (x + 20) + ',' + (y - 41) + '" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' : '');
  }
  /** Carbon rod with its middle at x, from y1 to y2; coat = red-brown copper on the part in the solution (below top). */
  function rod(x, y1, y2, top, coat) {
    return (coat ? '<rect class="copper" x="' + (x - 12) + '" y="' + (top + 4) + '" width="24" height="' + (y2 - top) + '" rx="5" fill="' + COPPER + '"/>' : '') +
      '<rect class="rod" x="' + (x - 7) + '" y="' + y1 + '" width="14" height="' + (y2 - y1) + '" rx="3" fill="#475569"/>';
  }
  function solution(x, y, w, h) { return '<rect class="solution" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>'; }
  /** Closed treatment machine on a stand: no cable to anybody. Origin = top left, 96 x 116. */
  function machine(x, y, on) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="96" height="100" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.5"/>' +
      '<rect x="10" y="10" width="76" height="44" rx="5" fill="#1e293b"/><path class="pulse" d="' + (on ? 'M16,34 H32 L38,20 L46,48 L52,34 H80' : 'M16,34 H80') + '" fill="none" stroke="' + (on ? '#a7f3d0' : '#64748b') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M30,66 V88 M19,77 H41" fill="none" stroke="#dc2626" stroke-width="7"/><circle class="light" cx="70" cy="77" r="7" fill="' + (on ? '#22c55e' : '#94a3b8') + '"/>' +
      '<rect x="8" y="100" width="14" height="14" fill="#64748b"/><rect x="74" y="100" width="14" height="14" fill="#64748b"/></g>';
  }

  var A = { sign: sign, wire: wire, lever: lever, socket: socket, kettle: kettle, led: led, rod: rod, solution: solution, machine: machine };

  function panel(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }

  /* 1. Hook figure: kettle on a wall socket, LED, and copper plating bath */
  var picHook = card(
    panel(12, 14, 120, 140, '#fef2f2', '#dc2626') + A.socket(20, 28) + A.wire('M50,50 H58 V142 H40 V136') + A.kettle(40, 138, false, 0.9) +
    label(72, 182, 'Ấm đun', 'Kettle', '#b91c1c') +
    panel(140, 14, 120, 140, '#fffbeb', '#d97706') + A.led(200, 92, true) + label(200, 182, 'Đèn LED', 'LED', '#92400e') +
    panel(268, 14, 120, 140, '#f0f9ff', '#0284c7') + A.solution(284, 66, 88, 74) + A.rod(306, 40, 124, 66, false) +
    '<circle cx="350" cy="84" r="11" fill="none" stroke="#b45309" stroke-width="5"/><path d="M350,30 V73 M350,95 V126 H358 M350,114 H357" fill="none" stroke="#b45309" stroke-width="4.5"/>' +
    label(328, 182, 'Mạ đồng', 'Plating', '#0369a1'),
    216
  );

  /* 2. Why chain 1: thermal and light effects */
  var picThermalLight = card(
    panel(14, 14, 180, 138, '#fef2f2', '#dc2626') +
    '<path d="M36,106 Q50,78 64,106 Q78,78 92,106 Q106,78 120,106 Q134,78 148,106 Q160,82 172,106" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M74,68 Q80,54 74,42 M104,68 Q110,54 104,42 M134,68 Q140,54 134,42" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>' +
    label(104, 182, 'Tác dụng nhiệt', 'Thermal effect', '#b91c1c') +
    panel(206, 14, 180, 138, '#fffbeb', '#d97706') + A.led(296, 92, true) + label(296, 182, 'Sáng: đèn LED', 'Light: LED', '#92400e'),
    216
  );

  /* 3. Why chain 2: chemical effect (the coated rod is on the − pole) and physiological effect (closed medical machine) */
  var picChemPhys = card(
    panel(14, 14, 180, 138, '#f0f9ff', '#0284c7') + A.solution(40, 66, 128, 74) + A.rod(74, 46, 128, 66, false) + A.rod(134, 46, 128, 66, true) + A.sign(74, 40, '+') + A.sign(134, 40, '−') +
    label(104, 182, 'Hoá học: mạ', 'Chemical: plating', '#0369a1') +
    panel(206, 14, 180, 138, '#f5f3ff', '#7c3aed') + A.machine(248, 26, true) + label(296, 182, 'Sinh lí: y tế', 'Body: medicine', '#6d28d9'),
    216
  );

  /* 4. Summary map */
  var picSummary = card(
    panel(14, 12, 372, 64, '#dbeafe', '#2563eb') + label(200, 40, '4 tác dụng của dòng điện', '4 effects of current', '#1e3a8a') +
    panel(14, 88, 180, 66, '#fef2f2', '#dc2626') + label(104, 116, 'Nhiệt: ấm đun', 'Heat: kettle', '#b91c1c') +
    panel(206, 88, 180, 66, '#fffbeb', '#d97706') + label(296, 116, 'Sáng: đèn LED', 'Light: LED', '#92400e') +
    panel(14, 166, 180, 66, '#f0f9ff', '#0284c7') + label(104, 194, 'Hoá học: mạ', 'Chemical: plating', '#0369a1') +
    panel(206, 166, 180, 66, '#f5f3ff', '#7c3aed') + label(296, 194, 'Sinh lí: y tế', 'Body: medicine', '#6d28d9'),
    246
  );

  /* 5. Practice 1: copper is on rod A, so A must be on the − pole; switch closed */
  var picConnect = card(
    '<rect class="source" x="160" y="22" width="80" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + A.sign(180, 50, '−') + A.sign(220, 50, '+') +
    A.wire('M160,42 H80 V92 M240,42 H261 M299,42 H320 V92') + A.lever(280, 42, true) +
    A.solution(36, 116, 328, 86) + A.rod(80, 92, 186, 116, true) + A.rod(320, 92, 186, 116, false) +
    label(54, 104, 'A', 'A', '#0f172a', 24) + label(346, 104, 'B', 'B', '#0f172a', 24) +
    label(200, 230, 'Dung dịch copper(II) sulfate', 'Copper(II) sulfate solution', '#0369a1'),
    266
  );

  root.KL.registerLesson({
    id: 'p8-current-effects',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Cùng một dòng điện chạy qua dây dẫn, vì sao lại làm sôi nước, bật sáng đèn LED và mạ được kim loại?',
      en: 'How can the same electric current boil water, light up an LED, and plate metal onto a spoon?'
    },
    terms: [
      { vi: 'tác dụng nhiệt', en: 'thermal effect' },
      { vi: 'tác dụng phát sáng', en: 'light effect' },
      { vi: 'tác dụng hoá học', en: 'chemical effect' },
      { vi: 'tác dụng sinh lí', en: 'physiological effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Tác dụng nhiệt, phát sáng, hoá học, sinh lí', en: 'Heating, light, chemical and body effects' }, url: 'https://www.youtube.com/watch?v=ksfqKKLOlHg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các tác dụng của dòng điện', en: 'The effects of electric current' }, url: 'https://www.youtube.com/watch?v=vlJRQWlJoe0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tác dụng của dòng điện', en: 'Lesson on the effects of current' }, url: 'https://www.youtube.com/watch?v=gclp0Zc_xgA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tác dụng nhiệt và phát sáng của dòng điện', en: 'Heating and lighting effects of electric current' },
        url: 'https://www.youtube.com/results?search_query=heating+and+lighting+effects+of+electric+current+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Mạ đồng bằng dòng điện giải thích đơn giản', en: 'Copper electroplating chemical effect of current' },
        url: 'https://www.youtube.com/results?search_query=copper+electroplating+chemical+effect+of+electric+current'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Cùng chạy bằng dòng điện, nhưng ấm siêu tốc làm sôi nước, đèn LED phát sáng dịu mắt, còn trong xưởng cơ khí dòng điện giúp mạ lớp đồng sáng bóng lên chìa khoá.',
          en: 'Powered by electric current, a kettle boils water, an LED glows brightly, and a workshop coats keys with shiny copper.'
        },
        prompt: {
          vi: 'Vì sao cùng là dòng điện nhưng ở mỗi thiết bị lại tạo ra kết quả khác hẳn nhau?',
          en: 'Why does the same electric current produce such different results in each device?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Ba thiết bị dùng điện: ấm đun cắm vào ổ điện trên tường, đèn LED đang sáng và bể mạ đồng cho chiếc chìa khoá.',
            en: 'Three uses of electricity: a kettle plugged into a wall socket, a glowing LED, and a bath plating a key with copper.'
          }
        },
        options: [
          { text: { vi: 'Mỗi thiết bị tận dụng một tác dụng khác của dòng điện', en: 'Each device uses a different effect of current' } },
          { text: { vi: 'Mỗi thiết bị dùng một loại dòng điện riêng', en: 'Each device needs its own kind of current' } },
          { text: { vi: 'Khác nhau chỉ vì dòng điện ở mỗi thiết bị mạnh hay yếu', en: 'Only the strength of the current in each device differs' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Dòng điện gây ra nhiều tác dụng khác nhau như nhiệt, phát sáng, hoá học và sinh lí; kỹ sư thiết kế từng thiết bị để tận dụng tác dụng có ích.',
          en: 'Electric current produces thermal, light, chemical, and physiological effects; engineers design each device to harness the useful one.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn lần lượt bốn thiết bị. Đoán tác dụng của dòng điện trước, rồi đóng công tắc để kiểm tra.',
          en: 'Choose the four devices one by one. Guess the effect of the current first, then close the switch to check.'
        },
        widget: 'p8-current-effects/device-lab',
        tasks: [
          { id: 't-thermal', text: { vi: 'Bật ấm đun siêu tốc để quan sát tác dụng nhiệt.', en: 'Turn on the electric kettle to observe the thermal effect.' }, auto: true },
          { id: 't-light', text: { vi: 'Bật đèn LED để quan sát tác dụng phát sáng.', en: 'Turn on the LED bulb to observe the light effect.' }, auto: true },
          { id: 't-chemical', text: { vi: 'Bật bể mạ copper(II) sulfate và quan sát hai thỏi than.', en: 'Turn on the copper(II) sulfate bath and watch the two carbon rods.' }, auto: true },
          { id: 't-physio', text: { vi: 'Trong mô phỏng, bật máy kích thích cơ (y tế) để xem tác dụng sinh lí.', en: 'In the simulator, turn on the medical muscle stimulator to see the physiological effect.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tác dụng nhiệt làm nóng ấm đun, bàn là. Tác dụng phát sáng làm đèn LED sáng.', en: 'The thermal effect heats kettles and irons. The light effect makes LEDs glow.' },
                alt: { vi: 'Dây đốt nóng đỏ toả nhiệt và đèn LED đang sáng.', en: 'A red-hot heating wire and a glowing LED.' },
                svg: picThermalLight
              },
              {
                text: { vi: 'Tác dụng hoá học mạ kim loại lên cực âm. Tác dụng sinh lí tác động lên cơ và hệ thần kinh.', en: 'Chemical effect plates metal onto the negative pole. Physiological effect acts on muscles and nerves.' },
                alt: { vi: 'Bể mạ copper(II) sulfate với đồng bám lên thỏi than cực âm, và một máy trị liệu trong phòng khám.', en: 'A copper(II) sulfate bath with copper on the negative rod, and a treatment machine in a clinic.' },
                svg: picChemPhys
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn điện:** Không chạm dây hở, không thử ổ cắm 220 V hay đồ đang cắm điện. Điện lưới do người lớn xử lí; ở nhà chỉ dùng pin 1,5 V. Không bao giờ cho dòng điện chạy qua cơ thể.',
              en: '**Electrical safety:** Never touch bare wires, 220 V outlets, or plugged-in devices. Adults handle mains electricity; home tests use only 1.5 V batteries. Never pass a current through the body.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Chỉ bàn là, ấm đun mới nóng lên khi có dòng điện.** Sai. Dây dẫn thông thường có dòng điện chạy qua đều nóng lên ít nhiều. Máy tính dùng lâu cũng ấm.',
              en: '**Only irons and kettles warm up when current flows.** Wrong. Ordinary wires all warm up to some degree. A computer gets warm after long use too.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ce-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Mạch gồm nguồn điện, bóng đèn sợi đốt và hai thỏi than nhúng trong dung dịch copper(II) sulfate. Quan sát nào cho thấy tác dụng hoá học của dòng điện?', en: 'A circuit has a source, a filament lamp and two carbon rods dipped in copper(II) sulfate solution. Which observation shows the chemical effect of the current?' },
              explain: { vi: 'Trong một mạch có thể thấy nhiều tác dụng cùng lúc. Tác dụng hoá học nhận ra nhờ chất tách ra khỏi dung dịch. Thí nghiệm này do thầy cô làm.', en: 'One circuit can show several effects at once. The chemical effect is recognised by a substance separating from the solution. A teacher does this experiment.' },
              options: [
                {
                  text: { vi: 'Một thỏi than dần phủ lớp màu đỏ nâu', en: 'One carbon rod slowly gains a red-brown coat' },
                  feedback: { vi: 'Lớp đỏ nâu là đồng tách ra từ dung dịch. Có chất mới tách ra là tác dụng hoá học.', en: 'The red-brown coat is copper separated from the solution. A substance being separated out is the chemical effect.' },
                  correct: true
                },
                {
                  text: { vi: 'Bóng đèn sáng lên khi đóng công tắc', en: 'The lamp lights when the switch closes' },
                  feedback: { vi: 'Đèn sáng là tác dụng phát sáng của dòng điện.', en: 'A glowing lamp shows the light effect of the current.' }
                },
                {
                  text: { vi: 'Dây tóc của bóng đèn nóng lên rất nhanh', en: 'The filament in the lamp heats up fast' },
                  feedback: { vi: 'Dây tóc nóng lên là tác dụng nhiệt của dòng điện.', en: 'A hot filament shows the thermal effect of the current.' }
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
            vi: 'Sơ đồ bốn tác dụng của dòng điện: nhiệt, phát sáng, hoá học và sinh lí kèm ứng dụng tiêu biểu.',
            en: 'Concept map of the four effects of electric current: thermal, light, chemical, and physiological.'
          }
        },
        keyPoints: [
          { text: { vi: 'Tác dụng nhiệt làm nóng ấm đun, bàn là, nồi cơm.', en: 'Thermal effect heats kettles, irons, and cookers.' }, svg: picThermalLight, alt: { vi: 'Dây đốt nóng đỏ và đèn LED.', en: 'Heating coil and glowing LED.' } },
          { text: { vi: 'Đèn LED chỉ sáng khi dòng điện đúng chiều.', en: 'An LED lights only when current flows the right way.' }, svg: picHook, alt: { vi: 'Ấm đun, đèn LED và bể mạ đồng.', en: 'Kettle, LED bulb, and plating bath.' } },
          { text: { vi: 'Mạ điện dùng tác dụng hoá học: nối vật vào cực âm.', en: 'Electroplating uses chemical effect at the negative pole.' }, svg: picChemPhys, alt: { vi: 'Bể mạ copper(II) sulfate và máy trị liệu trong phòng khám.', en: 'A copper(II) sulfate bath and a treatment machine in a clinic.' } }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Ở bài Mạch điện con đã biết dòng điện trong mạch kín chạy từ cực dương, qua các thiết bị, về cực âm của nguồn. Đèn LED chỉ sáng khi được nối đúng chiều đó.',
              en: 'From Electric Circuits: in a closed loop, current goes from the positive pole through the devices to the negative pole of the source. An LED lights only when it is connected that way round.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ce-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Mạch điện: trong bể copper(II) sulfate, đồng đang bám lên thỏi than A. Thầy cô đảo hai cực nguồn điện. Đồng mới tách ra bám vào đâu?', en: 'Connecting to Electric Circuits: in a copper(II) sulfate bath, copper is coating carbon rod A. The teacher reverses the source. Where does newly separated copper go?' },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai thỏi than A và B nhúng trong dung dịch copper(II) sulfate. Thỏi A nối cực âm và có lớp màu đỏ nâu, thỏi B nối cực dương, công tắc đóng.',
                en: 'Carbon rods A and B stand in copper(II) sulfate solution. Rod A is joined to the negative pole and has a red-brown coat, rod B to the positive pole, with the switch closed.'
              }
            },
            explain: { vi: 'Đồng bám lên A cho biết A đang nối cực âm. Đảo nguồn thì B nối cực âm, nên đồng mới tách ra bám lên B.', en: 'Copper on A tells you A is on the negative pole. After the swap B is on the negative pole, so new copper goes onto B.' },
            options: [
                {
                  text: { vi: 'Chỉ bám lên thỏi than B', en: 'Only onto carbon rod B' },
                  feedback: { vi: 'Lúc đầu A nối cực âm. Đảo nguồn thì B nối cực âm, nên đồng mới bám lên B.', en: 'At first A was on the negative pole. After the swap B is, so new copper goes onto B.' },
                  correct: true
                },
                {
                  text: { vi: 'Vẫn bám lên thỏi than A', en: 'Still onto carbon rod A' },
                  feedback: { vi: 'Chỗ đồng bám phụ thuộc vào cực của nguồn, không phụ thuộc vào thỏi nào đã có đồng.', en: 'Where copper goes depends on the pole of the source, not on which rod already has copper.' }
                },
                {
                  text: { vi: 'Không bám lên thỏi nào nữa', en: 'No longer onto either rod' },
                  feedback: { vi: 'Đảo cực không làm hở mạch. Dòng điện vẫn chạy qua dung dịch, theo chiều ngược lại.', en: 'Reversing the poles does not open the circuit. Current still passes through the solution, the other way.' }
                }
              ]
          },
          {
            id: 'p8ce-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam viết vào vở: "Tác dụng nhiệt của dòng điện lúc nào cũng có ích, còn tác dụng sinh lí lúc nào cũng có hại". Câu này sai ở đâu?',
              en: 'Nam wrote: "The thermal effect is always useful, and the physiological effect is always harmful." Where is the mistake?'
            },
            explain: { vi: 'Hai chữ "lúc nào cũng" làm câu của Nam sai. Mỗi tác dụng có ích hay có hại là tuỳ nơi dùng và cách dùng.', en: 'The word "always" makes Nam’s sentence wrong. Whether an effect helps or harms depends on where and how it is used.' },
            options: [
                {
                  text: { vi: 'Cả hai đều có mặt lợi và hại tuỳ ứng dụng', en: 'Both have useful and harmful sides by use' },
                  feedback: { vi: 'Nhiệt có ích ở nồi cơm điện nhưng làm máy tính nóng quá mức. Tác dụng sinh lí nguy hiểm khi bị điện giật nhưng được dùng để chữa một số bệnh.', en: 'Heat is useful in a rice cooker but can overheat a computer. The physiological effect is dangerous in a shock, yet it is used to treat some illnesses.' },
                  correct: true
                },
                {
                  text: { vi: 'Tác dụng nhiệt luôn chỉ là hao phí chứ không ứng dụng được vào đồ gia dụng', en: 'The thermal effect is always wasted energy and has no useful home uses' },
                  feedback: { vi: 'Ấm đun, bàn là, nồi cơm điện đều khai thác tác dụng nhiệt có ích.', en: 'Kettles, irons, and rice cookers all rely on useful heating.' }
                },
                {
                  text: { vi: 'Dòng điện không có tác dụng sinh lí', en: 'Current has no physiological effect' },
                  feedback: { vi: 'Dòng điện đi qua cơ thể làm cơ co giật và ảnh hưởng tim, nên cần hết sức cẩn thận.', en: 'Current through the body causes muscle spasms and heart hazards, so safety is vital.' }
                }
              ]
          },
          {
            id: 'p8ce-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Trong xưởng mạ nickel, chiếc thìa đồng đã nối đúng cực âm nhưng thợ quên đóng công tắc. Ngâm thìa trong dung dịch muối nickel thì sao?', en: 'In a nickel-plating workshop, a copper spoon is correctly wired to the negative pole, but the worker forgets to close the switch. What happens to the spoon in the nickel salt solution?' },
            explain: { vi: 'Nối đúng cực là chưa đủ. Phải có dòng điện chạy qua dung dịch thì nickel mới tách ra bám lên thìa. Mạ điện dùng hoá chất, chỉ thợ và thầy cô được làm.', en: 'The right pole is not enough. Current must pass through the solution before nickel separates onto the spoon. Plating uses chemicals, so only workers and teachers do it.' },
            options: [
                {
                  text: { vi: 'Không có lớp nickel nào bám lên thìa', en: 'No nickel layer forms on the spoon' },
                  feedback: { vi: 'Mạch hở nên không có dòng điện qua dung dịch. Không có dòng điện thì không có tác dụng hoá học của dòng điện.', en: 'The circuit is open, so no current passes through the solution. Without current there is no chemical effect of current.' },
                  correct: true
                },
                {
                  text: { vi: 'Lớp nickel vẫn bám, chỉ mỏng hơn', en: 'Nickel still forms, only a thinner layer' },
                  feedback: { vi: 'Công tắc mở thì dòng điện bằng 0, không phải yếu đi.', en: 'With the switch open the current is zero, not just weaker.' }
                },
                {
                  text: { vi: 'Lớp nickel vẫn bám, chỉ lâu hơn', en: 'Nickel still forms, it just takes longer' },
                  feedback: { vi: 'Ngâm lâu cũng không thay được dòng điện.', en: 'A longer soak cannot replace the current.' }
                }
              ]
          },
          {
            id: 'p8ce-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Giả sử hai đèn sáng như nhau, nhiệt kế đặt cách đều. Sau 10 phút, số chỉ tăng 1 °C cạnh đèn LED, 8 °C cạnh đèn sợi đốt. Kết luận nào đúng?', en: 'Suppose two lamps are equally bright, with thermometers at equal distances. After 10 minutes, the reading rises 1 °C near the LED and 8 °C near the filament lamp. Which conclusion is right?' },
            explain: { vi: 'Hai đèn sáng như nhau nhưng đèn sợi đốt toả nhiều nhiệt hơn, tức là hao phí nhiều hơn. Vì vậy nên thay bằng đèn LED.', en: 'The lamps are equally bright, but the filament lamp gives off more heat, which means more waste. That is a reason to switch to LEDs.' },
            options: [
                {
                  text: { vi: 'Đèn LED toả nhiệt ít hơn đèn sợi đốt', en: 'The LED gives off less heat' },
                  feedback: { vi: 'Cùng độ sáng, cùng khoảng cách và thời gian, chỗ cạnh đèn LED ấm lên ít hơn.', en: 'With equal brightness, distance and time, the spot near the LED warms up less.' },
                  correct: true
                },
                {
                  text: { vi: 'Đèn LED không toả ra chút nhiệt nào', en: 'The LED gives off no heat at all' },
                  feedback: { vi: 'Cạnh đèn LED vẫn tăng 1 °C, nên đèn LED cũng có tác dụng nhiệt.', en: 'It still warmed by 1 °C near the LED, so the LED has a thermal effect too.' }
                },
                {
                  text: { vi: 'Đèn LED toả nhiệt nhiều hơn đèn sợi đốt', en: 'The LED gives off more heat' },
                  feedback: { vi: 'Số chỉ tăng nhiều hơn ở cạnh đèn sợi đốt: 8 °C so với 1 °C.', en: 'The larger rise is near the filament lamp: 8 °C against 1 °C.' }
                }
              ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về các tác dụng của dòng điện để giải thích thiết bị gia đình và đảm bảo an toàn.',
          en: 'Apply the effects of electric current to household devices and electrical safety.'
        },
        questions: [
          {
            id: 'p8ce-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Quạt điện chạy nhiều giờ thì động cơ ấm lên. Đó là biểu hiện của tác dụng nào của dòng điện, và ở quạt thì có ích không?', en: 'After an electric fan runs for hours, its motor becomes warm. Which effect of current is this, and is it useful in a fan?' },
            explain: { vi: 'Dòng điện chạy qua cuộn dây làm động cơ nóng lên: đó là tác dụng nhiệt. Quạt cần quay chứ không cần nóng, nên phần nhiệt này là hao phí. Không chạm vào quạt đang cắm điện; khi cần lau, nhờ người lớn rút điện trước.', en: 'Current in the coils warms the motor: that is the thermal effect. A fan needs to spin, not to heat, so this heat is wasted. Never touch a fan that is plugged in; when it needs cleaning, ask an adult to unplug it first.' },
            options: [
                {
                  text: { vi: 'Tác dụng nhiệt, là phần hao phí không có ích', en: 'Thermal effect, unwanted wasted heat here' },
                  feedback: { vi: 'Chính xác: thiết bị nào có dòng điện cũng toả ít nhiều nhiệt; quạt có khe thoáng để thoát phần nhiệt hao phí này.', en: 'Spot on: current always produces some heat, so fans have vents to release this wasted heat.' },
                  correct: true
                },
                {
                  text: { vi: 'Tác dụng nhiệt có ích vì động cơ cần nóng lên mới quay đủ tốc độ', en: 'Useful thermal effect since the motor must heat up to spin at full speed' },
                  feedback: { vi: 'Quạt dùng để làm mát không khí; động cơ quá nóng còn làm giảm tuổi thọ quạt.', en: 'Fans are meant to cool air; overheating actually shortens the motor’s lifespan.' }
                },
                {
                  text: { vi: 'Do ma sát cánh quạt, không do dòng điện', en: 'Only blade friction, not electric heat' },
                  feedback: { vi: 'Phần lớn nhiệt ở vỏ động cơ đến từ tác dụng nhiệt của dòng điện chạy qua cuộn dây bên trong.', en: 'Most of the motor warmth comes from the thermal effect of current in the wire coils.' }
                }
              ]
          },
          {
            id: 'p8ce-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong bệnh viện, chỉ bác sĩ và nhân viên y tế được đào tạo mới vận hành máy sốc điện phát một xung điện rất ngắn qua lồng ngực để cấp cứu bệnh nhân bị rung tim. Đây là ứng dụng của tác dụng nào?',
              en: 'In hospitals, only trained doctors and medical staff operate a defibrillator that sends one very short pulse through the chest to treat a dangerous heart rhythm. Which effect is applied?'
            },
            explain: {
              vi: 'Xung điện kiểm soát chặt chẽ tác động lên cơ tim để khôi phục nhịp đập bình thường là ứng dụng y học của tác dụng sinh lí. Thiết bị này chỉ dành cho nhân viên y tế được đào tạo; học sinh tuyệt đối không tự thử xung điện lên cơ thể.',
              en: 'A strictly controlled pulse acting on heart muscle to restore rhythm is a medical use of the physiological effect. Only trained medical staff may operate it; students must never test electric pulses on the body.'
            },
            options: [
              {
                text: { vi: 'Tác dụng sinh lí lên cơ tim người bệnh', en: 'Physiological effect on heart muscle' },
                feedback: { vi: 'Chuẩn xác: chỉ bác sĩ và nhân viên y tế mới được phép vận hành các thiết bị dùng tác dụng sinh lí.', en: 'Exact: only trained doctors and medical staff may operate devices using the physiological effect.' },
                correct: true
              },
              {
                text: { vi: 'Tác dụng nhiệt làm nóng mạnh lồng ngực để tim đập trở lại', en: 'Thermal effect heating the chest strongly to restart the heart' },
                feedback: { vi: 'Máy sốc tim dùng xung điện tác động lên cơ tim chứ không làm nóng lồng ngực.', en: 'A defibrillator uses an electrical pulse on heart muscle, not heat.' }
              },
              {
                text: { vi: 'Tác dụng hoá học trong mạch máu', en: 'Chemical effect inside blood' },
                feedback: { vi: 'Tác dụng hoá học dùng trong mạ điện hay tách kim loại, không dùng để kích nhịp tim.', en: 'Chemical effect is used for electroplating, not restoring heartbeats.' }
              }
            ]
          },
          {
            id: 'p8ce-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Kể tên 2 thiết bị điện trong nhà con dùng tác dụng nhiệt có ích và nêu 1 quy tắc an toàn khi ở gần thiết bị điện tại nơi ẩm ướt (như nhà tắm, bếp).',
              en: 'Name 2 home appliances that use the thermal effect usefully, and state 1 safety rule around electrical devices in damp places like bathrooms or kitchens.'
            },
            explain: {
              vi: 'Nhiều đồ gia dụng khai thác tác dụng nhiệt như ấm đun siêu tốc, bàn là, nồi cơm điện; nước làm tăng nguy cơ bị điện giật, nên để đồ điện xa nước, không chạm vào đồ đang cắm điện và để người lớn cắm, rút điện.',
              en: 'Appliances like kettles, irons, and rice cookers use useful heating; water increases the risk of a shock, so keep appliances away from water, do not touch plugged-in ones, and let adults plug and unplug them.'
            },
            model: {
              vi: 'Hai thiết bị dùng tác dụng nhiệt có ích: ấm đun siêu tốc và nồi cơm điện (hoặc bàn là, lò nướng). Quy tắc an toàn: để đồ điện xa nước, không chạm vào đồ đang cắm điện (tay ướt càng nguy hiểm), và để người lớn cắm, rút điện 220 V.',
              en: 'Two appliances using useful heating: electric kettle and rice cooker (or iron, toaster). Safety rule: keep appliances away from water, do not touch plugged-in ones (wet hands are even more dangerous), and let adults handle 220 V plugs and outlets.'
            },
            points: [
              { vi: 'Nêu đúng 2 thiết bị dùng tác dụng nhiệt (ấm đun, bàn là, nồi cơm...)', en: 'Names 2 appliances using useful heating (kettle, iron, cooker)' },
              { vi: 'Nêu 1 quy tắc an toàn (để xa nước, không chạm đồ đang cắm điện, người lớn rút điện)', en: 'States 1 concrete damp-area safety rule (away from water, no touching plugged-in devices, adults handle outlets)' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ce-r1',
            front: { vi: 'Bốn tác dụng chính của dòng điện trong Bài 23 là gì?', en: 'What are the four main effects of electric current in Lesson 23?' },
            back: { vi: 'Tác dụng nhiệt, tác dụng phát sáng, tác dụng hoá học và tác dụng sinh lí.', en: 'Thermal effect, light effect, chemical effect, and physiological effect.' }
          },
          {
            id: 'p8ce-r2',
            front: { vi: 'Nêu hai ưu điểm nổi bật của đèn LED so với đèn sợi đốt.', en: 'Give two key advantages of LED bulbs over filament bulbs.' },
            back: { vi: 'Tiết kiệm điện (ít toả nhiệt hao phí) và tuổi thọ rất cao so với đèn sợi đốt.', en: 'Energy-saving (very little wasted heat) and much longer lifespan than filament bulbs.' }
          },
          {
            id: 'p8ce-r3',
            front: { vi: 'Khi mạ đồng trong dung dịch copper(II) sulfate, vật cần mạ nối cực nào?', en: 'In copper(II) sulfate electroplating, which terminal connects to the object?' },
            back: { vi: 'Nối với cực âm (−) của nguồn điện.', en: 'Connect it to the negative (−) terminal of the power source.' }
          },
          {
            id: 'p8ce-r4',
            front: { vi: 'Tác dụng nhiệt có phải lúc nào cũng có ích không?', en: 'Is the thermal effect always useful?' },
            back: { vi: 'Không: có ích ở ấm đun, bàn là nhưng là hao phí ở quạt điện, máy tính, dây tải điện.', en: 'No: useful in kettles and irons, but wasted heat in fans, computers, and power lines.' }
          },
          {
            id: 'p8ce-r5',
            front: { vi: 'Vì sao không được chạm vào ổ cắm 220 V hay dây điện hở, nhất là khi tay ướt?', en: 'Why must you never touch a 220 V outlet or bare wire, especially with wet hands?' },
            back: { vi: 'Dòng điện lớn qua cơ thể gây co giật, ngừng thở và nguy hiểm tính mạng; mọi việc với điện lưới đều do người lớn xử lí.', en: 'Large current through the body causes shock, breathing arrest, and fatal injury; adults must handle mains electricity.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

/* [Gemini] Lô LO-2 — KHTN 8 KNTT, Chương V Bài 23 (Tác dụng của dòng điện). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: one outlet powering an electric kettle, LED desk lamp, and fan */
  var picHook = card(
    '<rect x="26" y="42" width="104" height="92" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    '<path d="M46,104 Q56,82 66,104 Q76,82 86,104 Q96,82 106,104" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    T(78, 162, 'Ấm đun', 'Kettle heats', { size: 18, weight: 700, fill: '#b91c1c' }) +
    '<rect x="148" y="42" width="104" height="92" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    '<circle cx="200" cy="88" r="22" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>' +
    T(200, 162, 'Đèn LED', 'LED glows', { size: 18, weight: 700, fill: '#b45309' }) +
    '<rect x="270" y="42" width="104" height="92" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>' +
    '<rect x="296" y="66" width="52" height="44" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="306" y="54" width="8" height="40" fill="#334155"/>' +
    '<rect x="330" y="54" width="8" height="40" fill="#c2410c"/>' +
    T(322, 162, 'Mạ đồng', 'Copper plating', { size: 18, weight: 700, fill: '#0369a1' }),
    208
  );

  /* 2. Why chain 1: Thermal & Light effects (Nichrome wire heating paper + LED) */
  var picThermalLight = card(
    '<rect x="16" y="20" width="176" height="130" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    '<path d="M36,96 Q50,68 64,96 Q78,68 92,96 Q106,68 120,96 Q134,68 148,96 Q162,68 176,96" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path d="M74,60 Q80,44 74,34 M104,60 Q110,44 104,34 M134,60 Q140,44 134,34" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>' +
    T(104, 180, 'Nhiệt: dây nóng lên', 'Thermal: wire heats', { size: 18, weight: 700, fill: '#b91c1c' }) +
    '<rect x="208" y="20" width="176" height="130" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    '<circle cx="296" cy="84" r="28" fill="#fde047" stroke="#d97706" stroke-width="3"/>' +
    '<path d="M296,36 V48 M252,58 L262,66 M340,58 L330,66 M246,84 H258 M334,84 H346" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>' +
    T(296, 180, 'Sáng: đèn LED 1 chiều', 'Light: 1-way LED', { size: 18, weight: 700, fill: '#b45309' }),
    218
  );

  /* 3. Why chain 2: Chemical (CuSO4 electroplating) & Physiological effects */
  var picChemPhys = card(
    '<rect x="16" y="20" width="176" height="130" rx="12" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>' +
    '<rect x="44" y="56" width="120" height="76" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="68" y="38" width="14" height="72" rx="2" fill="#334155"/>' +
    '<rect x="126" y="38" width="14" height="72" rx="2" fill="#c2410c"/>' +
    T(75, 34, '+', '+', { size: 18, weight: 800, fill: '#dc2626' }) +
    T(133, 34, '−', '−', { size: 18, weight: 800, fill: '#2563eb' }) +
    T(104, 180, 'Hoá: Cu bám cực −', 'Chem: Cu on − rod', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="208" y="20" width="176" height="130" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.5"/>' +
    '<path d="M226,86 H262 L274,52 L286,118 L298,86 H328 L340,52 L352,118 L364,86" fill="none" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(296, 180, 'Sinh lí: cơ và tim', 'Physio: nerves, heart', { size: 18, weight: 700, fill: '#6d28d9' }),
    218
  );

  /* 4. Summary map */
  var picSummary = card(
    '<rect x="56" y="10" width="288" height="50" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 35, '4 tác dụng của dòng điện', '4 effects of electric current', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<rect x="14" y="76" width="180" height="72" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    T(104, 102, 'Nhiệt: ấm, bàn là', 'Thermal: kettle, iron', { size: 18, weight: 700, fill: '#b91c1c' }) +
    '<rect x="206" y="76" width="180" height="72" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    T(296, 102, 'Phát sáng: đèn LED', 'Light: LED bulbs', { size: 18, weight: 700, fill: '#b45309' }) +
    '<rect x="14" y="160" width="180" height="72" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
    T(104, 186, 'Hoá học: mạ điện', 'Chemical: plating', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="206" y="160" width="180" height="72" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(296, 186, 'Sinh lí: y tế', 'Physio: medical', { size: 18, weight: 700, fill: '#6d28d9' }),
    248
  );

  /* 5. Connect figure linking p8-circuits (closed circuit & LED polarity) to p8-current-effects */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Bài Mạch điện: chiều dòng điện', 'Circuits lesson: current direction', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'Mạch kín: dòng đi từ + sang −', 'Closed loop: current + to −', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    T(200, 198, 'Đèn LED & bể mạ đều cần đúng cực', 'LED and plating both need right polarity', { size: 18, weight: 700, fill: '#b45309' }) +
    T(200, 252, 'Đảo cực → LED tắt, đổi cực mạ', 'Flip cell → LED off, swap rod', { size: 18, weight: 700, fill: '#92400e' }),
    298
  );

  root.KL.registerLesson({
    id: 'p8-current-effects',
    version: 1,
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
          vi: 'Cùng lấy điện từ mạch điện trong nhà, nhưng ấm siêu tốc lại làm sôi nước, đèn LED phát sáng dịu mắt, còn trong xưởng cơ khí dòng điện giúp mạ lớp đồng sáng bóng lên chìa khoá.',
          en: 'Drawing from the same electrical supply, a kettle boils water, an LED glows brightly, and a workshop coats keys with shiny copper.'
        },
        prompt: {
          vi: 'Vì sao cùng là dòng điện nhưng ở mỗi thiết bị lại tạo ra kết quả khác hẳn nhau?',
          en: 'Why does the same electric current produce such different results in each device?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Ba thiết bị dùng điện: ấm đun toả nhiệt, đèn LED phát sáng và bể mạ đồng bám lớp đồng trên cực âm.',
            en: 'Three electrical devices: a heating kettle, a glowing LED, and a copper electroplating bath.'
          }
        },
        options: [
          { text: { vi: 'Dòng điện có nhiều tác dụng; mỗi thiết bị khai thác một tác dụng chính', en: 'Current has multiple effects, and each device harnesses a main one' } },
          { text: { vi: 'Mỗi ổ cắm trong nhà cấp một loại hạt điện khác nhau', en: 'Each wall outlet supplies a different kind of electric particle' } },
          { text: { vi: 'Chỉ có ấm đun mới thật sự cần dòng điện chạy qua', en: 'Only the kettle actually needs electric current flowing through it' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Dòng điện gây ra nhiều tác dụng khác nhau như nhiệt, phát sáng, hoá học và sinh lí; kỹ sư thiết kế từng thiết bị để tận dụng tác dụng có ích.',
          en: 'Electric current produces thermal, light, chemical, and physiological effects; engineers design each device to harness the useful one.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn lần lượt bốn thiết bị rồi bấm Đóng công tắc để quan sát biểu hiện và gọi tên tác dụng chính của dòng điện.',
          en: 'Select each of the four devices and toggle the switch to observe the result and identify the main effect.'
        },
        widget: 'p8-current-effects/device-lab',
        tasks: [
          { id: 't-thermal', text: { vi: 'Bật ấm đun siêu tốc để quan sát tác dụng nhiệt.', en: 'Turn on the electric kettle to observe the thermal effect.' }, auto: true },
          { id: 't-light', text: { vi: 'Bật đèn LED để quan sát tác dụng phát sáng.', en: 'Turn on the LED bulb to observe the light effect.' }, auto: true },
          { id: 't-chemical', text: { vi: 'Bật bể mạ đồng CuSO4 để xem đồng bám vào cực âm.', en: 'Turn on the CuSO4 bath to see copper coat the negative rod.' }, auto: true },
          { id: 't-physio', text: { vi: 'Bật máy sốc điện tim để xem tác dụng sinh lí trong y học.', en: 'Turn on the defibrillator to see the medical physiological effect.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tác dụng nhiệt làm nóng ấm đun, bàn là. Tác dụng phát sáng giúp đèn LED sáng rõ, tiết kiệm điện.', en: 'Thermal effect heats kettles and irons. Light effect powers energy-saving LEDs.' },
                alt: { vi: 'Dây đốt nóng đỏ toả nhiệt và đèn LED phát sáng một chiều.', en: 'Glowing heating coil and a one-way glowing LED.' },
                svg: picThermalLight
              },
              {
                text: { vi: 'Tác dụng hoá học mạ kim loại lên cực âm. Tác dụng sinh lí tác động trực tiếp lên cơ và tim.', en: 'Chemical effect plates metal onto the negative pole. Physiological effect acts on muscles and heart.' },
                alt: { vi: 'Bể mạ đồng với đồng bám lên thỏi than cực âm và sóng nhịp tim của máy sốc điện.', en: 'Copper plating bath with copper on the negative rod and a defibrillator heartbeat wave.' },
                svg: picChemPhys
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn điện:** Không chạm dây hở, ổ cắm 220 V khi tay ướt vì dễ bị điện giật, co cơ, ngạt thở. Thí nghiệm ở nhà chỉ dùng pin 1,5 V cùng người lớn.',
              en: '**Electrical safety:** Never touch bare wires or 220 V outlets with wet hands—electric shock can be fatal. Home experiments use only 1.5 V batteries with an adult.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Dòng điện chỉ gây tác dụng nhiệt ở bàn là hay ấm đun.** Sai. Mọi dây dẫn có dòng điện chạy qua đều nóng lên ít nhiều; ở quạt hay máy tính, phần nhiệt này là hao phí cần tản nhiệt.',
              en: '**Current only heats up irons and kettles.** Wrong. Current warms every wire to some degree; in fans or computers, that extra heat is wasted energy that must be cooled.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ce-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi cho dòng điện chạy qua dung dịch muối đồng sunfat với hai thỏi than, lớp đồng màu đỏ nâu bám vào thỏi than nào?',
                en: 'When current passes through copper sulfate solution between two carbon rods, which rod gets coated with reddish-brown copper?'
              },
              explain: {
                vi: 'Trong thí nghiệm tác dụng hoá học của dòng điện với dung dịch muối đồng, lớp đồng tách ra bám lên thỏi than nối với cực âm của nguồn.',
                en: 'In copper sulfate electrolysis, copper metal deposits onto the carbon rod connected to the negative terminal.'
              },
              options: [
                {
                  text: { vi: 'Thỏi than nối với cực âm (−) của nguồn điện', en: 'The carbon rod connected to the negative (−) terminal' },
                  feedback: { vi: 'Chính xác: nhờ hiện tượng này, khi mạ kim loại người ta gắn vật cần mạ vào cực âm.', en: 'Exact: that is why electroplating attaches the object to be plated to the negative terminal.' },
                  correct: true
                },
                {
                  text: { vi: 'Thỏi than nối với cực dương (+) của nguồn điện', en: 'The carbon rod connected to the positive (+) terminal' },
                  feedback: { vi: 'Đồng bám vào cực âm chứ không bám vào cực dương.', en: 'Copper coats the negative electrode, not the positive one.' }
                },
                {
                  text: { vi: 'Đồng bám đều nhau lên cả hai thỏi than', en: 'Copper coats both carbon rods equally' },
                  feedback: { vi: 'Chỉ một cực — cực âm — được phủ lớp đồng tách ra từ dung dịch.', en: 'Only one electrode — the negative rod — receives the copper layer.' }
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
          { text: { vi: 'Đèn LED sáng một chiều, ít toả nhiệt và rất bền.', en: 'LEDs light one way, stay cool, and last long.' }, svg: picHook, alt: { vi: 'Ấm đun, đèn LED và bể mạ đồng.', en: 'Kettle, LED bulb, and plating bath.' } },
          { text: { vi: 'Mạ điện dùng tác dụng hoá học: nối vật vào cực âm.', en: 'Electroplating uses chemical effect at the negative pole.' }, svg: picChemPhys, alt: { vi: 'Bể mạ đồng và sóng nhịp tim.', en: 'Copper plating bath and heartbeat wave.' } }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Ở bài Mạch điện con đã biết dòng điện chạy theo một chiều xác định; chính chiều này quyết định đèn LED có sáng và cực nào được mạ đồng.',
              en: 'From Electric Circuits, current has a defined direction — which decides whether an LED lights up and which rod gets copper-plated.'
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
            prompt: {
              vi: 'Nối với bài Mạch điện: Lan lắp mạch gồm pin, công tắc và đèn LED đã đóng kín mạch nhưng đèn không sáng. Vì sao đổi ngược hai cực pin thì đèn lại sáng?',
              en: 'Connecting to Electric Circuits: Lan closed a circuit with a battery and LED, yet it stayed dark. Why did flipping the battery make it glow?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối kiến thức chiều dòng điện ở bài Mạch điện với tính chất chỉ cho dòng điện đi qua theo một chiều của đèn LED.',
                en: 'Diagram connecting current direction from Electric Circuits to one-way LED lighting and plating polarity.'
              }
            },
            explain: {
              vi: 'Đèn LED chỉ cho dòng điện chạy qua và phát sáng theo một chiều xác định; đảo ngược cực pin làm dòng điện chạy đúng chiều của LED.',
              en: 'An LED only conducts and lights up in one direction; reversing the battery aligns the current with the LED.'
            },
            options: [
              {
                text: { vi: 'Đèn LED chỉ sáng theo một chiều dòng điện', en: 'An LED only lights up in one direction' },
                feedback: { vi: 'Chuẩn rồi: cực dài của đèn LED cần nối về phía cực dương của nguồn điện.', en: 'Spot on: the longer LED leg connects toward the positive terminal of the cell.' },
                correct: true
              },
              {
                text: { vi: 'Đổi ngược cực pin làm pin tự tăng thêm năng lượng điện mạnh gấp đôi', en: 'Flipping the battery automatically doubles its electrical energy output' },
                feedback: { vi: 'Pin giữ nguyên điện áp; đổi cực chỉ làm đảo chiều dòng điện trong mạch.', en: 'Battery voltage stays unchanged; flipping only reverses the current direction.' }
              },
              {
                text: { vi: 'Đèn LED cần thời gian làm nóng dây tóc rồi mới sáng', en: 'The LED needed time to heat up a filament first' },
                feedback: { vi: 'Đèn LED không có dây tóc nung nóng như bóng sợi đốt.', en: 'LEDs do not use a glowing hot filament.' }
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
            explain: {
              vi: 'Cả hai vế đều quá cực đoan: nhiệt ở quạt hay dây tải điện là hao phí có hại, còn tác dụng sinh lí có kiểm soát trong máy sốc điện tim lại cứu sống người bệnh.',
              en: 'Both halves overgeneralize: heat in fans or power lines is wasted energy, while controlled medical defibrillation saves lives.'
            },
            options: [
              {
                text: { vi: 'Cả hai đều có mặt lợi và hại tuỳ ứng dụng', en: 'Both have useful and harmful sides by use' },
                feedback: { vi: 'Rất chính xác: nhiệt có ích ở ấm đun nhưng có hại ở máy tính; sinh lí nguy hiểm khi giật điện nhưng hữu ích trong máy sốc tim.', en: 'Well spotted: heat helps in kettles but hurts computers; physiological pulses are dangerous in shocks yet lifesaving in defibrillators.' },
                correct: true
              },
              {
                text: { vi: 'Tác dụng nhiệt lúc nào cũng chỉ gây hại chứ không ứng dụng được vào đâu', en: 'The thermal effect is always harmful and has no useful household applications' },
                feedback: { vi: 'Ấm đun, bàn là, nồi cơm điện đều khai thác tác dụng nhiệt có ích.', en: 'Kettles, irons, and rice cookers all rely on useful heating.' }
              },
              {
                text: { vi: 'Dòng điện hoàn toàn không có tác dụng sinh lí lên cơ thể', en: 'Electric current has no physiological effect on bodies' },
                feedback: { vi: 'Dòng điện đi qua cơ thể làm cơ co giật và ảnh hưởng tim, nên cần hết sức cẩn thận.', en: 'Current through the body causes muscle spasms and heart hazards, so safety is vital.' }
              }
            ]
          },
          {
            id: 'p8ce-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong xưởng mạ nickel chống gỉ cho chiếc thìa sắt, nếu thợ mạ lỡ nối chiếc thìa vào cực dương (+) thay vì cực âm (−) thì sao?',
              en: 'In a workshop nickel-plating an iron spoon, what happens if the worker accidentally connects the spoon to the positive (+) terminal?'
            },
            explain: {
              vi: 'Kim loại từ dung dịch muối chỉ bám lên vật nối với cực âm (−); nối nhầm sang cực dương (+) thì lớp mạ không bám lên thìa.',
              en: 'Metal ions from the bath deposit onto the negative (−) electrode; on the positive terminal, the spoon will not get plated.'
            },
            options: [
              {
                text: { vi: 'Lớp nickel không bám lên chiếc thìa sắt', en: 'The nickel layer will not coat the iron spoon' },
                feedback: { vi: 'Đúng rồi: muốn mạ kim loại lên vật nào thì phải nối vật đó vào cực âm (−).', en: 'Right: the object to be plated must always connect to the negative (−) terminal.' },
                correct: true
              },
              {
                text: { vi: 'Chiếc thìa được mạ lớp nickel dày gấp đôi', en: 'The spoon gets plated twice as thickly' },
                feedback: { vi: 'Ngược cực làm quá trình mạ không diễn ra trên chiếc thìa.', en: 'Reversing polarity prevents plating onto the spoon.' }
              },
              {
                text: { vi: 'Chiếc thìa tự phát sáng như bóng đèn LED', en: 'The spoon starts glowing like an LED' },
                feedback: { vi: 'Bể mạ hoạt động theo tác dụng hoá học, không biến thìa sắt thành đèn LED.', en: 'A plating bath uses the chemical effect, not LED light emission.' }
              }
            ]
          },
          {
            id: 'p8ce-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Vì sao đèn LED dần thay thế đèn sợi đốt trong chiếu sáng gia đình?',
              en: 'Why have LED bulbs largely replaced incandescent filament bulbs at home?'
            },
            explain: {
              vi: 'Đèn LED phát sáng trực tiếp, rất ít toả nhiệt hao phí nên tiết kiệm điện và có tuổi thọ cao hơn nhiều lần đèn sợi đốt.',
              en: 'LEDs emit light with very little wasted heat, saving electricity and lasting far longer than filament bulbs.'
            },
            options: [
              {
                text: { vi: 'Tiết kiệm điện, ít toả nhiệt và rất bền', en: 'Energy-saving, cool-running, and durable' },
                feedback: { vi: 'Chính xác: đèn LED có thể đạt tuổi thọ tới 100 000 giờ và mát hơn nhiều so với đèn sợi đốt.', en: 'Correct: LEDs can reach 100 000 hours of life while running much cooler.' },
                correct: true
              },
              {
                text: { vi: 'Đèn LED phát sáng mạnh hơn nhờ nung sợi dây tóc nóng hơn nhiều đèn sợi đốt', en: 'LEDs shine brighter by heating an internal filament much hotter than bulbs' },
                feedback: { vi: 'Đèn LED không dùng dây tóc nóng đỏ để phát sáng.', en: 'LEDs do not rely on a red-hot filament.' }
              },
              {
                text: { vi: 'Đèn LED hoạt động không cần bất kỳ nguồn điện nào', en: 'LEDs glow without needing any power source' },
                feedback: { vi: 'Đèn LED vẫn cần dòng điện chạy đúng chiều mới phát sáng.', en: 'LEDs still require electric current flowing in the right direction.' }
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
            prompt: {
              vi: 'Khi sử dụng quạt điện liên tục nhiều giờ, sờ nhẹ vào vỏ động cơ phía sau thấy ấm lên. Đó là biểu hiện của tác dụng nào và có ích hay không?',
              en: 'After running an electric fan for hours, the motor housing feels warm. Which effect is this, and is it useful here?'
            },
            explain: {
              vi: 'Dòng điện chạy qua cuộn dây động cơ gây tác dụng nhiệt làm nóng vỏ quạt; ở quạt điện, nhiệt toả ra là năng lượng hao phí không mong muốn.',
              en: 'Current warming the motor coils is the thermal effect; in a fan, that extra heat is unwanted wasted energy.'
            },
            options: [
              {
                text: { vi: 'Tác dụng nhiệt, là hao phí không có ích', en: 'Thermal effect, unwanted wasted heat' },
                feedback: { vi: 'Chính xác: thiết bị nào có dòng điện cũng toả ít nhiều nhiệt; quạt có khe thoáng để thoát phần nhiệt hao phí này.', en: 'Spot on: current always produces some heat, so fans have vents to release this wasted heat.' },
                correct: true
              },
              {
                text: { vi: 'Tác dụng hoá học của dòng điện giúp tự bôi trơn trục quay của quạt', en: 'Chemical effect of current that automatically lubricates the fan axle' },
                feedback: { vi: 'Không có dung dịch điện phân nào trong động cơ quạt; độ ấm đến từ tác dụng nhiệt.', en: 'There is no electrolyte bath in a fan motor; warmth comes from the thermal effect.' }
              },
              {
                text: { vi: 'Tác dụng nhiệt có ích vì quạt được thiết kế để sưởi ấm', en: 'Useful thermal effect since fans are meant to heat rooms' },
                feedback: { vi: 'Quạt dùng để làm mát không khí, không phải máy sưởi.', en: 'Fans are designed to move air for cooling, not to heat the room.' }
              }
            ]
          },
          {
            id: 'p8ce-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong bệnh viện, bác sĩ dùng máy sốc điện phát một xung điện rất ngắn qua lồng ngực để cấp cứu bệnh nhân bị rung tim. Đây là ứng dụng của tác dụng nào?',
              en: 'In hospitals, doctors use a defibrillator that sends one very short pulse through the chest to treat a dangerous heart rhythm. Which effect is applied?'
            },
            explain: {
              vi: 'Xung điện kiểm soát chặt chẽ tác động trực tiếp lên cơ tim để khôi phục nhịp đập bình thường là ứng dụng y học của tác dụng sinh lí.',
              en: 'A carefully controlled electrical pulse acting on heart muscle to restore rhythm is a medical use of the physiological effect.'
            },
            options: [
              {
                text: { vi: 'Tác dụng sinh lí của dòng điện', en: 'Physiological effect of electric current' },
                feedback: { vi: 'Chuẩn xác: ngoài cấp cứu tim, tác dụng sinh lí còn dùng trong điện châm và vật lí trị liệu dưới sự kiểm soát của bác sĩ.', en: 'Exact: under medical control, the physiological effect also helps in physical therapy.' },
                correct: true
              },
              {
                text: { vi: 'Tác dụng hoá học của dòng điện', en: 'Chemical effect of electric current' },
                feedback: { vi: 'Tác dụng hoá học dùng trong mạ điện hay tách kim loại, không dùng để kích nhịp tim.', en: 'Chemical effect is used for electroplating, not restoring heartbeats.' }
              },
              {
                text: { vi: 'Tác dụng phát sáng của dòng điện', en: 'Light effect of electric current' },
                feedback: { vi: 'Máy sốc tim dùng xung điện tác động lên cơ tim, không dùng ánh sáng.', en: 'A defibrillator uses an electric pulse on heart muscle, not light.' }
              }
            ]
          },
          {
            id: 'p8ce-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Kể tên 2 thiết bị điện trong nhà con dùng tác dụng nhiệt có ích và nêu 1 quy tắc an toàn khi dùng thiết bị điện ở nơi ẩm ướt (như nhà tắm, bếp).',
              en: 'Name 2 home appliances that use the thermal effect usefully, and state 1 safety rule for using electrical devices in damp places like bathrooms or kitchens.'
            },
            explain: {
              vi: 'Nhiều đồ gia dụng khai thác tác dụng nhiệt như ấm đun siêu tốc, bàn là, nồi cơm điện; nước dẫn điện làm tăng nguy cơ giật điện nên phải lau khô tay trước khi cắm hoặc bật công tắc.',
              en: 'Appliances like kettles, irons, and rice cookers use useful heating; water increases shock risk, so always dry hands before touching plugs or switches.'
            },
            model: {
              vi: 'Hai thiết bị dùng tác dụng nhiệt có ích: ấm đun siêu tốc và nồi cơm điện (hoặc bàn là, lò nướng). Quy tắc an toàn: luôn lau khô tay trước khi chạm vào phích cắm hay công tắc, không đặt thiết bị điện gần nước.',
              en: 'Two appliances using useful heating: electric kettle and rice cooker (or iron, toaster). Safety rule: always dry your hands before touching plugs or switches, and keep electrical devices away from water.'
            },
            points: [
              { vi: 'Nêu đúng 2 thiết bị dùng tác dụng nhiệt (ấm đun, bàn là, nồi cơm...)', en: 'Names 2 appliances using useful heating (kettle, iron, cooker)' },
              { vi: 'Nêu 1 quy tắc an toàn nơi ẩm ướt (tay khô, tránh nước, xa dây hở)', en: 'States 1 concrete damp-area safety rule (dry hands, avoid water)' }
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
            back: { vi: 'Tiết kiệm điện (ít toả nhiệt hao phí) và tuổi thọ rất cao (tới 100 000 giờ).', en: 'Energy-saving (very little wasted heat) and very long lifespan (up to 100 000 hours).' }
          },
          {
            id: 'p8ce-r3',
            front: { vi: 'Khi mạ điện, vật cần mạ phải nối với cực nào của nguồn?', en: 'In electroplating, which terminal must the object be connected to?' },
            back: { vi: 'Nối với cực âm (−) của nguồn điện.', en: 'Connect it to the negative (−) terminal of the power source.' }
          },
          {
            id: 'p8ce-r4',
            front: { vi: 'Tác dụng nhiệt có phải lúc nào cũng có ích không?', en: 'Is the thermal effect always useful?' },
            back: { vi: 'Không: có ích ở ấm đun, bàn là nhưng là hao phí ở quạt điện, máy tính, dây tải điện.', en: 'No: useful in kettles and irons, but wasted heat in fans, computers, and power lines.' }
          },
          {
            id: 'p8ce-r5',
            front: { vi: 'Vì sao không được chạm vào ổ cắm 220 V khi tay ướt?', en: 'Why must you never touch a 220 V outlet with wet hands?' },
            back: { vi: 'Tác dụng sinh lí của dòng điện đi qua cơ thể gây co giật cơ, ngạt thở và nguy hiểm tính mạng.', en: 'The physiological effect of current through the body causes muscle spasms, breathing arrest, and fatal shock.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

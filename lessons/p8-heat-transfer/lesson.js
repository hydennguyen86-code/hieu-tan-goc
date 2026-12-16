/* [Gemini] Lô LO-3 — KHTN 8 KNTT, Chương VI Bài 28 (Sự truyền nhiệt). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: metal pan on stove with wooden/plastic insulating handle */
  var picHook = card(
    '<rect x="68" y="76" width="150" height="66" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="218" y="96" width="118" height="22" rx="6" fill="#92400e" stroke="#78350f" stroke-width="2"/>' +
    '<path d="M110,166 Q120,146 130,166 M140,166 Q150,146 160,166 M170,166 Q180,146 190,166" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>' +
    T(143, 28, 'Thân kim loại: nóng', 'Metal body: hot', { size: 18, weight: 700, fill: '#b91c1c' }) +
    T(284, 152, 'Cán gỗ: mát', 'Wood handle: cool', { size: 18, weight: 700, fill: '#92400e' }),
    208
  );

  /* 2. Why chain 1: Copper rod with 5 wax-attached pins (a, b, c, d, e) falling in order from hot end A */
  var picConduction = (function () {
    var body = '<path d="M36,126 Q48,92 60,126 Q48,136 36,126 Z" fill="#f97316" stroke="#dc2626" stroke-width="2"/>' +
      '<rect x="40" y="66" width="320" height="18" rx="5" fill="#d97706" stroke="#92400e" stroke-width="2"/>';
    var xs = [104, 158, 212, 266, 320];
    var names = ['a', 'b', 'c', 'd', 'e'];
    xs.forEach(function (x, i) {
      var fallen = i === 0;
      body += '<line class="pin" x1="' + x + '" y1="' + (fallen ? 114 : 84) + '" x2="' + x + '" y2="' + (fallen ? 140 : 110) + '" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>';
      body += '<text x="' + x + '" y="56" text-anchor="middle" fill="#1e293b" font-size="18" font-weight="700">' + names[i] + '</text>';
    });
    body += '<path d="M96,30 H304 M294,23 L306,30 L294,37" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>';
    body += T(200, 178, 'Dẫn nhiệt: đinh rơi a → b → c → d → e', 'Conduction: pins fall a → b → c → d → e', { size: 18, weight: 700, fill: '#9a3412' });
    return card(body, 214);
  })();

  /* 3. Why chain 2: Convection in water (left) + Radiation through vacuum (right) */
  var picConvRad = card(
    /* Left: Convection beaker */
    '<rect x="16" y="20" width="174" height="128" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    '<path d="M103,128 V42 M95,54 L103,42 L111,54" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M54,48 V124 M46,112 L54,124 L62,112" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M152,48 V124 M144,112 L152,124 L160,112" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>' +
    T(103, 180, 'Đối lưu: chất lưu', 'Convection: fluids', { size: 18, weight: 700, fill: '#0369a1' }) +
    /* Right: Radiation Sun -> Earth */
    '<rect x="210" y="20" width="174" height="128" rx="10" fill="#0f172a"/>' +
    '<circle cx="248" cy="84" r="20" fill="#fde047"/>' +
    '<circle cx="348" cy="84" r="16" fill="#38bdf8"/>' +
    '<path d="M276,72 H322 M276,84 H322 M276,96 H322" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>' +
    T(297, 180, 'Bức xạ: chân không', 'Radiation: vacuum', { size: 18, weight: 700, fill: '#b45309' }),
    214
  );

  /* 4. Summary map: 3 modes of heat transfer */
  var picSummary = card(
    '<rect x="56" y="10" width="288" height="48" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 34, 'Ba cách truyền nhiệt', 'Three ways heat travels', { size: 18, weight: 800, fill: '#9a3412' }) +
    '<rect x="12" y="74" width="120" height="114" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    T(72, 108, 'Dẫn nhiệt', 'Conduction', { size: 18, weight: 700, fill: '#b91c1c' }) +
    T(72, 158, 'Chất rắn', 'Solids', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="140" y="74" width="120" height="114" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 108, 'Đối lưu', 'Convection', { size: 18, weight: 700, fill: '#0369a1' }) +
    T(200, 158, 'Lỏng & khí', 'Fluids', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="268" y="74" width="120" height="114" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    T(328, 108, 'Bức xạ', 'Radiation', { size: 18, weight: 700, fill: '#b45309' }) +
    T(328, 158, 'Chân không', 'Vacuum', { size: 18, weight: 700, fill: '#334155' }),
    206
  );

  /* 5. Connect figure linking p8-thermal-energy (faster molecules) to p8-heat-transfer (conduction) */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="110" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 46, 'Bài 26: Vật nóng → phân tử chạy nhanh', 'Lesson 26: Hotter → faster molecules', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 96, 'Động năng phân tử đầu nóng lớn hơn', 'Hot end has higher kinetic energy', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 128 V156 M193 147 L200 156 L207 147" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="160" width="368" height="114" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 192, 'Bài 28: Va chạm truyền năng lượng', 'Lesson 28: Collisions pass energy', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(200, 244, 'Nhiệt truyền từ nóng sang lạnh', 'Heat flows from hot to cold', { size: 18, weight: 700, fill: '#9a3412' }),
    290
  );

  root.KL.registerLesson({
    id: 'p8-heat-transfer',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao chảo làm bằng kim loại còn cán lại bằng gỗ, và nắng Mặt Trời đi qua khoảng chân không tới Trái Đất bằng cách nào?',
      en: 'Why do metal pans have wooden handles, and how does sunlight cross empty space to warm Earth?'
    },
    terms: [
      { vi: 'dẫn nhiệt', en: 'conduction' },
      { vi: 'đối lưu', en: 'convection' },
      { vi: 'bức xạ nhiệt', en: 'thermal radiation' },
      { vi: 'hiệu ứng nhà kính', en: 'greenhouse effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dẫn nhiệt, đối lưu và bức xạ nhiệt', en: 'Conduction, convection and radiation' }, url: 'https://www.youtube.com/watch?v=oQXNrbdHSpI' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sự truyền nhiệt', en: 'Lesson on heat transfer' }, url: 'https://www.youtube.com/watch?v=hBSQaYvwxp0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đối lưu và bức xạ trong đời sống', en: 'Convection and radiation in daily life' }, url: 'https://www.youtube.com/watch?v=ubpxUz2Zt88' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phân biệt dẫn nhiệt, đối lưu và bức xạ nhiệt', en: 'Conduction convection and radiation middle school' },
        url: 'https://www.youtube.com/results?search_query=conduction+convection+and+radiation+middle+school+science'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hiệu ứng nhà kính và bức xạ Mặt Trời', en: 'Greenhouse effect thermal radiation explained' },
        url: 'https://www.youtube.com/results?search_query=greenhouse+effect+thermal+radiation+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi mẹ đang chiên trứng, lòng chảo bằng nhôm nóng bỏng tay nhưng cán chảo bọc gỗ hoặc nhựa vẫn đủ mát để cầm.',
          en: 'While frying eggs, the aluminum pan becomes scorching hot, yet its wooden or plastic handle stays cool enough to hold.'
        },
        prompt: {
          vi: 'Vì sao chảo và cán chảo làm từ hai vật liệu khác hẳn nhau như vậy?',
          en: 'Why are the pan body and its handle made from two very different materials?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Chiếc chảo thân kim loại đặt trên bếp nóng nhưng cán bằng gỗ vẫn mát.',
            en: 'A metal pan over heat with a cool wooden handle.'
          }
        },
        options: [
          { text: { vi: 'Kim loại dẫn nhiệt tốt để nấu chín, còn gỗ cách nhiệt để không bỏng tay', en: 'Metal conducts heat well for cooking, while wood insulates your hand' } },
          { text: { vi: 'Gỗ dẫn nhiệt nhanh hơn kim loại nên đẩy hết nhiệt ra ngoài không khí', en: 'Wood conducts heat faster than metal and pushes all heat into the air' } },
          { text: { vi: 'Nhiệt từ bếp chỉ đi lên thân chảo chứ không bao giờ lan sang cán', en: 'Heat from the stove only enters metal and can never move sideways' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nhôm dẫn nhiệt rất tốt (gấp 8 770 lần không khí) giúp thức ăn mau chín, còn gỗ dẫn nhiệt kém (chỉ gấp 7 lần không khí) nên cách nhiệt bảo vệ tay.',
          en: 'Aluminum conducts heat well (8 770 times better than air) to cook food quickly, while wood conducts poorly (only 7 times air) to protect your hand.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn lần lượt ba tình huống rồi chọn hình thức truyền nhiệt chính (Dẫn nhiệt, Đối lưu, Bức xạ nhiệt) để xem cách năng lượng nhiệt di chuyển.',
          en: 'Select each of the three situations and choose its main heat-transfer mode (Conduction, Convection, or Radiation) to see how heat moves.'
        },
        widget: 'p8-heat-transfer/heat-paths',
        tasks: [
          { id: 't-conduction', text: { vi: 'Chọn đúng cách truyền nhiệt cho thanh đồng hơ lửa.', en: 'Identify the main mode for the heated copper rod.' }, auto: true },
          { id: 't-convection', text: { vi: 'Chọn đúng cách truyền nhiệt khi đun nước từ đáy nồi.', en: 'Identify the main mode for heating water from below.' }, auto: true },
          { id: 't-radiation', text: { vi: 'Chọn đúng cách truyền nhiệt từ Mặt Trời tới Trái Đất.', en: 'Identify the main mode from the Sun to Earth.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dẫn nhiệt truyền năng lượng qua va chạm phân tử (chủ yếu ở chất rắn): đinh gắn sáp rơi lần lượt a → e.', en: 'Conduction passes energy via molecular collisions (mainly solids): wax pins drop in order a → e.' },
                alt: { vi: 'Thanh đồng hơ nóng đầu trái với 5 chiếc đinh a, b, c, d, e rơi lần lượt từ trái sang phải.', en: 'Heated copper rod with 5 pins a, b, c, d, e dropping sequentially from left to right.' },
                svg: picConduction
              },
              {
                text: { vi: 'Đối lưu truyền nhiệt nhờ dòng chất lưu (lỏng, khí). Bức xạ nhiệt truyền bằng tia nhiệt, đi được qua chân không.', en: 'Convection carries heat via fluid currents (liquids, gases). Radiation uses thermal rays that cross vacuum.' },
                alt: { vi: 'Bình nước đối lưu có dòng nóng đi lên lạnh đi xuống và tia nhiệt từ Mặt Trời qua chân không tới Trái Đất.', en: 'Convection beaker with rising warm and sinking cool currents, plus solar rays crossing vacuum to Earth.' },
                svg: picConvRad
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn nhiệt:** Không chạm tay trần vào nồi, chảo, ấm đun hay thanh kim loại đang nóng để tránh bỏng. Dùng lót tay cách nhiệt khi nhấc nồi và không tự đốt lửa thí nghiệm ở nhà khi thiếu người lớn.',
              en: '**Heat safety:** Never touch hot pots, pans, kettles, or heated metal rods bare-handed. Use insulating potholders and never run flame experiments at home without an adult.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Chạm vào thìa kim loại thấy lạnh hơn thìa gỗ vì kim loại có nhiệt độ thấp hơn.** Sai. Cùng ở nhiệt độ phòng, hai thìa bằng nhiệt độ nhau; kim loại dẫn nhiệt ra khỏi tay nhanh hơn nên ta thấy lạnh.',
              en: '**A metal spoon feels colder than a wooden one because it is at a lower temperature.** Wrong. Both share room temperature; metal conducts heat away from your hand faster.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ht-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hình thức truyền nhiệt nào có thể truyền năng lượng từ Mặt Trời tới Trái Đất qua khoảng chân không?',
                en: 'Which mode of heat transfer carries energy from the Sun to Earth across the vacuum of space?'
              },
              explain: {
                vi: 'Chỉ bức xạ nhiệt truyền bằng tia nhiệt mới đi được qua chân không; dẫn nhiệt và đối lưu đều cần môi trường vật chất.',
                en: 'Only thermal radiation travels through a vacuum; conduction and convection both require matter.'
              },
              options: [
                {
                  text: { vi: 'Bức xạ nhiệt', en: 'Thermal radiation' },
                  feedback: { vi: 'Chính xác: tia nhiệt có thể truyền thẳng qua chân không mà không cần không khí hay chất rắn.', en: 'Exact: thermal rays travel straight through empty space without air or solids.' },
                  correct: true
                },
                {
                  text: { vi: 'Dẫn nhiệt qua không gian', en: 'Conduction across empty space' },
                  feedback: { vi: 'Dẫn nhiệt cần va chạm giữa các phân tử, nên không xảy ra trong chân không.', en: 'Conduction requires particle collisions and cannot cross a vacuum.' }
                },
                {
                  text: { vi: 'Đối lưu của các luồng khí vũ trụ', en: 'Convection of space air currents' },
                  feedback: { vi: 'Khoảng không giữa Mặt Trời và khí quyển Trái Đất là chân không, không có chất lưu để đối lưu.', en: 'Space between the Sun and Earth’s atmosphere is a vacuum with no fluid for convection.' }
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
            vi: 'Sơ đồ ba cách truyền nhiệt: dẫn nhiệt (chất rắn), đối lưu (chất lỏng và khí), bức xạ nhiệt (truyền qua chân không).',
            en: 'Concept map of three heat transfer modes: conduction (solids), convection (fluids), and radiation (vacuum).'
          }
        },
        keyPoints: [
          { text: { vi: 'Kim loại dẫn nhiệt tốt; gỗ, len và không khí cách nhiệt.', en: 'Metals conduct heat well; wood, wool, and air insulate.' }, svg: picConduction, alt: { vi: 'Thanh đồng dẫn nhiệt làm 5 đinh rơi lần lượt.', en: 'Copper rod conducting heat to drop 5 pins in order.' } },
          { text: { vi: 'Đối lưu truyền nhiệt chủ yếu trong chất lỏng và chất khí.', en: 'Convection carries heat mainly in liquids and gases.' }, svg: picConvRad, alt: { vi: 'Dòng đối lưu trong nước và bức xạ Mặt Trời.', en: 'Convection loop in water and solar radiation.' } },
          { text: { vi: 'Mặt sẫm hấp thụ tia nhiệt; mặt sáng, nhẵn phản xạ tốt.', en: 'Dark surfaces absorb thermal rays; light smooth ones reflect.' }, svg: picHook, alt: { vi: 'Chảo kim loại dẫn nhiệt tốt và cán gỗ cách nhiệt.', en: 'Metal pan conducting heat with wooden insulating handle.' } }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Ở bài Năng lượng nhiệt và nội năng con đã biết vật nóng có phân tử chuyển động nhanh hơn; khi tiếp xúc, các va chạm truyền động năng đó sang vật lạnh hơn — chính là sự dẫn nhiệt.',
              en: 'From Thermal and Internal Energy, hotter objects have faster molecules; on contact, collisions pass that kinetic energy to cooler neighbors — which is conduction.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ht-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Năng lượng nhiệt và nội năng: khi nhúng đầu một chiếc thìa inox vào cốc nước sôi, vì sao một lát sau cán thìa cũng nóng lên?',
              en: 'Connecting to Thermal and Internal Energy: when you dip a metal spoon into boiling water, why does its handle warm up moments later?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối chuyển động phân tử Bài 26 với cơ chế va chạm dẫn nhiệt Bài 28 từ đầu nóng sang đầu lạnh.',
                en: 'Diagram connecting Lesson 26 molecular motion to Lesson 28 conduction via collisions.'
              }
            },
            explain: {
              vi: 'Các nguyên tử ở đầu thìa nhúng nước sôi chuyển động nhanh hơn, va chạm truyền bớt động năng cho các nguyên tử bên cạnh dọc theo cán thìa.',
              en: 'Atoms at the hot tip move faster and pass kinetic energy along the spoon handle through collisions.'
            },
            options: [
              {
                text: { vi: 'Nguyên tử va chạm truyền động năng dọc thân thìa', en: 'Atoms pass kinetic energy along the spoon by collisions' },
                feedback: { vi: 'Chuẩn xác: đó chính là cơ chế phân tử của hiện tượng dẫn nhiệt trong chất rắn.', en: 'Spot on: that is the microscopic mechanism of conduction in solids.' },
                correct: true
              },
              {
                text: { vi: 'Các nguyên tử inox ở đầu nóng chạy tự do thành dòng lên tận cán thìa', en: 'Metal atoms flow freely like liquid currents all the way up the handle' },
                feedback: { vi: 'Trong chất rắn, nguyên tử chỉ dao động quanh vị trí cố định chứ không di chuyển thành dòng đối lưu.', en: 'In a solid, atoms vibrate in place rather than flowing as convection currents.' }
              },
              {
                text: { vi: 'Nước sôi thấm ngược xuyên qua lớp kim loại đặc lên tới đầu cán thìa', en: 'Boiling water seeps straight through solid steel up to the handle tip' },
                feedback: { vi: 'Kim loại đặc không thấm nước; chỉ có năng lượng nhiệt truyền qua va chạm giữa các nguyên tử.', en: 'Solid steel is watertight; thermal energy travels by atomic collisions.' }
              }
            ]
          },
          {
            id: 'p8ht-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hải cầm một viên đá lạnh rồi bảo: "Tay mình lạnh buốt vì cái lạnh từ viên đá đang truyền sang tay". Phát biểu này sai ở đâu?',
              en: 'Hai holds an ice cube and says: "My hand feels freezing because cold is flowing from the ice into my hand." What is wrong with this claim?'
            },
            explain: {
              vi: 'Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn; tay ấm hơn viên đá nên nhiệt truyền từ tay sang làm tan đá, khiến tay mất nhiệt và thấy lạnh.',
              en: 'Heat always flows from warmer to cooler objects; your warm hand transfers heat to the ice, losing thermal energy and feeling cold.'
            },
            options: [
              {
                text: { vi: 'Nhiệt truyền từ tay ấm sang viên đá lạnh', en: 'Heat flows from the warm hand to the cold ice' },
                feedback: { vi: 'Rất chính xác: không có "dòng lạnh" truyền đi; tay lạnh vì đang truyền bớt năng lượng nhiệt cho viên đá.', en: 'Well spotted: cold does not flow; your hand feels cold because it loses heat to the ice.' },
                correct: true
              },
              {
                text: { vi: 'Viên đá truyền tia bức xạ lạnh trực tiếp làm đóng băng các đầu ngón tay', en: 'The ice cube shoots cold radiation rays straight into your fingertips' },
                feedback: { vi: 'Năng lượng nhiệt luôn đi từ vật có nhiệt độ cao hơn (tay) sang vật thấp hơn (đá).', en: 'Thermal energy always moves from higher temperature (hand) to lower temperature (ice).' }
              },
              {
                text: { vi: 'Không có sự truyền nhiệt nào xảy ra giữa bàn tay người và viên nước đá', en: 'No heat transfer takes place at all between your hand and the ice cube' },
                feedback: { vi: 'Có sự truyền nhiệt mạnh bằng dẫn nhiệt từ tay sang đá, nên đá mới tan nhanh trong lòng bàn tay.', en: 'Conduction transfers heat rapidly from hand to ice, which is why the ice melts.' }
              }
            ]
          },
          {
            id: 'p8ht-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong thí nghiệm đun ống nghiệm đựng nước có gắn viên sáp ở đáy, nếu ta chỉ hơ lửa ở gần miệng ống phía trên thì viên sáp ở đáy sẽ ra sao?',
              en: 'In a test tube of water with a wax piece at the bottom, what happens to the wax if you only heat the water near the top mouth?'
            },
            explain: {
              vi: 'Nước nóng ở trên nhẹ hơn nên nằm yên phía trên (không tạo dòng đối lưu đi xuống), còn nước dẫn nhiệt rất kém nên sáp ở đáy hầu như không chảy.',
              en: 'Hot water at the top stays on top (no downward convection), and water conducts heat poorly, so the bottom wax barely melts.'
            },
            options: [
              {
                text: { vi: 'Viên sáp ở đáy hầu như không bị nóng chảy', en: 'The bottom wax piece barely melts at all' },
                feedback: { vi: 'Đúng rồi: muốn đun sôi cả ống nước nhanh phải đun từ đáy để tạo dòng đối lưu.', en: 'Right: heating from below is needed to drive convection currents through the tube.' },
                correct: true
              },
              {
                text: { vi: 'Viên sáp ở đáy chảy tan ngay lập tức nhờ nước dẫn nhiệt cực nhanh', en: 'The bottom wax melts right away because water conducts heat super fast' },
                feedback: { vi: 'Nước dẫn nhiệt rất kém (chỉ gấp 25 lần không khí, kém đồng gần 700 lần).', en: 'Water is a poor conductor compared to metals.' }
              },
              {
                text: { vi: 'Dòng nước nóng tự chìm thẳng xuống đáy làm viên sáp chảy nhanh hơn', en: 'Hot water sinks straight down to the bottom and melts the wax faster' },
                feedback: { vi: 'Nước nóng nhẹ hơn nên nổi lên trên, không chìm xuống đáy.', en: 'Hot water is less dense, so it rises rather than sinking.' }
              }
            ]
          },
          {
            id: 'p8ht-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong hiệu ứng nhà kính khí quyển, vì sao các khí nhà kính như CO2 trong khí quyển làm bề mặt Trái Đất ấm lên?',
              en: 'In the atmospheric greenhouse effect, why do greenhouse gases such as CO2 keep Earth’s surface warm?'
            },
            explain: {
              vi: 'Bức xạ nhiệt mạnh từ Mặt Trời đi qua khí quyển làm nóng Trái Đất, còn bức xạ nhiệt yếu do Trái Đất phát ra bị khí quyển giữ lại và phản xạ ngược xuống.',
              en: 'Strong solar radiation passes through the atmosphere to warm Earth, while weaker thermal radiation emitted by Earth is trapped and reflected back.'
            },
            options: [
              {
                text: { vi: 'Cho bức xạ Mặt Trời đi qua nhưng giữ lại bức xạ yếu của Trái Đất', en: 'It lets sunlight in while trapping Earth’s weaker radiation' },
                feedback: { vi: 'Chính xác: giống hệt mái kính của nhà kính trồng cây giữ lại năng lượng Mặt Trời.', en: 'Exact: just like glass panes in a garden greenhouse trapping solar warmth.' },
                correct: true
              },
              {
                text: { vi: 'Khí CO2 tự bốc cháy liên tục trên bầu trời để toả thêm nhiệt xuống đất', en: 'CO2 gas burns continuously high in the sky to generate extra heat' },
                feedback: { vi: 'CO2 không cháy; nó hoạt động như tấm màn giữ lại bức xạ nhiệt yếu của Trái Đất.', en: 'CO2 does not burn; it absorbs and re-radiates Earth’s weak thermal radiation.' }
              },
              {
                text: { vi: 'Bầu khí quyển chặn toàn bộ bức xạ Mặt Trời không cho chiếu xuống đất', en: 'The atmosphere blocks all solar radiation from ever reaching the ground' },
                feedback: { vi: 'Phần lớn bức xạ nhiệt Mặt Trời vẫn đi xuyên qua khí quyển xuống bề mặt Trái Đất.', en: 'Most solar thermal radiation passes right through the atmosphere to the ground.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng ba hình thức truyền nhiệt để giải thích cách dùng phích giữ nhiệt, chọn trang phục và lắp đặt thiết bị trong nhà.',
          en: 'Apply conduction, convection, and radiation to thermos flasks, clothing choices, and home setup.'
        },
        questions: [
          {
            id: 'p8ht-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Mùa hè nắng gắt ở Việt Nam, vì sao mặc áo màu trắng hoặc màu sáng lại cảm thấy mát hơn mặc áo màu đen?',
              en: 'On hot sunny days, why does wearing a white or light-colored shirt feel cooler than wearing a black shirt?'
            },
            explain: {
              vi: 'Bề mặt sáng màu phản xạ tia nhiệt mạnh hơn và hấp thụ ít tia nhiệt hơn so với bề mặt sẫm màu.',
              en: 'Light-colored surfaces reflect thermal rays well and absorb far less radiation than dark surfaces.'
            },
            options: [
              {
                text: { vi: 'Áo sáng màu phản xạ tia nhiệt tốt và hấp thụ ít nhiệt hơn', en: 'Light shirts reflect thermal rays well and absorb less heat' },
                feedback: { vi: 'Tốt lắm: ngược lại, bình nước nóng năng lượng Mặt Trời lại sơn ống màu đen để hấp thụ tối đa tia nhiệt.', en: 'Great: by contrast, solar water-heater tubes are painted black to absorb maximum radiation.' },
                correct: true
              },
              {
                text: { vi: 'Vải màu trắng dẫn nhiệt từ ngoài nắng vào cơ thể nhanh hơn vải đen', en: 'White fabric conducts heat from sunlight into your skin much faster' },
                feedback: { vi: 'Nếu dẫn nhiệt từ ngoài nắng vào nhanh hơn thì áo trắng phải nóng hơn mới đúng.', en: 'Conducting outside heat faster would make a white shirt feel hotter, not cooler.' }
              },
              {
                text: { vi: 'Áo màu trắng tự tạo ra gió đối lưu lạnh bao quanh cơ thể người mặc', en: 'White shirts automatically generate cool convection breezes around you' },
                feedback: { vi: 'Áo không tự tạo gió; điểm khác biệt chính là khả năng phản xạ và hấp thụ tia bức xạ nhiệt.', en: 'Shirts do not create wind; the key difference is reflecting vs absorbing thermal radiation.' }
              }
            ]
          },
          {
            id: 'p8ht-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong ruột phích (bình thuỷ) giữ nước nóng, vì sao người ta hút không khí tạo lớp chân không giữa hai lớp thuỷ tinh và tráng bạc hai mặt đối diện?',
              en: 'Inside a vacuum thermos flask, why is there a vacuum between the two glass walls and a silver coating on their facing surfaces?'
            },
            explain: {
              vi: 'Lớp chân không ngăn dẫn nhiệt và đối lưu, còn hai mặt tráng bạc nhẵn sáng phản xạ tia nhiệt trở lại, giảm mất nhiệt do bức xạ.',
              en: 'The vacuum stops conduction and convection, while the shiny silvered walls reflect thermal rays back to minimize radiation loss.'
            },
            options: [
              {
                text: { vi: 'Chân không ngăn dẫn nhiệt và đối lưu; tráng bạc giảm mất nhiệt do bức xạ', en: 'Vacuum blocks conduction and convection; silver reduces radiation loss' },
                feedback: { vi: 'Chuẩn xác: kết hợp thêm nút đậy kín ngăn đối lưu ở miệng bình nên nước giữ nóng rất lâu.', en: 'Spot on: adding a tight stopper blocks convection at the mouth so water stays hot for hours.' },
                correct: true
              },
              {
                text: { vi: 'Lớp chân không giúp tăng đối lưu, còn tráng bạc để hấp thụ thật nhiều nhiệt', en: 'The vacuum boosts convection while the silver coating absorbs maximum heat' },
                feedback: { vi: 'Chân không loại bỏ hẳn không khí để chặn đối lưu, và mặt sáng bóng để phản xạ chứ không hấp thụ nhiệt.', en: 'A vacuum eliminates air to stop convection, and shiny silver reflects rather than absorbs heat.' }
              },
              {
                text: { vi: 'Chỉ để ruột phích nhẹ hơn và trông đẹp mắt hơn khi nhìn từ bên ngoài', en: 'Only to make the flask lighter to carry and look shinier from outside' },
                feedback: { vi: 'Cả hai chi tiết đều là thiết kế vật lí quan trọng để chặn cả ba con đường thất thoát nhiệt.', en: 'Both features are essential physics design choices to block all three heat-loss paths.' }
              }
            ]
          },
          {
            id: 'p8ht-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Khi lắp máy điều hoà làm mát phòng, thợ kỹ thuật thường lắp dàn lạnh ở sát trần nhà chứ không lắp sát sàn. Hãy giải thích bằng sự đối lưu của không khí.',
              en: 'Technicians mount air-conditioner cooling units high near the ceiling rather than near the floor. Explain why using air convection.'
            },
            explain: {
              vi: 'Không khí lạnh từ dàn lạnh phía trên nặng hơn nên chìm xuống dưới, đẩy không khí nóng nhẹ hơn ở dưới bay lên trên để tiếp tục được làm lạnh, tạo dòng đối lưu làm mát đều cả phòng.',
              en: 'Cool air from the high unit is denser and sinks downward, pushing warmer air up toward the unit to be cooled, forming a convection loop that cools the whole room.'
            },
            model: {
              vi: 'Lắp máy điều hoà ở trên cao để luồng không khí lạnh nặng hơn tự chìm xuống dưới, còn không khí nóng nhẹ hơn trong phòng bay lên trên gặp dàn lạnh. Dòng đối lưu liên tục này giúp cả căn phòng mát đều và nhanh hơn.',
              en: 'Mounting the AC high lets denser cool air sink downward while warmer room air rises to the cooling unit. This continuous convection loop cools the entire room evenly and efficiently.'
            },
            points: [
              { vi: 'Nêu được không khí lạnh ở trên chìm xuống, không khí nóng ở dưới bay lên', en: 'States cool air from above sinks while warm air below rises' },
              { vi: 'Kết luận tạo dòng đối lưu giúp làm mát đều cả căn phòng', en: 'Concludes this convection current cools the whole room evenly' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ht-r1',
            front: { vi: 'Dẫn nhiệt là gì? Nhóm chất nào dẫn nhiệt tốt nhất?', en: 'What is conduction? Which materials conduct heat best?' },
            back: { vi: 'Là truyền năng lượng trực tiếp qua va chạm phân tử; chất rắn (nhất là kim loại) dẫn nhiệt tốt nhất.', en: 'Direct energy transfer via particle collisions; solids (especially metals) conduct best.' }
          },
          {
            id: 'p8ht-r2',
            front: { vi: 'Đối lưu xảy ra chủ yếu ở những thể nào của chất?', en: 'In which states of matter does convection mainly occur?' },
            back: { vi: 'Trong chất lỏng và chất khí (chất lưu), nhờ dòng nóng đi lên và dòng lạnh đi xuống.', en: 'In liquids and gases (fluids), via rising warm currents and sinking cool currents.' }
          },
          {
            id: 'p8ht-r3',
            front: { vi: 'Bức xạ nhiệt có điểm gì đặc biệt so với dẫn nhiệt và đối lưu?', en: 'What makes thermal radiation unique compared to conduction and convection?' },
            back: { vi: 'Truyền bằng tia nhiệt và đi được cả trong chân không (như nắng Mặt Trời tới Trái Đất).', en: 'It travels as thermal rays and can cross a vacuum (like sunlight reaching Earth).' }
          },
          {
            id: 'p8ht-r4',
            front: { vi: 'Bề mặt sẫm màu xù xì và sáng màu nhẵn tương tác với tia nhiệt thế nào?', en: 'How do dark rough surfaces vs light smooth surfaces interact with thermal rays?' },
            back: { vi: 'Sẫm, xù xì hấp thụ tia nhiệt mạnh; sáng, nhẵn phản xạ tia nhiệt mạnh.', en: 'Dark rough surfaces absorb strongly; light smooth surfaces reflect strongly.' }
          },
          {
            id: 'p8ht-r5',
            front: { vi: 'Ba bộ phận giữ nhiệt chính của phích nước nóng ngăn hình thức truyền nhiệt nào?', en: 'How do a thermos’s three key features prevent heat loss?' },
            back: { vi: 'Chân không ngăn dẫn nhiệt & đối lưu; tráng bạc giảm bức xạ; nút kín ngăn đối lưu ra ngoài.', en: 'Vacuum blocks conduction & convection; silver reduces radiation; stopper blocks convection.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

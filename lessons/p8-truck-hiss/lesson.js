/* p8-truck-hiss — grade 8 physics extension lesson: compressed air brakes and the braking hiss.
 * Real-world facts & sources checked 2026-12-31:
 *   - Rhode Island DMV, CDL Manual Section 5: Air Brakes
 *     https://dmv.ri.gov/sites/g/files/xkgbur556/files/documents/manuals/Section5_Air_Brakes.pdf [trích]
 *     (compressor cuts in around 100 psi ≈ 690 kPa, cuts out around 125 psi ≈ 860 kPa above outside air;
 *      compressed air takes about half a second or more — >= 0.5 s — to travel to the wheels;
 *      spring brakes hold rear wheels when air pressure drops or parking control vents air).
 *   - Iowa DOT, Air Brake Manual
 *     https://iowadot.gov/media/326/download [trích]
 *     (service brake pedal opens valve; releasing pedal exhausts used air from chambers, creating the hiss).
 *   - Videos (verified 2027-01-01):
 *     VI: Thục Minh Review — https://www.youtube.com/watch?v=nrIBn6O5qRc
 *     EN: information desk — https://www.youtube.com/watch?v=kk9g6Z6Ev7o
 * Numbers in explore / practice / apply tasks are assumed ("giả sử") unless explicitly sourced.
 * All SVGs, questions, and interactive widgets are authored from scratch for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|Pa|kPa|m²|m|s|giây|phút|câu|lần|chặng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|Pa|kPa|m²|m|s|min|sentences|times|steps)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-truck-hiss/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b', SILVER = '#cbd5e1',
    AIR_COMP = '#f97316', AIR_OUT = '#38bdf8',
    MEMB = '#dc2626', SHOE = '#92400e',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626';

  function wrapSvg(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + body + '</svg>';
  }
  function lab(x, y, vi, en, opts) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), Object.assign({ size: 22, weight: 700, fill: INK }, opts || {}));
  }
  function same(x, y, txt, opts) {
    return KL.svg.t(x, y, txt, txt, Object.assign({ size: 22, weight: 700, fill: INK }, opts || {}));
  }

  /* ---------- Lesson SVGs (Rule 91: size >= 22, generous margins) ---------- */
  var figHook = wrapSvg(400, 256,
    D.path('M18,166 H382', GREY, 2.6) +
    D.truck(96, 66, { scale: 1.15, tank: true, hiss: true }) +
    lab(200, 26, 'Xe dừng rồi kêu xì', 'Truck stops and hisses', { fill: BLUE }) +
    same(338, 118, '?', { size: 38, weight: 800, fill: RED }) +
    lab(200, 214, 'Hơi xì từ đâu ra?', 'Where is the hiss from?', { fill: RED })
  );

  var figWhyCompress = wrapSvg(400, 252,
    lab(200, 26, 'Ép khí vô bình chứa', 'Pack air into tank', { fill: BLUE }) +
    D.rect(34, 88, 66, 62, '#e0f2fe', AIR_OUT, 2.2, 8) +
    D.airDots(40, 96, 54, 46, 1, false) +
    KL.svg.arrow(108, 119, 152, 119, LINE, 3.4) +
    D.rect(162, 84, 198, 70, '#cbd5e1', INK, 2.4, 24) +
    D.airDots(176, 94, 170, 50, 3, true) +
    lab(74, 206, 'Khí ngoài', 'Outside', { fill: LINE }) +
    lab(268, 206, 'Bình khí nén', 'Air tank', { fill: INK })
  );

  var figWhyChamber = wrapSvg(400, 252,
    lab(200, 26, 'Đẩy màng ép má phanh', 'Push shoes on wheel', { fill: BLUE }) +
    D.chamber(116, 126, 40, { dense: 3, pushed: true, forceArrow: true }) +
    D.brakeDrum(294, 126, 46, true) +
    lab(106, 208, 'Màng đỏ', 'Membrane', { fill: MEMB }) +
    lab(294, 208, 'Má phanh', 'Shoes', { fill: SHOE })
  );

  var figWhyHiss = wrapSvg(400, 252,
    lab(200, 26, 'Nhả chân: xả khí nén', 'Pedal up: vent air', { fill: BLUE }) +
    D.chamber(114, 120, 36, { dense: 1, pushed: false }) +
    KL.svg.arrow(114, 162, 114, 192, AIR_OUT, 3.4) +
    D.airDots(86, 196, 56, 18, 1, false) +
    D.brakeDrum(288, 120, 44, false) +
    lab(288, 206, 'Nhả bánh', 'Released', { fill: GREEN })
  );

  var figWhySpring = wrapSvg(400, 252,
    lab(200, 26, 'Đậu xe: lò xo ghì', 'Parked: spring holds', { fill: RED }) +
    D.chamber(114, 124, 38, { dense: 0, spring: true, pushed: true }) +
    D.brakeDrum(290, 124, 44, true) +
    lab(106, 208, 'Lò xo bung', 'Spring out', { fill: INK }) +
    lab(292, 208, 'Ghì bánh', 'Clamped', { fill: SHOE })
  );

  var figRealNum = wrapSvg(400, 212,
    lab(200, 24, 'Số liệu thật xe tải', 'Real truck numbers', { fill: BLUE }) +
    D.rect(16, 62, 368, 58, '#ffedd5', AIR_COMP, 2.2, 10) +
    lab(200, 86, '690 – 860 kPa', '690 – 860 kPa', { fill: '#9a3412' }) +
    D.rect(16, 132, 368, 58, '#e0f2fe', '#0284c7', 2.2, 10) +
    lab(200, 154, 'Tới bánh: từ 0,5 s', 'To wheels: 0.5 s up', { fill: '#0369a1' })
  );

  var figSummaryMap = wrapSvg(400, 236,
    lab(200, 24, 'Chuỗi thắng khí nén', 'Truck air-brake chain', { fill: BLUE }) +
    D.rect(16, 62, 176, 68, '#ffffff', AIR_COMP, 2, 10) +
    lab(104, 92, 'Nén vô bình', 'Pack tank', { fill: '#9a3412' }) +
    D.rect(208, 62, 176, 68, '#ffffff', MEMB, 2, 10) +
    lab(296, 92, 'Đẩy màng', 'Push sheet', { fill: MEMB }) +
    D.rect(16, 148, 176, 68, '#ffffff', '#0284c7', 2, 10) +
    lab(104, 178, 'Nhả: xì khí', 'Vent hiss', { fill: '#0369a1' }) +
    D.rect(208, 148, 176, 68, '#ffffff', SHOE, 2, 10) +
    lab(296, 178, 'Lò xo ghì', 'Spring hold', { fill: SHOE })
  );

  /* Check & Practice & Apply SVGs */
  var figC1 = wrapSvg(400, 252,
    lab(200, 26, 'Ống bánh sau bị thủng', 'Rear air line leaks', { fill: RED }) +
    D.chamber(112, 122, 36, { dense: 0, spring: true }) +
    D.path('M66,116 L54,98 M72,116 L78,96', AIR_OUT, 2.4, ' stroke-linecap="round"') +
    D.brakeDrum(272, 122, 42, false) +
    same(352, 128, '?', { size: 36, weight: 800, fill: RED }) +
    lab(200, 208, 'Bánh sau sẽ sao?', 'What happens next?', { fill: INK })
  );

  var figC2 = wrapSvg(400, 252,
    lab(200, 26, 'Nửa chân hay hết chân', 'Half vs full press', { fill: BLUE }) +
    D.rect(20, 74, 146, 86, '#ffffff', BLUE, 2, 10) +
    lab(93, 112, 'Nửa chân', 'Half press', { fill: BLUE }) +
    D.rect(182, 74, 146, 86, '#ffffff', AIR_COMP, 2, 10) +
    lab(255, 112, 'Hết chân', 'Full press', { fill: '#c2410c' }) +
    same(364, 126, '?', { size: 36, weight: 800, fill: RED }) +
    lab(200, 208, 'Thử sao công bằng?', 'Fair test setup?', { fill: INK })
  );

  var figP1 = wrapSvg(400, 252,
    lab(200, 26, 'Giữ áp suất, lực x2', 'Same pressure, 2x push', { fill: BLUE }) +
    D.chamber(86, 122, 28, { dense: 2, pushed: true }) +
    KL.svg.arrow(156, 122, 192, 122, LINE, 3.4) +
    D.rect(206, 78, 118, 88, '#ffffff', GREY, 2, 12, ' stroke-dasharray="5 3"') +
    same(265, 132, '?', { size: 38, weight: 800, fill: RED }) +
    lab(200, 208, 'Đổi gì ở tấm màng?', 'Change on membrane?', { fill: INK })
  );

  var figP2 = wrapSvg(400, 252,
    lab(200, 26, 'Xì một cái là hết hơi?', 'One hiss empties all?', { fill: RED }) +
    D.truck(54, 76, { scale: 1.22, tank: true, tankDots: true, hiss: true }) +
    same(344, 128, '?', { size: 38, weight: 800, fill: RED }) +
    lab(200, 208, 'Nam sai ở đâu?', 'Where is Nam wrong?', { fill: INK })
  );

  var figP3 = wrapSvg(400, 252,
    lab(200, 26, 'Bình cạn khí nén', 'Air tanks empty', { fill: BLUE }) +
    D.rect(40, 86, 118, 56, '#e2e8f0', INK, 2.2, 20) +
    same(99, 122, '0 kPa', { size: 22, fill: RED }) +
    KL.svg.arrow(170, 114, 210, 114, LINE, 3.4) +
    D.brakeDrum(268, 116, 38, true) +
    same(352, 124, '?', { size: 36, weight: 800, fill: RED }) +
    lab(200, 206, 'Sao chưa đi liền?', 'Why wait to roll?', { fill: INK })
  );

  var figP4 = wrapSvg(400, 256,
    lab(200, 26, 'Tổng lực 4 bầu phanh', 'Force of 4 chambers', { fill: BLUE }) +
    D.chamber(92, 122, 32, { dense: 3, pushed: true }) +
    D.rect(182, 68, 202, 108, '#ffffff', BLUE, 2, 10) +
    same(283, 102, '500 000 Pa', { size: 22, fill: INK }) +
    lab(283, 134, '0,02 m² × 4', '0.02 m² × 4', { fill: RED }) +
    lab(200, 212, 'Tổng lực = ? N', 'Total push = ? N', { fill: RED })
  );

  var figP5 = (function () {
    var s = lab(200, 32, 'Sắp 5 chặng đúng thứ tự', 'Order the 5 steps', { fill: BLUE });
    for (var i = 0; i < 5; i++) {
      var bx = 24 + i * 74;
      s += D.rect(bx, 74, 56, 56, '#ffffff', GREY, 2, 10);
      s += same(bx + 28, 110, String(i + 1), { size: 24, weight: 800, fill: INK });
      if (i < 4) s += KL.svg.arrow(bx + 60, 102, bx + 72, 102, LINE, 2.6);
    }
    return wrapSvg(400, 162, s);
  })();

  var figP6 = (function () {
    var rows = [
      { id: 'A', fill: 4, drop: 60 },
      { id: 'B', fill: 12, drop: 10 },
      { id: 'C', fill: 5, drop: 15 },
      { id: 'D', fill: 9, drop: 40 }
    ];
    var s = D.rect(16, 14, 368, 54, '#e2e8f0', LINE, 1.8, 8);
    s += lab(62, 36, 'Xe', 'Truck', { fill: INK });
    s += lab(180, 36, 'Bơm (ph)', 'Fill (m)', { fill: INK });
    s += lab(316, 36, 'Tụt kPa', 'Drop kPa', { fill: INK });
    rows.forEach(function (r, i) {
      var y = 76 + i * 42;
      s += '<rect x="16" y="' + y + '" width="368" height="34" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" class="trow" data-truck="' + r.id + '" data-fill="' + r.fill + '" data-drop="' + r.drop + '"/>';
      s += same(62, y + 24, r.id, { fill: INK });
      s += same(180, y + 24, String(r.fill), { fill: INK });
      s += same(316, y + 24, String(r.drop), { fill: INK });
    });
    return wrapSvg(400, 256, s);
  })();

  var figA1 = wrapSvg(400, 252,
    lab(200, 26, 'Hai xe buýt tắt máy', 'Two buses engine-off', { fill: BLUE }) +
    D.truck(20, 88, { scale: 0.88, tank: true }) +
    D.truck(192, 88, { scale: 0.88, tank: true, hiss: true }) +
    same(366, 128, '?', { size: 36, weight: 800, fill: RED }) +
    lab(200, 208, 'Xe phải xì nhỏ kéo dài', 'Right bus hisses on', { fill: RED })
  );

  var figA2 = wrapSvg(400, 252,
    lab(200, 26, 'Ống 2 m hay ống 10 m?', '2 m pipe vs 10 m pipe?', { fill: BLUE }) +
    D.rect(36, 72, 90, 18, SILVER, INK, 1.8, 4) +
    lab(90, 114, 'Ống 2 m', '2 m pipe', { fill: BLUE }) +
    D.rect(36, 160, 256, 18, SILVER, INK, 1.8, 4) +
    lab(164, 202, 'Ống 10 m', '10 m pipe', { fill: '#c2410c' }) +
    same(354, 128, '?', { size: 36, weight: 800, fill: RED })
  );

  /* Neutral greys/slate/red ONLY for a3 open-ended question */
  var figA3 = wrapSvg(400, 252,
    lab(200, 26, 'Trạm xe buýt đông', 'Busy bus stop', { fill: INK }) +
    D.rect(30, 74, 174, 68, '#e2e8f0', INK, 2.2, 8) +
    D.dot(74, 146, 18, '#334155', INK, ' stroke-width="2"') +
    D.dot(166, 146, 18, '#334155', INK, ' stroke-width="2"') +
    D.path('M18,166 H382', '#64748b', 2.4) +
    D.path('M246,166 V94', '#dc2626', 2.4, ' stroke-dasharray="5 4"') +
    D.dot(286, 112, 12, '#cbd5e1', INK, ' stroke-width="2"') +
    D.path('M286,124 V154 M274,136 H298 M286,154 L276,166 M286,154 L296,166', INK, 2.4, ' stroke-linecap="round"') +
    same(352, 128, '?', { size: 36, weight: 800, fill: RED }) +
    lab(200, 208, 'Con nói gì với em?', 'What do you tell them?', { fill: INK })
  );

  KL.registerLesson({
    id: 'p8-truck-hiss',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: q('Xe tải thắng lại: sao nghe xì một tiếng dài?', 'Trucks braking: what is that long hiss?'),
    summary: q('Bài mở rộng áp suất chất khí: giải thích tiếng xì khi xe tải, xe buýt thắng lại.',
      'Gas pressure extension: explain the long hiss heard when heavy trucks and buses brake.'),
    terms: [
      q('Khí nén', 'Compressed air'),
      q('Áp suất chất khí', 'Gas pressure'),
      q('Bầu phanh', 'Brake chamber'),
      q('Má phanh', 'Brake shoes')
    ],
    steps: {
      hook: {
        scenario: q('Đứng chờ đèn đỏ cạnh chiếc xe tải hay xe buýt vừa thắng dừng hẳn, ta hay nghe dưới gầm xe phát ra tiếng "xììì" dài như bánh bị thủng. Vậy mà lúc đèn xanh, các bánh xe vẫn tròn căng, xe chạy tiếp bình thường.',
          'Waiting at a traffic light beside a truck or bus that just braked to a halt, you often hear a long hiss underneath, like a punctured tyre. Yet on green, the tyres all look firm and the truck rolls on.'),
        figure: {
          svg: figHook,
          alt: q('Xe tải xanh nhìn ngang vừa dừng, dưới gầm có bình khí nén xám và luồng khí xì ra phía sau kèm dấu hỏi.',
            'Side view of a blue truck stopped with grey under-chassis air tank, hissing air puff, and a question mark.')
        },
        prompt: q('Theo con, tiếng xì dài dưới gầm xe tải lúc thắng lại đến từ đâu?',
          'Where do you think that long hiss under a braking truck comes from?'),
        options: [
          {
            text: q('Từ bánh xe tải bị xì bớt hơi cho nhẹ rồi tự bơm đầy lại khi chạy', 'From the truck tyres letting air out and refilling on the move'),
            correct: false,
            feedback: q('Bốn bánh xe vẫn tròn căng và tách riêng hẳn với đường xả khí ở gầm xe.', 'All four tyres stay firm and are completely separate from the under-chassis vent.')
          },
          {
            text: q('Từ khí nén vừa dùng trong hệ thống thắng được xả nhanh ra ngoài', 'From compressed air just used in the brake system venting outside'),
            correct: true,
            feedback: q('Hệ thống thắng xe tải dùng khí nén và xả phần khí vừa dùng ra ngoài lúc nhả thắng.', 'Truck brakes run on compressed air and vent the used air when the pedal releases.')
          },
          {
            text: q('Từ ống nước làm mát động cơ phun hơi nóng xuống mặt đường nhựa', 'From the engine cooling pipe spraying hot steam onto the tarmac'),
            correct: false,
            feedback: q('Tiếng xì vang lên đúng nhịp nhả chân thắng hoặc đậu xe, không phải hơi nước động cơ.', 'The hiss is timed with releasing the brake or parking, not engine cooling steam.')
          }
        ],
        reveal: q('Không phải bánh xe xì hơi. Xe tải nặng dùng khí nén áp suất cao để đẩy bầu phanh ép má phanh vào bánh xe. Đúng lúc tài xế nhả chân thắng hoặc kéo thắng đậu xe, phần khí nén vừa dùng được xả nhanh ra ngoài, tạo tiếng xì nghe rất rõ.',
          'It is not a flat tyre. Heavy trucks use high-pressure compressed air to push brake shoes against the wheels. When the driver releases the pedal or sets the parking brake, the used compressed air vents rapidly outside, making that crisp hiss.')
      },
      explore: {
        intro: q('Con thử hai trò chơi dưới đây với tình huống giả sử để đoán lực đẩy của bầu phanh và đọc dấu hiệu trên xe tải trước khi coi đáp án.',
          'Try these two games with assumed cases to predict brake-chamber push and read clues on a truck before checking the result.'),
        widget: 'p8-truck-hiss/lab',
        tasks: [
          {
            id: 'p8ph-t1', auto: true,
            text: q('Ở trò "Lực đẩy mạnh hơn hay yếu hơn?", đoán đúng ngay lần đầu ở 4 câu.',
              'In "Stronger or weaker push?", get 4 cases right on your first try.')
          },
          {
            id: 'p8ph-t2', auto: true,
            text: q('Ở trò "Dấu này nói gì?", đoán đúng ngay lần đầu ở 4 câu.',
              'In "What does this clue tell?", get 4 cases right on your first try.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: q('Máy nén ép không khí vô bình chứa dưới gầm tới áp suất cao hơn nhiều bên ngoài.',
                  'A compressor packs air into under-chassis tanks at much higher pressure than outside.'),
                svg: figWhyCompress,
                alt: q('Không khí ngoài chấm xanh thưa qua mũi tên vào bình trụ xám chứa chấm cam dày đặc.',
                  'Sparse blue outside-air dots arrowed into a grey cylinder packed with dense orange dots.')
              },
              {
                text: q('Đạp thắng mở van cho khí nén chạy tới bầu phanh, ép màng đỏ đẩy cần và má phanh.',
                  'Pressing the pedal sends compressed air to chambers, pushing red membranes, rods and shoes.'),
                svg: figWhyChamber,
                alt: q('Bầu phanh tròn có khí nén chấm cam đẩy màng đỏ cong sang phải, đẩy cần xám ép hai má phanh nâu.',
                  'Round chamber with orange compressed air bending a red membrane to push a grey rod and brown brake shoes.')
              },
              {
                text: q('Nhả chân thắng, van xả mở cho phần khí vừa dùng thoát nhanh ra ngoài, kêu tiếng xì.',
                  'Releasing the pedal vents the used air rapidly outside, producing the sharp hiss.'),
                svg: figWhyHiss,
                alt: q('Bầu phanh xả khí chấm xanh nhạt xuống dưới trong khi hai má phanh nâu tách khỏi vành bánh.',
                  'Brake chamber venting light-blue air downward while brown brake shoes move back from the wheel.')
              },
              {
                text: q('Khi đậu xe, tài xế kéo thắng đậu: lò xo mạnh trong bầu phanh bung ra, ghì chặt bánh sau.', 'When parking, the driver sets the parking brake: strong springs in the chambers push out and hold the rear wheels.'),
                svg: figWhySpring,
                alt: q('Bầu phanh hết khí nén, hai lò xo gấp khúc đẩy cần xám ép hai má phanh nâu giữ chặt bánh xe.',
                  'Empty brake chamber where zigzag springs push the rod and brown brake shoes tightly against the wheel.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Hai khung số liệu thật: máy nén bơm lại khoảng 690 kPa, nghỉ khoảng 860 kPa; khí chạy tới bánh khoảng nửa giây hoặc hơn.',
              'Two real-data boxes: compressor cuts in near 690 kPa, cuts out near 860 kPa; air takes at least 0.5 s to reach wheels.'),
            caption: q('Trên xe tải thật, máy nén thường bơm lại quanh 690 kPa, nghỉ quanh 860 kPa; khí nén cũng cần ít nhất nửa giây để chạy tới các bánh.',
              'On real trucks, the compressor cuts in near 690 kPa and out near 860 kPa; air also needs at least 0.5 s to reach the wheels.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm hay gặp: tiếng xì là bánh xe bị thủng', 'Common myth: the hiss means a punctured tyre'),
            text: q('Không phải. Hệ thống thắng có bình khí và van xả riêng; khí xì ra là khí vừa đẩy bầu phanh, hơi trong bánh xe vẫn nguyên.',
              'Not so. The brake system has its own tanks and exhaust; the hiss is used brake air, while tyre air stays intact.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm hay gặp: chân tài xế tự ép thẳng má phanh', 'Common myth: the driver’s foot squeezes the brake shoes'),
            text: q('Chân người không đủ sức ghì xe nặng hàng chục tấn. Bàn đạp chỉ mở van điều chỉnh áp suất; khí nén mới đẩy màng bầu phanh.',
              'A human leg cannot clamp a multi-tonne truck directly. The pedal only meters a valve; compressed air pushes the chamber.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn gần xe tải và xe buýt', 'Safety near trucks and buses'),
            text: q('Đừng đứng sát hay đi sát bánh và đầu xe buýt, xe tải vì tài xế rất khó thấy. Đợi xe dừng hẳn mới lên và không chui gầm.',
              'Never stand or walk close to truck or bus wheels and front ends where drivers cannot see you. Wait for a full stop and never crawl underneath.')
          },
          {
            type: 'check',
            question: {
              id: 'p8ph-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử ống dẫn khí tới bầu phanh bánh sau bị thủng lúc xe chạy chậm trong bãi và khí nén thoát gần hết. Điều gì xảy ra với bánh sau?',
                'Assume the air line to a rear brake chamber leaks while a truck rolls slowly in a yard and almost all air escapes. What happens to the rear wheels?'),
              figure: {
                svg: figC1,
                alt: q('Bầu phanh bánh sau bị xì khí từ ống dẫn bên trái, lò xo bên trong kèm dấu hỏi cạnh vành bánh.',
                  'Rear brake chamber losing air at the left pipe with internal springs and a question mark beside the wheel.')
              },
              options: [
                {
                  text: q('Bánh sau quay trơn mãi không dừng vì không còn gì đẩy được má phanh',
                    'The rear wheels spin freely forever because nothing can push the shoes'),
                  feedback: q('Trong bầu phanh bánh sau, ngoài khí nén ra còn có bộ phận nào đẩy được má phanh?', 'Inside a rear chamber, what else besides compressed air can push the shoes?')
                },
                {
                  text: q('Bánh sau tự ghì chậm lại vì mất khí nén giữ nên lò xo bung ép má phanh',
                    'The rear wheels clamp down as lost air lets springs push brake shoes'),
                  correct: true,
                  feedback: q('Khi áp suất khí nén tụt hẳn, lò xo mạnh không còn bị giữ nữa nên bung ra đẩy cần, ép má phanh ghì bánh sau lại.',
                    'Once air pressure drops away, the strong springs are no longer held back and push the shoes against the rear wheels.')
                },
                {
                  text: q('Bánh sau tự xẹp lép ngay lập tức vì hơi trong bánh xe nối chung ống này',
                    'The rear tyres go flat at once because tyre air shares this same pipe'),
                  feedback: q('Hơi trong bánh xe và khí nén của thắng có đi chung một đường không?', 'Do tyre air and brake air share one line?')
                },
                {
                  text: q('Bánh sau vẫn thắng y như cũ vì tài xế chỉ cần đạp mạnh chân hơn là bù được', 'The rear wheels brake as usual because the driver can just press harder'),
                  feedback: q('Bàn đạp thắng ép thẳng má phanh hay chỉ mở van cho khí nén đi?', 'Does the pedal press the shoes directly, or only open a valve for air?')
                }
              ],
              explain: q('Khi đường khí nén tới bầu phanh bánh sau mất áp suất, lò xo mạnh bên trong không còn bị giữ lại nên tự bung ra ép má phanh ghì bánh sau dừng lại.',
                'When rear brake air pressure drops away, the strong internal springs are released and clamp the brake shoes onto the rear wheels.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8ph-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử một thợ muốn thử xem đạp thắng sâu hơn có làm tiếng xì lúc nhả kéo dài hơn không. Cách thử nào công bằng nhất?',
                'Assume a mechanic wants to test whether pressing the brake deeper makes the release hiss last longer. Which test is fairest?'),
              figure: {
                svg: figC2,
                alt: q('Hai khung so sánh đạp nửa chân và đạp hết chân kèm dấu hỏi về cách thử công bằng.',
                  'Two boxes comparing half pedal press and full pedal press with a question mark on fair testing.')
              },
              options: [
                {
                  text: q('Cùng xe đậu yên, cùng áp suất đầu, đạp nửa và hết chân, thu âm đo giây, mỗi kiểu 5 lần',
                    'Same parked truck and start pressure, half vs full press, record hiss seconds, 5 times each'),
                  correct: true,
                  feedback: q('Giữ nguyên xe và áp suất ban đầu, chỉ đổi độ sâu đạp thắng rồi đo lặp lại 5 lần giúp so sánh kết quả đáng tin.',
                    'Keeping the truck and starting pressure fixed, changing only pedal depth and repeating 5 times makes the comparison reliable.')
                },
                {
                  text: q('Cho xe tải nhỏ đạp nửa chân trên dốc, xe buýt lớn đạp hết chân trên đường bằng rồi đoán tai',
                    'Have a small truck half-press downhill and a large bus full-press on flat ground, judged by ear'),
                  feedback: q('Nếu kết quả khác nhau thì do độ đạp, do loại xe hay do con dốc?', 'If the results differ, is it the pedal, the vehicle or the slope?')
                },
                {
                  text: q('Đạp nửa chân khi bình còn đầy khí, rồi đạp hết chân lúc bình sắp cạn khí và chỉ đo một lần',
                    'Half-press with a full tank, then full-press when nearly empty, measuring each case only once'),
                  feedback: q('Lúc bắt đầu, áp suất trong bình hai lần đạp có giống nhau không?', 'Was the tank pressure the same at the start of both presses?')
                },
                {
                  text: q('Hỏi tài xế xem theo cảm giác quen thuộc hằng ngày thì đạp sâu có kêu to hơn không khỏi đo',
                    'Ask a driver whether deeper presses feel louder from daily memory without timing any seconds'),
                  feedback: q('Nhớ lại bằng cảm giác thì có ra được số giây để so không?', 'Can a remembered feeling give you seconds to compare?')
                }
              ],
              explain: q('Phép thử công bằng phải dùng cùng một xe đậu yên, cùng áp suất bình ban đầu, chỉ đổi độ sâu đạp thắng (nửa chân và hết chân), thu âm đo số giây và lặp lại 5 lần mỗi kiểu.',
                'A fair test keeps the same parked truck and starting tank pressure, varies only pedal depth (half vs full), records duration in seconds, and repeats 5 times each.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap,
          alt: q('Bốn ô tóm tắt thắng khí nén: nén vô bình, đẩy màng đỏ, nhả chân xì khí, hết khí lò xo ghì.',
            'Four-box summary of air brakes: pack tank, push membrane, release hiss, spring hold on air loss.')
        },
        keyPoints: [
          {
            text: q('Bình dưới gầm chứa sẵn khí nén áp suất cao hơn bên ngoài.',
              'Under-chassis tanks store compressed air well above outside pressure.'),
            svg: figWhyCompress,
            alt: q('Bình trụ xám chứa chấm cam dày đặc.', 'Grey tank packed with dense orange dots.')
          },
          {
            text: q('Đạp thắng mở van cho khí nén đẩy màng bầu phanh ép má phanh.',
              'Pressing the pedal sends compressed air to push chamber membranes and shoes.'),
            svg: figWhyChamber,
            alt: q('Bầu phanh có khí nén đẩy màng đỏ và cần xám.', 'Brake chamber pushing red membrane and grey rod.')
          },
          {
            text: q('Nhả chân thắng xả phần khí vừa dùng ra ngoài, tạo tiếng xì.',
              'Releasing the pedal vents the used air outside, creating the hiss.'),
            svg: figWhyHiss,
            alt: q('Bầu phanh xả khí ra ngoài khi nhả chân thắng.', 'Brake chamber venting air when pedal lifts.')
          },
          {
            text: q('Kéo thắng đậu xe thì lò xo bung ra ghì bánh sau.', 'Setting the parking brake lets strong springs clamp the rear wheels.'),
            svg: figWhySpring,
            alt: q('Lò xo trong bầu phanh ép má phanh giữ bánh xe.', 'Chamber springs pressing brake shoes on the wheel.')
          }
        ],
        links: [
          {
            lesson: 'p8-pressure',
            note: q('Ôn lại cách áp suất và diện tích tạo ra lực ép lớn.',
              'Review how pressure and area combine to create a large force.')
          },
          {
            lesson: 'p8-fluid-pressure',
            note: q('Xem thêm cách chất lỏng và chất khí truyền áp suất theo mọi hướng.',
              'See more on how liquids and gases transmit pressure in all directions.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ph-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử giữ nguyên áp suất khí nén vào bầu phanh, kỹ sư muốn lực đẩy lên cần mạnh gấp đôi. Cần đổi gì ở tấm màng?',
              'Assume air pressure into a brake chamber stays the same, and engineers want double the push on the rod. What must change on the membrane?'),
            figure: {
              svg: figP1,
              alt: q('Bầu phanh mẫu bên trái chỉ mũi tên sang khung nét đứt có dấu hỏi bên phải để tìm cách tăng gấp đôi lực đẩy.',
                'Reference brake chamber on left arrowed to a dashed question box on right for doubling the push.')
            },
            options: [
              {
                text: q('Giảm diện tích tấm màng xuống một nửa để khí nén tập trung vào một chỗ hẹp hơn',
                  'Halve the membrane area so compressed air concentrates onto a narrower spot'),
                feedback: q('Áp suất như cũ mà chỗ bị ép hẹp lại thì tổng lực lớn lên hay nhỏ đi?', 'With the same pressure on a smaller area, does the total force grow or shrink?')
              },
              {
                text: q('Giữ nguyên diện tích tấm màng nhưng sơn lớp vỏ bầu phanh bên ngoài dày gấp đôi',
                  'Keep the membrane area unchanged but paint the outer chamber shell twice as thick'),
                feedback: q('Lớp sơn ngoài vỏ có chạm vào khí nén hay tấm màng bên trong không?', 'Does paint on the outside touch the air or the membrane inside?')
              },
              {
                text: q('Làm diện tích tấm màng rộng gấp đôi để khí nén ép lên bề mặt chịu lực lớn gấp đôi',
                  'Make the membrane area twice as wide so compressed air presses on double the area'),
                correct: true,
                feedback: q('Vì áp suất là lực ép trên mỗi đơn vị diện tích, giữ nguyên áp suất mà tăng diện tích lên gấp đôi sẽ cho lực đẩy gấp đôi.',
                  'Since pressure is force per unit area, keeping pressure fixed while doubling the pressed area doubles the push.')
              },
              {
                text: q('Làm ống dẫn khí từ bình chứa tới bầu phanh dài gấp đôi nhưng giữ nguyên tấm màng cũ',
                  'Make the air pipe from tank to chamber twice as long while keeping the old membrane'),
                feedback: q('Ống dài hơn có làm áp suất hay diện tích tấm màng đổi không?', 'Does a longer pipe change the pressure or the membrane area?')
              }
            ],
            explain: q('Áp suất là lực ép trên mỗi đơn vị diện tích. Khi áp suất khí nén giữ nguyên, muốn lực đẩy lên cần mạnh gấp đôi thì cần làm diện tích tấm màng rộng gấp đôi.',
              'Pressure is force per unit area. With air pressure held constant, doubling the membrane area doubles the push on the rod.')
          },
          {
            id: 'p8ph-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử nghe xe tải xì một tiếng ở ngã tư, Nam nói: "Xì vậy là hết sạch hơi trong xe rồi, lần tới tài xế khỏi thắng". Nam sai ở đâu?',
              'Assume a truck hisses once at a junction and Nam says: "That hiss emptied all the air, so it cannot brake next time." Where is Nam wrong?'),
            figure: {
              svg: figP2,
              alt: q('Xe tải xanh có bình khí nén chấm cam đầy dưới gầm vừa xả luồng hơi nhỏ kèm dấu hỏi.',
                'Blue truck with orange-dotted air tank underneath venting a small hiss puff and a question mark.')
            },
            options: [
              {
                text: q('Nam sai vì mỗi chiếc xe tải chỉ dùng khí nén một lần duy nhất rồi chuyển sang kéo dây',
                  'Nam is wrong because trucks use air once and then switch straight to mechanical cables'),
                feedback: q('Nếu chỉ dùng khí nén một lần thì xe cần mấy bình chứa dưới gầm để làm gì?', 'If air were used only once, why would the truck carry tanks underneath?')
              },
              {
                text: q('Nam sai vì tiếng xì đó là tiếng còi gió tự kêu lên khi tài xế bật đèn xi-nhan rẽ',
                  'Nam is wrong because that hiss is an air horn sounding whenever the turn indicator blinks'),
                feedback: q('Tiếng xì xảy ra đúng lúc tài xế làm gì với bàn đạp thắng?', 'What is the driver doing with the brake pedal just as the hiss sounds?')
              },
              {
                text: q('Nam sai vì khí xì ra là khí thải của động cơ, không dính gì tới hệ thống thắng của xe', 'Nam is wrong because that hiss is engine exhaust and has nothing to do with the brakes'),
                feedback: q('Khí thải động cơ có chờ đúng lúc nhả chân thắng mới thoát ra không?', 'Does engine exhaust wait for the brake pedal to lift before it comes out?')
              },
              {
                text: q('Nam sai vì chỉ phần khí vừa dùng ở bầu phanh thoát ra, bình chứa vẫn còn và máy nén bơm bù',
                  'Nam is wrong because only used chamber air vents while the tanks keep air and refill it'),
                correct: true,
                feedback: q('Mỗi lần nhả thắng chỉ xả lượng khí vừa nạp vô bầu phanh và đoạn ống; bình chứa còn dự trữ và máy nén tự bơm lại.',
                  'Each release vents only the air just sent to the chambers and lines; the tanks keep reserve air and the compressor refills them.')
              }
            ],
            explain: q('Tiếng xì khi nhả chân thắng chỉ xả phần khí vừa dùng ở bầu phanh và đoạn ống. Bình chứa dưới gầm vẫn còn khí nén dự trữ và máy nén tiếp tục bơm bù.',
              'The release hiss vents only the air just used in the chambers and lines. The under-chassis tanks keep reserve air and the compressor refills them.')
          },
          {
            id: 'p8ph-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử chiếc xe tải đậu trong bãi mấy ngày liền làm bình chứa cạn khí nén. Vì sao vừa nổ máy xong tài xế chưa cho xe chạy liền được?',
              'Assume a truck sits parked for days until its air tanks are empty. Why can the driver not pull away immediately after starting the engine?'),
            figure: {
              svg: figP3,
              alt: q('Bình khí nén ghi 0 kPa chỉ mũi tên sang bánh xe đang bị má phanh nâu ép chặt kèm dấu hỏi.',
                'Air tank showing 0 kPa arrowed to a wheel tightly clamped by brown brake shoes and a question mark.')
            },
            options: [
              {
                text: q('Vì khi bình cạn khí thì vô-lăng tự khoá cứng lại, máy nén phải thổi gió quay vô-lăng',
                  'Because empty tanks lock the steering wheel until the compressor blows air to free it'),
                feedback: q('Khí nén trong bài này đi tới vô-lăng hay tới bầu phanh?', 'In this lesson, does compressed air go to the steering wheel or the brake chambers?')
              },
              {
                text: q('Vì lò xo đang ghì chặt bánh sau, phải chờ máy nén bơm đủ áp suất đẩy lò xo lùi lại',
                  'Because springs still clamp rear wheels until the compressor builds enough air pressure'),
                correct: true,
                feedback: q('Không có khí nén đẩy lại thì lò xo trong bầu phanh vẫn ép chặt má phanh vào bánh sau; xe chỉ lăn bánh khi bình đủ áp suất.',
                  'Without compressed air pushing them back, the chamber springs keep the rear shoes clamped until tank pressure builds up.')
              },
              {
                text: q('Vì lúc bình cạn khí thì các bánh xe cũng xẹp hết hơi nên phải chờ bơm căng lại từng bánh',
                  'Because empty tanks mean the tyres also went flat and must be reinflated before moving'),
                feedback: q('Hơi trong bánh xe có lấy từ bình khí nén của thắng không?', 'Does tyre air come from the brake air tanks?')
              },
              {
                text: q('Vì máy vừa nổ còn nguội nên phải chờ máy ấm lên, chuyện này không dính tới khí nén', 'Because the engine is still cold and must warm up first, nothing to do with compressed air'),
                feedback: q('Bình đang cạn khí: lúc đó bộ phận nào đang giữ bánh sau?', 'The tanks are empty: what is holding the rear wheels right now?')
              }
            ],
            explain: q('Khi bình chứa cạn khí nén, lò xo mạnh trong bầu phanh vẫn ghì chặt bánh sau. Tài xế phải chờ máy nén bơm đủ áp suất để đẩy lò xo lùi lại trước khi chạy.',
              'With empty air tanks, strong chamber springs still clamp the rear wheels. The driver must wait for the compressor to build enough pressure to push them back.')
          },
          {
            id: 'p8ph-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử khí nén tạo áp suất 500 000 Pa ép đều lên tấm màng diện tích 0,02 m² ở mỗi bầu phanh. Tổng lực đẩy của 4 bầu phanh giống nhau là bao nhiêu niutơn?',
              'Assume compressed air at 500 000 Pa presses evenly on a 0.02 m² membrane in each brake chamber. What is the total push from 4 identical chambers in newtons?'),
            figure: {
              svg: figP4,
              alt: q('Bầu phanh có số liệu 500 000 Pa, diện tích màng 0,02 m² và 4 bầu phanh tìm tổng lực đẩy theo đơn vị N.',
                'Brake chamber showing 500 000 Pa, 0.02 m² membrane area, and 4 chambers asking for total force in N.')
            },
            answer: 40000,
            tolerance: 0,
            unit: q('N', 'N'),
            hint: q('Một bầu phanh đẩy được bao nhiêu niutơn? Có mấy bầu như vậy?', 'How many newtons does one chamber push with? How many chambers are there?'),
            wrongFeedback: q('Áp suất cho biết lực ép trên mỗi mét vuông; vậy 0,02 m² chịu bao nhiêu niutơn, rồi 4 bầu thì sao?', 'Pressure gives the force on each square metre; so how many newtons act on 0.02 m², and then on 4 chambers?'),
            explain: q('Mỗi bầu phanh tạo lực 500 000 × 0,02 = 10 000 N, nên 4 bầu giống nhau tạo tổng lực 10 000 × 4 = 40 000 N.',
              'Each chamber gives 500 000 × 0.02 = 10 000 N, so 4 identical chambers give 10 000 × 4 = 40 000 N.'),
            commonErrors: [
              {
                value: 10000,
                feedback: q('Con số này là của mấy bầu phanh? Đề hỏi mấy bầu?', 'How many chambers does this number cover? How many does the question ask for?')
              },
              {
                value: 2000000,
                feedback: q('Con đã dùng tới diện tích tấm màng chưa?', 'Have you used the membrane area yet?')
              },
              {
                value: 400000,
                feedback: q('Con tính lại 500 000 × 0,02: dấu phẩy nằm ở đâu?', 'Work out 500 000 × 0.02 again: where does the decimal point go?')
              }
            ]
          },
          {
            id: 'p8ph-p5',
            type: 'order',
            kind: 'explain',
            prompt: q('Sắp xếp 5 chặng từ lúc bơm bình tới lúc nghe tiếng xì khi xe tải thắng rồi nhả chân:',
              'Put these 5 steps in order from filling the tank to hearing the hiss after braking:'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống từ 1 đến 5 nối nhau bằng mũi tên.', 'Five blank numbered boxes from 1 to 5 linked by arrows.')
            },
            items: [
              { text: q('Máy nén ép không khí vô bình chứa dưới gầm xe tới áp suất cao', 'Compressor packs air into the under-chassis tank at high pressure') },
              { text: q('Tài xế đạp bàn đạp thắng để mở van dẫn khí nén ra đường ống', 'Driver presses the brake pedal to open the valve into the lines') },
              { text: q('Khí nén chạy tới bầu phanh và ép cong tấm màng bên trong', 'Compressed air reaches the brake chamber and pushes the membrane') },
              { text: q('Màng đẩy cần ép má phanh vào vành bánh làm xe chạy chậm lại', 'Membrane pushes the rod and brake shoes onto the wheel to slow down') },
              { text: q('Tài xế nhả chân, phần khí vừa dùng xả nhanh ra ngoài kêu tiếng xì', 'Driver lifts foot and the used air vents rapidly outside with a hiss') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Đúng thứ tự: nạp bình chứa → đạp thắng mở van → khí nén tới bầu phanh đẩy màng → màng đẩy cần ép má phanh → nhả chân xả khí kêu xì.',
              'Right order: fill tank → press pedal to open valve → air reaches chamber membrane → rod pushes brake shoes → release and vent air with a hiss.')
          },
          {
            id: 'p8ph-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử xưởng kiểm tra 4 xe tải: xe đạt chuẩn phải bơm đầy bình trong không quá 6 phút và tụt áp không quá 20 kPa. Xe nào đạt?', 'Suppose a workshop checks 4 trucks: a pass needs fill time at most 6 min and pressure drop at most 20 kPa. Which truck passes?'),
            figure: {
              svg: figP6,
              alt: q('Bảng 4 xe A, B, C, D: A bơm 4 phút tụt 60 kPa; B bơm 12 phút tụt 10 kPa; C bơm 5 phút tụt 15 kPa; D bơm 9 phút tụt 40 kPa.',
                'Table of 4 trucks A, B, C, D: A 4 min / 60 kPa; B 12 min / 10 kPa; C 5 min / 15 kPa; D 9 min / 40 kPa.')
            },
            options: [
              {
                text: q('Xe A vì bơm đầy bình nhanh nhất trong cả bốn xe',
                  'Truck A because it fills the tank fastest of all four'),
                feedback: q('Xe A bơm nhanh, còn mức tụt áp thì có đạt không?', 'Truck A fills fast, but does its pressure drop pass?')
              },
              {
                text: q('Xe B vì mức tụt áp suất sau kiểm tra là nhỏ nhất',
                  'Truck B because its pressure drop after testing is smallest'),
                feedback: q('Xe B tụt áp ít, còn thời gian bơm thì có đạt không?', 'Truck B loses little pressure, but does its fill time pass?')
              },
              {
                text: q('Xe C vì bơm trong 5 phút và chỉ tụt 15 kPa, đạt cả hai mốc',
                  'Truck C because 5 min fill and 15 kPa drop pass both limits'),
                correct: true,
                feedback: q('Xe C bơm 5 phút (không quá 6) và tụt 15 kPa (không quá 20), là xe duy nhất đạt cả hai điều kiện.', 'Truck C fills in 5 min (at most 6) and drops 15 kPa (at most 20), the only truck to pass both.')
              },
              {
                text: q('Xe D vì cả hai con số đều nằm vào khoảng giữa của bảng số liệu', 'Truck D because both numbers sit near the middle of the table'),
                feedback: q('Con so từng số của xe D với hai mức yêu cầu: có số nào đạt không?', 'Compare each number for truck D with the two limits: does either pass?')
              }
            ],
            explain: q('Xe A tụt 60 kPa (vượt 20 kPa), xe B bơm 12 phút (vượt 6 phút), xe D vượt cả hai mức. Chỉ xe C (5 phút, tụt 15 kPa) đạt cả hai điều kiện.',
              'Truck A drops 60 kPa (over 20 kPa), truck B takes 12 min (over 6 min), and truck D fails both. Only truck C (5 min, 15 kPa) passes both.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng cách hiểu về thắng khí nén để xử lý mấy tình huống giả sử ngoài bãi xe và trạm xe buýt, rồi thử thí nghiệm an toàn với bong bóng.',
          'Apply what you know about air brakes to assumed bus-yard and bus-stop cases, then try a safe balloon experiment.'),
        questions: [
          {
            id: 'p8ph-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai xe buýt tắt máy đậu cạnh nhau: xe phải nghe xì nhỏ kéo dài và kim áp suất tụt dần. Thợ nên nghi gì và kiểm sao?', 'Suppose two parked buses sit engine-off: the right one hisses softly and its air needle falls steadily. What should the mechanic suspect and how to check?'),
            figure: {
              svg: figA1,
              alt: q('Hai xe buýt đậu tắt máy trong bãi, xe bên phải có luồng khí xì nhỏ kéo dài kèm dấu hỏi.',
                'Two parked buses with engines off; the right bus shows a steady small hiss puff and a question mark.')
            },
            options: [
              {
                text: q('Nghi hở đường ống; quét nước xà phòng tìm bọt, thay đúng chỗ hở, đo áp suất 10 phút trước và sau thay',
                  'Suspect a pipe leak; brush soapy water for bubbles, replace that part, log 10 min pressure before and after'),
                correct: true,
                feedback: q('Nước xà phòng sủi bọt giúp chỉ đúng chỗ xì khí, còn đo áp suất 10 phút trước và sau khi thay chứng minh đã hết hở.',
                  'Soapy water bubbles pinpoint the air leak, and logging 10 min pressure before and after confirms the fix worked.')
              },
              {
                text: q('Nghi bánh xe non hơi; bơm căng thêm từng bánh rồi chạy vài vòng coi tiếng xì có tự hết không', 'Suspect soft tyres; pump each one harder and drive a few laps to see if the hiss stops'),
                feedback: q('Kim đang tụt là kim đo khí trong bánh xe hay khí trong bình của thắng?', 'Does the falling needle show tyre air or brake tank air?')
              },
              {
                text: q('Tháo bỏ đồng hồ áp suất trên bảng lái đi vì xe buýt đậu yên thì kim tụt xuống là chuyện bình thường',
                  'Remove the dashboard pressure gauge because a falling air needle while parked is totally normal'),
                feedback: q('Nếu xe đậu yên thì kim nào cũng tụt, sao xe bên trái không bị vậy?', 'If every parked bus lost pressure, why is the left one not doing it?')
              },
              {
                text: q('Nghi máy nén yếu; cứ nổ máy cho máy nén chạy bù khí hoài, khỏi cần tìm chỗ xì', 'Suspect a weak compressor; keep the engine running to top up the air and never look for the hiss'),
                feedback: q('Nếu cứ bơm bù mà không tìm chỗ xì thì lúc tắt máy chuyện gì lại xảy ra?', 'If you only top up the air, what happens again once the engine stops?')
              }
            ],
            explain: q('Nghe xì kéo dài và kim tụt dần khi đã tắt máy là dấu hiệu rò rỉ đường ống. Quét nước xà phòng tìm bọt để chỉ đúng chỗ hở, thay đúng chỗ nghi rồi đo áp suất trong 10 phút trước và sau thay.',
              'A steady hiss and falling gauge with engine off signal an air-line leak. Soapy water bubbles locate the leak, replacing that part fixes it, and logging 10 min pressure before and after verifies it.')
          },
          {
            id: 'p8ph-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử một nhóm muốn thử xem ống dẫn khí dài hơn có làm khí tới bầu phanh chậm hơn không. Cách bố trí nào công bằng nhất?',
              'Assume a team wants to test whether a longer air line makes compressed air reach a brake chamber slower. Which setup is fairest?'),
            figure: {
              svg: figA2,
              alt: q('Hai đoạn ống dẫn khí dài 2 m và 10 m cùng bề rộng kèm dấu hỏi so sánh thời gian khí tới bầu phanh.',
                'Two same-width air pipes of 2 m and 10 m with a question mark comparing arrival time at the chamber.')
            },
            options: [
              {
                text: q('Dùng ống 2 m loại hẹp với áp suất bình cao và ống 10 m loại rộng với áp suất thấp rồi đo mỗi loại 1 lần',
                  'Use a narrow 2 m pipe at high pressure and a wide 10 m pipe at low pressure, measuring 1 trial each'),
                feedback: q('Bề rộng ống và áp suất cũng khác nhau thì biết chậm là do đâu?', 'If width and pressure also differ, how do you know what caused the delay?')
              },
              {
                text: q('Gắn hai bầu phanh cỡ khác nhau vào hai ống rồi chỉ đứng nghe bằng tai xem ống nào kêu xì sớm hơn',
                  'Attach two different-sized brake chambers to the two pipes and just listen by ear for which hisses first'),
                feedback: q('Hai bầu phanh khác cỡ có cần lượng khí như nhau không?', 'Do two chambers of different size need the same amount of air?')
              },
              {
                text: q('Chỉ thử một ống 10 m duy nhất ở năm mức áp suất khác nhau rồi suy ra cho ống 2 m mà khỏi cần đo thử',
                  'Test only a single 10 m pipe at five different pressures and estimate the 2 m result without testing it'),
                feedback: q('Chưa đo ống 2 m thì con lấy số nào để so với ống 10 m?', 'Without measuring the 2 m pipe, what do you compare the 10 m pipe with?')
              },
              {
                text: q('Dùng ống 2 m và 10 m cùng loại, cùng bề rộng, cùng áp suất và bầu phanh, đo lúc cần chạy, mỗi loại 5 lần',
                  'Use 2 m and 10 m same-width pipes, same pressure and chamber, time until the rod moves, 5 times each'),
                correct: true,
                feedback: q('Chỉ đổi đúng chiều dài ống (2 m và 10 m), giữ nguyên mọi thứ khác và lặp lại 5 lần sẽ đo rõ độ trễ của đường ống.',
                  'Changing only pipe length (2 m vs 10 m) while holding everything else fixed and repeating 5 times isolates the travel delay.')
              }
            ],
            explain: q('Phép thử công bằng chỉ thay đổi chiều dài ống (2 m và 10 m), giữ giống nhau loại ống, bề rộng, áp suất bình và bầu phanh, đo thời gian tới lúc cần chạy và lặp 5 lần mỗi loại.',
              'A fair test changes only pipe length (2 m vs 10 m) while keeping pipe type, width, tank pressure, and chamber identical, timing rod start across 5 trials each.')
          },
          {
            id: 'p8ph-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Ở trạm xe buýt, em nhỏ đòi chạy sát bánh xe buýt đang dừng để nghe tiếng xì cho rõ. Con sẽ nói gì và làm gì?',
              'At a bus stop, a young child wants to run right next to a stopped bus wheel to hear the hiss closely. What will you say and do?'),
            figure: {
              svg: figA3,
              alt: q('Hình trung tính màu xám: xe buýt dừng sát lề, vạch đỏ nét đứt trên vỉa hè và em nhỏ đứng cạnh dấu hỏi.',
                'Neutral grey drawing: bus stopped by the kerb, red dashed line on pavement, and a child beside a question mark.')
            },
            points: [
              q('Ngăn em lại, không chạy sát bánh xe buýt', 'Stop the child from going near the bus wheel'),
              q('Giải thích tài xế khó thấy sát xe, xe có thể lăn bánh', 'Explain the driver cannot see close up and the bus may roll'),
              q('Dắt em đứng trên lề sau vạch cùng người lớn, ở xa vẫn nghe rõ', 'Stand back on the pavement with an adult; the hiss is clear from afar')
            ],
            model: q('Mình nắm tay ngăn em lại và nói đừng chạy sát bánh xe buýt. Đứng sát thân và bánh xe thì tài xế rất khó thấy, xe lại có thể bất ngờ lăn bánh. Tụi mình đứng gọn trên lề sau vạch cùng người lớn, ở đây vẫn nghe tiếng xì rất rõ.',
              'I would hold the child back and say not to go near the bus wheels. Standing close to the side or wheels puts us where the driver cannot see us, and the bus could start moving. Let us stay back behind the line with an adult—we can still hear the hiss clearly.'),
            explain: q('Khu vực sát thân và bánh xe buýt là điểm mù mà tài xế rất khó quan sát, xe lại có thể lăn bánh bất cứ lúc nào. Cần đứng gọn trên lề sau vạch cùng người lớn; đứng xa vẫn nghe tiếng xì rõ.',
              'Right beside a bus and its wheels is a blind spot where drivers cannot see small children, and the bus may pull away at any moment. Stay behind the pavement line with an adult—the hiss is easy to hear from afar.')
          }
        ],
        mission: q('Thổi một quả bong bóng tới 3 cỡ: căng, căng vừa và căng ít (mỗi cỡ 3 lần). Túm miệng bong bóng rồi hé nhẹ cho hơi xì ra, kẻ bảng ghi cỡ bong bóng, tiếng to hay nhỏ và số giây nghe tiếng xì, sau đó viết 2 câu nhận xét. Bong bóng xì hay bể nhớ bỏ thùng rác ngay, đừng để em nhỏ ngậm.',
          'Inflate a balloon to 3 sizes: tight, medium, and soft (3 times each). Pinch the neck and crack it slightly to hear the hiss, table the size, loudness, and hiss seconds, then write 2 sentences on what you noticed. Bin deflated or burst balloons right away and keep them away from young children.')
      },
      review: {
        cards: [
          {
            id: 'p8ph-r1',
            front: q('Tiếng xì dài dưới gầm xe tải lúc dừng rồi nhả chân thắng đến từ đâu?',
              'Where does the long hiss under a truck come from when releasing the brake?'),
            back: q('Từ phần khí nén vừa đẩy bầu phanh được van xả thoát nhanh ra không khí ngoài, không phải từ bánh xe.',
              'From used compressed air venting rapidly out of the brake chambers, not from the tyres.')
          },
          {
            id: 'p8ph-r2',
            front: q('Bàn đạp thắng trên xe tải nặng trực tiếp làm việc gì?',
              'What does the brake pedal in a heavy truck directly do?'),
            back: q('Mở van điều chỉnh áp suất khí nén từ bình chứa chạy tới các bầu phanh, để khí nén đẩy phần nặng.',
              'It opens a valve controlling compressed air from the tanks to the chambers so air does the heavy push.')
          },
          {
            id: 'p8ph-r3',
            front: q('Vì sao cùng áp suất khí nén, tấm màng rộng hơn lại đẩy cần mạnh hơn?',
              'Why does a wider membrane push the rod harder at the same air pressure?'),
            back: q('Vì áp suất tác dụng lên diện tích bề mặt lớn hơn nên tổng lực đẩy lên cần lớn hơn.',
              'Because the same pressure acts over a larger surface area, producing a larger total force.')
          },
          {
            id: 'p8ph-r4',
            front: q('Điều gì giữ xe tải đứng yên khi đậu hoặc khi đường khí nén bánh sau bị hụt áp?',
              'What holds a truck still when parked or when rear brake air pressure drops?'),
            back: q('Lò xo mạnh trong bầu phanh không còn bị khí nén giữ nên tự bung ra ép chặt má phanh vào bánh.',
              'Strong springs inside the chambers are no longer held back by air and press the brake shoes firmly.')
          },
          {
            id: 'p8ph-r5',
            front: q('Cần giữ quy tắc an toàn nào khi đứng chờ ở trạm xe buýt hoặc gần xe tải?',
              'What safety rule matters when waiting near a bus or truck?'),
            back: q('Đứng gọn trên lề sau vạch, không đi sát bánh hay đầu xe vì tài xế khó thấy; đợi xe dừng hẳn mới lên.',
              'Stay back on the pavement behind the line, away from wheels and front ends; wait for a full stop.')
          }
        ]
      }
    },
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Thục Minh Review',
        verified: '2027-01-01',
        title: q('Vì sao xe tải thắng lại kêu tiếng xì?', 'Why do trucks hiss when braking? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=nrIBn6O5qRc'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'information desk',
        verified: '2027-01-01',
        title: q('Cách hệ thống phanh khí nén xe tải hoạt động (tiếng Anh)', 'How truck air brakes work'),
        url: 'https://www.youtube.com/watch?v=kk9g6Z6Ev7o'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);

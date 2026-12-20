/* s3-sneeze-cover — Hắt hơi che bằng gì? (Vòng 3 — vòng cuối)
 * Liên môn: TNXH 3 (Vệ sinh xung quanh nhà & phòng bệnh — KNTT) × Toán 3 (Nhân chia trong phạm vi 100, đo mét, nhiệt kế).
 * Nguồn tham khảo: WHO Infection Prevention and Control of Acute Respiratory Infections (2014 — Respiratory Hygiene),
 *   SGK Tự nhiên và Xã hội 3 & Toán 3 (Kết nối tri thức với cuộc sống).
 * Luật 43 & 76 (Lớp 3): không dùng %, không số thập phân, không >=/<=; p2 và p6 là tình huống quyết định khoa học.
 * Luật 52 & 59: không lộ "1–2 m", không lộ w1/p5/a1/a3; "rửa tay xà phòng" chỉ tối đa 2 câu (p2, p3).
 * Luật 72: cân bằng độ dài lựa chọn, thay hết lựa chọn vô lý bằng ngộ nhận thật.
 * Luật 73 & 77: toàn bộ SVG (hook, why, connect, summary, keyPoints) dùng viewBox 400, size 21 (>= 17,85 px trên điện thoại 390 px), lề ô >= 16 px.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (Luật 77: viewBox 400×272, size 21) */
  function figHook() {
    var s = [
      T(200, 28, 'Sắp hắt hơi, chưa có khăn giấy', 'About to sneeze, no tissue', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="68" width="360" height="50" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>',
      T(200, 90, '1. Không che mũi miệng', '1. Leave uncovered', { size: 21, weight: 800, fill: RED }),
      '<rect x="20" y="130" width="360" height="50" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 152, '2. Che bằng bàn tay', '2. Cover with palm', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="20" y="192" width="360" height="50" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 214, '3. Che bằng khuỷu tay', '3. Cover with elbow', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 272, s.join(''));
  }

  /* Why 1 (Luật 52 & 77): bỏ "1–2 m" để không lộ p4; viewBox 400×254, size 21 */
  function figWhyDroplets() {
    var s = [
      T(200, 30, 'Giọt bắn bay ra khi hắt hơi', 'Droplets spray when sneezing', { size: 21, weight: 800, fill: INK }),
      '<circle cx="52" cy="136" r="20" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      '<path d="M 76 136 Q 168 96 244 180" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>',
      '<circle cx="140" cy="122" r="5" fill="' + RED + '"/>',
      '<circle cx="192" cy="140" r="4" fill="' + RED + '"/>',
      '<circle cx="244" cy="180" r="5" fill="' + RED + '"/>',
      '<circle cx="284" cy="106" r="3" fill="' + AMBER + '"/>',
      '<circle cx="320" cy="96" r="3" fill="' + AMBER + '"/>',
      '<circle cx="350" cy="110" r="3" fill="' + AMBER + '"/>',
      T(140, 212, 'Giọt lớn rơi gần', 'Big drops fall near', { size: 21, weight: 800, fill: RED }),
      T(316, 152, 'Giọt nhỏ', 'Tiny mist', { size: 21, weight: 800, fill: AMBER })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Why 2 (Luật 52, 73 & 77): không lộ đáp án w1, không tràn ô "Bạn khác"; viewBox 400×254, size 21 */
  function figWhyHand() {
    var s = [
      T(200, 30, 'Hai hướng giữ sạch lớp học', 'Two ways to keep class clean', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="76" width="360" height="62" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(200, 102, '1. Chặn giọt bắn qua khí', '1. Block spray in the air', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="20" y="156" width="360" height="62" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(200, 182, '2. Giữ sạch vật dùng chung', '2. Keep shared items clean', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Connect (Luật 52 & 77, mục 2 & 5): viewBox 400×260, size 21; bỏ hộp "Cửa sổ mở" (tránh lộ p5), gắn thùng rác có nắp (s3-home-hygiene) */
  function figConnect() {
    var s = [
      T(200, 28, 'Khoảng cách bàn học tới An', 'Desk distances from An', { size: 21, weight: 800, fill: INK }),
      '<line x1="36" y1="126" x2="364" y2="126" stroke="#94a3b8" stroke-width="4"/>',
      '<circle cx="52" cy="126" r="14" fill="' + RED + '"/>',
      T(52, 82, 'An', '0 m', { size: 21, weight: 800, fill: RED }),
      '<circle cx="150" cy="126" r="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(150, 82, 'Bình', '1 m', { size: 21, weight: 800, fill: BLUE }),
      '<circle cx="248" cy="126" r="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(248, 82, 'Chi', '2 m', { size: 21, weight: 800, fill: BLUE }),
      '<circle cx="346" cy="126" r="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(346, 82, 'Dũng', '3 m', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="20" y="176" width="360" height="58" rx="12" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      T(200, 200, 'Cạnh góc lớp: thùng rác có nắp', 'Corner: lidded trash bin', { size: 21, weight: 800, fill: TEAL })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Summary map (Luật 77: viewBox 400×260, size 21) */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Ba thói quen sạch ở lớp', 'Three clean class habits', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="360" height="54" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 88, '1. Chặn giọt bắn đúng cách', '1. Block droplets properly', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="20" y="130" width="360" height="54" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 154, '2. Giữ bàn tay luôn sạch', '2. Keep hands clean', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="20" y="196" width="360" height="50" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 218, '3. Giữ lớp học sạch sẽ', '3. Keep classroom tidy', { size: 21, weight: 800, fill: AMBER })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Luật 77, 73 & 61: thẻ ý chính riêng của s3 — viewBox 400×104, size 21, lề >= 16 px */
  function figKpPill(accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 104" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="380" height="84" rx="22" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<circle cx="40" cy="52" r="13" fill="' + accent + '"/>' +
      T(220, 48, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 's3-sneeze-cover',
    version: 3,
    minutes: 25,
    summary: q(
      'Khi buồn ho hay hắt hơi trong lớp, che bằng gì để giọt bắn không bay sang bạn và bàn tay vẫn sạch khi cầm nắm đồ dùng chung?',
      'When you cough or sneeze in class, how should you cover up so droplets do not reach friends and your hands stay clean?'
    ),
    terms: [
      { vi: 'giọt bắn', en: 'respiratory droplets', note: q('những hạt nước nhỏ li ti bắn ra từ mũi miệng khi ho hoặc hắt hơi', 'tiny liquid drops sprayed from the nose and mouth during a cough or sneeze') },
      { vi: 'khuỷu tay', en: 'inner elbow', note: q('mặt trong chỗ gập nối giữa cánh tay và cẳng tay của con người', 'the inside bend where the upper arm meets the forearm') },
      { vi: 'đồ dùng chung', en: 'shared surfaces', note: q('những vật nhiều người cùng chạm vào như tay nắm cửa, vòi nước, hộp phấn', 'objects many people touch, such as doorknobs, taps, and chalk boxes') },
      { vi: 'thông gió', en: 'ventilation', note: q('sự trao đổi không khí giữa bên trong phòng và bên ngoài qua cửa mở', 'the exchange of indoor and outdoor air through open windows or vents') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Kỹ năng sống: Che miệng khi ho, ngáp, hắt hơi', 'Life skill: Cover your mouth when you cough, yawn or sneeze (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7Tqq0qyYXkQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Phòng chống cúm: che miệng bằng khăn giấy hoặc khuỷu tay', 'Flu prevention: cover with a tissue or your elbow (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sAh5DFR5ecI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cover your cough and sneeze into your elbow (tiếng Anh)', 'Cover your cough and sneeze into your elbow (English)'), url: search('cover your sneeze elbow germs kids science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giữa giờ học, con bỗng thấy ngứa mũi và sắp hắt hơi mà trên bàn không có sẵn khăn giấy. Trong ba cách dưới đây, cách nào vừa chắn giọt bắn vừa giữ bàn tay sạch?',
          'Mid-class, a sudden sneeze hits and there is no tissue on your desk. Which of these three choices both blocks droplets and keeps your hands clean?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Ba cách phản ứng khi bất ngờ hắt hơi: không che, che bằng bàn tay và che bằng khuỷu tay.', 'Three ways to react to a sudden sneeze: no cover, bare palm, and inner elbow.')
        },
        prompt: q('Khi không có sẵn khăn giấy, con nên che mũi và miệng bằng cách nào?', 'When no tissue is on hand, how should you cover your nose and mouth?'),
        options: [
          { text: q('Không che mũi miệng, chỉ quay nhẹ mặt sang bên cạnh bàn của bạn.', 'Do not cover your nose, just turn your head toward the next desk.') },
          { text: q('Úp chặt hai lòng bàn tay lên mũi miệng rồi cầm bút viết bài tiếp.', 'Cup both bare palms over your mouth, then pick up your pen again.') },
          { text: q('Gập cánh tay lại và che kín mũi miệng vào mặt trong khuỷu tay mình.', 'Bend your arm up and cover your nose and mouth into your elbow.') }
        ],
        answer: 2,
        reveal: q(
          'Đúng rồi! Mặt trong khuỷu tay chắn được phần lớn giọt bắn mà bàn tay vẫn sạch, không làm bẩn bút, vở hay đồ dùng chung.',
          'Right! Your inner elbow blocks most droplets while keeping your hands clean for pens and classroom items.'
        )
      },
      explore: {
        intro: q(
          'Dự đoán tầm bay của giọt bắn lớn khi không che ở Bước 1, rồi bấm thử cả 4 cách (không che, bàn tay, khuỷu tay, khăn giấy) trên sơ đồ lớp học.',
          'Predict how far big droplets fly when uncovered in Step 1, then test all 4 methods (no cover, bare palm, inner elbow, tissue) on the classroom map.'
        ),
        widget: 's3-sneeze-cover/sneeze-lab',
        tasks: [
          { id: 'predict-reach', auto: true, text: q('Dự đoán giọt bắn lớn bay tới vị trí nào khi bé hắt hơi không che.', 'Predict where big droplets reach when a child sneezes uncovered.') },
          { id: 'compare-all', auto: true, text: q('Bấm so sánh đủ cả 4 cách che trên sơ đồ lớp học.', 'Click and compare all 4 cover methods on the classroom map.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Giọt bắn và hai hướng giữ sạch lớp học', 'Droplets and two ways to keep class clean'),
            items: [
              {
                svg: figWhyDroplets(),
                alt: q('Giọt bắn lớn rơi gần người hắt hơi, còn giọt rất nhỏ có thể lơ lửng lâu hơn trong phòng.', 'Large droplets fall near the sneezer, while tiny mist can linger longer indoors.'),
                text: q('Giọt lớn rơi gần; giọt nhỏ lơ lửng lâu hơn.', 'Big drops fall near; tiny mist lingers longer.')
              },
              {
                svg: figWhyHand(),
                alt: q('Cần vừa chặn giọt bắn bay trong không khí vừa giữ sạch các vật dùng chung trong lớp.', 'Block droplets in the air and keep shared classroom surfaces clean.'),
                text: q('Chặn giọt trong khí và giữ sạch đồ chung.', 'Block air spray and keep shared items clean.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Ghi nhớ an toàn: Tầm bay của giọt bắn thay đổi tùy sức hắt hơi và luồng gió thực tế trong từng phòng học.',
              'Safety note: Droplet travel distance varies with sneeze strength and actual airflow inside each classroom.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3sc-w1',
              type: 'mcq',
              prompt: q('Vì sao che hắt hơi bằng lòng bàn tay trần vẫn dễ làm lây bệnh cho bạn khác?', 'Why can covering a sneeze with a bare palm still spread illness to friends?'),
              options: [
                { text: q('Vì mầm bệnh dính trên tay rồi truyền qua đồ dùng chung sang bạn.', 'Because germs stick to hands and pass via shared objects to friends.'), correct: true, feedback: q('Chính xác! Tay nắm cửa, vòi nước hay hộp phấn trở thành cầu nối đưa mầm bệnh từ bàn tay chưa rửa sang nhiều bạn.', 'Correct! Doorknobs, taps, and chalk boxes pass germs from unwashed hands to many classmates.') },
                { text: q('Vì lòng bàn tay không chắn được giọt nào nên giọt vẫn bay hết lớp.', 'Because bare palms block zero drops, so droplets fly across class.'), feedback: q('Lòng bàn tay có chắn bớt giọt bay thẳng, nhưng lại giữ mầm bệnh trên da tay rồi lây qua đồ dùng chung.', 'Palms block some spray, yet they hold germs on your skin and spread them via shared surfaces.') },
                { text: q('Vì gió quạt trong lớp thổi ngược giọt bắn từ lòng bàn tay bay xa hơn.', 'Because classroom fans blow droplets right back off your palm further.'), feedback: q('Nguy cơ chính của che bằng bàn tay là mầm bệnh bám trên da tay rồi dính sang tay nắm cửa, bút, vở của bạn khác.', 'The main risk of bare palms is germs sticking to your skin and transferring to shared objects.') },
                { text: q('Vì lòng bàn tay chỉ dính nước sạch chứ không mang theo mầm bệnh.', 'Because bare palms only get clean moisture and carry zero germs.'), feedback: q('Giọt bắn từ mũi miệng có thể mang mầm bệnh bám trên tay cho tới khi rửa sạch bằng xà phòng.', 'Droplets from the nose and mouth can carry germs on your skin until washed away with soap.') }
              ],
              explain: q('Che bằng lòng bàn tay làm mầm bệnh bám trên tay; khi ta cầm đồ dùng chung, bạn khác chạm vào sẽ dễ lây bệnh.', 'Covering with bare hands puts germs on your skin; touching shared items passes them to classmates.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ 3 thói quen: chắn giọt bắn đúng cách, giữ bàn tay sạch và giữ lớp học sạch sẽ.', 'Three-step map: block droplets properly, keep hands clean, and keep the classroom tidy.')
        },
        keyPoints: [
          {
            svg: figKpPill(BLUE, '#eff6ff', 'Che mũi miệng đúng cách', 'Cover nose properly'),
            alt: q('Che mũi miệng đúng cách để chặn giọt bắn.', 'Cover nose and mouth properly to block droplets.'),
            text: q('Che đúng cách để chặn giọt bắn.', 'Cover properly to block droplets.')
          },
          {
            svg: figKpPill(GREEN, '#f0fdf4', 'Giữ sạch bàn tay của mình', 'Keep your hands clean'),
            alt: q('Giữ bàn tay sạch giúp đồ dùng chung an toàn.', 'Clean hands keep shared items safe.'),
            text: q('Giữ tay sạch để đồ chung an toàn.', 'Clean hands keep shared items safe.')
          },
          {
            svg: figKpPill(AMBER, '#fffbeb', 'Giữ nếp vệ sinh chung', 'Keep class hygiene'),
            alt: q('Giữ nếp vệ sinh chung giúp lớp học luôn khỏe mạnh.', 'Good shared hygiene habits keep the class healthy.'),
            text: q('Giữ nếp vệ sinh chung cho cả lớp.', 'Keep shared hygiene habits for class.')
          }
        ],
        links: [
          {
            lesson: 's3-home-hygiene',
            note: q('Ôn lại bài Vệ sinh xung quanh nhà (TNXH 3) về thùng rác có nắp và giữ nơi ở sạch sẽ.', 'Review Home Hygiene (Science 3) on lidded bins and keeping spaces clean.')
          },
          {
            lesson: 'm3-mul-div',
            note: q('Ôn lại bài Nhân, chia (Toán 3) qua các tình huống chọn lựa hằng ngày.', 'Review Multiplication and Division (Maths 3) in everyday decisions.')
          }
        ]
      },
      /* Luật 76 & 59 (Vòng 3):
       * - p2 & p6 đều là tình huống phải quyết định (không còn phép tính trơn 20×3).
       * - "rửa tay bằng xà phòng" chỉ là đáp án ở đúng 2 câu (p2, p3).
       * - p4 nối trực tiếp ý thùng rác có nắp / ruồi muỗi của s3-home-hygiene. */
      practice: {
        questions: [
          {
            id: 's3sc-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'An dùng khăn giấy che khi hắt hơi xong liền gấp lại, cất vào túi áo để lát nữa dùng tiếp cho tiết kiệm. Điều gì dễ xảy ra nếu An làm vậy?',
              'An sneezes into a tissue, folds it up, and puts it back in his pocket to reuse later. What is likely to happen?'
            ),
            options: [
              { text: q('Mầm bệnh trên khăn giấy ẩm sẽ bám sang ngón tay ở lần lấy ra sau.', 'Germs on the damp tissue will get onto his fingers next time.'), correct: true, feedback: q('Chính xác! Khăn giấy chỉ dùng một lần rồi bỏ ngay vào thùng rác có nắp để tay không chạm lại mầm bệnh.', 'Correct! Tissues are single-use: toss them in a lidded bin right away so fingers stay clean.') },
              { text: q('Cất kín trong túi áo tối giúp mầm bệnh tự hết sạch sau vài phút.', 'Keeping it in a dark pocket makes all germs vanish in minutes.'), feedback: q('Trong túi áo ẩm và tối, mầm bệnh không tự biến mất mà còn dễ bám sang tay khi lấy khăn ra.', 'Germs do not vanish in a dark pocket; they stay on the tissue and get on your hands.') },
              { text: q('Gấp mặt ướt vào bên trong thì mặt giấy ngoài vẫn sạch hoàn toàn.', 'Folding the wet side inside leaves the outer layer completely clean.'), feedback: q('Khăn giấy mỏng nên dịch ẩm và mầm bệnh vẫn thấm qua lớp giấy sang bàn tay.', 'Thin paper lets moisture and germs soak through onto your fingers.') },
              { text: q('Khăn giấy gấp đôi dày hơn nên chắn giọt bắn tốt hơn tờ khăn mới.', 'A folded used tissue is thicker and blocks spray better than new.'), feedback: q('Khăn ẩm dễ rách và mang sẵn mầm bệnh; mỗi lần hắt hơi cần dùng một tờ khăn mới.', 'A damp tissue tears easily and carries germs; always use a fresh tissue each time.') }
            ],
            explain: q('Khăn giấy chỉ dùng một lần rồi bỏ ngay vào thùng rác có nắp để tránh mầm bệnh bám ngược vào bàn tay.', 'Use each tissue once and toss it in a lidded bin so germs do not get back onto your hands.')
          },
          {
            id: 's3sc-p2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Sau giờ ra chơi, bạn An xả nhanh bàn tay dưới vòi nước 3 giây rồi chạy vào lớp. Bạn Bình chà tay kỹ với xà phòng trong lúc hát trọn bài "Chúc mừng sinh nhật" hai lần (khoảng 20 giây). Bạn nào rửa tay đủ sạch mầm bệnh?',
              'After recess, An rinses his hands under plain water for 3 seconds and runs inside. Binh scrubs with soap while singing "Happy Birthday" twice (about 20 seconds). Who washed thoroughly enough?'
            ),
            options: [
              { text: q('Bạn An vì rửa 3 giây bằng nước mát là đủ cuốn sạch mầm bệnh rồi.', 'An, because rinsing for 3 seconds in cool water removes all germs.'), feedback: q('Chỉ xả nước 3 giây không đủ cuốn sạch mầm bệnh bám trên da tay; cần chà xà phòng đủ khoảng 20 giây.', 'A 3-second water rinse leaves germs behind; scrub with soap for about 20 seconds.') },
              { text: q('Bạn Bình vì chà xà phòng đủ 20 giây mới cuốn trôi sạch mầm bệnh.', 'Binh, because scrubbing with soap for 20 seconds washes germs away.'), correct: true, feedback: q('Chính xác! Hát bài "Chúc mừng sinh nhật" hai lần mất khoảng 20 giây — đúng thời gian chà xà phòng chuẩn để làm sạch tay.', 'Correct! Singing "Happy Birthday" twice takes about 20 seconds — the right time to wash germs away with soap.') },
              { text: q('Cả hai bạn đều rửa đủ sạch miễn là có làm ướt lòng bàn tay mình.', 'Both washed clean enough as long as both palms got wet with water.'), feedback: q('Chỉ làm ướt tay 3 giây không sạch bằng chà xà phòng đủ 20 giây trên lòng tay, mu tay và kẽ ngón.', 'Briefly wetting hands does not match scrubbing with soap for a full 20 seconds.') },
              { text: q('Cả hai đều chưa đủ vì mỗi lần rửa tay bắt buộc phải chà 10 phút.', 'Neither washed enough because every wash must last a full 10 minutes.'), feedback: q('Không cần tới 10 phút; chỉ cần chà kỹ với xà phòng khoảng 20 giây là đã đạt chuẩn vệ sinh.', 'You do not need 10 minutes; scrubbing thoroughly with soap for about 20 seconds is enough.') }
            ],
            explain: q('Bạn Bình rửa đúng cách: chà tay kỹ với xà phòng khoảng 20 giây (bằng hai lượt hát "Chúc mừng sinh nhật") giúp cuốn sạch mầm bệnh.', 'Binh washed properly: scrubbing with soap for about 20 seconds (singing "Happy Birthday" twice) removes germs.')
          },
          {
            id: 's3sc-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam hắt hơi vào lòng bàn tay, sau đó lau nhanh tay vào vạt áo đồng phục rồi bảo: "Tay khô rồi là sạch mầm bệnh!" Bạn Nam đã hiểu nhầm ở điểm nào?',
              'Nam sneezes into his palm, wipes his hand on his shirt, and says: "My hand is dry now, so all germs are gone!" What did Nam get wrong?'
            ),
            options: [
              { text: q('Lau vào áo chỉ làm dính thêm lên áo; vẫn cần rửa tay xà phòng.', 'Wiping on clothes spreads germs to the shirt; soap is still needed.'), correct: true, feedback: q('Chính xác! Mầm bệnh vẫn bám trên bàn tay và dính thêm lên áo; chỉ rửa tay xà phòng mới cuốn trôi chúng.', 'Correct! Germs stay on the skin and shirt; only soap and water wash them away.') },
              { text: q('Nam cần lau tay vào mặt bàn gỗ thay cho áo thì mầm bệnh mới sạch.', 'Nam should wipe his hand on the wooden desk to remove all germs.'), feedback: q('Lau lên bàn càng làm mầm bệnh bám vào đồ dùng chung để bạn khác chạm phải; phải rửa tay bằng xà phòng.', 'Wiping on the desk puts germs onto shared surfaces; wash with soap instead.') },
              { text: q('Nam nên vẩy mạnh hai bàn tay trong không khí cho khô thật nhanh.', 'Nam should shake both hands hard in the air so they dry faster.'), feedback: q('Vẩy tay không rửa trôi mầm bệnh bám trên da tay mà còn làm bắn thêm giọt ra xung quanh.', 'Shaking hands does not remove germs and can flick droplets around.') },
              { text: q('Nam nói đúng vì mầm bệnh chỉ tồn tại được khi bàn tay còn ướt.', 'Nam is right because germs can only stay alive while hands feel wet.'), feedback: q('Nhiều mầm bệnh vẫn sống được trên tay khô và bề mặt đồ vật, nên vẫn cần rửa tay bằng xà phòng.', 'Many germs survive on dry skin and surfaces, so washing with soap is still necessary.') }
            ],
            explain: q('Lau tay vào quần áo không loại bỏ được mầm bệnh mà còn làm bẩn áo; cần rửa tay với xà phòng và nước sạch.', 'Wiping on clothes does not remove germs and soils the shirt; wash hands with soap and water.')
          },
          {
            id: 's3sc-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Dãy bàn có An (0 m) đang hắt hơi không che, Bình ngồi cách 1 m, Chi cách 2 m và Dũng cách 3 m, góc lớp có thùng rác có nắp.', 'Classroom row with An (0 m) sneezing uncovered, Binh at 1 m, Chi at 2 m, and Dung at 3 m, plus a lidded trash bin.')
            },
            prompt: q(
              'Bài Vệ sinh xung quanh nhà dạy chặn mầm bệnh ngay tại nguồn, như đậy nắp thùng rác để ruồi, muỗi không mang mầm bệnh đi. Giọt bắn lớn thường rơi trong khoảng 1 đến 2 m. Nếu An không chặn tại nguồn, hai bạn nào ở hình trên sẽ bị giọt bắn lớn rơi tới?',
              'Home Hygiene teaches blocking germs at the source, like lidding bins so flies and mosquitoes cannot spread germs. Big droplets usually land within 1 to 2 m. If An does not block at the source, which two friends above get hit?'
            ),
            options: [
              { text: q('Cả Bình (cách 1 m) và Chi (cách 2 m) đều nằm trong tầm giọt bắn lớn.', 'Both Binh (1 m away) and Chi (2 m away) sit inside the big-drop zone.'), correct: true, feedback: q('Chuẩn xác! Giọt bắn lớn rơi trong khoảng 1 đến 2 m nên cả Bình và Chi đều bị ảnh hưởng; An cần che mũi miệng và bỏ khăn bẩn vào thùng rác có nắp.', 'Spot on! Big droplets fall within 1 to 2 m, affecting both Binh and Chi; An should cover up and toss used tissues in the lidded bin.') },
              { text: q('Chỉ có Dũng (cách 3 m) vì giọt bắn lớn bay qua đầu Bình và Chi.', 'Only Dung (3 m away) because big droplets fly right over Binh and Chi.'), feedback: q('Giọt bắn lớn rơi xuống gần trước (khoảng 1 đến 2 m), nên Bình và Chi mới ở trong vùng gần nhất.', 'Big droplets fall closer first (1 to 2 m), placing Binh and Chi in the splash zone.') },
              { text: q('Không bạn nào bị ảnh hưởng vì giọt bắn chỉ rơi ngay tại bàn của An.', 'No classmate is affected because droplets only drop onto An’s desk.'), feedback: q('Sức hắt hơi đẩy giọt bắn lớn bay xa khoảng 1 đến 2 m chứ không rơi thẳng tại chỗ.', 'A sneeze pushes large droplets about 1 to 2 m forward, not straight down.') },
              { text: q('Chỉ có Bình (cách 1 m) vì giọt bắn lớn không bay tới khoảng 2 m.', 'Only Binh (1 m away) because big droplets never reach as far as 2 m.'), feedback: q('Giọt bắn lớn có thể bay tới khoảng 2 m, nên cả Bình (1 m) và Chi (2 m) đều nằm trong vùng dễ bị bắn tới.', 'Large droplets can travel about 2 m, putting both Binh (1 m) and Chi (2 m) in range.') }
            ],
            explain: q('Giọt bắn lớn rơi trong khoảng 1 đến 2 m nên cả Bình (1 m) và Chi (2 m) đều trong tầm ảnh hưởng; giống như đậy kín thùng rác chặn ruồi muỗi, che hắt hơi chặn giọt bắn ngay từ nguồn.', 'Big droplets travel about 1 to 2 m, affecting Binh (1 m) and Chi (2 m); just like lidded bins block flies and mosquitoes, covering sneezes blocks droplets at the source.')
          },
          {
            id: 's3sc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong lớp ai cũng biết che miệng khi hắt hơi, nhưng cô giáo vẫn dặn mở cửa sổ cho thoáng gió. Việc mở cửa sổ giúp ích thêm điều gì?',
              'Everyone in class already covers their sneezes, yet the teacher still asks to open the windows. How does opening windows help even more?'
            ),
            options: [
              { text: q('Gió trời lưu thông giúp làm loãng và đẩy các giọt rất nhỏ ra ngoài.', 'Fresh moving air dilutes and carries tiny lingering mist outside.'), correct: true, feedback: q('Tuyệt vời! Các giọt rất nhỏ có thể lơ lửng lâu trong phòng đóng kín; mở cửa sổ thông gió làm không khí trong lớp sạch hơn nhiều.', 'Great! Tiny droplets can linger in a closed room; open windows clear them out.') },
              { text: q('Gió ngoài trời thổi mạnh làm giọt bắn rơi thẳng xuống sàn ngay tức khắc.', 'Outdoor wind pushes every droplet straight down to the floor at once.'), feedback: q('Không khí lưu thông giúp làm loãng và đẩy các giọt nhỏ lơ lửng ra khỏi phòng chứ không ép chúng rơi tại chỗ.', 'Moving air dilutes and carries tiny lingering mist outside rather than dropping it straight down.') },
              { text: q('Mở cửa sổ để các bạn không cần che miệng hay rửa tay xà phòng nữa.', 'Opening windows means kids no longer need to cover up or wash hands.'), feedback: q('Thông gió chỉ là một lớp bảo vệ bổ sung; vẫn cần che miệng đúng cách và giữ bàn tay sạch.', 'Ventilation is an extra layer of protection; covering sneezes and clean hands are still essential.') },
              { text: q('Gió từ ngoài thổi vào sẽ làm sạch hết vi khuẩn bám trên mặt bàn học.', 'Outdoor breeze wipes away all germs sitting on the classroom desks.'), feedback: q('Gió lưu thông đẩy giọt nhỏ trong không khí ra ngoài, còn mặt bàn vẫn cần lau dọn sạch sẽ.', 'Airflow clears tiny airborne mist, while desks still need proper wiping and cleaning.') }
            ],
            explain: q('Mở cửa sổ tạo luồng không khí lưu thông, làm loãng và đẩy các giọt bắn rất nhỏ lơ lửng ra khỏi lớp học.', 'Open windows bring fresh airflow that dilutes and carries tiny lingering droplets outside.')
          },
          {
            id: 's3sc-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Trước buổi dã ngoại, tổ của Lan có 4 bạn và cô dặn chuẩn bị 5 tờ khăn giấy cho mỗi bạn để không ai phải dùng lại khăn bẩn. Trong túi tổ hiện có 2 gói nhỏ, mỗi gói 8 tờ. Tổ đã chuẩn bị đủ chưa và nên làm gì?',
              'Before a trip, Lan’s group of 4 needs 5 tissues each so nobody reuses a dirty tissue. They currently packed 2 small packs of 8 tissues. Do they have enough, and what should they do?'
            ),
            options: [
              { text: q('Chưa đủ (cần 20 tờ, mới có 16 tờ), nên mang thêm 1 gói dự phòng.', 'Not enough (need 20, only have 16), so pack 1 extra tissue pack.'), correct: true, feedback: q('Chính xác! 4 × 5 = 20 tờ cần dùng, mà 2 × 8 = 16 tờ (thiếu 4 tờ); mang thêm 1 gói giúp mọi bạn luôn có khăn sạch dùng một lần.', 'Correct! 4 × 5 = 20 needed vs 2 × 8 = 16 packed (short by 4); bringing 1 extra pack keeps everyone supplied.') },
              { text: q('Đã đủ rồi vì 16 tờ chia cho 4 bạn là mỗi bạn được đúng 5 tờ khăn.', 'Already enough because 16 tissues split among 4 gives 5 each.'), feedback: q('16 : 4 chỉ được 4 tờ mỗi bạn, thiếu so với 5 tờ (4 × 5 = 20 tờ); cần mang thêm 1 gói nữa.', '16 ÷ 4 is only 4 tissues each, short of 5 (4 × 5 = 20 total); pack 1 extra pack.') },
              { text: q('Chưa đủ nhưng chỉ cần gấp đôi khăn đã dùng để tiết kiệm cho cả tổ.', 'Not enough, so just fold and reuse damp tissues to save paper.'), feedback: q('Tuyệt đối không dùng lại khăn giấy đã bẩn; cần mang thêm ít nhất 4 tờ (1 gói nhỏ) để ai cũng có khăn mới.', 'Never reuse dirty tissues; bring at least 4 more (1 small pack) so everyone uses fresh paper.') },
              { text: q('Đã thừa rất nhiều vì 2 gói 8 tờ có tổng cộng tận 28 tờ khăn giấy.', 'Way more than enough because 2 packs of 8 make 28 tissues total.'), feedback: q('2 × 8 = 16 tờ chứ không phải 28 tờ; cả tổ cần 4 × 5 = 20 tờ nên vẫn thiếu 4 tờ.', '2 × 8 = 16 tissues, not 28; the group needs 4 × 5 = 20 tissues, so they are short by 4.') }
            ],
            explain: q('Cả tổ cần 4 × 5 = 20 tờ, mới có 2 × 8 = 16 tờ (thiếu 4 tờ) nên cần mang thêm 1 gói dự phòng để không ai dùng lại khăn bẩn.', 'The group needs 4 × 5 = 20 tissues and has 2 × 8 = 16 (short by 4), so pack 1 extra pack to avoid reusing dirty tissues.')
          }
        ]
      },
      /* Luật 59 & 61: a2 tập trung vào bỏ khăn giấy đúng nơi (thùng có nắp) để "rửa tay xà phòng" chỉ ở đúng 2 câu (p2, p3) */
      apply: {
        intro: q('Áp dụng thói quen che mũi miệng, giữ vệ sinh và quyết định khoa học vào tình huống thật ở trường và ở nhà.', 'Apply smart sneeze habits, hygiene, and science decisions to real school and home situations.'),
        questions: [
          {
            id: 's3sc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Buổi sáng trước khi đi học, Minh thấy mệt, ho nhiều và mẹ cặp nhiệt kế thấy 38 °C (từ 38 °C trở lên là sốt). Minh nên chọn cách nào để an toàn cho mình và cả lớp?',
              'Before school, Minh feels tired, coughs a lot, and his thermometer reads 38 °C (38 °C or higher is a fever). What is the safest choice for Minh and his class?'
            ),
            options: [
              { text: q('Báo bố mẹ và xin nghỉ ở nhà nghỉ ngơi để mau khỏe, tránh lây bạn.', 'Tell parents and stay home to rest, heal faster, and protect friends.'), correct: true, feedback: q('Chính xác! Khi bị sốt từ 38 °C trở lên kèm ho, nghỉ ở nhà vừa giúp cơ thể mau hồi phục vừa bảo vệ cả lớp.', 'Correct! Resting at home with a 38 °C fever and cough helps you heal and protects classmates.') },
              { text: q('Vẫn đi học bình thường và ngồi trước quạt gió để thổi cơn ho đi xa.', 'Still go to school and sit by the fan to blow the cough away.'), feedback: q('Ngồi trước quạt còn thổi giọt bắn bay xa hơn sang các bạn; khi sốt 38 °C nên ở nhà nghỉ ngơi.', 'A fan can blow droplets toward classmates; with a 38 °C fever, staying home is safest.') },
              { text: q('Vẫn đi học nhưng giữ im lặng không nói chuyện với bạn nào trong lớp.', 'Still go to school and stay quiet without talking to any classmate.'), feedback: q('Ho và hắt hơi vẫn bắn ra giọt mang mầm bệnh dù không nói chuyện; sốt 38 °C cần nghỉ ở nhà.', 'Coughs and sneezes still spray germs even if you stay quiet; a 38 °C fever means stay home.') },
              { text: q('Uống thật nhiều nước mát rồi chạy nhảy ngoài sân cho ra mồ hôi hết sốt.', 'Drink lots of cold water and run outside to sweat the fever away.'), feedback: q('Khi đang sốt, cơ thể cần nghỉ ngơi và theo dõi cùng người lớn, không nên vận động mạnh hay đi học lây bệnh.', 'A fever needs rest and adult care, not heavy exercise or going to school.') }
            ],
            explain: q('Khi nhiệt kế báo từ 38 °C trở lên kèm ho, việc báo người lớn và nghỉ ở nhà giúp bản thân mau khỏe và tránh lây bệnh cho lớp.', 'At 38 °C or higher with a cough, telling parents and staying home helps you recover and keeps classmates safe.')
          },
          {
            id: 's3sc-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Vào buổi sáng trời mát, Huy đóng kín hết cửa sổ lớp học và nói: "Đóng cửa kín thì gió không mang bụi vào, phòng cũng ít mầm bệnh ho cảm hơn!" Câu chỉnh sửa nào đúng nhất?',
              'On a cool morning, Huy shuts every classroom window and says: "Keeping windows shut blocks dust and means fewer cold germs indoors!" Which correction is best?'
            ),
            options: [
              { text: q('Phòng đóng kín giữ giọt nhỏ lơ lửng lâu; mở cửa sổ mới giảm lây.', 'Closed rooms trap tiny mist longer; open windows lower germ spread.'), correct: true, feedback: q('Chính xác! Trong lớp đông học sinh, không khí lưu thông từ cửa sổ mở giúp đẩy các giọt nhỏ lơ lửng ra ngoài.', 'Correct! In a full classroom, fresh airflow from open windows carries lingering droplets away.') },
              { text: q('Huy nói đúng vì phòng càng kín thì giọt bắn càng nhanh rơi xuống sàn.', 'Huy is right because still closed rooms make droplets drop faster.'), feedback: q('Ngược lại, phòng kín không có gió trao đổi khiến giọt rất nhỏ lơ lửng lâu trong không khí.', 'On the contrary, still closed air lets tiny droplets linger much longer.') },
              { text: q('Chỉ cần đóng kín cửa sổ rồi bật quạt trần mạnh là phòng tự sạch khí.', 'Just shutting the windows and blasting a fan cleans indoor air.'), feedback: q('Quạt trong phòng kín chỉ thổi không khí quay vòng bên trong chứ không đưa không khí sạch từ ngoài vào.', 'A fan in a closed room just blows the same air around instead of bringing fresh air in.') },
              { text: q('Chỉ nên mở cửa sổ vào buổi trưa nắng gắt, còn buổi sáng luôn đóng kín.', 'Only open windows at hot midday and always keep them shut in mornings.'), feedback: q('Mở cửa sổ cho không khí lưu thông vào mọi buổi học đông người đều giúp đẩy giọt nhỏ lơ lửng ra ngoài.', 'Fresh airflow helps clear lingering droplets whenever a classroom is full, morning or afternoon.') }
            ],
            explain: q('Phòng đóng kín giữ giọt nhỏ lơ lửng lâu hơn; mở cửa sổ giúp không khí lưu thông và giảm nguy cơ lây bệnh qua đường hô hấp.', 'Closed rooms trap tiny droplets longer; opening windows brings fresh air and reduces respiratory spread.')
          },
          {
            id: 's3sc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở thư viện trường, con vừa dùng một tờ khăn giấy che cái hắt hơi lớn. Thùng rác có nắp đặt ngay cạnh cửa ra vào. Con nên xử lý tờ khăn giấy ẩm đó thế nào để giữ sạch sách và bàn đọc chung?',
              'In the school library, you just sneezed into a tissue. A lidded trash bin sits right by the door. How should you handle the damp tissue to keep shared books and tables clean?'
            ),
            options: [
              { text: q('Bỏ ngay tờ khăn giấy vào thùng rác có nắp rồi làm sạch tay trước khi đọc tiếp.', 'Toss the tissue right into the lidded bin and clean hands before reading.'), correct: true, feedback: q('Chuẩn xác! Bỏ ngay khăn bẩn vào thùng rác có nắp giúp bàn đọc và sách thư viện luôn sạch cho các bạn mượn sau.', 'Spot on! Tossing the dirty tissue into the lidded bin right away keeps shared tables and books clean.') },
              { text: q('Đặt tạm khăn giấy lên góc bàn đọc, xem hết trang rồi mới đi bỏ sau.', 'Set the used tissue on the corner of the table until finishing the page.'), feedback: q('Đặt khăn đã dùng lên bàn làm mầm bệnh bám vào mặt bàn chung; cần bỏ ngay vào thùng có nắp.', 'Setting a used tissue on the table spreads germs to the table; toss it right away.') },
              { text: q('Kẹp tờ khăn giấy vào giữa trang sách để đánh dấu chỗ con đang đọc dở.', 'Slip the used tissue between book pages to mark where you stopped.'), feedback: q('Kẹp khăn ẩm vào sách làm bẩn trang sách của thư viện; phải bỏ ngay vào thùng rác có nắp.', 'Putting a damp tissue inside a library book soils the pages; toss it in the lidded bin immediately.') },
              { text: q('Nhét tờ khăn ẩm vào cặp sách mang về nhà vứt để không phải đứng dậy.', 'Stuff the damp tissue into your backpack to throw away at home later.'), feedback: q('Bỏ khăn ẩm vào cặp làm bẩn sách vở bên trong; cần bỏ ngay vào thùng rác có nắp ở thư viện.', 'Putting a damp tissue in your bag soils your books; toss it in the library lidded bin right away.') }
            ],
            explain: q('Bỏ ngay khăn giấy đã dùng vào thùng rác có nắp và làm sạch tay giúp giữ bàn đọc và sách thư viện luôn sạch sẽ.', 'Toss the used tissue straight into the lidded bin and clean your hands to keep library tables and books clean.')
          },
          {
            id: 's3sc-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong bữa ăn trưa chung mâm cùng gia đình, con đang cầm đũa thì bất ngờ thấy buồn ho và sắp hắt hơi. Cách xử lý nào lịch sự và giữ vệ sinh mâm cơm tốt nhất?',
              'During a shared family lunch, you are holding chopsticks when a sudden cough and sneeze hit. What is the cleanest and most polite reaction?'
            ),
            options: [
              { text: q('Quay mặt hẳn ra khỏi mâm cơm và che kín vào mặt trong khuỷu tay.', 'Turn completely away from the food tray and cover into your inner elbow.'), correct: true, feedback: q('Tuyệt vời! Quay mặt khỏi mâm cơm và che bằng khuỷu tay vừa không bắn giọt vào thức ăn chung vừa giữ sạch bàn tay cầm đũa.', 'Great! Turning away from the food and using your elbow protects the shared meal and keeps your hands clean.') },
              { text: q('Cúi mặt xuống sát mâm cơm để giọt bắn không bay sang người ngồi đối diện.', 'Lean down close to the food tray so droplets miss the person across.'), feedback: q('Cúi xuống mâm cơm sẽ làm giọt bắn rơi thẳng vào thức ăn chung của cả nhà! Phải quay hẳn mặt ra ngoài và che khuỷu tay.', 'Leaning over the tray sprays droplets right onto shared food! Turn away and cover with your elbow.') },
              { text: q('Che nhanh bằng bàn tay không cầm đũa rồi dùng ngay tay đó múc canh.', 'Cover quickly with your free bare palm and then ladle soup with it.'), feedback: q('Bàn tay trần vừa che hắt hơi sẽ làm bẩn muôi canh chung; hãy che bằng khuỷu tay hoặc rửa tay sạch trước khi cầm muôi.', 'A bare palm passes germs onto the shared soup ladle; use your elbow or clean your hands first.') },
              { text: q('Cố nín hơi rồi quay nhẹ sang người ngồi bên cạnh để tránh đĩa thức ăn.', 'Hold it partly and turn slightly toward the person sitting beside you.'), feedback: q('Quay sang người bên cạnh sẽ bắn giọt thẳng vào họ; cần quay ra khoảng trống ngoài mâm và che vào khuỷu tay.', 'Turning toward the person beside you sprays them directly; turn into open space and cover with your elbow.') }
            ],
            explain: q('Khi ngồi ăn chung, hãy quay mặt ra khỏi mâm cơm và che mũi miệng vào mặt trong khuỷu tay để bảo vệ thức ăn lẫn người xung quanh.', 'At a shared meal, turn away from the food and cover into your inner elbow to protect both food and people.')
          }
        ],
        mission: q(
          'Hôm nay ở lớp hoặc ở nhà, hãy tập phản xạ che vào mặt trong khuỷu tay khi giả vờ hắt hơi và tập hát hai lượt "Chúc mừng sinh nhật" khi rửa tay.',
          'Today at school or home, practice sneezing into your inner elbow and singing "Happy Birthday" twice when washing your hands.'
        )
      },
      review: {
        cards: [
          { id: 's3sc-r1', front: q('Không có sẵn khăn giấy mà sắp hắt hơi, con che bằng gì?', 'About to sneeze with no tissue handy — what should you cover with?'), back: q('Gập cánh tay che vào mặt trong khuỷu tay để chặn giọt bắn mà vẫn giữ bàn tay sạch.', 'Cover with your inner elbow to block droplets while keeping your hands clean.') },
          { id: 's3sc-r2', front: q('Vì sao không nên che hắt hơi bằng lòng bàn tay trần?', 'Why should you avoid covering a sneeze with a bare palm?'), back: q('Mầm bệnh bám lên tay rồi dính sang tay nắm cửa, bút, vòi nước và lây cho nhiều bạn khác.', 'Germs stick to your palm and transfer onto doorknobs, pens, taps, and other classmates.') },
          { id: 's3sc-r3', front: q('Giọt bắn lớn khi hắt hơi không che thường rơi trong khoảng bao xa?', 'About how far do large droplets from an uncovered sneeze travel?'), back: q('Khoảng 1 đến 2 m; còn các giọt rất nhỏ có thể lơ lửng lâu hơn trong phòng kín.', 'About 1 to 2 m, while tiny droplets can linger longer in closed rooms.') },
          { id: 's3sc-r4', front: q('Rửa tay với xà phòng nên chà tay khoảng bao lâu?', 'About how long should you scrub with soap?'), back: q('Khoảng 20 giây (bằng hai lượt hát "Chúc mừng sinh nhật") để cuốn trôi mầm bệnh.', 'About 20 seconds (singing "Happy Birthday" twice) to wash germs away.') },
          { id: 's3sc-r5', front: q('Ngoài che miệng và rửa tay, mở cửa sổ lớp học giúp ích gì?', 'Besides covering sneezes and handwashing, how do open classroom windows help?'), back: q('Gió trời lưu thông giúp làm loãng và đẩy các giọt rất nhỏ lơ lửng ra khỏi lớp.', 'Fresh airflow dilutes and carries tiny lingering droplets out of the classroom.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

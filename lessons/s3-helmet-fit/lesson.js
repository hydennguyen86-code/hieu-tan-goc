/* s3-helmet-fit — Đội mũ bảo hiểm thế nào mới bảo vệ được đầu? (Vòng 2)
 * Liên môn: TNXH 3 (Cơ quan thần kinh — KNTT) × Toán 3 (Đo lường cm, mm; cộng trừ trong phạm vi 100 & năm).
 * Nguồn tham khảo:
 *   - Luật Trật tự, an toàn giao thông đường bộ 2024 (Luật số 36/2024/QH15, hiệu lực 01/01/2025):
 *     Điều 33 Khoản 2 (xe mô tô hai bánh, mô tô ba bánh, xe gắn máy) & Điều 31 Khoản 3 (xe đạp máy, gồm xe đạp điện).
 *   - NHTSA — Easy Steps to Properly Fit a Bicycle Helmet (DOT HS 811 110).
 *   - WHO — Helmets: a road safety manual for decision-makers and practitioners, 2nd ed. (Geneva, 2023).
 *   - SGK Tự nhiên và Xã hội 3 & Toán 3 (Kết nối tri thức với cuộc sống).
 * Luật 43 & 76 (Lớp 3): không dùng %, không số thập phân, không >=/<=; p2 là MCQ quyết định chọn cỡ (53 - 51 = 2 cm).
 * Luật 52, 59, 61, 72, 74, 77, 80, 81: khuôn hình riêng (mặt cắt vòm mũ + vòng tròn 3 bước), không lộ đáp án, không lặp quá 2 câu/ý.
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

  /* Hook (Luật 61: khuôn mặt cắt vòm mũ riêng của s3, khác hoàn toàn 2 hộp của sweat; viewBox 400×256, answer: 1) */
  function figHook() {
    var s = [
      T(200, 28, 'Mặt cắt mũ sau cú ngã mạnh', 'Helmet cutaway after hard fall', { size: 21, weight: 800, fill: INK }),
      /* Vòm vỏ nhựa ngoài nguyên vẹn */
      '<path d="M 56 176 A 144 106 0 0 1 344 176 L 316 176 A 116 80 0 0 0 84 176 Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>',
      /* Lớp xốp trong có vết lún rõ phía trên */
      '<path d="M 88 176 A 112 76 0 0 1 174 104 L 200 124 L 226 104 A 112 76 0 0 1 312 176 L 284 176 A 84 54 0 0 0 116 176 Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      '<line x1="200" y1="64" x2="200" y2="112" stroke="' + RED + '" stroke-width="3.5"/>',
      '<polygon points="193,106 207,106 200,118" fill="' + RED + '"/>',
      T(104, 198, 'Vỏ ngoài: lành', 'Shell: intact', { size: 21, weight: 800, fill: BLUE }),
      T(296, 198, 'Xốp trong: lún', 'Foam: dented', { size: 21, weight: 800, fill: RED })
    ];
    return svgWrap(400, 256, s.join(''));
  }

  /* Why 1 (Luật 52 & 77): bỏ câu lộ thay mũ (p4/hook) */
  function figWhyFoam() {
    var s = [
      T(200, 32, 'Hai lớp chính của mũ bảo hiểm', 'Two main helmet layers', { size: 21, weight: 800, fill: INK }),
      '<rect x="24" y="84" width="166" height="96" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(107, 126, 'Vỏ nhựa cứng', 'Hard shell', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="210" y="84" width="166" height="96" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(293, 126, 'Xốp đỡ lực', 'Crush foam', { size: 21, weight: 800, fill: RED }),
      T(200, 222, 'Xốp giảm chấn bảo vệ hộp sọ', 'Foam cushions shocks for skull', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Why 2 (Luật 52 & 77): không ghi sẵn "2 ngón / 1 ngón" để không lộ p1, p3 */
  function figWhyFit() {
    var s = [
      T(200, 32, 'Hai điểm cần chỉnh khi đội mũ', 'Two key helmet adjustments', { size: 21, weight: 800, fill: INK }),
      '<rect x="24" y="84" width="352" height="62" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(200, 112, 'Mũ nằm ngang che vùng trán', 'Helmet sits level over brow', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="24" y="164" width="352" height="62" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(200, 192, 'Quai cằm ôm gọn, giữ chắc mũ', 'Chin strap holds helmet steady', { size: 21, weight: 800, fill: AMBER })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Connect (viewBox 400×256, size 21): Đo độ dày lớp xốp trước (24 mm) và sau va đập (16 mm) */
  function figConnect() {
    var s = [
      T(200, 28, 'Độ dày xốp trước & sau cú ngã', 'Foam thickness before & after', { size: 21, weight: 800, fill: INK }),
      T(110, 88, 'Mũ mới', 'New foam', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="24" y="110" width="240" height="32" rx="8" fill="' + BLUE + '"/>',
      T(324, 126, '24 mm', '24 mm', { size: 21, weight: 800, fill: BLUE }),
      T(110, 174, 'Sau cú ngã', 'After crash', { size: 21, weight: 800, fill: RED }),
      '<rect x="24" y="196" width="160" height="32" rx="8" fill="' + RED + '"/>',
      T(244, 212, '16 mm', '16 mm', { size: 21, weight: 800, fill: RED })
    ];
    return svgWrap(400, 256, s.join(''));
  }

  /* Summary map (Luật 61 & 52): khuôn vòng tròn 3 nút riêng của s3-helmet-fit (không lộ thay mũ) */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Vòng tròn 3 thói quen đội mũ', '3-step helmet safety cycle', { size: 21, weight: 800, fill: INK }),
      '<circle cx="200" cy="158" r="76" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="7 5"/>',
      /* Nút trên */
      '<rect x="116" y="64" width="168" height="54" rx="24" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(200, 88, '1. Chọn mũ', '1. Choose', { size: 21, weight: 800, fill: BLUE }),
      /* Nút trái dưới */
      '<rect x="18" y="182" width="170" height="54" rx="24" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(103, 206, '2. Đội đúng', '2. Snug fit', { size: 21, weight: 800, fill: GREEN }),
      /* Nút phải dưới */
      '<rect x="212" y="182" width="170" height="54" rx="24" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(297, 206, '3. Giữ mũ bền', '3. Care well', { size: 21, weight: 800, fill: AMBER })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Luật 77 & 61: thẻ ý chính riêng của s3-helmet-fit — viewBox 400×104, size 21 */
  function figKpShield(accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 104" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="380" height="84" rx="22" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<circle cx="42" cy="52" r="14" fill="' + accent + '"/>' +
      T(224, 48, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 's3-helmet-fit',
    version: 2,
    minutes: 25,
    summary: q(
      'Vì sao mũ bảo hiểm có lớp xốp bên trong, cần đo cỡ đầu và chỉnh quai thế nào cho vừa vặn, và cần bảo quản mũ ra sao?',
      'Why does a helmet have inner foam, how do you pick the right head size and fit the strap, and how should you care for it?'
    ),
    terms: [
      { vi: 'lớp xốp EPS', en: 'EPS foam liner', note: q('phần xốp đặc nằm bên trong vỏ nhựa cứng của mũ bảo hiểm', 'the dense foam layer inside the hard outer plastic shell of a helmet') },
      { vi: 'chu vi đầu', en: 'head circumference', note: q('độ dài một vòng thước dây đo quanh đầu, ngay phía trên chân mày và tai', 'the distance around the head measured just above the eyebrows and ears') },
      { vi: 'quai cài cằm', en: 'chin strap', note: q('dây vải có khóa bấm vòng qua dưới cằm giúp giữ cố định mũ trên đầu', 'the buckled strap passing under the chin that holds the helmet in place') },
      { vi: 'tem hợp quy CR', en: 'CR safety mark', note: q('nhãn chứng nhận mũ bảo hiểm đã kiểm định đạt quy chuẩn kỹ thuật quốc gia', 'certification mark showing a helmet passed national safety standards') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Dạy trẻ đội mũ bảo hiểm đúng cách', 'Teaching children to wear a helmet properly (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fuH5zlI9hwQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Hướng dẫn đội mũ bảo hiểm đúng cách khi tham gia giao thông', 'How to wear a helmet properly in traffic (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9EAzz58BG9w' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to properly fit a bicycle helmet — NHTSA (tiếng Anh)', 'How to properly fit a bicycle helmet — NHTSA (English)'), url: search('NHTSA easy steps to properly fit a bicycle helmet kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Hôm qua An bị ngã xe đạp đập mạnh đầu xuống sân bê tông. Nhìn bên ngoài vỏ nhựa mũ không có vết nứt, nhưng bên trong lớp xốp bị nén lún một mảng rõ rệt. Con nghĩ An nên làm gì với chiếc mũ đó?',
          'Yesterday An fell off a bicycle and hit his head hard on concrete. The outer plastic shell shows no crack, yet the inner foam is visibly crushed. What should An do with that helmet?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Mặt cắt mũ bảo hiểm sau cú ngã mạnh: vỏ nhựa ngoài còn lành nhưng lớp xốp bên trong đã lún.', 'Cutaway of a helmet after a hard fall: outer shell looks intact while inner foam is dented.')
        },
        prompt: q('Sau cú ngã đập đầu mạnh làm lún lớp xốp bên trong, An nên chọn cách nào?', 'After a hard fall that dented the inner foam, what should An do?'),
        options: [
          { text: q('Vẫn tiếp tục đội bình thường vì vỏ nhựa bên ngoài còn nguyên vẹn.', 'Keep wearing it normally because the outer shell still looks intact.') },
          { text: q('Báo bố mẹ thay mũ mới vì lớp xốp nén lún đã giảm sức đỡ va đập.', 'Ask parents for a new helmet because crushed foam loses cushioning.') },
          { text: q('Dán thêm miếng băng dính lên chỗ lún rồi tiếp tục đội đi học mỗi ngày.', 'Stick tape over the dent and keep wearing the helmet to school daily.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Lớp xốp bên trong chỉ nén xuống đỡ lực tốt một lần; khi xốp đã lún sau va chạm mạnh, chiếc mũ đó không còn bảo vệ tốt như ban đầu.',
          'Right! Inner foam cushions a hard hit only once; once crushed in a strong impact, that helmet no longer protects as well as new.'
        )
      },
      explore: {
        intro: q(
          'Chiếc mũ trên hình đang đội ngửa quá cao và cài quai quá lỏng. Hãy bấm các nút chỉnh mũ xuống cho khe trán vừa khoảng 2 ngón tay và siết quai cằm vừa khoảng 1 ngón tay.',
          'The helmet shown is tilted too far back with a loose strap. Click the buttons to bring the forehead gap to 2 fingers and the chin strap gap to 1 finger.'
        ),
        widget: 's3-helmet-fit/helmet-fit',
        tasks: [
          { id: 'fix-forehead', auto: true, text: q('Chỉnh vành mũ nằm ngang cách chân mày đúng 2 ngón tay.', 'Tilt the helmet level so the forehead gap is 2 fingers.') },
          { id: 'fix-strap', auto: true, text: q('Chỉnh quai cằm vừa khít 1 ngón tay trong khi vành mũ vẫn nằm đúng vị trí.', 'Tighten the chin strap to 1 finger while keeping the helmet level.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách mũ bảo hiểm bảo vệ não và hai điểm chỉnh vừa vặn', 'How a helmet protects the brain and two fit checks'),
            items: [
              {
                svg: figWhyFoam(),
                alt: q('Vỏ nhựa cứng phân tán lực, còn lớp xốp bên trong lún xuống hấp thụ lực va chạm bảo vệ hộp sọ.', 'The hard shell spreads force while the inner foam crushes to absorb impact and protect the skull.'),
                text: q('Lớp xốp lún xuống hấp thụ lực va chạm bảo vệ não.', 'Inner foam crushes to absorb impact and protect the brain.')
              },
              {
                svg: figWhyFit(),
                alt: q('Đội mũ nằm ngang che vùng trán và cài quai dưới cằm ôm gọn để giữ chắc mũ trên đầu.', 'Sit the helmet level over the forehead and buckle the chin strap snugly to keep it steady.'),
                text: q('Đội mũ nằm ngang che trán và cài quai cằm ôm gọn.', 'Sit the helmet level over brow with a snug chin strap.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Theo WHO (2023), đội mũ bảo hiểm khi đi xe giúp giảm mạnh nguy cơ chấn thương đầu.',
              'Per WHO (2023), wearing a helmet when riding greatly cuts head-injury risk.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3hf-w1',
              type: 'mcq',
              prompt: q('Bên trong vỏ nhựa cứng của mũ bảo hiểm luôn có lớp xốp dày để làm gì?', 'Why is there always a thick foam layer inside the hard outer shell of a helmet?'),
              options: [
                { text: q('Để nén lún hấp thụ lực va đập, giảm chấn động tới hộp sọ và não.', 'To crush and absorb impact, softening shocks to skull and brain.'), correct: true, feedback: q('Chính xác! Khi xảy ra va chạm, lớp xốp biến dạng để triệt tiêu phần lớn lực đánh thay cho hộp sọ và não bộ bên trong.', 'Correct! During a crash, the foam compresses to absorb impact energy before it reaches the skull and brain.') },
                { text: q('Để giữ ấm da đầu vào mùa lạnh nên mùa hè có thể tháo lớp xốp ra.', 'To keep heads warm in winter, so you can remove it in summer.'), feedback: q('Lớp xốp là bộ phận giảm chấn quan trọng nhất của mũ bảo hiểm, tuyệt đối không bao giờ được tháo bỏ!', 'The foam liner is the main crash-absorbing part of the helmet and must never be removed!') },
                { text: q('Chỉ để mũ êm và nhẹ khi đội, không giúp gì lúc va chạm.', 'Only to make it soft and light; no role in a crash.'), feedback: q('Xốp có làm êm, nhưng việc chính là nén lún hấp thụ lực va chạm.', 'It is comfy, but its main job is crushing to absorb impact.') },
                { text: q('Để thấm mồ hôi nên khi xốp bị nứt chỉ cần phơi khô là dùng tiếp.', 'To soak up sweat, so cracked foam just needs drying to reuse.'), feedback: q('Lớp xốp lún hoặc nứt đã mất khả năng giảm chấn khi va chạm, cần thay mũ mới ngay.', 'Cracked or dented foam loses its shock-absorbing ability and requires replacing the helmet.') }
              ],
              explain: q('Lớp xốp EPS bên trong nén lún khi có va đập để hấp thụ lực, giúp bảo vệ hộp sọ và não bộ bên trong.', 'The inner EPS foam crushes on impact to absorb energy, protecting the skull and brain inside.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Vòng tròn 3 thói quen: chọn mũ, đội đúng cách và chăm sóc mũ.', '3-step cycle: choose, wear right, care for it.')
        },
        keyPoints: [
          {
            svg: figKpShield(BLUE, '#eff6ff', 'Chọn cỡ mũ theo chu vi đầu', 'Pick helmet by head size'),
            alt: q('Đo chu vi đầu bằng thước dây để chọn đúng cỡ mũ vừa vặn.', 'Measure head circumference to choose a properly sized helmet.'),
            text: q('Đo vòng đầu chọn đúng cỡ.', 'Measure head for right size.')
          },
          {
            svg: figKpShield(GREEN, '#f0fdf4', 'Đội mũ nằm ngang, cài quai', 'Wear level & buckle strap'),
            alt: q('Đội mũ nằm ngang che vùng trán và cài quai cằm ôm gọn.', 'Wear the helmet level over the brow and buckle the chin strap snugly.'),
            text: q('Đội ngang che trán, cài quai.', 'Wear level over brow, buckle.')
          },
          {
            svg: figKpShield(AMBER, '#fffbeb', 'Chăm sóc mũ đúng cách', 'Care for your helmet'),
            alt: q('Chăm sóc mũ để mũ luôn bảo vệ tốt.', 'Care for your helmet so it protects well.'),
            text: q('Chăm sóc mũ luôn bền tốt.', 'Care for your helmet well.')
          }
        ],
        links: [
          {
            lesson: 's3-nervous',
            note: q('Ôn lại bài Cơ quan thần kinh (TNXH 3) về hộp sọ và cách bảo vệ não bộ.', 'Review the Nervous System (Science 3) on the skull and protecting the brain.')
          },
          {
            lesson: 'm3-measure',
            note: q('Ôn lại bài Đo lường (Toán 3) với đơn vị cm và mm trong chọn cỡ mũ an toàn.', 'Review Measurement (Maths 3) using cm and mm for safe helmet sizing.')
          }
        ]
      },
      /* Luật 59, 69, 76:
       * - "chọn đúng cỡ": chỉ 2 câu (p2, p5).
       * - "thay mũ sau va chạm": chỉ 2 câu (hook, p4).
       * - p2 là MCQ quyết định chọn cỡ với cỡ S thống nhất 48–51 cm (53 - 51 = 2 cm → chọn cỡ M). */
      practice: {
        questions: [
          {
            id: 's3hf-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Khi đạp xe ra sân, Bình kéo vành mũ ngửa hẳn ra sau gáy để lộ toàn bộ phần trán cho đỡ nóng. Nếu chẳng may vấp ngã về phía trước, điều gì dễ xảy ra?',
              'While riding to the yard, Binh tilts his helmet far back on his head so his entire forehead is bare. If he trips and falls forward, what is likely to happen?'
            ),
            options: [
              { text: q('Phần trán không được lớp xốp che chắn nên dễ va đập thẳng xuống sân.', 'His bare forehead has no foam cover and can hit the ground directly.'), correct: true, feedback: q('Chính xác! Mũ phải nằm ngang cách chân mày khoảng 2 ngón tay để che chắn tốt cả vùng trán phía trước.', 'Correct! Keep the helmet level about 2 fingers above the eyebrows so the forehead stays protected.') },
              { text: q('Vỏ mũ che đỉnh đầu là đủ, trán va xuống cũng không sao.', 'Covering the top is enough; a forehead hit is no problem.'), feedback: q('Khi ngã sấp về phía trước, phần trán dễ va chạm mạnh đầu tiên nên vành mũ phải nằm ngang che đúng vùng trán.', 'In a forward fall, the forehead hits first, so the helmet must sit level to cover the brow.') },
              { text: q('Vỏ mũ phía sau đủ sức đỡ cú ngã nên phần trán vẫn rất an toàn.', 'The back shell absorbs the whole fall so the forehead stays safe.'), feedback: q('Khi ngã sấp về phía trước, vùng trán dễ chạm đất đầu tiên nên cần vành mũ nằm ngang che đúng chỗ.', 'In a forward fall, the forehead hits first, so the helmet must sit level across the brow.') },
              { text: q('Đội ngửa giúp nhìn rõ đường hơn và giảm bớt lực va chạm vào vùng đầu.', 'Tilting back widens the view and reduces impact force on the head.'), feedback: q('Đội ngang cách chân mày 2 ngón tay vừa nhìn đường rõ ràng vừa bảo vệ trọn vẹn vùng trán.', 'Wearing it level 2 fingers above eyebrows keeps vision clear while protecting the forehead.') }
            ],
            explain: q('Đội mũ ngửa ra sau làm hở vùng trán; cần đặt vành mũ nằm ngang cách chân mày khoảng 2 ngón tay.', 'Tilting a helmet back leaves the forehead exposed; sit it level about 2 fingers above the eyebrows.')
          },
          {
            id: 's3hf-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Bảng chọn cỡ mũ ở cửa hàng ghi: cỡ S (48 đến 51 cm), cỡ M (52 đến 55 cm), cỡ L (56 đến 59 cm). Năm nay An đo chu vi đầu được 53 cm, trong khi chiếc mũ cỡ S cũ của An vừa tối đa 51 cm. An nên quyết định thế nào?',
              'The shop size chart reads: Size S (48 to 51 cm), Size M (52 to 55 cm), Size L (56 to 59 cm). An’s head now measures 53 cm, while his old Size S helmet fits up to 51 cm. What should An decide?'
            ),
            options: [
              { text: q('Đổi sang cỡ M vì chu vi đầu đã vượt cỡ S cũ thêm 2 cm (53 − 51 = 2).', 'Switch to Size M because his head is 2 cm past Size S (53 − 51 = 2).'), correct: true, feedback: q('Chính xác! 53 − 51 = 2 cm vượt mức tối đa của cỡ S, và 53 cm nằm gọn trong khung 52 đến 55 cm của cỡ M.', 'Correct! 53 − 51 = 2 cm above Size S, and 53 cm fits squarely inside Size M (52 to 55 cm).') },
              { text: q('Vẫn đội cỡ S cũ vì chỉ lệch có 2 cm nên mũ chật một chút càng chắc.', 'Keep old Size S because 2 cm over makes a tighter and safer fit.'), feedback: q('Mũ chật hơn vòng đầu 2 cm sẽ kẹp đau và không ôm xuống đúng vị trí che trán; cần đổi sang cỡ M (52–55 cm).', 'A helmet 2 cm too small pinches and sits too high off the brow; switch to Size M (52–55 cm).') },
              { text: q('Đổi thẳng lên cỡ L vì 53 cm sắp chạm mức 56 cm của cỡ L rồi.', 'Jump straight to Size L since 53 cm is close to Size L’s 56 cm.'), feedback: q('Cỡ L (56–59 cm) rộng hơn vòng đầu 53 cm từ 3 đến 6 cm nên sẽ lắc lư; cỡ M (52–55 cm) mới vừa đúng.', 'Size L (56–59 cm) is 3 to 6 cm too wide and wobbles; Size M (52–55 cm) is the right fit.') },
              { text: q('Tháo bớt lớp đệm bên trong mũ cỡ S cũ ra để tăng thêm đúng 2 cm.', 'Pull out the inner liner of Size S to gain the extra 2 cm needed.'), feedback: q('Không bao giờ tháo lớp đệm/xốp của mũ vì làm giảm bảo vệ; hãy đổi sang cỡ M (52–55 cm) cho vừa đầu.', 'Never remove helmet padding or foam; upgrade to Size M (52–55 cm) for safe fit.') }
            ],
            explain: q('53 − 51 = 2 cm vượt giới hạn tối đa của cỡ S (48–51 cm), nên An cần đổi sang cỡ M (52–55 cm) để mũ ôm đúng vị trí.', '53 − 51 = 2 cm past Size S (48–51 cm), so An should switch to Size M (52–55 cm) for safe coverage.')
          },
          {
            id: 's3hf-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam cài khóa quai mũ lỏng tới mức nhét lọt cả 4 ngón tay dưới cằm rồi nói: "Miễn có bấm khóa là mũ không bao giờ rơi!" Bạn Nam đã sai ở điểm nào?',
              'Nam buckles his chin strap so loosely that 4 fingers fit under his chin and says: "As long as it is buckled, it can never fall off!" What is wrong?'
            ),
            options: [
              { text: q('Quai quá lỏng làm mũ dễ bật lệch hoặc văng khỏi đầu khi va chạm mạnh.', 'A very loose strap lets the helmet twist or fly off during a crash.'), correct: true, feedback: q('Chính xác! Quai cằm cần siết vừa khít khoảng 1 ngón tay để giữ mũ cố định trên đầu khi có va chạm.', 'Correct! Tighten the chin strap to about 1 finger so the helmet stays firmly on your head in a crash.') },
              { text: q('Quai lỏng không gây nguy hiểm gì, chỉ làm dây vải bị cọ vào cổ áo thôi.', 'A loose strap causes no safety risk and only rubs against the collar.'), feedback: q('Khi ngã mạnh, quai quá lỏng không giữ được mũ trên đầu nên mũ có thể văng ra trước khi kịp đỡ lực.', 'In a hard fall, a loose strap cannot hold the helmet in place, letting it slip off before impact.') },
              { text: q('Cần siết chặt quai tới mức không lọt nổi một ngón tay mới đạt an toàn.', 'The strap must be pulled so tight that zero fingers fit to be safe.'), feedback: q('Siết quá chặt sẽ làm đau cằm và khó thở; chuẩn an toàn là vừa khít khoảng 1 ngón tay dưới cằm.', 'Over-tightening hurts and restricts breathing; the safe rule is a snug 1-finger gap under the chin.') },
              { text: q('Không cần cài khóa quai khi đạp xe chậm quanh sân nhà hay công viên.', 'You can leave the strap unbuckled when cycling slowly in the park.'), feedback: q('Bất kỳ cú ngã nào cũng có thể làm mũ văng ra nếu không cài quai vừa khít 1 ngón tay.', 'Even a slow fall can knock off an unbuckled helmet; always buckle snugly with a 1-finger gap.') }
            ],
            explain: q('Cài quai quá lỏng khiến mũ dễ xoay lệch hoặc văng khỏi đầu lúc ngã; hãy chỉnh quai vừa khít khoảng 1 ngón tay dưới cằm.', 'A loose strap lets the helmet shift or come off in a fall; adjust it snugly to about 1 finger under the chin.')
          },
          {
            id: 's3hf-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Thanh đo độ dày lớp xốp bên trong mũ: mũ mới dày 24 mm, sau cú ngã mạnh bị nén lún còn 16 mm.', 'Bar comparison of inner foam thickness: brand-new 24 mm vs 16 mm after a hard fall.')
            },
            prompt: q(
              'Nối bài Cơ quan thần kinh (TNXH 3) và bài Đo lường (Toán 3) từ hình trên: sau cú ngã, lớp xốp mỏng từ 24 mm xuống 16 mm cho thấy điều gì?',
              'Linking Nervous System (Science 3) and Measurement (Maths 3) from the figure: inner foam shrinking from 24 mm to 16 mm after a crash shows what?'
            ),
            options: [
              { text: q('Lớp xốp đã nén mất 8 mm để đỡ lực, không còn đủ dày bảo vệ hộp sọ và não.', 'The foam crushed 8 mm to absorb impact and can no longer protect the brain well.'), correct: true, feedback: q('Chuẩn xác! 24 − 16 = 8 mm đã bị nén vĩnh viễn để bảo vệ não trong cú ngã trước, nên cần thay mũ mới ngay.', 'Spot on! 24 − 16 = 8 mm compressed permanently during the crash to protect the brain, so replace the helmet.') },
              { text: q('Lớp xốp tự phồng trở lại đúng 24 mm sau một đêm nghỉ nên vẫn dùng tốt.', 'The foam springs back to 24 mm overnight so the helmet works like new.'), feedback: q('Xốp EPS của mũ bảo hiểm không đàn hồi về lại độ dày 24 mm sau khi nén lún; nó chỉ bảo vệ tốt một lần.', 'EPS helmet foam does not bounce back to 24 mm after crushing; it protects well only once.') },
              { text: q('Xốp mỏng đi 8 mm giúp mũ gọn nhẹ hơn và bảo vệ não bộ tốt hơn trước.', 'Being 8 mm thinner makes the helmet lighter and safer for the brain.'), feedback: q('Xốp càng bị nén lún mỏng đi thì khoảng đệm giảm chấn bảo vệ hộp sọ càng ít đi, rất nguy hiểm nếu ngã lần nữa.', 'Crushed, thinner foam leaves much less cushioning for the skull and brain if another fall happens.') },
              { text: q('Chỉ khi lớp xốp mỏng hẳn về 0 mm thì mới cần thay chiếc mũ bảo hiểm mới.', 'You only need a new helmet when inner foam shrinks all the way to 0 mm.'), feedback: q('Chỉ cần xốp bị nén lún hay nứt sau một cú va đập mạnh (dù vẫn còn 16 mm) là đã phải thay mũ mới.', 'Any dent or crack in the foam after a hard crash means the helmet must be replaced right away.') }
            ],
            explain: q('24 − 16 = 8 mm xốp đã nén vĩnh viễn để bảo vệ hộp sọ và não bộ; mũ không còn đủ khả năng giảm chấn cho lần sau nên cần thay mới.', '24 − 16 = 8 mm of foam crushed permanently to protect the skull and brain, so replace the helmet.')
          },
          {
            id: 's3hf-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Khi mua mũ bảo hiểm mới cho bé lớp 3, vì sao bố mẹ KHÔNG nên mua mũ quá rộng "để đội luôn tới lớp 6 cho đỡ tốn tiền"?',
              'When buying a new helmet for a Grade 3 child, why should parents NOT buy an oversized one "to grow into until Grade 6"?'
            ),
            options: [
              { text: q('Mũ quá rộng dễ xoay lắc, tụt che mắt hay văng khi va chạm.', 'An oversized helmet wobbles, slips over eyes, or flies off in a crash.'), correct: true, feedback: q('Chính xác! NHTSA khuyến cáo luôn chọn mũ vừa khít vòng đầu hiện tại của bé để mũ giữ đúng vị trí bảo vệ trán và não.', 'Correct! NHTSA recommends buying a helmet that fits your head now so it stays securely in place.') },
              { text: q('Mũ quá rộng làm lớp xốp cứng lại nên khó đỡ được lực ngã.', 'An oversized helmet hardens the foam inside so it cannot absorb impact.'), feedback: q('Lớp xốp không cứng lại vì cỡ mũ, mà nguy hiểm nằm ở chỗ mũ rộng không ôm sát đầu nên dễ tụt che mắt hoặc văng ra.', 'The foam does not harden; the danger is that a loose helmet slips over the eyes or comes off in a crash.') },
              { text: q('Mũ quá rộng nặng hơn nên dễ mỏi cổ khi đi xa.', 'An oversized helmet is heavier and tires the neck on long rides.'), feedback: q('Độ nặng chênh không đáng kể; nguy hiểm chính là mũ rộng không ôm sát đầu nên dễ tụt che mắt hoặc văng ra lúc ngã.', 'Weight difference is minor; the real danger is that a loose helmet slips over eyes or flies off in a crash.') },
              { text: q('Mũ quá rộng nhanh hết hạn dùng hơn hẳn mũ đúng cỡ đầu.', 'An oversized helmet expires much sooner than a properly sized helmet.'), feedback: q('Hạn dùng không phụ thuộc cỡ mũ; mũ phải vừa khít vòng đầu hiện tại để luôn nằm ổn định và an toàn.', 'Lifespan does not depend on size; a helmet must fit your current head size to stay stable and protective.') }
            ],
            explain: q('Mũ quá rộng sẽ lắc lư, dễ sụp che tầm nhìn hoặc văng khỏi đầu khi ngã; luôn chọn cỡ vừa đúng chu vi đầu hiện tại.', 'An oversized helmet shifts, blocks vision, or flies off in a fall; always pick a size that fits now.')
          },
          {
            id: 's3hf-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Bên trong chiếc mũ bảo hiểm xe đạp của Lan có tem ghi năm sản xuất là 2021. Hãng sản xuất khuyến cáo thay mũ định kỳ sau 5 năm vì lớp xốp giảm độ bền theo thời gian. Hỏi đến năm nào gia đình nên thay mũ mới cho Lan?',
              'The label inside Lan’s bicycle helmet shows manufacture year 2021. The maker recommends replacing the helmet after 5 years as foam ages over time. In which year should the family replace Lan’s helmet?'
            ),
            answer: 2026,
            tolerance: 0,
            unit: q('năm', 'year'),
            wrongFeedback: q('Cộng thêm 5 năm từ năm sản xuất: 2021 + 5 = 2026.', 'Add 5 years to the manufacture year: 2021 + 5 = 2026.'),
            explain: q('2021 + 5 = 2026 — kiểm tra tem năm sản xuất giúp gia đình thay mũ đúng hạn để lớp xốp luôn bền chắc.', '2021 + 5 = 2026 — checking the manufacture label helps replace helmets before aging foam weakens.')
          }
        ]
      },
      /* Luật 59, 72, 74, 80 (Vòng 2):
       * - a1: xe đạp điện + Điều 31 Khoản 3 (khớp Luật 36/2024/QH15, không thêm tuổi, sửa phương án B khớp mẹ/nhà bà).
       * - a2 (ý mới): tem hợp quy CR & cấu tạo chuẩn thay vì lặp "chọn cỡ".
       * - a3 (ý mới): kính chắn gió trong suốt vs kính tối màu ban đêm (không lặp widget 2 ngón / 1 ngón).
       * - a4 (ý mới): không để mũ trong cốp xe nóng / dưới nắng gắt (không lặp "thay mũ sau va chạm"). */
      apply: {
        intro: q('Vận dụng quy định giao thông, tem hợp quy CR, kính chắn mắt và cách bảo quản mũ bảo hiểm vào đời sống hằng ngày.', 'Apply traffic rules, CR certification marks, eye shields, and helmet care to everyday life.'),
        questions: [
          {
            id: 's3hf-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Chị chở Minh sang nhà bà ngoại bằng xe đạp điện và nói xe đạp điện không cần đội mũ. Theo Điều 31 Khoản 3 Luật 36/2024/QH15, Minh cần chuẩn bị ra sao?',
              'Minh’s sister rides him to Grandma’s on an e-bike, saying e-bikes need no helmet. Under Art. 31(3) of Law 36/2024/QH15, what must Minh do?'
            ),
            options: [
              { text: q('Chọn chiếc mũ đạt chuẩn vừa cỡ đầu rồi bấm chặt khóa quai dưới cằm.', 'Put on a certified helmet of the right size and buckle the chin strap.'), correct: true, feedback: q('Chuẩn xác! Điều 31 Khoản 3 quy định cả người lái và người được chở trên xe đạp máy (gồm xe đạp điện) đều phải đội mũ đạt quy chuẩn và cài quai đúng quy cách.', 'Spot on! Art. 31(3) requires riders and passengers on e-bikes to wear certified helmets buckled properly, even on short trips.') },
              { text: q('Không cần đội mũ vì nhà bà ở gần và xe đạp điện chạy chậm.', 'Skip the helmet because Grandma’s is nearby and an e-bike is slow.'), feedback: q('Tai nạn có thể xảy ra ngay trên quãng đường ngắn; luật yêu cầu luôn đội mũ đạt chuẩn và cài quai đúng cách.', 'Crashes can happen on short trips too; the law requires a properly buckled certified helmet every ride.') },
              { text: q('Đội tạm mũ vải lưỡi trai cho nhẹ đầu vì quãng đường sang nhà bà ngắn.', 'Wear a light fabric baseball cap instead since Grandma’s house is close.'), feedback: q('Mũ vải không có vỏ cứng và lớp xốp giảm chấn nên không bảo vệ được não bộ khi đi xe đạp điện.', 'A fabric cap has no hard shell or crush foam and offers zero crash protection on an e-bike.') },
              { text: q('Đội mũ bảo hiểm lên đầu nhưng không cần cài khóa quai cho dễ thở.', 'Set the helmet on his head without buckling the strap to breathe easily.'), feedback: q('Không cài quai thì mũ sẽ văng ra ngay khi phanh gấp hoặc va chạm; cần cài quai vừa khít dưới cằm.', 'An unbuckled helmet flies right off in sudden braking or a crash; always buckle snugly under the chin.') }
            ],
            explain: q('Theo Điều 31 Khoản 3 Luật 36/2024/QH15, người được chở trên xe đạp máy (gồm xe đạp điện) phải đội mũ bảo hiểm đạt quy chuẩn và cài quai đúng quy cách.', 'Under Art. 31(3) of Law 36/2024/QH15, e-bike passengers must wear certified, properly buckled helmets.')
          },
          {
            id: 's3hf-a2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Ở vỉa hè có chiếc mũ nhựa mỏng kiểu lưỡi trai không có lớp xốp đặc và không dán tem hợp quy CR. Chi định mua đội đi xe máy vì nhẹ và rẻ. Câu chỉnh sửa nào đúng nhất?',
              'A street stall sells a thin plastic cap-style helmet with no dense foam liner and no CR safety mark. Chi wants to buy it for motorcycle rides because it is light and cheap. Which correction is best?'
            ),
            options: [
              { text: q('Phải chọn mũ có tem hợp quy CR, vỏ cứng và xốp dày để bảo vệ não.', 'Choose a helmet with a CR mark, hard shell, and thick foam for safety.'), correct: true, feedback: q('Chính xác! Mũ thời trang nhựa mỏng không có lớp xốp EPS và không đạt chuẩn CR sẽ dễ vỡ nát khi va chạm, không bảo vệ được hộp sọ.', 'Correct! A thin uncertified fashion cap lacks protective EPS foam and shatters on impact, leaving the skull unprotected.') },
              { text: q('Mũ nhựa mỏng vẫn an toàn khi đi chậm, chỉ đi đường xa mới cần tem CR.', 'Thin plastic caps work for slow rides; CR marks only matter on highways.'), feedback: q('Va chạm ở tốc độ chậm trên phố vẫn có thể chấn thương sọ não; luôn phải đội mũ đạt quy chuẩn CR.', 'Low-speed city falls can still injure the brain; always wear a CR-certified helmet.') },
              { text: q('Chỉ cần mua thêm miếng xốp mỏng tự dán vào trong chiếc mũ nhựa đó.', 'Just buy a thin foam pad and glue it inside that plastic cap yourself.'), feedback: q('Tự dán xốp thủ công không đạt tiêu chuẩn chịu lực và hấp thụ va đập như mũ kiểm định có tem CR.', 'DIY glued foam cannot pass impact tests like a factory-tested CR-certified helmet.') },
              { text: q('Chi chọn mũ đó hợp lý vì mũ nhẹ sẽ làm giảm lực rơi xuống mặt đường.', 'Chi’s choice is smart because a lighter cap lowers impact force on roads.'), feedback: q('Vỏ nhựa mỏng không có lớp xốp EPS hấp thụ xung lực nên không giảm được chấn động tới não.', 'A thin plastic shell without EPS crush foam cannot absorb impact energy to protect the brain.') }
            ],
            explain: q('Chỉ dùng mũ bảo hiểm có tem hợp quy CR, đủ vỏ nhựa cứng, lớp xốp dày và dây quai chắc để bảo vệ hộp sọ và não bộ.', 'Always choose a helmet with the CR certification mark, hard outer shell, thick EPS foam, and sturdy strap.')
          },
          {
            id: 's3hf-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Buổi tối trời nhiều gió bụi, bố chở em bằng xe máy. Mũ bảo hiểm của em có tấm kính chắn phía trước. Kiểu kính chắn nào giúp bảo vệ mắt và giữ tầm nhìn an toàn nhất khi đi buổi tối?',
              'On a dusty evening motorcycle ride with Dad, your helmet has a front visor. Which visor choice best protects your eyes and keeps vision clear at night?'
            ),
            options: [
              { text: q('Kính chắn trong suốt, sạch và không trầy xước để cản bụi mà vẫn nhìn rõ.', 'A clean, unscratched clear visor to block dust while keeping clear sight.'), correct: true, feedback: q('Chuẩn xác! Kính trong suốt và sạch giúp cản gió bụi, côn trùng bay vào mắt mà không làm tối tầm nhìn ban đêm.', 'Spot on! A clean clear visor shields eyes from dust and bugs without dimming night vision.') },
              { text: q('Kính chắn màu đen sẫm để đỡ chói đèn xe ngược chiều khi trời đã tối.', 'A dark tinted visor to block oncoming headlights once it gets dark.'), feedback: q('Kính đen sẫm làm giảm mạnh ánh sáng ban đêm, khiến mắt khó thấy ổ gà hay chướng ngại vật phía trước.', 'Dark tinted visors block too much night light, making potholes and obstacles hard to see.') },
              { text: q('Dùng kính đã trầy xước mờ đục vì chỉ cần che bụi chứ không cần nhìn kỹ.', 'Keep a heavily scratched foggy visor since blocking dust is all that counts.'), feedback: q('Kính trầy xước gây lóa đèn xe ngược chiều và che khuất tầm nhìn; nên lau sạch hoặc thay kính trong suốt.', 'Scratched visors scatter oncoming headlights and blur sight; clean or replace with a clear visor.') },
              { text: q('Tháo bỏ hẳn kính chắn để gió thổi mát mặt dù đường đang có nhiều bụi.', 'Remove the visor completely for cool air even on a very dusty road.'), feedback: q('Bụi và côn trùng bay vào mắt dễ gây cay mắt và giật mình; hạ kính trong suốt giúp bảo vệ mắt an toàn.', 'Dust and bugs can irritate eyes; lowering a clean clear visor protects your eyes safely.') }
            ],
            explain: q('Khi đi xe buổi tối, dùng kính chắn trong suốt, sạch và không trầy xước để vừa che bụi gió cho mắt vừa đảm bảo tầm nhìn rõ.', 'At night, a clean, unscratched clear visor shields eyes from wind and dust while keeping visibility sharp.')
          },
          {
            id: 's3hf-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trưa hè nắng gắt, bố gửi xe ngoài bãi không có mái che và định để chiếc mũ bảo hiểm của con suốt nhiều giờ trong cốp xe nóng hầm hập. Vì sao nên mang mũ theo vào nơi râm mát?',
              'On a blazing summer noon, Dad parks in an unshaded lot and plans to leave your helmet in the hot under-seat trunk for hours. Why is it better to carry the helmet into the shade?'
            ),
            options: [
              { text: q('Nhiệt độ cao kéo dài làm giòn vỏ nhựa và giảm độ bền lớp xốp bảo vệ.', 'Prolonged high heat weakens the outer plastic and degrades inner foam.'), correct: true, feedback: q('Chính xác! Bảo quản mũ ở nơi râm mát, tránh nắng gắt và cốp xe quá nóng giúp vỏ nhựa và lớp xốp EPS giữ nguyên độ bền bảo vệ.', 'Correct! Storing a helmet in a cool, shaded place prevents heat from weakening the plastic shell and EPS foam.') },
              { text: q('Hơi nóng trong cốp làm lớp xốp nở phồng dày hơn nên mũ sẽ bị chật đầu.', 'Trunk heat puffs the foam thicker so the helmet shrinks too tight.'), feedback: q('Nhiệt cao không làm xốp dày thêm mà làm lão hóa nhựa, keo dán và giảm khả năng hấp thụ lực của lớp xốp.', 'High heat ages the plastic, glue, and EPS foam structure, lowering its impact protection.') },
              { text: q('Để trong cốp nóng giúp phơi khô mồ hôi nên lớp xốp bên trong bền hơn.', 'Leaving it in a hot trunk dries sweat and makes the inner foam stronger.'), feedback: q('Muốn khô mồ hôi nên để mũ ở nơi thoáng gió, râm mát; nhiệt độ quá cao trong cốp nắng làm hại lớp xốp và nhựa.', 'Air-dry sweat in cool shade instead; extreme heat inside a sunny trunk degrades the shell and foam.') },
              { text: q('Chỉ có nước mưa mới làm hỏng mũ bảo hiểm, còn nắng nóng không sao cả.', 'Only rainwater can damage helmets; extreme heat has zero effect on them.'), feedback: q('Nắng gắt và nhiệt độ cao kéo dài làm giòn nhựa và giảm độ bền lớp xốp EPS; nên cất mũ ở nơi râm mát.', 'Prolonged sun and heat make plastic brittle and weaken EPS foam; store helmets in the shade.') }
            ],
            explain: q('Nhiệt độ quá cao trong cốp xe hoặc dưới nắng gắt kéo dài làm giòn vỏ nhựa và giảm độ bền lớp xốp EPS; hãy cất mũ nơi râm mát.', 'Prolonged high heat in a sunny trunk makes plastic brittle and degrades EPS foam; store helmets in cool shade.')
          }
        ],
        mission: q(
          'Hôm nay ở nhà, hãy cùng bố mẹ kiểm tra chiếc mũ con đang đội: xem tem hợp quy CR, kiểm tra độ sạch của kính chắn và cất mũ ở chỗ râm mát sau khi đi về.',
          'At home today, inspect your helmet with a parent: check for the CR safety mark, make sure the visor is clean, and store the helmet in a cool shaded spot.'
        )
      },
      review: {
        cards: [
          { id: 's3hf-r1', front: q('Lớp xốp EPS bên trong mũ bảo hiểm có tác dụng gì khi va chạm?', 'What does the inner EPS foam liner do during a crash?'), back: q('Nén lún xuống để hấp thụ lực va đập, giúp bảo vệ hộp sọ và não bộ bên trong.', 'It crushes to absorb impact energy, protecting the skull and brain inside.') },
          { id: 's3hf-r2', front: q('Sau cú ngã đập đầu mạnh, vỏ mũ ngoài không nứt nhưng xốp lún thì phải làm gì?', 'After a hard hit, if the outer shell looks fine but inner foam is dented, what should you do?'), back: q('Thay mũ bảo hiểm mới vì lớp xốp chỉ hấp thụ lực va chạm mạnh tốt một lần.', 'Replace the helmet because EPS foam cushions a hard impact well only once.') },
          { id: 's3hf-r3', front: q('Nêu quy tắc kiểm tra nhanh "2 ngón – 1 ngón" khi đội mũ bảo hiểm.', 'What is the quick "2 fingers – 1 finger" helmet fit check?'), back: q('Vành mũ nằm ngang cách chân mày khoảng 2 ngón tay; quai dưới cằm cài vừa khít khoảng 1 ngón tay.', 'Helmet sits level about 2 fingers above eyebrows; chin strap fits snugly with about 1 finger under the chin.') },
          { id: 's3hf-r4', front: q('Vì sao nên chọn mũ có tem hợp quy CR và cất mũ nơi râm mát?', 'Why choose a CR-certified helmet and store it in cool shade?'), back: q('Tem CR chứng nhận mũ đủ vỏ cứng và xốp chuẩn; tránh nắng gắt và cốp nóng giúp nhựa và xốp bền lâu.', 'The CR mark certifies proper shell and foam; shade keeps heat from weakening plastic and EPS foam.') },
          { id: 's3hf-r5', front: q('Luật Trật tự, an toàn giao thông đường bộ 2024 quy định đội mũ bảo hiểm ở điều nào cho xe máy và xe đạp máy?', 'Which articles of Vietnam’s 2024 Road Traffic Safety Law require helmets on motorcycles vs e-bikes?'), back: q('Điều 33 Khoản 2 (xe mô tô hai bánh, ba bánh, xe gắn máy) và Điều 31 Khoản 3 (xe đạp máy, gồm xe đạp điện): phải đội mũ đạt chuẩn và cài quai đúng quy cách.', 'Art. 33(2) (motorcycles and mopeds) and Art. 31(3) (motorized bicycles/e-bikes): riders and passengers must wear properly buckled certified helmets.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

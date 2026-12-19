/* p8-bath-mix — Pha nước tắm cho em bé
 * Liên môn: KHTN 8 (Bài 26–27: Năng lượng nhiệt, Q = mcΔt, KNTT tr. 105–111)
 *         × Toán 8 (Chương VII: Phương trình bậc nhất một ẩn, KNTT tập 2 tr. 57).
 * Luật 21 & 76: Mọi KL.svg.t trong hình dùng size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: Chậu 10 L nước 25 °C và ấm nước sôi 100 °C trước khi pha (Luật 51, 52, 76) */
  function figHook() {
    var s = [
      T(270, 30, 'Chuẩn bị pha nước tắm khoảng 37 °C', 'Preparing a baby bath near 37 °C', { size: 19, weight: 800, fill: INK }),
      '<rect x="18" y="58" width="224" height="162" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(130, 96, 'Chậu nước máy', 'Tap water tub', { size: 18, weight: 800, fill: BLUE }),
      T(130, 142, '10 L · 25 °C', '10 L · 25 °C', { size: 19, weight: 800, fill: INK }),
      T(130, 190, 'Có sẵn', 'Already in', { size: 18, weight: 700, fill: SLATE }),
      T(270, 144, '+', '+', { size: 24, weight: 800, fill: INK }),
      '<rect x="298" y="58" width="224" height="162" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>',
      T(410, 96, 'Ấm nước sôi', 'Boiling kettle', { size: 18, weight: 800, fill: RED }),
      T(410, 142, '? L · 100 °C', '? L · 100 °C', { size: 19, weight: 800, fill: INK }),
      T(410, 190, 'Chưa đổ', 'Not added yet', { size: 18, weight: 700, fill: SLATE })
    ];
    return svgWrap(540, 236, s.join(''));
  }

  /* Why 1: Trục cân bằng nhiệt cho hai lượng nước bằng nhau (Luật 77: viewBox 400, size >= 21) */
  function figEqualMix() {
    var s = [
      T(200, 30, 'Cùng lượng → đúng giữa', 'Equal volumes → midpoint', { size: 21, weight: 800, fill: INK }),
      '<line x1="56" y1="126" x2="344" y2="126" stroke="#64748b" stroke-width="4"/>',
      '<circle cx="56" cy="126" r="8" fill="' + BLUE + '"/>',
      '<circle cx="200" cy="126" r="9" fill="' + GREEN + '"/>',
      '<circle cx="344" cy="126" r="8" fill="' + RED + '"/>',
      T(58, 84, '20° (5 L)', '20° (5 L)', { size: 21, weight: 700, fill: BLUE }),
      T(200, 84, '50° (giữa)', '50° (mid)', { size: 21, weight: 800, fill: GREEN }),
      T(342, 84, '80° (5 L)', '80° (5 L)', { size: 21, weight: 700, fill: RED }),
      T(200, 182, 'm₁(t₁ − t) = m₂(t − t₂)', 'm₁(t₁ − t) = m₂(t − t₂)', { size: 21, weight: 800, fill: INK })
    ];
    return svgWrap(400, 220, s.join(''));
  }

  /* Why 2: Chậu nhựa hút nhiệt làm nhiệt độ thực tế mát hơn tính lý tưởng (Luật 77: viewBox 400, size >= 21) */
  function figTubLoss() {
    var s = [
      T(200, 30, 'Chậu và khí hút bớt nhiệt', 'Tub & air absorb heat', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="56" width="182" height="148" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(103, 104, 'Lý tưởng', 'Ideal model', { size: 21, weight: 800, fill: BLUE }),
      T(103, 158, 'Không hao phí', 'No heat loss', { size: 21, weight: 700, fill: SLATE }),
      '<rect x="206" y="56" width="182" height="148" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(297, 104, 'Chậu thật', 'Real tub', { size: 21, weight: 800, fill: AMBER }),
      T(297, 158, 'Hơi mát hơn', 'Bit cooler', { size: 21, weight: 700, fill: SLATE })
    ];
    return svgWrap(400, 220, s.join(''));
  }

  /* Connect: Trục nhiệt độ 20 °C (6 L) và 60 °C (2 L) — không chấm sẵn đáp án 30 °C, đặt t = ? ở chính giữa (Luật 52) */
  function figConnect() {
    var s = [
      T(270, 30, 'Trục nhiệt độ: 6 L (20 °C) + 2 L (60 °C)', 'Temperature line: 6 L (20 °C) + 2 L (60 °C)', { size: 19, weight: 800, fill: INK }),
      '<line x1="60" y1="132" x2="480" y2="132" stroke="#475569" stroke-width="4"/>',
      '<line x1="60" y1="120" x2="60" y2="144" stroke="' + BLUE + '" stroke-width="3"/>',
      '<line x1="165" y1="124" x2="165" y2="140" stroke="#94a3b8" stroke-width="2"/>',
      '<line x1="270" y1="124" x2="270" y2="140" stroke="#94a3b8" stroke-width="2"/>',
      '<line x1="375" y1="124" x2="375" y2="140" stroke="#94a3b8" stroke-width="2"/>',
      '<line x1="480" y1="120" x2="480" y2="144" stroke="' + RED + '" stroke-width="3"/>',
      '<circle cx="60" cy="132" r="7" fill="' + BLUE + '"/>',
      '<circle cx="480" cy="132" r="7" fill="' + RED + '"/>',
      T(60, 88, '20 °C', '20 °C', { size: 18, weight: 800, fill: BLUE }),
      T(210, 88, 't = ?', 't = ?', { size: 19, weight: 800, fill: INK }),
      T(480, 88, '60 °C', '60 °C', { size: 18, weight: 800, fill: RED }),
      T(270, 186, 'Nước lạnh nhiều gấp 3 lần nước nóng', 'Cold volume is 3× the hot volume', { size: 18, weight: 700, fill: SLATE })
    ];
    return svgWrap(540, 224, s.join(''));
  }

  /* Summary map: Quy trình ngang 3 bước trung tính (Luật 52, 61, 73, 76) */
  function figSummaryMap() {
    var s = [
      T(290, 30, 'Quy trình: Pha nước ấm & Cân bằng nhiệt', 'Flow: Warm Bath Mixing & Heat Balance', { size: 19, weight: 800, fill: INK }),
      '<rect x="14" y="64" width="170" height="150" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      '<rect x="205" y="64" width="170" height="150" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      '<rect x="396" y="64" width="170" height="150" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      '<line x1="186" y1="138" x2="203" y2="138" stroke="#64748b" stroke-width="3"/>',
      '<line x1="377" y1="138" x2="394" y2="138" stroke="#64748b" stroke-width="3"/>',
      T(99, 106, '1. Cùng là nước', '1. Same liquid', { size: 18, weight: 800, fill: BLUE }),
      T(99, 162, 'c triệt tiêu', 'c cancels', { size: 18, weight: 700, fill: SLATE }),
      T(290, 106, '2. Lập PT', '2. Equation', { size: 18, weight: 800, fill: GREEN }),
      T(290, 162, 'Q toả = Q thu', 'Lost = gained', { size: 18, weight: 700, fill: SLATE }),
      T(481, 106, '3. Mô hình', '3. Model', { size: 18, weight: 800, fill: AMBER }),
      T(481, 162, 'Bỏ qua hao phí', 'Losses ignored', { size: 18, weight: 700, fill: SLATE })
    ];
    return svgWrap(580, 232, s.join(''));
  }

  /* KeyPoint card: thẻ có thanh màu dọc bên trái (Luật 52, 76) */
  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 460 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="440" height="96" rx="10" fill="' + bg + '" stroke="' + st + '" stroke-width="2"/>' +
      '<rect x="10" y="10" width="14" height="96" rx="4" fill="' + st + '"/>' +
      T(236, 54, vi, en, { size: 19, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p8-bath-mix',
    version: 1,
    minutes: 30,
    summary: q(
      'Có 10 L nước máy 25 °C trong chậu — cần rót thêm bao nhiêu nước sôi 100 °C để được nước ấm khoảng 37 °C, và đổ thứ nào trước?',
      'With 10 L of 25 °C tap water in a tub, how much 100 °C boiling water reaches ~37 °C, and which goes in first?'
    ),
    terms: [
      { vi: 'phương trình cân bằng nhiệt', en: 'heat balance equation', note: q('khi bỏ qua hao phí, nhiệt lượng nước nóng toả ra bằng nhiệt lượng nước lạnh thu vào: m₁(t₁ − t) = m₂(t − t₂)', 'ignoring losses, heat lost by hot water equals heat gained by cold water: m₁(t₁ − t) = m₂(t − t₂)') },
      { vi: 'nhiệt dung riêng c', en: 'specific heat capacity c', note: q('với nước c = 4180 J/(kg·K); khi pha nước với nước, c giống nhau ở hai vế nên tự triệt tiêu', 'for water c = 4180 J/(kg·K); when mixing water with water, c cancels out on both sides') },
      { vi: 'hao phí nhiệt ra chậu', en: 'tub heat loss', note: q('thành chậu và không khí hấp thụ một phần nhiệt lượng nên nước pha thực tế hơi mát hơn số tính lý tưởng', 'the tub walls and air absorb part of the heat, making the real bath slightly cooler than calculated') },
      { vi: 'quy tắc lạnh trước – nóng sau', en: 'cold-first safety rule', note: q('đổ nước lạnh vào chậu trước rồi thêm nước nóng từ từ, thử lại trước khi tắm', 'run cold water first, add hot slowly, and re-check before bathing') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Phương trình cân bằng nhiệt (Vật lí 8)', en: 'The heat balance equation (Physics 8)' }, url: 'https://www.youtube.com/watch?v=Db-6VCRso0M' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Bài tập vận dụng phương trình cân bằng nhiệt', en: 'Practice problems on heat balance' }, url: 'https://www.youtube.com/watch?v=9Mi5jxky3gw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Cân bằng nhiệt khi pha nước nóng và lạnh', 'Search video: Thermal equilibrium mixing hot and cold water (English)'), url: search('thermal equilibrium mixing hot and cold water physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Hướng dẫn thử nhiệt độ nước tắm an toàn cho bé (NHS)', 'Search video: Safe baby bath temperature check NHS (English)'), url: search('NHS baby bath water temperature cold water first') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mẹ chuẩn bị tắm cho em bé và muốn nước đạt khoảng 37–38 °C (ngang thân nhiệt). Trong chậu đang có sẵn 10 L nước máy ở 25 °C, bên cạnh là ấm nước vừa sôi 100 °C.',
          'Mom is preparing a baby bath aiming for about 37–38 °C (near body temperature). The tub holds 10 L of 25 °C tap water, with a 100 °C kettle nearby.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Chậu có sẵn 10 lít nước 25 độ C và ấm nước sôi 100 độ C chưa đổ chuẩn bị pha tới khoảng 37 độ C.', 'Tub with 10 L of 25 °C water already in and a 100 °C kettle not added yet.')
        },
        prompt: q('Cách ước lượng và thao tác nào vừa hợp lí về cân bằng nhiệt vừa an toàn nhất?', 'Which estimate and procedure is both thermally sound and safest?'),
        options: [
          { text: q('Đổ 10 L nước sôi vào trước cho nóng chậu rồi mới đổ 10 L nước lạnh sau.', 'Pour 10 L of boiling water in first to warm the tub, then add 10 L of cold water.') },
          { text: q('Thêm khoảng 5 L nước sôi vì 37 °C gần bằng nửa quãng giữa 25 °C và 100 °C.', 'Add about 5 L of boiling water because 37 °C is near halfway between 25 °C and 100 °C.') },
          { text: q('Giữ nước lạnh trong chậu trước, thêm từ từ khoảng 1,9 L nước sôi, khuấy đều và thử lại.', 'Keep cold water in first, add about 1.9 L of boiling water slowly, stir well, and re-check.') }
        ],
        answer: 2,
        reveal: q(
          'Chính xác! Bỏ qua hao phí, m(100 − 37) = 10(37 − 25) suy ra 63m = 120 hay m ≈ 1,9 L. Luôn đổ nước lạnh trước, giữ bé tránh xa nước sôi, khuấy đều và thử lại trước khi cho bé vào.',
          'Spot on! Ignoring heat loss, m(100 − 37) = 10(37 − 25) gives 63m = 120, so m ≈ 1.9 L. Always put cold water in first, keep baby away from hot water, stir well, and re-check before the baby goes in.'
        )
      },
      explore: {
        intro: q(
          'Thử nghiệm pha nước lạnh 25 °C và rót từng ca 0,5 L nước sôi 100 °C vào chậu tắm. Hãy đoán trước hướng nghiêng nhiệt độ, rồi bật chế độ hao phí nhiệt của chậu để so với trường hợp lý tưởng.',
          'Experiment with 25 °C cold water and pouring 0.5 L ladles of 100 °C water into the bath tub. Predict which way equilibrium leans, then toggle tub heat loss to compare with the ideal case.'
        ),
        widget: 'p8-bath-mix/bath-mixer',
        tasks: [
          { id: 'predict-side', auto: true, text: q('Dự đoán nhiệt độ cân bằng nghiêng về phía nào khi pha 1 L nước 100 °C với 10 L nước 25 °C.', 'Predict which side the mixed temperature leans toward when mixing 1 L at 100 °C with 10 L at 25 °C.') },
          { id: 'toggle-loss', auto: true, text: q('Bật nút "hao phí nhiệt ra chậu" để quan sát nhiệt độ thực tế thấp hơn nhiệt độ lý tưởng.', 'Toggle "real tub heat loss" on to observe how the actual temperature drops below the ideal reading.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ bảo toàn năng lượng nhiệt tới phương trình bậc nhất', 'From thermal energy balance to a linear equation'),
            items: [
              {
                svg: figEqualMix(),
                alt: q('Trục nhiệt độ minh hoạ 5 lít nước 20 độ C pha 5 lít nước 80 độ C cho đúng trung bình cộng 50 độ C.', 'Temperature line showing 5 L at 20 °C plus 5 L at 80 °C yields the exact 50 °C midpoint.'),
                text: q('Cùng là nước nên c triệt tiêu: m₁(t₁ − t) = m₂(t − t₂); hai lượng bằng nhau ra trung bình.', 'Both are water so c cancels: m₁(t₁ − t) = m₂(t − t₂); equal amounts average.')
              },
              {
                svg: figTubLoss(),
                alt: q('So sánh công thức lý tưởng bỏ qua hao phí với chậu thật có thành chậu và không khí hấp thụ nhiệt.', 'Comparing the ideal zero-loss formula against a real tub whose walls and air absorb heat.'),
                text: q('1 L nước nặng ≈ 1 kg; thực tế chậu và không khí hút bớt nhiệt nên nước hơi mát hơn.', '1 L of water weighs ~1 kg; real tubs and air absorb heat, making the bath cooler.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Công thức m₁(t₁ − t) = m₂(t − t₂) là mô hình lý tưởng bỏ qua hao phí ra chậu và không khí; thực tế luôn cần khuấy đều và đo lại.',
              'The equation m₁(t₁ − t) = m₂(t − t₂) is an ideal zero-loss model; always stir well and re-check in real life.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p8bm-w1',
              type: 'mcq',
              prompt: q('Pha nước 20 °C và 70 °C (bỏ qua hao phí), muốn t gần 70 °C hơn thì chọn lượng thế nào?', 'Mixing 20 °C and 70 °C water (no loss), how do you keep equilibrium closer to 70 °C?'),
              options: [
                { text: q('Dùng thể tích nước 70 °C lớn hơn thể tích nước 20 °C.', 'Use a larger volume of 70 °C water than 20 °C water.'), correct: true, feedback: q('Đúng rồi! Nhiệt độ cân bằng luôn nghiêng về phía phần nước có khối lượng (thể tích) lớn hơn.', 'Right! Equilibrium always leans toward whichever part has the larger mass (volume).') },
                { text: q('Dùng thể tích nước 20 °C lớn hơn thể tích nước 70 °C.', 'Use a larger volume of 20 °C water than 70 °C water.'), feedback: q('Nếu nước 20 °C nhiều hơn thì nhiệt độ hỗn hợp sẽ nghiêng về phía 20 °C.', 'If 20 °C water has the larger volume, the final temperature leans toward 20 °C.') },
                { text: q('Dùng hai thể tích bằng nhau nhưng rót nước nóng vào thật nhanh.', 'Use equal volumes but pour the hot water in very quickly.'), feedback: q('Bỏ qua hao phí, hai thể tích bằng nhau luôn cho đúng trung bình cộng 45 °C bất kể rót nhanh hay chậm.', 'Ignoring losses, equal volumes always hit the exact 45 °C midpoint regardless of pouring speed.') },
                { text: q('Dùng hai thể tích bằng nhau và chọn chậu nhựa thành dày hơn.', 'Use equal volumes inside a thicker plastic tub.'), feedback: q('Chậu dày hơn chỉ hấp thụ thêm nhiệt khiến hỗn hợp mát hơn, không làm nghiêng về phía 70 °C.', 'A thicker tub absorbs more heat, cooling the mix rather than shifting it toward 70 °C.') }
              ],
              explain: q('Từ m₁(70 − t) = m₂(t − 20), muốn (70 − t) nhỏ hơn (t − 20) thì phải có m₁ > m₂.', 'From m₁(70 − t) = m₂(t − 20), making (70 − t) smaller than (t − 20) requires m₁ > m₂.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Quy trình 3 bước: cùng là nước nên c triệt tiêu, lập phương trình cân bằng nhiệt và mô hình bỏ qua hao phí.', 'Three-step flow: same liquid so c cancels, heat balance equation, and model ignoring losses.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', BLUE, 'm₁(t₁ − t) = m₂(t − t₂)', 'm₁(t₁ − t) = m₂(t − t₂)'),
            alt: q('Phương trình cân bằng nhiệt khi pha nước với nước.', 'Heat balance equation for mixing water with water.'),
            text: q('Pha nước với nước: nhiệt dung riêng c tự triệt tiêu.', 'Water with water: specific heat c cancels out.')
          },
          {
            svg: figKpCard('#f0fdf4', GREEN, 'Nghiêng về bên nhiều nước', 'Leans toward larger volume'),
            alt: q('Nhiệt độ cân bằng nghiêng về phía phần nước nhiều hơn.', 'Equilibrium temperature leans toward the larger volume.'),
            text: q('Lượng bằng nhau ra trung bình; lệch nhau nghiêng bên lớn.', 'Equal amounts average; unequal lean to larger side.')
          },
          {
            svg: figKpCard('#fef3c7', AMBER, 'Lý tưởng: bỏ qua hao phí', 'Ideal: losses ignored'),
            alt: q('Số tính từ công thức là kết quả lý tưởng bỏ qua hao phí.', 'The computed figure is ideal and ignores heat losses.'),
            text: q('Số tính là số lý tưởng.', 'The computed value is ideal.')
          }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: q('Ôn lại năng lượng nhiệt và công thức Q = mcΔt trong KHTN 8 Bài 26–27.', 'Review thermal energy and Q = mcΔt in Science 8 Lessons 26–27.')
          },
          {
            lesson: 'm8-linear-eq',
            note: q('Ôn lại cách biến đổi và giải phương trình bậc nhất một ẩn trong Toán 8.', 'Review solving linear equations in one variable in Maths 8.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8bm-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Khi pha hai lượng nước bằng nhau ở hai nhiệt độ khác nhau (bỏ qua hao phí nhiệt), vì sao nhiệt độ cân bằng đúng bằng trung bình cộng của hai nhiệt độ ban đầu?',
              'When mixing two equal volumes of water at different temperatures (ignoring heat loss), why does equilibrium equal the exact average?'
            ),
            options: [
              { text: q('Vì m₁ = m₂ và cùng là nước nên độ giảm của nước nóng bằng độ tăng của nước lạnh.', 'Because m₁ = m₂ and both are water, the hot water’s drop equals the cold water’s rise.'), correct: true, feedback: q('Chính xác! Chia hai vế của m₁(t₁ − t) = m₂(t − t₂) cho m và c còn t₁ − t = t − t₂, suy ra t = (t₁ + t₂)/2.', 'Correct! Canceling m and c from m₁(t₁ − t) = m₂(t − t₂) leaves t₁ − t = t − t₂, so t = (t₁ + t₂)/2.') },
              { text: q('Vì nước nóng luôn mất đúng một nửa nhiệt độ ban đầu khi chạm nước lạnh.', 'Because hot water always loses exactly half its starting temperature on contact.'), feedback: q('Độ giảm phụ thuộc vào cả nhiệt độ nước lạnh nữa, không phải lúc nào cũng mất một nửa.', 'The temperature drop depends on the cold water’s temperature too, not always half.') },
              { text: q('Vì nhiệt độ hỗn hợp của bất kì hai chất lỏng nào pha với nhau cũng là trung bình cộng.', 'Because mixing any two liquids always yields the simple average of their temperatures.'), feedback: q('Nếu hai chất lỏng có nhiệt dung riêng khác nhau (như dầu và nước) hoặc khối lượng khác nhau thì không ra trung bình cộng.', 'Different liquids (like oil and water) or unequal masses do not yield the simple average.') },
              { text: q('Vì tổng nhiệt độ hai phần nước luôn được giữ nguyên không đổi trước và sau khi pha.', 'Because the sum of the two temperatures stays constant before and after mixing.'), feedback: q('Cái được bảo toàn là tổng năng lượng nhiệt (nhiệt toả = nhiệt thu), không phải tổng nhiệt độ.', 'Thermal energy is conserved (heat lost = heat gained), not the sum of temperatures.') }
            ],
            explain: q('Khi m₁ = m₂ và cùng chất lỏng, m và c triệt tiêu cho t₁ − t = t − t₂ hay t = (t₁ + t₂)/2.', 'When m₁ = m₂ for the same liquid, m and c cancel to give t₁ − t = t − t₂, or t = (t₁ + t₂)/2.')
          },
          {
            id: 'p8bm-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Pha 2 L nước sôi 100 °C với 8 L nước lạnh 25 °C (bỏ qua hao phí nhiệt). Nhiệt độ cân bằng của hỗn hợp bằng bao nhiêu độ C?',
              'Mix 2 L of 100 °C boiling water with 8 L of 25 °C cold water (ignoring heat loss). What is the equilibrium temperature in °C?'
            ),
            answer: 40,
            unit: q('°C', '°C'),
            wrongFeedback: q('Giải 2(100 − t) = 8(t − 25) → 200 − 2t = 8t − 200 → 10t = 400 → t = 40 °C.', 'Solve 2(100 − t) = 8(t − 25) → 200 − 2t = 8t − 200 → 10t = 400 → t = 40 °C.'),
            explain: q('2(100 − t) = 8(t − 25) suy ra 10t = 400, nên t = 40 °C.', '2(100 − t) = 8(t − 25) gives 10t = 400, so t = 40 °C.')
          },
          {
            id: 'p8bm-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hùng đổ 10 L nước 25 °C và 2 L nước 100 °C vào nhau rồi tính nhẩm: t = (25 + 100) : 2 = 62,5 °C. Lỗi sai của Hùng là gì?',
              'Hung mixes 10 L of 25 °C water with 2 L of 100 °C water and computes t = (25 + 100) / 2 = 62.5 °C. What is Hung’s mistake?'
            ),
            options: [
              { text: q('Hùng lấy trung bình cộng dù hai thể tích nước không bằng nhau (10 L khác 2 L).', 'Hung took the simple average despite unequal water volumes (10 L vs 2 L).'), correct: true, feedback: q('Chính xác! Trung bình cộng chỉ đúng khi hai lượng bằng nhau; ở đây 10 L nhiều gấp 5 lần 2 L nên kết quả đúng chỉ là 37,5 °C.', 'Exactly! Averaging only works for equal volumes; here 10 L is 5× 2 L, so the true equilibrium is 37.5 °C.') },
              { text: q('Hùng quên đổi nhiệt độ từ độ C sang độ K trước khi chia đôi hai số.', 'Hung forgot to convert Celsius to Kelvin before halving the sum.'), feedback: q('Đổi sang Kelvin rồi chia đôi và đổi ngược lại vẫn ra đúng 62,5 °C; lỗi thật là do hai lượng nước chênh lệch.', 'Converting to Kelvin and back still gives 62.5 °C; the real error is unequal water volumes.') },
              { text: q('Hùng phải lấy hiệu 100 − 25 rồi chia cho tổng thể tích 12 L nước.', 'Hung should have subtracted 100 − 25 and divided by the total 12 L.'), feedback: q('Đúng là 2 × (100 − 25) : 12 = 12,5 °C, tức 37,5 °C; Hùng quên nhân với 2 L nước nóng.', 'The rise is 2 × (100 − 25) / 12 = 12.5 °C, i.e. 37.5 °C; Hung forgot the 2 L of hot water.') },
              { text: q('Hùng chưa nhân thêm nhiệt dung riêng 4180 J/(kg·K) vào biểu thức chia đôi.', 'Hung did not multiply the halved result by specific heat 4180 J/(kg·K).'), feedback: q('Cả hai phần đều là nước nên c = 4180 triệt tiêu ở hai vế; lỗi là không nhân mỗi nhiệt độ với thể tích tương ứng.', 'Both parts are water so c cancels; the error is ignoring the unequal volumes 10 L and 2 L.') }
            ],
            explain: q('Vì 10 L ≠ 2 L, không được lấy trung bình cộng mà phải giải 2(100 − t) = 10(t − 25) → t = 37,5 °C.', 'Since 10 L ≠ 2 L, do not average; solve 2(100 − t) = 10(t − 25) → t = 37.5 °C.')
          },
          {
            id: 'p8bm-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Trục nhiệt độ từ 20 độ C (6 L) tới 60 độ C (2 L) với điểm cân bằng t cần tính.', 'Temperature line from 20 °C (6 L) to 60 °C (2 L) with unknown equilibrium temperature t.')
            },
            prompt: q(
              'Ghép KHTN 8 và Toán 8: quan sát trục nhiệt độ khi pha 6 L nước 20 °C với 2 L nước 60 °C (bỏ qua hao phí). Điểm cân bằng t bằng bao nhiêu độ C?',
              'Linking Science 8 and Maths 8: look at the temperature line for mixing 6 L at 20 °C with 2 L at 60 °C (ignoring losses). What is equilibrium temperature t?'
            ),
            options: [
              { text: q('30 °C (nằm cách 20 °C đúng 1/4 quãng tới 60 °C).', '30 °C (one quarter of the way from 20 °C to 60 °C).'), correct: true, feedback: q('Chuẩn! Giải 2(60 − t) = 6(t − 20) → 8t = 240 → t = 30 °C.', 'Spot on! Solving 2(60 − t) = 6(t − 20) gives 8t = 240, so t = 30 °C.') },
              { text: q('40 °C (nằm đúng chính giữa 20 °C và 60 °C).', '40 °C (right at the midpoint between 20 °C and 60 °C).'), feedback: q('40 °C chỉ đúng khi hai thể tích bằng nhau; ở đây nước 20 °C nhiều gấp 3 lần nước 60 °C.', '40 °C requires equal volumes; here 20 °C water has 3× the volume of 60 °C water.') },
              { text: q('50 °C (nằm cách 60 °C đúng 1/4 quãng tới 20 °C).', '50 °C (one quarter of the way from 60 °C toward 20 °C).'), feedback: q('Bạn bị đảo ngược tỉ lệ: phần nước 20 °C nhiều gấp 3 lần nên t phải nằm gần 20 °C hơn (30 °C).', 'That flips the ratio: 20 °C has 3× the volume so t must sit closer to 20 °C (30 °C).') },
              { text: q('25 °C (vì cộng thêm 5 °C vào nhiệt độ nước lạnh).', '25 °C (just adding 5 °C to the cold water temperature).'), feedback: q('Thay vào phương trình: 2(60 − t) = 6(t − 20) cho t = 30 °C, tức tăng thêm 10 °C.', 'Plugging into 2(60 − t) = 6(t − 20) gives t = 30 °C, a 10 °C rise.') }
            ],
            explain: q('2(60 − t) = 6(t − 20) suy ra 120 − 2t = 6t − 120 → 8t = 240 → t = 30 °C.', '2(60 − t) = 6(t − 20) gives 8t = 240, so t = 30 °C.')
          },
          {
            id: 'p8bm-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Chậu đang có 12 L nước mát 22 °C. Cần rót thêm bao nhiêu lít nước nóng 97 °C để hỗn hợp đạt đúng 37 °C (bỏ qua hao phí nhiệt)?',
              'A tub holds 12 L of 22 °C cool water. How many litres of 97 °C hot water must be added to reach 37 °C (ignoring heat loss)?'
            ),
            answer: 3,
            unit: q('L', 'L'),
            wrongFeedback: q('Lập phương trình m(97 − 37) = 12(37 − 22) → 60m = 180 → m = 3 L.', 'Set up m(97 − 37) = 12(37 − 22) → 60m = 180 → m = 3 L.'),
            explain: q('m(97 − 37) = 12(37 − 22) suy ra 60m = 180, nên m = 3 L.', 'm(97 − 37) = 12(37 − 22) gives 60m = 180, so m = 3 L.')
          },
          {
            id: 'p8bm-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Theo công thức lý tưởng, bố tính 2 L nước sôi cho chậu 10 L nước 25 °C đạt 37,5 °C. Nhưng khi rót đúng 2 L và khuấy đều, nhiệt kế chỉ 36,5 °C. Nguyên nhân vật lí chính là gì?',
              'By the ideal equation, Dad calculates 2 L of boiling water should bring the 10 L, 25 °C tub to 37.5 °C. After pouring 2 L and stirring, the thermometer reads 36.5 °C. What is the main physical cause?'
            ),
            options: [
              { text: q('Một phần nhiệt lượng đã truyền làm ấm thành chậu và thoát ra không khí xung quanh.', 'Part of the thermal energy warmed the tub walls and escaped into the surrounding air.'), correct: true, feedback: q('Đúng rồi! Thành chậu và không khí hấp thụ một phần nhiệt lượng nên nhiệt độ thực tế thấp hơn kết quả lý tưởng.', 'Right! The tub walls and air absorb part of the heat, making the real temperature lower than ideal.') },
              { text: q('Khi khuấy đều bằng tay, nhiệt dung riêng của nước tăng gấp đôi nên nước nguội đi.', 'Stirring by hand doubles the specific heat of water, making the bath cool down.'), feedback: q('Nhiệt dung riêng của nước không đổi khi khuấy; khuấy chỉ giúp nhiệt phân bố đều khắp chậu.', 'Water’s specific heat does not change when stirred; stirring only evens out the temperature.') },
              { text: q('Nước nóng nhẹ hơn nên nổi hết lên mặt và không truyền nhiệt cho nước lạnh bên dưới.', 'Hot water is lighter so it floats on top and refuses to heat the cold water below.'), feedback: q('Bố đã khuấy đều nên hai lớp nước trộn lẫn hoàn toàn; chênh lệch 1 °C là do hao phí nhiệt ra chậu và không khí.', 'Dad stirred thoroughly so both layers mixed; the 1 °C drop comes from heat loss to the tub and air.') },
              { text: q('Nước lạnh có nhiệt dung riêng lớn hơn nên thu nhiều nhiệt hơn.', 'Cold water has a higher specific heat, so it absorbs more.'), feedback: q('c của nước gần như không đổi từ 25 đến 100 °C.', 'Water’s c barely changes from 25 to 100 °C.') }
            ],
            explain: q('Công thức lý tưởng bỏ qua hao phí; thực tế thành chậu và không khí hút bớt nhiệt làm nước mát hơn một chút.', 'The ideal formula ignores heat loss; in practice the tub and air absorb heat, leaving the water slightly cooler.')
          }
        ]
      },
      apply: {
        intro: q('Áp dụng cân bằng nhiệt và quy tắc an toàn vào pha nước tắm thực tế tại nhà.', 'Apply heat balance and safety rules to real bath mixing at home.'),
        questions: [
          {
            id: 'p8bm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Biết chậu nhựa làm nước thực tế hơi mát hơn công thức lý tưởng, cách điều chỉnh nào an toàn nhất khi pha nước tắm cho em bé?',
              'Knowing a plastic tub makes the bath slightly cooler than the ideal formula predicts, what is the safest adjustment?'
            ),
            options: [
              { text: q('Rót lượng tính được, khuấy đều rồi đo; còn mát mới thêm từng chút nóng.', 'Pour the estimate, stir, and test; add hot water bit by bit if still cool.'), correct: true, feedback: q('Chuẩn xác! Thêm nóng từng ít một, khuấy đều và đo lại ngoài tầm với của bé là cách an toàn nhất.', 'Spot on! Adding hot water gradually, stirring well, and re-testing away from the baby is safest.') },
              { text: q('Đổ luôn lượng nước sôi nhiều gấp đôi công thức ngay từ đầu để trừ hao sẵn.', 'Pour double the calculated boiling water right away to pre-compensate.'), feedback: q('Đổ gấp đôi nước sôi rất dễ làm nước vượt quá 45 °C, gây nguy cơ bỏng nặng cho da em bé.', 'Doubling boiling water easily pushes temperature above 45 °C, creating a serious scald hazard.') },
              { text: q('Rót đúng 1,9 L rồi cho bé vào luôn, không thử lại.', 'Pour exactly 1.9 L and put the baby in without re-checking.'), feedback: q('Số tính bỏ qua hao phí và chỗ nước nóng cục bộ; luôn khuấy và thử lại.', 'The figure ignores losses and hot patches; always stir and re-check.') },
              { text: q('Không cần khuấy nước sau khi thêm nước nóng để giữ lớp nước ấm ở phía trên.', 'Skip stirring after adding hot water so the warm layer stays on top.'), feedback: q('Không khuấy sẽ tạo các ổ nước nóng cục bộ rất dễ làm bỏng da bé; luôn phải khuấy thật đều.', 'Not stirring leaves dangerous scalding hot patches; always stir thoroughly.') }
            ],
            explain: q('Luôn pha xong khi bé ở xa, thêm nước nóng từng ít một, khuấy đều và đo lại bằng khuỷu tay hoặc nhiệt kế.', 'Always mix away from the baby, add hot water gradually, stir well, and re-test with an elbow or thermometer.')
          },
          {
            id: 'p8bm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Theo khuyến cáo an toàn tắm trẻ nhỏ (NHS), vì sao luôn phải đổ nước lạnh vào chậu trước rồi mới thêm nước nóng và khuấy đều?',
              'Following baby bath safety guidance (NHS), why should you always run cold water first, add hot water after, and stir well?'
            ),
            options: [
              { text: q('Tránh đáy chậu quá nóng, giảm nguy cơ bỏng nếu trẻ chạm phải và xoá các vùng nước nóng cục bộ.', 'Prevents a scalding tub bottom, lowers burn risk if touched, and removes hot patches.'), correct: true, feedback: q('Chính xác! Đổ lạnh trước bảo vệ an toàn ngay cả khi có sự cố, và khuấy đều đảm bảo nhiệt độ đồng nhất khắp chậu.', 'Exactly! Cold-first prevents scalding accidents, and thorough stirring ensures even warmth throughout.') },
              { text: q('Đổ nước lạnh trước giúp tiết kiệm một nửa lượng nước sôi cần dùng so với đổ nóng trước.', 'Putting cold water in first cuts the needed boiling water in half compared with hot-first.'), feedback: q('Thứ tự đổ không làm giảm một nửa lượng nhiệt cần thiết; mục đích chính là an toàn chống bỏng.', 'Pouring order does not halve the heat needed; the primary reason is scald prevention.') },
              { text: q('Nước nóng đổ sau sẽ tự động giữ nguyên đúng 37 °C mà không cần thử lại bằng tay hay nhiệt kế.', 'Hot water poured second automatically locks the bath at 37 °C without needing a check.'), feedback: q('Nhiệt độ phụ thuộc tỉ lệ thể tích và hao phí nên lúc nào cũng phải khuấy đều và kiểm tra lại.', 'Temperature depends on volumes and losses, so you must always stir and check.') },
              { text: q('Nước lạnh đổ trước ngăn không cho thành chậu nhựa hấp thụ bất kì nhiệt lượng nào.', 'Cold water first completely stops the plastic tub walls from absorbing any heat.'), feedback: q('Thành chậu vẫn hấp thụ một phần nhiệt khi nước ấm lên; đổ lạnh trước là để đảm bảo an toàn.', 'The tub still absorbs some heat as the water warms; cold-first is a vital safety habit.') }
            ],
            explain: q('Đổ lạnh trước – nóng sau, khuấy đều và giữ bé tránh xa nước sôi là quy tắc an toàn chống bỏng.', 'Cold water first, hot water after, thorough stirring, and keeping baby away prevent scalding burns.')
          },
          {
            id: 'p8bm-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở nhà không có nhiệt kế đo nước tắm, sau khi đã đổ nước lạnh trước, thêm nước nóng và khuấy đều, cách kiểm tra nhiệt độ an toàn nhất theo hướng dẫn chăm sóc trẻ nhỏ (NHS) là gì?',
              'Without a bath thermometer at home, after running cold water first, adding hot water, and stirring well, what is the safest temperature check (NHS guidance)?'
            ),
            options: [
              { text: q('Nhúng khuỷu tay vào nước; thấy ấm dễ chịu ngang thân nhiệt (~37–38 °C) là đạt.', 'Dip your elbow in; it should feel comfortably like body warmth (~37–38 °C).'), correct: true, feedback: q('Đúng rồi! Da vùng khuỷu tay nhạy nhiệt hơn đầu ngón tay và phản ánh chính xác cảm giác của da em bé.', 'Right! Elbow skin is more sensitive than fingertips and better matches how the bath feels to a baby.') },
              { text: q('Chạm nhanh đầu ngón tay trỏ vào mặt nước rồi nhấc lên ngay để khỏi ướt tay.', 'Quickly tap the surface with one fingertip and pull out right away.'), feedback: q('Đầu ngón tay người lớn chịu nóng tốt hơn da em bé nhiều nên dễ đánh giá sai nước đang quá nóng.', 'Adult fingertips tolerate much higher heat than baby skin, risking an overly hot bath.') },
              { text: q('Chỉ cần nhìn mặt nước không còn bốc khói trắng là chắc chắn đã đạt 37 °C.', 'Just check that steam is no longer rising to be sure it is 37 °C.'), feedback: q('Nước 45–50 °C trong phòng ấm vẫn ít thấy hơi bốc nhưng đã đủ gây bỏng cho da trẻ nhỏ.', 'Water at 45–50 °C may show little visible steam in a warm room yet can still scald baby skin.') },
              { text: q('Nhúng cả bàn tay vài giây, không thấy bỏng là đạt.', 'Dip your whole hand briefly; if it doesn’t burn, it’s fine.'), feedback: q('Tay người lớn chịu nóng tốt hơn da bé.', 'Adult hands tolerate more heat than baby skin.') }
            ],
            explain: q('Khi không có nhiệt kế, khuấy đều nước rồi thử bằng khuỷu tay: nước đạt khi ấm dễ chịu ngang thân nhiệt (~37–38 °C).', 'Without a thermometer, stir well and check with your elbow: it should feel comfortably near body temperature (~37–38 °C).')
          },
          {
            id: 'p8bm-a4',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Em hãy viết ngắn gọn quy trình 3 bước pha nước tắm an toàn cho em bé khi nhà không có nhiệt kế (nêu rõ thứ tự đổ nước, cách xử lí hao phí nhiệt và cách thử nhiệt độ).',
              'Write a concise 3-step safe baby bath mixing guide when you have no thermometer (stating pouring order, handling heat loss, and temperature checking).'
            ),
            points: [
              q('Đổ nước lạnh vào chậu trước, giữ em bé tránh xa ấm nước sôi.', 'Fill with cold water first and keep the baby away from boiling water.'),
              q('Thêm nước nóng từ từ rồi khuấy đều tay để xoá các vùng nước nóng cục bộ.', 'Add hot water slowly and stir well to remove any hot patches.'),
              q('Thử khuỷu tay (~37–38 °C); còn mát thì thêm từng chút nóng và thử lại.', 'Check with your elbow (feels like body temp ~37–38 °C); if tub loss cooled it, add small splashes and re-check.')
            ],
            model: q(
              '1) Đổ nước lạnh trước, giữ bé xa nước sôi. 2) Thêm nước nóng từ từ rồi khuấy đều cho tan ổ nước nóng. 3) Thử khuỷu tay thấy ấm ngang thân nhiệt (~37–38 °C); nếu chậu hút nhiệt làm hơi mát thì thêm từng chút nóng, khuấy đều và thử lại.',
              '1) Run cold water first, keeping baby away from boiling water. 2) Add hot water slowly and stir well to clear hot patches. 3) Elbow-check (~37–38 °C); if tub loss made it cool, add a little hot water, stir, and re-check.'
            ),
            explain: q('Đổ lạnh trước, thêm nóng từ từ, khuấy đều và thử khuỷu tay (~37–38 °C).', 'Cold first, add hot slowly, stir well, and elbow-check (~37–38 °C).')
          }
        ],
        mission: q(
          'Hôm nay ở nhà, hãy thử dùng công thức cân bằng nhiệt để ước lượng tỉ lệ nước nóng – nước lạnh khi pha một cốc nước ấm uống (~40 °C) rồi kiểm chứng cùng người lớn.',
          'At home today, use the heat-balance equation to estimate the hot-to-cold ratio for a warm glass of water (~40 °C) and verify with an adult.'
        )
      },
      review: {
        cards: [
          { id: 'p8bm-r1', front: q('Vì sao khi pha nước nóng với nước lạnh, nhiệt dung riêng c biến mất khỏi phương trình?', 'Why does specific heat c cancel when mixing hot and cold water?'), back: q('Vì hai phần đều là nước có cùng c = 4180 J/(kg·K), chia hai vế cho c còn m₁(t₁ − t) = m₂(t − t₂).', 'Both parts are water with the same c, so dividing both sides by c leaves m₁(t₁ − t) = m₂(t − t₂).') },
          { id: 'p8bm-r2', front: q('Khi nào nhiệt độ hỗn hợp đúng bằng trung bình cộng (t₁ + t₂)/2?', 'When does the mixed temperature equal the exact average (t₁ + t₂)/2?'), back: q('Khi pha hai khối lượng bằng nhau của cùng một chất lỏng và bỏ qua hao phí nhiệt.', 'When mixing equal masses of the same liquid while ignoring heat losses.') },
          { id: 'p8bm-r3', front: q('Pha 10 L nước 25 °C với nước sôi 100 °C để đạt 37 °C cần khoảng mấy lít nước sôi (lý tưởng)?', 'How much 100 °C water brings 10 L of 25 °C water to 37 °C (ideal)?'), back: q('m(100 − 37) = 10(37 − 25) → 63m = 120 → m ≈ 1,9 L.', 'm(100 − 37) = 10(37 − 25) → 63m = 120 → m ≈ 1.9 L.') },
          { id: 'p8bm-r4', front: q('Vì sao nước pha thực tế trong chậu nhựa thường hơi mát hơn số tính bằng công thức?', 'Why is real bath water in a plastic tub slightly cooler than calculated?'), back: q('Vì thành chậu và không khí xung quanh cũng hấp thụ một phần nhiệt lượng từ nước nóng.', 'Because the tub walls and surrounding air absorb part of the heat from the hot water.') },
          { id: 'p8bm-r5', front: q('Thứ tự đổ nước và cách thử nhiệt độ an toàn cho trẻ nhỏ khi không có nhiệt kế là gì?', 'What are the safe pouring order and thermometer-free check for a baby bath?'), back: q('Đổ lạnh trước, thêm nóng từ từ sau, khuấy đều và nhúng khuỷu tay kiểm tra thấy ấm ngang thân nhiệt (~37–38 °C).', 'Cold water first, add hot slowly after, stir well, and dip your elbow to feel body warmth (~37–38 °C).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

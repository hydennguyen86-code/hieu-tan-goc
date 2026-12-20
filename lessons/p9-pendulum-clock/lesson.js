/* p9-pendulum-clock — Đồng hồ quả lắc chạy chậm
 * Liên môn: KHTN 9 (Bài 3: Cơ năng — con lắc đơn, KNTT tr. 19)
 *         × Toán 9 (Căn bậc hai).
 * Luật 21, 52, 59, 70, 72, 73, 74, 75, 76: Mọi KL.svg.t dùng size >= 18; nêu rõ điều kiện góc nhỏ (<= 10°) trên Trái Đất.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', PURPLE = '#6d28d9', GREEN = '#15803d', AMBER = '#b45309', BLUE = '#2563eb', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: Đồng hồ quả lắc chạy chậm 3 phút mỗi ngày + đai ốc chỉnh ở đáy quả lắc (Luật 51, 76) */
  function figHook() {
    var s = [
      T(270, 30, 'Đồng hồ quả lắc chạy chậm 3 phút mỗi ngày', 'Pendulum clock losing 3 minutes daily', { size: 19, weight: 800, fill: INK }),
      '<rect x="20" y="56" width="184" height="172" rx="12" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2"/>',
      '<circle cx="112" cy="106" r="32" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2.2"/>',
      '<line x1="112" y1="106" x2="112" y2="82" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>',
      '<line x1="112" y1="106" x2="132" y2="114" stroke="' + PURPLE + '" stroke-width="2.2" stroke-linecap="round"/>',
      '<line x1="112" y1="138" x2="112" y2="190" stroke="' + INK + '" stroke-width="2.5"/>',
      '<circle cx="112" cy="190" r="14" fill="#f59e0b" stroke="' + AMBER + '" stroke-width="2"/>',
      '<rect x="104" y="206" width="16" height="8" rx="2" fill="' + SLATE + '"/>',
      '<rect x="222" y="56" width="298" height="172" rx="12" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2"/>',
      T(371, 100, 'Mỗi nhịp quá lâu', 'Each swing too slow', { size: 18, weight: 800, fill: PURPLE }),
      T(371, 146, 'Đai ốc dưới quả lắc:', 'Bottom adjusting nut:', { size: 18, weight: 700, fill: INK }),
      T(371, 194, 'Vặn lên ↑ hay xuống ↓?', 'Turn UP ↑ or DOWN ↓?', { size: 18, weight: 800, fill: AMBER })
    ];
    return svgWrap(540, 244, s.join(''));
  }

  /* Why 1: Bảng 2 cột đối chiếu yếu tố làm đổi T và không đổi T ở góc nhỏ (Luật 77: viewBox 400, size >= 21) */
  function figFactors() {
    var s = [
      T(200, 30, 'Góc nhỏ (≤ 10°): gì đổi T?', 'Small angle (≤ 10°): T?', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="54" width="182" height="164" rx="10" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2"/>',
      '<rect x="206" y="54" width="182" height="164" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(103, 90, 'LÀM ĐỔI T', 'CHANGES T', { size: 21, weight: 800, fill: PURPLE }),
      T(103, 138, 'Chiều dài L', 'Length L', { size: 21, weight: 700, fill: INK }),
      T(103, 186, 'T ≈ 2√L', 'T ≈ 2√L', { size: 21, weight: 800, fill: PURPLE }),
      T(297, 90, 'KHÔNG ĐỔI', 'NO EFFECT', { size: 21, weight: 800, fill: GREEN }),
      T(297, 138, 'Khối lượng m', 'Bob mass m', { size: 21, weight: 700, fill: INK }),
      T(297, 186, 'Góc ≤ 10°', 'Angle ≤ 10°', { size: 21, weight: 700, fill: SLATE })
    ];
    return svgWrap(400, 232, s.join(''));
  }

  /* Why 2: Quy luật căn bậc hai 4x L -> 2x T (Luật 77: viewBox 400, size >= 21) */
  function figSqrtScale() {
    var s = [
      T(200, 30, 'Quy luật căn bậc hai của T', 'Square-root rule for T', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="56" width="182" height="144" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(103, 104, 'L = 1 m', 'L = 1 m', { size: 21, weight: 800, fill: BLUE }),
      T(103, 158, 'T ≈ 2 s', 'T ≈ 2 s', { size: 21, weight: 800, fill: INK }),
      '<rect x="206" y="56" width="182" height="144" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(297, 104, 'L gấp 4 lần', '4× length L', { size: 21, weight: 800, fill: AMBER }),
      T(297, 158, 'T gấp 2 lần', '2× period T', { size: 21, weight: 800, fill: INK })
    ];
    return svgWrap(400, 216, s.join(''));
  }

  /* Connect: Đồ thị T = 2*sqrt(L) đúng tỉ lệ toạ độ */
  function figConnect() {
    // L in [0, 2.5] -> x in [84, 484] (160 px per 1 m)
    // T in [0, 3.5] -> y in [198, 44] (44 px per 1 s)
    // (1.0, 2.0) -> (244, 110); (2.25, 3.0) -> (444, 66)
    var s = [
      T(270, 28, 'Đồ thị T ≈ 2√L (góc nhỏ, Trái Đất)', 'Graph T ≈ 2√L (small angle, Earth)', { size: 19, weight: 800, fill: INK }),
      '<line x1="84" y1="198" x2="504" y2="198" stroke="#475569" stroke-width="2"/>',
      '<line x1="84" y1="198" x2="84" y2="48" stroke="#475569" stroke-width="2"/>',
      '<path d="M 84 198 Q 132 128 244 110 T 444 66" fill="none" stroke="' + PURPLE + '" stroke-width="3.2"/>',
      '<line x1="244" y1="198" x2="244" y2="110" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="84" y1="110" x2="244" y2="110" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>',
      '<line x1="444" y1="198" x2="444" y2="66" stroke="' + AMBER + '" stroke-width="2" stroke-dasharray="5 4"/>',
      '<line x1="84" y1="66" x2="444" y2="66" stroke="' + AMBER + '" stroke-width="2" stroke-dasharray="5 4"/>',
      '<circle cx="244" cy="110" r="6" fill="' + PURPLE + '"/>',
      '<circle cx="444" cy="66" r="7" fill="#f59e0b" stroke="' + AMBER + '" stroke-width="2"/>',
      T(244, 228, '1,0 m', '1.0 m', { size: 18, weight: 700, fill: PURPLE }),
      T(444, 228, '2,25 m', '2.25 m', { size: 18, weight: 800, fill: AMBER }),
      T(44, 114, '2 s', '2 s', { size: 18, weight: 700, fill: PURPLE }),
      T(44, 70, '? s', '? s', { size: 18, weight: 800, fill: AMBER })
    ];
    return svgWrap(540, 250, s.join(''));
  }

  /* Summary map: Lưới 2x2 trung tính không lộ đáp án a1-a4 (Luật 52, 61, 73, 76) */
  function figSummaryMap() {
    var s = [
      T(290, 30, 'Lưới nhớ nhanh: Con lắc đơn & Căn bậc hai', 'Quick Grid: Simple Pendulum & Square Roots', { size: 19, weight: 800, fill: INK }),
      '<rect x="16" y="58" width="266" height="82" rx="10" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2"/>',
      '<rect x="298" y="58" width="266" height="82" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      '<rect x="16" y="152" width="266" height="82" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      '<rect x="298" y="152" width="266" height="82" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(149, 96, 'T ≈ 2√L (góc nhỏ)', 'T ≈ 2√L (small θ)', { size: 18, weight: 800, fill: PURPLE }),
      T(431, 96, 'Không phụ thuộc m', 'Independent of m', { size: 18, weight: 800, fill: GREEN }),
      T(149, 190, 'Chỉnh chiều dài L', 'Adjust length L', { size: 18, weight: 800, fill: AMBER }),
      T(431, 190, 'Xích đu', 'Swings', { size: 18, weight: 800, fill: BLUE })
    ];
    return svgWrap(580, 252, s.join(''));
  }

  /* KeyPoint card: khung viền kép kiểu thẻ thí nghiệm (Luật 52, 76) */
  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 460 118" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="444" height="102" rx="12" fill="' + bg + '" stroke="' + st + '" stroke-width="2"/>' +
      '<rect x="14" y="14" width="432" height="90" rx="8" fill="none" stroke="' + st + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      T(230, 56, vi, en, { size: 19, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-pendulum-clock',
    version: 1,
    minutes: 30,
    summary: q(
      'Đồng hồ quả lắc mỗi ngày chậm vài phút — phải vặn đai ốc lên hay xuống, và làm sao đẩy xích đu lên cao mà ít tốn sức?',
      'A pendulum clock loses a few minutes daily — turn its nut up or down, and how do you push a swing higher with little effort?'
    ),
    terms: [
      { vi: 'chu kì dao động T', en: 'period T', note: q('thời gian để con lắc thực hiện trọn một dao động đi rồi quay lại vị trí ban đầu, đơn vị giây (s)', 'time for one full back-and-forth swing, measured in seconds (s)') },
      { vi: 'hệ thức góc nhỏ T ≈ 2√L', en: 'small-angle rule T ≈ 2√L', note: q('áp dụng khi góc lệch nhỏ (≤ 10°) trên bề mặt Trái Đất, với L tính bằng mét và T tính bằng giây', 'valid for small angles (≤ 10°) at Earth’s surface, with L in metres and T in seconds') },
      { vi: 'độc lập với khối lượng', en: 'mass independence', note: q('ở góc nhỏ và bỏ qua lực cản không khí, thay đổi khối lượng quả nặng không làm thay đổi chu kì T', 'at small angles ignoring air drag, changing the bob mass does not change period T') },
      { vi: 'đẩy đúng nhịp (cộng hưởng)', en: 'rhythmic pushing (resonance)', note: q('cách làm xích đu lên cao dần bằng những cú đẩy nhỏ', 'a way to build a swing up with small pushes') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thí nghiệm con lắc đơn tự chế', en: 'A home-made simple pendulum experiment' }, url: 'https://www.youtube.com/watch?v=KXwUKv27F0k' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thực hành khảo sát chu kì con lắc đơn', en: 'Investigating the period of a simple pendulum' }, url: 'https://www.youtube.com/watch?v=Dw21rx0cks8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Vì sao khối lượng không đổi chu kì con lắc', 'Search video: Simple pendulum period length vs mass (English)'), url: search('simple pendulum period length mass experiment physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Nguyên lí đồng hồ quả lắc và cộng hưởng xích đu', 'Search video: Pendulum clock regulation and swing resonance (English)'), url: search('how pendulum clock works regulating nut resonance swing') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiếc đồng hồ quả lắc treo tường nhà ông nội mỗi ngày đều chạy chậm khoảng 3 phút. Dưới đáy đĩa đồng của quả lắc có một chiếc đai ốc nhỏ có thể vặn lên hoặc vặn xuống.',
          'Grandpa’s wall pendulum clock loses about 3 minutes every day. Beneath the brass bob sits a small regulating nut that can be turned up or down.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Đồng hồ quả lắc chạy chậm 3 phút mỗi ngày với đai ốc chỉnh ở dưới quả nặng.', 'Pendulum clock losing 3 minutes daily with the regulating nut beneath the bob.')
        },
        prompt: q('Muốn đồng hồ chạy nhanh hơn cho đúng giờ, em nên vặn đai ốc theo chiều nào?', 'To make the clock run faster and keep accurate time, which way should you turn the nut?'),
        options: [
          { text: q('Vặn ốc nâng quả lắc lên cao hơn một chút để rút ngắn chiều dài con lắc.', 'Turn the nut to raise the bob slightly, shortening the pendulum length.') },
          { text: q('Vặn ốc hạ quả lắc xuống thấp hơn một chút để kéo dài chiều dài con lắc.', 'Turn the nut to lower the bob slightly, lengthening the pendulum.') },
          { text: q('Gắn thêm miếng kim loại cho quả lắc nặng hơn mà không đổi chiều dài.', 'Attach extra metal to make the bob heavier without changing its length.') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Đồng hồ chạy chậm nghĩa là mỗi chu kì lắc T đang quá dài. Rút ngắn chiều dài L (nâng quả lắc lên) làm giảm T theo T ≈ 2√L nên đồng hồ chạy nhanh hơn.',
          'Spot on! Running slow means each period T takes too long. Shortening L (raising the bob) reduces T via T ≈ 2√L so the clock ticks faster.'
        )
      },
      explore: {
        intro: q(
          'Thử nghiệm con lắc đơn ở góc lệch nhỏ trên Trái Đất (vẽ đúng góc thật 1:1). Hãy đoán trước ảnh hưởng của góc nhỏ, rồi kéo thanh chiều dài L để chỉnh chu kì đạt đúng T = 1,60 s.',
          'Test a simple pendulum at true 1:1 small angles on Earth. Predict the small-angle effect first, then slide length L to tune the period to exactly T = 1.60 s.'
        ),
        widget: 'p9-pendulum-clock/pendulum-lab',
        tasks: [
          { id: 'predict-angle', auto: true, text: q('Dự đoán chuyện gì xảy ra với chu kì T khi tăng góc lệch nhỏ từ 5° lên 10° (giữ nguyên L = 1,00 m).', 'Predict what happens to period T when raising the small angle from 5° to 10° (keeping L = 1.00 m).') },
          { id: 'tune-length', auto: true, text: q('Kéo thanh chiều dài L để chỉnh con lắc có chu kì đúng T = 1,60 s (10 nhịp hết 16,0 s).', 'Slide length L to tune the pendulum to period T = 1.60 s (10 swings in 16.0 s).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chu kì con lắc đơn ở góc nhỏ và căn bậc hai', 'Small-angle pendulum period and square roots'),
            items: [
              {
                svg: figFactors(),
                alt: q('Bảng 2 cột: chiều dài L làm đổi chu kì T theo T xấp xỉ 2 căn L; khối lượng m và góc lệch nhỏ không làm đổi T.', 'Two-column chart: length L changes T via T approx 2 sqrt(L); mass m and small angle do not change T.'),
                text: q('Góc nhỏ (≤ 10°) trên Trái Đất: T ≈ 2√L; đổi khối lượng không đổi T.', 'Small angle (≤ 10°) on Earth: T ≈ 2√L; mass does not alter T.')
              },
              {
                svg: figSqrtScale(),
                alt: q('Với L bằng 1 m thì T xấp xỉ 2 s; tăng L gấp 4 lần thì T tăng gấp 2 lần.', 'At L = 1 m, T is about 2 s; multiplying L by 4 doubles T.'),
                text: q('L = 1 m cho T ≈ 2 s; tăng L gấp 4 thì T gấp 2 (√4 = 2).', 'L = 1 m gives T ≈ 2 s; 4× length doubles T (√4 = 2).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Điều kiện T ≈ 2√L: góc nhỏ (≤ 10°) trên Trái Đất; góc lớn chu kì sẽ dài hơn.',
              'Condition for T ≈ 2√L: small angle (≤ 10°) on Earth; wider swings run slower.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9pc-w1',
              type: 'mcq',
              prompt: q('Hai con lắc cùng chiều dài, góc nhỏ 7°: quả gỗ 60 g và quả sắt 240 g có chu kì ra sao?', 'Two equal-length pendulums at 7°: how do a 60 g wood bob and 240 g iron bob compare?'),
              options: [
                { text: q('Chu kì của hai con lắc bằng nhau vì ở góc nhỏ chu kì chỉ phụ thuộc chiều dài dây.', 'Both have the same period because at small angles period depends only on length.'), correct: true, feedback: q('Đúng rồi! Ở góc nhỏ và bỏ qua sức cản không khí, chu kì T ≈ 2√L không phụ thuộc vào khối lượng quả nặng.', 'Right! At small angles ignoring air drag, T ≈ 2√L is independent of bob mass.') },
                { text: q('Con lắc sắt có chu kì ngắn hơn 4 lần vì quả cầu sắt nặng gấp 4 lần quả cầu gỗ.', 'The iron pendulum has a period 4× shorter because iron is 4× heavier than wood.'), feedback: q('Vật nặng hơn chịu trọng lực lớn hơn 4 lần nhưng quán tính cũng lớn hơn 4 lần, nên hai yếu tố triệt tiêu.', 'The heavier bob feels 4× more gravity yet also has 4× more inertia, so the two cancel out.') },
                { text: q('Con lắc sắt có chu kì dài gấp đôi vì vật nặng hơn nên khó đổi chiều hơn.', 'The iron pendulum has twice the period because a heavier bob is harder to turn around.'), feedback: q('Khối lượng không xuất hiện trong công thức chu kì con lắc đơn ở góc nhỏ.', 'Mass does not appear in the small-angle simple pendulum period formula.') },
                { text: q('Con lắc gỗ có chu kì dài hơn một chút vì trọng lực kéo quả gỗ nhẹ yếu hơn.', 'The wood pendulum has a longer period because gravity pulls the lighter bob more weakly.'), feedback: q('Trọng lực kéo yếu hơn tỉ lệ đúng với khối lượng nhỏ hơn, nên gia tốc và chu kì của hai quả như nhau.', 'Gravity is weaker in exact proportion to the smaller mass, so acceleration and period stay equal.') }
              ],
              explain: q('Ở góc nhỏ trên Trái Đất, T ≈ 2√L không phụ thuộc khối lượng nên hai con lắc cùng chiều dài có cùng chu kì.', 'At small angles on Earth, T ≈ 2√L is independent of mass, so equal-length pendulums share the same period.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Lưới 4 ô tóm tắt công thức T xấp xỉ 2 căn L ở góc nhỏ, độc lập khối lượng, chỉnh chiều dài và nhịp đẩy.', 'Four-box grid summarizing small-angle T approx 2 sqrt(L), mass independence, length tuning, and push timing.')
        },
        keyPoints: [
          {
            svg: figKpCard('#f5f3ff', PURPLE, 'Góc nhỏ: T ≈ 2√L', 'Small angle: T ≈ 2√L'),
            alt: q('Công thức góc nhỏ trên Trái Đất: T xấp xỉ 2 căn L.', 'Small-angle Earth formula: T approx 2 sqrt(L).'),
            text: q('Chỉ đúng khi góc nhỏ (≤ 10°) trên Trái Đất.', 'Valid only for small angles (≤ 10°) on Earth.')
          },
          {
            svg: figKpCard('#f0fdf4', GREEN, 'Đổi m không đổi T', 'Mass does not alter T'),
            alt: q('Đổi khối lượng quả nặng không làm đổi chu kì T.', 'Changing bob mass does not change period T.'),
            text: q('Chu kì phụ thuộc chiều dài L, không phụ thuộc m.', 'Period depends on length L, not bob mass m.')
          },
          {
            svg: figKpCard('#fef3c7', AMBER, 'Đo & điều chỉnh chu kì', 'Measuring & tuning period'),
            alt: q('Thay đổi L làm đổi chu kì T theo quy luật căn bậc hai.', 'Changing L tunes period T by the square-root rule.'),
            text: q('Dùng quan hệ T và L để đo và chỉnh nhịp dao động.', 'Use the T–L link to measure and tune oscillation.')
          }
        ],
        links: [
          {
            lesson: 'p9-mechanical-energy',
            note: q('Ôn lại sự chuyển hoá động năng và thế năng của con lắc đơn trong KHTN 9 Bài 3.', 'Review kinetic and potential energy exchange of a pendulum in Science 9 Lesson 3.')
          },
          {
            lesson: 'm9-square-roots',
            note: q('Ôn lại khái niệm căn bậc hai số học và phép bình phương hai vế trong Toán 9.', 'Review square roots and squaring both sides in Maths 9.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9pc-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam thấy đồng hồ quả lắc chạy chậm nên đề xuất: "Cứ dán thêm một đồng xu vào đúng tâm quả lắc cho nó nặng hơn để rơi xuống nhanh hơn, đồng hồ sẽ chạy đúng giờ." Lập luận của Nam sai ở điểm nào?',
              'Nam sees a slow pendulum clock and suggests: "Tape a coin onto the center of the bob so it is heavier and swings down faster." What is wrong with Nam’s reasoning?'
            ),
            options: [
              { text: q('Chu kì góc nhỏ không phụ thuộc khối lượng; muốn giảm T phải rút ngắn L.', 'Small-angle period does not depend on bob mass; to reduce T you must shorten L.'), correct: true, feedback: q('Chính xác! Thêm khối lượng ở đúng tâm quả lắc không đổi chu kì T; chỉ thay đổi chiều dài L mới chỉnh được tốc độ đồng hồ.', 'Spot on! Adding mass at the bob center leaves T unchanged; only changing length L regulates the clock.') },
              { text: q('Đồng xu làm đồng hồ chạy nhanh quá mức khiến mỗi ngày nhanh thêm vài giờ.', 'The coin makes the clock run far too fast, gaining several hours per day.'), feedback: q('Thêm khối lượng tại tâm quả lắc không làm đồng hồ chạy nhanh hơn chút nào.', 'Adding mass at the bob center does not speed up the clock at all.') },
              { text: q('Đồng hồ quả lắc chỉ chạy nhanh hơn khi kéo góc lệch rộng ra hơn 45°.', 'A pendulum clock only runs faster when pulled out past a 45° swing angle.'), feedback: q('Kéo góc rộng quá 10° thực tế còn làm chu kì hơi dài hơn (chậm hơn), không làm nhanh hơn.', 'Wider angles beyond 10° actually make the period slightly longer (slower), not faster.') },
              { text: q('Đồng xu làm tăng trọng lượng nên làm chu kì dài ra gấp đôi, đồng hồ chậm thêm.', 'The coin adds weight so the period doubles, making the clock run even slower.'), feedback: q('Quả lắc nặng hơn không làm chậm cũng không làm nhanh chu kì ở góc nhỏ — khối lượng tự triệt tiêu.', 'A heavier bob neither slows nor speeds up the small-angle period — mass cancels out.') }
            ],
            explain: q('Ở góc nhỏ, T ≈ 2√L không phụ thuộc khối lượng m; muốn đồng hồ chạy nhanh hơn cần vặn ốc nâng quả lắc để rút ngắn L.', 'At small angles, T ≈ 2√L is independent of mass; raise the bob to shorten L and speed up the clock.')
          },
          {
            id: 'p9pc-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một đồng hồ treo tường cần con lắc dao động ở góc nhỏ với chu kì đúng T = 1 s (trên Trái Đất). Theo T ≈ 2√L, chiều dài L của con lắc xấp xỉ bao nhiêu mét?',
              'A wall clock needs a small-angle pendulum with period T = 1 s (on Earth). Using T ≈ 2√L, what is the approximate length L in metres?'
            ),
            answer: 0.25,
            unit: q('m', 'm'),
            wrongFeedback: q('Từ 1 = 2√L suy ra √L = 0,5, bình phương hai vế được L = 0,25 m (25 cm).', 'From 1 = 2√L we get √L = 0.5; squaring both sides gives L = 0.25 m (25 cm).'),
            explain: q('1 = 2√L → √L = 0,5 → L = 0,5² = 0,25 m.', '1 = 2√L → √L = 0.5 → L = 0.5² = 0.25 m.')
          },
          {
            id: 'p9pc-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Đồ thị T xấp xỉ 2 căn L đánh dấu điểm L bằng 1,0 m cho T bằng 2 s và hỏi T tại L bằng 2,25 m.', 'Graph of T approx 2 sqrt(L) marking L = 1.0 m at T = 2 s and asking T at L = 2.25 m.')
            },
            prompt: q(
              'Ghép KHTN 9 và Toán 9: nhìn đồ thị T ≈ 2√L, một chiếc xích đu sân chơi có dây xích dài L = 2,25 m đang đung đưa ở góc nhỏ. Chu kì một nhịp đi–về của xích đu bằng bao nhiêu?',
              'Linking Science 9 and Maths 9: using the T ≈ 2√L graph, a playground swing has chains of length L = 2.25 m swinging at a small angle. What is its full period?'
            ),
            options: [
              { text: q('3,0 s (vì √2,25 = 1,5 nên T ≈ 2 × 1,5 = 3,0 s).', '3.0 s (since √2.25 = 1.5, so T ≈ 2 × 1.5 = 3.0 s).'), correct: true, feedback: q('Chính xác! √2,25 = 1,5 nên T ≈ 2 × 1,5 = 3,0 s.', 'Correct! √2.25 = 1.5, giving T ≈ 2 × 1.5 = 3.0 s.') },
              { text: q('4,5 s (vì lấy 2 nhân trực tiếp với chiều dài 2,25 m).', '4.5 s (multiplying 2 directly by the length 2.25 m).'), feedback: q('Con quên lấy căn bậc hai của 2,25! Phải tính 2√2,25 = 2 × 1,5 = 3,0 s.', 'You forgot the square root of 2.25! Compute 2√2.25 = 2 × 1.5 = 3.0 s.') },
              { text: q('2,25 s (vì chu kì bằng đúng số mét chiều dài dây xích).', '2.25 s (assuming period equals the chain length in metres).'), feedback: q('Chu kì tỉ lệ với căn bậc hai của L: T ≈ 2√2,25 = 3,0 s.', 'Period scales with √L: T ≈ 2√2.25 = 3.0 s.') },
              { text: q('1,5 s (vì chỉ lấy căn bậc hai √2,25 mà quên nhân 2).', '1.5 s (taking √2.25 without multiplying by 2).'), feedback: q('1,5 mới là √L; công thức đầy đủ là T ≈ 2√L = 2 × 1,5 = 3,0 s.', '1.5 is only √L; multiply by 2 to get T ≈ 2√L = 3.0 s.') }
            ],
            explain: q('Thay L = 2,25 m vào T ≈ 2√L: √2,25 = 1,5 nên T ≈ 2 × 1,5 = 3,0 s.', 'Substituting L = 2.25 m into T ≈ 2√L gives 2 × 1.5 = 3.0 s.')
          },
          {
            id: 'p9pc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Con lắc thứ hai có chiều dài dây gấp 9 lần con lắc thứ nhất (cùng dao động ở góc nhỏ trên Trái Đất). Chu kì của con lắc thứ hai gấp mấy lần con lắc thứ nhất?',
              'A second pendulum is 9 times longer than the first (both swinging at small angles on Earth). How many times longer is the second pendulum’s period?'
            ),
            options: [
              { text: q('Gấp 3 lần vì chu kì tỉ lệ với căn bậc hai của L (√9 = 3).', '3 times longer because period scales with √L (√9 = 3).'), correct: true, feedback: q('Đúng! Khi L tăng gấp 9 lần thì T tăng gấp √9 = 3 lần.', 'Right! Multiplying L by 9 multiplies T by √9 = 3.') },
              { text: q('Gấp 9 lần vì chu kì tỉ lệ thuận bậc nhất với chiều dài L.', '9 times longer because period is directly proportional to L.'), feedback: q('T tỉ lệ với √L chứ không tỉ lệ thuận trực tiếp với L, nên chỉ gấp √9 = 3 lần.', 'T scales with √L rather than linearly with L, so it is √9 = 3 times longer.') },
              { text: q('Gấp 4,5 lần vì lấy hệ số 9 chia cho 2 ở công thức T ≈ 2√L.', '4.5 times longer by dividing 9 by the factor of 2 in T ≈ 2√L.'), feedback: q('Hệ số 2 triệt tiêu khi lập tỉ số T₂/T₁ = (2√9L)/(2√L) = √9 = 3.', 'The factor of 2 cancels in the ratio T₂/T₁ = (2√9L)/(2√L) = √9 = 3.') },
              { text: q('Giảm đi 3 lần vì dây càng dài thì quả nặng lắc càng nhanh.', '3 times shorter because a longer string swings faster.'), feedback: q('Dây càng dài thì mỗi nhịp lắc càng chậm (chu kì T càng lớn).', 'A longer pendulum swings slower (larger period T).') }
            ],
            explain: q('T₂ / T₁ = √(9L) / √L = √9 = 3 lần.', 'T₂ / T₁ = √(9L) / √L = √9 = 3 times.')
          },
          {
            id: 'p9pc-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một chiếc đèn chùm treo trần đung đưa nhẹ ở góc nhỏ. Em bấm giờ thấy 10 dao động toàn phần hết đúng 24 s. Dùng T ≈ 2√L, ước lượng chiều dài dây treo L của đèn (tính bằng mét).',
              'A ceiling lamp sways gently at a small angle. You time 10 full swings at exactly 24 s. Using T ≈ 2√L, estimate the cord length L in metres.'
            ),
            answer: 1.44,
            unit: q('m', 'm'),
            wrongFeedback: q('Chia 10 để lấy 1 chu kì: T = 24 : 10 = 2,4 s. Từ 2,4 = 2√L suy ra √L = 1,2, nên L = 1,2² = 1,44 m.', 'Divide by 10: T = 24 ÷ 10 = 2.4 s. From 2.4 = 2√L we get √L = 1.2, so L = 1.2² = 1.44 m.'),
            explain: q('T = 24 / 10 = 2,4 s → √L = 1,2 → L = 1,2² = 1,44 m.', 'T = 24 / 10 = 2.4 s → √L = 1.2 → L = 1.2² = 1.44 m.')
          },
          {
            id: 'p9pc-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong đồng hồ quả lắc, thế năng và động năng chuyển hoá qua lại, nhưng thực tế vẫn có ma sát ở trục và sức cản không khí. Vì sao quả lắc vẫn duy trì dao động đều suốt cả ngày?',
              'In a pendulum clock, potential and kinetic energy trade back and forth, yet friction and air drag exist. Why does the pendulum keep swinging steadily all day?'
            ),
            options: [
              { text: q('Dây cót, quả tạ hoặc pin truyền thêm chút cơ năng đúng nhịp mỗi chu kì để bù hao phí.', 'A spring, weight, or battery adds a tiny timed kick each cycle to replace lost energy.'), correct: true, feedback: q('Chính xác! Bộ máy đồng hồ bổ sung phần năng lượng nhỏ đúng nhịp ở mỗi chu kì để bù phần tiêu hao do ma sát.', 'Spot on! The clock mechanism supplies a tiny timed impulse each cycle to offset friction losses.') },
              { text: q('Con lắc đơn ở góc nhỏ hoàn toàn không chịu sức cản không khí hay ma sát trục.', 'A small-angle pendulum experiences zero air resistance or pivot friction.'), feedback: q('Trong thực tế luôn có ma sát và sức cản không khí làm cơ năng giảm dần nếu không được tiếp thêm.', 'Real pendulums always face friction and air drag that drain energy unless replenished.') },
              { text: q('Quả lắc bằng đồng đủ nặng nên giữ nguyên cơ năng ban đầu suốt cả ngày không cần bù.', 'A heavy brass bob stores enough initial energy to keep swinging all day without input.'), feedback: q('Dù quả lắc nặng, ma sát vẫn làm cơ năng giảm dần; cần có dây cót, quả tạ hoặc pin tiếp năng lượng.', 'Even a heavy bob loses energy to friction; a spring, weight, or battery must replenish it.') },
              { text: q('Chu kì T ≈ 2√L đảm bảo biên độ dao động luôn giữ nguyên mãi mãi không cần nguồn điện.', 'The formula T ≈ 2√L guarantees swing amplitude stays constant forever with no power source.'), feedback: q('T ≈ 2√L chỉ cho biết nhịp thời gian; muốn giữ biên độ không tắt dần vẫn phải có nguồn năng lượng bù ma sát.', 'T ≈ 2√L only gives the timing; maintaining amplitude still requires energy to offset friction.') }
            ],
            explain: q('Ma sát làm cơ năng giảm dần, nên dây cót, quả tạ hoặc pin phải tiếp thêm năng lượng nhỏ đúng nhịp mỗi chu kì.', 'Friction gradually drains energy, so a spring, weight, or battery must supply tiny timed kicks each cycle.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng quy luật chu kì con lắc vào việc chỉnh đồng hồ, đẩy xích đu và đo chiều dài gián tiếp.', 'Apply the pendulum period rule to regulating clocks, pushing swings, and indirect length measurement.'),
        questions: [
          {
            id: 'p9pc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Vào mùa đông trời lạnh, thanh kim loại treo quả lắc hơi co ngắn lại khiến đồng hồ chạy nhanh hơn thực tế 2 phút mỗi ngày. Em cần chỉnh đai ốc thế nào?',
              'In cold winter weather, a metal pendulum rod contracts slightly so the clock runs 2 minutes fast each day. How should you adjust the nut?'
            ),
            options: [
              { text: q('Vặn ốc hạ quả lắc xuống một chút để tăng chiều dài L, làm chu kì T dài ra.', 'Turn the nut to lower the bob slightly, increasing L so period T lengthens.'), correct: true, feedback: q('Chính xác! Chạy nhanh nghĩa là T đang quá ngắn; hạ quả lắc làm tăng L nên T tăng lên và đồng hồ về đúng giờ.', 'Correct! Running fast means T is too short; lowering the bob increases L and lengthens T back to accurate time.') },
              { text: q('Vặn ốc nâng quả lắc lên cao hơn để giảm chiều dài L, làm chu kì T ngắn lại.', 'Turn the nut to raise the bob higher, reducing L so period T shortens.'), feedback: q('Nâng quả lắc lên sẽ làm L càng ngắn hơn và đồng hồ càng chạy nhanh hơn nữa.', 'Raising the bob shortens L further and makes the clock run even faster.') },
              { text: q('Gắn thêm một vòng kim loại vào tâm quả lắc cho nặng hơn để đồng hồ chậm lại.', 'Attach a metal ring to the bob center to add mass and slow the clock down.'), feedback: q('Thay đổi khối lượng tại tâm quả lắc không làm đổi chu kì T.', 'Changing mass at the bob center does not alter period T.') },
              { text: q('Để nguyên chiều dài và chỉ kéo biên độ lắc nhỏ lại một nửa là đủ.', 'Keep length unchanged and simply reduce the small swing amplitude by half.'), feedback: q('Ở góc nhỏ, đổi biên độ nhỏ gần như không làm đổi chu kì T; phải chỉnh chiều dài L.', 'At small angles, halving amplitude barely changes T; you must adjust length L.') }
            ],
            explain: q('Đồng hồ chạy nhanh tức T quá ngắn → cần tăng L bằng cách vặn ốc hạ quả lắc xuống một chút.', 'A fast clock has too short a period T → lengthen L by turning the nut to lower the bob slightly.')
          },
          {
            id: 'p9pc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi đẩy xích đu cho em nhỏ, muốn xích đu lên cao dần mà mỗi lần chỉ cần đẩy rất nhẹ, ta phải đẩy vào thời điểm nào?',
              'When pushing a younger sibling on a swing, when should you give each gentle push so the swing climbs higher with little effort?'
            ),
            options: [
              { text: q('Đẩy nhẹ đúng nhịp mỗi chu kì T ngay lúc xích đu bắt đầu đi về phía trước.', 'Push gently once every period T just as the swing starts moving forward.'), correct: true, feedback: q('Đúng rồi! Đẩy đúng nhịp chu kì riêng T cùng chiều chuyển động (cộng hưởng) giúp tích luỹ cơ năng đều đặn.', 'Right! Pushing in step with natural period T along the motion (resonance) steadily adds energy.') },
              { text: q('Đẩy đều theo đúng nhịp đồng hồ 1 giây một lần bất kể dây xích dài ngắn ra sao.', 'Push steadily once every 1 second regardless of how long the swing chains are.'), feedback: q('Mỗi xích đu có chu kì riêng T ≈ 2√L; đẩy lệch với T sẽ có lúc cản ngược chiều chuyển động.', 'Each swing has its own period T ≈ 2√L; pushing off-beat fights the swing’s motion.') },
              { text: q('Đẩy liên tục thật nhanh, càng nhiều cú đẩy trong mỗi giây thì lên càng cao.', 'Push as rapidly as possible, packing many pushes into every second to go higher.'), feedback: q('Đẩy quá nhanh và lệch nhịp sẽ có lúc đẩy ngược chiều làm hãm xích đu.', 'Pushing too fast and off-beat fights the swing on return strokes.') },
              { text: q('Chỉ cần đẩy thật mạnh đúng một lần đầu rồi đứng yên không đẩy thêm nữa.', 'Give one single huge push at the start and never push again.'), feedback: q('Nếu không đẩy thêm đúng nhịp, ma sát và lực cản không khí sẽ làm xích đu hạ thấp dần.', 'Without rhythmic pushes, friction and air drag cause the swing to die down.') }
            ],
            explain: q('Đẩy nhẹ đúng nhịp mỗi T giây cùng chiều chuyển động cộng dồn cơ năng qua từng nhịp (cộng hưởng).', 'Gentle pushes every T seconds along the motion accumulate energy each cycle (resonance).')
          },
          {
            id: 'p9pc-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở công viên có hai xích đu cạnh nhau: chiếc A dây dài 0,49 m, chiếc B dây dài 4,41 m (cùng đung đưa góc nhỏ). Nhịp đẩy cho chiếc B so với chiếc A thế nào?',
              'At a park, two swings stand side by side: Swing A has 0.49 m chains and Swing B has 4.41 m chains (both at small angles). How does the pushing interval for B compare with A?'
            ),
            options: [
              { text: q('Cách nhau lâu gấp 9 lần chiếc A (12,6 s so với 1,4 s).', 'Spaced 9 times as long as A (12.6 s vs 1.4 s).'), feedback: q('Dây dài gấp 9 lần nhưng chu kì chỉ gấp √9 = 3 lần.', 'Chains are 9× longer, but the period grows only √9 = 3 times.') },
              { text: q('Cách nhau lâu gấp 3 lần chiếc A (4,2 s so với 1,4 s).', 'Spaced 3 times as long as A (4.2 s vs 1.4 s).'), correct: true, feedback: q('Đúng! T_A ≈ 2√0,49 = 1,4 s; T_B ≈ 2√4,41 = 4,2 s.', 'Right! T_A ≈ 2√0.49 = 1.4 s; T_B ≈ 2√4.41 = 4.2 s.') },
              { text: q('Đẩy cùng nhịp nếu hai bạn ngồi nặng bằng nhau.', 'Same rhythm if both riders weigh the same.'), feedback: q('Chu kì không phụ thuộc khối lượng, chỉ phụ thuộc chiều dài dây.', 'The period does not depend on mass, only on chain length.') },
              { text: q('Dây dài vung nhanh hơn nên phải đẩy dồn dập hơn.', 'Longer chains swing faster, so push more often.'), feedback: q('Dây càng dài thì chu kì càng dài, đẩy thưa hơn.', 'Longer chains give a longer period, so push less often.') }
            ],
            explain: q('Theo T ≈ 2√L: dây dài gấp 9 lần thì chu kì dài gấp √9 = 3 lần (4,2 s so với 1,4 s).', 'By T ≈ 2√L, 9× longer chains give √9 = 3× the period (4.2 s vs 1.4 s).')
          },
          {
            id: 'p9pc-a4',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Đang ngồi xích đu, bạn Minh đứng thẳng dậy trên ghế. Bạn thấy xích đu đung đưa nhanh hơn một chút. Hãy giải thích vì sao.',
              'While on a swing, Minh stands up on the seat and notices it swings a little faster. Explain why.'
            ),
            points: [
              q('Đứng dậy làm trọng tâm của người dời lên gần điểm treo hơn.', 'Standing up moves the body’s centre of mass closer to the pivot.'),
              q('Chiều dài tính cho con lắc là từ điểm treo tới trọng tâm, nên L nhỏ đi.', 'The pendulum length runs from pivot to centre of mass, so L gets shorter.'),
              q('Theo T ≈ 2√L, L nhỏ đi thì chu kì T ngắn lại, nên đung đưa nhanh hơn.', 'By T ≈ 2√L, a shorter L gives a shorter period, so it swings faster.')
            ],
            model: q(
              'Khi đứng dậy, trọng tâm của Minh lên cao, gần điểm treo hơn. Chiều dài của con lắc tính tới trọng tâm nên ngắn lại. Theo T ≈ 2√L, chu kì ngắn hơn và xích đu đung đưa nhanh hơn.',
              'Standing raises Minh’s centre of mass toward the pivot. The pendulum length is measured to the centre of mass, so it shortens. By T ≈ 2√L, the period drops and the swing moves faster.'
            ),
            explain: q(
              'Nêu đủ 3 ý: trọng tâm lên cao, L tính tới trọng tâm nên ngắn lại, T ≈ 2√L nên T giảm.',
              'Give all 3 ideas: the centre of mass rises, L is measured to it so it shortens, and T ≈ 2√L so T drops.'
            )
          }
        ],
        mission: q(
          'Tự buộc một chùm chìa khoá vào sợi dây dài khoảng 1 m, kéo lệch góc nhỏ và dùng điện thoại bấm giờ 10 dao động xem có xấp xỉ 20 s (T ≈ 2 s) không nhé!',
          'Tie a small keychain to a ~1 m string, release at a small angle, and time 10 swings on a phone stopwatch to see if it lands near 20 s (T ≈ 2 s)!'
        )
      },
      review: {
        cards: [
          { id: 'p9pc-r1', front: q('Hệ thức gần đúng liên hệ chu kì T và chiều dài L của con lắc đơn (kèm điều kiện áp dụng)?', 'What is the approximate formula linking period T and length L (with its condition)?'), back: q('T ≈ 2√L (T tính bằng s, L bằng m), áp dụng ở góc lệch nhỏ (≤ 10°) trên bề mặt Trái Đất.', 'T ≈ 2√L (T in s, L in m), valid for small angles (≤ 10°) at Earth’s surface.') },
          { id: 'p9pc-r2', front: q('Tăng khối lượng quả nặng gấp đôi (giữ nguyên chiều dài) có làm đổi chu kì T không?', 'Does doubling bob mass (at fixed length) change period T?'), back: q('Không (ở góc nhỏ và bỏ qua lực cản không khí), vì khối lượng tự triệt tiêu giữa trọng lực và quán tính.', 'No (at small angles ignoring air drag), since mass cancels between gravity and inertia.') },
          { id: 'p9pc-r3', front: q('Muốn chu kì T tăng gấp đôi thì phải thay đổi chiều dài L thế nào?', 'How must length L change to double period T?'), back: q('Tăng chiều dài L gấp 4 lần, vì √4 = 2 làm chu kì T tăng gấp đôi.', 'Multiply length L by 4, since √4 = 2 doubles the period.') },
          { id: 'p9pc-r4', front: q('Đồng hồ quả lắc chạy chậm mỗi ngày thì vặn đai ốc lên hay xuống?', 'If a pendulum clock runs slow each day, turn the nut up or down?'), back: q('Vặn lên để nâng quả lắc, rút ngắn chiều dài L làm chu kì T ngắn lại.', 'Turn it up to raise the bob, shortening L so period T decreases.') },
          { id: 'p9pc-r5', front: q('Vì sao nên bấm giờ 10 dao động rồi chia 10 thay vì chỉ đo 1 dao động?', 'Why time 10 swings and divide by 10 instead of timing 1 swing?'), back: q('Để chia nhỏ sai số phản xạ tay khi bấm đồng hồ đi 10 lần, cho giá trị T chính xác hơn.', 'To divide Start/Stop reaction error by 10, giving a much more accurate period T.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

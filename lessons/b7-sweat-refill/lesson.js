/* b7-sweat-refill — Cân trước, cân sau: uống bù mồ hôi (Vòng 3)
 * Liên môn: KHTN 7 (Trao đổi nước ở người — KNTT) × Toán 7 (Tỉ lệ thức, phần trăm, tốc độ trung bình).
 * Nguồn tham khảo:
 *   - ACSM Position Stand: Sawka et al. (2007), "Exercise and Fluid Replacement",
 *     Medicine & Science in Sports & Exercise, 39(2): 377–390.
 *   - SGK Khoa học tự nhiên 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 52, 59, 61, 69, 72, 74, 77, 80, 81, 82 (Vòng 3):
 *   - Hook mới hoàn toàn (không trùng s88): hai bạn cùng nặng 50,0 kg đá bóng 90 phút, bạn A giảm 1,2 kg, bạn B giảm 0,4 kg.
 *   - Không lộ đáp án trong hình why, thẻ ý chính, giới thiệu khám phá hay widget (bỏ muối khoáng, cộng nước uống, vạch đỏ 2%).
 *   - Ý "cộng thêm lượng nước đã uống" chỉ xuất hiện ở tối đa 2 câu (p2, p6); a4 đổi sang lỗi nhầm sụt cân là giảm mỡ (chỉ 1 đáp án đúng).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#0f172a', PAPER = '#f8fafc', BLUE = '#0284c7', GREEN = '#047857', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (Luật 82: thay hẳn hook trời ẩm trùng s88; hai bạn cùng đá bóng 90 phút, viewBox 400×268, answer: 1) */
  function figHook() {
    var s = [
      T(200, 26, 'Hai bạn cùng đá bóng 90 phút', 'Two friends after 90 min play', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="66" width="170" height="128" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(105, 98, 'Bạn A (50 kg)', 'Player A (50 kg)', { size: 21, weight: 800, fill: RED }),
      T(105, 152, 'Cân giảm 1,2 kg', 'Dropped 1.2 kg', { size: 21, weight: 800, fill: INK }),
      '<rect x="210" y="66" width="170" height="128" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(295, 98, 'Bạn B (50 kg)', 'Player B (50 kg)', { size: 21, weight: 800, fill: GREEN }),
      T(295, 152, 'Cân giảm 0,4 kg', 'Dropped 0.4 kg', { size: 21, weight: 800, fill: INK }),
      T(200, 232, 'Ai cần nghỉ và bù nước trước?', 'Who needs rest & water first?', { size: 21, weight: 700, fill: BLUE })
    ];
    return svgWrap(400, 268, s.join(''), '#f0f9ff');
  }

  /* Why 1 (Luật 52 & 77): không lộ "cộng nước đã uống" (p2/p6) hay "2%" (a2) */
  function figWhySweat() {
    var s = [
      T(200, 26, 'Theo dõi nước mất khi tập', 'Tracking water loss in sports', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="360" height="54" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 88, 'Cân trước và sau buổi vận động', 'Weigh before and after play', { size: 21, weight: 700, fill: BLUE }),
      '<rect x="20" y="130" width="360" height="54" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 154, 'Khoảng 1 kg sụt ≈ 1 L nước', 'About 1 kg drop ≈ 1 L water', { size: 21, weight: 700, fill: AMBER }),
      '<rect x="20" y="196" width="360" height="48" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 218, 'Biết lượng mất để lên kế hoạch', 'Measure loss to plan refill', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Why 2 (Luật 52 & 77): không lộ "muối khoáng" (a1) hay "1,5 lần" (p4) */
  function figWhyRefill() {
    var s = [
      T(200, 26, 'Bù nước theo nhịp cơ thể', 'Pacing your body fluid refill', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="166" height="82" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(103, 98, 'Trong trận', 'During play', { size: 21, weight: 700, fill: BLUE }),
      '<polygon points="194,98 208,105 194,112" fill="' + INK + '"/>',
      '<rect x="214" y="64" width="166" height="82" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(297, 98, 'Sau trận', 'After play', { size: 21, weight: 700, fill: GREEN }),
      '<rect x="20" y="164" width="360" height="76" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(200, 194, 'Bù nước dần theo từng chặng', 'Replace fluids step by step', { size: 21, weight: 800, fill: AMBER })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Connect p1 (viewBox 400×254, size 21) — thống nhất Nam 50,0 kg (Luật 69) */
  function figConnectP1() {
    var s = [
      T(200, 26, 'Kết quả cân của Nam (giả sử)', 'Nam weigh-in data (sample)', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="62" width="170" height="118" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(105, 92, 'Trước tập', 'Before', { size: 21, weight: 700, fill: BLUE }),
      T(105, 146, '50,0 kg', '50.0 kg', { size: 22, weight: 800, fill: INK }),
      '<rect x="210" y="62" width="170" height="118" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(295, 92, 'Sau tập', 'After', { size: 21, weight: 700, fill: AMBER }),
      T(295, 146, '48,8 kg', '48.8 kg', { size: 22, weight: 800, fill: AMBER }),
      T(200, 214, 'Chưa uống nước lúc tập', 'No water drunk during play', { size: 21, weight: 700, fill: '#334155' })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Summary map (Luật 61 & 52): khuôn dòng thời gian ngang 3 chặng */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Dòng thời gian giữ cân bằng nước', 'Hydration timeline for sports', { size: 21, weight: 800, fill: INK }),
      '<line x1="56" y1="108" x2="344" y2="108" stroke="#94a3b8" stroke-width="5"/>',
      '<polygon points="342,100 358,108 342,116" fill="#64748b"/>',
      '<circle cx="72" cy="108" r="18" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="4"/>',
      T(72, 162, '1. Trước', '1. Before', { size: 21, weight: 800, fill: BLUE }),
      '<circle cx="200" cy="108" r="18" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="4"/>',
      T(200, 162, '2. Trong', '2. During', { size: 21, weight: 800, fill: AMBER }),
      '<circle cx="328" cy="108" r="18" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="4"/>',
      T(328, 162, '3. Sau', '3. After', { size: 21, weight: 800, fill: GREEN }),
      T(200, 234, 'Đo cân nặng · Bù nước đúng mức', 'Weigh · Refill to balance', { size: 21, weight: 700, fill: '#334155' })
    ];
    return svgWrap(400, 276, s.join(''));
  }

  /* KeyPoint card riêng của b7-sweat-refill: thanh nhấn trên + biểu tượng giọt nước (viewBox 400×108, size 21) */
  function figKpDrop(num, accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="96" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>' +
      '<rect x="6" y="6" width="388" height="10" rx="5" fill="' + accent + '"/>' +
      '<circle cx="38" cy="60" r="16" fill="' + accent + '"/>' +
      '<circle cx="38" cy="60" r="6" fill="#ffffff"/>' +
      T(224, 54, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-sweat-refill',
    version: 3,
    minutes: 25,
    summary: q(
      'Khi vận động ngoài trời, hai lần cân trước–sau nói lên điều gì về lượng mồ hôi mất và cách lập kế hoạch bù nước an toàn?',
      'During outdoor sports, what do before-and-after weigh-ins reveal about sweat loss and how to plan safe fluid replacement?'
    ),
    terms: [
      { vi: 'mất nước qua mồ hôi', en: 'sweat fluid loss', note: q('lượng nước và muối khoáng thoát qua da để bay hơi làm mát cơ thể khi vận động', 'water and electrolytes leaving through skin to evaporate and cool the body during exercise') },
      { vi: 'tỉ lệ phần trăm sụt cân', en: 'percent body-mass loss', note: q('tỉ số giữa khối lượng giảm sau vận động và khối lượng ban đầu tính theo phần trăm', 'the ratio of post-exercise mass drop to starting mass expressed as a percentage') },
      { vi: 'tốc độ ra mồ hôi', en: 'sweat rate', note: q('lượng mồ hôi cơ thể mất trung bình trong mỗi giờ vận động (thường tính theo mL/giờ)', 'average volume of sweat lost per hour of exercise (often in mL/hour)') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Uống nước thế nào là đúng, đủ khi luyện tập', 'How to drink enough water, the right way, when you exercise (Vietnamese)'), url: 'https://www.youtube.com/watch?v=B77Mo4wvq-4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to calculate sweat rate and rehydrate (tiếng Anh)', 'How to calculate sweat rate and rehydrate (English)'), url: search('how to calculate sweat rate hydration sports science') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why athletes weigh before and after practice (tiếng Anh)', 'Why athletes weigh before and after practice (English)'), url: search('why athletes weigh before and after practice hydration') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử hai bạn cùng nặng 50,0 kg chơi bóng đá ngoài sân 90 phút và chưa kịp uống nước. Cân lại sau trận, bạn A giảm 1,2 kg còn bạn B giảm 0,4 kg.',
          'Suppose two 50.0 kg friends play football outdoors for 90 minutes without drinking yet. Weighing right afterward, Player A lost 1.2 kg while Player B lost 0.4 kg.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai bạn cùng nặng 50 kg sau 90 phút đá bóng: bạn A giảm 1,2 kg, bạn B giảm 0,4 kg.', 'Two 50 kg friends after 90 min of football: Player A dropped 1.2 kg, Player B dropped 0.4 kg.')
        },
        prompt: q('Theo em, bạn nào cần ưu tiên nghỉ mát và uống bù nước trước, vì sao?', 'Who should pause to cool down and rehydrate first, and why?'),
        options: [
          { text: q('Bạn B, vì giảm ít cân chứng tỏ tuyến mồ hôi của bạn đã cạn sạch.', 'Player B, because a smaller drop shows sweat glands ran dry.') },
          { text: q('Bạn A, vì sụt 1,2 kg ngay sau trận chủ yếu là mất nhiều nước hơn.', 'Player A, because dropping 1.2 kg right after play means more water lost.') },
          { text: q('Không bạn nào cần bù, vì sụt cân sau đá bóng chỉ là đốt mỡ thừa.', 'Neither needs water, because post-match weight loss is just burned fat.') },
          { text: q('Cả hai cần lượng bù như nhau vì thời gian chạy trên sân đều 90 phút.', 'Both need the same refill because both ran for 90 minutes.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Sụt cân nhanh ngay sau 90 phút vận động chủ yếu là nước thoát qua mồ hôi (1 kg ≈ 1 L), nên bạn A mất tới ~1,2 L nước — gấp 3 lần bạn B — và cần nghỉ, bù nước trước.',
          'Right! Rapid weight loss after 90 minutes of play is mainly sweat water (1 kg ≈ 1 L), so Player A lost ~1.2 L — three times more than Player B — and needs rest and water first.'
        )
      },
      explore: {
        intro: q(
          'Xem số cân trước và sau của hai trận đấu (giả sử), rồi bấm các nút + / − để chọn đúng lượng nước cần bù sau trận (theo mức tham khảo 1,5 lần mức cân giảm) và bấm Kiểm tra.',
          'Read sample before-and-after weights for two matches, tap + / − to dial in the post-match fluid refill (1.5× weight drop), and tap Check.'
        ),
        widget: 'b7-sweat-refill/hydration-pace',
        tasks: [
          { id: 'refill-short', auto: true, text: q('Ở "Trận ngắn" (54,0 kg → 53,4 kg), chỉnh đúng lượng bù theo mức 1,5 lần rồi bấm Kiểm tra.', 'In "Short match" (54.0 → 53.4 kg), dial the exact 1.5× refill and tap Check.') },
          { id: 'refill-long', auto: true, text: q('Chuyển sang "Trận dài" (58,0 kg → 57,0 kg), chỉnh đúng lượng bù theo mức 1,5 lần rồi bấm Kiểm tra.', 'Switch to "Long match" (58.0 → 57.0 kg), dial the exact 1.5× refill and tap Check.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ước lượng nước mất từ hai lần cân và lên kế hoạch bù nước', 'Estimating water loss from weigh-ins and planning refill'),
            items: [
              {
                svg: figWhySweat(),
                alt: q('Cân trước và sau vận động giúp ước lượng lượng nước mất (khoảng 1 kg sụt tương đương 1 L nước).', 'Weighing before and after exercise estimates water lost (about 1 kg drop equals 1 L water).'),
                text: q('Cân trước và sau buổi tập giúp ước lượng lượng nước mất.', 'Weighing before and after play estimates fluid lost.')
              },
              {
                svg: figWhyRefill(),
                alt: q('Theo dõi nước trong trận và sau trận để bù nước dần theo từng chặng hợp lý.', 'Track fluids during and after play to replace water step by step.'),
                text: q('Bù nước dần theo từng chặng cả trong và sau buổi tập.', 'Replace fluids step by step during and after play.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'ACSM (Sawka và cộng sự, 2007): Các mốc tính bù nước thể thao là số tham khảo cho người lớn; học sinh tập nặng cần người lớn theo dõi.',
              'ACSM (Sawka et al., 2007): Sports rehydration benchmarks are adult reference values; youth athletes need adult supervision.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7sr-w1',
              type: 'mcq',
              prompt: q('Vì sao huấn luyện viên thường cho cầu thủ cân cùng một bộ đồ khô trước và sau buổi tập?', 'Why do coaches often have players weigh in dry clothes before and after practice?'),
              options: [
                { text: q('Để kiểm tra xem cầu thủ đã đốt hết bao nhiêu gam mỡ trong một buổi.', 'To check how many grams of body fat were burned in one session.'), feedback: q('Mức sụt cân nhanh ngay sau một buổi tập chủ yếu là nước mồ hôi, không phải mỡ đốt cháy.', 'A quick weight drop right after one session is mainly sweat water, not burned fat.') },
                { text: q('Để ước lượng lượng nước mất qua mồ hôi và lên mức bù phù hợp.', 'To estimate sweat water lost and plan an appropriate fluid refill.'), correct: true, feedback: q('Chính xác! Chênh lệch cân trước–sau cho biết lượng nước mồ hôi đã mất để lên kế hoạch bù nước phù hợp.', 'Correct! Before-vs-after weight change reveals sweat loss so fluid refill can be planned safely.') },
                { text: q('Để đo xem cơ bắp ở chân có nặng lên ngay sau khi chạy 90 phút không.', 'To measure whether leg muscles grew heavier right after 90 min of play.'), feedback: q('Cơ bắp không tăng cân tức thì trong một buổi tập; cân trước–sau nhằm đo lượng nước mồ hôi mất.', 'Muscles do not gain mass in one session; weigh-ins measure fluid lost as sweat.') },
                { text: q('Để biết chính xác lượng muối khoáng trong xương đã giảm bao nhiêu.', 'To measure the exact amount of bone minerals lost during the game.'), feedback: q('Cân cơ thể trước–sau buổi tập dùng để ước lượng lượng nước mất qua mồ hôi (1 kg ≈ 1 L).', 'Pre- and post-session weigh-ins estimate sweat water loss (about 1 kg ≈ 1 L).') }
              ],
              explain: q('Cân trước và sau buổi tập giúp ước lượng lượng nước mất qua mồ hôi (1 kg ≈ 1 L) để chọn kế hoạch bù nước phù hợp.', 'Weighing before and after practice estimates sweat fluid loss (1 kg ≈ 1 L) to guide safe rehydration.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Dòng thời gian 3 chặng: trước tập, trong trận và sau trận — đo cân nặng và bù nước đúng mức.', 'Three-stage timeline: before, during, and after play — weigh in and refill to restore balance.')
        },
        keyPoints: [
          {
            svg: figKpDrop(1, BLUE, '#f0f9ff', 'Mồ hôi lấy đi nước cơ thể', 'Sweat removes body water'),
            alt: q('Khi vận động, mồ hôi lấy đi nước của cơ thể.', 'During exercise, sweat removes body water.'),
            text: q('Khi tập, mồ hôi lấy đi nước của cơ thể.', 'During play, sweat removes body water.')
          },
          {
            svg: figKpDrop(2, AMBER, '#fffbeb', 'Cân hai lần ước lượng nước mất', 'Two weigh-ins estimate loss'),
            alt: q('Cân trước và sau buổi tập giúp ước lượng lượng nước đã mất.', 'Weighing before and after exercise estimates fluid lost.'),
            text: q('Cân trước và sau buổi tập để ước lượng nước mất.', 'Weigh before and after play to estimate water lost.')
          },
          {
            svg: figKpDrop(3, GREEN, '#ecfdf5', 'Lập kế hoạch bù nước hợp lý', 'Plan sensible fluid refill'),
            alt: q('Lên kế hoạch bù nước hợp lý cả trong và sau buổi tập nặng.', 'Plan sensible fluid replacement during and after heavy play.'),
            text: q('Lên kế hoạch bù nước hợp lý trong và sau khi tập.', 'Plan sensible fluid refill during and after play.')
          }
        ],
        links: [
          {
            lesson: 'b7-water-nutrients',
            note: q('Ôn lại vai trò của nước và nhu cầu nước hằng ngày ở người (KHTN 7).', 'Review water’s roles and daily water needs in humans (Science 7).')
          },
          {
            lesson: 'm7-proportion',
            note: q('Ôn lại tỉ lệ thức và phần trăm dùng để quy đổi lượng nước mất và nước bù (Toán 7).', 'Review proportions and percentages used to calculate sweat loss and refill (Maths 7).')
          }
        ]
      },
      /* Luật 59, 61, 69, 72, 74, 80, 82 (Vòng 3):
       * - "cộng thêm lượng nước đã uống": chỉ đúng 2 câu (p2, p6).
       * - % khối lượng mất: chỉ 2 câu (p1, a2).
       * - bù 1,5 lần: chỉ 2 câu (p4, a3). */
      practice: {
        questions: [
          {
            id: 'b7sr-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectP1(),
              alt: q('Nam cân trước tập 50,0 kg, sau tập 48,8 kg, chưa uống nước trong buổi tập (số liệu giả sử).', 'Nam weighed 50.0 kg before and 48.8 kg after, with no water drunk (sample data).')
            },
            prompt: q(
              'Nối bài Trao đổi nước ở người (KHTN 7) và Tỉ lệ thức, phần trăm (Toán 7): xem hai lần cân giả sử của Nam (chưa uống nước khi tập). Nam đã mất bao nhiêu phần trăm khối lượng cơ thể?',
              'Linking Water exchange in humans (Science 7) and Proportions (Maths 7): look at Nam’s sample weigh-ins (no water drunk). What percentage of his body mass did he lose?'
            ),
            options: [
              { text: q('Giảm 1,2% so với ban đầu', '1.2% below starting weight'), feedback: q('1,2 kg là mức giảm cân, chưa chia cho 50,0 kg ban đầu.', '1.2 kg is the mass lost, not yet divided by 50.0 kg.') },
              { text: q('Giảm 1,8% so với ban đầu', '1.8% below starting weight'), feedback: q('Hãy tính đúng tỉ số (1,2 / 50,0) × 100%.', 'Compute (1.2 / 50.0) × 100% carefully.') },
              { text: q('Giảm 2,4% so với ban đầu', '2.4% below starting weight'), correct: true, feedback: q('Chính xác! Mức giảm là 50,0 − 48,8 = 1,2 kg; tỉ lệ là (1,2 / 50,0) × 100% = 2,4%.', 'Correct! Drop is 50.0 − 48.8 = 1.2 kg, so (1.2 / 50.0) × 100% = 2.4%.') },
              { text: q('Giảm 3,6% so với ban đầu', '3.6% below starting weight'), feedback: q('3,6% của 50,0 kg sẽ là 1,8 kg, lớn hơn mức giảm 1,2 kg.', '3.6% of 50.0 kg would be 1.8 kg, larger than the actual 1.2 kg drop.') }
            ],
            explain: q('50,0 − 48,8 = 1,2 kg; tỉ lệ phần trăm sụt cân là (1,2 / 50,0) × 100% = 2,4%.', '50.0 − 48.8 = 1.2 kg; percent weight drop is (1.2 / 50.0) × 100% = 2.4%.')
          },
          {
            id: 'b7sr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Giả sử trước trận Hùng cân 50,0 kg, sau trận còn 49,3 kg và giữa hiệp đã uống 0,5 L nước. Hùng ghi sổ mình chỉ đổ 0,7 L mồ hôi. Bạn Hùng sai ở đâu và con số đúng là bao nhiêu?',
              'Suppose before play Hung weighs 50.0 kg, afterward 49.3 kg, and he drank 0.5 L at halftime. He logs only 0.7 L of sweat. What is his error and the right amount?'
            ),
            options: [
              { text: q('Quên trừ 0,5 L nên thực tế chỉ đổ 0,2 L mồ hôi.', 'Forgot to subtract 0.5 L, so actual sweat is 0.2 L.'), feedback: q('Nước uống vào đã bù bớt phần mồ hôi mất nên phải cộng thêm chứ không trừ đi.', 'Water drunk offset part of sweat loss, so you add rather than subtract it.') },
              { text: q('Hùng ghi đúng 0,7 L vì nước uống giữa hiệp không tính.', 'Hung is right at 0.7 L because halftime water does not count.'), feedback: q('0,7 L mới là phần sụt ròng trên cân, chưa cộng 0,5 L nước Hùng đã uống giữa hiệp.', '0.7 L is only the net scale drop, omitting the 0.5 L drunk at halftime.') },
              { text: q('Quên cộng 0,5 L đã uống; tổng mồ hôi mất khoảng 1,2 L.', 'Forgot to add the 0.5 L drunk; total sweat is about 1.2 L.'), correct: true, feedback: q('Chuẩn xác! Tổng mồ hôi mất = (50,0 − 49,3) + 0,5 = 0,7 + 0,5 = 1,2 L.', 'Spot on! Total sweat lost = (50.0 − 49.3) + 0.5 = 0.7 + 0.5 = 1.2 L.') },
              { text: q('Quên nhân đôi 0,7 L cho hai hiệp nên tổng mồ hôi là 1,4 L.', 'Forgot to double 0.7 L for two halves, so sweat is 1.4 L.'), feedback: q('50,0 − 49,3 = 0,7 kg đã tính cả hai hiệp rồi; phần còn thiếu là 0,5 L nước Hùng đã uống giữa hiệp.', '50.0 − 49.3 = 0.7 kg already covers both halves; what is missing is the 0.5 L drunk at halftime.') }
            ],
            explain: q('Tổng mồ hôi mất = (cân trước − cân sau) + nước đã uống = 0,7 + 0,5 = 1,2 L.', 'Total sweat lost = (before − after) + fluid drunk = 0.7 + 0.5 = 1.2 L.')
          },
          {
            id: 'b7sr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Trời nắng 33 °C, một bạn định mặc thêm áo khoác nilon kín mít khi chạy bộ vì nghĩ: "Ra càng nhiều mồ hôi thì càng khỏe!" Điều gì sẽ xảy ra nếu bạn làm vậy?',
              'In 33 °C heat, a student plans to wear a sealed nylon raincoat while jogging, thinking: "Sweating more is healthier!" What will actually happen?'
            ),
            options: [
              { text: q('Áo kín cản mồ hôi bay hơi, khiến thân nhiệt tăng nhanh và dễ sốc nhiệt.', 'Sealed nylon blocks sweat evaporation, raising body heat and heat-illness risk.'), correct: true, feedback: q('Chính xác! Không khí bí trong áo nilon ngăn mồ hôi bay hơi làm mát da, làm cơ thể vừa nóng quá mức vừa mất nước nhanh nguy hiểm.', 'Correct! Trapped humid air stops sweat from evaporating to cool skin, causing rapid overheating and dehydration.') },
              { text: q('Áo nilon giữ mồ hôi lại trên da giúp cơ thể hấp thu ngược lại toàn bộ nước.', 'The nylon coat traps sweat so skin reabsorbs all the water back inside.'), feedback: q('Da không hấp thu ngược mồ hôi đã tiết ra; áo kín chỉ làm mồ hôi không bay hơi được và gây quá nhiệt.', 'Skin does not reabsorb sweat; sealed coats block evaporation and dangerously raise body heat.') },
              { text: q('Ra thật nhiều mồ hôi trong áo kín giúp giảm ngay 2 kg mỡ trong 1 giờ.', 'Heavy sweating inside a sealed coat melts away 2 kg of body fat in 1 hour.'), feedback: q('Mất cân kiểu đó chỉ là mất nước nghiêm trọng gây kiệt sức chứ không phải giảm mỡ an toàn.', 'That rapid drop is dangerous water loss causing exhaustion, not safe fat loss.') },
              { text: q('Áo nilon cản nắng chiếu vào da nên cơ thể luôn mát hơn áo thể thao thoáng.', 'The nylon blocks sunlight so the body stays cooler than in breathable sportswear.'), feedback: q('Áo thể thao thoáng khí giúp mồ hôi bay hơi làm mát hiệu quả hơn nhiều so với áo nilon bí kín.', 'Breathable sportswear lets sweat evaporate to cool you far better than sealed nylon.') }
            ],
            explain: q('Mặc áo nilon kín khi vận động trời nóng cản mồ hôi bay hơi hạ nhiệt, khiến thân nhiệt tăng nhanh và tăng nguy cơ sốc nhiệt.', 'Wearing sealed nylon during hot exercise blocks evaporative cooling, raising body temperature and heat-stroke risk.')
          },
          {
            id: 'b7sr-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Theo khuyến cáo tham khảo cho người lớn (ACSM, 2007), vì sao lượng nước cần bù sau buổi tập nặng lại khoảng 1,5 lần lượng cân giảm thay vì chỉ đúng bằng 1 lần?',
              'Under adult guidelines (ACSM, 2007), why is post-exercise fluid replacement about 1.5 times the weight lost instead of exactly 1 time?'
            ),
            options: [
              { text: q('Vì trong vài giờ uống bù, thận vẫn tiếp tục thải thêm nước tiểu.', 'Because kidneys keep producing urine during the hours of recovery.'), correct: true, feedback: q('Chính xác! Thận vẫn tạo nước tiểu trong lúc cơ thể hồi phục nên cần bù dư khoảng 1,5 lần để khôi phục cân bằng nước.', 'Correct! Kidneys keep making urine while you rehydrate, so ~1.5x covers both the deficit and ongoing urine.') },
              { text: q('Vì một nửa lượng nước uống vào chuyển thẳng thành mồ hôi mới ngay.', 'Because half of the water drunk turns straight into fresh sweat right away.'), feedback: q('Phần hao hụt thêm sau khi đã nghỉ tập chủ yếu là nước tiểu thận tiếp tục tạo ra trong vài giờ sau đó.', 'After stopping play, the extra fluid loss is mainly ongoing urine produced by the kidneys.') },
              { text: q('Vì mỗi 1 kg cân nặng sụt thực tế tương ứng tới 1,5 L nước tinh khiết.', 'Because every 1 kg of weight lost actually equals 1.5 L of pure water.'), feedback: q('1 L nước có khối lượng khoảng 1 kg; hệ số 1,5 là để bù thêm phần nước tiểu tiếp tục thải ra.', '1 L of water weighs about 1 kg; the 1.5x factor offsets continued urine production.') },
              { text: q('Vì dạ dày chỉ hấp thu được một phần nhỏ nước rồi giữ phần còn lại.', 'Because the stomach absorbs only a tiny fraction and holds the rest back.'), feedback: q('Đường tiêu hóa hấp thu tốt nước uống vào; cần hệ số 1,5 chủ yếu vì thận vẫn thải nước tiểu trong lúc hồi phục.', 'The gut absorbs drinking water well; the 1.5x factor mainly offsets ongoing urine output.') }
            ],
            explain: q('Trong quá trình bù nước sau tập, thận vẫn tiếp tục tạo nước tiểu nên cần uống khoảng 1,5 lần lượng thiếu ròng (theo ACSM, 2007).', 'Kidneys keep producing urine while rehydrating, so ~1.5x the net deficit restores balance (ACSM, 2007).')
          },
          {
            id: 'b7sr-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử một vận động viên chạy bộ mất khoảng 1,0 L mồ hôi mỗi giờ và chia đều thành các lần uống 200 mL trong khi chạy. Hỏi mỗi giờ vận động viên đó cần uống bao nhiêu lần?',
              'Suppose a runner sweats about 1.0 L per hour and plans equal 200 mL drinks while running. How many drinks per hour does that take?'
            ),
            answer: 5,
            tolerance: 0,
            unit: q('lần', 'drinks'),
            wrongFeedback: q('Đổi 1,0 L = 1 000 mL, rồi chia cho 200 mL mỗi lần: 1 000 : 200 = 5 lần.', 'Convert 1.0 L = 1,000 mL, then divide by 200 mL per drink: 1,000 ÷ 200 = 5 drinks.'),
            explain: q('1,0 L = 1 000 mL; 1 000 : 200 = 5 lần mỗi giờ (trung bình cứ 12 phút uống một lần).', '1.0 L = 1,000 mL; 1,000 ÷ 200 = 5 drinks per hour (about one drink every 12 minutes).')
          },
          {
            id: 'b7sr-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử một vận động viên chạy liên tục 2 giờ: cân nặng giảm 1,1 kg và đã uống 0,5 L nước trong lúc chạy (coi 1 kg ≈ 1 L). Hỏi tốc độ ra mồ hôi trung bình của người đó là bao nhiêu mL mỗi giờ?',
              'Suppose an athlete runs for 2 hours: body mass drops 1.1 kg and they drank 0.5 L during the run (assume 1 kg ≈ 1 L). What is their average sweat rate in mL per hour?'
            ),
            answer: 800,
            tolerance: 0,
            unit: q('mL/giờ', 'mL/h'),
            wrongFeedback: q('Tổng mồ hôi mất = 1,1 + 0,5 = 1,6 L = 1 600 mL trong 2 giờ → tốc độ trung bình = 1 600 : 2 = 800 mL/giờ.', 'Total sweat = 1.1 + 0.5 = 1.6 L = 1,600 mL over 2 hours → average rate = 1,600 ÷ 2 = 800 mL/h.'),
            explain: q('Tổng mồ hôi = 1,1 + 0,5 = 1,6 L = 1 600 mL; chia cho 2 giờ được 800 mL/giờ.', 'Total sweat = 1.1 + 0.5 = 1.6 L = 1,600 mL; divided by 2 hours gives 800 mL/h.')
          }
        ]
      },
      /* Luật 59, 72, 80, 82 (Vòng 3):
       * - a1: bù nước có muối khoáng/điện giải khi ra rất nhiều mồ hôi (ACSM 2007).
       * - a2: ngưỡng > 2% (câu thứ 2 về % sụt cân cùng p1).
       * - a3: bù 1,5 lần (câu thứ 2 về 1,5 lần cùng p4).
       * - a4 (mới hoàn toàn): lỗi nhầm sụt cân ngay sau trận là giảm mỡ, chỉ 1 đáp án đúng! */
      apply: {
        intro: q('Vận dụng kiến thức về cân bằng nước–muối khoáng, ngưỡng mất nước và hiểu đúng ý nghĩa cân trước–sau vào thực tế.', 'Apply water-electrolyte balance, dehydration limits, and weigh-in meaning to real sports situations.'),
        questions: [
          {
            id: 'b7sr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong giải chạy đường dài ngoài trời nắng hơn 2 giờ, vận động viên ra rất nhiều mồ hôi mặn. Theo khuyến cáo ACSM (Sawka và cộng sự, 2007), vì sao chỉ uống thật nhiều nước lọc mà không bù chút muối khoáng lại không tốt?',
              'In a hot race lasting over 2 hours, an athlete loses lots of salty sweat. Per ACSM (Sawka et al., 2007), why is drinking huge amounts of plain water with zero salt/electrolytes unhelpful?'
            ),
            options: [
              { text: q('Vì mồ hôi mất muối natri; chỉ uống quá nhiều nước lọc dễ loãng máu.', 'Because sweat loses sodium; excess plain water alone can dilute blood sodium.'), correct: true, feedback: q('Chính xác! Mồ hôi chứa cả nước và muối natri; khi tập kéo dài ra rất nhiều mồ hôi, bổ sung chút muối/điện giải (qua thức uống phù hợp hoặc bữa ăn) giúp giữ nước và cân bằng điện giải.', 'Correct! Sweat loses water and sodium; during prolonged heavy sweating, adding electrolytes or salty food helps retain fluid and keep blood sodium balanced.') },
              { text: q('Vì nước lọc hoàn toàn không thấm qua thành ruột khi cơ thể đang nóng.', 'Because plain water cannot cross the gut wall whenever the body is warm.'), feedback: q('Nước lọc vẫn hấp thu tốt qua ruột; vấn đề khi đổ mồ hôi kéo dài là cơ thể mất cả muối natri nên cần bù cân đối nước và điện giải.', 'Plain water absorbs fine; the issue during prolonged heavy sweating is sodium loss requiring balanced electrolytes.') },
              { text: q('Vì nước lọc chỉ làm đỡ khát chứ không thật sự bù được nước đã mất.', 'Because plain water only eases thirst and cannot truly replace lost fluid.'), feedback: q('Nước lọc vẫn bù được nước; vấn đề là mồ hôi mất cả natri, mà natri giúp duy trì áp suất thẩm thấu, cân bằng điện giải và giữ nước trong cơ thể.', 'Plain water does replace fluid; the issue is lost sodium, which maintains blood electrolyte balance and helps the body retain fluid.') },
              { text: q('Vì uống nước lọc làm tuyến mồ hôi ngừng tiết ngay lập tức giữa giải chạy.', 'Because plain water makes sweat glands shut down instantly mid-race.'), feedback: q('Uống nước lọc không khóa tuyến mồ hôi; điểm cần lưu ý khi tập kéo dài ra nhiều mồ hôi là bù thêm muối natri để tránh hạ natri máu.', 'Plain water does not stop sweating; during long heavy sweating, sodium replacement prevents low blood sodium.') }
            ],
            explain: q('Theo ACSM (2007), mồ hôi mang theo cả nước và muối natri; khi vận động kéo dài ra rất nhiều mồ hôi, cần bù cân đối cả nước và muối khoáng.', 'Per ACSM (2007), sweat carries both water and sodium; prolonged heavy sweating requires balanced fluid and electrolyte replacement.')
          },
          {
            id: 'b7sr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử một vận động viên người lớn nặng 60,0 kg, sau hai hiệp chính còn 58,5 kg (giảm 1,5 kg, tức 2,5% khối lượng cơ thể). Quyết định hợp lý nhất lúc này là gì?',
              'Suppose an adult athlete weighing 60.0 kg drops to 58.5 kg after regulation time (1.5 kg lost, or 2.5% of body mass). What is the safest decision right now?'
            ),
            options: [
              { text: q('Nghỉ ngắn, làm mát và uống bù nước theo hướng dẫn huấn luyện viên.', 'Take a break, cool down, and rehydrate under the coach’s guidance.'), correct: true, feedback: q('Chuẩn xác! Mất 2,5% đã vượt mốc khoảng 2% (theo ACSM, 2007: sức bền và sự tập trung giảm), cần làm mát và bù nước an toàn.', 'Spot on! 2.5% exceeds the ~2% ACSM (2007) threshold where stamina and focus decline; cool down and rehydrate.') },
              { text: q('Chạy tiếp ngay không uống nước để giảm thêm cân cho nhẹ người hơn.', 'Keep sprinting without water to shed even more weight and feel lighter.'), feedback: q('Mất nước thêm nữa làm tăng nguy cơ kiệt sức và chuột rút, không giúp chạy nhanh hơn.', 'Further dehydration raises exhaustion and cramp risks rather than improving speed.') },
              { text: q('Uống ngay 3 L nước một hơi rồi quay lại chạy hết tốc lực lập tức.', 'Gulp 3 L of water in one go and immediately sprint at full speed.'), feedback: q('Uống dồn quá nhiều một lúc gây nặng bụng và mất cân bằng điện giải; cần chia lượng vừa phải.', 'Gulping 3 L at once causes discomfort and electrolyte imbalance; drink moderate amounts steadily.') },
              { text: q('Không cần uống nước vì 2,5% vẫn còn rất nhỏ so với cả cơ thể.', 'Skip drinking because 2.5% is still too small to affect performance.'), feedback: q('Theo ACSM (2007), chỉ cần mất trên khoảng 2% khối lượng cơ thể là sức bền và sự tập trung đã giảm.', 'Per ACSM (2007), losing over ~2% of body mass already impairs endurance and focus.') }
            ],
            explain: q('Mất 2,5% vượt ngưỡng ~2% (ACSM, 2007); cần nghỉ làm mát và bù nước phù hợp dưới sự theo dõi.', '2.5% exceeds the ~2% threshold (ACSM, 2007); rest, cool down, and rehydrate safely.')
          },
          {
            id: 'b7sr-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử sau giải chạy, huấn luyện viên dặn một người lớn uống bù tổng 1,2 L trong 2 giờ, chia đều làm 4 lần uống (mỗi 30 phút). Mỗi lần uống khoảng bao nhiêu mL?',
              'Suppose after a race an adult is told by the coach to drink 1.2 L in total over 2 hours in 4 equal drinks (every 30 min). About how many mL per drink?'
            ),
            options: [
              { text: q('Khoảng 200 mL mỗi lần', 'About 200 mL per drink'), feedback: q('4 × 200 = 800 mL , còn thiếu 400 mL so với 1,2 L.', '4 × 200 = 800 mL , still 400 mL short of 1.2 L.') },
              { text: q('Khoảng 400 mL mỗi lần', 'About 400 mL per drink'), feedback: q('4 × 400 = 1 600 mL = 1,6 L, lớn hơn mức cần bù 1,2 L.', '4 × 400 = 1,600 mL = 1.6 L, higher than the 1.2 L needed.') },
              { text: q('Khoảng 300 mL mỗi lần', 'About 300 mL per drink'), correct: true, feedback: q('Chính xác! Tổng lượng bù 1,2 L = 1 200 mL; chia 4 lần được 300 mL mỗi lần.', 'Correct! Total refill 1.2 L = 1,200 mL; divided by 4 gives 300 mL each.') },
              { text: q('Khoảng 600 mL mỗi lần', 'About 600 mL per drink'), feedback: q('4 × 600 = 2 400 mL, gấp đôi lượng cần bù 1 200 mL.', '4 × 600 = 2,400 mL, double the 1,200 mL target.') }
            ],
            explain: q('1,2 L = 1 200 mL; chia đều 4 lần (mỗi 30 phút) là 1 200 : 4 = 300 mL mỗi lần.', '1.2 L = 1,200 mL; across 4 drinks (every 30 min) is 1,200 ÷ 4 = 300 mL each.')
          },
          {
            id: 'b7sr-a4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Sau trận bóng 90 phút giữa trời nắng, Bình bước lên cân thấy giảm 1,0 kg liền nói: "Con vừa đốt hết 1 kg mỡ rồi, tối nay nhịn uống nước để giữ nguyên số cân mới!" Bình hiểu sai ở điểm nào?',
              'After a hot 90-minute match, Binh sees a 1.0 kg drop on the scale and says: "I just burned 1 kg of fat, so I will skip drinking tonight to keep this new weight!" What is Binh’s mistake?'
            ),
            options: [
              { text: q('Bình ước lượng hơi quá vì 90 phút chỉ đốt được khoảng 0,5 kg mỡ thôi.', 'Binh overestimated since 90 min only burns about 0.5 kg of fat.'), feedback: q('Sụt cân nhanh ngay sau một trận đấu hầu hết là mất nước mồ hôi chứ không phải đốt nửa ký hay một ký mỡ; cần bù nước ngay.', 'Rapid weight drop right after one match is mostly sweat water, not half or a full kilo of fat; rehydration is essential.') },
              { text: q('Sụt 1 kg ngay sau trận chủ yếu là mất nước mồ hôi nên vẫn cần bù nước.', 'Dropping 1 kg right after play is mainly sweat water, so refill is vital.'), correct: true, feedback: q('Chuẩn xác! Mức sụt cân tức thì sau buổi tập chủ yếu là nước mồ hôi (1 kg ≈ 1 L), không phải mỡ; nhịn uống nước sẽ khiến cơ thể thiếu nước kéo dài.', 'Spot on! Immediate post-match weight loss is mostly sweat water (1 kg ≈ 1 L), not fat; skipping water leaves the body dehydrated.') },
              { text: q('Bình chỉ cần nhịn ăn tối chứ không cần nhịn uống nước mới giữ cân mới.', 'Binh should skip dinner instead of water to keep the lower weight.'), feedback: q('Cơ thể vừa mất nước và năng lượng sau 90 phút đá bóng, cần bù nước và ăn uống đầy đủ để hồi phục an toàn.', 'After 90 min of play, the body needs both fluid replacement and balanced food to recover safely.') },
              { text: q('Cân giảm sau trận là do cơ bắp ở chân co lại chứ không phải mất mồ hôi.', 'Post-match weight drops because leg muscles shrink, not from sweating.'), feedback: q('Cơ bắp không tự mất 1 kg khối lượng sau 90 phút; phần giảm nhanh trên cân chính là lượng nước đã thoát qua mồ hôi.', 'Muscles do not lose 1 kg of mass in 90 min; the sudden drop on the scale is sweat water lost.') }
            ],
            explain: q('Sụt cân nhanh ngay sau vận động chủ yếu là nước thoát qua mồ hôi chứ không phải giảm mỡ, nên phải bù nước để phục hồi cân bằng.', 'Rapid post-exercise weight loss is mainly sweat water rather than fat loss, so rehydrating is essential to restore balance.')
          }
        ],
        mission: q(
          'Cuối tuần này khi chơi thể thao ngoài trời cùng gia đình, hãy chuẩn bị bình nước có vạch chia mL và ghi lại lượng nước đã uống sau buổi tập.',
          'This weekend during outdoor sports with family, bring a marked water bottle and note how much water you drink after playing.'
        )
      },
      review: {
        cards: [
          { id: 'b7sr-r1', front: q('Vì sao cân nặng giảm nhanh ngay sau 90 phút đá bóng chủ yếu không phải là giảm mỡ?', 'Why is rapid weight loss right after 90 min of football mostly not fat loss?'), back: q('Phần khối lượng giảm tức thì chủ yếu là nước thoát qua mồ hôi (khoảng 1 kg ≈ 1 L), nên cần uống bù để phục hồi.', 'The immediate drop is mainly water lost through sweat (about 1 kg ≈ 1 L), so drinking to replace it is essential.') },
          { id: 'b7sr-r2', front: q('Viết công thức ước lượng tổng lượng mồ hôi mất khi có uống nước trong trận.', 'How do you estimate total sweat lost when water was drunk during play?'), back: q('Tổng mồ hôi mất ≈ (cân trước − cân sau) + lượng nước đã uống trong trận (1 kg ≈ 1 L).', 'Total sweat lost ≈ (mass before − mass after) + fluid drunk during play (1 kg ≈ 1 L).') },
          { id: 'b7sr-r3', front: q('Theo ACSM (2007), mất trên khoảng bao nhiêu % khối lượng cơ thể bắt đầu giảm sức bền?', 'Per ACSM (2007), losing over about what % of body mass impairs endurance?'), back: q('Khoảng 2% khối lượng cơ thể (mức tham khảo cho người lớn; trẻ em cần người lớn theo dõi).', 'About 2% of body mass (adult reference value; youth need adult supervision).') },
          { id: 'b7sr-r4', front: q('Vì sao nên uống bù khoảng 1,5 lần lượng nước thiếu ròng sau vận động nặng?', 'Why replace about 1.5x the net fluid deficit after heavy exercise?'), back: q('Vì thận vẫn tiếp tục tạo nước tiểu trong quá trình bù nước nên cần dư thêm phần đó.', 'Because kidneys keep producing urine while you rehydrate, requiring extra volume.') },
          { id: 'b7sr-r5', front: q('Khi tập kéo dài ra rất nhiều mồ hôi, vì sao cần bù cân đối cả nước và muối khoáng (ACSM 2007)?', 'During prolonged heavy sweating, why replace both water and electrolytes (ACSM 2007)?'), back: q('Mồ hôi mang theo muối natri; chỉ uống quá nhiều nước lọc mà không bù muối dễ làm loãng natri trong máu.', 'Sweat loses sodium; drinking excessive plain water without salt can dilute blood sodium.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

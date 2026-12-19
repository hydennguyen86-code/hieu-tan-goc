/* s3-eye-care - Đọc sách, xem màn hình: giữ mắt khoẻ thế nào? (Liên môn TNXH 3 Giác quan x Toán 3 Đo cm, xem giờ).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * School desks/chairs: Thông tư liên tịch 13/2016/TTLT-BYT-BGDĐT (Bộ Y tế & Bộ GD&ĐT) says desk and chair sizes follow
 *   TTLT 26/2011/TTLT-BGDĐT-BKHCN-BYT; it gives NO eye-to-book reading distance. The 25 cm used here is only this lesson's
 *   mark for measuring and subtracting practice, never a universal safe line (checked 2026-12-19).
 * General reference on near work and myopia in children: AAPOS, https://aapos.org/glossary/myopia-and-treatment-of-myopia-in-children
 *   (numbers in this lesson are not taken from it).
 * Break rule (20-20-20) & eye-strain checkup guidance: American Academy of Ophthalmology (AAO, 2025).
 * All student scenarios and measurements are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function F(x, y, text, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: BEFORE state only (Rule 51) — study desk before checking setup */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 42, 'Góc bàn học', 'Study desk', 18, BLUE) +
    B(102, 102, 'Chưa đo cự li', 'Not measured', 18, INK) +
    B(102, 152, 'Chưa hẹn giờ nghỉ', 'No break timer', 18, ORANGE) +
    B(102, 200, 'Cự li: ? cm', 'Distance: ? cm', 18, RED) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 42, 'Thước và đồng hồ', 'Ruler and clock', 18, ORANGE) +
    B(298, 102, 'Đo khoảng cách', 'Measure cm', 18, INK) +
    B(298, 152, 'Căn giờ cho mắt', 'Time eye breaks', 18, BLUE) +
    B(298, 200, 'Chuẩn bị ra sao?', 'How to prepare?', 18, RED), 250);

  /* Why fig 1: Strictly proportional cm bars (Rule 57: width = cm * 8); dashed line = the lesson's 25 cm mark (x = 36 + 25 * 8) */
  var picDistance = card(
    '<rect x="10" y="10" width="380" height="256" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 34, 'Thước tỉ lệ khoảng cách mắt – vở', 'Scaled eye-to-book ruler', 18, GREEN) +
    '<rect x="36" y="72" width="120" height="32" rx="6" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2" data-bar="15"/>' +
    F(96, 94, '15 cm', RED, 18) +
    B(310, 90, 'Gần hơn mốc', 'Nearer than mark', 18, RED) +
    '<rect x="36" y="122" width="224" height="32" rx="6" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2" data-bar="28"/>' +
    F(148, 144, '28 cm', GREEN, 18) +
    B(326, 140, 'Xa hơn mốc', 'Past the mark', 18, GREEN) +
    '<line x1="236" y1="62" x2="236" y2="176" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5" data-mark="25"/>' +
    '<line x1="36" y1="176" x2="356" y2="176" stroke="#64748b" stroke-width="2"/>' +
    F(236, 198, '25 cm', PURPLE, 18) +
    B(200, 232, 'Mốc 25 cm trong bài để luyện đo', 'The lesson\u2019s 25 cm mark, for practice', 18, INK), 276);

  /* Why fig 2: 20-20-20 break rhythm (AAO 2025) */
  var picBreak = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fffbeb" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(200, 34, 'Nhịp nghỉ mắt 20-20-20 (AAO 2025)', '20-20-20 break rule (AAO 2025)', 18, ORANGE) +
    '<rect x="20" y="74" width="110" height="104" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    B(75, 108, '20 phút', '20 min', 18, BLUE) +
    B(75, 152, 'Đọc gần', 'Read near', 18, INK) +
    '<rect x="145" y="74" width="110" height="104" rx="10" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="1.8"/>' +
    B(200, 108, '20 giây', '20 sec', 18, ORANGE) +
    B(200, 152, 'Nghỉ mắt', 'Rest eyes', 18, INK) +
    '<rect x="270" y="74" width="110" height="104" rx="10" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    B(325, 108, 'Xa 6 m', '6 m away', 18, GREEN) +
    B(325, 152, 'Thả lỏng', 'Relax', 18, INK) +
    B(200, 208, 'Nghỉ đều giữa các chặng đọc sách', 'Take steady breaks between blocks', 18, INK), 256);

  /* Connect figure for p6 (links s3-nervous — neutral visual, no sleep, no leaked answer) */
  var figConnect = card(
    '<rect x="10" y="10" width="380" height="226" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 34, 'Mắt và não phối hợp khi học', 'Eyes and brain work together', 18, PURPLE) +
    '<rect x="20" y="72" width="170" height="114" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    B(105, 106, 'Đôi mắt', 'Your eyes', 18, BLUE) +
    B(105, 150, 'Nhận hình ảnh', 'Sense images', 18, INK) +
    '<rect x="210" y="72" width="170" height="114" rx="10" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="1.8"/>' +
    B(295, 106, 'Bộ não', 'Your brain', 18, PURPLE) +
    B(295, 150, 'Xử lí tín hiệu', 'Process signals', 18, INK), 246);

  /* Apply figure — neutral scenario facts only (Rule 52) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Ba tình huống thực tế (giả sử)', 'Three real-world cases (assumed)', 18, BLUE) +
    B(200, 96, 'Minh đọc liền 80 phút buổi chiều', 'Minh reads 80 min nonstop', 18, INK) +
    B(200, 146, 'Hà ngồi học trên bàn ăn quá cao', 'Ha studies at a tall dining table', 18, GREEN) +
    B(200, 194, 'Tùng ngồi giữa lớp hay nheo mắt', 'Tung squints from mid-class', 18, ORANGE), 242);

  /* Summary concept map (480 x 620) — Rule 52 & 58: general only, no sleep, no leaked answers */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'GIỮ ĐÔI MẮT KHỎE KHI HỌC', 'KEEPING EYES HEALTHY', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, GREEN) + B(122, 142, 'Khoảng cách', 'Distance', 18, GREEN) +
      B(122, 200, 'Đo cự li bằng cm', 'Measure in cm', 18, INK) +
      B(122, 256, 'Tự kiểm khi học', 'Check while reading', 18, GREEN);
    s += cell(245, 100, ORANGE) + B(357, 142, 'Nhịp nghỉ mắt', 'Break rhythm', 18, ORANGE) +
      B(357, 200, 'Căn theo phút đọc', 'Time by minutes', 18, INK) +
      B(357, 256, 'Chơi ngoài trời', 'Play outdoors', 18, ORANGE);
    s += cell(10, 322, BLUE) + B(122, 364, 'Ánh sáng & Đèn', 'Light & Lamp', 18, BLUE) +
      B(122, 422, 'Quan sát hướng sáng', 'Notice light angle', 18, INK) +
      B(122, 478, 'Để ý độ sáng', 'Notice brightness', 18, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 364, 'Bàn ghế & Mắt', 'Posture & Care', 18, PURPLE) +
      B(357, 422, 'Tư thế khi học', 'Posture check', 18, INK) +
      B(357, 478, 'Theo dõi dấu hiệu', 'Watch eye signs', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Thói quen học sai cách dễ hại mắt!', 'Poor study habits strain your eyes!', 18, RED);
    return s + '</svg>';
  })();

  var kpDist = card(B(200, 66, 'Đo khoảng cách mắt – sách bằng cm', 'Measure eye-to-book distance in cm', 18, GREEN) +
    B(200, 136, 'Tập thói quen tự kiểm trước khi học', 'Build a quick check before studying', 18, INK), 210);
  var kpBreak = card(B(200, 66, 'Căn giờ nghỉ mắt theo từng chặng', 'Time eye breaks by study blocks', 18, ORANGE) +
    B(200, 136, 'Giữ nhịp học và chơi ngoài trời đều', 'Keep study and outdoor play steady', 18, INK), 210);
  var kpLight = card(B(200, 66, 'Quan sát hướng sáng ở góc bàn học', 'Notice lighting around your study desk', 18, BLUE) +
    B(200, 136, 'Sắp xếp chỗ ngồi phù hợp cho đôi mắt', 'Arrange a comfortable reading spot', 18, INK), 210);
  var kpCare = card(B(200, 66, 'Để ý tư thế khi ngồi học', 'Pay attention to how you sit', 18, PURPLE) +
    B(200, 136, 'Để ý dấu hiệu bất thường ở đôi mắt', 'Notice any unusual eye discomfort', 18, INK), 210);

  KL.registerLesson({
    id: 's3-eye-care',
    version: 1,
    minutes: 18,
    summary: {
      vi: 'Đo khoảng cách mắt – sách bằng cm, căn giờ nghỉ 20-20-20, chọn bàn ghế, ánh sáng phù hợp và nhận biết sớm dấu hiệu mỏi mắt.',
      en: 'Measure eye-to-book distance in cm, time 20-20-20 breaks, fit your desk and lighting, and spot early signs of eye strain.'
    },

    terms: [
      { vi: 'khoảng cách mắt – vở', en: 'eye-to-book distance', note: { vi: 'đo từ mắt tới mặt vở bằng thước cm; bài này dùng mốc 25 cm để luyện đo và trừ', en: 'measured from eyes to the page with a cm ruler; this lesson uses a 25 cm mark for measuring practice' } },
      { vi: 'quy tắc 20-20-20', en: '20-20-20 rule', note: { vi: 'cứ 20 phút nhìn gần thì nghỉ 20 giây, nhìn vật ở xa khoảng 6 m', en: 'every 20 minutes of near work, rest 20 seconds looking 6 m away' } },
      { vi: 'ánh sáng thuận chiều', en: 'shadow-free light', note: { vi: 'ánh sáng chiếu từ phía không bị bàn tay viết đổ bóng lên vở', en: 'light shining from the side not blocked by your writing hand' } },
      { vi: 'dấu hiệu mỏi mắt', en: 'eye-strain signs', note: { vi: 'cảm giác cay rát, nhòe chữ, hay nheo mắt hoặc nhức đầu cần báo người lớn kiểm tra', en: 'stinging, blurry text, squinting, or headaches that need an adult eye check' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Quy tắc 20-20-20 và cách phòng cận thị cho trẻ (Bệnh viện Mắt Hà Nội 2)', en: 'The 20-20-20 rule and preventing short-sight in children (Hanoi Eye Hospital 2)' },
        url: 'https://www.youtube.com/watch?v=HigqMxWCGqQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Tư thế ngồi và cách cầm bút đúng cho học sinh tiểu học', en: 'Good sitting posture and pen grip for primary pupils' },
        url: 'https://www.youtube.com/watch?v=KD1IXzi7Qw8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Kỹ năng sống: bảo vệ đôi mắt', en: 'Life skills: protecting your eyes' },
        url: 'https://www.youtube.com/watch?v=6o0FGo3fUEI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách bảo vệ đôi mắt cho học sinh (tiếng Anh)', en: 'How to protect your eyes kids science 20-20-20' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('20 20 20 rule eye care for kids science') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Buổi chiều Minh ngồi vào góc bàn học bài nhưng chưa đo khoảng cách và chưa đặt đồng hồ nhắc nghỉ mắt (tình huống giả sử).',
          en: 'In the afternoon Minh sits down to study without checking his desk setup or setting a break timer (assumed).'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Góc bàn học chưa đo cự li cm và chưa hẹn giờ nghỉ mắt, bên cạnh là thước và đồng hồ.', en: 'Study desk before measuring cm distance or setting a break timer, beside a ruler and clock.' }
        },
        prompt: { vi: 'Trước khi bắt đầu giờ học, việc nào giúp Minh chủ động bảo vệ đôi mắt tốt nhất?', en: 'Before starting homework, what best helps Minh protect his eyes?' },
        options: [
          { text: { vi: 'Đọc liền một mạch thật nhanh cho xong hết bài tập', en: 'Read nonstop as fast as possible to finish early' } },
          { text: { vi: 'Chỉ cần chớp mắt vài cái là không cần quan tâm bàn học', en: 'Just blink a few times and ignore the study setup' } },
          { text: { vi: 'Kiểm tra chỗ ngồi, ánh sáng và hẹn giờ nghỉ mắt đều', en: 'Check seating, lighting, and set a steady break timer' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Chuẩn bị góc học đúng cách rất quan trọng!** Đo cự li bằng cm, chọn ánh sáng dịu và căn giờ nghỉ giúp mắt học khỏe hơn.',
          en: '**Setting up your study space matters!** Measuring cm distance, gentle lighting, and timed breaks keep eyes healthy.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm lên thước cm và các nút đèn bàn để thử góc học tập rồi hoàn thành hai nhiệm vụ.',
          en: 'Tap the cm ruler and desk-lamp buttons to test study setups, then finish both tasks.'
        },
        widget: 's3-eye-care/eye-desk',
        tasks: [
          { id: 'check-dist', auto: true, text: { vi: 'Chọn một khoảng cách mắt–sách đạt mốc 25 cm trong bài.', en: 'Pick an eye-to-book distance that reaches the lesson\u2019s 25 cm mark.' } },
          { id: 'check-lamp', auto: true, text: { vi: 'Chọn cách đặt đèn không che bóng cho người viết tay phải.', en: 'Pick the shadow-free lamp setup for a right-handed writer.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo cự li bằng cm và căn giờ nghỉ đều giúp đôi mắt học lâu vẫn thoải mái.',
            en: 'Measuring cm distance and timing breaks keeps eyes comfortable while studying.'
          } },
          { type: 'chain', title: { vi: 'Mốc 25 cm trong bài và nhịp nghỉ 20-20-20', en: 'The lesson\u2019s 25 cm mark and 20-20-20 breaks' }, items: [
            { svg: picDistance, alt: { vi: 'Thước tỉ lệ: 15 cm gần hơn mốc 25 cm trong bài, 28 cm xa hơn mốc đó.', en: 'Scaled ruler: 15 cm is nearer than the lesson\u2019s 25 cm mark, 28 cm is past it.' },
              text: { vi: 'So số đo với **mốc 25 cm trong bài**, chỉ là mốc luyện đo.', en: 'Compare with **the lesson\u2019s 25 cm mark**, only a practice mark.' } },
            { svg: picBreak, alt: { vi: 'Quy tắc 20-20-20 (AAO 2025): cứ 20 phút đọc gần thì nghỉ 20 giây, nhìn xa 6 m.', en: '20-20-20 rule (AAO 2025): every 20 min near work, rest 20 sec looking 6 m away.' },
              text: { vi: 'Cứ **20 phút** nhìn gần, nghỉ **20 giây** nhìn xa **6 m** (AAO 2025).', en: 'Per AAO (2025), every **20 minutes** near, rest **20 seconds** looking **6 m** away.' } }
          ] },
          { type: 'check', question: { id: 's3ec-c1', type: 'mcq',
            prompt: { vi: 'Đo khoảng cách mắt–vở của 4 bạn (giả sử). Ai có mắt gần vở nhất?', en: 'Eye-to-book distances of 4 friends (assumed). Whose eyes are closest to the book?' },
            options: [
              { text: { vi: 'An: 14 cm', en: 'An: 14 cm' }, correct: true, feedback: { vi: 'Đúng! 14 cm là số đo nhỏ nhất nên mắt An gần vở nhất.', en: 'Right! 14 cm is the smallest distance, so An\u2019s eyes are closest.' } },
              { text: { vi: 'Bình: 19 cm', en: 'Binh: 19 cm' }, feedback: { vi: '19 cm lớn hơn 14 cm, nên mắt Bình xa vở hơn mắt An.', en: '19 cm is more than 14 cm, so Binh\u2019s eyes are farther than An\u2019s.' } },
              { text: { vi: 'Chi: 26 cm', en: 'Chi: 26 cm' }, feedback: { vi: '26 cm lớn hơn 14 cm; số càng lớn thì mắt càng xa vở.', en: '26 cm is more than 14 cm; a bigger number means farther from the book.' } },
              { text: { vi: 'Dũng: 29 cm', en: 'Dung: 29 cm' }, feedback: { vi: '29 cm là số lớn nhất, nên mắt Dũng xa vở nhất chứ không phải gần nhất.', en: '29 cm is the biggest, so Dung\u2019s eyes are the farthest, not the closest.' } }
            ],
            explain: { vi: '14 cm bé hơn 19 cm, 26 cm và 29 cm, nên mắt An gần vở nhất. Số đo này chỉ cho biết khoảng cách, chưa cho biết lưng An thẳng hay cong.', en: '14 cm is less than 19 cm, 26 cm and 29 cm, so An\u2019s eyes are closest. The number only tells distance; it does not show whether An\u2019s back is straight.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo tự kiểm:** Nhờ người lớn đo khoảng cách mắt – vở bằng thước cm. Tư thế thì xem riêng: lưng thẳng, chân chạm sàn.',
            en: '**Quick check:** Ask an adult to measure eye-to-book distance with a cm ruler. Check posture separately: back straight, feet on the floor.'
          } },
          { type: 'check', question: { id: 's3ec-c2', type: 'mcq',
            prompt: { vi: 'Đọc đủ 20 phút, đồng hồ báo nghỉ theo quy tắc 20-20-20. Cách nghỉ nào đúng?', en: 'After 20 minutes of reading, which 20-20-20 break is right?' },
            options: [
              { text: { vi: 'Chớp mắt thật nhanh 2 giây rồi cúi xuống đọc tiếp ngay', en: 'Blink quickly for 2 seconds and resume reading right away' }, feedback: { vi: 'Nghỉ chỉ 2 giây là quá ngắn, cơ mắt chưa kịp thả lỏng.', en: '2 seconds is too short for eye muscles to relax.' } },
              { text: { vi: 'Nhìn sang tờ lịch dán ngay sát mép bàn trong 20 giây', en: 'Stare at a calendar right beside the desk for 20 seconds' }, feedback: { vi: 'Tờ lịch ở sát mép bàn vẫn là nhìn gần, chưa đạt khoảng cách xa 6 m.', en: 'A desk-side calendar is still near work, not 6 m away.' } },
              { text: { vi: 'Nhìn ra ngọn cây ngoài sân xa khoảng 6 m trong 20 giây', en: 'Look out at trees about 6 m away for 20 seconds' }, correct: true, feedback: { vi: 'Chuẩn! Nhìn vật xa khoảng 6 m trong ít nhất 20 giây giúp cơ mắt thả lỏng đúng quy tắc 20-20-20.', en: 'Spot on! Looking about 6 m away for 20 seconds relaxes focusing muscles properly.' } },
              { text: { vi: 'Cố đọc thêm 20 phút nữa rồi mới dừng nhìn ra cửa sổ', en: 'Keep reading 20 more minutes before looking out the window' }, feedback: { vi: 'Bỏ qua lần nghỉ làm mắt phải điều tiết gần suốt 40 phút liên tục.', en: 'Skipping the break forces 40 straight minutes of near focus.' } }
            ],
            explain: { vi: 'Quy tắc 20-20-20 (AAO 2025) khuyên sau mỗi 20 phút nhìn gần hãy dừng 20 giây để nhìn vật ở xa khoảng 6 m.', en: 'The 20-20-20 rule (AAO 2025) advises looking 6 m away for 20 seconds after every 20 minutes of near work.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô giữ mắt khỏe: khoảng cách đo cm, nhịp nghỉ và ngoài trời, ánh sáng góc bàn, bàn ghế vừa tầm và theo dõi dấu hiệu mắt.', en: 'Four-box eye care map: cm distance, breaks and outdoor play, lighting, fitted desk and watching eye signs.' },
          caption: { vi: 'Những thói quen cốt lõi giúp bảo vệ đôi mắt khỏe khi học tập.', en: 'Core habits that protect healthy eyes while studying.' }
        },
        keyPoints: [
          { svg: kpDist, alt: { vi: 'Đo khoảng cách mắt tới sách bằng thước cm trước khi học.', en: 'Measure eye-to-book distance in cm before studying.' },
            text: { vi: 'Đo cự li mắt – sách bằng cm.', en: 'Measure eye-to-book cm distance.' } },
          { svg: kpBreak, alt: { vi: 'Căn giờ nghỉ mắt theo từng chặng và chơi ngoài trời đều đặn.', en: 'Time eye breaks by study blocks and play outdoors regularly.' },
            text: { vi: 'Căn giờ nghỉ mắt và chơi ngoài trời.', en: 'Time eye breaks and play outdoors.' } },
          { svg: kpLight, alt: { vi: 'Quan sát hướng sáng và sắp xếp góc bàn học phù hợp.', en: 'Notice lighting and arrange your study desk well.' },
            text: { vi: 'Sắp xếp ánh sáng góc bàn hợp lí.', en: 'Arrange desk lighting comfortably.' } },
          { svg: kpCare, alt: { vi: 'Để ý tư thế khi ngồi học và để ý dấu hiệu bất thường ở mắt.', en: 'Pay attention to how you sit and watch for unusual eye signs.' },
            text: { vi: 'Để ý tư thế, theo dõi mắt.', en: 'Mind your posture and watch eye signs.' } }
        ],
        links: [
          { lesson: 's3-nervous', note: { vi: 'Bài Cơ quan thần kinh ôn lại cách mắt gửi tín hiệu hình ảnh về não.', en: 'Nervous system reviews how eyes send visual signals to the brain.' } },
          { lesson: 's3-sleep-hours', note: { vi: 'Bài Ngủ mấy giờ cùng luyện kỹ năng xem đồng hồ và tính số phút trong ngày.', en: 'Sleep hours also practices reading clocks and counting minutes in a day.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3ec-p1', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi chọn bộ bàn ghế học ở nhà, tư thế ngồi nào đúng chuẩn giúp lưng, cổ và mắt đều thoải mái?', en: 'When setting up a home study desk, which posture and chair fit keeps your back, neck, and eyes comfortable?' },
            options: [
              { text: { vi: 'Ghế quá thấp khiến cổ phải ngẩng rướn lên mới tới mép bàn', en: 'Chair too low so your neck stretches up to reach the desk' }, feedback: { vi: 'Ghế quá thấp làm mỏi vai gáy và dễ khiến đầu chúi lệch sang một bên.', en: 'A too-low chair strains your neck and shoulders.' } },
              { text: { vi: 'Lưng thẳng, chân chạm sàn, khuỷu ngang bàn', en: 'Back straight, feet on floor, elbows at desk' }, correct: true, feedback: { vi: 'Đúng! Bàn ghế vừa tầm giúp giữ cột sống thẳng, chân vững và mắt giữ tư thế ổn định suốt buổi học.', en: 'Right! A fitted desk and chair keep your spine upright, feet steady, and eyes comfortable.' } },
              { text: { vi: 'Nằm sấp trên giường tì cằm lên gối để viết bài cho êm', en: 'Lie flat on a bed resting your chin on a pillow to write' }, feedback: { vi: 'Nằm sấp viết bài làm vẹo cột sống và mắt phải nhìn lệch rất nhanh mỏi.', en: 'Lying on a bed twists your spine and strains your eyes.' } },
              { text: { vi: 'Ngồi ghế thật cao để hai bàn chân đung đưa lơ lửng trên không', en: 'Sit on a tall chair with both feet dangling in midair' }, feedback: { vi: 'Chân không có điểm tựa khiến cơ thể dễ trượt gù lưng về phía trước.', en: 'Dangling feet give no support, causing you to slouch forward.' } }
            ],
            explain: { vi: 'Bàn ghế vừa tầm giúp con ngồi thẳng lưng, hai chân đặt phẳng xuống sàn và khuỷu tay ngang mặt bàn.', en: 'A fitted desk and chair let you sit with back straight, feet flat on the floor, and elbows level with the desktop.' } },

          { id: 's3ec-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nhiều bác sĩ mắt khuyên trẻ em chơi ngoài trời khoảng 2 giờ (120 phút) mỗi ngày để giảm nguy cơ cận thị. Hôm nay Lan chơi ngoài sân 45 phút buổi sáng và 50 phút buổi chiều (giả sử). Lan cần ra ngoài thêm bao nhiêu phút nữa mới đủ?', en: 'Many eye doctors advise children to play outdoors about 2 hours (120 minutes) a day to lower the risk of short-sightedness. Today Lan played outside 45 minutes in the morning and 50 minutes in the afternoon (assumed). How many more minutes does Lan need outdoors?' },
            answer: 25, tolerance: 0, unit: { vi: 'phút', en: 'min' },
            commonErrors: [
              { value: 95, feedback: { vi: '95 phút là số Lan đã chơi; còn phải so với 120 phút.', en: '95 minutes is what Lan already played; compare it with 120 minutes.' } },
              { value: 75, feedback: { vi: 'Con mới trừ buổi sáng. Hãy cộng cả hai buổi rồi mới so với 120.', en: 'You only subtracted the morning. Add both sessions, then compare with 120.' } }
            ],
            wrongFeedback: { vi: 'Cộng hai buổi Lan đã chơi, rồi xem còn thiếu bao nhiêu để đủ 120 phút.', en: 'Add the two sessions Lan played, then see how much is missing to reach 120 minutes.' },
            explain: { vi: '45 + 50 = 95 phút; 120 − 95 = 25 phút. Chơi ngoài trời đủ lâu giúp mắt nhìn xa và có ánh sáng tự nhiên, giúp phòng cận thị (khuyến cáo của nhiều hội nhãn khoa, ví dụ Hội Nhãn khoa Nhi Hoa Kỳ AAPOS).', en: '45 + 50 = 95 minutes; 120 − 95 = 25 minutes. Enough outdoor time lets eyes look far in daylight, which helps prevent short-sightedness (advice from many eye-care groups, e.g. AAPOS).' } },

          { id: 's3ec-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trời chiều đã xế bóng, phòng học tối dần nhưng Minh vẫn cố đọc nốt chương truyện mà không bật đèn. Minh nên làm gì?', en: 'Late afternoon grows dim, yet Minh keeps reading without turning on a light. What should he do?' },
            options: [
              { text: { vi: 'Cúi sát mặt xuống trang sách để tận dụng chút sáng', en: 'Lean very close to catch the faint light' }, feedback: { vi: 'Cúi sát trong phòng tối vừa thiếu sáng vừa làm cơ mắt căng mỏi hơn.', en: 'Leaning close in dim light strains eye muscles even more.' } },
              { text: { vi: 'Cứ đọc trong bóng mờ để tập cho mắt quen tối', en: 'Keep reading in dim light to train his eyes' }, feedback: { vi: 'Đọc nơi thiếu sáng bắt mắt điều tiết quá sức chứ không làm mắt khỏe hơn.', en: 'Dim reading overworks eyes rather than making them stronger.' } },
              { text: { vi: 'Bật đèn phòng đủ sáng dịu rồi mới đọc tiếp', en: 'Turn on gentle room lighting before reading on' }, correct: true, feedback: { vi: 'Chuẩn! Ánh sáng đủ và dịu giúp chữ rõ nét mà mắt không phải nheo gắng sức.', en: 'Spot on! Gentle, sufficient lighting keeps text clear without squinting.' } },
              { text: { vi: 'Bật đèn pin chiếu thẳng vào mắt cho tỉnh táo', en: 'Shine a flashlight straight into his eyes' }, feedback: { vi: 'Ánh sáng mạnh chiếu thẳng mắt gây chói lóa, rất hại mắt.', en: 'Bright light aimed at the eyes causes painful glare.' } }
            ],
            explain: { vi: 'Khi trời tối dần, cần bật đèn đủ sáng dịu trước khi đọc tiếp để mắt không phải điều tiết gắng sức.', en: 'Turn on gentle lighting as daylight fades so eyes do not strain in dim light.' } },

          { id: 's3ec-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đo thử thấy mắt Bình cách vở 18 cm (giả sử). Cần tăng khoảng cách mắt – vở thêm bao nhiêu cm để từ 18 cm lên mốc 25 cm trong bài?', en: 'Binh\u2019s eyes are 18 cm from his notebook (assumed). How many more cm does the eye-to-book distance need to go from 18 cm up to this lesson\u2019s 25 cm mark?' },
            answer: 7, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 43, feedback: { vi: 'Đề hỏi còn thiếu bao nhiêu nên phải trừ: 25 − 18, không cộng.', en: 'The question asks how much is missing, so subtract 25 − 18; do not add.' } },
              { value: 18, feedback: { vi: '18 cm là khoảng cách hiện có; hãy tìm phần còn thiếu tới 25 cm.', en: '18 cm is the current distance; find the part still missing to reach 25 cm.' } },
              { value: 8, feedback: { vi: 'Hãy trừ lại cẩn thận: 25 − 18 = 7 cm.', en: 'Check the subtraction carefully: 25 − 18 = 7 cm.' } }
            ],
            wrongFeedback: { vi: 'Lấy mốc 25 cm trong bài trừ khoảng cách hiện tại (18 cm).', en: 'Subtract the current distance (18 cm) from the lesson\u2019s 25 cm mark.' },
            explain: { vi: '25 − 18 = 7 (cm). Tăng thêm 7 cm thì khoảng cách mắt – vở của Bình lên đúng mốc 25 cm trong bài.', en: '25 − 18 = 7 cm. Adding 7 cm brings Binh\u2019s eye-to-book distance up to the lesson\u2019s 25 cm mark.' } },

          { id: 's3ec-p5', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: "Tắt hết đèn phòng khi xem máy tính bảng sẽ giúp màn hình rõ và đỡ hại mắt hơn." Nam sai ở điểm nào?', en: 'Nam says: "Turning off all room lights while watching a tablet makes the screen clearer and gentler on eyes." What is his mistake?' },
            options: [
              { text: { vi: 'Phòng tối khiến màn hình chói gắt, nhanh mỏi mắt', en: 'A dark room makes screen glare harsh and tires eyes' }, correct: true, feedback: { vi: 'Đúng! Chênh sáng quá lớn giữa màn hình và phòng tối làm mắt chói và mau mệt.', en: 'Right! High contrast between a bright screen and dark room causes harsh glare.' } },
              { text: { vi: 'Tắt đèn phòng làm máy tính bảng nhanh hết pin', en: 'A dark room drains the tablet battery much faster' }, feedback: { vi: 'Ánh sáng phòng không làm pin máy tính bảng tụt nhanh hơn.', en: 'Room lighting does not drain a tablet battery faster.' } },
              { text: { vi: 'Tắt đèn phòng khiến chữ trên màn hình nhỏ đi', en: 'A dark room shrinks the letters on the screen' }, feedback: { vi: 'Cỡ chữ trên màn hình không đổi khi tắt đèn.', en: 'Text size on screen does not change when lights are off.' } },
              { text: { vi: 'Phòng tối khiến loa máy tính bảng nghe nhỏ hơn', en: 'A dark room makes tablet speakers sound quieter' }, feedback: { vi: 'Âm lượng loa không phụ thuộc vào đèn phòng.', en: 'Speaker volume does not depend on room light.' } }
            ],
            explain: { vi: 'Khi xem màn hình vẫn cần bật đèn phòng đủ sáng dịu để mắt không bị chói gắt.', en: 'Keep gentle room lighting on when viewing screens to avoid harsh glare.' } },

          { id: 's3ec-p6', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Mắt nhận hình ảnh và truyền tín hiệu về não để xử lí (liên hệ bài Cơ quan thần kinh).', en: 'Eyes sense images and send signals to the brain to process (linking Nervous system).' }
            },
            prompt: { vi: 'Nối bài Cơ quan thần kinh: mắt gửi tín hiệu hình ảnh về não. Khi đang học mà thấy chữ bị nhòe, mắt cay rát và chảy nước mắt, Hoa nên xử lí thế nào?', en: 'Linking Nervous system: eyes send visual signals to the brain. If text turns blurry and Hoa’s eyes sting and water while studying, what should she do?' },
            options: [
              { text: { vi: 'Dụi mắt thật mạnh bằng hai tay rồi cố đọc cho hết trang', en: 'Rub both eyes hard with her hands and force reading on' }, feedback: { vi: 'Dụi mắt mạnh dễ làm trầy giác mạc hoặc đưa vi khuẩn từ tay vào mắt.', en: 'Rubbing hard can scratch the cornea or transfer germs to the eyes.' } },
              { text: { vi: 'Dừng đọc ngay cho mắt nghỉ và báo người lớn kiểm tra', en: 'Stop reading to rest eyes and tell an adult to check' }, correct: true, feedback: { vi: 'Chuẩn! Nhòe chữ, cay rát và chảy nước mắt là dấu hiệu mắt đang quá tải, cần dừng ngay và báo người lớn.', en: 'Spot on! Blurry text, stinging, and watering warn of eye strain—stop right away and tell an adult.' } },
              { text: { vi: 'Nheo chặt mắt lại và đọc nhanh hơn để sớm xong bài', en: 'Squint tightly and read faster to finish homework sooner' }, feedback: { vi: 'Cố nheo mắt đọc tiếp càng khiến mắt nhức mỏi và có thể gây đau đầu.', en: 'Squinting and pushing on worsens eye pain and headaches.' } },
              { text: { vi: 'Cứ kệ vì mắt cay rát chứng tỏ thị lực đang khỏe lên', en: 'Ignore it because stinging eyes mean vision is getting stronger' }, feedback: { vi: 'Cay rát và nhòe chữ là tín hiệu cảnh báo mỏi mắt, không phải mắt khỏe lên.', en: 'Stinging and blurriness are warning signs of strain, not stronger sight.' } }
            ],
            explain: { vi: 'Chữ nhòe, cay rát, chảy nước mắt là dấu hiệu mắt mỏi quá sức; cần dừng nhìn gần ngay để mắt nghỉ và báo người lớn kiểm tra.', en: 'Blurry text, stinging, and watering signal eye strain; stop near work immediately to rest and tell an adult.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Dựa vào ba tình huống thực tế (giả sử) ở trên để đưa ra quyết định bảo vệ mắt đúng nhất.',
          en: 'Use the three assumed real-world situations above to make the best eye-care decisions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Ba tình huống: Minh đọc liền 80 phút, Hà ngồi học bàn ăn quá cao, Tùng ngồi giữa lớp hay nheo mắt.', en: 'Three cases: Minh reads 80 min nonstop, Ha uses a tall dining table, Tung squints from mid-class.' }
        },
        questions: [
          { id: 's3ec-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Buổi chiều Minh đọc truyện liền một mạch 80 phút mà không dừng nghỉ theo quy tắc 20-20-20 (không tính lúc gấp sách cuối buổi). Minh đã bỏ qua bao nhiêu lần nghỉ mắt giữa chừng để biết cần dừng ra ngoài nhìn xa ngay?', en: 'Minh reads nonstop for 80 minutes without taking 20-20-20 breaks (excluding closing the book at the end). How many mid-session eye breaks did he skip, showing he must step out and look far now?' },
            answer: 3, tolerance: 0, unit: { vi: 'lần', en: 'breaks' },
            commonErrors: [
              { value: 4, feedback: { vi: 'Lúc phút 80 Minh đã gấp sách xong; giữa chừng có 3 mốc nghỉ ở phút 20, 40 và 60.', en: 'At minute 80 Minh closes the book; mid-session breaks were at 20, 40, and 60 minutes (3 breaks).' } },
              { value: 2, feedback: { vi: 'Trong 80 phút có các mốc 20, 40 và 60 phút ở giữa buổi đọc — tổng là 3 lần nghỉ bị bỏ qua.', en: 'Inside 80 minutes, breaks fall at 20, 40, and 60 minutes—3 skipped breaks.' } }
            ],
            wrongFeedback: { vi: 'Đếm các mốc cách nhau 20 phút nằm giữa 0 và 80 phút: 20, 40, 60.', en: 'Count the 20-minute marks strictly between 0 and 80 minutes: 20, 40, 60.' },
            explain: { vi: 'Trong 80 phút đọc liền, Minh đã bỏ qua 3 lần nghỉ ở phút 20, 40 và 60 nên cần gấp sách ra ngoài nhìn xa cho mắt nghỉ ngay.', en: 'During 80 nonstop minutes, Minh skipped 3 breaks (at 20, 40, and 60 min) and needs an immediate outdoor far-vision break.' } },

          { id: 's3ec-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hà ngồi học trên bộ bàn ăn quá cao của người lớn nên hai vai phải nhô lên và bàn chân lơ lửng không chạm sàn. Cách chỉnh nào đúng nhất?', en: 'Ha studies at a tall adult dining table so her shoulders shrug up and her feet dangle off the floor. Which fix is best?' },
            options: [
              { text: { vi: 'Kê thêm chồng sách dày lên mặt bàn cho vở cao hơn nữa', en: 'Stack thick books on the table to raise the notebook higher' }, feedback: { vi: 'Bàn đã quá cao rồi, kê thêm sách càng làm vai cổ mỏi hơn.', en: 'The table is already too tall; raising it makes shoulders and neck worse.' } },
              { text: { vi: 'Đổi sang bàn ghế vừa tầm hoặc kê ghế nâng có bục đặt chân', en: 'Switch to a fitted desk or use a raised seat with footrest' }, correct: true, feedback: { vi: 'Đúng! Bàn ghế vừa tầm hoặc ghế nâng kèm bục kê chân giúp khuỷu tay ngang bàn, chân chạm vững và lưng thẳng.', en: 'Right! A fitted desk or raised seat with footrest levels elbows with the table and supports both feet.' } },
              { text: { vi: 'Ngồi xổm hẳn hai chân lên mặt ghế để người cao bằng bàn', en: 'Squat with both feet on the chair seat to reach the table' }, feedback: { vi: 'Ngồi xổm trên ghế rất chênh vênh, dễ ngã và làm gù lưng.', en: 'Squatting on a chair is unstable, unsafe, and hunches your back.' } },
              { text: { vi: 'Giữ nguyên bộ bàn ăn đó rồi rướn cổ thật cao mỗi khi viết', en: 'Keep the tall table and crane her neck upward to write' }, feedback: { vi: 'Rướn cổ và nhô vai lâu gây đau mỏi cổ gáy và sai tư thế học.', en: 'Craning your neck and shrugging shoulders causes strain and poor posture.' } }
            ],
            explain: { vi: 'Cần dùng bàn ghế đúng cỡ học sinh tiểu học, hoặc kê ghế nâng kèm bục đặt chân vững để lưng thẳng và khuỷu tay ngang mặt bàn.', en: 'Use a student-sized desk and chair, or a raised seat with a solid footrest so your back stays straight and elbows match desk height.' } },

          { id: 's3ec-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mấy tuần nay Tùng ngồi bàn giữa lớp nhưng hay phải nheo mắt mới nhìn rõ bảng và thỉnh thoảng nhức đầu. Quyết định nào đúng nhất cho Tùng?', en: 'For weeks Tung sits mid-class yet often squints to read the board and gets headaches. What is the best decision for Tung?' },
            options: [
              { text: { vi: 'Mượn kính cận của bạn cùng bàn đeo thử trong giờ học', en: 'Borrow a classmate’s glasses to try on during class' }, feedback: { vi: 'Mỗi người có độ mắt khác nhau; đeo kính của người khác gây chóng mặt và hại mắt.', en: 'Every eye prescription differs; wearing someone else’s glasses harms your eyes.' } },
              { text: { vi: 'Im lặng cố nheo mắt nhìn bảng để không làm bố mẹ lo lắng', en: 'Stay quiet and keep squinting so parents will not worry' }, feedback: { vi: 'Giấu dấu hiệu khiến mắt phải gồng căng mỗi ngày và dễ nặng thêm.', en: 'Hiding symptoms forces daily eye strain and delays proper care.' } },
              { text: { vi: 'Báo ngay bố mẹ hoặc thầy cô để đưa đi khám mắt sớm', en: 'Tell parents or a teacher right away for an early eye exam' }, correct: true, feedback: { vi: 'Chuẩn! Hay nheo mắt nhìn bảng và nhức đầu là dấu hiệu cần bác sĩ chuyên khoa mắt kiểm tra sớm.', en: 'Spot on! Frequent squinting at the board and headaches need a prompt professional eye check.' } },
              { text: { vi: 'Tự ra hiệu thuốc mua lọ thuốc nhỏ mắt bất kì về dùng', en: 'Buy any random eye drops to use without checking first' }, feedback: { vi: 'Không tự ý nhỏ thuốc khi chưa có chỉ định của bác sĩ và người lớn.', en: 'Never use eye drops without an adult and doctor’s guidance.' } }
            ],
            explain: { vi: 'Khi thường xuyên phải nheo mắt nhìn bảng hoặc nhức đầu, học sinh cần báo ngay bố mẹ hoặc thầy cô để đi khám mắt sớm tại cơ sở y tế.', en: 'Frequent squinting at the board or headaches should be reported promptly to parents or teachers for an eye exam.' } }
        ],
        mission: {
          vi: 'Tối nay con hãy nhờ người lớn dùng thước cm đo khoảng cách mắt–vở của con rồi so với mốc 25 cm trong bài, kiểm tra xem bàn chân ngồi học đã chạm sàn vững chưa và tập nghỉ 20 giây sau mỗi 20 phút học nhé.',
          en: 'Tonight ask an adult to measure your eye-to-book distance with a cm ruler and compare it with the lesson\u2019s 25 cm mark, see if your feet rest flat at your desk, and practise a 20-second far break every 20 minutes.'
        }
      },

      review: {
        cards: [
          { id: 's3ec-r1', front: { vi: 'Mắt cách vở 20 cm. Còn thiếu bao nhiêu cm để lên mốc 25 cm trong bài?', en: 'Eyes are 20 cm from the book. How many cm are missing to reach the lesson\u2019s 25 cm mark?' },
            back: { vi: '25 − 20 = 5 cm. Mốc 25 cm là mốc luyện đo của bài, không phải ranh giới an toàn chung.', en: '25 − 20 = 5 cm. The 25 cm mark is this lesson\u2019s practice mark, not a universal safe line.' } },
          { id: 's3ec-r2', front: { vi: 'Quy tắc 20-20-20 (AAO 2025) nhắc ta làm gì?', en: 'What does the 20-20-20 rule (AAO 2025) recommend?' },
            back: { vi: 'Cứ 20 phút nhìn gần thì nghỉ 20 giây, nhìn vật ở xa khoảng 6 m.', en: 'Every 20 minutes near, rest 20 seconds looking about 6 m away.' } },
          { id: 's3ec-r3', front: { vi: 'Người viết tay phải nên đặt đèn bàn phía nào và có nên tắt đèn phòng khi xem màn hình không?', en: 'Where should a right-handed writer place a desk lamp, and should room lights be off with screens?' },
            back: { vi: 'Đặt đèn bên trái để tránh tay che bóng; luôn bật đèn phòng sáng dịu khi xem màn hình.', en: 'Place the lamp on the left to avoid hand shadows; keep gentle room light on with screens.' } },
          { id: 's3ec-r4', front: { vi: 'Tư thế ngồi học với bàn ghế vừa tầm đúng chuẩn trông như thế nào?', en: 'What does proper sitting posture with a fitted desk and chair look like?' },
            back: { vi: 'Lưng thẳng, hai bàn chân đặt phẳng vững xuống sàn (hoặc bục kê chân) và khuỷu tay ngang mặt bàn.', en: 'Back straight, both feet flat on the floor (or footrest), and elbows level with the desktop.' } },
          { id: 's3ec-r5', front: { vi: 'Khi thấy nhòe chữ, cay rát mắt hoặc hay phải nheo mắt nhìn bảng, học sinh cần làm gì?', en: 'What should a student do when text blurs, eyes sting, or squinting at the board becomes frequent?' },
            back: { vi: 'Dừng nhìn gần ngay để mắt nghỉ, không dụi mắt mạnh và báo bố mẹ hoặc thầy cô để đi khám mắt sớm.', en: 'Stop near work to rest, avoid rubbing eyes, and tell parents or teachers for an early eye exam.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

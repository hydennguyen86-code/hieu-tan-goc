/* b7-light-bend - Cây nghiêng về cửa sổ bao nhiêu độ? (Liên môn KHTN 7 Cảm ứng ở thực vật x Toán 7 Góc).
 * Original text, problems and figures; aligned with KHTN 7 KNTT (Bài 33-35 Cảm ứng) & Toán 7 KNTT (Góc ở vị trí đặc biệt).
 * All stem tilt angles across days are assumed illustrative data (số liệu giả sử), unified as Day 0: 0°, Day 2: 12°, Day 4: 24°, Day 6: 35°.
 * Assumptions stated to learners: the ground is horizontal (nền nằm ngang) and the plant always leans to the same side (toward the light).
 * Grade-7 wording: "hai góc có tổng 90°" is used for complementary angles.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Day 6 plant tilted exact 35 deg from vertical (sin35=0.5736, cos35=0.8192, len=115 -> dx=66.0, dy=94.2) -> 55 deg with ground */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="226" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 38, 'Chậu đậu ngày 6 cạnh cửa sổ (giả sử)', 'Day 6 bean by window (assumed)', 18, GREEN) +
    '<rect x="308" y="86" width="66" height="90" rx="8" fill="' + FILL.yellow + '" stroke="#f59e0b" stroke-width="2"/>' +
    B(341, 126, 'Sáng', 'Light', 18, ORANGE) +
    seg(60, 206, 330, 206, '#475569', 3) +
    T(26, 176, 'Nền nằm ngang', 'Level ground', { size: 18, weight: 700, fill: '#475569', anchor: 'start' }) +
    '<line x1="170" y1="206" x2="170" y2="88" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,5"/>' +
    seg(170, 206, 236.0, 111.8, GREEN, 6) +
    F(200, 128, '35°', BLUE, 20) +
    F(252, 194, '55°', ORANGE, 20), 252);

  /* Why figure 1: Positive phototropism + how to align protractor by day */
  var picPhototropism = card(
    '<rect x="12" y="12" width="376" height="110" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Tính hướng sáng dương của ngọn', 'Positive phototropism in shoots', 18, GREEN) +
    B(200, 90, 'Phía tối giãn dài → cong về sáng', 'Dark side grows longer → bends', 18, INK) +
    '<rect x="12" y="134" width="376" height="110" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 162, 'Cách đo góc nghiêng theo ngày:', 'How to measure daily tilt:', 18, ORANGE) +
    B(200, 212, 'Đặt tâm ở gốc, vạch 0° thẳng đứng', 'Center at base, 0° on vertical', 18, INK), 258);

  /* Why figure 2: Complementary (90 deg) and supplementary (180 deg) example: 20 + 70 = 90, 70 + 110 = 180 */
  var picAngles = card(
    '<rect x="12" y="12" width="376" height="106" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Hai góc có tổng 90° (phụ nhau)', 'Two angles summing to 90°', 18, BLUE) +
    F(200, 98, '20° + 70° = 90°', INK, 20) +
    '<rect x="12" y="130" width="376" height="114" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 158, 'Hai góc kề bù (tổng 180°)', 'Supplementary angles (sum 180°)', 18, PURPLE) +
    F(200, 218, '70° + 110° = 180°', INK, 20), 258);

  /* Connect figure: Plant by desk lamp on left, tilted exact 34 deg from vertical (sin34=0.5592, cos34=0.8290, len=105 -> dx=58.7, dy=87.0) */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="206" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Đèn bàn bên trái · Ngày 5 (giả sử)', 'Lamp on left · Day 5 (assumed)', 18, BLUE) +
    '<rect x="26" y="88" width="66" height="78" rx="8" fill="' + FILL.yellow + '" stroke="#f59e0b" stroke-width="2"/>' +
    B(59, 122, 'Đèn', 'Lamp', 18, ORANGE) +
    seg(108, 194, 360, 194, '#475569', 3) +
    T(376, 162, 'Nền nằm ngang', 'Level ground', { size: 18, weight: 700, fill: '#475569', anchor: 'end' }) +
    '<line x1="234" y1="194" x2="234" y2="92" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,5"/>' +
    seg(234, 194, 175.3, 107.0, GREEN, 6) +
    F(212, 120, '34°', BLUE, 20) + F(152, 184, '?°', RED, 20), 230);

  /* Apply figure: Unified 6-day bean measurement table (assumed): Day 0: 0, Day 2: 12, Day 4: 24, Day 6: 35 */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="236" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Góc nghiêng đậu non (giả sử)', 'Bean tilt from vertical (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 154, 388, 154, '#cbd5e1', 1.5) +
    seg(200, 70, 200, 248, '#cbd5e1', 1.8) +
    B(106, 98, 'Ngày 0: 0°', 'Day 0: 0°', 18, INK) +
    B(106, 182, 'Ngày 2: 12°', 'Day 2: 12°', 18, BLUE) +
    B(294, 98, 'Ngày 4: 24°', 'Day 4: 24°', 18, ORANGE) +
    B(294, 182, 'Ngày 6: 35°', 'Day 6: 35°', 18, GREEN), 262);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'HƯỚNG SÁNG & ĐO GÓC NGHIÊNG', 'PHOTOTROPISM & TILT ANGLES', { size: 19, weight: 800, fill: '#14532d' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Hướng sáng dương', 'Phototropism', 18, GREEN) +
      B(122, 196, 'Ngọn cong về sáng', 'Shoot bends to sun', 18, INK) +
      B(122, 252, 'Góc tăng theo ngày', 'Angle grows daily', 18, GREEN);
    s += cell(245, 100, BLUE) + B(357, 140, 'Hai góc tổng 90°', 'Two angles, sum 90°', 18, BLUE) +
      B(357, 196, 'Đứng ⊥ nền ngang', 'Vertical ⊥ level', 18, INK) +
      B(357, 252, '(gọi là phụ nhau)', '(complementary)', 18, BLUE);
    s += cell(10, 322, PURPLE) + B(122, 362, 'Hai góc kề bù', 'Supplementary', 18, PURPLE) +
      B(122, 418, 'Hai phía mặt đất', 'Both ground sides', 18, INK) +
      B(122, 474, 'Tổng bằng 180°', 'Sum equals 180°', 18, PURPLE);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Đo góc theo ngày', 'Daily tracking', 18, ORANGE) +
      B(357, 418, 'Đặt 0° thẳng đứng', 'Align 0° vertical', 18, GREEN) +
      B(357, 474, 'So độ tăng từng đợt', 'Compare angle gains', 18, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Tổng là 90°, KHÔNG phải 180°!', 'The sum is 90°, NOT 180°!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpPhoto = card(B(200, 64, 'Ngọn cây hướng sáng dương', 'Shoots show positive phototropism', 18, GREEN) +
    B(200, 134, 'Phía tối giãn dài đẩy thân cong', 'Shaded cells elongate and bend', 18, INK), 210);
  var kpComp = card(B(200, 64, 'Góc thẳng đứng + mặt đất = 90°', 'Vertical + ground angle = 90°', 18, BLUE) +
    B(200, 134, 'Không nhất thiết bằng nhau', 'Not necessarily equal', 18, INK), 210);
  var kpSupp = card(B(200, 64, 'Hai góc hai phía mặt đất = 180°', 'Both ground-side angles = 180°', 18, PURPLE) +
    B(200, 134, 'Đó là hai góc kề bù trên mặt đất', 'They form a supplementary pair', 18, INK), 210);
  var kpTurn = card(B(200, 64, 'Đặt tâm ở gốc, 0° thẳng đứng', 'Center at base, 0° on vertical', 18, ORANGE) +
    B(200, 134, 'Đo góc theo ngày thấy độ tăng', 'Daily angle logs track growth', 18, INK), 210);

  KL.registerLesson({
    id: 'b7-light-bend',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Đặt chậu cây cạnh cửa sổ trên nền nằm ngang: đo góc nghiêng thân cây theo ngày và tính góc với mặt đất (hai góc có tổng 90°, hai góc kề bù) thế nào?',
      en: 'Place a potted plant by a window on level ground: how do you track its tilt by day and work out its angles with the ground (two angles summing to 90°, and a supplementary pair)?'
    },

    terms: [
      { vi: 'tính hướng sáng dương', en: 'positive phototropism', note: { vi: 'phản ứng sinh trưởng làm ngọn cây uốn cong về phía nguồn ánh sáng', en: 'growth response bending a plant shoot toward a light source' } },
      { vi: 'hai góc phụ nhau', en: 'complementary angles', note: { vi: 'hai góc có tổng số đo bằng 90°, như góc với phương thẳng đứng và góc với mặt đất nằm ngang', en: 'two angles whose sum is 90°, such as the tilt from vertical and the angle with level ground' } },
      { vi: 'hai góc kề bù', en: 'supplementary adjacent angles', note: { vi: 'hai góc chung cạnh và hai cạnh ngoài thẳng hàng, có tổng số đo bằng 180°', en: 'two adjacent angles along a straight line summing to 180°' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Thí nghiệm KHTN 7 chứng minh tính hướng sáng', en: 'Grade 7 phototropism experiment in plants' },
        url: 'https://www.youtube.com/watch?v=HAPj18PPY3s' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 35: Thực hành cảm ứng ở thực vật', en: 'Grade 7 Science: Plant response lab' },
        url: 'https://www.youtube.com/watch?v=DmEgji4sOT8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 34: Ứng dụng tính hướng sáng ở cây', en: 'Grade 7 Science: Applying plant phototropism' },
        url: 'https://www.youtube.com/watch?v=y1YGGyKNETI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm cây hướng về ánh sáng (tiếng Anh)', en: 'Phototropism plant bending toward light time lapse' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('phototropism plant bending toward light time lapse') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hai góc phụ nhau và kề bù lớp 7 (tiếng Anh)', en: 'Complementary and supplementary angles grade 7 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('complementary and supplementary angles grade 7 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Đặt chậu cây đậu trên nền nằm ngang, cạnh cửa sổ kín gió (giả sử). Sau 6 ngày thân cây nghiêng về phía cửa sổ 35° so với phương thẳng đứng và tạo góc 55° với mặt đất. Bình nhận xét: "Góc với phương thẳng đứng và góc với mặt đất lúc nào cũng bằng nhau!"',
          en: 'A potted bean sits on level ground by a closed window (assumed). After 6 days it leans toward the window, 35° from vertical, making 55° with the ground. Binh says: "The angle with vertical and the angle with the ground are always equal!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chậu đậu ngày 6 trên nền nằm ngang, cạnh cửa sổ bên phải (giả sử): nghiêng về phía cửa sổ 35° so với phương thẳng đứng, tạo góc 55° với mặt đất.', en: 'Day 6 potted bean on level ground by a right-hand window (assumed): leans toward the window 35° from vertical, 55° with the ground.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bình đúng hay sai?', en: 'Is Binh’s claim right or wrong?' },
        options: [
          { text: { vi: 'Đúng, vì thân cây thẳng nên chia đều mọi góc quanh gốc', en: 'Right, a straight stem always splits angles equally' } },
          { text: { vi: 'Sai, hai góc này có tổng 90°, chỉ bằng nhau ở 45°', en: 'Wrong, the two angles sum to 90°, equal only at 45°' } },
          { text: { vi: 'Sai, hai góc này kề bù nên tổng luôn bằng 180°', en: 'Wrong, they are supplementary and always sum to 180°' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Sai!** Mặt đất nằm ngang nên phương thẳng đứng vuông góc với nó (**90°**). Vì vậy đây là hai góc có tổng 90° (hai góc phụ nhau): 35° + 55° = 90°. Chúng chỉ bằng nhau khi cây nghiêng đúng 45°.',
          en: '**Wrong!** The ground is level, so the vertical is perpendicular to it (**90°**). The two angles therefore sum to 90° (complementary): 35° + 55° = 90°, equal only at 45°.'
        }
      },

      explore: {
        intro: {
          vi: 'Đổi vị trí cửa sổ và chọn số ngày (số liệu giả sử) để quan sát ngọn cây nghiêng trên thước đo góc rồi giải hai nhiệm vụ.',
          en: 'Switch window sides and days (assumed data) to watch the shoot bend across the protractor, then solve both tasks.'
        },
        widget: 'b7-light-bend/phototropism-angle',
        tasks: [
          { id: 'try-side', auto: true, text: { vi: 'Đổi cửa sổ sang bên trái để thấy cây đổi chiều nghiêng.', en: 'Move the window to the left to reverse the bend.' } },
          { id: 'try-days', auto: true, text: { vi: 'Chọn ngày thứ 6 để quan sát độ nghiêng tăng dần.', en: 'Select Day 6 to see the tilt grow over time.' } },
          { id: 'check-comp', auto: true, text: { vi: 'Tính góc giữa thân cây và mặt đất ở ngày thứ 4 (góc này và góc 24° có tổng 90°).', en: 'Find the ground angle on Day 4 (it and the 24° tilt sum to 90°).' } },
          { id: 'check-supp', auto: true, text: { vi: 'Tính góc kề bù phía đối diện trên mặt đất ở ngày thứ 6 (kề bù với 55°).', en: 'Find the opposite ground angle on Day 6 (supplement of 55°).' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Cảm ứng hướng sáng làm thân cây cong về cửa sổ, còn hình học góc giúp ta đo chính xác độ nghiêng và tính các góc liên quan theo từng ngày.',
            en: 'Phototropism bends shoots toward a window, while angle geometry lets us measure the tilt and compute related angles day by day.'
          } },
          { type: 'chain', title: { vi: 'Đo độ nghiêng hướng sáng và quan hệ góc 90°, 180°', en: 'Measuring phototropism tilt and 90° / 180° angle pairs' }, items: [
            { svg: picPhototropism, alt: { vi: 'Tính hướng sáng dương đẩy ngọn cong về sáng; đo góc nghiêng bằng cách đặt tâm thước ở gốc và vạch 0° theo phương thẳng đứng.', en: 'Positive phototropism bends shoots toward light; measure tilt with protractor centered at base and 0° on vertical.' },
              text: { vi: 'Đặt tâm thước ở gốc, **0° theo phương thẳng đứng** để đo góc nghiêng.', en: 'Place protractor center at the base with **0° on vertical** to read tilt.' } },
            { svg: picAngles, alt: { vi: 'Hai góc có tổng 90° (phụ nhau) (ví dụ 20° + 70° = 90°); hai góc kề bù cộng bằng 180° (ví dụ 70° + 110° = 180°).', en: 'Complementary angles sum to 90° (e.g. 20° + 70° = 90°); supplementary angles sum to 180° (e.g. 70° + 110° = 180°).' },
              text: { vi: 'Nền nằm ngang: góc nghiêng và góc với mặt đất có **tổng 90°**; hai góc hai phía mặt đất **kề bù (tổng 180°)**.', en: 'Level ground: the tilt and the ground angle **sum to 90°**; the two angles on either side along the ground are **supplementary (sum 180°)**.' } }
          ] },
          { type: 'check', question: { id: 'b7lb-c1', type: 'mcq',
            prompt: { vi: 'Khi đặt thước đo góc ở gốc cây để đo trực tiếp góc nghiêng so với phương thẳng đứng, vạch 0° cần trùng với đường nào?', en: 'When placing a protractor at the stem base to read tilt from vertical directly, which line should 0° align with?' },
            options: [
              { text: { vi: 'Phương thẳng đứng đi qua gốc cây', en: 'The vertical line through the base' }, correct: true, feedback: { vi: 'Chính xác! Căn vạch 0° dọc phương thẳng đứng giúp đọc ngay góc nghiêng của thân cây.', en: 'Exact! Aligning 0° along the vertical lets you read the tilt angle directly.' } },
              { text: { vi: 'Mặt đất nằm ngang phía cửa sổ', en: 'The horizontal ground toward window' }, feedback: { vi: 'Căn 0° theo mặt đất sẽ đo góc với mặt đất (góc còn lại để tổng là 90°), không phải góc với phương thẳng đứng.', en: 'Aligning 0° on the ground reads the ground angle (the one that makes the sum 90°), not the vertical tilt.' } },
              { text: { vi: 'Cạnh khung cửa sổ ở phía xa', en: 'The distant edge of the window frame' }, feedback: { vi: 'Góc nghiêng của thân cây phải lấy mốc ngay tại gốc cây, không căn theo cửa sổ ở xa.', en: 'Tilt must be referenced at the stem base, not a distant window frame.' } },
              { text: { vi: 'Bất kì hướng nào cũng ra cùng số đo', en: 'Any direction gives the same angle' }, feedback: { vi: 'Đổi đường mốc 0° sẽ đổi số đo góc đọc được trên thước.', en: 'Changing the 0° reference line changes the measured angle.' } }
            ],
            explain: { vi: 'Đặt tâm thước tại gốc cây và căn vạch 0° theo phương thẳng đứng để đọc trực tiếp góc nghiêng.', en: 'Center the protractor at the base and align 0° with the vertical line to read the tilt directly.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo tránh nhầm 90° và 180°:** Nền nằm ngang nên góc nghiêng và góc với mặt đất có tổng **90°**; hai phía trên cùng mặt đất có tổng **180°** (kề bù). Các bài dưới coi cây nghiêng về cùng một phía.',
            en: '**Avoid mixing 90° and 180°:** The ground is level, so the tilt and the ground angle sum to **90°**; the two sides along the same ground sum to **180°** (supplementary). The questions below assume the plant leans to one same side.'
          } },
          { type: 'check', question: { id: 'b7lb-c2', type: 'mcq',
            prompt: { vi: 'Chậu cây đặt trên nền nằm ngang; thân cây nghiêng 28° so với phương thẳng đứng (giả sử). Góc giữa thân cây và mặt đất phía nghiêng bằng bao nhiêu?', en: 'A pot stands on level ground; the stem tilts 28° from vertical (assumed). What is the angle between the stem and the ground on the tilted side?' },
            options: [
              { text: { vi: '62°', en: '62°' }, correct: true, feedback: { vi: 'Đúng! Hai góc này có tổng 90° nên 90° − 28° = 62°.', en: 'Right! The two angles sum to 90°, so 90° − 28° = 62°.' } },
              { text: { vi: '28°', en: '28°' }, feedback: { vi: '28° là góc với phương thẳng đứng; hai góc chỉ bằng nhau khi đúng 45°.', en: '28° is the vertical tilt; the two angles are equal only at 45°.' } },
              { text: { vi: '152°', en: '152°' }, feedback: { vi: '180° − 28° = 152° là lấy nhầm góc bẹt thay vì góc vuông 90°.', en: '180° − 28° = 152° mistakenly uses 180° instead of 90°.' } },
              { text: { vi: '72°', en: '72°' }, feedback: { vi: 'Kiểm lại phép trừ: 90° − 28° = 62° (không phải 72°).', en: 'Check subtraction: 90° − 28° = 62° (not 72°).' } }
            ],
            explain: { vi: '90° − 28° = 62°.', en: '90° − 28° = 62°.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: tính hướng sáng dương, hai góc có tổng 90° (phụ nhau), hai góc kề bù 180°, đo góc theo ngày.', en: 'Four-box map: positive phototropism, complementary 90°, supplementary 180°, daily angle tracking.' },
          caption: { vi: 'Tóm tắt cách đo độ nghiêng hướng sáng và các quan hệ góc liên quan.', en: 'Summary of measuring phototropism tilt and related angle pairs.' }
        },
        keyPoints: [
          { svg: kpPhoto, alt: { vi: 'Ngọn cây hướng sáng dương.', en: 'Shoots show positive phototropism.' },
            text: { vi: 'Ngọn cây hướng sáng dương nhờ tế bào phía tối giãn dài nhanh hơn.', en: 'Shoots bend toward light as shaded-side cells elongate faster.' } },
          { svg: kpComp, alt: { vi: 'Góc thẳng đứng + mặt đất = 90°, không nhất thiết bằng nhau.', en: 'Vertical + ground angle = 90°, not necessarily equal.' },
            text: { vi: 'Nền nằm ngang: góc nghiêng và góc với mặt đất có tổng 90°.', en: 'Level ground: the tilt and the ground angle sum to 90°.' } },
          { svg: kpSupp, alt: { vi: 'Hai góc hai phía mặt đất = 180°.', en: 'Both ground-side angles = 180°.' },
            text: { vi: 'Hai góc hai phía thân cây trên mặt đất kề bù nhau (tổng 180°).', en: 'The two ground-side angles on opposite sides are supplementary (180°).' } },
          { svg: kpTurn, alt: { vi: 'Đặt tâm ở gốc, 0° thẳng đứng để theo dõi góc theo ngày.', en: 'Center at base, 0° on vertical to track daily angles.' },
            text: { vi: 'Đo góc theo ngày từ mốc 0° thẳng đứng để so tốc độ nghiêng.', en: 'Measure daily angles from 0° vertical to track bending speed.' } }
        ],
        links: [
          { lesson: 'b7-responses', note: { vi: 'Bài Cảm ứng ở sinh vật giới thiệu đầy đủ hướng sáng, hướng nước, hướng tiếp xúc và tập tính.', en: 'Responses covers phototropism, hydrotropism, thigmotropism, and animal behaviour.' } },
          { lesson: 'm7-angles', note: { vi: 'Bài Góc ở vị trí đặc biệt luyện thêm hai góc kề bù, đối đỉnh và tia phân giác.', en: 'Special angles practises supplementary, vertical angles, and angle bisectors.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7lb-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Đèn bàn bên trái, ngày 5 (giả sử), nền nằm ngang: thân cây nghiêng 34° so với phương thẳng đứng về phía đèn.', en: 'Desk lamp on left, Day 5 (assumed), level ground: stem tilts 34° from vertical toward the lamp.' }
            },
            prompt: { vi: 'Nhìn hình nối bài Cảm ứng và Góc (giả sử). Thân cây nghiêng về phía nào và tạo với mặt đất phía đèn góc bao nhiêu độ?', en: 'Look at the linked diagram (assumed). Which way does the stem tilt, and what angle does it form with the ground on the lamp side?' },
            options: [
              { text: { vi: 'Về phía đèn và góc 56°', en: 'Toward lamp and 56°' }, correct: true, feedback: { vi: 'Chuẩn! Ngọn cây hướng sáng về phía đèn bên trái, và góc với mặt đất là 90° − 34° = 56°.', en: 'Spot on! The shoot bends toward the lamp on the left, with ground angle 90° − 34° = 56°.' } },
              { text: { vi: 'Về phía đèn và góc 146°', en: 'Toward lamp and 146°' }, feedback: { vi: 'Hướng về đèn đúng, nhưng 180° − 34° = 146° là trừ nhầm từ 180° thay vì 90°.', en: 'Toward the lamp is right, but 180° − 34° = 146° mistakenly subtracts from 180°.' } },
              { text: { vi: 'Tránh xa đèn và góc 56°', en: 'Away from lamp and 56°' }, feedback: { vi: 'Góc 56° đúng, nhưng ngọn cây có tính hướng sáng dương nên nghiêng về phía đèn.', en: '56° is right, but shoots show positive phototropism toward the lamp.' } },
              { text: { vi: 'Về phía đèn và góc 34°', en: 'Toward lamp and 34°' }, feedback: { vi: '34° là góc với phương thẳng đứng; góc với mặt đất là 90° − 34° = 56°.', en: '34° is from vertical; the ground angle is 90° − 34° = 56°.' } }
            ],
            explain: { vi: 'Ngọn cây hướng về nguồn sáng bên trái. Nền nằm ngang nên góc với mặt đất và góc nghiêng 34° có tổng 90°: 90° − 34° = 56°.', en: 'The shoot bends left toward the lamp. The ground is level, so the ground angle and the 34° tilt sum to 90°: 90° − 34° = 56°.' } },

          { id: 'b7lb-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo số liệu chậu đậu (giả sử), chậu đặt trên nền nằm ngang và thân cây luôn nghiêng về cùng một phía (phía cửa sổ): ngày thứ 2 nghiêng 12° so với phương thẳng đứng, ngày thứ 6 nghiêng 35°. Trong 4 ngày đó, góc nghiêng tăng thêm bao nhiêu độ?', en: 'Using the assumed bean data, the pot is on level ground and the stem always leans to the same side (toward the window): on Day 2 it tilts 12° from vertical, on Day 6 it tilts 35°. By how many degrees did the tilt increase?' },
            answer: 23, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 47, feedback: { vi: 'Tìm tăng thêm bao nhiêu thì lấy 35 − 12 = 23°, không cộng.', en: 'Subtract 35 − 12 = 23° to find the increase, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy góc ngày thứ 6 (35°) trừ góc ngày thứ 2 (12°).', en: 'Subtract Day 2 tilt (12°) from Day 6 tilt (35°).' },
            explain: { vi: '35° − 12° = 23°.', en: '35° − 12° = 23°.' } },

          { id: 'b7lb-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Chậu cây trên nền nằm ngang, thân cây nghiêng 26° so với phương thẳng đứng. Khoa tính góc với mặt đất phía nghiêng là 180° − 26° = 154°. Khoa sai ở đâu?', en: 'A pot is on level ground and the stem tilts 26° from vertical. Khoa computes the tilted-side ground angle as 180° − 26° = 154°. What is Khoa’s mistake?' },
            options: [
              { text: { vi: 'Dùng nhầm tổng 180° thay cho tổng 90°', en: 'Used a 180° sum instead of a 90° sum' }, correct: true, feedback: { vi: 'Chính xác! Nền nằm ngang nên phương thẳng đứng vuông góc mặt đất (90°); góc đúng là 90° − 26° = 64°.', en: 'Exact! The ground is level, so the vertical is perpendicular to it (90°); the right answer is 90° − 26° = 64°.' } },
              { text: { vi: 'Khoa trừ nhầm số, đáng lẽ phải ra 164°', en: 'Arithmetic slip; 180 minus 26 is 164°' }, feedback: { vi: '180 − 26 = 154 tính đúng, nhưng sai ngay ở việc chọn tổng 180° thay vì 90°.', en: '180 − 26 = 154 is correct arithmetic; the error is using 180° instead of 90°.' } },
              { text: { vi: 'Phải cộng 180° + 26° mới ra góc mặt đất', en: 'Should add 180° + 26° for ground angle' }, feedback: { vi: 'Góc giữa thân cây và mặt đất phía nghiêng là góc nhọn (< 90°), không thể lớn hơn 180°.', en: 'The tilted-side ground angle is acute (< 90°), never over 180°.' } },
              { text: { vi: 'Khoa đúng vì mặt đất luôn tạo góc 180°', en: 'Khoa is right since ground is 180°' }, feedback: { vi: '180° là tổng hai góc hai phía mặt đất; còn với phương thẳng đứng thì chỉ là 90°.', en: '180° is both sides of the ground; with vertical it is only 90°.' } }
            ],
            explain: { vi: 'Góc với phương thẳng đứng và góc với mặt đất nằm ngang là hai góc có tổng 90°, nên phải lấy 90° − 26° = 64°.', en: 'The tilt from vertical and the angle with level ground sum to 90°, giving 90° − 26° = 64°.' } },

          { id: 'b7lb-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trên nền nằm ngang, một nhánh cây tạo với mặt đất phía cửa sổ góc 63° (giả sử). Tính góc kề bù ở phía đối diện giữa nhánh cây và mặt đất (đơn vị độ).', en: 'On level ground, a plant stem makes a 63° angle with the ground toward the window (assumed). Find the supplementary angle on the opposite side of the ground (in degrees).' },
            answer: 117, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 27, feedback: { vi: '90° − 63° = 27° là góc với phương thẳng đứng; đề hỏi góc kề bù trên mặt đất (180° − 63°).', en: '90° − 63° = 27° is the tilt from vertical; here we need the supplement (180° − 63°).' } }
            ],
            wrongFeedback: { vi: 'Hai góc kề bù trên mặt đất cộng bằng 180°, nên lấy 180 − 63.', en: 'Supplementary ground angles sum to 180°, so compute 180 − 63.' },
            explain: { vi: '180° − 63° = 117°.', en: '180° − 63° = 117°.' } },

          { id: 'b7lb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nền vẫn nằm ngang và cây vẫn nghiêng về phía cửa sổ. Nếu sau 2 ngày nữa, góc nghiêng của thân cây so với phương thẳng đứng tăng thêm 8°, thì góc giữa thân cây và mặt đất phía cửa sổ thay đổi thế nào?', en: 'The ground is still level and the plant still leans toward the window. If two days later the stem’s tilt from vertical increases by 8°, how does the angle between the stem and the window-side ground change?' },
            options: [
              { text: { vi: 'Giảm đi đúng 8°', en: 'Decreases by exactly 8°' }, correct: true, feedback: { vi: 'Đúng! Hai góc này luôn có tổng 90°, nên góc này tăng 8° thì góc kia giảm 8°.', en: 'Right! The two angles always sum to 90°, so adding 8° to one takes 8° from the other.' } },
              { text: { vi: 'Tăng thêm đúng 8°', en: 'Increases by exactly 8°' }, feedback: { vi: 'Nếu cả hai góc cùng tăng 8° thì tổng sẽ vượt quá 90°.', en: 'If both angles increased by 8°, their sum would exceed 90°.' } },
              { text: { vi: 'Không thay đổi gì', en: 'Stays completely unchanged' }, feedback: { vi: 'Thân cây nghiêng thấp xuống gần mặt đất hơn nên góc với mặt đất phải nhỏ lại.', en: 'Leaning closer to the ground makes the ground angle smaller.' } },
              { text: { vi: 'Giảm đi đúng 16°', en: 'Decreases by exactly 16°' }, feedback: { vi: 'Tổng không đổi 90° nên mức giảm đúng bằng mức tăng 8°, không phải gấp đôi.', en: 'With a fixed 90° sum, the decrease equals 8°, not double.' } }
            ],
            explain: { vi: 'Góc nghiêng và góc với mặt đất luôn có tổng 90°, nên góc nghiêng tăng 8° thì góc với mặt đất giảm 8°.', en: 'The tilt and the ground angle always sum to 90°, so an 8° tilt increase causes an 8° ground-angle decrease.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng theo dõi góc nghiêng giả sử của chậu đậu non trong 6 ngày trên hình rồi trả lời 3 câu hỏi. Chậu đặt trên nền nằm ngang và cây luôn nghiêng về cùng một phía (phía cửa sổ).',
          en: 'Read the assumed 6-day tilt log of a bean seedling above and answer 3 questions. The pot stands on level ground and the plant always leans to the same side (toward the window).'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đo góc nghiêng đậu non so với phương thẳng đứng (giả sử, nền nằm ngang, cây nghiêng về cùng một phía): Ngày 0: 0°, Ngày 2: 12°, Ngày 4: 24°, Ngày 6: 35°.', en: 'Assumed bean tilt from vertical: Day 0: 0°, Day 2: 12°, Day 4: 24°, Day 6: 35°.' }
        },
        questions: [
          { id: 'b7lb-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng trên, ở ngày thứ 2 thân cây nghiêng 12° so với phương thẳng đứng. Góc giữa thân cây và mặt đất phía cửa sổ là bao nhiêu độ?', en: 'From the table above, on Day 2 the stem tilts 12° from vertical. What is the angle between the stem and the ground on the window side?' },
            answer: 78, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 168, feedback: { vi: '180° − 12° = 168° là trừ nhầm từ 180°; góc với mặt đất và góc 12° có tổng 90° nên lấy 90° − 12°.', en: '180° − 12° = 168° uses 180° by mistake; subtract from 90° instead.' } }
            ],
            wrongFeedback: { vi: 'Góc nghiêng và góc với mặt đất có tổng 90°: lấy 90 − 12.', en: 'The tilt and the ground angle sum to 90°: compute 90 − 12.' },
            explain: { vi: '90° − 12° = 78°.', en: '90° − 12° = 78°.' } },

          { id: 'b7lb-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở ngày thứ 4, bảng ghi thân cây nghiêng 24° so với phương thẳng đứng. Tính góc tù giữa thân cây và mặt đất ở phía đối diện cửa sổ (đơn vị độ).', en: 'On Day 4, the table shows a 24° tilt from vertical. Find the obtuse angle between the stem and the ground on the side away from the window (in degrees).' },
            answer: 114, tolerance: 0, unit: { vi: 'độ', en: '°' },
            commonErrors: [
              { value: 66, feedback: { vi: '66° là góc nhọn phía cửa sổ (90° − 24°); đề hỏi góc tù kề bù phía đối diện (180° − 66° = 114°).', en: '66° is the acute window-side angle; we need the opposite obtuse angle (180° − 66° = 114°).' } }
            ],
            wrongFeedback: { vi: 'Tính góc phía cửa sổ 90° − 24° = 66°, rồi lấy 180° − 66° (hoặc tính thẳng 90° + 24°).', en: 'Find the window-side angle 90° − 24° = 66°, then 180° − 66° (or directly 90° + 24°).' },
            explain: { vi: 'Góc phía cửa sổ = 90° − 24° = 66° → góc kề bù phía đối diện = 180° − 66° = 114° (cũng bằng 90° + 24°).', en: 'Window-side angle = 90° − 24° = 66° -> opposite angle = 180° − 66° = 114° (also 90° + 24°).' } },

          { id: 'b7lb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'So sánh mức tăng góc nghiêng giữa các khoảng 2 ngày liên tiếp trong bảng trên, khoảng nào thân cây tăng góc ít nhất?', en: 'Comparing the tilt gain across each 2-day interval in the table above, which interval had the smallest increase?' },
            options: [
              { text: { vi: 'Từ ngày 4 đến ngày 6', en: 'From Day 4 to Day 6' }, correct: true, feedback: { vi: 'Chính xác! Ngày 0→2 tăng 12°, ngày 2→4 tăng 12°, còn ngày 4→6 tăng 11° (ít nhất).', en: 'Exact! Days 0→2 gained 12°, Days 2→4 gained 12°, while Days 4→6 gained 11° (smallest).' } },
              { text: { vi: 'Từ ngày 0 đến ngày 2', en: 'From Day 0 to Day 2' }, feedback: { vi: 'Ngày 0→2 tăng 12° − 0° = 12°, lớn hơn mức tăng 11° ở khoảng cuối.', en: 'Days 0→2 gained 12° − 0° = 12°, larger than the final 11° gain.' } },
              { text: { vi: 'Từ ngày 2 đến ngày 4', en: 'From Day 2 to Day 4' }, feedback: { vi: 'Ngày 2→4 tăng 24° − 12° = 12°, lớn hơn mức tăng 11° ở khoảng cuối.', en: 'Days 2→4 gained 24° − 12° = 12°, larger than the final 11° gain.' } },
              { text: { vi: 'Cả ba khoảng đều tăng bằng nhau', en: 'All three intervals increased equally' }, feedback: { vi: 'Kiểm lại hiệu từng đợt: 12°, 12° và 11° không hoàn toàn bằng nhau.', en: 'Check the differences: 12°, 12°, and 11° are not all equal.' } }
            ],
            explain: { vi: 'Mức tăng lần lượt là 12° (ngày 0→2), 12° (ngày 2→4) và 11° (ngày 4→6), nên khoảng ngày 4→6 ít nhất.', en: 'The gains are 12° (Days 0→2), 12° (Days 2→4), and 11° (Days 4→6), so Days 4→6 is smallest.' } }
        ],
        mission: {
          vi: 'Con hãy thử đặt một chậu đậu xanh nhỏ cạnh cửa sổ, dùng thước đo góc giấy đặt tâm ở gốc (0° thẳng đứng) để ghi góc nghiêng ngày 2, ngày 4 và ngày 6 nhé.',
          en: 'Try placing a small mung-bean pot by a window, center a paper protractor at the base (0° vertical), and log its tilt on Days 2, 4, and 6.'
        }
      },

      review: {
        cards: [
          { id: 'b7lb-r1', front: { vi: 'Khi thân cây mọc thẳng đứng (góc nghiêng 0°), góc giữa thân cây và mặt đất hai bên bằng bao nhiêu?', en: 'When a stem stands straight up (0° tilt), what angle does it make with the ground on each side?' },
            back: { vi: 'Cả hai bên đều tạo góc vuông 90° với mặt đất.', en: 'Both sides form a 90° right angle with the ground.' } },
          { id: 'b7lb-r2', front: { vi: 'Thân cây nghiêng 18° so với phương thẳng đứng thì tạo với mặt đất phía nghiêng góc bao nhiêu?', en: 'If a stem tilts 18° from vertical, what angle does it make with the ground on that side?' },
            back: { vi: 'Với nền nằm ngang, hai góc này có tổng 90° nên góc với mặt đất là 90° − 18° = 72°.', en: 'On level ground the two angles sum to 90°, so the ground angle is 90° − 18° = 72°.' } },
          { id: 'b7lb-r3', front: { vi: 'Góc giữa thân cây và mặt đất phía cửa sổ là 72°. Góc kề bù phía đối diện là bao nhiêu?', en: 'If the window-side ground angle is 72°, what is the opposite supplementary angle?' },
            back: { vi: 'Hai góc kề bù cộng bằng 180° nên 180° − 72° = 108°.', en: 'Supplementary angles sum to 180°, so 180° − 72° = 108°.' } },
          { id: 'b7lb-r4', front: { vi: 'Biết góc nghiêng so với phương thẳng đứng là 20°, tính nhanh góc tù phía đối diện trên mặt đất thế nào?', en: 'Given a 20° tilt from vertical, how do you quickly find the opposite obtuse ground angle?' },
            back: { vi: 'Lấy 90° + 20° = 110° (hoặc tính góc phía nghiêng 90° − 20° = 70° rồi lấy 180° − 70° = 110°).', en: 'Compute 90° + 20° = 110° (or the tilted-side angle 90° − 20° = 70°, then 180° − 70° = 110°).' } },
          { id: 'b7lb-r5', front: { vi: 'Cây nghiêng về cùng một phía: ngày 1 nghiêng 10°, ngày 5 nghiêng 29° so với phương thẳng đứng (giả sử). Độ nghiêng tăng thêm bao nhiêu độ?', en: 'A stem leans to the same side: 10° from vertical on Day 1 and 29° on Day 5 (assumed). By how many degrees did the tilt grow?' },
            back: { vi: '29° − 10° = 19°.', en: '29° − 10° = 19°.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

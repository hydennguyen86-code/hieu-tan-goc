/* Lesson: b8-homeostasis — Điều hoà môi trường trong của cơ thể người (KHTN 8 KNTT · Bài 36).
 * Reference ranges are the textbook's. Sources (reviewer read them 24/12/2026): fasting test repeated before a diagnosis
 * https://www.cdc.gov/diabetes/diabetes-testing/ ; https://www.who.int/news-room/fact-sheets/detail/diabetes ;
 * swollen ankles (oedema) https://www.nhs.uk/conditions/oedema/
 * Version 3, read 26/12/2026: thirst when blood sodium is high, kidneys keep or let out water: Merck Manual, About Body Water,
 * https://www.merckmanuals.com/home/hormonal-and-metabolic-disorders/water-balance/about-body-water ; blood pH 7.35-7.45, CO2 and breathing:
 * https://www.merckmanuals.com/home/hormonal-and-metabolic-disorders/acid-base-balance/overview-of-acid-base-balance ;
 * danger when blood is too acidic or alkaline, proteins losing their shape, shivering, sweating, feedback: OpenStax Anatomy and Physiology 2e, 1.5, 2.4, 2.5, 24.6;
 * tissue fluid that enters lymph vessels is called lymph and returns to the blood: https://training.seer.cancer.gov/anatomy/lymphatic/components ;
 * gout https://www.nhs.uk/conditions/gout/ ; dark urine https://www.nhs.uk/conditions/dehydration/ ; labs differ, a result inside the range is not
 * proof of health and one outside is not proof of illness: https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/ */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;
  var arrow = root.KL.svg.arrow;
  var S = root.KL.svg;

  /* Real anatomical & physical drawings (>=23px VI/shared, zero box-only tables) */
  function label(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 700, fill: color, anchor: anchor || 'middle' }); }
  function cell(x, y) { return '<circle class="cell" cx="' + x + '" cy="' + y + '" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="#b45309"/>'; }

  /* Capillary, tissue fluid around the cells, lymph vessel (starts with a closed end among the cells). Fluid leaves the blood, part of it enters the lymph. */
  var picFluids = card([
    label(200, 24, 'Mao mạch: máu', 'Capillary: blood', '#b91c1c'),
    '<rect class="blood" x="16" y="58" width="368" height="34" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>',
    [60, 150, 250, 340].map(function (x) { return '<ellipse cx="' + x + '" cy="75" rx="12" ry="7" fill="#dc2626"/>'; }).join(''),
    '<rect class="tissue" x="16" y="106" width="368" height="124" rx="14" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>',
    cell(52, 134), cell(98, 186), cell(302, 134), cell(350, 134),
    '<path class="lymph" d="M384,244 L48,244 C30,244 30,276 48,276 L384,276" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>',
    arrow(150, 94, 150, 122, '#0369a1', 4), arrow(250, 220, 250, 256, '#15803d', 4),
    label(200, 160, 'Nước mô', 'Tissue fluid', '#0369a1'), label(326, 180, 'Tế bào', 'Cells', '#b45309'),
    label(200, 304, 'Mạch bạch huyết', 'Lymph vessel', '#15803d')
  ].join(''), 340);

  /* Hook: a salty meal, then thirst. */
  var picHook = card([
    '<path d="M54,104 L30,88 L30,120 Z" fill="#b45309"/><ellipse cx="108" cy="104" rx="58" ry="18" fill="#d97706" stroke="#92400e" stroke-width="2"/><circle cx="146" cy="100" r="3.5" fill="#1f2937"/>',
    '<path d="M22,120 H194 C190,170 160,186 108,186 C56,186 26,170 22,120 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>',
    [[70, 82], [92, 76], [116, 80], [136, 76], [104, 92], [82, 98]].map(grain).join(''),
    '<circle cx="300" cy="152" r="50" fill="#fde4c8" stroke="#92400e" stroke-width="2.5"/><path d="M252,140 C256,94 344,94 348,140 C330,118 270,118 252,140 Z" fill="#1f2937"/>',
    '<circle cx="282" cy="146" r="4.5" fill="#1f2937"/><circle cx="318" cy="146" r="4.5" fill="#1f2937"/><ellipse cx="300" cy="176" rx="13" ry="9" fill="#7f1d1d"/><ellipse cx="300" cy="180" rx="8" ry="4.5" fill="#fca5a5"/>',
    '<rect x="222" y="14" width="156" height="62" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2"/>',
    label(300, 40, 'Khát quá!', 'So thirsty!', '#0369a1'),
    label(108, 218, 'Cá kho mặn', 'Salty fish', '#92400e'), label(300, 232, 'An', 'An', '#334155')
  ].join(''), 256);

  /* A cell deep in the body: the fluid around it brings glucose and oxygen and takes CO2 away. */
  var picCell = card([
    '<rect class="tissue" x="16" y="14" width="368" height="180" rx="14" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>',
    label(200, 42, 'Tế bào', 'Cell', '#b45309'),
    '<circle cx="200" cy="130" r="48" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><circle cx="200" cy="130" r="15" fill="#b45309"/>',
    '<path d="M46,96 L60,88 L74,96 L74,112 L60,120 L46,112 Z" fill="#a7f3d0" stroke="#047857" stroke-width="2.5"/>',
    '<circle cx="52" cy="154" r="11" fill="#fecaca" stroke="#b91c1c" stroke-width="2.5"/><circle cx="70" cy="154" r="11" fill="#fecaca" stroke="#b91c1c" stroke-width="2.5"/>',
    arrow(92, 130, 142, 130, '#047857', 5), arrow(258, 130, 308, 130, '#475569', 5),
    '<circle cx="328" cy="130" r="9" fill="#fecaca" stroke="#475569" stroke-width="2"/><circle cx="344" cy="130" r="10" fill="#94a3b8" stroke="#475569" stroke-width="2"/><circle cx="360" cy="130" r="9" fill="#fecaca" stroke="#475569" stroke-width="2"/>',
    label(110, 222, 'Đem oxygen tới', 'Brings oxygen', '#047857'), label(305, 222, 'Chở CO₂ đi', 'Takes CO₂ away', '#475569')
  ].join(''), 258);

  /* Water and dissolved substances pass through the thin capillary wall (dashed). */
  var picSeep = card([
    label(200, 24, 'Mao mạch', 'Capillary', '#b91c1c'),
    '<rect x="16" y="58" width="368" height="38" fill="#fee2e2"/><path d="M16,58 H384" fill="none" stroke="#b91c1c" stroke-width="3"/><path d="M16,96 H384" fill="none" stroke="#b91c1c" stroke-width="3" stroke-dasharray="14 8"/>',
    [44, 124, 204, 284, 356].map(function (x) { return '<ellipse cx="' + x + '" cy="77" rx="14" ry="8" fill="#dc2626"/>'; }).join(''),
    '<rect class="tissue" x="16" y="102" width="368" height="134" rx="12" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>',
    [84, 164, 244, 320].map(function (x) { return arrow(x, 88, x, 134, '#0369a1', 5); }).join(''),
    cell(46, 172), cell(76, 212), cell(326, 212), cell(356, 172), label(200, 184, 'Nước mô', 'Tissue fluid', '#0369a1')
  ].join(''), 252);

  /* Five dials, each needle inside its green part. */
  function dial(cx, cy, name) {
    var a = S.onCircle(cx, cy, 38, -35), b = S.onCircle(cx, cy, 38, 35), n = S.onCircle(cx, cy, 28, name.length * 5 - 25);
    return '<path d="M' + (cx - 38) + ',' + cy + ' A38,38 0 0 1 ' + (cx + 38) + ',' + cy + '" fill="none" stroke="#cbd5e1" stroke-width="12"/>' +
      '<path class="ok-zone" d="M' + a.x + ',' + a.y + ' A38,38 0 0 1 ' + b.x + ',' + b.y + '" fill="none" stroke="#22c55e" stroke-width="12"/>' +
      '<path class="needle" d="M' + cx + ',' + cy + ' L' + n.x + ',' + n.y + '" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#0f172a"/>' +
      label(cx, cy + 32, name, name, '#0f172a');
  }
  var picDials = card(dial(70, 64, 'Glucose') + dial(330, 64, 'Urea') + dial(200, 178, 'pH') + dial(72, 178, 'Uric acid') +
    dial(200, 64, 'Salt').replace(/<g class="bi-svg">.*<\/g>$/, label(200, 96, 'Muối', 'Salt', '#0f172a')), 228);

  /* pH scale 0 to 14, 24 units for each 1; blood at 7.4. */
  var picPH = card([
    label(200, 32, 'Máu: 7,35 – 7,45', 'Blood: 7.35 – 7.45', '#b91c1c'),
    '<rect class="acid" x="32" y="102" width="168" height="26" fill="#fdba74"/><rect class="base" x="200" y="102" width="168" height="26" fill="#93c5fd"/>',
    '<path class="blood-ph" d="M209.6,68 V128" fill="none" stroke="#b91c1c" stroke-width="5"/>',
    label(36, 156, '0', '0', '#334155'), label(200, 156, '7', '7', '#334155'), label(360, 156, '14', '14', '#334155'),
    label(110, 188, 'Acid', 'Acidic', '#c2410c'), label(290, 188, 'Kiềm', 'Alkaline', '#1d4ed8')
  ].join(''), 226);

  /* The loop: blood too salty, the brain notices, drinking, blood as before. */
  function drop(cx, cy, salt) {
    return '<path d="M' + cx + ',' + (cy - 32) + ' C' + (cx + 10) + ',' + (cy - 14) + ' ' + (cx + 26) + ',' + (cy - 4) + ' ' + (cx + 26) + ',' + (cy + 8) + ' C' + (cx + 26) + ',' + (cy + 36) + ' ' + (cx - 26) + ',' + (cy + 36) + ' ' + (cx - 26) + ',' + (cy + 8) + ' C' + (cx - 26) + ',' + (cy - 4) + ' ' + (cx - 10) + ',' + (cy - 14) + ' ' + cx + ',' + (cy - 32) + ' Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' +
      salt.map(function (p) { return grain([cx + p[0], cy + p[1]]); }).join('');
  }
  var picLoop = card([
    drop(92, 46, [[-12, 0], [4, -8], [12, 6], [-2, 10], [-14, 16], [10, 20]]), label(92, 106, 'Máu mặn lên', 'Blood too salty', '#b91c1c'),
    arrow(134, 48, 256, 48, '#475569', 5),
    '<path d="M272,54 C264,38 276,24 290,24 C298,14 318,14 324,24 C340,24 346,40 338,52 C342,66 328,74 316,70 C304,80 278,76 272,54 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/><path d="M290,36 C300,32 304,44 314,38 M288,54 C298,48 306,60 320,52" fill="none" stroke="#be185d" stroke-width="2.5"/>',
    label(305, 106, 'Não nhận ra', 'Brain notices', '#be185d'), arrow(305, 142, 305, 170, '#475569', 5),
    '<path d="M282,178 H328 L322,234 H288 Z" fill="#ffffff" stroke="#0369a1" stroke-width="3"/><path d="M284,194 H326 L322,232 H288 Z" fill="#7dd3fc"/>',
    label(305, 262, 'Uống nước', 'You drink', '#0369a1'), arrow(268, 208, 134, 208, '#475569', 5),
    drop(92, 208, [[-10, 4], [10, 0], [0, 18]]), label(92, 268, 'Máu như cũ', 'Blood as before', '#15803d'), arrow(92, 170, 92, 142, '#475569', 5)
  ].join(''), 304);

  /* Gout: needle crystals in the joint of the big toe. */
  var picGout = card([
    '<path d="M36,16 L112,16 C112,76 142,96 212,110 C258,118 266,156 232,162 L56,162 C30,158 34,110 36,16 Z" fill="#fde4c8" stroke="#92400e" stroke-width="2.5"/>',
    '<circle cx="196" cy="134" r="18" fill="#f87171" stroke="#b91c1c" stroke-width="2.5"/><path d="M212,124 L282,92" fill="none" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 5"/>',
    '<circle cx="324" cy="76" r="50" fill="#fee2e2" stroke="#475569" stroke-width="3"/>',
    [[-26, -10, 4, -26], [-20, 22, 12, 6], [2, 32, 30, 14], [6, -8, 32, -20], [-34, 8, -8, 0]].map(function (p) { return '<path class="crystal" d="M' + (324 + p[0]) + ',' + (76 + p[1]) + ' L' + (324 + p[2]) + ',' + (76 + p[3]) + '" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>'; }).join(''),
    label(112, 194, 'Khớp sưng đau', 'Swollen joint', '#b91c1c'), label(324, 156, 'Tinh thể', 'Crystals', '#1d4ed8')
  ].join(''), 230);

  /* Three scaled reference bars; the green part is placed by the same scale as the lab (glucose 2-10, uric acid 80-520). */
  function refBar(y, vi, en, color, low, high, from, to, textVi, textEn) {
    function X(v) { return 18 + (v - from) / (to - from) * 364; }
    return label(16, y, vi, en, color, 'start') +
      '<rect x="18" y="' + (y + 34) + '" width="364" height="16" rx="8" fill="#e2e8f0"/>' +
      '<rect class="ref" x="' + X(low).toFixed(1) + '" y="' + (y + 34) + '" width="' + (X(high) - X(low)).toFixed(1) + '" height="16" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
      label(+((X(low) + X(high)) / 2).toFixed(1), y + 78, textVi, textEn, '#15803d');
  }
  var picLabTable = card([
    refBar(24, 'Glucose lúc đói (mmol/L)', 'Fasting glucose (mmol/L)', '#1d4ed8', 3.9, 6.4, 2, 10, '3,9 – 6,4', '3.9 – 6.4'),
    refBar(156, 'Uric acid nam (μmol/L)', 'Male uric acid (μmol/L)', '#7c2d12', 210, 420, 80, 520, '210 – 420', '210 – 420'),
    refBar(266, 'Uric acid nữ (μmol/L)', 'Female uric acid (μmol/L)', '#9d174d', 150, 350, 80, 520, '150 – 350', '150 – 350'),
    label(200, 382, 'Người lớn, theo SGK', 'Adults, from the textbook', '#334155'), label(200, 438, 'Mỗi nơi có thể khác', 'Each lab may differ', '#334155')
  ].join(''), 474);

  /* b8ho-p5: salty blood goes into a kidney. Where the extra salt goes is the question. */
  function grain(p) { return '<rect class="salt" x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" rx="2" fill="#fff" stroke="#334155" stroke-width="2"/>'; }
  var picSalt = card([
    '<rect x="16" y="50" width="172" height="56" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>',
    [[34, 66], [56, 90], [80, 66], [104, 90], [128, 66], [152, 90], [38, 90], [172, 68]].map(grain).join(''),
    arrow(192, 78, 226, 78, '#b91c1c', 5),
    '<path class="kidney" d="M247.8,34.1 C309.9,17.9 315.3,142.1 247.8,125.9 C226.2,117.8 250.5,96.2 250.5,80 C250.5,63.8 226.2,42.2 247.8,34.1 Z" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>',
    arrow(304, 80, 336, 80, '#334155', 5), T(362, 94, '?', '?', { size: 40, weight: 700, fill: '#7c3aed', anchor: 'middle' }),
    label(110, 138, 'Máu nhiều muối', 'Salty blood', '#b91c1c'), label(268, 158, 'Thận', 'Kidney', '#b91c1c'),
    label(200, 212, 'Muối dư đi đâu?', 'Where does extra salt go?', '#0f172a')
  ].join(''), 250);

  var picSummary = card([
    /* the three fluids, small */
    '<path d="M24,36 Q104,28 184,36 L184,56 Q104,64 24,56 Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>',
    '<circle cx="72" cy="84" r="14" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/><circle cx="132" cy="84" r="14" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>',
    '<path d="M36,108 Q104,102 184,108 L184,126 Q104,132 36,126 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>',
    label(296, 48, 'Máu, nước mô', 'Blood, tissue', '#1d4ed8'), label(296, 98, 'và bạch huyết', 'fluid & lymph', '#166534'),
    /* gauge bar + medical cross */
    '<rect x="24" y="180" width="160" height="16" rx="8" fill="#e2e8f0"/>',
    '<rect x="64" y="180" width="76" height="16" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2"/>',
    '<rect x="88" y="222" width="32" height="32" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>',
    '<path d="M104,229 L104,247 M95,238 L113,238" fill="none" stroke="#dc2626" stroke-width="4"/>',
    label(296, 188, 'Phiếu đo máu', 'Blood test slip', '#15803d'), label(296, 238, 'Hỏi bác sĩ', 'Ask a doctor', '#b91c1c')
  ].join(''), 280);

  root.KL.registerLesson({
    id: 'b8-homeostasis',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao đường huyết và pH máu vẫn ổn định dù ta ăn bữa ngọt hay mặn, và chỉ số xét nghiệm cho biết điều gì?',
      en: 'Why do blood sugar and pH stay steady after sweet or salty meals, and what do blood test ranges reveal?'
    },
    terms: [
      { vi: 'môi trường trong (máu, nước mô, bạch huyết)', en: 'internal environment (blood, tissue fluid, lymph)' },
      { vi: 'cân bằng môi trường trong', en: 'homeostasis' },
      { vi: 'định lượng glucose máu', en: 'blood glucose level' },
      { vi: 'định lượng uric acid máu', en: 'blood uric acid level' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-17', title: { vi: 'Đường huyết và môi trường trong', en: 'Blood sugar and the internal environment' }, url: 'https://www.youtube.com/watch?v=04SxQdXxE0A' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Điều hoà môi trường trong', en: 'Keeping the inside stable' }, url: 'https://www.youtube.com/watch?v=LLLsDvB5CQ0' },
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Bài giảng cân bằng môi trường trong', en: 'Lesson on homeostasis' }, url: 'https://www.youtube.com/watch?v=f-CWcxOSzF4' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Homeostasis and feedback (Amoeba Sisters)', en: 'Homeostasis and feedback (Amoeba Sisters)' },
        url: 'https://www.youtube.com/results?search_query=Amoeba+Sisters+homeostasis+and+feedback'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How the body regulates blood glucose', en: 'How the body regulates blood glucose' },
        url: 'https://www.youtube.com/results?search_query=how+body+regulates+blood+glucose+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trưa nay An ăn cơm với cá kho rất mặn. Muối từ ruột ngấm vào máu. Một lúc sau, An khát khô cả cổ.',
          en: 'At lunch An eats rice with very salty braised fish. Salt passes from the gut into the blood. A little later An is terribly thirsty.'
        },
        prompt: { vi: 'Theo con, vì sao ăn mặn xong lại khát?', en: 'Why do you think a salty meal makes you thirsty?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Bát cá kho có nhiều hạt muối, bên cạnh An há miệng kêu khát.', en: 'A bowl of braised fish with many salt grains; next to it An, mouth open, says so thirsty.' }
        },
        options: [
          { text: { vi: 'Máu mặn lên, cơ thể đòi thêm nước', en: 'The blood gets saltier and the body asks for water' } },
          { text: { vi: 'Muối bám trên lưỡi làm miệng bị khô', en: 'Salt sticks to the tongue and dries the mouth' } },
          { text: { vi: 'Dạ dày dùng hết nước để tiêu hoá cá', en: 'The stomach uses up its water digesting the fish' } },
          { text: { vi: 'Người nóng lên nên cần nước để làm mát', en: 'The body heats up and needs water to cool down' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Muối vào làm máu mặn lên. Não nhận ra và làm An khát để uống thêm nước. Ngoài muối, cơ thể còn phải canh những gì trong máu?',
          en: 'The salt makes the blood saltier. The brain notices and makes An thirsty so that An drinks. Besides salt, what else must the body watch in the blood?'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò, mỗi trò 6 câu. Con đoán trước, rồi hình mới hiện kết quả. Chỉ tính lần đoán đầu của mỗi câu. Đoán sai thì con làm đúng một câu mới, câu sai sẽ mở lại.',
          en: 'There are three games with 6 cases each. Guess first, then the picture shows the result. Only your first guess in each case counts. If you miss one, get a new case right and the missed one opens again.'
        },
        widget: 'b8-homeostasis/lab-reader',
        tasks: [
          {
            id: 'normal-glucose',
            text: { vi: 'Trò “Cơ thể tự chỉnh”: đoán đúng ngay lần đầu 4 câu xem cơ thể làm gì khi có thứ bị lệch.', en: '“The body adjusts”: get 4 cases right on the first guess about what the body does when something drifts.' },
            auto: true
          },
          {
            id: 'high-glucose',
            text: { vi: 'Trò “Đọc phiếu glucose”: đoán đúng ngay lần đầu 4 câu xem kết quả nằm ở đâu so với khoảng.', en: '“Read a glucose slip”: get 4 cases right on the first guess about where the result lies.' },
            auto: true
          },
          {
            id: 'female-uric',
            text: { vi: 'Trò “Phiếu của ai?”: đoán đúng ngay lần đầu 4 câu về uric acid của nam và nữ.', en: '“Whose slip?”: get 4 cases right on the first guess about uric acid in men and women.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tế bào nằm sâu trong người, không chạm tới thức ăn, không khí. Dịch quanh nó đem glucose, oxygen tới, chở chất thải đi.', en: 'Cells deep in the body touch neither food nor air. The fluid around them brings glucose and oxygen and carries waste away.' },
                svg: picCell,
                alt: { vi: 'Tế bào nằm giữa lớp dịch màu xanh; glucose, oxygen đi vào, CO₂ đi ra.', en: 'A cell surrounded by blue fluid; glucose and oxygen go in, CO₂ comes out.' }
              },
              {
                text: { vi: '**Máu** chảy trong mạch. Nước và chất tan thấm qua thành mao mạch rất mỏng, trở thành **nước mô** bao quanh tế bào.', en: '**Blood** flows in vessels. Water and dissolved substances pass through thin capillary walls and become **tissue fluid** around the cells.' },
                svg: picSeep,
                alt: { vi: 'Bốn mũi tên đi từ mao mạch qua thành mạch mỏng xuống nước mô, nơi có các tế bào.', en: 'Four arrows pass from a capillary through its thin wall into the tissue fluid, where the cells lie.' }
              },
              {
                text: { vi: 'Nước mô dư vào mạch bạch huyết, gọi là **bạch huyết**, rồi trở về máu. Ba dịch ấy làm nên **môi trường trong**.', en: 'Extra tissue fluid enters lymph vessels, is called **lymph**, and returns to the blood. These three fluids make up the **internal environment**.' },
                svg: picFluids,
                alt: { vi: 'Mao mạch máu, nước mô quanh tế bào và mạch bạch huyết', en: 'Blood capillary, tissue fluid around cells, and lymph vessel' }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b8ho-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Chất dịch nào sau đây KHÔNG thuộc môi trường trong của cơ thể người?',
                en: 'Which fluid below is NOT part of the human body’s internal environment?'
              },
              explain: {
                vi: 'Môi trường trong gồm máu, nước mô và bạch huyết; dịch vị nằm trong lòng ống tiêu hoá (dạ dày), không thuộc môi trường trong.',
                en: 'The internal environment consists of blood, tissue fluid, and lymph; stomach digestive juice lies inside the digestive tract.'
              },
              options: [
                {
                  text: { vi: 'Nước mô bao quanh các tế bào của cơ thể', en: 'Tissue fluid that surrounds the body\'s cells' },
                  feedback: { vi: 'Nước mô là một trong ba thành phần dịch của môi trường trong.', en: 'Tissue fluid is one of the three fluids of the internal environment.' }
                },
                {
                  text: { vi: 'Dịch vị tiết ra ở bên trong dạ dày', en: 'Digestive juice secreted inside the stomach' },
                  correct: true,
                  feedback: { vi: 'Dịch vị nằm trong lòng ống tiêu hoá nên không thuộc môi trường trong.', en: 'Stomach juice is inside the digestive tract, not the internal environment.' }
                },
                {
                  text: { vi: 'Bạch huyết lưu thông trong mạch bạch huyết', en: 'Lymph circulating inside lymph vessels' },
                  feedback: { vi: 'Bạch huyết cùng với máu và nước mô tạo nên môi trường trong.', en: 'Lymph joins blood and tissue fluid to form the internal environment.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Giữ cho glucose, muối, urea, uric acid và pH trong máu ít thay đổi, đó là **cân bằng môi trường trong**.', en: 'Keeping glucose, salts, urea, uric acid and pH in the blood nearly steady is called **homeostasis**.' },
                svg: picDials,
                alt: { vi: 'Năm đồng hồ glucose, muối, urea, uric acid, pH; kim nào cũng nằm trong vùng xanh.', en: 'Five dials for glucose, salt, urea, uric acid and pH; every needle is in its green zone.' }
              },
              {
                text: { vi: 'Máu hơi kiềm, pH khoảng **7,35–7,45**. Máu chua hơn hay kiềm hơn nhiều thì enzyme làm việc kém, rất nguy hiểm.', en: 'Blood is slightly alkaline, pH about **7.35–7.45**. If it turns much more acidic or alkaline, enzymes work poorly, which is very dangerous.' },
                svg: picPH,
                alt: { vi: 'Thang pH từ 0 đến 14, vạch đỏ của máu nằm ngay bên phải số 7.', en: 'A pH scale from 0 to 14; the red line for blood is just to the right of 7.' }
              },
              {
                text: { vi: 'Máu mặn lên, não nhận ra, con khát rồi uống nước, máu trở về như cũ. Cơ thể tự chỉnh theo vòng như vậy.', en: 'Blood gets saltier, the brain notices, you feel thirsty and drink, and blood is as before. The body adjusts itself in such loops.' },
                svg: picLoop,
                alt: { vi: 'Vòng bốn bước: máu mặn lên, não nhận ra, uống nước, máu như cũ.', en: 'A loop of four steps: blood gets saltier, brain notices, you drink, blood as before.' }
              },
              {
                text: { vi: 'Lệch lâu ngày thì dễ sinh bệnh. Uric acid trong máu cao quá có thể kết tinh ở khớp, gây bệnh **gout** rất đau.', en: 'Staying off balance for long can cause disease. Too much uric acid in the blood can form crystals in joints and cause painful **gout**.' },
                svg: picGout,
                alt: { vi: 'Bàn chân có khớp ngón cái sưng đỏ; hình phóng to cho thấy tinh thể hình kim.', en: 'A foot with a red, swollen big toe joint; the close-up shows needle-shaped crystals.' }
              },
              {
                text: { vi: 'Thử máu cho biết mức ấy. Người lớn, theo SGK: glucose **lúc đói** 3,9–6,4 mmol/L; uric acid nam 210–420, nữ 150–350 μmol/L.', en: 'Blood tests show these levels. Adults, from the textbook: **fasting** glucose 3.9–6.4 mmol/L; uric acid 210–420 (men), 150–350 μmol/L (women).' },
                svg: picLabTable,
                alt: { vi: 'Ba thanh thang đo khoảng tham khảo glucose và uric acid ở người trưởng thành', en: 'Three scaled reference bars for adult glucose and uric acid' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Số nằm trong khoảng là chắc chắn khoẻ.”** Chưa chắc. Có người bệnh mà số vẫn trong khoảng, có người khoẻ mà số lại lệch.',
              en: '**"A number inside the range means you are surely healthy."** Not always. Some ill people have results inside the range, and some healthy people have results outside it.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Mỗi phòng xét nghiệm có khoảng tham khảo hơi khác. Kết quả của người nhà thì để bác sĩ đọc, đừng tự đoán bệnh.',
              en: 'Each lab\'s reference range differs a little. Let a doctor read a family member\'s results; do not guess at an illness.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt ba dịch của môi trường trong và nguyên tắc đọc chỉ số xét nghiệm an toàn', en: 'Summary of internal environment fluids and safe lab-range reading' }
        },
        keyPoints: [
          {
            text: { vi: 'Môi trường trong gồm máu, nước mô và bạch huyết.', en: 'The internal environment consists of blood, tissue fluid, and lymph.' },
            svg: picFluids,
            alt: { vi: 'Ba thành phần của môi trường trong', en: 'Three internal environment fluids' }
          },
          {
            text: { vi: 'Cơ thể tự chỉnh để glucose, muối, uric acid, pH máu ít đổi.', en: 'The body adjusts itself so blood glucose, salts, uric acid and pH stay steady.' },
            svg: picLoop,
            alt: { vi: 'Vòng tự chỉnh khi máu mặn lên', en: 'The loop that corrects salty blood' }
          },
          {
            text: { vi: 'Một lần đo chưa đủ để biết bệnh, bác sĩ mới kết luận.', en: 'One test cannot show an illness; a doctor decides.' },
            svg: picLabTable,
            alt: { vi: 'Thang đo tham khảo glucose và uric acid', en: 'Glucose and uric acid reference bars' }
          }
        ],
        links: [
          {
            lesson: 'b8-excretion',
            note: {
              vi: 'Xem lại cách thận lọc máu và tạo nước tiểu, một phần quan trọng của việc giữ máu ổn định.',
              en: 'Review how the kidneys filter blood and make urine, a big part of keeping blood steady.'
            }
          },
          {
            lesson: 'b8-circulation',
            note: {
              vi: 'Ôn lại đường đi của máu, nhờ đó máu mang chất dinh dưỡng tới và chở chất thải đi.',
              en: 'Review how circulating blood carries nutrients and wastes throughout the body.'
            }
          },
          {
            lesson: 'c8-acids-bases',
            note: {
              vi: 'Xem lại thang pH từ 0 đến 14 để hiểu vì sao nói máu hơi kiềm.',
              en: 'Review the 0–14 pH scale to see why blood is called slightly alkaline.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ho-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Kết quả xét nghiệm glucose máu lúc đói của một người trưởng thành là 5,2 mmol/L (tham khảo theo SGK: 3,9 – 6,4 mmol/L). Nhận xét nào đúng?',
              en: 'An adult’s fasting blood glucose reads 5.2 mmol/L (textbook reference: 3.9 – 6.4 mmol/L). Which statement is right?'
            },
            explain: { vi: '5,2 nằm giữa 3,9 và 6,4 nên thuộc khoảng tham khảo lúc đói. Mỗi phòng xét nghiệm có thể khác, và một con số chưa nói hết về sức khoẻ.', en: '5.2 lies between 3.9 and 6.4, so it is inside the fasting reference range. Each lab may differ, and one number does not tell everything about health.' },
            options: [
              {
                text: { vi: 'Chỉ số quá thấp bất thường vì chưa chạm tới mức 7,0 mmol/L', en: 'Abnormally low because it has not reached 7.0 mmol/L yet' },
                feedback: { vi: '7,0 mmol/L là ngưỡng cảnh báo cao, không phải mức bình thường tối thiểu.', en: '7.0 mmol/L is the high-risk threshold, not a minimum normal level.' }
              },
              {
                text: { vi: 'Chỉ số thuộc khoảng tham khảo bình thường', en: 'The reading falls in the normal reference range' },
                correct: true,
                feedback: { vi: '5,2 mmol/L nằm gọn trong khoảng 3,9 – 6,4 mmol/L.', en: '5.2 mmol/L sits neatly inside 3.9 – 6.4 mmol/L.' }
              },
              {
                text: { vi: 'Chỉ số vượt ngưỡng nên chắc chắn mắc tiểu đường', en: 'Above threshold so the person has diabetes' },
                feedback: { vi: '5,2 mmol/L thấp hơn ngưỡng trên 6,4 mmol/L, không hề cao.', en: '5.2 mmol/L is well below the upper limit of 6.4 mmol/L.' }
              },
              {
                text: { vi: 'Không thể so sánh vì thiếu thông tin giới tính nam hay nữ', en: 'Cannot compare because male or female sex is missing' },
                feedback: { vi: 'Khoảng tham khảo glucose lúc đói (3,9 – 6,4 mmol/L) dùng chung cho cả nam và nữ.', en: 'Fasting glucose (3.9 – 6.4 mmol/L) uses the same range for men and women.' }
              }
            ]
          },
          {
            id: 'b8ho-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Hoa nói: “Uống một cốc nước chanh thì máu cũng chua theo.” Vì sao điều đó không xảy ra ở người khoẻ mạnh?', en: 'Hoa says: "Drink a glass of lemon juice and your blood turns sour too." Why does that not happen in a healthy person?' },
            explain: { vi: 'pH máu luôn ở khoảng 7,35–7,45, hơi kiềm. Đồ uống chua không làm máu thành acid.', en: 'Blood pH stays at about 7.35–7.45, slightly alkaline. Sour drinks do not turn blood acidic.' },
            options: [
              { text: { vi: 'Máu có chất đệm, phổi và thận thải bớt acid dư', en: 'Blood has buffers, and lungs and kidneys remove extra acid' }, correct: true, feedback: { vi: 'Chất đệm trong máu giữ pH khỏi đổi mạnh, rồi phổi và thận đưa bớt acid dư ra ngoài.', en: 'Buffers in the blood keep pH from swinging, and the lungs and kidneys then remove the extra acid.' } },
              { text: { vi: 'Dạ dày chặn lại, không cho nước chanh vào ruột', en: 'The stomach stops lemon juice from ever reaching the gut' }, feedback: { vi: 'Nước chanh vẫn xuống ruột và được hấp thụ. Con thử nghĩ xem lúc ấy máu làm gì.', en: 'Lemon juice does move on to the gut and is absorbed. Think about what the blood does then.' } },
              { text: { vi: 'Nước chanh hết chua ngay khi vào tới miệng', en: 'Lemon juice stops being acidic as soon as it is in the mouth' }, feedback: { vi: 'Con vẫn thấy chua trong miệng, nghĩa là nó vẫn có tính acid.', en: 'It still tastes sour in your mouth, so it is still acidic.' } },
              { text: { vi: 'Máu chua đi một lúc rồi tự hết khi đi ngủ', en: 'Blood turns sour for a while, then recovers during sleep' }, feedback: { vi: 'pH máu gần như không đổi sau khi uống nước chanh, không cần đợi tới lúc ngủ.', en: 'Blood pH hardly changes after lemon juice. There is no need to wait for sleep.' } }
            ]
          },
          {
            id: 'b8ho-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Trong một năm, bác Tư đo uric acid ba lần, lần nào cũng cao hơn khoảng tham khảo. Bác chưa thấy đau ở đâu. Bác nên làm gì?', en: 'Over a year, Mr Tu has his uric acid tested three times. Every result is above the reference range. He has no pain. What should he do?' },
            explain: { vi: 'Uric acid cao kéo dài làm tăng nguy cơ bệnh gout và có thể ảnh hưởng tới thận. Nhiều lần đo cho bác sĩ thêm căn cứ, nhưng kết luận vẫn là việc của bác sĩ.', en: 'Long-lasting high uric acid raises the risk of gout and may affect the kidneys. Repeated tests give a doctor more to go on, but the conclusion is still the doctor\'s.' },
            options: [
              { text: { vi: 'Không làm gì, vì chưa đau là chưa đáng lo', en: 'Nothing, as no pain means no problem' }, feedback: { vi: 'Uric acid cao kéo dài có thể gây hại dần mà lúc đầu chưa đau.', en: 'High uric acid over a long time can do harm slowly, before any pain starts.' } },
              { text: { vi: 'Mang cả ba kết quả tới gặp bác sĩ để hỏi', en: 'Take all three results to a doctor and ask' }, correct: true, feedback: { vi: 'Ba lần đều cao thì đáng tin hơn một lần. Bác sĩ sẽ xem thêm rồi mới kết luận.', en: 'Three high results tell more than one. The doctor will look further before deciding anything.' } },
              { text: { vi: 'Lấy thuốc của người quen bị gout uống thử', en: 'Try out the gout medicine a friend is taking' }, feedback: { vi: 'Thuốc của người khác có thể không hợp và gây hại. Chỉ dùng thuốc bác sĩ kê cho mình.', en: 'Someone else\'s medicine may be wrong for you and cause harm. Use only what your own doctor prescribes.' } }
            ]
          },
          {
            id: 'b8ho-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một phụ nữ trưởng thành có kết quả uric acid máu là 390 μmol/L (tham khảo: Nữ 150–350 μmol/L; Nam 210–420 μmol/L). Cách đọc nào đúng?',
              en: 'An adult woman’s blood uric acid is 390 μmol/L (reference: Female 150–350; Male 210–420 μmol/L). How should this be read?'
            },
            explain: {
              vi: 'Phải đối chiếu đúng khoảng tham khảo theo giới tính: với nữ (150–350 μmol/L), mức 390 μmol/L cao hơn ngưỡng tham khảo. Một lần đo chưa đủ chẩn đoán bệnh nên cần gặp bác sĩ tư vấn.',
              en: 'Always match the sex-specific range: 390 μmol/L exceeds the female upper limit of 350 μmol/L. One reading alone does not diagnose disease, so she should consult a doctor.'
            },
            options: [
              { text: { vi: 'Bình thường, vì vẫn dưới mức 420 của nam', en: 'Normal, as it is below the male limit of 420' }, feedback: { vi: 'Không được lấy khoảng tham khảo của nam để đọc kết quả cho nữ.', en: 'Do not use the male reference range for a female patient.' }
               },
              {
                text: { vi: 'Cao hơn khoảng tham khảo của nữ, nên hỏi bác sĩ', en: 'Above the female reference range; ask a doctor' },
                correct: true,
                feedback: { vi: '390 lớn hơn 350, mức trên của nữ. Một lần đo chưa đủ kết luận bệnh nên cần bác sĩ xem xét.', en: '390 is more than 350, the upper limit for women. One test is not a diagnosis, so a doctor should review it.' }
              },
              {
                text: { vi: 'Thấp hơn khoảng bình thường nên cần ăn thêm đạm', en: 'Below normal so she should eat extra protein' },
                feedback: { vi: 'Con đặt 390 cạnh hai đầu của khoảng 150–350 xem nó ở phía nào.', en: 'Put 390 next to both ends of 150–350 and see which side it is on.' }
              }
            ]
          },
          {
            id: 'b8ho-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picSalt, alt: { vi: 'Máu có nhiều hạt muối chảy vào quả thận; dấu hỏi ở phía sau.', en: 'Blood with many salt grains flows into a kidney; a question mark follows.' } },
            prompt: { vi: 'Bữa tối rất mặn làm máu có thêm nhiều muối. Thận góp phần đưa lượng muối trong máu về mức ổn định bằng cách nào?', en: 'A very salty dinner adds a lot of salt to the blood. How do the kidneys help bring blood salt back to a steady level?' },
            explain: { vi: 'Thận giữ hoặc thải nước và muối cho vừa mức. Thận cần thời gian, nên ăn vừa mặn vẫn tốt hơn.', en: 'Kidneys keep or pass out water and salt to hold the balance. That takes time, so eating less salt is still better.' },
            options: [
              { text: { vi: 'Đưa bớt muối dư ra ngoài theo nước tiểu', en: 'Pass the extra salt out of the body in urine' }, correct: true, feedback: { vi: 'Thận điều chỉnh lượng muối giữ lại và thải ra theo nhu cầu của cơ thể.', en: 'The kidneys adjust how much salt is kept and how much leaves, to match what the body needs.' } },
              { text: { vi: 'Giữ toàn bộ muối lại cho máu khỏi loãng', en: 'Keep all of the salt so blood stays strong' }, feedback: { vi: 'Giữ hết thì máu vẫn mặn như lúc vừa ăn xong, không về mức ổn định được.', en: 'Keeping it all leaves the blood as salty as right after dinner. It could not get back to steady.' } },
              { text: { vi: 'Biến muối dư thành nước rồi trả về máu', en: 'Turn extra salt into water and return it' }, feedback: { vi: 'Muối không biến thành nước được. Trả về máu thì máu vẫn thừa muối.', en: 'Salt cannot turn into water. Returned to the blood, it is still extra salt.' } }
            ]
          },
          {
            id: 'b8ho-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: { vi: 'Trước bữa cơm, đường huyết của một người khoẻ là 4,8 mmol/L. Ăn xong, nó lên 7,3 (số giả sử). Vài giờ sau, nếu không ăn thêm, đường huyết thế nào?', en: 'Before a meal, a healthy person\'s blood glucose is 4.8 mmol/L. After eating it reaches 7.3 (made-up numbers). A few hours later, with no more food, what happens?' },
            explain: { vi: 'Cân bằng môi trường trong không phải là đứng yên một số. Đường huyết lên xuống trong một khoảng rồi được đưa về.', en: 'A steady internal environment does not mean one fixed number. Blood glucose goes up and down within a range and is brought back.' },
            options: [
              { text: { vi: 'Trở về gần bằng mức trước bữa ăn', en: 'It returns close to the level before the meal' }, correct: true, feedback: { vi: 'Tế bào lấy glucose để dùng, gan và cơ cất bớt phần dư, nên đường huyết hạ về mức cũ.', en: 'Cells take up glucose to use, and the liver and muscles store the extra, so it settles back.' } },
              { text: { vi: 'Giữ nguyên ở 7,3 tới bữa sau', en: 'It stays at about 7.3 right up to the next meal' }, feedback: { vi: 'Nếu vậy thì sau mỗi bữa ăn đường huyết lại cao thêm một nấc. Ở người khoẻ có thế không?', en: 'Then blood glucose would climb one step higher after every meal. Does that happen in a healthy person?' } },
              { text: { vi: 'Giảm dần tới 0 vì bị dùng hết', en: 'It keeps dropping to 0 as it gets used up' }, feedback: { vi: 'Khi đường huyết giảm, gan đưa glucose dự trữ ra máu, nên nó không về 0.', en: 'When glucose falls, the liver releases its store into the blood, so it does not reach 0.' } }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Con dùng điều vừa học cho ba tình huống thường gặp.',
          en: 'Use what you have learned in three everyday situations.'
        },
        questions: [
          {
            id: 'b8ho-a1',
            type: 'open',
            kind: 'real-world',
            prompt: { vi: 'Vừa ăn sáng xong, chú Ba đo đường huyết được 7,6 mmol/L. Chú so với khoảng lúc đói 3,9–6,4 rồi bảo: “Tôi bị tiểu đường rồi.” Con thấy chỗ nào chưa đúng? Chú nên làm gì?', en: 'Right after breakfast, Uncle Ba measures his blood glucose: 7.6 mmol/L. He compares it with the fasting range 3.9–6.4 and says, "I have diabetes." What is wrong with that, and what should he do?' },
            explain: { vi: 'Đọc một chỉ số phải biết nó đo lúc nào. 7,6 lớn hơn 6,4, nhưng 6,4 là mốc của lúc đói. Muốn biết chắc thì bác sĩ sẽ cho đo lại.', en: 'To read a result you must know when it was taken. 7.6 is above 6.4, but 6.4 is a fasting limit. To be sure, a doctor will arrange another test.' },
            model: { vi: 'Khoảng 3,9–6,4 mmol/L dùng cho lúc đói, còn chú vừa ăn xong nên đường huyết đang tăng tạm thời: không so như vậy được. Một lần đo cũng chưa đủ để biết có bệnh hay không. Chú nên kể với bác sĩ để được đo lại đúng cách, không tự mua thuốc hay tự nhịn ăn.', en: 'The range 3.9–6.4 mmol/L is for fasting, but he has just eaten, so his glucose is raised for a while: the comparison does not work. One reading also cannot show whether he has a disease. He should tell a doctor and be tested properly, not buy medicine or stop eating on his own.' },
            points: [
              { vi: 'Khoảng 3,9–6,4 là của lúc đói; sau bữa ăn đường huyết tăng tạm thời nên không so được.', en: 'The 3.9–6.4 range is for fasting; glucose rises for a while after a meal, so it cannot be compared.' },
              { vi: 'Một lần đo chưa đủ để kết luận có bệnh.', en: 'One reading is not enough to say someone has a disease.' },
              { vi: 'Gặp bác sĩ để đo lại đúng cách; không tự mua thuốc hay tự nhịn ăn.', en: 'See a doctor for a proper test; do not buy medicine or stop eating on your own.' }
            ]},
          {
            id: 'b8ho-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Ở bệnh viện, dịch truyền thường là nước muối 0,9% chứ không phải nước tinh khiết. Vì sao?', en: 'In hospital, a drip often uses 0.9% salt water rather than pure water. Why?' },
            explain: { vi: 'Tế bào sống được nhờ dịch quanh nó có nồng độ ổn định. Truyền dịch chỉ do nhân viên y tế làm, không tự truyền ở nhà.', en: 'Cells live well when the fluid around them stays at a steady strength. Only medical staff give drips; never try it at home.' },
            options: [
              { text: { vi: 'Vì nước tinh khiết có nhiều vi khuẩn hơn nước muối', en: 'Because pure water holds more germs than salt water does' }, feedback: { vi: 'Cả hai đều có thể được làm vô khuẩn. Điểm khác là nồng độ chất tan.', en: 'Both can be made sterile. The difference is how much is dissolved in them.' } },
              { text: { vi: 'Vì nước tinh khiết làm máu loãng, hại tế bào máu', en: 'Because pure water dilutes blood and harms its cells' }, correct: true, feedback: { vi: 'Máu loãng quá thì nước tràn vào tế bào máu làm chúng phồng và có thể vỡ. Nước muối 0,9% có nồng độ gần với máu.', en: 'If blood is too dilute, water rushes into blood cells and they swell and may burst. 0.9% salt water is close to blood in strength.' } },
              { text: { vi: 'Vì máu cần thật nhiều muối thì mới chảy được', en: 'Because blood needs a lot of salt before it can flow' }, feedback: { vi: 'Máu chảy nhờ tim bơm. Muối chỉ cần ở mức ổn định, không phải càng nhiều càng tốt.', en: 'Blood flows because the heart pumps it. Salt only needs to stay steady, not as high as possible.' } }
            ]
          },
          {
            id: 'b8ho-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Cô Hoa ngồi xe khách cả ngày. Tối đến, mắt cá hai chân hơi sưng, ấn nhẹ thấy lõm. Phần lớn chất lỏng ứ lại đó là dịch nào?', en: 'Ms Hoa sits on a coach all day. By evening both ankles are slightly puffy and dent when pressed. What is most of the fluid collected there?' },
            explain: { vi: 'Đi lại và kê chân lên giúp nước mô trở về mạch bạch huyết và mạch máu. Sưng một bên, đau, đỏ, kéo dài hoặc kèm khó thở thì phải đi khám ngay.', en: 'Walking and raising the feet help tissue fluid return to lymph and blood vessels. Swelling on one side, pain, redness, swelling that lasts, or trouble breathing needs a doctor at once.' },
            options: [
              { text: { vi: 'Nước mô, nằm giữa các tế bào', en: 'Tissue fluid between the cells' }, correct: true, feedback: { vi: 'Ngồi lâu làm nước từ máu thấm ra quanh tế bào ở chân nhiều hơn phần được đưa về.', en: 'During long sitting, more fluid seeps out of the blood around leg cells than is carried back.' } },
              { text: { vi: 'Mồ hôi đọng lại ở dưới da', en: 'Sweat trapped under the skin' }, feedback: { vi: 'Mồ hôi do tuyến mồ hôi đưa thẳng ra mặt da, không đọng thành chỗ sưng.', en: 'Sweat glands send sweat straight to the skin surface. It does not collect into a swelling.' } },
              { text: { vi: 'Nước tiểu chưa kịp thải ra', en: 'Urine not yet passed out' }, feedback: { vi: 'Nước tiểu chỉ có trong thận, ống dẫn, bóng đái và ống đái.', en: 'Urine is found only in the kidneys, ureters, bladder and urethra.' } }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ho-r1',
            front: { vi: 'Môi trường trong của cơ thể gồm ba loại dịch nào?', en: 'Which three fluids make up the internal environment?' },
            back: { vi: 'Máu trong mạch, nước mô quanh tế bào và bạch huyết trong mạch bạch huyết.', en: 'Blood in vessels, tissue fluid around cells, and lymph in lymph vessels.' }
          },
          {
            id: 'b8ho-r2',
            front: { vi: 'Cân bằng môi trường trong là gì?', en: 'What is homeostasis?' },
            back: { vi: 'Duy trì sự ổn định của môi trường trong (glucose, muối, urea, uric acid, pH máu khoảng 7,35–7,45...).', en: 'Maintaining stable internal conditions (glucose, salts, urea, uric acid, blood pH ~7.35–7.45).' }
          },
          {
            id: 'b8ho-r3',
            front: { vi: 'Khoảng tham khảo của glucose máu lúc đói ở người trưởng thành?', en: 'Adult reference range for fasting blood glucose?' },
            back: { vi: 'Khoảng 3,9 – 6,4 mmol/L (theo SGK; mỗi phòng xét nghiệm có thể khác). Từ 7,0 mmol/L trở lên thì bác sĩ sẽ cho đo lại.', en: 'About 3.9 – 6.4 mmol/L (from the textbook; each lab may differ). At 7.0 mmol/L or more, a doctor will test again.' }
          },
          {
            id: 'b8ho-r4',
            front: { vi: 'Khoảng tham khảo của uric acid máu ở người trưởng thành nam và nữ?', en: 'Adult reference range for blood uric acid in men and women?' },
            back: { vi: 'Nam: khoảng 210 – 420 μmol/L; Nữ: khoảng 150 – 350 μmol/L (theo SGK; mỗi phòng xét nghiệm có thể khác).', en: 'Male: about 210 – 420 μmol/L; Female: about 150 – 350 μmol/L (from the textbook; each lab may differ).' }
          },
          {
            id: 'b8ho-r5',
            front: { vi: 'Khi một kết quả xét nghiệm nằm ngoài khoảng tham khảo cần làm gì?', en: 'What should you do if a lab test is outside the reference range?' },
            back: { vi: 'Một lần đo không đủ chẩn đoán bệnh; cần gặp bác sĩ để kiểm tra và tư vấn, không tự dùng thuốc hay tự ý nhịn ăn.', en: 'One test cannot diagnose disease; see a doctor for review and never self-medicate or fast on your own.' }
          },
          {
            id: 'b8ho-r6',
            front: { vi: 'Vì sao pH máu cần giữ ổn định ở khoảng 7,35–7,45 (hơi kiềm)?', en: 'Why must blood pH stay steady around 7.35–7.45 (slightly alkaline)?' },
            back: { vi: 'Độ pH ổn định giúp enzyme và các tế bào trong cơ thể hoạt động bình thường, tránh rối loạn trao đổi chất.', en: 'Steady pH keeps enzymes and body cells working smoothly and prevents metabolic disruption.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

/* b8-fish-count - Hồ có bao nhiêu con cá? Bắt, đánh dấu, thả rồi bắt lại (Liên môn KHTN 8 Quần thể x Toán 8 Xác suất thực nghiệm).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 8 (Bài 42: Quần thể sinh vật) & Toán 8 Tập 2 (Bài 32: Xác suất thực nghiệm).
 * Mark-recapture method: Lincoln-Petersen estimator (Petersen, 1896; Lincoln, 1930, USDA Circular 118).
 * All school-pond counts and stocking scenarios are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0369a1', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#e0f2fe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', red: '#fee2e2' };

  function F(x, y, text, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }

  /* Hook figure: BEFORE decision (Rule 51) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 42, 'Ao cá trường học', 'School fish pond', 18, BLUE) +
    F(102, 118, 'N = ?', BLUE, 28) +
    B(102, 162, 'Không thể tát cạn', 'Cannot drain pond', 18, INK) +
    B(102, 202, '(số liệu giả sử)', '(assumed data)', 18, INK) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 42, 'Một mẻ lưới kéo', 'One net haul', 18, ORANGE) +
    B(298, 118, '50 con', '50 fish', 22, ORANGE) +
    B(298, 162, 'Đủ đoán cả ao?', 'Enough for total?', 18, RED) +
    B(298, 202, 'Cần cách nào?', 'Which method?', 18, INK), 250);

  /* Why fig 1: 2-round mark-recapture process (Rule 52: neutral, does not leak c1 formula or c2 rule) */
  var picMarkSteps = card(
    '<rect x="10" y="10" width="182" height="236" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(101, 38, 'Lần 1: Đánh dấu', 'Round 1: Mark', 18, ORANGE) +
    B(101, 100, 'M con', 'M fish', 22, ORANGE) +
    B(101, 148, 'Gắn dấu an toàn', 'Tag safely', 18, INK) +
    B(101, 198, 'Thả lại vào ao', 'Release to pond', 18, BLUE) +
    '<rect x="208" y="10" width="182" height="236" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(299, 38, 'Lần 2: Bắt lại', 'Round 2: Recapture', 18, BLUE) +
    F(299, 100, 'm / n', BLUE, 22) +
    B(299, 148, 'Bắt mẫu n con', 'Catch sample n', 18, INK) +
    B(299, 198, 'Đếm m con có dấu', 'Count m tagged', 18, ORANGE), 256);

  /* Why fig 2: 4 biological assumptions incl. equal catchability (Rule 62) */
  var picClosedPond = card(
    '<rect x="10" y="10" width="380" height="276" rx="12" fill="#f8fafc" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 34, 'Bốn điều kiện sinh học khi đo ao', 'Four ecological rules for accuracy', 18, GREEN) +
    '<rect x="24" y="52" width="352" height="48" rx="8" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="1.6"/>' +
    B(200, 82, '1. Dấu bền, không làm hại cá', '1. Durable, harmless marks', 18, ORANGE) +
    '<rect x="24" y="110" width="352" height="48" rx="8" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="1.6"/>' +
    B(200, 140, '2. Dễ bắt ngang cá không dấu', '2. Equal chance of recapture', 18, PURPLE) +
    '<rect x="24" y="168" width="352" height="48" rx="8" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="1.6"/>' +
    B(200, 198, '3. Đợi đủ lâu để cá trộn đều', '3. Wait long enough to mix', 18, BLUE) +
    '<rect x="24" y="226" width="352" height="48" rx="8" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="1.6"/>' +
    B(200, 256, '4. Quần thể đóng (không vào/ra)', '4. Closed pond (no fish in/out)', 18, GREEN), 296);

  /* Connect figure for p1: links m8-probability random sampling & b8-populations-communities distribution */
  var figConnect = card(
    '<rect x="14" y="14" width="372" height="96" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 44, 'Toán 8: Chọn mẫu ngẫu nhiên', 'Math 8: Random sampling', 18, PURPLE) +
    B(200, 84, 'Mẫu ngẫu nhiên là thế nào?', 'What makes a sample random?', 18, INK) +
    '<path d="M200 112 V140 M193 131 L200 140 L207 131" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
    '<rect x="14" y="144" width="372" height="96" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 174, 'KHTN 8: Phân bố trong ao', 'Science 8: Pond distribution', 18, GREEN) +
    B(200, 214, 'Thả cá ở góc ao, rồi kéo lưới ở đâu?', 'Release at a corner, then net where?', 18, INK), 254);

  /* Apply figure — neutral assumed pond survey (Rule 52) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="224" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="52" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Khảo sát ao nuôi số 2 (giả sử)', 'Pond #2 survey log (assumed)', 18, BLUE) +
    B(200, 94, 'Lần 1 đánh dấu thả lại: M = 60', 'Round 1 marked: M = 60', 18, ORANGE) +
    B(200, 144, 'Lần 2 bắt n = 80, có m = 12 dấu', 'Round 2: n = 80, m = 12 marked', 18, BLUE) +
    B(200, 194, 'Sức chứa khuyến nghị: 350 con', 'Recommended limit: 350 fish', 18, GREEN), 244);

  /* Summary concept map (480 x 620) — Rule 52: neutral topic overview, no practice answers */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ƯỚC LƯỢNG QUẦN THỂ CÁ', 'MARK–RECAPTURE FISH COUNT', { size: 19, weight: 800, fill: '#0c4a6e' });
    s += cell(10, 100, ORANGE) + B(122, 142, 'Hai lần thu mẫu', 'Two sample hauls', 18, ORANGE) +
      B(122, 200, 'Đánh dấu lần 1 (M)', 'Mark Round 1 (M)', 18, INK) +
      B(122, 256, 'Bắt lại lần 2 (n, m)', 'Recapture (n, m)', 18, ORANGE);
    s += cell(245, 100, PURPLE) + B(357, 142, 'Tỉ lệ Lincoln', 'Lincoln ratio', 18, PURPLE) +
      B(357, 200, 'Mẫu lưới với cả ao', 'Sample vs pond', 18, INK) +
      B(357, 256, 'N ≈ M · n ÷ m', 'N ≈ M · n ÷ m', 18, PURPLE);
    s += cell(10, 322, GREEN) + B(122, 364, 'Giả định sinh học', 'Ecology rules', 18, GREEN) +
      B(122, 422, 'Cách gắn dấu & trộn', 'Tagging & mixing', 18, INK) +
      B(122, 478, 'Tính đóng của ao', 'Pond isolation', 18, GREEN);
    s += cell(245, 322, BLUE) + B(357, 364, 'Đọc kết quả', 'Reading results', 18, BLUE) +
      B(357, 422, 'Ước lượng gần đúng', 'Approximate count', 18, INK) +
      B(357, 478, 'Đối chiếu sức chứa', 'Compare capacity', 18, BLUE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="3"/>' +
      B(240, 582, 'Ước lượng khoa học không cần tát cạn ao!', 'Scientific counting without draining the pond!', 18, BLUE);
    return s + '</svg>';
  })();

  var kpRatio = card(B(200, 66, 'Đặt tỉ lệ thực nghiệm M / N ≈ m / n', 'Match ratios M / N ≈ m / n', 18, PURPLE) +
    B(200, 136, 'Ước lượng N ≈ (M × n) ÷ m', 'Estimate N ≈ (M × n) ÷ m', 18, INK), 210);
  var kpInverse = card(B(200, 66, 'Quan sát tỉ lệ cá có dấu bắt lại', 'Check the recaptured marked share', 18, ORANGE) +
    B(200, 136, 'Phản ánh độ đông của đàn cá', 'Reflects how crowded the pond is', 18, INK), 210);
  var kpRules = card(B(200, 66, 'Kiểm tra đủ 4 giả định sinh học', 'Verify all 4 ecological assumptions', 18, GREEN) +
    B(200, 136, 'Trước khi tin vào kết quả đo', 'Before trusting the estimated count', 18, INK), 210);
  var kpSample = card(B(200, 66, 'Đọc kết quả ước lượng', 'Reading an estimate', 18, BLUE) +
    B(200, 136, 'Dùng tham khảo quản lí ao nuôi', 'Guides practical pond management', 18, INK), 210);

  KL.registerLesson({
    id: 'b8-fish-count',
    version: 1,
    minutes: 22,
    summary: {
      vi: 'Làm sao ước lượng số cá trong ao mà không tát cạn nước bằng cách bắt, đánh dấu, thả rồi bắt lại?',
      en: 'How can you estimate fish in a pond without draining it using mark–recapture sampling?'
    },

    terms: [
      { vi: 'bắt – đánh dấu – bắt lại', en: 'mark–recapture', note: { vi: 'phương pháp Lincoln–Petersen dùng tỉ lệ cá thể có dấu ở lần bắt 2 để ước lượng kích thước quần thể động vật di chuyển', en: 'Lincoln–Petersen method using the recaptured marked ratio to estimate mobile population size' } },
      { vi: 'quần thể đóng', en: 'closed population', note: { vi: 'quần thể không có cá thể nhập cư, xuất cư, sinh thêm hay chết đi đáng kể giữa hai lần thu mẫu', en: 'a population with no significant migration, births, or deaths between capture rounds' } },
      { vi: 'ước lượng Lincoln–Petersen', en: 'Lincoln–Petersen estimator', note: { vi: 'công thức N ≈ M · n ÷ m từ tỉ lệ đánh dấu ban đầu M và mẫu bắt lại (m có dấu trong n con)', en: 'formula N ≈ M · n ÷ m from initial marked count M and recapture sample (m marked of n)' } },
      { vi: 'sức chứa môi trường', en: 'carrying capacity', note: { vi: 'số lượng cá thể tối đa mà ao hồ có thể nuôi sống khỏe mạnh mà không thiếu thức ăn và oxygen', en: 'maximum population a pond can support sustainably without oxygen or food shortage' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Xác suất thực nghiệm và ứng dụng (Toán 8)', en: 'Experimental probability and its uses (Maths 8)' },
        url: 'https://www.youtube.com/watch?v=Yz8ZTJb_oXY' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 8 Bài 42: Quần thể sinh vật', en: 'Science 8 Lesson 42: Populations' },
        url: 'https://www.youtube.com/watch?v=LH9fN2oiwJ8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Quần thể sinh vật gồm một loài hay nhiều loài?', en: 'Is a population one species or many?' },
        url: 'https://www.youtube.com/watch?v=iHHIOYmuw7I' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ước lượng quần thể Lincoln-Petersen (tiếng Anh)', en: 'Mark and recapture Lincoln Petersen index explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('mark and recapture Lincoln Petersen index population size middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Xác suất thực nghiệm và cỡ mẫu ước lượng (tiếng Anh)', en: 'Capture recapture sampling bias and sample size' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('capture recapture assumptions bias sample size ecology') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Câu lạc bộ sinh học kéo một mẻ lưới bắt được 50 con cá rô phi trong ao trường rồi thả lại (số liệu giả sử). Không ai được tát cạn ao vì sẽ làm chết sinh vật.',
          en: 'The biology club nets 50 tilapia from the school pond and releases them (assumed). Draining the pond is forbidden because it harms wildlife.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Ao cá chưa rõ tổng số N và một mẻ lưới bắt được 50 con cá rô phi (giả sử).', en: 'Pond with unknown total N beside one net haul of 50 tilapia (assumed).' }
        },
        prompt: { vi: 'Chỉ biết một mẻ lưới bắt được 50 con cá, làm cách nào khoa học để ước lượng cả ao có khoảng bao nhiêu con?', en: 'Knowing only one haul caught 50 fish, what scientific way can estimate the total fish in the pond?' },
        options: [
          { text: { vi: 'Đánh dấu một nhóm, thả rồi bắt lại xem tỉ lệ dấu', en: 'Mark a group, release, then check marked share' } },
          { text: { vi: 'Kết luận ngay cả ao chỉ có đúng 50 con bằng số cá vừa bắt được', en: 'Conclude the whole pond holds exactly 50 fish from that single net' } },
          { text: { vi: 'Nhân đôi số 50 thành 100 con vì mẻ lưới lúc nào cũng bắt đúng nửa ao', en: 'Double 50 to 100 because a net always catches exactly half a pond' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Bắt – đánh dấu – thả – bắt lại!** Tỉ lệ cá có dấu ở mẻ lưới lần 2 giúp ta suy ngược kích thước cả quần thể cá mà không cần tát cạn ao.',
          en: '**Mark–recapture sampling!** The marked share in the second net lets us infer the whole pond’s population without draining it.'
        }
      },

      explore: {
        intro: {
          vi: 'Ở lần 1, câu lạc bộ đã đánh dấu an toàn 40 con cá rô phi rồi thả lại ao 1 tuần (giả sử). Hãy thả lưới lần 2 và tự ước lượng tổng số cá trước khi mở đáp án.',
          en: 'In Round 1, the club safely marked 40 tilapia and let them mix for a week (assumed). Cast the second net and estimate the total before unlocking the true count.'
        },
        widget: 'b8-fish-count/pond-capture-lab',
        tasks: [
          { id: 'cast-net', auto: true, text: { vi: 'Bấm "Thả lưới bắt mẫu (50 con)" để đếm số cá mang dấu cam trong mẻ lưới lần 2.', en: 'Click "Cast net (50 fish)" to count how many fish carry orange marks in Round 2.' } },
          { id: 'predict-total', auto: true, text: { vi: 'Từ tỉ lệ cá có dấu vừa đếm, chọn ước lượng tổng số cá trong ao để mở khóa số thật.', en: 'From the marked share you counted, pick your estimate of total pond fish to unlock the true count.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Khi động vật bơi lội liên tục không thể đếm từng con, các nhà sinh thái học kết hợp xác suất thực nghiệm (Toán 8) với đặc điểm quần thể (KHTN 8) theo phương pháp Lincoln–Petersen.',
            en: 'When animals keep moving and cannot be counted one by one, ecologists combine experimental probability (Math 8) with population rules (Science 8) via Lincoln–Petersen sampling.'
          } },
          { type: 'chain', title: { vi: 'Quy trình hai lần bắt và điều kiện sinh học', en: 'Two-round sampling and ecological rules' }, items: [
            { svg: picMarkSteps, alt: { vi: 'Lần 1 đánh dấu M con cá an toàn rồi thả lại ao; lần 2 bắt mẫu n con và đếm m con có dấu.', en: 'Round 1 safely marks M fish and releases them; Round 2 samples n fish and counts m marked.' },
              text: { vi: 'Lần 1 đánh dấu **M** con rồi thả lại; sau khi trộn đều, lần 2 bắt **n** con và đếm **m** con có dấu.', en: 'Round 1 marks **M** fish and releases them; after mixing, Round 2 catches **n** fish and counts **m** marked.' } },
            { svg: picClosedPond, alt: { vi: 'Bốn điều kiện sinh học: dấu bền an toàn, cá có dấu dễ bắt như cá không dấu, đợi trộn đều, và quần thể đóng.', en: 'Four ecological rules: safe durable marks, equal catchability, mixing time, and a closed pond.' },
              text: { vi: 'Đủ **4 điều kiện**: dấu bền an toàn, **cá có dấu bị bắt dễ như cá không dấu**, trộn đều, ao đóng.', en: 'Keep **4 rules**: safe durable marks, **marked fish caught as easily as unmarked**, even mixing, and a closed pond.' } }
          ] },
          { type: 'check', question: { id: 'b8fc-c1', type: 'mcq',
            prompt: { vi: 'Sau khi cá có dấu trộn đều trong ao, tỉ lệ nào dùng để ước lượng tổng số cá N của cả ao (phương pháp Lincoln–Petersen)?', en: 'Once marked fish mix evenly in the pond, which proportion estimates total fish N (Lincoln–Petersen method)?' },
            options: [
              { text: { vi: 'Tỉ lệ có dấu trong mẫu (m/n) xấp xỉ tỉ lệ cả ao (M/N)', en: 'Marked share in net (m/n) approximates pond share (M/N)' }, correct: true, feedback: { vi: 'Chuẩn! Từ m/n ≈ M/N ta suy ra ngay công thức ước lượng N ≈ (M × n) ÷ m.', en: 'Spot on! Setting m/n ≈ M/N directly yields N ≈ (M × n) ÷ m.' } },
              { text: { vi: 'Tổng số cá cả ao luôn bằng M + n + m', en: 'Total pond fish always equals M + n + m' }, feedback: { vi: 'M + n + m chỉ là cộng số cá trong hai lần bắt, không phản ánh phần cá chưa từng mắc lưới.', en: 'M + n + m only adds captured fish and ignores fish never netted.' } },
              { text: { vi: 'Tổng số cá cả ao bằng đúng số cá không có dấu (n − m)', en: 'Total pond fish equals unmarked fish in net 2 (n − m)' }, feedback: { vi: 'n − m chỉ là số cá chưa có dấu nằm trong mẻ lưới lần 2, không phải cả ao.', en: 'n − m counts only unmarked fish inside the second net, not the whole pond.' } },
              { text: { vi: 'Tổng số cá cả ao luôn bằng M × m ÷ n', en: 'Total pond fish always equals M × m ÷ n' }, feedback: { vi: 'Nhân ngược m/n sẽ cho số nhỏ hơn cả M! Đúng phải là N ≈ M × n ÷ m.', en: 'Multiplying by m/n gives a number smaller than M! It must be N ≈ M × n ÷ m.' } }
            ],
            explain: { vi: 'Xác suất thực nghiệm gặp cá có dấu trong mẫu (m/n) xấp xỉ tỉ lệ cá có dấu của cả ao (M/N), nên N ≈ (M × n) ÷ m (Petersen 1896; Lincoln 1930).', en: 'Experimental probability of catching a marked fish (m/n) approximates the pond’s marked fraction (M/N), so N ≈ (M × n) ÷ m (Petersen 1896; Lincoln 1930).' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Cách kiểm tra nhanh:** Kết quả N ước lượng luôn phải lớn hơn hoặc bằng tổng số cá khác nhau đã từng bắt được (M + n − m).',
            en: '**Quick sanity check:** Estimated N must always be at least as large as the distinct fish actually caught (M + n − m).'
          } },
          { type: 'check', question: { id: 'b8fc-c2', type: 'mcq',
            prompt: { vi: 'Giữ nguyên M và n, nếu lần 2 bắt lại càng ÍT cá có dấu (m nhỏ), tổng số cá N sẽ ra sao?', en: 'With fixed M and n, what does catching FEWER marked fish (smaller m) suggest about total N?' },
            options: [
              { text: { vi: 'Ao có càng ÍT cá hơn vì cá có dấu biến mất hết', en: 'The pond has FEWER fish because marked fish vanished' }, feedback: { vi: 'Ngược lại! Cá có dấu bị hòa lẫn giữa rất nhiều cá chưa đánh dấu nên mới khó gặp lại.', en: 'The opposite! Marked fish are diluted among many unmarked fish, making them rarer.' } },
              { text: { vi: 'Ao có càng NHIỀU cá hơn do dấu bị pha loãng', en: 'The pond has MORE fish due to dilution' }, correct: true, feedback: { vi: 'Đúng! Trong công thức N ≈ M · n ÷ m, mẫu số m càng nhỏ thì ước lượng N càng lớn.', en: 'Right! In N ≈ M · n ÷ m, a smaller denominator m yields a larger estimated total N.' } },
              { text: { vi: 'Tổng số cá N không hề phụ thuộc vào số cá có dấu m', en: 'Total fish N does not depend on marked count m at all' }, feedback: { vi: 'm là dữ liệu cốt lõi đo mức độ pha loãng của nhóm cá đánh dấu trong ao.', en: 'm is the key measure of how diluted the marked group is.' } },
              { text: { vi: 'Tổng số cá trong ao chắc chắn đúng bằng 40 con', en: 'Total fish in the pond must be exactly 40' }, feedback: { vi: 'Nếu cả ao chỉ có 40 con thì 100% cá bắt lại lần 2 đều phải có dấu.', en: 'If the pond held only 40 fish, 100% of Round 2 captures would be marked.' } }
            ],
            explain: { vi: 'Khi m nhỏ đi (giữ nguyên M và n), tỉ lệ cá có dấu bị pha loãng thấp hơn, nghĩa là đàn cá chưa đánh dấu đông hơn và tổng N lớn hơn.', en: 'A smaller m (for fixed M and n) means stronger dilution by unmarked fish, indicating a larger total population N.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: hai lần thu mẫu, tỉ lệ Lincoln-Petersen, giả định sinh học và cách đọc kết quả.', en: 'Four-box map: two sample hauls, Lincoln-Petersen ratio, ecological rules, and reading results.' },
          caption: { vi: 'Kết nối xác suất thực nghiệm với sinh thái học quần thể để ước lượng đàn cá an toàn.', en: 'Connecting experimental probability with population ecology for safe fish estimates.' }
        },
        keyPoints: [
          { svg: kpRatio, alt: { vi: 'Đặt tỉ lệ thực nghiệm m/n xấp xỉ M/N để tính N.', en: 'Match experimental ratio m/n to M/N to estimate N.' },
            text: { vi: 'Đặt M/N ≈ m/n để ước lượng N ≈ M · n ÷ m.', en: 'Use M/N ≈ m/n to estimate N ≈ M · n ÷ m.' } },
          { svg: kpInverse, alt: { vi: 'Quan sát tỉ lệ gặp lại cá có dấu để suy ra độ đông của ao.', en: 'Observe the recaptured marked share to gauge pond size.' },
            text: { vi: 'Tỉ lệ gặp lại dấu phản ánh độ đông của đàn cá.', en: 'Recaptured mark share reflects pond crowding.' } },
          { svg: kpRules, alt: { vi: 'Kiểm tra đủ 4 giả định sinh học trước khi tin kết quả đo.', en: 'Check all 4 ecological assumptions before trusting results.' },
            text: { vi: 'Luôn rà đủ 4 giả định sinh học trước khi tính.', en: 'Check all 4 ecological rules before estimating.' } },
          { svg: kpSample, alt: { vi: 'Đọc kết quả ước lượng để quản lí ao nuôi.', en: 'Reading an estimate to manage the pond.' },
            text: { vi: 'Dùng kết quả ước lượng để quản lí ao.', en: 'Use the estimate to manage the pond.' } }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: { vi: 'Bài Quần thể và quần xã sinh vật ôn lại khái niệm kích thước quần thể và mật độ cá thể.', en: 'Populations and communities reviews population size and density.' } },
          { lesson: 'm8-probability', note: { vi: 'Bài Xác suất thực nghiệm ôn lại tỉ số k/n tiến gần xác suất thật khi số lần thử lớn.', en: 'Experimental probability reviews how k/n approaches true probability as trials grow.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b8fc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Sơ đồ nối chọn mẫu ngẫu nhiên của Toán 8 với phân bố cá trong ao của KHTN 8.', en: 'Diagram linking Math 8 random sampling to Science 8 fish distribution in the pond.' }
            },
            prompt: { vi: 'Nối bài Quần thể sinh vật và Xác suất thực nghiệm: vì sao sau khi thả cá có dấu ở một góc ao, nhóm phải đợi vài ngày rồi mới kéo lưới lần 2?', en: 'Linking Populations and Experimental Probability: after releasing marked fish at one corner, why must the team wait a few days before netting Round 2?' },
            options: [
              { text: { vi: 'Để cá có dấu trộn đều khắp ao, mẫu mới ngẫu nhiên', en: 'So marked fish mix evenly for a random sample' }, correct: true, feedback: { vi: 'Chuẩn! Khi cá bơi phân tán đều khắp ao, mọi con đều có cơ hội mắc lưới ngang nhau như phép chọn mẫu ngẫu nhiên trong Toán 8.', en: 'Spot on! Once marked fish spread throughout the pond, every fish has an equal chance of being netted just like random sampling in Math 8.' } },
              { text: { vi: 'Để cá có dấu kịp đẻ thêm thật nhiều cá con mang sẵn dấu cam', en: 'So marked fish can breed extra babies born with orange marks' }, feedback: { vi: 'Dấu gắn ngoài không di truyền sang cá con, và ta cần ao ổn định không sinh thêm nhiều giữa hai lần đo.', en: 'External tags are not inherited, and we want minimal births between captures.' } },
              { text: { vi: 'Để cá không có dấu bơi hết lên bờ cho dễ đếm hơn bằng mắt thường', en: 'So unmarked fish swim onto land and become easy to count by eye' }, feedback: { vi: 'Cá sống dưới nước không thể lên bờ; thời gian chờ là để cá có dấu hòa lẫn đều vào cả đàn.', en: 'Fish stay underwater; waiting lets marked fish blend evenly into the whole school.' } },
              { text: { vi: 'Để mực đánh dấu bay màu hoàn toàn trước khi nhóm kéo lưới lần 2', en: 'So the marking ink fades completely before the second net haul' }, feedback: { vi: 'Ngược lại, dấu phải còn bền rõ suốt thời gian đo để lần 2 nhận diện đúng cá đã đánh dấu.', en: 'The opposite—marks must remain clear through Round 2 so recaptures are identified.' } }
            ],
            explain: { vi: 'Đợi cá bơi trộn đều khắp ao giúp mẻ lưới lần 2 là mẫu ngẫu nhiên đại diện cho cả quần thể, không bị tụ cục ngay tại góc vừa thả.', en: 'Waiting lets marked fish disperse evenly across the pond so Round 2 is a representative random sample rather than clustered at the release spot.' } },

          { id: 'b8fc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở ao thực hành (giả sử sức chứa tối đa 220 con), nhóm đánh dấu M = 30 con lần 1; một tuần sau bắt n = 60 con thấy m = 10 con có dấu. Ước lượng cả ao có bao nhiêu con cá để xem đã quá tải chưa?', en: 'In the practice pond (assumed max capacity 220 fish), the team marks M = 30 in Round 1; a week later they catch n = 60 with m = 10 marked. Estimate total fish to check if the pond is overcrowded.' },
            answer: 180, tolerance: 0, unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              { value: 90, feedback: { vi: '90 là tổng M + n (30 + 60); hãy dùng công thức tỉ lệ N ≈ (M × n) ÷ m.', en: '90 is just M + n (30 + 60); use the ratio N ≈ (M × n) ÷ m.' } },
              { value: 18, feedback: { vi: 'Kiểm tra lại phép tính: 30 × 60 = 1 800, rồi chia 10 được 180 con.', en: 'Recheck: 30 × 60 = 1,800, divided by 10 equals 180 fish.' } }
            ],
            wrongFeedback: { vi: 'Áp dụng N ≈ (M × n) ÷ m = (30 × 60) ÷ 10.', en: 'Apply N ≈ (M × n) ÷ m = (30 × 60) ÷ 10.' },
            explain: { vi: 'N ≈ (30 × 60) ÷ 10 = 180 con. Vì 180 < 220 con nên ao chưa vượt sức chứa khuyến nghị.', en: 'N ≈ (30 × 60) ÷ 10 = 180 fish. Since 180 < 220, the pond is not yet overcrowded.' } },

          { id: 'b8fc-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Một nhóm buộc hạt nhựa nặng vào vây cá để đánh dấu khiến cá có dấu bơi chậm hơn và dễ mắc lưới hơn hẳn cá không dấu. Cách làm này vi phạm giả định nào của phương pháp Lincoln–Petersen?', en: 'A team ties heavy plastic beads onto fish fins, making marked fish swim slower and get netted much more easily than unmarked fish. Which Lincoln–Petersen assumption does this break?' },
            options: [
              { text: { vi: 'Xác suất mắc lưới của mọi con cá phải ngang nhau', en: 'Every fish must share an equal chance of netting' }, correct: true, feedback: { vi: 'Chính xác! Thẻ nặng làm cá có dấu dễ mắc lưới hơn cá thường, phá vỡ giả định xác suất bị bắt lại ngang nhau và làm lệch kết quả.', en: 'Exact! Heavy tags make marked fish easier to catch, breaking equal catchability and biasing the estimate.' } },
              { text: { vi: 'Số cá đánh dấu M ở lần 1 luôn phải lớn hơn tổng số cá cả ao', en: 'Initial marked count M must always exceed the whole pond total' }, feedback: { vi: 'M chỉ là một nhóm nhỏ trong ao; điều bị vi phạm ở đây là dấu làm thay đổi khả năng bị bắt của cá.', en: 'M is only a subset of the pond; the real violation is changing how easily marked fish are caught.' } },
              { text: { vi: 'Ao cá phải được tát cạn hoàn toàn trước khi gắn thẻ đánh dấu', en: 'The pond must be drained completely before attaching any marks' }, feedback: { vi: 'Phương pháp này dùng để tránh tát cạn ao; vấn đề ở đây là hạt nặng làm cá bơi chậm bất thường.', en: 'The whole point is avoiding draining; the error is using heavy beads that slow fish down.' } },
              { text: { vi: 'Lần bắt thứ hai chỉ được phép kéo lưới vào đúng buổi tối muộn', en: 'The second net haul is only allowed late at night in the dark' }, feedback: { vi: 'Thời điểm kéo lưới không phải lỗi; lỗi nằm ở việc dấu nặng làm cá có dấu dễ mắc lưới hơn cá thường.', en: 'Time of day is not the flaw; heavy tags bias recapture probability.' } }
            ],
            explain: { vi: 'Dấu đánh dấu phải nhẹ và an toàn để cá có dấu có cơ hội bị bắt lại ngang bằng cá không dấu; nếu dấu làm cá bơi chậm hoặc sợ lưới né tránh thì kết quả đều bị sai lệch.', en: 'Marks must be light and harmless so marked and unmarked fish have equal catchability; tags that slow fish down or make them net-shy skew the estimate.' } },

          { id: 'b8fc-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nhóm A đánh dấu 40 con rồi bắt 50 con thấy 8 con có dấu; nhóm B ở ao khác cũng đánh dấu 40 con, bắt 50 con chỉ thấy 4 con có dấu. Nam bảo: "Ao B ít cá có dấu hơn nên tổng số cá ở ao B ít hơn ao A." Nam nhầm ở đâu?', en: 'Group A marks 40 and recaptures 8 of 50; Group B at another pond marks 40 and recaptures only 4 of 50. Nam says: "Pond B has fewer marked fish, so Pond B has fewer total fish." Where is Nam wrong?' },
            options: [
              { text: { vi: 'Ao B có m nhỏ hơn một nửa nên ước lượng N lớn gấp đôi ao A', en: 'Pond B has half the m, so its estimated N is twice Pond A' }, correct: true, feedback: { vi: 'Chính xác! Ao A ước lượng 250 con, còn ao B là (40 × 50) ÷ 4 = 500 con — đông gấp đôi ao A.', en: 'Exact! Pond A estimates 250 fish while Pond B gives (40 × 50) ÷ 4 = 500—twice as many.' } },
              { text: { vi: 'Hai ao có cùng M = 40 và n = 50 nên tổng số cá phải bằng nhau', en: 'Both ponds share M = 40 and n = 50 so totals must match' }, feedback: { vi: 'Tỉ lệ gặp lại m/n khác nhau hẳn (8/50 so với 4/50), cho thấy mật độ pha loãng khác nhau.', en: 'The recapture ratios differ sharply (8/50 vs 4/50), showing very different population sizes.' } },
              { text: { vi: 'Ao B chắc chắn chỉ có đúng 4 con cá sống dưới nước', en: 'Pond B must contain only 4 living fish in total' }, feedback: { vi: '4 chỉ là số cá có dấu gặp lại trong mẻ lưới 50 con, không phải tổng số cá.', en: '4 is just the marked fish recaptured out of 50, not the pond total.' } },
              { text: { vi: 'Không thể so sánh hai ao nếu chưa tát cạn cả hai ao đó', en: 'Two ponds can never be compared without draining both' }, feedback: { vi: 'Phương pháp Lincoln–Petersen chính là cách so sánh kích thước quần thể mà không cần tát cạn ao.', en: 'Lincoln–Petersen sampling is specifically designed to compare populations without draining.' } }
            ],
            explain: { vi: 'Cùng M = 40 và n = 50, ao B chỉ gặp m = 4 con có dấu cho N ≈ 500 con, gấp đôi ao A (m = 8, N ≈ 250 con).', en: 'With M = 40 and n = 50, Pond B’s m = 4 gives N ≈ 500 fish—double Pond A’s 250.' } },

          { id: 'b8fc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ở thí nghiệm đầu bài, ao có đúng 262 con cá thật nhưng công thức Lincoln–Petersen từ mẻ lưới 50 con lại ra ước lượng khoảng 250 con. Vì sao hai con số này chênh nhau một chút?', en: 'In the opening lab, the pond truly holds 262 fish, yet the Lincoln–Petersen formula from a 50-fish haul estimates about 250. Why do the two numbers differ slightly?' },
            options: [
              { text: { vi: 'Mỗi mẻ lưới ngẫu nhiên có dao động nhỏ, chỉ ra gần đúng', en: 'Random hauls vary slightly, giving an approximation' }, correct: true, feedback: { vi: 'Chuẩn! Bắt mẫu ngẫu nhiên luôn có dao động tự nhiên quanh giá trị thật, nên ước lượng cho con số gần đúng chứ không trùng khít tuyệt đối.', en: 'Spot on! Random sampling naturally fluctuates around the true count, so estimates are close approximations rather than exact counts.' } },
              { text: { vi: 'Vì 12 con cá đã biến mất vĩnh viễn ngay lúc nhóm vừa tính toán', en: 'Because 12 fish vanished permanently the moment we calculated' }, feedback: { vi: 'Số cá thật trong ao không thay đổi; sự chênh lệch chỉ là sai số ngẫu nhiên của phép lấy mẫu.', en: 'The real fish count stayed 262; the gap is normal sampling variation.' } },
              { text: { vi: 'Vì công thức Lincoln–Petersen sai và không bao giờ dùng được', en: 'Because the Lincoln–Petersen formula is broken and unusable' }, feedback: { vi: '250 so với 262 chỉ lệch dưới 5%, rất hữu ích khi không thể đếm từng con cá dưới ao.', en: '250 vs 262 is under 5% error—very useful when draining a pond is impossible.' } },
              { text: { vi: 'Vì nhóm quên cộng thêm 12 con cá đánh dấu vào tổng số cá thật', en: 'Because the team forgot to add 12 marked fish to the true count' }, feedback: { vi: 'Ta không biết số thật là 262 khi đo ngoài thực tế; chênh lệch là do ngẫu nhiên khi kéo lưới.', en: 'In real fieldwork the true count is unknown; the small gap comes from random netting.' } }
            ],
            explain: { vi: 'Phương pháp bắt – đánh dấu – bắt lại là phép ước lượng thống kê: mỗi mẻ lưới ngẫu nhiên có dao động nhỏ nên kết quả thường gần đúng chứ hiếm khi trùng khít số thật.', en: 'Mark–recapture is a statistical estimate: natural variation in each random haul means the calculated value approximates rather than exactly equals the true count.' } },

          { id: 'b8fc-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giữa lần bắt 1 và lần bắt 2, mưa bão lớn làm nước ao dâng tràn nối thông ra con kênh bên ngoài. Điều kiện nào của phương pháp bắt – đánh dấu – bắt lại đã bị phá vỡ?', en: 'Between Round 1 and Round 2, heavy rain floods the pond into a nearby canal. Which assumption of mark–recapture sampling is broken?' },
            options: [
              { text: { vi: 'Điều kiện quần thể đóng (cá có thể bơi thoát ra hoặc nhập vào)', en: 'The closed-population rule (fish can leave or enter freely)' }, correct: true, feedback: { vi: 'Đúng! Khi ao thông ra kênh, cá đánh dấu có thể bơi ra ngoài còn cá lạ từ kênh bơi vào, làm sai lệch tỉ lệ m/n.', en: 'Right! Flooded connections let marked fish escape and unmarked canal fish enter, biasing m/n.' } },
              { text: { vi: 'Điều kiện số lượng lưới đánh cá phải làm bằng sợi kim loại', en: 'The rule that fishing nets must be woven from metal wire' }, feedback: { vi: 'Lưới nên mềm để không làm trầy xước cá; vấn đề ở đây là ao không còn khép kín.', en: 'Nets should be soft to protect fish; the real issue is the pond is no longer closed.' } },
              { text: { vi: 'Điều kiện chỉ được đo số lượng cá vào đúng ngày trời nắng gắt', en: 'The rule that fish counts only work on hot sunny days' }, feedback: { vi: 'Thời tiết không cấm đo, miễn là ao không tràn nối thông với nguồn nước khác.', en: 'Weather itself is fine as long as the pond stays isolated.' } },
              { text: { vi: 'Điều kiện mỗi con cá rô phi phải có kích thước dài đúng bằng nhau', en: 'The rule that every tilapia must have the exact same length' }, feedback: { vi: 'Quần thể tự nhiên luôn có nhiều cỡ tuổi khác nhau; điều bị phá vỡ là tính đóng của ao.', en: 'Natural populations vary in size; what broke is the closed-pond assumption.' } }
            ],
            explain: { vi: 'Khi ao tràn thông ra kênh, quần thể không còn là quần thể đóng nữa (có cá di cư ra vào), nên tỉ lệ m/n không còn phản ánh đúng quần thể ban đầu.', en: 'Once floodwater links the pond to a canal, migration breaks the closed-population assumption so m/n no longer reflects the original stock.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Dùng số liệu khảo sát ao nuôi số 2 (giả sử) ở trên để tính toán và đưa ra quyết định quản lí ao cá.',
          en: 'Use the assumed Pond #2 survey log above to calculate and make pond-management decisions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Khảo sát ao nuôi số 2 giả sử: M bằng 60, n bằng 80, m bằng 12, sức chứa khuyến nghị 350 con.', en: 'Assumed Pond #2 log: M = 60, n = 80, m = 12, recommended capacity 350 fish.' }
        },
        questions: [
          { id: 'b8fc-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở ao nuôi số 2 (giả sử sức chứa khuyến nghị 350 con), lần 1 đánh dấu M = 60 con; một tuần sau bắt n = 80 con thấy m = 12 con có dấu. Ước lượng tổng số cá N trong ao để xem có nên thả thêm cá giống không?', en: 'In Pond #2 (assumed recommended limit 350 fish), M = 60 are marked; a week later n = 80 are caught with m = 12 marked. Estimate total fish N to decide whether to stock more fingerlings.' },
            answer: 400, tolerance: 0, unit: { vi: 'con', en: 'fish' },
            commonErrors: [
              { value: 140, feedback: { vi: '140 là tổng 60 + 80; hãy dùng tỉ lệ Lincoln–Petersen N ≈ (60 × 80) ÷ 12.', en: '140 is 60 + 80; apply the Lincoln–Petersen ratio N ≈ (60 × 80) ÷ 12.' } },
              { value: 300, feedback: { vi: 'Kiểm tra lại phép tính: 60 × 80 = 4 800, rồi chia 12 được 400 con.', en: 'Recheck: 60 × 80 = 4,800, divided by 12 equals 400 fish.' } }
            ],
            wrongFeedback: { vi: 'Tính N ≈ (M × n) ÷ m = (60 × 80) ÷ 12.', en: 'Compute N ≈ (M × n) ÷ m = (60 × 80) ÷ 12.' },
            explain: { vi: 'N ≈ (60 × 80) ÷ 12 = 400 con. Vì 400 > 350 con nên ao đã vượt sức chứa khuyến nghị — không nên thả thêm cá giống để tránh thiếu oxygen.', en: 'N ≈ (60 × 80) ÷ 12 = 400 fish. Since 400 > 350, the pond exceeds capacity—do not add more fingerlings.' } },

          { id: 'b8fc-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở ao số 2, nhóm ước lượng được khoảng 400 con, vượt sức chứa khuyến nghị 350 con. Sau đó nhóm phát hiện nhiều miếng dán đánh dấu đã bong khỏi cá trước lần bắt thứ hai. Nhóm nên làm gì trước khi quyết định?', en: 'In pond #2 the team estimated about 400 fish, above the 350-fish limit. Then they found that many tags had fallen off the fish before the second catch. What should they do before deciding?' },
            options: [
              { text: { vi: 'Làm lại với dấu bền hơn, vì số 400 có thể quá cao', en: 'Redo with lasting marks; 400 may be too high' }, correct: true, feedback: { vi: 'Đúng! Dấu bong làm số cá có dấu bắt lại (m) ít hơn thực tế, nên N tính ra bị cao hơn số thật. Cần đo lại rồi mới kết luận ao quá đông.', en: 'Right! Lost tags make the recaught marked count (m) too small, so the computed N comes out too high. Measure again before calling the pond overcrowded.' } },
              { text: { vi: 'Giữ số 400, vì dấu bong không làm đổi kết quả', en: 'Keep 400; lost tags do not change the result' }, feedback: { vi: 'Dấu bong làm m nhỏ đi, mà m nằm ở mẫu số của N ≈ M·n/m, nên N bị đội lên.', en: 'Lost tags shrink m, and m is the divisor in N ≈ M·n/m, so N gets inflated.' } },
              { text: { vi: 'Hạ ngay ước lượng xuống 200 con cho an toàn', en: 'Cut the estimate to 200 fish to be safe' }, feedback: { vi: 'Không biết bao nhiêu dấu đã bong thì không thể tự đoán một số mới. Phải đo lại.', en: 'Without knowing how many tags fell off, you cannot just pick a new number. Measure again.' } },
              { text: { vi: 'Thả thêm cá giống, vì ao chắc chắn còn chỗ', en: 'Stock more fingerlings; there must be room' }, feedback: { vi: 'Số thật có thể thấp hơn 400 nhưng vẫn chưa biết có dưới 350 không. Chưa đủ căn cứ để thả thêm.', en: 'The true count may be below 400, but we do not know if it is below 350. There is no basis yet to add fish.' } }
            ],
            explain: { vi: 'Phương pháp chỉ đúng khi dấu còn nguyên tới lần bắt thứ hai. Dấu bong làm m nhỏ đi nên N ≈ M·n/m bị cao hơn thực tế. Cách xử lí đúng là đánh dấu lại bằng cách bền hơn, không làm hại cá, rồi đo lại trước khi quyết định thả thêm hay bớt cá.', en: 'The method only works if marks last until the second catch. Lost tags make m too small, so N ≈ M·n/m comes out too high. The right move is to re-mark in a lasting way that does not harm the fish, then measure again before deciding to add or remove fish.' } },

          { id: 'b8fc-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở ao nuôi số 2, nhóm vừa thả 60 con cá có dấu ở góc cầu gỗ lúc 8 giờ sáng. Kế hoạch kéo lưới lần 2 nào dưới đây giúp ước lượng N đáng tin cậy nhất?', en: 'At Pond #2, the team just released 60 marked fish by the wooden pier at 8 a.m. Which Round 2 netting plan gives the most reliable estimate of N?' },
            options: [
              { text: { vi: 'Đợi vài ngày cá trộn đều rồi kéo ở nhiều chỗ', en: 'Wait a few days for mixing, then net randomly' }, correct: true, feedback: { vi: 'Chuẩn! Đợi vài ngày để cá có dấu bơi hòa lẫn khắp ao và kéo lưới ở nhiều điểm ngẫu nhiên giúp mẫu n đại diện đúng cho cả quần thể.', en: 'Spot on! Waiting a few days for even dispersal and netting across random spots makes sample n represent the whole pond.' } },
              { text: { vi: 'Kéo lưới lại ngay sát góc cầu gỗ sau 10 phút khi cá chưa bơi xa', en: 'Net right beside the wooden pier 10 minutes later before fish swim away' }, feedback: { vi: 'Bắt lại ngay chỗ vừa thả sẽ gom quá nhiều cá có dấu đang tụ lại, làm hỏng tính ngẫu nhiên của mẫu.', en: 'Recapturing immediately at the release spot scoops up clustered marked fish and ruins randomness.' } },
              { text: { vi: 'Rải thức ăn dụ riêng cá có dấu bơi vào góc cầu gỗ rồi mới bắt', en: 'Scatter bait to lure only marked fish back to the pier before netting' }, feedback: { vi: 'Dụ riêng một nhóm cá phá vỡ điều kiện mọi con cá có cơ hội bị bắt ngang nhau.', en: 'Luring one group breaks the equal-catchability assumption.' } },
              { text: { vi: 'Chỉ chọn vớt những con cá có dấu nổi trên mặt nước để đếm cho nhanh', en: 'Scoop only marked fish near the surface so counting finishes faster' }, feedback: { vi: 'Mẫu lần 2 phải bắt ngẫu nhiên cả cá có dấu lẫn không có dấu mới tính được tỉ lệ m/n.', en: 'Round 2 must randomly catch both marked and unmarked fish to measure m/n.' } }
            ],
            explain: { vi: 'Để mẫu lần 2 mang tính ngẫu nhiên, cần đợi đủ thời gian cá trộn đều khắp ao rồi kéo lưới ở nhiều vị trí khác nhau thay vì bắt ngay tại chỗ thả.', en: 'For a valid random sample, wait for marked fish to mix across the pond and net from varied locations instead of immediately at the release point.' } }
        ],
        mission: {
          vi: 'Ở nhà, con hãy bỏ một nắm hạt đậu trắng chưa đếm vào bát, lấy ra 20 hạt đánh dấu bằng bút dạ rồi thả lại xóc đều; bốc thử 25 hạt đếm số hạt có dấu để ước lượng cả bát rồi đếm lại xem gần đúng bao nhiêu nhé!',
          en: 'At home, put an uncounted handful of white beans in a bowl, mark 20 with a pen, mix well, grab 25, estimate the total using M·n÷m, then count the bowl to see how close you got!'
        }
      },

      review: {
        cards: [
          { id: 'b8fc-r1', front: { vi: 'Công thức Lincoln–Petersen ước lượng kích thước quần thể cá N viết như thế nào?', en: 'How is the Lincoln–Petersen formula written to estimate fish population N?' },
            back: { vi: 'N ≈ (M × n) ÷ m, với M là số cá đánh dấu lần 1, n là cỡ mẫu lần 2 và m là số cá có dấu bắt lại.', en: 'N ≈ (M × n) ÷ m, where M is Round 1 marked fish, n is Round 2 sample size, and m is recaptured marked fish.' } },
          { id: 'b8fc-r2', front: { vi: 'Nếu giữ nguyên M và n, bắt lại càng ÍT cá có dấu (m nhỏ) thì tổng số cá N thay đổi ra sao?', en: 'With fixed M and n, how does catching FEWER marked fish (smaller m) change estimated N?' },
            back: { vi: 'N lớn hơn: cá có dấu bị pha loãng trong đàn cá chưa đánh dấu đông hơn (m ở mẫu số).', en: 'N is larger: marked fish are more diluted among a bigger unmarked crowd (m is in the denominator).' } },
          { id: 'b8fc-r3', front: { vi: 'Bốn điều kiện sinh học quan trọng để ước lượng bắt – đánh dấu – bắt lại đáng tin cậy là gì?', en: 'What four ecological conditions keep mark–recapture estimates accurate?' },
            back: { vi: 'Dấu bền không hại cá, cá có dấu dễ bắt như cá không dấu, đợi cá trộn đều khắp ao, và quần thể đóng (không vào/ra).', en: 'Durable harmless marks, equal catchability of marked and unmarked fish, enough mixing time, and a closed population.' } },
          { id: 'b8fc-r4', front: { vi: 'Vì sao số ước lượng N thường hơi khác số cá thật (như 250 so với 262)?', en: 'Why does estimated N usually differ slightly from the true count (like 250 vs 262)?' },
            back: { vi: 'Mỗi mẻ lưới ngẫu nhiên có dao động tự nhiên quanh tỉ lệ thật nên chỉ cho giá trị gần đúng, không chính xác tuyệt đối.', en: 'Each random net haul fluctuates naturally around the true share, giving a close approximation rather than an exact count.' } },
          { id: 'b8fc-r5', front: { vi: 'Khi ước lượng N vượt sức chứa khuyến nghị của ao nuôi thì nên làm gì?', en: 'What should you do when estimated N already exceeds a pond’s carrying capacity?' },
            back: { vi: 'Không thả thêm cá giống để tránh thiếu thức ăn, thiếu oxygen hòa tan và bùng phát dịch bệnh.', en: 'Do not stock more fingerlings, avoiding food and dissolved-oxygen shortages and disease outbreaks.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

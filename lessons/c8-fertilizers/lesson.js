/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 12 (Phân bón hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card, arrow = root.KL.svg.arrow;
  var INK = '#334155';

  /* The same text in both languages, at least 21 units high */
  function N(x, y, s, fill, size, anchor) { return T(x, y, s, s, { size: size || 22, weight: 800, fill: fill || '#0f172a', anchor: anchor }); }
  /* A pot cut open so that the roots show: c = middle, y = rim, k = size */
  function pot(c, y, k) {
    return '<path d="M' + (c - 34 * k) + ',' + y + 'H' + (c + 34 * k) + 'L' + (c + 26 * k) + ',' + (y + 66 * k) + 'H' + (c - 26 * k) + 'Z" fill="#fde8d0" stroke="#9a3412" stroke-width="2.5"/>' +
      '<path d="M' + (c - 31 * k) + ',' + (y + 10 * k) + 'H' + (c + 31 * k) + '" stroke="#92400e" stroke-width="4"/>';
  }
  function roots(c, y, k, long) {
    var a = y + 10 * k, r = long ? [[0, 58], [-22, 48], [22, 48], [-12, 58], [12, 58]] : [[0, 28], [-9, 26], [9, 26]];
    return '<path class="root" d="' + r.map(function (q) { return 'M' + c + ',' + a + 'L' + (c + q[0] * k) + ',' + (y + q[1] * k); }).join('') + '" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function leaf(x, y, rx, fill, stroke) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + rx / 2 + '" fill="' + fill + '" stroke="' + (stroke || '#16a34a') + '" stroke-width="1.5"/>'; }
  function bloom(x, y, r) { return '<circle class="bloom" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>'; }
  var SCOOP = '<path d="M30,66H74L68,92H36Z" fill="#15803d"/><path d="M72,70L92,54" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>';
  var ROOTZONE = '<path d="M248,196V164M248,178L234,166M248,178L262,166" stroke="#16a34a" stroke-width="4" fill="none"/><path d="M224,196H272" stroke="#7c2d12" stroke-width="5"/><circle cx="238" cy="207" r="4" fill="#5b21b6"/><circle cx="258" cy="207" r="4" fill="#5b21b6"/>';

  /* 1. Hook figure: sack NPK 18-9-12, 30 kg (assumed, no brand) + bars drawn 8 units for each 1; no "%" so the answer is not given */
  var picHook = card(
    '<path d="M24 22 L114 22 L118 32 L20 32 Z" fill="#15803d"/>' +
    '<rect x="14" y="32" width="110" height="162" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    '<rect x="26" y="46" width="86" height="34" rx="6" fill="#15803d"/>' +
    N(69, 71, 'NPK', '#ffffff') + N(69, 120, '18-9-12', '#14532d') + N(69, 162, '30 kg', '#166534') +
    [['N', 18, '#15803d', '#22c55e'], ['P₂O₅', 9, '#b45309', '#f59e0b'], ['K₂O', 12, '#6d28d9', '#8b5cf6']].map(function (r, i) {
      var y = 44 + i * 54, w = r[1] * 8;
      return N(138, y + 22, r[0], r[2], 22, 'start') + '<rect class="npk-bar" x="196" y="' + y + '" width="' + w + '" height="28" rx="6" fill="' + r[3] + '"/>' + N(206 + w, y + 22, String(r[1]), '#0f172a', 22, 'start');
    }).join('') +
    T(200, 220, 'Ba con số 18-9-12 nghĩa là gì?', 'What does 18-9-12 mean?', { size: 23, weight: 800, fill: '#be123c' }),
    256
  );

  /* 2. Why chain 1: four pots cut open. N: leaves pale; P: short roots, no flower; K: stem bends */
  var picPlants = card([
    [10, 10, '#f0fdf4', '#15803d', 'Đủ N–P–K', 'Balanced', 'ok'], [206, 10, '#fefce8', '#a16207', 'Thiếu N', 'Low N', 'n'],
    [10, 130, '#fff7ed', '#c2410c', 'Thiếu P', 'Low P', 'p'], [206, 130, '#f5f3ff', '#6d28d9', 'Thiếu K', 'Low K', 'k']
  ].map(function (b) {
    var c = b[0] + 38, y = b[1] + 62, kind = b[6], green = kind === 'n' ? '#fde047' : '#4ade80', edge = kind === 'n' ? '#ca8a04' : '#16a34a', top = y - (kind === 'ok' ? 40 : 30);
    var plant = kind === 'k'
      ? '<path d="M' + c + ',' + y + 'Q' + (c + 2) + ',' + (y - 30) + ' ' + (c + 24) + ',' + (y - 28) + '" fill="none" stroke="#16a34a" stroke-width="3"/>' + leaf(c + 6, y - 28, 9, green, edge) + leaf(c + 24, y - 21, 9, green, edge)
      : '<path d="M' + c + ',' + y + 'V' + top + '" stroke="' + edge + '" stroke-width="3.5"/>' + leaf(c - 11, y - 14, 10, green, edge) + leaf(c + 11, y - 14, 10, green, edge) + leaf(c - 10, y - 27, 9, green, edge) + leaf(c + 10, y - 27, 9, green, edge) +
        (kind === 'ok' ? bloom(c, y - 43, 6) : '');
    return '<g class="plant-pot"><rect x="' + b[0] + '" y="' + b[1] + '" width="184" height="110" rx="12" fill="' + b[2] + '" stroke="' + b[3] + '" stroke-width="2"/>' +
      plant + pot(c, y, 0.6) + roots(c, y, 0.6, kind !== 'p') + T(b[0] + 121, b[1] + 50, b[4], b[5], { size: 22, weight: 800, fill: b[3] }) + '</g>';
  }).join(''), 252);

  /* 3. Why chain 2: the four Rights, one object each (scoop, labelled bag, clock, root zone) */
  var picFourRight = card([
    [10, 8, '#dcfce7', '#15803d', 'liều', 'dose', SCOOP],
    [204, 8, '#e0f2fe', '#0369a1', 'loại', 'type', '<rect x="228" y="46" width="38" height="50" rx="5" fill="#ffffff" stroke="#0369a1" stroke-width="3"/><path d="M236,62H258M236,74H258" stroke="#0369a1" stroke-width="3"/>'],
    [10, 122, '#fef3c7', '#92400e', 'lúc', 'time', '<circle cx="52" cy="184" r="22" fill="#fde047" stroke="#92400e" stroke-width="3"/><path d="M52,170V184H63" fill="none" stroke="#92400e" stroke-width="3"/>'],
    [204, 122, '#ede9fe', '#5b21b6', 'nơi', 'place', ROOTZONE]
  ].map(function (b) {
    return '<rect x="' + b[0] + '" y="' + b[1] + '" width="186" height="106" rx="12" fill="' + b[2] + '" stroke="' + b[3] + '" stroke-width="2"/><g transform="translate(-8 0)">' + b[6] + '</g>' +
      T(b[0] + 127, b[1] + 32, 'Đúng ' + b[4], 'Right ' + b[5], { size: 22, weight: 800, fill: b[3] });
  }).join(''), 236);

  /* 4. Check question (c8fe-chk1): three pots; 1 and 2 are drawn the same, only pot 3 has long roots and three flowers */
  var picChkPlant = card([[70, 'Không bón', 'None', false], [200, 'Thêm đạm', '+ Nitrogen', false], [330, 'Thêm lân', '+ Phosphate', true]].map(function (p) {
    var c = p[0], good = p[3];
    return '<g class="trial">' + pot(c, 112, 1) + roots(c, 112, 1, good) + '<path d="M' + c + ',112V' + (good ? 34 : 48) + '" stroke="#16a34a" stroke-width="5"/>' +
      [[-15, 92], [15, 92], [-14, 74], [14, 74]].map(function (q) { return leaf(c + q[0], q[1], 14, '#4ade80'); }).join('') +
      (good ? [[0, 28], [-20, 46], [20, 46]] : [[0, 42]]).map(function (q) { return bloom(c + q[0], q[1], 8); }).join('') +
      T(c, 206, p[1], p[2], { size: 23, weight: 800, fill: '#0f172a' }) + '</g>';
  }).join(''), 242);

  /* 5. Summary figure */
  var picSummary = card(
    '<rect x="12" y="10" width="376" height="62" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 37, 'Đa lượng: N, P, K', 'Macronutrients: N, P, K', { size: 23, weight: 800, fill: '#15803d' }) +
    '<rect x="10" y="84" width="184" height="166" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(102, 114, 'Nhãn NPK', 'NPK label', { size: 23, weight: 800, fill: '#92400e' }) +
    '<rect x="82" y="150" width="40" height="50" rx="5" fill="#ffffff" stroke="#d97706" stroke-width="3"/><path d="M90,166H114M90,178H114" stroke="#d97706" stroke-width="3"/>' +
    N(102, 232, '% N–P₂O₅–K₂O', INK, 21) +
    '<rect x="206" y="84" width="184" height="166" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(298, 114, '4 đúng', '4 Rights', { size: 23, weight: 800, fill: '#0c4a6e' }) +
    '<g transform="translate(192 94)">' + SCOOP + '</g><g transform="translate(94 -14)">' + ROOTZONE + '</g>' +
    T(298, 218, 'An toàn, sạch', 'Safe & clean', { size: 22, weight: 700, fill: INK }),
    262
  );

  /* 6. Connect figure (c8fe-p1): two fields that differ only in pH, the same bag for each; the result is not drawn */
  var picConnect = card([[100, 'pH 5'], [300, 'pH 8']].map(function (f) {
    var c = f[0];
    return '<g class="field">' + N(c, 40, f[1], '#0f172a', 26) + '<path d="M' + (c - 32) + ',62H' + (c + 32) + 'L' + (c + 38) + ',74H' + (c - 38) + 'Z" fill="#b45309"/><path d="M' + (c - 62) + ',74H' + (c + 62) + 'V126H' + (c - 62) + 'Z" fill="#fef3c7" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      N(c, 108, 'Ca₃(PO₄)₂', '#7c2d12', 21) + arrow(c, 132, c, 158, INK, 4) + '<rect x="' + (c - 84) + '" y="190" width="168" height="34" rx="6" fill="#a16207"/>' +
      [-60, -20, 20, 60].map(function (d) { var x = c + d; return '<path d="M' + x + ',190V168M' + x + ',182L' + (x - 10) + ',172M' + x + ',182L' + (x + 10) + ',172" stroke="#16a34a" stroke-width="4" stroke-linecap="round" fill="none"/>'; }).join('') + '</g>';
  }).join('') + T(200, 250, 'Bón như nhau', 'Same amount', { size: 23, weight: 800, fill: '#0f172a' }), 286);

  /* 7. Apply question figure (c8fe-a2): soil test as bars against a "just enough" line; assumed, so no numbers */
  var picSoilTest = card(
    T(200, 28, 'Kết quả đo đất (giả sử)', 'Soil test (assumed)', { size: 23, weight: 800, fill: '#92400e' }) +
    [['N', 250, '#22c55e'], ['P', 160, '#f59e0b'], ['K', 62, '#8b5cf6']].map(function (r, i) {
      var y = 78 + i * 42;
      return N(48, y + 22, r[0], '#0f172a', 24) + '<rect class="soil" x="80" y="' + y + '" width="' + r[1] + '" height="28" rx="5" fill="' + r[2] + '"/>';
    }).join('') +
    '<path class="enough" d="M240,68V200" stroke="' + INK + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    T(240, 224, 'Mức vừa đủ', 'Just enough', { size: 23, weight: 800, fill: INK }),
    260
  );

  root.KL.registerLesson({
    id: 'c8-fertilizers',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Ba con số 18-9-12 trên bao phân NPK cho biết điều gì và vì sao bón thừa dễ gây ô nhiễm nước?',
      en: 'What do the numbers 18-9-12 on an NPK bag mean, and why can over-fertilizing pollute water?'
    },
    terms: [
      { vi: 'phân bón hoá học', en: 'chemical fertilizer' },
      { vi: 'nguyên tố đa lượng', en: 'macronutrient' },
      { vi: 'phân đạm', en: 'nitrogen fertilizer' },
      { vi: 'phân lân', en: 'phosphate fertilizer' },
      { vi: 'phân kali', en: 'potassium fertilizer' },
      { vi: 'phân NPK', en: 'NPK compound fertilizer' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Phân bón hoá học và cây trồng', en: 'Chemical fertilizers and crops' }, url: 'https://www.youtube.com/watch?v=ubmiXXwbIkU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân đạm, lân, kali và NPK', en: 'N, P, K and NPK fertilizers' }, url: 'https://www.youtube.com/watch?v=n9nakIvGrhE' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng phân bón hoá học', en: 'Lesson on chemical fertilizers' }, url: 'https://www.youtube.com/watch?v=SUJ6JLimJPM' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vai trò của N, P, K với cây trồng', en: 'NPK fertilizers macronutrients plant growth chemistry' },
        url: 'https://www.youtube.com/results?search_query=NPK+fertilizers+nitrogen+phosphorus+potassium+plants+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ô nhiễm nguồn nước do bón thừa phân hoá học', en: 'Fertilizer runoff water pollution sustainable farming' },
        url: 'https://www.youtube.com/results?search_query=fertilizer+runoff+water+pollution+agriculture+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên một bao phân hỗn hợp NPK nặng 30 kg (giả sử) có in ba con số 18-9-12.',
          en: 'A 30 kg bag of compound NPK fertilizer (assumed) displays the numbers 18-9-12.'
        },
        prompt: {
          vi: 'Theo dự đoán, ba con số 18-9-12 cho biết điều gì?',
          en: 'Make a guess: what do the three numbers 18-9-12 tell us?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bao phân minh hoạ NPK 18-9-12 nặng 30 kg cùng ba thanh dài theo các số 18, 9 và 12 cho N, P2O5 và K2O.',
            en: 'Sample 30 kg NPK 18-9-12 bag with bars as long as the numbers 18, 9 and 12 for N, P2O5 and K2O.'
          }
        },
        options: [
          { text: { vi: 'Phần trăm khối lượng của N, P₂O₅, K₂O', en: 'Percentages by mass of N, P₂O₅, K₂O' } },
          { text: { vi: 'Số ki-lô-gam của N, P₂O₅, K₂O trong bao', en: 'Kilograms of N, P₂O₅, K₂O in the bag' } },
          { text: { vi: 'Tỉ lệ số nguyên tử của N, P và K', en: 'The ratio of N, P and K atoms' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đó là phần trăm khối lượng tính theo N, P₂O₅ và K₂O. Không thể là ki-lô-gam, vì 18 + 9 + 12 = 39, nặng hơn cả bao 30 kg. P₂O₅ và K₂O chỉ là cách quy đổi; trong bao không có sẵn hai chất này.',
          en: 'They are percentages by mass, counted as N, P₂O₅ and K₂O. They cannot be kilograms: 18 + 9 + 12 = 39, more than the whole 30 kg bag. P₂O₅ and K₂O are only a way of counting; the bag does not contain them as such.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn loại phân NPK và khối lượng bao, rồi xem phần trăm và số ki-lô-gam tính theo N, P₂O₅, K₂O.',
          en: 'Choose an NPK blend and a bag mass, then see the percentages and kilograms counted as N, P₂O₅ and K₂O.'
        },
        widget: 'c8-fertilizers/npk-reader',
        tasks: [
          { id: 't-16168', text: { vi: 'Chọn bao NPK 16-16-8 nặng 50 kg để xem khối lượng N, P₂O₅, K₂O.', en: 'Select a 50 kg bag of NPK 16-16-8 to see the masses of N, P₂O₅ and K₂O.' }, auto: true },
          { id: 't-highk', text: { vi: 'Tìm bao có phần trăm K₂O cao nhất trong ba bao rồi bấm nút xác nhận.', en: 'Find the bag with the highest percentage of K₂O of the three, then press the confirm button.' }, auto: true },
          { id: 't-25kg', text: { vi: 'Xem cùng một loại phân ở bao 50 kg và bao 25 kg: số nào đổi, số nào giữ nguyên?', en: 'Look at one blend in a 50 kg bag and a 25 kg bag: which numbers change and which stay the same?' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ba nguyên tố đa lượng là N (thân, lá), P (bộ rễ, hoa, quả) và K (cứng cây, phân cành, chịu lạnh).', en: 'The three macronutrients are N (stems, leaves), P (roots, flowers, fruit), and K (sturdy stems, branching, cold tolerance).' },
                alt: { vi: 'Bốn chậu cây cắt dọc: đủ N-P-K; thiếu N thì lá vàng nhạt; thiếu P thì rễ ngắn, không hoa; thiếu K thì thân cong.', en: 'Four pots cut open: balanced N-P-K; low N with pale yellow leaves; low P with short roots and no flower; low K with a bent stem.' },
                svg: picPlants
              },
              {
                text: { vi: 'Bón phân theo quy tắc "4 đúng" (đúng liều, loại, lúc, nơi) giúp cây hấp thụ tốt và giảm rủi ro môi trường.', en: 'Following the "4 Rights" rule (dose, type, time, place) improves uptake and reduces environmental risk.' },
                alt: { vi: 'Bốn biểu tượng quy tắc 4 đúng: gáo đong đúng liều, bao có nhãn đúng loại, đồng hồ đúng lúc và vùng rễ đúng nơi.', en: 'Four icons for the 4 Rights rule: scoop (dose), labelled bag (type), clock (time), and root zone (place).' },
                svg: picFourRight
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Bón càng nhiều phân hoá học thì cây càng tốt."** Sai! Bón thừa dễ gây rửa trôi phân xuống nước ngầm, ao hồ, có thể sinh khí gây mùi và để lại tồn dư hoá chất trong nông sản.',
              en: '**"More chemical fertilizer always makes crops healthier."** Wrong! Over-applying can leach nutrients into groundwater and rivers, may release unwanted gases, and can leave chemical residues in produce.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Chỉ người lớn cân, hoà tan, bón phân, đeo găng và khẩu trang. Cất trong bao có nhãn, xa trẻ em, vật nuôi, thức ăn, nguồn nước, lửa (phân nitrate có thể nổ). Không trộn với vôi. Chạm đất vườn thì rửa tay.',
              en: '**Safety:** Only adults weigh, dissolve and spread fertilizer, wearing gloves and a mask. Keep it in its labelled bag, away from children, animals, food, water sources and fire (nitrate fertilizer can explode). Never mix it with lime. Wash hands after touching garden soil.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8fe-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Ba chậu đậu cùng loại đất, chăm như nhau: một chậu không bón, một chậu thêm đạm, một chậu thêm lân. Kết quả trong hình ủng hộ kết luận nào?',
                en: 'Three bean pots have the same soil and care: one gets no fertilizer, one gets nitrogen, one gets phosphate. Which conclusion does the result in the figure support?'
              },
              figure: {
                svg: picChkPlant,
                alt: {
                  vi: 'Ba chậu đậu cắt dọc: không bón, thêm đạm, thêm lân; chỉ chậu thêm lân có rễ dài và ba bông hoa.',
                  en: 'Three bean pots cut open: no fertilizer, added nitrogen, added phosphate; only the phosphate pot has long roots and three flowers.'
                }
              },
              explain: {
                vi: 'Ba chậu chỉ khác loại phân. Chậu thêm lân có rễ dài và nhiều hoa hơn, vậy khác biệt đó là do lân. Theo Bảng 12.1, P giúp rễ phát triển, ra hoa, đậu quả. Muốn chắc hơn thì đo đất.',
                en: 'The pots differ only in fertilizer. The phosphate pot has longer roots and more flowers, so phosphate made the difference. Per Table 12.1, P supports roots, flowers and fruit. A soil test would make it more certain.'
              },
              options: [
                {
                  text: { vi: 'Đất có thể đang thiếu P', en: 'The soil may be low in P' },
                  feedback: { vi: 'Đúng. Chỉ khi thêm lân, tức thêm P, cây mới khá lên.', en: 'Right. The plants improve only when phosphate, which supplies P, is added.' },
                  correct: true
                },
                {
                  text: { vi: 'Đất có thể đang thiếu N', en: 'The soil may be low in N' },
                  feedback: { vi: 'Chậu thêm đạm trông y như chậu không bón, nên kết quả này không ủng hộ ý thiếu N.', en: 'The nitrogen pot looks just like the one with no fertilizer, so this result does not support a lack of N.' }
                },
                {
                  text: { vi: 'Đất không thiếu chất nào', en: 'The soil lacks nothing' },
                  feedback: { vi: 'Nếu đủ cả rồi thì thêm lân đã không làm cây khác đi rõ như vậy.', en: 'If nothing were missing, adding phosphate would not have made such a difference.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ tổng kết phân bón hoá học: đa lượng N-P-K, ý nghĩa nhãn NPK và quy tắc 4 đúng.',
            en: 'Summary map of chemical fertilizers: macronutrients N-P-K, NPK label meaning, and 4 Rights rule.'
          }
        },
        keyPoints: [
          { text: { vi: 'Ba nguyên tố đa lượng là N, P, K.', en: 'The three primary macronutrients are N, P, and K.' }, svg: picPlants, alt: { vi: 'Vai trò của N, P, K với cây trồng.', en: 'Roles of N, P, and K in plants.' } },
          { text: { vi: 'Ba số NPK là % khối lượng tính theo N, P₂O₅, K₂O.', en: 'NPK numbers are % by mass, counted as N, P₂O₅, K₂O.' }, svg: picHook, alt: { vi: 'Minh hoạ bao NPK 18-9-12.', en: 'Sample NPK 18-9-12 bag.' } },
          { text: { vi: 'Bón phân theo quy tắc "4 đúng" và giữ an toàn.', en: 'Follow the "4 Rights" rule and handle safely.' }, svg: picFourRight, alt: { vi: 'Quy tắc 4 đúng khi bón phân.', en: 'The 4 Rights fertilizing rule.' } }
        ],
        links: [
          {
            lesson: 'c8-salts',
            note: {
              vi: 'Phần lớn phân đạm (NH₄NO₃, NaNO₃), phân lân (Ca₃(PO₄)₂) và phân kali (KCl, K₂SO₄) đều thuộc họ hợp chất muối đã học ở Bài 11.',
              en: 'Most nitrogen, phosphate, and potassium fertilizers (NH₄NO₃, Ca₃(PO₄)₂, KCl) are salts from Lesson 11.'
            }
          },
          {
            lesson: 'c8-solutions',
            note: {
              vi: 'Rễ chỉ hút được chất đã hoà tan trong nước, nên cần biết loại phân nào tan tốt, loại nào không tan.',
              en: 'Roots take up only dissolved substances, so it matters which fertilizers dissolve well and which do not.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8fe-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với Bài 11: Ca₃(PO₄)₂ trong phân lân tác dụng chậm với acid. Hai ruộng trong hình chỉ khác pH và được bón như nhau. Cây ở đâu nhận P sớm hơn?',
              en: 'Link to Lesson 11: Ca₃(PO₄)₂ in phosphate fertilizer reacts slowly with acids. The two fields differ only in pH and get equal amounts. Where do crops get P sooner?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai thửa ruộng pH 5 và pH 8, mỗi thửa có một bao phân lân Ca₃(PO₄)₂ giống nhau.',
                en: 'Two fields, pH 5 and pH 8, each with an identical bag of Ca₃(PO₄)₂ phosphate.'
              }
            },
            explain: {
              vi: 'Ca₃(PO₄)₂ không tan trong nước (k trong Bảng 11.3). Trong đất chua, nó phản ứng dần và nhả P cho rễ hút. Vì vậy phân lân nung chảy hợp với đất chua.',
              en: 'Ca₃(PO₄)₂ is insoluble in water (k in Table 11.3). In acidic soil it reacts little by little and releases P for the roots. That is why fused phosphate suits acidic soil.'
            },
            options: [
              {
                text: { vi: 'Ruộng có pH 5', en: 'The pH 5 field' },
                feedback: { vi: 'Đúng. pH 5 là đất chua, có acid tác dụng dần với Ca₃(PO₄)₂.', en: 'Right. Soil at pH 5 is acidic, so its acids slowly react with Ca₃(PO₄)₂.' },
                correct: true
              },
              {
                text: { vi: 'Ruộng có pH 8', en: 'The pH 8 field' },
                feedback: { vi: 'pH 8 là đất kiềm, hầu như không có acid để tác dụng với Ca₃(PO₄)₂.', en: 'Soil at pH 8 is alkaline and has almost no acid to react with Ca₃(PO₄)₂.' }
              },
              {
                text: { vi: 'Hai ruộng như nhau', en: 'Both the same' },
                feedback: { vi: 'Lượng phân bằng nhau nhưng độ chua khác nhau, nên phân phản ứng nhanh chậm khác nhau.', en: 'The amounts are equal but the acidity is not, so the fertilizer reacts at different rates.' }
              }
            ]
          },
          {
            id: 'c8fe-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bao A: 20 kg, NPK 25-10-5. Bao B: 40 kg, NPK 15-15-15. Hoa nói: "Bao A có nhiều ki-lô-gam N hơn, vì 25 lớn hơn 15." Hoa sai ở đâu?',
              en: 'Bag A: 20 kg, NPK 25-10-5. Bag B: 40 kg, NPK 15-15-15. Hoa says: "Bag A has more kilograms of N, because 25 is more than 15." What is wrong?'
            },
            explain: {
              vi: 'Số trên nhãn là phần trăm, chưa phải ki-lô-gam. Bao A: 20 × 25% = 5 kg N. Bao B: 40 × 15% = 6 kg N. Bao B nhiều N hơn.',
              en: 'The numbers on the label are percentages, not kilograms. Bag A: 20 × 25% = 5 kg of N. Bag B: 40 × 15% = 6 kg of N. Bag B has more N.'
            },
            options: [
              {
                text: { vi: 'Quên tính đến khối lượng mỗi bao', en: 'Forgetting the mass of each bag' },
                feedback: { vi: 'Đúng. Bao A có 20 × 25% = 5 kg N, bao B có 40 × 15% = 6 kg N.', en: 'Right. Bag A has 20 × 25% = 5 kg of N; bag B has 40 × 15% = 6 kg.' },
                correct: true
              },
              {
                text: { vi: 'Đọc nhầm, số đầu tiên là của K₂O', en: 'Misreading: the first number is K₂O' },
                feedback: { vi: 'Số đầu tiên đúng là N. Thứ tự trên nhãn là N, P₂O₅, K₂O.', en: 'The first number really is N. The order on the label is N, P₂O₅, K₂O.' }
              },
              {
                text: { vi: 'Phải cộng cả ba số ghi trên nhãn', en: 'All three numbers should be added' },
                feedback: { vi: 'Cộng ba số thì được tổng phần trăm N, P₂O₅ và K₂O, không phải riêng N.', en: 'Adding them gives the total percentage of N, P₂O₅ and K₂O, not N alone.' }
              }
            ]
          },
          {
            id: 'c8fe-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Ruộng cần thêm đạm, nhưng dự báo chiều nay mưa rất to. Người trồng nên làm gì?',
              en: 'A field needs nitrogen, but very heavy rain is forecast for this afternoon. What should the farmer do?'
            },
            explain: {
              vi: 'Mưa vừa giúp phân tan và ngấm xuống rễ; mưa rất to thì cuốn phân đi. Vì vậy phải chọn đúng lúc và giữ đúng liều.',
              en: 'Gentle rain helps fertilizer dissolve and reach the roots; very heavy rain washes it away. So the timing and the dose both matter.'
            },
            options: [
              {
                text: { vi: 'Đợi hết mưa to rồi bón đúng liều', en: 'Wait for the rain to end, then use the right dose' },
                feedback: { vi: 'Đúng. Phân đạm tan tốt. Bón sau cơn mưa to thì phân ở lại vùng rễ nhiều hơn.', en: 'Right. Nitrogen fertilizer dissolves easily. After the heavy rain, more of it stays near the roots.' },
                correct: true
              },
              {
                text: { vi: 'Bón ngay để mưa hoà tan phân giúp', en: 'Spread it now so the rain dissolves it' },
                feedback: { vi: 'Phân cần nước để tan, nhưng mưa rất to cuốn phân đã tan ra khỏi vùng rễ.', en: 'The fertilizer does need water to dissolve, but very heavy rain carries it away from the roots.' }
              },
              {
                text: { vi: 'Bón gấp đôi để bù phần bị mưa cuốn', en: 'Spread double to make up for what washes away' },
                feedback: { vi: 'Bón gấp đôi thì phân trôi ra ao, sông càng nhiều, vừa tốn vừa gây ô nhiễm.', en: 'Doubling the dose sends even more into ponds and rivers. It wastes money and pollutes.' }
              }
            ]
          },
          {
            id: 'c8fe-p4',
            type: 'numeric',
            kind: 'explain',
            prompt: {
              vi: 'Thửa ruộng chỉ cần 7 kg N (giả sử), nhưng chủ ruộng đã rải hết một bao 50 kg ghi NPK 20-20-15. Ruộng đã nhận bao nhiêu ki-lô-gam N?',
              en: 'A field needs only 7 kg of N (assumed), but the farmer spread a whole 50 kg bag of NPK 20-20-15. How many kilograms of N did the field get?'
            },
            answer: 10,
            unit: { vi: 'kg N', en: 'kg N' },
            wrongFeedback: {
              vi: 'Số đầu tiên trên nhãn là phần trăm N. Lấy phần trăm đó của khối lượng cả bao.',
              en: 'The first number on the label is the percentage of N. Take that percentage of the mass of the whole bag.'
            },
            explain: {
              vi: 'Khối lượng N = 50 × 20% = 10 kg, thừa 10 − 7 = 3 kg. Phần thừa dễ bị nước cuốn ra ao, sông.',
              en: 'Mass of N = 50 × 20% = 10 kg, which is 10 − 7 = 3 kg too much. The extra is easily washed into ponds and rivers.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Dùng điều vừa học để giúp người trồng cây xử lí ba tình huống.',
          en: 'Use what you have learned to help growers in three situations.'
        },
        questions: [
          {
            id: 'c8fe-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Thùng ủ phân của lớp bốc mùi và có nhiều ruồi. Trong thùng có vỏ chuối, lá khô và đầu cá. Nên nhờ người lớn lấy thứ nào ra trước?',
              en: 'The class compost bin smells and draws flies. It holds banana peels, dry leaves and fish heads. Which should an adult take out first?'
            },
            explain: {
              vi: 'SGK lưu ý không dùng thức ăn nguồn gốc động vật để ủ phân theo cách này, vì dễ gây mùi và có mầm bệnh. Người lớn đeo găng khi lấy ra; ai chạm vào thùng thì rửa tay bằng xà phòng.',
              en: 'The textbook says not to use food from animals in this kind of compost, because it smells and can carry germs. An adult wears gloves to remove it; anyone who touches the bin washes hands with soap.'
            },
            options: [
              {
                text: { vi: 'Đầu cá', en: 'Fish heads' },
                feedback: { vi: 'Đúng. Thức ăn nguồn gốc động vật thối nhanh, bốc mùi và gọi ruồi đến.', en: 'Right. Food from animals rots fast, smells and draws flies.' },
                correct: true
              },
              {
                text: { vi: 'Vỏ chuối', en: 'Banana peels' },
                feedback: { vi: 'Vỏ chuối là rác thực vật, ủ rất tốt. Phủ thêm lá khô lên trên là được.', en: 'Banana peels are plant waste and compost well. Just cover them with dry leaves.' }
              },
              {
                text: { vi: 'Lá khô', en: 'Dry leaves' },
                feedback: { vi: 'Lá khô giúp thùng ủ thoáng và bớt mùi, nên giữ lại.', en: 'Dry leaves keep the bin airy and less smelly, so keep them.' }
              }
            ]
          },
          {
            id: 'c8fe-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Hình là kết quả đo đất của một vườn cam. Muốn bù đúng chất còn thiếu, chủ vườn nên chọn bao phân ghi gì?',
              en: 'The figure shows a soil test from an orange orchard. To add just what is missing, which bag should the farmer choose?'
            },
            figure: {
              svg: picSoilTest,
              alt: {
                vi: 'Ba thanh kết quả đo đất: N vượt mức vừa đủ, P chạm mức vừa đủ, K còn thấp.',
                en: 'Three soil-test bars: N is past the just-enough line, P reaches it, K is well below.'
              }
            },
            explain: {
              vi: 'Thanh K chưa tới mức vừa đủ, thanh N và P đã tới. Số thứ ba trên nhãn là K₂O, nên chọn 0-0-60. KCl và K₂SO₄ là hai loại phân kali. Liều bón thì theo nhãn hoặc hỏi cán bộ nông nghiệp.',
              en: 'The K bar is below the "just enough" line, while N and P reach it. The third number on the label is K₂O, so choose 0-0-60. KCl and K₂SO₄ are potassium fertilizers. For the dose, follow the label or ask the local agricultural officer.'
            },
            options: [
              {
                text: { vi: '0-0-60', en: '0-0-60' },
                feedback: { vi: 'Đúng. Đất chỉ thiếu K. Bao này chỉ cung cấp kali: 60% tính theo K₂O.', en: 'Right. Only K is low. This bag supplies only potassium: 60% counted as K₂O.' },
                correct: true
              },
              {
                text: { vi: '46-0-0', en: '46-0-0' },
                feedback: { vi: 'Bao này chỉ có đạm (N), mà N trong đất đã đủ.', en: 'This bag supplies only nitrogen (N), and the soil already has enough N.' }
              },
              {
                text: { vi: '0-16-0', en: '0-16-0' },
                feedback: { vi: 'Bao này chỉ có lân, tính theo P₂O₅, mà P trong đất đã đủ.', en: 'This bag supplies only phosphate, counted as P₂O₅, and the soil already has enough P.' }
              }
            ]
          },
          {
            id: 'c8fe-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Hai ngày trước khi hái rau, một người rải đạm gấp đôi liều, cả lên bờ ao. Người đó làm sai những "đúng" nào? Nêu cách sửa cho từng lỗi.',
              en: 'Two days before picking vegetables, someone spreads double the dose of nitrogen, even on the pond bank. Which "Rights" are broken? Say how to fix each one.'
            },
            explain: {
              vi: 'Bón thừa và sát ngày hái có thể để lại nitrate trong rau; phân rơi ở bờ ao dễ trôi xuống nước. Việc bón phân là của người lớn.',
              en: 'Too much nitrogen close to picking can leave nitrate in the vegetables; fertilizer on the bank easily washes into the pond. Spreading fertilizer is a job for adults.'
            },
            model: {
              vi: 'Sai liều: bón đúng lượng ghi trên bao, không gấp đôi. Sai lúc: bón khi rau đang lớn, ngừng trước khi hái đủ số ngày theo nhãn hoặc cán bộ nông nghiệp. Sai nơi: bón gần gốc rau, tránh xa bờ ao để phân không trôi xuống nước.',
              en: 'Wrong dose: use the amount on the bag, not double. Wrong time: feed while the vegetables are growing and stop before picking for as many days as the label or the agricultural officer says. Wrong place: put it near the vegetable roots, away from the pond, so it does not wash into the water.'
            },
            points: [
              { vi: 'Chỉ ra ba lỗi: liều, lúc, nơi', en: 'Names three broken Rights: dose, time, place' },
              { vi: 'Nêu cách sửa hợp lí cho từng lỗi, có nói đến giữ sạch nước ao hoặc rau', en: 'Gives a sensible fix for each, mentioning clean pond water or safe vegetables' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8fe-r1',
            front: { vi: 'Kể tên 3 nhóm nguyên tố dinh dưỡng của cây trồng và ví dụ.', en: 'Name the 3 groups of plant nutrients with examples.' },
            back: { vi: 'Đa lượng (N, P, K), trung lượng (Ca, Mg) và vi lượng (Zn, Mn, Fe, Cu).', en: 'Macronutrients (N, P, K), secondary (Ca, Mg), and micronutrients (Zn, Mn, Fe, Cu).' }
          },
          {
            id: 'c8fe-r2',
            front: { vi: 'Nêu vai trò chính của từng nguyên tố N, P và K với cây trồng.', en: 'Summarize the main roles of N, P, and K in plants.' },
            back: { vi: 'N: phát triển thân, rễ, lá; P: phát triển rễ, nở hoa, đậu quả, chín quả; K: cứng cây, phân cành, chịu lạnh.', en: 'N: stems/leaves; P: roots/flowers/fruit; K: sturdy stems/branching/cold tolerance.' }
          },
          {
            id: 'c8fe-r3',
            front: { vi: 'Ba chỉ số trên bao phân NPK (ví dụ 18-9-12) có ý nghĩa gì?', en: 'What do the three numbers on an NPK bag (e.g., 18-9-12) mean?' },
            back: { vi: 'Phần trăm khối lượng, lần lượt tính theo N, P₂O₅ và K₂O.', en: 'Percentages by mass, counted as N, P₂O₅ and K₂O in that order.' }
          },
          {
            id: 'c8fe-r4',
            front: { vi: 'Quy tắc "4 đúng" khi bón phân hoá học gồm những gì?', en: 'What are the "4 Rights" of applying chemical fertilizers?' },
            back: { vi: 'Đúng liều lượng, đúng loại phân, đúng lúc và đúng nơi.', en: 'Right dose, right type, right time, and right place.' }
          },
          {
            id: 'c8fe-r5',
            front: { vi: 'Bón thừa phân hoá học dễ gây ra những tác hại nào cho môi trường?', en: 'What environmental harms can result from over-applying chemical fertilizers?' },
            back: { vi: 'Dễ gây rửa trôi ô nhiễm đất, nước ngầm, ao hồ; có thể sinh khí ô nhiễm không khí và để lại tồn dư hoá chất trong thực phẩm.', en: 'Can cause runoff polluting soil and water, release air pollutants, and leave chemical residues in food.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

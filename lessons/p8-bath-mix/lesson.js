/* p8-bath-mix — Pha nước tắm cho em bé
 * Liên môn: KHTN 8 (Bài 26–27: Năng lượng nhiệt, Q = mcΔt, KNTT tr. 105–111)
 *         × Toán 8 (Chương VII: Phương trình bậc nhất một ẩn, KNTT tập 2 tr. 57).
 * Luật 21 & 76: Mọi KL.svg.t trong hình dùng size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size || 22, anchor); }

  /* Hook: chậu 10 L nước 25 °C và ấm nước sôi trước khi mẹ pha; chưa có số của ấm */
  var picHook = KL.svg.card(
    '<path d="M36,122H184L176,170H44Z" fill="#bfdbfe"/><path class="tub" d="M26,96H194L178,172H42Z" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
    lab(110, 34, 'Chậu nước máy', 'Tap water tub', BLUE) + same(110, 84, '25 °C', BLUE) + same(110, 152, '10 L', '#1e3a8a', 24) +
    '<path d="M352,116Q386,120 378,146Q372,164 348,160" fill="none" stroke="#991b1b" stroke-width="7"/><path d="M262,136L232,108L246,102L268,120Z" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' +
    '<path class="kettle" d="M270,104H346L356,172H258Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    lab(304, 34, 'Ấm nước sôi', 'Boiling kettle', RED) + same(304, 84, '100 °C', RED) + same(307, 152, '? L', RED, 26) +
    lab(200, 204, 'Người lớn rót nước', 'An adult pours', SLATE), 240);

  /* Why 1: trục nhiệt độ đúng tỉ lệ (4,8 px cho mỗi °C), mỗi ô vuông là 1 L nước */
  var picAxis = (function () {
    function x(t) { return 56 + (t - 15) * 4.8; }
    function boxes(cx, n, fill) {
      var out = '';
      for (var i = 0; i < n; i++) out += '<rect class="litre" x="' + (cx - 24 + (i % 2) * 25) + '" y="' + (136 + Math.floor(i / 2) * 25) + '" width="23" height="23" rx="4" fill="' + fill + '"/>';
      return out;
    }
    return KL.svg.card(
      '<line class="axis" x1="56" y1="104" x2="344" y2="104" stroke="' + LINE + '" stroke-width="5"/>' +
      '<circle class="dot" cx="' + x(15) + '" cy="104" r="9" fill="' + BLUE + '"/><circle class="dot" cx="' + x(35) + '" cy="104" r="9" fill="' + GREEN + '"/><circle class="dot" cx="' + x(75) + '" cy="104" r="9" fill="' + RED + '"/>' +
      same(56, 84, '15 °C', BLUE) + same(x(35), 84, 't = 35 °C', GREEN) + same(344, 84, '75 °C', RED) +
      lab(200, 28, 'Nhiệt độ chung t', 'Final temperature t') +
      boxes(56, 4, '#60a5fa') + boxes(344, 2, '#f87171') + same(56, 212, '4 L', BLUE) + same(344, 186, '2 L', RED), 226);
  })();

  /* Why 2: nhiệt đi từ nước ra thành chậu và không khí */
  var picLoss = KL.svg.card(
    '<path d="M92,112H308L294,176H106Z" fill="#fed7aa"/><path class="tub" d="M80,86H320L298,180H102Z" fill="none" stroke="' + LINE + '" stroke-width="5" stroke-linejoin="round"/>' + same(200, 152, 't', RED, 28) +
    [[150, 104, 150, 62], [250, 104, 250, 62], [106, 150, 62, 150], [294, 150, 338, 150]].map(function (p) { return KL.svg.arrow(p[0], p[1], p[2], p[3], '#ea580c', 4); }).join('') +
    lab(200, 28, 'Không khí', 'Air', '#c2410c') + lab(200, 212, 'Thành chậu nhận nhiệt', 'Tub walls take heat'), 246);

  /* p4: trục 20–60 °C chia 10 °C; "t = ?" ở hàng riêng, không chấm điểm cân bằng */
  var picLine = KL.svg.card(
    '<line class="axis" x1="50" y1="110" x2="350" y2="110" stroke="' + LINE + '" stroke-width="5"/>' +
    [20, 30, 40, 50, 60].map(function (v, i) {
      var x = 50 + i * 75;
      return '<line class="tick" x1="' + x + '" y1="98" x2="' + x + '" y2="122" stroke="' + LINE + '" stroke-width="3"/>' + same(x, 148, String(v), i === 0 ? BLUE : i === 4 ? RED : LINE);
    }).join('') +
    same(50, 84, '6 L', BLUE, 24) + same(350, 84, '2 L', RED, 24) + same(200, 40, 't = ? °C', INK, 26) + lab(200, 184, 'Nhiệt độ (°C)', 'Temperature (°C)', SLATE), 216);

  /* Key point 1: hai phần nước, rồi một chậu nước chung; công thức ở dưới */
  function jug(x, fill, col) { return '<rect x="' + (x + 2) + '" y="66" width="74" height="54" fill="' + fill + '"/><path d="M' + x + ',48V120H' + (x + 78) + 'V48" fill="none" stroke="' + col + '" stroke-width="4" stroke-linejoin="round"/>'; }
  var picBalance = KL.svg.card(
    jug(12, '#fee2e2', RED) + jug(114, '#dbeafe', BLUE) + KL.svg.arrow(204, 90, 246, 90, LINE, 5) +
    '<path d="M266,72H380L371,120H275Z" fill="#fde68a"/><path class="tub" d="M260,48H386L372,120H274Z" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
    same(51, 101, 'm₁, t₁', RED, 21) + same(153, 101, 'm₂, t₂', BLUE, 21) + same(323, 104, 't', INK, 26) + same(102, 98, '+', LINE, 22) +
    lab(51, 146, 'Nóng', 'Hot', RED) + lab(153, 146, 'Lạnh', 'Cold', BLUE) + lab(323, 146, 'Chung', 'Mixed') +
    same(200, 206, 'm₁(t₁ − t) = m₂(t − t₂)', INK, 23), 226);

  /* Summary: chậu nước đang được đo bằng nhiệt kế, nhiệt đi ra ngoài; người lớn đo */
  var picSummary = KL.svg.card(
    '<path d="M46,104H254L242,166H58Z" fill="#fed7aa"/><path class="tub" d="M34,78H266L246,170H54Z" fill="none" stroke="' + LINE + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<rect class="glass" x="192" y="60" width="16" height="84" rx="8" fill="#fff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="197" y="92" width="6" height="48" fill="' + RED + '"/><circle class="bulb" cx="200" cy="144" r="11" fill="' + RED + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
    KL.svg.arrow(80, 98, 80, 58, '#ea580c', 4) + KL.svg.arrow(248, 130, 292, 130, '#ea580c', 4) + same(124, 142, 't', RED, 28) +
    lab(200, 28, 'Người lớn đo nhiệt độ', 'An adult checks the water') +
    lab(300, 136, 'Mất bớt', 'Some lost', '#c2410c', 23, 'start') + lab(150, 202, 'Nóng toả = lạnh thu', 'Heat out = heat in'), 238);

  KL.registerLesson({
    id: 'p8-bath-mix',
    version: 2,
    minutes: 30,
    summary: q('Chậu có 10 L nước máy 25 °C. Con tính giúp người lớn: cần thêm bao nhiêu nước 100 °C để được nước khoảng 37 °C, và vì sao luôn đổ nước lạnh trước?', 'A tub holds 10 L of 25 °C tap water. Work out for an adult how much 100 °C water brings it to about 37 °C, and why does cold water always go in first?'),
    terms: [
      { vi: 'phương trình cân bằng nhiệt', en: 'heat balance equation', note: q('khi bỏ qua hao phí, nhiệt lượng nước nóng toả ra bằng nhiệt lượng nước lạnh thu vào: m₁(t₁ − t) = m₂(t − t₂)', 'ignoring losses, heat lost by hot water equals heat gained by cold water: m₁(t₁ − t) = m₂(t − t₂)') },
      { vi: 'nhiệt dung riêng c', en: 'specific heat capacity c', note: q('với nước c = 4180 J/(kg·K); khi pha nước với nước, c giống nhau ở hai vế nên tự triệt tiêu', 'for water c = 4180 J/(kg·K); when mixing water with water, c cancels out on both sides') },
      { vi: 'hao phí nhiệt ra chậu', en: 'tub heat loss', note: q('thành chậu và không khí hấp thụ một phần nhiệt lượng nên nước pha thật hơi mát hơn số tính lí tưởng', 'the tub walls and air absorb part of the heat, making the real bath slightly cooler than calculated') },
      { vi: 'quy tắc lạnh trước – nóng sau', en: 'cold-first safety rule', note: q('người lớn đổ nước lạnh vào chậu trước rồi thêm nước nóng từ từ, khuấy đều và đo lại rồi mới đặt bé vào chậu', 'adults run cold water first, add hot slowly, stir well, and check again before the baby gets in') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-19', title: { vi: 'Phương trình cân bằng nhiệt (Vật lí 8)', en: 'The heat balance equation (Physics 8)' }, url: 'https://www.youtube.com/watch?v=Db-6VCRso0M' },
      { kind: 'video', lang: 'vi', source: 'Hocthoaimai', verified: '2026-12-19', title: { vi: 'Bài tập vận dụng phương trình cân bằng nhiệt', en: 'Practice problems on heat balance' }, url: 'https://www.youtube.com/watch?v=9Mi5jxky3gw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Cân bằng nhiệt khi pha nước nóng và lạnh', 'Search video: Thermal equilibrium mixing hot and cold water (English)'), url: search('thermal equilibrium mixing hot and cold water physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Hướng dẫn thử nhiệt độ nước tắm an toàn cho bé (NHS)', 'Search video: Safe baby bath temperature check NHS (English)'), url: search('NHS baby bath water temperature cold water first') }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ chuẩn bị nước tắm cho em bé (khoảng 37–38 °C, người lớn đo bằng nhiệt kế). Con đứng xa ấm nước và tính nhẩm giúp mẹ. Chậu có sẵn 10 L nước máy 25 °C, bên cạnh là ấm nước sôi 100 °C.', 'Mom prepares a baby bath (about 37–38 °C, an adult checks with a thermometer). You stay away from the kettle and estimate for her. The tub holds 10 L of 25 °C tap water beside a kettle at 100 °C.'),
        figure: {
          svg: picHook,
          alt: q('Chậu có 10 lít nước 25 độ C đặt cạnh ấm nước sôi 100 độ C, chưa biết cần bao nhiêu lít.', 'A tub with 10 L of 25 °C water beside a kettle of 100 °C water, amount unknown.')
        },
        prompt: q('Muốn nước trong chậu lên 37 °C (bỏ qua hao phí), mẹ cần rót thêm khoảng bao nhiêu nước sôi?', 'To bring the tub to 37 °C (ignoring heat loss), about how much boiling water must Mom add?'),
        options: [
          { text: q('Khoảng 10 L', 'About 10 L') },
          { text: q('Khoảng 5 L', 'About 5 L') },
          { text: q('Khoảng 1,9 L', 'About 1.9 L') }
        ],
        answer: 2,
        reveal: q('Bỏ qua hao phí: m(100 − 37) = 10(37 − 25), nên 63m = 120 và m ≈ 1,9 L. Mẹ giữ nước lạnh trong chậu trước, rót nước sôi từ từ, khuấy đều rồi đo lại. Con không tự rót nước sôi.', 'Ignoring heat loss: m(100 − 37) = 10(37 − 25), so 63m = 120 and m ≈ 1.9 L. Mom keeps the cold water in the tub first, adds boiling water slowly, stirs well and measures again. Never pour boiling water yourself.')
      },
      explore: {
        intro: q('Mô phỏng việc của người lớn: thêm nước 100 °C vào chậu 10 L nước 25 °C. Con đoán trước, xem nhiệt kế, rồi tính cả phần nhiệt chậu lấy đi.', 'Simulate an adult’s job: adding 100 °C water to a tub with 10 L of 25 °C water. Predict first, read the thermometer, then include the heat taken by the tub.'),
        widget: 'p8-bath-mix/bath-mixer',
        tasks: [
          { id: 'predict-side', auto: true, text: q('Trộn 1 L nước 100 °C với 10 L nước 25 °C: đoán xem nhiệt độ chung gần bên nào.', 'Mix 1 L of 100 °C water with 10 L of 25 °C water: predict which side the final temperature is nearer.') },
          { id: 'toggle-loss', auto: true, text: q('Khi chậu đã có nước nóng, bật "Tính cả nhiệt chậu lấy đi" rồi so hai nhiệt độ.', 'With hot water in the tub, switch on "Include heat taken by the tub" and compare the two temperatures.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ bảo toàn năng lượng nhiệt tới phương trình bậc nhất', 'From thermal energy balance to a linear equation'),
            items: [
              {
                svg: picAxis,
                alt: q('Trục nhiệt độ: 4 lít nước 15 độ C và 2 lít nước 75 độ C trộn thành nước 35 độ C.', 'Temperature line: 4 L of 15 °C water and 2 L of 75 °C water mix to 35 °C.'),
                text: q('Nước nóng (m₁, t₁), nước lạnh (m₂, t₂). Cùng là nước nên c triệt tiêu: m₁(t₁ − t) = m₂(t − t₂).', 'Hot water (m₁, t₁), cold water (m₂, t₂). Both are water, so c cancels: m₁(t₁ − t) = m₂(t − t₂).')
              },
              {
                svg: picLoss,
                alt: q('Chậu nước ấm với các mũi tên nhiệt đi ra thành chậu và không khí.', 'A tub of warm water with arrows of heat going to the tub walls and the air.'),
                text: q('1 L nước có khối lượng khoảng 1 kg. Chậu và không khí nhận bớt nhiệt nên nước thật hơi mát hơn số tính.', '1 L of water has a mass of about 1 kg. The tub and air take some heat, so real water is slightly cooler.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q('Công thức m₁(t₁ − t) = m₂(t − t₂) là mô hình lí tưởng, bỏ qua hao phí. Nước tắm thật cần khoảng 37–38 °C, người lớn đo bằng nhiệt kế trước khi bé vào chậu.', 'The formula m₁(t₁ − t) = m₂(t − t₂) is an ideal model that ignores losses. Real bath water: about 37–38 °C, an adult checks with a thermometer before the baby gets in.')
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('**An toàn khi tắm bé:** Chỉ người lớn rót nước nóng. Không bao giờ để bé một mình trong hay gần chậu, dù một giây. Bị bỏng: báo người lớn, xả nước mát khoảng 20 phút, không đá, không kem đánh răng, không nước mắm.', '**Bath safety:** Only an adult pours hot water. Never leave a baby alone in or near the tub, not for a second. For a burn: tell an adult, run cool water over it about 20 minutes; no ice, toothpaste or fish sauce.')
          },
          {
            type: 'check',
            question: {
              id: 'p8bm-w1',
              type: 'mcq',
              prompt: q('Trộn nước 20 °C với nước 70 °C, bỏ qua hao phí, được nước 58 °C. So hai lượng nước ban đầu, con kết luận gì?', 'Water at 20 °C is mixed with water at 70 °C, with no heat loss, giving 58 °C. What can you conclude about the two starting amounts?'),
              options: [
                { text: q('Lượng nước 70 °C nhiều hơn.', 'There was more 70 °C water.'), correct: true, feedback: q('58 °C cách 70 °C có 12 °C nhưng cách 20 °C tới 38 °C, nên phần nước 70 °C nhiều hơn.', '58 °C is only 12 °C from 70 °C but 38 °C from 20 °C, so there was more 70 °C water.') },
                { text: q('Lượng nước 20 °C nhiều hơn.', 'There was more 20 °C water.'), feedback: q('Nếu nước 20 °C nhiều hơn thì nhiệt độ chung phải thấp hơn 45 °C.', 'With more 20 °C water, the final temperature would be below 45 °C.') },
                { text: q('Hai lượng nước bằng nhau.', 'The two amounts were equal.'), feedback: q('Hai lượng bằng nhau cho đúng 45 °C, không phải 58 °C.', 'Equal amounts would give exactly 45 °C, not 58 °C.') },
                { text: q('Chưa đủ dữ kiện để so sánh.', 'There is not enough data.'), feedback: q('Đủ rồi. Chỉ cần xem 58 °C gần 20 °C hơn hay gần 70 °C hơn.', 'There is enough. Just check whether 58 °C is nearer to 20 °C or to 70 °C.') }
              ],
              explain: q('Từ m₁(70 − 58) = m₂(58 − 20) có 12m₁ = 38m₂, nên m₁ (nước 70 °C) lớn hơn m₂.', 'From m₁(70 − 58) = m₂(58 − 20) we get 12m₁ = 38m₂, so m₁ (the 70 °C water) is larger than m₂.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Chậu nước ấm có nhiệt kế; mũi tên cho thấy một phần nhiệt đi ra ngoài.', 'A tub of warm water with a thermometer; arrows show some heat going out.')
        },
        keyPoints: [
          {
            svg: picBalance,
            alt: q('Nước nóng m₁, t₁ và nước lạnh m₂, t₂ trộn thành nước ở nhiệt độ t.', 'Hot water m₁, t₁ and cold water m₂, t₂ mix to temperature t.'),
            text: q('Pha nước với nước: nhiệt dung riêng c tự triệt tiêu.', 'Water with water: specific heat c cancels out.')
          },
          {
            svg: picAxis,
            alt: q('Trục nhiệt độ: 4 lít nước 15 độ C, 2 lít nước 75 độ C, nhiệt độ chung 35 độ C.', 'Temperature line: 4 L at 15 °C, 2 L at 75 °C, final temperature 35 °C.'),
            text: q('Bằng nhau: t là trung bình cộng. Lệch nhau: t gần bên nhiều hơn.', 'Equal amounts: t is the average. Unequal: t is nearer the larger amount.')
          },
          {
            svg: picLoss,
            alt: q('Nhiệt từ nước đi ra thành chậu và không khí.', 'Heat from the water goes to the tub walls and the air.'),
            text: q('Số tính là lí tưởng; nước thật thường mát hơn một chút.', 'The calculated value is ideal; real water is usually slightly cooler.')
          }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: q('Ôn lại năng lượng nhiệt và nội năng trong KHTN 8.', 'Review thermal energy and internal energy in Science 8.')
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
            prompt: q('Trộn hai lượng nước bằng nhau, bỏ qua hao phí. Tới khi cân bằng, phần nước nóng nguội từ 84 °C xuống 66 °C. Phần nước lạnh ấm lên bao nhiêu?', 'Two equal amounts of water are mixed with no heat loss. By the time they balance, the hot part has cooled from 84 °C to 66 °C. By how much has the cold part warmed?'),
            options: [
              { text: q('18 °C', '18 °C'), correct: true, feedback: q('Phần nóng giảm 84 − 66 = 18 °C. Cùng là nước, cùng khối lượng, nên phần lạnh ấm lên đúng bằng số độ đó.', 'The hot part drops 84 − 66 = 18 °C. Same liquid and same mass, so the cold part warms by the same number of degrees.') },
              { text: q('9 °C', '9 °C'), feedback: q('Không chia đôi. Toàn bộ nhiệt phần nóng toả ra đều truyền cho phần lạnh.', 'Do not halve it. All the heat given out by the hot part goes to the cold part.') },
              { text: q('36 °C', '36 °C'), feedback: q('Muốn ấm lên 36 °C thì phần lạnh phải nhận gấp đôi nhiệt lượng phần nóng toả ra.', 'To warm by 36 °C, the cold part would need twice the heat the hot part gave out.') },
              { text: q('Chưa đủ dữ kiện', 'Not enough data'), feedback: q('Không cần biết nhiệt độ ban đầu của nước lạnh. Khối lượng và c bằng nhau thì độ tăng bằng độ giảm.', 'The cold water’s starting temperature is not needed. With equal mass and equal c, the rise equals the drop.') }
            ],
            explain: q('Nhiệt toả ra bằng nhiệt thu vào: m·c·(84 − 66) = m·c·Δt. Hai bên có cùng m và c nên Δt = 18 °C.', 'Heat given out equals heat taken in: m·c·(84 − 66) = m·c·Δt. Both sides share m and c, so Δt = 18 °C.')
          },
          {
            id: 'p8bm-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Người lớn pha 2 L nước sôi 100 °C với 8 L nước lạnh 25 °C, bỏ qua hao phí. Con tính nhiệt độ khi cân bằng theo °C.', 'An adult mixes 2 L of 100 °C boiling water with 8 L of 25 °C cold water, with no heat loss. Work out the equilibrium temperature in °C.'),
            answer: 40,
            unit: q('°C', '°C'),
            wrongFeedback: q('Lập phương trình 2(100 − t) = 8(t − 25) rồi giải tìm t.', 'Set up 2(100 − t) = 8(t − 25) and solve for t.'),
            explain: q('2(100 − t) = 8(t − 25) suy ra 10t = 400, nên t = 40 °C.', '2(100 − t) = 8(t − 25) gives 10t = 400, so t = 40 °C.')
          },
          {
            id: 'p8bm-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bố pha 5 L nước 26 °C với 1 L nước 62 °C, bỏ qua hao phí. Hùng tính t = (26 + 62) : 2 = 44 °C. Hùng sai ở đâu?', 'Dad mixes 5 L of 26 °C water with 1 L of 62 °C water, with no heat loss. Hung works out t = (26 + 62) ÷ 2 = 44 °C. Where did Hung go wrong?'),
            options: [
              { text: q('Lấy trung bình dù hai lượng nước khác nhau.', 'Averaged although the amounts differ.'), correct: true, feedback: q('Trung bình cộng chỉ đúng khi hai lượng nước bằng nhau. Ở đây t = 32 °C, gần 26 °C hơn.', 'The average works only for equal amounts. Here t = 32 °C, closer to 26 °C.') },
              { text: q('Quên đổi hai nhiệt độ sang kelvin.', 'Forgot to change both to kelvin.'), feedback: q('Đổi sang kelvin, chia đôi rồi đổi lại vẫn ra 44 °C. Lỗi nằm ở chỗ khác.', 'Changing to kelvin, halving and changing back still gives 44 °C. The error is elsewhere.') },
              { text: q('Quên nhân kết quả với nhiệt dung riêng c.', 'Forgot to multiply by specific heat c.'), feedback: q('Cả hai phần đều là nước nên c triệt tiêu, không cần nhân.', 'Both parts are water, so c cancels and is not needed.') },
              { text: q('Phải lấy 62 − 26 rồi mới chia đôi.', 'Should have halved 62 − 26 instead.'), feedback: q('Cách đó ra 18 °C, thấp hơn cả nước lạnh 26 °C nên không thể đúng.', 'That gives 18 °C, colder than the 26 °C water, so it cannot be right.') }
            ],
            explain: q('1 × (62 − t) = 5 × (t − 26), nên 6t = 192 và t = 32 °C.', '1 × (62 − t) = 5 × (t − 26), so 6t = 192 and t = 32 °C.')
          },
          {
            id: 'p8bm-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picLine,
              alt: q('Trục nhiệt độ từ 20 độ C (6 L) tới 60 độ C (2 L), điểm cân bằng t chưa biết.', 'Temperature line from 20 °C (6 L) to 60 °C (2 L); the equilibrium point t is unknown.')
            },
            prompt: q('Ghép KHTN 8 và Toán 8: pha 6 L nước 20 °C với 2 L nước 60 °C, bỏ qua hao phí. Nhiệt độ cân bằng t bằng bao nhiêu?', 'Linking Science 8 and Maths 8: mix 6 L of 20 °C water with 2 L of 60 °C water, with no heat loss. What is the equilibrium temperature t?'),
            options: [
              { text: q('30 °C', '30 °C'), correct: true, feedback: q('Chuẩn! Giải 2(60 − t) = 6(t − 20) → 8t = 240 → t = 30 °C.', 'Spot on! Solving 2(60 − t) = 6(t − 20) gives 8t = 240, so t = 30 °C.') },
              { text: q('40 °C', '40 °C'), feedback: q('40 °C chỉ đúng khi hai thể tích bằng nhau; ở đây nước 20 °C nhiều hơn nước 60 °C.', '40 °C requires equal volumes; here 20 °C water has a larger volume than 60 °C water.') },
              { text: q('50 °C', '50 °C'), feedback: q('Đảo ngược tỉ lệ rồi: nước 20 °C nhiều hơn nên t phải nằm gần 20 °C hơn (30 °C).', 'That flips the ratio: 20 °C has more volume so t must sit closer to 20 °C (30 °C).') },
              { text: q('25 °C', '25 °C'), feedback: q('Thay vào phương trình: 2(60 − t) = 6(t − 20) cho t = 30 °C, tức tăng thêm 10 °C.', 'Plugging into 2(60 − t) = 6(t − 20) gives t = 30 °C, a 10 °C rise.') }
            ],
            explain: q('2(60 − t) = 6(t − 20) suy ra 120 − 2t = 6t − 120 → 8t = 240 → t = 30 °C.', '2(60 − t) = 6(t − 20) gives 8t = 240, so t = 30 °C.')
          },
          {
            id: 'p8bm-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Chậu có 12 L nước 22 °C. Người lớn muốn pha thành 37 °C bằng nước nóng 97 °C, bỏ qua hao phí. Con tính giúp cần rót thêm bao nhiêu lít nước nóng?', 'A tub holds 12 L of 22 °C water. An adult wants to bring it to 37 °C with 97 °C hot water, with no heat loss. How many litres of hot water are needed?'),
            answer: 3,
            unit: q('L', 'L'),
            wrongFeedback: q('Lập phương trình m(97 − 37) = 12(37 − 22) rồi giải tìm m.', 'Set up m(97 − 37) = 12(37 − 22) and solve for m.'),
            explain: q('m(97 − 37) = 12(37 − 22) suy ra 60m = 180, nên m = 3 L.', 'm(97 − 37) = 12(37 − 22) gives 60m = 180, so m = 3 L.')
          },
          {
            id: 'p8bm-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Bố tính lí tưởng được 36 °C nhưng pha trong chậu 20 °C chỉ đo được 34,4 °C. Pha y như vậy trong chậu ấm sẵn 30 °C thì đo được bao nhiêu?', 'Dad calculates an ideal 36 °C, but in a 20 °C tub the thermometer reads 34.4 °C. If the same mix is made in a tub already at 30 °C, what would it read?'),
            options: [
              { text: q('Giữa 34,4 °C và 36 °C.', 'Between 34.4 °C and 36 °C.'), correct: true, feedback: q('Chậu 30 °C cần ít nhiệt hơn để ấm lên, nên nước mất ít nhiệt hơn. Vẫn còn hao phí nên chưa tới 36 °C.', 'A 30 °C tub needs less heat to warm up, so the water loses less. Some heat is still lost, so it stays below 36 °C.') },
              { text: q('Vẫn đúng bằng 34,4 °C.', 'Exactly 34.4 °C again.'), feedback: q('Chậu ấm sẵn lấy của nước ít nhiệt hơn chậu 20 °C, nên số chỉ phải khác.', 'A warmer tub takes less heat from the water than a 20 °C tub, so the reading must change.') },
              { text: q('Cao hơn 36 °C một chút.', 'Slightly above 36 °C.'), feedback: q('Chậu 30 °C vẫn lạnh hơn nước pha, nên nó lấy nhiệt của nước chứ không truyền thêm.', 'A 30 °C tub is still cooler than the mix, so it takes heat from the water and adds none.') },
              { text: q('Thấp hơn 34,4 °C một chút.', 'Slightly below 34.4 °C.'), feedback: q('Chậu ấm hơn thì hao phí ít đi, nên nước phải ấm hơn lần trước.', 'A warmer tub means less heat lost, so the water ends up warmer than before.') }
            ],
            explain: q('Con số 36 °C là khi không hao phí. Chậu càng gần nhiệt độ của nước thì càng lấy ít nhiệt, nên số đo càng gần 36 °C.', '36 °C assumes no heat loss. The closer the tub is to the water temperature, the less heat it takes, so the reading gets closer to 36 °C.')
          }
        ]
      },
      apply: {
        intro: q('Dùng cân bằng nhiệt và quy tắc an toàn khi xem người lớn pha nước tắm cho em bé.', 'Use heat balance and safety rules when watching an adult mix a baby bath.'),
        questions: [
          {
            id: 'p8bm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Chậu nhựa lấy bớt nhiệt nên nước hơi mát hơn số tính. Người lớn nên làm cách nào để pha nước tắm an toàn nhất?', 'A plastic tub takes some heat, so the water is slightly cooler than calculated. How should an adult mix the bath most safely?'),
            options: [
              { text: q('Rót lượng ước tính, khuấy, thử; còn mát mới thêm từng chút nóng.', 'Pour the estimate, stir, check; add hot splashes if still cool.'), correct: true, feedback: q('Đúng. Thêm nước nóng từng ít một, khuấy đều và đo lại, xong hết rồi mới đặt bé vào chậu.', 'Right. Add hot water a little at a time, stir well and measure again; only then does the baby go in.') },
              { text: q('Đổ luôn lượng nước sôi gấp đôi công thức ngay từ đầu để trừ hao sẵn.', 'Pour double the calculated boiling water right away to pre-compensate.'), feedback: q('Nguy hiểm! Nước sôi gấp đôi làm nước nóng hơn mức cần nhiều, có thể làm bé bị bỏng.', 'Dangerous! Twice the boiling water makes the bath far too hot and can scald the baby.') },
              { text: q('Rót đúng 1,9 L rồi cho bé vào luôn, không cần thử lại.', 'Pour 1.9 L and put baby in right away without checking.'), feedback: q('Nguy hiểm! Không khuấy và không thử lại thì có thể còn chỗ nước rất nóng làm bé bỏng, hoặc nước quá lạnh.', 'Dangerous! Without stirring and checking, there may be very hot patches that scald the baby, or the water may be too cold.') },
              { text: q('Không khuấy sau khi thêm nước nóng để lớp ấm giữ ở phía trên.', 'Skip stirring after adding hot water so warmth stays on top.'), feedback: q('Nguy hiểm! Không khuấy thì có chỗ nước rất nóng, có thể làm bỏng da bé. Luôn phải khuấy thật đều.', 'Dangerous! Without stirring, some patches stay very hot and can scald the baby. Always stir well.') }
            ],
            explain: q('Người lớn thêm nước nóng từng ít một, khuấy đều và kiểm tra lại. Pha và thử xong mới đặt bé vào chậu.', 'The adult adds hot water a little at a time, stirs well and checks again. The baby goes in only after the water is mixed and checked.')
          },
          {
            id: 'p8bm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('NHS khuyên đổ nước lạnh trước, nước nóng sau. Khuấy đều và bỏ qua hao phí thì thứ tự nào cũng cho cùng nhiệt độ cân bằng. Vậy vì sao đổ lạnh trước an toàn hơn?', 'The NHS says cold water first, then hot. With stirring and no heat loss, either order gives the same equilibrium temperature. So why is cold first safer?'),
            options: [
              { text: q('Trong lúc pha, nước trong chậu không nóng hơn mức cuối.', 'While mixing, the tub water never gets hotter than the final value.'), correct: true, feedback: q('Đúng. Nhiệt độ tăng dần từ nước lạnh lên mức cân bằng. Đổ nóng trước thì lúc đầu trong chậu chỉ có nước rất nóng.', 'Right. The temperature climbs from cold up to equilibrium. With hot first, the tub holds only very hot water at the start.') },
              { text: q('Nước lạnh có sẵn sẽ truyền nhiệt sang phần nước nóng đổ vào.', 'The cold water already there passes heat to the hot water poured in.'), feedback: q('Nhiệt tự truyền từ nước nóng sang nước lạnh, không có chiều ngược lại.', 'Heat flows by itself from hot water to cold water, not the other way.') },
              { text: q('Đổ lạnh trước thì chỉ cần một nửa lượng nước nóng để ấm bằng thế.', 'With cold first, half the hot water is enough to reach the same warmth.'), feedback: q('Lượng nước nóng tính từ m₁(t₁ − t) = m₂(t − t₂), không phụ thuộc thứ tự đổ.', 'The hot water needed comes from m₁(t₁ − t) = m₂(t − t₂) and does not depend on the order.') },
              { text: q('Đổ lạnh trước thì nước tự dừng ở đúng mức, khỏi phải đo.', 'With cold first, the water stops at the right value by itself, no check needed.'), feedback: q('Nguy hiểm! Rót nhiều nước nóng hơn thì nước nóng hơn. Người lớn vẫn phải đo trước khi cho bé vào.', 'Dangerous! More hot water makes the bath hotter. An adult must still check before the baby gets in.') }
            ],
            explain: q('Thứ tự đổ không đổi nhiệt độ cân bằng. Nhưng đổ lạnh trước thì không lúc nào trong chậu chỉ có nước rất nóng, nên giảm nguy cơ bỏng.', 'The order does not change the equilibrium temperature. But with cold first, the tub never holds only very hot water, so the risk of a scald is lower.')
          },
          {
            id: 'p8bm-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nhà không có nhiệt kế đo nước tắm. Người lớn đã đổ lạnh trước, thêm nóng và khuấy đều. Theo NHS, cách thử nước an toàn nhất là gì?', 'There is no bath thermometer at home. An adult has run cold water first, added hot water and stirred well. What is the safest check, according to the NHS?'),
            options: [
              { text: q('Nhúng khuỷu tay vào; thấy ấm ngang thân nhiệt, không nóng là đạt.', 'Dip an elbow in; it should feel like body temperature, not hot.'), correct: true, feedback: q('Đúng. Da ở khuỷu tay cảm nhận nóng rõ hơn bàn tay, nên dễ nhận ra nước còn quá nóng.', 'Right. Skin at the elbow feels heat better than the hand, so it is easier to notice water that is too hot.') },
              { text: q('Chạm nhanh đầu ngón tay trỏ vào mặt nước rồi nhấc lên ngay cho tiện.', 'Quickly tap the water surface with one fingertip and pull right out.'), feedback: q('Nguy hiểm! Đầu ngón tay người lớn chịu nóng tốt hơn da bé, lại chỉ chạm mặt nước nên dễ bỏ sót nước quá nóng.', 'Dangerous! An adult’s fingertip stands more heat than a baby’s skin and only touches the surface, so it can miss water that is too hot.') },
              { text: q('Chỉ cần nhìn mặt nước không thấy hơi bốc trắng là chắc chắn đã đạt.', 'Simply check that no white steam is rising to know it is safe.'), feedback: q('Nguy hiểm! Nước không bốc hơi trắng vẫn có thể đủ nóng để làm bỏng da trẻ nhỏ.', 'Dangerous! Water with no visible steam can still be hot enough to scald a young child.') },
              { text: q('Nhúng nhanh cả bàn tay, thấy không rát là cho bé tắm.', 'Dip the whole hand briefly; if it feels fine, bathe baby.'), feedback: q('Nguy hiểm! Da bàn tay người lớn chịu nóng tốt hơn da bé, nên nước vẫn có thể làm bé bỏng.', 'Dangerous! An adult’s hand stands hotter water than a baby’s skin, so the water can still scald the baby.') }
            ],
            explain: q('Không có nhiệt kế thì người lớn khuấy đều rồi thử bằng khuỷu tay: nước phải ấm ngang thân nhiệt, không nóng. Có nhiệt kế thì vẫn nên đo.', 'Without a thermometer, an adult stirs well and tests with an elbow: the water should feel like body temperature, not hot. With a thermometer, measure it.')
          },
          {
            id: 'p8bm-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Một người lớn đổ nước sôi vào chậu trước rồi thêm nước lạnh. Thấy hết bốc hơi, người đó đặt bé vào và quay đi lấy khăn. Con chỉ ra ba chỗ phải sửa và nói vì sao.', 'An adult puts boiling water in the tub first, then adds cold. Once the steam is gone, they put the baby in and turn away to fetch a towel. Name three things to correct and say why.'),
            points: [
              q('Đổ nước lạnh trước rồi mới thêm nước nóng', 'Cold water first, then hot'),
              q('Khuấy đều và thử nhiệt độ, không chỉ nhìn hơi nước', 'Stir and test the temperature, not just look for steam'),
              q('Không rời bé dù chỉ một giây; chuẩn bị khăn từ trước', 'Never leave the baby, not for a second; have the towel ready')
            ],
            model: q('1) Đổ nước lạnh trước, nóng sau, để chậu không lúc nào chỉ có nước sôi. 2) Khuấy đều rồi đo (khoảng 37–38 °C, người lớn đo bằng nhiệt kế): hết bốc hơi vẫn có thể quá nóng. 3) Lấy khăn trước, luôn ở cạnh bé, dù một giây cũng không rời: bé có thể chìm rất nhanh, cả khi nước nông.', '1) Run cold water first, then hot, so the tub never holds only boiling water. 2) Stir well and measure (about 37–38 °C, an adult checks with a thermometer), because water with no steam can still be too hot. 3) Get the towel before the bath and stay beside the baby, never leaving even for a second: a baby can slip under very quickly, even in shallow water.'),
            explain: q('Ba chỗ phải sửa: thứ tự đổ nước, cách thử nước và việc rời bé.', 'The three corrections: the pouring order, the way of testing, and leaving the baby.')
          }
        ],
        mission: q('Khi người lớn pha nước ấm, con đứng xa ấm nước và dùng phương trình tính xem cần bao nhiêu nước nóng. Người lớn rót và đo bằng nhiệt kế; con ghi số tính, số đo rồi so sánh.', 'When an adult mixes warm water, stay away from the kettle and use the equation to work out the hot water needed. The adult pours and measures with a thermometer; you write down both values and compare.')
      },
      review: {
        cards: [
          { id: 'p8bm-r1', front: q('Vì sao khi pha nước nóng với nước lạnh, nhiệt dung riêng c biến mất khỏi phương trình?', 'Why does specific heat c cancel when mixing hot and cold water?'), back: q('Hai phần đều là nước, cùng c = 4180 J/(kg·K). Chia hai vế cho c còn m₁(t₁ − t) = m₂(t − t₂).', 'Both parts are water with the same c = 4180 J/(kg·K). Dividing both sides by c leaves m₁(t₁ − t) = m₂(t − t₂).') },
          { id: 'p8bm-r2', front: q('Khi nào nhiệt độ hỗn hợp đúng bằng trung bình cộng (t₁ + t₂)/2?', 'When does the mixed temperature equal the exact average (t₁ + t₂)/2?'), back: q('Khi pha hai khối lượng bằng nhau của cùng một chất lỏng và bỏ qua hao phí nhiệt.', 'When mixing equal masses of the same liquid while ignoring heat losses.') },
          { id: 'p8bm-r3', front: q('Pha 10 L nước 25 °C với nước sôi 100 °C để đạt 37 °C cần khoảng mấy lít nước sôi (lí tưởng)?', 'How much 100 °C water brings 10 L of 25 °C water to 37 °C (ideal)?'), back: q('m(100 − 37) = 10(37 − 25) → 63m = 120 → m ≈ 1,9 L.', 'm(100 − 37) = 10(37 − 25) → 63m = 120 → m ≈ 1.9 L.') },
          { id: 'p8bm-r4', front: q('Vì sao nước pha thực tế trong chậu nhựa thường hơi mát hơn số tính bằng công thức?', 'Why is real bath water in a plastic tub slightly cooler than calculated?'), back: q('Vì thành chậu và không khí xung quanh cũng hấp thụ một phần nhiệt lượng từ nước nóng.', 'Because the tub walls and surrounding air absorb part of the heat from the hot water.') },
          { id: 'p8bm-r5', front: q('Thứ tự đổ nước và cách thử nhiệt độ an toàn cho trẻ nhỏ khi không có nhiệt kế là gì?', 'What are the safe pouring order and thermometer-free check for a baby bath?'), back: q('Người lớn đổ lạnh trước, thêm nóng từ từ, khuấy đều, nhúng khuỷu tay thấy ấm ngang thân nhiệt, không nóng. Luôn ở cạnh bé, dù một giây cũng không rời.', 'An adult runs cold water first, adds hot slowly, stirs well and dips an elbow: like body temperature, not hot. Always stay with the baby, never leaving even for a second.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

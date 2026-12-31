/* s3-pet-food - Nuôi thú cưng: một tuần ăn bao nhiêu gam? (Liên môn TNXH 3 Động vật x Toán 3 Gam, phép nhân).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All pet daily rations (g) are assumed illustrative numbers (số liệu giả sử).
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

  /* Hook figure: 1 kg cat food bag vs 80 g/day bowl */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="218" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="52" y="34" width="100" height="106" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    F(102, 96, '1 kg', ORANGE, 26) +
    B(102, 174, 'Túi hạt mèo', 'Cat food bag', 18, ORANGE) +
    '<rect x="208" y="12" width="180" height="218" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<path d="M242,96 L354,96 L342,138 L254,138 Z" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(298, 78, '80 g', BLUE, 24) +
    B(298, 174, 'Ăn mỗi ngày', 'Eaten daily', 18, BLUE), 244);

  /* Why figure 1: Animal diets & teeth (cat vs rabbit vs chicken) */
  var picDiet = card(
    '<rect x="12" y="12" width="376" height="108" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Mèo: ăn thịt, cá (động vật)', 'Cat: eats meat, fish', 18, ORANGE) +
    B(200, 84, 'Răng nanh nhọn giữ, xé thức ăn', 'Sharp teeth tear food', 18, INK) +
    '<rect x="12" y="132" width="376" height="108" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 158, 'Thỏ: ăn cỏ, rau (thực vật)', 'Rabbit: eats hay, greens', 18, GREEN) +
    B(200, 204, 'Răng cửa gặm, răng hàm nghiền cỏ', 'Front teeth gnaw, back grind', 18, INK), 252);

  /* Why figure 2: Convert 1 kg = 1 000 g & multiply by 7 days */
  var picMath = card(
    '<rect x="12" y="12" width="376" height="94" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đổi cùng đơn vị gam trước:', 'Convert to grams first:', 18, BLUE) +
    F(200, 92, '1 kg = 1 000 g', BLUE, 22) +
    '<rect x="12" y="120" width="376" height="94" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 148, 'Nhân số gam/ngày với 7 ngày:', 'Multiply daily grams by 7:', 18, PURPLE) +
    F(200, 200, '80 × 7 = 560 g', PURPLE, 22), 228);

  /* Connect figure: Rabbit 1 kg hay bag, 120 g/day for 3 days (assumed, matches the apply table) */
  var picConnectBag = card(
    '<rect x="12" y="12" width="376" height="196" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="54" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 34, 'Túi cỏ khô 1 kg (1 000 g)', '1 kg (1000 g) hay bag', 18, GREEN) +
    '<rect x="34" y="88" width="200" height="44" rx="8" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    F(134, 117, '120 × 3 = 360 g', BLUE, 19) +
    '<rect x="242" y="88" width="124" height="44" rx="8" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    F(304, 117, '? g', ORANGE, 20) +
    B(200, 162, 'Đã ăn 3 ngày → Còn bao nhiêu?', '3 days eaten → How much left?', 18, INK), 222);

  /* Apply figure: Assumed daily rations table for 3 pets */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.orange + '"/>' +
    B(200, 36, 'Khẩu phần 1 ngày (giả sử)', 'Daily ration (assumed)', 18, ORANGE) +
    seg(12, 70, 388, 70, ORANGE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(258, 70, 258, 234, '#cbd5e1', 1.8) +
    B(135, 92, 'Mèo (ăn thịt, cá)', 'Cat (meat, fish)', 18, ORANGE) + F(323, 105, '80 g', ORANGE, 20) +
    B(135, 146, 'Thỏ (ăn cỏ khô)', 'Rabbit (hay)', 18, GREEN) + F(323, 159, '120 g', GREEN, 20) +
    B(135, 200, 'Rùa nước (hạt)', 'Turtle (pellets)', 18, BLUE) + F(323, 213, '30 g', BLUE, 20), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="4"/>' +
      T(240, 42, 'THÚ CƯNG & TÍNH GAM', 'PET FOOD & GRAMS', { size: 20, weight: 800, fill: '#9a3412' });
    s += cell(10, 100, ORANGE) + B(122, 140, 'Nhóm thức ăn', 'Diet groups', 18, ORANGE) +
      B(122, 196, 'Mèo: thịt, cá', 'Cat: meat, fish', 18, INK) +
      B(122, 252, 'Thỏ: cỏ khô, rau', 'Rabbit: hay, greens', 18, GREEN);
    s += cell(245, 100, BLUE) + B(357, 140, 'Đổi đơn vị trước', 'Convert units first', 18, BLUE) +
      F(357, 204, '1 kg = 1 000 g', BLUE, 20) +
      B(357, 252, 'Rồi nhân hoặc chia', 'Then multiply/divide', 18, INK);
    s += cell(10, 322, PURPLE) + B(122, 362, 'Tính lượng 1 tuần', 'Weekly amount', 18, PURPLE) +
      B(122, 418, 'Lấy 1 ngày × 7', 'Daily amount × 7', 18, INK) +
      F(122, 476, '80 × 7 = 560 g', PURPLE, 19);
    s += cell(245, 322, GREEN) + B(357, 362, 'Cho ăn an toàn', 'Feed safely', 18, GREEN) +
      B(357, 418, 'Đúng món hợp răng', 'Right food for teeth', 18, INK) +
      B(357, 474, 'Đủ nước sạch', 'Fresh clean water', 18, BLUE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Không cho ăn sô-cô-la, đồ mặn!', 'No chocolate or salty food!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpDiet = card(B(200, 64, 'Mèo ăn thịt; thỏ ăn cỏ', 'Cats eat meat; rabbits eat hay', 18, ORANGE) +
    B(200, 134, 'Răng miệng hợp thức ăn', 'Teeth match their food', 18, INK), 210);
  var kpKg = card(B(200, 64, 'Đổi 1 kg bằng 1 000 g', 'Convert 1 kg to 1000 g', 18, BLUE) +
    B(200, 134, 'Cùng đơn vị rồi mới tính', 'Match units before computing', 18, INK), 210);
  var kpWeek = card(B(200, 64, 'Tính cả tuần thì nhân 7', 'Multiply by 7 for a week', 18, PURPLE) +
    B(200, 134, '120 g × 7 = 840 g', '120 g × 7 = 840 g', 18, INK), 210);
  var kpSafe = card(B(200, 64, 'Tránh sô-cô-la và đồ mặn', 'Avoid chocolate and salty food', 18, RED) +
    B(200, 134, 'Không cho ăn đồ của người', 'Skip human snacks for pets', 18, INK), 210);

  KL.registerLesson({
    id: 's3-pet-food',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Một túi hạt nặng 1 kg có đủ cho mèo ăn một tuần không, và vì sao mèo với thỏ ăn khác nhau hẳn?',
      en: 'Does a 1 kg food bag last a cat for a week, and why do cats and rabbits eat completely different foods?'
    },

    terms: [
      { vi: 'động vật ăn thực vật', en: 'herbivore', note: { vi: 'con vật ăn cỏ, lá, rau như thỏ, trâu, bò', en: 'animals that eat plants like rabbits and cows' } },
      { vi: 'động vật ăn động vật', en: 'carnivore', note: { vi: 'con vật ăn thịt, cá như mèo, hổ, báo', en: 'animals that eat meat and fish like cats' } },
      { vi: 'gam (g) và ki-lô-gam (kg)', en: 'gram (g) and kilogram (kg)', note: { vi: 'đơn vị đo khối lượng: 1 kg = 1 000 g', en: 'units of mass: 1 kg = 1000 g' } },
      { vi: 'khẩu phần', en: 'daily ration', note: { vi: 'lượng thức ăn vừa đủ cho con vật trong một ngày', en: 'the right amount of food for a pet each day' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Gam và ki-lô-gam: 1 kg = 1 000 g (Toán 3)', en: 'Grams and kilograms: 1 kg = 1000 g (Maths 3)' },
        url: 'https://www.youtube.com/watch?v=-W7RFgN-Vt0' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Tìm hiểu nhóm động vật ăn thịt', en: 'Exploring meat-eating animals' },
        url: 'https://www.youtube.com/watch?v=efgKjv5-6ng' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Thực hành với ki-lô-gam (Toán 3)', en: 'Hands-on with kilograms (Maths 3)' },
        url: 'https://www.youtube.com/watch?v=CviLKFcTJ5E' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Động vật ăn cỏ, ăn thịt và ăn tạp (tiếng Anh)', en: 'Herbivores carnivores omnivores science for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('herbivores carnivores omnivores teeth kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đổi ki-lô-gam sang gam Toán lớp 3 (tiếng Anh)', en: 'Kilograms and grams word problems grade 3 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('kilograms to grams word problems grade 3 math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Mẹ mua túi hạt mèo nặng 1 kg. Giả sử mỗi ngày mèo ăn 80 g. Nam nhẩm "1 không chia được cho 80" nên tưởng túi không đủ 1 ngày.',
          en: 'Mum buys a 1 kg bag of cat food. Assume the cat eats 80 g/day. Nam tries "1 divided by 80" and thinks the bag cannot last a day.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Bên trái: túi hạt mèo 1 kg. Bên phải: bát thức ăn mỗi ngày 80 g.', en: 'Left: 1 kg cat food bag. Right: 80 g daily food bowl.' }
        },
        prompt: { vi: 'Vì sao Nam nhẩm nhầm khi lấy 1 chia cho 80?', en: 'Why was Nam wrong to divide 1 by 80?' },
        options: [
          { text: { vi: 'Vì 1 kg nhỏ hơn 80 g rất nhiều', en: 'Because 1 kg is much less than 80 g' } },
          { text: { vi: 'Quên đổi 1 kg thành 1 000 g', en: 'Forgot to convert 1 kg to 1000 g' } },
          { text: { vi: 'Vì phải lấy 80 cộng thêm 1 kg', en: 'Because you must add 80 and 1 kg' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Chính xác!** Phải đổi cùng đơn vị trước: `1 kg = 1 000 g`. Với 1 000 g, mỗi ngày 80 g thì mèo ăn được cả tuần mà vẫn còn dư nhiều!',
          en: '**Right!** Convert to the same unit first: `1 kg = 1000 g`. Eating 80 g/day, a cat can eat for a whole week with plenty left!'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn lượng gam mỗi ngày và số ngày ăn (giả sử) để xem tổng gam và lượng còn lại trong túi 1 kg, rồi trả lời hai câu hỏi nhỏ.',
          en: 'Pick daily grams and days (assumed) to see total grams and what remains in a 1 kg bag, then answer two quick questions.'
        },
        widget: 's3-pet-food/pet-scale',
        tasks: [
          { id: 'try-cat-week', auto: true, text: { vi: 'Chọn 80 g/ngày và 7 ngày (mèo ăn 1 tuần).', en: 'Pick 80 g/day and 7 days (cat for 1 week).' } },
          { id: 'try-rabbit-week', auto: true, text: { vi: 'Chọn 120 g/ngày và 7 ngày (thỏ ăn 1 tuần).', en: 'Pick 120 g/day and 7 days (rabbit for 1 week).' } },
          { id: 'check-week', auto: true, text: { vi: 'Chọn đúng lượng thức ăn 1 tuần của mèo (80 g/ngày).', en: 'Pick the right weekly grams for a cat (80 g/day).' } },
          { id: 'check-safe', auto: true, text: { vi: 'Trả lời đúng xem có nên cho mèo ăn sô-cô-la không.', en: 'Answer whether cats should eat human chocolate.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Nuôi thú cưng cần chọn đúng thức ăn an toàn và đổi gam để tính khẩu phần.',
            en: 'Caring for pets means picking safe food and converting grams for portions.'
          } },
          { type: 'chain', title: { vi: 'Thức ăn hợp con vật và cách tính gam', en: 'Right food and computing grams' }, items: [
            { svg: picDiet, alt: { vi: 'Mèo ăn thịt cá, răng nanh nhọn; thỏ ăn cỏ rau, răng cửa gặm và răng hàm nghiền.', en: 'Cats eat meat with sharp teeth; rabbits eat hay with gnawing and grinding teeth.' },
              text: { vi: 'Răng miệng mỗi loài hợp với **loại thức ăn** của nó.', en: 'Each animal\'s teeth match the **kind of food** it eats.' } },
            { svg: picMath, alt: { vi: 'Đổi 1 kg = 1 000 g trước rồi nhân số gam mỗi ngày với 7 ngày: 80 × 7 = 560 g.', en: 'Convert 1 kg = 1000 g first, then multiply daily grams by 7: 80 × 7 = 560 g.' },
              text: { vi: 'Đổi **1 kg = 1 000 g** trước khi trừ, nhân hay chia.', en: 'Convert **1 kg = 1000 g** before subtracting, multiplying, or dividing.' } }
          ] },
          { type: 'check', question: { id: 's3pf-c1', type: 'mcq',
            prompt: { vi: 'Vì sao bộ răng của mèo và bộ răng của thỏ có hình dạng khác nhau?', en: 'Why are a cat\'s teeth shaped differently from a rabbit\'s teeth?' },
            options: [
              { text: { vi: 'Vì mỗi loài ăn món khác nhau', en: 'Because they eat different food' }, correct: true, feedback: { vi: 'Đúng! Mèo có răng nanh nhọn để giữ, xé thịt; thỏ có răng cửa gặm và răng hàm nghiền cỏ.', en: 'Right! Cats have sharp teeth for meat; rabbits have teeth for gnawing and grinding plants.' } },
              { text: { vi: 'Vì thỏ sống lâu hơn mèo', en: 'Because rabbits live longer' }, feedback: { vi: 'Hình dạng răng phụ thuộc vào loại thức ăn (thịt hay cỏ), không phải tuổi thọ.', en: 'Tooth shape depends on diet, not lifespan.' } },
              { text: { vi: 'Vì mèo ăn nhiều hơn thỏ', en: 'Because cats eat more daily' }, feedback: { vi: 'Thỏ ăn cỏ nặng hơn (120 g) nhưng khác răng là do kiểu thức ăn.', en: 'Tooth shape matches food type, not daily weight.' } },
              { text: { vi: 'Vì thỏ không dùng răng ăn cỏ', en: 'Because rabbits never chew' }, feedback: { vi: 'Thỏ dùng răng liên tục để gặm và nghiền cỏ khô.', en: 'Rabbits use teeth constantly to gnaw and grind hay.' } }
            ],
            explain: { vi: 'Cấu tạo răng và miệng của động vật thích nghi với loại thức ăn chúng ăn.', en: 'An animal\'s teeth and mouth are adapted to the food it eats.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn cho thú cưng:** Không cho mèo, chó, thỏ ăn **sô-cô-la, đồ mặn hay xương nhỏ sắc** của người vì dễ gây ngộ độc hoặc hóc.',
            en: '**Pet safety:** Never feed pets **chocolate, salty human food, or sharp small bones**, which can poison or choke them.'
          } },
          { type: 'check', question: { id: 's3pf-c2', type: 'mcq',
            prompt: { vi: 'Giả sử mỗi ngày chó con ăn 90 g hạt. Trong 1 tuần (7 ngày), chó con ăn hết bao nhiêu gam?', en: 'Assume a puppy eats 90 g of food each day. How many grams does it eat in 1 week (7 days)?' },
            options: [
              { text: { vi: '630 g', en: '630 g' }, correct: true, feedback: { vi: 'Chuẩn! 90 × 7 = 630 g.', en: 'Right! 90 × 7 = 630 g.' } },
              { text: { vi: '97 g', en: '97 g' }, feedback: { vi: '7 ngày ăn 7 lần nên phải nhân 90 × 7, không cộng 90 + 7.', en: '7 days means multiplying 90 × 7, not adding 90 + 7.' } },
              { text: { vi: '540 g', en: '540 g' }, feedback: { vi: '1 tuần có 7 ngày nên phải nhân với 7, không phải 6 ngày.', en: 'A week has 7 days, so multiply by 7, not 6.' } },
              { text: { vi: '63 g', en: '63 g' }, feedback: { vi: '9 chục × 7 = 63 chục, nhớ viết thêm chữ số 0.', en: '9 tens × 7 = 63 tens; remember the zero.' } }
            ],
            explain: { vi: 'Một tuần có 7 ngày: 90 × 7 = 630 (g).', en: 'One week has 7 days: 90 × 7 = 630 g.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: nhóm thức ăn mèo/thỏ, đổi 1 kg = 1 000 g trước, tính lượng 1 tuần nhân 7, tránh sô-cô-la và đồ mặn.', en: 'Four-box map: cat/rabbit diets, convert 1 kg = 1000 g first, weekly amount × 7, avoid chocolate and salty food.' },
          caption: { vi: 'Tóm tắt cách chọn thức ăn an toàn và tính gam cho thú cưng.', en: 'Summary of safe pet feeding and gram calculations.' }
        },
        keyPoints: [
          { svg: kpDiet, alt: { vi: 'Mèo ăn thịt; thỏ ăn cỏ.', en: 'Cats eat meat; rabbits eat hay.' },
            text: { vi: 'Mèo ăn thịt; thỏ ăn cỏ.', en: 'Cats eat meat; rabbits eat hay.' } },
          { svg: kpKg, alt: { vi: 'Đổi 1 kg bằng 1 000 g.', en: 'Convert 1 kg to 1000 g.' },
            text: { vi: 'Đổi 1 kg bằng 1 000 g.', en: 'Convert 1 kg to 1000 g.' } },
          { svg: kpWeek, alt: { vi: 'Tính cả tuần thì nhân 7.', en: 'Multiply by 7 for a week.' },
            text: { vi: 'Tính cả tuần thì nhân 7.', en: 'Multiply by 7 for a week.' } },
          { svg: kpSafe, alt: { vi: 'Tránh sô-cô-la và đồ mặn.', en: 'Avoid chocolate and salty food.' },
            text: { vi: 'Tránh sô-cô-la và đồ mặn.', en: 'Avoid chocolate and salty food.' } }
        ],
        links: [
          { lesson: 's3-animal-parts', note: { vi: 'Bài Bộ phận của động vật giúp con hiểu miệng, răng và chân hỗ trợ con vật kiếm ăn.', en: 'Animal parts shows how mouths, teeth, and limbs help animals get food.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo độ dài, khối lượng dạy đổi 1 kg = 1 000 g để tính cùng đơn vị.', en: 'Measurement teaches converting 1 kg = 1000 g so units match.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3pf-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectBag,
              alt: { vi: 'Túi cỏ khô 1 kg (1 000 g), thỏ đã ăn 3 ngày (120 × 3 = 360 g), hỏi phần còn lại.', en: '1 kg (1000 g) hay bag, rabbit ate 3 days (120 × 3 = 360 g), find remainder.' }
            },
            prompt: { vi: 'Nhìn hình trên. Giả sử thỏ ăn 120 g cỏ mỗi ngày; túi cỏ khô nặng 1 kg, thỏ đã ăn 3 ngày. Trong túi còn bao nhiêu gam cỏ?', en: 'From the figure. Assume a rabbit eats 120 g of hay a day; the hay bag weighs 1 kg and it has eaten for 3 days. How many grams of hay remain?' },
            options: [
              { text: { vi: '640 g', en: '640 g' }, correct: true, feedback: { vi: 'Chuẩn! 1 kg = 1 000 g; 3 ngày ăn 120 × 3 = 360 g; còn 1 000 − 360 = 640 g.', en: 'Right! 1000 − (120 × 3) = 1000 − 360 = 640 g.' } },
              { text: { vi: '360 g', en: '360 g' }, feedback: { vi: '360 g là lượng thỏ đã ăn trong 3 ngày, chưa trừ khỏi 1 000 g.', en: '360 g is what was eaten in 3 days, not what remains.' } },
              { text: { vi: '880 g', en: '880 g' }, feedback: { vi: 'Thỏ ăn 3 ngày (360 g), không phải 1 ngày (120 g).', en: 'Subtract 3 days (360 g), not 1 day (120 g).' } },
              { text: { vi: '740 g', en: '740 g' }, feedback: { vi: 'Hàng chục không đủ trừ nên phải mượn 1 trăm, hàng trăm bớt đi 1. Con đặt tính lại nhé.', en: 'The tens are not enough, so borrow 1 hundred and take 1 off the hundreds. Set it out again.' } }
            ],
            explain: { vi: 'Đổi 1 kg = 1 000 g; 3 ngày ăn 120 × 3 = 360 g; còn lại 1 000 − 360 = 640 g.', en: '1 kg = 1000 g; 3 days = 360 g; remaining = 1000 − 360 = 640 g.' } },

          { id: 's3pf-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử mèo ăn 80 g, rùa ăn 30 g mỗi ngày. Một tuần mèo ăn nhiều hơn rùa bao nhiêu gam?', en: 'Assume a cat eats 80 g and a turtle eats 30 g each day. In one week, how many more grams does the cat eat than the turtle?' },
            answer: 350, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 50, feedback: { vi: '50 g mới là hơn kém trong 1 ngày; một tuần có 7 ngày: 50 × 7 = 350 g.', en: '50 g is the gap for 1 day; a week has 7 days: 50 × 7 = 350 g.' } },
              { value: 770, feedback: { vi: '770 g là cả hai con ăn cộng lại; đề hỏi mèo ăn nhiều hơn nên phải trừ.', en: '770 g is both pets together; "how many more" means subtract.' } }
            ],
            wrongFeedback: { vi: 'Tính 80 × 7 và 30 × 7 rồi lấy số lớn trừ số bé.', en: 'Compute 80 × 7 and 30 × 7, then subtract the smaller from the larger.' },
            explain: { vi: '80 × 7 = 560 g; 30 × 7 = 210 g; 560 − 210 = 350 (g).', en: '80 × 7 = 560 g; 30 × 7 = 210 g; 560 − 210 = 350 g.' } },

          { id: 's3pf-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng thấy nhà còn miếng sô-cô-la và cá kho mặn liền cho mèo ăn để tiết kiệm hạt. Hùng làm sai ở đâu?', en: 'Hung feeds his cat leftover chocolate and salty braised fish to save kibble. What is Hung\'s mistake?' },
            options: [
              { text: { vi: 'Sô-cô-la và đồ mặn hại mèo', en: 'Chocolate and salt harm cats' }, correct: true, feedback: { vi: 'Đúng! Sô-cô-la gây độc và đồ kho mặn hại thận của mèo; chỉ nên cho ăn đồ dành riêng cho mèo.', en: 'Right! Chocolate is toxic and salty food harms cats; feed pet-safe meals.' } },
              { text: { vi: 'Vì mèo không ăn cá bao giờ', en: 'Because cats never eat fish' }, feedback: { vi: 'Mèo ăn được cá nấu nhạt, bỏ xương; điều sai là cá kho mặn và sô-cô-la.', en: 'Plain boneless fish is fine; salty sauce and chocolate are harmful.' } },
              { text: { vi: 'Vì Hùng chưa cân đồ ăn', en: 'Because Hung did not weigh it' }, feedback: { vi: 'Dù cân đúng gam thì sô-cô-la và đồ mặn vẫn có hại cho mèo.', en: 'Even small amounts of chocolate or salty food are unsafe.' } },
              { text: { vi: 'Hùng không sai chỗ nào', en: 'Hung made no mistake' }, feedback: { vi: 'Không phải đồ ăn nào của người cũng an toàn cho thú cưng.', en: 'Many human foods are unsafe for pets.' } }
            ],
            explain: { vi: 'Mèo không ăn được sô-cô-la và đồ mặn của người vì dễ gây hại sức khoẻ.', en: 'Chocolate and salty human foods are harmful to cats.' } },

          { id: 's3pf-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mẹ mua 1 kg hạt mèo rồi chia đều vào 5 hộp nhỏ bằng nhau để cất cho thơm. Mỗi hộp có bao nhiêu gam hạt?', en: 'Mum buys 1 kg of cat food and splits it equally into 5 small jars. How many grams are in each jar?' },
            answer: 200, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 20, feedback: { vi: 'Đổi 1 kg = 1 000 g; 1 000 : 5 = 200 g, không phải 20 g.', en: '1 kg = 1000 g; 1000 ÷ 5 = 200 g, not 20 g.' } },
              { value: 500, feedback: { vi: 'Chia vào 5 hộp nên lấy 1 000 : 5 = 200 g.', en: 'Divide 1000 by 5 jars to get 200 g.' } }
            ],
            wrongFeedback: { vi: 'Đổi 1 kg = 1 000 g rồi tính 1 000 : 5.', en: 'Convert 1 kg = 1000 g, then divide by 5.' },
            explain: { vi: '1 kg = 1 000 g; 1 000 : 5 = 200 (g).', en: '1000 ÷ 5 = 200 g.' } },

          { id: 's3pf-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu ngày nào con cũng chỉ cho thỏ ăn toàn cà rốt mà không có cỏ khô, điều gì dễ xảy ra?', en: 'If you feed a rabbit only carrots every day with no hay, what is likely to happen?' },
            options: [
              { text: { vi: 'Thừa đường, thiếu chất xơ từ cỏ', en: 'Too much sugar, not enough fibre' }, correct: true, feedback: { vi: 'Chuẩn! Cỏ khô mới là thức ăn chính giúp tiêu hoá và mài răng; cà rốt chỉ cho ăn ít như món phụ.', en: 'Right! Hay is the main fibre source; carrots have lots of sugar and are only small treats.' } },
              { text: { vi: 'Thỏ sẽ mọc răng nanh nhọn như mèo', en: 'The rabbit will grow cat fangs' }, feedback: { vi: 'Thức ăn không làm đổi giống loài hay mọc răng nanh.', en: 'Diet does not change a rabbit\'s tooth type.' } },
              { text: { vi: 'Thỏ khoẻ nhất vì thỏ chỉ cần cà rốt', en: 'Healthiest since rabbits only need carrots' }, feedback: { vi: 'Đây là hiểu lầm từ phim hoạt hình; thỏ cần cỏ khô là chính.', en: 'That is a cartoon myth; rabbits need hay as their staple.' } },
              { text: { vi: 'Thỏ không cần uống nước nữa', en: 'The rabbit will need no water' }, feedback: { vi: 'Thú cưng nào cũng cần nước sạch hằng ngày.', en: 'Every pet needs fresh clean water daily.' } }
            ],
            explain: { vi: 'Thỏ cần cỏ khô làm thức ăn chính; chỉ ăn cà rốt dễ thừa đường và thiếu chất xơ.', en: 'Rabbits need hay as their main diet; only carrots means too much sugar and too little fibre.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng khẩu phần giả sử trong 1 ngày của 3 thú cưng trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed daily ration table for 3 pets above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng khẩu phần 1 ngày giả sử: Mèo 80 g, Thỏ 120 g, Rùa nước 30 g.', en: 'Assumed daily rations: Cat 80 g, Rabbit 120 g, Turtle 30 g.' }
        },
        questions: [
          { id: 's3pf-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng trên, mỗi ngày mèo ăn 80 g và thỏ ăn 120 g. Trong 6 ngày, cả hai con ăn hết tất cả bao nhiêu gam?', en: 'From the table, the cat eats 80 g/day and the rabbit eats 120 g/day. Together, how many grams do they eat in 6 days?' },
            answer: 1200, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 200, feedback: { vi: '200 g mới là tổng 1 ngày (80 + 120); nhân thêm 6 ngày: 200 × 6 = 1 200 g.', en: '200 g is 1 day; multiply by 6 days for 1200 g.' } },
              { value: 480, feedback: { vi: '480 g mới là riêng mèo; nhớ cộng cả phần của thỏ.', en: '480 g is the cat alone; include the rabbit too.' } }
            ],
            wrongFeedback: { vi: 'Tính tổng 1 ngày: 80 + 120 = 200 g, rồi nhân với 6.', en: 'Add daily amounts (80 + 120 = 200 g), then multiply by 6.' },
            explain: { vi: '(80 + 120) × 6 = 200 × 6 = 1 200 (g).', en: '(80 + 120) × 6 = 1200 g.' } },

          { id: 's3pf-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mẹ chia túi hạt 1 kg vào 4 hộp bằng nhau, mỗi hộp 250 g. Giả sử mỗi ngày mèo con ăn 50 g thì một hộp 250 g đủ cho mèo ăn mấy ngày?', en: 'Mum splits a 1 kg bag into 4 equal jars of 250 g each. Assume a kitten eats 50 g/day; how many days does one 250 g jar last?' },
            answer: 5, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 4, feedback: { vi: '4 là số hộp; lấy 250 : 50 = 5 ngày (vì 50 × 5 = 250).', en: '4 is the number of jars; 250 ÷ 50 = 5 days.' } },
              { value: 200, feedback: { vi: 'Tìm đủ ăn mấy ngày thì chia 250 : 50 = 5 ngày, không trừ 250 − 50.', en: 'Divide 250 ÷ 50 = 5 days, do not subtract.' } }
            ],
            wrongFeedback: { vi: 'Nhẩm xem 50 g nhân mấy ngày thì bằng 250 g: 250 : 50.', en: 'Find how many 50 g days make 250 g: 250 ÷ 50.' },
            explain: { vi: '250 : 50 = 5 (ngày), vì 50 × 5 = 250 g.', en: '250 ÷ 50 = 5 days, since 50 × 5 = 250 g.' } },

          { id: 's3pf-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở quê nhà bà nuôi gà. Gà ăn được cả thóc, rau xanh lẫn giun, sâu bọ. Gà thuộc nhóm động vật nào?', en: 'At grandma\'s farm, chickens eat rice grain, greens, and worms. Which diet group do chickens belong to?' },
            options: [
              { text: { vi: 'Ăn cả thực vật và động vật', en: 'Eats both plants and animals' }, correct: true, feedback: { vi: 'Đúng! Thóc, rau là thực vật còn giun, sâu là động vật nên gà ăn cả hai.', en: 'Right! Grain and greens are plants; worms are animals, so chickens eat both.' } },
              { text: { vi: 'Chỉ ăn thực vật như thỏ', en: 'Eats only plants like a rabbit' }, feedback: { vi: 'Gà còn ăn thêm giun và sâu bọ (động vật nhỏ).', en: 'Chickens also eat worms and insects.' } },
              { text: { vi: 'Chỉ ăn động vật như mèo', en: 'Eats only animals like a cat' }, feedback: { vi: 'Gà ăn rất nhiều thóc, ngô, rau xanh (thực vật).', en: 'Chickens also eat grain and greens.' } },
              { text: { vi: 'Không ăn, chỉ uống nước', en: 'Eats nothing, drinks only water' }, feedback: { vi: 'Mọi con vật đều cần thức ăn và nước để sống.', en: 'All animals need both food and water to live.' } }
            ],
            explain: { vi: 'Gà ăn cả thóc rau (thực vật) lẫn giun sâu (động vật) nên thuộc nhóm ăn cả hai.', en: 'Chickens eat plants and small animals, so they belong to the omnivore group.' } }
        ],
        mission: {
          vi: 'Nếu nhà con hoặc nhà bạn có nuôi thú cưng, thử xem nhãn khối lượng (g hoặc kg) trên gói thức ăn và tính xem một tuần bé thú cưng ăn hết khoảng bao nhiêu gam nhé.',
          en: 'Check the gram or kilogram label on a pet food bag at home or a friend\'s house and calculate about how many grams the pet eats in a week.'
        }
      },

      review: {
        cards: [
          { id: 's3pf-r1', front: { vi: 'Vì sao trước khi tính túi hạt 1 kg đủ ăn mấy ngày (theo gam/ngày), ta phải đổi đơn vị?', en: 'Why must you convert units before finding how many days a 1 kg bag lasts at a daily gram ration?' },
            back: { vi: 'Vì túi tính bằng kg còn bữa ăn tính bằng g; đổi 1 kg = 1 000 g để cùng đơn vị mới tính được.', en: 'The bag is in kg while daily rations are in g; convert 1 kg = 1000 g so both match.' } },
          { id: 's3pf-r2', front: { vi: 'Mèo và thỏ thuộc hai nhóm thức ăn nào?', en: 'Which diet groups do cats and rabbits belong to?' },
            back: { vi: 'Mèo ăn động vật (thịt, cá); thỏ ăn thực vật (cỏ khô, rau).', en: 'Cats eat animals (meat, fish); rabbits eat plants (hay, greens).' } },
          { id: 's3pf-r3', front: { vi: 'Muốn tính lượng thức ăn 1 tuần khi biết lượng ăn 1 ngày, ta làm thế nào?', en: 'How do you find a week\'s food from the daily amount?' },
            back: { vi: 'Lấy lượng thức ăn 1 ngày nhân với 7.', en: 'Multiply the daily amount by 7.' } },
          { id: 's3pf-r4', front: { vi: 'Vì sao không nên chỉ cho thỏ ăn toàn cà rốt?', en: 'Why shouldn\'t a rabbit eat only carrots?' },
            back: { vi: 'Vì cà rốt nhiều đường; thỏ cần cỏ khô là thức ăn chính để đủ chất xơ.', en: 'Carrots are sugary; rabbits need hay as their main fibre food.' } },
          { id: 's3pf-r5', front: { vi: 'Những món nào của người KHÔNG được cho mèo ăn?', en: 'Which human foods must NOT be fed to cats?' },
            back: { vi: 'Sô-cô-la, đồ kho mặn, xương nhỏ sắc dễ gây độc hoặc hóc.', en: 'Chocolate, salty food, and sharp small bones.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

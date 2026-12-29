/* CHỜ ĐỐI CHIẾU SGK
 * s5-animal-young — Động vật sinh con: đẻ trứng và đẻ con (Khoa học 5 · Sinh sản ở động vật).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook: Cá voi mẹ và cá voi con dưới đại dương ---------- */
  var figHook = (function () {
    var s = '<rect x="12" y="16" width="376" height="140" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>';
    // Mother whale
    s += '<g class="obj-whale"><path d="M56,92 Q132,36 248,68 Q278,76 286,96 Q246,112 132,108 L70,122 L84,98 Z" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/><circle cx="256" cy="84" r="4" fill="#ffffff"/></g>';
    // Baby whale
    s += '<g class="obj-whale"><path d="M210,132 Q256,108 318,124 Q334,128 338,136 Q314,144 256,142 L222,148 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/><circle cx="320" cy="130" r="3" fill="#0f172a"/></g>';
    s += T(200, 186, 'Cá voi mẹ và con non bú sữa', 'Mother whale and nursing calf', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 228);
  })();

  /* ---------- Chain (4 items) ---------- */
  var picFert = (function () {
    var s = '<circle cx="88" cy="76" r="24" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<text x="144" y="84" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">+</text>';
    s += '<circle cx="192" cy="76" r="14" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="224" y1="76" x2="268" y2="76" stroke="' + GREEN + '" stroke-width="4"/><polygon points="276,76 264,69 264,83" fill="' + GREEN + '"/>';
    s += '<circle cx="316" cy="76" r="26" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 142, 'Trứng + tinh trùng → thụ tinh', 'Egg + sperm → fertilisation', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 184);
  })();

  var picEgg = (function () {
    var s = '<g class="obj-egg"><ellipse cx="120" cy="82" rx="34" ry="44" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/><circle cx="120" cy="88" r="16" fill="#f59e0b"/></g>';
    s += '<line x1="176" y1="82" x2="224" y2="82" stroke="' + AMBER + '" stroke-width="4"/><polygon points="232,82 220,75 220,89" fill="' + AMBER + '"/>';
    s += '<circle cx="286" cy="82" r="28" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/><polygon points="312,78 326,84 312,90" fill="#ea580c"/><circle cx="296" cy="76" r="3.5" fill="#0f172a"/>';
    s += T(200, 156, 'Đẻ trứng: lớn trong trứng', 'Egg-layers: grow inside egg', { size: 22, weight: 800, fill: AMBER, enSize: 18 });
    return card(s, 198);
  })();

  var picLive = (function () {
    var s = '<rect x="34" y="28" width="146" height="92" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>';
    s += T(107, 68, 'Bụng mẹ', 'In mother', { size: 22, weight: 800, fill: PURPLE, enSize: 18 });
    s += '<line x1="188" y1="74" x2="212" y2="74" stroke="' + PURPLE + '" stroke-width="4"/><polygon points="220,74 208,67 208,81" fill="' + PURPLE + '"/>';
    s += '<rect x="224" y="28" width="142" height="92" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(295, 68, 'Bú sữa', 'Drink milk', { size: 22, weight: 800, fill: BLUE, enSize: 18 });
    s += T(200, 156, 'Đẻ con: chó, bò, voi', 'Live birth: dogs, cows, elephants', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 198);
  })();

  var picCare = (function () {
    var s = '<rect x="14" y="22" width="178" height="142" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(103, 66, 'Chăm con kĩ', 'Close care', { size: 22, weight: 800, fill: GREEN, enSize: 18 });
    s += T(103, 122, 'ít con hơn', 'fewer young', { size: 22, weight: 700, fill: INK, enSize: 18 });
    s += '<rect x="208" y="22" width="178" height="142" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += T(297, 66, 'Ít chăm con', 'Little care', { size: 22, weight: 800, fill: AMBER, enSize: 18 });
    s += T(297, 122, 'nhiều trứng', 'many eggs', { size: 22, weight: 700, fill: INK, enSize: 18 });
    return card(s, 186);
  })();

  /* ---------- Question figures ---------- */
  // c2: Cross-section of a bird egg showing shell, egg white, yolk
  var figC2 = (function () {
    var s = '<ellipse cx="200" cy="88" rx="74" ry="52" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3.5"/>';
    s += '<ellipse cx="200" cy="88" rx="58" ry="38" fill="#fef9c3"/>';
    s += '<circle cx="200" cy="88" r="24" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>';
    s += T(200, 170, 'Vỏ, lòng trắng và lòng đỏ', 'Shell, egg white and yolk', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 212);
  })();

  // p1: Mai's sorting table (crocodile is in the wrong box)
  var figP1 = (function () {
    var s = '';
    [[14, AMBER, '#fef3c7', 'Đẻ trứng', 'Lay eggs', [['Gà', 'Hen'], ['Cá chép', 'Carp'], ['Ếch', 'Frog']]],
      [206, PURPLE, '#f3e8ff', 'Đẻ con', 'Live birth', [['Voi', 'Elephant'], ['Thỏ', 'Rabbit'], ['Cá sấu', 'Crocodile']]]].forEach(function (b) {
      s += '<rect x="' + b[0] + '" y="14" width="180" height="222" rx="12" fill="' + b[2] + '" stroke="' + b[1] + '" stroke-width="2.5"/>';
      s += T(b[0] + 90, 46, b[3], b[4], { size: 23, weight: 800, fill: b[1], enSize: 18 });
      b[5].forEach(function (w, i) { s += T(b[0] + 90, 106 + i * 50, w[0], w[1], { size: 22, weight: 700, fill: INK, enSize: 18 }); });
    });
    return card(s, 250);
  })();

  // p3: Dragonfly nymph in water -> adult dragonfly with wings
  var figP3 = (function () {
    var s = '<rect x="14" y="16" width="164" height="178" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    // nymph: long striped body, big eyes, six legs, no wings
    s += '<path d="M82,74 l-22,-16 M96,74 l-6,-24 M110,74 l10,-22 M82,90 l-22,16 M96,90 l-6,22 M110,90 l10,20" stroke="#475569" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
    s += '<ellipse cx="110" cy="82" rx="42" ry="13" fill="#64748b" stroke="#334155" stroke-width="2"/><path d="M112,70 v24 M124,71 v22 M136,74 v16" stroke="#334155" stroke-width="2"/>';
    s += '<circle cx="62" cy="82" r="13" fill="#64748b" stroke="#334155" stroke-width="2"/><circle cx="56" cy="74" r="5" fill="#0f172a"/><circle cx="56" cy="90" r="5" fill="#0f172a"/>';
    s += T(96, 162, 'Mới nở', 'Newly hatched', { size: 22, weight: 800, fill: BLUE, enSize: 18 });
    s += '<line x1="184" y1="100" x2="208" y2="100" stroke="' + GREEN + '" stroke-width="4"/><polygon points="216,100 204,93 204,107" fill="' + GREEN + '"/>';
    s += '<rect x="222" y="16" width="164" height="178" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    // adult: two pairs of long wings, thin body
    [[278, 52, -8], [300, 52, 10], [278, 112, 8], [300, 112, -10]].forEach(function (w) {
      s += '<ellipse cx="' + w[0] + '" cy="' + w[1] + '" rx="9" ry="28" transform="rotate(' + w[2] + ' ' + w[0] + ' ' + w[1] + ')" fill="#99f6e4" stroke="#0f766e" stroke-width="2"/>';
    });
    s += '<line x1="272" y1="82" x2="362" y2="82" stroke="#0f766e" stroke-width="8" stroke-linecap="round"/><circle cx="260" cy="82" r="11" fill="#0f766e"/><circle cx="254" cy="75" r="4" fill="#0f172a"/><circle cx="254" cy="89" r="4" fill="#0f172a"/>';
    s += T(304, 162, 'Trưởng thành', 'Adult', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    return card(s, 204);
  })();

  // a2: Duck mother leading 3 ducklings across path
  var figA2 = (function () {
    var s = '<rect x="12" y="106" width="376" height="36" rx="6" fill="#cbd5e1"/>';
    // Mother duck
    s += '<g class="obj-duck"><ellipse cx="102" cy="96" rx="34" ry="20" fill="#f59e0b"/><circle cx="76" cy="74" r="14" fill="#f59e0b"/><polygon points="62,72 50,76 62,80" fill="#ea580c"/></g>';
    // 3 ducklings
    [186, 246, 306].forEach(function (x) {
      s += '<g class="obj-duck"><ellipse cx="' + x + '" cy="102" rx="16" ry="11" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><circle cx="' + (x - 10) + '" cy="90" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/></g>';
    });
    s += T(200, 174, 'Vịt mẹ dẫn đàn con qua đường', 'Mother duck leading ducklings', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 216);
  })();

  /* ---------- Summary 4-box map & 4 key-point drawings ---------- */
  var kp1Svg = picFert;
  var kp2Svg = picEgg;
  var kp3Svg = picLive;
  var kp4Svg = picCare;

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: GREEN, bg: '#dcfce7', vi: '1. Thụ tinh', en: '1. Fertilisation', v2: 'mới thành con', e2: 'starts new life' },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Đẻ trứng', en: '2. Lay eggs', v2: 'lớn trong vỏ', e2: 'grow in shell' },
      { x: 10, y: 214, col: PURPLE, bg: '#f3e8ff', vi: '3. Đẻ con', en: '3. Live birth', v2: 'trong bụng mẹ', e2: 'inside mother' },
      { x: 204, y: 214, col: BLUE, bg: '#e0f2fe', vi: '4. Chăm con', en: '4. Caring', v2: 'tôn trọng tổ', e2: 'keep distance' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 52, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 });
      s += T(b.x + 93, b.y + 132, b.v2, b.e2, { size: 22, weight: 700, fill: INK, enSize: 18 });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-animal-young',
    version: 1,
    minutes: 25,
    summary: q('Tìm hiểu sự thụ tinh ở động vật, phân biệt loài đẻ trứng với loài đẻ con và cách ứng xử tôn trọng động vật.',
      'Learn how fertilisation starts new animal life, compare egg-layers and live-bearers, and respect wildlife.'),

    terms: [
      { vi: 'thụ tinh', en: 'fertilisation', note: q('sự kết hợp giữa tinh trùng của con đực và trứng của con cái để tạo con non', 'the joining of a male sperm and female egg to start new young') },
      { vi: 'đẻ trứng', en: 'egg-laying', note: q('cách sinh sản trong đó con non lớn lên bên trong trứng nhờ chất dự trữ', 'having young that grow inside an egg using stored food') },
      { vi: 'đẻ con', en: 'live birth', note: q('cách sinh sản trong đó con non lớn trong bụng mẹ rồi mới sinh ra', 'having young that grow inside the mother before being born') },
      { vi: 'ấp trứng', en: 'incubation', note: q('giữ ấm cho trứng đã thụ tinh đủ ngày để con non phát triển và nở', 'keeping fertilised eggs warm until the young develop and hatch') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Sự sinh sản của động vật Khoa học 5 (tiếng Việt)', 'Animal reproduction Grade 5 (Vietnamese)'),
        url: search('Sự sinh sản của động vật đẻ trứng đẻ con Khoa học lớp 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Động vật đẻ trứng và đẻ con (tiếng Anh)', 'Animals that lay eggs vs live birth for kids (English)'),
        url: search('oviparous and viviparous animals egg laying live birth kids') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Cá voi sống suốt đời dưới đại dương và bơi rất giỏi, nhưng cá voi con lớn trong bụng mẹ rồi sinh ra bú sữa mẹ.',
          'Whales live their whole lives in the ocean and swim fast, yet whale calves grow inside their mother and drink milk.'),
        figure: { svg: figHook, alt: q('Hình vẽ cá voi mẹ đang bơi dưới biển cùng một chú cá voi con bên cạnh.', 'Drawing of a mother whale swimming in the sea beside her young calf.') },
        prompt: q('Dựa vào dấu hiệu đó, cá voi thuộc nhóm nào?', 'Based on that clue, which group do whales belong to?'),
        options: [
          { text: q('Động vật đẻ trứng dưới nước', 'Water animals that lay eggs') },
          { text: q('Động vật đẻ con và nuôi sữa', 'Animals that give live birth') },
          { text: q('Đẻ trứng rồi mới cho bú sữa', 'Lay eggs first then give milk') }
        ],
        answer: 1,
        reveal: q('Không phải cứ sống dưới nước là đẻ trứng. Con non lớn trong bụng mẹ và bú sữa cho thấy cá voi là loài đẻ con.',
          'Living in water does not mean laying eggs. Growing inside the mother and drinking milk show whales give live birth.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Vườn phân loại:** bấm từng loài vật, mở **Xem manh mối** rồi xếp vào Đẻ trứng hay Đẻ con; sau đó thử mục **Đoán trước (21 ngày)**.',
          '**Animal nursery:** pick each animal, open **Show clue** and sort it; then test **Predict (21 days)**.'),
        widget: 's5-animal-young/nursery',
        tasks: [
          { id: 't-sort-4', auto: true, text: q('Xếp đúng ít nhất **4 loài vật** vào đúng nhóm.', 'Sort at least **4 animals** into the right group.') },
          { id: 't-tricky-4', auto: true, text: q('Xếp đúng cả 4 loài dễ nhầm: **cá heo, dơi, rùa biển, chim cánh cụt**.', 'Sort all 4 tricky animals: **dolphin, bat, sea turtle, penguin**.') },
          { id: 't-predict', auto: true, text: q('Mở **Đoán trước**, đoán quả trứng nào nở rồi ấp thử 21 ngày.', 'Open **Predict**, guess which egg will hatch, then warm them for 21 days.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Con non bắt đầu và lớn lên thế nào?', 'How do animal young begin and grow?'), items: [
            { svg: picFert, alt: q('Sơ đồ tế bào trứng kết hợp với tinh trùng tạo thành tế bào đã thụ tinh.', 'Diagram showing an egg joining a sperm to form a fertilised cell.'),
              text: q('Trứng gặp tinh trùng (thụ tinh) mới phát triển thành con non.', 'Egg meets sperm (fertilisation) to begin a new animal.') },
            { svg: picEgg, alt: q('Quả trứng có lòng đỏ phát triển thành gà con mổ vỏ chui ra.', 'An egg with yolk developing into a chick that hatches.'),
              text: q('Loài đẻ trứng: con non lớn trong trứng nhờ chất dự trữ.', 'Egg-layers: young grow inside the egg using stored food.') },
            { svg: picLive, alt: q('Hai khung: con non lớn trong bụng mẹ, sinh ra bú sữa mẹ.', 'Two boxes: growing inside the mother, then drinking milk.'),
              text: q('Loài đẻ con: con lớn trong bụng mẹ, phần lớn được bú sữa.', 'Live-bearers: young grow inside the mother; most then drink milk.') },
            { svg: picCare, alt: q('Hai khung so sánh: chăm con kĩ thì ít con hơn; ít chăm con thì đẻ rất nhiều trứng.', 'Two boxes: close parental care with fewer young vs little care with many eggs.'),
              text: q('Cách chăm con và số trứng hay con mỗi lứa rất khác nhau.', 'Parental care and clutch sizes vary widely across animals.') }
          ] },

          { type: 'text', text: q('Đừng đoán nhóm chỉ qua nơi sống hay đôi cánh: hãy xem con non lớn ở đâu.',
            'Do not judge only by habitat or wings: check where the young grows.') },

          { type: 'check', question: { id: 's5ay-c1', type: 'mcq',
            prompt: q('Đà điểu không biết bay. Con non lớn trong vỏ cứng, được bố mẹ ấp ấm. Đà điểu thuộc nhóm nào?', 'Ostriches cannot fly. Their young grow inside hard shells kept warm by the parents. Which group are they in?'),
            options: [
              { text: q('Nhóm động vật đẻ trứng', 'Animals that lay eggs'), correct: true, feedback: q('Đúng rồi. Con non lớn trong vỏ và được ấp ấm nên đà điểu đẻ trứng, dù không biết bay.', 'Right. The young grow in a shell and are kept warm, so ostriches lay eggs even though they cannot fly.') },
              { text: q('Nhóm động vật đẻ con', 'Animals with live birth'), feedback: q('Con đọc lại: con non lớn lên ở đâu trước khi ra ngoài?', 'Read again: where does the young grow before it comes out?') },
              { text: q('Chưa đủ dấu hiệu để biết', 'Not enough clues to tell'), feedback: q('Đề đã cho biết con non lớn ở đâu. Dấu hiệu đó đủ để xếp nhóm.', 'The question tells where the young grow. That clue is enough to sort it.') }
            ],
            explain: q('Con non của đà điểu lớn trong vỏ cứng và được ấp ấm, đó là dấu hiệu của loài đẻ trứng.', 'Ostrich young grow inside hard shells kept warm by the parents, the sign of an egg-layer.') } },

          { type: 'callout', kind: 'myth', text: q('**“Đẻ nhiều trứng thì con nào cũng sống.”** Chưa đúng! Nhiều loài đẻ hàng trăm trứng vì trứng và con non dễ bị ăn thịt hoặc gặp thời tiết xấu.',
            '**“Laying lots of eggs means every baby survives.”** Not true! Many animals lay hundreds of eggs because predators and harsh weather claim most of them.') },

          { type: 'check', question: { id: 's5ay-c2', type: 'mcq',
            prompt: q('Trong quả trứng chim đã thụ tinh, lòng đỏ và lòng trắng giúp gì cho con non?', 'In a fertilised bird egg, how do the yolk and egg white help the young?'),
            figure: { svg: figC2, alt: q('Hình cắt ngang quả trứng chim gồm lớp vỏ bên ngoài, lòng trắng và lòng đỏ ở giữa.', 'Cross-section of a bird egg showing outer shell, egg white and yellow yolk.') },
            options: [
              { text: q('Giữ cho vỏ trứng luôn cứng', 'They keep the shell hard'), feedback: q('Vỏ cứng nhờ chất vôi có sẵn trong vỏ. Con nghĩ xem con non lấy gì để lớn.', 'The shell is hard because of the lime in it. Think about what the young uses to grow.') },
              { text: q('Làm thức ăn nuôi con non lớn', 'They are food for the growing young'), correct: true, feedback: q('Đúng rồi. Con non không ăn được gì từ bên ngoài nên dùng chất dự trữ trong lòng đỏ, lòng trắng.', 'Right. The young cannot eat anything from outside, so it uses the food stored in the yolk and white.') },
              { text: q('Sưởi ấm trứng thay cho chim mẹ', 'They warm the egg instead of the mother'), feedback: q('Trứng vẫn cần chim bố mẹ ấp để đủ ấm. Con nghĩ xem con non còn cần gì nữa.', 'The egg still needs a parent to keep it warm. Think about what else the young needs.') }
            ],
            explain: q('Trong vỏ trứng, con non không ăn được gì từ bên ngoài. Lòng đỏ và lòng trắng là chất dự trữ nuôi nó tới ngày nở.', 'Inside the shell the young cannot eat from outside. The yolk and white are stored food until it hatches.') } },

          { type: 'callout', kind: 'warning', text: q('**Tôn trọng và an toàn:** không bắt con non, lấy trứng hay sờ tổ chim — hãy quan sát từ xa; luôn rửa tay bằng xà phòng sau khi chạm vật nuôi.',
            '**Respect and safety:** never catch baby animals, take eggs or touch nests — watch from a distance; always wash hands with soap after touching pets.') }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Thụ tinh mới thành con non; 2. Loài đẻ trứng lớn trong vỏ; 3. Loài đẻ con: con lớn trong bụng mẹ; 4. Chăm con khác nhau, tôn trọng tổ và giữ khoảng cách.',
            '4-box summary: 1. Fertilisation starts young; 2. Egg-layers grow in shells; 3. Live-bearers: young grow inside the mother; 4. Care varies, respect nests and keep distance.'),
          caption: q('Bốn điều cần nhớ về sinh sản ở động vật.', 'Four key points on how animals have young.') },
        keyPoints: [
          { svg: kp1Svg, alt: q('Sơ đồ trứng kết hợp tinh trùng tạo sự thụ tinh.', 'Diagram of egg joining sperm in fertilisation.'),
            text: q('Có thụ tinh mới lớn thành con non.', 'Fertilisation is needed to start young.') },
          { svg: kp2Svg, alt: q('Trứng có lòng đỏ nở thành gà con.', 'Egg with yolk hatching into a chick.'),
            text: q('Loài đẻ trứng: con lớn trong trứng.', 'Egg-layers: young grow inside eggs.') },
          { svg: kp3Svg, alt: q('Con non lớn trong bụng mẹ rồi bú sữa.', 'Young grows in mother then drinks milk.'),
            text: q('Loài đẻ con: con lớn trong bụng mẹ.', 'Live-bearers: young grow inside the mother.') },
          { svg: kp4Svg, alt: q('So sánh loài chăm con kĩ và loài đẻ nhiều trứng.', 'Comparing close care and laying many eggs.'),
            text: q('Cách chăm con và số con rất khác.', 'Care and number of young vary widely.') }
        ],
        links: [
          { lesson: 's5-flowers', note: q('Nhớ lại hoa cần gì trước khi có hạt, rồi so với trứng gà.', 'Recall what a flower needs before it makes seeds, then compare with a hen’s egg.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions, 3 options each) */
      practice: {
        questions: [
          { id: 's5ay-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Mai xếp sáu loài vật vào hai nhóm như bảng. Mai xếp nhầm con nào?', 'Mai sorts six animals into two groups as shown. Which one is in the wrong group?'),
            figure: { svg: figP1, alt: q('Bảng hai cột. Đẻ trứng: gà, cá chép, ếch. Đẻ con: voi, thỏ, cá sấu.', 'Two-column table. Lay eggs: hen, carp, frog. Live birth: elephant, rabbit, crocodile.') },
            options: [
              { text: q('Cá chép', 'Carp'), feedback: q('Cá chép con nở ra từ trứng ở dưới nước. Con xem các con còn lại.', 'Young carp come out of eggs in the water. Look at the other animals.') },
              { text: q('Con thỏ', 'Rabbit'), feedback: q('Thỏ con lớn trong bụng mẹ rồi bú sữa. Con xem các con còn lại.', 'Young rabbits grow inside the mother, then drink milk. Look at the other animals.') },
              { text: q('Cá sấu', 'Crocodile'), correct: true, feedback: q('Đúng rồi. Cá sấu mẹ đẻ trứng trong ổ, con non lớn trong trứng rồi mới nở.', 'Right. A crocodile lays eggs in a nest, and the young grow inside the eggs until they hatch.') }
            ],
            explain: q('Cá sấu to và dữ nhưng vẫn đẻ trứng. Muốn xếp đúng, hãy hỏi con non lớn ở đâu, đừng nhìn cỡ của con vật.', 'Crocodiles are big and fierce, yet they lay eggs. To sort well, ask where the young grows, not how big the animal is.') },

          { id: 's5ay-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Gà mẹ đang ấp trứng đã thụ tinh thì bỏ ổ mấy ngày trời rét. Điều gì dễ xảy ra với trứng?', 'A hen is warming fertilised eggs, then leaves the nest for several cold days. What is likely to happen?'),
            options: [
              { text: q('Phôi bị lạnh, có thể ngừng lớn', 'The embryos get cold and may stop growing'), correct: true, feedback: q('Đúng rồi. Phôi cần đủ ấm mới lớn tiếp được, vì vậy gà mẹ phải ấp đều.', 'Right. The embryos need warmth to keep growing, so the hen must sit on them steadily.') },
              { text: q('Gà con nở sớm hơn để tránh rét', 'The chicks hatch early to escape the cold'), feedback: q('Gà con chỉ nở khi đã lớn đủ. Trời lạnh có giúp phôi lớn nhanh hơn không?', 'Chicks hatch only when they have grown enough. Does cold help an embryo grow faster?') },
              { text: q('Trứng vẫn nở đúng ngày như thường', 'The eggs hatch on the usual day anyway'), feedback: q('Con nhớ lại vì sao gà mẹ phải nằm ấp suốt nhiều ngày.', 'Recall why a hen has to sit on her eggs for so many days.') }
            ],
            explain: q('Trứng đã thụ tinh còn cần được giữ ấm. Bị lạnh nhiều ngày, phôi có thể ngừng lớn và trứng không nở.', 'A fertilised egg also has to be kept warm. After many cold days the embryo may stop growing and the egg will not hatch.') },

          { id: 's5ay-p3', type: 'mcq', kind: 'explain',
            prompt: q('Hình vẽ chuồn chuồn lúc mới nở và lúc trưởng thành. Hình cho ta biết điều gì?', 'The picture shows a dragonfly just after hatching and as an adult. What does it tell us?'),
            figure: { svg: figP3, alt: q('Bên trái là ấu trùng chuồn chuồn không có cánh, mũi tên sang bên phải là chuồn chuồn trưởng thành có cánh.', 'Left: a dragonfly nymph with no wings; an arrow points right to an adult dragonfly with wings.') },
            options: [
              { text: q('Con non có thể khác hẳn bố mẹ', 'Young can look very unlike their parents'), correct: true, feedback: q('Đúng rồi. Ấu trùng sống dưới nước, chưa có cánh; lớn lên mới lột xác và bay được.', 'Right. The nymph lives in water without wings; it sheds its skin later and can fly.') },
              { text: q('Đây là hai loài vật khác nhau', 'These are two different kinds of animal'), feedback: q('Mũi tên nối hai lúc của cùng một con. Con so hình dạng của nó ở hai lúc đó.', 'The arrow joins two moments in the life of one animal. Compare its shape at each moment.') },
              { text: q('Con non nào cũng giống bố mẹ', 'All young look like their parents'), feedback: q('Con so hai hình: bên nào có cánh, bên nào không?', 'Compare the two pictures: which one has wings and which does not?') }
            ],
            explain: q('Chuồn chuồn mới nở là ấu trùng sống dưới nước, không có cánh. Nhiều loài như ếch, bướm cũng thay đổi hình dạng khi lớn.', 'A newly hatched dragonfly is a wingless nymph in water. Many animals, such as frogs and butterflies, also change shape as they grow.') },

          { id: 's5ay-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Cây có hoa: hoa phải thụ tinh rồi mới tạo hạt. Ở gà, việc nào giống bước thụ tinh đó?', 'Linking Flowering plants: a flower must be fertilised before it makes seeds. In hens, which event is like that step?'),
            options: [
              { text: q('Gà mẹ nằm ấp cho trứng ấm', 'The hen sits on the eggs to warm them'), feedback: q('Ấp là việc sau khi đã đẻ trứng. Con tìm bước xảy ra trước đó.', 'Warming comes after the egg is laid. Look for a step that comes earlier.') },
              { text: q('Gà con mổ vỏ để chui ra', 'The chick breaks the shell to get out'), feedback: q('Đó là lúc nở, gần giống hạt nảy mầm. Con tìm bước đầu tiên.', 'That is hatching, a bit like a seed sprouting. Look for the very first step.') },
              { text: q('Tinh trùng kết hợp với trứng', 'A sperm joins with an egg'), correct: true, feedback: q('Đúng rồi. Ở hoa và ở gà, thụ tinh đều là tế bào đực kết hợp với tế bào trứng.', 'Right. In flowers and in hens, fertilisation is a male cell joining an egg cell.') }
            ],
            explain: q('Thụ tinh là lúc tế bào đực kết hợp với tế bào trứng. Bước này có ở cả cây có hoa và động vật.', 'Fertilisation is when a male cell joins an egg cell. Both flowering plants and animals have this step.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Hiểu đúng về trứng, con non và tập tính bảo vệ con giúp ta ứng xử văn minh, an toàn ngoài đời.',
          'Understanding eggs, young and animal care helps us act safely and kindly in everyday life.'),
        questions: [
          { id: 's5ay-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nhiều trại nuôi gà lấy trứng chỉ có gà mái, không có gà trống. Mua trứng ấy về ấp ấm 21 ngày thì sao?', 'Many egg farms keep only hens, with no roosters. What happens if we buy those eggs and keep them warm for 21 days?'),
            options: [
              { text: q('Không nở, vì trứng chưa thụ tinh', 'They do not hatch: they are not fertilised'), correct: true, feedback: q('Đúng rồi. Không có gà trống thì trứng không được thụ tinh, bên trong không có phôi.', 'Right. With no rooster the eggs are not fertilised, so there is no embryo inside.') },
              { text: q('Nở hết, vì đã ấp đủ 21 ngày', 'They all hatch: 21 days is long enough'), feedback: q('Ấp đủ ngày mới là một điều kiện. Trại chỉ có gà mái thì trứng còn thiếu gì?', 'Enough warm days is only one condition. With hens only, what is missing?') },
              { text: q('Nở được, nhưng phải ấp lâu hơn', 'They hatch, but need more days'), feedback: q('Ấp lâu hơn có tạo ra phôi trong trứng không? Con xem lại hai quả trứng trong trò chơi.', 'Can more days make an embryo appear? Think back to the two eggs in the game.') }
            ],
            explain: q('Trứng cần được thụ tinh rồi mới có phôi để lớn. Trại chỉ nuôi gà mái nên trứng bán ra không nở được.', 'An egg must be fertilised before it has an embryo that can grow. With hens only, the eggs on sale cannot hatch.') },

          { id: 's5ay-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trên đường đi học, con thấy vịt mẹ đang dẫn đàn vịt con băng qua lối đi. Cách ứng xử nào đúng và an toàn nhất?',
              'On the way to school, you see a mother duck leading ducklings across the path. What is the safest, kindest choice?'),
            figure: { svg: figA2, alt: q('Vịt mẹ đi phía trước dẫn theo 3 chú vịt con băng qua lối đi.', 'A mother duck leading 3 little ducklings across a path.') },
            options: [
              { text: q('Chạy lại bắt một chú vịt con ôm lên', 'Run over to pick up a baby duckling'), feedback: q('Bắt con non làm cả đàn hoảng sợ, tách khỏi mẹ và vịt mẹ có thể mổ để tự vệ.', 'Grabbing a duckling scares the family and can make the mother attack to protect them.') },
              { text: q('Đứng yên giữ khoảng cách để mẹ con qua', 'Stand still at a distance as they pass'), correct: true, feedback: q('Rất tốt. Giữ khoảng cách yên tĩnh giúp đàn vịt đi qua an toàn mà không bị lạc nhau.', 'Well done. Staying calm and keeping distance lets the family cross safely together.') },
              { text: q('Đưa bánh mì để gọi vịt con lại gần', 'Hold out bread to call the ducklings over'), feedback: q('Vịt con chạy theo đồ ăn sẽ rời mẹ và dễ bị lạc giữa lối đi.', 'Ducklings that follow food leave their mother and can get lost on the path.') }
            ],
            explain: q('Khi gặp động vật đang dẫn con non hoặc làm tổ, hãy đứng yên giữ khoảng cách để không làm chúng hoảng sợ.',
              'When meeting animals with young or near nests, stay quiet and keep a safe distance.') }
        ],
        mission: q('**Thử ở nhà:** quan sát từ xa hoặc kể lại 2 loài vật quanh nơi con sống (1 loài đẻ trứng, 1 loài đẻ con) và ghi cách chúng chăm con. Không sờ tổ chim hay bắt con non; luôn rửa tay sạch bằng xà phòng sau khi chạm vật nuôi.',
          '**Try at home:** observe from a distance or recall 2 local animals (1 egg-layer, 1 live-bearer) and note how they care for young. Never touch nests or catch baby animals; always wash hands with soap after touching pets.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-fert', front: q('Thụ tinh ở động vật là gì?', 'What is fertilisation in animals?'),
            back: q('Là sự kết hợp giữa tinh trùng của con đực và trứng của con cái để phát triển thành con non.', 'The joining of male sperm and a female egg so new young can develop.') },
          { id: 'r-egg', front: q('Con non của loài đẻ trứng lấy chất dinh dưỡng từ đâu trước khi nở?', 'Where do baby egg-layers get food before hatching?'),
            back: q('Từ chất dinh dưỡng dự trữ sẵn bên trong quả trứng (lòng đỏ và lòng trắng).', 'From the stored nutrients inside the egg (yolk and egg white).') },
          { id: 'r-live', front: q('Dấu hiệu nào cho biết cá voi, dơi, chó, trâu là loài đẻ con?', 'What shows that whales, bats, dogs and buffaloes give live birth?'),
            back: q('Con non lớn trong bụng mẹ rồi mới sinh ra. Các loài này còn nuôi con bằng sữa.', 'The young grows inside the mother before birth. These animals also feed it milk.') },
          { id: 'r-market', front: q('Vì sao trứng gà mua ở chợ thường không ấp nở thành gà con được?', 'Why do most shop-bought hen eggs not hatch into chicks?'),
            back: q('Vì phần lớn là trứng chưa được thụ tinh nên không có phôi phát triển.', 'Because most are unfertilised and contain no developing embryo.') },
          { id: 'r-safe', front: q('Khi gặp tổ chim hay động vật dẫn con non, và sau khi chơi với vật nuôi, cần làm gì?', 'What should you do near nests or animal young, and after touching pets?'),
            back: q('Đứng quan sát từ xa, không sờ tổ hay bắt con non; luôn rửa tay bằng xà phòng sau khi chạm vật nuôi.', 'Watch from a distance without touching nests or young; always wash hands with soap after touching pets.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

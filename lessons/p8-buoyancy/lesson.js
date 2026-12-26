/* Lesson: p8-buoyancy — Lực đẩy Archimedes (KHTN 8 KNTT · Bài 17).
   Exact SGK formula: F_A = d · V (d = 10·D in N/m³, V in m³).
   Float/sink conditions: sinks when F_A < P (d_obj > d_liq), floats when F_A > P (d_obj < d_liq).
   That compares the forces on an object held fully under and let go. Once it floats at rest, F_A = P with only part of it submerged.
   Weights use g ≈ 10 N/kg.
   Sources opened on 2026-12-26 (version 3):
   - Air-filled toys are not safety devices: CDC, "Preventing Drowning", 29 Sep 2025, https://www.cdc.gov/drowning/prevention/index.html
   - Cooking oil in the game, 920 kg/m³: FAO/WHO Codex Stan 210-1999, table 2, relative density of soyabean oil 0.919–0.925 and sunflower oil
     0.918–0.923, https://www.fao.org/4/y2774e/y2774e04.htm . School tables round it to about 800, so question p1 says "a kind of oil".
   - A watermelon floats and a grape sinks: NSTA Press sample lesson "Watermelon and Grape", https://static.nsta.org/pdfs/samples/PB460X_5web.pdf
     (idea only; words, numbers and pictures are our own, the masses and volumes in the game are assumed). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Force arrow from its point of action (x1, y1) to its tip (x2, y2); the length counts the head. */
  function arr(x1, y1, x2, y2, color, cls) {
    var up = y2 < y1 ? 1 : -1, by = y2 + 12 * up;
    return '<line class="' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + by + '" stroke="' + color + '" stroke-width="4"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - 7) + ',' + by + ' ' + (x2 + 7) + ',' + by + '" fill="' + color + '"/>';
  }
  function dot(x, y, color) { return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + color + '" stroke="#ffffff" stroke-width="1.5"/>'; }
  function sym(x, y, text, fill, size) {   // symbols and whole numbers, the same in both languages
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="700" fill="' + fill + '">' + text + '</text>';
  }
  function word(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill }); }
  function tank(x, surface, h) {
    return '<rect x="' + x + '" y="28" width="160" height="' + h + '" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>' +
      '<rect class="liquid" x="' + (x + 1) + '" y="' + surface + '" width="158" height="' + (27 + h - surface) + '" fill="#bae6fd"/>';
  }
  var GREEN = '#16a34a', RED = '#dc2626', INK = '#0f172a';

  /* Hook figure: two spring scales, 30 px = 1 N: 3.0 N is a 90 px bar, 1.8 N a 54 px bar. No difference is printed. */
  function scale(x, cls, px, color) {
    return '<rect x="' + (x - 18) + '" y="58" width="36" height="108" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2"/>' +
      '<rect class="' + cls + '" x="' + (x - 8) + '" y="64" width="16" height="' + px + '" rx="3" fill="' + color + '"/>' +
      '<line x1="' + x + '" y1="166" x2="' + x + '" y2="194" stroke="#334155" stroke-width="2"/>' +
      '<rect x="' + (x - 20) + '" y="194" width="40" height="34" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>';
  }
  var picHook = card([
    '<rect x="242" y="180" width="104" height="58" fill="#bae6fd"/><path d="M 242 172 L 242 238 L 346 238 L 346 172" fill="none" stroke="#0284c7" stroke-width="2.5"/>',
    scale(100, 'scale-air', 90, RED), scale(294, 'scale-water', 54, '#0284c7'),
    word(100, 26, '3,0 N', '3.0 N', RED), word(294, 26, '1,8 N', '1.8 N', '#0369a1'),
    word(100, 264, 'Không khí', 'Air', INK), word(294, 264, 'Nước', 'Water', INK)
  ].join(''), 302);

  /* Why line 1: depth of the top face 48 px, of the bottom face 138 px; every arrow is 0.36 x depth and its tip touches the face. */
  var picPressure = card([
    '<rect x="24" y="28" width="226" height="226" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect class="liquid" x="25" y="52" width="224" height="201" fill="#bae6fd"/>',
    '<rect class="press-block" x="82" y="100" width="110" height="90" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>',
    [102, 137, 172].map(function (x) { return arr(x, 100 - 0.36 * 48, x, 100, RED, 'press-top') + arr(x, 190 + 0.36 * 138, x, 190, GREEN, 'press-bottom'); }).join(''),
    word(324, 98, 'Ép yếu', 'Weak push', RED), word(324, 218, 'Ép mạnh', 'Strong push', '#15803d')
  ].join(''), 270);

  /* Why line 3: the same child, 1 px of drawing = 1 unit of volume: two legs 14 x 60 px, body 44 x 54 px. Knee-deep 28 x 30 = 840,
     chest-deep 28 x 60 + 44 x 38 = 3352. The arrows are volume : 45, beside the child, from the middle of the part under water. */
  function wader(x, surface, from, vol) {
    var body = '<g><circle cx="' + x + '" cy="78" r="16" fill="#fcd9b6" stroke="#78350f" stroke-width="2"/><rect x="' + (x - 22) + '" y="96" width="44" height="54" rx="6" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>' +
      '<rect x="' + (x - 18) + '" y="150" width="14" height="60" fill="#fcd9b6" stroke="#78350f" stroke-width="2"/><rect x="' + (x + 4) + '" y="150" width="14" height="60" fill="#fcd9b6" stroke="#78350f" stroke-width="2"/></g>';
    return body + '<rect class="pool" x="' + (x - 80) + '" y="' + surface + '" width="160" height="' + (210 - surface) + '" fill="#38bdf8" fill-opacity="0.45"/>' +
      '<path d="M ' + (x - 80) + ' 60 L ' + (x - 80) + ' 210 L ' + (x + 80) + ' 210 L ' + (x + 80) + ' 60" fill="none" stroke="#334155" stroke-width="3"/>' +
      arr(x + 40, from, x + 40, from - vol / 45, GREEN, 'wade-fa') + sym(x - 50, 50, 'F_A', '#15803d');
  }
  var picWade = card([
    wader(104, 180, 195, 840), wader(296, 112, 161, 3352),
    word(104, 238, 'Tới gối', 'Knee-deep', INK), word(296, 238, 'Tới ngực', 'Chest-deep', INK)
  ].join(''), 276);

  /* Why chain 1: overflow can and measuring cylinder. The can is full up to the lower lip of its spout (y = 96), the block hangs
     fully under water, F_A starts at its centre. Cylinder: 0.8 px = 1 cm³, so 120 cm³ is 96 px. */
  var picOverflow = card([
    '<rect x="32" y="96" width="118" height="92" fill="#bae6fd"/>',
    '<path d="M 32 62 L 32 188 L 150 188 L 150 96 L 206 112 M 150 62 L 150 84 L 210 101" fill="none" stroke="#0284c7" stroke-width="3"/>',
    '<rect x="26" y="190" width="130" height="38" rx="3" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/>',
    '<path d="M 70 122 L 92 50 L 114 122 M 92 50 L 92 26 M 72 26 L 112 26" fill="none" stroke="#334155" stroke-width="2"/>',
    '<rect x="64" y="122" width="56" height="50" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>',
    arr(92, 147, 92, 104, GREEN, 'block-fa'), dot(92, 147, GREEN),
    '<rect class="displaced-water" x="196" y="131" width="44" height="96" fill="#38bdf8"/>',
    '<path d="M 195 118 L 195 228 L 241 228 L 241 118" fill="none" stroke="#334155" stroke-width="2.5"/>',
    '<line x1="16" y1="229" x2="384" y2="229" stroke="#475569" stroke-width="2"/>',
    sym(320, 160, '120 cm³', '#0369a1'), word(320, 192, 'nặng 1,2 N', 'weighs 1.2 N', INK),
    sym(200, 258, 'F_A = d · V', INK, 24)
  ].join(''), 270);

  /* Why chain 2. Left: wood, D = 600 in water: 36 of 60 px under water (60%), two 48 px arrows. Right: stone, D = 2000,
     fully under: F_A : P = 1000 : 2000 = 33 : 66 px. P starts at the centre of the block, F_A at the centre of the part under water. */
  var picFloatSink = card([
    tank(24, 98, 164), '<rect class="wood-block" x="66" y="74" width="76" height="60" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>',
    arr(104, 104, 104, 152, RED, 'wood-p'), arr(104, 116, 104, 68, GREEN, 'wood-fa'), dot(104, 104, RED), dot(104, 116, GREEN),
    tank(216, 52, 164), '<rect class="stone-block" x="258" y="76" width="76" height="60" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>',
    arr(296, 106, 296, 172, RED, 'stone-p'), arr(296, 106, 296, 73, GREEN, 'stone-fa'), dot(296, 106, INK),
    word(104, 218, 'Nổi: F_A = P', 'Floats: F_A = P', '#15803d'), word(296, 218, 'Chìm: F_A < P', 'Sinks: F_A < P', RED)
  ].join(''), 254);

  /* A block held fully under: P and F_A start at its centre. Wood D = 600: P : F_A = 42 : 70. Stone D = 2000: 66 : 33. */
  function under(x, fill, stroke, name, down, up) {
    return tank(x - 80, 48, 180) + '<rect class="' + name + '-block" x="' + (x - 38) + '" y="96" width="76" height="60" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      arr(x, 126, x, 126 + down, RED, name + '-p') + arr(x, 126, x, 126 - up, GREEN, name + '-fa') + dot(x, 126, INK);
  }
  /* Why line 4: at the moment of letting go */
  var picRelease = card([
    under(104, '#fbbf24', '#78350f', 'wood', 42, 70), under(296, '#cbd5e1', '#0f172a', 'stone', 66, 33),
    sym(104, 238, 'F_A &gt; P', '#15803d'), word(104, 266, 'nổi lên', 'rises', '#15803d'), sym(296, 238, 'F_A &lt; P', RED), word(296, 266, 'chìm xuống', 'sinks', RED)
  ].join(''), 304);
  /* Why line 5: the wood on its way up, then at rest with 36 of 60 px under water (60%) and two 42 px arrows */
  var picRise = card([
    under(104, '#fbbf24', '#78350f', 'up', 42, 70),
    tank(216, 98, 180), '<rect class="rest-block" x="258" y="74" width="76" height="60" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>',
    arr(290, 104, 290, 146, RED, 'rest-p'), arr(302, 116, 302, 74, GREEN, 'rest-fa'), dot(290, 104, RED), dot(302, 116, GREEN),
    sym(104, 238, 'F_A &gt; P', '#15803d'), word(104, 266, 'đang lên', 'rising', INK), sym(296, 238, 'F_A = P', '#15803d'), word(296, 266, 'nằm yên', 'at rest', INK)
  ].join(''), 304);

  /* Why chain 3: the same clay as a solid ball and as a hollow boat floating in the surface */
  var picBoat = card([
    tank(24, 84, 160), '<circle cx="104" cy="166" r="19" fill="#92400e" stroke="#451a03" stroke-width="2"/>',
    tank(216, 84, 160), '<path d="M 244 66 L 260 108 L 332 108 L 348 66 L 341 66 L 327 101 L 265 101 L 251 66 Z" fill="#92400e" stroke="#451a03" stroke-width="2"/><path d="M 251 66 L 265 101 L 327 101 L 341 66 Z" fill="#f8fafc"/>',
    word(104, 214, 'Viên: chìm', 'Ball: sinks', RED), word(296, 214, 'Thuyền: nổi', 'Boat: floats', '#15803d')
  ].join(''), 250);

  /* Summary figure */
  function panel(y, fill, stroke, h) { return '<rect x="10" y="' + y + '" width="380" height="' + (h || 96) + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  var picSummary = card([
    panel(10, '#dcfce7', '#16a34a'), sym(200, 42, 'F_A = d · V', '#15803d', 24), word(200, 72, 'V là thể tích phần chìm', 'V is the submerged volume', INK),
    panel(114, '#e0f2fe', '#0284c7'), sym(200, 146, 'F_A = P − F₁', '#0369a1', 24), word(200, 176, 'F₁: số chỉ khi nhúng chìm', 'F₁: scale reading under water', INK),
    panel(218, '#fef3c7', '#d97706', 122), word(200, 248, 'd_vật < d_lỏng', 'd_object < d_liquid', '#b45309'), word(200, 304, 'thì vật đặc nổi lên', 'a solid object rises', INK)
  ].join(''), 350);

  /* Connect practice figure: the same 100 cm³ cube fully under in oil and in water. F_A arrows start at its centre, 40 and 50 px (8000 : 10000). */
  var picConnect = card([
    '<rect x="24" y="48" width="160" height="150" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect x="25" y="70" width="158" height="127" fill="#fde68a"/>',
    '<rect x="80" y="128" width="48" height="48" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>', arr(104, 152, 104, 112, GREEN, 'conn-oil'), dot(104, 152, GREEN),
    '<rect x="216" y="48" width="160" height="150" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect x="217" y="70" width="158" height="127" fill="#bae6fd"/>',
    '<rect x="272" y="128" width="48" height="48" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>', arr(296, 152, 296, 102, GREEN, 'conn-water'), dot(296, 152, GREEN),
    sym(104, 34, 'D = 800 kg/m³', '#b45309'), sym(296, 34, 'D = 1000 kg/m³', '#0369a1'),
    word(104, 224, 'Dầu: 100 cm³', 'Oil: 100 cm³', INK), word(296, 224, 'Nước: 100 cm³', 'Water: 100 cm³', INK)
  ].join(''), 260);

  KL.registerLesson({
    id: 'p8-buoyancy',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao hòn bi thép chìm ngay xuống đáy nhưng con tàu thép nặng hàng nghìn tấn lại nổi trên biển?',
      en: 'Why does a steel marble sink immediately while a steel ship weighing thousands of tons floats?'
    },
    terms: [
      { vi: 'lực đẩy Archimedes', en: 'Archimedes’ buoyant force' },
      { vi: 'trọng lượng riêng (d)', en: 'specific weight (d)' },
      { vi: 'thể tích phần chất lỏng bị chiếm chỗ (V)', en: 'displaced liquid volume (V)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-17', title: { vi: 'Vật nổi, chìm, lơ lửng', en: 'Floating, sinking and hovering' }, url: 'https://www.youtube.com/watch?v=VPMefCLSBvc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Lực đẩy Archimedes', en: 'Archimedes’ buoyant force' }, url: 'https://www.youtube.com/watch?v=Lz4ekWtmco0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Bài giảng lực đẩy Archimedes', en: 'Lesson on buoyant force' }, url: 'https://www.youtube.com/watch?v=zwrx6-UwjdY' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Archimedes’ Principle and Buoyancy explained',
          en: 'Archimedes’ Principle and Buoyancy explained'
        },
        url: 'https://www.youtube.com/results?search_query=archimedes+principle+buoyancy+middle+school+physics'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Why Do Heavy Steel Ships Float?',
          en: 'Why Do Heavy Steel Ships Float?'
        },
        url: 'https://www.youtube.com/results?search_query=why+do+steel+ships+float+buoyancy+density'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử treo một quả nặng vào lực kế trong không khí thấy chỉ 3,0 N. Nhúng chìm hoàn toàn quả nặng đó vào nước đứng yên thì lực kế chỉ còn 1,8 N.',
          en: 'Suppose a weight hung on a spring scale reads 3.0 N in air. When it is fully submerged in still water, the scale reads only 1.8 N.'
        },
        prompt: { vi: 'Vì sao số chỉ lực kế giảm khi nhúng quả nặng vào nước?', en: 'Why does the scale reading drop when the weight is put in water?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai lực kế vẽ đúng tỉ lệ: 3,0 N trong không khí và 1,8 N trong nước', en: 'Two spring scales drawn to scale: 3.0 N in air and 1.8 N in water' }
        },
        options: [
          { text: { vi: 'Nước đẩy quả nặng lên trên', en: 'The water pushes the weight upward' } },
          { text: { vi: 'Nước ngăn không khí đè lên quả nặng', en: 'The water keeps the air from pressing on it' } },
          { text: { vi: 'Trái Đất hút quả nặng yếu hơn', en: 'The Earth pulls on the weight less' } },
          { text: { vi: 'Lực kế đo dưới nước không còn đúng', en: 'Spring scales read wrongly under water' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nước đẩy quả nặng từ dưới lên, nên lực kế phải kéo ít hơn. Đó là lực đẩy Archimedes, kí hiệu F_A. Ở đây F_A = 3,0 − 1,8 = 1,2 N.',
          en: 'The water pushes the weight up from below, so the scale has to pull less. This is Archimedes’ buoyant force, written F_A. Here F_A = 3.0 − 1.8 = 1.2 N.'
        }
      },
      explore: {
        intro: {
          vi: 'Con đoán trước, hình mới đổi. **Trò 1: Buông tay.** Vật đang bị giữ dưới nước, buông ra thì đi đâu? **Trò 2: Đổi một thứ.** Lực đẩy lên khối nhôm mạnh lên hay yếu đi? Trong hình, F_A là lực đẩy lên, P là trọng lượng. Chỉ tính lần đoán đầu của mỗi câu.',
          en: 'Guess first, then the picture changes. **Game 1: Let go.** An object is held under water. Where does it go when released? **Game 2: Change one thing.** Does the upward push on the block get stronger or weaker? In the pictures F_A is the upward push and P is the weight. Only your first guess of each question counts.'
        },
        widget: 'p8-buoyancy/float-sink',
        tasks: [
          {
            id: 'float',
            text: { vi: 'Trò 1: đoán đúng 4 câu, trong đó có 2 vật nổi lên.', en: 'Game 1: get 4 questions right, including 2 objects that rise.' },
            auto: true
          },
          {
            id: 'sink',
            text: { vi: 'Vẫn trò 1: đúng từ 4 câu trở lên, trong đó có 2 vật chìm xuống.', en: 'Still game 1: 4 or more right, including 2 objects that sink.' },
            auto: true
          },
          {
            id: 'switch',
            text: { vi: 'Trò 2: đoán đúng 4 câu về lực đẩy lên khối nhôm.', en: 'Game 2: get 4 questions right about the push on the aluminum block.' },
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
                text: { vi: 'Càng sâu, nước ép càng mạnh. Mặt dưới bị ép mạnh hơn mặt trên, nên nước đẩy vật lên.', en: 'The deeper, the harder water presses. It presses the bottom face harder than the top, so the object is pushed up.' },
                svg: picPressure,
                alt: { vi: 'Khối hộp chìm trong nước. Ba mũi tên ngắn ép xuống mặt trên, ba mũi tên dài ép lên mặt dưới', en: 'A box under water. Three short arrows press down on the top face, three long arrows press up on the bottom face' }
              },
              {
                text: { vi: 'Phần nước bị vật chiếm chỗ nặng bao nhiêu thì vật được đẩy lên bấy nhiêu. Lực này gọi là F_A.', en: 'The object is pushed up as hard as the water it displaces is heavy. This force is called F_A.' },
                svg: picOverflow,
                alt: { vi: 'Khối treo bằng dây chìm trong bình tràn, 120 cm³ nước tràn ra ống đong nặng 1,2 N, F_A bằng trọng lượng phần nước tràn ra', en: 'A block hanging from a string under water in an overflow can; 120 cm³ of water spills into a cylinder and weighs 1.2 N: F_A equals the weight of the water that spills out' }
              },
              {
                text: { vi: 'F_A = d · V: d là trọng lượng riêng chất lỏng, V là thể tích phần chìm. Ngập tới ngực thấy nhẹ hơn.', en: 'F_A = d · V: d is the liquid’s specific weight, V the submerged volume. Chest-deep, you feel lighter than knee-deep.' },
                svg: picWade,
                alt: { vi: 'Cùng một bạn đứng trong bể, nước tới gối thì mũi tên F_A ngắn, nước tới ngực thì mũi tên F_A dài gấp khoảng bốn lần', en: 'The same child in a pool: a short F_A arrow when knee-deep, an arrow about four times as long when chest-deep' }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p8bu-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hai khối nhôm và sắt đặc cùng thể tích 50 cm³ nhúng chìm hoàn toàn trong nước đứng yên. Khối nào chịu lực đẩy Archimedes lớn hơn?',
                en: 'Solid aluminum and iron blocks of equal volume 50 cm³ are fully submerged in still water. Which feels a larger buoyant force?'
              },
              explain: {
                vi: 'Theo F_A = d · V, cả hai cùng ở trong nước đứng yên (cùng d) và chiếm chỗ cùng thể tích V = 50 cm³, nên F_A bằng nhau.',
                en: 'By F_A = d · V, both displace the same volume V = 50 cm³ of the same still water (same d), so F_A is equal.'
              },
              options: [
                {
                  text: { vi: 'Hai khối chịu lực đẩy bằng nhau', en: 'Both feel the same buoyant force' },
                  correct: true,
                  feedback: { vi: 'F_A chỉ phụ thuộc d của chất lỏng và V bị chiếm chỗ, không phụ thuộc chất làm vật.', en: 'F_A depends only on liquid d and displaced V, not the block’s material.' }
                },
                {
                  text: { vi: 'Khối sắt chịu lực đẩy lớn hơn', en: 'The iron block feels a larger one' },
                  feedback: { vi: 'Khối lượng riêng của vật quyết định trọng lượng P, không quyết định F_A.', en: 'The object’s density sets weight P, not buoyant force F_A.' }
                },
                {
                  text: { vi: 'Khối nhôm chịu lực đẩy lớn hơn', en: 'The aluminum block feels a larger one' },
                  feedback: { vi: 'Khối nhôm nhẹ hơn, nhưng trong F_A = d · V không có trọng lượng của vật. Con xem lại d và V.', en: 'The aluminum block is lighter, but F_A = d · V has no object weight in it. Look at d and V again.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dìm vật chìm hẳn rồi buông tay. F_A lớn hơn trọng lượng P thì vật nổi lên, nhỏ hơn P thì chìm xuống.', en: 'Hold an object fully under, then let go. If F_A is greater than its weight P, it rises. If smaller, it sinks.' },
                svg: picRelease,
                alt: { vi: 'Hai khối đang chìm hẳn. Khối gỗ có F_A dài hơn P, khối đá có P dài gấp đôi F_A', en: 'Two blocks fully under water. On the wood F_A is longer than P; on the stone P is twice as long as F_A' }
              },
              {
                text: { vi: 'Vật nhô lên khỏi mặt nước thì V giảm, F_A giảm theo. Khi F_A = P, vật nổi yên.', en: 'As it comes out of the water, V shrinks and so does F_A. When F_A = P, it floats at rest.' },
                svg: picRise,
                alt: { vi: 'Khối gỗ chìm hẳn có F_A dài hơn P. Lên tới mặt nước, khối gỗ chìm 60%, hai mũi tên dài bằng nhau', en: 'Fully under, the wooden block has F_A longer than P. At the surface it is 60% submerged and the two arrows are equal' }
              },
              {
                text: { vi: 'Cục đất nặn thì chìm. Nặn thành thuyền rỗng, nó chiếm chỗ nhiều nước hơn nên F_A đủ nâng. Tàu thép cũng vậy.', en: 'A lump of clay sinks. Shaped into a hollow boat, it displaces more water, so F_A can hold it up. Steel ships too.' },
                svg: picBoat,
                alt: { vi: 'Viên đất nặn đặc nằm dưới đáy, còn chiếc thuyền nặn rỗng nổi trên mặt nước', en: 'A solid clay ball lies on the bottom while the hollow clay boat floats' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Nhiều bạn tưởng vật nặng luôn chìm. Phải so F_A với P. Vật đặc chìm hẳn thì V như nhau, nên chỉ cần so d_vật với d_lỏng.',
              en: 'Many think heavy objects always sink. Compare F_A with P. For a solid object fully under, V is the same, so just compare d_obj with d_liq.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Phao tay, phao vịt bơm hơi là đồ chơi, không thay được áo phao. Phao xì hơi thì V nhỏ lại, nước đẩy yếu đi.',
              en: 'Blow-up armbands and rings are toys, not life jackets. If one leaks, V shrinks and the water pushes less.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8bu-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Cá chép bơi chủ yếu bằng vây. Giả sử cá đang lơ lửng, ngừng quẫy vây, bóng hơi phồng to hơn một chút còn trọng lượng không đổi. Cá có xu hướng thế nào?', en: 'Carp swim mainly with their fins. Suppose one is hovering, stops moving its fins, and its swim bladder swells a little while its weight stays the same. What does it tend to do?' },
              explain: { vi: 'F_A = d · V: V tăng thì F_A tăng, còn P giữ nguyên. Bóng hơi giúp cá giữ độ nổi; muốn đi nhanh lên xuống, cá vẫn dùng vây.', en: 'F_A = d · V: a bigger V gives a bigger F_A while P stays the same. The bladder helps the fish keep its level; to move up or down quickly it still uses its fins.' },
              options: [
                {
                  text: { vi: 'Nổi dần lên', en: 'Drift upward' },
                  correct: true,
                  feedback: { vi: 'Thể tích cá lớn hơn một chút nên F_A lớn hơn P.', en: 'The fish takes up slightly more volume, so F_A becomes greater than P.' }
                },
                {
                  text: { vi: 'Chìm dần xuống', en: 'Drift downward' },
                  feedback: { vi: 'Con xem lại F_A = d · V. Cá phồng to hơn thì chiếm chỗ của nhiều nước hơn hay ít nước hơn?', en: 'Look at F_A = d · V again. Does a swollen fish displace more water or less?' }
                },
                {
                  text: { vi: 'Lơ lửng như cũ', en: 'Keep hovering' },
                  feedback: { vi: 'Trọng lượng không đổi, nhưng thể tích đã đổi. Trong hai lực, lực nào phụ thuộc thể tích?', en: 'The weight has not changed, but the volume has. Which of the two forces depends on volume?' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba khung tóm tắt: F_A = d·V, đo F_A = P − F₁ và điều kiện nổi chìm', en: 'Three summary panels: F_A = d·V upward, F_A = P − F₁, and float-sink rules' }
        },
        keyPoints: [
          {
            text: { vi: 'Lực đẩy Archimedes hướng thẳng đứng từ dưới lên: F_A = d · V.', en: 'Buoyant force acts straight up: F_A = d · V.' },
            svg: picOverflow,
            alt: { vi: 'Thí nghiệm bình tràn minh hoạ F_A = d·V', en: 'Overflow can F_A = d·V' }
          },
          {
            text: { vi: 'Vật đặc có d_vật < d_lỏng thì nổi, d_vật > d_lỏng thì chìm.', en: 'A solid with d_obj < d_liq floats; with d_obj > d_liq it sinks.' },
            svg: picFloatSink,
            alt: { vi: 'Sơ đồ so sánh vật nổi và vật chìm', en: 'Float vs sink diagram' }
          },
          {
            text: { vi: 'Tàu thép có khoang rỗng, chiếm chỗ nhiều nước nên nổi được.', en: 'A steel ship has a hollow hull; it displaces much water, so it floats.' },
            svg: picBoat,
            alt: { vi: 'Thuyền rỗng tăng thể tích chiếm nước nên nổi', en: 'Hollow boat floating' }
          }
        ],
        links: [
          {
            lesson: 'p8-fluid-pressure',
            note: {
              vi: 'Ở bài đó con học càng sâu áp suất chất lỏng càng lớn. Vì thế mặt dưới bị ép mạnh hơn mặt trên, tạo ra F_A.',
              en: 'Liquid pressure grows with depth, pushing harder on the bottom face than the top to create F_A.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Trọng lượng riêng d = 10·D (với g ≈ 10 N/kg) dùng trực tiếp trong F_A = d·V và để so sánh vật nổi hay chìm.',
              en: 'Specific weight d = 10·D (with g ≈ 10 N/kg) feeds directly into F_A = d·V and float-or-sink checks.'
            }
          },
          {
            lesson: 'p8-thermal-expansion',
            note: {
              vi: 'Không khí nóng lên thì nở ra. Bài này cho biết điều đó ảnh hưởng tới lực đẩy và trọng lượng ra sao.',
              en: 'Air expands when heated. This lesson shows how that affects buoyant force and weight.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8bu-p1',
            type: 'numeric',
            kind: 'connect',
            prompt: { vi: 'Nhớ lại bài Khối lượng riêng. Nhúng chìm hẳn một khối 100 cm³ vào một loại dầu có D = 800 kg/m³ (lấy g ≈ 10 N/kg). Lực đẩy Archimedes lên khối là bao nhiêu niutơn?', en: 'Think back to the Density lesson. A 100 cm³ block is fully submerged in a kind of oil with D = 800 kg/m³ (take g ≈ 10 N/kg). What is the buoyant force on it, in newtons?' },
            figure: {
              svg: picConnect,
              alt: { vi: 'Khối 100 cm³ nhúng trong dầu (800 kg/m³) và nước (1 000 kg/m³) với mũi tên F_A đúng tỉ lệ', en: '100 cm³ block submerged in oil (D = 800 kg/m³) and water (D = 1,000 kg/m³) with scaled upward F_A arrows' }
            },
            answer: 0.8,
            tolerance: 0.01,
            unit: { vi: 'N', en: 'N' },
            explain: {
              vi: 'Đổi V = 100 cm³ = 0,0001 m³; d = 10 × 800 = 8 000 N/m³. Vậy F_A = d · V = 8 000 × 0,0001 = 0,8 N.',
              en: 'Convert V = 100 cm³ = 0.0001 m³ and d = 10 × 800 = 8,000 N/m³, giving F_A = 8,000 × 0.0001 = 0.8 N.'
            },
            wrongFeedback: { vi: 'Tìm trọng lượng riêng của dầu d = 10 × D, đổi cm³ ra m³ (chia 1 000 000), rồi mới nhân.', en: 'Find the specific weight of the oil d = 10 × D, change cm³ into m³ (divide by 1,000,000), then multiply.' }
          },
          {
            id: 'p8bu-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Khối gỗ 500 cm³ nổi yên trên nước (d = 10 000 N/m³), phần chìm là 350 cm³. Lan tính F_A = 10 000 × 0,0005 = 5 N. Lan sai ở đâu?', en: 'A 500 cm³ wooden block floats at rest on water (d = 10,000 N/m³) with 350 cm³ under water. Lan writes F_A = 10,000 × 0.0005 = 5 N. What is the mistake?' },
            explain: { vi: 'Vật nổi chỉ chiếm chỗ nước bằng phần chìm. F_A = 10 000 × 0,00035 = 3,5 N, cũng bằng trọng lượng khối gỗ.', en: 'A floating object displaces only as much water as its submerged part. F_A = 10,000 × 0.00035 = 3.5 N, which also equals the weight of the block.' },
            options: [
              {
                text: { vi: 'Phải lấy thể tích phần chìm, không lấy cả khối', en: 'The volume should be the submerged part only' },
                correct: true,
                feedback: { vi: 'V là phần nước bị chiếm chỗ: 350 cm³ = 0,00035 m³, nên F_A = 3,5 N.', en: 'V is the water displaced: 350 cm³ = 0.00035 m³, so F_A = 3.5 N.' }
              },
              {
                text: { vi: 'Phải lấy trọng lượng riêng của gỗ, không lấy của nước', en: 'The specific weight should be that of wood, not water' },
                feedback: { vi: 'Trong F_A = d · V, d luôn là của chất lỏng. Chỗ này Lan làm đúng.', en: 'In F_A = d · V, d is always that of the liquid. Lan is right about this.' }
              },
              {
                text: { vi: 'Phải lấy d chia cho V chứ không nhân hai số', en: 'The two numbers should be divided, not multiplied' },
                feedback: { vi: 'F_A = d · V là phép nhân. Xem lại V là thể tích của phần nào.', en: 'F_A = d · V is a multiplication. Look again at which volume V stands for.' }
              },
              {
                text: { vi: 'Đổi sai, 500 cm³ phải bằng 0,005 m³', en: 'Wrong conversion: 500 cm³ should be 0.005 m³' },
                feedback: { vi: '500 : 1 000 000 = 0,0005, Lan đổi đúng rồi.', en: '500 / 1,000,000 = 0.0005, so Lan converted correctly.' }
              }
            ]
          },
          {
            id: 'p8bu-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một con tàu chở hàng đang nổi yên trên sông (nước ngọt) đi ra biển (nước mặn có d lớn hơn), hàng hoá giữ nguyên. Phần thân tàu chìm trong nước thay đổi thế nào?',
              en: 'A cargo ship floating in a freshwater river sails into denser seawater with the same load. How does the submerged part of its hull change?'
            },
            explain: {
              vi: 'Trọng lượng tàu P không đổi nên khi tàu nổi yên, F_A = P = d · V_chìm không đổi. Khi d nước biển tăng, thể tích V_chìm giảm nên tàu nổi cao hơn một chút.',
              en: 'Ship weight P stays constant, so while floating F_A = d · V_sub is unchanged. Larger seawater d means smaller V_sub, so the ship rides higher.'
            },
            options: [
              {
                text: { vi: 'Tàu nổi cao hơn một chút', en: 'The ship floats slightly higher' },
                correct: true,
                feedback: { vi: 'd tăng nên chỉ cần V_chìm nhỏ hơn là đủ cân bằng trọng lượng P của tàu.', en: 'Larger d means less submerged volume is needed to balance P.' }
              },
              {
                text: { vi: 'Tàu chìm sâu hơn một chút', en: 'The ship floats slightly lower' },
                feedback: { vi: 'Nước biển có d lớn hơn nên đẩy ngược từ dưới lên mạnh hơn trên mỗi m³ chìm.', en: 'Denser seawater pushes upward harder per cubic meter displaced.' }
              },
              {
                text: { vi: 'Tàu nổi y như khi ở trên sông', en: 'It floats just as it did on the river' },
                feedback: { vi: 'Tàu vẫn nặng như cũ, nhưng d của nước đã khác. Để F_A vẫn bằng P thì V có giữ nguyên được không?', en: 'The ship weighs the same, but d of the water is different. Can V stay the same and still give F_A = P?' }
              }
            ]
          },
          {
            id: 'p8bu-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: { vi: 'Viên đá nặng 3,3 N, thể tích 130 cm³, treo vào lực kế rồi nhúng chìm hẳn trong nước (d = 10 000 N/m³), không chạm đáy. Lực kế chỉ bao nhiêu niutơn?', en: 'A stone weighs 3.3 N and has a volume of 130 cm³. It hangs from a spring scale, fully under water (d = 10,000 N/m³), not touching the bottom. What does the scale read, in newtons?' },
            answer: 2,
            tolerance: 0.01,
            unit: { vi: 'N', en: 'N' },
            explain: { vi: 'F_A = 10 000 × 0,00013 = 1,3 N. Lực kế chỉ 3,3 − 1,3 = 2 N.', en: 'F_A = 10,000 × 0.00013 = 1.3 N. The scale reads 3.3 − 1.3 = 2 N.' },
            wrongFeedback: { vi: 'Tính F_A = d · V trước (đổi 130 cm³ ra m³). Nước đẩy lên bao nhiêu thì số chỉ lực kế giảm bấy nhiêu.', en: 'First find F_A = d · V (change 130 cm³ into m³). The scale reading drops by exactly the size of that upward push.' },
            commonErrors: [
              { value: 1.3, feedback: { vi: '1,3 N là lực đẩy F_A. Đề hỏi số chỉ của lực kế khi viên đá đang ở trong nước.', en: '1.3 N is the buoyant force F_A. The question asks what the scale reads while the stone is in water.' } },
              { value: 4.6, feedback: { vi: '4,6 N là kết quả khi cộng F_A vào trọng lượng. Nước đẩy viên đá lên, nên lực kế phải kéo ít hơn.', en: '4.6 N comes from adding F_A to the weight. The water pushes the stone up, so the scale has to pull less.' } }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Giải thích các ứng dụng thực tế của lực đẩy Archimedes trên sông nước và bầu trời.',
          en: 'Explain real-world applications of Archimedes’ buoyant force in water and air.'
        },
        questions: [
          {
            id: 'p8bu-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Muốn tàu ngầm đang lặn dưới biển nổi lên mặt nước, người ta dùng khí nén đẩy bớt nước ra khỏi khoang dằn. Vì sao tàu nổi lên được?',
              en: 'To make a submerged submarine rise to the surface, compressed air pushes water out of its ballast tanks. Why does the submarine rise?'
            },
            explain: {
              vi: 'Thể tích vỏ ngoài của tàu ngầm không đổi nên F_A không đổi, còn việc đẩy bớt nước ra ngoài làm trọng lượng tổng P của tàu giảm nhỏ hơn F_A nên tàu nổi lên.',
              en: 'The outer hull volume stays fixed so F_A stays constant, while expelling water reduces total weight P below F_A so the submarine rises.'
            },
            options: [
              {
                text: { vi: 'Trọng lượng của tàu nhỏ hơn lực đẩy', en: 'Its weight becomes less than the buoyant force' },
                correct: true,
                feedback: { vi: 'Khi đẩy nước ra khỏi khoang dằn, P giảm trong khi F_A giữ nguyên nên tàu nổi lên.', en: 'Expelling ballast water lowers P while F_A stays the same, so the submarine rises.' }
              },
              {
                text: { vi: 'Vỏ tàu phình ra nên lực đẩy lớn hơn', en: 'Its hull swells, so the buoyant force grows' },
                feedback: { vi: 'Vỏ thép cứng, không phình ra như quả bóng. Con xem tàu vừa bớt đi thứ gì.', en: 'A steel hull is stiff and does not swell like a balloon. What has the submarine just got rid of?' }
              },
              {
                text: { vi: 'Khí nén nhẹ nên kéo tàu lên', en: 'The light compressed air pulls it upward' },
                feedback: { vi: 'Khí nén mang sẵn trong tàu từ trước, nên tự nó không kéo tàu lên. Con xem nó đẩy thứ gì ra ngoài.', en: 'The compressed air was already on board, so it does not pull the submarine up by itself. What does it push out?' }
              }
            ]
          },
          {
            id: 'p8bu-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Khinh khí cầu đang lơ lửng thì tắt đầu đốt. Khí trong túi nguội và co lại, không khí ngoài tràn vào, túi vẫn căng như cũ. Khinh khí cầu chuyển động thế nào?', en: 'A hot-air balloon is hovering when its burner is turned off. The air inside cools and shrinks, outside air flows in, and the envelope stays just as full. How does the balloon move?' },
            explain: { vi: 'Không khí cũng gây lực đẩy Archimedes. Khí trong túi nguội đi thì P tăng, P > F_A nên khinh khí cầu hạ xuống.', en: 'Air gives a buoyant force too. As the air inside cools, P grows; P > F_A, so the balloon sinks.' },
            options: [
              {
                text: { vi: 'Hạ dần xuống thấp', en: 'It slowly sinks' },
                correct: true,
                feedback: { vi: 'Trong túi có nhiều không khí hơn nên P tăng, còn F_A giữ nguyên vì túi không đổi thể tích.', en: 'There is more air in the envelope, so P grows, while F_A stays the same because the volume has not changed.' }
              },
              {
                text: { vi: 'Vẫn lơ lửng tại chỗ', en: 'It keeps hovering' },
                feedback: { vi: 'Túi to như cũ nên F_A như cũ. Còn trọng lượng P thì sao, khi có thêm không khí tràn vào túi?', en: 'The envelope is the same size, so F_A is the same. But what about the weight P, with more air flowing in?' }
              },
              {
                text: { vi: 'Bay lên nhanh hơn', en: 'It rises faster' },
                feedback: { vi: 'Con thử so một túi đầy khí nóng với chính túi ấy đầy khí nguội. Túi nào nặng hơn?', en: 'Compare the envelope full of hot air with the same envelope full of cool air. Which is heavier?' }
              }
            ]
          },
          {
            id: 'p8bu-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Giải thích vì sao mặc áo phao xốp đúng cỡ và cài chặt khoá lại giúp người nổi đầu lên mặt nước, và vì sao vẫn cần người lớn trông coi.',
              en: 'Explain why a properly sized, buckled foam life jacket keeps a person’s head above water, and why adult supervision is still needed.'
            },
            explain: {
              vi: 'Xốp trong áo phao có trọng lượng riêng nhỏ hơn nước nhiều, nên trọng lượng riêng trung bình của người và áo nhỏ hơn nước: người nổi yên (F_A = P) với đầu ở trên mặt nước. Tuy vậy, cần mặc đúng cỡ, cài chặt đủ khoá và luôn có người lớn giám sát vì áo phao chỉ hỗ trợ nổi, không thay thế an toàn dưới nước.',
              en: 'Life-jacket foam has much smaller specific weight than water, so the average specific weight of person and vest is below that of water: the person floats at rest (F_A = P) with the head above water. Still, it must fit properly with all straps buckled and never replaces adult supervision near water.'
            },
            model: {
              vi: 'Xốp áo phao có trọng lượng riêng nhỏ hơn nước nhiều, nên người mặc áo nổi yên với đầu ở trên mặt nước (F_A = P). Cần mặc đúng cỡ, cài chặt đủ khoá; áo phao chỉ hỗ trợ nổi chứ không đủ an toàn, vẫn phải có người lớn trông coi.',
              en: 'Life-jacket foam has much lower specific weight than water, so a person wearing it floats at rest with the head above water (F_A = P). Wear the right size with all buckles fastened; a vest only aids flotation, so adult supervision is still required.'
            },
            points: [
              { vi: 'Xốp có trọng lượng riêng nhỏ hơn nước nhiều nên người nổi yên, đầu trên mặt nước.', en: 'Foam has much lower specific weight than water, so the person floats, head above water.' },
              { vi: 'Phải mặc đúng cỡ và cài chặt đủ khoá để áo không tuột.', en: 'Wear the right size with all buckles fastened securely.' },
              { vi: 'Áo phao chỉ hỗ trợ nổi, vẫn cần người lớn trông coi gần nước.', en: 'A life jacket only aids flotation; adult supervision is still required.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8bu-r1',
            front: { vi: 'Phương và chiều của lực đẩy Archimedes?', en: 'Direction of Archimedes’ buoyant force?' },
            back: { vi: 'Phương thẳng đứng, chiều từ dưới lên trên.', en: 'Vertical, pointing straight upward.' }
          },
          {
            id: 'p8bu-r2',
            front: { vi: 'Công thức tính độ lớn lực đẩy Archimedes?', en: 'Formula for buoyant force?' },
            back: { vi: 'F_A = d · V (d: trọng lượng riêng chất lỏng N/m³, V: thể tích phần chìm m³).', en: 'F_A = d · V (d: liquid specific weight in N/m³, V: submerged volume in m³).' }
          },
          {
            id: 'p8bu-r3',
            front: { vi: 'Cách đo nhanh F_A bằng lực kế?', en: 'Quick way to measure F_A with a spring scale?' },
            back: { vi: 'F_A = P − F₁ (trọng lượng trong không khí trừ số chỉ lực kế khi nhúng trong chất lỏng đứng yên).', en: 'F_A = P − F₁ (weight in air minus scale reading when submerged in still liquid).' }
          },
          {
            id: 'p8bu-r4',
            front: { vi: 'Điều kiện để vật đặc nổi lên hay chìm xuống?', en: 'Condition for a solid object to float or sink?' },
            back: { vi: 'Khi chìm hẳn: F_A > P (d_vật < d_lỏng) thì nổi lên; F_A < P (d_vật > d_lỏng) thì chìm xuống; F_A = P thì lơ lửng. Khi nổi yên trên mặt, F_A = P.', en: 'Fully submerged: F_A > P (d_obj < d_liq), it rises; F_A < P (d_obj > d_liq), it sinks; F_A = P, it stays suspended. Floating at rest, F_A = P.' }
          },
          {
            id: 'p8bu-r5',
            front: { vi: 'Quy đổi đơn vị thể tích từ cm³ sang m³?', en: 'How to convert cm³ to m³?' },
            back: { vi: '1 m³ = 1 000 000 cm³, nên chia cho 1 000 000 (vd: 50 cm³ = 0,00005 m³).', en: '1 m³ = 1,000,000 cm³, so divide by 1,000,000 (e.g., 50 cm³ = 0.00005 m³).' }
          },
          {
            id: 'p8bu-r6',
            front: { vi: 'Vì sao tàu thép nổi được trên mặt nước?', en: 'Why can a steel ship float on water?' },
            back: { vi: 'Thân tàu có khoang rỗng lớn nên chiếm chỗ lượng nước lớn, tạo F_A đủ cân bằng trọng lượng tàu.', en: 'Its hollow hull displaces a huge volume of water, creating enough F_A to balance its weight.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);

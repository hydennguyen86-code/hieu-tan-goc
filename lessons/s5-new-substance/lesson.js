/* CHỜ ĐỐI CHIẾU SGK
 * s5-new-substance — Chất biến đổi: còn là chất cũ hay thành chất mới? (Khoa học 5, Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).
 * Nguyên bản 100%: toàn bộ văn bản, hình SVG và mô phỏng tự soạn, không sao chép hay chuyển thể từ nguồn ngoài.
 * Lời dặn an toàn do nhóm soạn viết; trang NFPA, CDC mà Gemini nêu chưa được kiểm lại nên không dẫn trong bài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RUST = '#9a3412', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  function arrowR(x1, y, x2) {
    return '<path d="M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 9) + ',' + (y - 8) + ' L' + x2 + ',' + y + ' L' + (x2 - 9) + ',' + (y + 8) + '" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------- Hook: Whole chalk stick -> 3 smaller chalk pieces (no answer printed) ---------- */
  var picHook = card(
    T(200, 30, 'Viên phấn bị bẻ thành nhiều mẩu', 'A chalk stick broken into pieces', lbl(INK)) +
    '<g class="obj-chalk"><rect x="38" y="88" width="110" height="32" rx="6" fill="#ffffff" stroke="#475569" stroke-width="3"/></g>' +
    arrowR(168, 104, 214) +
    '<g class="obj-chalk-piece"><rect x="234" y="76" width="38" height="24" rx="4" fill="#ffffff" stroke="#475569" stroke-width="2.5"/></g>' +
    '<g class="obj-chalk-piece"><rect x="282" y="92" width="32" height="24" rx="4" fill="#ffffff" stroke="#475569" stroke-width="2.5"/></g>' +
    '<g class="obj-chalk-piece"><rect x="322" y="78" width="40" height="24" rx="4" fill="#ffffff" stroke="#475569" stroke-width="2.5"/></g>' +
    T(96, 160, 'Phấn nguyên', 'Whole chalk', lbl(BLUE)) +
    T(298, 160, 'Mẩu phấn nhỏ', 'Small pieces', lbl(PURPLE)),
    202
  );

  /* ---------- Chain 1: Same substance (ice melting & water evaporating) ---------- */
  var picIceWater = card(
    T(200, 30, 'Đổi thể nhưng vẫn là nước', 'State changes, still water', lbl(BLUE)) +
    '<g class="obj-ice"><rect x="52" y="72" width="66" height="66" rx="8" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="3"/></g>' +
    arrowR(146, 105, 214) +
    '<g class="obj-puddle"><path d="M236,124 Q300,96 364,124 Q358,142 300,142 Q242,142 236,124 Z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="3"/></g>' +
    T(85, 174, 'Nước đá (rắn)', 'Ice (solid)', lbl(INK)) +
    T(300, 174, 'Nước lỏng', 'Liquid water', lbl(INK)),
    216
  );

  var picEvap = card(
    T(200, 30, 'Nước bay hơi không biến mất', 'Evaporating water is still water', lbl(BLUE)) +
    '<g class="obj-bowl"><path d="M44,124 L56,144 L144,144 L156,124 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/><rect x="52" y="114" width="96" height="10" fill="#7dd3fc"/></g>' +
    arrowR(172, 114, 218) +
    '<g class="obj-vapor"><path d="M266,112 q-8,-14 4,-28 M300,112 q-8,-14 4,-28 M334,112 q-8,-14 4,-28" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/></g>' +
    '<path d="M244,124 L256,144 L344,144 L356,124 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
    T(100, 178, 'Nước lỏng', 'Liquid water', lbl(INK)) +
    T(300, 178, 'Hơi nước (khí)', 'Water vapour', lbl(BLUE)),
    220
  );

  /* ---------- Chain 2: New substance (rusting nail & fermented yogurt) ---------- */
  var picRustChain = card(
    T(200, 30, 'Sắt để ẩm tạo lớp gỉ nâu đỏ', 'Damp iron forms reddish rust', lbl(RUST)) +
    '<g class="obj-nail"><rect x="34" y="88" width="14" height="32" rx="2" fill="#475569"/><polygon points="48,97 126,97 142,104 126,111 48,111" fill="#94a3b8" stroke="#334155" stroke-width="2"/></g>' +
    arrowR(164, 104, 214) +
    '<g class="obj-nail"><rect x="236" y="88" width="14" height="32" rx="2" fill="#78350f"/><polygon points="250,97 328,97 344,104 328,111 250,111" fill="#9a3412" stroke="#451a03" stroke-width="2"/><circle cx="272" cy="100" r="5" fill="#c2410c"/><circle cx="298" cy="108" r="6" fill="#c2410c"/><circle cx="318" cy="101" r="5" fill="#c2410c"/></g>' +
    T(88, 160, 'Đinh sắt sáng', 'Shiny iron', lbl(INK)) +
    T(292, 160, 'Lớp gỉ giòn', 'Crumbly rust', lbl(RUST)),
    202
  );

  var picYogurtChain = card(
    T(200, 30, 'Sữa tươi ủ men thành sữa chua', 'Milk ferments into yoghurt', lbl(GREEN)) +
    '<g class="obj-cup"><path d="M56,66 L64,140 L124,140 L132,66 Z" fill="#fffbeb" stroke="#475569" stroke-width="2.5"/></g>' +
    arrowR(160, 104, 214) +
    '<g class="obj-jar"><rect x="256" y="80" width="76" height="60" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><path d="M262,82 Q294,62 326,82 Z" fill="#fffbeb" stroke="#d97706" stroke-width="2"/></g>' +
    T(96, 174, 'Sữa lỏng', 'Runny milk', lbl(INK)) +
    T(298, 174, 'Đặc, vị chua', 'Thick, sour', lbl(GREEN)),
    216
  );

  /* ---------- Practice p2: painted nail with one scratch (no result printed) ---------- */
  var picScratch = card(
    '<g class="obj-nail"><rect x="66" y="62" width="16" height="52" rx="3" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><polygon points="82,78 300,78 330,88 300,98 82,98" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/></g>' +
    '<path class="obj-scratch" d="M196,80 L214,80 L206,96 L188,96 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
    '<g class="obj-drop"><path d="M120,30 q11,17 0,24 q-11,-7 0,-24 Z M262,30 q11,17 0,24 q-11,-7 0,-24 Z M338,36 q11,17 0,24 q-11,-7 0,-24 Z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/></g>' +
    T(200, 144, 'Đinh đã sơn, có một vết xước', 'Painted nail with one scratch', lbl(INK)), 188
  );

  /* ---------- Apply a2: Cut apple slice browning in air ---------- */
  var picApple = card(
    T(200, 30, 'Miếng táo để ngoài không khí', 'Apple slice left in open air', lbl(INK)) +
    '<g class="obj-apple"><path d="M52,136 A54,54 0 0,1 160,136 Z" fill="#fef9c3" stroke="#dc2626" stroke-width="5"/><circle cx="96" cy="116" r="4" fill="#78350f"/><circle cx="116" cy="116" r="4" fill="#78350f"/></g>' +
    arrowR(178, 114, 222) +
    '<g class="obj-apple"><path d="M240,136 A54,54 0 0,1 348,136 Z" fill="#d97706" stroke="#dc2626" stroke-width="5"/><circle cx="284" cy="116" r="4" fill="#451a03"/><circle cx="304" cy="116" r="4" fill="#451a03"/></g>' +
    T(106, 172, 'Vừa cắt: sáng', 'Fresh: pale', lbl(GREEN)) +
    T(294, 172, 'Để lâu: thâm nâu', 'Later: brownish', lbl(RUST)),
    214
  );

  /* ---------- Summary map: 4 stacked horizontal bands ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 472" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="472" rx="16" fill="#f8fafc"/>';
    var bands = [
      { y: 12,  bg: '#eff6ff', bd: BLUE,   vi1: '1. Vẫn là chất cũ', en1: '1. Still same substance', vi2: 'Chỉ đổi hình, cỡ hay thể', en2: 'Shape, size or state only' },
      { y: 126, bg: '#fff7ed', bd: RUST,   vi1: '2. Biến đổi thành chất mới', en1: '2. New substance formed', vi2: 'Màu, mùi, vị khác hẳn', en2: 'New colour, smell or taste' },
      { y: 240, bg: '#f5f3ff', bd: PURPLE, vi1: '3. Cách phân biệt', en1: '3. How to tell apart', vi2: 'Hỏi: chất cũ còn không?', en2: 'Ask: is old substance left?' },
      { y: 354, bg: '#f0fdf4', bd: GREEN,  vi1: '4. Bảo quản đồ dùng', en1: '4. Protect daily items', vi2: 'Lau khô, sơn lớp bảo vệ', en2: 'Wipe dry, add a coat' }
    ];
    bands.forEach(function (b) {
      s += '<rect class="sum-band" x="14" y="' + b.y + '" width="372" height="104" rx="14" fill="' + b.bg + '" stroke="' + b.bd + '" stroke-width="2.5"/>';
      s += T(200, b.y + 26, b.vi1, b.en1, { size: 22, weight: 800, fill: b.bd });
      s += T(200, b.y + 70, b.vi2, b.en2, { size: 21, weight: 700, fill: INK });
    });
    return s + '</svg>';
  })();

  /* Key point badges */
  var kp1 = picIceWater, kp2 = picRustChain, kp3 = picHook;
  var kp4 = card(
    '<g class="obj-nail"><rect x="66" y="62" width="16" height="52" rx="3" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><polygon points="82,78 300,78 330,88 300,98 82,98" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/></g>' +
    '<g class="obj-drop"><path d="M120,30 q11,17 0,24 q-11,-7 0,-24 Z M262,30 q11,17 0,24 q-11,-7 0,-24 Z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/></g>' +
    T(200, 144, 'Lớp sơn che sắt khỏi nước', 'Paint keeps water off iron', lbl(GREEN)), 188
  );

  KL.registerLesson({
    id: 's5-new-substance',
    version: 1,
    minutes: 25,
    summary: q(
      'Khi đá chảy, giấy rách hay đinh sắt gỉ, lần nào chất cũ vẫn còn và lần nào đã tạo ra chất mới?',
      'When ice melts, paper tears or iron rusts, when is it still the same substance and when is a new one formed?'
    ),

    terms: [
      { vi: 'chất cũ giữ nguyên', en: 'same substance', note: q('chất chỉ đổi hình dạng, kích thước hoặc thể mà tính chất không đổi', 'only shape, size or state changes; the substance stays the same') },
      { vi: 'biến đổi thành chất mới', en: 'forming a new substance', note: q('tạo ra chất khác có màu, mùi, vị hoặc độ cứng khác hẳn', 'creates a different substance with new colour, smell, taste or texture') },
      { vi: 'biến đổi hoá học', en: 'chemical change', note: q('tên gọi khác của sự biến đổi tạo ra chất mới, như sắt gỉ hay giấy cháy', 'another name for a change that makes a new substance, like rusting or burning') },
      { vi: 'gỉ sắt', en: 'rust', note: q('lớp chất nâu đỏ giòn tạo ra khi sắt tiếp xúc với nước và không khí', 'crumbly reddish-brown substance formed when iron meets water and air') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Sự biến đổi của chất Khoa học lớp 5 (tiếng Việt)', 'Changes of substances Grade 5 Science (Vietnamese)'),
        url: search('Khoa học lớp 5 sự biến đổi của chất') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Biến đổi tạo chất mới cho học sinh tiểu học (tiếng Anh)', 'Physical and chemical changes for kids (English)'),
        url: search('physical and chemical changes for kids grade 5') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Viên phấn trắng trên bảng lỡ rơi xuống đất vỡ thành ba mẩu nhỏ. Con vẫn nhặt lên viết bảng được.',
          'A stick of white chalk drops and snaps into three smaller pieces. You can still write on the board with them.'
        ),
        figure: {
          svg: picHook,
          alt: q('Một viên phấn trắng nguyên vẹn bên trái và ba mẩu phấn trắng nhỏ bên phải.', 'One whole white chalk stick on the left and three small white chalk pieces on the right.')
        },
        prompt: q('Các mẩu phấn nhỏ là chất cũ hay chất mới?', 'Are the small chalk pieces the same substance or a new one?'),
        options: [
          { text: q('Thành chất mới có màu khác', 'A new substance of another colour') },
          { text: q('Chất phấn đã biến mất hẳn', 'The chalk has vanished away') },
          { text: q('Vẫn là chất phấn như ban đầu', 'Still the same chalk as before') }
        ],
        answer: 2,
        reveal: q(
          'Đúng là **vẫn là chất phấn như ban đầu**. Viên phấn chỉ đổi kích thước và hình dạng, màu trắng và khả năng viết bảng vẫn nguyên.',
          'They are **still the same chalk as before**. Only size and shape changed; the white colour and writing ability stay.'
        )
      },

      explore: {
        intro: q(
          'Ở **Bàn phân loại**, con bấm hỏi “Chất ban đầu còn không?” rồi xếp 8 tình huống, sau đó sang mục **Đoán trước: 3 đinh sắt**.',
          'On the **Sorting Bench**, ask “Is the original substance still there?” to sort 8 cases, then try **Predict: 3 iron nails**.'
        ),
        widget: 's5-new-substance/sort',
        tasks: [
          { id: 't-sort-4', auto: true, text: q('Xếp đúng ít nhất 4 tình huống, gồm cả hai nhóm chất cũ và chất mới.', 'Sort at least 4 cases right, covering both same and new substances.') },
          { id: 't-sort-all', auto: true, text: q('Hoàn thành xếp đúng cả 8 tình huống trong trò chơi.', 'Finish sorting all 8 cases correctly.') },
          { id: 't-rust-predict', auto: true, text: q('Sang mục **Đoán trước: 3 đinh sắt**, đoán đinh nào gỉ nhiều nhất rồi bấm xem.', 'Open **Predict: 3 iron nails**, predict which rusts most and check.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Chất có thể giữ nguyên hoặc biến đổi thành chất mới (gọi là biến đổi hoá học).', 'A substance can stay the same or form a new one (a chemical change).') },

          { type: 'chain', title: q('Khi nào vẫn là chất cũ?', 'When is it still the same substance?'), items: [
            { svg: picIceWater, alt: q('Cục nước đá rắn tan thành vũng nước lỏng, vẫn là nước.', 'Solid ice cube melts into liquid water; still water.'),
              text: q('Nước đá chảy thành nước lỏng: chỉ đổi thể, vẫn là nước.', 'Ice melts into liquid: only state changes, still water.') },
            { svg: picEvap, alt: q('Bát nước lỏng bay hơi thành hơi nước bay lên không khí.', 'Bowl of liquid water evaporates into water vapour in air.'),
              text: q('Nước bay hơi thành hơi nước ở thể khí, không mất hẳn.', 'Water evaporates into gas; it has not vanished.') }
          ] },

          { type: 'chain', title: q('Khi nào tạo ra chất mới?', 'When is a new substance formed?'), items: [
            { svg: picRustChain, alt: q('Đinh sắt sáng để ẩm chuyển thành đinh phủ lớp gỉ nâu đỏ giòn.', 'Shiny iron nail left damp forms crumbly reddish rust.'),
              text: q('Sắt để ẩm tạo lớp gỉ nâu đỏ giòn, khác hẳn sắt.', 'Damp iron forms crumbly reddish rust, unlike iron.') },
            { svg: picYogurtChain, alt: q('Cốc sữa tươi lỏng ủ men chuyển thành hũ sữa chua đặc sánh.', 'Cup of runny milk ferments into a jar of thick yoghurt.'),
              text: q('Sữa tươi ủ thành sữa chua đặc sánh, mùi vị đổi hẳn.', 'Milk ferments into thick yoghurt with a sour taste.') }
          ] },

          { type: 'check', question: { id: 's5ns-c1', type: 'mcq',
            prompt: q('Trường hợp nào dưới đây tạo ra chất mới?', 'Which case below forms a new substance?'),
            options: [
              { text: q('Cơm để lâu bị thiu, có mùi chua', 'Old rice spoils and smells sour'), correct: true, feedback: q('Đúng rồi. Mùi chua và độ nhớt lạ cho thấy đã sinh ra chất mới.', 'Right. The sour smell and sliminess show new substances formed.') },
              { text: q('Nước sôi bốc hơi bay lên nắp vung', 'Boiling water turns into steam'), feedback: q('Hơi nước vẫn là nước ở thể khí; gặp nắp nguội lại đọng thành giọt nước.', 'Steam is still water as a gas; on a cool lid it forms drops again.') },
              { text: q('Bơ đặt chỗ ấm chảy mềm thành lỏng', 'Butter warms up and melts soft'), feedback: q('Bơ chảy chỉ đổi từ rắn sang lỏng, cho vào tủ lạnh lại đông như cũ.', 'Melting butter only changes state; chilling makes it solid again.') }
            ],
            explain: q('Cơm thiu có mùi chua và vị hỏng khác hẳn cơm ban đầu nên đã tạo ra chất mới.', 'Spoilt rice has a new sour smell and taste, showing a new substance formed.') } },

          { type: 'check', question: { id: 's5ns-c2', type: 'mcq', kind: 'explain',
            prompt: q('Người lớn thắp một cây nến. Điều nào cho thấy có chất mới tạo ra?', 'A grown-up lights a candle. What shows that a new substance forms?'),
            options: [
              { text: q('Sáp nóng chảy lỏng quanh sợi bấc', 'Hot wax melts around the wick'), feedback: q('Sáp lỏng để nguội lại thành sáp rắn như cũ. Con tìm thứ không trở lại thành sáp.', 'Melted wax cools back into the same solid wax. Look for something that does not turn back into wax.') },
              { text: q('Sáp chảy xuống rồi cứng lại ở chân nến', 'Wax runs down and hardens at the base'), feedback: q('Chỗ sáp cứng ở chân nến vẫn là sáp. Con xem sáp đang cháy thì thành gì.', 'The hard wax at the base is still wax. What does burning wax turn into?') },
              { text: q('Nến cháy ngắn dần, sinh ra khói', 'The candle burns shorter and gives off smoke'), correct: true, feedback: q('Đúng rồi! Sáp cháy đi, tạo ra khói và khí khác hẳn sáp.', 'Right! The wax burns away, making smoke and gases quite unlike wax.') }
            ],
            explain: q('Cây nến có cả hai: sáp chảy vẫn là sáp, còn sáp cháy thì thành khói và khí.', 'A candle shows both: melted wax is still wax, but burning wax becomes smoke and gases.') } },

          { type: 'callout', kind: 'myth', text: q('**“Gỉ sắt chỉ là bụi bẩn bám bên ngoài, lau là sạch.”** Sai. Gỉ sắt là chất mới màu nâu đỏ giòn, tạo ra từ chính sắt gặp ẩm và khí.',
            '**“Rust is just dirt stuck on top.”** No. Rust is a crumbly reddish new substance formed from the iron meeting water and air.') },

          { type: 'callout', kind: 'warning', text: q('Không tự đốt giấy, đun đường, thắp nến hay chạm chất tẩy rửa. Không nếm thử để xem chất có đổi không.',
            'Never burn paper, heat sugar, light candles or touch cleaners on your own. Never taste things to see if they changed.') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 băng ngang: vẫn là chất cũ, biến đổi thành chất mới, cách phân biệt và bảo quản đồ dùng.', 'Four horizontal bands: same substance, new substance, how to tell apart and protecting items.'),
          caption: q('Bốn ý chính về sự biến đổi của chất.', 'Four key ideas on how substances change.')
        },
        keyPoints: [
          { svg: kp1, alt: q('Cục nước đá tan thành nước lỏng.', 'An ice cube melting into liquid water.'), text: q('Đổi hình, thể: vẫn là chất cũ.', 'Shape or state change: still same.') },
          { svg: kp2, alt: q('Đinh sắt sáng bóng thành đinh có gỉ nâu đỏ.', 'A shiny iron nail becoming a nail with reddish rust.'), text: q('Chất mới có màu, mùi, vị khác.', 'New substance: new colour, smell, taste.') },
          { svg: kp3, alt: q('Viên phấn vỡ thành ba mẩu, mẩu nào cũng là phấn.', 'A chalk stick in three pieces, each still chalk.'), text: q('Phân biệt: hỏi chất cũ còn không.', 'Tell apart: is old substance left?') },
          { svg: kp4, alt: q('Chiếc đinh sơn kín, giọt nước rơi bên trên.', 'A fully painted nail with water drops above.'), text: q('Lau khô, sơn giúp tránh gỉ sắt.', 'Dry and paint iron to prevent rust.') }
        ],
        links: [
          { lesson: 's5-mixtures', note: q('Ở bài Hỗn hợp và dung dịch, mỗi chất trộn vào vẫn giữ nguyên tính chất. Bài này phân biệt thêm khi nào tạo ra chất mới.', 'In Mixtures and solutions, mixed items kept their own traits. This lesson adds when a new substance forms.') }
        ]
      },

      practice: {
        questions: [
          { id: 's5ns-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Hùng nói: “Gạo xay thành bột thì không ghép lại thành hạt được, nên bột gạo là chất mới.” Hùng nhầm ở đâu?', 'Hung says: “Rice ground into flour cannot become grains again, so rice flour is a new substance.” What is the mistake?'),
            options: [
              { text: q('Bột chỉ thành chất mới khi trộn với nước', 'Flour becomes new only when mixed with water'), feedback: q('Trộn bột với nước lạnh rồi phơi khô thì lại được bột. Con nghĩ xem xay làm đổi điều gì ở hạt gạo.', 'Mix flour with cold water, dry it, and you get flour again. What does grinding change about the grains?') },
              { text: q('Hạt gạo chỉ nhỏ đi, chất gạo vẫn còn', 'The grains only got smaller, still rice'), correct: true, feedback: q('Chính xác! Không trở lại hình cũ được chưa có nghĩa là chất mới.', 'Exactly! Not going back to the old shape does not mean a new substance.') },
              { text: q('Bột trắng và mịn hơn mới là lí do đúng', 'The real reason is that flour is whiter and finer'), feedback: q('Nghiền nhỏ thì thứ gì trông cũng mịn hơn. Con hỏi thử: chất gạo còn không?', 'Anything looks finer when ground. Ask yourself: is the rice still there?') }
            ],
            explain: q('Xay chỉ làm hạt gạo nhỏ đi. Muốn biết có chất mới không, ta hỏi chất ban đầu còn không.', 'Grinding only makes the grains smaller. To spot a new substance, ask whether the first one is still there.') },

          { id: 's5ns-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Đinh sắt đã sơn kín để chỗ ẩm rất lâu gỉ. Nếu lớp sơn bị xước một vết thì sao?', 'A fully painted iron nail in a damp place takes long to rust. What if the paint gets one scratch?'),
            figure: { svg: picScratch, alt: q('Chiếc đinh sơn xanh lá có một vết xước lộ sắt xám, xung quanh có giọt nước.', 'A green painted nail with one scratch showing grey iron, water drops around it.') },
            options: [
              { text: q('Vẫn không gỉ vì phần lớn còn sơn', 'Still no rust, as most paint is left'), feedback: q('Phần còn sơn che được chính nó thôi. Con nhìn chỗ sắt lộ ra đang gặp những gì.', 'The paint only covers what is under it. What does the bare iron now touch?') },
              { text: q('Chỗ xước gỉ trước, rồi có thể lan thêm', 'The scratch rusts first, then may spread'), correct: true, feedback: q('Đúng rồi! Ở đó sắt gặp cả nước lẫn không khí nên gỉ trước.', 'Right! There the iron meets both water and air, so it rusts first.') },
              { text: q('Cả chiếc đinh gỉ cùng một lúc', 'The whole nail rusts at the same time'), feedback: q('Những chỗ còn sơn có gặp nước và không khí ngay không? Con so chúng với chỗ xước.', 'Do the painted parts meet water and air right away? Compare them with the scratch.') }
            ],
            explain: q('Sắt gỉ khi gặp cả nước và không khí. Vì vậy đồ sắt bị tróc sơn nên được sơn lại sớm.', 'Iron rusts when it meets both water and air. That is why chipped iron things should be repainted soon.') },

          { id: 's5ns-p3', type: 'mcq', kind: 'explain',
            prompt: q('Thợ xây trộn xi măng với cát và nước, vài ngày sau thành khối cứng như đá. Vì sao nói đã có chất mới?', 'A builder mixes cement, sand and water. Days later it is a block as hard as stone. Why is this a new substance?'),
            options: [
              { text: q('Nước bay hơi hết nên xi măng khô lại', 'The water dried up, leaving dry cement'), feedback: q('Nếu chỉ khô lại thì ta được bột xi măng rời như cũ. Con so bột ấy với khối cứng.', 'If it only dried, we would get loose cement powder again. Compare that with the hard block.') },
              { text: q('Cát nặng ép cho xi măng chặt cứng', 'The heavy sand squeezed the cement hard'), feedback: q('Trộn xi măng khô với cát rồi để đó thì vẫn rời ra. Con xem thêm thứ gì vào thì mới cứng.', 'Dry cement mixed with sand stays loose. What had to be added before it went hard?') },
              { text: q('Xi măng gặp nước thành chất cứng khác hẳn', 'Cement and water made a different, hard substance'), correct: true, feedback: q('Đúng rồi! Khối cứng không trở lại thành bột xi măng, ngâm nước cũng không tan.', 'Right! The hard block never turns back into cement powder, even when soaked.') }
            ],
            explain: q('Xi măng và nước biến đổi thành chất mới rất cứng, gắn các hạt cát lại với nhau.', 'Cement and water change into a new, very hard substance that holds the sand together.') },

          { id: 's5ns-p4', type: 'mcq', kind: 'connect',
            prompt: q('Ở bài Hỗn hợp, nam châm hút hết bột sắt ra khỏi cát. Để hỗn hợp này ẩm nhiều ngày thì hút được ít sắt hơn, trong cát có bột nâu đỏ. Vì sao?', 'In Mixtures, a magnet pulls all the iron powder out of sand. Left damp for days, less iron comes out and there is reddish-brown powder. Why?'),
            options: [
              { text: q('Một phần sắt đã thành gỉ, là chất mới', 'Some iron became rust, a new substance'), correct: true, feedback: q('Đúng rồi! Gỉ khác sắt: màu nâu đỏ, và nam châm hầu như không hút.', 'Right! Rust is unlike iron: it is reddish-brown and a magnet hardly pulls it.') },
              { text: q('Một phần sắt đã tan vào nước như muối', 'Some iron dissolved in water like salt'), feedback: q('Sắt có tan được trong nước như muối không? Con nghĩ xem bột nâu đỏ từ đâu ra.', 'Does iron dissolve in water the way salt does? Where did the reddish powder come from?') },
              { text: q('Cát ẩm đã nhuộm sắt thành màu nâu', 'Damp sand dyed the iron brown'), feedback: q('Nếu chỉ bị nhuộm màu thì vẫn là sắt, nam châm vẫn hút như cũ.', 'If it were only dyed, it would still be iron and the magnet would pull it as before.') }
            ],
            explain: q('Trộn sắt với cát thì sắt vẫn là sắt. Khi gặp nước và không khí, sắt dần thành gỉ.', 'Mixing iron with sand leaves it as iron. When it meets water and air, iron slowly becomes rust.') }
        ]
      },

      apply: {
        intro: q(
          'Biết cách phân biệt chất cũ và chất mới giúp con giữ xe đạp bền và giữ hoa quả cắt sẵn lâu thâm.',
          'Knowing how substances change helps you care for a bicycle and keep cut fruit fresh longer.'
        ),
        questions: [
          { id: 's5ns-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Đi học về gặp mưa ướt xe đạp, việc nào giúp giữ xích và khung sắt lâu bị gỉ nhất?', 'After riding home in the rain, what best keeps a bicycle chain and iron frame from rusting?'),
            options: [
              { text: q('Lau khô nước mưa rồi dựng chỗ ráo', 'Wipe rain dry and park in a dry spot'), correct: true, feedback: q('Chính xác. Loại bỏ nước ẩm trên bề mặt sắt giúp hạn chế tạo gỉ sắt.', 'Exactly. Removing rainwater from iron surfaces slows rust formation.') },
              { text: q('Cứ để nguyên nước mưa cho tự bốc hơi', 'Leave rain on the frame to air dry'), feedback: q('Nước mưa đọng lâu trên sắt gặp không khí sẽ làm khung và xích nhanh gỉ.', 'Rainwater sitting on iron in open air speeds up rust on frame and chain.') },
              { text: q('Trùm bạt kín ngay khi xe còn ướt', 'Cover it tightly while still wet'), feedback: q('Trùm kín khi xe còn ướt càng giữ hơi ẩm quanh phần sắt lâu hơn.', 'Covering a wet bike traps moisture around the iron even longer.') }
            ],
            explain: q('Lau khô nước mưa và dựng xe nơi khô ráo giúp giảm tiếp xúc giữa sắt với nước ẩm.', 'Wiping off rain and storing dry cuts contact between iron and moisture.') },

          { id: 's5ns-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Mặt cắt của táo gặp không khí thì thâm nâu dần. Muốn táo cắt sẵn lâu thâm nhất, nên làm gì?', 'A cut apple slowly turns brown where it meets air. What keeps cut apple from browning longest?'),
            figure: { svg: picApple, alt: q('Miếng táo vừa cắt màu vàng sáng và miếng táo để lâu màu nâu.', 'A freshly cut pale apple slice and an older brown slice.') },
            options: [
              { text: q('Bày trên đĩa mở cho ráo mặt', 'Leave it on an open plate to dry'), feedback: q('Bày mở thì mặt cắt gặp thêm hay bớt không khí? Con nghĩ tiếp nhé.', 'On an open plate, does the cut side meet more air or less?') },
              { text: q('Bọc kín sát miếng táo rồi để tủ lạnh', 'Wrap it tightly and put it in the fridge'), correct: true, feedback: q('Đúng rồi! Ít không khí và lạnh thì táo thâm chậm hơn.', 'Right! With less air and more cold, the apple browns more slowly.') },
              { text: q('Cắt nhỏ hơn nữa cho mau khô', 'Cut it smaller so it dries faster'), feedback: q('Cắt nhỏ thì có thêm mặt cắt hay bớt đi? Con thử đếm các mặt cắt.', 'Does cutting smaller give more cut sides or fewer? Try counting them.') }
            ],
            explain: q('Vết thâm là chất mới tạo ra khi mặt cắt gặp không khí. Che kín và để lạnh làm việc này chậm lại.', 'The brown is a new substance made where the cut side meets air. Covering and chilling slow this down.') }
        ],
        mission: q(
          'Cùng bố mẹ quan sát hai việc an toàn ở nhà (không dùng lửa, không chạm hoá chất tẩy rửa, không nếm): (1) đặt một viên đá nhỏ vào bát xem đá tan thành nước lỏng; (2) xem hàng rào sắt hoặc chiếc xe đạp đã sơn hay lau khô thế nào để tránh gỉ.',
          'With a parent, observe two safe things at home (no fire, no cleaners, no tasting): (1) watch an ice cube melt in a bowl; (2) check how a painted gate or dried bicycle avoids rust.'
        )
      },

      review: {
        cards: [
          { id: 's5ns-r1', front: q('Khi chất chỉ đổi hình dạng, kích thước hay thể thì có tạo chất mới không?', 'When a substance only changes shape, size or state, is a new substance formed?'),
            back: q('Không. Đó vẫn là chất cũ, ví dụ nước đá chảy, nước bay hơi hay giấy xé nhỏ.', 'No. It is still the same substance, like melting ice, evaporating water or torn paper.') },
          { id: 's5ns-r2', front: q('Nêu hai dấu hiệu thường gặp khi chất biến đổi thành chất mới.', 'Name two common signs that a new substance has formed.'),
            back: q('Xuất hiện màu mới, mùi mới, vị mới hoặc độ cứng khác hẳn (như sắt gỉ nâu giòn, sữa chua có vị chua).', 'New colour, smell, taste or texture appears (such as crumbly brown rust or sour yoghurt).') },
          { id: 's5ns-r3', front: q('Vì sao nói “không quay lại được thì luôn là chất mới” là chưa đúng?', 'Why is “if it cannot go back, it must be a new substance” wrong?'),
            back: q('Ví dụ tờ giấy xé vụn không ghép liền lại được, nhưng mảnh vụn vẫn là giấy, không phải chất mới.', 'Torn paper cannot join back seamlessly, yet every scrap is still paper, not a new substance.') },
          { id: 's5ns-r4', front: q('Pha màu xanh dương và vàng ra màu xanh lá có phải tạo chất mới không?', 'Does mixing blue and yellow paint into green form a new substance?'),
            back: q('Không. Chỉ một mình dấu hiệu đổi màu chưa đủ; pha màu nước chỉ là trộn lẫn hai màu.', 'No. Colour change alone is not enough; blending paints is just mixing.') },
          { id: 's5ns-r5', front: q('Làm thế nào để giữ hàng rào sắt hoặc xe đạp lâu bị gỉ?', 'How can you keep an iron fence or bicycle from rusting quickly?'),
            back: q('Lau khô sau khi dính mưa, cất nơi khô ráo, hoặc phủ lớp sơn hay dầu mỏng ngăn nước và khí.', 'Wipe dry after rain, store in a dry place, or coat with paint or thin oil.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

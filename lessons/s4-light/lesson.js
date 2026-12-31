/* CHỜ ĐỐI CHIẾU SGK
 * s4-light — Ánh sáng đi thế nào mà ta nhìn thấy vật? (Khoa học lớp 4)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 4 (TT 32/2018/TT-BGDĐT).
 * Lời khuyên giữ mắt là lời khuyên phổ biến, chưa đối chiếu với văn bản gốc nào.
 * Lời văn, hình SVG, widget và câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) { return { vi: vi, en: en }; }
  function ytSearch(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function svgWrap(h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + h + '" width="400" height="' + h + '">' +
      '<rect x="0" y="0" width="400" height="' + h + '" rx="12" fill="#f8fafc"/>' +
      body + '</svg>';
  }

  function biSvg(x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 20;
    var esz = o.enSize || Math.max(16, sz - 4);
    var dy = o.dy || 22;
    var anc = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var efill = o.enFill || '#475569';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + (o.weight || 700) + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + esz + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }

  /* ---- SVG figures ---- */

  // Hook: pitch-dark closed bedroom with book on desk (no light source inside)
  var svgHook = svgWrap(202,
    '<rect x="28" y="16" width="344" height="128" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>' +
    '<rect x="130" y="96" width="140" height="10" rx="3" fill="#475569"/>' +
    '<rect x="172" y="80" width="56" height="16" rx="3" fill="#334155" stroke="#64748b" stroke-width="1.5"/>' +
    biSvg(200, 168, 'Phòng đóng kín, không có ánh sáng', 'Closed room with zero light', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Chain 1: Light sources (Sun, lit lamp) vs illuminated objects (book, Moon)
  var svgChain1 = svgWrap(210,
    '<rect x="16" y="16" width="176" height="118" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>' +
    '<circle cx="104" cy="54" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>' +
    '<line x1="104" y1="24" x2="104" y2="32" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    '<line x1="104" y1="76" x2="104" y2="84" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    '<line x1="74" y1="54" x2="82" y2="54" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    '<line x1="126" y1="54" x2="134" y2="54" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    biSvg(104, 108, 'Tự phát sáng', 'Light source', { size: 20, enSize: 15, dy: 19, fill: '#a16207' }) +
    '<rect x="208" y="16" width="176" height="118" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="268" y="38" width="56" height="36" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<line x1="296" y1="38" x2="296" y2="74" stroke="#0369a1" stroke-width="2"/>' +
    biSvg(296, 108, 'Được chiếu sáng', 'Lit object', { size: 20, enSize: 15, dy: 19, fill: '#0369a1' }) +
    biSvg(200, 170, 'Mặt Trời phát sáng; sách được chiếu', 'Sun makes light; book is lit', { size: 20, enSize: 16, dy: 22, fill: '#0f172a' })
  );

  // Chain 2: Straight rays blocked by opaque cardboard casting shadow
  var svgChain2 = svgWrap(208,
    '<rect x="28" y="48" width="32" height="22" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>' +
    '<polygon points="60,46 70,42 70,76 60,72" fill="#facc15" stroke="#0f172a" stroke-width="1.8"/>' +
    '<line x1="70" y1="59" x2="296" y2="26" stroke="#f59e0b" stroke-width="3"/>' +
    '<line x1="70" y1="59" x2="296" y2="92" stroke="#f59e0b" stroke-width="3"/>' +
    '<polygon points="136,49.4 125,45 127,57" fill="#d97706"/>' +
    '<polygon points="136,68.6 127,61 125,73" fill="#d97706"/>' +
    '<rect x="180" y="43" width="14" height="32" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
    '<rect x="296" y="22" width="18" height="96" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
    '<rect x="294" y="26" width="10" height="66" rx="2" fill="#0f172a" opacity="0.8"/>' +
    biSvg(187, 114, 'Vật cản', 'Opaque', { size: 20, enSize: 15, dy: 19, fill: '#92400e' }) +
    biSvg(200, 170, 'Ánh sáng đi thẳng tạo bóng', 'Straight rays cast shadows', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' })
  );

  // Chain 3: Light from lamp -> apple -> eye (how we see)
  var svgChain3 = svgWrap(208,
    // Lamp top-left
    '<circle cx="72" cy="46" r="18" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    // Apple bottom-center
    '<circle cx="200" cy="108" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
    '<path d="M200,90 Q206,80 212,84" fill="none" stroke="#15803d" stroke-width="3"/>' +
    // Eye top-right
    '<path d="M300,50 Q328,28 356,50 Q328,72 300,50 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>' +
    '<circle cx="328" cy="50" r="8" fill="#0284c7"/><circle cx="328" cy="50" r="3.5" fill="#0f172a"/>' +
    // Ray 1: lamp -> apple
    '<line x1="88" y1="56" x2="182" y2="100" stroke="#f59e0b" stroke-width="3"/>' +
    '<polygon points="145,83 133,82 138,72" fill="#d97706"/>' +
    // Ray 2: apple -> eye
    '<line x1="216" y1="98" x2="298" y2="54" stroke="#f59e0b" stroke-width="3"/>' +
    '<polygon points="264,72 252,72 257,82" fill="#d97706"/>' +
    biSvg(200, 168, 'Ánh sáng từ vật đi tới mắt', 'Light from object enters eye', { size: 20, enSize: 16, dy: 22, fill: '#15803d' })
  );

  // Check 2 SVG: the same lamp, apple and eye three times; only the arrows differ
  function rayBox(x, pairs, vi, en) {
    var P = { lamp: [x + 24, 40], apple: [x + 58, 96], eye: [x + 94, 46] };
    var out = '<rect x="' + x + '" y="14" width="118" height="148" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>' +
      '<circle cx="' + P.lamp[0] + '" cy="' + P.lamp[1] + '" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>' +
      '<circle cx="' + P.apple[0] + '" cy="' + P.apple[1] + '" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>' +
      '<ellipse cx="' + P.eye[0] + '" cy="' + P.eye[1] + '" rx="14" ry="8" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="' + P.eye[0] + '" cy="' + P.eye[1] + '" r="4" fill="#0f172a"/>';
    pairs.forEach(function (pr) {
      var a = P[pr[0]], b = P[pr[1]], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.sqrt(dx * dx + dy * dy);
      var ux = dx / n, uy = dy / n, g = 16;
      var tx = b[0] - ux * g, ty = b[1] - uy * g;
      function f(v) { return v.toFixed(1); }
      out += '<line x1="' + f(a[0] + ux * g) + '" y1="' + f(a[1] + uy * g) + '" x2="' + f(tx - ux * 5) + '" y2="' + f(ty - uy * 5) + '" stroke="#334155" stroke-width="2.4"/>' +
        '<polygon data-ray="' + pr.join('-') + '" points="' + f(tx) + ',' + f(ty) + ' ' + f(tx - ux * 9 - uy * 5) + ',' + f(ty - uy * 9 + ux * 5) + ' ' + f(tx - ux * 9 + uy * 5) + ',' + f(ty - uy * 9 - ux * 5) + '" fill="#334155"/>';
    });
    return out + biSvg(x + 59, 132, vi, en, { size: 20, enSize: 15, dy: 20, fill: '#0f172a' });
  }
  var svgRayQuiz = svgWrap(214,
    rayBox(12, [['lamp', 'apple'], ['eye', 'apple']], 'Hình A', 'Pic A') +
    rayBox(141, [['lamp', 'apple'], ['apple', 'eye']], 'Hình B', 'Pic B') +
    rayBox(270, [['lamp', 'eye'], ['eye', 'apple']], 'Hình C', 'Pic C') +
    biSvg(200, 186, 'Mũi tên chỉ đường ánh sáng', 'Arrows show light path', { size: 20, enSize: 15, dy: 20, fill: '#334155' })
  );

  // Practice: three cards with one hole each, holes in a straight line between a lamp and an eye
  function holeCard(x) {
    return '<rect x="' + x + '" y="24" width="12" height="42" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>' +
      '<rect x="' + x + '" y="80" width="12" height="42" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>';
  }
  var svgThreeCards = svgWrap(192,
    '<line x1="62" y1="73" x2="326" y2="73" stroke="#f59e0b" stroke-width="3"/>' +
    '<circle cx="46" cy="73" r="15" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    holeCard(118) + holeCard(194) + holeCard(270) +
    '<path d="M328,73 Q350,54 372,73 Q350,92 328,73 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>' +
    '<circle cx="350" cy="73" r="7" fill="#0284c7"/><circle cx="350" cy="73" r="3" fill="#0f172a"/>' +
    biSvg(200, 152, 'Ba tấm bìa có lỗ thẳng hàng', 'Three cards, holes in line', { size: 20, enSize: 16, dy: 22, fill: '#334155' })
  );

  // Safe reading figure for why step (clean desk + well-lit book, NO unsafe act!)
  var svgSafeEye = svgWrap(198,
    '<rect x="38" y="96" width="324" height="14" rx="5" fill="#d97706"/>' +
    '<rect x="144" y="78" width="112" height="18" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>' +
    '<line x1="200" y1="78" x2="200" y2="96" stroke="#0284c7" stroke-width="1.8"/>' +
    '<rect x="66" y="42" width="10" height="54" rx="3" fill="#475569"/>' +
    '<polygon points="62,42 98,26 112,48 76,56" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>' +
    '<line x1="104" y1="48" x2="174" y2="76" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    biSvg(200, 152, 'Học nơi đủ sáng, bảo vệ mắt', 'Study in good light, protect eyes', { size: 20, enSize: 16, dy: 22, fill: '#15803d' })
  );

  // Summary figure: 4 boxes (2x2 grid)
  var svgSummary = svgWrap(238,
    '<g class="obj-box">' +
      '<rect x="12" y="12" width="182" height="100" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2"/>' +
      biSvg(103, 44, 'Nguồn sáng', 'Light source', { size: 20, enSize: 16, dy: 20, fill: '#a16207' }) +
      biSvg(103, 88, 'Tự phát sáng', 'Makes light', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="12" width="182" height="100" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      biSvg(297, 44, 'Đi thẳng', 'Straight path', { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }) +
      biSvg(297, 88, 'Cản tạo bóng', 'Casts shadow', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="12" y="124" width="182" height="100" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      biSvg(103, 156, 'Thấy vật', 'Seeing', { size: 20, enSize: 16, dy: 20, fill: '#15803d' }) +
      biSvg(103, 200, 'Sáng tới mắt', 'Light to eye', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>' +
    '<g class="obj-box">' +
      '<rect x="206" y="124" width="182" height="100" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
      biSvg(297, 156, 'Bảo vệ mắt', 'Eye safety', { size: 20, enSize: 16, dy: 20, fill: '#b91c1c' }) +
      biSvg(297, 200, 'Học nơi đủ sáng', 'Study in good light', { size: 20, enSize: 15, dy: 18, fill: '#0f172a' }) +
    '</g>'
  );

  KL.registerLesson({
    id: 's4-light',
    version: 1,
    minutes: 25,
    summary: bi(
      'Ánh sáng truyền theo đường thẳng, bị vật cản tạo bóng; ta thấy vật khi ánh sáng từ vật đó đi tới mắt. Luôn bảo vệ mắt khỏi ánh sáng quá mạnh.',
      'Light travels in straight lines and opaque objects cast shadows; we see objects when light from them enters our eyes. Always protect your eyes from harsh light.'
    ),
    terms: [
      { vi: 'vật tự phát sáng', en: 'light source', note: bi('vật tự tạo ra ánh sáng như Mặt Trời, bóng đèn đang bật, ngọn nến đang cháy', 'an object that makes its own light, such as the Sun, a lit lamp, or a candle') },
      { vi: 'vật cản sáng', en: 'opaque object', note: bi('vật không cho ánh sáng đi qua như gỗ, bìa cứng nên tạo bóng tối phía sau', 'a material like wood or cardboard that blocks light and casts a shadow') },
      { vi: 'vật trong suốt', en: 'transparent object', note: bi('vật cho ánh sáng truyền thẳng qua như kính trong, nước trong', 'a material like clear glass or clean water that lets light pass straight through') }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: bi('Ánh sáng, vật phát sáng và bóng tối Khoa học lớp 4', 'Light sources, straight rays and shadows Grade 4'),
        url: ytSearch('anh sang vat phat sang bong toi khoa hoc lop 4')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: bi('Ánh sáng đi thẳng và vì sao ta nhìn thấy vật (tiếng Anh)', 'How light travels and how we see things for kids'),
        url: ytSearch('how light travels shadows transparent opaque kids science')
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Buổi tối tắt hết đèn, đóng kín cửa sổ không có tia sáng nào lọt vào phòng.',
          'At night all lights are off and the windows are sealed so no light enters the room.'
        ),
        figure: {
          svg: svgHook,
          alt: bi('Căn phòng tối đen đóng kín có một quyển truyện đặt trên bàn, không có đèn sáng', 'A completely dark closed room with a book on a desk and no light')
        },
        prompt: bi(
          'Mở mắt nhìn về phía quyển truyện trên bàn, con có nhìn thấy quyển truyện không?',
          'If you open your eyes towards the book on the desk, can you see it?'
        ),
        options: [
          { text: bi('Không thấy quyển truyện', 'Cannot see the book') },
          { text: bi('Đợi lâu rồi sẽ thấy rõ', 'Will see it after waiting') },
          { text: bi('Thấy vì mắt phát ra tia', 'Yes, eyes shine rays out') }
        ],
        answer: 0,
        reveal: bi(
          'Không thấy! Khi hoàn toàn không có ánh sáng chiếu vào quyển truyện để truyền tới mắt, dù chờ bao lâu ta cũng không nhìn thấy vật.',
          'No! With zero light hitting the book to reach your eyes, you cannot see it no matter how long you wait.'
        )
      },

      explore: {
        intro: bi(
          'Con dời đèn pin xa hay gần vật, thử đổi ba chất liệu và xếp ba vị trí đèn theo thứ tự từ bóng nhỏ tới bóng to.',
          'Move the torch closer or farther, test three materials, and sort the three lamp positions from smallest to biggest shadow.'
        ),
        widget: 's4-light/shadow',
        tasks: [
          {
            id: 'test-materials',
            auto: true,
            text: bi('Thử đủ cả ba vật: bìa cứng, giấy bóng mờ và kính trong.', 'Test all three materials: cardboard, tracing paper, and clear glass.')
          },
          {
            id: 'order-shadows',
            auto: true,
            text: bi('Xếp đúng ba vị trí đèn theo thứ tự từ bóng nhỏ nhất tới bóng to nhất.', 'Sort the three lamp positions from smallest shadow to biggest shadow.')
          },
          {
            id: 'predict-wall',
            auto: true,
            text: bi('Sang mục Đoán trước: đèn đứng yên, đoán bóng đổi thế nào khi đẩy tấm bìa về phía tường rồi bấm thử.', 'Open Predict: the torch stays still. Guess what happens to the shadow when the card moves towards the wall, then test.')
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: bi('Ánh sáng giúp ta nhìn thấy vật như thế nào?', 'How does light let us see things?'),
            items: [
              {
                svg: svgChain1,
                alt: bi('Mặt Trời là vật tự phát sáng; quyển sách là vật được chiếu sáng', 'The Sun is a light source; a book is an illuminated object'),
                text: bi('Có vật tự phát sáng (Mặt Trời, đèn) và vật được chiếu sáng.', 'Some objects make light (Sun, lamps) and others are lit up.')
              },
              {
                svg: svgChain2,
                alt: bi('Ánh sáng từ đèn pin đi theo đường thẳng, gặp tấm bìa cứng bị chặn lại tạo bóng trên tường', 'Straight rays from a torch blocked by cardboard cast a shadow on a wall'),
                text: bi('Ánh sáng đi thẳng; gặp gỗ, bìa bị chặn và tạo bóng tối.', 'Light travels straight; wood and cardboard block it to cast shadows.')
              },
              {
                svg: svgChain3,
                alt: bi('Ánh sáng từ đèn chiếu vào quả táo rồi truyền từ quả táo tới mắt người', 'Light goes from lamp to apple and then from the apple into the eye'),
                text: bi('Ta thấy vật khi có ánh sáng từ vật đó truyền tới mắt.', 'We see an object when light from that object reaches our eyes.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c-light-source',
              type: 'mcq',
              prompt: bi('Trong các vật sau đây, vật nào là vật tự phát sáng?', 'Which of the following is a light source that makes its own light?'),
              options: [
                {
                  text: bi('Quyển vở màu trắng', 'A white notebook'),
                  correct: false,
                  feedback: bi('Trong phòng tối đen hoàn toàn, quyển vở trắng có tự tỏa sáng được không?', 'In a pitch-dark room, can a white notebook glow on its own?')
                },
                {
                  text: bi('Ngọn nến đang cháy', 'A burning candle'),
                  correct: true,
                  feedback: bi('Đúng rồi! Ngọn nến đang cháy tự tỏa ra ánh sáng nên là vật tự phát sáng.', 'Correct! A burning candle makes its own light, so it is a light source.')
                },
                {
                  text: bi('Chiếc gương soi mặt', 'A flat hand mirror'),
                  correct: false,
                  feedback: bi('Nếu tắt hết đèn trong phòng kín, chiếc gương có còn sáng không?', 'If every light in a closed room is off, does the mirror still shine?')
                }
              ],
              explain: bi('Ngọn nến đang cháy tự phát ra ánh sáng; quyển vở và gương chỉ được chiếu sáng.', 'A burning candle makes its own light; a notebook and mirror only get lit up.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c-ray-to-eye',
              type: 'mcq',
              prompt: bi('Hình nào vẽ đúng chiều ánh sáng đi giúp mắt nhìn thấy quả táo?', 'Which picture shows the right light path that lets the eye see the apple?'),
              figure: {
                svg: svgRayQuiz,
                alt: bi('Ba hình A, B, C đều có đèn, quả táo và mắt; chỉ khác chiều mũi tên', 'Pictures A, B and C each show a lamp, an apple and an eye; only the arrows differ')
              },
              options: [
                {
                  text: bi('Hình A: đèn tới táo, mắt tới táo', 'Pic A: lamp to apple, eye to apple'),
                  correct: false,
                  feedback: bi('Trong Hình A có mũi tên đi ra từ mắt. Con nhớ lại căn phòng tối đen: mắt có tự chiếu sáng được không?', 'In Pic A an arrow leaves the eye. Think of the pitch-dark room: can eyes shine light?')
                },
                {
                  text: bi('Hình C: đèn tới mắt, mắt tới táo', 'Pic C: lamp to eye, eye to apple'),
                  correct: false,
                  feedback: bi('Trong Hình C, quả táo có được đèn chiếu vào không? Con xem mũi tên từ đèn đi tới đâu.', 'In Pic C, does the lamp light up the apple? See where the arrow from the lamp goes.')
                },
                {
                  text: bi('Hình B: đèn tới táo, táo tới mắt', 'Pic B: lamp to apple, apple to eye'),
                  correct: true,
                  feedback: bi('Chính xác! Ánh sáng từ đèn chiếu vào quả táo rồi truyền từ quả táo tới mắt giúp ta thấy quả táo.', 'Spot on! Light shines from the lamp onto the apple and travels from the apple into the eye.')
                }
              ],
              explain: bi('Ta nhìn thấy quả táo nhờ ánh sáng từ nguồn sáng chiếu vào quả táo rồi truyền tới mắt.', 'We see the apple because light from a source hits the apple and then travels into our eyes.')
            }
          },
          {
            type: 'figure',
            svg: svgSafeEye,
            alt: bi('Bàn học có đèn bàn chiếu sáng rõ trang sách giúp bảo vệ mắt', 'Study desk with a lamp lighting an open book clearly to protect eyesight'),
            caption: bi(
              'Học bài nơi đủ ánh sáng; không nhìn thẳng vào Mặt Trời hay chiếu bút la-de vào mắt.',
              'Study in good light; never look straight at the Sun or shine laser pointers into eyes.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            title: bi('Bảo vệ đôi mắt trước ánh sáng quá mạnh', 'Protect your eyes from harsh light'),
            text: bi(
              'Không nhìn thẳng Mặt Trời (kể cả qua kính râm), không chiếu đèn mạnh hay bút la-de vào mắt, luôn đọc sách nơi đủ sáng.',
              'Never look straight at the Sun (even in sunglasses), never shine bright torches or lasers at eyes, and read in good light.'
            )
          }
        ]
      },

      summary: {
        keyPoints: [
          { svg: svgChain1, alt: bi('Vật tự phát sáng và được chiếu sáng', 'Light sources and lit objects'), text: bi('Có vật tự sáng, có vật được chiếu.', 'Some things make light, others are lit.') },
          { svg: svgChain2, alt: bi('Ánh sáng đi thẳng tạo bóng', 'Straight light casts shadows'), text: bi('Chắn ánh sáng lại thì có bóng.', 'Blocking light makes a shadow.') },
          { svg: svgChain3, alt: bi('Ánh sáng từ vật đi tới mắt', 'Light from object reaches eye'), text: bi('Ta thấy vật khi ánh sáng tới mắt.', 'We see when light enters our eyes.') },
          { svg: svgSafeEye, alt: bi('Học nơi đủ sáng bảo vệ mắt', 'Good light protects eyes'), text: bi('Không nhìn thẳng vào Mặt Trời.', 'Never look straight at the Sun.') }
        ],
        figure: {
          svg: svgSummary,
          alt: bi('Bốn thẻ tóm tắt: Nguồn sáng tự phát; Ánh sáng đi thẳng cản tạo bóng; Thấy vật nhờ sáng tới mắt; Bảo vệ mắt', 'Four summary cards for light sources, straight paths, seeing, and eye safety')
        },
        links: [
          {
            lesson: 's3-sun-shadow',
            note: bi('Ôn lại cách bóng nắng ngoài trời thay đổi hướng và độ dài theo buổi trong ngày.', 'Review how outdoor sun shadows shift direction and length through the day.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-find-error',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi('Hà nhìn bầu trời đêm thấy Mặt Trăng sáng tỏ nên nói: "Mặt Trăng tự phát sáng." Hà nhầm ở đâu?', 'Ha sees the bright Moon at night and says: "The Moon makes its own light." What is Ha’s mistake?'),
            options: [
              {
                text: bi('Mặt Trăng chỉ sáng lên nhờ Mặt Trời chiếu', 'The Moon only shines from sunlight'),
                correct: true,
                feedback: bi('Đúng rồi! Mặt Trăng không tự phát sáng mà được Mặt Trời chiếu sáng rồi hắt ánh sáng xuống Trái Đất.', 'Correct! The Moon does not make light; sunlight illuminates it and reflects to Earth.')
              },
              {
                text: bi('Mặt Trăng chỉ phát sáng mạnh vào ban ngày', 'The Moon only makes light by day'),
                correct: false,
                feedback: bi('Dù ban ngày hay ban đêm, Mặt Trăng là khối đá không tự phát ra ánh sáng. Nguồn sáng chiếu vào nó là gì?', 'Day or night, the Moon is rock and never makes its own light. Which body lights it up?')
              },
              {
                text: bi('Mặt Trăng sáng nhờ ánh đèn từ các thành phố', 'The Moon glows from city street lights'),
                correct: false,
                feedback: bi('Đèn thành phố quá nhỏ so với khoảng cách tới Mặt Trăng. Ngoài vũ trụ có ngôi sao nào chiếu sáng rất mạnh?', 'City lights are tiny compared to the distance to the Moon. Which huge star lights up space?')
              }
            ],
            explain: bi('Mặt Trăng là vật được chiếu sáng bởi Mặt Trời, không phải vật tự phát sáng.', 'The Moon is illuminated by the Sun, not a self-luminous light source.')
          },
          {
            id: 'p-three-cards',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi('Ba tấm bìa có lỗ thẳng hàng nên con nhìn thấy ngọn đèn nhỏ. Đẩy tấm giữa sang bên thì sao?', 'Three cards have holes in line, so you can see a small lamp. What if you push the middle card sideways?'),
            figure: {
              svg: svgThreeCards,
              alt: bi('Ngọn đèn, ba tấm bìa có lỗ thẳng hàng và mắt nhìn qua các lỗ', 'A lamp, three cards with holes in line, and an eye looking through the holes')
            },
            options: [
              {
                text: bi('Vẫn thấy, vì ánh sáng lượn qua lỗ', 'Still see it, as light bends to the hole'),
                correct: false,
                feedback: bi('Trong trò chơi, các tia sáng từ đèn pin tới tường là đường thẳng hay đường cong?', 'In the game, were the rays from the torch to the wall straight or curved?')
              },
              {
                text: bi('Không thấy nữa, vì ánh sáng bị chặn lại', 'Cannot see it, as the light is blocked'),
                correct: true,
                feedback: bi('Đúng rồi! Ánh sáng đi thẳng, gặp phần bìa không có lỗ thì bị chặn nên không tới được mắt.', 'Correct! Light goes straight, hits the card where there is no hole, and never reaches your eye.')
              },
              {
                text: bi('Vẫn thấy, vì hai tấm kia còn thẳng hàng', 'Still see it, as two cards are in line'),
                correct: false,
                feedback: bi('Con lần theo tia sáng: qua lỗ thứ nhất rồi, nó gặp gì ở tấm bìa giữa?', 'Follow the ray: after the first hole, what does it meet at the middle card?')
              }
            ],
            explain: bi('Ánh sáng truyền theo đường thẳng, nên các lỗ phải thẳng hàng thì ánh sáng mới tới được mắt.', 'Light travels in straight lines, so the holes must be in line for light to reach your eye.')
          },
          {
            id: 'p-material-block',
            type: 'mcq',
            kind: 'connect',
            prompt: bi('Để làm rèm che nắng kín hoàn toàn cho cửa sổ phòng học buổi trưa, nên chọn loại vật liệu nào?', 'To make a curtain that blocks midday sunlight completely for a classroom window, which material fits best?'),
            options: [
              {
                text: bi('Tấm nhựa trong suốt', 'A sheet of clear plastic'),
                correct: false,
                feedback: bi('Nhựa trong suốt cho ánh sáng truyền thẳng qua nên không cản được nắng chói.', 'Clear plastic lets light pass straight through, so it will not block bright sun.')
              },
              {
                text: bi('Giấy bóng mờ mỏng', 'Thin tracing paper'),
                correct: false,
                feedback: bi('Giấy bóng mờ vẫn cho một phần ánh sáng đi qua nên phòng chưa che nắng kín hoàn toàn.', 'Tracing paper still lets some light through, so it cannot block sunlight completely.')
              },
              {
                text: bi('Vải dày cản sáng', 'Thick opaque fabric'),
                correct: true,
                feedback: bi('Đúng rồi! Vải dày là vật cản sáng, chặn hết tia nắng nên trong phòng không bị chói.', 'Correct! Thick fabric is opaque, so it stops the sunlight and there is no glare in the room.')
              }
            ],
            explain: bi('Muốn che nắng kín hoàn toàn phải dùng vật cản sáng như vải dày, gỗ hoặc bìa dày.', 'Blocking sunlight completely requires an opaque material such as thick fabric or wood.')
          },
          {
            id: 'p-wall-spot',
            type: 'mcq',
            kind: 'explain',
            prompt: bi('Trong phòng tối, con chiếu đèn pin lên tường và thấy một vệt sáng. Vì sao con thấy chỗ tường đó?', 'In a dark room you shine a torch at a wall and see a bright patch. Why can you see that part of the wall?'),
            options: [
              {
                text: bi('Ánh sáng từ chỗ đó hắt tới mắt con', 'Light bounces from there to your eyes'),
                correct: true,
                feedback: bi('Đúng rồi! Ánh sáng đi từ đèn tới tường, rồi từ tường tới mắt con.', 'Correct! Light goes from the torch to the wall, then from the wall to your eyes.')
              },
              {
                text: bi('Bức tường ở chỗ đó tự phát sáng', 'That part of the wall makes its own light'),
                correct: false,
                feedback: bi('Nếu tắt đèn pin đi, chỗ tường ấy có còn sáng không?', 'If you switch the torch off, does that patch still shine?')
              },
              {
                text: bi('Mắt con chiếu sáng vào chỗ đó', 'Your eyes shine light onto that patch'),
                correct: false,
                feedback: bi('Lúc chưa bật đèn pin, con cũng nhìn về phía tường. Khi ấy con có thấy gì không?', 'Before the torch was on, you were looking at the wall too. Could you see anything then?')
              }
            ],
            explain: bi('Bức tường là vật được chiếu sáng. Ta thấy nó khi ánh sáng từ tường đi tới mắt.', 'The wall is a lit object. We see it when light from the wall reaches our eyes.')
          }
        ]
      },

      apply: {
        intro: bi(
          'Giờ con áp dụng kiến thức ánh sáng và an toàn mắt vào việc học buổi tối và hoạt động ngoài trời.',
          'Now apply what you know about light and eye safety to evening study and outdoor play.'
        ),
        questions: [
          {
            id: 'a-study-lamp',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Con viết bài bằng tay phải vào buổi tối. Đặt đèn bàn ở đâu để bóng tay không che chữ?', 'You write with your right hand in the evening. Where should the lamp go so your hand’s shadow does not cover the words?'),
            options: [
              {
                text: bi('Phía sau lưng, chiếu qua vai', 'Behind you, shining over a shoulder'),
                correct: false,
                feedback: bi('Từ sau lưng, ánh sáng phải đi qua đâu mới tới trang vở? Người con có chắn mất không?', 'From behind, what must the light pass to reach the page? Is your body in the way?')
              },
              {
                text: bi('Phía trước, bên tay trái', 'In front, on the left-hand side'),
                correct: true,
                feedback: bi('Đúng rồi! Ánh sáng đi thẳng từ bên trái tới trang vở, bóng tay phải đổ ra ngoài chỗ đang viết.', 'Correct! Light comes straight from the left, so your right hand’s shadow falls away from the words.')
              },
              {
                text: bi('Bên phải, sát tay đang viết', 'On the right, next to the writing hand'),
                correct: false,
                feedback: bi('Tay phải nằm giữa đèn và trang vở. Bóng của tay sẽ đổ vào đâu?', 'Your right hand is between the lamp and the page. Where will its shadow fall?')
              }
            ],
            explain: bi('Ánh sáng đi thẳng nên đặt đèn phía trước, bên trái thì tay phải không chắn sáng. Bạn viết tay trái đặt ngược lại.', 'Light goes straight, so a lamp in front on the left is not blocked by the right hand. Left-handers do the opposite.')
          },
          {
            id: 'a-sunglasses',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi('Vì sao đeo kính râm rồi vẫn không được nhìn thẳng vào Mặt Trời?', 'Why must you never look straight at the Sun, even in sunglasses?'),
            options: [
              {
                text: bi('Vì kính râm chặn hết ánh sáng', 'Because sunglasses block all light'),
                correct: false,
                feedback: bi('Nếu kính chặn hết ánh sáng, khi đeo kính con có còn nhìn thấy đường đi không?', 'If they blocked all light, could you still see your way with them on?')
              },
              {
                text: bi('Vì kính râm làm Mặt Trời sáng hơn', 'Because sunglasses make the Sun brighter'),
                correct: false,
                feedback: bi('Khi đeo kính râm, con thấy mọi thứ sáng hơn hay tối hơn?', 'With sunglasses on, do things look brighter or darker?')
              },
              {
                text: bi('Vì phần ánh sáng lọt qua vẫn hại mắt', 'Because the light getting through still harms eyes'),
                correct: true,
                feedback: bi('Đúng rồi! Mặt Trời quá mạnh, kính râm chỉ bớt được một phần. Đèn la-de cũng vậy: không bao giờ chiếu vào mắt.', 'Correct! The Sun is so strong that sunglasses only cut part of it. Lasers too: never point them at eyes.')
              }
            ],
            explain: bi('Kính râm chỉ giảm bớt ánh sáng. Ánh sáng Mặt Trời lọt qua kính vẫn đủ làm hại mắt.', 'Sunglasses only reduce light. The sunlight that gets through can still harm your eyes.')
          }
        ],
        mission: bi(
          'Buổi tối, đặt một món đồ chơi trước tường rồi đưa đèn pin lại gần, ra xa món đồ để xem bóng đổi thế nào. Nhớ không chiếu đèn vào mắt ai.',
          'In the evening, stand a toy in front of a wall and move a torch closer and farther to see how the shadow changes. Never shine it into anyone’s eyes.'
        )
      },

      review: {
        cards: [
          {
            id: 'r-source',
            front: bi('Kể tên 2 vật tự phát sáng và 2 vật được chiếu sáng quen thuộc.', 'Name 2 common light sources and 2 illuminated objects.'),
            back: bi('Tự phát sáng: Mặt Trời, bóng đèn đang bật (hoặc đốm lửa bếp ga). Được chiếu sáng: Mặt Trăng, quyển sách.', 'Light sources: the Sun, a lit lamp (or a gas-stove flame). Illuminated objects: the Moon, a book.')
          },
          {
            id: 'r-see',
            front: bi('Điều kiện để mắt ta nhìn thấy một vật không tự phát sáng là gì?', 'What is needed for our eyes to see an object that does not make its own light?'),
            back: bi('Phải có ánh sáng từ nguồn sáng chiếu vào vật rồi truyền từ vật đó đi tới mắt ta.', 'Light from a source must shine onto the object and then travel from the object into our eyes.')
          },
          {
            id: 'r-materials',
            front: bi('Kính trong suốt, giấy bóng mờ và bìa cứng khác nhau thế nào khi có ánh sáng chiếu vào?', 'How do clear glass, tracing paper, and cardboard behave when light hits them?'),
            back: bi('Kính trong cho ánh sáng đi qua; giấy bóng mờ cho đi qua một phần; bìa cứng chặn ánh sáng và tạo bóng tối.', 'Clear glass lets light through; tracing paper lets part through; cardboard blocks light and casts a dark shadow.')
          },
          {
            id: 'r-shadow-size',
            front: bi('Muốn bóng của một vật trên tường to hơn, ta dời đèn pin lại gần hay ra xa vật?', 'To make an object’s shadow on a wall bigger, should you move the torch closer or farther?'),
            back: bi('Dời đèn pin lại gần vật hơn thì bóng trên tường to ra; đưa đèn ra xa vật thì bóng nhỏ đi.', 'Move the torch closer to make the shadow bigger; move it farther away to make the shadow smaller.')
          },
          {
            id: 'r-safety',
            front: bi('Nêu 3 nguyên tắc an toàn với ánh sáng để bảo vệ mắt.', 'State 3 light-safety rules to protect your eyes.'),
            back: bi('Không nhìn thẳng vào Mặt Trời (kể cả qua kính râm); không chiếu đèn mạnh hay bút la-de vào mắt; đọc sách nơi đủ sáng.', 'Never look straight at the Sun (even through sunglasses); never shine bright torches or lasers at eyes; read in good light.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

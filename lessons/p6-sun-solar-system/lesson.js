/* p6-sun-solar-system — Mặt Trời, Hệ Mặt Trời và Ngân Hà
 * (KHTN 6, Chương X Bài 52, 54, 55, Kết nối tri thức; trang 179–182, 187–192).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure: Apparent motion of Sun vs Real rotation of Earth */
  function picHook() {
    var s = T(180, 22, 'Mặt Trời mọc Đông lặn Tây: ai đang quay?', 'Sun rises East, sets West: what is spinning?', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Nhìn thấy', 'Apparent', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Mặt Trời Đông → Tây', 'Sun East → West', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Chuyển động thực', 'Real spin', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Trái Đất Tây → Đông', 'Earth West → East', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 1: Celestial bodies (Star vs Planet vs Satellite) */
  function picBodies() {
    var s = T(180, 22, 'Phân biệt Sao, Hành tinh và Vệ tinh', 'Star vs Planet vs Satellite', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Sao', 'Star'),            d: q('Tự phát sáng', 'Self-lit'),      c: ORANGE },
      { x: 128, t: q('Hành tinh', 'Planet'),    d: q('Quay quanh sao', 'Orbits star'), c: BLUE },
      { x: 242, t: q('Vệ tinh', 'Moon'),        d: q('Quay hành tinh', 'Orbits planet'), c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 2: Solar System inner (4) & outer (4) planets */
  function picSolar() {
    var s = T(180, 22, 'Hệ Mặt Trời: 4 vòng trong + 4 vòng ngoài', 'Solar System: 4 inner + 4 outer planets', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(91, 90, '4 vòng trong', '4 inner', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Thuỷ·Kim·Đất·Hoả', 'Mer·Ven·Ear·Mar', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(269, 90, '4 khí khổng lồ', '4 gas giants', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Mộc·Thổ·Thiên·Hải', 'Jup·Sat·Ura·Nep', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: Milky Way spiral galaxy & Solar System position */
  function picGalaxy() {
    var s = T(180, 22, 'Ngân Hà xoắn ốc 4 vòng xoắn chính', 'Milky Way spiral with 4 main arms', { size: 15, weight: 800 });
    s += '<circle cx="104" cy="118" r="50" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<circle cx="104" cy="118" r="12" fill="#f59e0b"/>';
    s += '<circle cx="136" cy="108" r="6" fill="' + RED + '"/>';
    s += T(260, 92, 'Đường kính ~100 000', 'Diameter ~100,000 ly', { size: 15, fill: BLUE });
    s += T(260, 138, 'Hệ MT ở gần rìa', 'Solar Sys. near edge', { size: 15, fill: RED });
    return svgWrap(360, 186, s);
  }

  /* Connect figure: Moon (p6-moon) is a natural satellite, not a planet */
  function picConnectMoon() {
    var s = T(180, 22, 'Liên hệ Bài 53: Mặt Trăng là vệ tinh', 'Link to Lesson 53: Moon is a satellite', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 90, 'Trái Đất', 'Earth', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Hành tinh (quanh MT)', 'Planet (orbits Sun)', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 90, 'Mặt Trăng (Bài 53)', 'Moon (Lesson 53)', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Vệ tinh (quanh Đất)', 'Satellite (orbits Earth)', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: 1 AU = 150 million km & Sundial */
  function picAU() {
    var s = T(180, 24, 'Đơn vị thiên văn (AU) trong Hệ Mặt Trời', 'Astronomical Unit (AU)', { size: 15, weight: 800 });
    s += '<rect x="26" y="66" width="308" height="58" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(180, 90, '1 AU ≈ 150 triệu km', '1 AU ≈ 150 million km', { size: 17, fill: ORANGE, weight: 800 });
    s += T(180, 152, 'Khoảng cách Trái Đất → Mặt Trời', 'Earth-to-Sun distance', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Tự quay', 'Rotation'),  n: q('Trái Đất Tây → Đông (24 h) · MT mọc Đông', 'Earth W→E (24 h) · Sun rises E'), c: ORANGE },
      { t: q('Hệ MT', 'Solar Sys.'),  n: q('Mặt Trời + 8 hành tinh · 1 AU ≈ 150 tr km', 'Sun + 8 planets · 1 AU ≈ 150M km'), c: BLUE },
      { t: q('Ngân Hà', 'Milky Way'), n: q('xoắn ốc 4 vòng · Hệ MT là phần rất nhỏ', '4-arm spiral · tiny Solar System'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ Mặt Trời, Hệ Mặt Trời & Ngân Hà', 'Sun, Solar System & Milky Way map', { size: 15, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'p6-sun-solar-system',
    version: 1,
    minutes: 30,
    summary: q(
      'Hằng ngày ta thấy Mặt Trời mọc đằng đông, lặn đằng tây — phải chăng Mặt Trời đang quay quanh Trái Đất, và Hệ Mặt Trời lớn cỡ nào?',
      'We see the Sun rise in the east and set in the west—does the Sun orbit Earth, and where do we sit in the Milky Way?'
    ),

    terms: [
      { vi: 'chuyển động nhìn thấy của Mặt Trời', en: 'apparent motion of the Sun', note: q('ta thấy Mặt Trời mọc ở hướng đông, lặn ở hướng tây do Trái Đất tự quay quanh trục từ tây sang đông (24 giờ)', 'the Sun appears to move east to west because Earth rotates west to east every 24 hours') },
      { vi: 'sao / hành tinh / vệ tinh', en: 'star / planet / satellite', note: q('sao tự phát sáng (Mặt Trời); hành tinh không tự phát sáng quay quanh sao (Trái Đất); vệ tinh quay quanh hành tinh (Mặt Trăng)', 'stars emit light (Sun); planets orbit stars (Earth); satellites orbit planets (Moon)') },
      { vi: 'đơn vị thiên văn (AU)', en: 'astronomical unit (AU)', note: q('khoảng cách từ Trái Đất đến Mặt Trời, xấp xỉ 150 triệu km', 'distance from Earth to the Sun, approximately 150 million km') },
      { vi: 'Ngân Hà', en: 'Milky Way', note: q('tập hợp hàng trăm tỉ thiên thể liên kết bằng lực hấp dẫn, hình xoắn ốc 4 vòng xoắn chính, chứa Hệ Mặt Trời ở gần rìa', 'a 4-arm spiral galaxy of hundreds of billions of celestial bodies containing our Solar System near an edge') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Hệ Mặt Trời', en: 'The Solar System' }, url: 'https://www.youtube.com/watch?v=1XsmSGbTUXY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ngân Hà', en: 'The Milky Way' }, url: 'https://www.youtube.com/watch?v=ria6HXrNTs4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các hành tinh', en: 'The planets' }, url: 'https://www.youtube.com/watch?v=9L6YUFoOFhw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Earth rotation and apparent motion of the Sun kids (tiếng Anh)', 'Earth rotation & Sun (English)'), url: search('earth rotation sunrise sunset apparent motion of the sun kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solar system 8 planets and Milky Way galaxy kids (tiếng Anh)', 'Solar System & Milky Way (English)'), url: search('solar system 8 planets order and milky way galaxy for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Sáng nào ta cũng thấy Mặt Trời mọc ở hướng đông rồi lặn ở hướng tây, nên thời cổ đại con người từng tưởng Mặt Trời quay quanh Trái Đất. Liệu có đúng vậy không?',
          'Every day the Sun appears to rise in the east and set in the west, so ancient people thought the Sun orbited Earth. Is that really what happens?'),
        figure: { svg: picHook(), alt: q('Mặt Trời mọc đông lặn tây chỉ là chuyển động nhìn thấy do Trái Đất tự quay từ tây sang đông.', 'East-to-west motion of the Sun is apparent; Earth actually spins west to east.') },
        text: q('Chuyển động nào mới là chuyển động thực gây ra hiện tượng Mặt Trời mọc và lặn?', 'Which motion is the real cause of daily sunrise and sunset?'),
        prompt: q('Nhận xét nào đúng về nguyên nhân ta thấy Mặt Trời mọc ở hướng đông, lặn ở hướng tây?', 'Which statement accurately explains why the Sun rises in the east and sets in the west?'),
        options: [
          { text: q('Trái Đất đứng yên ở trung tâm còn Mặt Trời bay vòng quanh Trái Đất mỗi ngày', 'Earth sits still at the centre while the Sun orbits Earth every day') },
          { text: q('Trái Đất tự quay quanh trục của nó từ tây sang đông hết 24 giờ', 'Earth rotates on its axis from west to east once every 24 hours') },
          { text: q('Mặt Trời tắt đi vào buổi tối rồi sáng lại vào sáng hôm sau', 'The Sun switches off at night and lights up again next morning') }
        ],
        answer: 1,
        reveal: q('Chuyển động của Mặt Trời từ đông sang tây chỉ là chuyển động "nhìn thấy"! Chuyển động thực là Trái Đất tự quay quanh trục từ tây sang đông hết 24 giờ (1 ngày-đêm).',
          'The Sun’s east-to-west path is only apparent motion! The real motion is Earth spinning on its axis from west to east every 24 hours.')
      },

      explore: {
        intro: q('Bấm nút Lên/Xuống để sắp xếp đúng 8 hành tinh của Hệ Mặt Trời theo thứ tự từ gần đến xa Mặt Trời rồi nhấn Kiểm tra.',
          'Use Up/Down buttons to order all 8 Solar System planets from closest to farthest from the Sun, then check your order.'),
        widget: 'p6-sun-solar-system/planet-order',
        tasks: [
          { id: 'try-move', auto: true, text: q('Thử đổi vị trí hành tinh và kiểm tra khoảng cách (tính bằng AU) tới Mặt Trời.', 'Move planets and inspect their distances (in AU) from the Sun.') },
          { id: 'solve-order', auto: true, text: q('Xếp đúng đủ cả 8/8 hành tinh từ Thuỷ tinh đến Hải Vương tinh.', 'Arrange all 8/8 planets accurately from Mercury to Neptune.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thiên thể, Hệ Mặt Trời và Ngân Hà', 'Celestial bodies, the Solar System, and the Milky Way'),
            items: [
              {
                svg: picBodies(),
                alt: q('Sao tự phát sáng (Mặt Trời); hành tinh quay quanh sao (Trái Đất); vệ tinh quay quanh hành tinh (Mặt Trăng).', 'Stars emit light (Sun); planets orbit stars (Earth); satellites orbit planets (Moon).'),
                text: q('Sao tự phát sáng (Mặt Trời); hành tinh quay quanh sao (Trái Đất); vệ tinh quay quanh hành tinh (Mặt Trăng).', 'Stars emit light (Sun); planets orbit stars (Earth); satellites orbit planets (Moon).')
              },
              {
                svg: picSolar(),
                alt: q('Hệ Mặt Trời có 4 hành tinh vòng trong và 4 hành tinh khí khổng lồ vòng ngoài.', 'The Solar System has 4 inner rocky planets and 4 outer gas giants.'),
                text: q('Hệ Mặt Trời gồm Mặt Trời và 8 hành tinh: 4 vòng trong (Thuỷ, Kim, Đất, Hoả) và 4 vòng ngoài.', 'The Solar System has the Sun and 8 planets: 4 inner rocky and 4 outer gas giants.')
              },
              {
                svg: picGalaxy(),
                alt: q('Ngân Hà hình xoắn ốc 4 vòng xoắn chính, đường kính khoảng 100 000 năm ánh sáng; Hệ Mặt Trời nằm gần rìa.', 'Milky Way is a 4-arm spiral (~100,000 ly wide) with the Solar System near an edge.'),
                text: q('Ngân Hà hình xoắn ốc gồm hàng trăm tỉ thiên thể; Hệ Mặt Trời là một phần rất nhỏ nằm gần rìa.', 'The spiral Milky Way holds hundreds of billions of bodies; our Solar System sits tiny near an edge.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn mắt (Lưu ý tr. 187 SGK): TUYỆT ĐỐI không nhìn thẳng trực tiếp vào Mặt Trời (kể cả qua kính lúp hay kính thiên văn thường) vì ánh sáng Mặt Trời rất mạnh có thể gây tổn thương mắt nghiêm trọng.',
              'Eye safety: NEVER look directly at the Sun (nor through ordinary lenses or telescopes) because intense sunlight can permanently damage your eyes.')
          },
          {
            type: 'check',
            question: {
              id: 'p6ss-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Trong Hệ Mặt Trời (SGK Bài 54), hành tinh nào gần Mặt Trời nhất và hành tinh nào xa Mặt Trời nhất?',
                'In the Solar System (Textbook Lesson 54), which planet is closest to the Sun and which is farthest?'),
              options: [
                { text: q('Gần nhất: Thuỷ tinh; xa nhất: Hải Vương tinh', 'Closest: Mercury; farthest: Neptune'), correct: true, feedback: q('Chính xác! Thuỷ tinh gần nhất (0,39 AU) và Hải Vương tinh xa nhất (30,07 AU).', 'Correct! Mercury is closest (0.39 AU) and Neptune is farthest (30.07 AU).') },
                { text: q('Gần nhất: Trái Đất; xa nhất: Mộc tinh', 'Closest: Earth; farthest: Jupiter'), feedback: q('Trái Đất đứng thứ 3 (1 AU) và Mộc tinh đứng thứ 5 (5,20 AU).', 'Earth is 3rd (1 AU) and Jupiter is 5th (5.20 AU).') },
                { text: q('Gần nhất: Kim tinh; xa nhất: Thổ tinh', 'Closest: Venus; farthest: Saturn'), feedback: q('Kim tinh đứng thứ 2 và Thổ tinh đứng thứ 6; gần nhất là Thuỷ tinh, xa nhất là Hải Vương tinh.', 'Venus is 2nd and Saturn is 6th; Mercury is closest and Neptune is farthest.') }
              ],
              explain: q('Thứ tự từ trong ra ngoài bắt đầu bằng Thuỷ tinh (0,39 AU) và kết thúc ở Hải Vương tinh (30,07 AU).', 'From inside out, the order starts with Mercury (0.39 AU) and ends with Neptune (30.07 AU).')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6ss-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Theo SGK Bài 55, nếu xem Hệ Mặt Trời bé bằng một đồng xu thì kích thước của Ngân Hà tương đương với vật gì?',
                'Per Textbook Lesson 55, if the Solar System were the size of a coin, how large would the Milky Way be?'),
              options: [
                { text: q('Lớn bằng cả một lục địa', 'As large as an entire continent'), correct: true, feedback: q('Chuẩn xác! Hình ảnh so sánh đồng xu — lục địa cho thấy Hệ Mặt Trời chỉ là một phần vô cùng nhỏ của Ngân Hà.', 'Spot on! Comparing a coin to a continent shows how tiny the Solar System is inside the Milky Way.') },
                { text: q('Chỉ lớn hơn đồng xu đó đúng gấp hai lần', 'Only twice as wide as that coin'), feedback: q('Ngân Hà rộng tới khoảng 100 000 năm ánh sáng, lớn hơn Hệ Mặt Trời vô cùng nhiều.', 'The Milky Way spans ~100,000 light-years—vastly larger than our Solar System.') },
                { text: q('Nhỏ hơn cả một đồng xu vì Hệ Mặt Trời chứa cả Ngân Hà', 'Smaller than a coin because the Solar System contains the Milky Way'), feedback: q('Ngược lại, Hệ Mặt Trời là một phần nhỏ nằm gần rìa một vòng xoắn của Ngân Hà.', 'On the contrary, the Solar System is a tiny part near the edge of a spiral arm of the Milky Way.') }
              ],
              explain: q('Hệ Mặt Trời vô cùng nhỏ so với Ngân Hà: nếu Hệ Mặt Trời cỡ đồng xu thì Ngân Hà lớn bằng cả lục địa.', 'The Solar System is tiny compared to the Milky Way—like a coin compared to a continent.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ Trái Đất tự quay, Hệ Mặt Trời 8 hành tinh và Ngân Hà.', 'Overview map of Earth rotation, 8-planet Solar System, and Milky Way.') },
        keyPoints: [
          { svg: picHook(), alt: q('Trái Đất tự quay.', 'Earth rotation.'), text: q('Trái Đất tự quay Tây → Đông (24 h) gây ngày đêm.', 'Earth spins W→E (24 h), creating day and night.') },
          { svg: picSolar(), alt: q('Hệ Mặt Trời.', 'Solar System.'), text: q('Hệ Mặt Trời gồm Mặt Trời và 8 hành tinh (1 AU).', 'Sun plus 8 planets; 1 AU ≈ 150 million km.') },
          { svg: picGalaxy(), alt: q('Ngân Hà.', 'Milky Way.'), text: q('Ngân Hà xoắn ốc 4 vòng; Hệ Mặt Trời ở gần rìa.', '4-arm spiral Milky Way; Solar System sits near edge.') }
        ],
        links: [
          { lesson: 'p6-moon', note: q('Liên hệ Bài 53 (Mặt Trăng): Mặt Trăng là vệ tinh tự nhiên quay quanh Trái Đất, nhìn thấy nhờ phản xạ ánh sáng Mặt Trời.', 'Connect to Lesson 53 (The Moon): the Moon is Earth’s natural satellite, visible by reflecting sunlight.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6ss-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectMoon(), alt: q('Trái Đất là hành tinh quay quanh Mặt Trời; Mặt Trăng là vệ tinh quay quanh Trái Đất.', 'Earth is a planet orbiting the Sun; the Moon is a satellite orbiting Earth.') },
            prompt: q('Liên hệ Bài 53 (Mặt Trăng): vì sao Mặt Trăng KHÔNG được xếp là một hành tinh của Hệ Mặt Trời?',
              'Connecting to Lesson 53 (The Moon): why is the Moon NOT classified as a planet of the Solar System?'),
            options: [
              { text: q('Vì Mặt Trăng quay quanh Trái Đất nên là vệ tinh', 'Because the Moon orbits Earth, so it is a satellite'), correct: true, feedback: q('Đúng rồi! Hành tinh quay quanh sao (Mặt Trời), còn vệ tinh quay quanh hành tinh (Mặt Trăng quay quanh Trái Đất).', 'Right! Planets orbit stars, whereas satellites orbit planets.') },
              { text: q('Vì Mặt Trăng là một ngôi sao tự phát ra ánh sáng nóng rực như Mặt Trời', 'Because the Moon is a self-luminous star like the Sun'), feedback: q('Mặt Trăng không tự phát sáng; ta thấy Mặt Trăng là nhờ nó phản xạ ánh sáng Mặt Trời.', 'The Moon does not emit its own light; it reflects sunlight.') },
              { text: q('Vì Mặt Trăng là vệ tinh nhân tạo do con người phóng lên vào năm 1957', 'Because the Moon is an artificial satellite launched in 1957'), feedback: q('Spút-nhích (Sputnik) mới là vệ tinh nhân tạo năm 1957; Mặt Trăng là vệ tinh tự nhiên.', 'Sputnik was the 1957 artificial satellite; the Moon is a natural satellite.') },
              { text: q('Vì Mặt Trăng nằm hẳn ở bên ngoài dải Ngân Hà rất xa Trái Đất', 'Because the Moon lies completely outside the Milky Way'), feedback: q('Mặt Trăng quay sát quanh Trái Đất trong Hệ Mặt Trời, thuộc Ngân Hà.', 'The Moon orbits Earth inside our Solar System and Milky Way.') }
            ],
            explain: q('Mặt Trăng quay quanh hành tinh Trái Đất nên là vệ tinh, không phải hành tinh.', 'The Moon orbits the planet Earth, so it is a satellite, not a planet.')
          },
          {
            id: 'p6ss-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Người ta thường gọi "sao Hoả, sao Kim, sao Thổ" (câu 1 tr. 189 SGK), nên bạn Tú kết luận chúng đều là các ngôi sao tự phát sáng. Bạn Tú sai ở đâu?',
              'People casually call Mars, Venus, and Saturn "stars" in daily speech, so Tu concludes they emit light. What is Tu’s mistake?'),
            options: [
              { text: q('Chúng là hành tinh không tự phát sáng, chỉ phản xạ ánh sáng', 'They are planets that reflect sunlight rather than emit light'), correct: true, feedback: q('Rất tốt! Trong Hệ Mặt Trời chỉ có Mặt Trời là sao tự phát sáng; Hoả tinh, Kim tinh, Thổ tinh đều là hành tinh.', 'Well done! Only the Sun is a star in our Solar System; Mars, Venus, and Saturn are planets.') },
              { text: q('Chúng không phải sao mà đều là các sao chổi làm từ băng và bụi vũ trụ', 'They are not stars—they are all comets made of ice and cosmic dust'), feedback: q('Hoả tinh, Kim tinh, Thổ tinh là các hành tinh quay quanh Mặt Trời, không phải sao chổi.', 'Mars, Venus, and Saturn are planets orbiting the Sun, not comets.') },
              { text: q('Tú nói đúng vì hễ thiên thể nào sáng trên trời đêm đều tự phát sáng', 'Tu is right because anything bright in the night sky emits its own light'), feedback: q('Mặt Trăng và các hành tinh sáng lên trên trời đêm là do phản xạ ánh sáng Mặt Trời.', 'The Moon and planets shine at night by reflecting sunlight.') },
              { text: q('Chúng là các vệ tinh quay trực tiếp quanh Trái Đất giống Mặt Trăng', 'They are satellites orbiting directly around Earth like the Moon'), feedback: q('Chúng quay quanh Mặt Trời nên là các hành tinh của Hệ Mặt Trời.', 'They orbit the Sun, so they are planets of the Solar System.') }
            ],
            explain: q('Hoả tinh, Kim tinh, Thổ tinh là hành tinh không tự phát sáng; ta thấy chúng nhờ phản xạ ánh sáng Mặt Trời.', 'Mars, Venus, and Saturn are planets seen by reflected sunlight, not self-luminous stars.')
          },
          {
            id: 'p6ss-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Theo bảng số liệu SGK (tr. 188), trong 4 hành tinh vòng trong, hành tinh nào có một ngày (chu kì tự quay) gần bằng một ngày của Trái Đất (1 ngày) nhất?',
              'Per the textbook table (p. 188), which inner planet has a rotation period (day) closest to Earth’s 1 day?'),
            options: [
              { text: q('Hoả tinh (1,03 ngày)', 'Mars (1.03 days)'), correct: true, feedback: q('Tuyệt vời! Chu kì tự quay của Hoả tinh là 1,03 ngày — rất gần 1 ngày của Trái Đất.', 'Great! Mars rotates in 1.03 Earth days—almost identical to Earth’s 1-day rotation.') },
              { text: q('Kim tinh (244 ngày)', 'Venus (244 days)'), feedback: q('Kim tinh tự quay rất chậm (244 ngày), lâu hơn cả 1 năm của nó (224,7 ngày).', 'Venus rotates very slowly (244 days).') },
              { text: q('Thuỷ tinh (58,9 ngày)', 'Mercury (58.9 days)'), feedback: q('Thuỷ tinh mất 58,9 ngày để tự quay 1 vòng, dài hơn nhiều so với 1 ngày của Trái Đất.', 'Mercury takes 58.9 days per rotation, far longer than Earth.') },
              { text: q('Cả bốn hành tinh vòng trong đều có chu kì tự quay đúng bằng 24 giờ', 'All four inner planets rotate in exactly 24 hours'), feedback: q('Mỗi hành tinh có chu kì tự quay khác nhau; chỉ Hoả tinh (1,03 ngày) gần bằng Trái Đất.', 'Each planet has its own rotation period; only Mars (1.03 days) is close to Earth.') }
            ],
            explain: q('Hoả tinh có chu kì tự quay 1,03 ngày, gần bằng 1 ngày của Trái Đất nhất.', 'Mars has a rotation period of 1.03 days, closest to Earth’s 1 day.')
          },
          {
            id: 'p6ss-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Theo câu hỏi 3 tr. 189 SGK: nếu em đứng trên Hải Vương tinh (cách Mặt Trời 30,07 AU) thì em sẽ nhìn thấy Mặt Trời thế nào so với khi đứng trên Trái Đất (1 AU)?',
              'If you stood on Neptune (30.07 AU from the Sun), how would the Sun look compared to viewing it from Earth (1 AU)?'),
            options: [
              { text: q('Nhỏ và mờ hơn rất nhiều vì ở xa Mặt Trời hơn 30 lần', 'Much smaller and dimmer at over 30 times the distance'), correct: true, feedback: q('Hoàn toàn đúng! Vì khoảng cách xa gấp hơn 30 lần nên Mặt Trời nhìn từ Hải Vương tinh rất nhỏ và nhiệt độ ở đó rất thấp.', 'Exactly! At over 30 times the distance, the Sun looks tiny and Neptune is bitterly cold.') },
              { text: q('Lớn hơn gấp nhiều lần và nóng bỏng hơn cả trên Thuỷ tinh', 'Many times larger and hotter than on Mercury'), feedback: q('Hải Vương tinh là hành tinh xa Mặt Trời nhất nên nhìn thấy Mặt Trời nhỏ nhất và rất lạnh.', 'Neptune is farthest from the Sun, so the Sun looks smallest and temperatures are low.') },
              { text: q('Có kích thước biểu kiến y hệt như khi nhìn từ Trái Đất', 'Exactly the same apparent size as seen from Earth'), feedback: q('Càng ra xa Mặt Trời, góc nhìn tới Mặt Trời càng nhỏ lại.', 'The farther you are from the Sun, the smaller it appears.') },
              { text: q('Hoàn toàn không có ánh sáng Mặt Trời nào chiếu tới Hải Vương tinh', 'Zero sunlight ever reaches Neptune'), feedback: q('Ánh sáng Mặt Trời vẫn chiếu tới Hải Vương tinh nên kính thiên văn mới quan sát được nó, chỉ yếu hơn rất nhiều.', 'Sunlight still reaches Neptune—that is how we see it—just far weaker.') }
            ],
            explain: q('Hải Vương tinh cách Mặt Trời 30,07 AU (xa hơn Trái Đất hơn 30 lần) nên nhìn thấy Mặt Trời nhỏ hơn rất nhiều.', 'Neptune is 30.07 AU away (over 30 times Earth’s distance), so the Sun looks much smaller.')
          },
          {
            id: 'p6ss-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picAU(), alt: q('1 AU là khoảng cách Trái Đất đến Mặt Trời, xấp xỉ 150 triệu km.', '1 AU equals the Earth-Sun distance, approximately 150 million km.') },
            prompt: q('Theo SGK tr. 188–189, 1 AU ≈ 150 triệu km và Mộc tinh cách Mặt Trời 5,20 AU. Khoảng cách từ Mộc tinh đến Mặt Trời xấp xỉ bao nhiêu triệu km?',
              'Per the textbook, 1 AU ≈ 150 million km and Jupiter is 5.20 AU from the Sun. About how many million km is Jupiter from the Sun?'),
            options: [
              { text: q('780 triệu km', '780 million km'), correct: true, feedback: q('Quá chuẩn! 5,20 × 150 = 780 triệu km.', 'Spot on! 5.20 × 150 = 780 million km.') },
              { text: q('78 triệu km', '78 million km'), feedback: q('Bạn bị lệch một chữ số 0: 5,20 × 150 = 780 triệu km.', 'Off by a factor of 10: 5.20 × 150 = 780 million km.') },
              { text: q('155,2 triệu km', '155.2 million km'), feedback: q('Cần nhân 5,20 × 150 chứ không phải cộng 5,20 + 150.', 'Multiply 5.20 × 150 rather than adding.') },
              { text: q('28,8 triệu km', '28.8 million km'), feedback: q('Bạn đã chia 150 cho 5,20 thay vì nhân; Mộc tinh ở xa hơn Trái Đất 5,2 lần.', 'You divided instead of multiplying; Jupiter is 5.2 times farther than Earth.') }
            ],
            explain: q('Khoảng cách từ Mộc tinh đến Mặt Trời: 5,20 × 150 = 780 triệu km.', 'Jupiter’s distance from the Sun: 5.20 × 150 = 780 million km.')
          },
          {
            id: 'p6ss-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Từ Trái Đất vào đêm trời trong không Trăng, vì sao ta thấy Ngân Hà như một "dòng sông bạc" vắt ngang bầu trời thay vì thấy trọn hình xoắn ốc 4 cánh tay?',
              'On a clear moonless night from Earth, why does the Milky Way look like a silvery band across the sky instead of a full 4-arm spiral?'),
            options: [
              { text: q('Vì Hệ Mặt Trời nằm bên trong, gần rìa một vòng xoắn', 'Because our Solar System sits inside near an arm edge'), correct: true, feedback: q('Chính xác! Chỉ khi nhìn từ bên ngoài vuông góc với mặt Ngân Hà mới thấy rõ hình xoắn ốc với 4 vòng xoắn chính.', 'Correct! Looking from inside near an edge shows a band across the sky; the full spiral is only visible from outside.') },
              { text: q('Vì Ngân Hà thực chất có hình một ống thẳng dài chứ không phải hình xoắn ốc', 'Because the Milky Way is actually a straight tube rather than a spiral'), feedback: q('Ngân Hà có hình xoắn ốc với 4 vòng xoắn chính (Hình 55.1 SGK).', 'The Milky Way is a spiral galaxy with 4 main arms.') },
              { text: q('Vì Ngân Hà là một dòng sông nước thật nằm ngay trên tầng mây của Trái Đất', 'Because the Milky Way is a real river of water right above Earth’s clouds'), feedback: q('Ngân Hà là tập hợp hàng trăm tỉ thiên thể trong vũ trụ, cách tâm khoảng 26 000 năm ánh sáng.', 'The Milky Way is a galaxy of hundreds of billions of celestial bodies.') },
              { text: q('Vì toàn bộ Hệ Mặt Trời nằm ở tận bên ngoài Ngân Hà cách rất xa', 'Because the entire Solar System sits far outside the Milky Way'), feedback: q('Hệ Mặt Trời nằm bên trong Ngân Hà, ở gần rìa một vòng xoắn.', 'Our Solar System lies inside the Milky Way, near the edge of one spiral arm.') }
            ],
            explain: q('Hệ Mặt Trời nằm gần rìa một vòng xoắn bên trong Ngân Hà nên từ Trái Đất chỉ thấy một phần dải sáng như dòng sông.', 'Because we sit near the edge of a spiral arm inside the Milky Way, we see a band across the sky.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về Trái Đất tự quay, đồng hồ mặt trời và quan sát thiên văn an toàn vào thực tế.',
          'Apply Earth’s rotation, sundials, and safe astronomy observation to real-world situations.'),
        figure: { svg: picHook(), alt: q('Sự tự quay của Trái Đất giúp chế tạo đồng hồ mặt trời và giải thích ngày đêm.', 'Earth’s rotation powers sundials and explains day and night.') },
        mission: q('Ra sân vào sáng, trưa và chiều để quan sát hướng và độ dài bóng của một cây cột nắng (không nhìn thẳng vào Mặt Trời!).',
          'Observe how a pole’s shadow length and direction shift from morning to noon to afternoon (never look directly at the Sun!).'),
        questions: [
          {
            id: 'p6ss-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Người xưa chế tạo đồng hồ mặt trời (SGK tr. 182) chia mặt tròn thành 24 vạch giờ (mỗi giờ ứng với góc 15°). Nguyên lí hoạt động của đồng hồ mặt trời dựa vào hiện tượng nào?',
              'Ancient sundials divide a dial into 24 hour marks (15° per hour). What phenomenon makes a sundial work?'),
            options: [
              { text: q('Trái Đất tự quay làm bóng nắng dịch chuyển đều theo giờ', 'Earth’s rotation shifts the sunlight shadow steadily'), correct: true, feedback: q('Rất tinh ý! Trái Đất quay 360° hết 24 giờ nên mỗi giờ quay 15°, làm bóng kim trên mặt đồng hồ dịch chuyển đều đặn.', 'Smart! Earth turns 360° in 24 hours (15° per hour), shifting the pointer’s shadow steadily.') },
              { text: q('Mặt Trăng chiếu ánh sáng mạnh hơn Mặt Trời vào buổi trưa nắng gắt', 'The Moon shining brighter than the Sun at noon'), feedback: q('Đồng hồ mặt trời dùng bóng tạo bởi ánh sáng Mặt Trời vào ban ngày.', 'A sundial uses shadows cast by sunlight during the day.') },
              { text: q('Cây kim đồng hồ tự chạy bằng pin và động cơ điện đặt dưới tấm bìa', 'The sundial pointer is driven by a hidden battery and electric motor'), feedback: q('Đồng hồ mặt trời không dùng pin; bóng kim dịch chuyển nhờ Trái Đất tự quay.', 'Sundials use no batteries; Earth’s rotation moves the shadow.') },
              { text: q('Gió thổi xoay tấm bìa đồng hồ quay tròn theo hướng đông tây', 'Wind spinning the cardboard dial from east to west'), feedback: q('Mặt đồng hồ mặt trời được đặt cố định hướng về phía Bắc; chính bóng nắng di chuyển.', 'The dial stays fixed facing north while the sunlight shadow moves.') }
            ],
            explain: q('Trái Đất tự quay quanh trục (360° / 24 giờ = 15°/giờ) làm bóng nắng trên đồng hồ mặt trời dịch chuyển đều theo giờ.', 'Earth’s 24-hour rotation (15°/hour) shifts the sundial’s shadow steadily with time.')
          },
          {
            id: 'p6ss-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Spút-nhích (Sputnik) là vệ tinh nhân tạo đầu tiên được phóng năm 1957 (SGK tr. 181). Spút-nhích có phải là một thiên thể không? Vì sao?',
              'Sputnik was the first artificial satellite launched in 1957. Is Sputnik a celestial body? Why?'),
            options: [
              { text: q('Không, vì thiên thể là vật tự nhiên còn Spút-nhích là nhân tạo', 'No, celestial bodies are natural while Sputnik is artificial'), correct: true, feedback: q('Chuẩn luôn! Thiên thể là tên gọi chung các vật thể tự nhiên trong vũ trụ; Spút-nhích là vệ tinh nhân tạo.', 'Right on! Celestial bodies are natural objects in space; Sputnik is an artificial satellite.') },
              { text: q('Có, vì bất kì vật nào bay lên khỏi mặt đất đều trở thành một ngôi sao mới', 'Yes, because anything launched off the ground becomes a new star'), feedback: q('Spút-nhích là thiết bị nhân tạo, không phải vật thể tự nhiên và càng không phải ngôi sao.', 'Sputnik is human-made equipment, neither a natural celestial body nor a star.') },
              { text: q('Có, vì Spút-nhích là hành tinh thứ 9 của Hệ Mặt Trời', 'Yes, because Sputnik is the 9th planet of the Solar System'), feedback: q('Hệ Mặt Trời có 8 hành tinh; Spút-nhích là vệ tinh nhân tạo bay quanh Trái Đất.', 'The Solar System has 8 planets; Sputnik was an artificial satellite orbiting Earth.') },
              { text: q('Không phải, chỉ vì Spút-nhích chưa từng bay vòng quanh Trái Đất', 'No, only because Sputnik never orbited Earth'), feedback: q('Spút-nhích đã bay 1 440 vòng quanh Trái Đất, nhưng nó là vật thể nhân tạo nên không phải thiên thể.', 'Sputnik orbited Earth 1,440 times, yet it is human-made rather than a natural celestial body.') }
            ],
            explain: q('Thiên thể là vật thể tự nhiên trong vũ trụ; Spút-nhích là vệ tinh nhân tạo nên không phải thiên thể.', 'Celestial bodies are natural objects in space; Sputnik is artificial, so it is not a celestial body.')
          },
          {
            id: 'p6ss-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Kể tên đủ 8 hành tinh của Hệ Mặt Trời theo đúng thứ tự từ gần đến xa Mặt Trời, và nêu 1 lưu ý an toàn bắt buộc khi quan sát Mặt Trời.',
              'List all 8 Solar System planets in order from closest to farthest from the Sun, and state 1 essential safety rule when observing the Sun.'),
            points: [
              q('4 hành tinh vòng trong: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh', '4 inner planets: Mercury, Venus, Earth, Mars'),
              q('4 hành tinh vòng ngoài: Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh', '4 outer planets: Jupiter, Saturn, Uranus, Neptune'),
              q('An toàn: tuyệt đối không nhìn thẳng vào Mặt Trời vì ánh sáng gây hại mắt', 'Safety: never look directly at the Sun because sunlight damages the eyes')
            ],
            model: q('Tám hành tinh theo thứ tự từ gần đến xa Mặt Trời là: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh và Hải Vương tinh. Khi quan sát Mặt Trời, tuyệt đối không nhìn thẳng trực tiếp vì ánh sáng mạnh có thể làm tổn thương mắt.',
              'From closest to farthest from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. When observing the Sun, never look directly at it because intense sunlight can permanently injure your eyes.'),
            explain: q('Nêu đúng thứ tự cả 8 hành tinh và quy tắc không nhìn trực tiếp vào Mặt Trời.', 'List all 8 planets in exact order and include the eye-safety rule.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ss-rot', front: q('Vì sao hằng ngày ta thấy Mặt Trời mọc hướng đông, lặn hướng tây?', 'Why does the Sun appear to rise in the east and set in the west?'), back: q('Do Trái Đất tự quay quanh trục từ tây sang đông hết 24 giờ; chuyển động của Mặt Trời chỉ là chuyển động nhìn thấy.', 'Because Earth rotates on its axis from west to east every 24 hours; the Sun’s path is apparent motion.'), figure: { svg: picHook(), alt: q('Chuyển động nhìn thấy và thực.', 'Apparent vs real motion.') } },
          { id: 'r-ss-bod', front: q('Phân biệt Sao, Hành tinh và Vệ tinh.', 'Distinguish Star, Planet, and Satellite.'), back: q('Sao tự phát sáng (Mặt Trời); hành tinh không tự phát sáng quay quanh sao (Trái Đất); vệ tinh quay quanh hành tinh (Mặt Trăng).', 'Stars emit light (Sun); planets orbit stars (Earth); satellites orbit planets (Moon).'), figure: { svg: picBodies(), alt: q('Sao, hành tinh, vệ tinh.', 'Star, planet, satellite.') } },
          { id: 'r-ss-ord', front: q('Nêu thứ tự 8 hành tinh của Hệ Mặt Trời từ trong ra ngoài.', 'List the 8 Solar System planets from inside out.'), back: q('Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh (4 vòng trong) → Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh (4 khí khổng lồ).', 'Mercury, Venus, Earth, Mars (4 inner) → Jupiter, Saturn, Uranus, Neptune (4 gas giants).'), figure: { svg: picSolar(), alt: q('8 hành tinh Hệ Mặt Trời.', '8 planets of the Solar System.') } },
          { id: 'r-ss-au', front: q('Đơn vị thiên văn (1 AU) là gì và xấp xỉ bao nhiêu km?', 'What is 1 astronomical unit (AU) and roughly how many km?'), back: q('1 AU (đvtv) bằng khoảng cách từ Trái Đất đến Mặt Trời, xấp xỉ 150 triệu km.', '1 AU equals the distance from Earth to the Sun, approximately 150 million km.'), figure: { svg: picAU(), alt: q('Đơn vị thiên văn 1 AU.', 'Astronomical unit 1 AU.') } },
          { id: 'r-ss-gal', front: q('Ngân Hà có hình dạng gì và Hệ Mặt Trời nằm ở đâu trong Ngân Hà?', 'What shape is the Milky Way and where is our Solar System located?'), back: q('Ngân Hà hình xoắn ốc với 4 vòng xoắn chính, gồm hàng trăm tỉ thiên thể; Hệ Mặt Trời là phần rất nhỏ nằm gần rìa một vòng xoắn (cách tâm ~26 000 năm ánh sáng).', 'A 4-arm spiral galaxy of hundreds of billions of celestial bodies; our tiny Solar System sits near the edge of one arm (~26,000 ly from the centre).'), figure: { svg: picGalaxy(), alt: q('Ngân Hà và Hệ Mặt Trời.', 'Milky Way and Solar System.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* p6-star-north — Tìm hướng Bắc bằng sao
 * Liên môn: KHTN 6 (Bài 52: Chuyển động nhìn thấy của Mặt Trời, Thiên thể & chòm sao Gấu Lớn, KNTT tr. 181–182)
 *         × Toán 6 (Bài 37: Số đo góc, KNTT tr. 62–64).
 * Vĩ độ gần đúng (dữ liệu địa lí chuẩn, làm tròn): Việt Nam trải khoảng 8,5°B–23,4°B (khoảng 9°–23°B);
 * Hà Nội ≈ 21°B, Huế ≈ 16°B, TP.HCM ≈ 11°B, Cà Mau ≈ 9°B.
 * Ước lượng góc thực địa: 1 nắm tay duỗi thẳng cánh tay ≈ 10° (gần đúng).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', NIGHT = '#0f172a';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', GOLD = '#facc15', TEAL = '#0f766e', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: Bầu trời đêm cắm trại — chòm Gấu Lớn vẽ đúng tỉ lệ 5× từ Merak(280,216) qua Dubhe(284,196) tới Polaris(304,96) */
  function figHook() {
    var s = [
      T(280, 28, 'Đêm cắm trại không la bàn: chòm Gấu Lớn', 'Camping without a compass: Big Dipper', { size: 19, weight: 800, fill: '#f8fafc' }),
      '<polyline points="150,188 182,176 216,178 248,186 248,210 280,216 284,196" fill="none" stroke="#7dd3fc" stroke-width="2.6"/>',
      '<circle cx="150" cy="188" r="4" fill="#e0f2fe"/><circle cx="182" cy="176" r="4" fill="#e0f2fe"/>',
      '<circle cx="216" cy="178" r="4" fill="#e0f2fe"/><circle cx="248" cy="186" r="4" fill="#e0f2fe"/>',
      '<circle cx="248" cy="210" r="4" fill="#e0f2fe"/>',
      '<circle cx="280" cy="216" r="5.5" fill="#fde047" data-star="merak"/>',
      '<circle cx="284" cy="196" r="5.5" fill="#fde047" data-star="dubhe"/>',
      '<line x1="280" y1="216" x2="304" y2="96" stroke="#fbbf24" stroke-dasharray="6 4" stroke-width="2.6"/>',
      '<circle cx="304" cy="96" r="8" fill="' + GOLD + '" stroke="#ffffff" stroke-width="2.2" data-star="polaris"/>',
      T(424, 100, 'Ngôi sao ?', 'Which star?', { size: 19, weight: 800, fill: GOLD }),
      T(172, 236, 'Chòm Gấu Lớn', 'Big Dipper', { size: 18, weight: 700, fill: '#7dd3fc' })
    ];
    return svgWrap(560, 268, s.join(''), NIGHT);
  }

  /* Why 1 (Luật 77): viewBox 400, chữ >= 21, đúng tỉ lệ 5× từ Merak(160,206) qua Dubhe(164,186) tới Polaris(184,86) */
  function figFindPolaris() {
    var s = [
      T(200, 26, 'Từ hai sao gáo tới Bắc Cực', 'Pointers to Polaris', { size: 21, weight: 800, fill: '#f8fafc' }),
      '<polyline points="30,178 62,166 96,168 128,176 128,200 160,206 164,186" fill="none" stroke="#7dd3fc" stroke-width="2.6"/>',
      '<circle cx="30" cy="178" r="4" fill="#e0f2fe"/><circle cx="62" cy="166" r="4" fill="#e0f2fe"/>',
      '<circle cx="96" cy="168" r="4" fill="#e0f2fe"/><circle cx="128" cy="176" r="4" fill="#e0f2fe"/>',
      '<circle cx="128" cy="200" r="4" fill="#e0f2fe"/>',
      '<circle cx="160" cy="206" r="5.5" fill="#fde047" data-star="merak"/>',
      '<circle cx="164" cy="186" r="5.5" fill="#fde047" data-star="dubhe"/>',
      '<line x1="160" y1="206" x2="184" y2="86" stroke="#fbbf24" stroke-dasharray="6 4" stroke-width="2.6"/>',
      '<circle cx="184" cy="86" r="8" fill="' + GOLD + '" stroke="#ffffff" stroke-width="2.2" data-star="polaris"/>',
      T(298, 92, 'Sao Bắc Cực', 'Polaris', { size: 21, weight: 800, fill: GOLD }),
      T(298, 152, 'Hướng Bắc', 'North line', { size: 21, weight: 700, fill: '#fde68a' }),
      T(298, 212, '2 sao gáo', '2 pointers', { size: 21, weight: 700, fill: '#93c5fd' })
    ];
    return svgWrap(400, 248, s.join(''), NIGHT);
  }

  /* Why 2 (Luật 61, 52, 77): viewBox 400, chữ >= 21, giữ đúng góc nắm tay 10° (atan2(7.7, 88)*2 = 10.00°) */
  function figFistAngle() {
    var s = [
      T(200, 26, 'Ước lượng góc bằng nắm tay', 'Fist angle estimate', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="50" width="376" height="90" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      '<line x1="26" y1="95" x2="114" y2="87.3" stroke="' + BLUE + '" stroke-width="3"/>',
      '<line x1="26" y1="95" x2="114" y2="102.7" stroke="' + SLATE + '" stroke-width="2.5"/>',
      '<rect x="108" y="84" width="22" height="22" rx="7" fill="#fed7aa" stroke="' + AMBER + '" stroke-width="2"/>',
      T(258, 84, '1 nắm tay ≈ 10°', '1 fist ≈ 10°', { size: 21, weight: 800, fill: BLUE }),
      T(258, 124, 'Duỗi thẳng tay', 'Straight arm', { size: 21, weight: 700, fill: SLATE }),

      '<rect x="12" y="152" width="376" height="90" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      '<line x1="26" y1="216" x2="126" y2="216" stroke="' + SLATE + '" stroke-width="2.6"/>',
      '<line x1="26" y1="216" x2="116" y2="178" stroke="' + GREEN + '" stroke-width="2.6"/>',
      '<circle cx="118" cy="177" r="6" fill="' + GOLD + '" stroke="' + AMBER + '" stroke-width="1.8"/>',
      T(258, 186, 'Đo từ chân trời', 'From horizon', { size: 21, weight: 800, fill: GREEN }),
      T(258, 226, 'Đổi theo vĩ độ', 'Varies by lat.', { size: 21, weight: 700, fill: SLATE })
    ];
    return svgWrap(400, 256, s.join(''));
  }

  /* Connect figure (Luật 75): Vẽ ĐÚNG góc 21° (Hà Nội) và 11° (TP.HCM) so với chân trời y = 210
   * Hà Nội: (40,210) -> (217.4, 141.9)  [atan2(68.1, 177.4) = 21.00°]
   * TP.HCM: (300,210) -> (496.3, 171.8) [atan2(38.2, 196.3) = 11.01°]
   */
  function figConnect() {
    var s = [
      T(280, 28, 'Góc độ cao sao Bắc Cực ở hai thành phố', 'Polaris altitude in two cities', { size: 19, weight: 800, fill: '#f8fafc' }),
      '<line x1="24" y1="210" x2="536" y2="210" stroke="#64748b" stroke-width="3"/>',
      '<line x1="40" y1="210" x2="217.4" y2="141.9" stroke="#4ade80" stroke-width="3" data-city-ray="hanoi"/>',
      '<circle cx="217.4" cy="141.9" r="6.5" fill="' + GOLD + '"/>',
      T(148, 102, 'Hà Nội (~21°B)', 'Ha Noi (~21°N)', { size: 18, weight: 800, fill: '#4ade80' }),
      '<line x1="300" y1="210" x2="496.3" y2="171.8" stroke="#38bdf8" stroke-width="3" data-city-ray="hcm"/>',
      '<circle cx="496.3" cy="171.8" r="6.5" fill="' + GOLD + '"/>',
      T(418, 128, 'TP.HCM (~11°B)', 'HCMC (~11°N)', { size: 18, weight: 800, fill: '#38bdf8' }),
      T(280, 240, 'Chân trời hướng Bắc', 'Northern horizon', { size: 18, weight: 700, fill: '#cbd5e1' })
    ];
    return svgWrap(560, 268, s.join(''), NIGHT);
  }

  /* Summary map: Khuôn riêng — vòng la bàn trung tâm + 2 hộp liên môn (Luật 61, 73, 76) */
  function figSummaryMap() {
    var s = [
      T(290, 28, 'Bản đồ: Tìm hướng Bắc bằng sao & Góc', 'Map: Finding North by Stars & Angles', { size: 19, weight: 800, fill: INK }),
      '<circle cx="290" cy="166" r="64" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.6"/>',
      '<polygon points="290,114 281,166 299,166" fill="#dc2626"/>',
      '<polygon points="290,218 281,166 299,166" fill="#94a3b8"/>',
      T(290, 82, 'Bắc (N)', 'North (N)', { size: 18, weight: 800, fill: '#dc2626' }),
      '<rect x="16" y="64" width="184" height="196" rx="12" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2.2"/>',
      T(108, 102, 'KHTN 6', 'Science 6', { size: 18, weight: 800, fill: TEAL }),
      T(108, 158, 'Chòm Gấu Lớn', 'Big Dipper', { size: 18, weight: 700, fill: INK }),
      T(108, 214, 'Sao Bắc Cực', 'Polaris', { size: 18, weight: 700, fill: GREEN }),
      '<rect x="380" y="64" width="184" height="196" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.2"/>',
      T(472, 102, 'Toán 6', 'Maths 6', { size: 18, weight: 800, fill: AMBER }),
      T(472, 158, 'Số đo góc (°)', 'Angle (°)', { size: 18, weight: 700, fill: INK }),
      T(472, 214, 'Ước lượng góc', 'Estimate', { size: 18, weight: 700, fill: BLUE })
    ];
    return svgWrap(580, 280, s.join(''));
  }

  /* KeyPoint card: Khuôn riêng — thẻ dọc bo tròn có dấu sao ở đỉnh (Luật 61, 73, 76) */
  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 480 132" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="18" width="456" height="102" rx="16" fill="' + bg + '" stroke="' + st + '" stroke-width="2.4"/>' +
      '<circle cx="240" cy="18" r="12" fill="' + GOLD + '" stroke="' + st + '" stroke-width="2.2"/>' +
      T(240, 64, vi, en, { size: 21, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p6-star-north',
    version: 3,
    minutes: 30,
    summary: q(
      'Không có la bàn trong đêm cắm trại, làm sao dùng chòm Gấu Lớn và phép ước lượng góc để tìm đúng hướng Bắc?',
      'With no compass on a camping night, how can you use the Big Dipper and angle estimation to find true North?'
    ),
    terms: [
      { vi: 'sao Bắc Cực (Polaris)', en: 'Polaris (North Star)', note: q('ngôi sao ở phương Bắc hầu như đứng yên suốt đêm khi các sao khác xoay quanh nó', 'northern star that stays nearly stationary all night while other stars circle around it') },
      { vi: 'chòm sao Gấu Lớn', en: 'Big Dipper (Ursa Major)', note: q('nhóm 7 sao sáng hình cái gáo; hai sao miệng gáo giúp dóng hướng tìm sao Bắc Cực', '7 bright stars shaped like a ladle; its two outer bowl stars point toward Polaris') },
      { vi: 'độ cao góc trên chân trời', en: 'angular altitude', note: q('góc tính bằng độ (°) đo từ đường chân trời lên tới ngôi sao trên bầu trời đêm', 'angle in degrees (°) measured upward from the horizon to a star in the night sky') },
      { vi: 'ước lượng góc bằng nắm tay', en: 'fist angle estimate', note: q('duỗi thẳng cánh tay, bề rộng 1 nắm tay chắn góc gần đúng 10° trên bầu trời', 'at arm’s length, one closed fist spans roughly 10° across the sky') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Cách tìm sao Bắc Cực bằng chòm Gấu Lớn và Gấu Nhỏ', 'Finding Polaris from the Big Dipper (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Psn8fZA2hDo' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Xác định vị trí sao Bắc Cực từ chòm sao Gấu Lớn', 'Locating the North Star from Ursa Major (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WT2e2l1fNIE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to find Polaris using the Big Dipper (tiếng Anh)', 'How to find Polaris using the Big Dipper (English)'), url: search('how to find polaris north star big dipper kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong chuyến cắm trại ban đêm ở vùng núi không có la bàn, con ngước nhìn bầu trời phương Bắc và thấy rõ 7 ngôi sao xếp thành hình cái gáo (chòm Gấu Lớn). Muốn xác định đúng hướng Bắc, con cần tìm ngôi sao nào?',
          'On a night camping trip without a compass, you spot 7 stars forming a ladle (the Big Dipper) in the northern sky. Which star should you look for to find true North?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bầu trời đêm có chòm sao Gấu Lớn hình cái gáo và đường kéo dài từ hai sao miệng gáo tới một ngôi sao đánh dấu hỏi.', 'Night sky showing the Big Dipper ladle with a dashed pointer line leading to a mystery star.')
        },
        prompt: q('Ngôi sao nào giúp xác định hướng Bắc trên bầu trời đêm ở Bắc bán cầu?', 'Which star helps you identify North in the Northern Hemisphere night sky?'),
        options: [
          { text: q('Ngôi sao sáng rực nhất trên toàn bầu trời đêm hôm đó.', 'The brightest shining star across the entire night sky.') },
          { text: q('Sao Bắc Cực nằm theo hướng kéo dài từ hai sao miệng gáo.', 'Polaris, lying along the line of the two outer bowl stars.') },
          { text: q('Ngôi sao nằm thẳng ngay trên đỉnh đầu tại mọi tỉnh thành.', 'Whichever star sits directly overhead in every province.') }
        ],
        answer: 1,
        reveal: q(
          'Đúng rồi! Sao Bắc Cực (Polaris) không phải ngôi sao sáng nhất bầu trời, nhưng ta nhận ra nó nhờ đường dóng từ hai sao miệng gáo chòm Gấu Lớn.',
          'Right! Polaris is not the brightest star in the sky, yet you can locate it by sighting along the Big Dipper’s two outer bowl stars.'
        )
      },
      explore: {
        intro: q(
          'Hãy dự đoán độ cao sao Bắc Cực tại Hà Nội (vĩ độ gần đúng 21°B) theo số nắm tay (1 nắm tay ≈ 10°), rồi mở khóa các thành phố khác và kéo thanh giờ đêm để quan sát bầu trời quay.',
          'Predict Polaris’s height above the horizon in Ha Noi (~21°N) using fists (1 fist ≈ 10°), then unlock other cities and slide the night clock to watch the sky rotate.'
        ),
        widget: 'p6-star-north/north-star-lab',
        tasks: [
          { id: 'predict-fists', auto: true, text: q('Dự đoán sao Bắc Cực ở Hà Nội (~21°B) cao khoảng mấy nắm tay để mở khóa góc độ cao và đổi thành phố.', 'Predict how many fists high Polaris sits in Ha Noi (~21°N) to unlock the angle and city buttons.') },
          { id: 'rotate-sky', auto: true, text: q('Kéo thanh thời gian qua ít nhất 4 giờ trong đêm (từ 20:00 về khuya) để xem chòm Gấu Lớn quay còn sao Bắc Cực đứng yên.', 'Slide the night clock at least 4 hours past 20:00 to watch the Big Dipper swing around nearly fixed Polaris.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tìm sao Bắc Cực và đo độ cao góc trên chân trời', 'Locating Polaris and measuring angular altitude'),
            items: [
              {
                svg: figFindPolaris(),
                alt: q('Chòm Gấu Lớn nối hai sao miệng gáo tạo đường dóng hướng Bắc chỉ tới sao Bắc Cực.', 'Big Dipper outer bowl stars form a northern pointer line toward Polaris.'),
                text: q('Hai sao miệng gáo chòm Gấu Lớn tạo đường dóng thẳng về phía sao Bắc Cực ở phương Bắc.', 'The Big Dipper’s two outer bowl stars form a straight pointer line toward Polaris in the north.')
              },
              {
                svg: figFistAngle(),
                alt: q('Duỗi thẳng cánh tay thì một nắm tay chắn khoảng 10 độ; góc độ cao sao Bắc Cực đo từ chân trời Bắc và đổi theo nơi đứng.', 'At arm’s length one fist spans ~10 degrees; Polaris altitude is measured from the north horizon and varies by location.'),
                text: q('Duỗi thẳng tay, 1 nắm tay ≈ 10°; độ cao sao Bắc Cực đo từ chân trời Bắc và đổi theo vĩ độ.', 'At arm’s length, 1 fist ≈ 10°; Polaris altitude is measured from the north horizon and shifts with latitude.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý: sao Bắc Cực lệch cực Bắc thiên cầu dưới 1° và cỡ tay khác nhau, nên đây là phép ước lượng thực địa.',
              'Note: Polaris sits under 1° from true north and hand sizes vary, so this is a practical field estimate.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p6sn-w1',
              type: 'mcq',
              prompt: q('Trong suốt một đêm quang mây, vì sao các ngôi sao khác đổi vị trí còn sao Bắc Cực lại gần như đứng yên?', 'Throughout a clear night, why do other stars shift across the sky while Polaris barely moves?'),
              options: [
                { text: q('Sao Bắc Cực nằm gần đường kéo dài trục tự quay Trái Đất.', 'Polaris lies close to Earth’s northward spin axis line.'), correct: true, feedback: q('Chính xác! Khi Trái Đất tự quay, điểm nằm gần trục quay trông gần như đứng yên còn mọi sao khác vẽ vòng tròn quanh nó.', 'Correct! As Earth rotates, a star near the spin axis stays nearly fixed while other stars circle around it.') },
                { text: q('Sao Bắc Cực đứng yên còn mọi sao khác bay quanh Trái Đất.', 'Polaris stays still while all other stars orbit Earth.'), feedback: q('Các sao không bay quanh Trái Đất; chuyển động nhìn thấy ban đêm là do Trái Đất tự quay quanh trục.', 'Stars do not orbit Earth; their nightly circles come from Earth spinning on its own axis.') },
                { text: q('Sao Bắc Cực luôn nằm thẳng đứng ngay đỉnh đầu mọi nơi.', 'Polaris always hangs straight overhead at every place.'), feedback: q('Sao Bắc Cực chỉ gần đỉnh đầu ở Cực Bắc; ở Việt Nam nó nằm thấp trên chân trời Bắc nhưng vẫn gần như đứng yên.', 'Polaris is overhead only at the North Pole; in Vietnam it sits low to the north yet still stays nearly fixed.') },
                { text: q('Sao Bắc Cực sáng nhất bầu trời nên đứng cố định một chỗ.', 'Polaris is the brightest star so it stays locked in place.'), feedback: q('Độ sáng không quyết định vị trí đứng yên, và sao Bắc Cực cũng không phải ngôi sao sáng nhất bầu trời.', 'Brightness never keeps a star fixed, and Polaris is not the brightest star in the sky.') }
              ],
              explain: q('Trái Đất tự quay quanh trục hướng gần về phía sao Bắc Cực nên sao Bắc Cực gần như đứng yên còn các sao khác quay quanh nó.', 'Earth’s rotation axis points nearly at Polaris, so Polaris stays almost stationary while other stars circle it.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bản đồ kiến thức với vòng la bàn hướng Bắc ở giữa, bên trái là KHTN 6 chòm Gấu Lớn và sao Bắc Cực, bên phải là Toán 6 số đo góc và ước lượng góc.', 'Knowledge map with a North compass at center, Science 6 Big Dipper and Polaris on the left, and Maths 6 angle estimation on the right.')
        },
        keyPoints: [
          {
            svg: figKpCard('#f0fdfa', TEAL, 'Gấu Lớn → Sao Bắc Cực', 'Big Dipper → Polaris'),
            alt: q('Dùng hai sao miệng gáo chòm Gấu Lớn để định hướng về sao Bắc Cực.', 'Use the Big Dipper outer bowl stars to locate Polaris.'),
            text: q('Dùng 2 sao miệng gáo để tìm sao Bắc Cực.', 'Use the 2 pointer stars to find Polaris.')
          },
          {
            svg: figKpCard('#eff6ff', BLUE, '1 nắm tay duỗi ≈ 10°', '1 outstretched fist ≈ 10°'),
            alt: q('Duỗi thẳng tay, một nắm tay chắn góc khoảng 10 độ.', 'One outstretched fist spans about 10 degrees.'),
            text: q('1 nắm tay duỗi thẳng chắn khoảng 10°.', 'One outstretched fist spans ~10°.')
          },
          {
            svg: figKpCard('#fef3c7', AMBER, 'Độ cao góc theo vĩ độ', 'Altitude varies by latitude'),
            alt: q('Độ cao sao Bắc Cực trên chân trời Bắc thay đổi theo vĩ độ nơi quan sát.', 'Polaris altitude above the northern horizon varies with local latitude.'),
            text: q('Độ cao sao Bắc Cực đổi theo vĩ độ Bắc.', 'Polaris altitude varies with northern latitude.')
          }
        ],
        links: [
          {
            lesson: 'p6-sun-solar-system',
            note: q('Ôn lại chuyển động tự quay của Trái Đất và khái niệm chòm sao trong KHTN 6 Bài 52.', 'Review Earth’s rotation and constellations in Science 6 Lesson 52.')
          },
          {
            lesson: 'm6-angles',
            note: q('Ôn lại số đo góc bằng độ (°) và cách so sánh hai góc trong Toán 6 Bài 37.', 'Review measuring angles in degrees (°) and comparing angles in Maths 6 Lesson 37.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p6sn-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Minh duỗi thẳng cánh tay và xếp chồng vừa khít 3 nắm tay từ đường chân trời lên tới một ngôi sao (biết mỗi nắm tay chắn góc gần đúng 10°). Ngôi sao đó có độ cao góc khoảng bao nhiêu độ?',
              'Minh stretches his arm and stacks 3 fists neatly from the horizon up to a star (each fist spans roughly 10°). About how many degrees high is the star?'
            ),
            answer: 30,
            unit: q('°', '°'),
            wrongFeedback: q('Lấy số nắm tay nhân 10°: 3 × 10° = 30°.', 'Multiply the number of fists by 10°: 3 × 10° = 30°.'),
            explain: q('Mỗi nắm tay duỗi thẳng chắn khoảng 10°, nên 3 nắm tay ứng với khoảng 3 × 10° = 30°.', 'One outstretched fist spans ~10°, so 3 fists correspond to ~3 × 10° = 30°.')
          },
          {
            id: 'p6sn-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Đi dã ngoại buổi tối, bạn An nhìn thấy một ngôi sao rất sáng ở phía Tây liền khẳng định: "Đó chắc chắn là sao Bắc Cực vì sao Bắc Cực sáng nhất bầu trời!" An nhầm ở điểm nào?',
              'On an evening trip, An spots a dazzling star in the West and declares: "That must be Polaris because Polaris is the brightest star in the sky!" Where is An mistaken?'
            ),
            options: [
              { text: q('Sao Bắc Cực chỉ sáng vừa phải; phải tìm qua hai sao miệng gáo Gấu Lớn.', 'Polaris is only moderately bright; locate it via the Big Dipper pointers.'), correct: true, feedback: q('Chuẩn xác! Sao Bắc Cực không phải sao sáng nhất, nên cần dựa vào chòm Gấu Lớn để nhận diện đúng hướng Bắc.', 'Spot on! Polaris is not the brightest star, so you must use the Big Dipper’s pointer stars to identify it.') },
              { text: q('Sao Bắc Cực đúng là sáng nhất trời nhưng chỉ mọc lên sau nửa đêm thôi.', 'Polaris is indeed the brightest star, yet it rises only after midnight.'), feedback: q('Sao Bắc Cực nằm gần trục cực Bắc nên thấy được suốt đêm trời quang, và nó không phải sao sáng nhất.', 'Polaris stays visible all clear night near the north pole, and it is not the brightest star.') },
              { text: q('Sao Bắc Cực luôn nằm thẳng ngay trên đỉnh đầu chứ không gần chân trời.', 'Polaris always hangs straight overhead rather than near the horizon.'), feedback: q('Ở Việt Nam (khoảng 9°–23°B), sao Bắc Cực nằm thấp phía chân trời Bắc chứ không nằm trên đỉnh đầu.', 'From Vietnam (about 9°–23°N), Polaris sits low above the northern horizon, not overhead.') },
              { text: q('Sao Bắc Cực chỉ thấy ở Nam bán cầu nên ở Việt Nam không bao giờ thấy.', 'Polaris is visible only in the Southern Hemisphere and never in Vietnam.'), feedback: q('Việt Nam ở Bắc bán cầu (khoảng 9°–23°B) nên trời quang vẫn quan sát được sao Bắc Cực ở phía Bắc.', 'Vietnam lies in the Northern Hemisphere (about 9°–23°N), so Polaris is visible to the north on clear nights.') }
            ],
            explain: q('Sao Bắc Cực không phải ngôi sao sáng nhất bầu trời; ta cần dùng quy tắc nối 2 sao miệng gáo chòm Gấu Lớn.', 'Polaris is not the brightest star; use the Big Dipper’s two outer bowl stars to locate it.')
          },
          {
            id: 'p6sn-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('So sánh tia nhìn lên sao Bắc Cực trên đường chân trời Bắc tại Hà Nội đúng 21 độ và TP.HCM đúng 11 độ.', 'Comparing sightlines to Polaris above the northern horizon in Ha Noi at 21° and HCMC at 11°.')
            },
            prompt: q(
              'Ghép KHTN 6 và Toán 6: biết vĩ độ gần đúng của Hà Nội là 21°B và TP.HCM là 11°B. So sánh độ cao góc của sao Bắc Cực trên chân trời Bắc ở hai thành phố này.',
              'Linking Science 6 and Maths 6: Ha Noi lies near 21°N and HCMC near 11°N. How does Polaris’s altitude above the northern horizon compare between the two cities?'
            ),
            options: [
              { text: q('Ở Hà Nội sao Bắc Cực ở góc cao hơn (~21°), còn ở TP.HCM thấp hơn (~11°).', 'Polaris sits at a higher angle in Ha Noi (~21°) and lower in HCMC (~11°).'), correct: true, feedback: q('Đúng rồi! Độ cao góc sao Bắc Cực xấp xỉ vĩ độ địa phương, mà 21° > 11° nên ở Hà Nội nhìn cao hơn.', 'Right! Polaris’s altitude roughly matches local latitude, and 21° > 11°, so it sits higher in Ha Noi.') },
              { text: q('Ở cả hai thành phố sao Bắc Cực đều nằm cao đúng 90° ngay trên đỉnh đầu.', 'In both cities Polaris sits at exactly 90° straight overhead at the zenith.'), feedback: q('Chỉ ở đúng Cực Bắc (vĩ độ 90°B) sao Bắc Cực mới nằm gần đỉnh đầu 90°.', 'Polaris is near the 90° zenith only at the North Pole (90°N).') },
              { text: q('Ở TP.HCM sao Bắc Cực nằm cao hơn vì TP.HCM nằm gần xích đạo hơn Hà Nội.', 'Polaris sits higher in HCMC because HCMC lies closer to the Equator.'), feedback: q('Càng gần xích đạo (vĩ độ nhỏ hơn), sao Bắc Cực càng hạ thấp gần đường chân trời Bắc.', 'Closer to the Equator (smaller latitude), Polaris drops closer to the northern horizon.') },
              { text: q('Độ cao sao Bắc Cực bằng nhau ở mọi nơi trên Trái Đất vì ngôi sao rất xa.', 'Polaris keeps the exact same altitude everywhere since it is very far away.'), feedback: q('Vì Trái Đất hình cầu, đường chân trời nghiêng khác nhau theo vĩ độ nên độ cao góc thay đổi theo vĩ độ.', 'Because Earth is spherical, your local horizon tilts with latitude, changing Polaris’s altitude.') }
            ],
            explain: q('Độ cao góc sao Bắc Cực xấp xỉ vĩ độ Bắc của nơi quan sát: Hà Nội ~21° > TP.HCM ~11°.', 'Polaris’s angular altitude approximates local northern latitude: Ha Noi ~21° > HCMC ~11°.')
          },
          {
            id: 'p6sn-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Lúc 20 giờ tối, cái gáo chòm Gấu Lớn nằm bên phải sao Bắc Cực; tới 2 giờ sáng, cái gáo đã xoay lên phía trên và úp ngược lại. Lúc 2 giờ sáng, quy tắc nối hai sao miệng gáo còn trỏ đúng về sao Bắc Cực không?',
              'At 20:00 the Big Dipper sits to the right of Polaris; by 02:00 it has swung above Polaris and appears upside down. At 02:00, do the two outer bowl stars still point straight to Polaris?'
            ),
            options: [
              { text: q('Vẫn trỏ đúng về sao Bắc Cực vì cả chòm Gấu Lớn cùng quay quanh tâm đó.', 'Yes, it still points to Polaris since the whole Dipper pivots around it.'), correct: true, feedback: q('Chính xác! Dù cái gáo xoay nghiêng hay úp ngược theo giờ đêm, đường nối từ sao đáy qua sao miệng gáo luôn hướng thẳng tới sao Bắc Cực.', 'Correct! No matter how the ladle rotates overnight, sighting from the bottom to the rim bowl star still points right at Polaris.') },
              { text: q('Không còn đúng nữa, vì khi cái gáo úp ngược thì hai sao trỏ về hướng Nam.', 'No, because once the ladle flips upside down the pointers aim due South.'), feedback: q('Chòm Gấu Lớn xoay quanh sao Bắc Cực như kim đồng hồ quanh tâm; hai sao miệng gáo luôn quay mặt hướng vào tâm đó.', 'The Big Dipper pivots around Polaris like a clock hand around the center, so its pointers always face inward toward Polaris.') },
              { text: q('Không còn đúng nữa, vì quy tắc Gấu Lớn chỉ dùng được lúc 20 giờ đầu tối.', 'No, because the Big Dipper pointer rule only works around 20:00 at dusk.'), feedback: q('Miễn là thấy rõ chòm Gấu Lớn trên bầu trời quang mây, ta dùng được quy tắc hai sao chỉ hướng ở mọi giờ trong đêm.', 'Whenever the Big Dipper is visible in a clear sky, its pointer stars guide you to Polaris at any hour.') },
              { text: q('Lúc 2 giờ sáng phải nối hai sao ở đầu cán gáo thay cho hai sao miệng gáo.', 'At 02:00 you must sight along the two handle tip stars instead of the bowl.'), feedback: q('Hai sao chỉ hướng luôn cố định là hai sao ở mép ngoài miệng gáo, không đổi sang cán gáo.', 'The pointer stars are always the two outer stars of the bowl, never the handle.') }
            ],
            explain: q('Cả chòm Gấu Lớn quay vòng quanh sao Bắc Cực nên bất kể giờ nào trong đêm, đường nối hai sao miệng gáo vẫn trỏ thẳng về sao Bắc Cực.', 'Because the Big Dipper circles Polaris, the line through its two outer bowl stars points to Polaris at every hour of the night.')
          },
          {
            id: 'p6sn-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Dùng số làm tròn vĩ độ Hà Nội ≈ 21°B và Cà Mau ≈ 9°B. Độ cao góc của sao Bắc Cực ở Hà Nội lớn hơn ở Cà Mau khoảng bao nhiêu độ?',
              'Using rounded latitudes of ~21°N for Ha Noi and ~9°N for Ca Mau, about how many degrees higher is Polaris in Ha Noi than in Ca Mau?'
            ),
            answer: 12,
            unit: q('°', '°'),
            wrongFeedback: q('Lấy 21° − 9° = 12° (hơn 1 nắm tay duỗi thẳng một chút).', 'Subtract 21° − 9° = 12° (slightly more than 1 outstretched fist).'),
            explain: q('21° − 9° = 12°, tương đương hơn 1 nắm tay duỗi thẳng một chút.', '21° − 9° = 12°, slightly more than 1 outstretched fist.')
          },
          {
            id: 'p6sn-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao người sống ở Úc (thuộc Nam bán cầu) không thể nhìn thấy sao Bắc Cực để xác định hướng Bắc trên bầu trời đêm?',
              'Why can people living in Australia (Southern Hemisphere) not see Polaris to find North in the night sky?'
            ),
            options: [
              { text: q('Vì Trái Đất hình cầu nên thân Trái Đất che khuất cực Bắc thiên cầu dưới chân trời.', 'Because spherical Earth blocks the north celestial pole below their horizon.'), correct: true, feedback: q('Chính xác! Khi đi qua xích đạo sang Nam bán cầu, sao Bắc Cực tụt xuống dưới đường chân trời nên bị chính Trái Đất che khuất.', 'Correct! Once you cross the Equator into the Southern Hemisphere, Polaris drops below the horizon behind Earth.') },
              { text: q('Vì bầu trời ở Nam bán cầu luôn có mây dày hơn nên che mất sao Bắc Cực.', 'Because Southern Hemisphere skies always stay too cloudy to reveal Polaris.'), feedback: q('Dù đêm hoàn toàn quang mây ở Úc, sao Bắc Cực vẫn nằm dưới đường chân trời nên không thể nhìn thấy.', 'Even on a crystal-clear night in Australia, Polaris sits below the horizon and cannot be seen.') },
              { text: q('Vì sao Bắc Cực nằm quá xa Nam bán cầu nên ánh sáng của nó tắt trước khi tới Úc.', 'Because Polaris is too far from Australia for its starlight to reach there.'), feedback: q('Khoảng cách từ Trái Đất tới sao Bắc Cực lớn gấp hàng triệu lần đường kính Trái Đất; nguyên nhân là bị thân Trái Đất che khuất.', 'Polaris is vastly farther away than Earth’s diameter; it is hidden simply because Earth blocks the line of sight.') },
              { text: q('Vì ở Nam bán cầu Trái Đất quay ngược chiều nên sao Bắc Cực biến mất ban đêm.', 'Because Earth spins backward in the south, making Polaris vanish at night.'), feedback: q('Cả Trái Đất quay cùng một chiều; sao Bắc Cực không thấy ở Nam bán cầu vì nó nằm dưới chân trời hướng Bắc.', 'All of Earth rotates in one direction; Polaris is unseen in the south simply because it lies below the horizon.') }
            ],
            explain: q('Do Trái Đất hình cầu, ở Nam bán cầu sao Bắc Cực nằm dưới đường chân trời và bị chính Trái Đất che khuất.', 'Because Earth is spherical, Polaris lies below the horizon from the Southern Hemisphere and is blocked by Earth.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng quy tắc chòm Gấu Lớn và phép ước lượng góc bằng nắm tay vào tình huống quan sát bầu trời đêm thực tế.', 'Apply the Big Dipper pointer rule and fist angle estimation to real-world stargazing situations.'),
        questions: [
          {
            id: 'p6sn-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Buổi tối trời quang, con nhận ra hai ngôi sao ở miệng cái gáo chòm Gấu Lớn cách nhau một đoạn góc khoảng 5°. Muốn tìm nhanh sao Bắc Cực, con cần dóng mắt dọc theo đường nối hai sao đó thế nào?',
              'On a clear night you spot the two outer bowl stars of the Big Dipper spaced about 5° apart. How should you sight along them to locate Polaris quickly?'
            ),
            options: [
              { text: q('Kéo thẳng từ sao đáy qua sao miệng gáo một đoạn gấp khoảng 5 lần (~25°).', 'Extend from the bottom bowl star through the rim star about 5× (~25°).'), correct: true, feedback: q('Chính xác! Nối hai sao chỉ đường từ đáy lên miệng gáo rồi kéo dài khoảng 5 lần khoảng cách giữa chúng sẽ gặp sao Bắc Cực.', 'Correct! Sight from the lower pointer through the upper pointer and extend ~5× their separation to reach Polaris.') },
              { text: q('Kéo thẳng từ sao đáy qua sao miệng gáo một đoạn đúng bằng 1 lần (~5°).', 'Extend from the bottom bowl star through the rim star by just 1× (~5°).'), feedback: q('Chỉ kéo dài 1 lần thì quá ngắn, chưa tới vị trí sao Bắc Cực; cần kéo dài khoảng 5 lần (~25°).', 'Extending only 1× falls far short of Polaris; you need about 5× their gap (~25°).') },
              { text: q('Kéo ngược từ sao miệng xuống đáy gáo một đoạn gấp khoảng 5 lần (~25°).', 'Extend backward from the rim star past the bottom star about 5× (~25°).'), feedback: q('Kéo ngược xuống đáy gáo sẽ đi về phía ngược lại khỏi cực Bắc; phải kéo theo hướng mở miệng gáo.', 'Extending backward through the bottom aims away from the pole; extend out of the open bowl rim.') },
              { text: q('Nối hai sao cuối ở đầu cán gáo rồi kéo dài khoảng 5 lần (~25°) ra ngoài.', 'Connect the last two handle stars and extend about 5× (~25°) outward.'), feedback: q('Hai sao chỉ đường luôn là hai sao ở mép ngoài cái gáo, không phải hai sao ở đầu cán gáo.', 'The pointer stars are always the two outer stars of the bowl, not the end of the handle.') }
            ],
            explain: q('Quy tắc 5 lần: nối từ sao đáy qua sao miệng ở mép ngoài cái gáo chòm Gấu Lớn rồi kéo dài khoảng 5 lần khoảng cách giữa chúng.', 'The 5× rule: sight from the lower to the upper outer bowl star of the Big Dipper and extend about 5 times their spacing.')
          },
          {
            id: 'p6sn-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Tối trời quang tại Cà Mau (nơi sao Bắc Cực chỉ cao khoảng 1 nắm tay ≈ 9° trên chân trời Bắc), nhóm bạn đứng trong sân vườn có dãy nhà và hàng dừa cao ở phía Bắc nên tìm mãi không thấy sao Bắc Cực. Cách xử lí hợp lí nhất là gì?',
              'On a clear night in Ca Mau (where Polaris sits only about 1 fist ≈ 9° above the northern horizon), friends stand in a yard with tall houses and palms to the north and cannot find Polaris. What is the best move?'
            ),
            options: [
              { text: q('Ra bãi đất trống thoáng hướng Bắc để nhà và cây không che góc thấp (~9°).', 'Move to an open northern view so houses and palms do not block ~9°.'), correct: true, feedback: q('Đúng rồi! Vì sao Bắc Cực ở Cà Mau nằm rất thấp (~9°) nên nhà cao tầng hoặc hàng cây phía Bắc dễ che khuất nó.', 'Right! Because Polaris sits very low (~9°) in Ca Mau, tall trees or houses to the north easily block it.') },
              { text: q('Ngửa cổ nhìn lên góc cao (~45°–60°) vì sao Bắc Cực luôn nằm ở giữa bầu trời.', 'Look higher up (~45°–60°) because Polaris always sits high in mid-sky.'), feedback: q('Ở Cà Mau (vĩ độ ~9°B), sao Bắc Cực nằm rất thấp sát chân trời Bắc chứ không lên cao 45°–60°.', 'In Ca Mau (~9°N), Polaris sits very low near the northern horizon, not at 45°–60°.') },
              { text: q('Đợi tới nửa đêm cho sao Bắc Cực bay lên cao hơn vượt qua hàng dừa phía Bắc.', 'Wait until midnight for Polaris to climb higher above the northern palms.'), feedback: q('Sao Bắc Cực gần như đứng yên suốt đêm ở cùng độ cao (~9°), không bay lên cao hơn vào nửa đêm.', 'Polaris stays nearly fixed at the same low altitude (~9°) all night and never climbs higher at midnight.') },
              { text: q('Đi sang hướng Nam sân vườn tìm chòm Gấu Lớn vì ở miền Nam nó mọc phía Nam.', 'Walk to the south side because the Big Dipper shifts to the south there.'), feedback: q('Cà Mau vẫn ở Bắc bán cầu nên sao Bắc Cực luôn nằm ở phương Bắc, không bao giờ chuyển sang phương Nam.', 'Ca Mau is still in the Northern Hemisphere, so Polaris always remains due North, never South.') }
            ],
            explain: q('Ở Cà Mau sao Bắc Cực nằm thấp (~9° trên chân trời Bắc) và không nâng cao theo giờ, nên cần chọn chỗ đứng thoáng hướng Bắc.', 'In Ca Mau Polaris sits low (~9° above the northern horizon) all night, so you need an unobstructed view to the North.')
          },
          {
            id: 'p6sn-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi dùng nắm tay ước lượng độ cao góc của một ngôi sao (quy ước 1 nắm tay duỗi thẳng cánh tay ≈ 10°), nếu bạn Hà co khuỷu tay kéo nắm tay lại gần mắt hơn một nửa rồi mới đo, kết quả ước lượng sẽ bị sai lệch thế nào?',
              'When using a closed fist to estimate a star’s altitude (rule: 1 fist at full arm’s length ≈ 10°), if Ha bends her elbow so her fist is halfway closer to her eye, how will her angle estimate go wrong?'
            ),
            options: [
              { text: q('Mỗi nắm tay chắn góc lớn hơn 10° nên số góc ước lượng nhỏ hơn thực tế.', 'Each fist spans over 10°, so her estimated angle is smaller than reality.'), correct: true, feedback: q('Chuẩn xác! Kéo nắm tay lại gần mắt làm nó che vùng trời rộng hơn (khoảng 20°), nên nếu vẫn nhân 10° thì góc tính ra bị nhỏ hơn góc thật.', 'Spot on! Bringing the fist closer makes it cover a wider sky patch (~20°), so multiplying by 10° underestimates the true angle.') },
              { text: q('Mỗi nắm tay vẫn chắn đúng 10° vì bề rộng bàn tay không đổi khi co tay.', 'Each fist still spans 10° because hand width never changes when bent.'), feedback: q('Bề rộng nắm tay không đổi nhưng khoảng cách tới mắt giảm một nửa nên góc chắn ở mắt tăng gần gấp đôi.', 'Hand width stays fixed, yet halving its distance to your eye nearly doubles the angular span.') },
              { text: q('Mỗi nắm tay chắn góc nhỏ hơn 10° nên số góc ước lượng lớn hơn thực tế.', 'Each fist spans under 10°, so her estimated angle is larger than reality.'), feedback: q('Nắm tay càng gần mắt thì che khoảng trời càng rộng (góc lớn hơn 10°), nên đếm ít nắm tay hơn thực tế.', 'A closer fist covers more sky (over 10°), so fewer fists fit between the horizon and the star.') },
              { text: q('Kết quả chỉ lệch khoảng 1° vì khoảng cách từ mắt tới nắm tay ít ảnh hưởng.', 'The result shifts only ~1° because eye-to-fist distance barely matters.'), feedback: q('Giảm một nửa khoảng cách tới mắt làm góc chắn của nắm tay tăng gần gấp đôi (~20°), gây sai lệch rất lớn.', 'Halving the distance to your eye nearly doubles the fist’s angular span (~20°), causing a large error.') }
            ],
            explain: q('Quy ước 1 nắm tay ≈ 10° đòi hỏi duỗi thẳng cánh tay; kéo tay gần mắt làm mỗi nắm tay chắn góc lớn hơn nhiều nên đếm ít nắm tay hơn thực tế.', 'The 1 fist ≈ 10° rule requires a straight arm; pulling the fist closer makes it span a larger angle, causing an underestimate.')
          },
          {
            id: 'p6sn-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Buổi tối cắm trại trên đồi, con đã tìm ra sao Bắc Cực và quay mặt nhìn thẳng về phía nó. Khi đó, con đường dẫn về hướng Đông nằm ở phía nào so với thân người con?',
              'At a hillside camp at night, you locate Polaris and face straight toward it. Which side of your body points toward the road heading East?'
            ),
            options: [
              { text: q('Phía bên tay phải, còn phía bên tay trái là hướng Tây và sau lưng là Nam.', 'To your right hand, with West to your left and South straight behind you.'), correct: true, feedback: q('Chuẩn xác! Khi quay mặt về hướng Bắc (sao Bắc Cực), tay phải chỉ hướng Đông, tay trái chỉ hướng Tây và sau lưng là hướng Nam.', 'Spot on! Facing North (Polaris) puts East on your right, West on your left, and South behind your back.') },
              { text: q('Phía bên tay trái, còn phía bên tay phải là hướng Tây và sau lưng là Nam.', 'To your left hand, with West to your right and South straight behind you.'), feedback: q('Hãy nhớ chiều kim đồng hồ trên la bàn: Bắc – Đông – Nam – Tây; nhìn về Bắc thì Đông nằm bên phải.', 'Remember clockwise compass order: North – East – South – West; facing North puts East on your right.') },
              { text: q('Phía sau lưng con, còn hai bên tay trái và tay phải lần lượt là Tây và Nam.', 'Straight behind you, while your left and right sides point West and South.'), feedback: q('Phía sau lưng người quay mặt về Bắc là hướng Nam; hướng Đông nằm vuông góc 90° bên tay phải.', 'Behind someone facing North is South; East lies 90° to the right.') },
              { text: q('Phụ thuộc vào giờ trong đêm vì hướng Đông đổi chỗ khi chòm Gấu Lớn quay.', 'It depends on the hour of night because East shifts as the Big Dipper turns.'), feedback: q('Bốn hướng địa lí Bắc – Đông – Nam – Tây cố định trên mặt đất, không đổi theo giờ đêm.', 'The four compass directions stay fixed on Earth and never rotate with the hour of night.') }
            ],
            explain: q('Khi quay mặt về sao Bắc Cực (hướng Bắc), theo chiều kim đồng hồ trên la bàn: tay phải là hướng Đông, sau lưng là hướng Nam, tay trái là hướng Tây.', 'Facing Polaris (North), clockwise compass order puts East to your right, South behind you, and West to your left.')
          }
        ],
        mission: q(
          'Vào một tối trời quang ít mây, ra sân hoặc ban công thoáng hướng Bắc cùng người lớn, thử tìm chòm Gấu Lớn và giơ nắm tay duỗi thẳng ước lượng góc độ cao của sao Bắc Cực tại nơi con sống.',
          'On a clear evening with an adult, step to an open spot facing North, look for the Big Dipper, and use an outstretched fist to estimate Polaris’s altitude from your hometown.'
        )
      },
      review: {
        cards: [
          { id: 'p6sn-r1', front: q('Làm sao tìm sao Bắc Cực từ chòm sao Gấu Lớn?', 'How do you locate Polaris from the Big Dipper?'), back: q('Nối hai sao ở mép ngoài miệng cái gáo (từ đáy lên miệng) rồi kéo dài khoảng 5 lần khoảng cách giữa chúng.', 'Connect the two outer bowl stars (bottom to rim) and extend the line about 5 times their spacing.') },
          { id: 'p6sn-r2', front: q('Vì sao sao Bắc Cực gần như đứng yên suốt đêm trong khi các sao khác quay?', 'Why does Polaris stay nearly fixed all night while other stars circle?'), back: q('Vì sao Bắc Cực nằm rất gần đường kéo dài trục tự quay của Trái Đất về phía Bắc.', 'Because Polaris lies very close to the northward extension of Earth’s rotation axis.') },
          { id: 'p6sn-r3', front: q('Một nắm tay duỗi thẳng cánh tay chắn góc gần đúng bao nhiêu độ?', 'Roughly how many degrees does one outstretched fist span?'), back: q('Khoảng 10° (nếu co khuỷu tay gần mắt, mỗi nắm tay sẽ chắn góc lớn hơn 10°).', 'About 10° (if you bend your elbow closer to your eye, each fist spans more than 10°).') },
          { id: 'p6sn-r4', front: q('Độ cao góc của sao Bắc Cực trên chân trời Bắc ở Việt Nam nằm trong khoảng nào?', 'Roughly what altitude range does Polaris sit at above the northern horizon in Vietnam?'), back: q('Khoảng 9°–23° (xấp xỉ vĩ độ Bắc nơi quan sát, ví dụ Hà Nội ~21°, TP.HCM ~11°, Cà Mau ~9°).', 'About 9°–23° (roughly matching northern latitude, e.g., Ha Noi ~21°, HCMC ~11°, Ca Mau ~9°).') },
          { id: 'p6sn-r5', front: q('Khi quay mặt về sao Bắc Cực (hướng Bắc), hướng Đông ở phía nào?', 'When you face Polaris (North), which side is East?'), back: q('Tay phải là hướng Đông, tay trái là hướng Tây và sau lưng là hướng Nam.', 'East is to your right, West is to your left, and South is behind you.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

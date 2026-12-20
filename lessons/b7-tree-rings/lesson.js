/* b7-tree-rings — Đọc vòng gỗ đoán tuổi cây
 * Liên môn: KHTN 7 (Bài 36: Sinh trưởng và phát triển ở sinh vật — mô phân sinh bên, KNTT tr. 149–150)
 *         × Toán 7 (Thu thập và biểu diễn dữ liệu, biểu đồ cột).
 * Quy tắc 62: ước lượng từ chu vi lệch nhẹ so với đếm vòng thật kèm giải thích giả định.
 * Quy tắc 64: vùng nhiệt đới mưa đều có vòng gỗ thường kém rõ — dùng cây thông (pine) làm ví dụ vòng rõ.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var GREEN = '#15803d', BLUE = '#2563eb', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (Luật 61, 73, 76): Sổ ghi chú bên trái + mặt cắt gốc cây bên phải */
  function figHook() {
    var s = [
      '<rect x="18" y="24" width="262" height="218" rx="12" fill="#ffffff" stroke="' + AMBER + '" stroke-width="2.2"/>',
      '<rect x="18" y="24" width="262" height="48" rx="10" fill="#fef3c7"/>',
      T(149, 48, 'Gốc cây sau bão', 'Storm-felled stump', { size: 18, weight: 800, fill: AMBER }),
      T(149, 108, 'Nhiều vòng đồng tâm', 'Concentric rings', { size: 18, weight: 700, fill: INK }),
      T(149, 158, 'Có 1 vòng rất hẹp', 'One narrow ring', { size: 18, weight: 800, fill: RED }),
      T(149, 208, 'Ghi lại điều gì?', 'What is recorded?', { size: 18, weight: 700, fill: SLATE }),
      '<circle cx="424" cy="133" r="94" fill="#5c3a21"/>',
      '<circle cx="424" cy="133" r="82" fill="#f3d5a5" stroke="#78350f" stroke-width="2"/>',
      '<circle cx="424" cy="133" r="65" fill="#e6bd82" stroke="#78350f" stroke-width="2"/>',
      '<circle cx="424" cy="133" r="50" fill="#f3d5a5" stroke="#78350f" stroke-width="2"/>',
      '<circle cx="424" cy="133" r="41" fill="#fecaca" stroke="' + RED + '" stroke-width="2.6"/>',
      '<circle cx="424" cy="133" r="27" fill="#e6bd82" stroke="#78350f" stroke-width="2"/>',
      '<circle cx="424" cy="133" r="12" fill="#92400e"/>'
    ];
    return svgWrap(560, 266, s.join(''));
  }

  /* Why 1 (Luật 52, 61, 73, 77): viewBox 400, chữ >= 21, ngắn gọn không tràn ô */
  function figWhyMeristem() {
    var s = [
      T(200, 26, 'Mô phân sinh bên tạo gỗ mới', 'Lateral meristem adds wood', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="68" width="72" height="84" rx="8" fill="#92400e"/>',
      '<rect x="88" y="68" width="88" height="84" rx="6" fill="#e6bd82" stroke="#78350f" stroke-width="1.8"/>',
      '<rect x="180" y="68" width="88" height="84" rx="6" fill="#f3d5a5" stroke="#78350f" stroke-width="1.8"/>',
      '<rect x="272" y="68" width="84" height="84" rx="6" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>',
      '<rect x="360" y="68" width="28" height="84" rx="6" fill="#5c3a21"/>',
      T(48, 110, 'Tâm', 'Pith', { size: 21, weight: 800, fill: '#ffffff' }),
      T(132, 110, 'Trong', 'Inner', { size: 21, weight: 700, fill: INK }),
      T(224, 110, 'Giữa', 'Mid', { size: 21, weight: 700, fill: INK }),
      T(314, 110, 'Mới', 'New', { size: 21, weight: 800, fill: GREEN }),
      T(200, 198, 'Mô phân sinh nằm dưới vỏ', 'Meristem lies under bark', { size: 21, weight: 700, fill: SLATE })
    ];
    return svgWrap(400, 236, s.join(''));
  }

  /* Why 2 (Luật 61, 73, 77): viewBox 400, chữ >= 21, 3 ô nối ngang quy đổi chu vi → bán kính → tuổi ước lượng */
  function figWhyEstimate() {
    var s = [
      T(200, 26, 'Ước tuổi cây sống từ chu vi', 'Estimate age from girth', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="60" width="118" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(71, 98, 'Chu vi C', 'Girth C', { size: 21, weight: 800, fill: BLUE }),
      T(71, 146, 'd=C/3,14', 'd=C/3.14', { size: 21, weight: 700, fill: INK }),
      '<line x1="131" y1="117" x2="140" y2="117" stroke="#64748b" stroke-width="2.6"/>',
      '<rect x="141" y="60" width="118" height="114" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 98, 'Bán kính', 'Radius r', { size: 21, weight: 800, fill: GREEN }),
      T(200, 146, 'r = d/2', 'r = d/2', { size: 21, weight: 700, fill: INK }),
      '<line x1="260" y1="117" x2="269" y2="117" stroke="#64748b" stroke-width="2.6"/>',
      '<rect x="270" y="60" width="118" height="114" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(329, 98, 'Tuổi ước', 'Est. age', { size: 21, weight: 800, fill: AMBER }),
      T(329, 146, 'Gần đúng', 'Approx.', { size: 21, weight: 700, fill: SLATE }),
      T(200, 214, 'Có thể lệch nhẹ đếm thật', 'May differ from real count', { size: 21, weight: 700, fill: SLATE })
    ];
    return svgWrap(400, 248, s.join(''));
  }

  /* Connect figure (Luật 69, 73, 74, 76): Số liệu giả định riêng giai đoạn 2015–2019 (khác widget 2021–2026) */
  function figConnect() {
    var s = [
      T(290, 28, 'Vòng gỗ & mưa 2015–2019 (giả định)', 'Rings & rain 2015–2019 (assumed)', { size: 19, weight: 800, fill: INK }),
      '<rect x="16" y="54" width="264" height="218" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>',
      T(148, 82, 'Vòng gỗ (mm)', 'Ring width (mm)', { size: 18, weight: 800, fill: AMBER }),
      '<rect x="30" y="106" width="64" height="20" rx="4" fill="#d97706"/>',
      '<text x="104" y="122" font-size="18" font-weight="700" fill="' + INK + '">2015: 4</text>',
      '<rect x="30" y="138" width="80" height="20" rx="4" fill="#d97706"/>',
      '<text x="120" y="154" font-size="18" font-weight="700" fill="' + INK + '">2016: 5</text>',
      '<rect x="30" y="170" width="32" height="20" rx="4" fill="' + RED + '"/>',
      '<text x="72" y="186" font-size="18" font-weight="800" fill="' + RED + '">2017: 2</text>',
      '<rect x="30" y="202" width="80" height="20" rx="4" fill="#d97706"/>',
      '<text x="120" y="218" font-size="18" font-weight="700" fill="' + INK + '">2018: 5</text>',
      '<rect x="30" y="234" width="96" height="20" rx="4" fill="#d97706"/>',
      '<text x="136" y="250" font-size="18" font-weight="700" fill="' + INK + '">2019: 6</text>',

      '<rect x="300" y="54" width="264" height="218" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>',
      T(432, 82, 'Mưa giả định (mm)', 'Assumed rain (mm)', { size: 18, weight: 800, fill: BLUE }),
      '<rect x="314" y="106" width="84" height="20" rx="4" fill="#0284c7"/>',
      '<text x="408" y="122" font-size="18" font-weight="700" fill="' + INK + '">1600</text>',
      '<rect x="314" y="138" width="96" height="20" rx="4" fill="#0284c7"/>',
      '<text x="420" y="154" font-size="18" font-weight="700" fill="' + INK + '">1850</text>',
      '<rect x="314" y="170" width="46" height="20" rx="4" fill="' + RED + '"/>',
      '<text x="370" y="186" font-size="18" font-weight="800" fill="' + RED + '">850</text>',
      '<rect x="314" y="202" width="94" height="20" rx="4" fill="#0284c7"/>',
      '<text x="418" y="218" font-size="18" font-weight="700" fill="' + INK + '">1800</text>',
      '<rect x="314" y="234" width="110" height="20" rx="4" fill="#0284c7"/>',
      '<text x="434" y="250" font-size="18" font-weight="700" fill="' + INK + '">2100</text>'
    ];
    return svgWrap(580, 290, s.join(''));
  }

  /* Rule 61, 73, 76: 3 stacked horizontal bands map for b7-tree-rings */
  function figSummaryMap() {
    var s = [
      T(290, 28, 'Bản đồ: Vòng gỗ × Dữ liệu khí hậu', 'Map: Tree rings × Climate data', { size: 19, weight: 800, fill: INK }),
      '<rect x="18" y="58" width="544" height="66" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.2"/>',
      T(290, 88, '1. Sinh học: Mô phân sinh bên', '1. Biology: Lateral meristem', { size: 18, weight: 800, fill: GREEN }),
      '<rect x="18" y="136" width="544" height="66" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>',
      T(290, 166, '2. Toán học: Chu vi & biểu đồ mưa', '2. Maths: Circumference & rain chart', { size: 18, weight: 800, fill: BLUE }),
      '<rect x="18" y="214" width="544" height="66" rx="10" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.2"/>',
      T(290, 244, '3. Giới hạn: Khí hậu & nhóm cây', '3. Limits: Climate & plant groups', { size: 18, weight: 800, fill: AMBER })
    ];
    return svgWrap(580, 298, s.join(''));
  }

  /* Rule 61, 73, 76: left-stripe horizontal card for keyPoints */
  function figKpCard(accent, bg, vi, en) {
    return '<svg viewBox="0 0 480 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="456" height="96" rx="10" fill="' + bg + '" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<rect x="12" y="12" width="16" height="96" rx="4" fill="' + accent + '"/>' +
      T(248, 56, vi, en, { size: 21, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-tree-rings',
    version: 3,
    minutes: 30,
    summary: q(
      'Mặt cắt một gốc cây gỗ hé lộ điều gì về tuổi cây và các năm hạn hán? Làm sao ước lượng tuổi cây sống mà không cần chặt cây?',
      'What does a tree stump reveal about age and past droughts, and how can you estimate a living tree’s age without cutting it?'
    ),
    terms: [
      { vi: 'mô phân sinh bên', en: 'lateral meristem', note: q('lớp tế bào phân chia sát dưới vỏ ở cây hai lá mầm thân gỗ, giúp thân tăng chiều ngang và tạo lớp gỗ mới', 'dividing layer beneath the bark of woody dicots that thickens the trunk with new wood') },
      { vi: 'vòng gỗ năm', en: 'annual growth ring', note: q('một cặp dải gỗ sáng (mọc nhanh) và gỗ sẫm (mọc chậm) hình thành theo chu kì mùa ở thân gỗ', 'a light fast-growth band paired with a dark slow-growth band formed seasonally in woody trunks') },
      { vi: 'thực vật một lá mầm', en: 'monocot plant', note: q('nhóm thực vật như dừa, cau, tre không có mô phân sinh bên nên không tạo vòng gỗ năm đồng tâm', 'plants like coconut palms and bamboo that lack lateral meristem and form no annual wood rings') },
      { vi: 'ước lượng từ chu vi', en: 'circumference estimate', note: q('đo chu vi thân cây sống để tính bán kính gần đúng rồi chia cho bề rộng vòng trung bình giả định', 'measuring living trunk girth to find approximate radius and dividing by an assumed ring width') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Cách xác định tuổi cây dựa vào vòng gỗ trên thân', 'How tree rings reveal tree age (Vietnamese)'), url: 'https://www.youtube.com/watch?v=meFCu3GtgYM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How tree rings record age and climate (tiếng Anh)', 'Tree rings age and climate for kids (English)'), url: search('how tree rings tell age and climate for kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Quan sát mặt cắt một gốc cây gỗ vừa bị gió bão quật đổ, con thấy nhiều vòng đồng tâm xen kẽ sáng – sẫm, trong đó có một vòng mảnh bất thường. Theo con, các vòng gỗ này ghi lại điều gì đáng tin cậy nhất?',
          'Looking at a storm-felled wooden stump, you spot concentric light-and-dark rings including one unusually narrow ring. What do these rings most reliably record?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Mặt cắt gốc cây gỗ bên phải có nhiều vòng đồng tâm không đều và một vòng hẹp màu đỏ, kèm sổ ghi chú bên trái.', 'Tree stump cross-section on the right showing uneven concentric rings with one narrow red ring, paired with a note card on the left.')
        },
        prompt: q('Các vòng gỗ đồng tâm trên mặt cắt thân cây gỗ cho biết điều gì?', 'What do concentric wood rings on a trunk cross-section tell us?'),
        options: [
          { text: q('Số cành chính đã mọc ra xung quanh thân cây trong suốt đời sống.', 'The count of main branches grown around the trunk over its lifetime.') },
          { text: q('Số lần người trồng cắt tỉa ngọn hoặc bón thêm phân cho gốc mỗi vụ.', 'How many times growers pruned the crown or fertilized the base.') },
          { text: q('Các chu kì sinh trưởng theo mùa và điều kiện nước mưa từng năm.', 'Seasonal growth cycles and yearly rainfall conditions of the tree.') }
        ],
        answer: 2,
        reveal: q(
          'Chuẩn xác! Ở nhiều loài cây gỗ hai lá mầm nơi có mùa rõ rệt, mô phân sinh bên thường tạo một vòng gỗ mỗi năm, và bề rộng vòng phản ánh lượng nước, ánh sáng năm đó.',
          'Spot on! In many woody dicots where seasons contrast clearly, lateral meristem usually adds one ring per year whose width reflects that year’s water and light.'
        )
      },
      explore: {
        intro: q(
          'Quan sát mặt cắt thân cây đổ năm 2026 gồm 6 vòng gỗ (từ trong ra ngoài): dự đoán năm đầu tiên cây bắt đầu tạo vòng để mở khóa số đo bề rộng, rồi kéo thanh năm so sánh từng vòng với biểu đồ mưa.',
          'Inspect a 6-ring stump felled in 2026: predict the first year the tree began forming rings to unlock exact widths, then slide across years to compare rings with rainfall.'
        ),
        widget: 'b7-tree-rings/tree-ring-lab',
        tasks: [
          { id: 'predict-start', auto: true, text: q('Cây đổ năm 2026 có 6 vòng gỗ; dự đoán năm tạo vòng gỗ đầu tiên để mở khóa số đo bề rộng.', 'The tree fell in 2026 with 6 rings; predict the year of its first ring to unlock ring widths.') },
          { id: 'inspect-years', auto: true, text: q('Kéo thanh chọn ít nhất 4 năm khác nhau từ 2021 đến 2026 để so sánh vòng gỗ và lượng mưa.', 'Slide through at least 4 years from 2021 to 2026 to compare wood rings and rainfall.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách vòng gỗ hình thành và cách ước lượng tuổi cây sống', 'How wood rings form and how to estimate living-tree age'),
            items: [
              {
                svg: figWhyMeristem(),
                alt: q('Thanh cắt ngang bán kính từ tâm ra lớp gỗ mới nằm ngay dưới lớp vỏ do mô phân sinh bên tạo thành.', 'Radial slice from pith to new wood formed right beneath the bark by lateral meristem.'),
                text: q('Mô phân sinh bên đắp lớp gỗ mới bọc ngoài lớp cũ, giúp thân tăng chiều ngang theo chu kì mùa.', 'Lateral meristem adds new wood layers outside older ones, thickening the trunk seasonally.')
              },
              {
                svg: figWhyEstimate(),
                alt: q('Quy trình 3 bước đo chu vi C, tính bán kính r và ước lượng tuổi cây sống kèm sai số gần đúng.', 'Three-step strip measuring circumference C, finding radius r, and estimating living-tree age with tolerance.'),
                text: q('Đo chu vi C tính bán kính r để ước tuổi cây sống; kết quả thường lệch nhẹ đếm thật.', 'Measuring girth C gives radius r to estimate living-tree age, slightly differing from real counts.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý: không phải loài cây hay vùng khí hậu nào cũng tạo vòng gỗ rõ như nhau; cần xét đặc điểm giải phẫu và môi trường sống của cây.',
              'Note: ring clarity varies by plant group and climate; always consider trunk anatomy and local growing conditions.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7tr-w1',
              type: 'mcq',
              prompt: q('Trên mặt cắt ngang gốc một cây gỗ hai lá mầm nhiều năm tuổi, vòng gỗ nào được hình thành sớm nhất?', 'On the cross-section of a mature woody dicot stump, which wood ring formed earliest?'),
              options: [
                { text: q('Vòng nằm sát lớp vỏ ngoài vì vỏ tiếp xúc trực tiếp với nắng mưa.', 'The ring right under the bark because bark faces rain and sunlight.'), feedback: q('Vòng sát vỏ là lớp gỗ mới tạo gần nhất nên trẻ nhất, không phải già nhất.', 'The ring beneath the bark is the most recently added, making it the youngest.') },
                { text: q('Vòng nằm ở chính giữa bán kính vì gỗ mọc đều cả hai phía.', 'The ring halfway along the radius because wood grows both ways.'), feedback: q('Mô phân sinh bên nằm sát vỏ chỉ đắp thêm lớp gỗ mới ở phía ngoài lõi cũ.', 'Lateral meristem sits just under the bark and adds new wood outside older wood.') },
                { text: q('Vòng nằm trong cùng sát tâm vì các lớp gỗ mới đắp bọc ngoài.', 'The innermost ring near the pith because new wood wraps outside.'), correct: true, feedback: q('Chính xác! Mỗi năm lớp gỗ mới đắp ra phía ngoài, giữ vòng năm đầu đời nằm sâu nhất ở tâm.', 'Correct! Each new year’s wood wraps outside older wood, keeping the first year at the center.') },
                { text: q('Vòng có màu sẫm và dày nhất bất kể nằm gần tâm hay gần vỏ cây.', 'Whichever ring is darkest and thickest regardless of its location.'), feedback: q('Độ dày và màu sắc phản ánh thời tiết năm đó chứ không quyết định vòng nào già hơn.', 'Width and shade reflect weather conditions rather than which ring formed earliest.') }
              ],
              explain: q('Mô phân sinh bên tạo các lớp gỗ mới bọc phía ngoài lớp gỗ cũ, nên vòng trong cùng sát tâm là vòng già nhất.', 'Lateral meristem builds new wood outside older layers, so the innermost ring near the center is oldest.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Ba tầng kiến thức: mô phân sinh bên, đo chu vi cùng biểu đồ lượng mưa, và giới hạn theo khí hậu cùng nhóm thực vật.', 'Three layers: lateral meristem, circumference plus rainfall charts, and limits by climate and plant group.')
        },
        keyPoints: [
          {
            svg: figKpCard(GREEN, '#f0fdf4', 'Mô phân sinh bên tạo gỗ', 'Lateral meristem builds wood'),
            alt: q('Mô phân sinh bên tạo các lớp gỗ mới giúp thân tăng chiều ngang.', 'Lateral meristem adds new wood layers that thicken the trunk.'),
            text: q('Mô phân sinh bên tạo các lớp gỗ mới.', 'Lateral meristem adds new wood layers.')
          },
          {
            svg: figKpCard(BLUE, '#eff6ff', 'Bề rộng thay đổi theo năm', 'Width varies year by year'),
            alt: q('Bề rộng vòng gỗ thay đổi theo điều kiện sinh trưởng từng năm.', 'Wood ring widths vary with yearly growing conditions.'),
            text: q('Bề rộng vòng gỗ thay đổi theo từng năm.', 'Wood ring widths vary from year to year.')
          },
          {
            svg: figKpCard(AMBER, '#fffbeb', 'Ước lượng chu vi & giới hạn', 'Girth estimate & limits'),
            alt: q('Đo chu vi giúp ước lượng tuổi cây sống kèm sai số giả định.', 'Measuring girth helps estimate a living tree’s age with tolerances.'),
            text: q('Đo chu vi giúp ước lượng tuổi cây sống.', 'Girth helps estimate a living tree’s age.')
          }
        ],
        links: [
          {
            lesson: 'b7-growth',
            note: q('Ôn lại mô phân sinh đỉnh, mô phân sinh bên và mô phân sinh lóng ở thực vật (KHTN 7 Bài 36).', 'Review apical, lateral, and intercalary meristems in Science 7 Lesson 36.')
          },
          {
            lesson: 'm7-data',
            note: q('Ôn lại cách đọc biểu đồ cột và phân tích dữ liệu thực tế trong Toán 7.', 'Review reading bar charts and analyzing real data in Maths 7.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b7tr-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nhìn mặt cắt gốc cây xà cừ, Minh bảo: "Vòng gỗ sát vỏ ngoài là vòng già nhất vì chu vi nó to và dài nhất!" Nhận định của Minh sai ở điểm nào?',
              'Looking at a mahogany stump, Minh claims: "The ring right next to the bark is the oldest because its perimeter is the biggest!" What is wrong with Minh’s claim?'
            ),
            options: [
              { text: q('Vòng ngoài chỉ to hơn vì bọc ngoài gỗ cũ, còn nó mọc sau cùng nên trẻ nhất.', 'The outer ring is larger because it wraps older wood, so it grew last.'), correct: true, feedback: q('Chính xác! Chu vi lớn hơn do nằm ngoài cùng, còn tuổi của nó lại trẻ nhất trong thân cây.', 'Correct! Its perimeter is larger because it wraps everything inside, making it the youngest wood.') },
              { text: q('Vòng ngoài cùng chỉ là lớp vỏ chết khô nên không chứa tế bào gỗ nào cả.', 'The outermost ring is only dead dry bark containing no wood cells at all.'), feedback: q('Lớp gỗ sát dưới vỏ vẫn là mạch gỗ mới hình thành, không phải vỏ chết.', 'The wood ring right under the bark is newly formed living xylem, not dead bark.') },
              { text: q('Tất cả các vòng gỗ trong thân cây đều xuất hiện cùng lúc khi hạt nảy mầm.', 'All wood rings in the trunk appear simultaneously when the seed sprouts.'), feedback: q('Vòng gỗ tích lũy dần qua từng năm nhờ hoạt động của mô phân sinh bên.', 'Wood rings accumulate gradually year by year via lateral meristem.') },
              { text: q('Mọi vòng gỗ đều rộng bằng nhau nên không thể phân biệt vòng già hay trẻ.', 'Every wood ring has equal width, so old and young rings look identical.'), feedback: q('Tuổi vòng gỗ phân biệt bằng vị trí từ tâm ra vỏ (tâm già nhất, sát vỏ trẻ nhất), không cần dựa vào độ rộng bằng nhau.', 'Ring age is determined by position from center to bark (center oldest, bark youngest).') }
            ],
            explain: q('Vòng sát vỏ có chu vi lớn nhất vì bọc ngoài toàn bộ gỗ cũ, nhưng chính nó là vòng trẻ nhất.', 'The outermost ring has the largest circumference because it wraps older wood, making it the youngest ring.')
          },
          {
            id: 'b7tr-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một cây thông sống ở vùng có bốn mùa rõ rệt bị đổ vào năm 2026. Khi đếm trên mặt cắt gốc, người ta ghi nhận 18 vòng gỗ rõ nét. Ước tính cây được trồng vào khoảng năm nào?',
              'A pine tree in a four-season region fell in 2026. Counting its stump reveals 18 clear annual rings. Around what year was the tree planted?'
            ),
            answer: 2008,
            unit: q('năm', 'year'),
            wrongFeedback: q('Lấy năm cây đổ trừ số vòng gỗ: 2026 − 18 = 2008.', 'Subtract counted rings from the felling year: 2026 − 18 = 2008.'),
            explain: q('Mỗi vòng ứng với xấp xỉ 1 năm sinh trưởng nên năm trồng ước tính là 2026 − 18 = 2008. Vòng đầu tiên là năm 2009; năm trồng là năm trước đó: 2008.', 'Each ring represents roughly 1 year of growth, so 2026 − 18 = 2008. First ring is 2009; planting year is the year before: 2008.')
          },
          {
            id: 'b7tr-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'So sánh một cây gỗ cùng loài trồng ở vùng ôn đới có mùa đông lạnh rõ với cây trồng ở vùng nhiệt đới mưa đều quanh năm, đặc điểm vòng gỗ sẽ khác nhau thế nào?',
              'Comparing the same woody species grown in a cold-winter temperate climate versus a steady-rain tropical climate, how do their wood rings differ?'
            ),
            options: [
              { text: q('Cây ở vùng nhiệt đới không tăng đường kính thân vì thiếu mùa đông lạnh.', 'The tropical tree never thickens its trunk because it lacks cold winters.'), feedback: q('Cây nhiệt đới vẫn tăng đường kính mạnh nhờ mô phân sinh bên; chỉ là ranh giới vòng thường kém rõ hơn.', 'Tropical trees still thicken vigorously via lateral meristem; their ring boundaries are simply fainter.') },
              { text: q('Cây ở vùng nhiệt đới thường có ranh giới vòng gỗ mờ và khó tách năm hơn.', 'The tropical tree often has fainter, harder-to-separate annual ring lines.'), correct: true, feedback: q('Đúng rồi! Mưa ấm đều quanh năm làm cây sinh trưởng liên tục hơn nên ít tạo đường ranh giới đậm giữa hai năm.', 'Right! Steady warmth and rain allow continuous growth, leaving fainter boundaries between years.') },
              { text: q('Cây ở vùng nhiệt đới luôn tạo đúng gấp đôi số vòng gỗ mỗi năm bất kể mưa.', 'The tropical tree always builds exactly twice as many rings every year.'), feedback: q('Không có quy luật luôn gấp đôi; nhiều cây nhiệt đới thậm chí khó nhận ra ranh giới vòng rõ rệt.', 'There is no doubling rule; many tropical trees show faint or indistinct rings.') },
              { text: q('Cả hai cây đều có vòng gỗ sắc nét như nhau vì chỉ phụ thuộc vào kiểu gen.', 'Both trees show equally sharp rings because clarity depends on genetics.'), feedback: q('Độ rõ và bề rộng vòng gỗ phụ thuộc rất mạnh vào sự tương phản mùa của khí hậu nơi cây sống.', 'Ring clarity and width strongly depend on seasonal climate contrasts where the tree grows.') }
            ],
            explain: q('Ở vùng nhiệt đới mưa đều quanh năm, tốc độ sinh trưởng ít bị ngắt quãng nên ranh giới vòng gỗ thường kém rõ hơn vùng ôn đới.', 'Steady tropical rainfall allows continuous growth, so ring boundaries are often less distinct than in temperate regions.')
          },
          {
            id: 'b7tr-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Hai biểu đồ thanh ngang số liệu giả định giai đoạn 2015 đến 2019 đối chiếu bề rộng vòng gỗ tính bằng mm và lượng mưa năm.', 'Two horizontal bar charts of assumed data from 2015 to 2019 comparing ring width in mm and annual rainfall.')
            },
            prompt: q(
              'Ghép Sinh học và Toán học từ hai biểu đồ số liệu giả định (2015–2019): nhận xét nào dưới đây khớp chính xác với biểu đồ?',
              'Linking Biology and Maths from both assumed-data charts (2015–2019): which statement matches the charts accurately?'
            ),
            options: [
              { text: q('Năm 2017 mưa ít nhất (850 mm) ứng đúng với vòng gỗ hẹp nhất (2 mm).', 'Driest 2017 (850 mm) matches the narrowest wood ring (2 mm) clearly.'), correct: true, feedback: q('Chính xác! Cột đỏ năm 2017 tụt xuống 850 mm ứng với vòng 2 mm, còn năm 2019 đạt 2100 mm ứng với vòng 6 mm.', 'Correct! The red 2017 bar drops to 850 mm with a 2 mm ring, while wet 2019 (2100 mm) yields a 6 mm ring.') },
              { text: q('Năm 2015 và 2019 có lượng mưa bằng nhau nên bề rộng vòng bằng nhau.', '2015 and 2019 had equal rainfall, producing identical wood ring widths.'), feedback: q('Năm 2015 mưa 1600 mm (vòng 4 mm), còn năm 2019 mưa 2100 mm (vòng 6 mm).', '2015 had 1600 mm rain (4 mm ring) while 2019 had 2100 mm (6 mm ring).') },
              { text: q('Lượng mưa càng cao thì vòng gỗ càng hẹp lại do rễ cây bị ngập úng dài.', 'Higher rainfall produced narrower rings because roots stayed waterlogged.'), feedback: q('Dữ liệu cho thấy năm mưa cao (2100 mm) lại tạo vòng gỗ rộng nhất (6 mm).', 'The chart shows the wettest year (2100 mm) produced the widest ring (6 mm).') },
              { text: q('Bề rộng vòng gỗ của mọi năm đều rộng bằng nhau bất kể lượng mưa đổi.', 'Ring width stayed equal every year regardless of rainfall changes.'), feedback: q('Năm 2017 bề rộng giảm mạnh từ 5 mm xuống 2 mm đúng lúc lượng mưa sụt giảm xuống 850 mm.', 'In 2017 ring width dropped sharply from 5 mm to 2 mm right when rainfall fell to 850 mm.') }
            ],
            explain: q('Theo số liệu giả định 2015–2019, năm 2017 mưa ít nhất (850 mm) khớp vòng hẹp nhất (2 mm) và năm 2019 mưa nhiều nhất (2100 mm) khớp vòng rộng nhất (6 mm).', 'In the assumed 2015–2019 data, driest 2017 (850 mm) matches the narrowest ring (2 mm) and wettest 2019 (2100 mm) matches the widest (6 mm).')
          },
          {
            id: 'b7tr-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao khi cưa ngang thân một cây dừa già, ta không thấy các vòng gỗ năm đồng tâm rõ rệt như ở cây thông hay cây sồi?',
              'Why does a cross-section of an old coconut palm trunk lack clear concentric annual wood rings like a pine or oak tree?'
            ),
            options: [
              { text: q('Vì dừa là thực vật một lá mầm, không có mô phân sinh bên tạo vòng gỗ.', 'Because coconut is a monocot lacking lateral meristem to build rings.'), correct: true, feedback: q('Chuẩn xác! Theo KHTN 7, thực vật một lá mầm (dừa, cau, tre) không có mô phân sinh bên như cây gỗ hai lá mầm hay cây thông.', 'Spot on! Monocots like coconut and bamboo lack the lateral meristem that builds concentric rings in pine or oak.') },
              { text: q('Vì cây dừa cũng có vòng gỗ năm nhưng lớp vỏ dày bên ngoài che kín hết.', 'Because coconut palms form annual rings, except thick bark hides them.'), feedback: q('Kể cả khi cưa ngang thân bóc vỏ, thân dừa và tre chỉ có các bó mạch rải rác chứ không tạo vòng gỗ năm.', 'Even on a clean cut trunk, coconut and bamboo have scattered vascular bundles rather than annual wood rings.') },
              { text: q('Vì cây dừa chỉ sống vài năm ngắn ngủi nên chưa kịp tạo đủ các vòng gỗ.', 'Because coconut palms live only a few years before growing wood rings.'), feedback: q('Cây dừa có thể sống hàng chục năm, nhưng cấu tạo giải phẫu thân không có mô phân sinh bên.', 'Coconut palms can live for decades, yet their stems lack lateral meristem.') },
              { text: q('Vì mọi vòng gỗ của dừa đều rộng bằng nhau nên dính liền thành một khối.', 'Because all coconut wood rings match in width and merge into one block.'), feedback: q('Dừa không hề tạo ra các vòng gỗ đồng tâm theo chu kì năm do không có mô phân sinh bên.', 'Coconut palms do not form concentric annual wood rings at all because they lack lateral meristem.') }
            ],
            explain: q('Cây dừa thuộc nhóm một lá mầm, không có mô phân sinh bên tạo lớp mạch gỗ đồng tâm theo từng năm.', 'Coconut palms are monocots without lateral meristem to form concentric annual wood rings.')
          },
          {
            id: 'b7tr-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Để không phải chặt một cây gỗ sống trong công viên, nhóm học sinh đo chu vi thân cây được C = 157 cm (lấy π ≈ 3,14). Giả định bề rộng vòng gỗ trung bình là 5 mm/năm và bỏ qua độ dày vỏ, ước tính cây khoảng bao nhiêu tuổi?',
              'Without cutting a living park tree, students measure trunk circumference C = 157 cm (use π ≈ 3.14). Assuming 5 mm/year average ring width and ignoring bark, estimate the tree’s age in years.'
            ),
            answer: 50,
            unit: q('tuổi', 'years'),
            wrongFeedback: q('Tính d = 157 / 3,14 = 50 cm → r = 25 cm = 250 mm → 250 / 5 = 50 tuổi.', 'Compute d = 157 / 3.14 = 50 cm → r = 25 cm = 250 mm → 250 / 5 = 50 years.'),
            explain: q('Đường kính d = 157 / 3,14 = 50 cm, bán kính r = 25 cm = 250 mm; chia cho 5 mm/năm được ước lượng khoảng 50 tuổi.', 'Diameter d = 157 / 3.14 = 50 cm, radius r = 25 cm = 250 mm; dividing by 5 mm/year gives ~50 years.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức mô phân sinh bên, dữ liệu khí hậu và sai số ước lượng vào các tình huống ngoài tự nhiên.', 'Apply lateral meristem, climate data, and estimation limits to real-world situations.'),
        questions: [
          {
            id: 'b7tr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong khu rừng ôn đới có gốc cây thông, gốc cây sồi và gốc cây tre già vừa đốn. Cách đếm vòng gỗ đồng tâm phù hợp với những gốc cây nào?',
              'A temperate site has freshly cut stumps of pine, oak, and mature bamboo. Which stumps suit counting concentric wood rings?'
            ),
            options: [
              { text: q('Chỉ phù hợp với gốc thông và sồi (có mô phân sinh bên), không dùng cho tre.', 'Only pine and oak stumps (with lateral meristem), not monocot bamboo.'), correct: true, feedback: q('Đúng rồi! Thông và sồi có mô phân sinh bên tạo vòng gỗ rõ, còn tre là cây một lá mầm thân rỗng không có vòng gỗ năm.', 'Right! Pine and oak form clear rings via lateral meristem, whereas hollow monocot bamboo has no annual wood rings.') },
              { text: q('Chỉ phù hợp với gốc tre vì mỗi đốt tre tương ứng đúng một vòng gỗ năm.', 'Only bamboo stumps because each bamboo node equals one annual ring.'), feedback: q('Đốt tre do mô phân sinh lóng tạo chiều cao, không phải vòng gỗ tăng chiều ngang theo năm.', 'Bamboo nodes grow taller via intercalary meristem, not annual radial wood rings.') },
              { text: q('Phù hợp như nhau cho cả ba gốc vì thông, sồi và tre đều tạo vòng gỗ năm.', 'Equally suitable for all three since pine, oak, and bamboo form rings.'), feedback: q('Tre là thực vật một lá mầm không có mô phân sinh bên nên không tạo vòng gỗ năm đồng tâm.', 'Bamboo is a monocot lacking lateral meristem and forms no annual wood rings.') },
              { text: q('Chỉ phù hợp với gốc cây già trên 50 năm, còn thông trẻ chưa có vòng gỗ.', 'Only for trees over 50 years old, because young pines have no rings yet.'), feedback: q('Cây thông và cây sồi bắt đầu tạo vòng gỗ ngay từ những năm sinh trưởng đầu tiên.', 'Pine and oak trees start forming growth rings from their very first years.') }
            ],
            explain: q('Thông và sồi có mô phân sinh bên tạo vòng gỗ đồng tâm; tre là cây một lá mầm không có vòng gỗ năm.', 'Pine and oak build concentric wood rings via lateral meristem; bamboo is a monocot without annual rings.')
          },
          {
            id: 'b7tr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một cây gỗ công viên từng được ước lượng khoảng 50 tuổi bằng cách đo chu vi (giả định 5 mm/năm). Khi bão làm đổ cây, người ta đếm được đúng 46 vòng gỗ thật. Vì sao kết quả ước lượng lại lệch 4 năm?',
              'A park tree was estimated at 50 years from its girth (assuming 5 mm/year). After a storm felled it, workers counted 46 real rings. Why did the estimate differ by 4 years?'
            ),
            options: [
              { text: q('Vì số π ≈ 3,14 chỉ dùng cho hình tròn trên giấy chứ không dùng cho cây.', 'Because π ≈ 3.14 works only for drawn circles and never for trunks.'), feedback: q('Công thức chu vi vẫn xấp xỉ tốt tiết diện thân; sai lệch chủ yếu đến từ giả định bề rộng vòng cố định và độ dày vỏ.', 'Circumference still approximates a trunk well; the gap comes from varying ring widths and bark thickness.') },
              { text: q('Vì vòng ngoài cùng già nhất nên đo bên ngoài vỏ luôn thừa thêm 4 năm.', 'Because the outer ring is oldest, measuring around bark adds 4 years.'), feedback: q('Vòng ngoài cùng là vòng trẻ nhất, còn sai số là do bề rộng vòng thay đổi theo năm và bề dày lớp vỏ.', 'The outermost ring is the youngest; the gap comes from varying annual widths and bark thickness.') },
              { text: q('Vì bề rộng vòng thực tế đổi theo mưa nắng và vỏ, không cố định 5 mm/năm.', 'Because ring width shifts with rain and bark, not a fixed 5 mm/year.'), correct: true, feedback: q('Chuẩn xác! Những năm mưa thuận vòng rộng hơn 5 mm cộng thêm bề dày lớp vỏ khiến ước lượng chu vi lệch nhẹ so với đếm vòng thật.', 'Spot on! Wider rings in wet years plus bark thickness make girth estimates differ slightly from real ring counts.') },
              { text: q('Vì mọi vòng gỗ đều rộng hệt 5 mm nên sai số chỉ do đặt thước dây nghiêng.', 'Because every ring is strictly 5 mm wide, so only tape tilt causes error.'), feedback: q('Vòng gỗ thực tế thay đổi theo thời tiết từng năm chứ không bao giờ rộng bằng nhau cố định 5 mm/năm.', 'Real rings vary with yearly weather and are never fixed at an identical 5 mm/year.') }
            ],
            explain: q('Ước lượng từ chu vi dùng giả định bề rộng vòng trung bình cố định và bỏ qua lớp vỏ, nên luôn có sai số nhẹ so với đếm vòng thật.', 'Circumference estimates assume constant ring width and ignore bark, so they naturally differ slightly from counted rings.')
          },
          {
            id: 'b7tr-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Các nhà khoa học khí hậu xem hai gốc thông ở cùng một cánh rừng: cả hai đều có 3 vòng gỗ liên tiếp rất hẹp nằm cách vỏ ngoài 10 vòng. Dữ liệu trùng khớp này gợi ý điều gì hợp lí nhất?',
              'Climate scientists inspect two pine stumps from the same forest: both show 3 consecutive narrow rings located 10 rings inward from the bark. What does this matching pattern suggest?'
            ),
            options: [
              { text: q('Cả hai cây bị cùng một loài sâu ăn lá cắn đúng một bên cành trong 10 năm.', 'Both trees were chewed on one side by the same insect for 10 years.'), feedback: q('Ba vòng hẹp đồng bộ quanh cả thân ở nhiều cây là dấu hiệu thời tiết chung của cả khu rừng.', 'Three synchronized narrow rings across multiple trees point to shared forest-wide weather.') },
              { text: q('Khu rừng từng gặp đợt hạn hán kéo dài ~3 năm vào khoảng 10 năm trước đó.', 'The forest likely faced a ~3-year drought about 10 years before felling.'), correct: true, feedback: q('Tuyệt vời! Chuỗi vòng hẹp khớp vị trí từ vỏ ở nhiều cây cùng rừng là bằng chứng mạnh của một đợt khí hậu khắc nghiệt chung.', 'Great! Synchronized narrow rings at the same count from the bark across trees point to a shared climate stress.') },
              { text: q('Hai cây thông chắc chắn nảy mầm cùng ngày và có tổng số tuổi bằng hệt nhau.', 'Both pines definitely sprouted on the same day with identical ages.'), feedback: q('Hai cây khác tuổi vẫn cùng ghi lại một đợt hạn hán ở cùng khoảng cách tính từ vỏ ngoài.', 'Trees of different total ages still record the same drought at the same ring count from the bark.') },
              { text: q('Vòng hẹp chỉ do hai cây đứng gần nhau nên không liên quan tới thời tiết.', 'Narrow rings came solely from crowding and have no link to weather.'), feedback: q('Cạnh tranh ánh sáng diễn ra kéo dài chứ không tạo đúng 3 vòng hẹp đồng loạt rồi rộng lại như nhau.', 'Crowding persists over many years rather than causing an identical 3-year dip and recovery.') }
            ],
            explain: q('Chuỗi 3 vòng hẹp khớp vị trí từ vỏ trên nhiều cây cùng rừng phản ánh một đợt hạn hán hoặc khí hậu bất lợi chung kéo dài khoảng 3 năm.', 'Matching 3-ring dips counted inward from the bark across trees in one forest point to a shared ~3-year dry spell.')
          },
          {
            id: 'b7tr-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Các nhà lâm nghiệp muốn xác định tuổi một cây thông cổ thụ đang sống khỏe trong rừng quốc gia mà không chặt hạ cây. Em hãy nêu cách thực hiện an toàn cho cây và giải thích ngắn gọn vì sao cách đó hiệu quả?',
              'Foresters want to find the age of a healthy ancient pine in a national park without cutting it down. What safe method can they use, and why does it work?'
            ),
            points: [
              q('Dùng ống khoan tăng trưởng lấy lõi gỗ mảnh tới tâm để đếm vòng mà không hại cây.', 'Use an increment borer to take a thin wood core to the pith without harming the tree.'),
              q('Hoặc đo chu vi thân cây, tính bán kính r rồi chia cho bề rộng vòng trung bình.', 'Or measure trunk girth, find radius r, and divide by average ring width.'),
              q('Ước lượng theo chu vi chỉ gần đúng vì bề rộng vòng đổi theo thời tiết và vỏ cây.', 'Girth estimates are approximate because ring width varies with weather and bark.')
            ],
            model: q(
              'Nhà lâm nghiệp dùng ống khoan tăng trưởng lấy lõi gỗ mảnh như bút chì xuyên tới tâm để đếm vòng mà không làm chết cây. Ngoài ra có thể đo chu vi tính bán kính để ước lượng tuổi, nhưng cách này có sai số nhẹ do vỏ cây và thời tiết từng năm.',
              'Foresters use an increment borer to take a pencil-thin core to the pith and count rings without killing the tree. Alternatively, measuring trunk girth gives an approximate age from radius, though bark thickness and yearly weather cause slight error.'
            ),
            explain: q('Có hai cách không chặt cây: lấy lõi gỗ mảnh (chính xác) hoặc đo chu vi ước lượng theo bán kính (gần đúng, có sai số).', 'Two non-destructive methods: taking a thin increment core (accurate) or estimating from trunk girth (approximate).')
          }
        ],
        mission: q(
          'Cầm thước dây đo chu vi một thân cây bóng mát ở sân trường hoặc công viên gần nhà (không làm hại vỏ cây), rồi thử tính bán kính gần đúng bằng công thức r ≈ C / 6,28.',
          'Use a tape measure to gently measure a shade tree’s trunk circumference at school or a park, then calculate its approximate radius via r ≈ C / 6.28.'
        )
      },
      review: {
        cards: [
          { id: 'b7tr-r1', front: q('Bộ phận nào giúp thân cây hai lá mầm tăng chiều ngang và tạo vòng gỗ?', 'Which tissue thickens woody dicot trunks and builds wood rings?'), back: q('Mô phân sinh bên nằm sát dưới vỏ, đắp lớp gỗ mới ở phía ngoài lớp gỗ cũ.', 'Lateral meristem just beneath the bark, adding new wood outside older wood.') },
          { id: 'b7tr-r2', front: q('Trên mặt cắt thân cây gỗ, vòng nào già nhất và vòng nào trẻ nhất?', 'On a trunk cross-section, which ring is oldest and which is youngest?'), back: q('Vòng trong cùng sát tâm gỗ là già nhất; vòng ngoài cùng sát vỏ cây là trẻ nhất.', 'The innermost ring near the pith is oldest; the outermost ring near the bark is youngest.') },
          { id: 'b7tr-r3', front: q('Vòng gỗ hẹp bất thường trên mặt cắt thường phản ánh điều gì?', 'What does an unusually narrow wood ring usually indicate?'), back: q('Năm đó cây gặp điều kiện bất lợi như hạn hán, ít nước mưa nên tốc độ sinh trưởng chậm lại.', 'That year brought stressful conditions such as drought or low rainfall, slowing growth.') },
          { id: 'b7tr-r4', front: q('Vì sao cây dừa và cây tre không có vòng gỗ năm đồng tâm?', 'Why do coconut palms and bamboo lack concentric annual wood rings?'), back: q('Vì chúng là thực vật một lá mầm, không có mô phân sinh bên như cây gỗ hai lá mầm hay cây thông.', 'Because they are monocots without lateral meristem like woody dicots or pine.') },
          { id: 'b7tr-r5', front: q('Làm sao xác định tuổi cây gỗ sống mà không cần chặt hạ cây?', 'How can you find a living tree’s age without cutting it down?'), back: q('Khoan lấy một lõi gỗ mảnh bằng ống khoan tăng trưởng để đếm vòng, hoặc đo chu vi thân để ước lượng gần đúng.', 'Extract a thin wood core with an increment borer to count rings, or estimate approximately from trunk circumference.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

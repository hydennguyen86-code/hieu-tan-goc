/* s3-baby-teeth — Răng sữa và răng vĩnh viễn
 * Liên môn: TNXH 3 (Cơ quan tiêu hoá) × Toán 3 (Nhân chia bảng 4, một phần tư 1/4, đối xứng).
 * Luật 43 Lớp 3: Không dùng %, số thập phân, phân số ngoài 1/2..1/9, không dùng >=, <=.
 * Luật 21 & 76: Mọi KL.svg.t trong hình dùng size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', TEAL = '#0f766e', BLUE = '#2563eb', AMBER = '#b45309', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: 1 góc hàm 5 răng sữa + răng hàm mới mọc phía sau lúc khoảng 6 tuổi */
  function figHook() {
    var s = [
      T(270, 30, 'Một góc hàm lúc khoảng 6 tuổi', 'One mouth corner around age 6', { size: 19, weight: 800, fill: INK }),
      '<rect x="18" y="58" width="504" height="162" rx="12" fill="#ffffff" stroke="#9ec7b6" stroke-width="2"/>',
      '<rect x="38" y="88" width="50" height="58" rx="8" fill="#7fd1ae" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="100" y="88" width="50" height="58" rx="8" fill="#7fd1ae" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="162" y="88" width="50" height="58" rx="8" fill="#7fd1ae" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="224" y="88" width="50" height="58" rx="8" fill="#7fd1ae" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="286" y="88" width="50" height="58" rx="8" fill="#7fd1ae" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="386" y="78" width="84" height="72" rx="10" fill="' + BLUE + '" stroke="#1e40af" stroke-width="2.5"/>',
      T(428, 122, '?', '?', { size: 24, weight: 800, fill: '#ffffff' }),
      T(188, 186, '5 răng sữa chưa rụng', '5 baby teeth still in', { size: 18, weight: 700, fill: TEAL }),
      T(428, 186, 'Răng mới', 'New molar', { size: 18, weight: 700, fill: BLUE })
    ];
    return svgWrap(540, 236, s.join(''));
  }

  /* Why 1: 4 góc hàm bằng nhau (mỗi góc 1/4) (Luật 77: viewBox 400, size >= 21) */
  function figQuarters() {
    var s = [
      T(200, 30, 'Hàm chia 4 góc bằng nhau', 'Mouth splits into 4 corners', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="54" width="182" height="72" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.2"/>',
      '<rect x="206" y="54" width="182" height="72" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="12" y="142" width="182" height="72" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="206" y="142" width="182" height="72" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      T(103, 92, '1 góc = 1/4', '1 corner = 1/4', { size: 21, weight: 800, fill: AMBER }),
      T(297, 92, 'Trên phải', 'Upper right', { size: 21, weight: 700, fill: TEAL }),
      T(103, 180, 'Dưới trái', 'Lower left', { size: 21, weight: 700, fill: TEAL }),
      T(297, 180, 'Dưới phải', 'Lower right', { size: 21, weight: 700, fill: TEAL })
    ];
    return svgWrap(400, 232, s.join(''));
  }

  /* Why 2: So sánh 20 răng sữa và 32 răng vĩnh viễn (Luật 77: viewBox 400, size >= 21) */
  function figCompareSets() {
    var s = [
      T(200, 30, 'Nhân 4 để biết tổng số răng', 'Multiply by 4 for all teeth', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="54" width="376" height="74" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      T(200, 92, 'Răng sữa: 4 × 5 = 20', 'Baby: 4 × 5 = 20', { size: 21, weight: 800, fill: TEAL }),
      '<rect x="12" y="142" width="376" height="74" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 180, 'Vĩnh viễn: 4 × 8 = 32', 'Grown-up: 4 × 8 = 32', { size: 21, weight: 800, fill: BLUE })
    ];
    return svgWrap(400, 232, s.join(''));
  }

  /* Connect: 3 góc đủ 5 răng, 1 góc rụng 2 răng còn 3 răng */
  function figConnect() {
    var s = [
      T(270, 30, 'Hàm răng sữa của bé Hoa hôm nay', 'Hoa’s baby teeth today', { size: 19, weight: 800, fill: INK }),
      '<rect x="20" y="58" width="240" height="76" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="280" y="58" width="240" height="76" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="20" y="150" width="240" height="76" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.2"/>',
      '<rect x="280" y="150" width="240" height="76" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      T(140, 96, 'Trên trái: 5 răng', 'Upper left: 5', { size: 18, weight: 700, fill: TEAL }),
      T(400, 96, 'Trên phải: 5 răng', 'Upper right: 5', { size: 18, weight: 700, fill: TEAL }),
      T(140, 188, 'Dưới trái: còn 3', 'Lower left: 3 left', { size: 18, weight: 800, fill: AMBER }),
      T(400, 188, 'Dưới phải: 5 răng', 'Lower right: 5', { size: 18, weight: 700, fill: TEAL })
    ];
    return svgWrap(540, 244, s.join(''));
  }

  /* Summary map: 3 cột ngang trung tính (Luật 52, 61, 73, 76) */
  function figSummaryMap() {
    var s = [
      T(290, 30, 'Bản đồ: Răng sữa, Răng vĩnh viễn & Bảng nhân 4', 'Map: Baby Teeth, Grown-up Teeth & ×4', { size: 19, weight: 800, fill: INK }),
      '<rect x="16" y="62" width="174" height="162" rx="12" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      '<rect x="203" y="62" width="174" height="162" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      '<rect x="390" y="62" width="174" height="162" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(103, 98, 'Răng sữa', 'Baby teeth', { size: 18, weight: 800, fill: TEAL }),
      T(103, 148, '4 × 5 = 20', '4 × 5 = 20', { size: 18, weight: 800, fill: INK }),
      T(103, 194, 'Hàm trẻ nhỏ', 'Young child', { size: 18, weight: 700, fill: SLATE }),
      T(290, 98, 'Vĩnh viễn', 'Grown-up', { size: 18, weight: 800, fill: BLUE }),
      T(290, 148, '4 × 8 = 32', '4 × 8 = 32', { size: 18, weight: 800, fill: INK }),
      T(290, 194, 'Hàm người lớn', 'Adult jaw', { size: 18, weight: 700, fill: SLATE }),
      T(477, 98, 'Răng 6 tuổi', 'Age-6 molar', { size: 18, weight: 800, fill: AMBER }),
      T(477, 148, 'Ở phía sau', 'At the back', { size: 18, weight: 800, fill: INK }),
      T(477, 194, 'Xem vị trí', 'Check position', { size: 18, weight: 700, fill: SLATE })
    ];
    return svgWrap(580, 240, s.join(''));
  }

  /* KeyPoint card: thẻ bo tròn có chấm màu ở đỉnh (Luật 52, 76) */
  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 460 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="16" width="436" height="92" rx="18" fill="' + bg + '" stroke="' + st + '" stroke-width="2.4"/>' +
      '<circle cx="230" cy="16" r="10" fill="' + st + '"/>' +
      T(230, 58, vi, en, { size: 19, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 's3-baby-teeth',
    version: 1,
    minutes: 25,
    summary: q(
      'Bé 6 tuổi mọc thêm chiếc răng hàm phía sau mà chưa rụng răng sữa nào — đó là răng gì và cả miệng có bao nhiêu răng?',
      'A 6-year-old grows a new back molar without losing any baby tooth — what tooth is it, and how many teeth fill a mouth?'
    ),
    terms: [
      { vi: 'răng sữa', en: 'baby teeth (milk teeth)', note: q('bộ răng đầu tiên ở trẻ nhỏ, thường đủ 20 chiếc khi khoảng 3 tuổi rồi thay dần', 'first set of teeth in young children, usually 20 teeth by about age 3') },
      { vi: 'răng vĩnh viễn', en: 'grown-up teeth (permanent teeth)', note: q('bộ răng theo ta suốt đời, thường tối đa 32 chiếc kể cả răng khôn và mất đi sẽ không mọc lại', 'teeth that stay for life, usually up to 32 including wisdom teeth; lost ones do not grow back') },
      { vi: 'răng hàm 6 tuổi', en: 'six-year molar', note: q('răng hàm vĩnh viễn đầu tiên mọc thêm ở phía sau dãy răng sữa lúc khoảng 6 tuổi, không thay răng sữa nào', 'first grown-up molar growing behind the baby teeth around age 6 without replacing a baby tooth') },
      { vi: 'một phần tư (1/4) cung hàm', en: 'one quarter (1/4) of the mouth', note: q('cung hàm đối xứng trái–phải chia thành 4 góc bằng nhau: trên trái, trên phải, dưới trái, dưới phải', 'the symmetric mouth split into 4 equal corners: upper left, upper right, lower left, lower right') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thứ tự thay răng sữa diễn ra thế nào?', en: 'In what order do baby teeth fall out?' }, url: 'https://www.youtube.com/watch?v=OllBx7cmPe8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Thay răng sữa ở trẻ: điều bố mẹ nên biết (bác sĩ)', en: 'Losing baby teeth: what parents should know (doctor)' }, url: 'https://www.youtube.com/watch?v=homEJXKi1l8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: So sánh răng sữa và răng người lớn', 'Search video: Baby teeth vs adult teeth for kids (English)'), url: search('baby teeth vs adult teeth kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm video tiếng Anh: Cách chải sạch răng hàm phía sau cho bé', 'Search video: How to brush back molars for kids (English)'), url: search('how to brush back molars kids dental care') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Khoảng 6 tuổi, bé Nam soi gương và thấy phía sau cùng của hàm dưới vừa nhú lên một chiếc răng mới, dù cả 5 chiếc răng sữa ở góc hàm đó vẫn còn nguyên chưa cái nào rụng.',
          'Around age 6, Nam looks in the mirror and spots a brand-new tooth coming in at the very back of his lower jaw, even though all 5 baby teeth in that corner are still in place.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Một góc hàm có đủ 5 răng sữa màu xanh lá và một chiếc răng hàm mới màu xanh dương mọc thêm ở phía sau.', 'One mouth corner with 5 green baby teeth and a new blue molar growing at the back.')
        },
        prompt: q('Chiếc răng hàm mới mọc thêm ở phía sau đó là răng gì?', 'What kind of tooth is that new back molar?'),
        options: [
          { text: q('Là răng sữa mọc muộn, vài năm nữa sẽ rụng để thay răng khác.', 'A late baby tooth that will fall out in a few years.') },
          { text: q('Là răng hàm vĩnh viễn mọc thêm phía sau, không thay răng sữa nào.', 'A grown-up molar growing extra behind the baby teeth.') },
          { text: q('Là chiếc răng sữa bị đẩy lùi ra phía sau để nhường chỗ cho răng cửa.', 'A baby tooth pushed to the back to make room for front teeth.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Răng hàm mọc lúc khoảng 6 tuổi là răng vĩnh viễn mọc thêm ở phía sau cùng. Nó theo ta suốt đời nên cần chải sạch ngay từ khi mới nhú.',
          'Spot on! The molar arriving around age 6 is a grown-up tooth growing in extra at the back. It stays for life, so brush it well right away.'
        )
      },
      explore: {
        intro: q(
          'Cung hàm đối xứng trái–phải và chia thành 4 góc bằng nhau (mỗi góc là 1/4). Hãy đoán trước có bao nhiêu răng vĩnh viễn mọc thay chỗ răng sữa, rồi tự bấm thay răng sữa và mọc thêm răng hàm phía sau.',
          'The mouth mirrors left to right and splits into 4 equal corners (1/4 each). Predict how many grown-up teeth replace baby teeth, then tap to replace a baby tooth and grow a back molar.'
        ),
        widget: 's3-baby-teeth/dental-arch',
        tasks: [
          { id: 'predict-replace', auto: true, text: q('Đoán trong 32 răng vĩnh viễn có bao nhiêu chiếc mọc thay đúng chỗ của răng sữa cũ.', 'Predict how many of the 32 grown-up teeth replace old baby teeth.') },
          { id: 'explore-arch', auto: true, text: q('Tô 1/4 cung hàm, bấm thay ít nhất 1 răng sữa (ô xanh lá) và mọc thêm 1 răng hàm phía sau (ô trống).', 'Shade 1/4 of the mouth, replace at least 1 baby tooth (green), and grow 1 extra back molar (empty slot).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đếm răng nhanh nhờ 4 góc hàm bằng nhau', 'Counting teeth quickly with 4 equal corners'),
            items: [
              {
                svg: figQuarters(),
                alt: q('Cung hàm chia đều thành 4 góc bằng nhau, mỗi góc là 1 phần 4 cung hàm.', 'The mouth splits evenly into 4 equal corners, each being one quarter.'),
                text: q('Cung hàm đối xứng trái–phải, chia đều thành 4 góc (1/4).', 'The mouth mirrors left–right into 4 equal quarters (1/4).')
              },
              {
                svg: figCompareSets(),
                alt: q('Bộ răng sữa có 4 nhân 5 bằng 20 chiếc; bộ răng vĩnh viễn có 4 nhân 8 bằng 32 chiếc.', 'Baby set has 4 times 5 equals 20 teeth; grown-up set has 4 times 8 equals 32 teeth.'),
                text: q('Răng sữa có 20 chiếc; răng vĩnh viễn tối đa 32 chiếc.', '20 baby teeth; up to 32 grown-up teeth.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Mỗi bạn thay răng sớm muộn hơi khác nhau một chút.',
              'Children lose baby teeth at slightly different ages.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3bt-w1',
              type: 'mcq',
              prompt: q('Bé Mai có 20 răng sữa chia đều 4 góc. Một góc (1/4) có mấy răng?', 'Mai has 20 baby teeth in 4 equal corners. How many sit in 1/4?'),
              options: [
                { text: q('5 chiếc răng vì lấy 20 chia đều cho 4 góc được 5.', '5 teeth because 20 divided evenly among 4 corners equals 5.'), correct: true, feedback: q('Chuẩn! 1/4 của 20 chiếc là 20 : 4 = 5 chiếc răng ở mỗi góc hàm.', 'Spot on! 1/4 of 20 teeth is 20 ÷ 4 = 5 teeth in each corner.') },
                { text: q('4 chiếc răng vì cả miệng được chia làm 4 góc bằng nhau.', '4 teeth because the whole mouth is split into 4 equal corners.'), feedback: q('4 là số góc hàm, không phải số răng trong một góc; ta phải lấy 20 : 4 = 5.', '4 is the number of corners, not teeth per corner; divide 20 ÷ 4 = 5.') },
                { text: q('10 chiếc răng vì một phần tư là toàn bộ hàm trên.', '10 teeth because one quarter means the entire upper jaw.'), feedback: q('Toàn bộ hàm trên là một nửa (1/2) cung hàm, gồm 2 góc (10 răng); còn 1/4 là 1 góc (5 răng).', 'The whole upper jaw is one half (1/2, 10 teeth); one quarter (1/4) is 1 corner (5 teeth).') },
                { text: q('8 chiếc răng vì đó là số răng sữa ở mỗi góc hàm.', '8 teeth because that is how many baby teeth sit in each corner.'), feedback: q('8 là số răng vĩnh viễn tối đa ở mỗi góc của người lớn; bộ răng sữa chỉ có 5 chiếc mỗi góc.', '8 is the adult maximum per corner; baby teeth have 5 per corner.') }
              ],
              explain: q('Chia đều 20 chiếc răng sữa vào 4 góc bằng nhau thì mỗi góc (1/4 cung hàm) có 20 : 4 = 5 chiếc.', 'Splitting 20 baby teeth evenly into 4 corners gives 20 ÷ 4 = 5 teeth per quarter.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ 3 cột: răng sữa 20 chiếc, răng vĩnh viễn 32 chiếc và răng 6 tuổi ở phía sau.', 'Three-column map: 20 baby teeth, 32 grown-up teeth, and the age-6 back molar.')
        },
        keyPoints: [
          {
            svg: figKpCard('#f0fdfa', TEAL, '4 góc bằng nhau (1/4)', '4 equal quarters (1/4)'),
            alt: q('Cung hàm đối xứng chia thành 4 góc bằng nhau.', 'Symmetric mouth split into 4 equal corners.'),
            text: q('Cung hàm chia đều 4 góc.', 'Mouth splits into 4 equal corners.')
          },
          {
            svg: figKpCard('#eff6ff', BLUE, '20 sữa → 32 vĩnh viễn', '20 baby → 32 grown-up'),
            alt: q('Bộ răng tăng từ 20 răng sữa lên tối đa 32 răng vĩnh viễn.', 'Teeth grow from 20 baby teeth up to 32 grown-up teeth.'),
            text: q('20 răng sữa; 32 răng vĩnh viễn.', '20 baby; 32 grown-up.')
          },
          {
            svg: figKpCard('#fef3c7', AMBER, 'Chải đều đủ 4 góc hàm', 'Brush all 4 corners evenly'),
            alt: q('Chải răng đều khắp cả 4 góc hàm mỗi ngày.', 'Brush evenly across all 4 corners every day.'),
            text: q('Chải sạch đều cả 4 góc mỗi ngày.', 'Brush all 4 corners cleanly daily.')
          }
        ],
        links: [
          {
            lesson: 's3-digestion',
            note: q('Ôn lại vai trò của răng trong cơ quan tiêu hoá ở bài Tiêu hoá lớp 3.', 'Review how teeth start digestion in Science 3 Digestion.')
          },
          {
            lesson: 'm3-mul-div',
            note: q('Ôn lại bảng nhân 4 và phép chia đều trong Toán 3.', 'Review the 4 times table and equal sharing in Maths 3.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3bt-p1',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'So với bộ răng sữa đầy đủ (20 chiếc), bộ răng vĩnh viễn đầy đủ kể cả răng khôn (32 chiếc) thay đổi thế nào ở mỗi góc hàm?',
              'Compared with a full set of 20 baby teeth, how does each mouth corner change in a full set of 32 grown-up teeth (including wisdom teeth)?'
            ),
            options: [
              { text: q('Mỗi góc hàm tăng thêm 3 răng mới, nên cả 4 góc có thêm 12 chiếc.', 'Each corner gains 3 extra teeth, so all 4 corners add 12 teeth.'), correct: true, feedback: q('Đúng rồi! Mỗi góc tăng từ 5 lên 8 răng (thêm 3 chiếc), cả 4 góc thêm 4 × 3 = 12 chiếc.', 'Right! Each corner grows from 5 to 8 teeth (3 extra), adding 4 × 3 = 12 teeth total.') },
              { text: q('Số răng mỗi góc vẫn giữ đúng 5 chiếc, chỉ là từng chiếc răng to hơn.', 'Each corner still keeps exactly 5 teeth, only each tooth grows larger.'), feedback: q('Ngoài việc thay 20 răng sữa, hàm còn mọc thêm 12 răng hàm ở phía sau (3 chiếc mỗi góc).', 'Besides replacing 20 baby teeth, the jaw grows 12 extra back molars (3 per corner).') },
              { text: q('Chỉ hàm dưới mọc thêm 6 răng mới, còn hàm trên giữ nguyên 10 chiếc.', 'Only the lower jaw adds 6 new teeth while the upper jaw keeps 10.'), feedback: q('Cả hàm trên và hàm dưới đều mọc thêm như nhau: mỗi hàm thêm 6 chiếc (3 trái, 3 phải).', 'Both upper and lower jaws grow extra teeth equally: 6 more in each jaw.') },
              { text: q('Mỗi góc hàm giảm bớt 2 chiếc để các răng mới có đủ chỗ mọc rộng.', 'Each corner loses 2 teeth so the bigger new teeth have room to fit.'), feedback: q('Khi bé lớn lên xương hàm cũng lớn theo nên chứa được nhiều răng hơn (từ 5 lên 8 mỗi góc).', 'As children grow, the jaw grows larger too, fitting more teeth (from 5 up to 8 per corner).') }
            ],
            explain: q('Mỗi góc hàm tăng từ 5 lên 8 chiếc (thêm 3 chiếc), cả 4 góc thêm 4 × 3 = 12 chiếc.', 'Each corner grows from 5 to 8 teeth (3 more), adding 4 × 3 = 12 teeth overall.')
          },
          {
            id: 's3bt-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một bạn 7 tuổi vẫn còn đủ 20 chiếc răng sữa và vừa mọc thêm đủ 4 chiếc răng hàm 6 tuổi (mỗi góc hàm 1 chiếc). Lúc này trong miệng bạn có tất cả bao nhiêu chiếc răng?',
              'A 7-year-old still has all 20 baby teeth and just grew all 4 six-year molars (1 in each corner). How many teeth are in the mouth right now?'
            ),
            answer: 24,
            unit: q('răng', 'teeth'),
            wrongFeedback: q('Răng hàm 6 tuổi mọc thêm ở phía sau không làm rụng răng sữa, nên cộng: 20 + 4 = 24 chiếc.', 'The 6-year molars grow in extra without pushing out baby teeth, so add: 20 + 4 = 24 teeth.'),
            explain: q('4 răng hàm 6 tuổi mọc thêm ở phía sau 20 răng sữa đang có: 20 + 4 = 24 chiếc răng.', 'The 4 six-year molars grow behind the 20 baby teeth: 20 + 4 = 24 teeth.')
          },
          {
            id: 's3bt-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'An nói: "Chiếc răng hàm mới mọc phía sau lúc 6 tuổi cũng là răng sữa, sau này nó sẽ rụng thay răng khác nên lỡ sâu một chút cũng không sao." An sai ở điểm nào?',
              'An says: "The new back molar at age 6 is just a baby tooth that will fall out later, so a little decay is fine." Where is An mistaken?'
            ),
            options: [
              { text: q('Răng hàm 6 tuổi là răng vĩnh viễn không thay nữa, mà răng sữa cũng cần giữ sạch.', 'The 6-year molar is a grown-up tooth for life, and baby teeth need care too.'), correct: true, feedback: q('Chính xác! Răng hàm mọc khoảng 6 tuổi là răng vĩnh viễn theo ta suốt đời, mất không mọc lại; còn răng sữa sâu cũng gây đau.', 'Spot on! The 6-year molar is a permanent tooth for life, and decayed baby teeth can hurt too.') },
              { text: q('Răng hàm 6 tuổi đúng là răng sữa, nhưng nó chỉ rụng khi ta lên 20 tuổi.', 'The 6-year molar really is a baby tooth, except it falls out at age 20.'), feedback: q('Răng hàm 6 tuổi không phải răng sữa mà là răng vĩnh viễn đầu tiên mọc thêm ở phía sau.', 'The 6-year molar is not a baby tooth; it is the first permanent molar growing at the back.') },
              { text: q('Răng hàm 6 tuổi mọc thay cho chiếc răng hàm sữa vừa rụng ở phía trước.', 'The 6-year molar grows to replace a baby molar that just fell out in front.'), feedback: q('Răng hàm 6 tuổi mọc thêm vào khoảng trống phía sau dãy răng sữa, không thay chiếc răng sữa nào.', 'The 6-year molar grows into empty space behind the baby teeth without replacing any baby tooth.') },
              { text: q('Răng hàm 6 tuổi nếu bị sâu nhổ bỏ thì vài tháng sau sẽ tự mọc chiếc mới.', 'If a 6-year molar is pulled out, a brand-new tooth grows back in months.'), feedback: q('Vì là răng vĩnh viễn nên khi mất đi nó sẽ không tự mọc lại chiếc mới.', 'Because it is a grown-up tooth, once lost it will not grow back.') }
            ],
            explain: q('Răng hàm mọc lúc khoảng 6 tuổi là răng vĩnh viễn mọc thêm phía sau, không thay nữa; cả răng sữa lẫn răng vĩnh viễn đều cần chải sạch.', 'The 6-year molar is an extra grown-up tooth that is never replaced; both baby and grown-up teeth need brushing.')
          },
          {
            id: 's3bt-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Bốn góc hàm của bé Hoa: ba góc đủ 5 răng sữa, góc dưới trái vừa rụng 2 răng nên còn 3 chiếc.', 'Hoa’s four mouth corners: three corners have 5 baby teeth each, and the lower left lost 2 so 3 remain.')
            },
            prompt: q(
              'Ghép TNXH 3 và Toán 3: nhìn sơ đồ 4 góc hàm của bé Hoa (3 góc vẫn đủ 5 răng sữa, góc dưới trái vừa rụng 2 răng và chưa mọc răng mới). Hiện tại bé Hoa còn bao nhiêu chiếc răng?',
              'Linking Science 3 and Maths 3: look at Hoa’s 4 mouth corners (3 corners still have 5 baby teeth each; the lower left lost 2 and has 3 left). How many teeth are in her mouth now?'
            ),
            options: [
              { text: q('18 chiếc răng (gồm 3 góc đủ 5 chiếc cộng thêm 3 chiếc còn lại).', '18 teeth (3 full corners of 5 plus the 3 remaining teeth).'), correct: true, feedback: q('Đúng rồi! 3 × 5 = 15 chiếc ở 3 góc đủ, cộng thêm 3 chiếc ở góc dưới trái được 18 chiếc (hoặc 20 − 2 = 18).', 'Correct! 3 × 5 = 15 teeth in three corners plus 3 in the lower left makes 18 teeth (or 20 − 2 = 18).') },
              { text: q('15 chiếc răng (chỉ đếm 3 góc còn đủ 5 răng sữa ở trong miệng).', '15 teeth (counting only the 3 corners that still have 5 baby teeth).'), feedback: q('Con đừng quên cộng thêm 3 chiếc răng vẫn đang còn ở góc dưới trái nhé: 15 + 3 = 18.', 'Do not forget to add the 3 teeth still sitting in the lower-left corner: 15 + 3 = 18.') },
              { text: q('20 chiếc răng (vì trẻ nhỏ lúc nào cũng luôn có đúng 20 chiếc).', '20 teeth (because young children always have exactly 20 teeth).'), feedback: q('Khi đang thay răng, hai chiếc răng sữa vừa rụng chưa mọc răng mới nên số răng giảm đi 2 chiếc còn 18.', 'While losing baby teeth, 2 teeth fell out before new ones arrived, leaving 20 − 2 = 18.') },
              { text: q('16 chiếc răng (vì hai góc hàm dưới lúc nào cũng rụng răng cùng lúc).', '16 teeth (because both lower corners always lose teeth at once).'), feedback: q('Trên sơ đồ góc dưới phải vẫn còn đủ 5 răng, chỉ góc dưới trái rụng 2 răng nên còn 20 − 2 = 18.', 'The chart shows the lower-right corner still has all 5 teeth; only 2 fell out on the left, leaving 18.') }
            ],
            explain: q('Tính theo 4 góc: 3 × 5 + 3 = 18 chiếc răng (hoặc lấy 20 − 2 = 18 chiếc).', 'Counting by corners: 3 × 5 + 3 = 18 teeth (or 20 − 2 = 18 teeth).')
          },
          {
            id: 's3bt-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao dù biết răng sữa sẽ rụng để thay răng vĩnh viễn, ta vẫn phải chải răng sữa thật kĩ mỗi ngày?',
              'Even though baby teeth will fall out for grown-up teeth, why should we still brush baby teeth well every day?'
            ),
            options: [
              { text: q('Để nhai thức ăn tốt, không đau răng và bảo vệ mầm răng vĩnh viễn bên dưới.', 'To chew food well, avoid toothache, and protect the grown-up teeth underneath.'), correct: true, feedback: q('Chuẩn xác! Răng sữa khoẻ giúp bé ăn ngon, nói rõ và giữ chỗ sạch sẽ cho răng vĩnh viễn mọc đều.', 'Spot on! Healthy baby teeth help children eat, speak clearly, and keep clean space for grown-up teeth.') },
              { text: q('Chỉ để hơi thở thơm, còn răng sữa sâu thì chẳng hại gì vì rồi cũng rụng.', 'Only for fresh breath; decayed baby teeth do no harm since they fall out.'), feedback: q('Răng sữa sâu gây đau, khó nhai và có thể hại mầm răng vĩnh viễn bên dưới.', 'Decayed baby teeth hurt, make chewing hard, and can harm the grown-up tooth below.') },
              { text: q('Vì nếu không chải răng sữa thì răng hàm 6 tuổi sẽ không mọc ra phía sau.', 'Because without brushing baby teeth, 6-year molars cannot grow behind them.'), feedback: q('Răng hàm 6 tuổi vẫn mọc phía sau, nhưng vi khuẩn sâu răng sữa có thể lan sang làm sâu cả răng mới mọc.', 'Six-year molars still come in, yet bacteria from decayed baby teeth can spread to them and harm growing teeth.') },
              { text: q('Để răng sữa được chải sạch thì sẽ không bao giờ rụng nữa.', 'So that clean baby teeth never fall out.'), feedback: q('Răng sữa sạch vẫn rụng đúng lúc để răng vĩnh viễn mọc lên.', 'Clean baby teeth still fall out on time for grown-up teeth.') }
            ],
            explain: q('Răng sữa bị sâu gây đau nhức, khó nhai và có thể ảnh hưởng mầm răng vĩnh viễn nằm ngay bên dưới.', 'Decayed baby teeth cause pain, trouble chewing, and can harm the permanent teeth developing underneath.')
          },
          {
            id: 's3bt-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Răng cửa sữa của Lan mới hơi lung lay, nhưng răng vĩnh viễn đã nhú lên ngay phía sau, mọc lệch thành hai hàng. Lan nên làm gì?',
              'Lan’s baby front tooth is only a little loose, but the grown-up tooth has already come up behind it, making two rows. What should Lan do?'
            ),
            options: [
              { text: q('Kệ nó, răng sữa đằng nào cũng tự rụng thôi.', 'Leave it, the baby tooth will fall out anyway.'), feedback: q('Răng sữa chưa rụng có thể làm răng mới mọc lệch mãi; nên đi khám.', 'A baby tooth that stays can keep the new tooth crooked; get it checked.') },
              { text: q('Báo bố mẹ để đưa đi khám nha sĩ sớm.', 'Tell parents so a dentist can check soon.'), correct: true, feedback: q('Đúng rồi! Nha sĩ xem có cần nhổ răng sữa để răng mới mọc thẳng.', 'Right! The dentist checks whether the baby tooth should come out so the new one grows straight.') },
              { text: q('Tự buộc chỉ giật mạnh răng sữa ra ngay.', 'Tie a thread and yank the baby tooth out now.'), feedback: q('Giật mạnh khi răng chưa lỏng dễ đau, chảy máu, hại lợi.', 'Yanking a tooth that is not loose hurts and can harm the gum.') },
              { text: q('Thôi chải chỗ đó cho đỡ đau và đỡ chảy máu.', 'Stop brushing there so it hurts less.'), feedback: q('Không chải thì chỗ đó dễ sâu và viêm lợi hơn.', 'Not brushing there makes decay and sore gums more likely.') }
            ],
            explain: q('Răng vĩnh viễn mọc lên đẩy răng sữa rụng. Nếu răng sữa chưa rụng mà răng mới đã mọc lệch, cần nha sĩ xem.', 'A growing grown-up tooth pushes the baby tooth out. If the new one comes in crooked before that, a dentist should check.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng hiểu biết về răng sữa, răng vĩnh viễn và cách chia 4 góc hàm vào chăm sóc răng hằng ngày.', 'Apply what you learned about baby teeth, grown-up teeth, and 4-corner brushing to everyday care.'),
        questions: [
          {
            id: 's3bt-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi nhắc em gái 6 tuổi chải răng buổi tối, chị Lan nên dặn em đưa bàn chải vào kĩ thêm vùng nào mà trước đây em hay bỏ sót?',
              'When reminding her 6-year-old sister to brush at night, which spot should Lan tell her to reach carefully now?'
            ),
            options: [
              { text: q('Phía sau cùng của cả 4 góc hàm, nơi răng hàm vĩnh viễn mới đang nhú lên.', 'The very back of all 4 corners, where the new grown-up molars are coming in.'), correct: true, feedback: q('Tuyệt vời! Răng hàm 6 tuổi nằm sâu phía sau nên rất dễ đọng thức ăn nếu bàn chải chưa tới tận trong.', 'Great! The 6-year molars sit far back, so food easily collects unless the brush reaches all the way back.') },
              { text: q('Chỉ cần chải thật kĩ các răng cửa phía trước cho trắng sáng khi cười.', 'Only brush the front teeth really well so they look bright when smiling.'), feedback: q('Răng hàm phía sau dùng để nghiền thức ăn rất dễ sâu nên càng cần chải sạch đều mỗi ngày.', 'Back molars crush food and trap crumbs easily, so they need careful brushing every day.') },
              { text: q('Tránh đưa bàn chải chạm vào chiếc răng hàm mới mọc vì sợ lông bàn chải làm mòn.', 'Keep the toothbrush away from the new molar so bristles do not wear it down.'), feedback: q('Chải nhẹ nhàng bằng bàn chải lông mềm giúp làm sạch mảng bám, bảo vệ răng mới mọc chứ không làm hại răng.', 'Gentle brushing with soft bristles removes plaque and protects the new molar.') },
              { text: q('Chỉ cần chải mặt ngoài của răng vì mặt nhai sẽ tự sạch khi ăn cơm và uống nước.', 'Only brush the outer sides because chewing food and drinking water clean the tops.'), feedback: q('Mặt nhai của răng hàm có nhiều rãnh nhỏ rất dễ mắc thức ăn nên phải chải sạch cả mặt ngoài, mặt trong và mặt nhai.', 'Molar chewing tops have tiny grooves that trap food, so brush outer, inner, and chewing sides.') }
            ],
            explain: q('Từ khoảng 6 tuổi, răng hàm vĩnh viễn mọc thêm ở sâu phía sau cả 4 góc hàm nên cần chải kĩ tận trong cùng.', 'From around age 6, permanent molars grow at the very back of all 4 corners and need careful brushing.')
          },
          {
            id: 's3bt-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Minh 7 tuổi thấy một chiếc răng cửa ở hàm dưới bắt đầu lung lay nhẹ, nhưng không bị ngã hay va đập. Điều này có bình thường không và vì sao?',
              'Seven-year-old Minh notices a lower front tooth feeling slightly loose with no bump or fall. Is this normal, and why?'
            ),
            options: [
              { text: q('Bình thường, vì răng cửa sữa đang lung lay để nhường chỗ cho răng vĩnh viễn mọc lên.', 'Normal, because a baby front tooth loosens to make room for the grown-up tooth.'), correct: true, feedback: q('Đúng rồi! Khoảng 6–7 tuổi các răng cửa sữa thường lung lay tự nhiên để thay bằng răng vĩnh viễn.', 'Right! Around ages 6–7 baby front teeth naturally loosen to be replaced by grown-up teeth.') },
              { text: q('Bất thường, vì răng sữa chỉ bắt đầu thay khi trẻ đã học hết bậc tiểu học.', 'Abnormal, because baby teeth only start falling out after primary school.'), feedback: q('Trẻ em thường bắt đầu thay răng cửa sữa từ khoảng 6 tuổi, hoàn toàn bình thường.', 'Children commonly start losing baby front teeth around age 6, which is completely normal.') },
              { text: q('Bất thường, vì chiếc răng cửa đó là răng vĩnh viễn không bao giờ được phép lung lay.', 'Abnormal, because that front tooth is already a permanent tooth that never loosens.'), feedback: q('Ở tuổi 7, răng cửa lung lay tự nhiên chính là răng sữa đang đến lúc thay răng vĩnh viễn.', 'At age 7, a naturally loosening front tooth is a baby tooth making way for a grown-up tooth.') },
              { text: q('Bình thường, nhưng sau khi rụng đi thì chỗ đó sẽ trống mãi không mọc lại răng mới.', 'Normal, except once it falls out that front gap stays empty forever.'), feedback: q('Bên dưới chiếc răng sữa đã có sẵn mầm răng vĩnh viễn chờ mọc lên thay vào đúng chỗ đó.', 'A permanent tooth sits right underneath, ready to grow into that exact spot.') }
            ],
            explain: q('Răng cửa sữa lung lay tự nhiên khoảng 6–7 tuổi là bình thường để răng vĩnh viễn mọc lên thay thế.', 'A baby front tooth naturally loosening around ages 6–7 is normal as the permanent tooth pushes in.')
          },
          {
            id: 's3bt-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Hai bạn cùng 8 tuổi: bạn Nam đã thay 4 chiếc răng sữa, còn bạn Hùng mới thay 2 chiếc. Nhận xét nào sau đây đúng nhất?',
              'Two 8-year-old classmates compare smiles: Nam has lost 4 baby teeth while Hung has lost 2. Which statement is most accurate?'
            ),
            options: [
              { text: q('Cả hai đều bình thường vì mỗi bạn thay răng sớm muộn hơi khác nhau một chút.', 'Both are normal because children lose baby teeth at slightly different paces.'), correct: true, feedback: q('Chính xác! Tốc độ thay răng ở mỗi bạn hơi khác nhau, không bắt buộc phải giống hệt nhau từng chiếc.', 'Spot on! Every child’s tooth-shedding timeline varies a bit; they do not have to match tooth for tooth.') },
              { text: q('Bạn Hùng bị thiếu răng vì mọi trẻ 8 tuổi bắt buộc phải thay đúng 4 chiếc răng sữa.', 'Hung is missing teeth because every 8-year-old must lose exactly 4 baby teeth.'), feedback: q('Không có con số cứng cho từng tháng tuổi; thay sớm hay muộn hơn vài chiếc vẫn rất bình thường.', 'There is no rigid count for every age; being a couple of teeth ahead or behind is normal.') },
              { text: q('Bạn Nam thay nhanh hơn nên lớn lên sẽ có nhiều hơn 32 chiếc răng vĩnh viễn.', 'Nam sheds faster so he will grow more than 32 permanent teeth as an adult.'), feedback: q('Thay răng sớm hơn không làm tăng tổng số răng vĩnh viễn; người lớn vẫn tối đa 32 chiếc.', 'Shedding earlier does not increase the final count; adults still have up to 32 grown-up teeth.') },
              { text: q('Bạn Hùng nên tự nhổ sớm 2 răng sữa còn chắc để đuổi kịp số răng đã thay của Nam.', 'Hung should pull out 2 firm baby teeth early to catch up with Nam’s count.'), feedback: q('Không nên tự nhổ răng sữa còn chắc; hãy để răng tự lung lay tự nhiên hoặc hỏi nha sĩ khi cần.', 'Never pull firm baby teeth early; let them loosen naturally or ask a dentist if unsure.') }
            ],
            explain: q('Mỗi bạn thay răng sớm muộn hơi khác nhau một chút là bình thường, không cần so đo hay tự nhổ răng còn chắc.', 'Children shed baby teeth at slightly different ages, which is normal; never pull firm teeth early.')
          },
          {
            id: 's3bt-a4',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Một bạn bảo: "Răng sữa rồi cũng rụng nên sâu một chút không sao, còn răng vĩnh viễn lỡ gãy thì vài năm sau sẽ mọc lại chiếc mới." Con sẽ giải thích ngắn gọn thế nào để bạn hiểu đúng cả hai ý?',
              'A classmate says: "Baby teeth fall out anyway so decay is fine, and if a grown-up tooth breaks it will grow back later." How would you briefly explain why both ideas are mistaken?'
            ),
            points: [
              q('Răng sữa bị sâu gây đau nhức, khó nhai và có thể ảnh hưởng mầm răng vĩnh viễn bên dưới.', 'Decayed baby teeth cause pain, hurt chewing, and can harm the permanent teeth below.'),
              q('Răng vĩnh viễn chỉ mọc một lần, mất đi sẽ không tự mọc lại chiếc mới.', 'Grown-up teeth only grow once; once lost they do not grow back.'),
              q('Cần chải sạch đều cả 4 góc hàm 2 lần mỗi ngày (sáng và tối).', 'Brush all 4 mouth corners cleanly twice a day (morning and night).')
            ],
            model: q(
              'Răng sữa bị sâu vẫn gây đau nhức, khó ăn và có thể làm hại mầm răng vĩnh viễn nằm bên dưới. Còn răng vĩnh viễn theo ta suốt đời, mất đi sẽ không tự mọc lại nữa. Vì vậy cần chải sạch đều cả 4 góc hàm mỗi ngày sáng và tối!',
              'Decayed baby teeth still hurt, make chewing hard, and can harm the permanent teeth underneath. And grown-up teeth stay for life—once lost they will not grow back. So brush all 4 corners cleanly every morning and night!'
            ),
            explain: q('Nêu đủ 3 ý: răng sữa sâu gây đau và hại mầm răng dưới, răng vĩnh viễn mất không mọc lại, và chải sạch cả 4 góc 2 lần/ngày.', 'Cover 3 points: baby-tooth decay hurts and harms buds below, lost permanent teeth never regrow, and brush all 4 corners twice daily.')
          }
        ],
        mission: q(
          'Tối nay trước khi đi ngủ, con thử soi gương và chải răng theo đúng 4 góc hàm (trên trái, trên phải, dưới trái, dưới phải), nhớ đưa bàn chải tới tận chiếc răng hàm trong cùng nhé!',
          'Tonight before bed, look in the mirror and brush all 4 mouth corners one by one (upper left, upper right, lower left, lower right), reaching all the way to the back molars!'
        )
      },
      review: {
        cards: [
          { id: 's3bt-r1', front: q('Bộ răng sữa đầy đủ có bao nhiêu chiếc và mỗi góc hàm (1/4) có mấy chiếc?', 'How many teeth are in a full baby set, and how many in each quarter (1/4)?'), back: q('20 chiếc răng sữa, chia đều cho 4 góc hàm nên mỗi góc có 5 chiếc (4 × 5 = 20).', '20 baby teeth split evenly into 4 corners, so each quarter has 5 teeth (4 × 5 = 20).') },
          { id: 's3bt-r2', front: q('Bộ răng vĩnh viễn đầy đủ (kể cả răng khôn) có bao nhiêu chiếc?', 'How many teeth are in a full grown-up set (including wisdom teeth)?'), back: q('Thường tối đa 32 chiếc (4 × 8 = 32), nhiều hơn bộ răng sữa 12 chiếc.', 'Usually up to 32 teeth (4 × 8 = 32), which is 12 more than baby teeth.') },
          { id: 's3bt-r3', front: q('Răng hàm mọc lúc khoảng 6 tuổi có thay thế răng sữa nào không?', 'Does the molar growing around age 6 replace a baby tooth?'), back: q('Không. Nó là răng vĩnh viễn mọc thêm ở phía sau dãy răng sữa và không thay nữa.', 'No. It is a grown-up tooth growing behind the baby teeth and is never replaced.') },
          { id: 's3bt-r4', front: q('Vì sao vẫn cần chải sạch răng sữa dù sau này chúng sẽ rụng?', 'Why should we still brush baby teeth well even though they fall out?'), back: q('Răng sữa sâu gây đau nhức, khó ăn và có thể ảnh hưởng mầm răng vĩnh viễn bên dưới.', 'Decayed baby teeth cause pain, trouble eating, and can harm the grown-up teeth underneath.') },
          { id: 's3bt-r5', front: q('Nếu một chiếc răng vĩnh viễn bị mất đi thì có mọc lại chiếc mới không?', 'If a grown-up tooth is lost, will a new one grow back?'), back: q('Không, răng vĩnh viễn mất đi sẽ không tự mọc lại nên cần giữ sạch suốt đời.', 'No, a lost grown-up tooth will not grow back, so it needs lifelong care.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

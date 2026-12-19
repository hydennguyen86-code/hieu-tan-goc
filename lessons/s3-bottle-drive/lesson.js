/* s3-bottle-drive - Lớp nào gom được nhiều vỏ chai hơn? (Liên môn TNXH 3 Hoạt động cộng đồng x Toán 3 So sánh số liệu).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All bottle collection counts for classes and teams are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function F(x, y, text, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }
  function bottleIcon(x, y, fill) {
    return '<rect x="' + (x + 6) + '" y="' + y + '" width="8" height="5" rx="1.5" fill="#0f766e"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y + 5) + '" width="16" height="22" rx="4" fill="' + fill + '" stroke="#0f766e" stroke-width="1.6" data-bottle="1"/>';
  }

  /* Hook figure: Separate 2-week assumed example (3D: 50, 10 vs 3E: 40, 40) so Explore 3A/3B/3C is not leaked */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(102, 38, 'Lớp 3D (giả sử)', 'Class 3D (assumed)', 18, ORANGE) +
    B(102, 102, 'Tuần 1: 50 chai', 'Week 1: 50 bottles', 18, RED) +
    B(102, 152, 'Tuần 2: 10 chai', 'Week 2: 10 bottles', 18, INK) +
    B(102, 200, 'Có tuần cao nhất', 'Highest single week', 18, ORANGE) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 38, 'Lớp 3E (giả sử)', 'Class 3E (assumed)', 18, GREEN) +
    B(298, 102, 'Tuần 1: 40 chai', 'Week 1: 40 bottles', 18, INK) +
    B(298, 152, 'Tuần 2: 40 chai', 'Week 2: 40 bottles', 18, INK) +
    B(298, 200, 'Gom đều cả 2 tuần', 'Steady both weeks', 18, GREEN), 250);

  /* Why figure 1: Pictogram rule (1 icon = 10 bottles; sample 4 icons = 40 bottles, separate from c1 & p3) */
  var picPicto = (function () {
    var icons = '';
    for (var i = 0; i < 4; i++) icons += bottleIcon(98 + i * 54, 108, '#86efac');
    return card(
      '<rect x="12" y="12" width="376" height="224" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 38, 'Quy ước: 1 hình chai = 10 vỏ chai', 'Key: 1 bottle icon = 10 bottles', 18, BLUE) +
      icons +
      B(200, 166, '4 hình chai → 4 × 10 = 40 vỏ chai', '4 icons → 4 × 10 = 40 bottles', 18, GREEN), 248);
  })();

  /* Why figure 2 (B1): Sorting & packing steps (does not leak c2 reason for rinsing) */
  var picClean = card(
    '<rect x="12" y="12" width="376" height="72" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, '1. Xếp vỏ chai vào thùng riêng của lớp', '1. Place bottles in the class bin', 18, BLUE) +
    '<rect x="12" y="94" width="376" height="72" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 120, '2. Ghi số liệu từng tuần lên bảng lớp', '2. Record each week on the class chart', 18, GREEN) +
    '<rect x="12" y="176" width="376" height="72" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 202, '3. Cuối tháng cộng tổng để so sánh', '3. Sum all weeks at month end', 18, ORANGE), 262);

  /* Connect figure: Pictogram of 3 teams (Team 1: 5, Team 2: 3, Team 3: 4 icons; 1 icon = 10 bottles) */
  var CONNECT_ICONS = [5, 3, 4];
  var picConnect = (function () {
    var body = '<rect x="10" y="10" width="380" height="248" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
      B(200, 34, 'Gom chai 3 tổ (1 hình = 10 chai)', '3 teams (1 icon = 10 bottles)', 18, PURPLE);
    var fills = ['#86efac', '#93c5fd', '#fde68a'];
    for (var r = 0; r < CONNECT_ICONS.length; r++) {
      var y = 84 + r * 54;
      body += '<rect x="20" y="' + y + '" width="360" height="42" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
        B(62, y + 14, 'Tổ ' + (r + 1), 'Team ' + (r + 1), 18, INK);
      for (var k = 0; k < CONNECT_ICONS[r]; k++) {
        body += bottleIcon(118 + k * 46, y + 7, fills[r]);
      }
    }
    return card(body, 270);
  })();

  /* Apply figure: Trade bottles for trees (20 clean bottles = 1 small potted plant; 3K: 80, 3M: 100 assumed) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="232" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 32, 'Ngày hội Đổi chai lấy cây (giả sử)', 'Bottles-for-Trees Day (assumed)', 18, GREEN) +
    B(200, 88, '20 vỏ chai sạch = 1 chậu cây nhỏ', '20 clean bottles = 1 small plant', 18, BLUE) +
    B(200, 142, 'Lớp 3K: 80 vỏ chai sạch', 'Class 3K: 80 clean bottles', 18, INK) +
    B(200, 196, 'Lớp 3M: 100 vỏ chai sạch', 'Class 3M: 100 clean bottles', 18, ORANGE), 254);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(240, 42, 'GOM VỎ CHAI & SO SÁNH SỐ LIỆU', 'BOTTLE DRIVE & DATA COMPARISON', { size: 19, weight: 800, fill: '#14532d' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Biểu đồ tranh', 'Pictogram', 18, BLUE) +
      B(122, 196, 'Xem chú thích trước', 'Check the key first', 18, INK) +
      B(122, 252, '1 hình = 10 vỏ chai', '1 icon = 10 bottles', 18, BLUE);
    s += cell(245, 100, ORANGE) + B(357, 140, 'So sánh công bằng', 'Fair comparison', 18, ORANGE) +
      B(357, 196, 'Cộng tổng đủ 4 tuần', 'Sum all 4 weeks', 18, INK) +
      B(357, 252, 'Nhiều hơn: lấy trừ', 'More than: subtract', 18, ORANGE);
    s += cell(10, 322, GREEN) + B(122, 362, 'Chai nhựa sạch', 'Clean bottles', 18, GREEN) +
      B(122, 418, 'Đổ nước, tráng sạch', 'Empty and rinse', 18, INK) +
      B(122, 474, 'Để ráo rồi mới gom', 'Drain before collecting', 18, GREEN);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Vì cộng đồng', 'Community action', 18, PURPLE) +
      B(357, 418, 'Giảm rác thải nhựa', 'Cut plastic waste', 18, INK) +
      B(357, 474, 'Đổi thêm cây xanh', 'Earn green plants', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Cộng đủ các tuần, đừng chỉ nhìn 1 tuần!', 'Sum every week, not just one peak!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3 concise) */
  var kpPicto = card(B(200, 64, 'Đọc chú thích biểu đồ tranh trước', 'Read the pictogram key first', 18, BLUE) +
    B(200, 134, 'Lấy số hình nhân với giá trị 1 hình', 'Multiply icons by the key value', 18, INK), 210);
  var kpSum = card(B(200, 64, 'Cộng tổng cả 4 tuần rồi mới so lớp', 'Sum all 4 weeks before comparing', 18, ORANGE) +
    B(200, 134, '1 tuần cao nhất chưa chắc thắng tổng', 'One high week may not win overall', 18, INK), 210);
  var kpClean = card(B(200, 64, 'Đổ hết nước, tráng sạch, để ráo chai', 'Empty, rinse, and drain bottles', 18, GREEN) +
    B(200, 134, 'Chai bẩn làm hỏng cả thùng gom', 'One dirty bottle spoils the bin', 18, INK), 210);
  var kpTree = card(B(200, 64, 'Gom chai đổi cây là việc vì cộng đồng', 'Bottle-for-tree drives help everyone', 18, PURPLE) +
    B(200, 134, 'Vừa giảm rác nhựa vừa thêm cây xanh', 'Cuts plastic waste and adds trees', 18, INK), 210);

  KL.registerLesson({
    id: 's3-bottle-drive',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Ba lớp 3A, 3B, 3C gom vỏ chai nhựa sạch trong 4 tuần đổi cây xanh: đọc biểu đồ tranh thế nào để biết lớp nào gom nhiều nhất?',
      en: 'Three classes collect clean plastic bottles for 4 weeks to trade for plants: how does a pictogram show who collected the most?'
    },

    terms: [
      { vi: 'biểu đồ tranh', en: 'pictogram', note: { vi: 'biểu đồ dùng hình vẽ biểu thị số liệu; luôn xem chú thích 1 hình bằng bao nhiêu', en: 'chart using pictures for data; always check the key for each icon’s value' } },
      { vi: 'phân loại rác nhựa', en: 'sorting plastic', note: { vi: 'tách riêng vỏ chai nhựa đã rửa sạch để đưa đi tái chế dễ dàng', en: 'separating rinsed plastic bottles so they can be recycled cleanly' } },
      { vi: 'hoạt động cộng đồng', en: 'community action', note: { vi: 'việc làm chung mang lại lợi ích cho trường học và môi trường xung quanh', en: 'shared effort that benefits the school and surrounding environment' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3: Giữ vệ sinh ở trường', en: 'Science 3: Keeping school clean' },
        url: 'https://www.youtube.com/watch?v=kTp7-yCa6F0' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 73: Bảng số liệu', en: 'Maths 3 Lesson 73: Data tables' },
        url: 'https://www.youtube.com/watch?v=4r5JMaMIObw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'VTV7 KIDS: Tái chế vỏ chai nhựa', en: 'VTV7 KIDS: Recycling plastic bottles' },
        url: 'https://www.youtube.com/watch?v=3poA02RzAr4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc biểu đồ tranh tỉ lệ 10 lớp 3 (tiếng Anh)', en: 'Scaled picture graphs scale of 10 grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('scaled picture graphs pictogram grade 3 math') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Rửa sạch và tái chế chai nhựa (tiếng Anh)', en: 'Recycling plastic bottles kids science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to recycle plastic bottles clean for kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Trong 2 tuần đầu (giả sử), Lớp 3D gom tuần 1 được 50 chai, tuần 2 được 10 chai; Lớp 3E gom tuần 1 được 40 chai, tuần 2 được 40 chai. Bi nói: "3D có tuần đạt 50 chai cao nhất nên 3D gom nhiều hơn!"',
          en: 'Over 2 weeks (assumed), Class 3D collected 50 then 10 bottles; Class 3E collected 40 then 40. Bi says: "3D had a 50-bottle week, so 3D collected more!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Lớp 3D tuần 1: 50 chai, tuần 2: 10 chai; Lớp 3E tuần 1: 40 chai, tuần 2: 40 chai (giả sử).', en: 'Class 3D week 1: 50, week 2: 10; Class 3E week 1: 40, week 2: 40 (assumed).' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bi có đúng không?', en: 'Is Bi’s conclusion right?' },
        options: [
          { text: { vi: 'Sai, cộng cả 2 tuần thì Lớp 3E gom nhiều hơn', en: 'No, Class 3E collected more across both weeks' } },
          { text: { vi: 'Đúng, vì 50 lớn hơn 40 ở tuần đầu tiên', en: 'Yes, because 50 is greater than 40 in week 1' } },
          { text: { vi: 'Hai lớp gom bằng nhau vì đều gom trong 2 tuần', en: 'Both are equal since both took 2 weeks' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai rồi!** Lớp 3D chỉ gom **50 + 10 = 60 chai**, còn Lớp 3E gom **40 + 40 = 80 chai**. Muốn so công bằng phải cộng tổng đủ các tuần!',
          en: '**Not right!** Class 3D got **50 + 10 = 60**, while 3E got **40 + 40 = 80**. Always add every week to compare fairly!'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm thêm từng hình chai (1 hình = 10 vỏ chai sạch) cho 4 tuần của ba lớp 3A, 3B, 3C (giả sử) rồi trả lời 2 câu hỏi.',
          en: 'Tap to add bottle icons (1 icon = 10 clean bottles) for 4 weeks of Classes 3A, 3B, 3C (assumed), then answer 2 questions.'
        },
        widget: 's3-bottle-drive/bottle-chart',
        tasks: [
          { id: 'add-icons', auto: true, text: { vi: 'Bấm thêm ít nhất 3 hình chai vào biểu đồ tranh.', en: 'Add at least 3 bottle icons to the pictogram.' } },
          { id: 'check-3a', auto: true, text: { vi: 'Tính đúng tổng 4 tuần của Lớp 3A.', en: 'Find Class 3A’s 4-week total.' } },
          { id: 'check-winner', auto: true, text: { vi: 'Tìm đúng lớp gom nhiều vỏ chai nhất cả 4 tuần.', en: 'Identify which class collected the most overall.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Biểu đồ tranh giúp so nhanh số chai khi các lớp ghi chép đều đặn mỗi tuần.',
            en: 'Pictograms make group counts easy to compare when classes log their weekly totals.'
          } },
          { type: 'chain', title: { vi: 'Cách đọc biểu đồ tranh và ghi chép từng tuần', en: 'Reading pictograms and logging each week' }, items: [
            { svg: picPicto, alt: { vi: '1 hình chai bằng 10 vỏ chai; 4 hình chai bằng 40 vỏ chai.', en: '1 bottle icon equals 10 bottles; 4 icons equal 40 bottles.' },
              text: { vi: 'Mỗi hình bằng **10 vỏ chai**, nên lấy số hình nhân 10.', en: 'Each icon stands for **10 bottles**, so multiply the number of icons by 10.' } },
            { svg: picClean, alt: { vi: 'Ba bước: xếp vỏ chai vào thùng riêng, ghi số liệu từng tuần, cuối tháng cộng tổng.', en: 'Three steps: place bottles in class bin, log weekly numbers, sum all weeks at month end.' },
              text: { vi: 'Ghi đủ số liệu từng tuần rồi cộng tổng để so sánh công bằng.', en: 'Log every week and sum totals to compare classes fairly.' } }
          ] },
          { type: 'check', question: { id: 's3bd-c1', type: 'mcq',
            prompt: { vi: 'Trên biểu đồ (1 hình = 10 chai), Lớp 3G có 7 hình chai. Lớp 3G gom mấy vỏ chai?', en: 'On a pictogram (1 icon = 10 bottles), Class 3G has 7 bottle icons. How many bottles did Class 3G collect?' },
            options: [
              { text: { vi: '70 vỏ chai', en: '70 bottles' }, correct: true, feedback: { vi: 'Chính xác! 7 hình × 10 vỏ chai = 70 vỏ chai.', en: 'Exact! 7 icons × 10 bottles = 70 bottles.' } },
              { text: { vi: '7 vỏ chai', en: '7 bottles' }, feedback: { vi: '7 chỉ là số hình vẽ; mỗi hình tương ứng 10 vỏ chai nên phải nhân 10.', en: '7 is only the icon count; multiply by 10 bottles per icon.' } },
              { text: { vi: '17 vỏ chai', en: '17 bottles' }, feedback: { vi: 'Lấy 7 nhân 10 chứ không phải cộng 7 + 10.', en: 'Multiply 7 by 10 rather than adding 7 + 10.' } },
              { text: { vi: '700 vỏ chai', en: '700 bottles' }, feedback: { vi: '7 × 10 = 70, không phải 700.', en: '7 × 10 = 70, not 700.' } }
            ],
            explain: { vi: 'Mỗi hình chai bằng 10 vỏ chai nên 7 hình chai bằng 7 × 10 = 70 vỏ chai.', en: 'Each icon equals 10 bottles, so 7 icons equal 7 × 10 = 70 bottles.' } } },
          { type: 'check', question: { id: 's3bd-c2', type: 'mcq',
            prompt: { vi: 'Vì sao cần đổ hết nước ngọt thừa và tráng sạch vỏ chai nhựa trước khi gom?', en: 'Why should students empty leftover sweet drinks and rinse plastic bottles before collecting them?' },
            options: [
              { text: { vi: 'Tránh mùi hôi, kiến ruồi và dễ tái chế', en: 'Prevents odors, pests, and helps recycling' }, correct: true, feedback: { vi: 'Chuẩn! Chai sạch, khô ráo giữ vệ sinh chung và giúp tái chế nhựa tốt hơn.', en: 'Spot on! Clean, dry bottles stay hygienic and recycle much better.' } },
              { text: { vi: 'Để 1 hình chai trên biểu đồ đổi thành 20 chai', en: 'So 1 chart icon changes into 20 bottles' }, feedback: { vi: 'Rửa sạch là để giữ vệ sinh và tái chế, không làm đổi quy ước biểu đồ.', en: 'Rinsing keeps things clean for recycling; it does not change the chart key.' } },
              { text: { vi: 'Không cần rửa, cứ để nước ngọt bên trong cho nặng', en: 'No need to rinse, leftover drink adds weight' }, feedback: { vi: 'Nước ngọt thừa chảy ra gây mùi hôi, thu hút kiến gián và làm hỏng lô nhựa tái chế.', en: 'Leftover sweet drink smells, draws ants, and contaminates recycling.' } },
              { text: { vi: 'Vì chỉ chai màu xanh mới cần tráng nước sạch', en: 'Because only green bottles need rinsing' }, feedback: { vi: 'Mọi vỏ chai nhựa đem đi gom tái chế đều cần đổ sạch và tráng nước.', en: 'Every plastic bottle brought for recycling should be emptied and rinsed.' } }
            ],
            explain: { vi: 'Đổ hết nước thừa và tráng sạch giúp góc gom chai không hôi, không có kiến ruồi và tái chế hiệu quả.', en: 'Emptying and rinsing prevents odors and pests while making plastic easier to recycle.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo hai bước:** Luôn xem chú thích "1 hình = ?" trước khi đọc biểu đồ. Đổ hết nước và tráng sạch vỏ chai trước khi gom.',
            en: '**Two-step tip:** Check the key ("1 icon = ?") before reading a pictogram. Empty and rinse bottles before binning.'
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đọc biểu đồ tranh nhân giá trị 1 hình, cộng đủ 4 tuần mới so, rửa sạch tháo nắp vỏ chai, giảm rác đổi cây xanh.', en: 'Four-box map: pictogram key multiplication, sum all 4 weeks before comparing, rinse and uncap bottles, cut plastic waste for trees.' },
          caption: { vi: 'Tóm tắt cách gom vỏ chai nhựa sạch và so sánh bằng biểu đồ tranh.', en: 'Summary of clean bottle drives and pictogram comparisons.' }
        },
        keyPoints: [
          { svg: kpPicto, alt: { vi: 'Xem chú thích biểu đồ tranh rồi lấy số hình nhân giá trị một hình.', en: 'Check the pictogram key and multiply icons by the key value.' },
            text: { vi: 'Xem chú thích rồi nhân số hình chai.', en: 'Check key and multiply bottle icons.' } },
          { svg: kpSum, alt: { vi: 'Cộng tổng tất cả các tuần trước khi kết luận lớp nào gom nhiều nhất.', en: 'Sum all weeks before deciding which class collected the most.' },
            text: { vi: 'Cộng tổng cả 4 tuần rồi mới so.', en: 'Sum all 4 weeks before comparing.' } },
          { svg: kpClean, alt: { vi: 'Đổ hết nước thừa, tráng sạch, để ráo vỏ chai; chai bẩn làm hỏng cả thùng gom.', en: 'Empty, rinse and drain bottles; one dirty bottle spoils the bin.' },
            text: { vi: 'Đổ nước, tráng sạch, để ráo vỏ chai.', en: 'Empty, rinse and drain bottles.' } },
          { svg: kpTree, alt: { vi: 'Gom vỏ chai đổi cây xanh vừa giảm rác nhựa vừa xanh sạch trường.', en: 'Trading bottles for plants cuts plastic waste and greens the school.' },
            text: { vi: 'Gom chai đổi cây: giảm rác, thêm xanh.', en: 'Bottle drives cut waste, add plants.' } }
        ],
        links: [
          { lesson: 's3-community-action', note: { vi: 'Bài Hoạt động cộng đồng ôn lại các việc làm có ích và giữ an toàn khi tham gia cùng lớp.', en: 'Community action reviews helpful group projects and staying safe together.' } },
          { lesson: 'm3-data-compare', note: { vi: 'Bài So sánh số liệu ôn lại cách cộng tổng và tìm phần nhiều hơn từ bảng.', en: 'Comparing data reviews finding totals and differences from tables.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3bd-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ tranh 3 tổ (1 hình = 10 chai): Tổ 1 có 5 hình, Tổ 2 có 3 hình, Tổ 3 có 4 hình.', en: 'Pictogram of 3 teams (1 icon = 10 bottles): Team 1 has 5, Team 2 has 3, Team 3 has 4 icons.' }
            },
            prompt: { vi: 'Nhìn biểu đồ tranh 3 tổ lớp 3A (giả sử, 1 hình = 10 chai) nối hoạt động cộng đồng với Toán. Cả 3 tổ gom được tất cả bao nhiêu vỏ chai?', en: 'Look at the assumed 3-team pictogram (1 icon = 10 bottles). How many bottles did all 3 teams collect together?' },
            options: [
              { text: { vi: '120 vỏ chai', en: '120 bottles' }, correct: true, feedback: { vi: 'Chuẩn! Tổng số hình là 5 + 3 + 4 = 12 hình; 12 × 10 = 120 vỏ chai.', en: 'Spot on! Total icons = 5 + 3 + 4 = 12; 12 × 10 = 120 bottles.' } },
              { text: { vi: '12 vỏ chai', en: '12 bottles' }, feedback: { vi: '12 mới là số hình chai; mỗi hình bằng 10 chai nên tổng là 120 chai.', en: '12 is only the number of icons; multiply by 10 to get 120.' } },
              { text: { vi: '90 vỏ chai', en: '90 bottles' }, feedback: { vi: 'Đếm lại cả 3 hàng: 5 + 3 + 4 = 12 hình, tức 120 chai.', en: 'Recount all 3 rows: 5 + 3 + 4 = 12 icons = 120 bottles.' } },
              { text: { vi: '150 vỏ chai', en: '150 bottles' }, feedback: { vi: 'Cộng 5 + 3 + 4 = 12 hình, không phải 15 hình.', en: '5 + 3 + 4 = 12 icons, not 15.' } }
            ],
            explain: { vi: 'Tổng 3 tổ có 5 + 3 + 4 = 12 hình chai; mỗi hình là 10 chai nên cả 3 tổ gom được 120 vỏ chai.', en: '5 + 3 + 4 = 12 icons, times 10 bottles each equals 120 bottles.' } },

          { id: 's3bd-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo biểu đồ tranh 3 tổ ở trên (Tổ 1: 5 hình, Tổ 2: 3 hình, Tổ 3: 4 hình; 1 hình = 10 chai), Tổ 1 gom nhiều hơn Tổ 2 bao nhiêu vỏ chai?', en: 'From the 3-team pictogram above (Team 1: 5, Team 2: 3 icons; 1 icon = 10 bottles), how many more bottles did Team 1 collect than Team 2?' },
            answer: 20, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 2, feedback: { vi: '2 là hiệu số hình (5 − 3 = 2 hình); nhân với 10 chai mỗi hình được 20 chai.', en: '2 is the icon difference (5 − 3); multiply by 10 to get 20 bottles.' } },
              { value: 80, feedback: { vi: '50 + 30 = 80 là tổng hai tổ; đề hỏi Tổ 1 nhiều hơn Tổ 2 nên phải trừ.', en: '50 + 30 = 80 is the sum; subtract to find how many more.' } }
            ],
            wrongFeedback: { vi: 'Tổ 1 có 50 chai, Tổ 2 có 30 chai. Lấy 50 trừ 30.', en: 'Team 1 has 50 bottles and Team 2 has 30. Subtract 50 − 30.' },
            explain: { vi: '50 − 30 = 20 (vỏ chai).', en: '50 − 30 = 20 bottles.' } },

          { id: 's3bd-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nhìn hàng Tổ 4 có 6 hình chai (chú thích 1 hình = 10 chai), An nói: "Tổ 4 chỉ gom được đúng 6 vỏ chai thôi." An sai ở đâu?', en: 'Looking at Team 4’s 6 bottle icons (key: 1 icon = 10 bottles), An says: "Team 4 only collected 6 bottles." What is An’s mistake?' },
            options: [
              { text: { vi: 'Quên nhân số hình với 10 vỏ chai mỗi hình', en: 'Forgot to multiply by 10 bottles per icon' }, correct: true, feedback: { vi: 'Đúng! 6 hình × 10 = 60 vỏ chai, không phải 6 vỏ chai.', en: 'Right! 6 icons × 10 = 60 bottles, not 6.' } },
              { text: { vi: 'Đếm nhầm hàng Tổ 4 chỉ có 5 hình chai', en: 'Miscounted Team 4 as having 5 icons' }, feedback: { vi: 'Hàng Tổ 4 đúng có 6 hình; lỗi của An là quên đọc chú thích 1 hình = 10 chai.', en: 'Team 4 indeed has 6 icons; An forgot to apply the key (10 per icon).' } },
              { text: { vi: 'Biểu đồ tranh không dùng để đếm vỏ chai', en: 'Pictograms cannot show bottle counts' }, feedback: { vi: 'Biểu đồ tranh rất hợp để biểu diễn số vỏ chai, miễn là nhân đúng theo chú thích.', en: 'Pictograms work great for bottles as long as you use the key.' } },
              { text: { vi: 'Phải cộng 6 với 10 để ra 16 vỏ chai', en: 'Should add 6 + 10 to get 16 bottles' }, feedback: { vi: 'Mỗi hình bằng 10 chai nên lấy 6 × 10 = 60 chai, không phải cộng.', en: 'Each icon is 10 bottles, so multiply 6 × 10 = 60, do not add.' } }
            ],
            explain: { vi: 'Vì 1 hình bằng 10 vỏ chai nên 6 hình chai biểu thị 6 × 10 = 60 vỏ chai.', en: 'Since 1 icon = 10 bottles, 6 icons represent 6 × 10 = 60 bottles.' } },

          { id: 's3bd-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đây là một đợt gom KHÁC: đợt tháng sau (giả sử). Đợt này Lớp 3A gom 175 chai, Lớp 3B gom 140 chai, Lớp 3C gom 120 chai. Lớp 3A gom nhiều hơn Lớp 3C bao nhiêu vỏ chai?', en: 'This is a DIFFERENT drive: next month’s round (assumed). In this round Class 3A collected 175 bottles, 3B 140, and 3C 120. How many more bottles did 3A collect than 3C?' },
            answer: 55, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 35, feedback: { vi: '175 − 140 = 35 là so 3A với 3B; đề hỏi 3A nhiều hơn 3C (120 chai).', en: '175 − 140 = 35 compares 3A with 3B; compare 3A (175) with 3C (120).' } },
              { value: 295, feedback: { vi: '175 + 120 = 295 là tổng hai lớp; hỏi nhiều hơn bao nhiêu thì dùng phép trừ.', en: '175 + 120 = 295 is the sum; subtract to find the difference.' } }
            ],
            wrongFeedback: { vi: 'Lấy tổng của 3A (175) trừ tổng của 3C (120).', en: 'Subtract Class 3C (120) from Class 3A (175).' },
            explain: { vi: '175 − 120 = 55 (vỏ chai).', en: '175 − 120 = 55 bottles.' } },

          { id: 's3bd-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Quay lại đợt gom 4 tuần ở phần Khám phá (không phải đợt tháng sau): 3A gom 160 chai, 3B gom 140 chai, 3C gom 120 chai. Nếu 3B gom thêm 30 vỏ chai nữa, còn 3A và 3C giữ nguyên, thì lớp nào dẫn đầu?', en: 'Go back to the 4-week drive in Explore (not next month’s round): 3A had 160 bottles, 3B 140, 3C 120. If 3B collects 30 more bottles while 3A and 3C stay the same, which class leads?' },
            options: [
              { text: { vi: 'Lớp 3B dẫn đầu với 170 chai', en: 'Class 3B leads with 170 bottles' }, correct: true, feedback: { vi: 'Chính xác! 140 + 30 = 170 vỏ chai, vượt qua Lớp 3A (160 chai).', en: 'Exact! 140 + 30 = 170 bottles, passing Class 3A (160).' } },
              { text: { vi: 'Lớp 3A vẫn dẫn đầu với 160 chai', en: 'Class 3A still leads with 160 bottles' }, feedback: { vi: 'Khi 3B thêm 30 chai thì tổng mới là 170 chai, lớn hơn 160 chai của 3A.', en: 'Adding 30 gives 3B a total of 170, which is more than 3A’s 160.' } },
              { text: { vi: 'Lớp 3A và Lớp 3B bằng nhau', en: 'Classes 3A and 3B are tied' }, feedback: { vi: '140 + 30 = 170, nhiều hơn 160 đúng 10 vỏ chai.', en: '140 + 30 = 170, which is 10 more than 160.' } },
              { text: { vi: 'Lớp 3C dẫn đầu vì 120 nhỏ gọn nhất', en: 'Class 3C leads with 120 bottles' }, feedback: { vi: '120 nhỏ hơn cả 160 và 170.', en: '120 is less than both 160 and 170.' } }
            ],
            explain: { vi: 'Trong đợt 4 tuần ở phần Khám phá, tổng mới của Lớp 3B là 140 + 30 = 170 chai, nhiều hơn Lớp 3A (160) và Lớp 3C (120). Lưu ý: 170 chỉ dẫn đầu khi so với 160; ở đợt tháng sau 3A có 175 thì 170 chưa dẫn đầu.', en: 'In the 4-week Explore drive, 3B’s new total is 140 + 30 = 170 bottles, more than 3A (160) and 3C (120). Note: 170 leads only against 160; in next month’s round 3A had 175, so 170 would not lead there.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thông tin giả sử Ngày hội Đổi chai lấy cây trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed Bottles-for-Trees Day board above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Ngày hội giả sử: 20 vỏ chai sạch đổi 1 chậu cây nhỏ; Lớp 3K gom 80 chai, Lớp 3M gom 100 chai.', en: 'Assumed fair: 20 clean bottles = 1 small plant; Class 3K: 80 bottles, Class 3M: 100 bottles.' }
        },
        questions: [
          { id: 's3bd-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo quy đổi giả sử trên (20 vỏ chai sạch đổi 1 chậu cây nhỏ), với 80 vỏ chai sạch thì Lớp 3K đổi được bao nhiêu chậu cây nhỏ?', en: 'At the assumed rate above (20 clean bottles = 1 small plant), how many small plants can Class 3K trade for with 80 bottles?' },
            answer: 4, tolerance: 0, unit: { vi: 'chậu cây', en: 'plants' },
            commonErrors: [
              { value: 5, feedback: { vi: '5 chậu cây cần 100 chai (đó là của Lớp 3M); Lớp 3K có 80 chai: 80 : 20 = 4.', en: '5 plants take 100 bottles (Class 3M); Class 3K has 80: 80 / 20 = 4.' } },
              { value: 60, feedback: { vi: 'Không lấy 80 − 20; mỗi 20 chai đổi 1 chậu nên tính 80 : 20 = 4.', en: 'Do not subtract 80 − 20; divide 80 / 20 = 4 plants.' } }
            ],
            wrongFeedback: { vi: 'Đếm xem 80 gồm mấy nhóm 20 (hoặc tính 80 : 20).', en: 'Count how many groups of 20 make 80 (80 ÷ 20).' },
            explain: { vi: '80 : 20 = 4 (chậu cây nhỏ).', en: '80 ÷ 20 = 4 small plants.' } },

          { id: 's3bd-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Cả hai lớp 3K (80 vỏ chai) và 3M (100 vỏ chai) gộp lại thì gom được tất cả bao nhiêu vỏ chai?', en: 'How many clean bottles did Classes 3K (80) and 3M (100) collect altogether?' },
            answer: 180, tolerance: 0, unit: { vi: 'chai', en: 'bottles' },
            commonErrors: [
              { value: 20, feedback: { vi: '100 − 80 = 20 là phần nhiều hơn; đề hỏi cả hai lớp gộp lại nên dùng phép cộng.', en: '100 − 80 = 20 is the difference; add them for the total.' } },
              { value: 160, feedback: { vi: '80 + 100 = 180, không phải 160.', en: '80 + 100 = 180, not 160.' } }
            ],
            wrongFeedback: { vi: 'Lấy 80 cộng 100.', en: 'Add 80 and 100.' },
            explain: { vi: '80 + 100 = 180 (vỏ chai).', en: '80 + 100 = 180 bottles.' } },

          { id: 's3bd-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi gom chai nhựa đi tái chế, vì sao nhiều điểm thu gom hướng dẫn tháo nắp chai để riêng và bóp dẹp thân chai?', en: 'When collecting plastic bottles for recycling, why do drop-off points ask to separate caps and flatten the bottles?' },
            options: [
              { text: { vi: 'Nắp khác loại nhựa, bóp dẹp gọn thùng chứa', en: 'Caps are other plastic; flat bottles fit' }, correct: true, feedback: { vi: 'Chuẩn! Nắp và thân chai thường làm từ hai loại nhựa khác nhau, còn bóp dẹp giúp thùng chứa được nhiều chai hơn.', en: 'Spot on! Caps and bodies are different plastics, and flattening fits more bottles in the bin.' } },
              { text: { vi: 'Vì nắp chai không phải là đồ nhựa nên bỏ đi', en: 'Because bottle caps are never made of plastic' }, feedback: { vi: 'Nắp chai vẫn là nhựa nhưng khác loại nhựa với thân chai, nên tách riêng để tái chế đúng loại.', en: 'Caps are plastic too, just a different kind from the bottle body.' } },
              { text: { vi: 'Để biến một vỏ chai thành hai vỏ chai mới', en: 'To turn one plastic bottle into two new ones' }, feedback: { vi: 'Tháo nắp và bóp dẹp không làm tăng số chai, mà giúp phân loại đúng và gọn chỗ.', en: 'Uncapping and flattening aid sorting and save bin space, not double bottle count.' } },
              { text: { vi: 'Để chai nhựa nặng hơn khi mang đi cân bán', en: 'To make the bottles heavier when weighed' }, feedback: { vi: 'Bóp dẹp chỉ giảm thể tích chiếm chỗ, không làm vỏ chai nặng thêm.', en: 'Flattening reduces volume only; it does not increase weight.' } }
            ],
            explain: { vi: 'Nắp chai thường làm từ loại nhựa khác thân chai nên cần tách riêng, còn bóp dẹp giúp thùng gom gọn gàng hơn.', en: 'Caps use a different plastic from bottle bodies, and flattening saves space in collection bins.' } }
        ],
        mission: {
          vi: 'Con hãy thử đếm số vỏ chai nhựa sạch nhà mình dùng trong một tuần, rửa sạch để ráo và vẽ một hàng biểu đồ tranh nhỏ nhé.',
          en: 'Count the clean plastic bottles your family uses in a week, rinse them dry, and draw a small pictogram row.'
        }
      },

      review: {
        cards: [
          { id: 's3bd-r1', front: { vi: 'Biểu đồ tranh ghi "1 hình chai = 10 vỏ chai". Thấy 6 hình chai thì có bao nhiêu vỏ chai?', en: 'A pictogram key says "1 icon = 10 bottles". How many bottles do 6 icons show?' },
            back: { vi: '6 × 10 = 60 vỏ chai.', en: '6 × 10 = 60 bottles.' } },
          { id: 's3bd-r2', front: { vi: 'Vì sao lớp có 1 tuần cao nhất chưa chắc là lớp gom nhiều nhất cả tháng?', en: 'Why might the class with the highest single week not win the whole month?' },
            back: { vi: 'Vì các tuần còn lại lớp đó có thể gom ít hơn; phải cộng tổng mọi tuần mới biết ai nhiều nhất.', en: 'Other weeks may be much lower; always sum every week to compare fairly.' } },
          { id: 's3bd-r3', front: { vi: 'Trước khi gom vỏ chai nhựa đi tái chế, cần làm hai việc gì?', en: 'What two steps should you do before collecting plastic bottles for recycling?' },
            back: { vi: 'Đổ hết nước còn thừa và tráng sạch, để ráo để tránh mùi hôi và kiến ruồi.', en: 'Empty any leftover drink and rinse them dry to avoid odors and pests.' } },
          { id: 's3bd-r4', front: { vi: 'Lớp X gom 155 chai, Lớp Y gom 110 chai (giả sử). Lớp X nhiều hơn mấy chai?', en: 'Class X collected 155 bottles and Class Y 110 (assumed). How many more did X collect?' },
            back: { vi: '155 − 110 = 45 vỏ chai.', en: '155 − 110 = 45 bottles.' } },
          { id: 's3bd-r5', front: { vi: 'Vì sao gom vỏ chai nhựa sạch đổi cây xanh là một hoạt động vì cộng đồng?', en: 'Why is a clean bottle-for-plants drive a community action?' },
            back: { vi: 'Vì cả tập thể cùng làm việc tốt giúp giảm rác nhựa và làm trường học, khu phố xanh sạch hơn.', en: 'Everyone works together to cut plastic waste and make the school and neighborhood greener.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

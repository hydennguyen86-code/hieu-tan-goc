/* s3-rain-gauge - Đo mưa bằng chai nhựa: hôm nào mưa nhiều nhất? (Liên môn TNXH 3 Thời tiết x Toán 3 Đo độ dài mm, bảng số liệu).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All rainfall readings (mm) are assumed illustrative data (số liệu giả sử), natural numbers only (Grade 3).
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

  /* Hook figure: Narrow vs wide straight-walled jars in same rain -> EXACT same water height (y=152, h=54 -> 15 mm) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="228" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Cùng một trận mưa (giả sử)', 'Same rainstorm (assumed)', 18, BLUE) +
    '<rect x="68" y="96" width="46" height="110" rx="3" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="218" y="96" width="92" height="110" rx="3" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    F(91, 160, '? mm', RED, 20) + F(264, 160, '? mm', RED, 20) +
    B(91, 224, 'Lọ hẹp', 'Narrow', 18, BLUE) +
    B(264, 224, 'Lọ rộng', 'Wide', 18, GREEN), 254);

  /* Why figure 1: Where to place rain gauge (open yard vs under tree/roof) */
  var picPlace = card(
    '<rect x="12" y="12" width="376" height="110" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đặt ống ở sân trống, mặt phẳng', 'Place gauge in an open flat yard', 18, GREEN) +
    B(200, 90, 'Mưa rơi thẳng vào miệng ống', 'Rain falls straight into mouth', 18, INK) +
    '<rect x="12" y="134" width="376" height="110" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 162, 'Tránh đặt dưới cây hay mái nhà', 'Avoid trees or roof eaves', 18, RED) +
    B(200, 212, 'Vì sao? Con trả lời ở câu dưới', 'Why? Answer the question below', 18, INK), 258);

  /* Why figure 2: Straight walls, 0 mm at flat inside bottom, read eye level */
  var picRead = card(
    '<rect x="12" y="12" width="376" height="110" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Ống thẳng thành: cùng độ cao mm', 'Straight walls: same mm height', 18, BLUE) +
    B(200, 90, 'Miệng rộng hay hẹp đều đo như nhau', 'Wide or narrow gives same mm', 18, INK) +
    '<rect x="12" y="134" width="376" height="110" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 162, 'Vạch 0 mm đặt ngang đáy trong', 'Set 0 mm at flat inside bottom', 18, ORANGE) +
    B(200, 212, 'Đọc xong nhớ đổ sạch cho hôm sau', 'Empty bottle after each reading', 18, INK), 258);

  /* Connect figure: Bottle gauge with exact scale 0..30 mm (3.6 px/mm: 0 at y=192, 20 at y=120, 30 at y=84) */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="206" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Ống đo mưa sáng nay (giả sử)', 'Morning rain gauge (assumed)', 18, BLUE) +
    '<rect x="130" y="76" width="84" height="116" rx="3" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="132" y="120" width="80" height="72" fill="#38bdf8"/>' +
    seg(214, 192, 228, 192, INK, 2) + F(248, 198, '0', INK, 18) +
    seg(214, 156, 228, 156, INK, 2) + F(252, 162, '10', INK, 18) +
    seg(214, 120, 228, 120, RED, 2.5) + F(252, 126, '20', RED, 18) +
    seg(214, 84, 228, 84, INK, 2) + F(252, 90, '30', INK, 18) +
    B(320, 126, 'mm', 'mm', 18, RED), 230);

  /* Apply figure: Assumed Week 2 rainfall table (T2:8, T3:14, T4:0, T5:22, T6:10, T7:6, CN:0) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="240" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Lượng mưa Tuần 2 (mm · giả sử)', 'Week 2 rainfall (mm · assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 130, 388, 130, '#cbd5e1', 1.5) + seg(12, 190, 388, 190, '#cbd5e1', 1.5) +
    seg(200, 70, 200, 252, '#cbd5e1', 1.8) +
    B(106, 94, 'T2: 8 · T3: 14', 'Mon: 8 · Tue: 14', 18, INK) +
    B(294, 94, 'T4: 0 · T5: 22', 'Wed: 0 · Thu: 22', 18, BLUE) +
    B(106, 154, 'T6: 10 · T7: 6', 'Fri: 10 · Sat: 6', 18, INK) +
    B(294, 154, 'CN: 0 mm', 'Sun: 0 mm', 18, ORANGE) +
    B(200, 214, 'Đo lúc 7 giờ sáng mỗi ngày', 'Measured at 7 AM daily', 18, GREEN), 266);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐO LƯỢNG MƯA BẰNG ỐNG NHỰA', 'MEASURING RAIN WITH A BOTTLE', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Vị trí đặt ống', 'Placement', 18, GREEN) +
      B(122, 196, 'Sân trống, bằng phẳng', 'Open, flat yard', 18, INK) +
      B(122, 252, 'Tránh cây và mái', 'Away from roofs', 18, RED);
    s += cell(245, 100, BLUE) + B(357, 140, 'Cách đọc vạch mm', 'Read mm scale', 18, BLUE) +
      B(357, 196, 'Vạch 0 ở đáy trong', '0 at inside base', 18, INK) +
      B(357, 252, 'Đổ sạch sau khi đo', 'Empty every day', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Tính trên bảng tuần', 'Weekly table math', 18, ORANGE) +
      B(122, 418, 'Tìm ngày cao nhất', 'Find wettest day', 18, INK) +
      B(122, 474, 'Cộng tổng, lấy hiệu', 'Add total & diff', 18, ORANGE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Ích lợi đo mưa', 'Why measure rain', 18, PURPLE) +
      B(357, 418, 'Giúp nhà nông tưới', 'Helps farm plans', 18, GREEN) +
      B(357, 474, 'Cảnh báo ngập, lũ', 'Early flood alert', 18, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Ống rộng KHÔNG làm mực mm cao hơn!', 'Wider jar does NOT raise mm!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: <= 8 words!) */
  var kpOpen = card(B(200, 64, 'Đặt ống đo mưa ở sân trống', 'Place rain gauge in open yard', 18, GREEN) +
    B(200, 134, 'Tránh đặt dưới cây hoặc mái nhà', 'Keep away from trees and roofs', 18, INK), 210);
  var kpWall = card(B(200, 64, 'Ống thẳng thành đo cùng mực mm', 'Straight walls give same mm height', 18, BLUE) +
    B(200, 134, 'Miệng rộng hay hẹp đều cao như nhau', 'Wide or narrow reads the same', 18, INK), 210);
  var kpZero = card(B(200, 64, 'Đặt vạch 0 ngay đáy trong ống', 'Align 0 mm at inside bottom', 18, ORANGE) +
    B(200, 134, 'Đo xong đổ sạch cho ngày mới', 'Empty the jar after each check', 18, INK), 210);
  var kpMath = card(B(200, 64, 'Ghi bảng mm để so các ngày', 'Log daily mm to compare days', 18, PURPLE) +
    B(200, 134, 'Cộng tìm tổng, trừ tìm chênh lệch', 'Add for total, subtract for diff', 18, INK), 210);

  KL.registerLesson({
    id: 's3-rain-gauge',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Tự làm ống đo mưa bằng chai nhựa, làm sao đọc đúng vạch mm và biết hôm nào mưa nhiều nhất?',
      en: 'With a plastic bottle rain gauge, how do you read mm accurately and find the wettest day?'
    },

    terms: [
      { vi: 'lượng mưa', en: 'rainfall', note: { vi: 'chiều cao lớp nước mưa rơi xuống mặt phẳng, đo bằng mi-li-mét (mm)', en: 'depth of rainwater collected on a flat surface, measured in millimetres (mm)' } },
      { vi: 'ống đo mưa (vũ kế)', en: 'rain gauge', note: { vi: 'ống thẳng thành có vạch chia mm đặt ngoài trời để đo lượng mưa', en: 'straight-walled cylinder with a mm scale placed outdoors to measure rain' } },
      { vi: 'mi-li-mét (mm)', en: 'millimetre (mm)', note: { vi: 'đơn vị đo độ dài nhỏ dùng để đo chiều cao mực nước mưa, 10 mm = 1 cm', en: 'small length unit used for rain depth, where 10 mm equals 1 cm' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Tự làm ống đo mưa đơn giản (S4W)', en: 'DIY simple rain gauge (S4W)' },
        url: 'https://www.youtube.com/watch?v=dA8c5eH_Kmc' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'STEM mô hình đo lượng mưa và cảnh báo lũ', en: 'STEM rain gauge and flood alert model' },
        url: 'https://www.youtube.com/watch?v=N4_SdW0o7kw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Thực hành STEM đo lượng mưa ngoài trời', en: 'Hands-on STEM rainfall measurement' },
        url: 'https://www.youtube.com/watch?v=abLW1jm-AhA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách làm ống đo mưa bằng chai nhựa cho bé (tiếng Anh)', en: 'How to make a rain gauge science experiment for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to make a rain gauge science experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc bảng số liệu lượng mưa lớp 3 (tiếng Anh)', en: 'Reading rainfall bar graph and table grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading rainfall bar graph and table grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Đặt hai lọ thẳng thành ngoài sân trống (giả sử): một lọ miệng hẹp, một lọ miệng rộng gấp đôi. Sau trận mưa, Nam nhìn hai lọ rồi nói: "Lọ miệng rộng hơn nên mực mưa đo bằng mm phải cao gấp đôi!"',
          en: 'Two straight-walled jars sit in an open yard (assumed): one narrow, one twice as wide. After a storm, Nam says: "The wide jar catches more water, so its mm level must be twice as high!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Lọ hẹp và lọ rộng thẳng thành đặt ngoài trời hứng cùng một trận mưa (giả sử).', en: 'Narrow and wide straight-walled jars placed outdoors in the same rain (assumed).' }
        },
        prompt: { vi: 'Theo con, nhận xét của Nam đúng hay sai?', en: 'Is Nam’s claim right or wrong?' },
        options: [
          { text: { vi: 'Đúng, lọ rộng gấp đôi thì mực nước cao gấp đôi', en: 'Right, twice as wide means twice the water height' } },
          { text: { vi: 'Sai, lọ hẹp mới có mực nước cao hơn gấp đôi', en: 'Wrong, the narrow jar gets twice as high instead' } },
          { text: { vi: 'Sai, hai lọ thẳng thành có mực nước cao bằng nhau', en: 'Wrong, both straight jars reach the same mm height' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Sai!** Lọ rộng hứng được nhiều giọt nước hơn nhưng đáy cũng rộng tương ứng, nên chiều cao mực nước (**15 mm**) ở hai lọ thẳng thành (miệng và đáy rộng như nhau) **bằng nhau**, miễn là nước chưa tràn.',
          en: '**Wrong!** The wide jar catches more rain, yet its base is equally wider, so the water depth (**15 mm**) in both straight-walled jars (same width top to bottom) is **identical**, as long as neither overflows.'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn từng ngày (hoặc bấm trực tiếp các cột trên hình) để đọc lượng mưa Tuần 1 (giả sử) rồi hoàn thành hai nhiệm vụ.',
          en: 'Select each day (or tap the bars directly) to read Week 1 rainfall (assumed), then finish both tasks.'
        },
        widget: 's3-rain-gauge/rain-gauge',
        tasks: [
          { id: 'try-dry', auto: true, text: { vi: 'Bấm xem một ngày trời không mưa (0 mm).', en: 'Inspect a dry day with no rain (0 mm).' } },
          { id: 'try-wet', auto: true, text: { vi: 'Bấm xem lượng mưa ngày Thứ Năm.', en: 'Inspect Thursday’s rainfall reading.' } },
          { id: 'check-wettest', auto: true, text: { vi: 'Tìm ngày mưa nhiều nhất trong tuần.', en: 'Find the wettest day of the week.' } },
          { id: 'check-total', auto: true, text: { vi: 'Tính tổng lượng mưa ba ngày T4, T5 và T6.', en: 'Find the total rainfall for Wed, Thu, and Fri.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo mưa chính xác cần đặt ống đúng chỗ và đọc đúng vạch mm.',
            en: 'Accurate rain data needs an open spot and careful mm reading.'
          } },
          { type: 'chain', title: { vi: 'Cách đặt ống đo mưa và đọc vạch mm', en: 'Placing the gauge and reading mm' }, items: [
            { svg: picPlace, alt: { vi: 'Đặt ống đo mưa ở sân trống bằng phẳng; tránh dưới tán cây hoặc mái nhà.', en: 'Place rain gauge on open flat ground; avoid trees or roof eaves.' },
              text: { vi: 'Đặt ống ngoài **sân trống**, tránh xa tán cây và mái nhà.', en: 'Place the gauge in an **open yard**, away from trees and roofs.' } },
            { svg: picRead, alt: { vi: 'Ống thẳng thành đo cùng mực mm; đặt vạch 0 ngay đáy trong và đổ sạch sau mỗi ngày.', en: 'Straight walls give equal mm; align 0 at inside bottom and empty daily.' },
              text: { vi: 'Căn **vạch 0 ở đáy trong** và đổ sạch ống sau khi ghi.', en: 'Align **0 mm at the inside bottom** and empty it after logging.' } }
          ] },
          { type: 'check', question: { id: 's3rg-c1', type: 'mcq',
            prompt: { vi: 'Vì sao không nên đặt ống đo mưa dưới tán cây hoặc sát mái hiên?', en: 'Why should you avoid placing a rain gauge under a tree or roof?' },
            options: [
              { text: { vi: 'Cây che mưa hoặc mái nhỏ giọt làm sai số', en: 'Leaves block rain or roof drips skew readings' }, correct: true, feedback: { vi: 'Đúng! Tán lá chắn bớt mưa, còn mái hiên nhỏ giọt thêm khiến số đo không còn đúng.', en: 'Right! Leaves block raindrops while roof eaves add extra drips.' } },
              { text: { vi: 'Nước mưa rơi dưới cây không tính bằng mm', en: 'Rain under trees is not measured in mm' }, feedback: { vi: 'Đơn vị vẫn là mm, nhưng lượng nước lọt vào ống bị sai lệch do tán cây.', en: 'The unit is still mm, but the amount collected is distorted.' } },
              { text: { vi: 'Ống nhựa ngoài sân trống dễ bị gió thổi bay', en: 'Plastic jars outdoors blow away in wind' }, feedback: { vi: 'Ta có thể chèn sỏi phẳng ở ngoài hoặc giữ cố định ống ngay trên sân trống.', en: 'You can secure the base in an open yard without hiding under a roof.' } },
              { text: { vi: 'Mưa dưới mái hiên bao giờ cũng sạch hơn', en: 'Rain under a roof is always cleaner' }, feedback: { vi: 'Đo lượng mưa cần đo đúng độ cao mưa rơi từ trời, không phụ thuộc độ sạch.', en: 'Measuring rainfall is about true depth from the sky, not cleanliness.' } }
            ],
            explain: { vi: 'Đặt ở sân trống giúp mưa rơi thẳng vào ống, không bị lá chắn hay mái nhà nhỏ giọt thêm.', en: 'An open yard lets rain fall straight in without trees blocking or roofs dripping.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo đo mưa chuẩn:** Dùng chai nhựa cắt phần **thẳng thành**, dán thước từ **đáy phẳng bên trong** và đổ sạch nước mỗi sáng sau khi ghi bảng.',
            en: '**Clean gauge tip:** Cut a bottle along its **straight walls**, start the ruler at the **flat inside bottom**, and empty it every morning.'
          } },
          { type: 'check', question: { id: 's3rg-c2', type: 'mcq',
            prompt: { vi: 'Vì sao mỗi sáng đo xong con cần đổ sạch nước trong ống?', en: 'Why should you empty the bottle after each morning reading?' },
            options: [
              { text: { vi: 'Để hôm sau chỉ đo riêng lượng mưa mới', en: 'So tomorrow measures only new rain' }, correct: true, feedback: { vi: 'Đúng! Đổ sạch nước cũ giúp số đo hôm sau không bị cộng dồn lượng mưa hôm trước.', en: 'Right! Emptying old water prevents yesterday’s rain from adding into tomorrow’s reading.' } },
              { text: { vi: 'Để chai nhựa không bị nắng làm chảy', en: 'So sunlight will not melt the bottle' }, feedback: { vi: 'Đổ nước là để tách riêng lượng mưa từng ngày, không phải vì nắng làm chảy chai.', en: 'Emptying separates each day’s rainfall rather than protecting from sunlight.' } },
              { text: { vi: 'Để vạch 0 trên thước tự nhảy lên trên', en: 'So the 0 mm tick shifts upward daily' }, feedback: { vi: 'Vạch 0 luôn dán cố định ở đáy trong chai; đổ nước giúp mực nước về lại 0 mm.', en: 'Zero stays fixed at the inside bottom; emptying resets the water to 0 mm.' } },
              { text: { vi: 'Để ngày hôm sau trời mưa nhiều hơn', en: 'So it rains harder the following day' }, feedback: { vi: 'Đổ nước trong ống không làm thay đổi thời tiết ngày hôm sau.', en: 'Emptying a rain gauge does not change tomorrow’s weather.' } }
            ],
            explain: { vi: 'Đổ sạch nước sau mỗi lần đo giúp hôm sau chỉ đo riêng lượng mưa của ngày mới.', en: 'Emptying after each reading ensures the next day measures only new rainfall.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đặt ống ở sân trống, đọc vạch 0 từ đáy trong, tính tổng và hiệu trên bảng tuần, ích lợi cho nông nghiệp và phòng lũ.', en: 'Four-box map: open yard placement, read 0 from inside base, weekly table math, farming and flood alert uses.' },
          caption: { vi: 'Tóm tắt cách làm ống đo mưa, đọc vạch mm và phân tích bảng số liệu tuần.', en: 'Summary of making a rain gauge, reading mm, and analysing weekly data.' }
        },
        keyPoints: [
          { svg: kpOpen, alt: { vi: 'Đặt ống đo mưa ở sân trống.', en: 'Place rain gauge in open yard.' },
            text: { vi: 'Đặt ống đo mưa ở sân trống.', en: 'Place rain gauge in open yard.' } },
          { svg: kpWall, alt: { vi: 'Ống thẳng thành đo cùng mực mm.', en: 'Straight walls give same mm height.' },
            text: { vi: 'Ống thẳng thành đo cùng mực mm.', en: 'Straight walls give same mm height.' } },
          { svg: kpZero, alt: { vi: 'Đặt vạch 0 ngay đáy trong ống.', en: 'Align 0 mm at inside bottom.' },
            text: { vi: 'Đặt vạch 0 ngay đáy trong ống.', en: 'Align 0 mm at inside bottom.' } },
          { svg: kpMath, alt: { vi: 'Ghi bảng mm để so các ngày.', en: 'Log daily mm to compare days.' },
            text: { vi: 'Ghi bảng mm để so các ngày.', en: 'Log daily mm to compare days.' } }
        ],
        links: [
          { lesson: 's3-climate-temps', note: { vi: 'Bài Nhiệt độ các vùng khí hậu giúp con mở rộng cách đọc số liệu thời tiết.', en: 'Climate temperatures extends reading weather data across regions.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo lường ôn lại đơn vị mm, cm và cách đặt thước thẳng từ vạch 0.', en: 'Measurement reviews mm, cm, and aligning rulers from 0.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3rg-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Ống đo mưa sáng nay (giả sử): mực nước xanh dừng đúng vạch 20 mm trên thước chia 0, 10, 20, 30 mm.', en: 'Assumed morning rain gauge: blue water stops right at the 20 mm tick on the 0–30 mm scale.' }
            },
            prompt: { vi: 'Nhìn ống đo mưa nối bài Đo lường (giả sử). Mực nước đang ở vạch bao nhiêu mm và bằng mấy cm?', en: 'Look at the rain gauge (assumed). What is the water level in mm, and how many cm is that?' },
            options: [
              { text: { vi: '20 mm và bằng 2 cm', en: '20 mm, which equals 2 cm' }, correct: true, feedback: { vi: 'Chuẩn! Mực nước ngang vạch 20 mm, và vì 10 mm = 1 cm nên 20 mm = 2 cm.', en: 'Spot on! The water hits 20 mm, and since 10 mm = 1 cm, 20 mm = 2 cm.' } },
              { text: { vi: '20 mm và bằng 20 cm', en: '20 mm, which equals 20 cm' }, feedback: { vi: 'Đọc 20 mm đúng, nhưng 10 mm mới bằng 1 cm nên 20 mm chỉ là 2 cm.', en: '20 mm is right, but 10 mm = 1 cm so 20 mm is only 2 cm.' } },
              { text: { vi: '10 mm và bằng 1 cm', en: '10 mm, which equals 1 cm' }, feedback: { vi: 'Nhìn kỹ vạch đỏ ngang mặt nước: nước đã lên tới vạch 20 mm.', en: 'Look closely at the red tick: water reaches 20 mm.' } },
              { text: { vi: '30 mm và bằng 3 cm', en: '30 mm, which equals 3 cm' }, feedback: { vi: 'Vạch 30 mm nằm phía trên mặt nước; mặt nước dừng đúng ở vạch 20 mm.', en: '30 mm is above the water; the water stops right at 20 mm.' } }
            ],
            explain: { vi: 'Mặt nước ở vạch 20 mm; đổi sang cm: 20 mm = 2 cm (vì 10 mm = 1 cm).', en: 'Water is at 20 mm; since 10 mm = 1 cm, 20 mm = 2 cm.' } },

          { id: 's3rg-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Thứ Hai mưa 13 mm, Thứ Ba mưa 24 mm (giả sử). Cả hai ngày mưa tổng cộng bao nhiêu mm?', en: 'Monday had 13 mm of rain and Tuesday had 24 mm (assumed). How many mm of rain fell in total?' },
            answer: 37, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 11, feedback: { vi: '24 − 13 = 11 là hiệu hai ngày; tìm tổng cả hai ngày phải cộng lại.', en: '24 − 13 = 11 is the difference; add both days for the total.' } }
            ],
            wrongFeedback: { vi: 'Cộng 13 mm và 24 mm.', en: 'Add 13 mm and 24 mm.' },
            explain: { vi: '13 + 24 = 37 (mm).', en: '13 + 24 = 37 mm.' } },

          { id: 's3rg-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Đáy chai nhựa dày 10 mm, nhưng Lan dán vạch 0 của thước từ mặt bàn rồi đọc mặt nước là 28 mm. Lan sai ở đâu?', en: 'A bottle base is 10 mm thick, yet Lan tapes 0 mm at the table and reads 28 mm. What is Lan’s mistake?' },
            options: [
              { text: { vi: 'Chưa đặt vạch 0 ở đáy trong của chai', en: 'Did not align 0 mm at the inside bottom' }, correct: true, feedback: { vi: 'Chính xác! Đếm cả phần đáy nhựa 10 mm làm số đo tăng thêm 10 mm; mưa thật chỉ 18 mm.', en: 'Exact! Including the 10 mm plastic base adds 10 mm; true rain is only 18 mm.' } },
              { text: { vi: 'Lẽ ra Lan phải đọc từ miệng chai xuống', en: 'Lan should have read down from the rim' }, feedback: { vi: 'Mực nước dâng từ đáy lên nên phải đọc từ đáy trong lên trên.', en: 'Water rises from the bottom, so read upward from the inside bottom.' } },
              { text: { vi: 'Lan đo bằng chai nhựa nên không ra mm', en: 'Plastic bottles cannot measure in mm' }, feedback: { vi: 'Chai nhựa thẳng thành đo rất tốt nếu đặt đúng vạch 0 ở đáy trong.', en: 'Straight plastic bottles work well once 0 mm is set at the inside base.' } },
              { text: { vi: 'Lan làm đúng vì 28 mm gồm cả đáy chai', en: 'Lan is right since 28 mm includes base' }, feedback: { vi: 'Lượng mưa chỉ tính chiều cao cột nước, không cộng phần nhựa ở đáy.', en: 'Rainfall counts only water height, never the plastic thickness.' } }
            ],
            explain: { vi: 'Vạch 0 mm phải trùng với mặt đáy phẳng bên trong chai, không tính độ dày đáy nhựa.', en: 'Zero must align with the flat inside bottom, excluding the plastic base thickness.' } },

          { id: 's3rg-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Thứ Bảy mưa 36 mm, Chủ Nhật mưa 19 mm (giả sử). Thứ Bảy mưa nhiều hơn Chủ Nhật bao nhiêu mm?', en: 'Saturday had 36 mm of rain and Sunday had 19 mm (assumed). How many more mm fell on Saturday?' },
            answer: 17, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 27, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 36 − 19 = 17 mm (không phải 27).', en: 'Check the borrow: 36 − 19 = 17 mm (not 27).' } },
              { value: 55, feedback: { vi: '36 + 19 = 55 là tổng hai ngày; đề hỏi nhiều hơn bao nhiêu phải trừ.', en: '36 + 19 = 55 is the sum; subtract to find how much more.' } }
            ],
            wrongFeedback: { vi: 'Lấy 36 trừ 19.', en: 'Subtract 19 from 36.' },
            explain: { vi: '36 − 19 = 17 (mm).', en: '36 − 19 = 17 mm.' } },

          { id: 's3rg-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sáng Thứ Hai đo được 12 mm nhưng con quên đổ nước đi. Sáng Thứ Ba thước chỉ 20 mm (giả sử). Riêng ngày Thứ Ba mưa bao nhiêu mm?', en: 'Monday read 12 mm and you forgot to empty the jar. Tuesday reads 20 mm (assumed). How much rained on Tuesday alone?' },
            options: [
              { text: { vi: '8 mm', en: '8 mm' }, correct: true, feedback: { vi: 'Đúng! Nước cũ 12 mm vẫn còn trong ống, nên mưa riêng Thứ Ba là 20 − 12 = 8 mm.', en: 'Right! Monday’s 12 mm stayed inside, so Tuesday’s rain is 20 − 12 = 8 mm.' } },
              { text: { vi: '20 mm', en: '20 mm' }, feedback: { vi: '20 mm là tổng cả hai ngày gộp lại vì sáng Thứ Hai chưa đổ ống.', en: '20 mm is both days combined because Monday’s water was not emptied.' } },
              { text: { vi: '32 mm', en: '32 mm' }, feedback: { vi: '12 + 20 = 32 là cộng trùng lượng mưa Thứ Hai thêm một lần nữa.', en: '12 + 20 = 32 double-counts Monday’s rain.' } },
              { text: { vi: '12 mm', en: '12 mm' }, feedback: { vi: '12 mm là mưa của Thứ Hai; mực nước tăng từ 12 lên 20 là thêm 8 mm.', en: '12 mm was Monday’s rain; rising from 12 to 20 adds 8 mm.' } }
            ],
            explain: { vi: 'Phải trừ phần nước cũ còn sót lại: 20 − 12 = 8 mm.', en: 'Subtract the leftover water from Monday: 20 − 12 = 8 mm.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng lượng mưa Tuần 2 (giả sử) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed Week 2 rainfall table above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng lượng mưa Tuần 2 (giả sử, mm): T2: 8, T3: 14, T4: 0, T5: 22, T6: 10, T7: 6, CN: 0.', en: 'Assumed Week 2 rainfall (mm): Mon 8, Tue 14, Wed 0, Thu 22, Fri 10, Sat 6, Sun 0.' }
        },
        questions: [
          { id: 's3rg-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng Tuần 2 trên, tổng lượng mưa của cả 7 ngày là bao nhiêu mm?', en: 'From the Week 2 table above, what is the total rainfall across all 7 days (in mm)?' },
            answer: 60, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 54, feedback: { vi: 'Con quên cộng ngày Thứ Bảy (6 mm) rồi: 8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 mm.', en: 'Remember to include Saturday (6 mm): 8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 mm.' } }
            ],
            wrongFeedback: { vi: 'Cộng cả 7 số trong bảng: 8 + 14 + 0 + 22 + 10 + 6 + 0.', en: 'Add all 7 numbers in the table: 8 + 14 + 0 + 22 + 10 + 6 + 0.' },
            explain: { vi: '8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 (mm).', en: '8 + 14 + 0 + 22 + 10 + 6 + 0 = 60 mm.' } },

          { id: 's3rg-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trong bảng Tuần 2 trên, ngày mưa nhiều nhất nhiều hơn ngày Thứ Hai bao nhiêu mm?', en: 'In the Week 2 table above, how many more mm fell on the wettest day than on Monday?' },
            answer: 14, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 30, feedback: { vi: '22 + 8 = 30 là tổng hai ngày; đề hỏi nhiều hơn bao nhiêu phải trừ.', en: '22 + 8 = 30 is the sum; subtract to find the difference.' } }
            ],
            wrongFeedback: { vi: 'Lấy lượng mưa Thứ Năm (22 mm) trừ Thứ Hai (8 mm).', en: 'Subtract Monday (8 mm) from Thursday (22 mm).' },
            explain: { vi: '22 − 8 = 14 (mm).', en: '22 − 8 = 14 mm.' } },

          { id: 's3rg-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao các bác nông dân và đài khí tượng đều cần theo dõi lượng mưa (mm) mỗi ngày?', en: 'Why do farmers and weather stations track daily rainfall in mm?' },
            options: [
              { text: { vi: 'Biết lúc cần tưới cây và sớm phòng ngập lũ', en: 'Plan crop watering and prepare early for floods' }, correct: true, feedback: { vi: 'Chính xác! Mưa ít thì cần tưới thêm, còn mưa quá to nhiều ngày liền cần khơi rãnh, cảnh báo lũ.', en: 'Exact! Light rain means watering crops; heavy rain warns of flooding.' } },
              { text: { vi: 'Để làm cho trời mưa nhiều hơn vào mùa khô', en: 'To make it rain more during the dry season' }, feedback: { vi: 'Đo lượng mưa chỉ giúp ta ghi nhận và chủ động ứng phó, không làm đổi được thời tiết.', en: 'Measuring rain helps us plan ahead; it does not change the weather.' } },
              { text: { vi: 'Để biết chính xác hôm sau có mấy đám mây', en: 'To count the exact number of clouds tomorrow' }, feedback: { vi: 'Ống đo mưa đo chiều cao nước đã rơi, không đếm số đám mây.', en: 'A rain gauge measures fallen water depth, not cloud counts.' } },
              { text: { vi: 'Chỉ để tô màu đẹp hơn cho bản đồ địa lí', en: 'Only to add nicer colours to geography maps' }, feedback: { vi: 'Số liệu lượng mưa phục vụ trực tiếp cho trồng trọt, thuỷ lợi và an toàn phòng chống thiên tai.', en: 'Rainfall data directly guides farming, water storage, and flood safety.' } }
            ],
            explain: { vi: 'Số liệu lượng mưa giúp nông dân chủ động tưới tiêu và giúp địa phương cảnh báo ngập, lũ kịp thời.', en: 'Rainfall data guides irrigation for crops and provides early flood warnings.' } }
        ],
        mission: {
          vi: 'Cuối tuần này con thử cùng người lớn cắt một chai nhựa thẳng thành, dán thước mm từ đáy trong, đặt ngoài sân trống và ghi lượng mưa 3 ngày nhé.',
          en: 'This weekend, cut a straight plastic bottle with an adult, tape a mm ruler from the inside base, place it in an open yard, and log 3 days of rain.'
        }
      },

      review: {
        cards: [
          { id: 's3rg-r1', front: { vi: 'Ngày không có giọt mưa nào rơi, bảng lượng mưa ghi mấy mm?', en: 'On a completely dry day with no rain, what does the table record?' },
            back: { vi: '0 mm (trời không mưa).', en: '0 mm (no rainfall).' } },
          { id: 's3rg-r2', front: { vi: 'Sau khi đọc và ghi lượng mưa mỗi sáng, con cần làm gì với ống đo mưa?', en: 'After reading and logging rainfall each morning, what should you do with the gauge?' },
            back: { vi: 'Đổ sạch nước cũ đi để ngày hôm sau đo đúng lượng mưa mới.', en: 'Empty the old water so the next day measures only new rain.' } },
          { id: 's3rg-r3', front: { vi: 'Nên đặt ống đo mưa ở đâu để số đo chính xác nhất?', en: 'Where should you place a rain gauge for the most accurate reading?' },
            back: { vi: 'Ở nơi sân trống, mặt đất bằng phẳng, cách xa tán cây và mái nhà.', en: 'On flat ground in an open yard, away from trees and roofs.' } },
          { id: 's3rg-r4', front: { vi: 'Ngày đầu mưa 16 mm, ngày sau mưa 19 mm (giả sử). Cả hai ngày mưa mấy mm?', en: 'Day 1 had 16 mm and Day 2 had 19 mm (assumed). What is the total?' },
            back: { vi: '16 + 19 = 35 mm.', en: '16 + 19 = 35 mm.' } },
          { id: 's3rg-r5', front: { vi: 'Vì sao khi đọc vạch mm trên ống đo mưa cần đặt mắt ngang mặt nước?', en: 'Why should your eyes be level with the water when reading a rain gauge?' },
            back: { vi: 'Để đọc đúng vạch mm, không bị nhìn lệch cao hơn hay thấp hơn.', en: 'To read the exact mm mark without looking too high or too low.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

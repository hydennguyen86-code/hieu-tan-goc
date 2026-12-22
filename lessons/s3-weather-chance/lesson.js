/* s3-weather-chance - Ngày mai có mưa không: chắc chắn, có thể hay không thể? (Liên môn TNXH 3 Các đới khí hậu x Toán 3 Khả năng xảy ra, kiểm đếm).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All weather logs and tally counts are assumed illustrative data (số liệu giả sử).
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
  function bundle5(x, y, c) {
    return seg(x, y, x, y + 20, c, 2.4) + seg(x + 7, y, x + 7, y + 20, c, 2.4) +
      seg(x + 14, y, x + 14, y + 20, c, 2.4) + seg(x + 21, y, x + 21, y + 20, c, 2.4) +
      seg(x - 2, y + 17, x + 23, y + 3, c, 2.4);
  }
  function strokes(x, y, n, c) {
    var s = '';
    for (var i = 0; i < n; i++) s += seg(x + i * 7, y, x + i * 7, y + 20, c, 2.4);
    return s;
  }

  /* Hook figure: Mon, Tue, Wed rainy -> Thu ? */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="220" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Nhật ký tháng 7 (giả sử)', 'July weather log (assumed)', 19, BLUE) +
    '<rect x="24" y="90" width="82" height="122" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(65, 118, 'T2', 'Mon', 18, BLUE) + B(65, 168, 'Mưa', 'Rain', 18, INK) +
    '<rect x="114" y="90" width="82" height="122" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(155, 118, 'T3', 'Tue', 18, BLUE) + B(155, 168, 'Mưa', 'Rain', 18, INK) +
    '<rect x="204" y="90" width="82" height="122" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(245, 118, 'T4', 'Wed', 18, BLUE) + B(245, 168, 'Mưa', 'Rain', 18, INK) +
    '<rect x="294" y="90" width="82" height="122" rx="10" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(335, 118, 'T5?', 'Thu?', 18, ORANGE) + F(335, 192, '?', ORANGE, 30), 246);

  /* Why figure 1: Tally table for 30 July days (16 rain, 9 cloud, 5 sun) */
  var picTally = card(
    '<rect x="10" y="10" width="380" height="252" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 32, 'Kiểm đếm 30 ngày tháng 7 (giả sử)', '30-day July tally (assumed)', 18, BLUE) +
    seg(10, 64, 390, 64, BLUE, 2) + seg(10, 132, 390, 132, '#cbd5e1', 1.5) + seg(10, 200, 390, 200, '#cbd5e1', 1.5) +
    B(66, 88, 'Mưa', 'Rain', 18, BLUE) + bundle5(132, 88, BLUE) + bundle5(172, 88, BLUE) + bundle5(212, 88, BLUE) + strokes(252, 88, 1, BLUE) + F(342, 106, '16', BLUE, 22) +
    B(66, 156, 'Mây', 'Cloud', 18, INK) + bundle5(132, 156, '#475569') + strokes(172, 156, 4, '#475569') + F(342, 174, '9', INK, 22) +
    B(66, 224, 'Nắng', 'Sun', 18, ORANGE) + bundle5(132, 224, ORANGE) + F(342, 242, '5', ORANGE, 22), 274);

  /* Why figure 2: one closed box (only Sun, Rain, Cloud cards) -> certain, possible, impossible in the same draw */
  function miniCard(x, vi, en, fill, stroke, color) {
    return '<rect x="' + x + '" y="62" width="104" height="54" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      B(x + 52, 84, vi, en, 20, color);
  }
  var picThree = card(
    '<rect x="12" y="12" width="376" height="118" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Hộp chỉ có 3 thẻ, rút 1 thẻ', 'A box of only 3 cards, draw 1', 18, PURPLE) +
    miniCard(32, 'Nắng', 'Sun', FILL.yellow, ORANGE, ORANGE) + miniCard(148, 'Mưa', 'Rain', FILL.blue, BLUE, BLUE) +
    miniCard(264, 'Mây', 'Cloud', FILL.grey, '#64748b', INK) +
    '<rect x="12" y="138" width="376" height="74" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 166, 'Chắc chắn: thẻ nắng, mưa hoặc mây', 'Certain: a sun, rain or cloud card', 18, GREEN) +
    '<rect x="12" y="222" width="376" height="74" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 250, 'Có thể: rút được thẻ mưa', 'Possible: drawing the rain card', 18, BLUE) +
    '<rect x="12" y="306" width="376" height="74" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 334, 'Không thể: rút được thẻ tuyết', 'Impossible: drawing a snow card', 18, RED), 394);

  /* Connect figure: 30 assumed September days (14 rain, 10 cloud, 6 sun) */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="202" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Tháng 9 Cần Thơ (30 ngày giả sử)', 'Sep in Can Tho (30 assumed days)', 18, BLUE) +
    '<rect x="24" y="94" width="110" height="104" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(79, 120, 'Mưa', 'Rain', 18, BLUE) + F(79, 184, '14', BLUE, 24) +
    '<rect x="145" y="94" width="110" height="104" rx="10" fill="' + FILL.grey + '" stroke="#64748b" stroke-width="2"/>' +
    B(200, 120, 'Mây', 'Cloud', 18, INK) + F(200, 184, '10', INK, 24) +
    '<rect x="266" y="94" width="110" height="104" rx="10" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(321, 120, 'Nắng', 'Sun', 18, ORANGE) + F(321, 184, '6', ORANGE, 24), 226);

  /* Apply figure: 31 assumed August days in Nha Trang (19 sun, 8 cloud, 4 rain) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="218" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.yellow + '"/>' +
    B(200, 36, 'Tháng 8 Nha Trang (31 ngày giả sử)', 'Aug Nha Trang (31 assumed days)', 18, ORANGE) +
    seg(12, 70, 388, 70, ORANGE, 2) + seg(12, 122, 388, 122, '#cbd5e1', 1.5) + seg(12, 174, 388, 174, '#cbd5e1', 1.5) +
    seg(254, 70, 254, 230, '#cbd5e1', 1.8) +
    B(132, 92, 'Ngày nắng', 'Sunny days', 18, ORANGE) + F(320, 104, '19 ngày', ORANGE, 19) +
    B(132, 144, 'Nhiều mây', 'Cloudy days', 18, INK) + F(320, 156, '8 ngày', INK, 19) +
    B(132, 196, 'Ngày mưa', 'Rainy days', 18, BLUE) + F(320, 208, '4 ngày', BLUE, 19), 244);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'THỜI TIẾT & KHẢ NĂNG XẢY RA', 'WEATHER & CHANCE', { size: 22, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Kiểm đếm bó 5', 'Bundles of 5', 22, BLUE) +
      B(122, 196, 'Đếm cả 30 ngày', 'Count all 30 days', 22, INK) +
      B(122, 252, 'Trừ so nhiều, ít', 'Subtract to compare', 22, GREEN);
    s += cell(245, 100, GREEN) + B(357, 140, 'Chắc chắn', 'Certain', 22, GREEN) +
      B(357, 196, 'Luôn xảy ra', 'Always happens', 22, INK) +
      B(357, 252, 'Thẻ nắng/mưa/mây', 'Sun/rain/cloud card', 22, GREEN);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Có thể', 'Possible', 22, ORANGE) +
      B(122, 418, 'Có lúc xảy ra', 'May or may not', 22, INK) +
      B(122, 474, 'Ngày mai có mưa', 'Rain tomorrow', 22, BLUE);
    s += cell(245, 322, RED) + B(357, 362, 'Không thể', 'Impossible', 22, RED) +
      B(357, 418, 'Không bao giờ có', 'Never happens', 22, INK) +
      B(357, 474, 'Rút thẻ tuyết', 'Draw a snow card', 22, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Ít khi KHÔNG phải là không thể!', 'Rare is NOT impossible!', 22, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpTally = card(B(200, 64, 'Gom bó 5 gạch để đếm nhanh', 'Group 5 tallies to count fast', 18, BLUE) +
    B(200, 134, 'Trừ hai số tìm nhiều ít', 'Subtract to compare counts', 18, INK), 210);
  var kpRain = card(B(200, 64, 'Mùa mưa vẫn có ngày nắng', 'Rainy season still has sun', 18, ORANGE) +
    B(200, 134, 'Ngày mai mưa chỉ là có thể', 'Rain tomorrow is only possible', 18, INK), 210);
  var kpRare = card(B(200, 64, 'Ít khi vẫn là có thể', 'Rare events are still possible', 18, PURPLE) +
    B(200, 134, 'Không thể là không bao giờ', 'Impossible means never happens', 18, INK), 210);
  var kpZone = card(B(200, 64, 'Hộp chỉ có nắng, mưa, mây', 'Box has only sun, rain, cloud', 18, RED) +
    B(200, 134, 'Rút thẻ tuyết là không thể', 'Drawing snow is impossible', 18, INK), 210);

  KL.registerLesson({
    id: 's3-weather-chance',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Tháng 7 đã mưa liền ba ngày: ngày mai có chắc chắn mưa không, và kiểm đếm lịch thời tiết giúp con trả lời thế nào?',
      en: 'It rained three days in a row in July: is rain tomorrow certain, and how does tallying the calendar help?'
    },

    terms: [
      { vi: 'kiểm đếm', en: 'tallying', note: { vi: 'vẽ gạch gom theo từng bó 5 để đếm số ngày thật nhanh', en: 'drawing strokes in bundles of 5 to count days quickly' } },
      { vi: 'chắc chắn', en: 'certain', note: { vi: 'sự kiện luôn luôn xảy ra, không có trường hợp ngược lại', en: 'an event that always happens with no exception' } },
      { vi: 'có thể', en: 'possible', note: { vi: 'sự kiện có lúc xảy ra, có lúc không (kể cả khi ít khi xảy ra)', en: 'an event that may or may not happen, even if rare' } },
      { vi: 'không thể', en: 'impossible', note: { vi: 'sự kiện không bao giờ xảy ra được trong điều kiện đó', en: 'an event that can never happen under those conditions' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'TNXH 3 Bài 27: Trái Đất và các đới khí hậu', en: 'Nature & Society 3: Earth and climate zones' },
        url: 'https://www.youtube.com/watch?v=7qyqRDEhySo' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Có thể, chắc chắn, không thể (Toán 3)', en: 'Possible, certain, impossible (Maths 3)' },
        url: 'https://www.youtube.com/watch?v=QVQa6bH_vBM' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Khí hậu các mùa ở Việt Nam', en: 'Seasons and climate in Viet Nam' },
        url: 'https://www.youtube.com/watch?v=h8nSo_QumkE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chắc chắn, có thể, không thể lớp 3 (tiếng Anh)', en: 'Certain possible impossible probability grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('certain possible impossible probability grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bảng kiểm đếm thời tiết cho thiếu nhi (tiếng Anh)', en: 'Tally charts weather graph for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('tally charts weather graph for kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Tháng 7 ở miền Nam đang vào mùa mưa. Thứ Hai, Thứ Ba và Thứ Tư đều mưa rào (giả sử). Bạn Khôi nói: "Mưa ba ngày liền nên Thứ Năm CHẮC CHẮN sẽ mưa!"',
          en: 'July in southern Vietnam is rainy season. Monday, Tuesday and Wednesday all rained (assumed). Khoi says: "Three rainy days mean Thursday is CERTAIN to rain!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Nhật ký giả sử: Thứ Hai, Thứ Ba, Thứ Tư đều mưa; Thứ Năm có dấu hỏi.', en: 'Assumed log: Mon, Tue, Wed rained; Thursday has a question mark.' }
        },
        prompt: { vi: 'Theo con, nhận xét của bạn Khôi đúng hay chưa đúng?', en: 'Is Khoi’s statement right or not?' },
        options: [
          { text: { vi: 'Đúng, mưa ba ngày liền thì mai chắc chắn mưa', en: 'Right, three wet days mean rain tomorrow' } },
          { text: { vi: 'Chưa đúng, Thứ Năm không thể mưa nữa', en: 'Not right, Thursday is sure to stay dry' } },
          { text: { vi: 'Chưa đúng, Thứ Năm chỉ là có thể mưa', en: 'Not right, rain on Thursday is possible' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Chưa đúng!** Mùa mưa có nhiều ngày mưa nhưng vẫn xen ngày nắng và ngày mây, nên Thứ Năm chỉ là **"có thể"** mưa.',
          en: '**Not right!** Rainy season still mixes in sunny and cloudy days, so rain on Thursday is only **"possible"**.'
        }
      },

      explore: {
        intro: {
          vi: 'Lọc các ngày mưa trên lịch 30 ngày tháng 7 (giả sử), tự đếm số ngày mưa rồi xếp hai câu thời tiết vào đúng hộp.',
          en: 'Filter rainy days on the 30-day July log (assumed), count them, then sort two weather cards.'
        },
        widget: 's3-weather-chance/weather-tally',
        tasks: [
          { id: 'filter-rain', auto: true, text: { vi: 'Bấm "Lọc ngày mưa" trên lịch 30 ngày.', en: 'Tap "Filter rain" on the 30-day calendar.' } },
          { id: 'check-rain', auto: true, text: { vi: 'Đếm và chọn đúng số ngày mưa của tháng 7.', en: 'Count and pick the right number of rainy days.' } },
          { id: 'check-snow', auto: true, text: { vi: 'Xếp đúng câu rút được thẻ tuyết từ hộp nắng, mưa, mây.', en: 'Sort the card "draw a snow card from the sun, rain, cloud box".' } },
          { id: 'check-tomorrow', auto: true, text: { vi: 'Xếp đúng câu ngày mai trong tháng 7 có mưa.', en: 'Sort the rain tomorrow in July card.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Kiểm đếm lịch thời tiết và hiểu khí hậu giúp con chọn đúng mức khả năng.',
            en: 'Tallying weather logs and knowing climate help you pick the right chance level.'
          } },
          { type: 'chain', title: { vi: 'Kiểm đếm bó 5 và ba mức khả năng', en: 'Bundles of 5 and three chance levels' }, items: [
            { svg: picTally, alt: { vi: 'Bảng kiểm đếm 30 ngày tháng 7 giả sử: 16 mưa (3 bó 5 + 1), 9 mây, 5 nắng.', en: 'Assumed 30-day July tally: 16 rain (3 fives + 1), 9 cloud, 5 sun.' },
              text: { vi: 'Gom **bó 5 gạch** để đếm nhanh: mùa mưa vẫn có ngày nắng.', en: 'Group **bundles of 5** to count fast: rainy season still has sun.' } },
            { svg: picThree, alt: { vi: 'Hộp chỉ có 3 thẻ nắng, mưa, mây, rút 1 thẻ. Chắc chắn: được thẻ nắng, mưa hoặc mây; Có thể: được thẻ mưa; Không thể: được thẻ tuyết.', en: 'A box of only 3 cards: sun, rain, cloud; draw 1. Certain: a sun, rain or cloud card; Possible: the rain card; Impossible: a snow card.' },
              text: { vi: 'Cùng một hộp thẻ: **chắc chắn, có thể, không thể** khác nhau thế nào.', en: 'One box of cards shows **certain, possible, impossible** side by side.' } }
          ] },
          { type: 'check', question: { id: 's3wc-c1', type: 'mcq',
            prompt: { vi: 'Ở một tháng khác (giả sử), hàng "Mưa" có 3 bó 5 gạch và 3 gạch lẻ. Có bao nhiêu ngày mưa?', en: 'In another assumed month, the "Rain" row has 3 bundles of 5 strokes plus 3 extra strokes. How many rainy days?' },
            options: [
              { text: { vi: '18 ngày', en: '18 days' }, correct: true, feedback: { vi: 'Đúng! 5 + 5 + 5 + 3 = 18 ngày.', en: 'Right! 5 + 5 + 5 + 3 = 18 days.' } },
              { text: { vi: '12 ngày', en: '12 days' }, feedback: { vi: 'Mỗi bó có gạch chéo là 5 ngày, 3 bó rồi cộng thêm 3 gạch lẻ.', en: 'Each crossed bundle is 5 days; count 3 bundles then add 3.' } },
              { text: { vi: '13 ngày', en: '13 days' }, feedback: { vi: 'Đếm 3 bó 5 gạch rồi cộng thêm 3 gạch lẻ, không phải 2 bó.', en: 'Count 3 bundles of 5 plus 3 extra strokes, not 2 bundles.' } },
              { text: { vi: '20 ngày', en: '20 days' }, feedback: { vi: '20 ngày phải là 4 bó 5 gạch; ở đây chỉ có 3 bó và 3 gạch.', en: '20 days needs 4 bundles of 5; here there are 3 bundles plus 3.' } }
            ],
            explain: { vi: 'Đếm 3 bó 5 gạch rồi cộng 3 gạch lẻ được 18 ngày.', en: 'Count 3 bundles of 5, then add 3 extra strokes to get 18 days.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Cẩn thận nhé:** "Rất hiếm khi" vẫn là **có thể**. **Không thể** là không bao giờ xảy ra, như rút thẻ tuyết từ hộp không có thẻ tuyết.',
            en: '**Watch out:** "Very rarely happens" is still **possible**. Use **impossible** only when an event can never happen, like drawing a snow card from a box with no snow card.'
          } },
          { type: 'check', question: { id: 's3wc-c2', type: 'mcq',
            prompt: { vi: 'Hộp chỉ có 2 thẻ: Mưa, Mây. Con rút 1 thẻ. Câu "Rút được thẻ Nắng" thuộc nhóm nào?', en: 'A box has only 2 cards: Rain, Cloud. You draw 1 card. Which box fits "I draw the Sun card"?' },
            options: [
              { text: { vi: 'Không thể', en: 'Impossible' }, correct: true, feedback: { vi: 'Chuẩn! Trong hộp không có thẻ Nắng nên không bao giờ rút được thẻ Nắng.', en: 'Spot on! There is no Sun card in the box, so you can never draw one.' } },
              { text: { vi: 'Có thể', en: 'Possible' }, feedback: { vi: '"Có thể" là có lúc xảy ra. Hộp không có thẻ Nắng nên rút lần nào cũng không ra Nắng.', en: '"Possible" means it sometimes happens. With no Sun card in the box, no draw can give Sun.' } },
              { text: { vi: 'Chắc chắn', en: 'Certain' }, feedback: { vi: 'Chắc chắn là lúc nào cũng xảy ra. Ở hộp này, rút được thẻ Mưa hoặc Mây mới là chắc chắn.', en: 'Certain means it always happens. In this box, drawing the Rain or Cloud card is what is certain.' } },
              { text: { vi: 'Vừa có thể vừa chắc chắn', en: 'Both possible and certain' }, feedback: { vi: 'Mỗi sự kiện chỉ thuộc đúng một mức; rút được thẻ Nắng từ hộp này là không thể.', en: 'Each event fits one level; drawing the Sun card from this box is impossible.' } }
            ],
            explain: { vi: 'Hộp chỉ có thẻ Mưa và Mây: rút được thẻ Nắng là không thể, còn rút được thẻ Mưa hoặc Mây là chắc chắn.', en: 'The box holds only Rain and Cloud: drawing Sun is impossible, and drawing Rain or Cloud is certain.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: kiểm đếm bó 5; chắc chắn (rút thẻ nắng, mưa hoặc mây từ hộp chỉ có ba thẻ đó); có thể (ngày mai có mưa); không thể (rút thẻ tuyết); ít khi không phải là không thể.', en: 'Four-box map: bundles of 5; certain (a sun, rain or cloud card from a box of only those); possible (rain tomorrow); impossible (a snow card); rare is not impossible.' },
          caption: { vi: 'Tóm tắt kiểm đếm lịch thời tiết và ba mức khả năng xảy ra.', en: 'Summary of weather tallies and the three chance levels.' }
        },
        keyPoints: [
          { svg: kpTally, alt: { vi: 'Gom bó 5 gạch để đếm nhanh.', en: 'Group 5 tallies to count fast.' },
            text: { vi: 'Gom bó 5 gạch để đếm nhanh.', en: 'Group 5 tallies to count fast.' } },
          { svg: kpRain, alt: { vi: 'Mùa mưa vẫn có ngày nắng.', en: 'Rainy season still has sun.' },
            text: { vi: 'Mùa mưa vẫn có ngày nắng.', en: 'Rainy season still has sun.' } },
          { svg: kpRare, alt: { vi: 'Ít khi vẫn là có thể.', en: 'Rare events are still possible.' },
            text: { vi: 'Ít khi vẫn là có thể.', en: 'Rare events are still possible.' } },
          { svg: kpZone, alt: { vi: 'Hộp chỉ có thẻ nắng, mưa, mây: rút thẻ tuyết là không thể.', en: 'A box of only sun, rain, cloud cards: drawing snow is impossible.' },
            text: { vi: 'Không có thẻ tuyết thì không thể rút.', en: 'No snow card: drawing one is impossible.' } }
        ],
        links: [
          { lesson: 's3-climate-zones', note: { vi: 'Bài Các đới khí hậu giúp con biết mỗi đới thường nóng hay lạnh, để chọn từ khả năng cho đúng.', en: 'Climate zones shows which zones are usually hot or cold, so you pick chance words wisely.' } },
          { lesson: 'm3-chance', note: { vi: 'Bài Khả năng xảy ra giúp con luyện thêm chắc chắn, có thể, không thể với hộp bi.', en: 'Chance helps you practise certain, possible, and impossible with marbles.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3wc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Bảng 30 ngày tháng 9 giả sử ở Cần Thơ: 14 ngày mưa, 10 ngày mây, 6 ngày nắng.', en: 'Assumed 30-day September log in Can Tho: 14 rainy, 10 cloudy, 6 sunny.' }
            },
            prompt: { vi: 'Nhìn bảng 30 ngày tháng 9 giả sử ở Cần Thơ (mùa mưa đới nóng). Nói "Ngày mai trời nắng" thuộc mức nào?', en: 'Look at the assumed 30-day September log in Can Tho (tropical rainy season). What level is "It will be sunny tomorrow"?' },
            options: [
              { text: { vi: 'Có thể, vì tháng có cả nắng và mưa', en: 'Possible, since both sun and rain occur' }, correct: true, feedback: { vi: 'Đúng! Tháng 9 có ngày nắng nhưng cũng có ngày mưa, ngày mây, nên ngày mai nắng là "có thể".', en: 'Right! September has sunny days but also rainy and cloudy days, so sun tomorrow is "possible".' } },
              { text: { vi: 'Không thể, vì ngày nắng ít nhất bảng', en: 'Impossible, since sun is the rarest' }, feedback: { vi: 'Ít nhất bảng vẫn là có xảy ra; ít khi không phải là "không thể".', en: 'The rarest still happens; rare is not "impossible".' } },
              { text: { vi: 'Chắc chắn, vì tháng nào cũng có nắng', en: 'Certain, since every month has sun' }, feedback: { vi: 'Tháng có nắng chưa đủ để ngày mai chắc chắn nắng; vẫn còn 14 ngày mưa và 10 ngày mây.', en: 'Some sun in the month does not make tomorrow sure to be sunny; there are still 14 rainy and 10 cloudy days.' } },
              { text: { vi: 'Không xếp được vì chưa hết cả năm', en: 'Cannot sort without a whole year' }, feedback: { vi: 'Chỉ cần biết tháng có cả ngày nắng lẫn ngày không nắng là xếp được vào "có thể".', en: 'Seeing both sunny and non-sunny days in the month is enough to pick "possible".' } }
            ],
            explain: { vi: 'Tháng 9 có cả ngày nắng lẫn ngày mưa, ngày mây, nên ngày mai nắng là "có thể".', en: 'September has sunny days as well as rainy and cloudy days, so sun tomorrow is "possible".' } },

          { id: 's3wc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo bảng tháng 9 giả sử ở Cần Thơ (14 ngày mưa, 10 ngày mây, 6 ngày nắng), số ngày mưa nhiều hơn số ngày nắng bao nhiêu ngày?', en: 'From the assumed September table in Can Tho (14 rainy, 10 cloudy, 6 sunny), how many more rainy days than sunny days are there?' },
            answer: 8, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 20, feedback: { vi: 'So nhiều hơn bao nhiêu thì trừ, không cộng 14 + 6: 14 − 6 = 8 ngày.', en: 'Subtract, do not add 14 + 6: 14 − 6 = 8 days.' } },
              { value: 4, feedback: { vi: '14 − 10 = 4 là so với ngày mây; đề hỏi so với ngày nắng (6).', en: '14 − 10 = 4 compares with cloudy; compare with sunny (6).' } }
            ],
            wrongFeedback: { vi: 'Lấy số ngày mưa (14) trừ số ngày nắng (6).', en: 'Subtract sunny days (6) from rainy days (14).' },
            explain: { vi: '14 − 6 = 8 (ngày).', en: '14 − 6 = 8 days.' } },

          { id: 's3wc-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bảng tháng 2 mùa khô ở miền Nam (giả sử) chỉ ghi nhận 1 ngày mưa trái mùa. Bạn An nói: "Vậy tháng 2 KHÔNG THỂ có mưa." An sai ở đâu?', en: 'An assumed February dry-season log had only 1 rainy day. An says: "So rain in February is IMPOSSIBLE." What is An’s mistake?' },
            options: [
              { text: { vi: 'Nhầm giữa ít khi xảy ra với không thể', en: 'Confused rarely happens with impossible' }, correct: true, feedback: { vi: 'Chuẩn! Dù chỉ có 1 ngày mưa thì mưa vẫn xảy ra được, nên là "có thể".', en: 'Spot on! Even 1 rainy day shows rain can happen, so it is "possible".' } },
              { text: { vi: 'Tháng 2 ở miền Nam là tháng mưa nhiều nhất', en: 'February is the rainiest month in the south' }, feedback: { vi: 'Tháng 2 là mùa khô, nhưng mùa khô vẫn có thể xuất hiện mưa trái mùa.', en: 'February is dry season, yet occasional showers can still occur.' } },
              { text: { vi: 'Phải nói tháng 2 chắc chắn có mưa mỗi ngày', en: 'Should say February is certain to rain daily' }, feedback: { vi: '1 ngày mưa trên cả tháng càng không thể nói là "chắc chắn".', en: '1 rainy day in the month is certainly not "certain".' } },
              { text: { vi: 'An nói đúng vì 1 ngày quá ít để tính', en: 'An is right since 1 day is too small' }, feedback: { vi: 'Chỉ cần có 1 ngày xảy ra là không còn là "không thể" nữa.', en: 'Even 1 occurrence rules out "impossible".' } }
            ],
            explain: { vi: 'Ít khi xảy ra vẫn thuộc mức "có thể", không phải "không thể".', en: 'Rare events are still "possible", never "impossible".' } },

          { id: 's3wc-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Khi kiểm đếm ngày nắng trong tháng 1 (giả sử), tổ con ghi được 4 bó 5 gạch và thêm 3 gạch lẻ. Đó là bao nhiêu ngày nắng?', en: 'When tallying sunny days in January (assumed), your group draws 4 bundles of 5 strokes plus 3 extra strokes. How many sunny days is that?' },
            answer: 23, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 19, feedback: { vi: 'Mỗi bó là 5 gạch (không phải 4): 4 × 5 + 3 = 23.', en: 'Each bundle is 5 (not 4): 4 × 5 + 3 = 23.' } },
              { value: 20, feedback: { vi: '4 bó là 20 ngày, nhớ cộng thêm 3 gạch lẻ nữa.', en: '4 bundles make 20; remember the 3 extra strokes.' } }
            ],
            wrongFeedback: { vi: 'Tính 4 × 5 = 20 rồi cộng thêm 3.', en: 'Compute 4 × 5 = 20, then add 3.' },
            explain: { vi: '4 × 5 + 3 = 23 (ngày).', en: '4 × 5 + 3 = 23 days.' } },

          { id: 's3wc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bản tin thời tiết báo: "Chiều mai có thể có mưa rào." Con nên hiểu và chuẩn bị thế nào khi đi học?', en: 'The forecast says: "Showers are possible tomorrow afternoon." How should you understand and prepare?' },
            options: [
              { text: { vi: 'Mang áo mưa phòng mưa, biết trời có thể tạnh', en: 'Pack rain gear, knowing it may stay dry' }, correct: true, feedback: { vi: 'Rất hợp lý! Dự báo nói khả năng xảy ra giúp con chủ động mang áo mưa.', en: 'Sensible! A forecast signals chance so you can prepare ahead.' } },
              { text: { vi: 'Nghỉ học vì bản tin khẳng định chắc chắn bão', en: 'Skip school because a storm is guaranteed' }, feedback: { vi: '"Có thể có mưa rào" không phải bão lớn chắc chắn xảy ra.', en: '"Possible showers" does not mean a guaranteed severe storm.' } },
              { text: { vi: 'Khỏi mang áo mưa vì có thể nghĩa là không mưa', en: 'Skip rain gear since possible means dry' }, feedback: { vi: '"Có thể" nghĩa là mưa hoàn toàn có khả năng xảy ra nên cần mang áo mưa.', en: '"Possible" means rain really can happen, so bring rain gear.' } },
              { text: { vi: 'Mang áo khoác tuyết dày thay cho áo mưa', en: 'Pack a thick snow coat instead of rain gear' }, feedback: { vi: 'Bản tin chỉ báo có thể có mưa rào, không nói gì về tuyết; áo mưa mới hợp.', en: 'The forecast only says showers are possible, nothing about snow; rain gear fits.' } }
            ],
            explain: { vi: '"Có thể mưa" nghĩa là trời có thể mưa hoặc tạnh, nên mang áo mưa phòng trước là tốt nhất.', en: '"Possible rain" means it may rain or stay dry, so packing rain gear is wise.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thời tiết tháng 8 giả sử ở Nha Trang (31 ngày) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed 31-day August weather table in Nha Trang above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng thời tiết tháng 8 giả sử ở Nha Trang: 19 ngày nắng, 8 ngày nhiều mây, 4 ngày mưa.', en: 'Assumed August weather in Nha Trang: 19 sunny, 8 cloudy, 4 rainy days.' }
        },
        questions: [
          { id: 's3wc-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng tháng 8 giả sử ở Nha Trang trên, tổng số ngày nắng (19) và ngày nhiều mây (8) là bao nhiêu ngày?', en: 'From the assumed August table in Nha Trang, what is the total of sunny days (19) and cloudy days (8)?' },
            answer: 27, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 31, feedback: { vi: '31 là cả tháng gồm luôn 4 ngày mưa; chỉ cộng 19 + 8.', en: '31 includes the 4 rainy days; add only 19 + 8.' } },
              { value: 23, feedback: { vi: '19 + 4 = 23 là cộng nhầm với ngày mưa; ngày mây là 8.', en: '19 + 4 = 23 added rainy days; cloudy days is 8.' } }
            ],
            wrongFeedback: { vi: 'Cộng ngày nắng và ngày nhiều mây: 19 + 8.', en: 'Add sunny and cloudy days: 19 + 8.' },
            explain: { vi: '19 + 8 = 27 (ngày).', en: '19 + 8 = 27 days.' } },

          { id: 's3wc-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vẫn trong bảng tháng 8 ở Nha Trang trên, số ngày nắng (19) nhiều hơn số ngày mưa (4) bao nhiêu ngày?', en: 'In the same August table in Nha Trang, how many more sunny days (19) than rainy days (4) are there?' },
            answer: 15, tolerance: 0, unit: { vi: 'ngày', en: 'days' },
            commonErrors: [
              { value: 23, feedback: { vi: 'Tìm nhiều hơn bao nhiêu thì trừ: 19 − 4 = 15 ngày.', en: 'Subtract 19 − 4 = 15 days, do not add.' } },
              { value: 11, feedback: { vi: '19 − 8 = 11 là so với ngày mây; đề hỏi so với ngày mưa (4).', en: '19 − 8 = 11 compares with cloudy; compare with rainy (4).' } }
            ],
            wrongFeedback: { vi: 'Lấy 19 trừ 4.', en: 'Subtract 4 from 19.' },
            explain: { vi: '19 − 4 = 15 (ngày).', en: '19 − 4 = 15 days.' } },

          { id: 's3wc-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong bốn câu về thời tiết và thiên nhiên dưới đây, câu nào là sự kiện CHẮC CHẮN xảy ra?', en: 'Among the four statements below, which event is CERTAIN to happen?' },
            options: [
              { text: { vi: 'Sáng mai Mặt Trời mọc ở phía đông', en: 'Tomorrow morning the Sun rises in the east' }, correct: true, feedback: { vi: 'Đúng! Nhờ Trái Đất tự quay đều, Mặt Trời luôn mọc ở phía đông mỗi sáng.', en: 'Right! Because Earth rotates steadily, the Sun rises in the east every morning.' } },
              { text: { vi: 'Chiều mai trời sẽ có mưa rào lớn', en: 'Tomorrow afternoon will have heavy rain' }, feedback: { vi: 'Mưa rào chiều mai chỉ là "có thể", không chắc chắn.', en: 'Afternoon rain is only "possible", not certain.' } },
              { text: { vi: 'Rút thẻ Tuyết từ hộp nắng, mưa, mây', en: 'Drawing Snow from a sun/rain/cloud box' }, feedback: { vi: 'Hộp không có thẻ Tuyết nên rút được thẻ Tuyết là "không thể".', en: 'The box has no Snow card, so drawing one is "impossible".' } },
              { text: { vi: 'Tháng 8 ở Nha Trang không mưa ngày nào', en: 'August in Nha Trang has no rainy day at all' }, feedback: { vi: 'Bảng tháng 8 vẫn có 4 ngày mưa nên không thể nói chắc chắn không mưa.', en: 'The August log still has 4 rainy days, so zero rain is not certain.' } }
            ],
            explain: { vi: 'Mặt Trời mọc ở phía đông là quy luật tự nhiên chắc chắn xảy ra mỗi sáng.', en: 'The Sun rising in the east is a natural rule that happens with certainty every morning.' } }
        ],
        mission: {
          vi: 'Con hãy lập bảng kiểm đếm thời tiết (nắng, nhiều mây, mưa) trong 7 ngày tới ở nơi con sống bằng gạch bó 5 rồi so xem kiểu thời tiết nào nhiều nhất nhé.',
          en: 'Keep a 7-day tally chart of sunny, cloudy, and rainy days where you live and see which type occurs most.'
        }
      },

      review: {
        cards: [
          { id: 's3wc-r1', front: { vi: 'Vì sao khi kiểm đếm ngày mưa ta gom thành từng bó 5 gạch?', en: 'Why do we group tally strokes into bundles of 5?' },
            back: { vi: 'Để đếm nhẩm theo 5, 10, 15, 20 thật nhanh và ít bị đếm sót.', en: 'So we can skip-count by 5s quickly and avoid miscounting.' } },
          { id: 's3wc-r2', front: { vi: 'Hôm qua mưa to thì nói "ngày mai chắc chắn mưa" đúng hay sai?', en: 'If it rained heavily yesterday, is "tomorrow is certain to rain" right?' },
            back: { vi: 'Sai. Thời tiết thay đổi từng ngày nên ngày mai có mưa chỉ là "có thể".', en: 'Wrong. Weather changes daily, so rain tomorrow is only "possible".' } },
          { id: 's3wc-r3', front: { vi: 'Vào mùa khô ít mưa, nói "mùa khô không thể có mưa" đúng hay sai?', en: 'During dry season with rare showers, is "rain is impossible in dry season" right?' },
            back: { vi: 'Sai. Mùa khô vẫn có thể có mưa trái mùa; chỉ dùng "không thể" khi không bao giờ xảy ra.', en: 'Wrong. Dry season can still get rare showers; "impossible" means never.' } },
          { id: 's3wc-r4', front: { vi: 'Hộp chỉ có thẻ Nắng, Mưa, Mây. Vì sao rút được thẻ Tuyết là "không thể"?', en: 'A box has only Sun, Rain, Cloud cards. Why is drawing a Snow card "impossible"?' },
            back: { vi: 'Vì trong hộp không có thẻ Tuyết nào. Còn rút được thẻ Nắng, Mưa hoặc Mây là "chắc chắn".', en: 'Because there is no Snow card in the box. Drawing a Sun, Rain or Cloud card is "certain".' } },
          { id: 's3wc-r5', front: { vi: 'Bảng có 22 ngày nắng và 5 ngày mưa. Muốn biết nắng nhiều hơn mưa mấy ngày, ta tính thế nào?', en: 'A table has 22 sunny days and 5 rainy days. How do you find how many more sunny days?' },
            back: { vi: 'Lấy số ngày nắng trừ số ngày mưa: 22 − 5 = 17 ngày.', en: 'Subtract rainy days from sunny days: 22 − 5 = 17 days.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* s3-museum-visit - Đi thăm di tích: mấy giờ đến, mua vé hết bao nhiêu? (Liên môn TNXH 3 Di tích, danh lam x Toán 3 Xem đồng hồ, tiền Việt Nam).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Heritage sites named (Hoàng thành Thăng Long, Văn Miếu – Quốc Tử Giám, Cố đô Hoa Lư) are real;
 * all ticket prices, opening hours and travel durations are assumed illustrative numbers (số liệu giả sử).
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

  /* Hook figure: Hoàng thành Thăng Long assumed hours, depart 11:00 + 45 min */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 38, 'Giờ mở (giả sử)', 'Hours (assumed)', 18, BLUE) +
    B(102, 98, 'Sáng: 7:30–11:30', 'AM: 7:30–11:30', 18, INK) +
    B(102, 148, 'Nghỉ: 11:30–13:30', 'Break: 11:30–13:30', 18, RED) +
    B(102, 198, 'Chiều: 13:30–17:00', 'PM: 13:30–17:00', 18, INK) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 38, 'Dự định của bố', 'Dad’s plan', 18, ORANGE) +
    B(298, 102, 'Đi lúc 11:00', 'Leave at 11:00', 18, INK) +
    B(298, 152, 'Xe chạy 45 phút', '45-min ride', 18, ORANGE) +
    B(298, 200, 'Đến có kịp không?', 'Open on arrival?', 18, RED), 250);

  /* Why figure 1: Separate assumed example 8:25 + 45 min = 9:10 (does not leak c1) */
  var picClockAdd = card(
    '<rect x="12" y="12" width="376" height="104" rx="12" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Tách 45 phút để nhảy tròn giờ', 'Split 45 min to reach whole hour', 18, ORANGE) +
    F(200, 96, '8:25 + 35 ph → 9:00', INK, 20) +
    '<rect x="12" y="128" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 154, 'Cộng phần phút còn dư (45 − 35 = 10)', 'Add remaining minutes (45 − 35 = 10)', 18, GREEN) +
    F(200, 212, '9:00 + 10 ph → 9:10', GREEN, 20), 246);

  /* Why figure 2: Three heritage visit habits (does not leak a3) */
  var picHeritage = card(
    '<rect x="12" y="12" width="376" height="72" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Canh giờ xe chạy để vào cổng đúng lúc', 'Time the ride to arrive on schedule', 18, BLUE) +
    '<rect x="12" y="94" width="376" height="72" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 120, 'Cộng đủ vé người lớn và vé trẻ em', 'Add adult and child tickets right', 18, ORANGE) +
    '<rect x="12" y="176" width="376" height="72" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 202, 'Không chạm bia đá, không xả rác', 'Do not touch old stone or litter', 18, GREEN), 262);

  /* Connect figure: Văn Miếu assumed ticket & hours board */
  var picConnect = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.purple + '"/>' +
    B(200, 32, 'Văn Miếu (giá & giờ giả sử)', 'Temple of Literature: assumed', 18, PURPLE) +
    B(200, 86, 'Mở: 7:30–11:30 · 13:30–17:00', 'Open: 7:30–11:30 · 13:30–17:00', 18, BLUE) +
    B(200, 142, 'Vé người lớn: 30 000 đồng', 'Adult ticket: 30,000 VND', 18, INK) +
    B(200, 198, 'Vé trẻ em: 15 000 đồng', 'Child ticket: 15,000 VND', 18, GREEN), 258);

  /* Apply figure: Cố đô Hoa Lư assumed board */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="232" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 32, 'Cố đô Hoa Lư (giá & giờ giả sử)', 'Hoa Lu Capital: assumed', 18, BLUE) +
    B(200, 88, 'Vé người lớn: 20 000 đồng', 'Adult ticket: 20,000 VND', 18, INK) +
    B(200, 142, 'Vé trẻ em: 10 000 đồng', 'Child ticket: 10,000 VND', 18, GREEN) +
    B(200, 196, 'Vào 8:15 · Ra về 10:10', 'Enter 8:15 · Leave 10:10', 18, ORANGE), 254);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐI THĂM DI TÍCH: GIỜ & TIỀN VÉ', 'HERITAGE VISIT: TIME & TICKETS', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, ORANGE) + B(122, 140, 'Cộng giờ qua mốc', 'Crossing an hour', 18, ORANGE) +
      B(122, 196, '60 phút = 1 giờ', '60 min = 1 hour', 18, INK) +
      B(122, 252, 'Tách phút nhảy tròn', 'Jump to whole hour', 18, ORANGE);
    s += cell(245, 100, BLUE) + B(357, 140, 'Tính giờ đến cổng', 'Plan arrival time', 18, BLUE) +
      B(357, 196, 'Cộng thời gian đi', 'Include ride time', 18, INK) +
      B(357, 252, 'Vào đúng khung mở', 'Arrive while open', 18, BLUE);
    s += cell(10, 322, GREEN) + B(122, 362, 'Tính tiền vé', 'Ticket cost', 18, GREEN) +
      B(122, 418, 'Cộng từng loại vé', 'Sum each ticket', 18, INK) +
      B(122, 474, 'Thừa = đưa − tổng', 'Change = paid − sum', 18, GREEN);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Giữ gìn di tích', 'Protect heritage', 18, PURPLE) +
      B(357, 418, 'Kể lịch sử quê hương', 'Tells local history', 18, INK) +
      B(357, 474, 'Không sờ bia đá cổ', 'No touching stone', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Canh giờ đi, tính đủ vé, giữ sạch di tích!', 'Plan time, budget, keep sites clean!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3 concise) */
  var kpTime = card(B(200, 64, 'Cộng phút quá 60: đổi 60 phút = 1 giờ', 'Over 60 min: trade 60 min for 1 hour', 18, ORANGE) +
    B(200, 134, 'Tách phút để nhảy tới giờ tròn trước', 'Split minutes to jump to whole hour', 18, INK), 210);
  var kpHours = card(B(200, 64, 'Cộng thời gian đi để vào cổng đúng giờ', 'Add ride time to arrive on time', 18, BLUE) +
    B(200, 134, 'Đừng quên tính cả thời gian di chuyển', 'Always include travel duration', 18, INK), 210);
  var kpMoney = card(B(200, 64, 'Cộng đủ vé người lớn và vé trẻ em', 'Add all adult and child tickets', 18, GREEN) +
    B(200, 134, 'Tiền trả lại = tiền đưa − tổng vé', 'Change = cash given minus total', 18, INK), 210);
  var kpCare = card(B(200, 64, 'Di tích lưu giữ lịch sử quê hương', 'Heritage sites preserve local history', 18, PURPLE) +
    B(200, 134, 'Không sờ bia đá cổ, không xả rác', 'Do not touch old stone or litter', 18, INK), 210);

  KL.registerLesson({
    id: 's3-museum-visit',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Cả nhà đi thăm di tích lịch sử: xe chạy 45 phút thì mấy giờ đến, có trúng nghỉ trưa không và mua vé hết bao nhiêu tiền?',
      en: 'Visiting a heritage site: with a 45-minute ride, when do you arrive, is it open, and how much do the tickets cost?'
    },

    terms: [
      { vi: 'di tích lịch sử', en: 'heritage site', note: { vi: 'công trình gắn với lịch sử, văn hoá quê hương cần được gìn giữ lâu dài', en: 'place tied to local history and culture that must be preserved' } },
      { vi: 'giờ mở cửa', en: 'opening hours', note: { vi: 'khung giờ di tích đón khách tham quan, có thể có giờ nghỉ trưa ở giữa', en: 'hours a site welcomes visitors, sometimes with a midday lunch break' } },
      { vi: 'tiền trả lại', en: 'change', note: { vi: 'số tiền người bán đưa lại bằng tiền khách đưa trừ đi tổng tiền vé', en: 'money returned equal to cash paid minus total ticket cost' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3: Di tích lịch sử – văn hóa', en: 'Science 3: Historical & cultural landmarks' },
        url: 'https://www.youtube.com/watch?v=d6iTDcx4WnU' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 68: Tiền Việt Nam', en: 'Maths 3 Lesson 68: Vietnamese money' },
        url: 'https://www.youtube.com/watch?v=CEBWn6TR9YM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cộng thời gian vượt mốc giờ lớp 3 (tiếng Anh)', en: 'Adding elapsed time crossing the hour grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('elapsed time adding minutes crossing the hour grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính tiền vé và tiền trả lại (tiếng Anh)', en: 'Counting money ticket total and making change kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('counting money making change word problems grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Cả nhà đi thăm Hoàng thành Thăng Long (giả sử mở 7:30–17:00, nghỉ trưa 11:30–13:30, xe đi mất 45 phút). Bố định xuất phát lúc 11 giờ 00.',
          en: 'A family plans to visit Thang Long Imperial Citadel (assumed hours 7:30–17:00, lunch break 11:30–13:30, 45-min ride). Dad plans to leave at 11:00.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Giờ mở giả sử 7:30–11:30 và 13:30–17:00, nghỉ trưa 11:30–13:30; đi lúc 11:00, xe chạy 45 phút.', en: 'Assumed hours 7:30–11:30 and 13:30–17:00, lunch 11:30–13:30; leave 11:00, 45-min ride.' }
        },
        prompt: { vi: 'Nếu đi lúc 11 giờ 00, đến cổng cả nhà có vào thăm ngay được không?', en: 'If they leave at 11:00, can they enter right away on arrival?' },
        options: [
          { text: { vi: 'Không, đến lúc 11:45 trúng giờ nghỉ trưa', en: 'No, arriving at 11:45 hits lunch break' } },
          { text: { vi: 'Được ngay, vì 11:00 vẫn chưa tới 11:30', en: 'Yes, because 11:00 is still before 11:30' } },
          { text: { vi: 'Được ngay, vì di tích mở tới 17:00', en: 'Yes, because the site stays open till 17:00' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Không vào ngay được!** Phải cộng cả 45 phút xe chạy: 11:00 + 45 phút = **11:45**, đúng lúc nghỉ trưa (11:30–13:30).',
          en: '**Not right away!** Adding the 45-min ride gives **11:45**, right inside the 11:30–13:30 lunch break.'
        }
      },

      explore: {
        intro: {
          vi: 'Thử chọn giờ đi và số người trong gia đình trên bảng đồng hồ – quầy vé (số liệu giả sử) rồi hoàn thành các nhiệm vụ.',
          en: 'Pick departure times and family ticket groups on the clock and counter (assumed data), then finish the tasks.'
        },
        widget: 's3-museum-visit/visit-planner',
        tasks: [
          { id: 'try-plan', auto: true, text: { vi: 'Thử đổi giờ xuất phát hoặc số vé người lớn, trẻ em.', en: 'Try changing the departure time or ticket group.' } },
          { id: 'check-arrive', auto: true, text: { vi: 'Tính đúng giờ đến khi xuất phát lúc 7:30 (đi 45 phút).', en: 'Find the arrival time when leaving at 7:30 (45-min ride).' } },
          { id: 'check-lunch', auto: true, text: { vi: 'Kiểm tra xem đi lúc 10:55 có trúng giờ nghỉ trưa không.', en: 'Check whether leaving at 10:55 hits the lunch break.' } },
          { id: 'check-cost', auto: true, text: { vi: 'Tính đúng tổng tiền vé cho 1 người lớn và 2 trẻ em.', en: 'Find the ticket total for 1 adult and 2 children.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Thăm di tích cần cộng giờ qua mốc 60 phút, xem giờ mở cửa và tính đủ tiền vé.',
            en: 'A smooth heritage visit combines crossing-the-hour time addition, checking opening hours, and totaling every ticket.'
          } },
          { type: 'chain', title: { vi: 'Mẹo cộng 45 phút qua mốc giờ và giữ gìn di tích', en: 'Crossing-the-hour tip and heritage care' }, items: [
            { svg: picClockAdd, alt: { vi: 'Ví dụ 8:25 + 45 phút: thêm 35 phút tròn 9:00, thêm 10 phút nữa là 9:10.', en: 'Example 8:25 + 45 min: add 35 min to 9:00, then add 10 min to get 9:10.' },
              text: { vi: 'Phút quá 60 thì **tách phút** nhảy lên giờ tròn rồi cộng dư.', en: 'When minutes pass 60, **split minutes** to reach the whole hour first, then add the rest.' } },
            { svg: picHeritage, alt: { vi: 'Ba thói quen tốt: canh giờ xe chạy, cộng đủ tiền vé, không chạm bia đá hay xả rác.', en: 'Three good habits: time the ride, sum tickets carefully, avoid touching old stone or littering.' },
              text: { vi: 'Di tích giữ lịch sử quê hương nên cần giữ gìn cẩn thận.', en: 'Heritage sites preserve local history for everyone, so visitors must care for them.' } }
          ] },
          { type: 'check', question: { id: 's3mv-c1', type: 'mcq',
            prompt: { vi: 'Gia đình đi lúc 8 giờ 40 phút, xe chạy 45 phút. Mấy giờ cả nhà đến cổng di tích?', en: 'A family leaves at 8:40 for a 45-minute ride. What time do they reach the site gate?' },
            options: [
              { text: { vi: '9 giờ 25 phút', en: '9:25' }, correct: true, feedback: { vi: 'Đúng! 8:40 + 20 phút = 9:00, cộng thêm 25 phút còn lại là 9 giờ 25 phút.', en: 'Right! 8:40 + 20 min = 9:00, plus the remaining 25 min gives 9:25.' } },
              { text: { vi: '8 giờ 85 phút', en: '8:85' }, feedback: { vi: 'Quá 60 phút phải đổi 60 phút thành 1 giờ: 85 phút = 1 giờ 25 phút.', en: 'Past 60 minutes, trade 60 min for 1 hour: 85 min = 1 h 25 min.' } },
              { text: { vi: '9 giờ 15 phút', en: '9:15' }, feedback: { vi: 'Tách 45 phút thành 20 phút (tròn 9:00) và 25 phút (không phải 15 phút).', en: 'Split 45 min into 20 min (to 9:00) and 25 min, not 15 min.' } },
              { text: { vi: '9 giờ 35 phút', en: '9:35' }, feedback: { vi: '45 − 20 = 25 phút, không phải 35 phút.', en: '45 − 20 = 25 min, not 35 min.' } }
            ],
            explain: { vi: '8 giờ 40 phút + 20 phút = 9 giờ 00; cộng tiếp 25 phút được 9 giờ 25 phút.', en: '8:40 + 20 min = 9:00; adding the remaining 25 min gives 9:25.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo nhớ nhanh:** 1 giờ = 60 phút. Thấy tổng phút từ 60 trở lên thì trừ đi 60 và cộng thêm 1 vào số giờ.',
            en: '**Quick tip:** 1 hour = 60 minutes. Whenever minutes reach 60 or more, subtract 60 and add 1 hour.'
          } },
          { type: 'check', question: { id: 's3mv-c2', type: 'mcq',
            prompt: { vi: 'Vì sao Văn Miếu – Quốc Tử Giám nhắc du khách không sờ tay lên bia đá cổ?', en: 'Why are there signs at the Temple of Literature asking visitors not to touch the old stone steles?' },
            options: [
              { text: { vi: 'Mồ hôi và cọ xát lâu ngày làm mòn đá cổ', en: 'Sweat and rubbing slowly wear down old stone' }, correct: true, feedback: { vi: 'Chuẩn! Hàng nghìn lượt sờ tay làm mòn dần bề mặt và chữ khắc quý trên bia đá.', en: 'Spot on! Thousands of hands gradually wear away the stone surface and carvings.' } },
              { text: { vi: 'Vì bia đá cổ đã cũ nên không cần giữ nữa', en: 'Because old steles do not need protecting' }, feedback: { vi: 'Càng cổ và quý hiếm thì di tích càng cần được bảo vệ cẩn thận.', en: 'The older and rarer a heritage piece is, the more protection it needs.' } },
              { text: { vi: 'Vì sờ vào bia đá sẽ làm mất giờ mở cửa', en: 'Because touching stone changes opening hours' }, feedback: { vi: 'Biển cấm là để bảo vệ hiện vật đá cổ khỏi bị mòn hỏng theo thời gian.', en: 'The rule protects ancient stone artifacts from wearing away.' } },
              { text: { vi: 'Vì du khách chỉ được đứng ngoài cổng nhìn', en: 'Because visitors must stay outside the gate' }, feedback: { vi: 'Khách vẫn vào sân tham quan bình thường, chỉ cần quan sát bằng mắt và không chạm tay.', en: 'Visitors still tour inside; they just look with their eyes without touching.' } }
            ],
            explain: { vi: 'Mồ hôi tay và sự cọ xát của rất nhiều người sẽ làm mòn bia đá cổ, mất dần giá trị lịch sử.', en: 'Skin oils and repeated rubbing wear away ancient stone steles over time.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: cộng giờ qua mốc 60 phút, tính giờ đến cổng, cộng tiền vé và tiền trả lại, giữ gìn di tích.', en: 'Four-box map: crossing-the-hour addition, planning arrival time, ticket totals and change, protecting heritage.' },
          caption: { vi: 'Tóm tắt cách lên giờ đi, tính tiền vé và giữ gìn di tích lịch sử.', en: 'Summary of planning arrival time, ticket costs, and heritage care.' }
        },
        keyPoints: [
          { svg: kpTime, alt: { vi: 'Đổi 60 phút thành 1 giờ khi cộng thời gian vượt mốc giờ.', en: 'Trade 60 minutes for 1 hour when adding across the hour.' },
            text: { vi: 'Đổi 60 phút thành 1 giờ khi cộng.', en: 'Trade 60 minutes for 1 hour.' } },
          { svg: kpHours, alt: { vi: 'Cộng thời gian xe chạy để vào cổng đúng giờ.', en: 'Add ride time to arrive at the gate on time.' },
            text: { vi: 'Cộng thời gian đi để đến đúng giờ.', en: 'Add ride time to arrive on time.' } },
          { svg: kpMoney, alt: { vi: 'Cộng đủ tiền vé người lớn, trẻ em; tiền thừa = tiền đưa − tổng.', en: 'Sum adult and child tickets; change = paid minus total.' },
            text: { vi: 'Cộng đủ vé; tính tiền trả lại đúng.', en: 'Sum all tickets and check change.' } },
          { svg: kpCare, alt: { vi: 'Di tích kể lịch sử quê hương; không sờ bia đá cổ và không xả rác.', en: 'Heritage tells local history; do not touch old stone or litter.' },
            text: { vi: 'Không sờ bia đá cổ, không xả rác.', en: 'Never touch old stone or litter.' } }
        ],
        links: [
          { lesson: 's3-landmarks', note: { vi: 'Bài Di tích và cảnh đẹp ôn lại cách phân biệt di tích lịch sử với cảnh quan thiên nhiên.', en: 'Local landmarks reviews how heritage sites differ from natural landscapes.' } },
          { lesson: 'm3-clock', note: { vi: 'Bài Xem đồng hồ ôn lại cách đọc kim giờ, kim phút và khoảng thời gian.', en: 'Clock & time reviews reading clock hands and basic time intervals.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3mv-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Bảng Văn Miếu với giá và giờ giả sử: mở 7:30–11:30 và 13:30–17:00; vé người lớn 30 000 đ, vé trẻ em 15 000 đ.', en: 'Assumed Temple of Literature board: open 7:30–11:30 and 13:30–17:00; adult 30,000, child 15,000 VND.' }
            },
            prompt: { vi: 'Nhìn bảng Văn Miếu giả sử nối bài Di tích và Đồng hồ. Nhà An có 2 người lớn, 1 trẻ em, đi lúc 13 giờ 00 (xe chạy 45 phút). Câu nào đúng?', en: 'Look at the assumed Temple board linking Landmarks and Time. An’s family (2 adults, 1 child) leaves at 13:00 (45-min ride). Which is true?' },
            options: [
              { text: { vi: 'Đến 13:45 khi đang mở, vé hết 75 000 đ', en: 'Arrive 13:45 while open, tickets 75,000 d' }, correct: true, feedback: { vi: 'Chuẩn! 13:45 đã qua giờ nghỉ trưa; 30 000 + 30 000 + 15 000 = 75 000 đồng.', en: 'Spot on! 13:45 is open; 30,000 + 30,000 + 15,000 = 75,000 VND.' } },
              { text: { vi: 'Đến 13:45 bị nghỉ trưa, vé hết 75 000 đ', en: 'Arrive 13:45 during break, tickets 75,000 d' }, feedback: { vi: 'Chiều mở cửa lại từ 13:30 nên đến lúc 13:45 là vào thăm được ngay.', en: 'Afternoon hours resume at 13:30, so 13:45 is open.' } },
              { text: { vi: 'Đến 13:45 khi đang mở, vé hết 45 000 đ', en: 'Arrive 13:45 while open, tickets 45,000 d' }, feedback: { vi: '45 000 đ mới là 1 người lớn + 1 trẻ em; nhà An có tới 2 người lớn.', en: '45,000 is only 1 adult + 1 child; there are 2 adults.' } },
              { text: { vi: 'Đến 13:15 khi đang mở, vé hết 60 000 đ', en: 'Arrive 13:15 while open, tickets 60,000 d' }, feedback: { vi: '13:00 cộng 45 phút là 13:45, không phải 13:15.', en: '13:00 plus 45 minutes is 13:45, not 13:15.' } }
            ],
            explain: { vi: 'Đến lúc 13:45 (đang mở cửa buổi chiều) và tổng vé là 30 000 × 2 + 15 000 = 75 000 đồng.', en: 'They arrive at 13:45 (open) and pay 30,000 × 2 + 15,000 = 75,000 VND.' } },

          { id: 's3mv-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở Văn Miếu, giá vé giả sử là: người lớn 30 000 đồng/vé, trẻ em 15 000 đồng/vé. Nhóm gồm 2 người lớn và 2 trẻ em mua vé hết tất cả bao nhiêu đồng?', en: 'At the Temple of Literature, assume tickets cost 30,000 VND per adult and 15,000 VND per child. How much do tickets cost for 2 adults and 2 children?' },
            answer: 90000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 75000, feedback: { vi: '75 000 đ mới tính 1 trẻ em; nhóm có 2 trẻ em (2 × 15 000 = 30 000 đ).', en: '75,000 counts only 1 child; there are 2 children (30,000 VND).' } },
              { value: 60000, feedback: { vi: '60 000 đ mới là 2 vé người lớn; cộng thêm 2 vé trẻ em (30 000 đ) nữa.', en: '60,000 is only the 2 adult tickets; add the 2 child tickets (30,000).' } }
            ],
            wrongFeedback: { vi: 'Tính 2 vé người lớn (60 000 đ) cộng 2 vé trẻ em (30 000 đ).', en: 'Add 2 adult tickets (60,000) and 2 child tickets (30,000).' },
            explain: { vi: '30 000 × 2 + 15 000 × 2 = 60 000 + 30 000 = 90 000 (đồng).', en: '30,000 × 2 + 15,000 × 2 = 60,000 + 30,000 = 90,000 VND.' } },

          { id: 's3mv-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam tính 7 giờ 35 phút + 45 phút = 7 giờ 80 phút, rồi đổi ngay thành 8 giờ 10 phút. Nam sai ở đâu?', en: 'Nam calculates 7:35 + 45 min = 7 h 80 min, then writes 8:10. What is Nam’s mistake?' },
            options: [
              { text: { vi: '80 phút là 1 giờ 20, không phải 1 giờ 10', en: '80 min is 1 h 20 min, not 1 h 10 min' }, correct: true, feedback: { vi: 'Đúng! 80 − 60 = 20 phút nên kết quả đúng phải là 8 giờ 20 phút.', en: 'Right! 80 − 60 = 20 min, so the correct time is 8:20.' } },
              { text: { vi: 'Phép cộng 35 và 45 không bằng 80 phút', en: 'Adding 35 and 45 does not equal 80 minutes' }, feedback: { vi: '35 + 45 đúng bằng 80; lỗi của Nam là bước đổi 80 phút sang giờ.', en: '35 + 45 is 80; the error is converting 80 minutes to hours.' } },
              { text: { vi: '1 giờ bằng 100 phút nên không cần đổi giờ', en: '1 hour equals 100 minutes so no trade needed' }, feedback: { vi: '1 giờ chỉ có 60 phút, không phải 100 phút.', en: '1 hour has 60 minutes, not 100.' } },
              { text: { vi: 'Không được cộng số phút vượt quá 60 phút', en: 'You are never allowed to add past 60 minutes' }, feedback: { vi: 'Vẫn cộng bình thường, chỉ cần trừ 60 phút và thêm 1 giờ cho đúng.', en: 'You can add past 60; just trade 60 minutes for 1 hour.' } }
            ],
            explain: { vi: 'Vì 1 giờ = 60 phút nên 80 phút = 1 giờ 20 phút, vậy 7 giờ 35 phút + 45 phút = 8 giờ 20 phút.', en: 'Since 1 h = 60 min, 80 min = 1 h 20 min, giving 8:20.' } },

          { id: 's3mv-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đến cổng Văn Miếu (giả sử), bố mua 2 vé người lớn (30 000 đồng/vé) và trả thêm 5 000 đồng gửi xe đạp trước cổng. Đưa tờ 100 000 đồng, bố còn thừa bao nhiêu đồng?', en: 'At the Temple gate (assumed), Dad buys 2 adult tickets (30,000 VND each) plus 5,000 VND for bike parking. Out of a 100,000 VND note, how much money is left?' },
            answer: 35000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 40000, feedback: { vi: '40 000 đ mới trừ 2 vé (60 000 đ), chưa trừ thêm 5 000 đ tiền gửi xe.', en: '40,000 subtracts only the tickets (60,000), forgetting the 5,000 VND parking.' } },
              { value: 65000, feedback: { vi: '65 000 đ là tổng tiền đã chi; lấy 100 000 trừ 65 000 để ra số tiền còn lại.', en: '65,000 is the total spent; subtract 65,000 from 100,000.' } }
            ],
            wrongFeedback: { vi: 'Tổng chi = 60 000 + 5 000 = 65 000 đồng; lấy 100 000 trừ 65 000.', en: 'Total spent = 60,000 + 5,000 = 65,000; subtract from 100,000.' },
            explain: { vi: 'Tổng chi = 30 000 × 2 + 5 000 = 65 000 đồng; còn lại 100 000 − 65 000 = 35 000 (đồng).', en: 'Total = 65,000 VND; remaining = 100,000 − 65,000 = 35,000 VND.' } },

          { id: 's3mv-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hôm nay đường đông nên xe đi mất 55 phút thay vì 45 phút. Nếu cả nhà đi lúc 10 giờ 40 phút (di tích nghỉ trưa từ 11:30) thì có kịp vào buổi sáng không?', en: 'Traffic makes the ride 55 minutes instead of 45. If the family leaves at 10:40 (lunch break starts 11:30), do they make it in the morning?' },
            options: [
              { text: { vi: 'Không kịp, đến lúc 11:35 đã nghỉ trưa', en: 'No, arriving at 11:35 hits lunch break' }, correct: true, feedback: { vi: 'Chính xác! 10:40 + 20 phút = 11:00, cộng tiếp 35 phút là 11:35, trễ 5 phút so với 11:30.', en: 'Exact! 10:40 + 55 min = 11:35, 5 minutes after the 11:30 lunch closing.' } },
              { text: { vi: 'Vẫn kịp, vì đến lúc 11:25 trước giờ nghỉ', en: 'Still in time, arriving at 11:25' }, feedback: { vi: '11:25 là lúc xe đi 45 phút; nay đi 55 phút nên phải cộng thêm 10 phút thành 11:35.', en: '11:25 was for a 45-min ride; 55 min arrives 10 min later at 11:35.' } },
              { text: { vi: 'Vẫn kịp, vì đi thêm 10 phút không đáng kể', en: 'Still in time, 10 extra minutes do not matter' }, feedback: { vi: 'Chỉ thêm 10 phút đã đẩy giờ đến từ 11:25 sang 11:35, quá mốc 11:30.', en: 'Those 10 minutes push arrival from 11:25 past 11:30 to 11:35.' } },
              { text: { vi: 'Đến đúng 11:30 nên vẫn còn 1 tiếng tham quan', en: 'Arrive at 11:30 with 1 hour left' }, feedback: { vi: '10:40 + 55 phút là 11:35, và từ 11:30 di tích đã nghỉ trưa.', en: '10:40 + 55 min is 11:35, and the lunch break begins at 11:30.' } }
            ],
            explain: { vi: '10 giờ 40 phút + 55 phút = 11 giờ 35 phút, đã qua mốc nghỉ trưa 11 giờ 30 phút.', en: '10:40 + 55 min = 11:35, which is past the 11:30 lunch break start.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thông tin giả sử cho chuyến đi thăm Cố đô Hoa Lư trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed visit board for Hoa Lu Ancient Capital above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Cố đô Hoa Lư giả sử: vé người lớn 20 000 đ, vé trẻ em 10 000 đ; vào 8:15, ra về 10:10.', en: 'Assumed Hoa Lu board: adult 20,000, child 10,000 VND; enter 8:15, leave 10:10.' }
        },
        questions: [
          { id: 's3mv-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Cố đô Hoa Lư, giá vé giả sử là: người lớn 20 000 đồng/vé, trẻ em 10 000 đồng/vé. Gia đình gồm 2 người lớn và 3 trẻ em mua vé hết bao nhiêu đồng?', en: 'At Hoa Lu Ancient Capital, assume tickets cost 20,000 VND per adult and 10,000 VND per child. How much do tickets cost for 2 adults and 3 children?' },
            answer: 70000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 50000, feedback: { vi: '50 000 đ mới tính 1 trẻ em; gia đình có 3 trẻ em (30 000 đ).', en: '50,000 counts only 1 child; there are 3 children (30,000 VND).' } },
              { value: 60000, feedback: { vi: '2 người lớn là 40 000 đ, 3 trẻ em là 30 000 đ; cộng lại bằng 70 000 đ.', en: '2 adults cost 40,000 and 3 children cost 30,000; total is 70,000.' } }
            ],
            wrongFeedback: { vi: 'Tính 20 000 × 2 + 10 000 × 3.', en: 'Compute 20,000 × 2 + 10,000 × 3.' },
            explain: { vi: '20 000 × 2 + 10 000 × 3 = 40 000 + 30 000 = 70 000 (đồng).', en: '40,000 + 30,000 = 70,000 VND.' } },

          { id: 's3mv-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Cả nhà vào cổng lúc 8 giờ 15 phút và ra về lúc 10 giờ 10 phút. Thời gian tham quan bên trong là bao nhiêu phút?', en: 'The family enters at 8:15 and leaves at 10:10. How many minutes did they spend touring inside?' },
            answer: 115, tolerance: 0, unit: { vi: 'phút', en: 'min' },
            commonErrors: [
              { value: 125, feedback: { vi: 'Từ 8:15 đến 10:15 mới là 2 giờ (120 phút); 10:10 sớm hơn 10:15 là 5 phút.', en: '8:15 to 10:15 is 120 min; 10:10 is 5 min earlier, so 115 min.' } },
              { value: 95, feedback: { vi: 'Từ 8:15 đến 9:15 là 60 phút; từ 9:15 đến 10:10 thêm 55 phút nữa.', en: '8:15 to 9:15 is 60 min; 9:15 to 10:10 adds 55 min more.' } }
            ],
            wrongFeedback: { vi: 'Nhảy 8:15 → 9:15 (60 phút), rồi 9:15 → 10:00 (45 phút) và thêm 10 phút.', en: 'Jump 8:15 → 9:15 (60 min), 9:15 → 10:00 (45 min), then add 10 min.' },
            explain: { vi: '60 + 45 + 10 = 115 (phút, tức 1 giờ 55 phút).', en: '60 + 45 + 10 = 115 minutes (1 h 55 min).' } },

          { id: 's3mv-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cả nhà định đi thăm một khu di tích xa vào sáng Chủ nhật nhưng chưa rõ giờ đóng cửa trưa. Việc nào giúp chuyến đi suôn sẻ nhất?', en: 'A family plans to visit a distant heritage site on Sunday morning without knowing its midday break. What helps most?' },
            options: [
              { text: { vi: 'Tra lịch mở cửa và nội quy từ hôm trước', en: 'Check hours and rules the day before' }, correct: true, feedback: { vi: 'Đúng! Tra trước giúp chọn giờ xuất phát hợp lí, chuẩn bị đủ tiền vé và giữ gìn di tích.', en: 'Right! Checking ahead helps pick a good departure time and follow site rules.' } },
              { text: { vi: 'Cứ đi tới cổng rồi chờ tới khi mở cửa lại', en: 'Drive to the gate and wait until reopening' }, feedback: { vi: 'Chờ ngoài nắng trưa rất mệt và mất thời gian; xem lịch trước sẽ chủ động hơn.', en: 'Waiting in the midday sun wastes time; checking ahead avoids delays.' } },
              { text: { vi: 'Mang bút dạ để viết tên kỉ niệm lên tường đá', en: 'Bring a marker to sign the ancient stone wall' }, feedback: { vi: 'Viết vẽ lên tường cổ làm hỏng di tích và vi phạm nội quy tham quan.', en: 'Writing on ancient walls damages heritage and breaks visitor rules.' } },
              { text: { vi: 'Không cần hỏi giờ vì di tích mở xuyên suốt đêm', en: 'Skip checking since heritage sites stay open all night' }, feedback: { vi: 'Mỗi di tích đều có giờ mở cửa, đóng cửa và có thể có giờ nghỉ trưa riêng.', en: 'Each site has its own opening, closing, and break hours.' } }
            ],
            explain: { vi: 'Tra trước lịch mở cửa và nội quy từ hôm trước giúp cả nhà đi đúng giờ và cùng bảo vệ di tích.', en: 'Checking hours and rules the day before prevents wasted waits and protects heritage.' } }
        ],
        mission: {
          vi: 'Con hãy cùng bố mẹ chọn một di tích lịch sử ở tỉnh hoặc thành phố mình, xem giờ mở cửa và thử tính giờ xuất phát sao cho đến nơi thật thoải mái nhé.',
          en: 'With your parents, pick a heritage site near you, check its opening hours, and calculate a comfortable departure time.'
        }
      },

      review: {
        cards: [
          { id: 's3mv-r1', front: { vi: 'Làm sao cộng 45 phút vào 9 giờ 30 phút cho không bị nhầm?', en: 'How do you add 45 minutes to 9:30 without mistakes?' },
            back: { vi: 'Tách 45 phút = 30 phút + 15 phút: 9:30 + 30 phút = 10:00, thêm 15 phút được 10 giờ 15 phút.', en: 'Split 45 min = 30 + 15: 9:30 + 30 min = 10:00, plus 15 min = 10:15.' } },
          { id: 's3mv-r2', front: { vi: 'Vì sao khi đi thăm di tích cần cộng thời gian đi đường trước khi đối chiếu giờ nghỉ trưa?', en: 'Why add travel time before checking a site’s lunch break?' },
            back: { vi: 'Vì lúc xuất phát di tích còn mở nhưng lúc đến cổng có thể đã sang giờ nghỉ trưa.', en: 'The site may be open when you leave but closed for lunch when you arrive.' } },
          { id: 's3mv-r3', front: { vi: 'Vé người lớn 25 000 đ, vé trẻ em 15 000 đ (giả sử). Mua 2 vé lớn và 1 vé trẻ em hết mấy đồng?', en: 'Adult ticket 25,000 d, child 15,000 d (assumed). What is the total for 2 adults and 1 child?' },
            back: { vi: '25 000 + 25 000 + 15 000 = 65 000 đồng.', en: '25,000 + 25,000 + 15,000 = 65,000 VND.' } },
          { id: 's3mv-r4', front: { vi: 'Vì sao không được sờ tay lên đầu rùa hay bia đá cổ trong khu di tích?', en: 'Why should visitors not touch old stone turtles or steles?' },
            back: { vi: 'Mồ hôi và sự cọ xát của nhiều người lâu ngày sẽ làm mòn bề mặt và chữ khắc cổ.', en: 'Sweat and repeated rubbing slowly wear away ancient stone and carvings.' } },
          { id: 's3mv-r5', front: { vi: 'Di tích lịch sử có ý nghĩa gì với quê hương và học sinh?', en: 'Why do heritage sites matter to our community and students?' },
            back: { vi: 'Di tích lưu giữ và kể lại câu chuyện lịch sử, văn hoá của cha ông cho thế hệ hôm nay.', en: 'They preserve and tell the historical and cultural stories of past generations.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

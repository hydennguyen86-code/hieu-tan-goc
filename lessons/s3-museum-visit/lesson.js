/* s3-museum-visit - Đi thăm di tích: mấy giờ đến, mua vé hết bao nhiêu? (Liên môn TNXH 3 Di tích, danh lam x Toán 3 Xem đồng hồ, tiền Việt Nam).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Heritage sites named (Hoàng thành Thăng Long, Văn Miếu – Quốc Tử Giám, Cố đô Hoa Lư) are real;
 * all ticket prices, opening hours and travel durations are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, esc = KL.svg.esc;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  /* F: number or unit that reads the same in both languages. B: Vietnamese line + English line (hidden by the language switch). */
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + esc(text) + '</text>';
  }
  function B(x, y, vi, en, size, color, anchor) {
    var vs = size || 22;
    var es = Math.max(18, Math.round(vs * 0.82));
    var gap = Math.ceil(vs * 1.15);
    var a = ' x="' + r1(x) + '" text-anchor="' + (anchor || 'middle') + '" font-weight="800" fill="' + (color || INK) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + r1(y) + '" font-size="' + vs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + r1(y + gap) + '" font-size="' + es + '">' + esc(en) + '</text></g>';
  }
  function box(x, y, w, h, color, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + color + '" stroke-width="2.2"/>';
  }
  function path(d, fill, stroke, w) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.4) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  }
  function at(x, y, s, inner) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + s + ')">' + inner + '</g>'; }

  /* Drawings. Each one is drawn around (0, 0) and placed with at(x, y, scale, ...). */
  function clock(cx, cy, r, h, m, color) {
    function hand(deg, len, col, w) {
      var a = (deg - 90) * Math.PI / 180;
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + r1(cx + len * Math.cos(a)) + '" y2="' + r1(cy + len * Math.sin(a)) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    }
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + color + '" stroke-width="3"/>';
    for (var k = 0; k < 12; k++) {
      var a = k * Math.PI / 6, q = r - (k % 3 ? 7 : 10);
      s += '<line x1="' + r1(cx + q * Math.sin(a)) + '" y1="' + r1(cy - q * Math.cos(a)) + '" x2="' + r1(cx + (r - 3) * Math.sin(a)) + '" y2="' + r1(cy - (r - 3) * Math.cos(a)) + '" stroke="#64748b" stroke-width="' + (k % 3 ? 1.6 : 2.8) + '"/>';
    }
    return s + hand((h % 12 + m / 60) * 30, r * 0.5, INK, 5) + hand(m * 6, r * 0.74, color, 3.2) + '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="' + INK + '"/>';
  }
  function arrow(x1, x2, y, color) {
    return path('M' + x1 + ',' + y + ' H' + (x2 - 9), '', color, 3.4) + path('M' + (x2 - 12) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 12) + ',' + (y + 7) + ' Z', color);
  }
  function bus(x, y, s) {   // about 110 x 58
    var g = path('M-55,18 V-22 Q-55,-30 -47,-30 H42 Q50,-30 52,-20 L56,0 V18 Z', '#fbbf24', '#92400e');
    [-46, -23, 0].forEach(function (wx) { g += path('M' + wx + ',-22 h17 v16 h-17 Z', '#e0f2fe', '#92400e', 1.8); });
    g += path('M24,-22 h19 l5,20 h-24 Z', '#e0f2fe', '#92400e', 1.8);
    [-32, 34].forEach(function (cx) { g += '<circle cx="' + cx + '" cy="19" r="10" fill="#334155"/><circle cx="' + cx + '" cy="19" r="4" fill="#e2e8f0"/>'; });
    return at(x, y, s, g);
  }
  function gate(x, y, s) {   // old gate with two tiled roofs, about 100 x 100
    var g = path('M-34,48 V-6 H34 V48 Z', '#fde68a', '#92400e') + path('M-14,48 V20 Q0,2 14,20 V48 Z', '#78350f');
    g += path('M-50,-4 Q-36,-8 -30,-20 H30 Q36,-8 50,-4 Z', '#b45309', '#78350f') + path('M-18,-20 V-32 H18 V-20 Z', '#fde68a', '#92400e');
    g += path('M-30,-31 Q-20,-34 -14,-46 H14 Q20,-34 30,-31 Z', '#b45309', '#78350f');
    return at(x, y, s, g);
  }
  function stele(x, y, s) {   // stone stele on a stone turtle, behind a rope
    var g = path('M-22,14 V-40 Q0,-60 22,-40 V14 Z', '#cbd5e1', '#475569');
    [-30, -20, -10, 0].forEach(function (ly) { g += path('M-12,' + ly + ' H12', '', '#64748b', 2.2); });
    [-34, -20, 14, 28].forEach(function (fx) { g += path('M' + fx + ',30 v10 h9 v-10', '#94a3b8', '#475569', 2); });
    g += path('M-46,32 Q-38,10 0,10 Q38,10 46,32 Z', '#94a3b8', '#475569') + path('M44,28 Q52,10 62,14 Q68,22 58,28 Z', '#94a3b8', '#475569') + '<circle cx="59" cy="19" r="1.8" fill="' + INK + '"/>';
    g += path('M-68,50 V14 M68,50 V14', '', '#78350f', 5) + path('M-68,20 Q-34,38 0,36 Q34,38 68,20', '', '#dc2626', 3.6);
    return at(x, y, s, g);
  }
  function ticket(x, y, s, color) {
    return at(x, y, s, path('M-30,-18 H30 V-6 A6,6 0 0 0 30,6 V18 H-30 V6 A6,6 0 0 0 -30,-6 Z', '#fef3c7', color) +
      '<line x1="12" y1="-14" x2="12" y2="14" stroke="' + color + '" stroke-width="2" stroke-dasharray="3,3"/>' + path('M-20,-6 H2 M-20,5 H-4', '', color, 2.4));
  }
  function person(x, y, s, color) {   // standing person, feet at y + 40
    return at(x, y, s, '<circle cx="0" cy="-30" r="11" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2"/>' + path('M-11,-32 Q-10,-44 0,-44 Q10,-44 11,-32 Q0,-38 -11,-32 Z', INK) +
      path('M-13,-14 Q0,-22 13,-14 L10,14 H-10 Z', color, INK, 2) + path('M-13,-12 L-19,8 M13,-12 L19,8', '', INK, 3.2) + path('M-5,14 V40 M5,14 V40', '', INK, 4.6));
  }

  /* Hook: opening hours, then the plan (11:00 + 45 min). The arrival time stays a question mark. */
  var figHook = card(
    box(10, 10, 380, 228, BLUE, FILL.blue) + gate(82, 136, 1.15) +
    B(264, 40, 'Giờ mở (giả sử)', 'Hours (assumed)', 22, BLUE) +
    F(264, 102, '7:30–11:30') + B(264, 136, 'Nghỉ trưa', 'Lunch break', 22, ORANGE) + F(264, 190, '11:30–13:30', ORANGE) + F(264, 224, '13:30–17:00') +
    box(10, 248, 380, 158, ORANGE, FILL.orange) + clock(70, 310, 38, 11, 0, ORANGE) + F(70, 378, '11:00') +
    B(202, 280, '45 phút', '45 min', 22, ORANGE) + bus(202, 348, 0.8) + arrow(124, 290, 382, ORANGE) +
    gate(338, 316, 0.8) + F(338, 384, '?', INK, 26), 416);

  /* Why figure 1: assumed example 8:25 + 45 min, two jumps through the whole hour */
  function hop(x1, x2) { return path('M' + x1 + ',92 Q' + (x1 + x2) / 2 + ',58 ' + (x2 - 4) + ',88', '', ORANGE, 3.4) + path('M' + (x2 - 14) + ',86 L' + x2 + ',92 L' + (x2 - 4) + ',78 Z', ORANGE); }
  var picClockAdd = card(
    B(132, 32, '+35 phút', '+35 min', 22, ORANGE) + B(268, 32, '+10 phút', '+10 min', 22, ORANGE) +
    hop(86, 180) + hop(220, 316) +
    clock(66, 138, 42, 8, 25, BLUE) + clock(200, 138, 42, 9, 0, BLUE) + clock(334, 138, 42, 9, 10, BLUE) +
    F(66, 212, '8:25') + F(200, 212, '9:00') + F(334, 212, '9:10'), 228);

  /* Why figure 2: three good habits */
  var picHeritage = card(
    [[72, BLUE, FILL.blue], [200, ORANGE, FILL.orange], [328, PURPLE, FILL.purple]].map(function (c) { return box(c[0] - 62, 10, 124, 178, c[1], c[2]); }).join('') +
    clock(72, 70, 40, 8, 15, BLUE) + ticket(190, 54, 1.1, ORANGE) + ticket(210, 90, 1.1, ORANGE) + stele(328, 72, 0.74) +
    B(72, 144, 'Đúng giờ', 'On time') + B(200, 144, 'Đủ vé', 'Tickets') + B(328, 144, 'Chỉ ngắm', 'Look only'), 198);

  /* Assumed ticket boards: one panel per kind of ticket, same colours for both */
  function board(vi, en, adult, child) {
    function panel(x, s, py, lv, le, price, priceEn) {
      return box(x, 78, 185, 226, BLUE) + person(x + 62, py, s, '#93c5fd') + ticket(x + 128, 136, 0.95, ORANGE) + B(x + 92, 206, lv, le) + B(x + 92, 264, price, priceEn);
    }
    return box(10, 10, 380, 60, BLUE, FILL.blue) + B(200, 34, vi, en, 22, BLUE) +
      panel(10, 1.05, 138, 'Người lớn', 'Adult', adult[0], adult[1]) + panel(205, 0.82, 146, 'Trẻ em', 'Child', child[0], child[1]);
  }
  var picConnect = card(board('Văn Miếu (giả sử)', 'Temple (assumed)', ['30 000 đồng', '30,000 VND'], ['15 000 đồng', '15,000 VND']), 314);
  var figApply = card(board('Cố đô Hoa Lư (giả sử)', 'Hoa Lu (assumed)', ['20 000 đồng', '20,000 VND'], ['10 000 đồng', '10,000 VND']) +
    box(10, 312, 380, 88, BLUE) + clock(52, 356, 32, 8, 15, BLUE) + B(147, 350, 'Vào 8:15', 'In 8:15') + clock(236, 356, 32, 10, 10, BLUE) + B(332, 350, 'Ra 10:10', 'Out 10:10'), 410);

  /* Summary map: four pictures, one short label each */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="520" rx="16" fill="#f8fafc"/>';
    function band(y, color, pic, vi, en) { return box(12, y, 376, 98, color) + pic + B(264, y + 44, vi, en, 22, color); }
    s += box(12, 10, 376, 66, BLUE, FILL.blue) + B(200, 38, 'THĂM DI TÍCH', 'VISIT A HERITAGE SITE', 22, BLUE);
    s += band(86, ORANGE, clock(80, 135, 40, 9, 0, ORANGE), '60 phút = 1 giờ', '60 min = 1 hour');
    s += band(194, BLUE, bus(80, 243, 1), 'Tính giờ xuất phát', 'Plan the start');
    s += band(302, GREEN, ticket(66, 336, 1.1, GREEN) + ticket(96, 368, 1.1, GREEN), 'Cộng đủ tiền vé', 'Add every ticket');
    s += band(410, PURPLE, stele(80, 462, 0.78), 'Giữ gìn di tích', 'Care for the site');
    return s + '</svg>';
  })();

  /* Key point cards: the picture carries the idea, the sentence stands under the card */
  var kpTime = card(clock(110, 80, 56, 9, 0, ORANGE) + B(278, 76, '60 phút = 1 giờ', '60 min = 1 hour', 22, ORANGE), 160);
  var kpHours = card(bus(90, 84, 1.25) + arrow(172, 236, 90, BLUE) + gate(312, 78, 1.2), 160);
  var kpMoney = card(person(56, 84, 1.2, '#93c5fd') + ticket(116, 84, 1, GREEN) + path('M168,84 h24 M180,72 v24', '', INK, 4.4) + person(236, 98, 0.85, '#93c5fd') + ticket(292, 84, 1, GREEN) + path('M338,78 h22 M338,90 h22', '', INK, 4.4) + F(378, 93, '?', INK, 26), 160);
  var kpCare = card(stele(200, 84, 1.25), 160);

  KL.registerLesson({
    id: 's3-museum-visit',
    version: 2,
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
          alt: { vi: 'Cổng di tích, giờ mở giả sử 7:30–11:30 và 13:30–17:00, nghỉ trưa 11:30–13:30. Đồng hồ chỉ 11:00, xe buýt chạy 45 phút tới cổng có dấu hỏi.', en: 'A heritage gate with assumed hours 7:30–11:30 and 13:30–17:00, lunch 11:30–13:30. A clock shows 11:00; a bus rides 45 min to a gate with a question mark.' }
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
            en: 'A smooth heritage visit combines crossing-the-hour time addition, checking opening hours, and totalling every ticket.'
          } },
          { type: 'chain', title: { vi: 'Mẹo cộng 45 phút qua mốc giờ và giữ gìn di tích', en: 'Crossing-the-hour tip and heritage care' }, items: [
            { svg: picClockAdd, alt: { vi: 'Ba đồng hồ 8:25, 9:00 và 9:10: thêm 35 phút thì tròn 9:00, thêm 10 phút nữa là 9:10.', en: 'Three clocks, 8:25, 9:00 and 9:10: add 35 min to reach 9:00, then 10 min more to reach 9:10.' },
              text: { vi: 'Phút quá 60 thì **tách phút** nhảy lên giờ tròn rồi cộng dư.', en: 'When minutes pass 60, **split minutes** to reach the whole hour first, then add the rest.' } },
            { svg: picHeritage, alt: { vi: 'Ba hình: đồng hồ (đúng giờ), hai tấm vé (đủ vé), bia đá trên lưng rùa sau dây chắn (chỉ ngắm).', en: 'Three pictures: a clock (on time), two tickets (tickets), a stele on a stone turtle behind a rope (look only).' },
              text: { vi: 'Di tích giữ lịch sử quê hương nên cần giữ gìn cẩn thận.', en: 'Heritage sites preserve local history for everyone, so visitors must care for them.' } }
          ] },
          { type: 'check', question: { id: 's3mv-c1', type: 'mcq',
            prompt: { vi: 'Muốn đến Văn Miếu lúc 8 giờ 15 phút (giả sử đi 30 phút), mấy giờ phải xuất phát?', en: 'To reach the Temple of Literature at 8:15 (assumed 30-min ride), what time must the family leave?' },
            options: [
              { text: { vi: '7 giờ 45 phút', en: '7:45' }, correct: true, feedback: { vi: 'Đúng! Lùi 15 phút về 8:00, rồi lùi thêm 15 phút nữa là 7 giờ 45 phút.', en: 'Right! Step back 15 min to 8:00, then 15 min more to 7:45.' } },
              { text: { vi: '8 giờ 45 phút', en: '8:45' }, feedback: { vi: '8:45 là cộng thêm 30 phút; muốn biết giờ xuất phát thì phải lùi lại 30 phút.', en: '8:45 adds 30 min; step back 30 min to find departure time.' } },
              { text: { vi: '7 giờ 35 phút', en: '7:35' }, feedback: { vi: 'Từ 7:35 đến 8:15 là 40 phút, nhiều hơn 30 phút xe chạy.', en: 'From 7:35 to 8:15 is 40 minutes, more than a 30-min ride.' } },
              { text: { vi: '7 giờ 55 phút', en: '7:55' }, feedback: { vi: 'Từ 7:55 đến 8:15 chỉ có 20 phút, chưa đủ 30 phút đi đường.', en: 'From 7:55 to 8:15 is only 20 minutes, short of 30 minutes.' } }
            ],
            explain: { vi: 'Lùi 30 phút từ 8 giờ 15 phút: lùi 15 phút về 8 giờ 00, lùi tiếp 15 phút được 7 giờ 45 phút.', en: 'Step back 30 min from 8:15: 15 min back to 8:00, then 15 min more to 7:45.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo nhớ nhanh:** 1 giờ = 60 phút. Thấy tổng phút từ 60 trở lên thì trừ đi 60 và cộng thêm 1 vào số giờ.',
            en: '**Quick tip:** 1 hour = 60 minutes. Whenever minutes reach 60 or more, subtract 60 and add 1 hour.'
          } },
          { type: 'check', question: { id: 's3mv-c2', type: 'mcq',
            prompt: { vi: 'Vì sao Văn Miếu – Quốc Tử Giám nhắc du khách không sờ tay lên bia đá cổ?', en: 'Why are there signs at the Temple of Literature asking visitors not to touch the old stone steles?' },
            options: [
              { text: { vi: 'Vì mồ hôi và cọ xát lâu ngày làm mòn đá cổ', en: 'Because sweat and rubbing wear down old stone' }, correct: true, feedback: { vi: 'Chuẩn! Hàng nghìn lượt sờ tay làm mòn dần bề mặt và chữ khắc quý trên bia đá.', en: 'Spot on! Thousands of hands gradually wear away the stone surface and carvings.' } },
              { text: { vi: 'Vì tay người chạm vào thì bia đá rất dễ bị đổ', en: 'Because one touch can knock the steles over' }, feedback: { vi: 'Bia đá nặng, khó đổ. Điều đáng lo là mặt đá mòn dần.', en: 'The steles are heavy and hard to tip. The worry is slow wear.' } },
              { text: { vi: 'Vì đá cổ dễ hấp thụ nắng nóng làm bỏng tay', en: 'Because old stone gets hot and burns hands' }, feedback: { vi: 'Lí do chính là bảo vệ chữ khắc và bề mặt đá cổ khỏi bị mòn theo thời gian.', en: 'The main reason is to stop ancient carvings from wearing down over time.' } },
              { text: { vi: 'Vì chỉ các bạn sắp đi thi mới được sờ lấy may', en: 'Because only pupils with exams may touch them' }, feedback: { vi: 'Ai sờ cũng làm đá mòn, kể cả bạn sắp đi thi.', en: 'Every hand wears the stone, even a pupil’s before an exam.' } }
            ],
            explain: { vi: 'Mồ hôi tay và sự cọ xát của rất nhiều người sẽ làm mòn bia đá cổ, mất dần giá trị lịch sử.', en: 'Skin oils and repeated rubbing wear away ancient stone steles over time.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình: đồng hồ, xe buýt, hai tấm vé, bia đá sau dây chắn.', en: 'Four pictures: a clock, a bus, two tickets, a stone stele behind a rope.' },
          caption: { vi: 'Tóm tắt cách lên giờ đi, tính tiền vé và giữ gìn di tích lịch sử.', en: 'Summary of planning arrival time, ticket costs, and heritage care.' }
        },
        keyPoints: [
          { svg: kpTime, alt: { vi: 'Đồng hồ, bên cạnh ghi 60 phút = 1 giờ.', en: 'A clock next to 60 min = 1 hour.' },
            text: { vi: 'Đổi 60 phút thành 1 giờ khi cộng.', en: 'Trade 60 minutes for 1 hour.' } },
          { svg: kpHours, alt: { vi: 'Xe buýt chạy tới cổng di tích.', en: 'A bus rides to the heritage gate.' },
            text: { vi: 'Cộng thời gian đi để đến đúng giờ.', en: 'Add ride time to arrive on time.' } },
          { svg: kpMoney, alt: { vi: 'Một vé người lớn cộng một vé trẻ em, bằng dấu hỏi.', en: 'One adult ticket plus one child ticket equals a question mark.' },
            text: { vi: 'Cộng đủ vé; tính tiền trả lại đúng.', en: 'Sum all tickets and check change.' } },
          { svg: kpCare, alt: { vi: 'Bia đá trên lưng rùa đứng sau dây chắn.', en: 'A stone stele on a turtle stands behind a rope.' },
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
              alt: { vi: 'Bảng giá vé Văn Miếu (giả sử): vé người lớn 30 000 đồng, vé trẻ em 15 000 đồng.', en: 'Temple of Literature ticket board (assumed): adult 30,000 VND, child 15,000 VND.' }
            },
            prompt: { vi: 'Nhìn bảng Văn Miếu (giá vé giả sử). Bố mang 80 000 đồng mua vé cho 2 người lớn và 1 trẻ em. Số tiền đó có đủ không?', en: 'Look at the assumed Temple board. Dad brings 80,000 VND to buy tickets for 2 adults and 1 child. Is that enough?' },
            options: [
              { text: { vi: 'Đủ, hết 75 000 đồng và còn thừa 5 000 đồng', en: 'Enough, they cost 75,000 with 5,000 left' }, correct: true, feedback: { vi: 'Chuẩn! 30 000 + 30 000 + 15 000 = 75 000 đồng, còn thừa 5 000 đồng.', en: 'Spot on! 30,000 + 30,000 + 15,000 = 75,000 VND, leaving 5,000 VND.' } },
              { text: { vi: 'Không đủ, còn thiếu 5 000 đồng nữa mới vừa', en: 'Not enough, 5,000 more is still needed' }, feedback: { vi: 'Con so lại xem: tổng tiền vé hay 80 000 đồng lớn hơn?', en: 'Compare again: which is bigger, the ticket total or 80,000?' } },
              { text: { vi: 'Đủ, chỉ hết 45 000 đồng và còn 35 000 đồng', en: 'Enough, they cost 45,000 with 35,000 left' }, feedback: { vi: '45 000 đồng mới là 1 người lớn và 1 trẻ em. Có 2 người lớn cơ mà.', en: '45,000 is only 1 adult and 1 child. There are 2 adults.' } },
              { text: { vi: 'Vừa khít 80 000 đồng nên không còn tiền thừa', en: 'Exactly 80,000, so no money is left over' }, feedback: { vi: 'Con cộng lại hai vé người lớn với một vé trẻ em nhé.', en: 'Add two adult tickets and one child ticket again.' } }
            ],
            explain: { vi: 'Tổng vé là 30 000 × 2 + 15 000 = 75 000 đồng, ít hơn 80 000 đồng nên đủ và còn thừa 5 000 đồng.', en: 'Tickets cost 30,000 × 2 + 15,000 = 75,000 VND, so 80,000 VND is enough with 5,000 VND left.' } },

          { id: 's3mv-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ở Văn Miếu, giá vé giả sử là 30 000 đồng cho một người lớn. Bố mua 2 vé người lớn thì còn lại 30 000 đồng. Lúc đầu bố có bao nhiêu đồng?', en: 'At the Temple of Literature, assume an adult ticket costs 30,000 VND. Dad buys 2 adult tickets and has 30,000 VND left. How much did he have at first?' },
            answer: 90000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 60000, feedback: { vi: '60 000 đồng mới là tiền hai vé. Bố còn tiền trong ví nữa.', en: '60,000 is only the two tickets. Dad still has money left.' } },
              { value: 30000, feedback: { vi: '30 000 đồng là số còn lại, không phải số lúc đầu.', en: '30,000 is what is left, not what he started with.' } }
            ],
            wrongFeedback: { vi: 'Tìm tiền đã mua vé trước, rồi nghĩ đến số tiền còn lại.', en: 'First find what the tickets cost, then think about the money left.' },
            explain: { vi: '30 000 × 2 = 60 000 (đồng); 60 000 + 30 000 = 90 000 (đồng).', en: '30,000 × 2 = 60,000 VND; 60,000 + 30,000 = 90,000 VND.' } },

          { id: 's3mv-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam tính 7 giờ 35 phút + 45 phút = 7 giờ 80 phút, rồi đổi ngay thành 8 giờ 10 phút. Nam sai ở đâu?', en: 'Nam calculates 7:35 + 45 min = 7 h 80 min, then writes 8:10. What is Nam’s mistake?' },
            options: [
              { text: { vi: '80 phút là 1 giờ 20 phút, không phải 1 giờ 10', en: '80 minutes equals 1 h 20 min, not 1 h 10 min' }, correct: true, feedback: { vi: 'Đúng! 80 − 60 = 20 phút nên kết quả đúng phải là 8 giờ 20 phút.', en: 'Right! 80 − 60 = 20 min, so the correct time is 8:20.' } },
              { text: { vi: 'Phép cộng 35 và 45 không bằng đúng 80 phút', en: 'Adding 35 and 45 does not equal 80 minutes' }, feedback: { vi: '35 + 45 đúng bằng 80; lỗi của Nam là bước đổi 80 phút sang giờ.', en: '35 + 45 is 80; the error is converting 80 minutes to hours.' } },
              { text: { vi: '1 giờ bằng 100 phút nên không cần đổi giờ', en: '1 hour equals 100 minutes so no trade needed' }, feedback: { vi: '1 giờ chỉ có 60 phút, không phải 100 phút.', en: '1 hour has 60 minutes, not 100.' } },
              { text: { vi: 'Không được cộng số phút vượt quá 60 phút', en: 'You cannot add minutes past the 60-min mark' }, feedback: { vi: 'Vẫn cộng bình thường, chỉ cần trừ 60 phút và thêm 1 giờ cho đúng.', en: 'You can add past 60; just trade 60 minutes for 1 hour.' } }
            ],
            explain: { vi: 'Vì 1 giờ = 60 phút nên 80 phút = 1 giờ 20 phút, vậy 7 giờ 35 phút + 45 phút = 8 giờ 20 phút.', en: 'Since 1 h = 60 min, 80 min = 1 h 20 min, giving 8:20.' } },

          { id: 's3mv-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đến cổng Văn Miếu (giá giả sử), bố mua 2 vé người lớn (30 000 đồng/vé) và trả thêm 5 000 đồng gửi xe đạp trước cổng. Đưa tờ 100 000 đồng, bố còn thừa bao nhiêu đồng?', en: 'At the Temple gate (assumed prices), Dad buys 2 adult tickets (30,000 VND each) plus 5,000 VND for bike parking. Out of a 100,000 VND note, how much money is left?' },
            answer: 35000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 40000, feedback: { vi: 'Con đã trừ tiền vé rồi. Còn tiền gửi xe nữa.', en: 'You took away the tickets. There is parking to pay as well.' } },
              { value: 65000, feedback: { vi: '65 000 đồng là số tiền bố đã trả. Đề hỏi số còn thừa.', en: '65,000 is what Dad paid. The question asks what is left.' } }
            ],
            wrongFeedback: { vi: 'Cộng hết những khoản bố phải trả, rồi so với tờ tiền bố đưa.', en: 'Add everything Dad has to pay, then compare it with the note.' },
            explain: { vi: 'Tổng chi = 30 000 × 2 + 5 000 = 65 000 đồng; còn lại 100 000 − 65 000 = 35 000 (đồng).', en: 'Total = 65,000 VND; remaining = 100,000 − 65,000 = 35,000 VND.' } },

          { id: 's3mv-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nhà Nam đến cổng di tích lúc 10 giờ 20 phút (giả sử di tích nghỉ trưa từ 11:30). Nếu cần ít nhất 1 giờ để tham quan hết khu chính, cả nhà có đủ thời gian buổi sáng không?', en: 'Nam’s family reaches the gate at 10:20 (assumed lunch break starts 11:30). If touring the main area takes at least 1 hour, do they have enough time in the morning?' },
            options: [
              { text: { vi: 'Có đủ, vì còn 1 giờ 10 phút trước 11 giờ 30', en: 'Yes, there is 1 hour 10 minutes before 11:30' }, correct: true, feedback: { vi: 'Chuẩn! Từ 10:20 đến 11:20 là 1 giờ, còn dư thêm 10 phút tới 11:30.', en: 'Spot on! 10:20 to 11:20 is 1 hour, plus 10 extra minutes until 11:30.' } },
              { text: { vi: 'Không đủ, vì từ 10:20 tới 11:30 chỉ 50 phút', en: 'Not enough, only 50 minutes left until 11:30' }, feedback: { vi: 'Từ 10:20 tới 11:00 đã là 40 phút, rồi cộng thêm 30 phút nữa. Con tính lại nhé.', en: 'From 10:20 to 11:00 is already 40 minutes, then add 30 minutes more. Work it out again.' } },
              { text: { vi: 'Không đủ, vì 10:20 đã bước vào giờ nghỉ trưa', en: 'Not enough, 10:20 is already the lunch break' }, feedback: { vi: 'Giờ nghỉ trưa bắt đầu từ 11:30 nên 10:20 vẫn đang mở cửa buổi sáng.', en: 'Lunch break starts at 11:30, so 10:20 is still open morning hours.' } },
              { text: { vi: 'Vừa khít 1 giờ vì 11 trừ 10 bằng đúng 1 giờ', en: 'Exactly 1 hour since 11 minus 10 is 1 hour' }, feedback: { vi: 'Con quên tính phần phút từ 20 đến 30 rồi. Con đếm lại tổng thời gian nhé.', en: 'You missed the extra minutes from 20 to 30. Count the total time again.' } }
            ],
            explain: { vi: 'Từ 10 giờ 20 phút đến 11 giờ 30 phút là 1 giờ 10 phút, đủ thời gian tham quan trước giờ nghỉ trưa.', en: 'From 10:20 to 11:30 is 1 hour 10 minutes, enough time before the lunch break.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thông tin giả sử cho chuyến đi thăm Cố đô Hoa Lư trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed visit board for Hoa Lu Ancient Capital above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Cố đô Hoa Lư (giả sử): vé người lớn 20 000 đồng, vé trẻ em 10 000 đồng; đồng hồ vào 8:15 và ra 10:10.', en: 'Hoa Lu (assumed): adult ticket 20,000 VND, child 10,000 VND; clocks show in at 8:15 and out at 10:10.' }
        },
        questions: [
          { id: 's3mv-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Cố đô Hoa Lư, giá vé giả sử là: người lớn 20 000 đồng/vé, trẻ em 10 000 đồng/vé. Đoàn có 2 người lớn và 3 trẻ em mua vé hết bao nhiêu đồng?', en: 'At Hoa Lu Ancient Capital, assume tickets cost 20,000 VND per adult and 10,000 VND per child. How much do tickets cost for 2 adults and 3 children?' },
            answer: 70000, tolerance: 0, unit: { vi: 'đồng', en: 'VND' },
            commonErrors: [
              { value: 50000, feedback: { vi: 'Con mới tính 1 trẻ em. Đoàn có mấy trẻ em?', en: 'You counted only 1 child. How many children are there?' } },
              { value: 60000, feedback: { vi: 'Con đếm lại số vé trẻ em, hình như còn thiếu một vé.', en: 'Count the child tickets again; one seems to be missing.' } }
            ],
            wrongFeedback: { vi: 'Tính riêng tiền vé người lớn, tiền vé trẻ em, rồi cộng lại.', en: 'Work out the adult tickets and the child tickets, then add.' },
            explain: { vi: '20 000 × 2 + 10 000 × 3 = 40 000 + 30 000 = 70 000 (đồng).', en: '20,000 × 2 + 10,000 × 3 = 40,000 + 30,000 = 70,000 VND.' } },

          { id: 's3mv-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Cả nhà vào cổng lúc 8 giờ 15 phút và ra về lúc 10 giờ 10 phút. Thời gian tham quan bên trong là bao nhiêu phút?', en: 'The family enters at 8:15 and leaves at 10:10. How many minutes did they spend touring inside?' },
            answer: 115, tolerance: 0, unit: { vi: 'phút', en: 'min' },
            commonErrors: [
              { value: 125, feedback: { vi: '8:15 đến 10:15 là 2 giờ. Nhưng 10:10 đến trước 10:15 mà.', en: '8:15 to 10:15 is 2 hours. But 10:10 comes before 10:15.' } },
              { value: 95, feedback: { vi: 'Con tính lại đoạn từ 9:15 đến 10:10 nhé.', en: 'Work out the part from 9:15 to 10:10 again.' } }
            ],
            wrongFeedback: { vi: 'Đi từng bước: tới 9:15, tới 10:00, rồi tới 10:10. Mỗi bước mấy phút?', en: 'Go step by step: to 9:15, to 10:00, then to 10:10. How many minutes is each?' },
            explain: { vi: '60 + 45 + 10 = 115 (phút, tức 1 giờ 55 phút).', en: '60 + 45 + 10 = 115 minutes (1 h 55 min).' } },

          { id: 's3mv-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Sáng mai nhà Lan đi thăm một di tích ở xa lần đầu. Tối nay làm việc nào thì mai đỡ phải chờ ở cổng nhất?', en: 'Tomorrow Lan’s family visits a faraway heritage site for the first time. What can they do tonight so they wait least at the gate?' },
            options: [
              { text: { vi: 'Tra giờ mở cửa rồi tính giờ xuất phát', en: 'Check the hours, then plan when to leave' }, correct: true, feedback: { vi: 'Đúng. Biết giờ mở cửa và thời gian xe chạy thì chọn được giờ đi.', en: 'Yes. Knowing the hours and the ride time, you can pick when to go.' } },
              { text: { vi: 'Hẹn cả nhà đi từ lúc trời còn chưa sáng', en: 'Plan to set off long before it gets light' }, feedback: { vi: 'Tới quá sớm thì cổng chưa mở, vẫn phải chờ.', en: 'Arrive too early and the gate is still shut, so you wait.' } },
              { text: { vi: 'Hỏi giờ mở cửa của di tích ở gần nhà mình', en: 'Ask the hours of a site close to home' }, feedback: { vi: 'Mỗi nơi có giờ riêng. Phải hỏi đúng nơi sẽ đến.', en: 'Each site has its own hours. Ask about the one you will visit.' } },
              { text: { vi: 'Để sẵn đủ tiền vé cho tất cả mọi người', en: 'Set aside enough ticket money for everyone' }, feedback: { vi: 'Đủ tiền vé vẫn phải chờ, nếu tới đúng lúc nghỉ trưa.', en: 'Even with the money ready, you wait if you arrive at lunch break.' } }
            ],
            explain: { vi: 'Muốn khỏi chờ, con cần biết giờ mở cửa của đúng nơi đó và thời gian đi đường.', en: 'To avoid waiting, you need that site’s own hours and the travel time.' } }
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

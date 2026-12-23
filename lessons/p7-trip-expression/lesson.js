/* p7-trip-expression - Chuyến đi nhiều chặng: viết quãng đường bằng biểu thức (Liên môn KHTN 7 Tốc độ x Toán 7 Biểu thức đại số).
 * Original text, problems and figures; aligned with KHTN 7 KNTT (Ch. III Tốc độ) & Toán 7 KNTT (Bài 24 Biểu thức đại số).
 * All trip speeds, durations and distances are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + Math.max(21, size || 21) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) {
    var viFs = Math.max(21, size || 21), fill = color || INK;
    if (en && en !== vi) {
      var enFs = Math.max(18, Math.round(viFs * 0.86)), gap = Math.ceil(viFs * 1.15);
      return '<g class="bi-svg"><text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="middle" font-size="' + viFs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
        '<text class="en" x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="middle" font-size="' + enFs + '" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
    }
    return T(x, y, vi, vi, { size: viFs, weight: 800, fill: fill });
  }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }

  /* Hook figure: Bike 15 km/h for 0,8 h + Walk 5 km/h for 12 min (assumed) */
  var figHook = card(
    '<rect x="10" y="12" width="190" height="228" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(105, 44, 'Chặng 1: Đạp xe', 'Stage 1: Cycling', 21, BLUE) +
    F(105, 130, '15 km/h', BLUE, 24) +
    B(105, 178, 'trong 0,8 h', 'for 0.8 h', 21, INK) +
    '<rect x="208" y="12" width="182" height="228" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(299, 44, 'Chặng 2: Đi bộ', 'Stage 2: Walk', 21, GREEN) +
    F(299, 130, '5 km/h', GREEN, 24) +
    B(299, 178, '12 phút', '12 min', 21, INK), 252);

  /* Why figure 1: Building s = vt + 1 (12 min = 0,2 h) and evaluating at v = 14, t = 0,5 -> 8 km */
  var picExpr = card(
    '<rect x="10" y="12" width="380" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 42, 'Đạp: v·t | Bộ: 5·0,2 = 1', 'Bike: v·t | Walk: 5·0.2 = 1', 21, BLUE) +
    F(200, 108, 's = vt + 1 (km)', INK, 22) +
    '<rect x="10" y="138" width="380" height="118" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 168, 'Thay v = 14, t = 0,5 (giả sử)', 'Set v = 14, t = 0.5 (assumed)', 21, ORANGE) +
    B(200, 222, 's = 14 · 0,5 + 1 = 8 km', 's = 14 · 0.5 + 1 = 8 km', 21, INK), 268);

  /* Why figure 2: Like terms vs unlike terms + min -> h */
  var picLike = card(
    '<rect x="10" y="12" width="380" height="80" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 44, 'Cùng biến: 0,5v + 0,3v = 0,8v', 'Same var: 0.5v + 0.3v = 0.8v', 21, GREEN) +
    '<rect x="10" y="100" width="380" height="80" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 132, 'Khác biến: giữ 0,5v + 0,3w', 'Unlike: keep 0.5v + 0.3w', 21, RED) +
    '<rect x="10" y="188" width="380" height="80" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 220, '12 ph = 0,2 h · 30 ph = 0,5 h', '12 min = 0.2 h · 30 min = 0.5 h', 21, BLUE), 280);

  /* Connect figure: Bike v km/h for 0,6 h + Bus 4v km/h for 0,4 h */
  var picConnect = card(
    '<rect x="10" y="12" width="184" height="208" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 44, 'Chặng 1: Đạp', 'Stage 1: Bike', 21, BLUE) +
    F(102, 126, 'v km/h', BLUE, 23) +
    B(102, 168, 'trong 0,6 h', 'for 0.6 h', 21, INK) +
    '<rect x="206" y="12" width="184" height="208" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 44, 'Chặng 2: Buýt', 'Stage 2: Bus', 21, GREEN) +
    F(298, 126, '4v km/h', GREEN, 23) +
    B(298, 168, 'trong 0,4 h', 'for 0.4 h', 21, INK), 232);

  /* Apply figure: Field trip bus 40 km/h for 1 h 30 min + electric shuttle w km/h for 30 min */
  var figApply = card(
    '<rect x="10" y="12" width="380" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="12" width="380" height="68" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 40, 'Dã ngoại 2 chặng (giả sử)', '2-stage field trip (assumed)', 21, BLUE) +
    seg(10, 80, 390, 80, BLUE, 2) + seg(10, 164, 390, 164, '#cbd5e1', 1.5) +
    B(200, 112, 'Xe buýt 40 km/h · 1 h 30 ph', 'Bus 40 km/h · 1 h 30 min', 21, BLUE) +
    B(200, 196, 'Xe điện w km/h · 30 phút', 'Shuttle w km/h · 30 min', 21, GREEN), 260);

  /* Summary concept map (400 x 552) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 552" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="552" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="182" height="184" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    s += '<rect x="12" y="10" width="376" height="74" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      B(200, 38, 'TỐC ĐỘ – BIỂU THỨC ĐẠI SỐ', 'SPEED – ALGEBRAIC EXPRESSIONS', 21, '#1e3a8a');
    s += cell(10, 96, BLUE) + B(101, 128, 'Đổi phút → giờ', 'Min to hours', 21, BLUE) +
      B(101, 186, '12 ph = 0,2 h', '12 min = 0.2 h', 21, INK) +
      B(101, 240, '30 ph = 0,5 h', '30 min = 0.5 h', 21, INK);
    s += cell(208, 96, GREEN) + B(299, 128, 'Lập biểu thức', 'Expression', 21, GREEN) +
      B(299, 186, 'Mỗi chặng: v·t', 'Each stage: v·t', 21, INK) +
      B(299, 240, 'Tổng: vt + 1', 'Total: vt + 1', 21, GREEN);
    s += cell(10, 290, PURPLE) + B(101, 322, 'Thu gọn biến', 'Like terms', 21, PURPLE) +
      B(101, 380, '0,5v + 0,3v', '0.5v + 0.3v', 21, GREEN) +
      B(101, 434, '= 0,8v', '= 0.8v', 21, GREEN);
    s += cell(208, 290, ORANGE) + B(299, 322, 'Thay các biến', 'Put in values', 21, ORANGE) +
      B(299, 380, 'Đúng v, w', 'Match v, w', 21, ORANGE) +
      B(299, 434, 'Nhân rồi cộng', 'Multiply, add', 21, INK);
    s += '<rect x="12" y="484" width="376" height="58" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      B(200, 508, 'Quên đổi phút→giờ sai 60×!', 'Skipping min→h is off 60×!', 21, RED);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpUnit = card(B(200, 58, 'Đổi phút ra giờ trước khi nhân', 'Convert minutes to hours first', 21, BLUE) +
    B(200, 144, '12 ph = 0,2 h · 30 ph = 0,5 h', '12 min = 0.2 h · 30 min = 0.5 h', 21, INK), 214);
  var kpExpr = card(B(200, 58, 'Cộng s = v·t từng chặng đi', 'Add s = v·t for each stage', 21, GREEN) +
    B(200, 144, 'Thay (v, t) tính giá trị ngay', 'Substitute (v, t) to evaluate', 21, INK), 214);
  var kpLike = card(B(200, 58, 'Thu gọn khi cùng biến tốc độ', 'Combine terms with same var', 21, PURPLE) +
    B(200, 144, '0,5v + 0,3v = 0,8v', '0.5v + 0.3v = 0.8v', 22, INK), 214);
  var kpEval = card(B(200, 58, 'Nhiều biến: thay đúng từng chữ', 'Multi-var: match each letter', 21, ORANGE) +
    B(200, 144, 'Đổi phút ra giờ trước khi thay', 'Convert minutes to hours first', 21, INK), 214);

  KL.registerLesson({
    id: 'p7-trip-expression',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Đạp xe v km/h trong t giờ rồi đi bộ thêm một chặng: đổi phút sang giờ, lập biểu thức quãng đường và thu gọn hạng tử đồng dạng.',
      en: 'Cycle at v km/h for t hours then walk: convert minutes to hours, build a total-distance expression, and combine like terms.'
    },

    terms: [
      { vi: 'biểu thức đại số', en: 'algebraic expression', note: { vi: 'biểu thức chứa chữ đại diện cho số như vt + 1 để tính cho mọi cặp (v, t)', en: 'an expression with variables like vt + 1 covering any (v, t)' } },
      { vi: 'hạng tử đồng dạng', en: 'like terms', note: { vi: 'các hạng tử có cùng phần biến (như 0,5v và 0,3v) nên cộng được hệ số', en: 'terms sharing the same variable part (e.g. 0.5v and 0.3v) whose coefficients add' } },
      { vi: 'đồng nhất đơn vị', en: 'matching units', note: { vi: 'đổi thời gian từ phút sang giờ trước khi nhân với tốc độ km/h', en: 'converting minutes to hours before multiplying by speed in km/h' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'KHTN 7 Bài 8: Tốc độ chuyển động', en: 'Science 7: speed of motion' },
        url: 'https://www.youtube.com/watch?v=CoGiLIc5xQ0' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Toán 7 Bài 24: Biểu thức đại số', en: 'Maths 7: algebraic expressions' },
        url: 'https://www.youtube.com/watch?v=MsdBAjCwzHg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'KHTN 7: Tốc độ chuyển động (bài giảng 2)', en: 'Science 7: speed of motion (2)' },
        url: 'https://www.youtube.com/watch?v=knLmrwxE60o' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bài toán biểu thức quãng đường nhiều chặng (tiếng Anh)', en: 'Multi stage distance rate time algebra expressions' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('multi stage distance rate time algebra expressions') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thu gọn hạng tử đồng dạng lớp 7 (tiếng Anh)', en: 'Combining like terms distance rate time grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('combining like terms distance rate time grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Minh đạp xe 15 km/h trong 0,8 h rồi đi bộ 5 km/h trong 12 phút (giả sử) để tới thư viện cách nhà 13,5 km. Minh băn khoăn không biết hai chặng đó đã đủ tới nơi chưa.',
          en: 'Minh cycles at 15 km/h for 0.8 h then walks at 5 km/h for 12 min (assumed) toward a library 13.5 km away. Minh wonders whether those two stages reach the library.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chuyến đi 2 chặng giả sử: Đạp xe 15 km/h trong 0,8 h và đi bộ 5 km/h trong 12 phút.', en: 'Assumed 2-stage trip: Cycling 15 km/h for 0.8 h and walking 5 km/h for 12 min.' }
        },
        prompt: { vi: 'Sau hai chặng trên, Minh đã tới thư viện cách nhà 13,5 km chưa?', en: 'After both stages, has Minh reached the library 13.5 km away?' },
        options: [
          { text: { vi: 'Đã đi quá tới 58,5 km so với thư viện', en: 'Overshot the library by 58.5 km' } },
          { text: { vi: 'Chưa tới, còn thiếu 0,5 km nữa', en: 'Not yet, still 0.5 km short' } },
          { text: { vi: 'Đúng vừa khít 13,5 km tới cổng', en: 'Landed right on 13.5 km at the gate' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Chưa tới!** Chặng đạp xe dài 15 · 0,8 = 12 km; đổi 12 phút = 0,2 h nên chặng đi bộ dài 5 · 0,2 = 1 km. Tổng là **13 km**, còn thiếu **0,5 km** mới tới thư viện.',
          en: '**Not yet!** Cycling covers 15 · 0.8 = 12 km; 12 min = 0.2 h so walking covers 5 · 0.2 = 1 km. The total is **13 km**, leaving **0.5 km** to go.'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh tốc độ v và thời gian t trên thanh hai chặng (chặng đi bộ cố định 5 km/h trong 0,2 h) rồi hoàn thành hai nhiệm vụ.',
          en: 'Adjust speed v and time t on the two-stage bar (walking fixed at 5 km/h for 0.2 h), then complete both tasks.'
        },
        widget: 'p7-trip-expression/trip-stages',
        tasks: [
          { id: 'try-v', auto: true, text: { vi: 'Thử đổi tốc độ đạp xe v sang một mức mới.', en: 'Change cycling speed v to a new value.' } },
          { id: 'try-t', auto: true, text: { vi: 'Thử đổi thời gian đạp xe t sang một mức mới.', en: 'Change cycling time t to a new value.' } },
          { id: 'check-eval', auto: true, text: { vi: 'Tính đúng tổng quãng đường s = vt + 1 tại v = 18 km/h, t = 0,5 h.', en: 'Evaluate s = vt + 1 at v = 18 km/h, t = 0.5 h.' } },
          { id: 'check-avg', auto: true, text: { vi: 'Tính đúng tốc độ trung bình cả chuyến tại v = 12 km/h, t = 0,8 h.', en: 'Find the trip average speed at v = 12 km/h, t = 0.8 h.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Ghép công thức s = v · t của từng chặng giúp con viết một biểu thức dùng chung cho mọi chuyến đi cùng kiểu.',
            en: 'Combining s = v · t for each stage gives one algebraic expression that works for any speed and time.'
          } },
          { type: 'chain', title: { vi: 'Lập biểu thức và thu gọn đồng dạng', en: 'Building and simplifying trip expressions' }, items: [
            { svg: picExpr, alt: { vi: 'Lập s = vt + 1 (12 phút = 0,2 h), thay v = 14, t = 0,5 được 8 km.', en: 'Build s = vt + 1 (12 min = 0.2 h); at v = 14, t = 0.5 get 8 km.' },
              text: { vi: 'Đổi **12 phút = 0,2 h** trước khi nhân: 5 · 0,2 = 1 km → **s = vt + 1**.', en: 'Convert **12 min = 0.2 h** first: 5 · 0.2 = 1 km → **s = vt + 1**.' } },
            { svg: picLike, alt: { vi: 'Cùng biến 0,5v + 0,3v = 0,8v; khác biến 0,5v + 0,3w giữ nguyên; đổi 12 ph = 0,2 h, 30 ph = 0,5 h.', en: 'Same variable 0.5v + 0.3v = 0.8v; unlike 0.5v + 0.3w stays; 12 min = 0.2 h, 30 min = 0.5 h.' },
              text: { vi: 'Chỉ **thu gọn hạng tử đồng dạng** khi hai chặng dùng chung biến tốc độ.', en: 'Only **combine like terms** when both stages share the same speed variable.' } }
          ] },
          { type: 'check', question: { id: 'p7te-c1', type: 'mcq',
            prompt: { vi: 'An đạp xe tốc độ v km/h trong t giờ, dừng nghỉ uống nước 10 phút rồi đi phà qua khúc sông rộng 3 km. Biểu thức tổng quãng đường An đi (km) là gì?', en: 'An cycles at v km/h for t hours, stops 10 min for water, then takes a ferry across a 3 km river. What is the total distance expression (km)?' },
            options: [
              { text: { vi: 'vt + 3', en: 'vt + 3' }, correct: true, feedback: { vi: 'Chính xác! Lúc dừng nghỉ 10 phút không đi thêm km nào; tổng là vt + 3 (km).', en: 'Spot on! Stopping 10 min adds 0 km; the total distance is vt + 3 km.' } },
              { text: { vi: 'vt + 13', en: 'vt + 13' }, feedback: { vi: '10 phút dừng nghỉ không tạo thêm quãng đường, và phút không cộng được với km.', en: 'A 10-minute rest adds 0 km, and minutes cannot be added to km.' } },
              { text: { vi: 'v(t + 3)', en: 'v(t + 3)' }, feedback: { vi: '3 km là quãng đường đi phà, không phải 3 giờ đạp xe.', en: '3 km is the ferry distance, not 3 hours of cycling.' } },
              { text: { vi: '3vt', en: '3vt' }, feedback: { vi: 'Phải cộng quãng đường hai chặng, không nhân 3 vào tích vt.', en: 'Add the two stage distances; do not multiply vt by 3.' } }
            ],
            explain: { vi: 'Chặng đạp xe dài vt (km), lúc dừng nghỉ dài 0 km, chặng phà dài 3 km → tổng là vt + 3 (km).', en: 'Cycling covers vt km, resting adds 0 km, and the ferry adds 3 km -> total vt + 3 km.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Luật đồng nhất đơn vị:** Tốc độ ghi **km/h** thì thời gian bắt buộc đổi ra **giờ (h)** bằng cách chia số phút cho 60.',
            en: '**Matching units rule:** When speed is in **km/h**, always convert minutes to **hours (h)** by dividing by 60.'
          } },
          { type: 'check', question: { id: 'p7te-c2', type: 'mcq',
            prompt: { vi: 'Lúc đi, Nam đạp xe v km/h trong 0,7 h. Lúc về, Nam đi đường tắt ngắn hơn 1,5 km. Biểu thức tổng quãng đường cả đi lẫn về (km) là gì?', en: 'Going out, Nam cycles at v km/h for 0.7 h. Coming back, Nam takes a shortcut that is 1.5 km shorter. What is the total round-trip distance in km?' },
            options: [
              { text: { vi: '1,4v − 1,5', en: '1.4v − 1.5' }, correct: true, feedback: { vi: 'Đúng. 0,7v + (0,7v − 1,5) = 1,4v − 1,5.', en: 'Right. 0.7v + (0.7v − 1.5) = 1.4v − 1.5.' } },
              { text: { vi: '1,4v + 1,5', en: '1.4v + 1.5' }, feedback: { vi: 'Đường tắt ngắn hơn, nên lượt về phải bớt 1,5 km.', en: 'The shortcut is shorter, so take 1.5 km off the way back.' } },
              { text: { vi: '0,7v − 1,5', en: '0.7v − 1.5' }, feedback: { vi: 'Đây mới là quãng đường lượt về. Con cộng thêm lượt đi.', en: 'This is only the way back. Add the way out.' } },
              { text: { vi: '0,7v² − 1,5', en: '0.7v² − 1.5' }, feedback: { vi: '0,7v + 0,7v là cộng hai hạng tử đồng dạng, không phải nhân v với v.', en: '0.7v + 0.7v adds like terms; it does not multiply v by v.' } }
            ],
            explain: { vi: 'Lượt đi 0,7v, lượt về 0,7v − 1,5. Tổng là 1,4v − 1,5 (km).', en: 'Out: 0.7v. Back: 0.7v − 1.5. Total: 1.4v − 1.5 (km).' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đổi phút sang giờ, lập biểu thức s = vt + 1, thu gọn đồng dạng, thay số nhiều biến.', en: 'Four-box map: minutes to hours, build s = vt + 1, combine like terms, evaluate multiple variables.' },
          caption: { vi: 'Tóm tắt lập, thu gọn và tính giá trị biểu thức quãng đường nhiều chặng.', en: 'Summary of writing, simplifying, and evaluating multi-stage trip expressions.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Đổi phút sang giờ trước khi nhân.', en: 'Convert minutes to hours first.' },
            text: { vi: 'Đổi phút sang giờ trước khi nhân với km/h.', en: 'Convert minutes to hours before multiplying by km/h.' } },
          { svg: kpExpr, alt: { vi: 'Cộng s = v·t từng chặng đi.', en: 'Add s = v·t for each stage.' },
            text: { vi: 'Tính s = v·t từng chặng rồi cộng thành biểu thức.', en: 'Compute s = v·t per stage and sum into an expression.' } },
          { svg: kpLike, alt: { vi: 'Thu gọn khi cùng biến tốc độ.', en: 'Combine terms with same speed variable.' },
            text: { vi: 'Chỉ thu gọn hạng tử đồng dạng cùng phần biến.', en: 'Combine like terms only when variables match.' } },
          { svg: kpEval, alt: { vi: 'Thay đúng từng biến tốc độ cùng đơn vị.', en: 'Substitute each variable with matching units.' },
            text: { vi: 'Thay đúng từng biến tốc độ sau khi đồng nhất đơn vị.', en: 'Substitute each speed variable after matching units.' } }
        ],
        links: [
          { lesson: 'p7-speed', note: { vi: 'Bài Tốc độ ôn lại công thức v = s : t, đổi đơn vị và đồ thị quãng đường – thời gian.', en: 'Speed reviews v = s / t, unit conversions, and distance-time graphs.' } },
          { lesson: 'm7-algebraic-expressions', note: { vi: 'Bài Biểu thức đại số luyện thêm cách viết và thay số vào biểu thức nhiều biến.', en: 'Algebraic expressions practises writing and evaluating multi-variable expressions.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7te-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Chặng 1 đạp xe v km/h trong 0,6 h; chặng 2 đi xe buýt 4v km/h trong 0,4 h (giả sử).', en: 'Stage 1: bike at v km/h for 0.6 h; stage 2: bus at 4v km/h for 0.4 h (assumed).' }
            },
            prompt: { vi: 'Theo sơ đồ (giả sử), xe buýt chạy nhanh gấp 4 lần xe đạp. Biểu thức thu gọn của tổng quãng đường (km) là gì?', en: 'In the diagram (assumed), the bus is 4 times as fast as the bike. What is the simplified expression for the total distance in km?' },
            options: [
              { text: { vi: '2,2v', en: '2.2v' }, correct: true, feedback: { vi: 'Đúng. 0,6v + 0,4 · 4v = 0,6v + 1,6v = 2,2v.', en: 'Right. 0.6v + 0.4 · 4v = 0.6v + 1.6v = 2.2v.' } },
              { text: { vi: '4,0v', en: '4.0v' }, feedback: { vi: 'Chỉ xe buýt chạy với tốc độ 4v. Chặng đạp xe vẫn là v.', en: 'Only the bus travels at 4v. The cycling stage is still at v.' } },
              { text: { vi: '1,0v', en: '1.0v' }, feedback: { vi: 'Con mới cộng hai khoảng thời gian. Chặng xe buýt có tốc độ 4v.', en: 'You only added the two times. The bus stage has speed 4v.' } },
              { text: { vi: '0,96v', en: '0.96v' }, feedback: { vi: 'Hai chặng nối tiếp nhau thì cộng quãng đường, không nhân.', en: 'For stages one after another, add the distances; do not multiply.' } }
            ],
            explain: { vi: 'Đạp xe: 0,6v. Xe buýt: 0,4 · 4v = 1,6v. Hai hạng tử đồng dạng nên tổng là 2,2v (km).', en: 'Bike: 0.6v. Bus: 0.4 · 4v = 1.6v. These are like terms, so the total is 2.2v (km).' } },

          { id: 'p7te-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đường tắt tới sân bóng dài 14 km. An đi đường vòng: đạp xe v km/h trong 45 phút, rồi xe điện w km/h trong 18 phút (giả sử). Lập biểu thức rồi tính độ dài đường vòng khi v = 16, w = 10.', en: 'The shortcut to the pitch is 14 km. An takes the long way: cycling at v km/h for 45 min, then a shuttle at w km/h for 18 min (assumed). Write an expression, then find the length of the long way when v = 16, w = 10.' },
            answer: 15, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 12, feedback: { vi: 'Đây mới là chặng đạp xe. Con cộng thêm chặng xe điện.', en: 'This is only the cycling stage. Add the shuttle stage.' } },
              { value: 900, feedback: { vi: 'Con đang nhân km/h với số phút. Đổi cả hai khoảng thời gian ra giờ trước.', en: 'You multiplied km/h by minutes. Turn both times into hours first.' } }
            ],
            wrongFeedback: { vi: 'Đổi hai khoảng thời gian ra giờ, viết quãng đường từng chặng, rồi mới cộng.', en: 'Turn both times into hours, write each stage’s distance, then add.' },
            explain: { vi: 'Biểu thức là 0,75v + 0,3w. Thay số: 0,75 · 16 + 0,3 · 10 = 12 + 3 = 15 (km), dài hơn đường tắt 1 km.', en: 'The expression is 0.75v + 0.3w. Put in the values: 0.75 · 16 + 0.3 · 10 = 12 + 3 = 15 km, which is 1 km longer than the shortcut.' } },

          { id: 'p7te-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Khoa đạp xe v km/h trong 0,5 h, rồi đi chậm hơn 4 km/h trong 0,6 h. Khoa viết tổng quãng đường là 0,5v + 0,6v − 4 (km). Khoa sai ở đâu?', en: 'Khoa cycles at v km/h for 0.5 h, then 4 km/h slower for 0.6 h. Khoa writes the total distance as 0.5v + 0.6v − 4 (km). What is wrong?' },
            options: [
              { text: { vi: 'Quên nhân 4 với 0,6 h của chặng sau', en: 'Forgot to multiply 4 by 0.6 h in stage 2' }, correct: true, feedback: { vi: 'Đúng. Tốc độ chặng sau là v − 4, nên quãng đường là 0,6(v − 4) = 0,6v − 2,4.', en: 'Right. The second speed is v − 4, so its distance is 0.6(v − 4) = 0.6v − 2.4.' } },
              { text: { vi: 'Quên nhân 4 với 0,5 h của chặng đầu', en: 'Forgot to multiply 4 by 0.5 h in stage 1' }, feedback: { vi: 'Chặng đầu đi với tốc độ v, chưa chậm lại.', en: 'Stage 1 is at speed v, before slowing down.' } },
              { text: { vi: 'Phải cộng thêm 4 thay vì trừ đi 4', en: 'Should add 4 instead of subtracting 4' }, feedback: { vi: 'Đi chậm hơn thì tốc độ giảm, nên dấu trừ là đúng.', en: 'Slower means a lower speed, so the minus sign is right.' } },
              { text: { vi: 'Phải đổi 0,5 h và 0,6 h ra phút', en: 'Should turn 0.5 h and 0.6 h into minutes' }, feedback: { vi: 'Tốc độ tính bằng km/h nên thời gian để ở giờ là đúng.', en: 'The speed is in km/h, so hours are the right unit.' } }
            ],
            explain: { vi: '0,5v + 0,6(v − 4) = 1,1v − 2,4 (km). 4 là km/h, chưa phải km, nên không trừ thẳng được.', en: '0.5v + 0.6(v − 4) = 1.1v − 2.4 (km). The 4 is in km/h, not km, so it cannot be subtracted directly.' } },

          { id: 'p7te-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Lan đạp xe hai chặng cùng tốc độ v km/h: chặng 1 hết 0,5 h, chặng 2 hết 0,7 h (giả sử). Thu gọn biểu thức rồi tính tổng quãng đường khi v = 15.', en: 'Lan cycles two stages at the same speed v km/h for 0.5 h and 0.7 h (assumed). Simplify and find the total distance when v = 15.' },
            answer: 18, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Tổng thời gian là 0,5 + 0,7 giờ, không phải 1 giờ.', en: 'The total time is 0.5 + 0.7 hours, not 1 hour.' } },
              { value: 16.2, feedback: { vi: 'Quãng đường là tốc độ nhân thời gian. Con đang cộng hai số đó.', en: 'Distance is speed times time. You added them.' } }
            ],
            wrongFeedback: { vi: 'Hai hạng tử cùng có v nên cộng hai hệ số, rồi mới thay v = 15.', en: 'Both terms contain v, so add the coefficients, then put v = 15.' },
            explain: { vi: '0,5v + 0,7v = 1,2v; tại v = 15 km/h ta được 1,2 · 15 = 18 km.', en: '0.5v + 0.7v = 1.2v; at v = 15 km/h that is 1.2 · 15 = 18 km.' } },

          { id: 'p7te-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Tổng quãng đường hai chặng là 0,5v + 0,3w (km). Nếu chỉ được tăng một tốc độ thêm 2 km/h, giữ nguyên thời gian, con tăng v hay w để đi xa hơn?', en: 'The total distance of two stages is 0.5v + 0.3w (km). If you may raise just one speed by 2 km/h, with the same times, should you raise v or w to go farther?' },
            options: [
              { text: { vi: 'Tăng v, vì chặng 1 kéo dài lâu hơn', en: 'Raise v, as stage 1 lasts longer' }, correct: true, feedback: { vi: 'Đúng. Tăng v thì thêm 0,5 · 2 = 1 km. Tăng w chỉ thêm 0,3 · 2 = 0,6 km.', en: 'Right. Raising v adds 0.5 · 2 = 1 km. Raising w adds only 0.3 · 2 = 0.6 km.' } },
              { text: { vi: 'Tăng w, vì chặng 2 ngắn thời gian hơn', en: 'Raise w, as stage 2 takes less time' }, feedback: { vi: 'Chặng ngắn hơn thì phần tốc độ tăng thêm có ít thời gian tác dụng hơn.', en: 'In a shorter stage the extra speed acts for less time.' } },
              { text: { vi: 'Như nhau, vì đều tăng thêm 2 km/h', en: 'No difference, as both rise by 2 km/h' }, feedback: { vi: '2 km/h còn phải nhân với thời gian của chặng được tăng.', en: 'The 2 km/h must still be multiplied by that stage’s time.' } },
              { text: { vi: 'Chưa biết, vì chưa cho giá trị v, w', en: 'Cannot tell, as v and w are not given' }, feedback: { vi: 'Phần tăng thêm là 0,5 · 2 và 0,3 · 2, không cần biết v, w.', en: 'The gains are 0.5 · 2 and 0.3 · 2; you do not need v or w.' } }
            ],
            explain: { vi: 'Số đứng trước v và w là số giờ của từng chặng. Hệ số lớn hơn thì tăng tốc độ ở chặng đó có lợi hơn.', en: 'The numbers in front of v and w are the hours of each stage. The bigger one gains more from extra speed.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát sơ đồ chuyến dã ngoại hai chặng (giả sử) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed two-stage field trip diagram above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Chuyến dã ngoại giả sử: Xe buýt 40 km/h trong 1 giờ 30 phút; Xe điện w km/h trong 30 phút.', en: 'Assumed field trip: Bus 40 km/h for 1 h 30 min; Electric shuttle w km/h for 30 min.' }
        },
        questions: [
          { id: 'p7te-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Đọc sơ đồ chuyến dã ngoại, với xe điện chạy w = 12 km/h. Tiền thuê xe tính theo tổng số km. Cả đoàn đi tổng cộng bao nhiêu km?', en: 'Read the field-trip diagram, with the shuttle at w = 12 km/h. The hire fee depends on the total distance. How many km does the group travel in all?' },
            answer: 66, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 420, feedback: { vi: 'Con nhân 12 km/h với 30 phút. Đổi 30 phút ra giờ trước đã.', en: 'You multiplied 12 km/h by 30 minutes. Turn 30 minutes into hours first.' } },
              { value: 72, feedback: { vi: '12 là tốc độ xe điện, chưa phải quãng đường. Con nhân nó với số giờ.', en: '12 is the shuttle’s speed, not a distance. Multiply it by the hours.' } }
            ],
            wrongFeedback: { vi: 'Đổi thời gian mỗi chặng ra giờ, tính từng quãng đường rồi cộng lại.', en: 'Turn each stage’s time into hours, find each distance, then add.' },
            explain: { vi: 'Chặng xe buýt: 40 · 1,5 = 60 km; chặng xe điện: 0,5 · 12 = 6 km → tổng là 66 (km).', en: 'Bus leg: 40 · 1.5 = 60 km; shuttle leg: 0.5 · 12 = 6 km -> total is 66 km.' } },

          { id: 'p7te-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vẫn chuyến đó, w = 12 km/h, không có thời gian chờ. Một xe khác chạy hết tuyến ấy cũng trong 2 giờ, với tốc độ không đổi. Tốc độ ấy là bao nhiêu?', en: 'Same trip, w = 12 km/h, with no waiting time between vehicles. Another van covers that whole route, also in 2 hours, at a steady speed. What is that speed?' },
            answer: 33, tolerance: 0, unit: { vi: 'km/h', en: 'km/h' },
            commonErrors: [
              { value: 26, feedback: { vi: '26 km/h là trung bình cộng (40 + 12) : 2! Phải lấy tổng quãng đường chia tổng thời gian (2 h).', en: '26 km/h is the simple mean (40 + 12) / 2! Divide total distance by total time (2 h).' } }
            ],
            wrongFeedback: { vi: 'Lấy tổng quãng đường ở câu trước chia cho tổng thời gian.', en: 'Divide the total distance from the last question by the total time.' },
            explain: { vi: 'Không tính thời gian chờ (giả sử), tốc độ không đổi tương đương (tốc độ trung bình) = 66 : (1,5 + 0,5) = 33 (km/h). Nếu có thời gian chờ đổi xe thì tổng thời gian dài hơn và tốc độ trung bình nhỏ hơn.', en: 'With no waiting time (assumed), the equivalent steady speed (average speed) is 66 / (1.5 + 0.5) = 33 km/h. Any waiting time would lengthen total time and lower the average.' } },

          { id: 'p7te-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nếu chặng xe điện trong sơ đồ kéo dài từ 30 phút lên 42 phút (vẫn w km/h, chặng xe buýt vẫn 60 km), biểu thức tổng quãng đường (km) là gì?', en: 'If the shuttle stage in the diagram grows from 30 min to 42 min (still w km/h, bus stage still 60 km), what is the total distance expression in km?' },
            options: [
              { text: { vi: '60 + 0,7w', en: '60 + 0.7w' }, correct: true, feedback: { vi: 'Đúng. 42 phút = 42 : 60 = 0,7 h.', en: 'Right. 42 min = 42 : 60 = 0.7 h.' } },
              { text: { vi: '60 + 42w', en: '60 + 42w' }, feedback: { vi: 'Tốc độ tính theo km/h, nên con đổi 42 phút ra giờ trước.', en: 'The speed is in km/h, so turn 42 min into hours first.' } },
              { text: { vi: '60,7w', en: '60.7w' }, feedback: { vi: '60 km không có w nên không gộp được với hạng tử chứa w.', en: '60 km has no w, so it cannot merge with the w term.' } },
              { text: { vi: '60 + 0,42w', en: '60 + 0.42w' }, feedback: { vi: 'Một giờ có 60 phút, không phải 100 phút.', en: 'An hour has 60 minutes, not 100.' } }
            ],
            explain: { vi: '42 : 60 = 0,7 h, nên chặng xe điện dài 0,7w. Tổng là 60 + 0,7w (km).', en: '42 : 60 = 0.7 h, so the shuttle stage is 0.7w. The total is 60 + 0.7w (km).' } }
        ],
        mission: {
          vi: 'Con hãy ước lượng quãng đường đi học hằng ngày của mình (hoặc một chuyến đi chơi cuối tuần) gồm 2 chặng, viết biểu thức theo tốc độ v rồi thử thay hai giá trị của v để so sánh.',
          en: 'Model your daily school trip (or a weekend outing) as 2 stages, write a distance expression in v, and plug in two values of v to compare.'
        }
      },

      review: {
        cards: [
          { id: 'p7te-r1', front: { vi: 'Trước khi nhân tốc độ km/h với thời gian cho bằng phút, cần làm bước nào?', en: 'Before multiplying a speed in km/h by a time in minutes, what must you do?' },
            back: { vi: 'Đổi phút sang giờ (chia cho 60), ví dụ 12 phút = 0,2 h, 15 phút = 0,25 h, 30 phút = 0,5 h.', en: 'Convert minutes to hours (divide by 60), e.g. 12 min = 0.2 h, 15 min = 0.25 h, 30 min = 0.5 h.' } },
          { id: 'p7te-r2', front: { vi: 'Đạp xe v km/h trong t giờ rồi đi bộ 5 km/h trong 0,2 h. Biểu thức tổng quãng đường là gì?', en: 'Cycle at v km/h for t hours then walk 5 km/h for 0.2 h. What is the total distance expression?' },
            back: { vi: 'vt + 1 (km), vì chặng đạp xe dài vt (km) và chặng đi bộ dài 5 · 0,2 = 1 (km).', en: 'vt + 1 (km), since cycling covers vt km and walking covers 5 · 0.2 = 1 km.' } },
          { id: 'p7te-r3', front: { vi: 'Khi nào thu gọn được hai hạng tử quãng đường? Cho ví dụ.', en: 'When can you combine two distance terms? Give an example.' },
            back: { vi: 'Khi hai chặng có cùng phần biến, ví dụ 0,4v + 0,6v = v.', en: 'When both terms share the same variable, e.g. 0.4v + 0.6v = v.' } },
          { id: 'p7te-r4', front: { vi: 'Có thu gọn được 0,5v + 0,3w thành 0,8(v + w) khi v ≠ w không?', en: 'Can you simplify 0.5v + 0.3w to 0.8(v + w) when v ≠ w?' },
            back: { vi: 'Không, vì v và w là hai biến khác nhau (hạng tử không đồng dạng).', en: 'No, because v and w are unlike terms with different variables.' } },
          { id: 'p7te-r5', front: { vi: 'Muốn tính giá trị biểu thức quãng đường có hai biến tốc độ (như 0,75v + 0,3w), ta làm theo thứ tự nào?', en: 'How do you evaluate a two-variable distance expression like 0.75v + 0.3w?' },
            back: { vi: 'Kiểm tra cùng đơn vị km/h và giờ, thay đúng giá trị vào từng biến, tính tích mỗi chặng rồi cộng lại.', en: 'Check matching km/h and hour units, substitute each variable, multiply each stage, then add.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

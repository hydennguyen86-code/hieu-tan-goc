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
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Bike 15 km/h for 0,8 h + Walk 5 km/h for 0,2 h (assumed) */
  var figHook = card(
    '<rect x="12" y="12" width="218" height="220" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(121, 44, 'Chặng 1: Đạp xe', 'Stage 1: Cycling', 19, BLUE) +
    F(121, 128, '15 km/h', BLUE, 22) +
    B(121, 168, 'trong 0,8 h', 'for 0.8 h', 19, INK) +
    '<rect x="242" y="12" width="146" height="220" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(315, 44, 'Chặng 2: Bộ', 'Stage 2: Walk', 18, GREEN) +
    F(315, 128, '5 km/h', GREEN, 22) +
    B(315, 168, 'trong 0,2 h', 'for 0.2 h', 19, INK), 246);

  /* Why figure 1: Building s = vt + 1 (12 min = 0,2 h) */
  var picExpr = card(
    '<rect x="12" y="12" width="376" height="106" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Chặng 1: v·t | Chặng 2: 5·0,2 = 1', 'Stage 1: v·t | Stage 2: 5·0.2 = 1', 18, BLUE) +
    F(200, 98, 's = vt + 1 (km)', INK, 21) +
    '<rect x="12" y="130" width="376" height="114" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 158, 'v = 15, t = 0,8 → s = 13 km', 'v = 15, t = 0.8 → s = 13 km', 18, ORANGE) +
    B(200, 206, 'v_tb = 13 : 1 = 13 km/h', 'v_avg = 13 / 1 = 13 km/h', 18, INK), 258);

  /* Why figure 2: Like terms vs unlike terms + min -> h */
  var picLike = card(
    '<rect x="12" y="12" width="376" height="74" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 38, 'Cùng biến: 0,5v + 0,3v = 0,8v', 'Same var: 0.5v + 0.3v = 0.8v', 18, GREEN) +
    '<rect x="12" y="96" width="376" height="74" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 122, 'Khác biến: 0,5v + 0,3w giữ nguyên', 'Unlike: keep 0.5v + 0.3w as is', 18, RED) +
    '<rect x="12" y="180" width="376" height="74" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 206, '12 ph = 0,2 h · 30 ph = 0,5 h', '12 min = 0.2 h · 30 min = 0.5 h', 18, BLUE), 268);

  /* Connect figure: Bike v km/h for 0,5 h + Jog 8 km/h for 15 min */
  var picConnect = card(
    '<rect x="10" y="12" width="184" height="196" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 44, 'Chặng 1 · Đạp xe', 'Stage 1 · Bike', 18, BLUE) +
    F(102, 124, 'v km/h', BLUE, 21) +
    B(102, 162, 'trong 0,5 h', 'for 0.5 h', 18, INK) +
    '<rect x="206" y="12" width="184" height="196" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 44, 'Chặng 2 · Chạy', 'Stage 2 · Jog', 18, GREEN) +
    F(298, 124, '8 km/h', GREEN, 21) +
    B(298, 162, 'trong 15 phút', 'for 15 min', 18, INK), 222);

  /* Apply figure: Field trip bus 40 km/h for t = 1,5 h + walk 4 km/h for 30 min (0,5 h) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 36, 'Chuyến dã ngoại 2 chặng (giả sử)', '2-stage field trip (assumed)', 18, BLUE) +
    seg(12, 70, 388, 70, BLUE, 2) + seg(12, 152, 388, 152, '#cbd5e1', 1.5) +
    B(200, 92, 'Chặng 1: Xe buýt 40 km/h · 1,5 h', 'Stage 1: Bus 40 km/h · 1.5 h', 18, BLUE) +
    B(200, 174, 'Chặng 2: Đi bộ 4 km/h · 0,5 h', 'Stage 2: Walk 4 km/h · 0.5 h', 18, GREEN), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'TỐC ĐỘ & BIỂU THỨC ĐẠI SỐ', 'SPEED & ALGEBRAIC EXPRESSIONS', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Đổi phút sang giờ', 'Minutes to hours', 18, BLUE) +
      B(122, 196, '12 ph = 0,2 h', '12 min = 0.2 h', 18, INK) +
      B(122, 252, '30 ph = 0,5 h', '30 min = 0.5 h', 18, INK);
    s += cell(245, 100, GREEN) + B(357, 140, 'Lập biểu thức', 'Build expression', 18, GREEN) +
      B(357, 196, 'Mỗi chặng: s = v·t', 'Each stage: s = v·t', 18, INK) +
      B(357, 252, 'Gộp: s = vt + 1', 'Sum: s = vt + 1', 18, GREEN);
    s += cell(10, 322, PURPLE) + B(122, 362, 'Thu gọn đồng dạng', 'Like terms', 18, PURPLE) +
      B(122, 418, '0,5v + 0,3v = 0,8v', '0.5v + 0.3v = 0.8v', 18, GREEN) +
      B(122, 474, 'Khác biến để nguyên', 'Keep unlike terms', 18, RED);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Tốc độ trung bình', 'Average speed', 18, ORANGE) +
      B(357, 418, 'v_tb = s : t (tổng)', 'v_avg = total s / t', 18, ORANGE) +
      B(357, 474, 'Khác (v1 + v2) : 2', 'Not (v1 + v2) / 2', 18, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Quên đổi phút → giờ sai 60 lần!', 'Skipping min→h is off 60×!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpUnit = card(B(200, 64, 'Đổi phút sang giờ trước khi nhân', 'Convert minutes to hours first', 18, BLUE) +
    B(200, 134, '12 ph = 0,2 h · 30 ph = 0,5 h', '12 min = 0.2 h · 30 min = 0.5 h', 18, INK), 210);
  var kpExpr = card(B(200, 64, 'Cộng s = v·t từng chặng đi', 'Add s = v·t for each stage', 18, GREEN) +
    B(200, 134, 'Thay (v, t) tính giá trị ngay', 'Substitute (v, t) to evaluate', 18, INK), 210);
  var kpLike = card(B(200, 64, 'Thu gọn khi cùng biến tốc độ', 'Combine terms with same speed var', 18, PURPLE) +
    B(200, 134, '0,5v + 0,3v = 0,8v', '0.5v + 0.3v = 0.8v', 18, INK), 210);
  var kpAvg = card(B(200, 64, 'v_tb = s_tổng : t_tổng', 'v_avg = total s / total t', 18, ORANGE) +
    B(200, 134, 'Không phải trung bình cộng hai v', 'Not the simple mean of two speeds', 18, INK), 210);

  KL.registerLesson({
    id: 'p7-trip-expression',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Đạp xe v km/h trong t giờ rồi đi bộ thêm một đoạn: viết tổng quãng đường bằng biểu thức thế nào và vì sao v_tb không phải trung bình cộng?',
      en: 'Cycle at v km/h for t hours then walk: how do you write total distance as an expression, and why is average speed not a simple mean?'
    },

    terms: [
      { vi: 'biểu thức đại số', en: 'algebraic expression', note: { vi: 'biểu thức chứa chữ đại diện cho số như vt + 1 để tính cho mọi cặp (v, t)', en: 'an expression with variables like vt + 1 covering any (v, t)' } },
      { vi: 'hạng tử đồng dạng', en: 'like terms', note: { vi: 'các hạng tử có cùng phần biến (như 0,5v và 0,3v) nên cộng được hệ số', en: 'terms sharing the same variable part (e.g. 0.5v and 0.3v) whose coefficients add' } },
      { vi: 'tốc độ trung bình', en: 'average speed', note: { vi: 'tổng quãng đường chia tổng thời gian cả chuyến: v_tb = s_tổng : t_tổng', en: 'total distance divided by total time for the whole trip' } }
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
        title: { vi: 'Bài toán tốc độ trung bình nhiều chặng (tiếng Anh)', en: 'Average speed multi stage word problems algebra' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('average speed multi stage word problems algebra') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thu gọn hạng tử đồng dạng lớp 7 (tiếng Anh)', en: 'Combining like terms distance rate time grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('combining like terms distance rate time grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Minh đạp xe 15 km/h trong 0,8 h rồi đi bộ 5 km/h trong 0,2 h (giả sử). Minh nhẩm: "Trung bình cộng của 15 và 5 là 10, nên tốc độ trung bình cả chuyến là 10 km/h."',
          en: 'Minh cycles at 15 km/h for 0.8 h then walks at 5 km/h for 0.2 h (assumed). Minh says: "The mean of 15 and 5 is 10, so average speed is 10 km/h."'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Chuyến đi 2 chặng giả sử: Đạp xe 15 km/h trong 0,8 h và đi bộ 5 km/h trong 0,2 h.', en: 'Assumed 2-stage trip: Cycling 15 km/h for 0.8 h and walking 5 km/h for 0.2 h.' }
        },
        prompt: { vi: 'Theo con, cách tính tốc độ trung bình của Minh đúng hay sai?', en: 'Is Minh’s average speed calculation right or wrong?' },
        options: [
          { text: { vi: 'Sai, phải tính 13 km : 1 h = 13 km/h', en: 'Wrong, compute 13 km / 1 h = 13 km/h' } },
          { text: { vi: 'Đúng, luôn lấy trung bình cộng (15 + 5) : 2', en: 'Right, always take the mean (15 + 5) / 2' } },
          { text: { vi: 'Sai, phải cộng hai tốc độ thành 20 km/h', en: 'Wrong, add both speeds to get 20 km/h' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Tổng quãng đường là 15 · 0,8 + 5 · 0,2 = 13 km, tổng thời gian là 0,8 + 0,2 = 1 h → tốc độ trung bình là **13 km/h**.',
          en: '**Wrong!** Total distance is 15 · 0.8 + 5 · 0.2 = 13 km in 1 h -> average speed is **13 km/h**.'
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
          { id: 'check-avg', auto: true, text: { vi: 'Tính đúng tốc độ trung bình cả chuyến tại v = 15 km/h, t = 0,8 h.', en: 'Find the trip average speed at v = 15 km/h, t = 0.8 h.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Ghép công thức s = v · t của từng chặng giúp con viết một biểu thức dùng chung cho mọi chuyến đi cùng kiểu.',
            en: 'Combining s = v · t for each stage gives one algebraic expression that works for any speed and time.'
          } },
          { type: 'chain', title: { vi: 'Lập biểu thức và thu gọn đồng dạng', en: 'Building and simplifying trip expressions' }, items: [
            { svg: picExpr, alt: { vi: 'Lập s = vt + 1 (12 phút = 0,2 h), thay v = 15, t = 0,8 được 13 km và v_tb = 13 km/h.', en: 'Build s = vt + 1 (12 min = 0.2 h); at v = 15, t = 0.8 get 13 km and v_avg = 13 km/h.' },
              text: { vi: 'Đổi **12 phút = 0,2 h** trước khi nhân: 5 · 0,2 = 1 km → **s = vt + 1**.', en: 'Convert **12 min = 0.2 h** first: 5 · 0.2 = 1 km → **s = vt + 1**.' } },
            { svg: picLike, alt: { vi: 'Cùng biến 0,5v + 0,3v = 0,8v; khác biến 0,5v + 0,3w giữ nguyên; đổi 12 ph = 0,2 h, 30 ph = 0,5 h.', en: 'Same variable 0.5v + 0.3v = 0.8v; unlike 0.5v + 0.3w stays; 12 min = 0.2 h, 30 min = 0.5 h.' },
              text: { vi: 'Chỉ **thu gọn hạng tử đồng dạng** khi hai chặng dùng chung biến tốc độ.', en: 'Only **combine like terms** when both stages share the same speed variable.' } }
          ] },
          { type: 'check', question: { id: 'p7te-c1', type: 'mcq',
            prompt: { vi: 'Chặng 1 đạp xe v km/h trong t giờ; chặng 2 đi bộ 5 km/h trong 12 phút (0,2 h). Biểu thức tổng quãng đường (km) là gì?', en: 'Stage 1 cycles at v km/h for t hours; Stage 2 walks at 5 km/h for 12 min (0.2 h). What is the total distance expression (km)?' },
            options: [
              { text: { vi: 'vt + 1', en: 'vt + 1' }, correct: true, feedback: { vi: 'Chính xác! Chặng 1 dài vt (km), chặng 2 dài 5 · 0,2 = 1 (km).', en: 'Spot on! Stage 1 is vt km and Stage 2 is 5 · 0.2 = 1 km.' } },
              { text: { vi: 'vt + 60', en: 'vt + 60' }, feedback: { vi: '5 · 12 = 60 là quên đổi 12 phút sang 0,2 giờ rồi.', en: '5 · 12 = 60 forgets to convert 12 minutes to 0.2 hours.' } },
              { text: { vi: '(v + 5)(t + 0,2)', en: '(v + 5)(t + 0.2)' }, feedback: { vi: 'Phải tính riêng s = v · t từng chặng rồi cộng lại, không cộng tốc độ trước.', en: 'Compute s = v · t per stage first; never add speeds together.' } },
              { text: { vi: 'v + t + 1', en: 'v + t + 1' }, feedback: { vi: 'Quãng đường chặng 1 là tích v · t, không phải tổng v + t.', en: 'Stage 1 distance is the product v · t, not the sum v + t.' } }
            ],
            explain: { vi: 'Chặng 1 là vt (km), chặng 2 là 5 · 0,2 = 1 (km), nên tổng là vt + 1 (km).', en: 'Stage 1 is vt km and Stage 2 is 5 · 0.2 = 1 km, giving vt + 1 km.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Luật đồng nhất đơn vị:** Tốc độ ghi **km/h** thì thời gian bắt buộc đổi ra **giờ (h)** bằng cách chia số phút cho 60.',
            en: '**Matching units rule:** When speed is in **km/h**, always convert minutes to **hours (h)** by dividing by 60.'
          } },
          { type: 'check', question: { id: 'p7te-c2', type: 'mcq',
            prompt: { vi: 'Một bạn đi hai chặng với cùng tốc độ v km/h, chặng 1 hết 0,5 h và chặng 2 hết 0,3 h. Biểu thức thu gọn của tổng quãng đường (km) là gì?', en: 'A student travels two stages at the same speed v km/h for 0.5 h and 0.3 h. What is the simplified total distance (km)?' },
            options: [
              { text: { vi: '0,8v', en: '0.8v' }, correct: true, feedback: { vi: 'Đúng! Hai hạng tử đồng dạng 0,5v + 0,3v = (0,5 + 0,3)v = 0,8v.', en: 'Right! Combining like terms gives 0.5v + 0.3v = 0.8v.' } },
              { text: { vi: '0,8v²', en: '0.8v²' }, feedback: { vi: 'Cộng hạng tử đồng dạng chỉ cộng hệ số, giữ nguyên biến v.', en: 'Adding like terms adds coefficients and keeps v, not v².' } },
              { text: { vi: '0,15v', en: '0.15v' }, feedback: { vi: '0,5 · 0,3 = 0,15 là nhân nhầm thay vì cộng 0,5 + 0,3.', en: '0.5 · 0.3 = 0.15 multiplies instead of adding 0.5 + 0.3.' } },
              { text: { vi: '0,8 + v', en: '0.8 + v' }, feedback: { vi: 'Quãng đường là tích tốc độ và thời gian: 0,8v, không phải 0,8 + v.', en: 'Distance is the product 0.8v, not the sum 0.8 + v.' } }
            ],
            explain: { vi: '0,5v + 0,3v = (0,5 + 0,3)v = 0,8v.', en: '0.5v + 0.3v = (0.5 + 0.3)v = 0.8v.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đổi phút sang giờ, lập biểu thức s = vt + 1, thu gọn đồng dạng, tốc độ trung bình s_tổng : t_tổng.', en: 'Four-box map: minutes to hours, build s = vt + 1, combine like terms, average speed = total s / total t.' },
          caption: { vi: 'Tóm tắt lập, thu gọn và tính giá trị biểu thức quãng đường nhiều chặng.', en: 'Summary of writing, simplifying, and evaluating multi-stage trip expressions.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Đổi phút sang giờ trước khi nhân.', en: 'Convert minutes to hours first.' },
            text: { vi: 'Đổi phút sang giờ trước khi nhân với km/h.', en: 'Convert minutes to hours before multiplying by km/h.' } },
          { svg: kpExpr, alt: { vi: 'Cộng s = v·t từng chặng đi.', en: 'Add s = v·t for each stage.' },
            text: { vi: 'Tính s = v·t từng chặng rồi cộng thành biểu thức.', en: 'Compute s = v·t per stage and sum into an expression.' } },
          { svg: kpLike, alt: { vi: 'Thu gọn khi cùng biến tốc độ.', en: 'Combine terms with same speed variable.' },
            text: { vi: 'Chỉ thu gọn hạng tử đồng dạng cùng phần biến.', en: 'Combine like terms only when variables match.' } },
          { svg: kpAvg, alt: { vi: 'v_tb = s_tổng : t_tổng.', en: 'v_avg = total s / total t.' },
            text: { vi: 'Tốc độ trung bình bằng tổng quãng đường chia tổng thời gian.', en: 'Average speed equals total distance divided by total time.' } }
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
              alt: { vi: 'Chặng 1 đạp xe v km/h trong 0,5 h; Chặng 2 chạy bộ 8 km/h trong 15 phút (giả sử).', en: 'Stage 1 bike v km/h for 0.5 h; Stage 2 jog 8 km/h for 15 min (assumed).' }
            },
            prompt: { vi: 'Nhìn sơ đồ nối bài Tốc độ và Biểu thức đại số (giả sử). Biểu thức biểu thị tổng quãng đường cả hai chặng (km) là gì?', en: 'Look at the linked diagram (assumed). Which expression gives the total distance of both stages in km?' },
            options: [
              { text: { vi: '0,5v + 2', en: '0.5v + 2' }, correct: true, feedback: { vi: 'Chuẩn! Đổi 15 phút = 0,25 h → chặng 2 dài 8 · 0,25 = 2 km; tổng là 0,5v + 2.', en: 'Spot on! 15 min = 0.25 h → Stage 2 is 8 · 0.25 = 2 km; total is 0.5v + 2.' } },
              { text: { vi: '0,5v + 120', en: '0.5v + 120' }, feedback: { vi: '8 · 15 = 120 là quên đổi 15 phút sang 0,25 giờ trước khi nhân.', en: '8 · 15 = 120 forgets to convert 15 minutes to 0.25 hours first.' } },
              { text: { vi: '2,5v', en: '2.5v' }, feedback: { vi: '2 km là hằng số (không có biến v) nên không cộng gộp với 0,5v.', en: '2 km is a constant (no v) and cannot be combined with 0.5v.' } },
              { text: { vi: '0,5v + 4', en: '0.5v + 4' }, feedback: { vi: '15 phút là 0,25 h (1/4 giờ), không phải 0,5 h; 8 · 0,25 = 2 km.', en: '15 min is 0.25 h (one quarter), not 0.5 h; 8 · 0.25 = 2 km.' } }
            ],
            explain: { vi: 'Đổi 15 phút = 0,25 h → chặng 2 là 8 · 0,25 = 2 km, tổng là 0,5v + 2 (km).', en: '15 min = 0.25 h → Stage 2 is 8 · 0.25 = 2 km, total is 0.5v + 2 km.' } },

          { id: 'p7te-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một chuyến đi có biểu thức tổng quãng đường s = vt + 2 (km). Tính giá trị của s khi v = 16 km/h và t = 0,75 h (giả sử).', en: 'A trip has total distance s = vt + 2 (km). Evaluate s when v = 16 km/h and t = 0.75 h (assumed).' },
            answer: 14, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 12, feedback: { vi: '16 · 0,75 = 12 km mới là chặng 1; nhớ cộng thêm 2 km.', en: '16 · 0.75 = 12 km is Stage 1 only; add the 2 km.' } },
              { value: 18, feedback: { vi: '16 + 2 = 18 là quên nhân 16 với 0,75 h rồi.', en: '16 + 2 = 18 forgets to multiply 16 by 0.75 h.' } }
            ],
            wrongFeedback: { vi: 'Thay v = 16 và t = 0,75: tính 16 · 0,75 rồi cộng 2.', en: 'Substitute v = 16 and t = 0.75: compute 16 · 0.75 then add 2.' },
            explain: { vi: '16 · 0,75 + 2 = 12 + 2 = 14 (km).', en: '16 · 0.75 + 2 = 12 + 2 = 14 km.' } },

          { id: 'p7te-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Khoa đạp xe v km/h trong 30 phút rồi đi bộ 6 km/h trong 10 phút, viết tổng quãng đường là 30v + 60 (km). Khoa sai ở đâu?', en: 'Khoa bikes at v km/h for 30 min then walks 6 km/h for 10 min, writing 30v + 60 (km). What is Khoa’s mistake?' },
            options: [
              { text: { vi: 'Quên đổi phút sang giờ trước khi nhân', en: 'Forgot to convert minutes to hours first' }, correct: true, feedback: { vi: 'Chính xác! Phải đổi 30 phút = 0,5 h và 10 phút = 1/6 h thì mới ra 0,5v + 1 (km).', en: 'Exact! Converting 30 min = 0.5 h and 10 min = 1/6 h gives 0.5v + 1 km.' } },
              { text: { vi: 'Phải chia tốc độ cho thời gian mới đúng', en: 'Should divide speed by time instead' }, feedback: { vi: 'Quãng đường đúng là s = v · t; lỗi của Khoa nằm ở đơn vị thời gian.', en: 'Distance is indeed s = v · t; Khoa’s mistake is the time unit.' } },
              { text: { vi: 'Chưa thu gọn 30v + 60 thành 90v', en: 'Did not simplify 30v + 60 into 90v' }, feedback: { vi: '30v và 60 không đồng dạng, và lỗi gốc là chưa đổi phút sang giờ.', en: '30v and 60 are unlike terms, and the root error is using minutes.' } },
              { text: { vi: 'Phải lấy hiệu hai chặng thay vì tổng', en: 'Should subtract the stages instead' }, feedback: { vi: 'Tổng quãng đường hai chặng phải cộng, nhưng phải đổi đúng đơn vị giờ.', en: 'Total distance adds stages, after converting minutes to hours.' } }
            ],
            explain: { vi: 'Tốc độ là km/h nên phải đổi phút sang giờ trước khi nhân.', en: 'Speed is in km/h, so minutes must be converted to hours first.' } },

          { id: 'p7te-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Lan đạp xe hai chặng với cùng tốc độ v km/h: chặng 1 hết 0,5 h, chặng 2 hết 0,7 h (giả sử). Thu gọn biểu thức rồi tính tổng quãng đường khi v = 15 km/h.', en: 'Lan cycles two stages at the same speed v km/h for 0.5 h and 0.7 h (assumed). Simplify and find total distance when v = 15 km/h.' },
            answer: 18, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Tổng thời gian là 0,5 + 0,7 = 1,2 h (không phải 1 h), nên 1,2 · 15 = 18 km.', en: 'Total time is 0.5 + 0.7 = 1.2 h (not 1 h), so 1.2 · 15 = 18 km.' } },
              { value: 16.2, feedback: { vi: 'Phải nhân 1,2 · 15 = 18 km, không cộng 15 + 1,2.', en: 'Multiply 1.2 · 15 = 18 km, do not add.' } }
            ],
            wrongFeedback: { vi: 'Thu gọn 0,5v + 0,7v = 1,2v rồi thay v = 15.', en: 'Simplify 0.5v + 0.7v = 1.2v, then substitute v = 15.' },
            explain: { vi: '0,5v + 0,7v = 1,2v; tại v = 15 km/h ta được 1,2 · 15 = 18 km.', en: '0.5v + 0.7v = 1.2v; at v = 15 km/h that is 1.2 · 15 = 18 km.' } },

          { id: 'p7te-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Chặng 1 đi xe đạp v km/h trong 0,5 h, chặng 2 đi xe buýt w km/h trong 0,3 h (v ≠ w). Vì sao không viết gọn 0,5v + 0,3w thành 0,8(v + w)?', en: 'Stage 1 bikes at v km/h for 0.5 h and Stage 2 rides a bus at w km/h for 0.3 h (v ≠ w). Why can you not rewrite 0.5v + 0.3w as 0.8(v + w)?' },
            options: [
              { text: { vi: 'Hai hạng tử khác biến, 0,8(v + w) = 0,8v + 0,8w', en: 'Unlike terms; 0.8(v + w) = 0.8v + 0.8w' }, correct: true, feedback: { vi: 'Đúng! Hai biến v và w khác nhau nên không cộng chung hệ số được.', en: 'Right! Variables v and w differ, so coefficients cannot merge.' } },
              { text: { vi: 'Vì tốc độ xe buýt w luôn lớn hơn v', en: 'Because bus speed w is always bigger' }, feedback: { vi: 'Hai quãng đường vẫn cộng được thành 0,5v + 0,3w; chỉ là không gộp chung hệ số.', en: 'They still add as 0.5v + 0.3w; you just cannot merge coefficients.' } },
              { text: { vi: 'Vì biểu thức đại số chỉ chứa được một chữ', en: 'Because expressions allow only one letter' }, feedback: { vi: 'Biểu thức đại số có thể chứa nhiều biến như v, w, t.', en: 'Algebraic expressions can have multiple variables like v, w, t.' } },
              { text: { vi: 'Vì phải nhân 0,5 · 0,3 thành 0,15(v + w)', en: 'Because you must multiply 0.5 · 0.3' }, feedback: { vi: 'Không có quy tắc nhân hệ số ở đây; biểu thức 0,5v + 0,3w đã gọn nhất rồi.', en: 'Never multiply coefficients here; 0.5v + 0.3w is already simplified.' } }
            ],
            explain: { vi: '0,5v và 0,3w là hai hạng tử không đồng dạng nên giữ nguyên, không gộp thành 0,8(v + w).', en: '0.5v and 0.3w are unlike terms and stay separate.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát sơ đồ chuyến dã ngoại hai chặng (giả sử) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed two-stage field trip diagram above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Chuyến dã ngoại giả sử: Xe buýt 40 km/h trong 1,5 h; Đi bộ 4 km/h trong 0,5 h.', en: 'Assumed field trip: Bus 40 km/h for 1.5 h; Walk 4 km/h for 0.5 h.' }
        },
        questions: [
          { id: 'p7te-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo sơ đồ chuyến dã ngoại trên, xe buýt chạy 40 km/h trong t giờ rồi đi bộ 4 km/h trong 30 phút (0,5 h), nên tổng quãng đường là 40t + 2 (km). Tính tổng quãng đường khi t = 1,5 h.', en: 'From the field trip diagram, total distance is 40t + 2 (km) (bus 40 km/h for t hours, walk 4 km/h for 0.5 h). Evaluate when t = 1.5 h.' },
            answer: 62, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 60, feedback: { vi: '40 · 1,5 = 60 km mới là chặng xe buýt; nhớ cộng thêm 2 km đi bộ.', en: '40 · 1.5 = 60 km is only the bus leg; add the 2 km walk.' } },
              { value: 180, feedback: { vi: 'Đi bộ 4 km/h trong 30 phút là 4 · 0,5 = 2 km, không phải 4 · 30.', en: 'Walking 4 km/h for 30 min is 4 · 0.5 = 2 km, not 4 · 30.' } }
            ],
            wrongFeedback: { vi: 'Thay t = 1,5 vào 40t + 2: tính 40 · 1,5 rồi cộng 2.', en: 'Substitute t = 1.5 into 40t + 2: compute 40 · 1.5 then add 2.' },
            explain: { vi: '40 · 1,5 + 2 = 60 + 2 = 62 (km).', en: '40 · 1.5 + 2 = 60 + 2 = 62 km.' } },

          { id: 'p7te-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Vẫn chuyến dã ngoại giả sử ở trên (xe buýt 40 km/h trong 1,5 h và đi bộ 4 km/h trong 0,5 h). Tốc độ trung bình cả chuyến là bao nhiêu km/h?', en: 'For the same assumed field trip (bus 40 km/h for 1.5 h and walking 4 km/h for 0.5 h), what is the average speed in km/h?' },
            answer: 31, tolerance: 0, unit: { vi: 'km/h', en: 'km/h' },
            commonErrors: [
              { value: 22, feedback: { vi: '22 km/h là trung bình cộng (40 + 4) : 2! Phải lấy tổng quãng đường chia tổng thời gian (2 h).', en: '22 km/h is the simple mean (40 + 4) / 2! Divide total distance by total time (2 h).' } }
            ],
            wrongFeedback: { vi: 'Tính tổng quãng đường (62 km) chia tổng thời gian (1,5 + 0,5 = 2 h).', en: 'Divide total distance (62 km) by total time (1.5 + 0.5 = 2 h).' },
            explain: { vi: 'v_tb = 62 : (1,5 + 0,5) = 62 : 2 = 31 (km/h).', en: 'v_avg = 62 / (1.5 + 0.5) = 62 / 2 = 31 km/h.' } },

          { id: 'p7te-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao tốc độ trung bình của chuyến dã ngoại (31 km/h) lại cao hơn trung bình cộng của 40 và 4 (22 km/h)?', en: 'Why is the field trip average speed (31 km/h) higher than the simple mean of 40 and 4 (22 km/h)?' },
            options: [
              { text: { vi: 'Thời gian đi xe buýt dài gấp 3 lần đi bộ', en: 'Bus time is 3 times longer than walking' }, correct: true, feedback: { vi: 'Chính xác! Đi ở tốc độ cao trong thời gian lâu hơn kéo tốc độ trung bình gần về 40 km/h.', en: 'Exact! Spending more time at the higher speed pulls average speed closer to 40 km/h.' } },
              { text: { vi: 'Xe buýt nặng hơn nên góp nhiều tốc độ hơn', en: 'The bus is heavier so it adds more speed' }, feedback: { vi: 'Khối lượng xe không nằm trong công thức v_tb = s_tổng : t_tổng.', en: 'Vehicle mass is not in v_avg = total s / total t.' } },
              { text: { vi: 'Mọi chuyến hai chặng đều lớn hơn trung bình cộng', en: 'Every two-stage trip beats the simple mean' }, feedback: { vi: 'Không phải luôn vậy; nếu đi bộ lâu hơn đi xe buýt thì v_tb sẽ thấp hơn 22 km/h.', en: 'Not always; if walking lasted longer than the bus ride, v_avg would be below 22 km/h.' } },
              { text: { vi: 'Vì tổng thời gian của chuyến đi bằng đúng 2 h', en: 'Because total trip time equals exactly 2 h' }, feedback: { vi: 'Điều quyết định là tỉ lệ thời gian hai chặng (1,5 h vs 0,5 h), không phải tổng bằng 2 h.', en: 'The ratio of stage times (1.5 h vs 0.5 h) decides it, not summing to 2 h.' } }
            ],
            explain: { vi: 'Vì chặng xe buýt chiếm 1,5 h (gấp 3 lần 0,5 h đi bộ), nên tốc độ trung bình nghiêng gần về 40 km/h.', en: 'Because the bus takes 1.5 h (3 times the 0.5 h walk), average speed leans toward 40 km/h.' } }
        ],
        mission: {
          vi: 'Con hãy ước lượng quãng đường đi học hằng ngày của mình (hoặc một chuyến đi chơi cuối tuần) gồm 2 chặng, viết biểu thức theo tốc độ v rồi thử thay hai giá trị của v để so sánh thời gian.',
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
            back: { vi: 'Khi hai chặng có cùng phần biến, ví dụ 0,5v + 0,7v = 1,2v.', en: 'When both terms share the same variable, e.g. 0.5v + 0.7v = 1.2v.' } },
          { id: 'p7te-r4', front: { vi: 'Có thu gọn được 0,5v + 0,3w thành 0,8(v + w) khi v ≠ w không?', en: 'Can you simplify 0.5v + 0.3w to 0.8(v + w) when v ≠ w?' },
            back: { vi: 'Không, vì v và w là hai biến khác nhau (hạng tử không đồng dạng).', en: 'No, because v and w are unlike terms with different variables.' } },
          { id: 'p7te-r5', front: { vi: 'Công thức tính tốc độ trung bình cả chuyến nhiều chặng là gì?', en: 'What is the formula for average speed over a multi-stage trip?' },
            back: { vi: 'v_tb = s_tổng : t_tổng (không lấy trung bình cộng hai tốc độ khi thời gian hai chặng khác nhau).', en: 'v_avg = total distance / total time (not the simple mean when stage times differ).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

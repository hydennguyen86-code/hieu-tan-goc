/* p7-compass-walk - Đi theo la bàn: đường nào ngắn hơn? (KHTN 7 Từ trường Trái Đất x Toán 7 Quan hệ giữa ba cạnh tam giác).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All trail distances are assumed illustrative numbers (giả sử). Uses triangle inequality only (no Pythagorean theorem).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = Math.max(18, o.size || 18);
    return KL.svg.t(x, y, vi, en, Object.assign({}, o, { size: sz }))
      .replace(/font-size="(\d+(?:\.\d+)?)"/g, function (m, n) { return Number(n) < 18 ? 'font-size="18"' : m; });
  }
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Triangle trail A -> B -> C (400 m + 350 m) vs straight A -> C (520 m, assumed) */
  var figHook = card(
    '<rect x="12" y="10" width="376" height="244" rx="12" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    seg(58, 174, 152, 54, ORANGE, 3.6) +
    seg(152, 54, 336, 174, ORANGE, 3.6) +
    seg(58, 174, 336, 174, GREEN, 3.6, '8,5') +
    '<circle cx="58" cy="174" r="7" fill="' + BLUE + '"/><circle cx="152" cy="54" r="7" fill="' + ORANGE + '"/><circle cx="336" cy="174" r="7" fill="' + GREEN + '"/>' +
    F(44, 200, 'A', BLUE, 20) + F(152, 42, 'B', ORANGE, 20) + F(352, 200, 'C', GREEN, 20) +
    F(82, 108, '400 m', ORANGE, 18) + F(264, 104, '350 m', ORANGE, 18) + F(198, 164, 'AC = 520 m', GREEN, 18) +
    B(200, 226, 'Đi vòng: 750 m · Đi thẳng: 520 m', 'Detour: 750 m · Straight: 520 m', 18, INK), 266);

  /* Why chain 1: Compass & Earth's magnetic field */
  var picCompass = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Trái Đất có từ trường:', 'Earth has a magnetic field:', 18, BLUE) +
    B(200, 86, 'Kim la bàn chỉ gần đúng Bắc–Nam', 'Compass aligns roughly N–S', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Tránh xa sắt và nam châm!', 'Keep away from iron & magnets!', 18, RED) +
    B(200, 200, 'Gần sắt làm kim la bàn bị lệch', 'Nearby iron deflects the needle', 18, INK), 242);

  /* Why chain 2: Triangle inequality (no Pythagorean theorem) */
  var picTri = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Bất đẳng thức tam giác:', 'Triangle inequality:', 18, GREEN) +
    F(200, 92, 'AB + BC > AC', GREEN, 20) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 150, 'Điều kiện tạo tam giác:', 'Triangle condition:', 18, PURPLE) +
    F(200, 206, '|a − b| < c < a + b', PURPLE, 20), 242);

  /* Connect figure: 3-leg check (set 2 = 200 m, 400 m, 700 m left as a question) */
  var picCheckTri = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Bộ 1: 400 m, 350 m, 520 m', 'Set 1: 400 m, 350 m, 520 m', 18, GREEN) +
    B(200, 86, '400 + 350 > 520 (Tạo tam giác)', '400 + 350 > 520 (Valid triangle)', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Bộ 2: 200 m, 400 m, 700 m', 'Set 2: 200 m, 400 m, 700 m', 18, RED) +
    F(200, 206, '200 + 400 ? 700', INK, 20), 242);

  /* Apply figure: Camp map A -> Hill B (600 m) -> Lake C (450 m); straight A -> C (800 m, assumed) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Bản đồ dã ngoại (giả sử)', 'Field trip map (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(240, 70, 240, 234, '#cbd5e1', 1.8) +
    B(126, 92, 'Trại A → Đồi B', 'Camp A → Hill B', 18, ORANGE) + F(314, 105, '600 m', ORANGE, 19) +
    B(126, 146, 'Đồi B → Hồ C', 'Hill B → Lake C', 18, ORANGE) + F(314, 159, '450 m', ORANGE, 19) +
    B(126, 200, 'Đường thẳng A → C', 'Straight A → C', 18, GREEN) + F(314, 213, '800 m', GREEN, 19), 248);

  /* Summary concept map (400 x 650) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 650" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="650" fill="#f8fafc"/>';
    function cell(y, stroke) { return '<rect x="12" y="' + y + '" width="376" height="106" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    s += '<rect x="12" y="10" width="376" height="68" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 36, 'LA BÀN & BA CẠNH TAM GIÁC', 'COMPASS & TRIANGLE SIDES', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(90, BLUE) + B(200, 118, 'Từ trường Trái Đất', 'Earth magnetic field', 18, BLUE) +
      B(200, 166, 'Kim chỉ gần đúng Bắc–Nam', 'Needle aligns roughly N–S', 18, INK);
    s += cell(208, RED) + B(200, 236, 'Dùng la bàn đúng cách', 'Use compass safely', 18, RED) +
      B(200, 284, 'Đặt phẳng, xa sắt và nam châm', 'Hold flat, away from iron', 18, INK);
    s += cell(326, GREEN) + B(200, 354, 'Đi thẳng ngắn hơn đi vòng', 'Straight beats any detour', 18, GREEN) +
      F(200, 412, 'AB + BC > AC', GREEN, 20);
    s += cell(444, PURPLE) + B(200, 472, 'Kiểm tra ba đoạn thẳng', 'Check three segments', 18, PURPLE) +
      F(200, 530, '|a − b| < c < a + b', PURPLE, 20);
    s += '<rect x="12" y="564" width="376" height="72" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      B(200, 594, 'Gần sắt, kim sẽ chỉ sai hướng!', 'Iron nearby deflects the needle!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 10 words) */
  var kpMag = card(B(200, 62, 'Kim la bàn chỉ gần đúng Bắc–Nam', 'Compass aligns roughly North–South', 19, BLUE) +
    B(200, 134, 'Nhờ từ trường của Trái Đất', 'Due to Earth\'s magnetic field', 18, INK), 210);
  var kpIron = card(B(200, 62, 'Đọc la bàn phải tránh xa vật sắt', 'Keep iron away from a compass', 19, RED) +
    B(200, 134, 'Sắt và nam châm làm lệch kim', 'Iron and magnets deflect the needle', 18, INK), 210);
  var kpShort = card(F(200, 68, 'AB + BC > AC', GREEN, 22) +
    B(200, 134, 'Đường thẳng luôn ngắn hơn đường vòng', 'Straight path is shorter than detour', 18, INK), 210);
  var kpCheck = card(F(200, 68, '|a − b| < c < a + b', PURPLE, 21) +
    B(200, 134, 'Tổng hai cạnh luôn lớn hơn cạnh kia', 'Two sides sum to more than the third', 18, INK), 210);

  KL.registerLesson({
    id: 'p7-compass-walk',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Đi dã ngoại bằng la bàn từ lều A qua suối B tới cây C: vì sao đi thẳng A tới C luôn ngắn hơn và đọc la bàn thế nào cho đúng?',
      en: 'Hiking by compass from tent A via stream B to tree C: why is straight A to C always shorter and how do you avoid needle errors?'
    },

    terms: [
      { vi: 'từ trường Trái Đất', en: 'Earth\'s magnetic field', note: { vi: 'Trái Đất như một nam châm khổng lồ làm kim la bàn định hướng gần Bắc–Nam', en: 'Earth acts like a giant magnet aligning compass needles roughly N–S' } },
      { vi: 'la bàn', en: 'compass', note: { vi: 'dụng cụ xác định phương hướng; cần đặt nằm ngang và tránh xa vật sắt, nam châm', en: 'direction-finding tool; hold level and keep away from iron or magnets' } },
      { vi: 'bất đẳng thức tam giác', en: 'triangle inequality', note: { vi: 'trong một tam giác, độ dài mỗi cạnh luôn nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia', en: 'each side of a triangle is less than the sum and greater than the difference of the other two' } },
      { vi: 'nhiễu từ', en: 'magnetic interference', note: { vi: 'vật bằng sắt thép hoặc nam châm ở gần làm kim la bàn quay lệch hướng thật', en: 'nearby iron, steel, or magnets deflecting the compass needle' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Từ trường Trái Đất và cách dùng la bàn (KHTN 7)', en: 'Earth\'s magnetic field and compass use' },
        url: 'https://www.youtube.com/watch?v=vnLL5jnZw1c' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Tìm hiểu từ trường Trái Đất và la bàn (OLM)', en: 'Earth\'s magnetic field and compass (OLM)' },
        url: 'https://www.youtube.com/watch?v=g4MpM4Kka6g' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thực hành xác định phương hướng bằng la bàn', en: 'Finding directions with a compass (Grade 7)' },
        url: 'https://www.youtube.com/watch?v=cvpv1AaBgyw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách hoạt động của la bàn và từ trường Trái Đất (tiếng Anh)', en: 'How a compass works Earth magnetic field' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how a compass works earth magnetic field middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bất đẳng thức tam giác Toán 7 (tiếng Anh)', en: 'Triangle inequality theorem grade 7 math' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('triangle inequality theorem grade 7 math examples') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Trong buổi dã ngoại (số giả sử), nhóm đi theo la bàn từ lều A tới suối B dài 400 m, rồi rẽ sang cây C dài 350 m. Đường thẳng từ A tới C dài 520 m.',
          en: 'On an assumed hike, your team walks by compass from tent A to stream B (400 m), then turns to tree C (350 m). Straight A to C is 520 m.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Tam giác ABC giả sử: AB = 400 m, BC = 350 m, đường thẳng AC = 520 m.', en: 'Assumed triangle ABC: AB = 400 m, BC = 350 m, straight AC = 520 m.' }
        },
        prompt: { vi: 'Có bạn bảo "đi vòng qua suối B cũng ngắn bằng đi thẳng tới cây C vì đều từ A đến C". Đúng hay sai?', en: 'A friend claims "detouring via stream B is just as short as walking straight from A to C." True or false?' },
        options: [
          { text: { vi: 'Sai, đi vòng 750 m dài hơn 520 m', en: 'False, detour 750 m exceeds 520 m' } },
          { text: { vi: 'Đúng vì điểm đầu và cuối giống nhau', en: 'True since start and end match' } },
          { text: { vi: 'Chưa biết, phải đo lại bằng thước dây', en: 'Unknown until measured with a tape' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Ba điểm A, B, C tạo thành một tam giác nên theo **bất đẳng thức tam giác**, tổng hai chặng `AB + BC = 400 + 350 = 750 m` luôn lớn hơn đoạn thẳng `AC = 520 m`.',
          en: '**False!** By the **triangle inequality**, `AB + BC = 750 m` is strictly greater than straight `AC = 520 m`.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn số bước cho hai chặng đi trên bản đồ lưới, bật/tắt vật sắt gần la bàn để xem kim có bị lệch không và kiểm tra bất đẳng thức tam giác.',
          en: 'Pick two trail legs on the grid map, toggle nearby iron to test compass needle deflection, and check the triangle inequality.'
        },
        widget: 'p7-compass-walk/trail-map',
        tasks: [
          { id: 'test-iron', auto: true, text: { vi: 'Bật công tắc "Đặt vật sắt gần la bàn" để thấy kim la bàn bị lệch.', en: 'Toggle "Iron near compass" on to observe needle deflection.' } },
          { id: 'compare-path', auto: true, text: { vi: 'Đổi độ dài chặng đi để so tổng AB + BC với đoạn thẳng AC.', en: 'Change leg lengths to compare detour AB + BC with straight AC.' } },
          { id: 'check-tri', auto: true, text: { vi: 'Kiểm tra xem ba đoạn 210 m, 320 m, 600 m có tạo thành tam giác không.', en: 'Check whether 210 m, 320 m, and 600 m can form a triangle.' } },
          { id: 'check-short', auto: true, text: { vi: 'Chọn đúng nhận xét về độ dài đường đi thẳng AC so với AB + BC.', en: 'Pick the right comparison between straight AC and detour AB + BC.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'La bàn giúp định hướng theo từ trường Trái Đất, còn **bất đẳng thức tam giác** giúp so sánh độ dài đường đi.',
            en: 'A compass tracks Earth\'s magnetic field, while the **triangle inequality** compares route lengths.'
          } },
          { type: 'chain', title: { vi: 'La bàn và quan hệ ba cạnh tam giác', en: 'Compass & triangle side inequality' }, items: [
            { svg: picCompass, alt: { vi: 'Từ trường Trái Đất làm kim la bàn chỉ gần đúng Bắc-Nam; tránh xa vật sắt và nam châm.', en: 'Earth magnetic field aligns compass N-S; keep away from iron and magnets.' },
              text: { vi: 'Đặt la bàn nằm ngang, **tránh xa sắt thép và nam châm** để đọc đúng hướng Bắc–Nam.', en: 'Hold the compass level and **away from iron or magnets** for accurate bearings.' } },
            { svg: picTri, alt: { vi: 'Bất đẳng thức tam giác: AB + BC > AC và |a - b| < c < a + b.', en: 'Triangle inequality: AB + BC > AC and |a - b| < c < a + b.' },
              text: { vi: 'Trong mọi tam giác, mỗi cạnh **nhỏ hơn tổng** và **lớn hơn hiệu** hai cạnh kia.', en: 'In any triangle, each side is **less than the sum** and **greater than the difference** of the other two.' } }
          ] },
          { type: 'check', question: { id: 'p7cw-c1', type: 'mcq',
            prompt: { vi: 'Vì sao khi đọc la bàn ngoài trời, ta không nên đứng sát hàng rào sắt hoặc đặt nam châm bên cạnh?', en: 'Why should you keep a compass away from steel fences or magnets when reading directions?' },
            options: [
              { text: { vi: 'Sắt thép và nam châm làm lệch kim la bàn', en: 'Nearby iron and magnets deflect the needle' }, correct: true, feedback: { vi: 'Chuẩn! Từ trường phụ hoặc vật sắt ở gần hút kim la bàn, làm sai hướng Bắc–Nam.', en: 'Right! Nearby iron or magnets pull the needle off true North–South.' } },
              { text: { vi: 'Hàng rào sắt làm la bàn mất luôn từ tính', en: 'Steel fences erase compass magnetism forever' }, feedback: { vi: 'Kim không mất từ tính vĩnh viễn mà bị hút lệch hướng khi ở gần sắt.', en: 'It does not permanently erase magnetism; it deflects the needle while close.' } },
              { text: { vi: 'Kim la bàn luôn chỉ đúng Bắc ở mọi nơi', en: 'Compass needles point true North everywhere' }, feedback: { vi: 'Sai! Gần sắt hoặc nam châm mạnh, kim quay về phía vật đó thay vì cực từ Trái Đất.', en: 'False! Nearby iron or magnets easily deflect the needle.' } },
              { text: { vi: 'Hàng rào sắt che khuất ánh sáng mặt trời', en: 'Steel fences block out outdoor sunlight' }, feedback: { vi: 'La bàn hoạt động nhờ từ trường, không phụ thuộc ánh sáng mặt trời.', en: 'Compasses work via magnetic fields, not sunlight.' } }
            ],
            explain: { vi: 'Vật sắt thép và nam châm ở gần tạo tương tác từ làm kim la bàn quay lệch khỏi phương Bắc–Nam.', en: 'Nearby iron and magnets deflect the compass needle away from North–South.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo kiểm tra nhanh tam giác:** Chỉ cần cộng **hai cạnh nhỏ nhất**; nếu tổng đó **lớn hơn hẳn** cạnh lớn nhất thì ba đoạn thẳng tạo được tam giác.',
            en: '**Quick triangle check:** Add the **two shortest sides**; if their sum is **strictly greater** than the longest side, a triangle is possible.'
          } },
          { type: 'check', question: { id: 'p7cw-c2', type: 'mcq',
            prompt: { vi: 'Bộ ba quãng đường nào sau đây KHÔNG THỂ là ba cạnh của một tam giác?', en: 'Which set of three trail lengths CANNOT form a triangle?' },
            options: [
              { text: { vi: '300 m, 400 m, 800 m', en: '300 m, 400 m, 800 m' }, correct: true, feedback: { vi: 'Đúng! 300 + 400 = 700 < 800 nên hai chặng ngắn không nối chạm tới nhau được.', en: 'Right! 300 + 400 = 700 < 800, so they cannot close a triangle.' } },
              { text: { vi: '300 m, 400 m, 500 m', en: '300 m, 400 m, 500 m' }, feedback: { vi: '300 + 400 = 700 > 500 nên tạo được tam giác.', en: '300 + 400 = 700 > 500 forms a valid triangle.' } },
              { text: { vi: '250 m, 350 m, 500 m', en: '250 m, 350 m, 500 m' }, feedback: { vi: '250 + 350 = 600 > 500 nên tạo được tam giác.', en: '250 + 350 = 600 > 500 forms a valid triangle.' } },
              { text: { vi: '500 m, 500 m, 500 m', en: '500 m, 500 m, 500 m' }, feedback: { vi: '500 + 500 = 1 000 > 500 (tam giác đều hợp lệ).', en: '500 + 500 = 1,000 > 500 (valid equilateral triangle).' } }
            ],
            explain: { vi: '300 + 400 = 700 < 800, vi phạm bất đẳng thức tam giác.', en: '300 + 400 = 700 < 800 violates the triangle inequality.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: từ trường Trái Đất, dùng la bàn xa sắt, đi thẳng ngắn hơn đi vòng, bất đẳng thức tam giác.', en: 'Four-box map: Earth magnetic field, keep compass away from iron, straight is shorter, triangle inequality.' },
          caption: { vi: 'Tóm tắt cách dùng la bàn và bất đẳng thức tam giác khi chọn đường đi.', en: 'Summary of compass use and triangle inequality for routes.' }
        },
        keyPoints: [
          { svg: kpMag, alt: { vi: 'Kim la bàn chỉ gần đúng hướng Bắc-Nam.', en: 'Compass aligns roughly North-South.' },
            text: { vi: 'Kim la bàn chỉ gần đúng Bắc–Nam nhờ từ trường.', en: 'Compass aligns roughly N–S via Earth\'s field.' } },
          { svg: kpIron, alt: { vi: 'Tránh xa vật sắt và nam châm khi đọc la bàn.', en: 'Keep iron and magnets away from compass.' },
            text: { vi: 'Đọc la bàn phải tránh xa sắt và nam châm.', en: 'Keep iron and magnets away from a compass.' } },
          { svg: kpShort, alt: { vi: 'Trong tam giác, đi vòng AB + BC luôn lớn hơn đi thẳng AC.', en: 'In a triangle, detour AB + BC > straight AC.' },
            text: { vi: 'Đi vòng AB + BC luôn dài hơn đi thẳng AC.', en: 'Detour AB + BC always exceeds straight AC.' } },
          { svg: kpCheck, alt: { vi: 'Ba cạnh tam giác thoả |a - b| < c < a + b.', en: 'Triangle sides satisfy |a - b| < c < a + b.' },
            text: { vi: 'Ba cạnh tam giác thoả |a − b| < c < a + b.', en: 'Triangle sides satisfy |a − b| < c < a + b.' } }
        ],
        links: [
          { lesson: 'p7-magnet', note: { vi: 'Bài Nam châm và từ trường giải thích tương tác từ và vì sao sắt, nam châm làm lệch kim la bàn.', en: 'Magnets explains magnetic interaction and why iron deflects compass needles.' } },
          { lesson: 'm7-triangle-sides', note: { vi: 'Bài Quan hệ giữa ba cạnh của tam giác cung cấp bất đẳng thức tam giác |a − b| < c < a + b.', en: 'Triangle sides provides the triangle inequality |a − b| < c < a + b.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7cw-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picCheckTri,
              alt: { vi: 'So sánh hai bộ 3 đoạn: bộ 1 gồm 400, 350, 520 m tạo được tam giác; bộ 2 gồm 200, 400, 700 m với dấu hỏi 200 + 400 ? 700.', en: 'Comparing two sets: set 1 (400, 350, 520 m) forms a triangle; set 2 (200, 400, 700 m) is shown as 200 + 400 ? 700.' }
            },
            prompt: { vi: 'Nhìn hình so sánh trên. Vì sao bộ số (200 m, 400 m, 700 m) không thể là ba cạnh của hành trình tam giác ABC?', en: 'From the comparison above, why can\'t (200 m, 400 m, 700 m) be the three sides of triangle ABC?' },
            options: [
              { text: { vi: 'Vì tổng 200 + 400 = 600 nhỏ hơn 700', en: 'Because 200 + 400 = 600 is under 700 m' }, correct: true, feedback: { vi: 'Chuẩn! Tổng hai cạnh ngắn (600 m) nhỏ hơn cạnh lớn nhất (700 m) nên không thể khép kín.', en: 'Right! 600 m < 700 m, so the path cannot close a triangle.' } },
              { text: { vi: 'Vì cả ba số đều là bội của 50 mét', en: 'Because all three are multiples of 50 m' }, feedback: { vi: 'Bội của 50 m vẫn tạo tam giác bình thường (ví dụ 200, 400, 550 m).', en: 'Multiples of 50 m can easily form triangles (like 200, 400, 550 m).' } },
              { text: { vi: 'Vì la bàn không đo quãng đường dài', en: 'Because compasses cannot measure distance' }, feedback: { vi: 'Lí do toán học là tổng hai cạnh nhỏ không lớn hơn cạnh lớn nhất.', en: 'The mathematical reason is that 200 + 400 < 700.' } },
              { text: { vi: 'Vì 700 m lớn hơn 520 m nên quá dài', en: 'Because 700 m exceeds 520 m, too long' }, feedback: { vi: 'Tam giác có thể có cạnh 700 m nếu hai cạnh kia có tổng lớn hơn 700 m.', en: 'A 700 m side is fine whenever the other two sum to more than 700 m.' } }
            ],
            explain: { vi: 'Theo bất đẳng thức tam giác, tổng hai cạnh bất kì phải lớn hơn cạnh còn lại; ở đây 200 + 400 = 600 < 700.', en: 'By the triangle inequality, 200 + 400 = 600 < 700 fails.' } },

          { id: 'p7cw-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đi vòng từ cột mốc D đến bãi cỏ E (420 m) rồi sang trạm F (270 m). Đi thẳng từ D đến F là 560 m (giả sử). Đi vòng dài hơn đi thẳng bao nhiêu mét?', en: 'Walking D→E (420 m) then E→F (270 m) vs straight D→F (560 m, assumed): how many meters longer is the detour?' },
            answer: 130, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 690, feedback: { vi: '690 m là tổng đường đi vòng; lấy 690 − 560 = 130 m để biết dài hơn bao nhiêu.', en: '690 m is the detour total; subtract 560 m to get 130 m.' } }
            ],
            wrongFeedback: { vi: 'Tính (420 + 270) − 560.', en: 'Compute (420 + 270) − 560.' },
            explain: { vi: 'Đi vòng 420 + 270 = 690 m; dài hơn đi thẳng 690 − 560 = 130 m.', en: '(420 + 270) − 560 = 130 m.' } },

          { id: 'p7cw-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh ghi sổ tay dã ngoại: "AB = 200 m, BC = 300 m, nên đường thẳng AC có thể dài 500 m để tạo tam giác ABC." Minh sai ở đâu?', en: 'Minh writes: "AB = 200 m and BC = 300 m, so straight AC can be 500 m to form triangle ABC." What is the mistake?' },
            options: [
              { text: { vi: 'AC = 500 m làm A, B, C thẳng hàng', en: 'AC = 500 m makes A, B, C collinear' }, correct: true, feedback: { vi: 'Chính xác! Khi AB + BC = AC (200 + 300 = 500), B nằm trên đoạn AC nên không tạo thành tam giác.', en: 'Exact! When AB + BC = AC, the points lie on one line, not a triangle.' } },
              { text: { vi: 'Minh cộng sai phép tính 200 + 300', en: 'Minh added 200 + 300 incorrectly' }, feedback: { vi: '200 + 300 = 500 đúng, nhưng tam giác đòi hỏi AC < 500 m (nhỏ hơn hẳn).', en: '200 + 300 = 500 is right, but a triangle requires AC < 500 m.' } },
              { text: { vi: 'AC phải lớn hơn 500 m mới tạo tam giác', en: 'AC must exceed 500 m to form a triangle' }, feedback: { vi: 'Ngược lại, AC phải nhỏ hơn tổng 500 m và lớn hơn hiệu 100 m.', en: 'On the contrary, AC must be strictly less than 500 m.' } },
              { text: { vi: 'Không sai, bằng 500 m vẫn là tam giác', en: 'No mistake, 500 m still forms a triangle' }, feedback: { vi: 'Bất đẳng thức tam giác là dấu nhỏ hơn hẳn (<), không phải ≤.', en: 'The triangle inequality is strict (<), not ≤.' } }
            ],
            explain: { vi: 'Để tạo tam giác, cạnh AC phải nhỏ hơn hẳn tổng AB + BC = 500 m (tức 100 m < AC < 500 m).', en: 'A triangle requires strict inequality: 100 m < AC < 500 m.' } },

          { id: 'p7cw-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Hai chặng đi tạo thành tam giác ABC có AB = 300 m và BC = 450 m (giả sử). Theo bất đẳng thức tam giác, cạnh AC phải lớn hơn hiệu hai cạnh đó là bao nhiêu mét?', en: 'In an assumed triangle hike with AB = 300 m and BC = 450 m, by the triangle inequality AC must be greater than what difference (in m)?' },
            answer: 150, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 750, feedback: { vi: '750 m là tổng (giới hạn trên); đề hỏi hiệu (giới hạn dưới): 450 − 300 = 150 m.', en: '750 m is the sum (upper bound); the difference is 450 − 300 = 150 m.' } }
            ],
            wrongFeedback: { vi: 'Lấy 450 trừ 300.', en: 'Subtract 300 from 450.' },
            explain: { vi: '|450 − 300| = 150 m (nên 150 m < AC < 750 m).', en: '|450 − 300| = 150 m.' } },

          { id: 'p7cw-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Khi đi trong rừng, bạn giữ la bàn sát ngay bên cạnh bình nước bằng sắt (thép nhiễm từ) trên ba lô. Điều gì có thể xảy ra?', en: 'While hiking in a forest, you hold your compass right next to a steel flask on your backpack. What may happen?' },
            options: [
              { text: { vi: 'Kim bị lệch nên dễ đi sai phương hướng', en: 'Needle deflects, causing wrong turns' }, correct: true, feedback: { vi: 'Đúng! Vật bằng sắt thép gần la bàn làm nhiễu từ, kéo kim lệch khỏi phương Bắc–Nam.', en: 'Right! Nearby steel causes magnetic interference and wrong bearings.' } },
              { text: { vi: 'Bình nước giúp kim chỉ chính xác hơn', en: 'The steel flask makes readings sharper' }, feedback: { vi: 'Ngược lại, sắt thép gây nhiễu từ làm kim chỉ sai.', en: 'On the contrary, steel causes interference.' } },
              { text: { vi: 'La bàn tự đổi sang chỉ hướng Đông–Tây', en: 'Compass switches to pointing East–West' }, feedback: { vi: 'Kim bị hút lệch về phía vật sắt chứ không tự chuẩn hoá sang Đông–Tây.', en: 'It deflects toward the steel rather than aligning cleanly East–West.' } },
              { text: { vi: 'Không ảnh hưởng gì vì Trái Đất rất lớn', en: 'No effect since Earth is much larger' }, feedback: { vi: 'Từ trường Trái Đất tại bề mặt khá yếu nên vật sắt ở rất gần vẫn làm lệch kim mạnh.', en: 'Earth\'s surface field is weak enough that close steel easily deflects the needle.' } }
            ],
            explain: { vi: 'Từ trường Trái Đất tại bề mặt tương đối yếu nên sắt thép ở rất gần sẽ hút lệch kim la bàn.', en: 'Earth\'s local field is weak enough that nearby steel deflects the compass needle.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bản đồ dã ngoại giả sử trên hình: Trại A → Đồi B dài 600 m, Đồi B → Hồ C dài 450 m, đường thẳng A → C dài 800 m. Trả lời 3 câu hỏi.',
          en: 'Read the assumed field trip map above: Camp A → Hill B (600 m), Hill B → Lake C (450 m), straight A → C (800 m). Answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bản đồ giả sử: Trại A -> Đồi B = 600 m, Đồi B -> Hồ C = 450 m, đường thẳng A -> C = 800 m.', en: 'Assumed map: A->B 600 m, B->C 450 m, straight A->C 800 m.' }
        },
        questions: [
          { id: 'p7cw-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Nếu cả lớp đi từ Trại A qua Đồi B rồi tới Hồ C theo bản đồ trên, tổng quãng đường là bao nhiêu mét?', en: 'From the map above, what is the total distance from Camp A via Hill B to Lake C?' },
            answer: 1050, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 800, feedback: { vi: '800 m là đường thẳng A → C; đi qua B là 600 + 450 = 1 050 m.', en: '800 m is straight A→C; via B is 600 + 450 = 1,050 m.' } }
            ],
            wrongFeedback: { vi: 'Cộng 600 + 450.', en: 'Add 600 + 450.' },
            explain: { vi: '600 + 450 = 1 050 (m).', en: '600 + 450 = 1,050 m.' } },

          { id: 'p7cw-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Đi thẳng từ Trại A đến Hồ C (800 m) ngắn hơn đi vòng qua Đồi B (1 050 m) bao nhiêu mét?', en: 'How many meters shorter is straight A→C (800 m) than going via Hill B (1,050 m)?' },
            answer: 250, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1850, feedback: { vi: 'Tìm ngắn hơn bao nhiêu thì trừ: 1 050 − 800 = 250 m.', en: 'Subtract 1,050 − 800 = 250 m.' } }
            ],
            wrongFeedback: { vi: 'Lấy 1 050 trừ 800.', en: 'Subtract 800 from 1,050.' },
            explain: { vi: '1 050 − 800 = 250 (m).', en: '1,050 − 800 = 250 m.' } },

          { id: 'p7cw-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Thao tác nào giúp đọc hướng Bắc–Nam bằng la bàn ngoài thực địa chính xác nhất?', en: 'Which action gives the most accurate North–South reading with a compass outdoors?' },
            options: [
              { text: { vi: 'Đặt phẳng, tránh xa sắt và chờ kim dừng', en: 'Hold flat, away from iron, wait still' }, correct: true, feedback: { vi: 'Chuẩn! Đặt nằm ngang để kim quay tự do, tránh xa vật sắt/nam châm và đợi kim ổn định.', en: 'Right! Level the compass away from iron and let the needle settle.' } },
              { text: { vi: 'Cầm nghiêng 45 độ sát cạnh điện thoại', en: 'Tilt at 45 degrees right next to a phone' }, feedback: { vi: 'Cầm nghiêng làm kẹt trục kim, còn điện thoại có loa nam châm gây nhiễu từ.', en: 'Tilting jams the pivot and phone speakers contain magnets.' } },
              { text: { vi: 'Đặt trực tiếp lên nắp ca-pô xe ô tô', en: 'Place it directly on a metal car hood' }, feedback: { vi: 'Thân xe bằng thép sẽ hút lệch kim la bàn rất mạnh.', en: 'A steel car body strongly deflects the compass needle.' } },
              { text: { vi: 'Vừa chạy nhanh vừa nhìn kim dao động', en: 'Read the swinging needle while running' }, feedback: { vi: 'Cần đứng yên và đặt phẳng để kim ổn định theo từ trường Trái Đất.', en: 'Stand still and hold it flat so the needle settles.' } }
            ],
            explain: { vi: 'Đặt la bàn nằm ngang, tránh xa sắt thép/nam châm/điện thoại và đợi kim đứng yên theo phương Bắc–Nam.', en: 'Hold level, keep away from iron/magnets, and wait for the needle to settle.' } }
        ],
        mission: {
          vi: 'Nếu có la bàn (hoặc ứng dụng la bàn), thử đưa một chiếc chìa khoá sắt lại gần rồi đưa ra xa để quan sát kim lệch thế nào (không đưa gần màn hình thiết bị điện tử nhạy từ).',
          en: 'With a simple pocket compass, bring an iron key near and pull it away to observe how iron deflects the needle.'
        }
      },

      review: {
        cards: [
          { id: 'p7cw-r1', front: { vi: 'Vì sao kim la bàn luôn tự định hướng gần theo phương Bắc–Nam?', en: 'Why does a compass needle align roughly North–South?' },
            back: { vi: 'Vì Trái Đất có từ trường giống như một thanh nam châm khổng lồ.', en: 'Because Earth has a magnetic field acting like a giant bar magnet.' } },
          { id: 'p7cw-r2', front: { vi: 'Khi đọc la bàn cần tránh đặt gần những vật gì?', en: 'What objects must you keep away from a compass?' },
            back: { vi: 'Vật bằng sắt thép, nam châm và thiết bị có nam châm (như loa điện thoại).', en: 'Iron/steel objects, magnets, and devices with magnets (like phone speakers).' } },
          { id: 'p7cw-r3', front: { vi: 'Phát biểu bất đẳng thức tam giác cho ba cạnh a, b, c.', en: 'State the triangle inequality for sides a, b, c.' },
            back: { vi: 'Mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia: |a − b| < c < a + b.', en: 'Each side is less than the sum and greater than the difference of the other two.' } },
          { id: 'p7cw-r4', front: { vi: 'Vì sao đi vòng A → B → C (không thẳng hàng) luôn dài hơn đi thẳng A → C?', en: 'Why is detouring A → B → C (non-collinear) always longer than straight A → C?' },
            back: { vi: 'Vì A, B, C tạo thành tam giác nên AB + BC > AC.', en: 'Because A, B, C form a triangle, so AB + BC > AC.' } },
          { id: 'p7cw-r5', front: { vi: 'Ba đoạn 210 m, 320 m, 600 m có tạo thành tam giác không?', en: 'Can 210 m, 320 m, and 600 m form a triangle?' },
            back: { vi: 'Không, vì 210 + 320 = 530 < 600.', en: 'No, because 210 + 320 = 530 < 600.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

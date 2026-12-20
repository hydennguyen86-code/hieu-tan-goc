/* p7-truck-blindspot - Vùng mù của xe tải (Liên môn KHTN 7 Phản xạ ánh sáng x Toán 7 Góc, đối xứng).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT),
 * SGK Kết nối tri thức KHTN 7 (Bài 16: Sự phản xạ ánh sáng; Bài 17: Ảnh của vật qua gương phẳng) & Toán 7 (Góc, đối xứng).
 * Regulatory reference: Regulation (EU) 2019/2144 (EUR-Lex); Annex II dates not cited directly here so date omitted per review.
 * All truck dimensions and mirror angles are assumed illustrative values (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0369a1', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#e0f2fe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', red: '#fee2e2' };

  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }

  /* Hook figure: BEFORE decision — 3 waiting spots A, B, C around a truck signaling right (Rule 51) */
  var figHook = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 34, 'Xe tải bật xi-nhan rẽ phải (giả sử)', 'Truck signaling right turn (assumed)', 18, BLUE) +
    '<rect x="112" y="72" width="110" height="126" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>' +
    B(167, 138, 'XE TẢI', 'TRUCK', 18, '#334155') +
    '<circle cx="167" cy="54" r="12" fill="' + ORANGE + '"/>' + B(167, 60, 'A', 'A', 18, '#fff') +
    '<circle cx="244" cy="112" r="12" fill="' + ORANGE + '"/>' + B(244, 118, 'B', 'B', 18, '#fff') +
    '<circle cx="322" cy="212" r="12" fill="' + ORANGE + '"/>' + B(322, 218, 'C', 'C', 18, '#fff') +
    B(308, 168, 'Chờ ở đâu?', 'Wait where?', 18, RED), 256);

  /* Why fig 1: Exact reflection geometry — outer ray E'(144,52)->(232,92)->(380,159) (Rule 45 & 70) */
  var picMirrorCone = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 34, 'Dựng vùng thấy gương bằng đối xứng', 'Construct mirror view by symmetry', 18, PURPLE) +
    '<line x1="60" y1="92" x2="340" y2="92" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.6"/>' +
    '<line x1="176" y1="92" x2="232" y2="92" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="144" cy="132" r="5" fill="' + BLUE + '"/>' + B(124, 138, 'E', 'E', 18, BLUE) +
    '<circle cx="144" cy="52" r="5" fill="' + PURPLE + '"/>' + B(124, 58, "E'", "E'", 18, PURPLE) +
    '<line x1="144" y1="52" x2="176" y2="92" stroke="' + PURPLE + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line x1="144" y1="52" x2="232" y2="92" stroke="' + PURPLE + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<polygon points="176,92 232,92 380,159 380,192 256,192" fill="rgba(34,197,94,0.22)" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 224, "Nối E' qua hai mép gương → vùng thấy", "Rays from E' through edges → view cone", 18, GREEN), 256);

  /* Why fig 2: High cab direct-vision blind zone matching sightline (122,94)->(340,196) at (144,104) */
  var picHighCab = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#f8fafc" stroke="' + RED + '" stroke-width="2"/>' +
    B(200, 34, 'Vì sao có vùng mù ngay trước đầu xe?', 'Why is there a front blind zone?', 18, RED) +
    '<rect x="34" y="68" width="110" height="106" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    '<circle cx="122" cy="94" r="6" fill="' + BLUE + '"/>' +
    '<line x1="122" y1="94" x2="340" y2="196" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<polygon points="144,104 144,196 340,196" fill="rgba(220,38,38,0.18)" stroke="' + RED + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line x1="24" y1="196" x2="376" y2="196" stroke="#334155" stroke-width="2.5"/>' +
    B(89, 134, 'Cabin cao', 'High cab', 18, '#334155') +
    B(208, 174, 'Vùng khuất', 'Hidden zone', 18, RED) +
    B(200, 228, 'Mắt ngồi cao bị đầu xe chắn tầm nhìn', 'High seat blocks downward sightline', 18, INK), 256);

  /* Connect figure (Rule 61 distinct side-by-side bridge template, 400x210) */
  var figConnect = '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="210" rx="14" fill="#f8fafc"/>' +
    '<rect x="12" y="18" width="166" height="174" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(95, 52, 'KHTN 7', 'Science 7', 18, BLUE) +
    B(95, 100, 'Phản xạ: i = i\'', 'Law: i = i\'', 18, INK) +
    B(95, 150, 'Tia thuận nghịch', 'Reversible ray', 18, BLUE) +
    '<path d="M184 105 H216 M192 98 L184 105 L192 112 M208 98 L216 105 L208 112" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="222" y="18" width="166" height="174" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(305, 52, 'Toán 7', 'Math 7', 18, PURPLE) +
    B(305, 100, 'Đối xứng gương', 'Mirror symmetry', 18, INK) +
    B(305, 150, 'Nón vùng thấy', 'Visible wedge', 18, PURPLE) +
    '</svg>';

  /* Apply figure — mirror FOV angle data (18° and 53° to truck wall → 35° width) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="48" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Sơ đồ góc gương phải (số liệu giả sử)', 'Right mirror angle sketch (assumed)', 18, BLUE) +
    '<rect x="34" y="76" width="84" height="148" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' +
    B(76, 154, 'Xe tải', 'Truck', 18, '#334155') +
    '<line x1="126" y1="86" x2="126" y2="226" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line x1="126" y1="86" x2="171" y2="226" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<line x1="126" y1="86" x2="312" y2="226" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    B(268, 114, 'Tia trong hợp thành xe: 18°', 'Inner ray to wall: 18°', 18, ORANGE) +
    B(268, 152, 'Tia ngoài hợp thành xe: 53°', 'Outer ray to wall: 53°', 18, BLUE) +
    B(268, 198, 'Góc quét gương = ?°', 'Mirror view angle = ?°', 18, RED), 256);

  /* Summary concept map (480 x 600) — Neutral (Rule 52) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 600" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="600" fill="#f8fafc"/>';
    function box(x, y, stroke, bar) {
      return '<rect x="' + x + '" y="' + y + '" width="220" height="204" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>' +
        '<rect x="' + x + '" y="' + y + '" width="12" height="204" rx="6" fill="' + bar + '"/>';
    }
    s += '<rect x="18" y="12" width="444" height="68" rx="14" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
      T(240, 40, 'VÙNG MÙ CỦA XE TẢI', 'TRUCK BLIND SPOTS', { size: 20, weight: 800, fill: '#4c1d95' });
    s += box(14, 96, BLUE, BLUE) + B(130, 134, 'Quang học gương', 'Mirror optics', 20, BLUE) +
      B(130, 190, 'Góc i = góc i\'', 'Angle i = i\'', 20, INK) +
      B(130, 246, 'Tia thuận nghịch', 'Reversible ray', 20, BLUE);
    s += box(246, 96, PURPLE, PURPLE) + B(362, 134, 'Đối xứng gương', 'Mirror symmetry', 20, PURPLE) +
      B(362, 190, "Ảnh ảo mắt E'", "Virtual eye E'", 20, INK) +
      B(362, 246, 'Nón vùng thấy', 'View cone', 20, PURPLE);
    s += box(14, 316, RED, RED) + B(130, 354, 'Các vùng khuất', 'Hidden zones', 20, RED) +
      B(130, 410, 'Trước cabin cao', 'Ahead of cab', 20, INK) +
      B(130, 466, 'Sát hông & đuôi', 'Sides & rear', 20, RED);
    s += box(246, 316, GREEN, GREEN) + B(362, 354, 'Kĩ năng quan sát', 'Road awareness', 20, GREEN) +
      B(362, 410, 'Chú ý tín hiệu xe', 'Watch signals', 20, INK) +
      B(362, 466, 'Đánh giá vùng mù', 'Check blind zones', 20, GREEN);
    s += '<rect x="18" y="536" width="444" height="50" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      B(240, 566, 'Hiểu hình học gương để đi đường an toàn!', 'Use mirror geometry to stay safe!', 20, GREEN);
    return s + '</svg>';
  })();

  /* Distinct keyPoint strip card with left accent bar & badge (Rule 61, neutral per Rule 52) */
  function kpStrip(badge, bg, st, vi1, en1, vi2, en2) {
    return '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="348" height="108" rx="12" fill="' + bg + '" stroke="' + st + '" stroke-width="2.2"/>' +
      '<rect x="6" y="6" width="14" height="108" rx="6" fill="' + st + '"/>' +
      '<circle cx="48" cy="60" r="18" fill="' + st + '"/>' +
      '<text x="48" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">' + badge + '</text>' +
      T(210, 40, vi1, en1, { size: 16, weight: 800, fill: st }) +
      T(210, 82, vi2, en2, { size: 15, weight: 700, fill: INK }) +
      '</svg>';
  }

  var kpSym = kpStrip('1', '#f5f3ff', PURPLE, "Ảnh ảo mắt E' đối xứng", "Symmetric virtual eye E'", 'Hai mép gương tạo nón thấy', 'Edges bound the view cone');
  var kpHigh = kpStrip('2', '#fef2f2', RED, 'Cabin cao chắn tầm nhìn', 'High cab blocks low view', 'Quanh xe có nhiều vùng khuất', 'Multiple hidden zones exist');
  var kpMutual = kpStrip('3', '#eff6ff', BLUE, "Định luật phản xạ i = i'", "Reflection law i = i'", 'Xét đường đi tia hai chiều', 'Check two-way ray paths');
  var kpSafe = kpStrip('4', '#f0fdf4', GREEN, 'Quan sát tín hiệu xe tải', 'Watch truck turn signals', 'Chọn vị trí dừng chủ động', 'Pick a proactive wait spot');

  KL.registerLesson({
    id: 'p7-truck-blindspot',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Vì sao đứng sát xe tải dù thấy rõ cabin, tài xế vẫn có thể không hề nhìn thấy con qua gương?',
      en: 'Why can you stand close to a truck and see its cab clearly, yet remain completely invisible to the driver?'
    },

    terms: [
      { vi: 'vùng mù (điểm mù)', en: 'blind spot', note: { vi: 'khoảng không gian quanh xe mà tài xế không thể thấy trực tiếp lẫn qua các gương chiếu hậu', en: 'space around a vehicle that the driver cannot see directly or through mirrors' } },
      { vi: 'nón thị trường của gương', en: 'mirror field of view', note: { vi: 'vùng không gian được giới hạn bởi hai tia kẻ từ ảnh ảo mắt E\' đi qua hai mép gương phẳng', en: 'visible wedge bounded by rays from virtual eye image E\' through the mirror edges' } },
      { vi: 'tính thuận nghịch của ánh sáng', en: 'reversibility of light', note: { vi: 'nếu tia sáng đi được từ vật tới mắt qua gương thì tia sáng từ mắt cũng đi ngược theo đúng đường đó', en: 'if light travels from an object to an eye via a mirror, light can travel back along the exact same path' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Điểm mù của xe ô tô, xe tải và cách đi đường an toàn', en: 'Car and truck blind spots and staying safe' }, url: 'https://www.youtube.com/watch?v=YN-MJtPw3eQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Điểm mù xe tải là gì và nguy hiểm thế nào? (VTV2)', en: 'What is a truck blind spot and why is it dangerous? (VTV2)' }, url: 'https://www.youtube.com/watch?v=B7udmniTJUA' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Điểm mù: vùng nguy hiểm khi tham gia giao thông', en: 'Blind spots: the danger zone in traffic' }, url: 'https://www.youtube.com/watch?v=z7xMBs9NX1k' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách dựng vùng nhìn của gương phẳng (tiếng Anh)', en: 'Field of view of a plane mirror ray diagram' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('field of view plane mirror ray diagram reflection physics') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao xe tải có điểm mù lớn quanh cabin (tiếng Anh)', en: 'Truck blind spots cyclist safety explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('truck blind spots cyclist safety explained') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Con đang đi xe đạp dừng chờ đèn đỏ gần một chiếc xe tải lớn đang bật đèn xi-nhan rẽ phải (số liệu giả sử). Có ba vị trí dừng A, B, C như hình trên.',
          en: 'You are cycling and stop at a red light near a large truck signaling a right turn (assumed). Three waiting spots A, B, and C are marked above.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Xe tải bật xi-nhan rẽ phải với ba vị trí chờ A ngay trước đầu xe, B sát hông phải, và C lùi xa phía sau bên phải.', en: 'Truck signaling right turn with spots A right in front, B tight beside right side, and C back and wide right.' }
        },
        prompt: { vi: 'Trong ba vị trí A, B, C, đứng chờ ở đâu là an toàn nhất khi xe tải chuẩn bị rẽ phải?', en: 'Among spots A, B, and C, which waiting position is safest as the truck prepares to turn right?' },
        options: [
          { text: { vi: 'Vị trí A ngay trước đầu xe để tài xế nhìn thẳng xuống', en: 'Spot A right ahead of the cab in direct front view' } },
          { text: { vi: 'Vị trí B sát cửa phụ bên phải cạnh thân xe tải lớn', en: 'Spot B tight beside the right cab door of the truck' } },
          { text: { vi: 'Vị trí C lùi xa phía sau bên phải thùng xe tải lớn', en: 'Spot C further back on the right side of the truck' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Vị trí C!** Kéo xe đạp trong bản đồ dưới đây để tự kiểm vì sao A và B không an toàn.',
          en: '**Spot C!** Drag the bike on the map below to check for yourself why A and B are unsafe.'
        }
      },

      explore: {
        intro: {
          vi: 'Chạm trực tiếp vào các điểm A, B, C, D trên bản đồ quanh xe tải để tìm điểm lọt vào nón tia phản xạ của gương phải, rồi kiểm tra các vùng khuất còn lại.',
          en: 'Click markers A, B, C, and D directly on the map around the truck to find which spot enters the right mirror cone, then inspect the blind zones.'
        },
        widget: 'p7-truck-blindspot/mirror-fov-lab',
        tasks: [
          { id: 'find-visible', auto: true, text: { vi: 'Chạm đúng điểm nằm trong vùng nhìn thấy của gương phải để mở nón tia phản xạ xanh.', en: 'Click the marker inside the right mirror’s field of view to reveal the green reflected cone.' } },
          { id: 'inspect-zones', auto: true, text: { vi: 'Kiểm tra ít nhất 3 điểm khác nhau quanh xe tải để so sánh vùng nhìn thấy với vùng mù.', en: 'Inspect at least 3 different spots around the truck to compare visible zones and blind spots.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Kết hợp định luật phản xạ ánh sáng (KHTN 7) với phép đối xứng và góc (Toán 7), ta vẽ được chính xác vùng mà gương chiếu hậu của xe tải quét tới.',
            en: 'Combining the law of reflection (Science 7) with line symmetry and angles (Math 7) lets us draw the exact wedge a truck’s side mirror covers.'
          } },
          { type: 'chain', title: { vi: 'Cách dựng vùng nhìn của gương và vùng khuất cabin cao', en: 'Constructing mirror view and high-cab blind zones' }, items: [
            { svg: picMirrorCone, alt: { vi: 'Lấy điểm E phẩy đối xứng mắt E qua mặt gương phẳng, kẻ hai tia qua hai mép gương tạo thành nón thị trường xanh.', en: 'Reflect eye E to virtual E prime across the flat mirror; rays through both edges bound the green view cone.' },
              text: { vi: 'Lấy ảnh ảo **E\' đối xứng mắt E** qua mặt gương, kẻ tia qua hai mép gương ra vùng nhìn thấy.', en: 'Reflect eye **E to virtual E\'** across the mirror; rays through both edges bound the visible cone.' } },
            { svg: picHighCab, alt: { vi: 'Tài xế ngồi cao trong cabin xe tải nên phần đầu xe chắn tầm nhìn trực tiếp tạo vùng mù ngay trước cản.', en: 'The truck driver sits high in the cab so the front hood blocks direct sightlines right ahead of the bumper.' },
              text: { vi: 'Tài xế ngồi cao nên **đầu xe và thân xe chắn tia sáng**, tạo vùng mù ngay sát trước và bên hông.', en: 'Sitting high means **the hood and body block sightlines**, leaving blind zones right in front and beside.' } }
          ] },
          { type: 'check', question: { id: 'p7tb-c1', type: 'mcq',
            prompt: { vi: 'Để vẽ nhanh vùng không gian mà tài xế nhìn thấy qua một gương chiếu hậu phẳng, ta dùng bước hình học nào?', en: 'To sketch the region a driver sees through a flat side mirror, which geometric construction works?' },
            options: [
              { text: { vi: 'Lấy ảnh ảo mắt E\' đối xứng qua gương rồi kẻ hai tia qua hai mép gương', en: 'Reflect eye E to E\' across the mirror and draw rays through both edges' }, correct: true, feedback: { vi: 'Chuẩn! Do góc tới bằng góc phản xạ, mọi tia phản xạ tới mắt E đều có đường kéo dài đi qua ảnh ảo E\'.', en: 'Spot on! Because i = i\', every reflected ray reaching eye E extends back through virtual image E\'.' } },
              { text: { vi: 'Từ mặt gương phẳng vẽ nửa hình tròn 180° hướng ra phía sau thành xe tải', en: 'Draw a full 180° semicircle behind the truck starting from the mirror' }, feedback: { vi: 'Gương phẳng chỉ phản xạ ánh sáng trong một góc mở hữu hạn giới hạn bởi hai mép gương, không quét hết 180°.', en: 'A flat mirror covers only a finite angular wedge bounded by its edges, not a full 180°.' } },
              { text: { vi: 'Kẻ hai đường thẳng song song với thành thùng xe đi từ hai mép của gương', en: 'Draw two lines parallel to the truck wall extending from the mirror edges' }, feedback: { vi: 'Các tia sáng loe ra thành hình nón xuất phát từ ảnh ảo E\', không song song với thành xe.', en: 'Boundary rays diverge in a wedge from virtual eye E\', rather than staying parallel to the truck.' } },
              { text: { vi: 'Kẻ một tia duy nhất từ mắt E tới chính giữa mặt gương rồi đo góc phản xạ', en: 'Draw only one ray from eye E to the mirror center and measure its angle' }, feedback: { vi: 'Một tia chỉ cho biết một hướng nhìn; cần hai tia biên qua hai mép gương mới ra bề rộng vùng thấy.', en: 'A single ray shows one line only; you need both boundary rays through the edges for the view width.' } }
            ],
            explain: { vi: 'Ảnh ảo E\' đối xứng mắt tài xế E qua đường thẳng chứa mặt gương phẳng; hai tia từ E\' đi qua hai mép gương giới hạn chính xác nón thị trường của gương.', en: 'Virtual image E\' is symmetric to eye E across the mirror line; rays from E\' through both edges bound the mirror’s exact field of view.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Quy định (EU) 2019/2144:** Yêu cầu lắp hệ thống cảnh báo điểm mù cho xe tải, xe buýt kiểu mới.',
            en: '**Regulation (EU) 2019/2144:** Requires blind-spot warning systems on new truck and bus types.'
          } },
          { type: 'check', question: { id: 'p7tb-c2', type: 'mcq',
            prompt: { vi: 'Vì sao ngay phía trước cản xe tải lớn (cách khoảng 1 m) vẫn có một vùng mù nguy hiểm dù kính chắn gió xe tải rất rộng?', en: 'Why is there still a dangerous blind zone right in front of a large truck’s bumper (about 1 m away) despite its wide windshield?' },
            options: [
              { text: { vi: 'Vì đứng sát cabin là an toàn nên tài xế chỉ cần nhìn xa chứ không nhìn gần', en: 'Because standing close to the cab is safe so drivers only look far ahead' }, feedback: { vi: 'Ngược lại, sát cản trước rất nguy hiểm vì tài xế ngồi cao không thể nhìn thấy người đứng thấp ở đó.', en: 'The opposite: right ahead of the bumper is very dangerous because the tall cab blocks the driver’s view.' } },
              { text: { vi: 'Vì ghế tài xế ngồi rất cao nên phần đầu xe chắn tia sáng từ vùng sát cản', en: 'Because the high cab seat makes the front body block rays near the bumper' }, correct: true, feedback: { vi: 'Đúng! Ánh sáng truyền thẳng: từ chỗ thấp sát đầu xe, tia sáng đi lên mắt tài xế bị chính phần đầu cabin chắn lại.', en: 'Right! Light travels straight, so rays from a low spot right ahead of the bumper are blocked by the tall front cab.' } },
              { text: { vi: 'Vì người đứng trước đầu xe thấy rõ kính chắn gió nên tài xế cũng thấy họ', en: 'Because seeing the windshield from the front means the driver sees you too' }, feedback: { vi: 'Thấy kính chắn gió không đồng nghĩa thấy mắt tài xế; mép dưới cabin chắn tia sáng từ mặt đường sát đầu xe.', en: 'Seeing the windshield does not mean seeing the driver’s eyes; the lower cab blocks rays from close to the ground.' } },
              { text: { vi: 'Vì kính chắn gió xe tải chỉ cho nhìn thẳng ngang chứ không nhìn chéo xuống', en: 'Because truck windshields only allow horizontal sightlines, never downward' }, feedback: { vi: 'Tài xế vẫn nhìn chếch xuống mặt đường phía xa được, chỉ là góc nhìn chúc quá dốc sát cản bị đầu xe chắn.', en: 'Drivers can look downward at the road ahead, yet steep angles right in front of the bumper are blocked.' } }
            ],
            explain: { vi: 'Do vị trí ngồi cao trên cabin xe tải (như Đoạn mở đầu (22) Quy định (EU) 2019/2144 nêu rõ), phần đầu cabin chắn đường truyền thẳng của ánh sáng từ sát mặt đường phía trước.', en: 'Because truck drivers sit high above the road (noted in Recital (22) of Regulation (EU) 2019/2144), the cab front blocks straight sightlines directly below the windshield.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 khung dọc: quang học gương phẳng, hình học đối xứng ảnh ảo E phẩy, các vùng khuất tầm nhìn và kĩ năng quan sát.', en: 'Four-panel vertical map: mirror optics, virtual eye symmetry, hidden zones, and road awareness.' },
          caption: { vi: 'Hiểu quang học gương phẳng và hình học đối xứng để luôn chọn vị trí chờ an toàn quanh xe lớn.', en: 'Using flat-mirror optics and symmetry geometry to pick safe waiting spots around large vehicles.' }
        },
        keyPoints: [
          { svg: kpSym, alt: { vi: 'Ảnh ảo mắt tài xế E phẩy đối xứng qua mặt gương giới hạn nón thị trường.', en: 'Virtual eye E prime reflected across the mirror bounds the field of view.' },
            text: { vi: "Dựng vùng gương bằng ảnh ảo E' và hai mép gương.", en: "Draw mirror view from E' through both edges." } },
          { svg: kpHigh, alt: { vi: 'Cabin cao và thân xe dài tạo nhiều vùng khuất quanh xe tải.', en: 'High cab and long trailer create multiple hidden zones.' },
            text: { vi: 'Quanh xe tải có nhiều vùng khuất gần cabin và thân xe.', en: 'Trucks have hidden zones near the cab and body.' } },
          { svg: kpMutual, alt: { vi: 'Định luật phản xạ quyết định đường đi tia sáng hai chiều qua gương.', en: 'Reflection law governs two-way light paths via mirrors.' },
            text: { vi: 'Định luật phản xạ quyết định tầm nhìn hai chiều.', en: 'Reflection law governs two-way mirror visibility.' } },
          { svg: kpSafe, alt: { vi: 'Quan sát tín hiệu xe tải và chọn vị trí chờ chủ động.', en: 'Watch truck turn signals and choose a proactive waiting spot.' },
            text: { vi: 'Chú ý tín hiệu rẽ và chủ động tránh vùng khuất.', en: 'Watch turn signals and stay clear of blind zones.' } }
        ],
        links: [
          { lesson: 'p7-reflection', note: { vi: 'Ôn lại định luật phản xạ ánh sáng và ảnh ảo đối xứng qua gương phẳng (KHTN 7).', en: 'Reviews the law of reflection and virtual mirror images (Science 7).' } },
          { lesson: 'm7-angles', note: { vi: 'Ôn lại cách đo và tính hiệu góc tạo bởi hai tia chung gốc (Toán 7).', en: 'Reviews measuring and subtracting angles between rays (Math 7).' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7tb-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Sơ đồ nối hai cột: định luật phản xạ ánh sáng KHTN 7 nối hai chiều với đối xứng gương và nón vùng thấy Toán 7.', en: 'Two-column bridge linking Science 7 reflection law to Math 7 mirror symmetry and view cone.' }
            },
            prompt: { vi: 'Nối KHTN 7 và Toán 7: vì sao quy tắc "nếu con nhìn thấy mặt tài xế trong gương chiếu hậu thì tài xế cũng có thể thấy con" lại đúng về mặt quang học?', en: 'Linking Science 7 and Math 7: optically, why does "if you can see the driver’s face in the mirror, the driver can see you too" hold true?' },
            options: [
              { text: { vi: 'Vì đường đi của tia sáng qua gương phẳng có tính thuận nghịch hai chiều', en: 'Because the light path through a flat mirror is reversible both ways' }, correct: true, feedback: { vi: 'Chuẩn! Do góc tới bằng góc phản xạ, tia từ mặt tài xế tới mắt con đi được thì tia từ con ngược lại mắt tài xế cũng đi đúng đường đó.', en: 'Spot on! Since i = i\', if light travels from the driver’s face to your eye via the mirror, light from you travels back along the exact same path.' } },
              { text: { vi: 'Vì hễ con nhìn thấy chiếc xe tải là tài xế cũng chắc chắn nhìn thấy con', en: 'Because whenever you see the truck body, the driver also sees you' }, feedback: { vi: 'Thấy thân xe không đồng nghĩa thấy mắt tài xế; phải thấy mặt tài xế trong gương mới có đường tia nối hai mắt.', en: 'Seeing the truck body does not guarantee eye contact; you need to see the driver’s face in the mirror.' } },
              { text: { vi: 'Vì gương chiếu hậu phẳng luôn mở rộng góc nhìn bao trọn cả 360° quanh xe', en: 'Because a flat side mirror always widens the view to cover 360° around' }, feedback: { vi: 'Gương phẳng chỉ quét một góc mở hữu hạn; quy tắc đúng nhờ tính thuận nghịch của tia sáng.', en: 'A flat mirror only covers a finite wedge; the rule holds because light paths are reversible.' } },
              { text: { vi: 'Vì con thấy gương thì tài xế cũng thấy con qua gương đó', en: 'Because if you can see the mirror, the driver sees you in it' }, feedback: { vi: 'Thấy cái gương chưa đủ; phải thấy mắt tài xế trong gương.', en: 'Seeing the mirror is not enough; you must see the driver’s eyes in it.' } }
            ],
            explain: { vi: 'Nhờ định luật phản xạ (i = i\'), đường truyền tia sáng giữa hai điểm qua gương phẳng có tính thuận nghịch: con thấy mặt tài xế trong gương nghĩa là con đang nằm trong nón thị trường của gương đó.', en: 'By the law of reflection (i = i\'), light paths via a flat mirror are reversible: seeing the driver’s face in the mirror proves you are inside the mirror’s view cone.' } },

          { id: 'p7tb-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nhìn từ trên xuống, hai tia từ ảnh E\' đi qua hai mép gương rộng 20 cm, E\' cách gương 40 cm. Vùng nhìn rộng đều theo khoảng cách tới E\'. Ở chỗ cách E\' 440 cm, vùng nhìn rộng bao nhiêu cm?', en: 'Top view: two rays from image E\' pass the edges of a 20 cm mirror, with E\' 40 cm from the mirror. The view widens evenly with distance from E\'. How wide is the view 440 cm from E\'?' },
            answer: 220, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 200, feedback: { vi: 'Con đo 400 cm từ gương; phải đo từ E\': 20 : 40 = x : 440.', en: 'You measured 400 cm from the mirror; measure from E\': 20 : 40 = x : 440.' } },
              { value: 20, feedback: { vi: 'Vùng nhìn không giữ bằng bề rộng gương; nó loe ra theo hai tia.', en: 'The view does not stay as wide as the mirror; it fans out along the two rays.' } }
            ],
            wrongFeedback: { vi: 'Lập tỉ lệ: 20 : 40 = x : 440.', en: 'Set up the ratio: 20 : 40 = x : 440.' },
            explain: { vi: 'Hai tia loe ra từ E\' nên bề rộng tỉ lệ với khoảng cách tới E\': x = 20 × 440 : 40 = 220 cm. Ngoài hai tia là vùng mù.', en: 'Both rays fan out from E\', so width is proportional to distance from E\': x = 20 × 440 ÷ 40 = 220 cm. Outside the rays is blind.' } },

          { id: 'p7tb-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng nhìn thấy một xe tải lắp tới 4 gương chiếu hậu hai bên nên nói: "Xe to có nhiều gương thế kia thì chẳng còn vùng mù nào đâu." Hùng nhầm ở đâu?', en: 'Seeing 4 side mirrors on a big truck, Hung says: "With so many mirrors, a big truck has no blind spots left." Where is Hung wrong?' },
            options: [
              { text: { vi: 'Mỗi gương chỉ quét một góc hữu hạn nên quanh xe vẫn còn các khe vùng mù', en: 'Each mirror covers a finite angle, so blind gaps remain around the truck' }, correct: true, feedback: { vi: 'Chính xác! Nhiều gương giúp giảm bớt nhưng không xóa hết vùng mù ngay sát đầu xe, sát hông dưới cửa và ngay sau thùng xe.', en: 'Exact! Extra mirrors help shrink blind spots, yet gaps remain right ahead of the bumper, low beside the doors, and right behind the trailer.' } },
              { text: { vi: 'Xe tải nhiều gương chỉ còn vùng mù phía sau đuôi chứ không còn ở bên hông', en: 'Multi-mirror trucks only have a rear blind spot and none on the sides' }, feedback: { vi: 'Ngay sát cửa phụ dưới thấp và sát đầu xe vẫn tồn tại vùng mù dù có nhiều gương hông.', en: 'Blind gaps still remain low beside the cab doors and right ahead of the bumper.' } },
              { text: { vi: 'Chỉ khi xe tải chạy nhanh mới xuất hiện vùng mù, còn dừng đèn đỏ thì hết', en: 'Blind spots only appear at highway speed and vanish when stopped' }, feedback: { vi: 'Vùng mù do hình học cabin và gương tạo ra nên vẫn tồn tại ngay cả khi xe đang dừng chờ đèn đỏ.', en: 'Blind spots come from cab and mirror geometry, so they still exist while stopped at a light.' } },
              { text: { vi: 'Gương to thì ngay sát đầu xe cũng nhìn thấy được', en: 'With big mirrors, the area right ahead of the cab is visible' }, feedback: { vi: 'Cabin cao che phần sát đầu xe; gương hông không nhìn tới đó.', en: 'The tall cab hides the area right ahead; side mirrors do not reach it.' } }
            ],
            explain: { vi: 'Nhiều gương giúp thu hẹp vùng mù nhưng mỗi gương chỉ quét một góc giới hạn; các khe khuất ngay sát đầu xe, hông dưới và sau đuôi thùng vẫn tồn tại.', en: 'Multiple mirrors shrink blind spots but each covers a bounded wedge; blind gaps remain at the close front, low sides, and directly behind the trailer.' } },

          { id: 'p7tb-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Mai dừng xe đạp ngay sát bánh trước bên phải của xe tải và nói: "Em nhìn thấy rất rõ cửa cabin màu trắng nên chắc chắn bác tài cũng nhìn thấy em." Mai sai ở điểm nào?', en: 'Mai stops her bike right beside a truck’s front right wheel and says: "I can clearly see the white cab door, so the driver definitely sees me." Where is Mai mistaken?' },
            options: [
              { text: { vi: 'Thấy thân xe không đồng nghĩa tia sáng từ Mai tới được mắt bác tài xế', en: 'Seeing the cab body does not mean rays from Mai reach the driver’s eyes' }, correct: true, feedback: { vi: 'Chuẩn! Cửa cabin không có mắt; phải nhìn thấy trực tiếp MẮT/MẶT tài xế hoặc thấy mặt tài xế trong gương mới biết mình lọt tầm nhìn.', en: 'Spot on! The door has no eyes; you must see the driver’s face directly or inside their mirror to know light connects you to their eyes.' } },
              { text: { vi: 'Đứng sát bánh trước bên phải thì an toàn vì bác tài nhìn thẳng qua cửa kính', en: 'Waiting beside the front right wheel is safe via the side cab window' }, feedback: { vi: 'Ghế tài xế ở bên trái và rất cao nên phần cửa phụ chắn tầm nhìn trực tiếp xuống sát bánh trước bên phải.', en: 'The driver sits high on the left, so the right door blocks direct sightlines right beside the front right tire.' } },
              { text: { vi: 'Chỉ cần Mai nhìn thấy chiếc gương chiếu hậu là bác tài chắc chắn thấy Mai', en: 'Simply seeing the outside of the side mirror proves the driver sees Mai' }, feedback: { vi: 'Phải nhìn thấy MẶT tài xế trong gương (không chỉ thấy vỏ gương) mới chứng tỏ có tia phản xạ nối hai mắt.', en: 'You must see the driver’s FACE inside the mirror—not just the mirror housing—to prove a light path exists.' } },
              { text: { vi: 'Đứng gần xe tải hơn 1 m thì càng dễ thấy vì ánh sáng đi quãng đường ngắn hơn', en: 'Standing within 1 m makes you easier to spot because light travels less far' }, feedback: { vi: 'Khoảng cách ngắn nhưng bị thân cabin cao chắn đường truyền thẳng của ánh sáng nên vẫn nằm trong vùng mù.', en: 'Short distance does not help when the tall cab body blocks the straight light path to the driver’s eyes.' } }
            ],
            explain: { vi: 'Nhìn thấy thân xe chỉ chứng tỏ có tia sáng từ vỏ xe tới mắt con, không chứng tỏ có tia sáng nối từ con tới mắt tài xế.', en: 'Seeing the truck’s body only means light reaches your eyes from the door—not that light from you reaches the driver’s eyes.' } },

          { id: 'p7tb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Theo Quy định (EU) 2019/2144, xe tải và xe buýt kiểu mới phải lắp hệ thống cảnh báo điểm mù. Dù vậy, vì sao người đi xe đạp vẫn KHÔNG nên đứng chờ sát hông xe tải?', en: 'Under Regulation (EU) 2019/2144, new truck and bus types must have blind-spot warning systems. Even so, why should cyclists still NEVER wait tightly beside a truck?' },
            options: [
              { text: { vi: 'Không phải xe nào cũng có cảm biến và thiết bị không thay khoảng cách an toàn', en: 'Not every truck has sensors, and alerts never replace keeping safe distance' }, correct: true, feedback: { vi: 'Đúng! Trên đường còn nhiều xe đời cũ không có cảm biến, hơn nữa cảnh báo điện tử vẫn cần thời gian phản ứng của tài xế.', en: 'Right! Many older trucks lack sensors, and electronic alerts still require driver reaction time—keeping clear distance stays essential.' } },
              { text: { vi: 'Vì hệ thống cảnh báo điểm mù đã xoá hoàn toàn vùng mù ở mọi xe tải đang chạy', en: 'Because blind-spot warning systems eliminate blind spots on all road trucks' }, feedback: { vi: 'Cảm biến chỉ hỗ trợ cảnh báo trên các xe được trang bị, không xoá vùng mù trên mọi xe đang lưu thông.', en: 'Sensors assist equipped vehicles only and do not eliminate blind zones on every truck on the road.' } },
              { text: { vi: 'Vì cảm biến điểm mù chỉ cảnh báo ô tô lớn mà bỏ qua hoàn toàn người đi xe đạp', en: 'Because blind-spot sensors only detect large cars and ignore all bicycles' }, feedback: { vi: 'Hệ thống cảnh báo điểm mù được thiết kế để phát hiện cả người đi xe đạp, nhưng vẫn không thay việc tránh đứng sát xe.', en: 'Blind-spot systems are designed to detect cyclists too, yet they never replace staying clear of turning trucks.' } },
              { text: { vi: 'Vì khi có cảm biến điểm mù thì tài xế không cần dùng gương chiếu hậu nữa', en: 'Because once sensors are fitted, truck drivers stop using side mirrors' }, feedback: { vi: 'Cảm biến chỉ là lớp hỗ trợ bổ sung cùng gương chiếu hậu, không thay thế việc quan sát hay giữ khoảng cách an toàn.', en: 'Sensors supplement mirrors rather than replacing observation or safe road spacing.' } }
            ],
            explain: { vi: 'Hệ thống cảnh báo điểm mù giúp hỗ trợ tài xế nhưng không đảm bảo an toàn tuyệt đối và chưa có trên mọi xe đang lưu thông; chủ động tránh vùng mù vẫn là nguyên tắc số một.', en: 'Blind-spot warning systems assist drivers but are not on every truck and never guarantee absolute safety; staying out of blind zones remains essential.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Đọc số đo hai góc biên (18° và 53°, số liệu giả sử) trên sơ đồ gương phải để tính góc quét và chọn cách đi xe đạp an toàn khi gặp xe tải.',
          en: 'Read the two boundary angles (18° and 53°, assumed) on the right-mirror diagram to compute the view angle and pick safe cycling decisions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Sơ đồ gương phải xe tải giả sử: tia biên trong hợp với thành xe góc 18 độ, tia biên ngoài hợp với thành xe góc 53 độ.', en: 'Assumed right-mirror sketch: inner boundary ray at 18 degrees to truck wall, outer boundary ray at 53 degrees.' }
        },
        questions: [
          { id: 'p7tb-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trên sơ đồ gương phải (giả sử), hai tia biên của vùng nhìn thấy cùng nằm về một phía so với đường thẳng dọc thành xe tải và tạo với đường này các góc 18° và 53°. Hỏi góc quét (góc mở) của gương chiếu hậu này bằng bao nhiêu độ?', en: 'In the assumed right-mirror diagram, both boundary rays of the visible wedge lie on the same side of the truck wall line at angles of 18° and 53°. What is the angular width of this mirror’s field of view in degrees?' },
            answer: 35, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 71, feedback: { vi: '71° là cộng 18° + 53°; vì hai tia nằm cùng một phía thành xe nên góc mở là hiệu 53° − 18° = 35°.', en: '71° adds 18° + 53°; since both rays lie on the same side of the wall, subtract 53° − 18° = 35°.' } },
              { value: 18, feedback: { vi: '18° là góc của dải vùng mù kẹp sát thành xe, chưa phải góc quét nằm giữa hai tia biên.', en: '18° is the narrow blind strip hugging the truck wall, not the view wedge between the two rays.' } }
            ],
            wrongFeedback: { vi: 'Lấy góc tia ngoài trừ góc tia trong: 53° − 18°.', en: 'Subtract the inner angle from the outer angle: 53° − 18°.' },
            explain: { vi: 'Vì hai tia biên nằm cùng phía đường thẳng thành xe nên góc mở vùng thấy là 53° − 18° = 35°; còn dải 18° sát thành xe chính là vùng mù hông.', en: 'Since both boundary rays lie on the same side of the wall line, the mirror’s field of view is 53° − 18° = 35°, leaving an 18° blind wedge beside the wall.' } },

          { id: 'p7tb-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con đang đạp xe trên đường có xe tải lớn chạy chậm phía trước và bật xi-nhan chuẩn bị rẽ phải vào ngõ. Cách xử lí nào an toàn nhất?', en: 'You are cycling behind a slow large truck that turns on its right blinker to enter a side street. What is the safest action?' },
            options: [
              { text: { vi: 'Đạp nhanh vượt lên khoảng trống sát bên phải trước khi xe tải kịp rẽ vào ngõ', en: 'Pedal faster into the narrow right-side gap before the truck finishes turning' }, feedback: { vi: 'Rất nguy hiểm! Khi rẽ phải, đuôi xe tải ép sát vào lề phải và vùng sát hông là vùng mù.', en: 'Very dangerous! When turning right, rear wheels cut inward across the right-side blind spot.' } },
              { text: { vi: 'Giảm tốc, dừng lùi hẳn phía sau đuôi xe đợi xe tải rẽ xong hoàn toàn mới đi', en: 'Slow down and wait well behind the rear until the truck completes its turn' }, correct: true, feedback: { vi: 'Chuẩn! Lùi sau đuôi xe giữ con tránh hoàn toàn vùng mù hông phải lẫn vòng cua ép lề của bánh sau.', en: 'Spot on! Waiting well behind keeps you clear of both the right blind spot and the inward rear-wheel sweep.' } },
              { text: { vi: 'Đứng sát cửa cabin bên phải vì xe tải nhiều gương nên tài xế sẽ nhìn thấy', en: 'Stop beside the right cab door since multi-mirror trucks will see you clearly' }, feedback: { vi: 'Sát cửa phụ bên phải vẫn có vùng mù và nằm đúng đường quét của bánh sau khi xe tải rẽ phải.', en: 'The right cab door still has blind gaps and lies right inside the rear-wheel turn path.' } },
              { text: { vi: 'Vượt cắt ngang sát trước mũi xe tải vì mình thấy rõ kính lái nên tài xế thấy', en: 'Cut tightly across the front bumper since seeing the windshield means you are seen' }, feedback: { vi: 'Cắt sát đầu xe rơi thẳng vào vùng mù phía trước cabin cao, cực kì nguy hiểm.', en: 'Cutting tightly across the nose puts you straight into the high-cab front blind spot.' } }
            ],
            explain: { vi: 'Khi xe tải rẽ phải, vùng sát hông phải vừa là vùng mù vừa bị bánh sau quét vào (vòng cua hẹp hơn đầu xe); giảm tốc chờ hẳn phía sau là an toàn nhất.', en: 'During a right turn, the right side is both a blind spot and swept by the rear wheels; slowing down to wait well behind is safest.' } },

          { id: 'p7tb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một bạn nhỏ làm rơi chai nước cách cản trước của chiếc xe tải đang nổ máy dừng đèn đỏ khoảng 1 m. Bạn ấy nên làm gì?', en: 'A young student drops a water bottle about 1 m in front of a running truck stopped at a red light. What should the student do?' },
            options: [
              { text: { vi: 'Chạy vội cúi xuống nhặt ngay sát đầu xe trước khi đèn chuyển sang màu xanh', en: 'Dash and crouch tightly ahead of the bumper before the light turns green' }, feedback: { vi: 'Cực kì nguy hiểm! Ở cách đầu xe 1 m, bạn rơi trọn vào vùng mù trước cabin cao; đèn xanh bật là xe có thể lăn bánh ngay.', en: 'Extremely dangerous! At 1 m ahead, the student is invisible in the front blind spot if the light turns green.' } },
              { text: { vi: 'Đứng yên trên vỉa hè, tuyệt đối không bước sát đầu xe tải đang nổ máy chờ', en: 'Stay on the sidewalk and never step tightly ahead of the idling truck' }, correct: true, feedback: { vi: 'Đúng! Một chai nước không bao giờ đáng đổi bằng rủi ro bước vào vùng mù trước đầu xe tải đang nổ máy; hãy đợi xe đi qua hẳn rồi mới nhặt.', en: 'Right! A bottle is never worth stepping into a running truck’s front blind zone; wait until the truck has passed completely.' } },
              { text: { vi: 'Bước sát trước cản vì thấy rõ cabin nên nghĩ tài xế đang nhìn thẳng xuống', en: 'Step near the bumper assuming seeing the cab means the driver sees below' }, feedback: { vi: 'Thấy cabin không đồng nghĩa tài xế thấy người đứng thấp sát cản trước; đó chính là vùng mù phía trước.', en: 'Seeing the cab does not mean the driver sees someone low near the bumper; that is the front blind zone.' } },
              { text: { vi: 'Đi vòng sát hông phải của xe tải để thò tay nhặt chai nước từ phía bánh trước', en: 'Walk tightly along the right side to reach the bottle near the front tire' }, feedback: { vi: 'Sát hông phải và sát bánh trước đều nằm trong vùng mù nguy hiểm của xe tải.', en: 'Both the tight right flank and front wheel area lie inside dangerous blind zones.' } }
            ],
            explain: { vi: 'Vùng sát trước đầu xe tải đang nổ máy là vùng mù rất nguy hiểm vì tài xế ngồi cao không nhìn xuống tới; tuyệt đối đứng chờ trên vỉa hè cho tới khi xe đi qua hẳn.', en: 'The space tightly ahead of a running truck is a severe front blind zone due to the high cab; stay safely on the sidewalk until the truck leaves.' } }
        ],
        mission: {
          vi: 'Ở nhà, con hãy đặt một chiếc gương cầm tay phẳng dựng đứng trên bàn, đánh dấu vị trí mắt mình (E), đặt một món đồ chơi nhỏ ở ngoài vùng thấy của gương rồi dịch dần món đồ cho tới khi thấy nó trong gương — kiểm tra xem góc nhìn tạo thành hình nón thế nào nhé!',
          en: 'At home, stand a small flat mirror upright on a desk, keep your eye fixed, and slide a toy from outside the mirror’s view until it appears—notice the wedge-shaped field of view!'
        }
      },

      review: {
        cards: [
          { id: 'p7tb-r1', front: { vi: 'Làm thế nào dùng phép đối xứng để dựng vùng nhìn thấy của một gương chiếu hậu phẳng?', en: 'How do you use symmetry to construct a flat mirror’s field of view?' },
            back: { vi: 'Lấy điểm E\' đối xứng mắt tài xế E qua đường thẳng mặt gương, rồi kẻ hai tia từ E\' đi qua hai mép gương.', en: 'Reflect driver eye E to virtual point E\' across the mirror line, then draw boundary rays from E\' through both edges.' } },
          { id: 'p7tb-r2', front: { vi: 'Vì sao ngay phía trước đầu xe tải lớn vẫn có vùng mù dù kính chắn gió rất rộng?', en: 'Why does a large truck still have a front blind zone despite its wide windshield?' },
            back: { vi: 'Vì tài xế ngồi rất cao trong cabin, phần đầu xe chắn mất đường truyền thẳng của ánh sáng từ khu vực thấp sát cản trước.', en: 'Because the driver sits high in the cab, so the front hood blocks straight sightlines from low spots near the bumper.' } },
          { id: 'p7tb-r3', front: { vi: 'Vì sao quy tắc "thấy mặt tài xế trong gương" đáng tin hơn "thấy thân xe tải"?', en: 'Why is "seeing the driver’s face in the mirror" reliable while "seeing the truck body" is not?' },
            back: { vi: 'Nhờ tính thuận nghịch của ánh sáng phản xạ, thấy mặt tài xế qua gương chứng tỏ có đường tia sáng nối trực tiếp hai mắt; còn thấy vỏ xe thì không.', en: 'By reversibility of reflected light, seeing the driver’s face in the mirror proves a light path connects your eyes; seeing only the cab body does not.' } },
          { id: 'p7tb-r4', front: { vi: 'Khi đi xe đạp gặp xe tải lớn chuẩn bị rẽ phải, vị trí chờ nào là an toàn nhất?', en: 'When cycling near a large truck preparing to turn right, where is it safest to wait?' },
            back: { vi: 'Giảm tốc, lùi hẳn phía sau đuôi xe và cách xa hông phải; tuyệt đối không vượt sát bên phải hoặc đứng sát đầu xe.', en: 'Slow down and wait well behind the rear and clear of the right flank; never squeeze up the right side or stand near the bumper.' } },
          { id: 'p7tb-r5', front: { vi: 'Xe tải có nhiều gương hoặc cảm biến điểm mù (theo Quy định EU 2019/2144) có xóa hết mọi rủi ro vùng mù không?', en: 'Do extra mirrors or blind-spot warning systems (under EU 2019/2144) eliminate all blind-spot risk?' },
            back: { vi: 'Không: mỗi gương có góc quét hữu hạn và không phải xe nào cũng có cảm biến, nên người đi xe đạp vẫn luôn phải chủ động tránh vùng mù.', en: 'No: each mirror has a finite wedge and not every truck has sensors, so cyclists must always stay clear of blind zones.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

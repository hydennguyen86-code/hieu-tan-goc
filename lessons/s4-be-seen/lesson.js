/* s4-be-seen — Đi bộ lúc trời tối: làm sao để xe thấy con? (Chương trình GDPT 2018 lớp 4 · Ánh sáng).
 * Original text and SVG drawings for Hiểu Tận Gốc (viewBox width 400).
 * Distances under low beams (dark clothes 20–30 m, light clothes about 60 m, reflector about 125 m): NTF Sweden, leaflet "Fem fakta om reflexer",
 * seen through search results, PDF not opened. On screen they are always "khoảng / about" and carry no source name.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  function barWidth(dist) { return Math.round((dist / 140) * 280); }

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 21, weight: 800, fill: fill || INK }; }
  function f1(v) { return +(+v).toFixed(1); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }
  function carrow(cls, x1, y1, x2, y2, color, w) {
    return arrow(x1, y1, x2, y2, color, w).replace('<path ', '<path class="' + cls + '" data-x1="' + x1 + '" data-y1="' + y1 + '" data-x2="' + x2 + '" data-y2="' + y2 + '" ');
  }

  /* ---------- SVG figures (400 wide, VI >= 21, EN >= 18): night scenes drawn dark, every label on a light ground ---------- */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function night(x, y, w, h, ground) {   // dark scene with a strip of ground
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#0f172a"/>' +
      '<rect x="' + x + '" y="' + (y + h - ground) + '" width="' + w + '" height="' + ground + '" fill="#475569"/>';
  }
  // car seen from the side, facing right; 0,0 = under the wheels; headlight at (62,-22)
  var CAR = '<g class="obj-car"><path d="M-40 -28 L-24 -52 L18 -52 L34 -28 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/><rect x="-56" y="-32" width="118" height="24" rx="8" fill="#3b82f6"/>' +
    '<circle cx="-30" cy="-8" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/><circle cx="34" cy="-8" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>' +
    '<circle class="headlight" cx="60" cy="-22" r="6" fill="#fef08a"/></g>';
  // walker facing front; 0,0 = under the feet, 78 high
  function kid(coat, line, strips) {
    return '<g class="obj-kid"><path d="M-6 -24 L-8 -3 M6 -24 L8 -3" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M-12 -48 L-20 -28 M12 -48 L20 -28" fill="none" stroke="' + line + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="-13" y="-54" width="26" height="32" rx="7" fill="' + coat + '" stroke="' + line + '" stroke-width="2"/>' +
      '<circle cx="0" cy="-65" r="10" fill="#f3cfa8"/><path d="M-10 -65 Q-11 -77 0 -77 Q11 -77 10 -65 Q4 -71 -10 -65 Z" fill="#6b4a32"/>' +
      (strips ? '<rect class="joint-strip" x="-12" y="-42" width="24" height="5" fill="#fef9c3"/><circle class="joint-strip" cx="-19" cy="-30" r="4" fill="#fef08a"/><circle class="joint-strip" cx="19" cy="-30" r="4" fill="#fef08a"/>' +
        '<circle class="joint-strip" cx="-8" cy="-8" r="4" fill="#fef08a"/><circle class="joint-strip" cx="8" cy="-8" r="4" fill="#fef08a"/>' : '') + '</g>';
  }
  var ADULT = at(0, 0, 1.3, kid('#0ea5e9', '#0369a1', false));
  // coat on its own, 0,0 = centre, about 44 wide
  function coat(fill, line, strip) {
    return '<g class="obj-coat"><path d="M-10 -20 L10 -20 L24 -8 L17 4 L13 0 L13 22 L-13 22 L-13 0 L-17 4 L-24 -8 Z" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' +
      '<path d="M0 -20 L0 22" fill="none" stroke="' + line + '" stroke-width="2"/>' +
      (strip ? '<rect x="-12" y="4" width="24" height="7" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>' : '') + '</g>';
  }
  var BAG = '<g class="obj-bag"><path d="M-10 -26 Q0 -40 10 -26" fill="none" stroke="#1e3a8a" stroke-width="4"/><rect x="-22" y="-27" width="44" height="54" rx="10" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>' +
    '<rect class="reflector" x="-20" y="-2" width="40" height="9" fill="#fde047" stroke="#a16207" stroke-width="1.5"/></g>';
  var LAMP = '<g class="obj-lamp"><path d="M0 0 L0 -96 L-26 -96" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/><circle cx="-26" cy="-90" r="8" fill="#fef08a"/></g>';

  var figHook = card(
    night(12, 12, 376, 156, 40) + '<rect class="sidewalk" x="288" y="128" width="100" height="24" fill="#64748b"/>' +
    '<polygon points="142,118 306,86 306,160 142,128" fill="#fef08a" fill-opacity="0.22"/>' +
    at(80, 146, 1, CAR) + at(326, 150, 1, kid('#1e293b', '#475569', false)) +
    T(100, 198, 'Đèn xe sáng', 'Bright lights', lbl(AMBER, 21)) +
    T(300, 198, 'Áo tối màu', 'Dark coat', lbl(INK, 21)), 242);

  var picEye = card(
    '<g class="obj-bulb"><circle cx="68" cy="70" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/><rect x="58" y="93" width="20" height="14" rx="3" fill="#94a3b8"/>' +
    '<path d="M60 76 L64 64 L68 74 L72 64 L76 76" fill="none" stroke="#b45309" stroke-width="2.5"/></g>' +
    arrow(102, 74, 170, 74, AMBER) + at(206, 76, 0.95, BAG) + arrow(240, 74, 300, 74, BLUE) +
    '<path d="M310,74 Q340,48 370,74 Q340,100 310,74 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="340" cy="74" r="9" fill="' + INK + '"/>' +
    T(68, 142, 'Đèn', 'Lamp', lbl(AMBER, 21)) + T(206, 142, 'Vật', 'Object', lbl(INK, 21)) + T(340, 142, 'Mắt', 'Eye', lbl(BLUE, 21)), 188);

  var picSource = card(
    '<rect x="12" y="12" width="376" height="104" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>' +
    '<polygon points="128,54 152,42 152,82 128,64" fill="#fde047"/>' + at(76, 82, 0.8, CAR) +
    T(270, 56, 'Phát sáng', 'Light source', lbl(AMBER, 21)) +
    '<rect x="12" y="126" width="376" height="104" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>' +
    at(56, 178, 1.2, coat('#f8fafc', '#475569', false)) + at(122, 180, 1, BAG) +
    T(270, 170, 'Được chiếu sáng', 'Lit object', lbl(INK, 21)), 242);

  /* Light ray from headlight to reflective strip bounces straight back toward the headlight */
  var picBounce = card(
    T(200, 34, 'Đèn chiếu tới', 'Beam in', lbl(AMBER, 21)) +
    night(12, 74, 376, 116, 30) + at(62, 176, 0.75, CAR) + at(350, 140, 1, BAG) +
    carrow('ray-in', 116, 140, 322, 140, '#fef08a', 5) + carrow('ray-back', 322, 158, 116, 158, '#4ade80', 5) +
    T(200, 216, 'Hắt ngược về đèn xe', 'Bounces back to the car', lbl(GREEN, 21)), 254);

  // bars drawn to scale: 2 units for each metre, all three start at the same line
  function bars(x, y, step, k, h) {
    var rows = [['dark', 25, '#dc2626', coat('#334155', '#0f172a', false)], ['light', 60, '#d97706', coat('#ffffff', '#64748b', false)], ['reflect', 125, '#16a34a', coat('#334155', '#0f172a', true)]];
    return rows.map(function (r, i) {
      return at(x - 32 * k, y + i * step + h / 2, k, r[3]) + '<rect class="bar-' + r[0] + '" x="' + x + '" y="' + (y + i * step) + '" width="' + barWidth(r[1]) + '" height="' + h + '" fill="' + r[2] + '"/>' +
        T(x + barWidth(r[1]) + 10, y + i * step + h / 2 + 8, r[1] + ' m', r[1] + ' m', { anchor: 'start' });
    }).join('');
  }
  var picDistBars = card(
    T(200, 34, 'Đèn gần thấy từ khoảng', 'Low beams spot from about', lbl(INK, 21)) + bars(66, 82, 58, 1, 22), 238);

  var picJoints = card(
    night(12, 12, 176, 200, 26) + at(100, 204, 2.2, kid('#334155', '#94a3b8', true)) +
    T(294, 76, 'Chỗ cử động', 'Moving spots', lbl(AMBER, 21)) + T(294, 150, 'Nhiều hướng', 'All directions', lbl(GREEN, 21)), 224);

  var picWait = card(
    '<rect x="8" y="8" width="188" height="216" rx="14" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2.5"/>' + night(16, 16, 172, 138, 26) +
    '<polygon points="130,44 62,142 172,142" fill="#fef08a" fill-opacity="0.35"/>' + at(162, 142, 1.02, LAMP) + at(84, 146, 0.8, ADULT) + at(120, 146, 0.8, kid('#facc15', '#a16207', false)) +
    T(102, 182, 'Chỗ sáng rõ', 'Bright spot', lbl(GREEN, 21)) +
    '<rect x="204" y="8" width="188" height="216" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' + night(212, 16, 172, 138, 26) +
    at(350, 146, 0.8, kid('#1e293b', '#475569', false)) +
    '<rect x="226" y="66" width="118" height="66" rx="6" fill="#64748b" stroke="#94a3b8" stroke-width="2"/><circle cx="250" cy="136" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/><circle cx="320" cy="136" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>' +
    '<path d="M262 40 L334 116 M334 40 L262 116" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round"/>' +
    T(298, 182, 'Chỗ tối khuất', 'Dark, hidden', lbl(RED, 21)), 234);

  /* a1: a real bicycle at night, front lamp off (grey), red tail light on, no words */
  var picConnect = card(
    night(12, 12, 376, 210, 42) +
    '<polygon points="104,96 40,76 40,122" fill="#ef4444" fill-opacity="0.35"/>' +
    '<g class="obj-bike"><circle cx="136" cy="150" r="36" fill="none" stroke="#cbd5e1" stroke-width="5"/><circle cx="272" cy="150" r="36" fill="none" stroke="#cbd5e1" stroke-width="5"/>' +
    '<path d="M136 150 L200 150 L168 94 L136 150 M168 94 L248 94 L200 150 M242 74 L272 150" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<path d="M150 80 L184 80 M168 94 L166 82 M242 74 L262 66" fill="none" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/><circle cx="200" cy="150" r="8" fill="#e2e8f0"/>' +
    '<path d="M112 100 L140 118" fill="none" stroke="#94a3b8" stroke-width="4"/>' +
    '<circle class="tail-light" cx="110" cy="98" r="9" fill="#ef4444" stroke="#fecaca" stroke-width="3"/>' +
    '<path class="front-lamp-off" d="M256 78 L276 72 L276 96 L256 90 Z" fill="#334155" stroke="#94a3b8" stroke-width="3"/><path d="M288 72 L304 96 M304 72 L288 96" fill="none" stroke="#f87171" stroke-width="4" stroke-linecap="round"/></g>', 234);

  /* Summary: four picture cells of one size */
  function cell(x, y, inner, vi, en) {
    return '<rect x="' + x + '" y="' + y + '" width="186" height="156" rx="12" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>' + inner + (vi ? T(x + 93, y + 118, vi, en, lbl(INK, 21)) : '');
  }
  function mini(x, y, m, fill, c) {
    return at(x + 26, y, 0.72, c) + '<rect class="sum-bar" x="' + (x + 50) + '" y="' + (y - 7) + '" width="' + (m * 0.52) + '" height="14" fill="' + fill + '"/>' + T(x + 56 + m * 0.52, y + 8, m + ' m', m + ' m', { anchor: 'start' });
  }
  var figSummary = card(
    cell(10, 10, '<polygon points="98,52 124,36 124,90 98,64" fill="#fde047"/>' + at(58, 82, 0.62, CAR) + at(160, 64, 0.95, coat('#f8fafc', '#475569', false)), 'Đèn tự sáng', 'Lamps glow') +
    cell(204, 10, '<g class="obj-bars">' + mini(204, 42, 25, '#dc2626', coat('#334155', '#0f172a', false)) + mini(204, 88, 60, '#d97706', coat('#ffffff', '#64748b', false)) + mini(204, 134, 125, '#16a34a', coat('#334155', '#0f172a', true)) + '</g>', '', '') +
    cell(10, 174, night(18, 182, 170, 74, 18) + at(56, 250, 0.55, CAR) + at(166, 226, 0.7, BAG) + arrow(96, 224, 146, 224, '#fef08a', 4) + arrow(146, 240, 96, 240, '#4ade80', 4), 'Hắt về đèn xe', 'Back to the car') +
    cell(204, 174, night(212, 182, 170, 74, 14) + '<polygon points="330,192 280,250 362,250" fill="#fef08a" fill-opacity="0.35"/>' + at(352, 250, 0.6, LAMP) + at(294, 252, 0.55, ADULT) + at(320, 252, 0.6, kid('#facc15', '#a16207', true)), 'Có người lớn', 'With an adult'), 340);

  KL.registerLesson({
    id: 's4-be-seen',
    version: 2,
    minutes: 20,
    summary: q('Con thấy rõ đèn xe lúc tối, liệu tài xế có thấy con không? Cùng tìm cách để xe nhận ra con từ xa.',
      'You see car headlights clearly at night—can the driver see you? Find out how to be seen from far away.'),

    terms: [
      { vi: 'vật phát sáng', en: 'light source', note: q('vật tự phát ra ánh sáng, như đèn xe, đèn pin', 'makes its own light, like headlights or a torch') },
      { vi: 'vật được chiếu sáng', en: 'lit object', note: q('vật không tự sáng, chỉ thấy khi có đèn chiếu vào', 'makes no light; seen only when light shines on it') },
      { vi: 'dải phản quang', en: 'reflective strip', note: q('dải đặc biệt hắt ánh sáng ngược về phía cái đèn', 'a strip that bounces light straight back to the lamp') },
      { vi: 'đèn chiếu gần (đèn cốt)', en: 'low-beam headlights', note: q('đèn xe bật khi đi phố hoặc gặp người đi bộ', 'car headlights used in town or near pedestrians') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-21',
        title: q('Khoa học 4: Ánh sáng, vật phát sáng và vật được chiếu sáng (OLM)', 'Grade 4 Science: Light, light sources and lit objects (OLM, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=2lQjDux517M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('An toàn đi bộ ban đêm với dải phản quang (tiếng Anh)', 'Pedestrian reflector safety at night for kids'),
        url: search('pedestrian reflector visibility at night for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nguồn sáng và sự phản xạ ánh sáng (tiếng Anh)', 'Light sources and reflection for kids'),
        url: search('light sources and reflection science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trời chập tối, con mặc áo khoác đen đứng chờ bố bên lề đường. Từ xa, con thấy hai đèn ô tô rất sáng.',
          'At dusk, you wear a black coat waiting by the road. Far away, you see two bright car headlights.'),
        figure: { svg: figHook, alt: q('Ô tô bật đèn sáng bên trái, bạn nhỏ mặc áo tối đứng trên lề bên phải lúc trời tối.', 'A car with bright headlights on the left and a child in a dark coat on the right at night.') },
        prompt: q('Con thấy đèn xe rõ như vậy thì tài xế có thấy rõ con không?', 'Since you see the headlights clearly, does the driver see you clearly too?'),
        options: [
          { text: q('Có, con thấy xe rõ thì xe cũng thấy con rõ', 'Yes, if you see the car clearly it sees you') },
          { text: q('Chưa chắc, đèn xe tự sáng còn áo tối khó thấy', 'Not yet; headlights glow but dark coats hide') },
          { text: q('Có, đèn đường ở xa vẫn làm sáng áo đen', 'Yes, distant streetlamps still light black coats') }
        ],
        answer: 1,
        reveal: q('Đèn xe là **vật phát sáng** nên con thấy từ rất xa. Còn con chỉ là **vật được chiếu sáng**: áo tối màu hắt lại rất ít ánh sáng, nên tài xế chỉ thấy khi xe đã đến gần.',
          'Headlights are a **light source**, so you spot them far away. You are a **lit object**: dark clothes bounce back very little light, so drivers see you only up close.')
      },

      explore: {
        intro: q('Con bấm đổi **đồ mặc** và **chỗ đứng** để xem tài xế bật đèn gần nhận ra bạn nhỏ từ xa bao nhiêu mét.',
          'Tap **clothes** and **spot** to see how far away a driver with low beams spots the child.'),
        widget: 's4-be-seen/night-road',
        tasks: [
          { id: 'try-dark', auto: true, text: q('Chọn áo tối ở chỗ tối. Xem thanh khoảng cách ngắn đến mức nào.', 'Pick dark clothes in a dark spot. See how short the distance bar is.') },
          { id: 'try-reflect', auto: true, text: q('Đổi sang áo có dải phản quang. Thanh khoảng cách dài ra thế nào?', 'Switch to a reflective strip. How much longer does the bar grow?') },
          { id: 'try-lamp', auto: true, text: q('Chọn đứng dưới đèn đường rồi so với chỗ tối.', 'Pick under the streetlamp and compare with the dark spot.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Vì sao trong đêm tối, có món đồ xe thấy từ xa, có món lại rất khó thấy?',
            'Why are some clothes seen far away at night while others are hard to spot?') },
          { type: 'chain', title: q('Vật phát sáng và vật được chiếu sáng', 'Light sources and lit objects'), items: [
            { svg: picEye, alt: q('Ánh sáng đi từ bóng đèn tới chiếc cặp rồi hắt vào mắt người nhìn.', 'Light goes from a lamp to a bag and bounces to the eye.'),
              text: q('Ta thấy vật khi có ánh sáng từ vật đi vào mắt.', 'We see an object when light from it enters our eyes.') },
            { svg: picSource, alt: q('Hàng trên: đèn ô tô là vật phát sáng. Hàng dưới: chiếc áo và cặp có dải phản quang là vật được chiếu sáng.', 'Top row: car headlights are a light source. Bottom row: a coat and a bag with a reflective strip are lit objects.'),
              text: q('Đèn là **vật phát sáng**; áo và **dải phản quang** chỉ được chiếu sáng.', 'Lamps are **light sources**; coats and **reflective strips** need light.') },
            { svg: picBounce, alt: q('Tia đèn xe chiếu tới dải phản quang rồi hắt ngược thẳng về phía đèn xe.', 'Headlight beams hit a reflective strip and bounce straight back to the car.'),
              text: q('Dải phản quang hắt ánh sáng ngược thẳng về phía cái đèn xe.', 'A reflective strip bounces light straight back to the headlights.') }
          ] },
          { type: 'check', question: { id: 's4sn-c1', type: 'mcq', kind: 'explain',
            prompt: q('Trong ngõ tối đen, không có chút ánh sáng nào, con nhìn chiếc cặp có dải phản quang. Con thấy gì?',
              'In a pitch-dark alley with no light at all, you look at a bag with a reflective strip. What do you see?'),
            options: [
              { text: q('Không thấy cặp lẫn dải', 'Neither bag nor strip'), correct: true,
                feedback: q('Đúng rồi. Không có ánh sáng tới thì không vật nào hắt sáng vào mắt.', 'Right. With no light arriving, nothing can bounce light to your eye.') },
              { text: q('Thấy dải, không thấy cặp', 'The strip but not the bag'),
                feedback: q('Dải không tự sáng, phải có đèn chiếu vào.', 'The strip makes no light. A lamp must shine on it.') },
              { text: q('Thấy cả hai mờ mờ', 'Both, but dimly'),
                feedback: q('Mờ mờ là khi vẫn còn chút ánh sáng. Ở đây không có chút nào.', 'Dim means some light is left. Here there is none.') }
            ],
            explain: q('Cặp và dải đều là vật được chiếu sáng. Không có ánh sáng thì không thấy vật nào.', 'Bag and strip are both lit objects. With no light, neither can be seen.') } },
          { type: 'chain', title: q('Mặc gì và đứng ở đâu lúc trời tối?', 'What to wear and where to wait at night?'), items: [
            { svg: picDistBars, alt: q('Thanh tỉ lệ khoảng cách xe đèn gần nhận ra: áo tối khoảng 25 m, áo sáng khoảng 60 m, phản quang khoảng 125 m.', 'Bars to scale for low-beam sight: dark coat about 25 m, light coat about 60 m, reflector about 125 m.'),
              text: q('Áo tối khoảng 25 m, áo sáng 60 m, phản quang 125 m.', 'Dark coat about 25 m, light coat 60 m, reflector 125 m.') },
            { svg: picJoints, alt: q('Bạn nhỏ gắn dải phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'A child wearing reflective strips on moving spots visible from many angles.'),
              text: q('Gắn phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'Place strips on moving spots so cars notice from many angles.') },
            { svg: picWait, alt: q('Bên trái: bạn nhỏ đứng cùng người lớn dưới đèn sáng. Bên phải, bị gạch chéo: bạn nhỏ đứng khuất sau xe tải trong chỗ tối.', 'Left: a child stands with an adult under a bright lamp. Right, crossed out: a child hidden behind a truck in the dark.'),
              text: q('Chọn chỗ chờ sáng rõ, đi sát lề cùng người lớn.', 'Pick a bright spot, stay by the edge with adults.') }
          ] },
          { type: 'check', question: { id: 's4sn-c2', type: 'mcq', kind: 'explain',
            prompt: q('Ban ngày bác lái xe thấy áo đen từ rất xa. Vì sao trời tối, xe tới gần mới thấy?',
              'By day a driver sees a black coat from far away. Why only up close at night?'),
            options: [
              { text: q('Ban ngày áo đen tự phát sáng nhờ nắng', 'By day the coat glows by itself in the sun'),
                feedback: q('Áo không tự phát sáng. Nó chỉ hắt lại ánh nắng.', 'The coat makes no light. It only bounces sunlight.') },
              { text: q('Trời tối, áo chỉ nhận chút ánh đèn xe', 'At night only a little car light reaches it'), correct: true,
                feedback: q('Đúng rồi. Ít ánh sáng tới áo thì càng ít ánh sáng tới mắt.', 'Right. Less light on the coat means even less light to the eye.') },
              { text: q('Trời tối, áo đổi sang màu đậm hơn', 'At night the coat turns a darker colour'),
                feedback: q('Màu áo không đổi. Lượng ánh sáng chiếu vào áo mới đổi.', 'The colour stays the same. The light reaching it changes.') }
            ],
            explain: q('Ta thấy vật nhờ ánh sáng từ vật tới mắt. Áo đen hắt lại ít, trời tối lại càng ít.', 'We see things by light coming from them. Black cloth bounces little, and at night even less.') } },
          { type: 'callout', kind: 'myth', text: q('**“Áo trắng là đủ.”** Chưa đâu! Đèn gần thấy áo sáng từ khoảng 60 m, còn phản quang từ khoảng 125 m.',
            '**“White clothes are enough.”** Not quite! Low beams spot light clothes from about 60 m, reflectors from about 125 m.') },
          { type: 'callout', kind: 'warning', text: q('Chỉ gắn dải phản quang chưa đủ: đi buổi tối luôn đi sát lề cùng người lớn, sang đường đúng nơi quy định. Xe đạp đi đêm cần có đèn sáng.',
            'A reflector alone is not enough: after dark always walk by the edge with an adult and cross properly. Night bikes also need working lights.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Bốn ô hình: đèn xe tự sáng còn áo được chiếu sáng; áo tối thấy từ khoảng 25 m, áo sáng khoảng 60 m, phản quang khoảng 125 m; dải phản quang hắt sáng về đèn xe; bạn nhỏ đứng cùng người lớn dưới đèn.', 'Four pictures: headlights glow while a coat is lit; a dark coat is seen from about 25 m, a light one about 60 m, a reflector about 125 m; a strip sends light back to the car; a child stands with an adult under a lamp.'),
          caption: q('Bốn điều cần nhớ khi đi bộ lúc trời tối.', 'Four things to remember when walking after dark.') },
        keyPoints: [
          { svg: picSource, alt: q('Đèn là vật phát sáng, còn áo và dải phản quang là vật được chiếu sáng.', 'Lamps are light sources; clothes and reflectors are lit objects.'),
            text: q('Đèn tự phát sáng; áo cần đèn chiếu.', 'Lamps make light; clothes need light.') },
          { svg: picBounce, alt: q('Dải phản quang hắt ngược ánh sáng về phía đèn xe.', 'A reflective strip bounces light back to the headlights.'),
            text: q('Phản quang hắt sáng ngược về đèn xe.', 'Reflectors bounce light back to headlights.') },
          { svg: picJoints, alt: q('Gắn phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'Reflectors on moving spots visible from many angles.'),
            text: q('Gắn phản quang ở chỗ dễ thấy.', 'Put reflectors where they are easy to see.') },
          { svg: picWait, alt: q('Chọn chỗ chờ sáng rõ, đi cùng người lớn.', 'Pick a bright spot and stay with adults.'),
            text: q('Chờ chỗ sáng, đi cùng người lớn.', 'Wait in bright spots with adults.') }
        ],
        links: [
          { lesson: 's3-school-route', note: q('Ở lớp 3 con chọn đường đến trường có vỉa hè; bài này thêm cách giúp xe thấy con khi về muộn lúc trời tối.', 'Grade 3 chose safe routes with pavements; this lesson adds how to be seen when walking after dark.') },
          { lesson: 'p7-light-shadow', note: q('Lên lớp 7 con sẽ học sâu hơn về tia sáng truyền thẳng và cách tạo bóng tối.', 'In grade 7 you will study straight light rays and shadows in more detail.') }
        ]
      },

      practice: {
        questions: [
          { id: 's4sn-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Bác lái xe khen dải phản quang của Lan sáng rực. Hùng đứng bên đường không thấy sáng, bảo dải hỏng. Hùng nhầm ở đâu?',
              'A driver says Lan’s reflector shines brightly. Hung, standing by the road, sees no shine and says it is broken. What is wrong?'),
            options: [
              { text: q('Ánh sáng hắt về phía xe, không về chỗ Hùng', 'Light bounces to the car, not to Hung'), correct: true,
                feedback: q('Đúng rồi. Chỉ người ở gần đèn xe mới thấy dải sáng rực.', 'Right. Only someone near the headlights sees the bright shine.') },
              { text: q('Dải chỉ sáng khi Lan đang chạy thật nhanh', 'The strip only shines when Lan runs fast'),
                feedback: q('Đứng yên dải vẫn hắt sáng khi có đèn chiếu vào.', 'It bounces light even when still, if a lamp shines on it.') },
              { text: q('Dải cần vài phút mới bắt đầu sáng lên', 'The strip needs a few minutes to light up'),
                feedback: q('Dải hắt sáng ngay khi đèn chiếu tới, không cần chờ.', 'It bounces light the moment a beam hits it.') }
            ],
            explain: q('Dải phản quang hắt ánh sáng ngược về nơi phát ra. Người đứng chỗ khác thấy mờ hơn nhiều.', 'A reflector sends light back where it came from. From other places it looks much dimmer.') },

          { id: 's4sn-p2', type: 'classify', kind: 'explain',
            prompt: q('Xếp từng vật trên đường buổi tối vào đúng nhóm.', 'Sort each nighttime road item into the right group.'),
            buckets: [
              { id: 'src', label: q('Vật phát sáng', 'Light source') },
              { id: 'lit', label: q('Vật được chiếu sáng', 'Lit object') }
            ],
            items: [
              { text: q('Đèn pha ô tô đang bật', 'Car headlights turned on'), bucket: 'src', feedback: q('Đèn pha tự phát ra ánh sáng.', 'Headlights produce their own light.') },
              { text: q('Đèn pin cầm tay đang bật', 'A switched-on torch'), bucket: 'src', feedback: q('Đèn pin tự phát sáng khi bật.', 'A switched-on torch emits light.') },
              { text: q('Đèn đường cao áp đang sáng', 'A glowing tall streetlamp'), bucket: 'src', feedback: q('Đèn đường tự phát sáng khi bật điện.', 'A lit streetlamp emits its own light.') },
              { text: q('Cột mốc trắng bên vệ đường', 'White road marker post'), bucket: 'lit', feedback: q('Cột mốc chỉ thấy rõ khi đèn xe chiếu vào.', 'A marker post is seen only when light shines on it.') },
              { text: q('Áo mưa màu vàng sáng', 'A bright yellow raincoat'), bucket: 'lit', feedback: q('Áo mưa chỉ sáng lên khi có đèn chiếu vào.', 'A yellow raincoat is seen only when light hits it.') },
              { text: q('Biển báo giao thông ven đường', 'A roadside traffic sign'), bucket: 'lit', feedback: q('Biển báo hắt lại ánh đèn xe chiếu tới.', 'Traffic signs bounce headlight beams back.') }
            ],
            explain: q('Đèn đang bật tự phát sáng; áo mưa, cột mốc và biển báo chỉ được chiếu sáng.', 'Switched-on lamps make light; raincoats, posts and signs are lit objects.') },

          { id: 's4sn-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tan học lúc 18 giờ và trời đã tối, con đứng chờ mẹ ở cổng trường chỗ nào an toàn nhất?',
              'If school ends at 6 pm and it is already dark, where is the safest spot to wait for Mum?'),
            options: [
              { text: q('Dưới đèn đường, sát mép lòng đường', 'Under a streetlamp, right at the kerb'),
                feedback: q('Chỗ sáng nhưng quá sát xe chạy.', 'It is bright but too close to passing cars.') },
              { text: q('Dưới đèn trong cổng, gần bác bảo vệ', 'Under the gate lamp, near the guard'), correct: true,
                feedback: q('Đúng rồi. Vừa sáng, vừa xa xe, vừa có người lớn.', 'Right. Bright, away from cars and near an adult.') },
              { text: q('Trên vỉa hè, phía sau gốc cây to', 'On the pavement, behind a big tree'),
                feedback: q('Xa xe nhưng bị cây che, mẹ và tài xế không thấy con.', 'Away from cars, but hidden from Mum and drivers.') }
            ],
            explain: q('Chỗ chờ tốt cần đủ ba điều: sáng, xa lòng đường, có người lớn.', 'A good spot has all three: light, distance from the road and an adult.') },

          { id: 's4sn-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Lan chỉ dán một miếng phản quang ở mặt sau ba lô rồi bảo: “Vậy xe từ hướng nào tới cũng thấy tớ.” Lan sai ở đâu?',
              'Lan sticks one reflector on the back of her backpack and says: “Now cars from any direction see me.” What is wrong?'),
            options: [
              { text: q('Xe đi từ phía trước không chiếu tới sau lưng', 'Oncoming cars ahead cannot light up her back'), correct: true,
                feedback: q('Đúng rồi! Dải phản quang chỉ sáng khi đèn chiếu trúng nó, nên cần gắn cả mặt trước, sau và cổ tay, cổ chân.', 'Yes! A reflector works only where headlights hit it, so wear strips front, back, wrists and ankles.') },
              { text: q('Phản quang dán trên vải không hắt sáng được', 'Strips stuck on fabric cannot bounce light'),
                feedback: q('Dán trên ba lô vẫn hắt sáng tốt nếu có đèn chiếu vào mặt đó.', 'Strips on a backpack work fine whenever headlights shine on that side.') },
              { text: q('Một miếng quá nhỏ nên đèn xe không chiếu tới', 'One strip is too tiny for beams to reach'),
                feedback: q('Một miếng nhỏ vẫn hắt sáng tốt nếu đèn chiếu trúng. Con xem lại hướng xe đi tới nhé.', 'Even one small strip reflects well if headlights hit it. Check which direction cars come from.') }
            ],
            explain: q('Cần gắn phản quang cả mặt trước, mặt sau và ở chỗ hay cử động như cổ tay, cổ chân.', 'Wear reflectors on front, back and moving parts like wrists and ankles.') },

          { id: 's4sn-p5', type: 'order', kind: 'explain',
            prompt: q('Con muốn thử ở nhà (cùng bố mẹ) xem dải trên cặp có phải phản quang thật không. Xếp bốn bước theo đúng thứ tự.',
              'You want to test at home (with a parent) if a strip on your bag is truly reflective. Put the four steps in order.'),
            items: [
              { text: q('Đặt cặp lên ghế khi phòng còn sáng', 'Put the bag on a chair while the room is lit') },
              { text: q('Nhờ bố mẹ tắt đèn phòng', 'Ask a parent to switch off the light') },
              { text: q('Trong phòng tối, cầm đèn pin ngang tầm mắt chiếu vào cặp', 'In the dark, hold the torch at eye level and shine it on the bag') },
              { text: q('Nhìn xem dải có sáng rực lên không', 'See whether the strip shines brightly') }
            ],
            wrongFeedback: q('Con nghĩ xem: việc nào nên làm lúc còn sáng cho khỏi vấp? Muốn thấy dải sáng lên thì phải làm gì trước?', 'Think: which step is safer while you can still see? What must happen before the strip can shine?'),
            explain: q('Đặt cặp lúc còn sáng cho khỏi vấp, tắt đèn rồi mới chiếu và nhìn. Đèn pin ở ngang tầm mắt giống đèn xe ở gần mắt tài xế. Không chiếu đèn vào mắt ai.', 'Place the bag while it is light so nobody trips; then switch off, shine and look. A torch at eye level is like headlights near the driver. Never shine the torch into anyone’s eyes.') }
        ]
      },

      apply: {
        intro: q('Con dùng kiến thức ánh sáng ban đêm để chọn cách đi về nhà an toàn nhất nhé.',
          'Use what you know about light at night to make the safest choices on the way home.'),
        questions: [
          { id: 's4sn-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Xe đạp trong đêm: đèn trước bị hỏng, không sáng; đèn hậu màu đỏ ở phía sau đang sáng.', 'A bicycle at night: the front lamp is broken and dark; the red tail light at the back is on.') },
            prompt: q('Nối bài Đường đến trường: trời tối, đèn trước xe đạp của bố hỏng, đèn hậu còn sáng. Hai bố con nên làm gì?',
              'Link to School Route: it is dark, Dad’s front bike lamp is broken, the tail light works. What should you both do?'),
            options: [
              { text: q('Dắt xe trên vỉa hè, tìm chỗ sửa đèn', 'Walk the bike on the pavement, get it fixed'), correct: true,
                feedback: q('Đúng rồi. Thiếu đèn trước thì không thấy đường, xe ngược chiều cũng khó thấy mình.', 'Right. With no front lamp you cannot see the road, and oncoming cars can hardly see you.') },
              { text: q('Đạp tiếp, vì đèn hậu của xe vẫn sáng tốt', 'Keep riding, since the tail light still works well'),
                feedback: q('Đèn hậu chỉ báo cho xe phía sau.', 'A tail light only warns traffic behind.') },
              { text: q('Đạp nhanh hơn để về nhà sớm', 'Ride faster to get home sooner'),
                feedback: q('Đi nhanh khi không thấy đường càng dễ ngã.', 'Going fast when you cannot see makes a fall more likely.') }
            ],
            explain: q('Xe đạp đi đêm cần cả đèn trước và đèn sau.', 'A bike at night needs both a front and a rear light.') },

          { id: 's4sn-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Đường làng tối, An mặc áo trắng, Bình mặc áo đen. Giả sử xe cần 45 m để dừng. Dùng số đo tầm nhìn trong bài: tài xế khó nhận ra ai kịp lúc?',
              'On a dark lane An wears white, Binh black. Suppose a car needs 45 m to stop. Using the distances in this lesson, whom can the driver hardly notice in time?'),
            options: [
              { text: q('Cả bạn An và bạn Bình', 'Both An and Binh'),
                feedback: q('Áo trắng thấy từ khoảng 60 m, còn hơn 45 m. Con xem lại áo đen.', 'White is seen from about 60 m, more than 45 m. Check black again.') },
              { text: q('Chỉ bạn Bình', 'Only Binh'), correct: true,
                feedback: q('Đúng rồi. Áo đen khoảng 25 m mới thấy, ít hơn 45 m.', 'Right. Black is seen only from about 25 m, less than 45 m.') },
              { text: q('Không bạn nào cả', 'Neither of them'),
                feedback: q('Con so khoảng 25 m với 45 m xem tài xế có thấy kịp không.', 'Compare about 25 m with 45 m. Can the driver notice in time?') }
            ],
            explain: q('25 m < 45 m < 60 m. Áo trắng chỉ dư khoảng 15 m, nên cả hai vẫn cần phản quang và đi cùng người lớn.', '25 m < 45 m < 60 m. White leaves only about 15 m to spare, so both still need reflectors and an adult.') },

          { id: 's4sn-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Trời tối, Nam nhắn: “Tớ mặc áo trắng rồi, tớ đi bộ sang nhà cậu đây.” Con nhắn lại thế nào?',
              'It is dark. Nam texts: “I am wearing white, so I am walking over now.” What do you text back?'),
            options: [
              { text: q('Ừ, áo trắng thì xe thấy từ xa rồi', 'OK, cars see white from far away'),
                feedback: q('Áo trắng thấy từ khoảng 60 m, vẫn chưa đủ an toàn.', 'White is seen from about 60 m, which is still not enough.') },
              { text: q('Nhờ bố mẹ đưa sang, đeo phản quang nhé', 'Ask a parent to bring you, wear a reflector'), correct: true,
                feedback: q('Đúng rồi. Trời tối cần cả người lớn và phản quang.', 'Right. After dark Nam needs both an adult and a reflector.') },
              { text: q('Đi sát lề và đi nhanh lên cho đỡ tối nhé', 'Keep to the edge and hurry before it gets darker'),
                feedback: q('Đi sát lề là đúng, nhưng một mình lúc trời tối vẫn nguy hiểm.', 'Keeping to the edge is right, but going alone after dark is still risky.') }
            ],
            explain: q('Áo trắng giúp một phần. Đi buổi tối vẫn cần người lớn và phản quang.', 'White clothes help a little. Walking after dark still needs an adult and a reflector.') }
        ],
        mission: q('**Thử ở nhà (cùng bố mẹ):**\n1. Khi phòng còn sáng, đặt áo khoác, cặp sách và một vật có dải phản quang lên ghế, rồi nhờ bố mẹ tắt đèn.\n2. Cầm đèn pin ngang tầm mắt, chiếu lần lượt vào từng món và so độ sáng. Không chiếu đèn vào mắt ai.\n3. Xem cặp và áo đi học của con đã có dải phản quang ở cả mặt trước và mặt sau chưa.',
          '**Try at home (with a parent):**\n1. While the room is lit, put a coat, a school bag and something with a reflective strip on a chair; then ask a parent to switch off the light.\n2. Hold a torch at eye level, shine it on each item and compare the brightness. Never shine the torch into anyone’s eyes.\n3. Check if your coat and bag have reflectors on both front and back.')
      },

      review: {
        cards: [
          { id: 's4sn-r1', front: q('Vật phát sáng và vật được chiếu sáng khác nhau thế nào?', 'How are a light source and a lit object different?'),
            back: q('Vật phát sáng tự phát ra ánh sáng (đèn xe, đèn pin). Vật được chiếu sáng cần có đèn chiếu vào mới thấy (áo, dải phản quang).', 'A light source makes its own light (headlights, torch). A lit object needs light on it (clothes, reflector).') },
          { id: 's4sn-r2', front: q('Vì sao con thấy rõ đèn xe nhưng tài xế có thể chưa thấy con?', 'Why can you see headlights clearly while the driver may not see you?'),
            back: q('Vì đèn xe tự phát sáng rất mạnh, còn quần áo tối màu hắt lại rất ít ánh sáng về mắt tài xế.', 'Headlights emit strong light, while dark clothes bounce very little light back to the driver.') },
          { id: 's4sn-r3', front: q('Dải phản quang có tự phát sáng trong bóng tối không?', 'Does a reflective strip glow on its own in total darkness?'),
            back: q('Không. Nó chỉ hắt ngược ánh sáng rất mạnh khi có đèn chiếu vào.', 'No. It bounces light strongly back only when a lamp shines on it.') },
          { id: 's4sn-r4', front: q('Nên gắn dải phản quang ở những vị trí nào trên người?', 'Where should you wear reflective strips?'),
            back: q('Gắn cả mặt trước, mặt sau và ở chỗ hay cử động như cổ tay, cổ chân.', 'On both front and back, plus moving spots like wrists and ankles.') },
          { id: 's4sn-r5', front: q('Chờ bố mẹ đón lúc trời tối nên đứng ở đâu?', 'Where should you wait for a ride after dark?'),
            back: q('Đứng dưới đèn sáng, trên vỉa hè, cách mép đường và không đứng sau xe đang đỗ.', 'Under a bright lamp, on the pavement back from the kerb, never behind a parked car.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

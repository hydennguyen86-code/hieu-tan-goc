/* p7-truck-blindspot - Vùng mù của xe tải (Liên môn KHTN 7 Phản xạ ánh sáng x Toán 7 Góc, đối xứng).
 * Original text, problems and exact-geometry SVG figures (Luat 91); aligned with Chương trình GDPT 2018,
 * SGK Kết nối tri thức KHTN 7 (Bài 16: Sự phản xạ ánh sáng; Bài 17: Ảnh của vật qua gương phẳng) & Toán 7 (Góc, đối xứng).
 * Regulatory reference: Regulation (EU) 2019/2144 (EUR-Lex).
 * All truck dimensions and mirror angles are assumed illustrative values (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0369a1', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#e0f2fe' };

  function T(x, y, vi, en, opts) {
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 800;
    var fill = (opts && opts.fill) || INK;
    return '<g class="bi-svg">' +
      '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '" class="vi">' + vi + '</text>' +
      '<text x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="' + weight + '" fill="' + fill + '" class="en">' + en + '</text>' +
      '</g>';
  }
  function P(x, y, text, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 21, weight: 800, fill: color || INK }); }

  /* Hook figure (400 x 288): Top-down view with sidewalk on right; C is safely on sidewalk outside turn sweep.
   * No "wait here" label: the picture only names the places. */
  var figHook = card(
    '<rect x="6" y="6" width="388" height="276" rx="12" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 32, 'Xe tải bật xi-nhan rẽ phải', 'Truck signalling right turn', 21, BLUE) +
    '<rect x="12" y="72" width="276" height="204" rx="8" fill="#f1f5f9"/>' +
    '<rect x="288" y="72" width="100" height="204" rx="8" fill="#ecfdf5" stroke="#86efac" stroke-width="1.5"/>' +
    B(338, 114, 'Vỉa hè', 'Pavement', 21, GREEN) +
    '<rect x="78" y="114" width="100" height="30" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>' +
    '<rect x="74" y="146" width="108" height="96" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>' +
    '<rect x="168" y="110" width="12" height="9" rx="3" fill="#f59e0b"/>' +
    '<path d="M186 106 L198 100 M187 114 L200 114" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
    B(128, 186, 'XE TẢI', 'TRUCK', 21, '#334155') +
    '<circle cx="128" cy="92" r="14" fill="' + ORANGE + '"/>' + P(128, 99, 'A', '#fff', 21) +
    '<circle cx="212" cy="176" r="14" fill="' + ORANGE + '"/>' + P(212, 183, 'B', '#fff', 21) +
    '<circle cx="338" cy="236" r="14" fill="' + ORANGE + '"/>' + P(338, 243, 'C', '#fff', 21), 288);

  /* Why fig 1 (400 x 286): Exact reflection geometry — outer ray E'(144,82)->(232,122)->(380,189) (Rule 45 & 70) */
  var picMirrorCone = card(
    '<rect x="6" y="6" width="388" height="274" rx="12" fill="#f8fafc" stroke="' + PURPLE + '" stroke-width="2"/>' +
    B(200, 32, 'Dựng vùng nhìn bằng đối xứng', 'Mirror view by symmetry', 21, PURPLE) +
    '<line x1="48" y1="122" x2="352" y2="122" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.6"/>' +
    '<line x1="176" y1="122" x2="232" y2="122" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="144" cy="162" r="5" fill="' + BLUE + '"/>' + P(122, 170, 'E', BLUE, 21) +
    '<circle cx="144" cy="82" r="5" fill="' + PURPLE + '"/>' + P(122, 90, "E'", PURPLE, 21) +
    '<line x1="144" y1="82" x2="176" y2="122" stroke="' + PURPLE + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line x1="144" y1="82" x2="232" y2="122" stroke="' + PURPLE + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<polygon data-why-cone="1" points="176,122 232,122 380,189 380,222 256,222" fill="rgba(34,197,94,0.22)" stroke="' + GREEN + '" stroke-width="2"/>' +
    B(200, 248, "Nối E' qua hai mép gương", "Rays from E' through edges", 21, GREEN), 286);

  /* Why fig 2 (400 x 286): High cab direct-vision blind zone matching sightline (122,108)->(340,210) at (144,118) */
  var picHighCab = card(
    '<rect x="6" y="6" width="388" height="274" rx="12" fill="#f8fafc" stroke="' + RED + '" stroke-width="2"/>' +
    B(200, 32, 'Vùng mù ngay trước đầu xe', 'Front high-cab blind zone', 21, RED) +
    '<rect x="16" y="82" width="128" height="128" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    '<circle cx="122" cy="108" r="6" fill="' + BLUE + '"/>' +
    '<line x1="122" y1="108" x2="340" y2="210" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<polygon data-why-cab="1" points="144,118 144,210 340,210" fill="rgba(220,38,38,0.18)" stroke="' + RED + '" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line x1="14" y1="210" x2="386" y2="210" stroke="#334155" stroke-width="2.5"/>' +
    B(80, 148, 'Cabin cao', 'High cab', 21, '#334155') +
    B(186, 174, 'Khuất', 'Blind', 21, RED) +
    B(200, 246, 'Đầu xe chắn tia nhìn xuống', 'Tall hood blocks low rays', 21, INK), 286);

  /* Connect figure (400 x 292): one ray, driver's eye -> flat mirror -> your eye, 30° on both sides of the normal.
   * Only the angle given in the question is written; what the ray does on the way back is asked. */
  var figConnect = '<svg viewBox="0 0 400 292" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="292" rx="14" fill="#f8fafc"/>' +
    B(200, 30, 'Gương phẳng', 'Flat mirror', 21, INK) +
    '<line data-c-mirror="1" x1="90" y1="76" x2="310" y2="76" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line data-c-normal="1" x1="200" y1="76" x2="200" y2="236" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<line data-c-in="1" x1="119.2" y1="216" x2="200" y2="76" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
    '<line data-c-out="1" x1="200" y1="76" x2="280.8" y2="216" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
    '<polygon points="152.8,157.8 151,172.9 140.6,166.9" fill="' + ORANGE + '"/>' +
    '<polygon points="251.4,165 249.6,149.9 239.2,155.9" fill="' + ORANGE + '"/>' +
    '<path d="M200 132 A56 56 0 0 1 172 124.5" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    P(178, 180, '30°', INK, 21) +
    '<circle cx="119.2" cy="216" r="7" fill="' + BLUE + '"/><circle cx="280.8" cy="216" r="7" fill="' + GREEN + '"/>' +
    B(96, 252, 'Mắt tài xế', 'Driver’s eye', 21, BLUE) +
    B(304, 252, 'Mắt con', 'Your eye', 21, GREEN) +
    '</svg>';

  /* Apply figure (400 x 334): Top-down mirror FOV angle data (18° and 53° to truck wall -> 35°) */
  var figApply = card(
    '<rect x="6" y="6" width="388" height="322" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="6" y="6" width="388" height="68" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'Góc gương phải (giả sử)', 'Right mirror angle (assumed)', 21, BLUE) +
    '<rect x="20" y="92" width="90" height="176" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' +
    B(65, 168, 'Xe tải', 'Truck', 21, '#334155') +
    '<line x1="120" y1="100" x2="120" y2="266" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.8"/>' +
    '<line data-inner="1" x1="120" y1="100" x2="174" y2="266" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<line data-outer="1" x1="120" y1="100" x2="340" y2="266" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<path d="M144.7 176.1 A80 80 0 0 0 183.9 148.1" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    P(176, 188, '?', RED, 24) +
    B(302, 108, 'Tia trong: 18°', 'Inner ray: 18°', 21, ORANGE) +
    B(302, 158, 'Tia ngoài: 53°', 'Outer ray: 53°', 21, BLUE) +
    B(236, 294, 'Góc quét = ?°', 'View angle = ?°', 21, RED), 334);

  /* Small pictures without words, drawn in a 160 x 104 frame, used in the summary map and on the key-point cards. */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + color + '"/>'; }
  /* Mirror 62..90 at y = 30, eye E (50, 52), image E' (50, 8): the green view lies between the rays from E' past both edges. */
  var miniCone = (function () {
    var yL = 100, xL = 50 + (62 - 50) / (30 - 8) * (yL - 8), xR = 156, yR = 8 + (xR - 50) / ((90 - 50) / (30 - 8));
    return '<polygon data-mini-cone="1" points="62,30 90,30 ' + xR + ',' + r1(yR) + ' ' + xR + ',' + yL + ' ' + r1(xL) + ',' + yL + '" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
      ln(50, 8, 62, 30, PURPLE, 1.8, 'stroke-dasharray="4 3"') + ln(50, 8, 90, 30, PURPLE, 1.8, 'stroke-dasharray="4 3"') +
      ln(62, 30, 90, 30, BLUE, 5) + dot(50, 8, 5, PURPLE) + dot(50, 52, 5, BLUE);
  })();
  function topTruck(x, y) {   // seen from above, front at the top
    return '<rect x="' + (x + 2) + '" y="' + y + '" width="32" height="15" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
      '<rect x="' + x + '" y="' + (y + 17) + '" width="36" height="47" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>';
  }
  var miniZones = '<rect x="0" y="0" width="160" height="104" rx="8" fill="#f1f5f9"/>' +
    '<rect x="54" y="2" width="52" height="16" rx="7" fill="#fca5a5"/><rect x="54" y="88" width="52" height="14" rx="7" fill="#fca5a5"/>' +
    '<rect x="32" y="22" width="26" height="60" rx="9" fill="#fca5a5"/><rect x="102" y="22" width="34" height="60" rx="9" fill="#fca5a5"/>' + topTruck(62, 21);
  /* A at 40° and B at 40° on the two sides of the normal; arrowheads both ways. */
  var miniLaw = (function () {
    var a = 40 * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), ox = 80, oy = 10, R = 104;
    function head(sx, t, dir) {   // arrowhead at distance t from the mirror point on side sx, dir +1 away from the mirror
      var x = ox + sx * s * t, y = oy + c * t, ux = sx * s * dir, uy = c * dir;
      return '<polygon points="' + r1(x + ux * 7) + ',' + r1(y + uy * 7) + ' ' + r1(x - ux * 5 - uy * 5) + ',' + r1(y - uy * 5 + ux * 5) + ' ' + r1(x - ux * 5 + uy * 5) + ',' + r1(y - uy * 5 - ux * 5) + '" fill="' + ORANGE + '"/>';
    }
    return ln(20, oy, 140, oy, BLUE, 5) + ln(ox, oy, ox, 98, '#64748b', 2, 'stroke-dasharray="5 4"') +
      ln(ox - s * R, oy + c * R, ox, oy, ORANGE, 3, 'data-mini-in="1"') + ln(ox, oy, ox + s * R, oy + c * R, ORANGE, 3, 'data-mini-out="1"') +
      head(-1, 40, -1) + head(-1, 70, 1) + head(1, 40, -1) + head(1, 70, 1) + dot(ox - s * R, oy + c * R, 5, INK) + dot(ox + s * R, oy + c * R, 5, INK);
  })();
  /* The truck turns right into the side street at the top; the child waits on the sidewalk, far below the red sweep. */
  var miniSafe = '<rect x="0" y="0" width="160" height="104" rx="8" fill="#e2e8f0"/>' +
    '<rect x="104" y="50" width="56" height="54" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    '<path d="M56 76 Q62 34 158 32 L158 6 Q60 4 34 22 Z" fill="#fecaca"/>' + topTruck(20, 24) +
    '<path d="M38 18 Q46 8 112 16" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/><polygon points="122,17 109,9 108,22" fill="' + RED + '"/>' +
    dot(140, 66, 6, GREEN) + '<path d="M140 73 V87 M132 78 H148 M140 87 L134 98 M140 87 L146 98" fill="none" stroke="' + GREEN + '" stroke-width="3.5" stroke-linecap="round"/>';

  /* Summary concept map (400 x 544, Rule 91): four small pictures and the safety line */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 544" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="544" fill="#f8fafc"/>';
    function cell(x, y, stroke, pic, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="174" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>' +
        at(x + 13, y + 8, 1, pic) + B(x + 93, y + 136, vi, en, 21, stroke);
    }
    s += '<rect x="10" y="10" width="380" height="68" rx="14" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      B(200, 36, 'VÙNG MÙ CỦA XE TẢI', 'TRUCK BLIND SPOTS', 21, '#4c1d95');
    s += cell(10, 88, PURPLE, miniCone, "Dựng từ ảnh E'", "Drawn from E'") + cell(204, 88, BLUE, miniLaw, "Phản xạ i' = i", "Reflection i' = i");
    s += cell(10, 270, RED, miniZones, 'Các vùng mù', 'Blind zones') + cell(204, 270, GREEN, miniSafe, 'Chờ ở vỉa hè', 'Wait on pavement');
    s += '<rect x="10" y="454" width="380" height="78" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      B(200, 484, 'Chờ trên vỉa hè, ngoài tầm rẽ!', 'Wait on pavement, outside turn!', 21, GREEN);
    return s + '</svg>';
  })();

  /* Key-point cards (400 x 236): one picture, one short line */
  function kpCard(bg, st, pic, vi, en, extra) {
    return '<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="224" rx="12" fill="' + bg + '" stroke="' + st + '" stroke-width="2.2"/>' +
      at(88, 18, 1.4, pic) + (extra || '') + B(200, 194, vi, en, 21, st) + '</svg>';
  }

  var kpSym = kpCard('#f5f3ff', PURPLE, miniCone, "Tia đi từ E' qua hai mép gương", "Rays from E' past both edges", P(136, 38, "E'", PURPLE, 21) + P(138, 98, 'E', BLUE, 21));
  var kpHigh = kpCard('#fef2f2', RED, miniZones, 'Vùng mù: trước, hai bên, sau', 'Blind: front, sides, rear');
  var kpMutual = kpCard('#eff6ff', BLUE, miniLaw, 'Tia đi được theo cả hai chiều', 'Light can go both ways', P(188, 96, 'i', INK, 21) + P(214, 96, "i'", INK, 21));
  var kpSafe = kpCard('#f0fdf4', GREEN, miniSafe, 'Chờ trên vỉa hè, ngoài tầm rẽ', 'Wait on pavement, off the turn');

  KL.registerLesson({
    id: 'p7-truck-blindspot',
    version: 3,
    minutes: 22,
    summary: {
      vi: 'Vì sao đứng sát xe tải dù thấy rõ cabin, tài xế vẫn có thể không hề nhìn thấy con qua gương?',
      en: 'Why can you stand close to a truck and see its cab clearly, yet remain completely invisible to the driver?'
    },

    terms: [
      { vi: 'vùng mù (điểm mù)', en: 'blind spot', note: { vi: 'khoảng không gian quanh xe mà tài xế không thể thấy trực tiếp lẫn qua các gương chiếu hậu', en: 'space around a vehicle that the driver cannot see directly or through mirrors' } },
      { vi: 'vùng nhìn của gương', en: 'mirror field of view', note: { vi: 'vùng không gian được giới hạn bởi hai tia kẻ từ ảnh ảo mắt E\' đi qua hai mép gương phẳng', en: 'visible wedge bounded by rays from virtual eye image E\' through the mirror edges' } },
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
          vi: 'Con đang đi xe đạp dừng chờ đèn đỏ gần một chiếc xe tải lớn đang bật đèn xi-nhan rẽ phải (số liệu giả sử). Có ba vị trí chờ A, B, C như sơ đồ nhìn từ trên xuống.',
          en: 'You are cycling and stop at a red light near a large truck signalling a right turn (assumed). Three waiting spots A, B, and C are marked on the top-down map.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Góc nhìn từ trên xuống xe tải bật xi-nhan rẽ phải với ba vị trí chờ: A sát đầu xe, B sát hông phải, và C lùi xa trên vỉa hè ngoài tầm rẽ.', en: 'Top-down view of a truck signalling right turn: A ahead of cab, B tight beside right flank, and C back on the pavement outside the turn sweep.' }
        },
        prompt: { vi: 'Trong ba vị trí A, B, C, đứng chờ ở đâu là an toàn nhất khi xe tải chuẩn bị rẽ phải?', en: 'Among spots A, B, and C, which waiting position is safest as the truck prepares to turn right?' },
        options: [
          { text: { vi: 'Vị trí A ngay trước đầu xe để bác tài nhìn xuống', en: 'Spot A right ahead of the cab in direct front view' } },
          { text: { vi: 'Vị trí B sát cửa phụ bên phải cạnh thân xe tải', en: 'Spot B tight beside the right cab door of the truck' } },
          { text: { vi: 'Vị trí C trên vỉa hè, lùi xa ngoài tầm rẽ của xe', en: 'Spot C on the pavement, back outside the turn sweep' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Vị trí C trên vỉa hè!** A ở sát đầu xe và B ở sát hông phải đều nằm trong vùng mù (và sát vòng cua rẽ phải), còn đứng ngay sau đuôi xe cũng nguy hiểm nếu xe lùi. Chờ trên vỉa hè, ngoài tầm rẽ là an toàn nhất.',
          en: '**Spot C on the pavement!** A ahead of the bumper and B beside the right flank sit in blind zones (and the right-turn sweep), while right behind the tail is unsafe if the truck reverses. Waiting on the pavement outside the turn sweep is safest.'
        }
      },

      explore: {
        intro: {
          vi: 'Chạm trực tiếp vào các điểm A, B, C, D trên bản đồ từ trên xuống quanh xe tải để tìm điểm lọt vào nón tia phản xạ của gương phải, rồi so sánh với các vùng mù. Chỉ thử trên hình, không thử cạnh xe thật.',
          en: 'Click markers A, B, C, and D directly on the top-down map around the truck to find which spot enters the right mirror cone, then inspect the blind zones. Try this only on the map, never near a real truck.'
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
            en: 'Combining the law of reflection (Science 7) with line symmetry and angles (Maths 7) lets us draw the exact wedge a truck’s side mirror covers.'
          } },
          { type: 'chain', title: { vi: 'Cách dựng vùng nhìn của gương và vùng khuất cabin cao', en: 'Constructing mirror view and high-cab blind zones' }, items: [
            { svg: picMirrorCone, alt: { vi: 'Lấy điểm E phẩy đối xứng mắt E qua mặt gương phẳng, kẻ hai tia qua hai mép gương tạo thành vùng nhìn xanh.', en: 'Reflect eye E to virtual E prime across the flat mirror; rays through both edges bound the green view cone.' },
              text: { vi: 'Lấy ảnh ảo **E\' đối xứng mắt E** qua mặt gương, kẻ tia qua hai mép gương ra vùng nhìn thấy.', en: 'Reflect eye **E to virtual E\'** across the mirror; rays through both edges bound the visible cone.' } },
            { svg: picHighCab, alt: { vi: 'Tài xế ngồi cao trong cabin xe tải nên phần đầu xe chắn tầm nhìn trực tiếp tạo vùng mù ngay trước cản.', en: 'The truck driver sits high in the cab so the front hood blocks direct sightlines right ahead of the bumper.' },
              text: { vi: 'Tài xế ngồi cao nên **đầu xe và thân xe chắn tia sáng**, tạo vùng mù ngay sát trước và bên hông.', en: 'Sitting high means **the hood and body block sightlines**, leaving blind zones right in front and beside.' } }
          ] },
          { type: 'check', question: { id: 'p7tb-c1', type: 'mcq',
            prompt: { vi: 'Khi mắt tài xế E giữ nguyên vị trí, nếu xoay nhẹ mặt gương chiếu hậu ra phía ngoài thêm một góc nhỏ, vùng nhìn thấy của gương thay đổi thế nào?', en: 'With driver eye E fixed, if the side mirror tilts slightly outward, how does its field of view change?' },
            options: [
              { text: { vi: 'Quét dịch ra ngoài hơn, dải khuất sát xe rộng thêm', en: 'Swings outward, so the blind strip by the truck grows' }, correct: true, feedback: { vi: 'Chuẩn! Khi xoay mặt gương ra ngoài, ảnh ảo E\' cũng dịch theo nên vùng nhìn quét rộng ra làn ngoài nhưng mở rộng thêm dải khuất sát thành xe.', en: 'Spot on! Tilting the mirror outward shifts virtual eye E\' and swings the cone outward, widening the blind strip beside the truck.' } },
              { text: { vi: 'Mở rộng phủ kín cả sát thành xe lẫn làn bên ngoài', en: 'Widens to cover both the truck side and outer lane' }, feedback: { vi: 'Bề rộng gương không tăng nên xoay gương chỉ dịch chuyển góc quét chứ không phủ kín cả hai bên cùng lúc.', en: 'Mirror width stays the same, so tilting shifts the wedge rather than covering both areas at once.' } },
              { text: { vi: 'Giữ nguyên vị trí cũ vì vị trí mắt E không đổi', en: 'Stays fixed because the driver’s eye E did not move' }, feedback: { vi: 'Xoay mặt gương làm đổi pháp tuyến và vị trí ảnh ảo E\', nên hướng tia phản xạ thay đổi rõ rệt.', en: 'Tilting the mirror rotates the normal and shifts virtual image E\', changing the reflected rays.' } },
              { text: { vi: 'Thu hẹp thành một tia thẳng vì gương chỉ phản 1 tia', en: 'Shrinks to one line since mirrors reflect one ray' }, feedback: { vi: 'Gương vẫn có hai mép nên vùng nhìn vẫn là một hình nón, chỉ đổi hướng quét ra ngoài hơn.', en: 'The mirror still has two edges, so the field of view stays a wedge aimed further outward.' } }
            ],
            explain: { vi: 'Xoay mặt gương ra ngoài làm dịch vị trí ảnh ảo E\', khiến vùng nhìn xoay ra ngoài hơn và để lại dải khuất sát thành xe rộng thêm.', en: 'Tilting the mirror outward shifts virtual eye E\', swinging the view cone outward and widening the blind strip beside the truck.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Quy định (EU) 2019/2144:** Xe tải, xe buýt kiểu mới phải có cảnh báo điểm mù; điểm chờ an toàn vẫn là **trên vỉa hè, ngoài tầm rẽ**.',
            en: '**Regulation (EU) 2019/2144:** New truck and bus types need blind-spot alerts; waiting **on the pavement, outside the turn** stays safest.'
          } },
          { type: 'check', question: { id: 'p7tb-c2', type: 'mcq',
            prompt: { vi: 'Mắt hai tài xế cao bằng nhau, cách kính như nhau. Mép dưới kính lái của xe M thấp hơn xe N. Vùng khuất ngay trước đầu xe nào ngắn hơn?', en: 'Two drivers’ eyes are at the same height and distance from the windshield. Truck M’s windshield starts lower than Truck N’s. Which truck has the shorter hidden zone in front?' },
            options: [
              { text: { vi: 'Xe N, vì mép kính cao cho nhìn xa hơn', en: 'Truck N, as a high edge lets you see far' }, feedback: { vi: 'Mép kính cao chắn nhiều hơn các tia nhìn chúc xuống mặt đường.', en: 'A higher edge blocks more of the sightlines that slope down to the road.' } },
              { text: { vi: 'Xe M, vì tia nhìn chạm đường gần hơn', en: 'Truck M, as sightlines land closer in' }, correct: true, feedback: { vi: 'Đúng! Mép kính thấp cho tia nhìn chúc xuống dốc hơn.', en: 'Right! A lower edge lets the sightline slope down more steeply.' } },
              { text: { vi: 'Như nhau, vì mắt hai người cao bằng nhau', en: 'The same, as both eyes are equally high' }, feedback: { vi: 'Tia nhìn đi từ mắt qua mép kính. Mép kính hai xe có cao bằng nhau không?', en: 'The sightline runs from the eye past the windshield edge. Are the edges the same height?' } },
              { text: { vi: 'Không so được, vì thiếu chiều dài thùng', en: 'Unknown, as the box length is missing' }, feedback: { vi: 'Thùng xe nằm phía sau. Tia nhìn ra phía trước có đi qua đó không?', en: 'The box is behind. Does a forward sightline pass through it?' } }
            ],
            explain: { vi: 'Kẻ tia từ mắt qua mép dưới kính lái tới mặt đường. Mép kính thấp thì tia dốc hơn, chạm đường gần xe hơn. Dù vậy, sát đầu xe tải nào cũng có vùng khuất.', en: 'Draw a line from the eye past the lower windshield edge to the road. A lower edge makes it steeper, so it lands closer. Still, every truck has a hidden zone right in front.' }} }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình nhỏ: vùng nhìn xanh dựng từ ảnh E phẩy, tia phản xạ hai bên pháp tuyến, vùng mù đỏ quanh xe tải, và người chờ trên vỉa hè xa vòng rẽ.', en: 'Four small pictures: the green view drawn from E prime, rays on both sides of the normal, red blind zones around a truck, and a person waiting on the pavement away from the turn.' },
          caption: { vi: 'Hiểu quang học gương phẳng và hình học đối xứng để luôn chờ trên vỉa hè, ngoài tầm rẽ của xe lớn.', en: 'Using flat-mirror optics and symmetry geometry to wait safely on the pavement outside a truck’s turning sweep.' }
        },
        keyPoints: [
          { svg: kpSym, alt: { vi: 'Mắt E và ảnh E phẩy ở hai bên gương; hai tia từ E phẩy qua hai mép gương bao lấy vùng nhìn xanh.', en: 'Eye E and image E prime on either side of the mirror; two rays from E prime past its edges bound the green view.' },
            text: { vi: "Dựng vùng gương bằng ảnh ảo E' và hai mép gương.", en: "Draw mirror view from E' through both edges." } },
          { svg: kpHigh, alt: { vi: 'Xe tải nhìn từ trên xuống với các vùng đỏ sát trước, hai bên và sau xe.', en: 'Truck seen from above with red zones close to its front, both sides and rear.' },
            text: { vi: 'Quanh xe tải có vùng khuất sát trước, hông và sau đuôi.', en: 'Trucks have blind zones at the front, sides, and rear.' } },
          { svg: kpMutual, alt: { vi: 'Tia tới và tia phản xạ nằm hai bên pháp tuyến, mũi tên chỉ cả hai chiều.', en: 'Incoming and reflected rays on two sides of the normal, with arrows both ways.' },
            text: { vi: 'Tia phản xạ đi được theo cả hai chiều.', en: 'A reflected ray can travel both ways.' } },
          { svg: kpSafe, alt: { vi: 'Xe tải rẽ phải quét qua vùng đỏ; một người đứng chờ trên vỉa hè xanh, xa vùng đỏ.', en: 'A truck turning right sweeps the red area; a person waits on the green pavement, away from it.' },
            text: { vi: 'Điểm chờ an toàn là trên vỉa hè, ngoài tầm rẽ của xe.', en: 'Wait on the pavement, clear of the truck’s turning sweep.' } }
        ],
        links: [
          { lesson: 'p7-reflection', note: { vi: 'Ôn lại định luật phản xạ ánh sáng và ảnh ảo đối xứng qua gương phẳng (KHTN 7).', en: 'Reviews the law of reflection and virtual mirror images (Science 7).' } },
          { lesson: 'm7-angles', note: { vi: 'Ôn lại cách đo và tính hiệu góc tạo bởi hai tia chung gốc (Toán 7).', en: 'Reviews measuring and subtracting angles between rays (Maths 7).' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7tb-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: { vi: 'Tia sáng từ mắt tài xế tới gương phẳng với góc tới 30 độ rồi phản xạ tới mắt con.', en: 'Light from the driver’s eye meets a flat mirror at a 30-degree angle of incidence and reflects to your eye.' }
            },
            prompt: { vi: 'Tia sáng từ mắt tài xế tới gương với góc tới 30° rồi tới mắt con. Tia từ mắt con đi ngược lại tới đúng điểm đó trên gương thì sao?', en: 'Light from the driver’s eye meets the mirror at a 30° angle of incidence, then reaches your eye. What does light going back from your eye to that same point do?' },
            options: [
              { text: { vi: 'Góc tới 30°, tới đúng mắt tài xế', en: 'Incidence 30°, reaches the driver’s eye' }, correct: true, feedback: { vi: 'Đúng! Góc phản xạ cũng bằng 30°, nên tia đi lại đúng đường cũ.', en: 'Right! The angle of reflection is also 30°, so the light retraces its path.' } },
              { text: { vi: 'Góc tới 30°, bật trở lại mắt con', en: 'Incidence 30°, bounces back to you' }, feedback: { vi: 'Tia chỉ bật thẳng về chỗ cũ khi đi vuông góc với gương.', en: 'Light only bounces straight back when it hits the mirror head-on.' } },
              { text: { vi: 'Góc tới 60°, lệch khỏi mắt tài xế', en: 'Incidence 60°, misses the driver’s eye' }, feedback: { vi: 'Góc tới đo với pháp tuyến. Tia đi theo đúng đường cũ thì góc ấy có đổi không?', en: 'Incidence is measured from the normal. Does it change along the same path?' } },
              { text: { vi: 'Góc tới 30°, xuyên qua mặt gương', en: 'Incidence 30°, passes through the glass' }, feedback: { vi: 'Mặt gương phản xạ ánh sáng tới từ cả hai phía của pháp tuyến.', en: 'The mirror reflects light arriving from either side of the normal.' } }
            ],
            explain: { vi: 'Góc phản xạ bằng góc tới, nên tia đi được theo cả hai chiều trên cùng một đường. Có đường tia chưa chắc tài xế đang nhìn, nên vẫn phải đứng xa xe.', en: 'The angle of reflection equals the angle of incidence, so light can use the same path both ways. A light path does not mean the driver is looking, so still keep well away.' }},

          { id: 'p7tb-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nhìn từ trên xuống, vùng nhìn loe đều từ ảnh E\' qua gương rộng 20 cm. Gương cách E\' 40 cm. Chỗ cách E\' 440 cm, vùng nhìn rộng bao nhiêu xăng-ti-mét?', en: 'Top view: the view fans out evenly from image E\' past a 20 cm wide mirror, 40 cm from E\'. How many centimetres wide is it 440 cm from E\'?' },
            answer: 220, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 200, feedback: { vi: 'Con đang đo từ gương. Vùng nhìn loe ra từ điểm nào?', en: 'You measured from the mirror. From which point does the view fan out?' } },
              { value: 20, feedback: { vi: 'Vùng nhìn không giữ bằng bề rộng gương; nó loe ra theo hai tia.', en: 'The view does not stay as wide as the mirror; it fans out along the two rays.' } }
            ],
            wrongFeedback: { vi: 'Khoảng cách tới E\' lớn gấp mấy lần thì bề rộng cũng lớn gấp bấy nhiêu lần.', en: 'However many times farther from E\', the view is that many times wider.' },
            explain: { vi: 'Hai tia loe ra từ E\' nên bề rộng tỉ lệ với khoảng cách tới E\': x = 20 × 440 : 40 = 220 cm. Ngoài hai tia là vùng mù.', en: 'Both rays fan out from E\', so width is proportional to distance from E\': x = 20 × 440 ÷ 40 = 220 cm. Outside the rays is blind.' } },

          { id: 'p7tb-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng nói: “Xe tải dừng đèn đỏ thì hết vùng mù, vì xe đang đứng yên.” Hùng sai ở đâu?', en: 'Hung says: “A truck stopped at a red light has no blind zone, because it is standing still.” What is wrong?' },
            options: [
              { text: { vi: 'Vùng mù do thân xe che, dừng vẫn còn', en: 'The body causes it, even when stopped' }, correct: true, feedback: { vi: 'Đúng! Thân xe vẫn chắn tia sáng dù bánh xe không lăn.', en: 'Right! The body still blocks light even when the wheels are not turning.' } },
              { text: { vi: 'Vùng mù do máy nổ, tắt máy mới hết', en: 'The engine causes it until switched off' }, feedback: { vi: 'Máy nổ gây tiếng ồn. Thứ gì mới chắn được đường nhìn?', en: 'An engine makes noise. What could block a line of sight?' } },
              { text: { vi: 'Vùng mù do tốc độ, chờ lâu mới hết', en: 'Speed causes it, and it fades slowly' }, feedback: { vi: 'Thử nghĩ: vật nào nằm giữa mắt tài xế và người đứng sát xe?', en: 'Think: what lies between the driver’s eye and someone close to the truck?' } },
              { text: { vi: 'Vùng mù do trời tối, ban ngày thì hết', en: 'Darkness causes it, never in daylight' }, feedback: { vi: 'Ban ngày thân xe có trong suốt không?', en: 'Does the truck’s body turn transparent in daylight?' } }
            ],
            explain: { vi: 'Vùng mù do hình dạng xe và chỗ đặt mắt, gương quyết định. Xe dừng vẫn có vùng mù và có thể đi tiếp bất cứ lúc nào, nên vẫn phải đứng xa.', en: 'Blind zones come from the truck’s shape and where the eye and mirrors are. A stopped truck still has them and may move at any time, so stay well away.' }},

          { id: 'p7tb-p4', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Mai dừng gần bánh trước xe tải, nghĩ: “Mình thấy rõ vỏ gương và cabin, nên bác tài chắc chắn thấy mình.” Dấu hiệu nào mới cho biết bác tài có thể thấy Mai?', en: 'Mai stops near a truck’s front wheel, thinking: “I clearly see the mirror case and the cab, so the driver must see me.” Which sign would really show that the driver can see Mai?' },
            options: [
              { text: { vi: 'Thấy mặt bác tài, trực tiếp hay trong gương', en: 'Seeing the driver’s face, directly or mirrored' }, correct: true, feedback: { vi: 'Đúng! Khi đó mới có đường tia nối hai người. Nhưng bác tài chưa chắc đang nhìn, nên Mai phải lên vỉa hè ngay.', en: 'Right! Only then does a light path link the two. The driver may still not be looking, so Mai must move to the pavement now.' } },
              { text: { vi: 'Thấy đèn xi-nhan đang nháy ở phía mình', en: 'Seeing the indicator flash on her side' }, feedback: { vi: 'Đèn cho biết xe sắp rẽ, không cho biết bác tài có thấy Mai không.', en: 'The indicator says the truck will turn, not whether the driver can see Mai.' } },
              { text: { vi: 'Thấy cả mặt sau vỏ gương và tay nắm cửa', en: 'Seeing the mirror’s back and the door handle' }, feedback: { vi: 'Đó vẫn là vỏ xe. Tia sáng từ đó không đi qua mắt bác tài.', en: 'Those are still truck parts. Light from them does not come by way of the driver’s eyes.' } },
              { text: { vi: 'Thấy cửa kính cabin đang mở hẳn xuống', en: 'Seeing the cab window rolled right down' }, feedback: { vi: 'Kính trong suốt nên mở hay đóng cũng không quyết định việc này.', en: 'Glass is clear, so open or shut does not decide this.' } }
            ],
            explain: { vi: 'Thấy vỏ xe chỉ chứng tỏ có tia từ vỏ xe tới mắt Mai. Thấy mặt bác tài nghĩa là bác có thể thấy Mai, chưa phải là đã thấy. Chỗ này vẫn nguy hiểm: phải lên vỉa hè chờ.', en: 'Seeing the truck only proves light travels from the truck to Mai. Seeing the driver’s face means the driver can see her, not that they have. This spot is still dangerous: wait on the pavement.' }},

          { id: 'p7tb-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Thay gương phẳng rộng 20 cm bằng gương phẳng rộng 30 cm ở cùng chỗ, mắt tài xế không đổi. Vùng nhìn qua gương thay đổi thế nào?', en: 'A 20 cm wide flat mirror is replaced by a 30 cm one in the same place; the driver’s eye does not move. How does the mirror view change?' },
            options: [
              { text: { vi: 'Rộng ra, vì hai tia từ E\' mở góc lớn hơn', en: 'Wider, as the rays from E\' spread more' }, correct: true, feedback: { vi: 'Đúng! Hai mép gương cách xa nhau hơn nên hai tia biên loe rộng hơn.', en: 'Right! The mirror edges are farther apart, so the boundary rays spread more.' } },
              { text: { vi: 'Giữ nguyên, vì mắt tài xế vẫn ở chỗ cũ', en: 'Unchanged, as the eye has not moved' }, feedback: { vi: 'Ảnh E\' đúng là đứng yên. Còn hai mép gương thì sao?', en: 'E\' does stay put. What about the two mirror edges?' } },
              { text: { vi: 'Hẹp lại, vì gương to che bớt đường nhìn', en: 'Narrower, as a big mirror blocks more' }, feedback: { vi: 'Câu này hỏi về phần nhìn thấy trong gương, không phải phần bị vỏ gương che.', en: 'This is about what is seen in the mirror, not what its case covers.' } },
              { text: { vi: 'Phủ kín quanh xe, vì gương đã đủ rộng', en: 'All around, as the mirror is big enough' }, feedback: { vi: 'Hai tia biên vẫn có giới hạn. Phần nằm ngoài hai tia thì sao?', en: 'The boundary rays still set a limit. What about the area outside them?' } }
            ],
            explain: { vi: 'Hai tia biên đi từ E\' qua hai mép gương. Gương rộng hơn thì góc giữa hai tia lớn hơn, nhưng ngoài hai tia vẫn là vùng mù.', en: 'Boundary rays run from E\' past the mirror edges. A wider mirror opens the angle, but the area outside the rays is still blind.' }}
        ]
      },

      apply: {
        intro: {
          vi: 'Đọc số đo hai góc biên (18° và 53°, số liệu giả sử) trên sơ đồ gương phải để tính góc quét và chọn cách đi đường an toàn khi gặp xe tải.',
          en: 'Read the two boundary angles (18° and 53°, assumed) on the right-mirror diagram to compute the view angle and choose safe traffic actions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Sơ đồ nhìn từ trên xuống gương phải xe tải giả sử: tia biên trong hợp thành xe 18 độ, tia biên ngoài hợp thành xe 53 độ.', en: 'Top-down assumed right-mirror sketch: inner boundary ray at 18 degrees to truck wall, outer boundary ray at 53 degrees.' }
        },
        questions: [
          { id: 'p7tb-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Hai tia biên của vùng nhìn nằm cùng một phía của thành xe, hợp với thành xe các góc 18° và 53°. Góc giữa hai tia bằng bao nhiêu độ?', en: 'Both boundary rays of the view lie on the same side of the truck wall, at 18° and 53° to it. What is the angle between the rays in degrees?' },
            answer: 35, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 71, feedback: { vi: 'Hai tia nằm cùng phía thành xe hay ở hai phía?', en: 'Are the rays on the same side of the wall or on opposite sides?' } },
              { value: 18, feedback: { vi: 'Đó là góc của dải mù sát thành xe, chưa phải góc nằm giữa hai tia biên.', en: 'That is the blind strip beside the truck, not the angle between the two rays.' } }
            ],
            wrongFeedback: { vi: 'Tìm trên hình phần góc nằm giữa hai tia xanh.', en: 'Find the angle between the two green rays in the diagram.' },
            explain: { vi: 'Vì hai tia biên nằm cùng phía đường thẳng thành xe nên góc mở vùng thấy là 53° − 18° = 35°; còn dải 18° sát thành xe chính là vùng mù hông.', en: 'Since both boundary rays lie on the same side of the wall line, the mirror’s field of view is 53° − 18° = 35°, leaving an 18° blind wedge beside the wall.' } },

          { id: 'p7tb-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con đạp xe cách đuôi xe tải khoảng 10 m thì xe tải bật xi-nhan phải. Con nên làm gì trước tiên?', en: 'You are cycling about 10 m behind a truck when its right indicator comes on. What should you do first?' },
            options: [
              { text: { vi: 'Bấm chuông rồi đi chậm qua bên phải xe', en: 'Ring the bell, then pass slowly on its right' }, feedback: { vi: 'Bên phải là phía thùng xe sẽ quét vào khi rẽ, đi chậm càng dễ bị kẹt.', en: 'The right is the side the truck sweeps across as it turns; going slowly keeps you there longer.' } },
              { text: { vi: 'Giảm tốc, giữ xa xe, dắt xe lên vỉa hè', en: 'Slow down, keep back, walk to the pavement' }, correct: true, feedback: { vi: 'Đúng! Chờ trên vỉa hè cho tới khi xe tải rẽ xong hẳn.', en: 'Right! Wait on the pavement until the truck has fully turned.' } },
              { text: { vi: 'Vượt bên trái và giữ cách thùng xe 1 m', en: 'Pass on its left, keeping 1 m from the box' }, feedback: { vi: 'Vượt lên là đi dọc thân xe, nơi tài xế khó thấy con.', en: 'Passing takes you along the truck’s side, where the driver can hardly see you.' } },
              { text: { vi: 'Đi chậm ngay sau đuôi xe chờ xe rẽ xong', en: 'Ride slowly right behind it until it turns' }, feedback: { vi: 'Ngay sau đuôi xe tài xế không thấy con, và xe có thể dừng gấp hoặc lùi.', en: 'Right behind, the driver cannot see you, and the truck may brake or reverse.' } }
            ],
            explain: { vi: 'Giảm tốc và giữ xa trước, rồi lên vỉa hè chờ. Đừng đi vào giữa xe tải và lề đường.', en: 'Slow down and keep back first, then wait on the pavement. Never go between the truck and the kerb.' }},

          { id: 'p7tb-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chai nước của con lăn ra lòng đường, cách đầu xe tải đang dừng đèn đỏ khoảng 1 m. Con nên làm gì?', en: 'Your water bottle rolls into the road, about 1 m in front of a truck stopped at a red light. What should you do?' },
            options: [
              { text: { vi: 'Nhặt thật nhanh, vì đèn đỏ còn 30 giây', en: 'Grab it quickly: the light has 30 s left' }, feedback: { vi: 'Sát đầu xe tài xế không thấy con, và đèn có thể đổi khi con đang cúi.', en: 'Right in front, the driver cannot see you, and the light may change while you bend down.' } },
              { text: { vi: 'Ở trên vỉa hè, nhờ người lớn lấy giúp sau', en: 'Stay on the pavement; ask an adult later' }, correct: true, feedback: { vi: 'Đúng! Đợi xe đi hẳn và đường an toàn, người lớn sẽ lấy giúp.', en: 'Right! Once the truck has gone and the road is safe, an adult can get it.' } },
              { text: { vi: 'Vẫy tay cho tài xế thấy rồi mới ra nhặt', en: 'Wave until the driver sees, then get it' }, feedback: { vi: 'Tài xế có thể đang nhìn chỗ khác. Con không chắc được mình đã được thấy.', en: 'The driver may be looking elsewhere. You cannot be sure you were seen.' } },
              { text: { vi: 'Đợi xe tải đi hẳn rồi tự ra đường nhặt', en: 'Wait for it to leave, then fetch it alone' }, feedback: { vi: 'Xe tải đi rồi thì sau nó vẫn còn xe khác đang tới.', en: 'After the truck leaves, other vehicles are still coming.' } }
            ],
            explain: { vi: 'Chai nước mua lại được. Con ở yên trên vỉa hè và nhờ người lớn.', en: 'A bottle can be replaced. Stay on the pavement and ask an adult for help.' }}
        ],
        mission: {
          vi: 'Ở nhà, con hãy đặt một chiếc gương cầm tay phẳng dựng đứng trên bàn, giữ mắt cố định (E), đặt một món đồ chơi nhỏ ở ngoài vùng thấy rồi dịch dần vào cho tới khi thấy nó trong gương và nhận ra vùng nhìn loe ra thế nào nhé. Đừng để gương hắt nắng vào mắt!',
          en: 'At home, stand a small flat mirror upright on a desk, keep your eye fixed (E), and slide a toy from outside the mirror’s view until it appears—notice how the view fans out. Never let the mirror flash sunlight into anyone’s eyes!'
        }
      },

      review: {
        cards: [
          { id: 'p7tb-r1', front: { vi: 'Làm thế nào dùng phép đối xứng để dựng vùng nhìn thấy của một gương chiếu hậu phẳng?', en: 'How do you use symmetry to construct a flat mirror’s field of view?' },
            back: { vi: 'Lấy điểm E\' đối xứng mắt tài xế E qua đường thẳng mặt gương, rồi kẻ hai tia từ E\' đi qua hai mép gương.', en: 'Reflect driver eye E to virtual point E\' across the mirror line, then draw boundary rays from E\' through both edges.' } },
          { id: 'p7tb-r2', front: { vi: 'Vì sao ngay phía trước đầu xe tải lớn vẫn có vùng mù dù kính chắn gió rất rộng?', en: 'Why does a large truck still have a front blind zone despite its wide windshield?' },
            back: { vi: 'Vì tài xế ngồi rất cao trong cabin, phần đầu xe chắn mất đường truyền thẳng của ánh sáng từ khu vực thấp sát cản trước.', en: 'Because the driver sits high in the cab, so the front hood blocks straight sightlines from low spots near the bumper.' } },
          { id: 'p7tb-r3', front: { vi: 'Thấy mặt tài xế trong gương cho biết điều gì mà thấy thân xe tải thì không?', en: 'What does seeing the driver’s face in the mirror tell you that seeing the truck body does not?' },
            back: { vi: 'Có đường tia nối hai mắt, nên tài xế có thể thấy con. Có thể thấy chưa phải là đã thấy: vẫn phải lên vỉa hè chờ.', en: 'A light path joins your eyes, so the driver can see you. Can see is not the same as has seen: still go and wait on the pavement.' } },
          { id: 'p7tb-r4', front: { vi: 'Khi gặp xe tải lớn chuẩn bị rẽ phải, vị trí chờ nào là an toàn nhất?', en: 'When near a large truck preparing to turn right, where is it safest to wait?' },
            back: { vi: 'Đứng trên vỉa hè, lùi xa ngoài tầm quét vòng cua rẽ phải — không đứng sát đầu, sát hông hay sát đuôi xe.', en: 'Wait on the pavement, back outside the right-turn sweep — never near the front, side, or rear.' } },
          { id: 'p7tb-r5', front: { vi: 'Nếu làm rơi đồ gần một chiếc xe tải đang nổ máy dừng đèn đỏ, con cần làm gì?', en: 'What should you do if you drop an item near a running truck stopped at a red light?' },
            back: { vi: 'Đứng yên trên vỉa hè, tuyệt đối không bước sát xe để nhặt; nhờ người lớn hỗ trợ sau khi xe đã đi qua hẳn.', en: 'Stay on the pavement and never step near the truck; ask an adult for help once the truck has completely passed.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

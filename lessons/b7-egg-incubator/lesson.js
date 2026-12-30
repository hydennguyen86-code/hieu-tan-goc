/* b7-egg-incubator — Máy ấp trứng gà giữ gìn sự sống ra sao? (Vòng 2)
 * Liên môn: KHTN 7 (Sinh trưởng, phát triển và sinh sản ở động vật — KNTT) × Toán 7 (Biểu đồ đoạn thẳng, tính ngày lịch).
 * Nguồn tham khảo: FAO — Small-scale poultry production (E.B. Sonaiya & S.E.J. Swan, 2004, Chapter 5: Incubation and Hatching),
 *   SGK KHTN 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 79: thống nhất quy ước ngày đặt trứng là ngày 0 ("14 ngày sau 3/3", "18 ngày sau 5/4", "21 ngày sau 5/4").
 * Luật 72: cân bằng độ dài lựa chọn, không có lựa chọn vô lý.
 * Luật 77: mọi hình dùng viewBox 400, chữ Việt cỡ 21 (17,85 px >= 17,5 px).
 * Không dùng tỉ lệ nở % (tách hẳn b7-seed-germination).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', TEAL = '#0f766e';
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var enFs = opts.enSize || Math.max(18, Math.round(fs * 0.86));
    var gap = opts.gap || Math.max(25, Math.ceil(fs * 1.15));
    var a = opts.anchor || 'middle';
    var w = opts.weight || 700;
    var f = opts.fill || INK;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + f + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + enFs + '" font-weight="600" fill="' + f + '">' + en + '</text>' +
      '</g>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Egg outline, blunt end up; (x, y) = centre, 72 wide and 98 tall */
  function eggPath(x, y) {
    return 'M' + x + ' ' + (y - 46) + ' C' + (x + 22) + ' ' + (y - 46) + ' ' + (x + 36) + ' ' + (y - 28) + ' ' + (x + 36) + ' ' + (y - 6) +
      ' C' + (x + 36) + ' ' + (y + 22) + ' ' + (x + 18) + ' ' + (y + 52) + ' ' + x + ' ' + (y + 52) +
      ' C' + (x - 18) + ' ' + (y + 52) + ' ' + (x - 36) + ' ' + (y + 22) + ' ' + (x - 36) + ' ' + (y - 6) +
      ' C' + (x - 36) + ' ' + (y - 28) + ' ' + (x - 22) + ' ' + (y - 46) + ' ' + x + ' ' + (y - 46) + ' Z';
  }
  function egg(x, y, fill) { return '<path d="' + eggPath(x, y) + '" fill="' + (fill || '#fef3c7') + '" stroke="' + AMBER + '" stroke-width="2.5"/>'; }
  /* Egg cut open with its air cell at the blunt end. stage 1: tiny embryo, 2: larger embryo, 3: chick nearly filling the shell */
  function eggCut(x, y, stage) {
    var s = egg(x, y, '#fffbeb') +
      '<path d="M' + (x - 30) + ' ' + (y - 26) + ' Q' + x + ' ' + (y - 17) + ' ' + (x + 30) + ' ' + (y - 26) + ' C' + (x + 24) + ' ' + (y - 39) + ' ' + (x + 13) + ' ' + (y - 45) + ' ' + x + ' ' + (y - 45) + ' C' + (x - 13) + ' ' + (y - 45) + ' ' + (x - 24) + ' ' + (y - 39) + ' ' + (x - 30) + ' ' + (y - 26) + ' Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>';
    function vessels(k) {
      return '<path d="M' + x + ' ' + (y + 10) + ' q' + (-8 * k) + ' ' + (-10 * k) + ' ' + (-15 * k) + ' ' + (-8 * k) + ' M' + x + ' ' + (y + 10) + ' q' + (9 * k) + ' ' + (-8 * k) + ' ' + (15 * k) + ' ' + (-5 * k) + ' M' + x + ' ' + (y + 10) + ' q' + (-6 * k) + ' ' + (9 * k) + ' ' + (-12 * k) + ' ' + (10 * k) + ' M' + x + ' ' + (y + 10) + ' q' + (8 * k) + ' ' + (7 * k) + ' ' + (12 * k) + ' ' + (11 * k) + '" fill="none" stroke="' + RED + '" stroke-width="1.8" stroke-linecap="round"/>';
    }
    if (stage < 3) s += '<circle cx="' + x + '" cy="' + (y + 12) + '" r="' + (stage === 1 ? 24 : 26) + '" fill="#fcd34d"/>';
    if (stage === 1) s += vessels(1) + '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="4.5" ry="3.5" fill="#991b1b"/>';
    if (stage === 2) s += vessels(1.5) + '<path d="M' + (x - 8) + ' ' + (y - 4) + ' Q' + (x + 18) + ' ' + (y + 2) + ' ' + (x + 6) + ' ' + (y + 26) + ' Q' + (x - 2) + ' ' + (y + 32) + ' ' + (x - 7) + ' ' + (y + 23) + ' Q' + (x + 3) + ' ' + (y + 14) + ' ' + (x - 6) + ' ' + (y + 11) + ' Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>' +
      '<circle cx="' + (x - 4) + '" cy="' + (y + 2) + '" r="10" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/><circle cx="' + (x - 7) + '" cy="' + (y + 1) + '" r="3" fill="' + INK + '"/>';
    if (stage === 3) s += '<path d="M' + (x - 28) + ' ' + (y + 6) + ' C' + (x - 28) + ' ' + (y - 14) + ' ' + (x + 28) + ' ' + (y - 14) + ' ' + (x + 28) + ' ' + (y + 6) + ' C' + (x + 28) + ' ' + (y + 26) + ' ' + (x + 14) + ' ' + (y + 46) + ' ' + x + ' ' + (y + 46) + ' C' + (x - 14) + ' ' + (y + 46) + ' ' + (x - 28) + ' ' + (y + 26) + ' ' + (x - 28) + ' ' + (y + 6) + ' Z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y - 7) + '" r="13" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><path d="M' + (x + 1) + ' ' + (y - 18) + ' L' + (x + 7) + ' ' + (y - 27) + ' L' + (x + 12) + ' ' + (y - 18) + ' Z" fill="#ea580c"/><circle cx="' + (x + 12) + '" cy="' + (y - 10) + '" r="2.6" fill="' + INK + '"/>' +
      '<path d="M' + (x - 20) + ' ' + (y + 8) + ' Q' + (x - 2) + ' ' + (y + 14) + ' ' + (x - 6) + ' ' + (y + 34) + ' Q' + (x - 20) + ' ' + (y + 28) + ' ' + (x - 20) + ' ' + (y + 8) + ' Z" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>';
    return s;
  }
  /* Thermometer without numbers; (x, y) = top, 78 tall; level 0..1 */
  function thermo(x, y, level, col) {
    var h = 48 * level;
    return '<rect x="' + (x - 6) + '" y="' + y + '" width="12" height="62" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 67) + '" r="11" fill="' + col + '" stroke="#475569" stroke-width="2"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y + 58 - h) + '" width="6" height="' + (h + 6) + '" fill="' + col + '"/>';
  }
  /* Icons for the summary and key points; (x, y) = centre, about 96 × 60 */
  function icoHeat(x, y) { return '<g transform="translate(' + (x - 20) + ' ' + (y - 30) + ') scale(0.78)">' + thermo(0, 0, 0.6, GREEN) + '</g>' + '<g transform="translate(' + (x + 18) + ' ' + (y - 1) + ') scale(0.6)">' + egg(0, 0) + '</g>'; }
  function icoTurn(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(90) scale(0.56)">' + egg(0, 0) + '</g>' +
      '<path d="M' + (x - 38) + ' ' + (y + 8) + ' C' + (x - 40) + ' ' + (y - 40) + ' ' + (x + 36) + ' ' + (y - 42) + ' ' + (x + 38) + ' ' + (y + 2) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/><polygon points="' + (x + 39) + ',' + (y + 14) + ' ' + (x + 30) + ',' + (y - 1) + ' ' + (x + 47) + ',' + (y - 2) + '" fill="' + GREEN + '"/>';
  }
  function icoCandle(x, y) {
    return '<polygon points="' + (x - 24) + ',' + (y - 7) + ' ' + (x - 24) + ',' + (y + 7) + ' ' + (x + 20) + ',' + (y + 26) + ' ' + (x + 20) + ',' + (y - 26) + '" fill="#fde68a" fill-opacity="0.8"/><rect x="' + (x - 58) + '" y="' + (y - 6) + '" width="24" height="12" rx="3" fill="#475569"/><polygon points="' + (x - 35) + ',' + (y - 6) + ' ' + (x - 24) + ',' + (y - 11) + ' ' + (x - 24) + ',' + (y + 11) + ' ' + (x - 35) + ',' + (y + 6) + '" fill="#64748b"/>' +
      '<g transform="translate(' + (x + 28) + ' ' + (y - 2) + ') scale(0.58)">' + egg(0, 0, '#fed7aa') + '<path d="M0 6 q-10 -14 -20 -12 M0 6 q10 -12 20 -6 M0 6 q-8 12 -16 14 M0 6 q10 8 15 16" fill="none" stroke="' + RED + '" stroke-width="3"/><circle cx="0" cy="6" r="6" fill="#991b1b"/></g>';
  }
  function icoHatch(x, y) {
    return '<circle cx="' + x + '" cy="' + (y - 12) + '" r="17" fill="#fde047" stroke="#a16207" stroke-width="2"/><circle cx="' + (x - 6) + '" cy="' + (y - 15) + '" r="2.6" fill="' + INK + '"/><circle cx="' + (x + 6) + '" cy="' + (y - 15) + '" r="2.6" fill="' + INK + '"/><polygon points="' + (x - 5) + ',' + (y - 9) + ' ' + (x + 5) + ',' + (y - 9) + ' ' + x + ',' + (y - 2) + '" fill="#ea580c"/>' +
      '<path d="M' + (x - 27) + ' ' + (y + 2) + ' L' + (x - 17) + ' ' + (y + 9) + ' L' + (x - 9) + ' ' + (y + 1) + ' L' + x + ' ' + (y + 9) + ' L' + (x + 9) + ' ' + (y + 1) + ' L' + (x + 17) + ' ' + (y + 9) + ' L' + (x + 27) + ' ' + (y + 2) + ' C' + (x + 26) + ' ' + (y + 20) + ' ' + (x + 14) + ' ' + (y + 31) + ' ' + x + ' ' + (y + 31) + ' C' + (x - 14) + ' ' + (y + 31) + ' ' + (x - 26) + ' ' + (y + 20) + ' ' + (x - 27) + ' ' + (y + 2) + ' Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }

  /* Hook (viewBox 400×246): both plans start on side X; the side at day's end stays a question */
  function figHook() {
    function card(x, vi, en) {
      var m = x + 86;
      return '<rect x="' + x + '" y="68" width="172" height="166" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' + T(m, 98, vi, en, { size: 21, weight: 800, fill: BLUE }) +
        '<g transform="translate(' + (m - 46) + ' 180) scale(0.82)">' + egg(0, 0) + '</g><text x="' + (m - 46) + '" y="188" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">X</text>' +
        '<path d="M' + (m - 9) + ' 180 H' + (m + 5) + '" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/><path d="M' + (m + 14) + ' 180 L' + (m + 3) + ' 173 V187 Z" fill="' + BLUE + '"/>' +
        '<g transform="translate(' + (m + 48) + ' 180) scale(0.82)">' + egg(0, 0, '#ffffff') + '</g><text x="' + (m + 48) + '" y="188" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">?</text>';
    }
    return svgWrap(400, 246, T(200, 28, 'Đảo tay: 3 lần hay 4 lần/ngày?', 'Hand-turn: 3 or 4 times/day?', { size: 21, weight: 800, fill: INK }) +
      card(20, '3 lần/ngày', '3 turns/day') + card(208, '4 lần/ngày', '4 turns/day'));
  }

  /* Why 1 (viewBox 400×230): three eggs with thermometers, no numbers */
  function figWhyTemp() {
    function card(x, bg, col, level, shell, vi, en) {
      return '<rect x="' + x + '" y="62" width="122" height="158" rx="12" fill="' + bg + '" stroke="' + col + '" stroke-width="2.5"/>' + thermo(x + 28, 74, level, col) +
        '<g transform="translate(' + (x + 80) + ' 114) scale(0.82)">' + egg(0, 0, shell) + '</g>' + T(x + 61, 184, vi, en, { size: 21, weight: 800, fill: col });
    }
    return svgWrap(400, 230, T(200, 28, 'Phôi cần dải nhiệt ổn định', 'Embryos need steady warmth', { size: 21, weight: 800, fill: INK }) +
      card(10, '#eff6ff', BLUE, 0.3, '#e0f2fe', 'Nguội nhẹ', 'Mild cool') +
      card(139, '#f0fdf4', GREEN, 0.55, '#fef3c7', 'Ấm đều', 'Steady') +
      card(268, '#fef2f2', RED, 1, '#fca5a5', 'Quá nóng', 'Too hot'));
  }

  /* Why 2 (viewBox 400×232): three eggs cut open, same size, air cell at the blunt end */
  function figWhyCycle() {
    return svgWrap(400, 232, T(200, 28, 'Phôi lớn dần trong vỏ', 'The embryo grows in its shell', { size: 21, weight: 800, fill: INK }) +
      [[70, 1, 'Đầu kỳ', 'Early'], [200, 2, 'Giữa kỳ', 'Middle'], [330, 3, 'Cuối kỳ', 'Late']].map(function (a) {
        return '<g transform="translate(' + a[0] + ' 118) scale(1.1)">' + eggCut(0, 0, a[1]) + '</g>' + T(a[0], 200, a[2], a[3], { size: 21, weight: 700, fill: INK });
      }).join(''));
  }

  /* Connect: Biểu đồ đoạn thẳng nhật ký nhiệt độ máy ấp 6 ngày. 26 units per degree, axis at 34 °C, days 58 apart.
   * One colour for every point; labels sit clear of the line (days 2, 3, 5 below, days 1, 4, 6 above). */
  function figConnect() {
    function py(t) { return +(266 - (t - 34) * 26).toFixed(1); }
    function swap(x, y, vi, en, size, fill) {   // a number in the same place in each language: 37,5 / 37.5
      var a = ' x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + fill + '">';
      return '<g class="bi-svg"><text class="vi"' + a + vi + '</text><text class="en en-swap"' + a + en + '</text></g>';
    }
    var pts = [[56, 37.5], [114, 36.2], [172, 37.4], [230, 40.5], [288, 37.5], [346, 37.6]];
    var s = [
      T(200, 26, 'Nhiệt độ 6 ngày đầu (giả định)', 'First 6 days of heat (sample)', { size: 21, weight: 800, fill: INK }),
      '<line x1="26" y1="' + py(37.5) + '" x2="374" y2="' + py(37.5) + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6 4"/>',
      '<path d="M26 78 V266 H374" fill="none" stroke="#64748b" stroke-width="2"/>',
      '<polyline points="' + pts.map(function (p) { return p[0] + ',' + py(p[1]); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>'
    ];
    pts.forEach(function (p, i) {
      var below = i === 1 || i === 2 || i === 4;
      s.push('<circle cx="' + p[0] + '" cy="' + py(p[1]) + '" r="6" fill="' + BLUE + '" data-temp="' + p[1] + '"/>');
      s.push(swap(p[0] + (i === 2 ? 16 : 0), +(py(p[1]) + (below ? 30 : -14)).toFixed(1), String(p[1]).replace('.', ','), String(p[1]), 21, BLUE));
      s.push(swap(p[0], 292, 'N' + (i + 1), 'D' + (i + 1), 21, INK));
    });
    s.push('<line x1="62" y1="319" x2="108" y2="319" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>');
    s.push(T(120, 326, 'Cần giữ 37,5 °C', 'Target 37.5 °C', { size: 21, weight: 700, fill: GREEN, anchor: 'start' }));
    return svgWrap(400, 362, s.join(''));
  }

  /* Summary map (viewBox 400×332): 2 × 2 cards, each with a drawn icon */
  function figSummaryMap() {
    function cell(x, y, bg, col, icon, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="180" height="126" rx="12" fill="' + bg + '" stroke="' + col + '" stroke-width="2.5"/>' + icon(x + 90, y + 42) + T(x + 90, y + 92, vi, en, { size: 21, weight: 800, fill: col });
    }
    return svgWrap(400, 332, T(200, 26, 'Bốn trụ cột chăm sóc trứng ấp', 'Four pillars of egg care', { size: 21, weight: 800, fill: INK }) +
      cell(14, 62, '#eff6ff', BLUE, icoHeat, 'Giữ nhiệt đều', 'Steady heat') + cell(206, 62, '#f0fdf4', GREEN, icoTurn, 'Đảo đúng lịch', 'Turn on time') +
      cell(14, 198, '#fffbeb', AMBER, icoCandle, 'Soi lọc phôi', 'Candle eggs') + cell(206, 198, '#f0fdfa', TEAL, icoHatch, 'Chờ ngày nở', 'Hatching stage'));
  }

  /* Key point card (viewBox 400×108): icon on the left, a few words on the right */
  function figKp(accent, bg, icon, vi, en) {
    return svgWrap(400, 108, '<rect x="8" y="8" width="384" height="92" rx="14" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      icon(78, 54) + T(260, 48, vi, en, { size: 21, weight: 800, fill: INK }));
  }

  KL.registerLesson({
    id: 'b7-egg-incubator',
    version: 4,
    minutes: 30,
    summary: q(
      'Một máy ấp trứng gà cần giữ nhiệt độ, độ ẩm, lịch đảo trứng và soi phôi thế nào trong 21 ngày để phôi phát triển khoẻ mạnh?',
      'How does a chicken egg incubator control warmth, humidity, turning, and candling across 21 days so embryos grow safely?'
    ),
    /* Luật 52: định nghĩa trung tính, không lộ đáp án hook hay câu hỏi */
    terms: [
      { vi: 'phôi gà', en: 'chick embryo', note: q('cơ thể gà con đang hình thành bên trong quả trứng được thụ tinh khi có điều kiện ấp phù hợp', 'developing baby chick inside a fertilised egg under proper incubation conditions') },
      { vi: 'đảo trứng', en: 'egg turning', note: q('thay đổi mặt nằm hoặc góc nghiêng của quả trứng trong máy ấp theo lịch đều đặn hằng ngày', 'changing the resting side or tilt of incubating eggs on a regular daily schedule') },
      { vi: 'soi trứng', en: 'egg candling', note: q('chiếu đèn sáng vào đầu to của trứng trong phòng tối để quan sát trạng thái bên trong vỏ', 'shining a bright light through the blunt end in a dark room to inspect inside the shell') },
      { vi: 'khẽ mỏ', en: 'pipping', note: q('thời điểm gà con dùng răng trứng mổ lỗ nhỏ đầu tiên trên vỏ trước khi tách vỏ chui ra', 'the moment a chick pokes its first small hole in the shell before exiting') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Hướng dẫn soi trứng gà ngày 7 bằng đèn pin điện thoại', 'How to candle chicken eggs on Day 7 with a phone light (Vietnamese)'), url: search('hướng dẫn soi trứng gà ấp ngày 7 ngày 14') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Kỹ thuật ấp trứng gà: nhiệt độ, độ ẩm và đảo trứng', 'Chicken egg incubation: temperature, humidity, and turning (Vietnamese)'), url: search('kỹ thuật ấp trứng gà nhiệt độ 37.5 đảo trứng ngày 18') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chicken embryo development and egg candling day 1 to 21 (tiếng Anh)', 'Chicken embryo development and egg candling day 1 to 21 (English)'), url: search('chicken egg candling day 7 day 14 incubation science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bác Năm đánh dấu một mặt vỏ trứng là X, mặt kia là O để đảo trứng bằng tay trong máy ấp nhỏ. Vì sao tài liệu khuyến cáo đảo trứng 3 lần (hoặc 5 lần — số lẻ) mỗi ngày thay vì 4 lần (số chẵn)?',
          'Farmer Nam marks X on one side of each egg and O on the other for hand-turning. Why do guides recommend turning 3 or 5 times (an odd number) per day instead of 4 times (even)?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai cách đảo trứng mỗi ngày: 3 lần và 4 lần, đều bắt đầu từ mặt X, mặt cuối ngày là dấu hỏi.', 'Two daily turning plans, 3 times and 4 times, both starting on side X; the side at day\'s end is a question mark.')
        },
        prompt: q('Lợi ích chính của việc đảo trứng một số LẺ lần mỗi ngày (như 3 hoặc 5 lần) là gì?', 'What is the main advantage of turning eggs an ODD number of times daily (such as 3 or 5)?'),
        options: [
          { text: q('Giúp phôi được đảo đủ hai mặt nên lớn nhanh gấp đôi.', 'It turns both sides so the embryo grows twice as fast.') },
          { text: q('Giúp trứng đổi mặt nằm mỗi đêm để phôi không dính vào màng vỏ.', 'It alternates the egg’s overnight resting side so embryos do not stick.') },
          { text: q('Giúp rút ngắn thời gian ấp trứng gà từ 21 ngày xuống còn 14 ngày.', 'It shortens chicken egg incubation from 21 days down to 14 days.') },
          { text: q('Giúp làm ấm lõi trứng nhanh hơn so với cách đảo trứng 4 lần chẵn.', 'It warms the egg centre faster than turning an even 4 times daily.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Ban đêm là khoảng nghỉ dài nhất không đảo trứng; đảo số lẻ lần (3 hoặc 5) làm trứng luân phiên nằm mặt X rồi mặt O qua từng đêm để phôi không dính vỏ.',
          'Spot on! Night is the longest gap without turning; an odd count (3 or 5) alternates which side rests down each night so embryos do not stick.'
        )
      },
      explore: {
        intro: q(
          'Bật đèn soi từng quả trứng trong khay sau 7 ngày và sau 14 ngày, quan sát hình ảnh bên trong vỏ rồi tự chọn Giữ lại hay Loại bỏ cho từng quả.',
          'Candle each egg in the tray after 7 days and after 14 days, inspect the image inside the shell, and decide whether to Keep or Remove each egg.'
        ),
        widget: 'b7-egg-incubator/candling-lab',
        tasks: [
          { id: 'inspect-days', auto: true, text: q('Chuyển xem cả mốc sau 7 ngày và sau 14 ngày, đồng thời soi ít nhất 4 quả trứng.', 'Inspect both the 7-day and 14-day views and candle at least 4 eggs.') },
          { id: 'sort-bad-eggs', auto: true, text: q('Tự phân loại đúng: loại bỏ 2 quả hỏng và giữ lại ít nhất 2 quả phôi sống.', 'Sort accurately: remove the 2 bad eggs and keep at least 2 healthy eggs.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt ổn định và phôi lớn dần trong kỳ ấp', 'Steady warmth and a growing embryo'),
            items: [
              {
                svg: figWhyTemp(),
                alt: q('Ba quả trứng cạnh nhiệt kế: nguội nhẹ, ấm đều và quá nóng.', 'Three eggs beside thermometers: mildly cool, steadily warm and too hot.'),
                text: q('Phôi cần nhiệt ổn định; quá nóng hại phôi nhanh hơn nguội nhẹ.', 'Embryos need steady warmth; overheating harms faster than brief cooling.')
              },
              {
                svg: figWhyCycle(),
                alt: q('Ba quả trứng cắt dọc: phôi nhỏ, phôi lớn hơn, rồi gà con gần kín vỏ, đầu hướng về túi khí.', 'Three eggs cut open: a small embryo, a larger one, then a chick nearly filling the shell, head towards the air cell.'),
                text: q('Kỳ ấp khoảng 21 ngày: phôi lớn dần; cuối kỳ gà con xoay đầu về phía túi khí.', 'Over about 21 days the embryo grows; near the end the chick turns its head to the air cell.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'FAO: Gà ấp ~21 ngày. An toàn: máy có điện và nước — chỉnh cùng người lớn, rửa tay xà phòng sau khi cầm trứng, gà.',
              'FAO: ~21-day hatch. Safety: electricity meets water — adjust with an adult and wash hands with soap after touching eggs or chicks.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7ei-w1',
              type: 'mcq',
              prompt: q('Vì sao khi soi trứng thấy quả có vòng máu đỏ tách rời (phôi đã chết), người ấp cần lấy quả đó ra sớm?', 'Why should an egg showing a detached red blood ring (dead embryo) be removed promptly from the incubator?'),
              options: [
                { text: q('Vì trứng hỏng dễ phân hủy, sinh vi khuẩn lây nhiễm sang trứng khoẻ.', 'Because dead eggs rot and spread harmful bacteria to healthy eggs.'), correct: true, feedback: q('Chính xác! Môi trường ấm làm trứng chết phân hủy nhanh; lấy sớm giúp máy ấp sạch và an toàn cho phôi khoẻ.', 'Correct! Warm air decomposes dead eggs quickly; removing them protects healthy embryos.') },
                { text: q('Vì trứng hỏng hút cạn hơi ẩm trong máy làm trứng khác khô.', 'Because dead eggs absorb all incubator humidity and dry other eggs.'), feedback: q('Trứng hỏng không hút cạn hơi ẩm; nguy cơ thật là bị vi khuẩn phân hủy, sinh khí và dễ vỡ làm bẩn cả khay.', 'Dead eggs do not drain humidity; the real danger is bacterial spoilage, gas buildup, and contamination.') },
                { text: q('Vì phôi chết vẫn tiếp tục lớn chậm rồi nở ra gà con yếu ở ngày 21.', 'Because a dead embryo keeps growing slowly into a weak chick later.'), feedback: q('Vòng máu đỏ nghĩa là phôi đã ngừng sống hẳn, không thể nở nữa nên cần loại bỏ sớm.', 'A blood ring means the embryo is already dead and cannot hatch, so remove it.') },
                { text: q('Vì trứng hỏng cản luồng gió làm nhiệt độ cả máy tăng vượt 40 °C.', 'Because spoiled eggs block airflow and push incubator heat past 40 °C.'), feedback: q('Một quả trứng hỏng không làm máy tăng quá nhiệt; lý do phải bỏ là tránh thối vỡ và nhiễm khuẩn cho cả khay.', 'A dead egg does not overheat the incubator; removing it prevents rotting and bacterial contamination.') }
              ],
              explain: q('Trong môi trường ấm của máy ấp, trứng chết dễ bị vi khuẩn phân hủy, sinh khí và có thể vỡ làm lây nhiễm cho các quả trứng khoẻ.', 'In a warm incubator, dead eggs quickly decay with bacteria and gas, risking contamination of healthy eggs.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bốn ô có hình: nhiệt kế cạnh trứng, mũi tên đảo trứng, đèn soi trứng, gà con chui ra khỏi vỏ.', 'Four picture cards: a thermometer by an egg, a turning arrow, a torch on an egg, a chick coming out of its shell.')
        },
        keyPoints: [
          {
            svg: figKp(BLUE, '#eff6ff', icoHeat, 'Giữ nhiệt độ ổn định', 'Keep heat steady'),
            alt: q('Nhiệt kế đặt cạnh quả trứng.', 'A thermometer beside an egg.'),
            text: q('Theo dõi nhiệt độ ổn định suốt kỳ ấp.', 'Monitor steady heat throughout incubation.')
          },
          {
            svg: figKp(GREEN, '#f0fdf4', icoTurn, 'Đảo trứng đúng lịch', 'Turn on schedule'),
            alt: q('Quả trứng nằm ngang và mũi tên vòng chỉ việc đảo trứng.', 'An egg on its side with a curved arrow showing it being turned.'),
            text: q('Đảo trứng đúng lịch trong kỳ ấp.', 'Turn eggs on schedule during incubation.')
          },
          {
            svg: figKp(AMBER, '#fffbeb', icoCandle, 'Soi trứng, chờ gà nở', 'Candle, wait to hatch'),
            alt: q('Đèn pin chiếu vào quả trứng, thấy phôi và mạch máu bên trong.', 'A torch shines on an egg, showing the embryo and its vessels.'),
            text: q('Soi lọc trứng hỏng và để gà tự tách vỏ.', 'Candle out bad eggs and let chicks hatch naturally.')
          }
        ],
        links: [
          {
            lesson: 'b7-reproduction',
            note: q('Ôn lại bài Sinh sản ở sinh vật (KHTN 7) về thụ tinh và hình thành phôi.', 'Review Reproduction in Living Things (Science 7) on fertilisation and embryos.')
          },
          {
            lesson: 'b7-growth',
            note: q('Ôn lại bài Sinh trưởng và phát triển ở sinh vật (KHTN 7) về ảnh hưởng của nhiệt độ.', 'Review Growth and Development (Science 7) on how temperature affects growth.')
          }
        ]
      },
      /* Luật 59: dừng đảo sau 18 ngày chỉ hỏi ở p2 (chuỗi Vì sao không nói trước); p3 tính mốc soi trứng lần 2 (14 ngày sau 3/3 = 17/3);
       * p4 thay bằng ý mới hoàn toàn (lỗ khí trên vỏ trứng & hô hấp phôi) */
      practice: {
        questions: [
          {
            id: 'b7ei-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Biểu đồ đoạn thẳng nhiệt độ máy ấp 6 ngày đầu: ngày 1 là 37,5 °C, ngày 2 tụt 36,2 °C, ngày 3 là 37,4 °C, ngày 4 vọt 40,5 °C, ngày 5 là 37,5 °C, ngày 6 là 37,6 °C.', 'Line chart of incubator temperatures for days 1–6: day 1 37.5 °C, day 2 36.2 °C, day 3 37.4 °C, day 4 40.5 °C, day 5 37.5 °C, day 6 37.6 °C.')
            },
            prompt: q('Xem nhiệt độ máy ấp 6 ngày đầu (giả định). Mức cần giữ là 37,5 °C. Ngày nào nguy hiểm nhất cho phôi, và vì sao?', 'Look at the incubator temperatures for days 1–6 (sample). The target is 37.5 °C. Which day was most dangerous for the embryos, and why?'),
            options: [
              { text: q('Ngày 4, vì nhiệt độ cao hơn mức cần giữ tới 3 °C', 'Day 4, as it ran a full 3 °C above the target level'), correct: true, feedback: q('Chính xác! 40,5 − 37,5 = 3 °C. Lệch nhiều nhất, lại lệch về phía nóng nên hại phôi nhất.', 'Correct! 40.5 − 37.5 = 3 °C. It is the largest gap, and on the hot side, which harms embryos most.') },
              { text: q('Ngày 2, vì chỉ cần xuống dưới 37 °C là phôi chết ngay', 'Day 2, as any dip under 37 °C kills the embryos at once'), feedback: q('Ngày 2 lệch 1,3 °C về phía nguội. Phôi chịu được nguội nhẹ ngắn, như khi gà mẹ rời ổ đi ăn.', 'Day 2 was 1.3 °C too cool. Embryos stand brief mild cooling, as when a hen leaves to eat.') },
              { text: q('Ngày 6, vì nhiệt độ hôm đó còn đang tăng dần', 'Day 6, as the temperature was still creeping up'), feedback: q('Ngày 6 chỉ cao hơn mức cần giữ 0,1 °C, vẫn an toàn.', 'Day 6 was only 0.1 °C above the target, which is still safe.') },
              { text: q('Như nhau, vì trung bình 6 ngày khoảng 37,8 °C', 'All equal, as the 6-day mean is about 37.8 °C'), feedback: q('Số trung bình che mất ngày nóng nhất. Con nhìn từng điểm trên biểu đồ.', 'The mean hides the hottest day. Look at each point on the graph.') }
            ],
            explain: q('Ngày 4 lên 40,5 °C, cao hơn mức cần giữ 3 °C. Các ngày khác lệch nhiều nhất 1,3 °C.', 'Day 4 reached 40.5 °C, 3 °C above the target. The other days were off by at most 1.3 °C.')
            },
          {
            id: 'b7ei-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh đặt trứng gà vào máy sáng 3/3 (ngày 0) và định đảo trứng đều tới hết ngày 23/3 để phôi không dính vỏ. Kế hoạch sai ở điểm nào?', 'Minh sets chicken eggs on March 3 (day 0) and plans to keep turning them through March 23 so embryos do not stick. What is wrong with the plan?'),
            options: [
              { text: q('Cần dừng đảo sau 18 ngày để gà con ổn định vị trí chuẩn bị nở.', 'Stop turning after 18 days so chicks settle into hatching position.'), correct: true, feedback: q('Chính xác! Trong 3 ngày cuối trước khi nở, tiếp tục xoay trứng làm gà con mất phương hướng khi chuẩn bị mổ vỏ.', 'Correct! Turning during the final 3 days disorients chicks trying to get into hatching position.') },
              { text: q('Cần dừng đảo ngay sau 7 ngày ấp kể từ lần soi trứng đầu tiên.', 'Stop turning right after 7 days following the first candling check.'), feedback: q('Sau 7 ngày phôi vẫn lớn nhanh và cần đảo đều; mốc dừng đảo muộn hơn.', 'After 7 days the embryo is still growing fast and needs regular turning; the stop point is later.') },
              { text: q('Cần đảo trứng cả ở ngày thứ 21 kể cả khi gà con đang khẽ mỏ.', 'Keep turning even on day 21 while chicks are already pipping.'), feedback: q('Đảo trứng khi gà đang khẽ mỏ rất nguy hiểm; cần dừng đảo sớm hơn vài ngày.', 'Turning eggs during pipping is very dangerous; you must stop turning several days earlier.') },
              { text: q('Không cần đảo ngày nào cả miễn máy giữ nhiệt độ ổn định 37,5 °C.', 'Skip turning altogether as long as temperature stays at 37.5 °C.'), feedback: q('Không đảo trứng trong 17 ngày đầu khiến phôi dễ dính vào màng vỏ và không phát triển bình thường.', 'Skipping turning during days 0–17 lets the embryo stick to the inner membrane.') }
            ],
            explain: q('Lịch chuẩn cho trứng gà là đảo đều trong 0–17 ngày sau khi đặt, rồi dừng đảo sau 18 ngày.', 'Standard incubation turns eggs through day 17, then stops turning after 18 days.')
          },
          {
            id: 'b7ei-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Trứng gà được đặt vào máy sáng ngày 3 tháng 3 (ngày 0). Lần soi thứ hai đúng 14 ngày sau. Đó là ngày mấy tháng 3?', 'Chicken eggs go into the incubator on the morning of March 3 (day 0). The second candling is exactly 14 days later. Which day of March is it?'),
            answer: 17,
            tolerance: 0,
            unit: q('tháng 3', 'March'),
            wrongFeedback: q('Ngày đặt là ngày 0, nên ngày 1 là 4/3. Con cộng số ngày vào ngày đặt trứng.', 'The set day is day 0, so day 1 is March 4. Add the number of days to the set date.'),
            commonErrors: [{ value: 16, feedback: q('Con đã tính ngày đặt trứng là ngày 1. Đề quy ước đó là ngày 0.', 'You counted the set day as day 1. Here it is day 0.') }],
            explain: q('3 + 14 = 17 → ngày 17/3 là mốc đúng 14 ngày sau khi đặt trứng để soi kiểm tra phôi lớn gần kín vỏ.', '3 + 14 = 17 → March 17 is exactly 14 days after setting, when healthy embryos fill most of the shell.')
          },
          {
            id: 'b7ei-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Một bạn định thoa kín dầu ăn lên vỏ trứng trước khi ấp để trứng khỏi khô. Điều gì sẽ xảy ra với phôi bên trong?', 'A student plans to coat the eggshells in cooking oil before incubation to stop them drying. What will happen to the embryos inside?'),
            options: [
              { text: q('Lớp dầu bít kín các lỗ khí li ti trên vỏ làm phôi thiếu khí oxygen.', 'Oil plugs microscopic shell pores and starves embryos of fresh oxygen.'), correct: true, feedback: q('Chính xác! Vỏ trứng gà có hàng nghìn lỗ khí nhỏ để trao đổi khí oxygen và carbon dioxide; bít kín lỗ khí sẽ làm phôi ngạt thở.', 'Correct! Eggshells have thousands of tiny pores for oxygen and carbon dioxide exchange; sealing them suffocates embryos.') },
              { text: q('Lớp dầu giúp phôi lớn nhanh hơn vì giữ toàn bộ nước bên trong vỏ.', 'Oil helps embryos grow faster by trapping every drop of moisture.'), feedback: q('Phôi cần trao đổi khí qua lỗ vỏ và thoát hơi nước tự nhiên để túi khí lớn dần; bít dầu làm phôi ngạt.', 'Embryos need gas exchange through shell pores and gradual moisture loss for the air cell; oil suffocates them.') },
              { text: q('Lớp dầu làm vỏ trứng mềm ra ngay nên gà con nở sớm hơn 5 ngày.', 'Oil softens the eggshell right away so chicks hatch 5 days early.'), feedback: q('Dầu không làm mềm vỏ vôi hay giúp nở sớm; nó bịt kín lỗ khí khiến phôi không hô hấp được.', 'Oil does not soften the calcium shell or speed hatching; it blocks air pores and stops embryo respiration.') },
              { text: q('Không ảnh hưởng gì vì phôi gà chỉ cần túi khí có sẵn là đủ tới ngày 21.', 'No harm occurs because the starting air cell lasts all 21 days.'), feedback: q('Túi khí ban đầu rất nhỏ, không đủ oxygen cho suốt 21 ngày; phôi phải hô hấp liên tục qua lỗ khí trên vỏ.', 'The initial air cell is tiny and cannot supply 21 days of oxygen; embryos must breathe through shell pores.') }
            ],
            explain: q('Vỏ trứng có hàng nghìn lỗ khí li ti giúp phôi trao đổi khí oxygen và carbon dioxide; thoa dầu bít lỗ khí sẽ làm phôi ngạt.', 'Eggshells have thousands of tiny pores for gas exchange; coating them in oil blocks oxygen and suffocates embryos.')
          },
          {
            id: 'b7ei-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Gà con mổ lỗ nhỏ đầu tiên lúc 07:00 và chui hẳn ra khỏi vỏ lúc 22:00 cùng ngày. Quá trình nở kéo dài bao nhiêu giờ?', 'A chick pecks its first tiny hole at 07:00 and is fully out of the shell at 22:00 the same day. How many hours did hatching take?'),
            answer: 15,
            tolerance: 0,
            unit: q('giờ', 'hours'),
            wrongFeedback: q('Lấy giờ kết thúc trừ giờ bắt đầu; cả hai đều trong cùng một ngày.', 'Subtract the start time from the end time; both are on the same day.'),
            commonErrors: [{ value: 29, feedback: q('Con đã cộng hai mốc giờ. Muốn biết kéo dài bao lâu thì phải trừ.', 'You added the two times. To find how long it lasted, subtract.') }],
            explain: q('22 − 7 = 15 giờ. Gà con nở theo từng đợt và nghỉ nhiều lần, nên kéo dài như vậy là bình thường.', '22 − 7 = 15 hours. Chicks hatch in stages with many rests, so this long is normal.')
            },
          {
            id: 'b7ei-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Quả trứng khẽ mỏ được 3 giờ, gà con nằm yên nghỉ bên trong. Nhiều người sốt ruột muốn bóc vỏ giúp. Vì sao KHÔNG nên?', 'An egg pipped 3 hours ago and the chick is resting inside. Many people want to peel the shell to help. Why should you NOT?'),
            options: [
              { text: q('Vì mạch máu màng trong có thể chưa rút khô, bóc sớm dễ gây chảy máu.', 'Because inner-membrane vessels may still be active and bleed if torn.'), correct: true, feedback: q('Chính xác! Gà con nghỉ nhiều giờ sau khi khẽ mỏ để mạch máu rút hết và túi noãn hoàng khép lại; tự bóc vỏ dễ gây rách mạch máu.', 'Correct! Chicks rest after pipping so membrane blood vessels retract and the yolk absorbs; peeling risks tearing vessels.') },
              { text: q('Vì mở nắp bóc vỏ sẽ làm nhiệt độ máy ấp tăng vọt vượt mức 42 °C.', 'Because opening the lid makes incubator temperature spike over 42 °C.'), feedback: q('Mở nắp làm tụt nhiệt và mất độ ẩm chứ không tăng lên 42 °C; nguy cơ lớn nhất khi bóc vỏ là làm rách mạch máu của gà con.', 'Opening the lid loses heat and humidity; the biggest danger of peeling is tearing active blood vessels.') },
              { text: q('Vì gà khoẻ luôn nở xong trong 1 giờ, quá 3 giờ là đã chết trong vỏ rồi.', 'Because healthy chicks always hatch in 1 hour; by 3 hours they are dead.'), feedback: q('Gà con khoẻ mạnh có răng trứng tự mổ vòng quanh vỏ khi sẵn sàng, thường mất 12–24 giờ sau khi khẽ mỏ.', 'Healthy chicks use their egg tooth to zip out naturally over 12–24 hours after pipping.') },
              { text: q('Vì bóc vỏ sớm làm gà con quên mất cách tự đi lại và tìm thức ăn.', 'Because early peeling makes chicks forget how to walk and peck food.'), feedback: q('Nguy cơ trực tiếp là chảy máu từ mạch máu màng trong chưa rút khô và làm khô dính màng vỏ quanh thân gà.', 'The immediate danger is bleeding from unabsorbed vessels and drying out the shell membrane.') }
            ],
            explain: q('Sau khi khẽ mỏ, gà con cần nhiều giờ để mạch máu màng trong rút khô và hấp thụ túi noãn hoàng; tự bóc vỏ dễ gây chảy máu.', 'After pipping, chicks need hours for membrane vessels to retract and yolk absorption; peeling risks bleeding.')
          }
        ]
      },
      /* Luật 61: thứ tự apply riêng của b7: find-error -> real-world -> real-world -> real-world (nhưng khác s3 & b8) */
      apply: {
        intro: q('Vận dụng kiến thức soi trứng, xử lý sự cố nhiệt độ và lịch 21 ngày vào các tình huống thực tế.', 'Apply candling, temperature troubleshooting, and the 21-day schedule to real incubation scenarios.'),
        questions: [
          {
            id: 'b7ei-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Một bạn nói: "Ba ngày cuối nên bỏ khay nước cho máy thật khô, vỏ giòn thì gà con dễ mổ vỡ hơn!" Câu chỉnh sửa nào đúng nhất?', 'A student says: "Take out the water tray for the last three days; dry, brittle shells are easier to break!" Which correction is best?'),
            options: [
              { text: q('Cần TĂNG độ ẩm 3 ngày cuối để màng vỏ mềm, không dính chặt gà.', 'The final 3 days need HIGHER humidity so inner membranes stay soft.'), correct: true, feedback: q('Chính xác! Nếu không khí quá khô lúc trứng vừa khẽ mỏ, màng trong vỏ khô cứng và dính chặt vào lông khiến gà con không chui ra được.', 'Correct! Dry air dries out the inner membrane after pipping, trapping the chick inside.') },
              { text: q('Bạn nói đúng: không khí càng khô ráo thì gà con tách vỏ càng nhanh.', 'The student is right: drier air helps chicks break out faster.'), feedback: q('Không khí quá khô làm màng trong bị khô cứng dính vào thân gà con, gây kẹt vỏ nguy hiểm.', 'Overly dry air toughens and glues the inner membrane to the chick, trapping it inside.') },
              { text: q('Độ ẩm không ảnh hưởng gì vì vỏ vôi cứng chặn toàn bộ hơi nước.', 'Humidity never matters because hard shells block all water vapour.'), feedback: q('Vỏ trứng có hàng nghìn lỗ khí trao đổi hơi nước; độ ẩm phù hợp rất quan trọng, đặc biệt trong 3 ngày cuối.', 'Eggshells have thousands of pores; proper humidity matters throughout and especially in the last 3 days.') },
              { text: q('Cần phun nước lạnh trực tiếp lên trứng mỗi giờ cho vỏ mềm hẳn ra.', 'Spray cold water directly onto every egg hourly to soften shells.'), feedback: q('Phun nước lạnh gây sốc nhiệt; chỉ cần thêm nước ấm vào khay ẩm phía dưới để tăng hơi ẩm không khí trong máy.', 'Cold water causes thermal shock; raise air humidity via the warm water tray below the eggs.') }
            ],
            explain: q('Trong 3 ngày cuối trước khi nở cần tăng độ ẩm không khí trong máy để màng vỏ trong luôn mềm, giúp gà con xoay mình thoát vỏ an toàn.', 'Raising air humidity in the final 3 days keeps the inner shell membrane soft so chicks can rotate and hatch safely.')
          },
          {
            id: 'b7ei-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sau 14 ngày, một quả trứng soi vẫn giống lúc 7 ngày: vài mạch máu nhỏ, phần lớn còn sáng. Các quả khác đã tối gần kín. Dấu hiệu này cho thấy gì?', 'After 14 days, one candled egg still looks as it did at day 7: a few small vessels, mostly clear. The other eggs are almost fully dark. What does this show?'),
            options: [
              { text: q('Phôi đã ngừng lớn, vì 7 ngày qua bên trong không đổi', 'The embryo has stopped growing, as 7 days brought no change'), correct: true, feedback: q('Chính xác! Bảy ngày mà không thay đổi là dấu hiệu phôi ngừng lớn. Con nhờ người lớn soi lại cho chắc rồi mới bỏ.', 'Correct! No change in seven days is a sign that growth has stopped. Ask an adult to recheck, then remove it.') },
              { text: q('Phôi vẫn khoẻ, vì soi còn thấy mạch máu là còn sống', 'The embryo is healthy, since visible vessels mean it is alive'), feedback: q('Còn thấy mạch máu chưa đủ. Phôi khoẻ phải lớn lên và che gần kín vỏ như các quả kia.', 'Visible vessels are not enough. A healthy embryo grows and fills the shell like the others.') },
              { text: q('Phôi chỉ lớn chậm, ấp thêm 7 ngày nữa là sẽ kịp quả khác', 'It is just slow; 7 extra days will let it catch up with the rest'), feedback: q('Các quả đặt cùng ngày, cùng máy thì lớn gần như nhau. Chậm hẳn 7 ngày là dấu hiệu xấu.', 'Eggs set together in one incubator grow at nearly the same pace. Being 7 days behind is a bad sign.') },
              { text: q('Quả này không có phôi ngay từ đầu nên soi mới còn sáng', 'This egg never had an embryo, which is why it is still clear'), feedback: q('Trứng không có phôi thì không có mạch máu. Quả này có mạch máu từ ngày 7.', 'An egg with no embryo has no vessels. This one had vessels at day 7.') }
            ],
            explain: q('So hai lần soi: phôi khoẻ lớn dần, đến ngày 14 trứng tối gần kín. Quả không thay đổi cần soi lại và lấy ra.', 'Compare the two checks: a healthy embryo grows and nearly fills the egg by day 14. An egg that has not changed should be rechecked and removed.')
            },
          {
            id: 'b7ei-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Màn hình máy ấp báo 37,5 °C, nhưng nhiệt kế đã kiểm tra là đúng, đặt sát trứng, chỉ 39 °C. Con cùng người lớn nên làm gì?', 'The incubator screen says 37.5 °C, but a thermometer checked as accurate, placed beside the eggs, reads 39 °C. What should you and an adult do?'),
            options: [
              { text: q('Hạ mức đặt từng chút, lấy nhiệt kế sát trứng làm chuẩn', 'Lower it bit by bit, trusting the thermometer near the eggs'), correct: true, feedback: q('Chính xác! Phôi chịu nhiệt ở chỗ đặt trứng, không phải nhiệt ở cảm biến của máy.', 'Correct! Embryos feel the heat where the eggs lie, not at the machine\'s sensor.') },
              { text: q('Giữ nguyên mức đặt, vì màn hình máy luôn đo đúng nhiệt trứng', 'Leave it as it is, since the screen always shows the egg heat'), feedback: q('Cảm biến có thể nằm xa trứng hoặc bị lệch. Nhiệt kế sát trứng cho biết trứng đang quá nóng.', 'The sensor may sit far from the eggs or drift. The thermometer shows the eggs are too hot.') },
              { text: q('Lấy trung bình hai số, thấy khoảng 38 °C thì cứ để yên máy', 'Average the two, see about 38 °C and leave the machine alone'), feedback: q('Trung bình của một số sai và một số đúng không cho nhiệt độ thật. Trứng vẫn ở 39 °C.', 'Averaging a wrong and a right reading does not give the true heat. The eggs are still at 39 °C.') },
              { text: q('Tắt hẳn máy tới sáng hôm sau để cả khay trứng nguội bớt đi', 'Switch it off until next morning so the whole tray cools'), feedback: q('Tắt cả đêm làm trứng nguội quá lâu. Chỉ cần hạ dần về mức cần giữ.', 'A whole night off cools the eggs for too long. Just lower the heat gradually to the target.') }
            ],
            explain: q('Tin nhiệt kế đặt sát trứng, hạ mức đặt từng chút và đo lại cho tới khi nhiệt kế về quanh 37,5 °C.', 'Trust the thermometer beside the eggs; lower the setting a little at a time and recheck until it reads about 37.5 °C.')
            },
          {
            id: 'b7ei-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Lớp muốn đón gà con vào một ngày thứ Hai. Trứng gà nở sau khoảng 21 ngày, ngày đặt trứng tính là ngày 0. Nên đặt trứng vào thứ mấy?', 'The class wants chicks to hatch on a Monday. Chicken eggs hatch after about 21 days, with the set day counted as day 0. On which weekday should the eggs be set?'),
            options: [
              { text: q('Thứ Hai, vì 21 ngày vừa đúng 3 tuần', 'Monday, as 21 days is exactly 3 weeks'), correct: true, feedback: q('Chính xác! 21 : 7 = 3 tuần, không dư ngày nào, nên ngày nở trùng thứ với ngày đặt.', 'Correct! 21 ÷ 7 = 3 weeks with no days left over, so the weekday is the same.') },
              { text: q('Thứ Ba, vì ngày đặt trứng là ngày 1', 'Tuesday, as the set day counts as day 1'), feedback: q('Đề quy ước ngày đặt là ngày 0. Nếu đặt thứ Ba thì 21 ngày sau là thứ Ba.', 'The set day is day 0 here. Set on Tuesday, day 21 falls on a Tuesday.') },
              { text: q('Thứ Năm, vì sau 18 ngày là gà nở rồi', 'Thursday, as chicks hatch after 18 days'), feedback: q('18 ngày là mốc ngừng đảo trứng. Gà nở vào khoảng ngày 21.', 'Day 18 is when turning stops. Chicks hatch around day 21.') },
              { text: q('Chủ nhật, vì 21 ngày là 3 tuần và 1 ngày', 'Sunday, as 21 days is 3 weeks and 1 day'), feedback: q('3 tuần là 3 × 7 = 21 ngày, không dư ngày nào.', '3 weeks is 3 × 7 = 21 days, with no days left over.') }
            ],
            explain: q('21 = 3 × 7 nên sau 21 ngày lại rơi đúng thứ cũ. Muốn gà nở quanh thứ Hai thì đặt trứng vào thứ Hai; có con nở sớm hoặc muộn một ngày.', '21 = 3 × 7, so 21 days later is the same weekday. Set the eggs on a Monday; some chicks may come a day early or late.')
            }
        ],
        mission: q(
          'Cùng người lớn vẽ tờ lịch 21 ngày cho một mẻ trứng gà giả định (đặt là ngày 0), đánh dấu mốc soi trứng ngày 7, ngày 14, dừng đảo – tăng ẩm ngày 18, ngày nở 21 và ghi nhớ rửa tay xà phòng sau khi cầm trứng.',
          'With an adult, draw a 21-day calendar for a mock batch (set = day 0), marking candling on days 7 & 14, stop turning & raise humidity on day 18, hatch on day 21, and washing hands with soap after handling eggs.'
        )
      },
      review: {
        cards: [
          { id: 'b7ei-r1', front: q('Vì sao khi đảo trứng thủ công nên đảo số LẺ lần mỗi ngày (3 hoặc 5 lần)?', 'Why turn eggs an ODD number of times daily (3 or 5) when hand-turning?'), back: q('Để trứng luân phiên đổi mặt nằm qua từng đêm, tránh nằm mãi một phía làm phôi dính vào màng vỏ.', 'So eggs alternate which side rests down each night, preventing embryos from sticking to the shell membrane.') },
          { id: 'b7ei-r2', front: q('Giữa quá nóng (40+ °C) và nguội nhẹ ngắn (35–36 °C), điều nào nguy hiểm hơn cho phôi gà?', 'Between overheating (40+ °C) and brief mild cooling (35–36 °C), which harms chick embryos faster?'), back: q('Quá nóng nguy hiểm hơn nhiều vì làm hỏng phôi nhanh; còn nguội nhẹ ngắn phôi chịu tốt hơn.', 'Overheating is far more dangerous and harms embryos quickly; brief mild cooling is tolerated much better.') },
          { id: 'b7ei-r3', front: q('Vì sao không được thoa dầu hay bít kín vỏ trứng trước khi ấp?', 'Why must you never coat eggshells with oil before incubation?'), back: q('Vỏ trứng có hàng nghìn lỗ khí li ti để phôi trao đổi khí oxygen; bít lỗ khí sẽ làm phôi ngạt thở.', 'Eggshells have thousands of tiny pores for oxygen exchange; sealing them suffocates the embryo.') },
          { id: 'b7ei-r4', front: q('Sau 18 ngày ấp (tính ngày đặt là ngày 0), cần thay đổi 2 điều gì trong máy ấp?', 'After 18 days of incubation (set day = day 0), what 2 incubator settings change?'), back: q('Dừng đảo trứng để gà con định hướng về túi khí và tăng độ ẩm để màng trong vỏ luôn mềm.', 'Stop turning so chicks orient toward the air cell, and raise humidity to keep inner membranes soft.') },
          { id: 'b7ei-r5', front: q('Vì sao không được tự ý bóc vỏ trứng khi gà con mới khẽ mỏ vài giờ?', 'Why must you not peel the shell a few hours after a chick first pips?'), back: q('Gà nở chậm nhiều giờ để mạch máu màng trong rút khô; tự bóc sớm dễ làm rách mạch gây chảy máu nguy hiểm.', 'Hatching takes many hours while membrane blood vessels retract; peeling early risks fatal bleeding.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

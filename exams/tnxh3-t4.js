/* Thi thử tháng 4 · Tự nhiên và Xã hội 3 (Kết nối tri thức): Bài 24 Chất và hoạt động có hại đối với cơ quan tiêu hoá,
 * tuần hoàn, thần kinh; Bài 25 Ôn tập chủ đề Con người và sức khoẻ; Chủ đề 6 · Bài 26 Xác định các phương trong không gian,
 * Bài 27 Trái Đất và các đới khí hậu.
 * Câu viết riêng cho đề, dùng thuật ngữ của bài "Trái Đất và các đới khí hậu" (đới nóng, đới ôn hoà, đới lạnh, xích đạo, bán cầu).
 * Quả địa cầu tô 5 đới (mô hình, không đúng tỉ lệ); tests/exams-t3-5.test.js đếm số đới và kiểm vị trí Việt Nam.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', SKIN = '#fde7d4', SKIN_LINE = '#c2410c';
  var LBL = { size: 22, weight: 800, fill: INK };
  var LIMB = '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- hình: khói thuốc ---------- */
  var figSmoke = card('<rect x="0" y="196" width="400" height="34" fill="#e2e8f0"/>' +
    '<circle cx="110" cy="60" r="22" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/><path d="M110,82 L110,150 M110,150 L92,194 M110,150 L128,194 M110,100 L150,96' + LIMB +
    '<rect x="148" y="90" width="28" height="7" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><rect x="174" y="90" width="6" height="7" fill="#f97316"/>' +
    '<path d="M182,86 q14,-12 30,-4 q16,8 30,-2 q16,-10 34,0 q16,10 30,4" stroke="#94a3b8" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>' +
    '<path d="M196,104 q16,-6 32,2 q14,8 30,0 q12,-6 26,4" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.6"/>' +
    '<circle cx="320" cy="104" r="17" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/><path d="M320,121 L320,160 M320,160 L306,194 M320,160 L334,194 M320,134 L300,150 M320,134 L340,150' + LIMB, 230);

  /* ---------- hình: ba bộ phận A, B, C ---------- */
  var figOrgans = card(
    '<ellipse cx="74" cy="96" rx="44" ry="30" transform="rotate(-24 74 96)" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><path d="M96,64 q10,-22 4,-40" stroke="#f97316" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<path d="M200,138 C160,110 164,64 200,82 C236,64 240,110 200,138 Z" fill="' + RED + '" stroke="#7f1d1d" stroke-width="3"/>' +
    '<path d="M286,96 C280,66 304,52 326,58 C348,48 376,66 370,94 C376,118 348,130 326,124 C304,132 280,120 286,96 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3"/>' +
    '<path d="M304,80 q12,8 0,20 M330,68 q-10,14 6,24 M350,82 q-12,8 4,20" stroke="#9d174d" stroke-width="2.5" fill="none"/>' +
    T(74, 180, 'A', '', { size: 26, weight: 900, fill: INK }) + T(200, 180, 'B', '', { size: 26, weight: 900, fill: INK }) + T(328, 180, 'C', '', { size: 26, weight: 900, fill: INK }), 200);

  /* ---------- hình: các phương ---------- */
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += '<line x1="' + r2(x + Math.cos(a) * (r + 6)) + '" y1="' + r2(y + Math.sin(a) * (r + 6)) + '" x2="' + r2(x + Math.cos(a) * (r + 18)) + '" y2="' + r2(y + Math.sin(a) * (r + 18)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  /** Bình minh: nửa Mặt Trời nhô lên ở chân trời, trời hồng, có dấu hỏi. */
  var figSunrise = card('<rect x="0" y="0" width="400" height="150" rx="16" fill="#fde2e4"/><rect x="0" y="150" width="400" height="70" fill="#86efac"/>' +
    '<path d="M150,150 a50,50 0 0 1 100,0 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>' +
    [200, 160, 240, 128, 272].map(function (x, i) { var a = [ -90, -130, -50, -160, -20][i] * Math.PI / 180; return '<line x1="' + r2(200 + Math.cos(a) * 60) + '" y1="' + r2(150 + Math.sin(a) * 60) + '" x2="' + r2(200 + Math.cos(a) * 82) + '" y2="' + r2(150 + Math.sin(a) * 82) + '" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
    '<line x1="0" y1="150" x2="400" y2="150" stroke="#15803d" stroke-width="3"/>' + T(330, 70, '?', '', { size: 40, weight: 900, fill: RED }), 220);
  /** Bạn đứng quay mặt về phía người xem, giang hai tay; tay phải của bạn (bên trái hình) chỉ về phía Mặt Trời mọc. */
  var figArms = card('<rect x="0" y="190" width="400" height="40" fill="#bbf7d0"/>' + sun(46, 70, 24) +
    '<circle cx="200" cy="62" r="22" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/><circle cx="192" cy="58" r="3" fill="' + INK + '"/><circle cx="208" cy="58" r="3" fill="' + INK + '"/><path d="M192,70 q8,6 16,0" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
    '<path d="M200,84 L200,146 M200,146 L182,188 M200,146 L218,188 M200,100 L120,100 M200,100 L280,100' + LIMB +
    T(126, 132, 'tay phải', 'right hand', { size: 22, weight: 800, fill: RED }) + T(276, 132, 'tay trái', 'left hand', { size: 22, weight: 800, fill: '#1d4ed8' }), 230);
  /** La bàn: vòng tròn, kim hai màu; đầu đỏ có dấu hỏi. */
  var figCompass = card('<circle cx="200" cy="112" r="92" fill="#e2e8f0" stroke="' + INK + '" stroke-width="5"/><circle cx="200" cy="112" r="78" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { var a = (d - 90) * Math.PI / 180; return '<line x1="' + r2(200 + Math.cos(a) * 66) + '" y1="' + r2(112 + Math.sin(a) * 66) + '" x2="' + r2(200 + Math.cos(a) * 76) + '" y2="' + r2(112 + Math.sin(a) * 76) + '" stroke="#94a3b8" stroke-width="3"/>'; }).join('') +
    '<path class="needle-red" d="M200,46 L214,112 L186,112 Z" fill="' + RED + '"/><path d="M200,178 L214,112 L186,112 Z" fill="#475569"/><circle cx="200" cy="112" r="7" fill="' + INK + '"/>' +
    T(228, 66, '?', '', { size: 30, weight: 900, fill: RED }), 224);
  /** Sơ đồ: nhà ở giữa, trường ở trên, chợ ở bên phải; hoa gió ghi B ở phía trên. */
  function house(x, y, fill) {
    return '<path d="M' + (x - 30) + ',' + y + ' L' + x + ',' + (y - 26) + ' L' + (x + 30) + ',' + y + ' Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/><rect x="' + (x - 24) + '" y="' + y + '" width="48" height="34" fill="' + fill + '" stroke="#92400e" stroke-width="2.5"/>';
  }
  var MAP = { home: [190, 120], school: [190, 40], market: [320, 120] };
  var figMap = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#f0fdf4"/>' +
    '<path d="M190,154 V164 M190,96 V76 M222,137 H286" stroke="#a8a29e" stroke-width="10" stroke-linecap="round"/>' +
    house(MAP.home[0], MAP.home[1], '#fef3c7') + T(190, 190, 'Nhà', 'Home', LBL) +
    house(MAP.school[0], MAP.school[1] + 8, '#dbeafe') + T(110, 52, 'Trường', 'School', LBL) +
    '<rect class="market" x="296" y="110" width="56" height="40" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/><path d="M290,110 l14,-14 h40 l14,14 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>' + T(324, 182, 'Chợ', 'Market', LBL) +
    '<line x1="54" y1="196" x2="54" y2="120" stroke="' + INK + '" stroke-width="4"/><path d="M54,108 L44,128 L64,128 Z" fill="' + RED + '"/>' + T(86, 126, 'B', 'N', { size: 22, weight: 900, fill: RED }), 230);

  /* ---------- hình: Trái Đất ---------- */
  var G = { cx: 200, cy: 118, r: 92 };
  function xAt(y, side) { var d = Math.sqrt(Math.max(0, G.r * G.r - (y - G.cy) * (y - G.cy))); return r2(G.cx + side * d); }
  /** Dải đới giữa hai đường ngang y1 < y2, cắt theo hình tròn. */
  function band(y1, y2, fill, name) {
    return '<path class="zone" data-zone="' + name + '" d="M' + xAt(y1, -1) + ',' + y1 + ' L' + xAt(y1, 1) + ',' + y1 + ' A' + G.r + ',' + G.r + ' 0 0 1 ' + xAt(y2, 1) + ',' + y2 +
      ' L' + xAt(y2, -1) + ',' + y2 + ' A' + G.r + ',' + G.r + ' 0 0 1 ' + xAt(y1, -1) + ',' + y1 + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5"/>';
  }
  /** 5 đới (mô hình, không đúng tỉ lệ): lạnh, ôn hoà, nóng, ôn hoà, lạnh; ranh giới ở 0,8 r và 0,35 r tính từ xích đạo. */
  var COLD = 0.8, HOT = 0.35, ZONE_FILL = { cold: '#e0f2fe', temperate: '#86efac', hot: '#fb923c' };
  function zones() {
    var top = G.cy - G.r, a = G.cy - COLD * G.r, b = G.cy - HOT * G.r, c = G.cy + HOT * G.r, d = G.cy + COLD * G.r, bot = G.cy + G.r;
    return band(top, a, ZONE_FILL.cold, 'cold') + band(a, b, ZONE_FILL.temperate, 'temperate') + band(b, c, ZONE_FILL.hot, 'hot') +
      band(c, d, ZONE_FILL.temperate, 'temperate') + band(d, bot, ZONE_FILL.cold, 'cold');
  }
  function equator() { return '<line class="equator" x1="' + (G.cx - G.r) + '" y1="' + G.cy + '" x2="' + (G.cx + G.r) + '" y2="' + G.cy + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="10 7"/>'; }
  var VN = [226, G.cy - 0.27 * G.r];   // Việt Nam: phía trên xích đạo, trong đới nóng
  var figEquator = card('<circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M150,70 q20,-14 40,-4 q14,10 2,30 q-20,10 -36,-4 Z M220,140 q24,-6 30,14 q-4,26 -24,22 q-14,-12 -6,-36 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
    equator() + T(64, 32, 'cực Bắc', 'North Pole', { size: 22, weight: 800, fill: INK }) + arrow(116, 26, G.cx - 8, G.cy - G.r + 2, INK, 3) +
    arrow(360, 186, 296, G.cy + 6, RED, 5) + T(370, 214, '?', '', { size: 34, weight: 900, fill: RED }), 246);
  var figZones = card(zones() + '<circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + equator(), 236);
  var figVietnam = card(zones() + '<circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' + equator() +
    '<circle class="vietnam" cx="' + VN[0] + '" cy="' + r2(VN[1]) + '" r="8" fill="' + RED + '" stroke="#fff" stroke-width="3"/>' +
    arrow(336, 64, VN[0] + 12, r2(VN[1] - 6), RED, 4) + T(336, 30, 'Việt Nam', 'Viet Nam', { size: 22, weight: 900, fill: RED }), 236);

  /** Gấu trắng trên tảng băng. */
  var figBear = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#e0f2fe"/><path d="M40,186 L80,150 L330,150 L370,186 Z" fill="#fff" stroke="#7dd3fc" stroke-width="3"/>' +
    '<rect x="0" y="186" width="400" height="44" fill="#38bdf8"/>' +
    '<ellipse cx="200" cy="112" rx="80" ry="40" fill="#fff" stroke="#94a3b8" stroke-width="3"/><circle cx="292" cy="92" r="26" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    '<circle cx="280" cy="70" r="8" fill="#fff" stroke="#94a3b8" stroke-width="3"/><circle cx="300" cy="88" r="3.5" fill="' + INK + '"/><circle cx="316" cy="98" r="4" fill="' + INK + '"/>' +
    [138, 170, 222, 254].map(function (x) { return '<rect x="' + (x - 12) + '" y="130" width="24" height="26" rx="8" fill="#fff" stroke="#94a3b8" stroke-width="3"/>'; }).join('') +
    '<path d="M60,40 l6,6 M66,40 l-6,6 M340,36 l6,6 M346,36 l-6,6 M110,24 l6,6 M116,24 l-6,6" stroke="#7dd3fc" stroke-width="3"/>', 230);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Chất và hoạt động có hại (Bài 24)', en: 'Part 1 · Harmful substances and habits (Lesson 24)' }, items: [
      q('n3-smoke-heart', 'find-error', 'Nam nói: "Hút thuốc lá chỉ hại phổi, không hại tim." Nam sai ở đâu?', 'Nam says: "Smoking only harms the lungs, not the heart." What is wrong?', [
        o('Khói thuốc hại cả tim và mạch máu', 'Smoke harms the heart and vessels too', 'Đúng rồi. Chất độc trong khói thuốc vào máu, đi tới tim và khắp cơ thể.', 'Right. Poisons in the smoke get into the blood and reach the heart and the whole body.', true),
        o('Nam đúng, thuốc lá chỉ hại phổi', 'Nam is right: only the lungs', 'Khói thuốc vào phổi rồi vào máu. Máu đưa chất độc tới tim, mạch máu, não.', 'Smoke goes from the lungs into the blood, which carries poison to the heart, vessels and brain.'),
        o('Thuốc lá chỉ hại dạ dày', 'Smoking only harms the stomach', 'Khói thuốc hít vào phổi, không vào dạ dày. Khói thuốc hại phổi, tim, mạch máu và thần kinh.', 'Smoke is breathed into the lungs, not swallowed. It harms the lungs, heart, vessels and nerves.')
      ], 'Thuốc lá có hại cho cả cơ quan hô hấp, tuần hoàn và thần kinh.', 'Smoking harms breathing, circulation and the nervous system.'),
      q('n3-passive', 'real-world', 'Bác trong hình hút thuốc lá ngay cạnh bạn nhỏ. Bạn nhỏ không hút. Bạn có bị hại không?', 'The man in the picture smokes right next to the child. The child does not smoke. Is the child harmed?', [
        o('Có, vì hít phải khói thuốc', 'Yes, by breathing in the smoke', 'Đúng rồi. Hít khói thuốc của người khác cũng có hại.', 'Right. Breathing other people’s smoke is harmful too.', true),
        o('Không, vì bạn không hút thuốc', 'No, the child is not smoking', 'Khói thuốc bay sang, bạn nhỏ vẫn hít vào. Người hít khói thuốc cũng bị hại.', 'The smoke drifts over and the child breathes it in. That is harmful too.'),
        o('Chỉ bị hại khi ngửi thấy mùi', 'Only if the child can smell it', 'Có khi không ngửi thấy mùi nhưng khói vẫn còn trong không khí. Nên tránh xa chỗ có khói thuốc.', 'Smoke can be in the air even when you cannot smell it. Keep away from smoke.')
      ], 'Hít khói thuốc lá của người khác cũng có hại. Nên tránh xa chỗ có người hút thuốc.', 'Breathing others’ smoke is harmful. Keep away from people smoking.',
        fig(figSmoke, 'Một người lớn đang hút thuốc lá, khói thuốc màu xám bay sang phía bạn nhỏ đứng bên cạnh.', 'An adult is smoking; grey smoke drifts over to a child standing nearby.')),
      q('n3-alcohol', 'explain', 'Rượu, bia có hại cho những cơ quan nào?', 'Which body systems do alcohol and beer harm?', [
        o('Tiêu hoá, tuần hoàn và thần kinh', 'Digestion, circulation and nerves', 'Đúng rồi. Rượu bia hại dạ dày, tim mạch và não.', 'Right. Alcohol harms the stomach, the heart and vessels, and the brain.', true),
        o('Chỉ hại dạ dày', 'Only the stomach', 'Rượu bia vào dạ dày rồi vào máu, đi tới tim và não. Rượu bia hại cả ba cơ quan.', 'Alcohol goes from the stomach into the blood, to the heart and brain. It harms all three.'),
        o('Không hại gì nếu uống ít', 'No harm if you drink a little', 'Uống ít cũng có hại, nhất là với trẻ em. Trẻ em không được uống rượu, bia.', 'Even a little is harmful, especially for children. Children must not drink alcohol.')
      ], 'Rượu, bia có hại cho cơ quan tiêu hoá, tuần hoàn và thần kinh. Trẻ em không được uống.', 'Alcohol harms digestion, circulation and the nervous system. Children must not drink it.'),
      q('n3-stranger', 'real-world', 'Một người lạ mời con thử một gói chất bột lạ, nói là "uống vào sẽ vui". Con nên làm gì?', 'A stranger offers you a packet of strange powder and says "it will make you happy". What should you do?', [
        o('Từ chối và báo ngay với bố mẹ', 'Say no and tell your parents at once', 'Đúng rồi. Chất lạ có thể là ma tuý, rất nguy hiểm.', 'Right. A strange substance could be a drug, which is very dangerous.', true),
        o('Thử một chút cho biết', 'Try a little to see', 'Thử một lần cũng có thể nghiện, rất nguy hiểm. Phải từ chối ngay.', 'Even one try can be dangerous. Say no straight away.'),
        o('Cầm về cất đi, không nói ai', 'Take it home and tell no one', 'Giữ chất lạ cũng nguy hiểm. Con từ chối và kể ngay cho bố mẹ, thầy cô.', 'Keeping it is dangerous too. Say no and tell a parent or teacher.')
      ], 'Không thử, không nhận chất lạ. Từ chối và báo ngay cho người lớn tin cậy.', 'Never try or take strange substances. Say no and tell a trusted adult.')
    ] },
    { title: { vi: 'Phần 2 · Ôn tập chủ đề Con người và sức khoẻ (Bài 25)', en: 'Part 2 · Review: people and health (Lesson 25)' }, items: [
      q('n3-organs-abc', 'explain', 'Hình nào là bộ phận chính của cơ quan tuần hoàn?', 'Which picture shows the main part of the circulatory system?', [
        o('Hình B', 'Picture B', 'Đúng rồi. Hình B là quả tim.', 'Right. B is the heart.', true),
        o('Hình A', 'Picture A', 'Hình A là dạ dày, thuộc cơ quan tiêu hoá.', 'A is the stomach, part of digestion.'),
        o('Hình C', 'Picture C', 'Hình C là não, thuộc cơ quan thần kinh.', 'C is the brain, part of the nervous system.')
      ], 'Tim (B) thuộc cơ quan tuần hoàn, dạ dày (A) thuộc cơ quan tiêu hoá, não (C) thuộc cơ quan thần kinh.', 'Heart (B): circulation; stomach (A): digestion; brain (C): nervous system.',
        fig(figOrgans, 'Ba hình: A là dạ dày màu cam, B là quả tim màu đỏ, C là bộ não màu hồng.', 'Three pictures: A is an orange stomach, B a red heart, C a pink brain.')),
      q('n3-blood-food', 'connect', 'Nhờ gì mà chất bổ từ thức ăn đi nuôi khắp cơ thể?', 'How does goodness from food get to every part of the body?', [
        o('Nhờ máu chảy trong mạch máu', 'Blood carries it in the blood vessels', 'Đúng rồi. Chất bổ dưỡng thấm vào máu ở ruột non, rồi máu đưa đi khắp nơi.', 'Right. It goes into the blood in the small intestine, and blood carries it everywhere.', true),
        o('Nhờ các dây thần kinh', 'The nerves carry it', 'Dây thần kinh truyền tin, không chở chất bổ. Máu chở chất bổ.', 'Nerves carry messages, not food. Blood carries the goodness.'),
        o('Nhờ thực quản', 'The gullet carries it', 'Thực quản chỉ đưa thức ăn từ miệng xuống dạ dày. Máu mới đưa chất bổ đi khắp cơ thể.', 'The gullet only takes food down to the stomach. Blood carries goodness round the body.')
      ], 'Cơ quan tiêu hoá biến đổi thức ăn; chất bổ dưỡng thấm vào máu; cơ quan tuần hoàn đưa máu đi nuôi cơ thể.', 'Digestion breaks food down; goodness goes into the blood; circulation carries it round.')
    ] },
    { title: { vi: 'Phần 3 · Xác định các phương (Bài 26)', en: 'Part 3 · Finding directions (Lesson 26)' }, items: [
      q('n3-sunrise', 'explain', 'Buổi sáng sớm, Mặt Trời mọc ở phía chân trời như hình. Đó là phương nào?', 'Early in the morning, the Sun rises over the horizon as shown. Which direction is that?', [
        o('Phương Đông', 'East', 'Đúng rồi. Mặt Trời mọc ở phương Đông.', 'Right. The Sun rises in the east.', true),
        o('Phương Tây', 'West', 'Phương Tây là nơi Mặt Trời lặn vào buổi chiều. Buổi sáng Mặt Trời mọc ở phương Đông.', 'West is where the Sun sets in the evening. In the morning it rises in the east.'),
        o('Phương Bắc', 'North', 'Mặt Trời không mọc ở phương Bắc. Buổi sáng Mặt Trời mọc ở phương Đông.', 'The Sun does not rise in the north. It rises in the east.')
      ], 'Mặt Trời mọc ở phương Đông, lặn ở phương Tây.', 'The Sun rises in the east and sets in the west.',
        fig(figSunrise, 'Buổi sáng sớm, nửa Mặt Trời nhô lên ở đường chân trời, bầu trời màu hồng, có dấu hỏi đỏ.', 'Early morning: half the Sun above the horizon, a pink sky, a red question mark.')),
      q('n3-arms', 'explain', 'Bạn đứng giang hai tay, tay phải chỉ về phía Mặt Trời mọc. Trước mặt bạn là phương nào?', 'A child stands with arms out, right hand pointing to the sunrise. Which direction is in front?', [
        o('Phương Bắc', 'North', 'Đúng rồi. Tay phải Đông, tay trái Tây, trước mặt Bắc, sau lưng Nam.', 'Right. Right hand east, left hand west, front north, back south.', true),
        o('Phương Nam', 'South', 'Con nhầm trước mặt với sau lưng. Tay phải chỉ phương Đông thì sau lưng mới là phương Nam.', 'You mixed up front and back. With the right hand east, south is behind you.'),
        o('Phương Tây', 'West', 'Phương Tây ở bên tay trái, ngược với phía Mặt Trời mọc. Trước mặt là phương Bắc.', 'West is on the left hand, opposite the sunrise. In front is north.')
      ], 'Giang tay, tay phải hướng về phía Mặt Trời mọc (Đông) thì tay trái là Tây, trước mặt là Bắc, sau lưng là Nam.', 'Right hand to the sunrise (east): left is west, front is north, back is south.',
        fig(figArms, 'Bạn nhỏ quay mặt về phía người xem, giang hai tay. Tay phải của bạn (bên trái hình) chỉ về phía Mặt Trời, tay trái ở bên kia.', 'A child faces us with arms out. The child’s right hand (on the left of the picture) points to the Sun.')),
      q('n3-compass', 'explain', 'Khi la bàn nằm yên, đầu kim màu đỏ có dấu hỏi chỉ về phương nào?', 'When the compass is still, which direction does the red end of the needle (with the question mark) point to?', [
        o('Phương Bắc', 'North', 'Đúng rồi. Đầu kim đỏ của la bàn luôn chỉ phương Bắc.', 'Right. The red end of a compass needle always points north.', true),
        o('Phương Nam', 'South', 'Phương Nam là phía đầu kim kia (màu xám). Đầu kim đỏ chỉ phương Bắc.', 'South is the other (grey) end. The red end points north.'),
        o('Phía Mặt Trời mọc', 'Towards the sunrise', 'Kim la bàn không chỉ theo Mặt Trời. Đầu kim đỏ luôn chỉ phương Bắc, kể cả ban đêm.', 'A compass needle does not follow the Sun. The red end always points north, even at night.')
      ], 'Đặt la bàn nằm ngang, chờ kim đứng yên sẽ thấy đầu kim đỏ chỉ phương Bắc. Xoay la bàn cho chữ B trùng đầu kim đỏ là biết các phương còn lại.', 'Hold the compass flat and wait: the red end points north. Turn the compass so N matches the red end to find the rest.',
        fig(figCompass, 'Chiếc la bàn chưa ghi chữ. Kim có đầu màu đỏ chỉ lên trên, có dấu hỏi; đầu kia màu xám.', 'A compass with no letters. The red end of the needle points up, with a question mark; the other end is grey.')),
      q('n3-map', 'explain', 'Trên sơ đồ, mũi tên chữ B chỉ phương Bắc. Chợ ở phía nào của nhà?', 'On the plan, the arrow marked N points north. Which side of the home is the market?', [
        o('Phía Đông', 'East', 'Đúng rồi. Bắc ở trên thì bên phải là Đông.', 'Right. With north at the top, the right side is east.', true),
        o('Phía Tây', 'West', 'Con nhầm bên phải với bên trái. Bắc ở trên thì Tây ở bên trái, chợ ở bên phải.', 'You mixed up right and left. With north at the top, west is on the left; the market is on the right.'),
        o('Phía Nam', 'South', 'Phía Nam ở dưới, đối diện phương Bắc. Chợ nằm ở bên phải nhà.', 'South is at the bottom. The market is to the right of the home.')
      ], 'Bắc ở trên thì Nam ở dưới, Đông ở bên phải, Tây ở bên trái. Trường ở phía Bắc nhà, chợ ở phía Đông nhà.', 'North at the top: south below, east right, west left. The school is north of home, the market east.',
        fig(figMap, 'Sơ đồ: nhà ở giữa; trường ở phía trên nhà; chợ ở bên phải nhà. Góc trái có mũi tên đỏ chỉ lên, ghi chữ B.', 'A plan: home in the middle, the school above it, the market to its right. An arrow in the corner points up, marked N.')),
      q('n3-sunset', 'explain', 'Buổi chiều, Mặt Trời lặn ở phương nào?', 'In the evening, in which direction does the Sun set?', [
        o('Phương Tây', 'West', 'Đúng rồi. Mặt Trời mọc ở phương Đông, lặn ở phương Tây.', 'Right. It rises in the east and sets in the west.', true),
        o('Phương Đông', 'East', 'Phương Đông là nơi Mặt Trời mọc buổi sáng. Buổi chiều Mặt Trời lặn ở phía ngược lại.', 'East is where it rises. In the evening it sets on the opposite side.'),
        o('Phương Nam', 'South', 'Mặt Trời không lặn ở phương Nam. Mặt Trời lặn ở phương Tây.', 'The Sun does not set in the south. It sets in the west.')
      ], 'Mặt Trời mọc ở phương Đông, lặn ở phương Tây.', 'The Sun rises in the east and sets in the west.')
    ] },
    { title: { vi: 'Phần 4 · Trái Đất và các đới khí hậu (Bài 27)', en: 'Part 4 · The Earth and its climate zones (Lesson 27)' }, items: [
      q('n3-globe', 'explain', 'Quả địa cầu là gì?', 'What is a globe?', [
        o('Mô hình thu nhỏ của Trái Đất', 'A small model of the Earth', 'Đúng rồi. Quả địa cầu tròn như Trái Đất nhưng nhỏ hơn rất nhiều.', 'Right. It is round like the Earth but much smaller.', true),
        o('Một hành tinh khác ở xa', 'Another planet far away', 'Quả địa cầu không phải một hành tinh. Đó là đồ dùng học tập, làm giống Trái Đất.', 'A globe is not a planet. It is a school model made to look like the Earth.'),
        o('Mô hình thu nhỏ của Mặt Trăng', 'A small model of the Moon', 'Quả địa cầu có biển, đất liền của Trái Đất. Đó là mô hình của Trái Đất.', 'A globe shows the Earth’s seas and land. It is a model of the Earth.')
      ], 'Trái Đất có dạng hình cầu. Quả địa cầu là mô hình thu nhỏ của Trái Đất.', 'The Earth is shaped like a ball. A globe is a small model of it.'),
      q('n3-equator', 'explain', 'Đường nét đứt màu đỏ mà mũi tên chỉ vào là đường gì?', 'What is the dashed red line the arrow points to?', [
        o('Đường xích đạo', 'The equator', 'Đúng rồi. Xích đạo là đường tưởng tượng ở giữa, cách đều hai cực.', 'Right. The equator is an imaginary line in the middle, halfway between the poles.', true),
        o('Cực Bắc', 'The North Pole', 'Cực Bắc là một điểm ở trên cùng, không phải một đường vòng ở giữa.', 'The North Pole is a point at the top, not a line round the middle.'),
        o('Một con sông lớn', 'A big river', 'Xích đạo là đường tưởng tượng, không có thật trên mặt đất như sông.', 'The equator is imaginary; it is not on the ground like a river.')
      ], 'Xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.', 'The equator divides the Earth into the Northern and Southern Hemispheres.',
        fig(figEquator, 'Quả địa cầu, phía trên ghi cực Bắc. Ở giữa có đường nét đứt màu đỏ vòng ngang, mũi tên đỏ có dấu hỏi chỉ vào đường đó.', 'A globe with the North Pole marked at the top. A dashed red line goes round the middle; a red arrow with a question mark points at it.')),
      q('n3-zones', 'compute', 'Quả địa cầu trong hình tô màu các đới khí hậu. Trái Đất có mấy đới khí hậu?', 'The globe is coloured by climate zones. How many climate zones does the Earth have?', [
        o('5 đới', '5 zones', 'Đúng rồi. 1 đới nóng, 2 đới ôn hoà, 2 đới lạnh.', 'Right. 1 hot zone, 2 temperate zones, 2 cold zones.', true),
        o('3 đới', '3 zones', 'Con mới đếm 3 loại là nóng, ôn hoà, lạnh. Đới ôn hoà và đới lạnh mỗi loại có 2.', 'You counted 3 kinds. There are 2 temperate and 2 cold zones.'),
        o('4 đới', '4 zones', 'Con quên đới nóng ở giữa, quanh xích đạo. Đếm lại từng dải màu từ trên xuống.', 'You missed the hot zone round the middle. Count each band from the top.')
      ], 'Từ bắc xuống nam: đới lạnh, đới ôn hoà, đới nóng, đới ôn hoà, đới lạnh, tất cả 5 đới.', 'From north to south: cold, temperate, hot, temperate, cold: 5 zones.',
        fig(figZones, 'Quả địa cầu tô 5 dải màu từ trên xuống: xanh nhạt, xanh lá, cam, xanh lá, xanh nhạt. Đường xích đạo đỏ nét đứt ở giữa dải cam.', 'A globe with 5 bands from top to bottom: pale blue, green, orange, green, pale blue. The dashed red equator is in the orange band.')),
      q('n3-vn-hemi', 'explain', 'Việt Nam (chấm đỏ) nằm ở bán cầu nào?', 'Which hemisphere is Viet Nam (the red dot) in?', [
        o('Bán cầu Bắc', 'The Northern Hemisphere', 'Đúng rồi. Việt Nam ở phía trên xích đạo.', 'Right. Viet Nam is above the equator.', true),
        o('Bán cầu Nam', 'The Southern Hemisphere', 'Bán cầu Nam ở dưới xích đạo. Chấm Việt Nam ở trên xích đạo.', 'The Southern Hemisphere is below the equator. The dot is above it.'),
        o('Nằm ngay trên xích đạo', 'Right on the equator', 'Việt Nam gần xích đạo nhưng không nằm trên xích đạo. Chấm đỏ ở phía trên đường nét đứt.', 'Viet Nam is near the equator but not on it. The dot is above the dashed line.')
      ], 'Xích đạo chia Trái Đất làm hai nửa. Việt Nam ở nửa trên, bán cầu Bắc.', 'The equator splits the Earth in two. Viet Nam is in the top half, the Northern Hemisphere.',
        fig(figVietnam, 'Quả địa cầu tô 5 đới khí hậu, xích đạo đỏ nét đứt ở giữa. Chấm đỏ ghi Việt Nam nằm trong dải cam, phía trên xích đạo.', 'A globe with 5 climate zones and the dashed red equator. A red dot labelled Viet Nam lies in the orange band, above the equator.')),
      q('n3-vn-zone', 'explain', 'Miền Bắc nước ta có mùa đông rét. Việt Nam nằm trong đới khí hậu nào?', 'Northern Viet Nam has a cold winter. Which climate zone is Viet Nam in?', [
        o('Đới nóng', 'The hot zone', 'Đúng rồi. Việt Nam gần xích đạo, nóng ấm phần lớn thời gian trong năm.', 'Right. Viet Nam is near the equator and warm most of the year.', true),
        o('Đới ôn hoà, vì có mùa đông', 'The temperate zone, as it has a winter', 'Vài tháng rét chưa đổi được khí hậu. Khí hậu là thời tiết thường gặp trong nhiều năm, và Việt Nam nóng ấm phần lớn năm.', 'A few cold months do not change the climate. Climate is the usual weather over many years.'),
        o('Đới lạnh', 'The cold zone', 'Đới lạnh ở quanh hai cực, băng tuyết gần như quanh năm. Việt Nam không như vậy.', 'The cold zones are round the poles, icy nearly all year. Viet Nam is not like that.')
      ], 'Việt Nam ở bán cầu Bắc, trong đới nóng.', 'Viet Nam is in the Northern Hemisphere, in the hot zone.'),
      q('n3-pole-cold', 'explain', 'Vì sao gần hai cực của Trái Đất lại rất lạnh?', 'Why is it so cold near the Earth’s poles?', [
        o('Vì nắng chiếu xiên nên yếu', 'Sunlight comes in at a slant, so it is weak', 'Đúng rồi. Nắng chiếu xiên trải ra chỗ rộng hơn, mỗi chỗ ấm ít.', 'Right. Slanting sunlight spreads over more ground, so each place warms less.', true),
        o('Vì ở xa Mặt Trời hơn', 'They are further from the Sun', 'Mặt Trời ở rất xa, hai cực và xích đạo cách Mặt Trời gần như bằng nhau. Lạnh là do nắng chiếu xiên.', 'The Sun is so far away that poles and equator are almost equally far. Cold comes from slanting light.'),
        o('Vì Mặt Trời không chiếu tới', 'Because the Sun never shines there', 'Hai cực vẫn có nắng, có lúc nắng cả ngày lẫn đêm. Nhưng nắng chiếu xiên nên yếu.', 'The poles do get sunshine, sometimes all day and night, but it slants and is weak.')
      ], 'Càng gần xích đạo nắng càng chiếu thẳng, càng nóng. Càng gần hai cực nắng càng chiếu xiên, càng lạnh.', 'Near the equator the sun shines straight down; near the poles it slants, so it is colder.'),
      q('n3-bear', 'explain', 'Con vật trong hình sống ở đới khí hậu nào?', 'Which climate zone does the animal in the picture live in?', [
        o('Đới lạnh', 'A cold zone', 'Đúng rồi. Gấu trắng sống trên băng quanh Bắc Cực.', 'Right. The polar bear lives on the ice round the North Pole.', true),
        o('Đới nóng', 'The hot zone', 'Gấu trắng có lông dày để chịu rét. Ở đới nóng, gấu trắng sẽ bị quá nóng.', 'The polar bear’s thick fur is for the cold. It would be far too hot in the hot zone.'),
        o('Đới ôn hoà', 'A temperate zone', 'Gấu trắng cần băng tuyết gần như quanh năm, chỉ có ở đới lạnh.', 'The polar bear needs ice nearly all year, found only in the cold zones.')
      ], 'Mỗi đới có con vật hợp với độ nóng, lạnh ở đó. Gấu trắng ở đới lạnh phía bắc.', 'Each zone has animals suited to its heat or cold. Polar bears live in the northern cold zone.',
        fig(figBear, 'Con gấu lông trắng đứng trên tảng băng giữa biển, có bông tuyết bay.', 'A white bear standing on an ice floe in the sea, with snowflakes.'))
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    's3-climate-zones': 'n3-globe n3-equator n3-zones n3-vn-hemi n3-vn-zone n3-pole-cold n3-bear',
    's3-digestion': 'n3-blood-food',
    's3-harmful': 'n3-smoke-heart n3-passive n3-alcohol n3-stranger',
    's3-directions': 'n3-sunrise n3-arms n3-compass n3-map n3-sunset'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('tnxh3-t4: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'tnxh3-t4', course: 'tnxh3', grade: 3, month: 4, minutes: 30,
    title: { vi: 'Thi thử tháng 4 · Tự nhiên và Xã hội 3', en: 'April practice test · Grade 3 nature and society' },
    scope: { vi: 'Chất và hoạt động có hại, ôn tập Chủ đề 5; Chủ đề 6 · Các phương, Trái Đất và các đới khí hậu (Bài 24–27)', en: 'Harmful substances and habits, Topic 5 review; Topic 6 · Directions, Earth and climate zones (Lessons 24–27)' },
    intro: [{ vi: 'Con nhìn kĩ hình, nhớ lại phương Mặt Trời mọc và các dải màu trên quả địa cầu rồi mới chọn.', en: 'Look carefully at the pictures; remember where the Sun rises and the bands on the globe before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);

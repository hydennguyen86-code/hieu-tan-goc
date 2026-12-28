/* [Gemini] s1-plants-animals · Cây và con vật quanh em (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Thực vật và động vật".
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Chính xác khoa học bắt buộc: không viết "cây nào cũng có hoa" hay "con vật nào cũng có chân"; không nói quang hợp;
 * vẽ đúng số chân (gà 2, mèo 4, cá không chân có vây); rễ cây luôn nằm trong đất; không nói số ngày chính xác cây héo.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s1-plants-animals/care'].art;
  var INK = '#1e293b', GREY = '#475569', SKIN = '#fcd9b6', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- Drawing helpers (accurate leg counts, roots in soil) ---------- */
  function cat4(x, y, s) {
    // 4-legged sitting/standing cat clearly showing 4 legs
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<path d="M26,4 Q42,-8 36,-22" fill="none" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="4" rx="28" ry="15" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>' +
      // 4 distinct legs
      '<line class="obj-leg" x1="-18" y1="15" x2="-18" y2="34" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>' +
      '<line class="obj-leg" x1="-8" y1="16" x2="-8" y2="34" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>' +
      '<line class="obj-leg" x1="10" y1="16" x2="10" y2="34" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>' +
      '<line class="obj-leg" x1="20" y1="15" x2="20" y2="34" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>' +
      // Head + ears
      '<polygon points="-34,-18 -26,-32 -18,-18" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="-16,-18 -8,-32 -2,-18" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<circle cx="-20" cy="-10" r="15" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>' +
      '<circle cx="-25" cy="-12" r="2.2" fill="' + INK + '"/><circle cx="-15" cy="-12" r="2.2" fill="' + INK + '"/>' +
      '<polygon points="-22,-6 -18,-6 -20,-3" fill="#be185d"/></g>';
  }

  function hen2(x, y, s) {
    // 2-legged hen clearly showing exactly 2 legs
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="4" cy="4" rx="26" ry="18" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M26,-2 L40,-14 L34,6 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
      // Exactly 2 legs
      '<g class="obj-leg"><line x1="-4" y1="20" x2="-6" y2="38" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><path d="M-12,38 L-6,38 L0,38" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></g>' +
      '<g class="obj-leg"><line x1="12" y1="20" x2="14" y2="38" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><path d="M8,38 L14,38 L20,38" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></g>' +
      // Head, comb, beak
      '<circle cx="-20" cy="-14" r="12" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M-24,-26 Q-20,-34 -16,-26 Q-12,-33 -10,-24" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/>' +
      '<polygon points="-31,-14 -40,-11 -31,-8" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>' +
      '<circle cx="-23" cy="-16" r="2.2" fill="' + INK + '"/></g>';
  }

  function fish0(x, y, s) {
    // Fish with fins and NO legs
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<polygon points="22,0 40,-14 40,14" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="0" rx="26" ry="14" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>' +
      '<polygon points="-4,-13 8,-22 12,-12" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<polygon points="-2,12 8,21 12,11" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="-14" cy="-3" r="2.5" fill="' + INK + '"/></g>';
  }

  function birdFly(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<path d="M-4,-6 Q-24,-34 -44,-14 Q-24,-8 -8,4 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M8,-6 Q28,-34 48,-14 Q28,-8 12,4 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="2" cy="4" rx="18" ry="11" fill="#3b82f6" stroke="#1e40af" stroke-width="2.5"/>' +
      '<circle cx="-16" cy="0" r="9" fill="#3b82f6" stroke="#1e40af" stroke-width="2.5"/>' +
      '<polygon points="-24,0 -33,3 -24,6" fill="#f59e0b"/>' +
      '<circle cx="-18" cy="-2" r="2" fill="#fff"/></g>';
  }

  function plantInSoil(x, y, s, withFruit) {
    // Roots always firmly inside brown soil band
    var f = withFruit
      ? '<circle cx="-18" cy="-42" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/><circle cx="16" cy="-54" r="6" fill="#f472b6"/><circle cx="16" cy="-54" r="2.8" fill="#fde047"/>'
      : '';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-42" y="0" width="84" height="36" rx="8" fill="#854d0e" stroke="#713f12" stroke-width="2"/>' +
      // Roots inside soil (y = 2..30)
      '<path d="M0,2 L0,26 M0,10 L-16,26 M0,12 L16,28 M0,18 L-10,30" stroke="#fef3c7" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      // Stem & leaves above soil
      '<line x1="0" y1="0" x2="0" y2="-64" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="-20" cy="-26" rx="18" ry="9" transform="rotate(-22 -20 -26)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<ellipse cx="20" cy="-36" rx="18" ry="9" transform="rotate(22 20 -36)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<ellipse cx="-14" cy="-54" rx="15" ry="8" transform="rotate(-18 -14 -54)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      f + '</g>';
  }

  function cactus(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<polygon points="-24,18 24,18 18,44 -18,44" fill="#ea580c" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="-12" y="-38" width="24" height="58" rx="12" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>' +
      '<path d="M-12,-6 H-26 Q-32,-6 -32,-14 V-24 Q-32,-30 -26,-30 Q-20,-30 -20,-24 V-16 H-12" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>' +
      '<path d="M12,-14 H26 Q32,-14 32,-22 V-30 Q32,-36 26,-36 Q20,-36 20,-30 V-22 H12" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>' +
      // Sharp spines
      '<path d="M-12,-28 L-19,-32 M12,-28 L19,-32 M-12,-12 L-19,-14 M12,0 L19,-2 M-12,4 L-19,6 M0,-38 L0,-46" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/></g>';
  }

  function dog4(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<path d="M26,0 Q38,-14 34,-24" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="4" rx="28" ry="15" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>' +
      '<line x1="-18" y1="15" x2="-18" y2="34" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="-8" y1="16" x2="-8" y2="34" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="10" y1="16" x2="10" y2="34" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="20" y1="15" x2="20" y2="34" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="-22" cy="-10" r="14" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>' +
      '<ellipse cx="-14" cy="-10" rx="5" ry="10" fill="#78350f"/>' +
      '<ellipse cx="-32" cy="-6" rx="8" ry="6" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="-38" cy="-8" r="2.8" fill="' + INK + '"/><circle cx="-25" cy="-14" r="2.2" fill="' + INK + '"/></g>';
  }

  function washHands(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-6" y="-40" width="12" height="18" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
      '<path d="M0,-22 L0,-2" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="-14" cy="14" rx="16" ry="10" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<ellipse cx="14" cy="14" rx="16" ry="10" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="-8" cy="0" r="5" fill="#fff" stroke="#38bdf8" stroke-width="1.8"/>' +
      '<circle cx="10" cy="-2" r="6" fill="#fff" stroke="#38bdf8" stroke-width="1.8"/>' +
      '<circle cx="2" cy="8" r="4" fill="#fff" stroke="#38bdf8" stroke-width="1.8"/></g>';
  }

  /** Bàn tay đưa sang trái: cổ tay áo, lòng bàn tay và bốn ngón. */
  function handLeft(x, y) {
    var s = '<rect x="' + (x + 20) + '" y="' + (y - 11) + '" width="16" height="22" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>';
    for (var i = 0; i < 4; i++) s += '<rect x="' + (x - 12) + '" y="' + (y - 11 + i * 5.6) + '" width="20" height="5.2" rx="2.6" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.4"/>';
    return s + '<rect x="' + (x + 2) + '" y="' + (y - 12) + '" width="20" height="24" rx="6" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y - 19) + '" width="7" height="13" rx="3.5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.6"/>';
  }

  function numPic(n) {
    return pic('<rect x="20" y="18" width="120" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, 76, String(n), String(n), { size: 46, weight: 800, fill: INK }));
  }

  /* ---------- Main Figures (400 x H) ---------- */
  var figHook = card(
    '<rect width="400" height="214" fill="#e0f2fe"/>' +
    '<rect y="156" width="400" height="58" fill="#86efac"/>' +
    plantInSoil(106, 134, 1.1, false) +
    cat4(264, 132, 1.15) +
    T(344, 72, '?', '?', { size: 48, weight: 800, fill: '#1e3a8a' }), 214);

  // Chain 1: plant parts & animal movement
  var chainPlantParts = card(
    plantInSoil(110, 134, 1.25, false) +
    arrow(244, 48, 152, 82, '#15803d', 3) + arrow(250, 112, 122, 116, '#166534', 3) + arrow(214, 174, 134, 158, '#fde68a', 3) +
    T(286, 52, 'Lá', 'Leaves', { size: 22, weight: 800, fill: '#15803d' }) +
    T(286, 116, 'Thân', 'Stem', { size: 22, weight: 800, fill: '#166534' }) +
    T(286, 180, 'Rễ trong đất', 'Roots in soil', { size: 22, weight: 800, fill: '#854d0e' }), 236);

  var chainFlowerFruit = card(
    plantInSoil(200, 118, 1.25, true) +
    T(200, 188, 'Hoa và quả', 'Flowers and fruit', { size: 26, weight: 800, fill: INK }), 222);

  var chainAnimals = card(
    hen2(84, 92, 0.92) +
    birdFly(200, 62, 0.85) +
    fish0(316, 102, 0.92) +
    T(200, 188, 'Chân, cánh, vây', 'Legs, wings, fins', { size: 26, weight: 800, fill: INK }), 222);

  // Check 1 (w-roots): plant in soil with '?' pointing underground
  var figCheckRoots = card(
    '<rect width="400" height="126" fill="#e0f2fe"/>' +
    '<rect y="126" width="400" height="84" fill="#854d0e"/>' +
    '<line x1="172" y1="126" x2="172" y2="48" stroke="#15803d" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="146" cy="84" rx="22" ry="11" transform="rotate(-24 146 84)" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
    '<ellipse cx="198" cy="70" rx="22" ry="11" transform="rotate(24 198 70)" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
    '<path d="M172,126 L172,174 M172,140 L146,168 M172,144 L198,172" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    T(292, 178, '?', '?', { size: 48, weight: 800, fill: '#fde68a' }), 210);

  // Chain 2: care and safety
  var chainCarePlant = card(
    A.potPlantScene('right', 'sun', true).replace(/^<svg[^>]*>|<\/svg>$/g, ''), 210);

  var chainCarePet = card(
    '<rect width="400" height="160" fill="#fef9c3"/>' +
    cat4(134, 106, 1.15) +
    '<ellipse cx="268" cy="134" rx="28" ry="10" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>' +
    '<ellipse cx="336" cy="134" rx="26" ry="10" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
    T(200, 190, 'Cho ăn, nhẹ tay', 'Feed gently', { size: 26, weight: 800, fill: INK }), 222);

  var chainSafety = card(
    cactus(112, 92, 1.15) +
    washHands(284, 96, 1.25) +
    T(200, 188, 'Tránh gai, rửa tay', 'Keep back, wash', { size: 26, weight: 800, fill: INK }), 222);

  // Check 2 (w-move): bird flying in sky with '?'
  var figBirdFly = card(
    '<rect width="400" height="210" fill="#bae6fd"/>' +
    birdFly(176, 108, 1.45) +
    T(320, 114, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = '';
    s += b(14, 14) + plantInSoil(104, 84, 0.72, false) + T(104, 146, 'Rễ, thân, lá', 'Roots, stem, leaf', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + birdFly(296, 68, 0.75) + T(296, 146, 'Chân, cánh, vây', 'Legs, wings, fins', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + A.sunIcon(142, 236, 12) + plantInSoil(92, 282, 0.65, true) + T(104, 340, 'Đủ nước, nắng', 'Water & sun', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + washHands(296, 266, 0.9) + T(296, 340, 'Rửa tay sạch', 'Wash hands', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpPlant = card(plantInSoil(200, 96, 0.95, false) + T(200, 158, 'Rễ, thân, lá', 'Roots, stem, leaves', { size: 26, weight: 800, fill: INK }), 194);
  var kpLiving = card(A.sunIcon(132, 62, 18) + '<path d="M266,44 Q252,70 266,80 Q280,70 266,44 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>' + T(200, 152, 'Nước và nắng', 'Water and light', { size: 26, weight: 800, fill: INK }), 190);
  var kpCare = card(cat4(200, 74, 1.05) + T(200, 152, 'Chăm nhẹ tay', 'Handle gently', { size: 26, weight: 800, fill: INK }), 190);
  var kpSafe = card(washHands(200, 72, 1.15) + T(200, 152, 'Rửa tay sạch', 'Wash hands', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): overflowing pot + speech bubble "Tưới thật nhiều!"
  var figOverwater = card(
    '<rect width="400" height="212" fill="#e0f2fe"/>' +
    '<polygon points="62,126 164,126 150,186 76,186" fill="#ea580c" stroke="#9a3412" stroke-width="3"/>' +
    '<ellipse cx="113" cy="126" rx="50" ry="9" fill="#38bdf8"/>' +
    '<line x1="113" y1="124" x2="113" y2="74" stroke="#15803d" stroke-width="5"/>' +
    '<ellipse cx="94" cy="96" rx="16" ry="8" transform="rotate(24 94 96)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
    '<ellipse cx="132" cy="90" rx="16" ry="8" transform="rotate(-24 132 90)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
    '<rect x="196" y="64" width="184" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' +
    T(288, 102, 'Tưới ngập!', 'Flood it!', { size: 26, weight: 800, fill: GREY }), 212);

  // Practice 2 (what-if): plant with only soil, no sun or water, '?'
  var figPlantNeed = card(
    '<rect width="400" height="210" fill="#cbd5e1"/>' +
    plantInSoil(176, 136, 1.15, false) +
    T(318, 102, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  // Practice 3 (compute): clear 2-legged hen on grass
  var figHenLegs = card(
    '<rect width="400" height="156" fill="#e0f2fe"/>' +
    '<rect y="156" width="400" height="54" fill="#86efac"/>' +
    hen2(174, 110, 1.45) +
    T(320, 108, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  // Practice 4 (connect): unfamiliar dog sitting on pavement, '?'
  var figStrayDog = card(
    '<rect width="400" height="148" fill="#e0f2fe"/>' +
    '<rect y="148" width="400" height="62" fill="#cbd5e1"/>' +
    dog4(150, 126, 1.35) +
    T(316, 108, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  // Apply 1 (real-world): thorny cactus in garden
  var figCactus = card(
    '<rect width="400" height="210" fill="#fef9c3"/>' +
    cactus(162, 114, 1.5) +
    T(310, 114, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  // Apply 2 (real-world): friendly pet cat beside bowl, '?'
  var figPetCat = card(
    '<rect width="400" height="210" fill="#fef9c3"/>' +
    cat4(148, 120, 1.35) +
    '<ellipse cx="256" cy="150" rx="28" ry="10" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>' +
    T(330, 108, '?', '?', { size: 52, weight: 800, fill: '#1e3a8a' }), 210);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optSprout = pic(A.sunIcon(124, 30, 12) + plantInSoil(76, 82, 0.72, false));
  var optStone = pic('<ellipse cx="80" cy="76" rx="44" ry="26" fill="#94a3b8" stroke="#475569" stroke-width="3"/>');
  var optLeaf = pic('<ellipse cx="80" cy="60" rx="44" ry="22" transform="rotate(-20 80 60)" fill="#22c55e" stroke="#15803d" stroke-width="3"/><line x1="42" y1="74" x2="118" y2="46" stroke="#15803d" stroke-width="3"/>');
  var optRoots = pic('<rect x="18" y="34" width="124" height="68" rx="10" fill="#854d0e"/><path d="M80,34 L80,88 M80,50 L54,84 M80,54 L106,86 M80,68 L64,92" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round"/>');
  var optWings = pic('<path d="M76,72 Q42,20 18,46 Q46,58 72,78 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/><path d="M84,72 Q118,20 142,46 Q114,58 88,78 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/>');
  var optBirdLegs = pic('<line x1="60" y1="28" x2="60" y2="86" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><path d="M44,86 L60,86 L76,86" stroke="#d97706" stroke-width="5" stroke-linecap="round"/><line x1="100" y1="28" x2="100" y2="86" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><path d="M84,86 L100,86 L116,86" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>');
  var optFloodPot = pic('<polygon points="44,58 116,58 106,104 54,104" fill="#ea580c" stroke="#9a3412" stroke-width="3"/><ellipse cx="80" cy="58" rx="36" ry="8" fill="#38bdf8"/><path d="M56,22 Q50,34 56,40 Q62,34 56,22 Z M80,18 Q74,30 80,36 Q86,30 80,18 Z M104,22 Q98,34 104,40 Q110,34 104,22 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>');
  var optRightPot = pic('<polygon points="44,62 116,62 106,104 54,104" fill="#ea580c" stroke="#9a3412" stroke-width="3"/><line x1="80" y1="62" x2="80" y2="28" stroke="#15803d" stroke-width="5"/><ellipse cx="64" cy="42" rx="14" ry="7" transform="rotate(-24 64 42)" fill="#22c55e" stroke="#15803d" stroke-width="2"/><ellipse cx="96" cy="42" rx="14" ry="7" transform="rotate(24 96 42)" fill="#22c55e" stroke="#15803d" stroke-width="2"/><path d="M126,26 Q120,38 126,44 Q132,38 126,26 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>');
  var optWiltedPot = pic('<polygon points="44,64 116,64 106,106 54,106" fill="#ea580c" stroke="#9a3412" stroke-width="3"/><path d="M80,64 Q76,44 94,38" fill="none" stroke="#a16207" stroke-width="5" stroke-linecap="round"/><ellipse cx="64" cy="52" rx="14" ry="6" transform="rotate(28 64 52)" fill="#eab308" stroke="#854d0e" stroke-width="2"/><ellipse cx="100" cy="48" rx="14" ry="6" transform="rotate(-30 100 48)" fill="#eab308" stroke="#854d0e" stroke-width="2"/>');
  var optGreenPot = pic('<polygon points="44,64 116,64 106,106 54,106" fill="#ea580c" stroke="#9a3412" stroke-width="3"/><line x1="80" y1="64" x2="80" y2="26" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><ellipse cx="64" cy="46" rx="14" ry="6" transform="rotate(-24 64 46)" fill="#22c55e" stroke="#15803d" stroke-width="2"/><ellipse cx="96" cy="40" rx="14" ry="6" transform="rotate(24 96 40)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>');
  var optKeepBack = pic(dog4(44, 72, 0.58) + '<circle cx="122" cy="46" r="10" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/><path d="M112,44 Q122,30 132,44 Z" fill="' + INK + '"/><circle cx="118" cy="48" r="1.6" fill="' + INK + '"/><circle cx="126" cy="48" r="1.6" fill="' + INK + '"/><rect x="112" y="58" width="20" height="24" rx="5" fill="#2563eb"/><path d="M117,82 V96 M127,82 V96" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/>');
  var optPatDog = pic(dog4(48, 74, 0.7) + handLeft(100, 52));
  var optTouchCactus = pic(cactus(48, 62, 0.8) + handLeft(100, 60));
  var optLookEye = pic('<path d="M36,60 Q80,26 124,60 Q80,94 36,60 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><circle cx="80" cy="60" r="15" fill="#2563eb"/><circle cx="80" cy="60" r="7" fill="' + INK + '"/>');
  var optWash = pic(washHands(80, 64, 1.15));
  var optSnack = pic('<circle cx="80" cy="62" r="28" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><circle cx="70" cy="54" r="3" fill="#78350f"/><circle cx="88" cy="56" r="3" fill="#78350f"/><circle cx="78" cy="70" r="3" fill="#78350f"/>');

  var lesson = {
    id: 's1-plants-animals',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết cây, con vật quanh em, cách chăm sóc và giữ an toàn.', 'Meet plants and animals around us, how to care for them and stay safe.'),
    terms: [
      { vi: 'vật sống', en: 'living thing', note: q('Vật lớn lên, cần nước, thức ăn hay ánh sáng.', 'Something that grows and needs water, food or light.') },
      { vi: 'rễ cây', en: 'roots', note: q('Phần của cây nằm trong đất để bám và hút nước.', 'The part of a plant in soil that takes in water.') },
      { vi: 'vây cá', en: 'fins', note: q('Bộ phận giúp con cá bơi trong nước.', 'Body parts that help a fish swim in water.') },
      { vi: 'cây có gai', en: 'thorny plant', note: q('Cây có gai nhọn, không chạm tay vào.', 'A plant with sharp spines that should not be touched.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cây và con vật quanh em lớp 1', 'Plants and animals Grade 1 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 1 cây và con vật quanh em') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thực vật và động vật cho bé (tiếng Anh)', 'Plants and animals for kids grade 1'), url: searchUrl('parts of a plant and animal movement for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Cây đậu không đi lại được như con mèo.', 'A bean plant cannot walk around like a cat.'),
        figure: { svg: figHook, alt: q('Cây đậu trong đất bên cạnh con mèo bốn chân và dấu hỏi.', 'A bean plant in soil next to a four-legged cat and a question mark.') },
        prompt: q('Cây xanh có phải là vật sống không?', 'Is a green plant a living thing?'),
        options: [
          { text: q('Có, vật sống', 'Yes, living'), svg: optSprout, alt: q('Cây xanh mọc trong đất có ánh nắng.', 'Green plant growing in soil with sun.') },
          { text: q('Không sống', 'Not living'), svg: optStone, alt: q('Viên đá xám.', 'A grey stone.') }
        ],
        answer: 0,
        reveal: q('Có. Cây lớn lên, cần nước và ánh sáng nên cây là vật sống.', 'Yes. Plants grow and need water and light, so they are living things.')
      },
      explore: {
        intro: q('Con thử tưới nước, chọn chỗ có nắng hay tủ tối rồi chờ xem cây thế nào.', 'Try watering and choosing sun or a dark cupboard, then see how the plant grows.'),
        widget: 's1-plants-animals/care',
        tasks: [
          { id: 'grow-healthy', text: q('Mục Chăm cây: chăm cho cây tươi xanh.', 'Care tab: help the plant grow healthy.'), auto: true },
          { id: 'predict-dark', text: q('Mục Đoán trước: đoán rồi bấm Xem kết quả.', 'Guess tab: guess first, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Các bộ phận của cây và con vật', 'Parts of plants and animals'), items: [
            { text: q('Cây có rễ trong đất, thân và lá.', 'Plants have roots in soil, stem and leaves.'), svg: chainPlantParts, alt: q('Cây có rễ nằm trong đất, thân thẳng và lá xanh.', 'A plant with roots in soil, upright stem and green leaves.') },
            { text: q('Nhiều cây còn có hoa và quả.', 'Many plants also grow flowers and fruit.'), svg: chainFlowerFruit, alt: q('Cây xanh có hoa hồng và quả đỏ, rễ nằm trong đất.', 'Green plant with a pink flower and red fruit, roots in soil.') },
            { text: q('Nhiều con vật dùng chân, cánh hay vây.', 'Many animals move with legs, wings or fins.'), svg: chainAnimals, alt: q('Con gà có chân, con chim có cánh và con cá có vây.', 'A hen with legs, a bird with wings and a fish with fins.') }
          ] },
          { type: 'check', question: {
            id: 'w-roots', type: 'mcq',
            prompt: q('Phần nào của cây nằm trong đất hút nước?', 'Which plant part sits in soil to take in water?'),
            figure: { svg: figCheckRoots, alt: q('Cây có lá xanh phía trên, phần dưới nằm trong đất nâu và dấu hỏi.', 'Plant with green leaves above, underground part in brown soil and a question mark.') },
            options: [
              { text: q('Lá cây', 'Leaves'), svg: optLeaf, alt: q('Chiếc lá màu xanh.', 'A green leaf.'), feedback: q('Con nhìn xem lá mọc ở trên cao hay nằm trong đất nâu nhé.', 'Look at the picture: do leaves grow up high or inside the brown soil?') },
              { text: q('Rễ cây', 'Roots'), svg: optRoots, alt: q('Bộ rễ cây nằm trong đất.', 'Plant roots inside soil.'), correct: true, feedback: q('Đúng rồi. Rễ cây bám trong đất để giữ cây và hút nước.', 'Right. Roots sit in the soil to anchor the plant and take in water.') }
            ],
            explain: q('Rễ cây nằm trong đất giúp cây đứng vững và hút nước.', 'Roots stay in soil to hold the plant steady and take in water.')
          } },
          { type: 'callout', kind: 'myth', text: q('Không phải con vật nào cũng có bốn chân: cá có vây, rắn không có chân.', 'Not all animals have four legs: fish have fins, and snakes have no legs.') },
          { type: 'chain', title: q('Chăm sóc và giữ an toàn', 'Caring and staying safe'), items: [
            { text: q('Tưới cây vừa đủ, đặt nơi có nắng.', 'Water just enough and keep in sunlight.'), svg: chainCarePlant, alt: q('Chậu cây xanh tươi được tưới vừa đủ dưới ánh nắng.', 'Healthy potted plant watered just enough in the sun.') },
            { text: q('Chăm vật nuôi: cho ăn uống, nhẹ tay.', 'Care for pets: feed, water, handle gently.'), svg: chainCarePet, alt: q('Con mèo bốn chân bên cạnh bát thức ăn và bát nước.', 'Four-legged cat beside food and water bowls.') },
            { text: q('Tránh gai, con vật lạ; nhớ rửa tay.', 'Avoid spines and strange animals; wash your hands.'), svg: chainSafety, alt: q('Cây xương rồng có gai và đôi tay rửa sạch với xà phòng.', 'Spiny cactus and hands washing cleanly with soap.') }
          ] },
          { type: 'check', question: {
            id: 'w-move', type: 'mcq',
            prompt: q('Con chim dùng bộ phận nào để bay?', 'Which body part does a bird use to fly?'),
            figure: { svg: figBirdFly, alt: q('Con chim xanh đang bay trên bầu trời và dấu hỏi.', 'A blue bird flying in the sky with a question mark.') },
            options: [
              { text: q('Đôi cánh', 'Its wings'), svg: optWings, alt: q('Đôi cánh chim dang rộng.', 'Spread bird wings.'), correct: true, feedback: q('Đúng rồi. Con chim vỗ đôi cánh để bay lượn trên bầu trời.', 'Right. A bird flaps its wings to fly through the sky.') },
              { text: q('Đôi chân', 'Its legs'), svg: optBirdLegs, alt: q('Đôi chân chim.', 'Bird legs.'), feedback: q('Chim dùng chân để đậu trên cành, còn bộ phận nào dang rộng khi bay?', 'Birds use legs to perch; which part spreads wide to fly?') }
            ],
            explain: q('Chim có đôi cánh giúp bay lượn trên trời.', 'Birds have wings that help them fly in the sky.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: cây có rễ thân lá, vật di chuyển bằng chân cánh vây, tưới đủ nắng, rửa tay sạch.', 'Four boxes: roots stem leaves, legs wings fins, water and sun, wash hands.') },
        keyPoints: [
          { text: q('Cây có rễ, thân, lá.', 'Plants have roots, stem, leaves.'), svg: kpPlant, alt: q('Cây có rễ trong đất, thân và lá.', 'Plant with roots in soil, stem and leaves.') },
          { text: q('Cây cần nước, ánh sáng.', 'Plants need water and light.'), svg: kpLiving, alt: q('Mặt Trời và giọt nước.', 'Sun and water drop.') },
          { text: q('Tưới vừa đủ, nhẹ tay.', 'Water right, handle gently.'), svg: kpCare, alt: q('Con mèo bốn chân.', 'Four-legged cat.') },
          { text: q('Chạm xong, nhớ rửa tay.', 'Wash hands after touching.'), svg: kpSafe, alt: q('Đôi tay rửa xà phòng.', 'Hands washing with soap.') }
        ],
        links: [
          { lesson: 's1-senses', note: q('Con quan sát cây và con vật bằng mắt, tránh chạm thứ lạ bằng tay.', 'Watch plants and animals with your eyes, and avoid touching strange ones.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-overwater', type: 'mcq', kind: 'find-error',
            prompt: q('An tưới ngập nước đầy chậu cây mỗi ngày. Đúng không?', 'An floods the plant pot with water every day. Right?'),
            figure: { svg: figOverwater, alt: q('Chậu cây bị ngập đầy nước, cạnh ô chữ Tưới ngập.', 'Flooded plant pot next to a box saying Flood it.') },
            options: [
              { text: q('Đúng, càng tốt', 'Yes, more is better'), svg: optFloodPot, alt: q('Chậu cây ngập nước.', 'Flooded flower pot.'), feedback: q('Con nhớ lại trò Chăm cây: tưới quá nhiều làm rễ bị ngợp thì cây tươi hay héo?', 'Think of the Care game: when roots are flooded, does the plant thrive or wilt?') },
              { text: q('Sai, tưới vừa', 'No, just enough'), svg: optRightPot, alt: q('Chậu cây xanh được tưới vừa đủ.', 'Green potted plant watered just enough.'), correct: true, feedback: q('Đúng rồi. Tưới quá nhiều làm úng rễ; chỉ cần tưới lượng nước vừa đủ.', 'Right. Too much water floods roots; water the plant just enough.') }
            ],
            explain: q('Tưới nước vừa đủ giúp cây tươi xanh; tưới quá nhiều làm cây bị úng.', 'Watering just enough keeps plants green; too much water floods the roots.') },
          { id: 'p-eat-soil', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chỉ có đất, thiếu nước và nắng, cây thế nào?', 'With only soil and no water or light, what happens?'),
            figure: { svg: figPlantNeed, alt: q('Cây trong đất không có nắng hay nước, kèm dấu hỏi.', 'Plant in soil with no sun or water, and a question mark.') },
            options: [
              { text: q('Cây sẽ héo', 'It wilts'), svg: optWiltedPot, alt: q('Chậu cây lá vàng rũ xuống.', 'Potted plant with drooping yellow leaves.'), correct: true, feedback: q('Đúng rồi. Cây không ăn đất; thiếu nước và ánh sáng thì cây sẽ héo.', 'Right. Plants do not eat soil; without water and light they wilt.') },
              { text: q('Vẫn tươi xanh', 'It stays green'), svg: optGreenPot, alt: q('Chậu cây lá xanh, đứng thẳng.', 'Upright potted plant with green leaves.'), feedback: q('Con nhớ lại trò Chăm cây: không tưới nước thì lá cây thế nào?', 'Think of the Care game: what happened to the leaves with no water?') }
            ],
            explain: q('Cây không ăn đất; thiếu nước và ánh sáng thì cây sẽ héo.', 'Plants do not eat soil; without water and light a plant wilts.') },
          { id: 'p-animal-legs', type: 'mcq', kind: 'compute',
            prompt: q('Con gà có mấy chân?', 'How many legs does a hen have?'),
            figure: { svg: figHenLegs, alt: q('Một con gà mái đứng trên bãi cỏ và dấu hỏi.', 'A hen standing on grass and a question mark.') },
            options: [
              { text: q('4 chân', '4 legs'), svg: numPic(4), alt: q('Số 4.', 'Number 4.'), feedback: q('Con nhìn vào hình con gà và chỉ tay đếm từng cái chân của gà nhé.', 'Look at the hen in the picture and point to count each leg.') },
              { text: q('2 chân', '2 legs'), svg: numPic(2), alt: q('Số 2.', 'Number 2.'), correct: true, feedback: q('Đúng rồi. Gà có 2 chân; không phải con vật nào cũng có bốn chân.', 'Right. A hen has 2 legs; not every animal has four legs.') }
            ],
            explain: q('Gà có 2 chân, mèo có 4 chân, còn cá bơi bằng vây.', 'Hens have 2 legs, cats have 4 legs, and fish swim with fins.') },
          { id: 'p-stray-dog', type: 'mcq', kind: 'connect',
            prompt: q('Thấy chú chó lạ ngoài đường trông hiền. Con làm gì?', 'You see a calm strange dog outside. What do you do?'),
            figure: { svg: figStrayDog, alt: q('Một chú chó lạ bốn chân đứng trên vỉa hè và dấu hỏi.', 'An unfamiliar four-legged dog standing on the pavement with a question mark.') },
            options: [
              { text: q('Đứng xa, không vuốt', 'Keep back, no pat'), svg: optKeepBack, alt: q('Bạn nhỏ đứng cách xa chú chó lạ.', 'Child keeping a safe distance from the dog.'), correct: true, feedback: q('Đúng rồi. Không chạm vào con vật lạ vì chúng có thể giật mình cào cắn.', 'Right. Do not touch strange animals, as they may get startled and bite.') },
              { text: q('Lại gần vuốt lông', 'Go close and pat'), svg: optPatDog, alt: q('Bàn tay đưa lại gần vuốt chó lạ.', 'Hand reaching to pat the strange dog.'), feedback: q('Con vật lạ trông hiền vẫn có thể giật mình. Con nên đứng xa hay lại gần?', 'Even a calm strange animal can get startled. Should you keep back or go close?') }
            ],
            explain: q('Không chạm vào chó mèo lạ ngoài đường để giữ an toàn cho bản thân.', 'Keep back from strange dogs and cats to stay safe.') }
        ]
      },
      apply: {
        intro: q('Giữ an toàn khi ngắm cây và chăm vật nuôi.', 'Stay safe when looking at plants and caring for pets.'),
        questions: [
          { id: 'a-thorns', type: 'mcq', kind: 'real-world',
            prompt: q('Trong vườn có cây xương rồng nhiều gai nhọn. Con làm gì?', 'A garden cactus has sharp spines. What should you do?'),
            figure: { svg: figCactus, alt: q('Chậu cây xương rồng màu xanh có nhiều gai nhọn và dấu hỏi.', 'Green potted cactus with sharp spines and a question mark.') },
            options: [
              { text: q('Chạm thử gai', 'Touch spines'), svg: optTouchCactus, alt: q('Bàn tay đưa gần cây xương rồng.', 'Hand reaching toward a cactus.'), feedback: q('Gai nhọn dễ đâm đau tay con. Mình ngắm cây bằng mắt hay chạm tay?', 'Sharp spines can prick your hand. Should you look with your eyes or touch?') },
              { text: q('Chỉ đứng nhìn', 'Only look'), svg: optLookEye, alt: q('Đôi mắt đứng xa quan sát.', 'Eye looking safely from afar.'), correct: true, feedback: q('Đúng rồi. Với cây có gai nhọn, con chỉ đứng nhìn, không chạm tay vào.', 'Right. With spiny plants, just look from afar and do not touch.') }
            ],
            explain: q('Không chạm tay vào cây có gai nhọn để tránh bị đau.', 'Never touch thorny plants so your hands stay safe.') },
          { id: 'a-wash-hands', type: 'mcq', kind: 'real-world',
            prompt: q('Vuốt lông mèo nhà xong, con cần làm gì ngay?', 'After patting your pet cat, what should you do?'),
            figure: { svg: figPetCat, alt: q('Chú mèo nhà bốn chân bên cạnh bát thức ăn và dấu hỏi.', 'A four-legged house cat beside its food bowl and a question mark.') },
            options: [
              { text: q('Rửa tay xà phòng', 'Wash with soap'), svg: optWash, alt: q('Đôi tay rửa dưới vòi nước với xà phòng.', 'Hands washing under water with soap.'), correct: true, feedback: q('Đúng rồi. Rửa tay sạch với xà phòng sau khi chạm vào vật nuôi hay cây.', 'Right. Wash your hands cleanly with soap after touching pets or plants.') },
              { text: q('Cầm bánh ăn ngay', 'Eat snacks now'), svg: optSnack, alt: q('Chiếc bánh quy.', 'A biscuit.'), feedback: q('Trên lông vật nuôi có bụi bẩn khó thấy. Con cần làm gì với tay trước khi ăn?', 'Pet fur can carry tiny dirt. What should you do with your hands before eating?') }
            ],
            explain: q('Luôn rửa tay sạch sau khi chăm sóc cây hay chạm vào vật nuôi.', 'Always wash your hands after caring for plants or touching pets.') }
        ],
        mission: q('Con cùng bố mẹ tưới một chậu cây vừa đủ nước rồi rửa tay sạch nhé.', 'Water a potted plant just enough with your parents, then wash your hands.')
      },
      review: {
        cards: [
          { id: 'c-living', front: q('Cây không đi lại, vì sao vẫn là vật sống?', 'Plants do not walk, so why are they living things?'), back: q('Vì cây lớn lên, cần nước và ánh sáng.', 'Because they grow and need water and light.'), figure: { svg: kpLiving, alt: q('Mặt Trời và giọt nước.', 'Sun and water drop.') } },
          { id: 'c-parts', front: q('Kể tên ba bộ phận thường có ở cây.', 'Name three common parts of a plant.'), back: q('Rễ trong đất, thân và lá.', 'Roots in soil, stem and leaves.'), figure: { svg: kpPlant, alt: q('Cây có rễ, thân, lá.', 'Plant with roots, stem and leaves.') } },
          { id: 'c-water', front: q('Chăm cây trong chậu cần tưới nước thế nào?', 'How should you water a potted plant?'), back: q('Tưới vừa đủ và để nơi có ánh sáng.', 'Water just enough and keep in light.') },
          { id: 'c-move', front: q('Con vật di chuyển bằng những bộ phận nào?', 'What body parts do animals use to move?'), back: q('Nhiều con dùng chân, cánh hoặc vây.', 'Many use legs, wings or fins.'), figure: { svg: kpCare, alt: q('Con mèo bốn chân.', 'Four-legged cat.') } },
          { id: 'c-safe', front: q('Gặp vật lạ hay cây có gai, con làm gì?', 'What do you do near strange animals or thorny plants?'), back: q('Không chạm vào; rửa tay sau khi chạm vật nuôi.', 'Do not touch; wash hands after touching pets.'), figure: { svg: kpSafe, alt: q('Đôi tay rửa xà phòng.', 'Hands washing with soap.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

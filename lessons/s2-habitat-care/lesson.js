/* [Gemini] s2-habitat-care · Giữ nơi sống cho cây và con vật (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * chủ đề "Thực vật và động vật" lớp 2 (chưa đối chiếu tên bài, số bài và lời văn trong SGK TN&XH 2).
 * Khác tình huống với s2-habitats (không lặp tổ chim trên cây hay rác nhựa trôi dưới ao).
 * Chính xác: dùng "có thể" (không nói "chết hết"); không thả cá cảnh/thú nuôi ra ngoài;
 * lá rụng và cỏ rậm là chỗ trú của nhiều con vật nhỏ; trồng cây xong cần tưới chăm;
 * gặp con vật hoang bị đau không tự bắt mà báo người lớn.
 * Không vẽ con vật chết hay bị thương, không đổ lỗi cho nông dân hay người nghèo.
 * Toàn bộ lời văn, câu hỏi, hình vẽ SVG và mô phỏng đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#475569', SKIN = '#fcd9b6';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* ---------- Drawing primitives (no plain-circle heads, no overlapping objects) ---------- */
  function person(x, y, s, shirt, hair) {
    var sc = s || 1;
    return '<g class="obj-person" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-7" y="18" width="6" height="16" rx="3" fill="#334155"/>' +
      '<rect x="1" y="18" width="6" height="16" rx="3" fill="#334155"/>' +
      '<path d="M-12,-2 L-20,10 M12,-2 L20,10" stroke="' + (shirt || BLUE) + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-12" y="-5" width="24" height="25" rx="6" fill="' + (shirt || BLUE) + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<circle cx="0" cy="-18" r="12" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M-12,-20 A12,12 0 0,1 12,-20 Q0,-26 -12,-20 Z" fill="' + (hair || '#1e293b') + '"/>' +
      '<circle cx="-4" cy="-18" r="1.6" fill="' + INK + '"/><circle cx="4" cy="-18" r="1.6" fill="' + INK + '"/>' +
      '<path d="M-3.5,-12.5 Q0,-10 3.5,-12.5" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function tree(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-tree" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-6" y="4" width="12" height="34" rx="3" fill="#92400e"/>' +
      '<circle cx="0" cy="-10" r="22" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '</g>';
  }

  function sapling(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-sapling" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<line x1="0" y1="24" x2="0" y2="-10" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="-10" cy="-8" rx="10" ry="6" transform="rotate(-25 -10 -8)" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>' +
      '<ellipse cx="10" cy="-12" rx="10" ry="6" transform="rotate(25 10 -12)" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>' +
      '</g>';
  }

  function wateringCan(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-can" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-14" y="-8" width="26" height="20" rx="5" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<path d="M12,-2 L26,-12 L28,-8 L14,4 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
      '<path d="M-14,-4 Q-24,2 -14,10" fill="none" stroke="#0369a1" stroke-width="2.5"/>' +
      '</g>';
  }

  function goldfish(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-fish" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="0" rx="18" ry="11" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="-17,0 -29,-10 -29,10" fill="#fdba74" stroke="#9a3412" stroke-width="1.8"/>' +
      '<circle cx="9" cy="-2" r="2.2" fill="' + INK + '"/>' +
      '</g>';
  }

  function frog(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-frog" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="4" rx="15" ry="10" fill="#22c55e" stroke="#14532d" stroke-width="2"/>' +
      '<circle cx="-6" cy="-6" r="4" fill="#ffffff" stroke="#14532d" stroke-width="1.6"/>' +
      '<circle cx="6" cy="-6" r="4" fill="#ffffff" stroke="#14532d" stroke-width="1.6"/>' +
      '<circle cx="-6" cy="-6" r="1.6" fill="' + INK + '"/><circle cx="6" cy="-6" r="1.6" fill="' + INK + '"/>' +
      '</g>';
  }

  function bee(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-bee" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="-3" cy="-11" rx="7" ry="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4"/>' +
      '<ellipse cx="5" cy="-11" rx="7" ry="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4"/>' +
      '<ellipse cx="0" cy="0" rx="13" ry="8" fill="#facc15" stroke="#713f12" stroke-width="2"/>' +
      '<line x1="-4" y1="-7" x2="-4" y2="7" stroke="#1e293b" stroke-width="2.6"/>' +
      '<line x1="3" y1="-7" x2="3" y2="7" stroke="#1e293b" stroke-width="2.6"/>' +
      '<circle cx="9" cy="-1" r="1.5" fill="' + INK + '"/>' +
      '</g>';
  }

  function beetle(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-beetle" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="2" rx="12" ry="9" fill="#92400e" stroke="#451a03" stroke-width="2"/>' +
      '<circle cx="11" cy="2" r="5" fill="#451a03"/>' +
      '<line x1="-12" y1="2" x2="6" y2="2" stroke="#451a03" stroke-width="1.6"/>' +
      '<path d="M14,-1 L20,-6 M14,5 L20,9" stroke="#451a03" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>';
  }

  function worm(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-worm" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-20,6 Q-10,-6 0,4 Q10,14 20,2" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="19" cy="2" r="1.5" fill="' + INK + '"/>' +
      '</g>';
  }

  function squirrel(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-squirrel" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-12,10 Q-32,-12 -14,-24 Q-2,-28 -4,-8" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<ellipse cx="2" cy="8" rx="13" ry="11" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="12" cy="-6" r="9" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
      '<polygon points="8,-13 11,-22 15,-13" fill="#b45309"/>' +
      '<circle cx="15" cy="-7" r="1.8" fill="' + INK + '"/>' +
      '</g>';
  }

  function turtle(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-turtle" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-18,6 A18,16 0 0,1 18,6 Z" fill="#15803d" stroke="#14532d" stroke-width="2"/>' +
      '<circle cx="22" cy="2" r="6" fill="#86efac" stroke="#14532d" stroke-width="1.8"/>' +
      '<circle cx="24" cy="1" r="1.5" fill="' + INK + '"/>' +
      '<rect x="-14" y="6" width="7" height="7" rx="3" fill="#86efac" stroke="#14532d" stroke-width="1.5"/>' +
      '<rect x="7" y="6" width="7" height="7" rx="3" fill="#86efac" stroke="#14532d" stroke-width="1.5"/>' +
      '</g>';
  }

  function dryLeaf(x, y, r) {
    return '<g class="obj-leaf" transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')">' +
      '<ellipse cx="0" cy="0" rx="13" ry="6" fill="#d97706" stroke="#92400e" stroke-width="1.6"/>' +
      '<line x1="-11" y1="0" x2="11" y2="0" stroke="#92400e" stroke-width="1.4"/>' +
      '</g>';
  }

  function trashBin(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-bin" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-14,-14 L14,-14 L11,20 L-11,20 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/>' +
      '<rect x="-17" y="-20" width="34" height="7" rx="3" fill="#15803d" stroke="#14532d" stroke-width="2"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  var figHook = card(
    '<rect x="16" y="16" width="166" height="168" rx="12" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="99" cy="100" r="46" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    goldfish(104, 100, 1.0) +
    '<path d="M188,100 L220,100" stroke="' + SLATE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="218,92 232,100 218,108" fill="' + SLATE + '"/>' +
    '<rect x="236" y="16" width="148" height="168" rx="12" fill="#dcfce7" stroke="#94a3b8" stroke-width="2"/>' +
    '<ellipse cx="310" cy="126" rx="56" ry="32" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' +
    T(310, 62, '?', '?', { size: 46, weight: 800, fill: BLUE }), 200);

  var chainHarm = card(
    '<rect x="14" y="14" width="176" height="156" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="52" y="96" width="18" height="22" rx="3" fill="#92400e"/>' +
    '<rect x="118" y="96" width="18" height="22" rx="3" fill="#92400e"/>' +
    T(102, 142, 'Chặt cây', 'Cut trees', { size: 22, weight: 800, fill: INK }) +
    '<rect x="210" y="14" width="176" height="156" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>' +
    '<ellipse cx="298" cy="82" rx="58" ry="26" fill="#a8a29e" stroke="#57534e" stroke-width="2"/>' +
    T(298, 142, 'Nước bẩn', 'Dirty water', { size: 22, weight: 800, fill: INK }), 186);

  var chainLeave = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#fef3c7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<ellipse cx="116" cy="118" rx="68" ry="28" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
    frog(238, 108, 1.1) +
    '<path d="M196,108 L216,108 M268,108 L314,108" stroke="' + SLATE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="310,100 324,108 310,116" fill="' + SLATE + '"/>' +
    T(200, 44, 'Thiếu chỗ ở, phải đi xa', 'No shelter, moves away', { size: 22, weight: 800, fill: INK }), 194);

  var chainCare = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    tree(74, 118, 1.0) +
    person(186, 126, 0.95, '#2563eb') +
    trashBin(274, 134, 1.05) +
    T(200, 40, 'Trồng cây, bỏ rác đúng chỗ', 'Plant trees, bin rubbish', { size: 22, weight: 800, fill: GREEN }), 194);

  var chainLeaves = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#fef9c3" stroke="#fde047" stroke-width="2"/>' +
    dryLeaf(92, 112, -15) + dryLeaf(148, 128, 12) + dryLeaf(278, 118, -10) +
    worm(116, 146, 1.0) + beetle(224, 124, 1.1) + frog(320, 124, 0.9) +
    T(200, 44, 'Lá rụng là chỗ trú', 'Fallen leaves shelter', { size: 22, weight: 800, fill: AMBER }), 194);

  var chainNoRelease = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#e0f2fe" stroke="#93c5fd" stroke-width="2"/>' +
    '<circle cx="116" cy="126" r="40" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    goldfish(120, 126, 0.95) +
    turtle(278, 130, 1.15) +
    T(200, 42, 'Không thả thú nuôi ra ao', 'Keep pets out of ponds', { size: 22, weight: 800, fill: BLUE }), 194);

  var chainWaterTree = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    sapling(134, 122, 1.25) +
    wateringCan(236, 98, 1.25) +
    '<circle cx="178" cy="106" r="3" fill="#0284c7"/><circle cx="166" cy="118" r="3" fill="#0284c7"/><circle cx="174" cy="130" r="3" fill="#0284c7"/>' +
    T(200, 42, 'Trồng cây xong cần tưới', 'Water young trees', { size: 22, weight: 800, fill: GREEN }), 194);


  var figSpray = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#f0fdf4" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="58" y="84" width="40" height="62" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
    '<path d="M98,92 L134,76" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="154" cy="70" r="3.5" fill="#64748b"/><circle cx="172" cy="64" r="3.5" fill="#64748b"/><circle cx="168" cy="80" r="3.5" fill="#64748b"/>' +
    bee(254, 86, 1.15) +
    T(336, 78, '?', '?', { size: 46, weight: 800, fill: BLUE }), 192);

  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="168" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>'; };
    var s = b(14, 14) + tree(68, 72, 0.85) + trashBin(138, 86, 0.85) + T(104, 144, 'Giữ cây, nước', 'Keep clean', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 14) + sapling(264, 88, 0.9) + wateringCan(330, 74, 0.9) + T(296, 144, 'Trồng và chăm', 'Plant & care', { size: 22, weight: 800, fill: BLUE });
    s += b(14, 196) + dryLeaf(72, 266, -10) + beetle(126, 268, 0.95) + T(104, 326, 'Giữ chỗ trú', 'Keep shelter', { size: 22, weight: 800, fill: AMBER });
    s += b(206, 196) + goldfish(262, 264, 0.8) + turtle(332, 268, 0.85) + T(296, 326, 'Không thả bừa', 'No release', { size: 22, weight: 800, fill: INK });
    return card(s, 378);
  })();

  var figP1 = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="34" y="102" width="332" height="62" rx="8" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>' +
    frog(124, 122, 1.1) +
    T(292, 80, '?', '?', { size: 48, weight: 800, fill: BLUE }), 192);

  var figP2 = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#fef3c7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="14" y="130" width="372" height="48" rx="8" fill="#d6d3d1"/>' +
    sapling(134, 118, 1.2) +
    person(244, 114, 0.95, '#f59e0b') +
    T(336, 72, '?', '?', { size: 46, weight: 800, fill: BLUE }), 192);


  var figP4 = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    person(118, 108, 1.0, '#2563eb') +
    trashBin(214, 118, 1.15) +
    T(324, 84, '?', '?', { size: 48, weight: 800, fill: BLUE }), 192);

  var figA1 = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<ellipse cx="104" cy="126" rx="54" ry="30" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
    squirrel(168, 128, 1.25) +
    T(314, 84, '?', '?', { size: 48, weight: 800, fill: BLUE }), 192);

  var figA2 = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="64" y="68" width="150" height="86" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    turtle(134, 122, 1.35) +
    T(312, 92, '?', '?', { size: 48, weight: 800, fill: BLUE }), 192);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optLake = pic('<ellipse cx="80" cy="70" rx="56" ry="30" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.2"/>' + goldfish(84, 70, 0.85));
  var optTank = pic('<rect x="28" y="28" width="104" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' + goldfish(84, 62, 0.85));
  var optTwoFish = pic('<ellipse cx="80" cy="64" rx="58" ry="34" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' + goldfish(58, 56, 0.6) + goldfish(104, 74, 0.6));

  var optFastWave = pic('<path d="M22,52 Q52,36 82,52 Q112,68 138,52 M22,74 Q52,58 82,74 Q112,90 138,74" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>');

  var optTwoBees = pic(bee(54, 54, 0.95) + bee(108, 72, 0.95));
  var optBeeAway = pic(bee(58, 60, 0.95) + '<path d="M88,60 L128,60" stroke="' + SLATE + '" stroke-width="4" stroke-linecap="round"/><polygon points="124,52 138,60 124,68" fill="' + SLATE + '"/>');

  var optFrogConcrete = pic('<rect x="20" y="78" width="120" height="24" rx="6" fill="#cbd5e1"/>' + frog(80, 66, 1.0));
  var optFrogTree = pic(tree(80, 74, 1.0) + frog(80, 42, 0.7));

  var optWaterSapling = pic(sapling(56, 74, 0.95) + wateringCan(106, 56, 0.95));


  var optOneBottle = pic('<rect x="68" y="34" width="24" height="52" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/><rect x="74" y="24" width="12" height="10" rx="2" fill="#2563eb"/>');
  var optManyHands = pic(person(48, 66, 0.72, '#2563eb') + person(82, 66, 0.72, '#16a34a') + trashBin(120, 72, 0.8));
  var optClock = pic('<circle cx="80" cy="60" r="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><line x1="80" y1="60" x2="80" y2="38" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><line x1="80" y1="60" x2="98" y2="66" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>');

  var optTellAdult = pic(person(54, 64, 0.88, '#16a34a') + person(106, 72, 0.68, '#f59e0b'));
  var optCage = pic('<rect x="40" y="28" width="80" height="68" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="3"/><line x1="60" y1="28" x2="60" y2="96" stroke="#475569" stroke-width="2.5"/><line x1="80" y1="28" x2="80" y2="96" stroke="#475569" stroke-width="2.5"/><line x1="100" y1="28" x2="100" y2="96" stroke="#475569" stroke-width="2.5"/>');
  var optCandy = pic('<circle cx="80" cy="60" r="18" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/><polygon points="62,60 44,48 44,72" fill="#f472b6"/><polygon points="98,60 116,48 116,72" fill="#f472b6"/>');

  var optTurtleLake = pic('<ellipse cx="80" cy="70" rx="56" ry="30" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' + turtle(76, 68, 0.9));
  var optTurtleBush = pic('<ellipse cx="80" cy="76" rx="52" ry="26" fill="#86efac" stroke="#15803d" stroke-width="2"/>' + turtle(76, 72, 0.9));
  var optCaretaker = pic(person(54, 66, 0.82, '#2563eb') + turtle(108, 76, 0.85));

  var figWash = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M14,128 Q130,112 220,134 Q300,150 386,132 L386,178 L14,178 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' +
    '<g class="obj-car"><path d="M70,96 L84,66 L150,66 L168,96 Z" fill="#bae6fd" stroke="#1e3a8a" stroke-width="2.2"/><rect x="52" y="88" width="134" height="28" rx="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2"/><circle cx="84" cy="116" r="11" fill="#1e293b"/><circle cx="154" cy="116" r="11" fill="#1e293b"/></g>' +
    '<g class="obj-foam"><circle cx="64" cy="82" r="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/><circle cx="196" cy="98" r="9" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/><circle cx="212" cy="112" r="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/></g>' +
    person(270, 84, 0.95, '#f59e0b'), 192);
  var figRake = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#fef9c3" stroke="#fde047" stroke-width="2"/>' +
    '<rect x="14" y="140" width="372" height="38" rx="8" fill="#e7e5e4"/>' + tree(84, 94, 1.25) + tree(316, 94, 1.25) +
    dryLeaf(48, 148, -10) + dryLeaf(118, 156, 14) + dryLeaf(166, 150, -20) + dryLeaf(214, 160, 8) + dryLeaf(262, 150, 22) + dryLeaf(346, 158, -12), 192);
  var optFoam = pic('<path d="M14,66 Q48,54 80,66 Q112,78 146,66 L146,102 L14,102 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><circle cx="52" cy="46" r="10" fill="#ffffff" stroke="#64748b" stroke-width="2"/><circle cx="78" cy="38" r="13" fill="#ffffff" stroke="#64748b" stroke-width="2"/><circle cx="106" cy="48" r="9" fill="#ffffff" stroke="#64748b" stroke-width="2"/>');
  var optCar = pic('<path d="M44,60 L56,36 L104,36 L118,60 Z" fill="#bae6fd" stroke="#1e3a8a" stroke-width="2"/><rect x="30" y="54" width="102" height="24" rx="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><circle cx="54" cy="80" r="10" fill="#1e293b"/><circle cx="108" cy="80" r="10" fill="#1e293b"/>');
  var optCaterpillar = pic('<path d="M22,82 Q80,58 138,82" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><g class="obj-caterpillar"><circle cx="58" cy="60" r="9" fill="#a3e635" stroke="#3f6212" stroke-width="2"/><circle cx="72" cy="57" r="9" fill="#a3e635" stroke="#3f6212" stroke-width="2"/><circle cx="86" cy="57" r="9" fill="#a3e635" stroke="#3f6212" stroke-width="2"/><circle cx="101" cy="58" r="10" fill="#84cc16" stroke="#3f6212" stroke-width="2"/><circle cx="104" cy="56" r="1.8" fill="' + INK + '"/></g>');
  var optFarPond = pic('<ellipse cx="34" cy="78" rx="24" ry="13" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><path d="M64,78 L98,78" stroke="' + SLATE + '" stroke-width="3.5" stroke-dasharray="7 5"/><ellipse cx="128" cy="78" rx="24" ry="13" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' + frog(80, 48, 0.85));
  var optSaplingAlone = pic(sapling(80, 66, 1.3));
  var optFence = pic(sapling(80, 60, 1.05) + '<path d="M40,50 V96 M60,50 V96 M100,50 V96 M120,50 V96 M34,64 H126 M34,84 H126" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>');
  var optLeafPond = pic('<ellipse cx="80" cy="66" rx="58" ry="32" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' + dryLeaf(54, 60, 10) + dryLeaf(88, 76, -14) + dryLeaf(106, 54, 20));
  var optSmoke = pic('<path d="M60,58 q-10,-14 2,-24 M84,54 q-10,-16 4,-28 M106,60 q-10,-12 2,-24" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' + dryLeaf(58, 80, -8) + dryLeaf(84, 86, 10) + dryLeaf(108, 78, -16));
  var optLeafTree = pic(tree(48, 56, 0.95) + dryLeaf(30, 98, -8) + dryLeaf(62, 100, 10) + '<rect x="96" y="66" width="48" height="36" rx="4" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/>');

  var lesson = {
    id: 's2-habitat-care',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết việc làm hại và việc giữ gìn nơi sống của cây, con vật.', 'Spot actions that harm or protect the homes of plants and animals.'),
    terms: [
      { vi: 'bảo vệ nơi sống', en: 'protect habitats' },
      { vi: 'nước bẩn', en: 'dirty water' },
      { vi: 'chỗ trú', en: 'shelter' },
      { vi: 'con vật hoang dã', en: 'wild animal' }
    ],
    videos: [
      {
        kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Tự nhiên và Xã hội lớp 2: Giữ nơi sống cho cây và con vật', 'Grade 2 Science: Looking after plant and animal homes'),
        url: searchUrl('Tự nhiên và Xã hội lớp 2 bảo vệ môi trường sống thực vật động vật')
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bảo vệ nơi sống của cây và con vật (tiếng Anh)', 'Protecting plant and animal habitats for kids'),
        url: searchUrl('protecting animal habitats for kids grade 2')
      }
    ],
    steps: {
      hook: {
        scenario: q('Nhà có chú cá vàng nhỏ, cả nhà định thả cá ra hồ.', 'A family has a small pet goldfish and plans to release it in a lake.'),
        figure: {
          svg: figHook,
          alt: q('Chú cá vàng trong bể kính có mũi tên chỉ ra hồ công viên và dấu hỏi.', 'A pet goldfish in a bowl with an arrow pointing to a park lake and a question mark.')
        },
        prompt: q('Thả cá cảnh ra hồ công viên có tốt không?', 'Is releasing a pet fish into a park lake good?'),
        options: [
          { text: q('Tốt, cá được bơi rộng', 'Good, more room to swim'), svg: optLake, alt: q('Cá vàng bơi giữa hồ rộng.', 'Goldfish swimming in a lake.') },
          { text: q('Không nên, cá dễ gặp hại', 'No, it can suffer harm'), svg: optTank, alt: q('Cá vàng sống trong bể chăm sóc.', 'Goldfish cared for in a tank.') },
          { text: q('Cá sẽ tự tìm được bạn', 'It will find new friends'), svg: optTwoFish, alt: q('Hai con cá trong hồ.', 'Two fish in a lake.') }
        ],
        answer: 1,
        reveal: q('Không nên thả cá cảnh ra hồ. Cá nuôi có thể không sống được hoặc tranh chỗ của loài ở đó.', 'Do not release pet fish outdoors. They may not survive or may crowd out local animals.')
      },

      explore: {
        intro: q('Con thử bấm các việc quanh ao để xem nước sạch, chỗ ở và thức ăn đổi ra sao nhé.', 'Try different actions around the pond to see how clean water, shelter and food change.'),
        widget: 's2-habitat-care/pond',
        tasks: [
          { id: 'help-pond', text: q('Thử một việc giúp ao sạch hơn hoặc thêm chỗ ở.', 'Try an action that makes the pond cleaner or adds shelter.'), auto: true },
          { id: 'harm-pond', text: q('Thử một việc làm ao xấu đi rồi bấm Làm lại từ đầu.', 'Try an action that harms the pond, then tap Start again.'), auto: true },
          { id: 'predict-cut', text: q('Mở Đoán trước, đoán rồi bấm Xem thử khi chặt cây ven ao.', 'Open Predict, guess, then tap Try it when bank trees are cut.'), auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Việc con người làm đổi nơi sống', 'Human actions change habitats'),
            items: [
              { text: q('Chặt cây, lấp ao, xả nước bẩn hại nơi sống.', 'Cutting trees, filling ponds, dirty water harm homes.'), svg: chainHarm, alt: q('Gốc cây bị chặt và mặt ao nước đục.', 'Cut tree stumps and muddy pond water.') },
              { text: q('Mất chỗ ở, con vật phải đi nơi khác.', 'Without shelter, animals have to move away.'), svg: chainLeave, alt: q('Con ếch rời ao nước đục đi tìm nơi khác.', 'A frog leaving a muddy pond for another place.') },
              { text: q('Trồng cây, bỏ rác đúng chỗ giúp giữ nơi sống.', 'Planting trees and binning rubbish protect homes.'), svg: chainCare, alt: q('Bạn nhỏ bỏ rác vào thùng bên cạnh cây xanh.', 'A child putting rubbish in a bin beside green trees.') }
            ]
          },
          {
            type: 'check',
            question: {
            id: 'w-harm', type: 'mcq',
            prompt: q('Vì sao không nên rửa xe ngay cạnh suối?', 'Why should we not wash a car right beside a stream?'),
            figure: { svg: figWash, alt: q('Chiếc xe đỏ dính bọt xà phòng đỗ sát dòng suối, một người đứng cạnh.', 'A soapy red car parked right by a stream with a person beside it.') },
            options: [
              { text: q('Xà phòng trôi xuống suối', 'Soap runs into the stream'), svg: optFoam, alt: q('Bọt xà phòng nổi trên dòng nước đục.', 'Soap bubbles on cloudy water.'), correct: true, feedback: q('Đúng rồi. Nước xà phòng làm bẩn chỗ ở của tôm cá.', 'Right. Soapy water dirties the home of fish and shrimp.') },
              { text: q('Nước suối chảy nhanh hơn', 'The stream flows faster'), svg: optFastWave, alt: q('Những gợn sóng nước chảy nhanh.', 'Fast-flowing waves.'), feedback: q('Rửa xe có làm suối dốc hơn không? Con xem bọt chảy đi đâu nhé.', 'Does washing a car make a stream steeper? See where the foam goes.') },
              { text: q('Xe sẽ khó sạch hơn', 'The car gets less clean'), svg: optCar, alt: q('Một chiếc xe màu đỏ.', 'A red car.'), feedback: q('Xe vẫn sạch được. Con nghĩ tới ai đang sống dưới suối nhé.', 'The car can still get clean. Think of who lives in the stream.') }
            ],
            explain: q('Nước rửa xe có xà phòng và dầu. Chảy xuống suối thì hại cây và con vật ở đó.', 'Car wash water has soap and oil. In a stream it harms the plants and animals there.')
          }
          },
          {
            type: 'chain',
            title: q('Chăm cây và giữ chỗ trú nhỏ', 'Caring for plants and tiny shelters'),
            items: [
              { text: q('Lá rụng, cỏ rậm là chỗ trú của bọ nhỏ.', 'Fallen leaves and grass shelter tiny creatures.'), svg: chainLeaves, alt: q('Lá khô trên đất là chỗ trú của giun đất, bọ cánh cứng và ếch nhỏ.', 'Fallen leaves sheltering an earthworm, a beetle and a small frog.') },
              { text: q('Không thả cá cảnh, thú nuôi ra ao rừng.', 'Do not release pet fish or pets outdoors.'), svg: chainNoRelease, alt: q('Cá vàng trong bể và rùa cảnh không thả ra ao.', 'Pet goldfish and pet turtle kept safely at home.') },
              { text: q('Trồng cây xong cần tưới nước để cây sống.', 'After planting a tree, water it to grow.'), svg: chainWaterTree, alt: q('Bình tưới nước cho cây con mới trồng.', 'Watering can watering a newly planted sapling.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Có bạn nghĩ quét sạch lá khô luôn tốt. Nhưng lá rụng là chỗ trú của giun đất và bọ nhỏ.', 'Some think sweeping up every leaf is always good. But fallen leaves shelter earthworms and small bugs.')
          },
          {
            type: 'check',
            question: {
              id: 'w-pesticide',
              type: 'mcq',
              prompt: q('Phun quá nhiều thuốc trừ sâu có thể gây điều gì?', 'What can spraying too much bug spray cause?'),
              figure: { svg: figSpray, alt: q('Bình phun thuốc trong vườn cạnh chú ong và dấu hỏi.', 'A garden sprayer beside a bee and a question mark.') },
              options: [
                { text: q('Chỉ có sâu hại biến mất', 'Only harmful grubs disappear'), svg: optCaterpillar, alt: q('Một con sâu trên cành lá.', 'A caterpillar on a twig.'), feedback: q('Thuốc bay khắp vườn. Thuốc có biết con nào là sâu, con nào là ong không?', 'The spray drifts everywhere. Can it tell a grub from a bee?')},
                {
                  text: q('Bướm và ong tới nhiều hơn', 'More bees and butterflies come'),
                  svg: optTwoBees,
                  alt: q('Hai chú ong bay trong vườn.', 'Two bees flying in a garden.'),
                  feedback: q('Thuốc trừ sâu diệt sâu bọ, vậy ong và bướm có an toàn khi tới gần không?', 'Bug spray kills insects, so would bees and butterflies feel safe nearby?')
                },
                {
                  text: q('Hại cả ong, bướm có ích', 'Harms helpful bees and insects'),
                  svg: optBeeAway,
                  alt: q('Chú ong bay tránh đi.', 'A bee flying away.'),
                  correct: true,
                  feedback: q('Đúng rồi! Dùng quá nhiều thuốc trừ sâu có thể làm hại cả ong, bướm có ích.', 'Right! Using too much bug spray can harm helpful bees and butterflies too.')
                }
              ],
              explain: q('Dùng quá nhiều thuốc trừ sâu có thể làm hại đất, nước và cả các loài có ích.', 'Too much bug spray can harm soil, water and helpful insects like bees.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bốn khung tóm tắt: giữ cây và nước sạch, trồng và chăm cây, giữ chỗ trú nhỏ, không thả thú nuôi ra ngoài.', 'Four summary boxes: keep plants and water clean, plant and care, keep tiny shelters, do not release pets.')
        },
        keyPoints: [
          { text: q('Giữ nước sạch, không xả rác.', 'Keep water clean, bin rubbish.'), svg: chainCare, alt: q('Trồng cây và bỏ rác đúng chỗ.', 'Plant trees and bin rubbish.') },
          { text: q('Trồng cây xong nhớ chăm tưới.', 'Water newly planted young trees.'), svg: chainWaterTree, alt: q('Tưới nước cho cây non.', 'Watering a young sapling.') },
          { text: q('Lá rụng là chỗ trú nhỏ.', 'Fallen leaves shelter tiny animals.'), svg: chainLeaves, alt: q('Lá khô che chở bọ nhỏ.', 'Dry leaves sheltering small bugs.') },
          { text: q('Không thả thú nuôi ra ngoài.', 'Never release pets into nature.'), svg: chainNoRelease, alt: q('Cá cảnh và rùa nuôi ở nhà.', 'Pet fish and turtle kept safely.') }
        ],
        links: [
          {
            lesson: 's2-habitats',
            note: q('Bài trước cho biết mỗi loài sống trên cạn hay dưới nước; bài này giúp con biết cách giữ gìn những nơi sống đó.', 'The earlier lesson showed where plants and animals live; this lesson shows how to look after those homes.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p1', kind: 'connect', type: 'mcq',
            prompt: q('Lấp ao làm sân. Bạn nói ếch sang ao khác là xong. Đúng không?', 'A pond is filled for a yard. A friend says the frogs just move ponds. True?'),
            figure: { svg: figP1, alt: q('Con ếch ngồi trên nền sân phẳng, không còn nước.', 'A frog sitting on a flat dry yard with no water left.') },
            options: [
              { text: q('Chưa chắc, ao khác ở xa', 'Not sure, ponds are far'), svg: optFarPond, alt: q('Ao cũ đã cạn, ao mới ở xa, con ếch ở giữa đường.', 'A dry old pond, a new pond far away, and a frog in between.'), correct: true, feedback: q('Đúng rồi. Đường xa, nắng khô, ếch có thể không tới được ao mới.', 'Right. The way is long and dry, so frogs may never reach a new pond.') },
              { text: q('Đúng, ếch ở lại sân được', 'True, frogs can use yards'), svg: optFrogConcrete, alt: q('Con ếch ngồi trên nền xi măng.', 'A frog on concrete ground.'), feedback: q('Da ếch luôn cần ẩm. Con sờ sân nắng xem khô hay ẩm nhé.', 'Frog skin must stay damp. Is a sunny yard dry or damp?') },
              { text: q('Đúng, ếch lên cây ở', 'True, frogs live up trees'), svg: optFrogTree, alt: q('Con ếch trên ngọn cây.', 'A frog up in a tree.'), feedback: q('Ếch ở ao đẻ trứng ở đâu con nhỉ? Trên cây có chỗ đó không?', 'Where do pond frogs lay eggs? Is there such a place up a tree?') }
            ],
            explain: q('Mất ao, ếch phải đi tìm nước. Ao khác có thể xa hoặc đã có nhiều con vật ở.', 'Without the pond, frogs must look for water. Other ponds may be far or already full.')
          },
          {
            id: 'p2', kind: 'find-error', type: 'mcq',
            prompt: q('Minh trồng cây xong thì bỏ mặc. Minh nghĩ nhầm điều gì?', 'Minh plants a tree, then leaves it. Which wrong idea does Minh have?'),
            figure: { svg: figP2, alt: q('Cây non mới trồng trên đất khô, một bạn nhỏ đứng cạnh.', 'A young tree in dry soil with a child beside it.') },
            options: [
              { text: q('Cây non cần được rào', 'Young trees need a fence'), svg: optFence, alt: q('Cây non có hàng rào nhỏ.', 'A young tree behind a small fence.'), feedback: q('Rào giúp cây khỏi bị giẫm. Điều này đúng hay sai con?', 'A fence stops people stepping on it. Is this idea right or wrong?') },
              { text: q('Trồng xong cây tự sống', 'Planted trees manage alone'), svg: optSaplingAlone, alt: q('Một cây non đứng một mình.', 'A young tree all alone.'), correct: true, feedback: q('Đúng rồi. Rễ cây mới trồng còn yếu nên phải tưới và chăm.', 'Right. New roots are weak, so the tree needs water and care.') },
              { text: q('Cây cần nước mới lớn', 'Trees need water to grow'), svg: optWaterSapling, alt: q('Bình tưới nước cho cây non.', 'A watering can by a young tree.'), feedback: q('Điều này đúng mà. Con tìm điều sai khiến Minh bỏ mặc cây nhé.', 'That one is true. Find the wrong idea that made Minh leave the tree.') }
            ],
            explain: q('Trồng cây mới là bước đầu. Tưới và chăm thì cây mới sống.', 'Planting is only the first step. Water and care keep the tree alive.')
          },
          {
            id: 'p3', kind: 'what-if', type: 'mcq',
            prompt: q('Nếu vườn trường đầy lá khô, dọn thế nào cho hợp?', 'If the school garden is full of dry leaves, what is a good way to tidy?'),
            figure: { svg: figRake, alt: q('Vườn trường có hai cây, lá khô rơi trên lối đi và quanh gốc cây.', 'A school garden with two trees and dry leaves on the path and round the trunks.') },
            options: [
              { text: q('Gom lại rồi đốt hết', 'Pile them up and burn'), svg: optSmoke, alt: q('Đống lá khô bốc khói.', 'A smoking pile of dry leaves.'), feedback: q('Khói có dễ thở không? Bọ nhỏ trong lá sẽ thế nào con?', 'Is smoke nice to breathe? What about the bugs in the leaves?') },
              { text: q('Quét hết xuống ao cá', 'Sweep all into the pond'), svg: optLeafPond, alt: q('Lá khô nổi đầy mặt ao.', 'Dry leaves floating on a pond.'), feedback: q('Nhiều lá thối trong ao thì nước còn sạch cho cá không con?', 'If many leaves rot in the pond, is the water still clean for fish?') },
              { text: q('Quét lối đi, chừa gốc cây', 'Clear paths, leave round trees'), svg: optLeafTree, alt: q('Lá khô để lại quanh gốc cây, lối đi sạch.', 'Leaves left round a trunk, and a clean path.'), correct: true, feedback: q('Đúng rồi. Lối đi sạch mà bọ nhỏ vẫn còn chỗ trú.', 'Right. The path is clean and small bugs keep their shelter.') }
            ],
            explain: q('Lối đi cần sạch để khỏi trượt. Lá quanh gốc cây là chỗ trú của bọ và giữ đất ẩm.', 'Paths must be clear so nobody slips. Leaves round trees shelter bugs and keep soil damp.')
          },
          {
            id: 'p4',
            kind: 'connect',
            type: 'mcq',
            prompt: q('Bạn nhỏ nhặt vỏ chai ở công viên. Một người có ích không?', 'A child picks up bottles in a park. Does one person help?'),
            figure: { svg: figP4, alt: q('Bạn nhỏ đứng cạnh thùng rác xanh trong công viên và dấu hỏi.', 'A child standing beside a green park bin with a question mark.') },
            options: [
              {
                text: q('Ít quá nên không đổi gì', 'Too small to make change'),
                svg: optOneBottle,
                alt: q('Một chiếc chai nhựa.', 'One plastic bottle.'),
                feedback: q('Nếu ai cũng nhặt một chiếc chai bỏ đúng thùng, công viên có sạch hơn nhiều không?', 'If everyone picks up even one bottle, would the park become much cleaner?')
              },
              {
                text: q('Có, nhiều người góp sức', 'Yes, small acts add up'),
                svg: optManyHands,
                alt: q('Nhiều bạn nhỏ cùng bỏ rác vào thùng.', 'Children putting rubbish into a bin together.'),
                correct: true,
                feedback: q('Đúng rồi! Mỗi bạn làm một việc vừa sức sẽ giúp nơi sống quanh mình sạch đẹp hơn.', 'Right! When each child does a small helpful act, our shared habitats stay cleaner.')
              },
              {
                text: q('Chỉ ích khi nhặt cả ngày', 'Only if done all day'),
                svg: optClock,
                alt: q('Chiếc đồng hồ tròn.', 'A round clock.'),
                feedback: q('Trẻ em chỉ cần góp việc vừa sức mỗi ngày. Nhặt vài món rác đúng chỗ đã có ích chưa?', 'Children only need to do safe, manageable acts. Does binning a few items already help?')
              }
            ],
            explain: q('Mỗi người nhặt một ít thì công viên sạch hẳn. Nhặt xong con nhớ rửa tay.', 'A little from each person makes the park clean. Wash your hands afterwards.')
          }
        ]
      },

      apply: {
        intro: q('Gặp hai chuyện này ngoài đời, con làm gì nhé.', 'What would you do if these two things really happened?'),
        questions: [
          {
            id: 'a1',
            kind: 'real-world',
            type: 'mcq',
            prompt: q('Gặp chú sóc hoang bị đau chân ở ven vườn. Con làm gì?', 'You see a wild squirrel with a sore paw by the garden. What do you do?'),
            figure: { svg: figA1, alt: q('Chú sóc nâu ngồi yên bên bụi cỏ xanh và dấu hỏi.', 'A brown squirrel sitting quietly beside green bushes with a question mark.') },
            options: [
              {
                text: q('Đứng xa và gọi người lớn', 'Stay back, tell an adult'),
                svg: optTellAdult,
                alt: q('Bạn nhỏ đứng nói chuyện cùng người lớn.', 'A child telling a grown-up.'),
                correct: true,
                feedback: q('Đúng rồi! Con vật hoang có thể sợ và cắn khi đau. Đứng xa và báo người lớn là an toàn nhất.', 'Right! A wild animal can be scared when hurt. Staying back and telling a grown-up is safest.')
              },
              {
                text: q('Ôm về nhà nuôi trong lồng', 'Take it home in a cage'),
                svg: optCage,
                alt: q('Một chiếc lồng sắt nhỏ.', 'A small cage.'),
                feedback: q('Tự bắt con vật hoang có thể làm nó hoảng sợ và làm con bị thương. Con nên nhờ ai giúp?', 'Touching a wild animal can scare it and hurt you. Who should you ask for help?')
              },
              {
                text: q('Lại gần cho ăn bánh kẹo', 'Go close and feed it candy'),
                svg: optCandy,
                alt: q('Một viên kẹo màu hồng.', 'A pink sweet.'),
                feedback: q('Lại quá gần làm sóc sợ, còn bánh kẹo không hợp với sóc hoang. Con nên làm gì an toàn hơn?', 'Getting too close scares it, and sweets are not safe for squirrels. What is safer?')
              }
            ],
            explain: q('Gặp con vật hoang bị đau, không tự bắt hay cho ăn mà đứng xa báo người lớn.', 'If you see a hurt wild animal, do not touch or feed it; stay back and tell a grown-up.')
          },
          {
            id: 'a2',
            kind: 'real-world',
            type: 'mcq',
            prompt: q('Gia đình không nuôi rùa cảnh nữa. Cách nào tốt nhất?', 'A family cannot keep their pet turtle. What is best to do?'),
            figure: { svg: figA2, alt: q('Chú rùa cảnh trong bể nước ở nhà và dấu hỏi.', 'A pet turtle in a home tank with a question mark.') },
            options: [
              {
                text: q('Thả xuống hồ công viên', 'Release it in park lake'),
                svg: optTurtleLake,
                alt: q('Chú rùa bị thả xuống hồ công viên.', 'Turtle put into a park lake.'),
                feedback: q('Rùa cảnh quen được nuôi có thể không sống được ngoài hồ hoặc tranh chỗ của loài khác.', 'A pet turtle may struggle to survive in a park lake or crowd out local animals.')
              },
              {
                text: q('Thả vào bụi cây sau nhà', 'Leave it in back bushes'),
                svg: optTurtleBush,
                alt: q('Chú rùa cạnh bụi cây.', 'Turtle beside bushes.'),
                feedback: q('Bỏ rùa cảnh ngoài bụi cây khiến nó thiếu thức ăn và nước sạch. Ai có thể chăm nó tiếp?', 'Leaving a pet turtle in bushes leaves it without care. Who could look after it properly?')
              },
              {
                text: q('Nhờ người biết chăm nuôi', 'Give it to a caretaker'),
                svg: optCaretaker,
                alt: q('Người biết chăm sóc nhận nuôi chú rùa.', 'A caretaker looking after the turtle.'),
                correct: true,
                feedback: q('Đúng rồi! Gửi cho người biết chăm nuôi giúp rùa an toàn và không ảnh hưởng loài hoang dã.', 'Right! Giving it to a proper caretaker keeps the turtle safe and protects wild habitats.')
              }
            ],
            explain: q('Không thả thú nuôi ra tự nhiên; hãy gửi cho người có thể chăm sóc đúng cách.', 'Never release pets into the wild; find a responsible person who can care for them.')
          }
        ],
        mission: q('Con cùng người lớn tưới một chậu cây hoặc nhặt rác quanh nhà bỏ vào đúng thùng nhé.', 'With a grown-up, water a plant or bin rubbish around your home.')
      },

      review: {
        cards: [
          { id: 'r-harm', front: q('Những việc nào có thể làm hại nơi sống của cây và con vật?', 'Which actions can harm plant and animal homes?'), back: q('Chặt nhiều cây, lấp ao, xả rác và nước bẩn, dùng quá nhiều thuốc trừ sâu.', 'Cutting many trees, filling ponds, dumping rubbish or dirty water, and overusing bug spray.') },
          { id: 'r-effect', front: q('Khi mất nơi sống, con vật có thể gặp điều gì?', 'What can happen to animals when they lose their habitat?'), back: q('Chúng thiếu thức ăn, thiếu chỗ ở, có thể phải đi nơi khác hoặc không sống được.', 'They lack food and shelter and may have to move away or struggle to survive.') },
          { id: 'r-pet', front: q('Có nên thả cá cảnh, thú nuôi ra ao hồ không?', 'Should you release pet fish or pets into ponds or woods?'), back: q('Không nên, vì chúng có thể không sống được hoặc tranh chỗ của loài ở đó.', 'No, because they may not survive or may crowd out local species.') },
          { id: 'r-leaves', front: q('Vì sao không nên lúc nào cũng dọn sạch trơn lá khô, cỏ rậm?', 'Why is sweeping every dry leaf and grass patch not always good?'), back: q('Vì lá rụng và cỏ rậm là chỗ trú của giun đất, bọ cánh cứng và nhiều con vật nhỏ.', 'Because fallen leaves and grass shelter earthworms, beetles and many small animals.') },
          { id: 'r-wild', front: q('Gặp con vật hoang bị đau, con nên làm gì?', 'What should you do if you see a hurt wild animal?'), back: q('Không tự bắt hay lại gần, mà đứng xa và báo cho người lớn.', 'Do not catch or touch it; stay back and tell a grown-up.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

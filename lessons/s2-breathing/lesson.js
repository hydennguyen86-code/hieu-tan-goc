/* [Gemini] s2-breathing · Con hít thở như thế nào? (grade 2, Tự nhiên và Xã hội 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề Con người và sức khoẻ lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * An toàn & chính xác: không yêu cầu nhịn thở, bịt mũi, bịt miệng hay thở gấp liên tục; chỉ dùng từ "không khí";
 * không ghi số điện thoại cấp cứu; hình cơ thể đơn giản, mặc áo, trung tính; hai lá phổi ở ngực, dạ dày thấp hơn và nối đường khác.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', ROSE = '#be123c', SKIN = '#fed7aa', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function ask(x, y) { return T(x, y, '?', '?', { size: 52, weight: 800, fill: GREY }); }

  function torsoOutline(cx, yTop) {
    return '<rect x="' + (cx - 60) + '" y="' + (yTop + 48) + '" width="120" height="132" rx="26" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + kidHead(cx, yTop + 24, 24, false) +
      '<circle cx="' + cx + '" cy="' + (yTop + 28) + '" r="2.6" fill="' + LINE + '"/>';
  }
  /** Two lungs joined to one windpipe that splits in two. */
  function lungsPair(cx, cy, rx, ry, tube) {
    var top = cy - ry - (tube || 36), fork = cy - ry * 0.55;
    return '<g class="obj-lung"><ellipse cx="' + (cx - rx - 4) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/></g>' +
      '<g class="obj-lung"><ellipse cx="' + (cx + rx + 4) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/></g>' +
      [['#1e40af', 12], ['#93c5fd', 8]].map(function (p) { return '<path d="M' + cx + ',' + top + ' V' + fork + ' M' + cx + ',' + fork + ' L' + (cx - rx * 0.9) + ',' + (cy - ry * 0.15) + ' M' + cx + ',' + fork + ' L' + (cx + rx * 0.9) + ',' + (cy - ry * 0.15) + '" fill="none" stroke="' + p[0] + '" stroke-width="' + p[1] + '" stroke-linecap="round"/>'; }).join('');
  }
  function kidHead(cx, cy, r, mask) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<path d="M' + (cx - r) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - r - 14) + ' ' + (cx + r) + ',' + (cy - 4) + ' Q' + (cx + 4) + ',' + (cy - r + 4) + ' ' + (cx - r) + ',' + (cy - 4) + ' Z" fill="' + INK + '"/>' +
      '<circle cx="' + (cx - r * 0.34) + '" cy="' + (cy - 2) + '" r="2.6" fill="' + INK + '"/><circle cx="' + (cx + r * 0.34) + '" cy="' + (cy - 2) + '" r="2.6" fill="' + INK + '"/>';
    if (mask) {
      s += '<rect x="' + (cx - r * 0.65) + '" y="' + (cy + 4) + '" width="' + (r * 1.3) + '" height="' + (r * 0.65) + '" rx="6" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2"/>';
    } else {
      s += '<path d="M' + (cx - 6) + ',' + (cy + r * 0.38) + ' Q' + cx + ',' + (cy + r * 0.56) + ' ' + (cx + 6) + ',' + (cy + r * 0.38) + '" fill="none" stroke="' + LINE + '" stroke-width="2.2"/>';
    }
    return s;
  }

  function limb(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** Running child (about 100 wide, 130 tall) around (x, y) = middle of the body. */
  function runner(x, y, s, shirt) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + limb('M-14,-14 L-34,2 L-24,16 M14,-14 L32,0 L44,-14', SKIN, 8) +
      limb('M-6,20 L-20,40 L-42,44 M6,20 L28,34 L30,56', '#334155', 10) + '<rect x="-17" y="-24" width="34" height="46" rx="10" fill="' + shirt + '" stroke="#1e3a8a" stroke-width="2.5"/></g>' + kidHead(x, y - 44 * s, 20 * s, false);
  }
  /** Child resting on a bench, seen from the side. */
  function rester(x, y, shirt) {
    return '<g transform="translate(' + x + ',' + y + ')"><rect x="-44" y="34" width="110" height="10" rx="4" fill="#a16207"/><rect x="-36" y="44" width="9" height="32" fill="#a16207"/><rect x="50" y="44" width="9" height="32" fill="#a16207"/>' +
      limb('M4,24 H40 V68', '#334155', 13) + '<rect x="-17" y="-24" width="34" height="54" rx="10" fill="' + shirt + '" stroke="#78350f" stroke-width="2.5"/>' + limb('M4,-10 L18,12 L36,18', SKIN, 8) + '</g>' + kidHead(x, y - 46, 22, false);
  }
  var MOON = '<path d="M344,28 A26,26 0 1 0 362,72 A21,21 0 1 1 344,28 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
  function sleeper(cx, cy) {
    return '<rect x="' + (cx - 36) + '" y="' + (cy + 10) + '" width="72" height="22" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="23" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 23) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 38) + ' ' + (cx + 23) + ',' + (cy - 3) + ' Q' + (cx + 4) + ',' + (cy - 18) + ' ' + (cx - 23) + ',' + (cy - 3) + ' Z" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 12) + ',' + (cy + 1) + ' q4,4 8,0 M' + (cx + 4) + ',' + (cy + 1) + ' q4,4 8,0" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><path d="M' + (cx - 5) + ',' + (cy + 11) + ' q5,3 10,0" fill="none" stroke="' + LINE + '" stroke-width="2"/>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: neutral clothed torso with air entering nose and '?' inside (does NOT draw lungs or stomach!)
  var figHook = card(
    '<rect width="400" height="216" fill="#f8fafc"/>' +
    torsoOutline(200, 18) +
    '<path d="M126,42 H166" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round"/><polygon points="174,42 162,35 162,49" fill="' + GREEN + '"/>' +
    ask(200, 146), 216);

  // Chain 1: air in (nose -> windpipe -> lungs), two lungs in chest, air out
  var figChainIn = card(
    '<rect width="400" height="224" fill="#f8fafc"/>' +
    torsoOutline(136, 16) +
    lungsPair(136, 134, 24, 34) +
    '<path d="M136,56 V92" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round"/><polygon points="136,98 129,87 143,87" fill="' + GREEN + '"/>' +
    T(300, 96, 'Hít vào', 'Breathe in', { size: 26, weight: 800, fill: GREEN }), 224);

  var figChainTwo = card(
    '<rect width="400" height="224" fill="#f8fafc"/>' +
    torsoOutline(136, 16) +
    lungsPair(136, 132, 26, 36) +
    T(300, 96, '2 lá phổi', '2 lungs', { size: 26, weight: 800, fill: ROSE }), 224);

  var figChainOut = card(
    '<rect width="400" height="224" fill="#f8fafc"/>' +
    torsoOutline(136, 16) +
    lungsPair(136, 134, 18, 28) +
    '<path d="M136,96 V60" stroke="' + AMBER + '" stroke-width="4.5" stroke-linecap="round"/><polygon points="136,52 129,63 143,63" fill="' + AMBER + '"/>' +
    T(300, 96, 'Thở ra', 'Breathe out', { size: 26, weight: 800, fill: AMBER }), 224);

  // Check 1 (w-path-order): 3 numbered empty circles 1 -> 2 -> 3 with '?' (no organ labels!)
  var figPathAsk = card(
    '<rect width="400" height="210" fill="#f8fafc"/>' +
    '<circle cx="76" cy="96" r="32" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/><text x="76" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">1</text>' +
    '<path d="M116,96 H152" stroke="' + GREY + '" stroke-width="4"/><polygon points="160,96 148,89 148,103" fill="' + GREY + '"/>' +
    '<circle cx="200" cy="96" r="32" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/><text x="200" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">2</text>' +
    '<path d="M240,96 H276" stroke="' + GREY + '" stroke-width="4"/><polygon points="284,96 272,89 272,103" fill="' + GREY + '"/>' +
    '<circle cx="324" cy="96" r="32" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/><text x="324" y="106" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">3</text>' +
    T(200, 174, '?', '?', { size: 36, weight: 800, fill: GREY }), 210);

  // Chain 2: breathing during sleep, faster after running, mask in dust
  var figChainSleep = card('<rect width="400" height="214" fill="#c7d2fe"/>' + MOON + '<rect x="52" y="132" width="256" height="54" rx="16" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' + sleeper(106, 114), 214);

  var figChainRun = card('<rect width="400" height="214" fill="#f0fdf4"/><rect y="164" width="400" height="50" fill="#bbf7d0"/>' + runner(120, 106, 1.1, '#3b82f6') + T(284, 96, 'Thở nhanh hơn', 'Faster breathing', { size: 25, weight: 800, fill: GREEN }), 214);

  var figChainCare = card('<rect width="400" height="214" fill="#f8fafc"/>' + kidHead(110, 106, 46, true) + T(284, 100, 'Đeo khẩu trang', 'Wear a mask', { size: 25, weight: 800, fill: BLUE }), 214);

  // Check 2 (w-sleep-myth): sleeping child under moon with '?' (no breathing arrows!)
  var figSleepAsk = card('<rect width="400" height="214" fill="#c7d2fe"/>' + MOON + '<rect x="40" y="138" width="226" height="50" rx="14" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' + sleeper(92, 120) + ask(326, 164), 214);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="172" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = box(14, 14) + lungsPair(104, 80, 18, 24, 24) + T(104, 134, 'Phổi nở ra', 'Lungs grow', { size: 24, weight: 800, fill: GREEN });
    s += box(206, 14) + lungsPair(296, 80, 13, 18, 30) + T(296, 134, 'Phổi nhỏ lại', 'Lungs shrink', { size: 24, weight: 800, fill: AMBER });
    s += box(14, 200) + runner(104, 254, 0.62, '#3b82f6') + T(104, 320, 'Thở nhanh', 'Run: faster', { size: 24, weight: 800, fill: BLUE });
    s += box(206, 200) + kidHead(296, 254, 24, true) + T(296, 320, 'Tránh bụi', 'Avoid dust', { size: 24, weight: 800, fill: INK });
    return card(s, 386);
  })();

  var kpIn = card(lungsPair(200, 96, 24, 32) + '<path d="M200,18 V48" stroke="' + GREEN + '" stroke-width="4"/><polygon points="200,56 193,45 207,45" fill="' + GREEN + '"/>', 160);
  var kpOut = card(lungsPair(200, 96, 16, 24) + '<path d="M200,54 V24" stroke="' + AMBER + '" stroke-width="4"/><polygon points="200,16 193,27 207,27" fill="' + AMBER + '"/>', 160);
  var kpRun = card(runner(200, 82, 1.05, '#3b82f6'), 160);
  var kpCare = card(kidHead(200, 80, 40, true), 160);

  // Practice 1 (find-error): neutral thinking child with '?' (never holding breath!)
  var figHoldErr = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    kidHead(142, 108, 42, false) +
    '<rect x="234" y="48" width="120" height="114" rx="20" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' +
    ask(294, 122), 214);

  // Practice 2 (what-if): child jogging on track with '?' (no breath bar!)
  var figRunAsk = card('<rect width="400" height="214" fill="#f0fdf4"/><rect y="176" width="400" height="38" fill="#bbf7d0"/>' + rester(130, 104, '#f59e0b') + ask(300, 126), 214);

  // Practice 3 (explain): torso with arrow entering nose and '?' on chest (no expansion drawn!)
  var figChestAsk = card(
    '<rect width="400" height="216" fill="#f8fafc"/>' +
    torsoOutline(200, 18) +
    '<path d="M126,42 H166" stroke="' + BLUE + '" stroke-width="4.5" stroke-linecap="round"/><polygon points="174,42 162,35 162,49" fill="' + BLUE + '"/>' +
    ask(200, 146), 216);

  // Practice 4 (connect): torso outline with '?' inside chest (no 2 lungs drawn!)
  var figCountAsk = card(
    '<rect width="400" height="216" fill="#f8fafc"/>' +
    torsoOutline(200, 18) +
    ask(200, 144), 216);

  // Apply 1 (real-world): dusty road with truck and '?' (no mask shown!)
  var figDustAsk = card(
    '<rect width="400" height="214" fill="#f1f5f9"/>' +
    '<rect y="148" width="400" height="66" fill="#cbd5e1"/>' +
    '<rect x="50" y="84" width="128" height="64" rx="8" fill="#64748b" stroke="#334155" stroke-width="3"/>' +
    '<circle cx="80" cy="152" r="14" fill="#1e293b"/><circle cx="148" cy="152" r="14" fill="#1e293b"/>' +
    '<circle cx="212" cy="126" r="18" fill="#94a3b8"/><circle cx="236" cy="112" r="22" fill="#94a3b8"/>' +
    ask(320, 126), 214);

  // Apply 2 (real-world): small bead beside warning triangle and '?'
  var figBeadAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<polygon points="134,54 194,162 74,162" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<text x="134" y="142" text-anchor="middle" font-size="52" font-weight="800" fill="' + AMBER + '">!</text>' +
    '<circle cx="240" cy="116" r="12" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>' +
    ask(316, 132), 214);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optLungs = pic(lungsPair(80, 72, 20, 28, 26));
  var optStomach = pic('<ellipse cx="80" cy="70" rx="28" ry="20" fill="#fde68a" stroke="' + AMBER + '" stroke-width="3"/><rect x="75" y="22" width="10" height="32" rx="4" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/>');
  var optArms = pic('<ellipse cx="80" cy="60" rx="40" ry="29" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/><path d="M60,52 Q80,40 100,52 M54,68 Q80,56 106,68" fill="none" stroke="#9d174d" stroke-width="2.5"/>');
  var optPathDown = pic(kidHead(22, 60, 17, false) + '<circle cx="22" cy="62" r="2.4" fill="' + LINE + '"/>'+'<path d="M47,60 h9" stroke="' + GREY + '" stroke-width="3.5"/><polygon points="64,60 55,54 55,66" fill="' + GREY + '"/>'+'<rect x="74" y="38" width="12" height="44" rx="5" fill="#93c5fd" stroke="#1e40af" stroke-width="2"/>'+'<path d="M93,60 h9" stroke="' + GREY + '" stroke-width="3.5"/><polygon points="110,60 101,54 101,66" fill="' + GREY + '"/>'+['-10','10'].map(function (d) { return '<ellipse cx="' + (134 + Number(d)) + '" cy="60" rx="9" ry="19" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/>'; }).join(''));
  var optPathBelly = pic(kidHead(24, 60, 17, false) + '<circle cx="24" cy="62" r="2.4" fill="' + LINE + '"/>'+'<path d="M46,60 h9" stroke="' + GREY + '" stroke-width="3.5"/><polygon points="63,60 54,54 54,66" fill="' + GREY + '"/>'+'<ellipse cx="110" cy="62" rx="30" ry="20" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>');
  var optPathUp = pic(['-10','10'].map(function (d) { return '<ellipse cx="' + (26 + Number(d)) + '" cy="60" rx="9" ry="19" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/>'; }).join('')+'<path d="M50,60 h9" stroke="' + GREY + '" stroke-width="3.5"/><polygon points="67,60 58,54 58,66" fill="' + GREY + '"/>'+'<rect x="74" y="38" width="12" height="44" rx="5" fill="#93c5fd" stroke="#1e40af" stroke-width="2"/>'+'<path d="M93,60 h9" stroke="' + GREY + '" stroke-width="3.5"/><polygon points="110,60 101,54 101,66" fill="' + GREY + '"/>'+kidHead(136, 60, 17, false) + '<circle cx="136" cy="62" r="2.4" fill="' + LINE + '"/>');
  var optSleepStop = pic('<rect x="34" y="42" width="92" height="36" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/><line x1="56" y1="60" x2="104" y2="60" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>');
  var optSleepBreath = pic('<path d="M24,64 Q44,36 64,64 T104,64 T136,64" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>');
  var optWakeOnly = pic('<circle cx="80" cy="60" r="26" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>');
  var optSteady = pic('<path d="M22,64 Q40,42 58,64 T94,64 T130,64" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>');
  var optBigLung = pic(lungsPair(80, 72, 24, 34, 28));
  var optClock = pic(kidHead(80, 62, 32, false) + '<path d="M120,34 q8,12 0,16 q-8,-4 0,-16 Z M38,40 q8,12 0,16 q-8,-4 0,-16 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>');
  var optWaveSlow = pic('<path d="M16,60 q7,-30 14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0" fill="none" stroke="' + BLUE + '" stroke-width="4.5" stroke-linecap="round"/>');
  var optWaveFast = pic('<path d="M16,60 q6,-30 12,0 t12,0 t14,0 q9,-24 18,0 t22,0 q14,-18 28,0 t24,0" fill="none" stroke="' + BLUE + '" stroke-width="4.5" stroke-linecap="round"/>');
  var optWaveSame = pic('<path d="M16,60 q7,-20 14,0 t14,0 t12,0 q6,-34 12,0 t10,0 t10,0 q5,-52 9,0 t9,0 t8,0 t8,0 t8,0" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>');
  var optChestBig = pic('<rect x="38" y="28" width="84" height="64" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/><path d="M32,60 H16 M128,60 H144" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>');
  var optChestSmall = pic('<rect x="52" y="34" width="56" height="52" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/><path d="M22,60 H42 M138,60 H118" stroke="' + AMBER + '" stroke-width="4" stroke-linecap="round"/>');
  var optChestStill = pic('<rect x="46" y="32" width="68" height="56" rx="14" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>');
  var optTwoLungs = pic([[54, 60, 20, 34],[106, 60, 20, 34]].map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#fda4af" stroke="' + ROSE + '" stroke-width="3"/>'; }).join(''));
  var optOneLung = pic([[80, 60, 24, 36]].map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#fda4af" stroke="' + ROSE + '" stroke-width="3"/>'; }).join(''));
  var optFourLungs = pic([[28, 60, 14, 28],[63, 60, 14, 28],[98, 60, 14, 28],[133, 60, 14, 28]].map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#fda4af" stroke="' + ROSE + '" stroke-width="3"/>'; }).join(''));
  var optMask = pic(kidHead(80, 60, 32, true));
  var optOpenMouth = pic(runner(80, 66, 0.82, '#3b82f6'));
  var optSmoke = pic(kidHead(80, 60, 34, false) + '<rect x="46" y="44" width="68" height="18" rx="9" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M64,45 V61 M80,45 V61 M96,45 V61" stroke="' + LINE + '" stroke-width="2"/>');
  var optTellAdult = pic('<circle cx="56" cy="58" r="18" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="104" cy="48" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><rect x="40" y="78" width="32" height="24" rx="6" fill="#3b82f6"/><rect x="82" y="74" width="44" height="28" rx="8" fill="#15803d"/>');
  var optPoke = pic('<line x1="34" y1="86" x2="122" y2="34" stroke="#a16207" stroke-width="7" stroke-linecap="round"/><circle cx="126" cy="32" r="7" fill="#ffffff" stroke="#475569" stroke-width="2"/>');
  var optHide = pic(kidHead(80, 60, 30, false) + '<rect x="54" y="72" width="52" height="14" rx="5" fill="#94a3b8"/>');

  var lesson = {
    id: 's2-breathing',
    version: 1,
    minutes: 15,
    summary: q('Tìm hiểu đường đi của không khí khi hít thở và cách giữ đường thở sạch khoẻ.', 'Discover where air goes when you breathe and how to keep your airways healthy.'),
    terms: [
      { vi: 'khí quản', en: 'windpipe', note: q('Ống dẫn không khí từ mũi xuống hai lá phổi.', 'The tube that carries air from the nose down to both lungs.') },
      { vi: 'phổi', en: 'lungs', note: q('Hai lá phổi nằm trong lồng ngực, nở ra khi hít vào và nhỏ lại khi thở ra.', 'Two organs in your chest that expand as you breathe in and shrink as you breathe out.') },
      { vi: 'hít vào', en: 'breathe in', note: q('Đưa không khí từ ngoài qua mũi vào hai lá phổi.', 'Taking air in through your nose into both lungs.') },
      { vi: 'thở ra', en: 'breathe out', note: q('Đẩy không khí từ hai lá phổi đi ngược ra ngoài.', 'Letting air flow back out from both lungs.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cơ quan hô hấp lớp 2: mũi, khí quản và hai lá phổi', 'Breathing and lungs Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên và xã hội lớp 2 cơ quan hô hấp bảo vệ cơ quan hô hấp') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phổi và cách hít thở cho học sinh (tiếng Anh)', 'How lungs and breathing work for kids'), url: searchUrl('how do lungs work breathing for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Khi con hít vào, không khí đi qua mũi vào trong người.', 'When you breathe in, air enters your nose and goes inside.'),
        figure: { svg: figHook, alt: q('Hình thân người mặc áo với mũi tên không khí đi vào mũi và dấu hỏi ở trong người.', 'A clothed torso with an arrow of air entering the nose and a question mark inside.') },
        prompt: q('Không khí đi tới bộ phận nào trong cơ thể?', 'Which part of your body does the air go to?'),
        options: [
          { text: q('Hai lá phổi ở ngực', 'Two lungs in chest'), svg: optLungs, alt: q('Hai lá phổi ở ngực.', 'Two lungs in the chest.') },
          { text: q('Dạ dày ở dưới bụng', 'Stomach in the belly'), svg: optStomach, alt: q('Dạ dày ở dưới bụng.', 'Stomach in the belly.') },
          { text: q('Bộ não ở trong đầu', 'Brain in the head'), svg: optArms, alt: q('Bộ não ở trong đầu.', 'Brain in the head.') }
        ],
        answer: 0,
        reveal: q('Không khí qua mũi và khí quản vào hai lá phổi ở trong ngực, không đi xuống dạ dày.', 'Air goes through the nose and windpipe to both lungs in your chest, not to your stomach.')
      },
      explore: {
        intro: q('Con bấm Hít vào, Thở ra để xem đường không khí đi, rồi đoán nhịp thở bạn Na sau khi chạy.', 'Tap Breathe in and Breathe out to watch the air path, then guess Na’s breathing pace after running.'),
        widget: 's2-breathing/lungs',
        tasks: [
          { id: 'watch-breath', text: q('Mục Hít thở: bấm cả nút Hít vào và nút Thở ra.', 'Breathe tab: tap both Breathe in and Breathe out.'), auto: true },
          { id: 'guess-pace', text: q('Mục Đoán nhịp: chọn dự đoán rồi bấm Xem kết quả.', 'Guess pace tab: pick your guess, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đường đi của không khí', 'Where the air goes'), items: [
            { text: q('Hít vào: không khí qua mũi, khí quản tới phổi.', 'Breathing in: air goes nose, windpipe, lungs.'), svg: figChainIn, alt: q('Mũi tên xanh chỉ không khí đi từ mũi qua khí quản xuống hai lá phổi.', 'Green arrow showing air moving from nose through windpipe into both lungs.') },
            { text: q('Trong ngực có hai lá phổi, trái và phải.', 'Your chest holds two lungs, left and right.'), svg: figChainTwo, alt: q('Hai lá phổi nằm gọn trong lồng ngực.', 'Two lungs resting inside the chest.') },
            { text: q('Thở ra: không khí đi ngược ra ngoài mũi.', 'Breathing out: air flows back out the nose.'), svg: figChainOut, alt: q('Mũi tên cam chỉ không khí đi ngược từ phổi ra mũi.', 'Amber arrow showing air flowing back out from lungs to nose.') }
          ] },
          { type: 'check', question: {
            id: 'w-path-order', type: 'mcq',
            prompt: q('Khi hít vào, không khí đi theo thứ tự nào?', 'In what order does air travel when you breathe in?'),
            figure: { svg: figPathAsk, alt: q('Ba vòng tròn đánh số 1, 2, 3 nối tiếp nhau bằng mũi tên và dấu hỏi.', 'Three numbered circles 1, 2, 3 linked by arrows with a question mark.') },
            options: [
              { text: q('Mũi đi thẳng xuống bụng', 'Nose straight to belly'), svg: optPathBelly, alt: q('Mũi nối xuống bụng.', 'Nose pointing to belly.'), feedback: q('Đường ăn mới đi xuống dạ dày ở bụng. Còn đường không khí đi tới cơ quan nào ở ngực?', 'Food goes down to the stomach in your belly. Which organs in your chest take in air?') },
              { text: q('Mũi, khí quản rồi phổi', 'Nose, windpipe, lungs'), svg: optPathDown, alt: q('Mũi qua ống xuống phổi.', 'Nose through tube to lungs.'), correct: true, feedback: q('Đúng rồi. Khi hít vào, không khí qua mũi, xuống khí quản rồi vào hai lá phổi.', 'Right. Air enters the nose, goes down the windpipe and reaches both lungs.') },
              { text: q('Phổi, khí quản ra mũi', 'Lungs, windpipe, nose'), svg: optPathUp, alt: q('Phổi qua ống ra mũi.', 'Lungs through tube out to nose.'), feedback: q('Đó là đường đi khi thở ra ngoài. Khi hít vào thì không khí bắt đầu từ đâu?', 'That is the path when breathing out. Where does air start when breathing in?') }
            ],
            explain: q('Khi hít vào, không khí đi theo thứ tự mũi, khí quản rồi vào hai lá phổi.', 'When you breathe in, air travels from the nose, down the windpipe, into both lungs.')
          } },
          { type: 'callout', kind: 'myth', text: q('Không khí con hít vào không xuống bụng. Thức ăn mới xuống dạ dày, còn không khí vào hai lá phổi.', 'The air you breathe in does not go to your tummy. Food goes to the stomach; air goes to the two lungs.') },
          { type: 'chain', title: q('Nhịp thở và giữ gìn đường thở', 'Breathing pace and airway care'), items: [
            { text: q('Cơ thể tự thở đều ngay cả khi con ngủ.', 'Your body keeps breathing even while you sleep.'), svg: figChainSleep, alt: q('Bạn nhỏ ngủ yên dưới trăng vàng.', 'A child sleeping peacefully under a yellow moon.') },
            { text: q('Khi chạy nhảy, con thở nhanh để lấy thêm khí.', 'Running makes you breathe faster for more air.'), svg: figChainRun, alt: q('Bạn nhỏ đang chạy bộ trên sân cỏ.', 'A child running on grass.') },
            { text: q('Thở bằng mũi, đeo khẩu trang nơi nhiều bụi.', 'Breathe through your nose; wear a mask in dust.'), svg: figChainCare, alt: q('Bạn nhỏ đeo khẩu trang sạch che mũi và miệng.', 'A child wearing a clean mask over nose and mouth.') }
          ] },
          { type: 'check', question: {
            id: 'w-sleep-myth', type: 'mcq',
            prompt: q('Khi con đang ngủ say, cơ thể có còn thở không?', 'When you are fast asleep, does your body still breathe?'),
            figure: { svg: figSleepAsk, alt: q('Bạn nhỏ đang ngủ dưới ánh trăng và dấu hỏi.', 'A sleeping child under the moon with a question mark.') },
            options: [
              { text: q('Ngừng hẳn tới sáng', 'Stops until morning'), svg: optSleepStop, alt: q('Đường ngang đứng yên.', 'Flat line.'), feedback: q('Cơ thể cần không khí suốt ngày đêm. Nếu ngừng thở cả đêm thì cơ thể có khoẻ được không?', 'Your body needs air day and night. Could it stay healthy if breathing stopped all night?') },
              { text: q('Vẫn tự thở đều đặn', 'Keeps breathing on own'), svg: optSleepBreath, alt: q('Làn sóng đều đặn.', 'Steady gentle waves.'), correct: true, feedback: q('Đúng rồi. Cơ thể con tự thở đều đặn cả ngày lẫn đêm, kể cả lúc đang ngủ say.', 'Right. Your body breathes on its own day and night, even when you are fast asleep.') },
              { text: q('Chỉ thở khi thức dậy', 'Only breathes when awake'), svg: optWakeOnly, alt: q('Mặt Trời buổi sáng.', 'Morning sun.'), feedback: q('Con không cần nhớ mới thở được. Lúc ngủ say, lồng ngực vẫn phồng xẹp đều đặn.', 'You do not have to remember to breathe. Even in deep sleep your chest rises and falls.') }
            ],
            explain: q('Cơ thể tự thở đều đặn cả khi con đang ngủ say, không phải lúc nhớ mới thở.', 'Your body breathes on its own even while you sleep; you do not have to remember.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: hít vào phổi nở, thở ra phổi xẹp, chạy thở nhanh hơn, đeo khẩu trang tránh bụi.', 'Four boxes: inhale lungs expand, exhale lungs shrink, running breathes faster, mask avoids dust.') },
        keyPoints: [
          { text: q('Hít vào: ngực phồng, phổi nở.', 'Inhale: chest and lungs expand.'), svg: kpIn, alt: q('Phổi nở ra khi hít vào.', 'Lungs expanding.') },
          { text: q('Thở ra: ngực xẹp, khí ra.', 'Exhale: chest and lungs shrink.'), svg: kpOut, alt: q('Phổi nhỏ lại khi thở ra.', 'Lungs shrinking.') },
          { text: q('Chạy nhảy cần thở nhanh hơn.', 'Running needs faster breathing.'), svg: kpRun, alt: q('Bạn nhỏ đang chạy.', 'Running child.') },
          { text: q('Thở bằng mũi, tránh khói bụi.', 'Use your nose; avoid dust.'), svg: kpCare, alt: q('Bạn nhỏ đeo khẩu trang.', 'Child wearing mask.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-hold-err', type: 'mcq', kind: 'find-error',
            prompt: q('Nam bảo nhịn thở thật lâu sẽ làm phổi khoẻ hơn. Đúng không?', 'Nam says holding your breath for a long time makes lungs stronger. Is Nam right?'),
            figure: { svg: figHoldErr, alt: q('Bạn nhỏ đang suy nghĩ bên khung dấu hỏi.', 'A thinking child beside a question mark box.') },
            options: [
              { text: q('Đúng, làm phổi nở to hơn', 'Yes, makes lungs grow bigger'), svg: optBigLung, alt: q('Hai lá phổi.', 'Two lungs.'), feedback: q('Cơ thể cần nhận không khí liên tục. Nếu không hít vào trong lúc lâu thì cơ thể sẽ ra sao?', 'Your body needs steady air. What happens if you stop taking in air for a long time?') },
              { text: q('Sai, cần thở đều đặn', 'No, body needs steady air'), svg: optSteady, alt: q('Nhịp sóng đều đặn.', 'Steady breathing wave.'), correct: true, feedback: q('Đúng rồi. Không nên nhịn thở lâu; vận động vui chơi và thở đều mới tốt cho phổi.', 'Right. Do not hold your breath; active play and steady breathing are much better for lungs.') },
              { text: q('Sai, chỉ cần thở khi mệt', 'No, breathe only when tired'), svg: optClock, alt: q('Bạn nhỏ toát mồ hôi vì mệt.', 'A tired, sweating child.'), feedback: q('Lúc ngồi yên không mệt, con có đang thở không? Con để ý ngực mình nhé.', 'When you sit still and are not tired, are you breathing? Watch your chest.') }
            ],
            explain: q('Nam nói sai. Không nên nhịn thở lâu vì cơ thể luôn cần không khí đều đặn.', 'Nam is wrong. Do not hold your breath because your body always needs steady air.') },
          { id: 'p-run-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Na chạy xong rồi ngồi nghỉ. Nhịp thở của Na sẽ thế nào?', 'Na stops running and sits down to rest. What happens to Na’s breathing?'),
            figure: { svg: figRunAsk, alt: q('Bạn Na ngồi nghỉ trên ghế dài, bên cạnh là dấu hỏi.', 'Na resting on a bench beside a question mark.') },
            options: [
              { text: q('Nhanh mãi như lúc chạy', 'Stays as fast as running'), svg: optWaveSlow, alt: q('Đường sóng dày, đều.', 'An even, close wave.'), feedback: q('Ngồi nghỉ thì cơ thể làm việc nhiều hay ít hơn lúc chạy? Lúc đó cần thêm không khí không?', 'At rest, does the body work more or less than when running? Does it still need extra air?') },
              { text: q('Chậm dần như trước khi chạy', 'Slows down to normal'), svg: optWaveFast, alt: q('Đường sóng dày rồi thưa dần.', 'A close wave that spreads out.'), correct: true, feedback: q('Đúng rồi. Khi nghỉ, cơ thể cần ít không khí hơn nên nhịp thở chậm dần lại.', 'Right. At rest the body needs less air, so breathing slows down again.') },
              { text: q('Nhanh hơn cả lúc chạy', 'Even faster than running'), svg: optWaveSame, alt: q('Đường sóng dày thêm và cao thêm.', 'A wave that gets closer and taller.'), feedback: q('Con nhớ lại lúc chạy chơi xong rồi ngồi nghỉ: ngực con phập phồng nhanh lên hay dịu đi?', 'Think of resting after a game: does your chest move faster, or does it calm down?') }
            ],
            explain: q('Ngồi nghỉ thì cơ thể cần ít không khí hơn lúc chạy, nên nhịp thở chậm dần lại.', 'At rest the body needs less air than when running, so breathing slows down again.') },
          { id: 'p-chest-in', type: 'mcq', kind: 'explain',
            prompt: q('Khi con hít vào nhẹ nhàng, lồng ngực thay đổi thế nào?', 'When you breathe in gently, how does your chest change?'),
            figure: { svg: figChestAsk, alt: q('Thân người có mũi tên không khí đi vào mũi và dấu hỏi ở lồng ngực.', 'Torso with air arrow entering the nose and a question mark on the chest.') },
            options: [
              { text: q('Lồng ngực phồng to lên', 'Chest expands outward'), svg: optChestBig, alt: q('Lồng ngực phồng ra.', 'Expanding chest.'), correct: true, feedback: q('Đúng rồi. Khi hít vào, không khí vào hai lá phổi làm lồng ngực phồng lên.', 'Right. When you breathe in, air fills both lungs and your chest expands.') },
              { text: q('Lồng ngực xẹp nhỏ xuống', 'Chest gets much smaller'), svg: optChestSmall, alt: q('Lồng ngực xẹp lại.', 'Shrinking chest.'), feedback: q('Lồng ngực xẹp xuống là lúc đẩy không khí ra ngoài. Khi hít vào thì ngược lại thế nào?', 'The chest shrinks when pushing air out. What happens the other way when breathing in?') },
              { text: q('Lồng ngực đứng yên', 'Chest stays still'), svg: optChestStill, alt: q('Lồng ngực đứng yên.', 'Still chest.'), feedback: q('Con đặt nhẹ tay lên ngực rồi hít vào một hơi nhẹ xem ngực có nhô lên không nhé.', 'Gently place your hand on your chest and breathe in softly: does it rise?') }
            ],
            explain: q('Khi hít vào, hai lá phổi nở ra và lồng ngực phồng lên.', 'When you breathe in, both lungs expand and your chest rises.') },
          { id: 'p-lung-count', type: 'mcq', kind: 'connect',
            prompt: q('Trong lồng ngực của mỗi người có mấy lá phổi?', 'How many lungs does each person have inside the chest?'),
            figure: { svg: figCountAsk, alt: q('Hình thân người mặc áo với dấu hỏi ở giữa lồng ngực.', 'Clothed torso outline with a question mark in the chest.') },
            options: [
              { text: q('Có một lá phổi ở giữa', 'One lung in the middle'), svg: optOneLung, alt: q('Một lá phổi.', 'One lung.'), feedback: q('Con nhớ lại hình trong trò Hít thở: bên trái và bên phải ngực có gì nhé.', 'Think back to the Breathe game: what was on the left and on the right?') },
              { text: q('Có bốn lá phổi nhỏ', 'Four small lungs'), svg: optFourLungs, alt: q('Bốn lá phổi nhỏ.', 'Four small lungs.'), feedback: q('Con mở lại trò Hít thở rồi đếm số lá phổi trong hình nhé.', 'Go back to the Breathe game and count the lungs in the picture.') },
              { text: q('Có hai lá phổi hai bên', 'Two lungs, left and right'), svg: optTwoLungs, alt: q('Hai lá phổi.', 'Two lungs.'), correct: true, feedback: q('Đúng rồi. Trong lồng ngực có hai lá phổi, một bên trái, một bên phải.', 'Right. There are two lungs in the chest, one on the left and one on the right.') }
            ],
            explain: q('Mỗi người có hai lá phổi nằm cân đối trong lồng ngực.', 'Each person has two lungs inside the chest.') }
        ]
      },
      apply: {
        intro: q('Bảo vệ mũi và phổi an toàn, sạch khoẻ mỗi ngày.', 'Keep your nose and lungs safe and clean every day.'),
        questions: [
          { id: 'a-dust-road', type: 'mcq', kind: 'real-world',
            prompt: q('Đi qua đoạn đường nhiều bụi khói, con nên làm gì?', 'When walking past a dusty, smoky road, what should you do?'),
            figure: { svg: figDustAsk, alt: q('Con đường có xe tải thả khói bụi và dấu hỏi.', 'A dusty road with a truck and smoke beside a question mark.') },
            options: [
              { text: q('Chạy thật nhanh qua', 'Run past very fast'), svg: optOpenMouth, alt: q('Bạn nhỏ đang chạy.', 'A child running.'), feedback: q('Lúc chạy con thở nhanh hay chậm hơn? Vậy con hít vào nhiều hay ít bụi hơn?', 'Do you breathe faster or slower when running? So do you take in more dust or less?') },
              { text: q('Lấy tay che hai mắt', 'Cover both eyes with a hand'), svg: optSmoke, alt: q('Bạn nhỏ lấy tay che mắt.', 'A child covering the eyes with a hand.'), feedback: q('Che mắt rồi thì bụi còn theo đường nào vào phổi nữa?', 'With your eyes covered, how could dust still get into your lungs?') },
              { text: q('Đeo khẩu trang sạch sẽ', 'Wear a clean face mask'), svg: optMask, alt: q('Bạn nhỏ đeo khẩu trang sạch.', 'Child wearing a clean mask.'), correct: true, feedback: q('Đúng rồi. Đeo khẩu trang sạch và thở bằng mũi giúp chắn bớt bụi bẩn vào phổi.', 'Right. Wearing a clean mask and breathing through your nose helps keep dust out of your lungs.') }
            ],
            explain: q('Đeo khẩu trang sạch nơi nhiều bụi giúp bảo vệ mũi và hai lá phổi.', 'Wearing a clean mask in dusty places helps protect your nose and lungs.') },
          { id: 'a-nose-bead', type: 'mcq', kind: 'real-world',
            prompt: q('Nếu lỡ có hạt nhỏ rơi vào mũi, con cần làm gì ngay?', 'If a tiny bead gets stuck in your nose, what should you do right away?'),
            figure: { svg: figBeadAsk, alt: q('Biển cảnh báo màu vàng cạnh một hạt nhỏ và dấu hỏi.', 'A yellow warning triangle beside a small bead and a question mark.') },
            options: [
              { text: q('Báo ngay cho người lớn', 'Tell a grown-up right away'), svg: optTellAdult, alt: q('Bạn nhỏ gọi người lớn.', 'Child telling a grown-up.'), correct: true, feedback: q('Đúng rồi. Không tự ngoáy mà báo ngay cho bố mẹ hoặc thầy cô giúp xử lí an toàn.', 'Right. Never poke it yourself—tell a parent or teacher right away for safe help.') },
              { text: q('Tự lấy tăm bông ngoáy sâu', 'Poke it deeper with a stick'), svg: optPoke, alt: q('Que tăm bông.', 'A cotton swab.'), feedback: q('Tự chọc vật vào mũi có thể đẩy hạt vào sâu hơn và làm đau mũi. Ai giúp con an toàn nhất?', 'Poking it can push the bead deeper and hurt your nose. Who can help you safely?') },
              { text: q('Giấu kín không nói', 'Hide it and say nothing'), svg: optHide, alt: q('Bạn nhỏ im lặng che miệng.', 'Child staying silent.'), feedback: q('Giấu đi thì hạt vẫn kẹt trong mũi gây khó thở. Con cần nói với ai ngay lúc đó?', 'Hiding it leaves the bead stuck in your nose. Who should you tell right away?') }
            ],
            explain: q('Không nhét vật nhỏ vào mũi; nếu lỡ bị thì báo ngay cho người lớn giúp đỡ.', 'Never put small objects in your nose; if it happens, tell a grown-up right away.') }
        ],
        mission: q('Khi ra đường nhiều bụi, con nhớ đeo khẩu trang sạch và thở bằng mũi nhé.', 'When going out on dusty roads, remember to wear a clean mask and breathe through your nose.')
      },
      review: {
        cards: [
          { id: 'c-path', front: q('Khi hít vào, không khí đi qua những đâu?', 'Where does air travel when you breathe in?'), back: q('Qua mũi, xuống khí quản rồi vào hai lá phổi.', 'Through the nose, down the windpipe, into both lungs.'), figure: { svg: kpIn, alt: q('Hai lá phổi nở ra.', 'Expanding lungs.') } },
          { id: 'c-in-out', front: q('Lồng ngực đổi thế nào khi hít vào và thở ra?', 'How does your chest change breathing in and out?'), back: q('Hít vào thì phồng lên; thở ra thì xẹp xuống.', 'It expands breathing in and shrinks breathing out.'), figure: { svg: kpOut, alt: q('Hai lá phổi xẹp xuống.', 'Shrinking lungs.') } },
          { id: 'c-sleep', front: q('Lúc ngủ say, cơ thể có ngừng thở không?', 'Does your body stop breathing while you sleep?'), back: q('Không, cơ thể vẫn tự thở đều đặn suốt đêm.', 'No, your body keeps breathing steadily all night.') },
          { id: 'c-run', front: q('Vì sao chạy nhảy xong con thở nhanh hơn?', 'Why do you breathe faster after running?'), back: q('Vì khi vận động cơ thể cần nhiều không khí hơn.', 'Because an active body needs more air.'), figure: { svg: kpRun, alt: q('Bạn nhỏ đang chạy.', 'Running child.') } },
          { id: 'c-care', front: q('Làm gì để bảo vệ đường thở mỗi ngày?', 'How can you protect your airways every day?'), back: q('Thở bằng mũi, tránh khói bụi, đeo khẩu trang sạch.', 'Breathe through your nose, avoid dust and wear a clean mask.'), figure: { svg: kpCare, alt: q('Bạn nhỏ đeo khẩu trang.', 'Child in mask.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

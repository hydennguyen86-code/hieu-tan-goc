/* [Gemini] s2-bones-muscles · Xương, cơ và khớp (grade 2, Tự nhiên và Xã hội 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề Con người và sức khoẻ lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * Không nêu số xương của cơ thể; không hù doạ hay chê bai hình dáng cơ thể; cơ chỉ kéo, không đẩy.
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

  function kid(x, y, s, shirt) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<line x1="-12" y1="-8" x2="-24" y2="16" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="12" y1="-8" x2="24" y2="16" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="-6" y1="16" x2="-8" y2="44" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="6" y1="16" x2="8" y2="44" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<rect x="-15" y="-14" width="30" height="34" rx="8" fill="' + (shirt || '#3b82f6') + '" stroke="#1e3a8a" stroke-width="2"/>' +
      '<circle cx="0" cy="-29" r="13" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<path d="M-13,-31 Q0,-47 13,-31 Q5,-38 -13,-31 Z" fill="' + INK + '"/>' +
      '<circle cx="-4" cy="-29" r="1.8" fill="' + INK + '"/><circle cx="4" cy="-29" r="1.8" fill="' + INK + '"/>' +
      '<path d="M-4,-23 Q0,-20 4,-23" stroke="' + LINE + '" stroke-width="1.8" fill="none"/></g>';
  }
  function boneBar(x1, y1, x2, y2, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#cbd5e1" stroke-width="' + (w || 14) + '" stroke-linecap="round"/>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function ribIcon(cx, cy, s) {
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
      '<line x1="0" y1="-26" x2="0" y2="26" stroke="#475569" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-24,-18 Q0,-24 24,-18 M-28,-6 Q0,-12 28,-6 M-26,6 Q0,0 26,6 M-20,18 Q0,13 20,18" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/></g>';
  }
  function skullIcon(cx, cy, s) {
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-4" r="24" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
      '<rect x="-12" y="12" width="24" height="12" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
      '<circle cx="-8" cy="-4" r="4.5" fill="#475569"/><circle cx="8" cy="-4" r="4.5" fill="#475569"/></g>';
  }

  /** Arm with the muscle really tied to both bones: shoulder (x, y), upper arm length L, forearm length F bent by `deg`. Muscle shorter and thicker when bent. */
  function armMuscle(x, y, L, F, deg, w) {
    var r = deg * Math.PI / 180, ex = x + L, hx = ex + F * Math.cos(r), hy = y - F * Math.sin(r), t = Math.min(1, deg / 105);
    var mx = x + L * 0.46, my = y - w * 1.25, half = L * (0.36 - 0.07 * t), up = w * (0.9 + 1.5 * t), tx = ex + F * 0.24 * Math.cos(r), ty = y - F * 0.24 * Math.sin(r);
    var n = function (v) { return v.toFixed(1); };
    return boneBar(x, y, ex, y, w) + boneBar(ex, y, n(hx), n(hy), w * 0.88) +
      '<circle cx="' + ex + '" cy="' + y + '" r="' + n(w * 0.7) + '" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + n(y - w * 0.4) + ' L' + n(mx - half) + ',' + n(my) + ' M' + n(mx + half) + ',' + n(my) + ' L' + n(tx) + ',' + n(ty) + '" stroke="' + ROSE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + n(mx - half) + ',' + n(my) + ' Q' + n(mx) + ',' + n(my - up) + ' ' + n(mx + half) + ',' + n(my) + ' Q' + n(mx) + ',' + n(my + up * 0.5) + ' ' + n(mx - half) + ',' + n(my) + ' Z" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2.5"/>';
  }
  /** Child from the front with a school bag: 'two' straps, 'one' strap, or in the 'hand'. */
  function bagKid(x, y, s, how, shirt) {
    var bag = function (bx, by, bw, bh) { return '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="6" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>'; };
    var g = function (inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; };
    var strap = function (d) { return '<path d="' + d + '" fill="none" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>'; };
    if (how === 'two') return g(bag(-21, -16, 42, 34)) + kid(x, y, s, shirt) + g(strap('M-9,-13 V8 M9,-13 V8'));
    if (how === 'one') return g(bag(6, -8, 30, 32)) + kid(x, y, s, shirt) + g(strap('M10,-13 L14,6'));
    return kid(x, y, s, shirt) + g(strap('M20,24 Q24,12 28,24') + bag(12, 24, 26, 20));
  }
  /** Child at a desk, seen from the side: 'up' straight back, 'low' face near the book, 'press' chest against the edge. */
  function sitter(x, y, s, how) {
    var P = { up: [110, 86, 'M110,86 L108,56', 106, 36], low: [110, 86, 'M110,86 Q112,58 82,54', 62, 45], press: [92, 86, 'M92,86 L78,58', 74, 38] }[how];
    var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="8" y="64" width="58" height="6" rx="2" fill="#d97706"/><rect x="14" y="70" width="6" height="44" fill="#b45309"/><rect x="22" y="59" width="30" height="5" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>' +
      '<rect x="84" y="94" width="46" height="6" rx="2" fill="#a16207"/><rect x="126" y="54" width="6" height="60" rx="2" fill="#a16207"/><rect x="86" y="100" width="6" height="14" fill="#a16207"/>' +
      line('M' + P[0] + ',' + P[1] + ' H74 V110', '#334155', 11) + line(P[2], '#3b82f6', 17) +
      line(how === 'up' ? 'M106,62 L84,72 L56,60' : how === 'low' ? 'M88,58 L74,66 L56,60' : 'M78,62 L56,60', SKIN, 6) +
      '<circle cx="' + P[3] + '" cy="' + P[4] + '" r="12" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<path d="M' + (P[3] - 6) + ',' + (P[4] - 11) + ' Q' + (P[3] + 16) + ',' + (P[4] - 16) + ' ' + (P[3] + 11) + ',' + (P[4] + 6) + ' Q' + (P[3] + 4) + ',' + (P[4] - 4) + ' ' + (P[3] - 6) + ',' + (P[4] - 11) + ' Z" fill="' + INK + '"/>' +
      '<circle cx="' + (P[3] - 6) + '" cy="' + P[4] + '" r="1.8" fill="' + INK + '"/></g>';
  }
  /** Leg bones from hip (x, y): 'knee' bends at the knee, 'straight', or 'shin' (impossible: bent halfway down the shin). */
  function leg(x, y, s, how) {
    var P = { knee: 'M0,42 L36,66', straight: 'M0,42 V88', shin: 'M0,42 V64 L30,82' }[how], F = { knee: [36, 66], straight: [0, 88], shin: [30, 82] }[how];
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M0,0 V42 ' + P + '" stroke="#cbd5e1" stroke-width="12"/><path d="M0,0 V42 ' + P + '" stroke="#475569" stroke-width="2.5"/>' +
      '<path d="M' + F[0] + ',' + F[1] + ' h16" stroke="#cbd5e1" stroke-width="9"/><circle cx="0" cy="42" r="8" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/></g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: arm lifting with '?' on upper arm (does NOT draw muscle pulling!)
  var figHook = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="52" y="92" width="66" height="106" rx="16" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<path d="M114,148 L224,148 L268,78" fill="none" stroke="' + LINE + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M114,148 L224,148 L268,78" fill="none" stroke="' + SKIN + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M300,118 Q316,92 300,68" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="295,60 292,76 307,71" fill="' + BLUE + '"/>' +
    ask(172, 112), 214);

  // Chain 1: bones support, skull/ribs protect, joints connect
  var figChainStand = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    kid(126, 118, 1.55, '#60a5fa') +
    '<g transform="translate(274,118) scale(1.55)" fill="none" stroke="#64748b" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="0" cy="-30" r="12" fill="#e2e8f0" stroke-width="2.5"/><circle cx="-4" cy="-31" r="2" fill="#475569" stroke="none"/><circle cx="4" cy="-31" r="2" fill="#475569" stroke="none"/>' +
    '<path d="M0,-17 V16 M-13,-12 H13" stroke-width="3.5"/><path d="M-10,-6 H10 M-11,0 H11 M-9,6 H9" stroke-width="2.5"/>' +
    '<path d="M-13,-12 L-18,3 L-24,16 M13,-12 L18,3 L24,16 M-9,18 Q0,12 9,18 M-7,19 L-8,32 V44 M7,19 L8,32 V44" stroke-width="3.5"/></g>', 214);

  var figChainShield = card(
    '<rect width="400" height="220" fill="#f8fafc"/>' +
    skullIcon(106, 86, 1.2) +
    T(106, 152, 'Xương sọ', 'Skull', { size: 26, weight: 800, fill: INK }) +
    ribIcon(294, 86, 1.25) +
    T(294, 152, 'Xương sườn', 'Ribcage', { size: 26, weight: 800, fill: INK }), 220);

  var figChainJoint = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    boneBar(64, 112, 196, 112, 20) + boneBar(196, 112, 306, 46, 18) +
    '<circle cx="196" cy="112" r="15" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>' +
    T(200, 166, 'Khớp nối xương', 'Joint joins bones', { size: 26, weight: 800, fill: AMBER }), 214);

  // Check 1 (w-rib-guard): torso with ribcage and '?' inside (no heart/lungs shown!)
  var figRibAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="66" y="24" width="168" height="166" rx="34" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    ribIcon(150, 108, 2.2) + ask(312, 126), 214);

  // Chain 2: muscle pulls bone, muscles all over, good posture & two-strap bag
  var figChainPull = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' + armMuscle(96, 122, 130, 104, 50, 18) +
    T(200, 170, 'Cơ co kéo xương', 'Muscle pulls bone', { size: 26, weight: 800, fill: ROSE }), 214);

  var figChainAllBody = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' + kid(200, 116, 1.65, '#38bdf8') +
    [[167, 126], [233, 126], [188, 168], [212, 168], [200, 116], [189, 76], [211, 76]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i > 4 ? 4 : 8) + '" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2"/>'; }).join(''), 214);

  var figChainCare = card('<rect width="400" height="214" fill="#f8fafc"/>' + bagKid(98, 114, 1.7, 'two', '#22c55e') + sitter(196, 28, 1.42, 'up'), 214);

  // Check 2 (w-muscle-where): neutral standing child with '?' (no muscle dots!)
  var figBodyAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    kid(156, 118, 1.6, '#60a5fa') +
    ask(284, 128), 214);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="172" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = box(14, 14) + skullIcon(70, 74, 0.72) + ribIcon(136, 74, 0.78) + T(104, 134, 'Xương cứng', 'Hard bones', { size: 24, weight: 800, fill: INK });
    s += box(206, 14) + boneBar(240, 86, 296, 86, 12) + boneBar(296, 86, 344, 54, 10) + '<circle cx="296" cy="86" r="9" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>' + T(296, 134, 'Khớp gập', 'Joints bend', { size: 24, weight: 800, fill: INK });
    s += box(14, 200) + '' + armMuscle(46, 272, 66, 50, 45, 11) + T(104, 320, 'Cơ kéo xương', 'Muscles pull', { size: 24, weight: 800, fill: INK });
    s += box(206, 200) + kid(296, 256, 0.9, '#22c55e') + T(296, 320, 'Giữ khoẻ', 'Stay active', { size: 24, weight: 800, fill: INK });
    return card(s, 386);
  })();

  var kpBone = card(skullIcon(134, 78, 1.05) + ribIcon(266, 78, 1.1), 160);
  var kpJoint = card(boneBar(86, 106, 200, 106, 16) + boneBar(200, 106, 294, 52, 14) + '<circle cx="200" cy="106" r="13" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>', 160);
  var kpMuscle = card(armMuscle(96, 120, 130, 90, 45, 16), 160);
  var kpCare = card(bagKid(104, 88, 1.35, 'two', '#22c55e') + sitter(204, 16, 1.12, 'up'), 160);

  // Practice 1 (find-error): straight bone with '?' at middle (does NOT bend bone)
  var figBendErr = card('<rect width="400" height="206" fill="#f8fafc"/>' + leg(150, 26, 1.75, 'shin') + ask(300, 122), 206);

  // Practice 2 (what-if): height chart with smaller child on left and '?' on right
  var figGrowAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="38" y="28" width="22" height="164" rx="4" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    '<line x1="38" y1="64" x2="54" y2="64" stroke="#78350f" stroke-width="2.5"/><line x1="38" y1="104" x2="54" y2="104" stroke="#78350f" stroke-width="2.5"/><line x1="38" y1="144" x2="54" y2="144" stroke="#78350f" stroke-width="2.5"/>' +
    kid(140, 138, 1.15, '#60a5fa') +
    '<path d="M196,118 H244" stroke="' + GREY + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="252,118 238,110 238,126" fill="' + GREY + '"/>' +
    ask(308, 136), 214);

  // Practice 3 (explain): elbow bending arrow with '?' over upper arm (no muscle shown!)
  var figBicepsAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="44" y="96" width="60" height="100" rx="14" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' +
    boneBar(104, 152, 214, 152, 16) +
    boneBar(214, 152, 274, 82, 14) +
    '<circle cx="214" cy="152" r="12" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>' +
    ask(164, 108), 214);

  // Practice 4 (connect): head silhouette with '?' inside (no skull/brain drawn!)
  var figSkullAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' + kid(150, 172, 2.9, '#60a5fa') +
    '<path d="M268,84 H214" stroke="' + GREY + '" stroke-width="4" stroke-linecap="round"/><polygon points="204,84 218,77 218,91" fill="' + GREY + '"/>' + ask(306, 104), 214);

  // Apply 1 (real-world): backpack resting on chair with '?' (no wearing shown!)
  var figBagAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="74" y="138" width="136" height="14" rx="4" fill="#a16207"/>' +
    '<rect x="82" y="152" width="10" height="44" fill="#a16207"/><rect x="192" y="152" width="10" height="44" fill="#a16207"/>' +
    '<rect x="108" y="64" width="68" height="74" rx="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>' +
    '<rect x="122" y="92" width="40" height="28" rx="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>' +
    '<path d="M126,64 Q142,42 158,64" fill="none" stroke="#1e3a8a" stroke-width="4"/>' +
    ask(296, 128), 214);

  // Apply 2 (real-world): empty desk & chair with notebook and '?' (no child posture shown!)
  var figDeskAsk = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="64" y="112" width="150" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>' +
    '<rect x="76" y="128" width="12" height="66" fill="#b45309"/><rect x="190" y="128" width="12" height="66" fill="#b45309"/>' +
    '<rect x="106" y="96" width="64" height="14" rx="3" fill="#ffffff" stroke="#475569" stroke-width="2"/>' +
    '<rect x="234" y="142" width="62" height="12" rx="3" fill="#a16207"/>' +
    '<rect x="284" y="88" width="12" height="106" rx="3" fill="#a16207"/><rect x="240" y="154" width="10" height="40" fill="#a16207"/>' +
    ask(344, 126), 214);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optBoneOnly = pic(boneBar(26, 84, 84, 84, 12) + boneBar(84, 84, 118, 42, 11));
  var optMuscleBone = pic(armMuscle(22, 84, 62, 52, 45, 10));
  var optSkin = pic('<path d="M26,84 H84 L118,42" fill="none" stroke="' + LINE + '" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="M26,84 H84 L118,42" fill="none" stroke="' + SKIN + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>');
  var optHeartLung = pic('<ellipse cx="56" cy="62" rx="22" ry="30" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/><ellipse cx="104" cy="62" rx="22" ry="30" fill="#fda4af" stroke="' + ROSE + '" stroke-width="2.5"/><circle cx="80" cy="66" r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>');
  var optBrain = pic('<ellipse cx="80" cy="60" rx="38" ry="28" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/><path d="M62,54 Q80,42 98,54 M58,68 Q80,58 102,68" fill="none" stroke="#9d174d" stroke-width="2.5"/>');
  var optLegMus = pic('<rect x="64" y="20" width="32" height="80" rx="14" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="80" cy="56" rx="12" ry="22" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2"/>');
  var optArmsOnly = pic(kid(80, 62, 1.05, '#93c5fd') + '<circle cx="59" cy="67" r="7" fill="#fb7185"/><circle cx="101" cy="67" r="7" fill="#fb7185"/>');
  var optAllBody = pic(kid(80, 62, 1.05, '#93c5fd') + '<circle cx="59" cy="67" r="7" fill="#fb7185"/><circle cx="101" cy="67" r="7" fill="#fb7185"/><circle cx="72" cy="94" r="7" fill="#fb7185"/><circle cx="88" cy="94" r="7" fill="#fb7185"/><circle cx="80" cy="64" r="7" fill="#fb7185"/><circle cx="73" cy="36" r="3" fill="#fb7185"/><circle cx="87" cy="36" r="3" fill="#fb7185"/>');
  var optLegsOnly = pic(kid(80, 62, 1.05, '#93c5fd') + '<circle cx="72" cy="94" r="7" fill="#fb7185"/><circle cx="88" cy="94" r="7" fill="#fb7185"/>');
  var optJointBend = pic(leg(62, 14, 1.05, 'knee'));
  var optCurveBone = pic(leg(66, 14, 1.05, 'shin'));
  var optPushBone = pic(leg(72, 10, 1.05, 'straight'));
  var optTallKid = pic(kid(80, 64, 1.05, '#60a5fa'));
  var optSameKid = pic(kid(56, 68, 0.72, '#60a5fa') + kid(104, 68, 0.72, '#60a5fa'));
  var optBigHand = pic(kid(80, 64, 0.85, '#60a5fa') + '<circle cx="54" cy="80" r="13" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="106" cy="80" r="13" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.5"/>');
  var optMusFlat = pic('<path d="M26,62 Q80,50 134,62 Q80,74 26,62 Z" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2.5"/>');
  var optMusSame = pic('<path d="M36,62 Q80,44 124,62 Q80,80 36,62 Z" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2.5"/>');
  var optMusBulge = pic('<path d="M46,62 Q80,24 114,62 Q80,90 46,62 Z" fill="#fb7185" stroke="' + ROSE + '" stroke-width="2.5"/>');
  var optSkull = pic(skullIcon(80, 60, 1.05));
  var optRib = pic(ribIcon(80, 60, 1.1));
  var optSpine = pic('<line x1="80" y1="22" x2="80" y2="98" stroke="#475569" stroke-width="8" stroke-linecap="round"/><rect x="70" y="34" width="20" height="8" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="70" y="54" width="20" height="8" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="70" y="74" width="20" height="8" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>');
  var optBagOne = pic(bagKid(74, 64, 1.05, 'one', '#60a5fa'));
  var optBagTwo = pic(bagKid(80, 64, 1.05, 'two', '#60a5fa'));
  var optBagHand = pic(bagKid(68, 60, 1.05, 'hand', '#60a5fa'));
  var optSitSlouch = pic(sitter(10, 0, 1, 'low'));
  var optSitChest = pic(sitter(10, 0, 1, 'press'));
  var optSitUp = pic(sitter(10, 0, 1, 'up'));

  var lesson = {
    id: 's2-bones-muscles',
    version: 1,
    minutes: 15,
    summary: q('Tìm hiểu xương, khớp và cơ phối hợp giúp cơ thể cử động và giữ lưng khoẻ.', 'Discover how bones, joints and muscles work together to move and protect your body.'),
    terms: [
      { vi: 'xương', en: 'bone', note: q('Bộ phận cứng, nâng đỡ cơ thể và che chở các phần mềm bên trong.', 'Hard body parts that hold you up and protect soft parts inside.') },
      { vi: 'khớp', en: 'joint', note: q('Chỗ các xương nối với nhau, giúp tay chân gập duỗi được.', 'The place where bones meet so arms and legs can bend.') },
      { vi: 'cơ', en: 'muscle', note: q('Bám vào xương, co lại thì kéo xương chuyển động.', 'Attached to bones; when it shortens, it pulls the bone to move.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cơ quan vận động: xương, khớp và cơ lớp 2', 'Bones, joints and muscles Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên và xã hội lớp 2 cơ quan vận động xương cơ khớp') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xương, khớp và cơ cho học sinh (tiếng Anh)', 'Bones, joints and muscles for kids'), url: searchUrl('bones joints muscles how arms bend for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Con gập khuỷu tay, bàn tay đưa lên gần vai.', 'You bend your elbow and your hand comes up near your shoulder.'),
        figure: { svg: figHook, alt: q('Cánh tay đang co lên kèm dấu hỏi ở phần bắp tay trên.', 'An arm bending up with a question mark over the upper arm.') },
        prompt: q('Nhờ đâu mà cẳng tay con gập lên được?', 'What makes your forearm move up?'),
        options: [
          { text: q('Xương tự gập', 'Bones by themselves'), svg: optBoneOnly, alt: q('Hai xương nối nhau, không có cơ.', 'Two joined bones with no muscle.') },
          { text: q('Cơ ở cánh tay', 'Arm muscles'), svg: optMuscleBone, alt: q('Cơ bám vào hai xương.', 'A muscle attached to two bones.') },
          { text: q('Lớp da ngoài', 'The outer skin'), svg: optSkin, alt: q('Lớp da bọc ngoài cánh tay.', 'Skin covering the arm.') }
        ],
        answer: 1,
        reveal: q('Cơ bám vào xương. Khi cơ co lại, cơ kéo xương giúp tay gập lên.', 'Muscles attach to bones. When a muscle shortens, it pulls the bone to bend your arm.')
      },
      explore: {
        intro: q('Con thử gập duỗi cánh tay để xem xương, khớp và cơ, rồi đoán xem thiếu khớp thì sao.', 'Bend and straighten the arm to watch bones, joints and muscle, then guess what happens without a joint.'),
        widget: 's2-bones-muscles/arm',
        tasks: [
          { id: 'bend-arm', text: q('Mục Gập tay: bấm nút Gập tay tới khi tay gập hết cỡ.', 'Bend arm tab: tap Bend arm until the arm bends fully.'), auto: true },
          { id: 'guess-joint', text: q('Mục Đoán khớp: chọn dự đoán rồi bấm Xem thử.', 'Joint guess tab: pick your guess, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Xương nâng đỡ và khớp giúp gập', 'Bones support and joints bend'), items: [
            { text: q('Xương cứng, nâng đỡ cơ thể đứng vững.', 'Hard bones hold your body upright.'), svg: figChainStand, alt: q('Bạn nhỏ đứng thẳng bên cạnh hình bộ xương đơn giản.', 'A child standing beside a simple skeleton outline.') },
            { text: q('Xương sọ che não; xương sườn che tim, phổi.', 'The skull guards the brain; ribs guard heart and lungs.'), svg: figChainShield, alt: q('Hình xương sọ bên trái và khung xương sườn bên phải.', 'A skull on the left and a ribcage on the right.') },
            { text: q('Khớp nối các xương giúp tay chân gập được.', 'Joints link bones so arms and legs can bend.'), svg: figChainJoint, alt: q('Hai đoạn xương nối với nhau tại một khớp tròn màu vàng.', 'Two bones joined at a yellow round joint.') }
          ] },
          { type: 'check', question: {
            id: 'w-rib-guard', type: 'mcq',
            prompt: q('Khung xương sườn ở ngực che chở bộ phận nào?', 'Which soft parts inside your chest do the ribs protect?'),
            figure: { svg: figRibAsk, alt: q('Khung xương sườn ở ngực với dấu hỏi bên cạnh.', 'A ribcage in the chest beside a question mark.') },
            options: [
              { text: q('Tim và phổi', 'Heart and lungs'), svg: optHeartLung, alt: q('Hình tim và hai lá phổi.', 'Heart and lungs.'), correct: true, feedback: q('Đúng rồi. Khung xương sườn bao quanh ngực để che chở tim và hai lá phổi.', 'Right. The ribcage wraps around your chest to protect your heart and lungs.') },
              { text: q('Não trên đầu', 'Brain in head'), svg: optBrain, alt: q('Hình bộ não.', 'Brain.'), feedback: q('Bộ não nằm ở đầu. Con chạm tay lên ngực xem khung xương sườn ở đâu nhé.', 'Your brain is in your head. Touch your chest: where is the ribcage?') },
              { text: q('Cơ bắp ở chân', 'Leg muscles'), svg: optLegMus, alt: q('Hình cơ bắp ở chân.', 'Leg muscle.'), feedback: q('Khung xương sườn nằm ở vùng ngực. Con nghĩ xem bộ phận nào nằm trong ngực nhé.', 'The ribcage is in your chest. Which organs sit inside your chest?') }
            ],
            explain: q('Khung xương sườn ở ngực che chở cho tim và hai lá phổi bên trong.', 'The ribcage in your chest protects the heart and lungs inside.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn nghĩ xương dẻo nên tay cong ở đâu cũng được. Thật ra xương cứng, tay chỉ gập ở khớp.', 'Some think bones are bendy so arms can bend anywhere. In truth bones are hard and bend only at joints.') },
          { type: 'chain', title: q('Cơ kéo xương và giữ gìn sức khoẻ', 'Muscles pull bones and stay healthy'), items: [
            { text: q('Cơ bám vào xương; cơ co thì kéo xương.', 'Muscles attach to bones and pull when they shorten.'), svg: figChainPull, alt: q('Cơ màu đỏ nối từ vai tới xương cẳng tay, tay đang gập ở khuỷu.', 'A red muscle joined from the shoulder to the forearm bone, with the elbow bent.') },
            { text: q('Cơ có khắp người: tay, chân, lưng và mặt.', 'Muscles are all over: arms, legs, back and face.'), svg: figChainAllBody, alt: q('Bạn nhỏ đứng thẳng có chấm đánh dấu cơ ở mặt, thân, tay và chân.', 'A standing child with muscle markers on face, body, arms and legs.') },
            { text: q('Ngồi thẳng, đeo cặp hai vai cho lưng đỡ mỏi.', 'Sit upright and use both straps so your back tires less.'), svg: figChainCare, alt: q('Bạn nhỏ đeo cặp hai vai và bạn nhỏ ngồi thẳng lưng ở bàn.', 'A child wearing a two-strap backpack and a child sitting upright at a desk.') }
          ] },
          { type: 'check', question: {
            id: 'w-muscle-where', type: 'mcq',
            prompt: q('Trên cơ thể con, cơ có ở những chỗ nào?', 'Where on your body do you have muscles?'),
            figure: { svg: figBodyAsk, alt: q('Bạn nhỏ mặc áo thun đứng thẳng bên cạnh dấu hỏi.', 'A child in a T-shirt standing beside a question mark.') },
            options: [
              { text: q('Chỉ ở hai cánh tay', 'Only in the two arms'), svg: optArmsOnly, alt: q('Bạn nhỏ chỉ đánh dấu hai cánh tay.', 'Child with marks only on arms.'), feedback: q('Con thử đi bộ và mỉm cười xem: chân và mặt có cần cơ kéo để cử động không?', 'Try walking and smiling: do your legs and face also need muscles to move?') },
              { text: q('Ở khắp cơ thể con', 'All over your body'), svg: optAllBody, alt: q('Bạn nhỏ có dấu chấm cơ ở mặt, thân, tay và chân.', 'Child with muscle marks on face, body, arms and legs.'), correct: true, feedback: q('Đúng rồi. Cơ có ở tay, chân, lưng, mặt và khắp cơ thể để giúp con cử động.', 'Right. Muscles are in your arms, legs, back, face and all over your body.') },
              { text: q('Chỉ có ở hai chân', 'Only in the two legs'), svg: optLegsOnly, alt: q('Bạn nhỏ chỉ đánh dấu hai chân.', 'Child with marks only on legs.'), feedback: q('Chân có cơ để chạy nhảy, còn tay nâng cặp sách và mặt khi cười thì sao?', 'Legs use muscles to run; what moves your arms and helps you smile?') }
            ],
            explain: q('Cơ có ở khắp cơ thể: tay, chân, lưng và mặt giúp mọi bộ phận cử động.', 'Muscles are all over your body—arms, legs, back and face—so every part can move.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: xương cứng che chở, khớp giúp gập, cơ kéo xương, vận động giữ xương cơ khoẻ.', 'Four boxes: hard bones protect, joints bend, muscles pull, stay active.') },
        keyPoints: [
          { text: q('Xương cứng nâng đỡ cơ thể.', 'Hard bones support your body.'), svg: kpBone, alt: q('Xương sọ và xương sườn.', 'Skull and ribcage.') },
          { text: q('Khớp giúp tay chân gập được.', 'Joints let limbs bend.'), svg: kpJoint, alt: q('Hai xương nối ở khớp.', 'Two bones at a joint.') },
          { text: q('Cơ co lại kéo xương đi.', 'Muscles pull bones to move.'), svg: kpMuscle, alt: q('Cơ bám trên xương.', 'Muscle on a bone.') },
          { text: q('Ngồi thẳng, vận động hằng ngày.', 'Sit upright and stay active.'), svg: kpCare, alt: q('Bạn nhỏ đeo cặp hai vai và bạn nhỏ ngồi thẳng lưng.', 'A child with a two-strap bag and a child sitting upright.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-bend-err', type: 'mcq', kind: 'find-error',
            prompt: q('Bin vẽ chân gập lại ở giữa ống chân. Bin vẽ đúng không?', 'Bin draws a leg that bends halfway down the shin. Is that right?'),
            figure: { svg: figBendErr, alt: q('Hình chân Bin vẽ: chỗ gập nằm giữa ống chân, dưới đầu gối.', 'The leg Bin drew: it bends halfway down the shin, below the knee.') },
            options: [
              { text: q('Sai, chân gập ở đầu gối', 'No, legs bend at the knee'), svg: optJointBend, alt: q('Chân gập ở đầu gối.', 'A leg bent at the knee.'), correct: true, feedback: q('Đúng rồi. Xương ống chân cứng; chân gập ở đầu gối, chỗ có khớp.', 'Right. The shin bone is hard; the leg bends at the knee, where there is a joint.') },
              { text: q('Đúng, gập ở đâu cũng được', 'Yes, legs bend anywhere'), svg: optCurveBone, alt: q('Chân gập ở giữa ống chân.', 'A leg bent halfway down the shin.'), feedback: q('Con sờ dọc ống chân mình xem chỗ đó cứng hay gập được nhé.', 'Feel along your shin: is it hard, or can it bend there?') },
              { text: q('Sai, chân không gập được', 'No, legs cannot bend at all'), svg: optPushBone, alt: q('Chân duỗi thẳng.', 'A straight leg.'), feedback: q('Con ngồi xuống ghế xem chân mình có gập lại không, gập ở chỗ nào.', 'Sit on a chair: does your leg bend, and where?') }
            ],
            explain: q('Xương ống chân cứng, không gập ở giữa. Chân gập ở đầu gối vì ở đó có khớp.', 'The shin bone is hard and does not bend. The leg bends at the knee because there is a joint.') },
          { id: 'p-grow-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu xương của con không lớn lên thì điều gì xảy ra?', 'What would happen if your bones did not grow?'),
            figure: { svg: figGrowAsk, alt: q('Thước đo chiều cao bên cạnh bạn nhỏ và mũi tên chỉ dấu hỏi.', 'A height chart beside a small child and an arrow pointing to a question mark.') },
            options: [
              { text: q('Tay chân vẫn tự dài ra', 'Arms still grow longer'), svg: optTallKid, alt: q('Bạn nhỏ cao lớn hơn.', 'A taller child.'), feedback: q('Xương là khung nâng đỡ tay chân. Nếu khung xương giữ nguyên, tay chân dài ra được không?', 'Bones are the frame inside arms and legs. If the frame stays tiny, can they lengthen?') },
              { text: q('Cơ thể không cao thêm', 'Body cannot grow tall'), svg: optSameKid, alt: q('Hai bạn nhỏ cao bằng nhau.', 'Two children the same height.'), correct: true, feedback: q('Đúng rồi. Xương là bộ phận sống, lớn dần cùng con giúp cơ thể cao lên.', 'Right. Bones are living parts that grow with you so your body gets taller.') },
              { text: q('Chỉ bàn tay to thêm', 'Only hands get bigger'), svg: optBigHand, alt: q('Bạn nhỏ có bàn tay to.', 'Child with a big hand.'), feedback: q('Bên trong bàn tay cũng có xương. Nếu xương không lớn thêm thì bàn tay có to ra không?', 'Hands have bones inside too. If bones do not grow, could hands grow bigger?') }
            ],
            explain: q('Xương sống và lớn dần theo tuổi của con, giúp cơ thể ngày càng cao lớn.', 'Bones are alive and grow as you do, helping your body grow taller.') },
          { id: 'p-biceps-pull', type: 'mcq', kind: 'explain',
            prompt: q('Khi con gập khuỷu tay, cơ mặt trước cánh tay thế nào?', 'When you bend your elbow, what happens to the front arm muscle?'),
            figure: { svg: figBicepsAsk, alt: q('Xương cánh tay đang gập ở khớp khuỷu với dấu hỏi ở phía trên.', 'Arm bones bending at the elbow with a question mark above.') },
            options: [
              { text: q('Giãn dài và mỏng đi', 'Gets longer and thinner'), svg: optMusFlat, alt: q('Dải cơ dẹt và dài.', 'A long thin muscle.'), feedback: q('Con thử tự gập khuỷu tay rồi đặt tay kia lên bắp tay xem nó dẹt hay phồng nhé.', 'Try bending your own elbow and gently feeling your upper arm: flat or bulging?') },
              { text: q('Giữ nguyên như lúc đầu', 'Stays the same size'), svg: optMusSame, alt: q('Dải cơ giữ nguyên.', 'An unchanged muscle.'), feedback: q('Con chạm nhẹ bắp tay khi duỗi và khi gập để cảm nhận xem có thay đổi không.', 'Gently touch your upper arm straight, then bent, to feel if it changes.') },
              { text: q('Co ngắn, phồng lên', 'Gets short and thick'), svg: optMusBulge, alt: q('Dải cơ ngắn và phồng lên.', 'A short thick bulging muscle.'), correct: true, feedback: q('Đúng rồi. Khi gập tay, cơ mặt trước co ngắn lại và phồng lên để kéo xương.', 'Right. When you bend your elbow, the front muscle shortens and thickens to pull the bone.') }
            ],
            explain: q('Cơ chỉ kéo chứ không đẩy: khi gập tay, cơ mặt trước co ngắn và phồng lên.', 'Muscles pull rather than push: bending makes the front muscle shorten and thicken.') },
          { id: 'p-skull-guard', type: 'mcq', kind: 'connect',
            prompt: q('Xương ở đầu tên là gì và che chở gì?', 'What is the bone in your head called and what does it protect?'),
            figure: { svg: figSkullAsk, alt: q('Mũi tên và dấu hỏi chỉ vào đầu của bạn nhỏ.', 'An arrow and a question mark pointing at a child’s head.') },
            options: [
              { text: q('Xương sườn che não', 'Ribs protect the brain'), svg: optRib, alt: q('Khung xương sườn.', 'Ribcage.'), feedback: q('Xương sườn nằm ở vùng ngực. Bộ xương cứng bao quanh đầu gọi là gì nhỉ?', 'Ribs sit in your chest. What is the hard bone around your head called?') },
              { text: q('Xương sọ che chở não', 'Skull protects brain'), svg: optSkull, alt: q('Xương sọ.', 'Skull.'), correct: true, feedback: q('Đúng rồi. Xương sọ cứng bao quanh đầu để che chở cho bộ não bên trong.', 'Right. The hard skull wraps around your head to protect the brain inside.') },
              { text: q('Xương sống che chở não', 'Spine protects brain'), svg: optSpine, alt: q('Cột sống.', 'Spine.'), feedback: q('Cột sống chạy dọc sau lưng giúp nâng đỡ thân người. Còn xương ở đầu là gì?', 'The spine runs down your back to hold you up. Which bone is in your head?') }
            ],
            explain: q('Xương sọ ở đầu rất cứng, giúp che chở cho bộ não ở bên trong.', 'The skull in your head is hard and protects your brain inside.') }
        ]
      },
      apply: {
        intro: q('Giữ gìn xương và cơ khoẻ mạnh mỗi ngày ở nhà và ở trường.', 'Take care of your bones and muscles every day at home and school.'),
        questions: [
          { id: 'a-backpack', type: 'mcq', kind: 'real-world',
            prompt: q('Đeo cặp sách đi học thế nào để giữ lưng khoẻ?', 'How should you carry your school bag to help your back?'),
            figure: { svg: figBagAsk, alt: q('Chiếc cặp sách đặt trên ghế gỗ bên cạnh dấu hỏi.', 'A school backpack resting on a wooden chair beside a question mark.') },
            options: [
              { text: q('Đeo lệch một bên vai', 'Carry on one shoulder'), svg: optBagOne, alt: q('Bạn nhỏ đeo cặp lệch một vai.', 'Child wearing bag on one shoulder.'), feedback: q('Đeo một bên làm một vai phải gánh nặng hơn bên kia. Cách nào chia đều hơn?', 'One strap puts all the weight on one side. Which way shares the weight evenly?') },
              { text: q('Đeo đều cả hai vai', 'Wear on two shoulders'), svg: optBagTwo, alt: q('Bạn nhỏ đeo cặp đều hai vai.', 'Child wearing bag on both shoulders.'), correct: true, feedback: q('Đúng rồi. Đeo quai cặp đều hai vai giúp chia đều sức nặng và giữ lưng thẳng.', 'Right. Using both straps shares the weight evenly and helps keep your back straight.') },
              { text: q('Xách cặp bằng một tay', 'Carry it in one hand'), svg: optBagHand, alt: q('Bạn nhỏ xách cặp bằng một tay.', 'Child carrying the bag in one hand.'), feedback: q('Xách một tay dễ mỏi tay và nghiêng vai. Con chọn cách cân hai bên hơn nhé.', 'One hand tires that arm and tilts you. Pick a more balanced way.') }
            ],
            explain: q('Đeo cặp đều cả hai vai giúp chia đều trọng lượng, giữ vai và lưng thoải mái.', 'Wearing both straps shares the weight evenly so your shoulders and back stay comfortable.') },
          { id: 'a-sit-desk', type: 'mcq', kind: 'real-world',
            prompt: q('Khi ngồi viết bài ở bàn, tư thế nào giúp lưng thoải mái?', 'When writing at a desk, which posture keeps your back comfortable?'),
            figure: { svg: figDeskAsk, alt: q('Bàn học có quyển vở và ghế trống kèm dấu hỏi.', 'A school desk with a notebook and an empty chair beside a question mark.') },
            options: [
              { text: q('Cúi gập sát mặt vào vở', 'Bend face close to the book'), svg: optSitSlouch, alt: q('Bạn nhỏ cúi gập lưng sát bàn.', 'Child slouching low over desk.'), feedback: q('Cúi gập lâu dễ làm mỏi cổ và lưng. Tư thế nào giữ lưng thẳng thoải mái hơn?', 'Bending low tires your neck and back. Which posture keeps your back straight?') },
              { text: q('Tì ngực sát mép bàn', 'Lean chest on desk'), svg: optSitChest, alt: q('Bạn nhỏ tì ngực sát mép bàn.', 'Child leaning chest on desk.'), feedback: q('Tì ngực sát bàn làm người bị gập xuống và khó thở thoải mái. Con chọn cách khác nhé.', 'Pressing your chest on the desk hunches you over. Pick a more upright posture.') },
              { text: q('Ngồi ngay, thẳng lưng', 'Sit up straight at desk'), svg: optSitUp, alt: q('Bạn nhỏ ngồi ngay ngắn thẳng lưng.', 'Child sitting upright at desk.'), correct: true, feedback: q('Đúng rồi. Ngồi ngay ngắn, thẳng lưng giúp xương và cơ lưng thoải mái khi học.', 'Right. Sitting upright helps your back bones and muscles feel comfortable as you work.') }
            ],
            explain: q('Ngồi ngay ngắn, thẳng lưng và nghỉ giải lao vận động giúp xương cơ khoẻ mạnh.', 'Sitting upright and taking active breaks helps keep your bones and muscles healthy.') }
        ],
        mission: q('Con thử gập duỗi khuỷu tay chậm rãi và cảm nhận bắp tay phồng lên khi gập nhé.', 'Slowly bend and straighten your elbow and feel your upper arm muscle bulge.')
      },
      review: {
        cards: [
          { id: 'c-bone', front: q('Xương có vai trò gì với cơ thể?', 'What do bones do for your body?'), back: q('Nâng đỡ cơ thể và che chở phần mềm bên trong.', 'They hold you up and protect soft parts inside.'), figure: { svg: kpBone, alt: q('Xương sọ và xương sườn.', 'Skull and ribcage.') } },
          { id: 'c-joint', front: q('Vì sao cánh tay gập được ở khuỷu?', 'Why can your arm bend at the elbow?'), back: q('Vì có khớp nối hai đoạn xương với nhau.', 'Because a joint links the two bones there.'), figure: { svg: kpJoint, alt: q('Hai xương nối ở khớp.', 'Two bones at a joint.') } },
          { id: 'c-muscle', front: q('Khi gập khuỷu tay, cơ mặt trước làm gì?', 'What does the front arm muscle do when you bend?'), back: q('Cơ co ngắn, phồng lên và kéo xương.', 'It shortens, bulges and pulls the bone.'), figure: { svg: kpMuscle, alt: q('Cơ bám trên xương.', 'Muscle on a bone.') } },
          { id: 'c-skull-rib', front: q('Xương sọ và xương sườn che chở gì?', 'What do the skull and ribs protect?'), back: q('Xương sọ che não; xương sườn che tim, phổi.', 'The skull guards the brain; ribs guard heart and lungs.') },
          { id: 'c-care', front: q('Làm gì hằng ngày để xương cơ khoẻ?', 'How do you keep bones and muscles healthy?'), back: q('Ngồi thẳng lưng, đeo cặp hai vai, vận động đều.', 'Sit upright, use both bag straps and stay active.'), figure: { svg: kpCare, alt: q('Bạn nhỏ khoẻ mạnh.', 'Healthy child.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

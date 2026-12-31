/* s4-nutrition-diseases · Ăn thiếu chất, ăn thừa chất: cơ thể báo gì? (Chương trình GDPT 2018 lớp 4).
 * Original Vietnamese-English lesson, inline SVGs (viewBox width 400), widget s4-nutrition-diseases/weekly-plate.
 * Food groups, signs and advice: grade-4 level only (GDPT 2018); no survey figures on screen. A sign only suggests, a doctor decides; medicine only from a doctor.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return +(+v).toFixed(1); }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 21;
    var anchor = o.anchor || 'middle';
    var weight = o.weight || 800;
    var fill = o.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (400 wide, VI >= 21, EN >= 18): real things drawn, words only as short labels ---------- */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  // each drawing is centred on 0,0 and about 70 units wide
  var KID_TIRED = '<g class="obj-kid"><path d="M-30 44 Q-28 22 0 22 Q28 22 30 44 Z" fill="#60a5fa"/>' +
    '<circle cx="0" cy="0" r="25" fill="#f7e6d4" stroke="#b08968" stroke-width="2"/>' +
    '<path d="M-26 0 Q-27 -29 0 -30 Q27 -29 26 0 Q16 -15 0 -14 Q-16 -15 -26 0 Z" fill="#3f2d20"/>' +
    '<path d="M-15 3 Q-10 8 -5 3 M5 3 Q10 8 15 3" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M-6 15 Q0 12 6 15" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M36 42 L24 18" fill="none" stroke="#e9c9a8" stroke-width="10" stroke-linecap="round"/>' +
    '<rect x="-46" y="42" width="92" height="8" rx="3" fill="#b45309"/></g>';
  var KID_PLAY = '<g class="obj-kid"><circle cx="0" cy="-22" r="15" fill="#f3cfa8" stroke="#b08968" stroke-width="2"/>' +
    '<path d="M-15 -22 Q-16 -39 0 -40 Q16 -39 15 -22 Q8 -31 -15 -22 Z" fill="#3f2d20"/>' +
    '<path d="M-6 -17 Q0 -11 6 -17" fill="none" stroke="#1e293b" stroke-width="2"/>' +
    '<path d="M-9 0 L-24 10 M9 0 L24 -10 M-5 20 L-14 42 M5 20 L20 34" fill="none" stroke="#e0a877" stroke-width="7" stroke-linecap="round"/>' +
    '<rect x="-11" y="-7" width="22" height="30" rx="7" fill="#16a34a"/></g>';
  var BALL = '<circle cx="0" cy="0" r="13" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>' +
    '<polygon points="0,-6 6,-1 4,6 -4,6 -6,-1" fill="#1e293b"/>' +
    '<path d="M0 -6 L0 -12 M6 -1 L12 -4 M4 6 L7 11 M-4 6 L-7 11 M-6 -1 L-12 -4" fill="none" stroke="#1e293b" stroke-width="2"/>';
  var EYE_DUSK = '<g class="obj-eye"><rect x="-38" y="-32" width="76" height="64" rx="10" fill="#475082"/>' +
    '<path d="M-38 14 Q0 4 38 14 L38 22 Q38 32 28 32 L-28 32 Q-38 32 -38 22 Z" fill="#2f3557"/>' +
    '<circle cx="24" cy="-20" r="6" fill="#fde68a"/>' +
    '<path d="M-28 0 Q0 -28 28 0 Q0 28 -28 0 Z" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>' +
    '<circle cx="0" cy="0" r="11" fill="#92400e"/><circle cx="0" cy="0" r="5" fill="#0f172a"/></g>';
  var LEG = '<g class="obj-leg"><path d="M-14 -34 L14 -34 Q14 -8 10 0 Q13 14 8 24 L26 26 Q32 34 24 35 L-9 35 Q-8 12 -11 0 Q-15 -12 -14 -34 Z" fill="#f3cfa8" stroke="#b08968" stroke-width="2"/>' +
    '<path d="M0 -29 L0 -7 M-1 4 L-1 27" fill="none" stroke="#64748b" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M0 -29 L0 -7 M-1 4 L-1 27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>';
  var CUP = '<g class="obj-cup"><path d="M4 -20 L10 -40" fill="none" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-22 -20 L22 -20 L16 34 L-16 34 Z" fill="#fff" stroke="#92400e" stroke-width="2.5"/>' +
    '<path d="M-20 -8 L20 -8 L16 32 L-16 32 Z" fill="#d6a06a"/>' +
    '<circle cx="-8" cy="24" r="4" fill="#3f2d20"/><circle cx="2" cy="26" r="4" fill="#3f2d20"/><circle cx="10" cy="22" r="4" fill="#3f2d20"/></g>';
  var DRUMSTICK = '<g class="obj-fried"><path d="M8 10 L26 28" fill="none" stroke="#e2e8f0" stroke-width="9" stroke-linecap="round"/>' +
    '<circle cx="28" cy="25" r="5" fill="#e2e8f0"/><circle cx="25" cy="31" r="5" fill="#e2e8f0"/>' +
    '<path d="M14 14 Q-2 22 -18 10 Q-34 -8 -18 -22 Q0 -32 12 -14 Q20 0 14 14 Z" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>' +
    '<path d="M-16 -10 L-10 -13 M-6 2 L0 -1 M-14 4 L-10 3" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/></g>';
  var MEAT = '<g class="obj-meat"><path d="M-28 4 Q-32 -20 -6 -20 Q24 -22 28 0 Q28 18 4 16 Q-22 22 -28 4 Z" fill="#dc6b6b" stroke="#991b1b" stroke-width="2.5"/>' +
    '<path d="M-16 -4 Q-4 -12 8 -6 M-10 8 Q4 2 16 6" fill="none" stroke="#fde2e2" stroke-width="3" stroke-linecap="round"/></g>';
  var FISH = '<g class="obj-fish"><path d="M18 0 L34 -12 L34 12 Z" fill="#64748b"/><ellipse cx="-2" cy="0" rx="25" ry="12" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<circle cx="-17" cy="-3" r="2.5" fill="#0f172a"/><path d="M-9 -8 Q-5 0 -9 8" fill="none" stroke="#475569" stroke-width="2"/></g>';
  var SQUASH = '<g class="obj-squash"><rect x="-4" y="-33" width="8" height="13" rx="3" fill="#15803d"/>' +
    '<ellipse cx="-15" cy="0" rx="16" ry="22" fill="#f59e0b" stroke="#b45309" stroke-width="2"/><ellipse cx="15" cy="0" rx="16" ry="22" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
    '<ellipse cx="0" cy="0" rx="13" ry="24" fill="#fbbf24" stroke="#b45309" stroke-width="2"/></g>';
  var SHRIMP = '<g class="obj-shrimp"><path d="M22 -14 Q-20 -24 -22 6 Q-20 26 8 22" fill="none" stroke="#c2410c" stroke-width="16" stroke-linecap="round"/>' +
    '<path d="M22 -14 Q-20 -24 -22 6 Q-20 26 8 22" fill="none" stroke="#fb923c" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M-4 -23 L-1 -12 M-20 -13 L-11 -8 M-28 6 L-16 6 M-19 22 L-12 14" fill="none" stroke="#c2410c" stroke-width="2"/>' +
    '<path d="M26 -18 Q38 -28 42 -14 M28 -12 Q38 -8 40 2" fill="none" stroke="#c2410c" stroke-width="2"/><circle cx="21" cy="-16" r="2.5" fill="#0f172a"/><polygon points="12,20 26,14 26,30" fill="#fb923c"/></g>';
  var MILK = '<g class="obj-milk"><path d="M-14 -24 L14 -24 L18 -8 L18 32 L-18 32 L-18 -8 Z" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>' +
    '<path d="M-18 2 L18 2 L18 20 L-18 20 Z" fill="#7dd3fc"/><rect x="-11" y="-32" width="22" height="8" rx="2" fill="#0284c7"/></g>';
  var PLATE_RICE = '<g class="obj-plate"><ellipse cx="0" cy="10" rx="70" ry="34" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    '<ellipse cx="0" cy="8" rx="52" ry="23" fill="#eef2f7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M-40 10 Q-36 -30 -8 -30 Q20 -30 24 10 Q-8 22 -40 10 Z" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<path d="M-22 -8 L-17 -11 M-8 -18 L-3 -16 M4 -4 L9 -7 M-14 4 L-9 4" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M18 14 Q34 14 42 0" fill="none" stroke="#b91c1c" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M18 14 Q34 14 42 0" fill="none" stroke="#f08080" stroke-width="9" stroke-linecap="round"/></g>';
  var PLATE_FULL = '<g class="obj-plate"><ellipse cx="0" cy="8" rx="46" ry="26" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    '<path d="M-32 8 Q-30 -14 -14 -14 Q0 -14 2 8 Q-16 16 -32 8 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M4 2 Q8 -16 18 -8 Q30 -14 34 2 Q20 12 4 2 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
    '<ellipse cx="8" cy="19" rx="15" ry="7" fill="#dc6b6b" stroke="#991b1b" stroke-width="2"/><circle cx="-14" cy="20" r="6" fill="#fb923c"/></g>';
  // a child against a height chart: growth is checked, nobody is compared
  var MEASURE = '<g class="obj-measure"><rect x="-30" y="-38" width="14" height="76" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<path d="M-30 -24 L-23 -24 M-30 -10 L-23 -10 M-30 4 L-23 4 M-30 18 L-23 18" fill="none" stroke="#b45309" stroke-width="2"/>' +
    '<circle cx="10" cy="-6" r="12" fill="#f3cfa8" stroke="#b08968" stroke-width="2"/><path d="M-2 -6 Q-2 -19 10 -20 Q22 -19 22 -6 Q14 -14 -2 -6 Z" fill="#3f2d20"/>' +
    '<rect x="0" y="6" width="20" height="18" rx="5" fill="#0ea5e9"/><path d="M5 25 L5 36 M15 25 L15 36" fill="none" stroke="#1e3a8a" stroke-width="6"/>' +
    '<path d="M-16 -21 L24 -21" fill="none" stroke="#dc2626" stroke-width="3"/></g>';
  function sign(x, y, plus) {   // "+" too much, "−" too little
    var c = plus ? RED : BLUE;
    return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + c + '"/><path d="M' + (x - 6) + ' ' + y + ' L' + (x + 6) + ' ' + y +
      (plus ? ' M' + x + ' ' + (y - 6) + ' L' + x + ' ' + (y + 6) : '') + '" fill="none" stroke="#fff" stroke-width="3"/>';
  }

  var figHook = {
    svg: S.card(
      box(12, 12, 184, 206, '#fffbeb', '#fbbf24') + at(104, 92, 1.1, PLATE_RICE) + lbl(104, 172, 'Cơm, xúc xích', 'Rice, sausage') +
      box(204, 12, 184, 206, '#fffbeb', '#fbbf24') + at(296, 74, 1.35, KID_TIRED) + lbl(296, 172, 'Hay mệt', 'Often tired'), 230),
    alt: b('Đĩa ăn chỉ có cơm trắng và xúc xích; bên cạnh là một bạn da xanh, mắt lim dim, chống tay lên bàn học.', 'A plate with only white rice and sausage; next to it a pale child with sleepy eyes leans on a desk.')
  };

  var figDeficiency = {
    svg: S.card(
      box(12, 12, 376, 90, '#eff6ff', BLUE) + at(62, 54, 0.85, KID_TIRED) + lbl(246, 50, 'Thiếu sắt: hay mệt', 'Low iron: often tired', { fill: BLUE }) +
      box(12, 110, 376, 90, '#fffbeb', AMBER) + at(62, 155, 1, EYE_DUSK) + lbl(246, 148, 'Thiếu vit A: quáng gà', 'Low vit A: night blind', { fill: AMBER }) +
      box(12, 208, 376, 90, '#f0fdf4', GREEN) + at(62, 253, 1.05, LEG) + lbl(246, 246, 'Thiếu canxi: yếu xương', 'Low calcium: weak bones', { fill: GREEN }), 310),
    alt: b('Ba hàng hình: bạn nhỏ mệt mỏi vì thiếu sắt; con mắt lúc chập tối vì thiếu vitamin A gây quáng gà; xương chân yếu vì thiếu canxi.', 'Three picture rows: a tired child for low iron; an eye at dusk for low vitamin A and night blindness; leg bones for low calcium.')
  };

  var figExcess = {
    svg: S.card(
      box(12, 12, 166, 206, '#fef2f2', '#fca5a5') + at(62, 86, 1.25, CUP) + at(126, 92, 1.1, DRUMSTICK) + lbl(95, 172, 'Ngọt, chiên', 'Sweet, fried', { fill: RED }) +
      box(186, 12, 202, 206, '#f0fdf4', '#86efac') + at(240, 88, 0.95, PLATE_FULL) + at(330, 82, 1.1, KID_PLAY) + at(368, 128, 0.8, BALL) +
      lbl(287, 172, 'Ăn đủ, vận động', 'Balanced, active', { fill: GREEN }), 230),
    alt: b('Bên trái là cốc trà sữa và đùi gà rán; bên phải là đĩa ăn đủ cơm, rau, thịt, quả và một bạn đang đá bóng.', 'On the left a cup of milk tea and a fried drumstick; on the right a plate with rice, greens, meat and fruit, and a child playing football.')
  };

  var figFoods = {
    svg: S.card(
      box(6, 12, 118, 226, '#fff', RED) + at(65, 46, 1, MEAT) + at(62, 88, 1, FISH) + lbl(65, 134, 'Sắt', 'Iron', { fill: RED }) + lbl(65, 194, 'Thịt, cá', 'Meat, fish') +
      box(129, 12, 120, 226, '#fff', AMBER) + at(189, 68, 1.25, SQUASH) + lbl(189, 146, 'Vitamin A', 'Vitamin A', { fill: AMBER }) + lbl(189, 194, 'Bí đỏ', 'Squash') +
      box(254, 12, 140, 226, '#fff', BLUE) + at(292, 66, 0.95, SHRIMP) + at(361, 66, 1, MILK) + lbl(324, 134, 'Canxi', 'Calcium', { fill: BLUE }) + lbl(324, 194, 'Tôm, sữa', 'Shrimp, milk'), 250),
    alt: b('Ba nhóm thức ăn: miếng thịt và con cá giàu sắt; quả bí đỏ giàu vitamin A; con tôm và hộp sữa giàu canxi.', 'Three food groups: meat and fish for iron; a squash for vitamin A; a shrimp and a milk carton for calcium.')
  };

  /* Link to s3-digestion: the digestive tract, small intestine coloured (nutrients pass into the blood there) */
  var figConnect = {
    svg: S.card(
      box(12, 12, 376, 262, '#fffbeb', '#fbbf24') +
      '<g class="obj-gut"><path d="M118 24 L118 74 Q118 90 132 92" fill="none" stroke="#c98a8a" stroke-width="14"/>' +
      '<path d="M124 82 Q160 66 172 92 Q178 128 138 134 Q112 134 104 118 Q126 114 124 82 Z" fill="#f3b6b6" stroke="#b45353" stroke-width="3"/>' +
      '<path d="M64 238 L64 150 L184 150 L184 238 L124 238 L124 262" fill="none" stroke="#b45353" stroke-width="26" stroke-linejoin="round"/>' +
      '<path d="M64 238 L64 150 L184 150 L184 238 L124 238 L124 262" fill="none" stroke="#e8c4c4" stroke-width="20" stroke-linejoin="round"/>' +
      '<path class="obj-small-intestine" d="M104 126 Q84 172 100 174 L148 174 Q160 180 148 188 L98 188 Q86 194 98 202 L148 202 Q160 208 148 216 L90 216" fill="none" stroke="#c2410c" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M104 126 Q84 172 100 174 L148 174 Q160 180 148 188 L98 188 Q86 194 98 202 L148 202 Q160 208 148 216 L90 216" fill="none" stroke="#fb923c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<path d="M222 104 L180 104 M222 206 L162 206" fill="none" stroke="#475569" stroke-width="2.5"/>' +
      lbl(228, 102, 'Dạ dày', 'Stomach', { anchor: 'start' }) + lbl(228, 204, 'Ruột non', 'Small intestine', { anchor: 'start', fill: '#c2410c' }), 286),
    alt: b('Ống tiêu hoá trong bụng: dạ dày ở trên, ruột non cuộn nhiều vòng tô màu cam, ruột già bao quanh.', 'The digestive tract: the stomach on top, the coiled small intestine in orange, the large intestine around it.')
  };

  /* Summary: food (− too little, + too much) and the sign it can bring, one frame shape for all four */
  function quad(x, y, c, fill, plus, food, fk, body, bk, vi, en) {
    return box(x, y, 184, 144, fill, c) + at(x + 42, y + 50, fk, food) + sign(x + 20, y + 22, plus) +
      (plus ? '' : '<path d="M' + (x + 82) + ' ' + (y + 50) + ' L' + (x + 104) + ' ' + (y + 50) + ' M' + (x + 96) + ' ' + (y + 42) + ' L' + (x + 104) + ' ' + (y + 50) + ' L' + (x + 96) + ' ' + (y + 58) + '" fill="none" stroke="#475569" stroke-width="3.5"/>') +
      at(x + 142, y + 48, bk, body) + lbl(x + 92, y + 108, vi, en, { fill: c });
  }
  var figSummary = {
    svg: S.card(
      quad(12, 12, BLUE, '#eff6ff', false, MEAT, 0.95, KID_TIRED, 0.75, 'Hay mệt', 'Often tired') +
      quad(204, 12, AMBER, '#fffbeb', false, SQUASH, 0.95, EYE_DUSK, 0.85, 'Quáng gà', 'Night blindness') +
      quad(12, 164, GREEN, '#f0fdf4', false, FISH, 0.95, MEASURE, 0.95, 'Chậm lớn', 'Slow growth') +
      quad(204, 164, RED, '#fef2f2', true, CUP, 0.9, DRUMSTICK, 0.95, 'Dễ thừa cân', 'Excess weight'), 320),
    alt: b('Bốn ô hình: ít thịt giàu sắt, bạn nhỏ hay mệt; ít bí đỏ, mắt quáng gà; ít cá giàu đạm, chậm lớn; nhiều đồ ngọt và đồ chiên, dễ thừa cân.', 'Four picture cells: little iron-rich meat, a tired child; little squash, night blindness; little protein-rich fish, slow growth; many sweets and fried foods, excess weight.')
  };

  KL.registerLesson({
    id: 's4-nutrition-diseases',
    version: 2,
    minutes: 22,
    summary: b(
      'Vì sao ăn thiếu chất hay thừa đồ ngọt đều có hại? Khi thấy dấu hiệu lạ, con nên làm gì?',
      'Why do both missing nutrients and too many sweets harm health? What should you do when signs appear?'
    ),
    terms: [
      { vi: 'suy dinh dưỡng', en: 'malnutrition', note: b('Tình trạng nhẹ cân hoặc thấp còi do thiếu đạm và năng lượng lâu ngày.', 'Being underweight or stunted from long-term lack of protein and energy.') },
      { vi: 'thiếu máu thiếu sắt', en: 'iron deficiency anaemia', note: b('Cơ thể thiếu sắt khiến dễ mệt mỏi, da xanh xao, kém tập trung.', 'Low iron causing fatigue, pale skin and poor focus.') },
      { vi: 'quáng gà', en: 'night blindness', note: b('Nhìn kém rõ lúc chạng vạng tối do thiếu vitamin A.', 'Difficulty seeing in dim dusk light linked to low vitamin A.') },
      { vi: 'còi xương', en: 'rickets', note: b('Xương yếu, chậm phát triển do thiếu vitamin D và canxi.', 'Weakened bone growth caused by low vitamin D and calcium.') },
      { vi: 'thừa cân, béo phì', en: 'overweight and obesity', note: b('Tích tụ mỡ thừa do ăn nhiều đồ ngọt, chất béo và ít vận động.', 'Excess body fat from sugary, fatty food and too little activity.') }
    ],
    videos: [
      vid('Học trực tuyến OLM', b('Bệnh liên quan đến dinh dưỡng, phần 1 (OLM)', 'Nutrition-related diseases, part 1 (OLM)'), 'o2twuUMcLOo'),
      vid('Học trực tuyến OLM', b('Phòng tránh bệnh liên quan đến dinh dưỡng, phần 2 (OLM)', 'Preventing nutrition-related diseases, part 2 (OLM)'), 'j4QVZ31n51k'),
      search('en', b('Dinh dưỡng cân đối cho học sinh tiểu học', 'Balanced nutrition and healthy habits for kids'), 'balanced diet nutrients vitamins for kids science'),
      search('en', b('Phòng tránh thừa cân và thiếu chất ở trẻ em', 'Healthy eating and exercise habits for kids'), 'healthy eating exercise habits for kids')
    ],
    steps: {
      hook: {
        scenario: b(
          'Hằng ngày, một bạn chỉ thích ăn cơm trắng với xúc xích, hầu như không ăn thịt bò, trứng, cá hay rau xanh. Gần đây bạn hay mệt, da xanh và khó tập trung.',
          'Every day, a child eats mostly white rice and sausage, skipping beef, eggs, fish and greens. Lately they feel tired, look pale and struggle to focus.'
        ),
        figure: figHook,
        prompt: b('Theo con, tình huống này gợi ý điều gì và nên làm gì?', 'What might this suggest, and what is the best step?'),
        options: [
          { text: b('Có thể thiếu sắt, nhờ bố mẹ đưa đi khám', 'Maybe low iron; ask parents for a check-up') },
          { text: b('Có thể thiếu ngủ, chỉ cần ngủ bù là xong', 'Maybe short of sleep; just sleep more') },
          { text: b('Có thể thiếu sắt, tự mua viên sắt về uống', 'Maybe low iron; buy iron tablets yourself') }
        ],
        answer: 0,
        reveal: b(
          'Bữa ăn ít thịt, trứng, cá và da xanh, hay mệt gợi ý thiếu sắt. Bạn nên nhờ bố mẹ đưa đi khám và ăn đa dạng hơn.',
          'Few meats, eggs and fish plus paleness and tiredness suggest low iron. Ask parents for a check-up and eat more varied meals.'
        )
      },
      explore: {
        widget: 's4-nutrition-diseases/weekly-plate',
        intro: b(
          'Thực đơn mặc định đang bật 3 đèn đỏ báo mất cân đối. Bấm thêm hoặc bớt món để tắt hết đèn đỏ trong vài lần bấm.',
          'The starting weekly plate shows 3 red warning lights. Add or remove foods to turn all 3 lights green in a few taps.'
        ),
        tasks: [
          { id: 'fix-iron', auto: true, text: b('Thêm thực phẩm giàu sắt để tắt đèn đỏ Ít sắt.', 'Add iron-rich food to clear the Low Iron light.') },
          { id: 'cut-sweet', auto: true, text: b('Bớt đồ ngọt và đồ chiên để tắt đèn Dư ngọt.', 'Cut sweets and fried food to clear the Too Sweet light.') },
          { id: 'all-green', auto: true, text: b('Tắt cả 3 đèn đỏ thành xanh cân đối.', 'Turn all 3 lights green for a balanced week.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Thiếu chất hay thừa chất đều gây bệnh', 'Both too little and too much harm health'),
            items: [
              { svg: figDeficiency.svg, alt: figDeficiency.alt, text: b('Thiếu sắt, **vitamin A**, canxi có thể gây thiếu máu, quáng gà, còi xương.', 'Too little iron, **vitamin A** or calcium can cause anaemia, night blindness or rickets.') },
              { svg: figExcess.svg, alt: figExcess.alt, text: b('Ăn nhiều đồ ngọt, dầu mỡ, ít vận động gây **thừa cân, béo phì**.', 'Too many sweets, fatty foods and little exercise cause **overweight and obesity**.') },
              { svg: figFoods.svg, alt: figFoods.alt, text: b('Mỗi nhóm thực phẩm cho một loại **vi chất** riêng.', 'Each food group gives its own **micronutrients**.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Thịt, trứng, cá, đậu giàu sắt; gan, bí đỏ, đu đủ giàu vitamin A; tôm, sữa giàu canxi. Chỉ uống thuốc bổ khi bác sĩ dặn.',
              'Meat, eggs, fish and beans give iron; liver, squash and papaya give vitamin A; shrimp and milk give calcium. Take supplements only if a doctor says so.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4nd-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Chập tối Nam hay vấp vì nhìn không rõ. Ngoài đi khám, nhà nên thêm món nào vào bữa ăn?', 'At dusk Nam often trips from poor sight. Besides seeing a doctor, which foods should the family add?'),
              options: [
                opt('Canh bí đỏ, cà rốt luộc', 'Squash soup, boiled carrots', 'Đúng rồi. Hai món này giàu vitamin A, cần cho mắt. Nam vẫn cần đi khám.', 'Right. Both are rich in vitamin A, which eyes need. Nam should still see a doctor.', true),
                opt('Cháo trắng, bánh mì nướng', 'Plain porridge, toasted bread', 'Hai món này cho năng lượng, rất ít vitamin A.', 'These give energy but very little vitamin A.'),
                opt('Thịt bò nạc, đậu phụ', 'Lean beef, tofu', 'Hai món này giàu đạm và sắt. Mắt nhìn kém lúc chập tối gợi ý chất khác.', 'These are rich in protein and iron. Poor sight at dusk suggests another nutrient.')
              ],
              explain: b('Nhìn kém lúc chập tối gợi ý thiếu vitamin A. Bác sĩ khám mới biết chắc nguyên nhân.', 'Poor sight at dusk suggests low vitamin A. Only a doctor can tell the cause.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Ăn một món thật bổ mỗi ngày là đủ chất.” Sai. Không thực phẩm nào chứa đủ mọi vi chất cơ thể cần.',
              '“Eating one nutritious food every day is enough.” Wrong. No single food holds every nutrient the body needs.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4nd-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Vì sao ăn nhiều đồ ngọt, đồ chiên rán và ít vận động dễ gây thừa cân, béo phì?', 'Why do sugary snacks, fried food and low activity cause overweight and obesity?'),
              options: [
                opt('Đồ ngọt làm cơ thể giữ nhiều nước nên nặng', 'Sweets make the body hold extra water weight', 'Thừa cân không phải do giữ nước. Con nghĩ xem phần năng lượng ăn dư sẽ đi đâu.', 'Being overweight is not caused by holding water. Think about what happens to extra energy from food.'),
                opt('Nạp dư năng lượng khiến cơ thể tích mỡ thừa', 'Extra unused energy is stored as body fat', 'Đúng. Nạp nhiều năng lượng từ đường, chất béo nhưng ít vận động nên cơ thể tích mỡ thừa.', 'Right. Taking in extra energy with little activity stores excess fat.', true),
                opt('Đồ chiên khó tiêu nên đọng mãi trong dạ dày', 'Fried food stays undigested in the stomach', 'Đồ chiên vẫn được tiêu hoá bình thường. Con nghĩ xem cơ thể làm gì với năng lượng dư.', 'Fried food is still digested normally. Think about what the body does with unused extra energy.')
              ],
              explain: b('Thừa cân, béo phì xảy ra khi nạp quá nhiều đồ ngọt, chất béo trong khi vận động quá ít.', 'Overweight and obesity result from excess sugary, fatty foods combined with low physical activity.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figDeficiency.svg, alt: figDeficiency.alt, text: b('Thiếu chất gây mệt, quáng gà, còi xương.', 'Missing nutrients: tiredness, night blindness, rickets.') },
          { svg: figExcess.svg, alt: figExcess.alt, text: b('Năng lượng dư thừa tích tụ thành mỡ.', 'Surplus energy is stored as body fat.') },
          { svg: figFoods.svg, alt: figFoods.alt, text: b('Mỗi nhóm thực phẩm giàu vi chất riêng.', 'Each food group supplies distinct nutrients.') },
          { svg: figExcess.svg, alt: figExcess.alt, text: b('Thiếu hay thừa chất đều có hại.', 'Too little or too much both harm.') }
        ],
        links: [
          { lesson: 's3-digestion', note: b('Bài Cơ quan tiêu hoá: cơ thể hấp thụ chất dinh dưỡng từ thức ăn. Ăn thiếu hay thừa chất đều ảnh hưởng trực tiếp tới sức khoẻ.', 'Digestion: the body absorbs nutrients from meals. Too little or too much directly affects health.') },
          { lesson: 's3-eye-care', note: b('Bài Bảo vệ mắt: cận thị do nhìn gần và thiếu sáng. Bài này nhắc thêm về bảo vệ mắt bằng thực phẩm giàu vitamin A.', 'Eye care: nearsightedness comes from close strain. This lesson adds protecting eyes with vitamin A foods.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4nd-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Nam nói: “Bạn nào càng tăng cân nhanh thì càng khoẻ mạnh, chẳng cần lo gì.” Nam nhầm ở đâu?', 'Nam says: “The faster a child gains weight, the healthier they are. No need to worry.” What is wrong with this?'),
            options: [
              opt('Tăng cân quá nhanh cũng có thể gây hại', 'Gaining too fast can also do harm', 'Đúng rồi. Cân nặng nên tăng đều cùng chiều cao.', 'Right. Weight should rise steadily with height.', true),
              opt('Trẻ em đang lớn thì không cần tăng cân', 'Growing children need not gain weight', 'Trẻ đang lớn vẫn cần tăng cân, nhưng tăng vừa phải.', 'Growing children do need to gain weight, at a steady pace.'),
              opt('Chỉ chiều cao mới cho biết bạn khoẻ không', 'Only height shows if a child is healthy', 'Phải xem cả cân nặng, chiều cao và nhiều điều khác.', 'Weight, height and other things all matter.')
            ],
            explain: b('Tăng nhanh chưa chắc là khoẻ. Đo chiều cao, cân nặng đều đặn rồi hỏi bác sĩ là cách theo dõi tốt.', 'Fast gain does not prove good health. Measure height and weight regularly and ask a doctor.')
          },
          {
            id: 's4nd-p2',
            type: 'classify',
            kind: 'explain',
            prompt: b('Xếp mỗi dấu hiệu vào nhóm Gợi ý thiếu chất hay Gợi ý thừa năng lượng.', 'Sort each sign into Suggests deficiency or Suggests excess energy.'),
            buckets: [
              { id: 'lack', label: b('Gợi ý thiếu chất', 'Suggests deficiency') },
              { id: 'over', label: b('Gợi ý thừa năng lượng', 'Suggests excess energy') }
            ],
            items: [
              { text: b('Chiều cao gần như không tăng suốt một năm', 'Height has hardly changed for a year'), bucket: 'lack', feedback: b('Gợi ý thiếu đạm, năng lượng. Cần bác sĩ khám và đo lại.', 'Suggests low protein and energy. A doctor should check and measure again.') },
              { text: b('Leo một tầng cầu thang đã mệt, môi nhợt nhạt', 'Tired after one flight of stairs, pale lips'), bucket: 'lack', feedback: b('Gợi ý thiếu sắt, nên báo bố mẹ đưa đi khám.', 'Suggests low iron. Tell parents and see a doctor.') },
              { text: b('Cân nặng tăng nhanh hơn hẳn chiều cao nhiều tháng liền', 'Weight rises much faster than height for months'), bucket: 'over', feedback: b('Gợi ý ăn vào nhiều hơn mức cơ thể dùng. Đi khám để được hướng dẫn.', 'Suggests taking in more energy than is used. A doctor can advise.') },
              { text: b('Trẻ nhỏ chân cong, chậm biết đi', 'A toddler with bowed legs, late to walk'), bucket: 'lack', feedback: b('Gợi ý thiếu vitamin D và canxi, cần bác sĩ khám.', 'Suggests low vitamin D and calcium. A doctor should check.') }
            ],
            explain: b('Thiếu chất thường làm chậm lớn, mệt, yếu xương. Ăn nhiều hơn mức cần làm cân nặng tăng nhanh. Thấy dấu hiệu thì báo bố mẹ.', 'Too few nutrients often mean slow growth, tiredness or weak bones. Too much energy makes weight rise fast. Tell parents if you see a sign.')
          },
          {
            id: 's4nd-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Em của Lan uống sữa, ăn tôm cá đủ mà vẫn có nguy cơ còi xương. Bác sĩ có thể khuyên nhà làm thêm gì?', 'Lan’s little sibling gets enough milk, shrimp and fish yet still risks rickets. What extra step might the doctor advise?'),
            options: [
              opt('Cho em uống gấp đôi lượng sữa mỗi ngày', 'Give the child twice as much milk every day', 'Em đã uống đủ sữa. Thêm nữa không bù được thứ còn thiếu.', 'The milk is already enough. More does not replace what is missing.'),
              opt('Ra ngoài trời có nắng cùng người lớn', 'Go outdoors in sunlight with an adult', 'Đúng rồi. Nắng giúp cơ thể tạo vitamin D để dùng được canxi. Nhớ tránh nắng gắt buổi trưa.', 'Right. Sunlight helps the body make vitamin D so it can use calcium. Avoid the harsh midday sun.', true),
              opt('Cho em ăn nhiều thịt bò hơn', 'Serve much more beef', 'Thịt bò giàu sắt và đạm, không phải thứ xương em đang thiếu.', 'Beef gives iron and protein, not what the bones are missing.')
            ],
            explain: b('Xương cần cả canxi và vitamin D. Ra ngoài trời có nắng cùng người lớn, tránh nắng gắt, và làm theo lời bác sĩ.', 'Bones need calcium and vitamin D. Go outdoors in sunlight with an adult, avoid harsh sun, and follow the doctor’s advice.')
          },
          {
            id: 's4nd-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Bình hay mệt, buồn ngủ trong lớp. Minh nói: “Thế là chắc chắn Bình thiếu sắt.” Minh nhầm ở đâu?', 'Binh is often tired and sleepy in class. Minh says: “So Binh surely lacks iron.” What is wrong with this?'),
            options: [
              opt('Mệt có nhiều nguyên nhân, như thiếu ngủ', 'Tiredness has many causes, like little sleep', 'Đúng rồi. Dấu hiệu chỉ gợi ý, bác sĩ khám mới biết chắc.', 'Right. A sign only suggests. A doctor finds the cause.', true),
              opt('Mệt là dấu hiệu của thiếu vitamin A, không phải sắt', 'Tiredness points to vitamin A, not to iron', 'Thiếu vitamin A thường ảnh hưởng tới mắt.', 'Low vitamin A usually affects the eyes.'),
              opt('Thiếu sắt chỉ làm da xanh, không làm mệt', 'Low iron only makes skin pale, not tired', 'Thiếu sắt cũng làm mệt. Nhưng mệt chưa chắc vì thiếu sắt.', 'Low iron does cause tiredness, but tiredness may have another cause.')
            ],
            explain: b('Một dấu hiệu có thể do nhiều nguyên nhân. Báo người lớn để đưa bạn đi khám, không tự đoán bệnh.', 'One sign can have many causes. Tell an adult so a doctor can check; do not guess the illness.')
          },
          {
            id: 's4nd-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Tí được bác sĩ cho uống viên sắt. Em của Tí cũng kêu mệt. Nếu Tí chia thuốc cho em thì sao?', 'A doctor gave Ti iron tablets. Ti’s little sibling feels tired too. What if Ti shares the tablets?'),
            options: [
              opt('Tốt, vì hai anh em ăn cùng một mâm', 'Good, they eat the same meals', 'Ăn cùng mâm nhưng em có thể mệt vì lí do khác.', 'They share meals, but the tiredness may have another cause.'),
              opt('Không được, em cần đi khám riêng', 'No, the sibling needs a check-up', 'Đúng rồi. Thuốc của ai chỉ người đó uống, theo lời bác sĩ.', 'Right. Medicine is only for the person the doctor gave it to.', true),
              opt('Được, nếu chỉ chia cho em nửa viên', 'Fine, if it is only half a tablet', 'Nửa viên cũng có thể gây hại cho em bé.', 'Even half a tablet can harm a small child.')
            ],
            explain: b('Viên sắt là thuốc, uống nhầm hay uống nhiều có thể gây hại. Tí nói với bố mẹ để đưa em đi khám.', 'Iron tablets are medicine and can harm if misused. Ti should tell their parents so the sibling sees a doctor.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng kiến thức phòng tránh bệnh dinh dưỡng vào bữa ăn và thói quen hằng ngày.', 'Apply nutrition disease prevention to real meals and daily habits.'),
        questions: [
          {
            id: 's4nd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Hôm nay Tuấn ăn: sáng xôi, trưa cơm thịt kho, chiều trà sữa. Bữa tối nhà nên nấu gì cho cân đối?', 'Today Tuan had sticky rice, then rice with braised pork, then milk tea. What dinner would balance the day?'),
            options: [
              opt('Cơm, canh rau ngót, cá hấp, quả cam', 'Rice, leafy soup, steamed fish, orange', 'Đúng rồi. Bữa này bù rau và quả mà cả ngày chưa có.', 'Right. It adds the greens and fruit missing all day.', true),
              opt('Cơm, thịt kho, trứng rán, bánh ngọt', 'Rice, braised pork, fried egg, sweet cake', 'Thêm đạm và đồ ngọt, vẫn chưa có rau, quả.', 'More protein and sugar, still no greens or fruit.'),
              opt('Cháo trắng và thêm một cốc trà sữa', 'Plain porridge and one more milk tea', 'Bữa này thiếu đạm, rau, và lại thêm đường.', 'This lacks protein and greens, and adds sugar.')
            ],
            explain: b('Nhìn cả ngày xem còn thiếu nhóm nào rồi bù ở bữa sau.', 'Look at the whole day, find the missing group, then add it at the next meal.')
          },
          {
            id: 's4nd-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Nối bài Cơ quan tiêu hoá: Mai ăn đủ món mà vẫn thiếu chất. Bác sĩ nói ruột có giun. Mai nên làm gì?', 'Link to Digestion: Mai eats well but still lacks nutrients. The doctor says there are worms in the gut. What should Mai do?'),
            options: [
              opt('Ăn nhiều hơn hẳn để đủ cho cả giun', 'Eat much more food to feed the worms too', 'Ăn thêm không làm hết giun. Giun vẫn lấy chất của Mai.', 'Eating more does not remove worms. They still take nutrients.'),
              opt('Uống thuốc bác sĩ kê, rửa tay trước ăn', 'Take prescribed medicine, wash hands', 'Đúng rồi. Thuốc bác sĩ kê làm hết giun, rửa tay giúp khỏi nhiễm lại.', 'Right. The prescribed medicine clears worms; clean hands help stop them coming back.', true),
              opt('Tự mua viên vitamin về uống mỗi ngày', 'Buy vitamin pills and take one every day', 'Không tự uống vitamin. Trước hết phải chữa giun theo bác sĩ.', 'Do not take vitamins on your own. First treat the worms as the doctor says.')
            ],
            explain: b('Chất bổ dưỡng thấm vào máu ở ruột non. Giun sống ở đó lấy bớt chất.', 'Nutrients pass into the blood in the small intestine. Worms living there take some of them.')
          },
          {
            id: 's4nd-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Con chọn một thói quen ăn uống nhà mình muốn đổi tuần này. Nhà mình làm thế nào, nhìn vào đâu để biết đã làm được?', 'Pick one eating habit your family wants to change this week. How will you do it, and how will you know it worked?'),
            points: [
              b('Nêu một thói quen cụ thể, ví dụ bữa tối hay thiếu rau.', 'Names one clear habit, such as dinners without greens.'),
              b('Nêu việc làm được ngay và ai làm.', 'Says what to do right away and who does it.'),
              b('Nêu cách kiểm tra đếm được, ví dụ đánh dấu bữa có rau trên lịch.', 'Gives a check you can count, such as marking meals with greens on a calendar.')
            ],
            model: b(
              'Nhà con hay thiếu rau bữa tối. Tuần này con nhặt rau, mẹ nấu canh. Tối nào có rau con đánh dấu lên lịch, cuối tuần đếm được 6 dấu trở lên là đạt.',
              'Our dinners often lack greens. This week I pick over the greens and Mum makes soup. I mark each such dinner; 6 marks or more by the weekend means it worked.'
            ),
            explain: b('Đổi một việc nhỏ, đếm được, thì dễ giữ lâu.', 'One small change you can count is easier to keep.')
          }
        ],
        mission: b(
          'Cùng bố mẹ xem lại thực đơn 2 ngày gần nhất của nhà mình xem đã có đủ rau xanh, quả chín và ít đồ ngọt chưa.',
          'With your parents, review your last 2 days of family meals for leafy greens, fruit and fewer sweets.'
        )
      },
      review: {
        cards: [
          { id: 's4nd-r1', front: b('Thiếu sắt lâu ngày gợi ý bệnh gì và có dấu hiệu nào?', 'What can long-term lack of iron suggest, and what are the signs?'), back: b('Thiếu máu thiếu sắt: hay mệt mỏi, da xanh xao, khó tập trung.', 'Iron deficiency anaemia: frequent tiredness, pale skin, poor focus.') },
          { id: 's4nd-r2', front: b('Dấu hiệu chính gợi ý thiếu vitamin A là gì?', 'What are the main signs suggesting vitamin A deficiency?'), back: b('Khô mắt, nhìn kém hẳn vào lúc chạng vạng tối (quáng gà).', 'Dry eyes and poor vision in dim dusk light (night blindness).') },
          { id: 's4nd-r3', front: b('Thiếu vitamin D và canxi ở trẻ nhỏ gợi ý nguy cơ bệnh gì?', 'What condition is linked to low vitamin D and calcium in children?'), back: b('Còi xương (xương yếu, chậm phát triển chiều cao).', 'Rickets (weakened bones and slower growth).') },
          { id: 's4nd-r4', front: b('Nguyên nhân chính gây thừa cân, béo phì ở tuổi học sinh là gì?', 'What mainly causes overweight and obesity in school-age children?'), back: b('Ăn nhiều đồ ngọt, thức ăn chiên béo kết hợp ít vận động.', 'Too many sugary or fried foods combined with too little physical activity.') },
          { id: 's4nd-r5', front: b('Khi thấy dấu hiệu nghi thiếu hoặc thừa chất, con cần làm gì?', 'What should you do if signs of nutrient deficiency or excess appear?'), back: b('Báo bố mẹ đưa đi khám bác sĩ, không tự ý mua thuốc bổ uống.', 'Tell parents to see a doctor; never take unprescribed supplements.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

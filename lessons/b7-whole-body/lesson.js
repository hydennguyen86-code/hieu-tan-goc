/* [Qoder-dot10] b7-whole-body - A living body works as one whole (Science 7, Chapter X Lesson 42, KNTT).
 * Nguồn trang: SGK in 173-174 = PDF k7/174-175 (Bài 42, Hình 42.1, Hình 42.2, hộp Béo phì, Em đã học).
 * Tình huống chạy thể dục: in 99-100 = PDF k7/100-101 (Bài 21). Máu chở khí tới mọi tế bào: in 120 = PDF k7/121 (Bài 28).
 * Nước, mồ hôi qua da, thận lọc máu tạo nước tiểu: in 132, 135 = PDF k7/133, 136 (Bài 31). Chi tiết ở docs/spec-lop7/b7-whole-body.md.
 * Mọi câu chữ và hình tự viết/tự vẽ; tên cơ quan lấy nguyên văn SGK lớp 7 (không dùng tên lớp 8).
 */
(function (root) {
  'use strict';
  var KL = root.KL, Arrow = KL.svg.arrow;
  var M = KL.widgets['b7-whole-body/organ-team'].model, D = M.draw;

  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#c2410c',
    TEAL = '#0f766e', PURPLE = '#7c3aed', GREEN = '#15803d', AMBER = '#b45309', SKIN = '#fcd9b6', SKINLINE = '#b45309', LINE = '#cbd5e1';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /** KL.svg.t with the English line at size 18 or more and 1.15 x the Vietnamese size below it (never touching). */
  function T(x, y, vi, en, o) {
    var size = o.size, a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '" fill="' + o.fill + '" font-weight="' + o.weight + '"';
    if (!en || en === vi) return KL.svg.t(x, y, vi, en, o);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.15)) + '" font-size="' + Math.max(18, Math.round(size * 0.8)) + '">' + en + '</text></g>';
  }
  function lab(x, y, vi, en, color, size, anchor) {
    return T(x, y, vi, en, { size: size || 24, weight: 700, fill: color || INK, anchor: anchor || 'middle' });
  }
  function at(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>';
  }
  /** a cell: membrane + nucleus + a few dots */
  function cell(x, y, r, pale) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (pale ? '#e0f2fe' : '#bae6fd') + '" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r * 0.34 + '" fill="' + PURPLE + '" opacity="0.8"/>';
    for (var i = 0; i < 3; i++) {
      var a = (i * 120 + 30) * Math.PI / 180;
      s += '<circle cx="' + (x + Math.cos(a) * r * 0.62).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 0.62).toFixed(1) + '" r="3.5" fill="' + TEAL + '"/>';
    }
    return s;
  }
  /** a child standing still, both feet on the ground */
  function standing(x, y, s) {
    return at(x, y, s, '<path d="M-34,40 L34,40" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M0,-44 L0,4" stroke="' + BLUE + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M-2,-32 L-16,-6 M2,-32 L16,-6" stroke="' + SKINLINE + '" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<path d="M-1,4 L-8,34 M1,4 L8,34" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<circle cx="0" cy="-58" r="15" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3"/>');
  }
  /** a simple fish facing right; sick = pale with a dull gill cover */
  function fish(x, y, s, sick) {
    var body = sick ? '#94a3b8' : '#38bdf8', edge = sick ? '#475569' : '#0369a1';
    return at(x, y, s, '<path d="M-30,0 L-54,-16 L-54,16 Z" fill="' + edge + '"/>' +
      '<ellipse cx="0" cy="0" rx="34" ry="20" fill="' + body + '" stroke="' + edge + '" stroke-width="3"/>' +
      '<path d="M-6,-18 q10,-14 20,-2 Z" fill="' + edge + '" opacity="0.7"/>' +
      '<path d="M14,-16 q6,16 0,32" fill="none" stroke="' + (sick ? '#475569' : TEAL) + '" stroke-width="4"/>' +
      '<circle cx="20" cy="-5" r="3.5" fill="' + INK + '"/>' +
      (sick ? '<path d="M15,4 q6,2 4,8" stroke="#ef4444" stroke-width="3" fill="none"/>' : ''));
  }
  /** dirt clumps clogging a gill */
  function dirt(x, y, k) {
    var s = '';
    for (var i = 0; i < k; i++) {
      s += '<circle cx="' + (x + (i % 3) * 11 - 11) + '" cy="' + (y + Math.floor(i / 3) * 10) + '" r="5.5" fill="#78350f" opacity="0.85"/>';
    }
    return s;
  }
  /** water glass: full / low */
  function glass(x, y, s, level) {
    return at(x, y, s, '<path d="M-16,-26 L16,-26 L13,26 L-13,26 Z" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="3"/>' +
      (level > 0 ? '<path d="M-14,' + (26 - 52 * level) + ' L14,' + (26 - 52 * level) + ' L13,26 L-13,26 Z" fill="' + BLUE + '" opacity="0.65"/>' : ''));
  }
  /** a blood vessel band with k red dots and k blue dots */
  function vessel(x, y, w, k) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="17" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>';
    for (var i = 0; i < k; i++) {
      var px = x + 20 + i * ((w - 40) / Math.max(1, k - 1));
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + (y + 11) + '" r="6" fill="' + RED + '"/>' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + (y + 24) + '" r="5" fill="' + BLUE + '"/>';
    }
    return s;
  }

  /* ============================ 1. HOOK ============================ */
  var picHook = pic(
    lab(108, 34, 'Đang chạy', 'Running', GREEN, 24) +
    D.person(108, 184, 1.4, 'run') + D.dropHeap(58, 246, 100, 4) +
    box(196, 44, 96, 68, BLUE) + lab(244, 72, 'Phổi?', 'Lungs?', BLUE, 22) +
    box(298, 44, 96, 68, RED) + lab(346, 72, 'Tim?', 'Heart?', RED, 22) +
    box(196, 150, 96, 68, ORANGE) + lab(244, 178, 'Da?', 'Skin?', ORANGE, 22) +
    box(298, 150, 96, 68, PURPLE) + lab(346, 178, 'Thận?', 'Kidneys?', PURPLE, 22), 268);

  /* ============================ chain A: chạy ============================ */
  var picA1 = pic(
    cell(76, 112, 46) + lab(76, 192, 'Tế bào cơ', 'Muscle cell', INK, 22) +
    lab(198, 46, 'oxygen vào', 'oxygen in', BLUE, 22, 'start') + Arrow(188, 48, 126, 84, BLUE, 5) +
    lab(198, 118, 'dinh dưỡng vào', 'nutrients in', GREEN, 22, 'start') + Arrow(188, 118, 130, 114, GREEN, 5) +
    lab(198, 190, 'CO₂ + nhiệt ra', 'CO₂ + heat out', ORANGE, 22, 'start') + Arrow(124, 140, 186, 184, ORANGE, 5) +
    D.heat(262, 286, 2), 296);

  var picA2 = pic(
    box(8, 20, 134, 62, RED) + lab(75, 46, 'Tế bào cơ', 'Muscle cell', INK, 22) +
    box(178, 20, 214, 62, BLUE) + lab(285, 46, 'Phổi, da, thận', 'lungs, skin, kidneys', BLUE, 22) +
    Arrow(146, 51, 174, 51, MUTED, 5) +
    vessel(60, 100, 280, 5) + Arrow(346, 117, 378, 117, MUTED, 5) +
    lab(200, 168, 'Máu là người đưa thư', 'Blood is the messenger', INK, 24) +
    lab(200, 228, 'Đỏ: O₂ — xanh: CO₂', 'Red: O₂ — blue: CO₂', RED, 22), 268);

  var picA3 = pic(
    at(100, 104, 1.35, D.lungs(1)) + lab(100, 190, 'Nghỉ: chậm', 'Rest: slow', MUTED, 22) +
    at(300, 104, 1.35, D.lungs(3)) + lab(300, 190, 'Chạy: nhanh', 'Running: fast', BLUE, 22) +
    Arrow(166, 104, 234, 104, BLUE, 6), 230);

  var picA4 = pic(
    at(96, 100, 1.4, D.heart(1)) + lab(96, 190, 'Nghỉ: chậm', 'Rest: slow', MUTED, 22) +
    at(296, 100, 1.4, D.heart(3)) + lab(296, 190, 'Chạy: nhanh', 'Run: fast', RED, 22) +
    Arrow(164, 100, 224, 100, RED, 6) +
    D.person(200, 66, 0.55, 'run'), 226);

  var picA5 = pic(
    at(92, 48, 1.3, D.skin(4)) + lab(92, 156, 'Da toát mồ hôi', 'Skin sweats', ORANGE, 22) +
    lab(92, 210, 'mang nhiệt đi', 'takes heat away', MUTED, 22) +
    at(278, 60, 1.3, D.kidney(1)) + lab(286, 156, 'Thận ít nước tiểu', 'Less urine', PURPLE, 22) +
    lab(286, 210, 'để giữ nước', 'to save water', MUTED, 22) +
    Arrow(150, 60, 214, 60, MUTED, 5), 248);

  /* ============================ chain B: tế bào ============================ */
  var picB1 = pic(
    box(120, 8, 160, 66, TEAL) + lab(200, 35, 'Môi trường', 'Environment', TEAL, 24) +
    Arrow(170, 78, 170, 114, BLUE, 5) + T(156, 102, 'O₂', 'O₂', { size: 26, weight: 800, fill: BLUE, anchor: 'end' }) +
    Arrow(230, 114, 230, 78, MUTED, 5) + T(244, 102, 'CO₂', 'CO₂', { size: 26, weight: 800, fill: MUTED, anchor: 'start' }) +
    box(100, 118, 200, 66, INK) + lab(200, 145, 'Cơ thể', 'Body', INK, 24) +
    Arrow(170, 188, 170, 224, BLUE, 5) + Arrow(230, 224, 230, 188, GREEN, 5) +
    box(140, 228, 120, 66, BLUE) + lab(200, 255, 'Tế bào', 'Cell', BLUE, 24) +
    lab(76, 206, 'hai chiều', 'both ways', GREEN, 22), 304);

  var picB2 = pic(
    cell(90, 62, 42) + lab(90, 136, 'Trao đổi chất', 'Metabolism', BLUE, 22) +
    Arrow(140, 56, 206, 56, GREEN, 5) +
    cell(252, 46, 24) + cell(312, 46, 24) + lab(282, 100, 'Lớn lên, phân chia', 'grow and divide', GREEN, 22) +
    Arrow(296, 138, 296, 174, TEAL, 5) +
    D.person(158, 250, 1.0, 'walk') + lab(300, 206, 'Cơ thể lớn lên', 'the body grows', TEAL, 22), 298);

  var picB3 = pic(
    cell(56, 56, 24) + Arrow(86, 56, 112, 56, BLUE, 5) + cell(142, 56, 24) + cell(142, 100, 24) +
    Arrow(172, 78, 198, 78, BLUE, 5) + cell(228, 56, 20) + cell(266, 56, 20) + cell(228, 92, 20) + cell(266, 92, 20) +
    Arrow(290, 74, 314, 96, GREEN, 5) + D.person(344, 160, 1.1, 'run') +
    lab(146, 152, 'Tế bào tăng lên,', 'Cells multiply,', BLUE, 22) +
    lab(146, 206, 'cơ thể lớn lên', 'the body grows', BLUE, 22) +
    lab(172, 260, 'nhờ chất lấy từ môi trường', 'from matter the body takes in', MUTED, 22), 298);

  var picB4 = pic(
    D.person(72, 130, 1.15, 'run') + D.heat(116, 62, 2) + lab(74, 204, 'Cấp cơ thể', 'Body level', GREEN, 22) +
    cell(326, 106, 42) + lab(320, 204, 'Cấp tế bào', 'Cell level', BLUE, 22) +
    Arrow(144, 84, 274, 84, GREEN, 6) + lab(212, 40, 'điều khiển', 'steers', GREEN, 22) +
    Arrow(274, 118, 144, 118, BLUE, 6) + lab(206, 150, 'là cơ sở', 'is the base', BLUE, 22), 242);

  /* ============================ chain C: hỏng một cơ quan ============================ */
  var picC1 = pic(
    fish(170, 82, 1.8, false) +
    lab(328, 34, 'nước vào', 'water in', BLUE, 22) + Arrow(328, 74, 244, 82, BLUE, 5) +
    T(130, 162, 'O₂', '', { size: 26, weight: 800, fill: TEAL, anchor: 'middle' }) +
    Arrow(152, 146, 192, 112, TEAL, 5) +
    lab(200, 204, 'Mang sạch: cá thở bình thường', 'Clean gills: the fish breathes fine', TEAL, 22), 242);

  var picC2 = pic(
    fish(110, 70, 1.55, true) + dirt(122, 70, 5) + lab(95, 142, 'Mang bám bùn', 'Gills clogged', AMBER, 22) +
    Arrow(170, 76, 212, 76, MUTED, 5) +
    cell(262, 48, 22, true) + cell(308, 48, 22, true) + cell(262, 94, 22, true) + cell(308, 94, 22, true) +
    lab(285, 142, 'Tế bào thiếu khí', 'Cells lack oxygen', RED, 22) +
    lab(200, 200, 'Cá chết dù phần khác còn nguyên', 'The fish dies, other parts are fine', RED, 22), 238);

  var picC3 = pic(
    D.person(70, 96, 1.15, 'run') + D.dropHeap(26, 152, 88, 8) +
    lab(70, 212, 'Mất mồ hôi', 'Sweat leaves', ORANGE, 22) +
    Arrow(130, 64, 172, 64, BLUE, 5) +
    glass(202, 48, 1.0, 0.2) + lab(232, 48, 'Máu ít nước', 'Low blood water', BLUE, 22, 'start') +
    Arrow(202, 82, 202, 106, RED, 5) +
    at(202, 156, 1.0, D.heart(3)) + lab(256, 154, 'Tim mệt hơn', 'Tired heart', RED, 22, 'start'), 250);

  var picC4 = pic(
    box(10, 14, 186, 62, AMBER) + lab(103, 40, 'Vào: quá nhiều', 'In: too much', AMBER, 22) +
    box(206, 14, 184, 62, GREEN) + lab(298, 40, 'Ra: quá ít', 'Out: too little', GREEN, 22) +
    cell(120, 138, 24, true) + cell(170, 138, 24, true) +
    Arrow(103, 80, 114, 108, AMBER, 5) + Arrow(280, 80, 198, 122, MUTED, 5) +
    D.person(330, 172, 1.0, 'walk') +
    lab(200, 240, 'Trao đổi chất bị rối loạn', 'Metabolism goes wrong', RED, 22) +
    lab(200, 298, '→ béo phì', '→ obesity', INK, 24), 338);

  /* ============================ question pictures (no conclusion written on them) ============================ */
  var picSweatQ = pic(
    at(110, 84, 1.3, D.skin(4)) + lab(110, 186, 'Da', 'Skin', ORANGE, 24) +
    at(280, 82, 1.3, D.kidney(1)) + lab(290, 186, 'Thận', 'Kidneys', PURPLE, 24), 230);

  var picFishQ = pic(
    fish(110, 74, 1.55, false) + dirt(122, 74, 5) + lab(95, 148, 'Mang bám bùn', 'Gills clogged', AMBER, 22) +
    Arrow(170, 80, 212, 80, MUTED, 5) +
    cell(250, 56, 22) + cell(296, 56, 22) + cell(250, 102, 22) + cell(296, 102, 22) +
    T(348, 96, '?', '?', { size: 44, weight: 800, fill: MUTED }) +
    lab(273, 160, 'Tế bào', 'Cells', INK, 22), 200);

  /* p-fish: clean gills, weak heart. The words name the cause only, never what happens to the cells. */
  var picHeartQ = pic(
    fish(110, 70, 1.55, false) + at(112, 74, 0.62, D.heart(1)) + '<path d="M112,94 L112,118" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 4"/>' +
    lab(104, 142, 'Tim yếu', 'Weak heart', RED, 22) +
    Arrow(170, 76, 212, 76, MUTED, 5) +
    cell(250, 48, 22) + cell(296, 48, 22) + cell(250, 94, 22) + cell(296, 94, 22) +
    T(350, 88, '?', '?', { size: 44, weight: 800, fill: MUTED }) +
    lab(286, 142, 'Tế bào ở đuôi', 'Tail cells', INK, 22), 184);

  /* p-chain: who takes part after you stop running. No arrows and no numbers, so the order is not given. */
  var picStopQ = pic(
    standing(96, 116, 1.4) + lab(96, 206, 'Vừa ngừng chạy', 'Run just ended', GREEN, 22) +
    box(204, 20, 88, 66, RED) + lab(248, 47, 'Tim', 'Heart', RED, 22) +
    box(302, 20, 88, 66, ORANGE) + lab(346, 47, 'Cơ', 'Muscle', ORANGE, 22) +
    box(204, 100, 88, 66, BLUE) + lab(248, 127, 'Phổi', 'Lungs', BLUE, 22) +
    box(302, 100, 88, 66, PURPLE) + lab(346, 127, 'Máu', 'Blood', PURPLE, 22) +
    T(297, 226, '?', '?', { size: 48, weight: 800, fill: MUTED }), 246);

  /* ============================ Hình 42.2: the life activities act on each other ============================ */
  var picActs = pic(
    box(50, 14, 300, 62, GREEN) + lab(200, 40, 'Sinh trưởng, phát triển', 'Growth and development', GREEN, 22) +
    box(40, 110, 320, 116, TEAL, '#f0fdfa') + lab(200, 137, 'Trao đổi chất và', 'Metabolism and', TEAL, 22) +
    lab(200, 190, 'chuyển hoá năng lượng', 'energy transformation', TEAL, 22) +
    box(20, 276, 150, 62, PURPLE) + lab(95, 302, 'Sinh sản', 'Reproduction', PURPLE, 22) +
    box(230, 276, 150, 62, BLUE) + lab(305, 302, 'Cảm ứng', 'Response', BLUE, 22) +
    /* teal = gives matter and energy (out of the middle box); orange = acts back (into the middle box) */
    Arrow(170, 106, 170, 80, TEAL, 5) + Arrow(230, 80, 230, 106, ORANGE, 5) +
    Arrow(112, 230, 86, 270, TEAL, 5) + Arrow(118, 270, 144, 230, ORANGE, 5) +
    Arrow(288, 230, 314, 270, TEAL, 5) + Arrow(282, 270, 256, 230, ORANGE, 5) +
    Arrow(24, 368, 64, 368, TEAL, 5) + lab(76, 374, 'cho vật chất, năng lượng', 'gives matter, energy', TEAL, 22, 'start') +
    Arrow(24, 422, 64, 422, ORANGE, 5) + lab(76, 428, 'tác động trở lại', 'acts back on it', ORANGE, 22, 'start'), 464);

  /* ============================ key points reuse ============================ */
  var picKLevel = pic(
    lab(200, 32, 'Tế bào', 'Cell', BLUE, 24) + cell(200, 96, 26) + Arrow(200, 128, 200, 150, MUTED, 5) +
    box(110, 154, 180, 62, TEAL) + lab(200, 180, 'Mô → cơ quan', 'Tissue → organ', TEAL, 22) +
    Arrow(200, 220, 200, 242, MUTED, 5) +
    box(74, 246, 252, 62, GREEN) + lab(200, 272, 'Hệ cơ quan → cơ thể', 'Organ system → body', GREEN, 22), 320);

  /* Added 11/12/2026 (Tự soạn theo p-cell-out của bài; words and pictures our own) */
  var picCellFed = (function () {
    var s = lab(200, 32, 'Dung dịch ấm (minh hoạ)', 'Warm solution (illustrative)', INK, 22) +
      '<ellipse cx="200" cy="122" rx="156" ry="54" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/>' +
      '<ellipse cx="200" cy="124" rx="142" ry="44" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>';
    [[96, 110], [118, 140], [150, 98], [280, 104], [300, 142], [326, 118]].forEach(function (p, i) {
      s += i % 2 ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + ORANGE + '" opacity="0.8"/>'
        : '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    });
    s += cell(200, 122, 30) + '<text x="256" y="136" text-anchor="middle" font-size="36" font-weight="800" fill="' + ORANGE + '">?</text>' +
      lab(106, 206, 'Dinh dưỡng + O₂', 'Nutrients + O₂', TEAL, 22) + lab(300, 206, 'Tế bào gan: ?', 'Liver cell: ?', ORANGE, 22);
    return pic(s, 246);
  })();

  /* ============================ summary map ============================ */
  function mapPic() {
    var s = '';
    s += box(120, 8, 160, 66, TEAL) + lab(200, 35, 'Môi trường', 'Environment', TEAL, 24);
    s += Arrow(170, 78, 170, 106, BLUE) + Arrow(230, 106, 230, 78, MUTED);
    s += T(156, 98, 'O₂', '', { size: 24, weight: 800, fill: BLUE, anchor: 'end' }) +
      T(244, 98, 'CO₂', '', { size: 24, weight: 800, fill: MUTED, anchor: 'start' });
    s += box(12, 110, 376, 128, INK) + lab(200, 135, 'Cơ thể — một thể thống nhất', 'One body, working as a whole', INK, 22);
    var chips = [['Phổi', 'Lungs', BLUE], ['Tim', 'Heart', RED], ['Da', 'Skin', ORANGE], ['Thận', 'Kidneys', PURPLE]];
    chips.forEach(function (c, i) {
      var x = 20 + i * 91;
      s += '<rect x="' + x + '" y="170" width="87" height="60" rx="10" fill="#fff" stroke="' + c[2] + '" stroke-width="2.5"/>';
      s += T(x + 43.5, 195, c[0], c[1], { size: 22, weight: 700, fill: c[2], anchor: 'middle' });
    });
    /* same colours as picB4: green = the body level steers the cells (down), blue = the cells are the base (up) */
    s += Arrow(170, 242, 170, 270, GREEN, 5) + Arrow(230, 270, 230, 242, BLUE, 5);
    s += T(126, 264, 'điều khiển', 'steers', { size: 22, weight: 700, fill: GREEN, anchor: 'end' });
    s += T(274, 264, 'cơ sở', 'the base', { size: 22, weight: 700, fill: BLUE, anchor: 'start' });
    s += box(140, 274, 120, 66, BLUE) + lab(200, 301, 'Tế bào', 'Cell', BLUE, 24);
    s += Arrow(200, 344, 200, 368, TEAL, 5);
    var acts = [['Trao đổi chất', 'Metabolism'], ['Sinh trưởng', 'Growth'], ['Cảm ứng', 'Response'], ['Sinh sản', 'Reproduction']];
    acts.forEach(function (a, i) {
      var x = 12 + (i % 2) * 194, y = 372 + Math.floor(i / 2) * 68;
      s += '<rect x="' + x + '" y="' + y + '" width="182" height="60" rx="12" fill="#fff" stroke="' + TEAL + '" stroke-width="2.5"/>';
      s += T(x + 91, y + 25, a[0], a[1], { size: 22, weight: 700, fill: TEAL, anchor: 'middle' });
    });
    return pic(s, 510);
  }
  var mapSummary = mapPic();

  /* ============================ apply pictures ============================ */
  var picWater = pic(
    glass(74, 96, 1.35, 1) + lab(90, 196, 'Trước khi tập', 'Before practice', BLUE, 22) +
    D.person(200, 92, 1.1, 'run') + D.dropHeap(170, 146, 60, 5) +
    glass(326, 96, 1.35, 0.3) + lab(312, 196, 'Sau khi tập', 'After practice', BLUE, 22) +
    lab(200, 254, 'Cùng một cốc nước', 'The same glass', TEAL, 22), 292);

  /* =============================================================== lesson */
  KL.registerLesson({
    id: 'b7-whole-body',
    version: 6,
    owner: 'Qoder-dot10',
    minutes: 32,
    summary: q('Con chạy, chỉ đôi chân làm việc. Vậy vì sao tim đập nhanh, phổi thở gấp, da đổ mồ hôi và con buồn tiểu ít hẳn đi?',
      'You run, and only your legs do the work. So why does your heart race, your lungs gasp, your skin sweat, and you hardly need to pee?'),

    terms: [
      { vi: 'tế bào', en: 'cell', note: q('đơn vị nhỏ nhất có đủ các dấu hiệu của sự sống', 'the smallest unit that is alive') },
      { vi: 'mô', en: 'tissue', note: q('nhóm tế bào giống nhau cùng làm một việc', 'a group of similar cells doing one job') },
      { vi: 'cơ quan', en: 'organ', note: q('nhiều mô phối hợp làm một nhiệm vụ, ví dụ tim, phổi', 'several tissues working as one part, like the heart or lungs') },
      { vi: 'hệ cơ quan', en: 'organ system' },
      { vi: 'trao đổi chất', en: 'metabolism', note: q('lấy chất từ môi trường, biến đổi chúng cho cơ thể và thải chất không cần ra môi trường', 'taking matter from the environment, changing it for the body, and giving what is not needed back out') },
      { vi: 'chuyển hoá năng lượng', en: 'energy transformation' },
      { vi: 'sinh trưởng và phát triển', en: 'growth and development' },
      { vi: 'cảm ứng', en: 'response to stimuli', note: q('phản ứng của cơ thể với kích thích từ môi trường', 'how a body reacts to a stimulus') },
      { vi: 'sinh sản', en: 'reproduction' },
      { vi: 'phối hợp', en: 'coordination', note: q('các bộ phận cùng làm việc ăn khớp với nhau', 'parts working together in step') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tế bào, cơ thể, môi trường liên quan nhau thế nào', en: 'How cells, the body and the environment are linked' },
        url: 'https://www.youtube.com/watch?v=7JSmlLsQbNE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Các hoạt động sống phối hợp như một thể thống nhất', en: 'Life processes working together as one' },
        url: 'https://www.youtube.com/watch?v=f8X_LHRJZuA' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Tóm tắt: cơ thể là một thể thống nhất', en: 'Summary: the body as one whole' },
        url: 'https://www.youtube.com/watch?v=pLIMe-Oxg-g' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Các hệ cơ quan phối hợp (tiếng Anh)', 'Organ systems working together'), url: search('how human organ systems work together for students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vì sao tim đập nhanh khi chạy?', 'Why does the heart race when you run?'), url: search('why does heart rate increase during exercise for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Giờ ra chơi, con chạy tiếp sức một vòng sân. Chỉ có đôi chân chạy, vậy mà con thở hổn hển, tim đập thình thịch, mồ hôi ướt áo và cả buổi hôm đó con đi tiểu rất ít.',
          'At break you run a lap in a relay race. Only your legs are running, yet you are out of breath, your heart pounds, your shirt is wet with sweat, and that whole day you hardly need to pee.'),
        figure: { svg: picHook, alt: q('Bạn nhỏ đang chạy, dưới chân có bốn giọt mồ hôi. Bên phải là bốn ô có dấu hỏi: Phổi, Tim, Da, Thận.', 'A child running, with four sweat drops below the feet. On the right, four boxes with question marks: lungs, heart, skin, kidneys.') },
        prompt: q('Vì sao chỉ chân chạy mà cả bốn bộ phận kia đều thay đổi?', 'Why do those four parts change when only the legs are working?'),
        options: [
          { text: q('Vì các bộ phận cùng phục vụ tế bào cơ đang làm việc', 'Because they all serve the working muscle cells') },
          { text: q('Vì con vui nên tim và phổi đập nhanh theo', 'Because you are happy, so heart and lungs speed up') },
          { text: q('Vì mồ hôi và nước tiểu là phần thừa phải đẩy ra', 'Because sweat and urine are leftovers being pushed out') }
        ],
        answer: 0,
        reveal: q('Vì cơ thể là **một thể thống nhất**. Tế bào cơ cần thêm oxygen và thải thêm khí carbon dioxide cùng nhiệt, nên phổi, tim, da, thận phải làm việc theo. Bài này con sẽ thấy rõ chuỗi ai báo cho ai.',
          'Because the body is **one whole**. Muscle cells need more oxygen and give off more carbon dioxide and heat, so the lungs, heart, skin and kidneys must join in. This lesson shows who tells whom.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy có hai trò. Trò **Cơ thể khi vận động**: chọn Ngồi nghỉ, Đi bộ hoặc Chạy rồi xem bốn ô thay đổi, bấm vào từng ô để nghe ô đó làm gì. Trò **Ai báo cho ai**: xếp năm thẻ theo thứ tự nguyên nhân → kết quả.',
          'Two games. In **Body in action**, pick Sitting still, Walking or Running and watch the four tiles change; tap a tile to hear what it does. In **Who tells whom**, put the five cards in cause → effect order.'),
        widget: 'b7-whole-body/organ-team',
        tasks: [
          { id: 'watch-levels', auto: true, text: q('So sánh lúc Ngồi nghỉ với lúc Chạy. Có bao nhiêu ô đổi số?', 'Compare Sitting still with Running. How many tiles change their number?') },
          { id: 'kidney-why', auto: true, text: q('Bấm ô **Thận** khi đang chọn Chạy. Thận đổi khác ba ô kia thế nào?', 'Tap the **Kidneys** tile while Running is chosen. How is it different from the other three?') },
          { id: 'chain', auto: true, text: q('Ở trò **Ai báo cho ai**, xếp đúng cả năm mắt xích để sơ đồ nối kín.', 'In **Who tells whom**, place all five links so the chain closes.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Trong máy, bốn ô cùng đổi một lúc. Ta lần lại từng mắt xích xem chuyện gì xảy ra trong người con khi chạy.',
            'In the game, all four tiles changed at once. Let us follow each link of what happens inside you while running.') },

          { type: 'chain', title: q('Chuỗi phối hợp khi con chạy', 'The chain of teamwork while you run'), items: [
            { svg: picA1, alt: q('Tế bào cơ màu xanh. Mũi tên xanh chỉ oxygen và mũi tên xanh lá chỉ chất dinh dưỡng đi vào. Mũi tên cam chỉ carbon dioxide và nhiệt đi ra, kèm hai làn nhiệt.', 'A blue muscle cell. A blue arrow of oxygen and a green arrow of nutrients go in. An orange arrow of carbon dioxide and heat goes out, with two heat waves.'),
              text: q('Cơ chân co duỗi liên tục. Tế bào cơ cần nhiều **oxygen** và chất dinh dưỡng hơn, thải nhiều **carbon dioxide** và nhiệt.',
                'Your leg muscles keep contracting. Muscle cells need more **oxygen** and nutrients and give off more **carbon dioxide** and heat.') },
            { svg: picA2, alt: q('Dải mạch máu đỏ với các chấm đỏ và xanh chạy giữa ô Tế bào cơ và ô Phổi, da, thận, có mũi tên chỉ hướng.', 'A red blood-vessel band with red and blue dots running between the muscle-cell box and the lungs, skin and kidneys box, with arrows showing direction.'),
              text: q('**Máu** là người đưa thư: chở oxygen, chất dinh dưỡng tới cơ; chở carbon dioxide về phổi, chất thải về da, thận.',
                'Blood is the messenger: it carries oxygen and nutrients to muscle cells, carbon dioxide back to the lungs, and waste to the skin and kidneys.') },
            { svg: picA3, alt: q('Hai cặp phổi. Bên trái một luồng khí vào và một ra, ghi Nghỉ: chậm. Bên phải ba luồng, ghi Chạy: nhanh. Mũi tên từ trái sang phải.', 'Two pairs of lungs. Left: one air stream in and one out, labelled Rest: slow. Right: three streams, labelled Running: fast. An arrow goes from left to right.'),
              text: q('Phổi thở **nhanh và sâu hơn** để lấy thêm oxygen, thải thêm carbon dioxide. Con thấy thở gấp.',
                'The lungs breathe **faster and deeper** to take in oxygen and let out carbon dioxide. You feel yourself gasping.') },
            { svg: picA4, alt: q('Hai quả tim. Bên trái một vòng đập, ghi chậm. Bên phải ba vòng, ghi nhanh. Ở giữa là bạn nhỏ đang chạy.', 'Two hearts. Left: one beat ring, labelled slow. Right: three rings, labelled fast. Between them, a child running.'),
              text: q('Tim đập **nhanh hơn** để máu tới cơ kịp. Đặt tay lên ngực sau khi chạy, con nghe rõ.',
                'The heart beats **faster** so blood reaches the muscles in time. Put a hand on your chest after running and you hear it.') },
            { svg: picA5, alt: q('Bên trái là mảnh da có bốn giọt mồ hôi rơi. Bên phải là quả thận với một cốc nước tiểu. Mũi tên nối hai bên.', 'Left: a patch of skin with four sweat drops falling. Right: a kidney with one urine cup. An arrow joins the two sides.'),
              text: q('Da **toát mồ hôi** để hạ nhiệt; thận **ít tạo nước tiểu hơn** vì cơ thể đang giữ nước.',
                'The skin **sweats** to lose heat; the kidneys make **less urine** because the body is saving water.') }
          ] },

          { type: 'callout', kind: 'model', text: q('Bốn con số trong máy là **số minh hoạ** để so sánh lúc nghỉ với lúc chạy; SGK lớp 7 không cho số nhịp. Riêng thận giảm tạo nước tiểu là suy ra từ việc mất nước qua mồ hôi, mỗi người mỗi khác.',
            'The four numbers in the game are **illustrative**, to compare rest with running; the grade 7 book gives no rates. The kidney part is inferred from losing water as sweat, and it differs from person to person.') },
          { type: 'callout', kind: 'myth', text: q('**“Tim đập nhanh vì con vui, chẳng liên quan cơ bắp.”** Nếu chỉ vì vui thì ngồi xem đá bóng tim đã đập như chạy. Chính tế bào cơ cần thêm oxygen làm tim đập nhanh.',
            '**“My heart races because I am happy, not because of my muscles.”** If that were true, watching a match seated would race it as much as running. It is the muscle cells needing oxygen that speeds the heart.') },
          { type: 'callout', kind: 'myth', text: q('**“Cơ quan chỉ đổi nhịp khi có kích thích từ bên ngoài.”** Sai. Kích thích còn đến từ bên trong cơ thể: khi chạy, máu nhiều carbon dioxide là kích thích làm thở nhanh, tim đập nhanh. Cây không có não vẫn hướng sáng.',
            '**“Organs change pace only when something outside acts on them.”** Wrong. Stimuli also come from inside the body: while running, blood rich in carbon dioxide is a stimulus that speeds breathing and heartbeat. A plant has no brain yet still bends to light.') },

          { type: 'check', question: { id: 'c-messenger', type: 'mcq', kind: 'connect',
            prompt: q('Khi con chạy, bộ phận nào chở oxygen tới tế bào cơ và chở carbon dioxide về phổi?', 'When you run, which part carries oxygen to muscle cells and carbon dioxide back to the lungs?'),
            options: [
              { text: q('Máu', 'Blood'), correct: true,
                feedback: q('Đúng. Máu chảy từ phổi tới cơ rồi ngược lại, nên nó nối được các cơ quan với nhau.', 'Right. Blood flows from the lungs to the muscles and back, so it joins the organs together.') },
              { text: q('Não', 'The brain'),
                feedback: q('Não điều khiển cơ co nhưng không trực tiếp vận chuyển khí đi khắp cơ thể.', 'The brain controls muscle contraction, but it does not transport gases around the body.') },
              { text: q('Xương chân', 'The leg bones'),
                feedback: q('Xương chỉ đỡ cơ thể. Muốn biết chất đi đâu, con nhìn mạch máu đang chạy cạnh xương.', 'Bones only hold the body up. To see where matter goes, look at the blood vessels running beside them.') }
            ],
            explain: q('Các cơ quan phối hợp được là nhờ có đường **vận chuyển** nối chúng: máu.', 'Organs can cooperate because a **transport** route joins them: the blood.') } },

          { type: 'text', text: q('Bốn cơ quan ấy cùng phục vụ một thứ rất nhỏ: tế bào. Tế bào gộp thành **mô**, mô gộp thành **cơ quan**, cơ quan gộp thành **hệ cơ quan** rồi thành cơ thể.',
            'Those four organs all serve something very small: the cell. Cells build **tissues**, tissues build **organs**, organs build **organ systems**, and the whole body.') },

          { type: 'chain', title: q('Tế bào là viên gạch sống', 'Cells are living bricks'), items: [
            { svg: picB1, alt: q('Ba ô xếp dọc: Môi trường, Cơ thể, Tế bào. Giữa Môi trường và Cơ thể, mũi tên xanh ghi O₂ đi xuống, mũi tên xám ghi CO₂ đi lên. Giữa Cơ thể và Tế bào cũng có hai mũi tên ngược chiều, bên cạnh ghi hai chiều.', 'Three boxes stacked: Environment, Body, Cell. Between Environment and Body a blue arrow marked O₂ points down and a grey arrow marked CO₂ points up. Between Body and Cell two more arrows run opposite ways, labelled both ways.'),
              text: q('Cơ thể lấy **chất dinh dưỡng, nước, chất khoáng và oxygen** từ môi trường. Đó là nguyên liệu cho tế bào.',
                'The body takes **nutrients, water, minerals and oxygen** from the environment. That is the raw material for cells.') },
            { svg: picB2, alt: q('Tế bào bên trái nối mũi tên xanh lá sang hai tế bào bên phải, rồi mũi tên xuống bạn nhỏ đang lớn lên.', 'A cell on the left with a green arrow to two cells on the right, then an arrow down to a growing child.'),
              text: q('Nhờ nguyên liệu ấy, tế bào thực hiện **trao đổi chất** để lớn lên và phân chia.',
                'With that material, cells carry out **metabolism** to grow and divide.') },
            { svg: picB3, alt: q('Hàng trên: một tế bào, mũi tên sang hai tế bào, mũi tên sang bốn tế bào. Hàng dưới là bạn nhỏ đang chạy. Tế bào tăng lên thì cơ thể lớn lên.', 'Top row: one cell, an arrow to two cells, an arrow to four cells. Bottom: a child running. More cells, so the body grows.'),
              text: q('Tế bào lớn lên và phân chia làm **cơ thể lớn lên**, sinh sản và phản ứng với kích thích.',
                'Cells grow and divide, so the **body grows up**, reproduces and reacts to stimuli.') },
            { svg: picB4, alt: q('Bên trái là bạn nhỏ đang chạy, ghi cấp cơ thể. Bên phải là tế bào, ghi cấp tế bào. Mũi tên xanh lá chỉ sang phải, mũi tên xanh dương chỉ sang trái.', 'Left: a running child, labelled body level. Right: a cell, labelled cell level. A green arrow points right and a blue arrow points left.'),
              text: q('Hai bên quan hệ **qua lại**: hoạt động ở cấp tế bào là **cơ sở** của hoạt động ở cấp cơ thể.',
                'The two levels act **on each other**: cell-level activity is the **base** of body-level activity.') },
            { svg: picB4, alt: q('Cùng sơ đồ cấp cơ thể và cấp tế bào với hai mũi tên ngược chiều.', 'The same body-level and cell-level diagram with two arrows in opposite directions.'),
              text: q('Ngược lại, cấp cơ thể **điều khiển** cấp tế bào. Nhờ đó cơ thể tồn tại như một thể thống nhất.',
                'In turn, the body level **steers** the cell level. That is how the body lives as one whole.') }
          ] },

          { type: 'figure', svg: picActs,
            alt: q('Ô giữa: Trao đổi chất và chuyển hoá năng lượng. Ba ô quanh nó: Sinh trưởng, phát triển ở trên, Sinh sản ở dưới trái, Cảm ứng ở dưới phải. Giữa ô giữa và mỗi ô có hai mũi tên ngược chiều: mũi tên xanh đi ra ghi cho vật chất, năng lượng; mũi tên cam đi vào ghi tác động trở lại.',
              'Middle box: Metabolism and energy transformation. Around it: Growth and development above, Reproduction lower left, Response lower right. Between the middle box and each one run two opposite arrows: a teal one going out, marked gives matter and energy, and an orange one coming back, marked acts back on it.'),
            caption: q('Trao đổi chất và chuyển hoá năng lượng cho vật chất, năng lượng để sinh trưởng, phát triển, sinh sản, cảm ứng; ngược lại, các hoạt động ấy tác động trở lại trao đổi chất.',
              'Metabolism and energy transformation give matter and energy for growth, development, reproduction and response; in turn, those activities act back on metabolism.') },

          { type: 'chain', title: q('Một cơ quan hỏng, cả cơ thể lao đao', 'One organ fails, the whole body suffers'), items: [
            { svg: picC1, alt: q('Con cá xanh hướng phải, mũi tên xanh chỉ dòng nước vào miệng và đi qua mang.', 'A blue fish facing right, with a blue arrow of water flowing into the mouth and past the gills.'),
              text: q('Cá thở bằng **mang**, nên mang là cửa ngõ oxygen của cả cơ thể.', 'Fish breathe with **gills**, so gills are the door of oxygen for the whole body.') },
            { svg: picC2, alt: q('Con cá xám vì mang bám bùn nâu, mũi tên sang bốn tế bào nhạt màu, ghi mọi tế bào thiếu oxygen.', 'A grey fish with brown mud on its gills, an arrow to four pale cells, labelled: every cell lacks oxygen.'),
              text: q('Mang bám bùn thì máu không lấy đủ oxygen, **mọi tế bào** đều thiếu. Cá chết dù bộ phận khác còn nguyên.',
                'Clogged gills mean the blood cannot gather enough oxygen, so **every cell** goes short. The fish dies though the other parts are fine.') },
            { svg: picC3, alt: q('Bạn nhỏ chạy với tám giọt mồ hôi, mũi tên sang cốc nước gần cạn, bên phải là quả tim ba vòng đập.', 'A running child with eight sweat drops, an arrow to a nearly empty glass of water, and on the right a heart with three beat rings.'),
              text: q('Mất nhiều mồ hôi mà không uống bù thì nước trong máu giảm, tim phải làm việc nhiều hơn.',
                'Lose much sweat without drinking and the water in blood runs low, so the heart works harder.') },
            { svg: picC4, alt: q('Hai ô ở trên: Vào: quá nhiều và Ra: quá ít. Từ mỗi ô một mũi tên chỉ xuống hai tế bào nhạt màu ở giữa. Bên phải là một bạn nhỏ đang đi bộ. Dưới cùng ghi: trao đổi chất bị rối loạn, dẫn tới béo phì.', 'Two boxes at the top: In: too much and Out: too little. From each box an arrow points down to two pale cells in the middle. On the right a child is walking. At the bottom: metabolism goes wrong, leading to obesity.'),
              text: q('Ăn quá nhiều năng lượng, ít vận động làm **rối loạn trao đổi chất** của tế bào và cơ thể, gây béo phì.',
                'Taking in too much energy and moving little upsets **metabolism** in cells and body, causing obesity.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Mồ hôi chỉ là nước thừa, đổ bao nhiêu cũng không sao.”** Sai. Nước ấy lấy từ cơ thể. Mất nhiều mà không uống bù thì con thiếu nước.',
            '**“Sweat is just spare water, so losing lots is fine.”** Wrong. That water comes from your body. Lose a lot without drinking and you run short of water.') },
          { type: 'callout', kind: 'myth', text: q('**“Cơ thể là các bộ phận cộng lại, hỏng một cái không sao.”** Hỏng mang thì cá chết vì mọi tế bào thiếu oxygen. Con thử đoán: tách tế bào khỏi cơ thể thì sao?',
            '**“A body is just parts added up; losing one is fine.”** Damage a fish\'s gills and it dies because every cell lacks oxygen. Now guess: what if a cell is taken out of the body?') },
          { type: 'callout', kind: 'tip', text: q('Trước và sau khi tập, con uống từng ngụm nước. Nếu chóng mặt, da nóng ran: nghỉ ngay chỗ mát, báo người lớn. Ai lơ mơ hay ngất: gọi 115, làm mát, không cho uống nước.',
            'Drink a few sips of water before and after practice. If you feel dizzy or your skin is burning hot, rest in the shade at once and tell an adult. If someone is confused or faints: call 115, cool them down, give no drink.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapSummary,
          alt: q('Sơ đồ bốn tầng. Trên cùng Môi trường, hai mũi tên xuống Cơ thể mang O2 và ngược lại mang CO2. Tầng Cơ thể có bốn ô Phổi, Tim, Da, Thận. Dưới là Tế bào với hai mũi tên điều khiển và cơ sở. Dưới cùng bốn ô hoạt động sống: trao đổi chất, sinh trưởng, cảm ứng, sinh sản.',
            'A four-tier map. Top: Environment, with arrows down to the Body carrying oxygen and back carrying carbon dioxide. The Body tier holds four tiles: lungs, heart, skin, kidneys. Below: the Cell, with a steer arrow and a base arrow. Bottom: four life activities: metabolism, growth, response, reproduction.'),
          caption: q('Môi trường nuôi cơ thể, cơ thể nuôi tế bào, tế bào làm nên mọi hoạt động sống.',
            'The environment feeds the body, the body feeds the cells, and the cells make every life activity.') },
        keyPoints: [
          { svg: picKLevel, alt: q('Ba tầng: tế bào, mô rồi cơ quan, hệ cơ quan rồi cơ thể, nối nhau bằng mũi tên.', 'Three tiers: a cell, tissue then organ, organ system then body, joined by arrows.'),
            text: q('Tế bào cấu tạo nên mô, cơ quan, hệ cơ quan.', 'Cells build tissues, organs and organ systems.') },
          { svg: picA2, alt: q('Mạch máu chở các chấm đỏ và xanh nối tế bào cơ với phổi, da, thận.', 'A blood vessel carrying red and blue dots joins the muscle cell to the lungs, skin and kidneys.'),
            text: q('Mọi hoạt động của cơ thể là kết quả phối hợp các cơ quan.', 'Every body activity comes from organs cooperating.') },
          { svg: picB1, alt: q('Cơ thể lấy chất từ môi trường đưa tới tế bào, rồi trả chất thải về môi trường.', 'The body takes matter from the environment to its cells and returns waste.'),
            text: q('Cơ thể lấy chất từ môi trường để tế bào trao đổi chất.', 'The body takes matter from the environment for cell metabolism.') },
          { svg: picB4, alt: q('Cấp cơ thể và cấp tế bào nối nhau bằng hai mũi tên ngược chiều.', 'Body level and cell level joined by two arrows in opposite directions.'),
            text: q('Cấp tế bào là cơ sở, cấp cơ thể điều khiển lại.', 'Cells are the base; the body level steers them.') },
          { svg: picC2, alt: q('Cá có mang bám bùn và bốn tế bào nhạt màu vì thiếu oxygen.', 'A fish with muddy gills and four pale cells starved of oxygen.'),
            text: q('Hỏng một cơ quan là cả cơ thể bị ảnh hưởng.', 'One damaged organ affects the whole body.') },
          { svg: picWater, alt: q('Cốc nước đầy trước buổi tập, cốc còn ít nước sau buổi tập, giữa là bạn nhỏ đang chạy.', 'A full glass before practice, a low one after, with a running child between them.'),
            text: q('Ăn điều độ, uống đủ nước, tập đều để cơ quan phối hợp tốt.', 'Eat well, drink enough, exercise regularly so organs work as a team.') }
        ],
        links: [
          { lesson: 'b7-respiration', note: q('Bài Hô hấp tế bào cho con thấy khi chạy, tế bào cơ cần nhiều năng lượng nên con thở dốc. Bài này giải thích vì sao cùng lúc đó tim đập nhanh, người nóng lên và toát mồ hôi: cả bốn cơ quan cùng đổi.', 'The Cell Respiration lesson showed that running muscle cells need more energy, so you breathe harder. This one explains why at the same time the heart beats faster, you get hot and sweat: all four organs change together.') },
          { lesson: 'b7-responses', note: q('Cảm ứng là một trong bốn hoạt động sống nối tế bào với cơ thể; cây không có não vẫn phối hợp được tế bào.', 'Response is one of the four life activities joining cells to body; a plant coordinates its cells with no brain.') },
          { lesson: 'b7-animal-exchange', note: q('Bài Trao đổi khí, nước và chất dinh dưỡng ở động vật chỉ ra nước rời cơ thể qua nước tiểu (thận lọc máu) và mồ hôi (da). Khi chạy, hai đường ấy phối hợp: mồ hôi ra nhiều thì nước tiểu ít đi.', 'The lesson on gas, water and nutrient exchange in animals shows water leaving as urine (the kidneys filter blood) and as sweat (the skin). While running the two roads work together: more sweat, less urine.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-chain', type: 'order', kind: 'connect',
            figure: { svg: picStopQ, alt: q('Một bạn nhỏ đứng nghỉ, ghi Vừa ngừng chạy. Bên cạnh là bốn ô rời nhau có tên Tim, Cơ, Phổi, Máu và một dấu hỏi.', 'A child standing still, labelled Run just ended. Beside the child are four separate boxes named Heart, Muscle, Lungs and Blood, and a question mark.') },
            prompt: q('Con vừa ngừng chạy. Xếp năm thẻ theo thứ tự nguyên nhân → kết quả.', 'You have just stopped running. Put the five cards in cause → effect order.'),
            items: [
              { text: q('Con vừa ngừng chạy, cơ chân được nghỉ.', 'You stop running and the leg muscles rest.') },
              { text: q('Cơ nghỉ nên tế bào cơ cần ít oxygen hơn, thải ít carbon dioxide hơn.', 'With the muscles resting, their cells need less oxygen and give off less carbon dioxide.') },
              { text: q('Máu nhận ít carbon dioxide từ cơ hơn, nên carbon dioxide trong máu giảm dần.', 'The blood picks up less carbon dioxide from the muscles, so its carbon dioxide gradually falls.') },
              { text: q('Kích thích từ máu yếu đi, nên phổi thở chậm dần và tim đập chậm dần.', 'The stimulus from the blood weakens, so breathing and heartbeat gradually slow.') },
              { text: q('Nhịp thở và nhịp tim đã trở về như trước khi chạy.', 'Breathing and heartbeat are back to their level before the run.') }
            ],
            wrongFeedback: q('Hãy hỏi: cái gì gây ra cái gì? Cơ nghỉ thì tế bào mới cần ít oxygen; máu đổi rồi phổi, tim mới chậm lại.',
              'Ask: what causes what? The muscles rest before the cells need less oxygen; the blood changes before lungs and heart slow.'),
            explain: q('Khi tế bào cơ cần ít hơn, cả phổi và tim cùng đáp lại. Cơ thể là một thể thống nhất.',
              'When muscle cells need less, lungs and heart both respond. The body is one whole.') },

          { id: 'p-organ-role', type: 'classify', kind: 'explain',
            prompt: q('Khi chạy, bộ phận nào làm việc nào?', 'While running, which part does which job?'),
            buckets: [
              { id: 'lungs', label: q('Phổi', 'Lungs') },
              { id: 'heart', label: q('Tim', 'Heart') },
              { id: 'skin', label: q('Da', 'Skin') },
              { id: 'kidney', label: q('Thận', 'Kidneys') }
            ],
            items: [
              { text: q('Thở nhanh và sâu hơn', 'Breathes faster and deeper'), bucket: 'lungs',
                feedback: q('Đúng. Phổi lấy thêm oxygen và thải thêm carbon dioxide.', 'Right. The lungs take in more oxygen and release more carbon dioxide.') },
              { text: q('Đập nhanh hơn để bơm máu tới cơ', 'Beats faster to pump blood to the muscles'), bucket: 'heart',
                feedback: q('Đúng. Tim bơm nhanh thì máu tới cơ kịp.', 'Right. A faster pump gets blood to the muscles in time.') },
              { text: q('Toát mồ hôi mang nhiệt ra ngoài', 'Sweats to carry heat away'), bucket: 'skin',
                feedback: q('Đúng. Mồ hôi bay hơi lấy theo nhiệt, người hạ nóng.', 'Right. Sweat evaporates and takes heat off, cooling the body.') },
              { text: q('Giảm tạo nước tiểu để giữ nước', 'Makes less urine to save water'), bucket: 'kidney',
                feedback: q('Đúng. Nước đã ra nhiều qua mồ hôi nên thận giữ lại.', 'Right. Much water left as sweat, so the kidneys hold the rest back.') },
              { text: q('Thải thêm carbon dioxide ra ngoài', 'Releases extra carbon dioxide'), bucket: 'lungs',
                feedback: q('Carbon dioxide theo máu về phổi rồi ra ngoài khi thở ra.', 'Carbon dioxide rides the blood back to the lungs and leaves on the out-breath.') },
              { text: q('Nước tiểu ít đi và sẫm màu hơn', 'Urine becomes less and darker'), bucket: 'kidney',
                feedback: q('Ít nước được lọc ra nên nước tiểu cô đặc hơn, màu sẫm hơn.', 'Less water is filtered, so the urine is stronger and darker.') }
            ],
            explain: q('Bốn cơ quan làm bốn việc khác nhau nhưng cùng trả lời một câu hỏi: tế bào cơ đang cần gì.',
              'Four organs do four different jobs but answer one question: what do the muscle cells need now?') },

          { id: 'p-sweat', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “Mồ hôi chỉ là nước bẩn, cơ thể thải cho nhẹ người.” Câu của Nam sai chỗ nào?', 'Nam says: “Sweat is just dirty water the body throws out to feel lighter.” What is wrong?'),
            figure: { svg: picSweatQ, alt: q('Mảnh da có bốn giọt mồ hôi đang rơi, ghi Da, và quả thận với một cốc nước tiểu, ghi Thận.', 'A skin patch with four falling sweat drops, labelled Skin, and a kidney with one urine cup, labelled Kidneys.'),
              caption: q('Da bên trái, thận bên phải.', 'Skin on the left, kidney on the right.') },
            options: [
              { text: q('Bỏ mất việc mồ hôi bay hơi mang nhiệt đi', 'It misses that evaporating sweat carries heat away'), correct: true,
                feedback: q('Đúng. Nhờ mồ hôi bay hơi mà cơ thể hạ nhiệt khi chạy.', 'Right. Evaporating sweat is what cools the body during a run.') },
              { text: q('Nói sai tên cơ quan: phải là phổi mới toát mồ hôi', 'It names the wrong organ: it is the lungs that sweat'),
                feedback: q('Mồ hôi ra từ da thật, nên chỗ sai của Nam không phải tên cơ quan.', 'Sweat does come from the skin, so Nam\'s mistake is not the organ name.') },
              { text: q('Mồ hôi thực ra là nước tiểu đi đường khác', 'Sweat is really urine taking another route'),
                feedback: q('Da và thận là hai đường thải khác nhau; nói vậy là lẫn hai việc.', 'Skin and kidneys are two different waste routes; that mixes them up.') }
            ],
            explain: q('Mỗi đường thải có một việc riêng: da đưa nhiệt đi theo mồ hôi, thận đưa chất tan vào nước tiểu.',
              'Each waste route has its own job: the skin sends heat off with sweat, the kidneys put dissolved waste into urine.') },

          { id: 'p-fish', type: 'mcq', kind: 'what-if',
            prompt: q('Một con cá có mang sạch, nước nhiều oxygen, nhưng tim bị bệnh, đập rất yếu. Tế bào cơ ở đuôi cá sẽ thế nào?', 'A fish has clean gills and oxygen-rich water, but its heart is sick and beats very weakly. What happens to the muscle cells in its tail?'),
            figure: { svg: picHeartQ, alt: q('Con cá có mang sạch, trong thân có hình trái tim nhỏ ghi Tim yếu; mũi tên chỉ sang bốn tế bào ở đuôi và một dấu hỏi.', 'A fish with clean gills and a small heart in its body, labelled Weak heart; an arrow points to four tail cells and a question mark.'),
              caption: q('Mang sạch, tim đập yếu.', 'Clean gills, weak heart.') },
            options: [
              { text: q('Thiếu oxygen, vì máu chở tới quá chậm', 'They lack oxygen: blood arrives too slowly'), correct: true,
                feedback: q('Đúng. Mang lấy được oxygen nhưng tim yếu thì máu không đưa kịp tới đuôi.', 'Right. The gills take in oxygen, but a weak heart cannot send the blood to the tail in time.') },
              { text: q('Vẫn đủ oxygen, vì mang lấy khí rất tốt', 'They have enough: the gills work very well'),
                feedback: q('Mang tốt mới là một nửa. Oxygen còn phải theo máu tới tế bào.', 'Good gills are only half the job. Oxygen must still travel in the blood to the cells.') },
              { text: q('Tự lấy oxygen từ nước ở quanh đuôi', 'They take oxygen from water around the tail'),
                feedback: q('Tế bào cơ nằm sâu trong thân, chỉ nhận oxygen qua máu.', 'Muscle cells lie deep inside and get oxygen only from the blood.') }
            ],
            explain: q('Một cơ quan bị hỏng kéo theo cả cơ thể, vì các tế bào phụ thuộc nhau qua máu.',
              'One broken organ drags the whole body, because the cells depend on each other through the blood.') },

          { id: 'p-cell-out', type: 'mcq', kind: 'explain',
            prompt: q('Tách tế bào gan ra khỏi cơ thể, không được cơ thể nuôi. Điều gì xảy ra?', 'A liver cell is taken out of the body, and the body no longer feeds it. What happens?'),
            options: [
              { text: q('Tế bào sớm chết, vì thiếu chất và oxygen', 'It soon dies, short of nutrients and oxygen'), correct: true,
                feedback: q('Đúng. Cấp tế bào là cơ sở của cấp cơ thể, nhưng tế bào cũng cần cơ thể lấy chất, oxygen từ môi trường đưa tới và điều khiển nó.', 'Right. Cells are the base of the body, yet a cell also needs the body to bring it matter and oxygen from the environment and to steer it.') },
              { text: q('Tế bào sống mãi, vì tự làm được mọi việc', 'It lives on forever, doing every job alone'),
                feedback: q('Tế bào có hoạt động sống riêng nhưng không tự lấy được chất dinh dưỡng và oxygen ngoài môi trường như cả cơ thể.', 'A cell has its own life processes, but it cannot obtain nutrients and oxygen from the environment on its own like the whole body.') },
              { text: q('Tế bào chuyển sang quang hợp để tự nuôi mình', 'It switches to photosynthesis to feed itself'),
                feedback: q('Tế bào gan không quang hợp; nó cần chất dinh dưỡng và oxygen do cơ thể đưa tới.', 'A liver cell does not photosynthesise; it needs the nutrients and oxygen the body brings.') }
            ],
            explain: q('SGK nêu: hoạt động ở cấp tế bào là cơ sở cho cấp cơ thể, còn cấp cơ thể điều khiển lại cấp tế bào.',
              'The book says cell-level activity is the base for the body, and the body level steers the cell level back.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-wb-whatif-cell-fed', type: 'mcq', kind: 'what-if',
            prompt: q('Tế bào gan tách khỏi cơ thể thì sớm chết. Nếu đặt nó vào dung dịch ấm có đủ chất dinh dưỡng và oxygen (minh hoạ), tế bào sẽ ra sao?', 'A liver cell removed from the body soon dies. If it is placed in a warm solution with enough nutrients and oxygen (illustrative), what happens to the cell?'),
            figure: { svg: picCellFed, alt: q('Một tế bào gan đặt trong đĩa dung dịch ấm có chất dinh dưỡng và oxygen kèm dấu hỏi (minh hoạ).', 'A liver cell placed in a dish of warm solution with nutrients and oxygen, marked with a question mark (illustrative).') },
            options: [
              { text: q('Sống thêm một thời gian, vì vẫn được cấp chất và oxygen', 'Survives for a while longer, because it still receives nutrients and oxygen'), correct: true,
                feedback: q('Đúng. Tế bào có hoạt động sống riêng, chỉ sớm chết khi mất tiếp tế; nếu được cấp đủ chất dinh dưỡng và oxygen trong môi trường ấm, nó sống thêm được một thời gian.', 'Right. A cell has its own life activities and dies quickly when cut off from supplies; given warm nutrients and oxygen, it survives for a while longer.') },
              { text: q('Vẫn chết ngay, vì tế bào chỉ sống được khi ở trong cơ thể', 'Still dies right away, because a cell can only live inside the body'),
                feedback: q('Tế bào không chết ngay chỉ vì rời cơ thể, mà vì bị mất nguồn tiếp tế. Ở đây dung dịch đã có đủ dưỡng chất và oxygen.', 'A cell does not die immediately just from leaving the body, but from losing its supply. Here the solution provides nutrients and oxygen.') },
              { text: q('Lớn dần thành một lá gan mới, vì có đủ chất dinh dưỡng', 'Gradually grows into a new liver, because it has enough nutrients'),
                feedback: q('Một tế bào gan tách rời trong dung dịch nuôi không thể tự phát triển thành cả lá gan hoàn chỉnh như trong cơ thể sống.', 'A single isolated liver cell in a nutrient solution cannot grow into a complete liver as it would inside a living body.') }
            ],
            explain: q('Tế bào là đơn vị cơ sở có hoạt động sống riêng, nhưng cần được tiếp tế chất dinh dưỡng và oxygen; trong cơ thể, các hệ cơ quan phối hợp làm nhiệm vụ tiếp tế đó.', 'Cells are living units that need steady nutrients and oxygen; inside the body, organ systems work together to supply them.') },

          { id: 'p-whole', type: 'multi', kind: 'explain',
            prompt: q('Những ý nào chứng minh cơ thể sinh vật là một thể thống nhất?', 'Which statements prove a living body is one whole?'),
            options: [
              { text: q('Cơ thể đa bào gồm nhiều tế bào phối hợp thực hiện các hoạt động sống', 'A multicellular body is many cells working together on the life activities'), correct: true,
                feedback: q('Đúng. Đó là nội dung SGK: tế bào phân hoá thành mô, cơ quan, hệ cơ quan cùng phối hợp.', 'Right. The book says cells differentiate into tissues, organs and systems that work together.') },
              { text: q('Trao đổi chất, sinh trưởng, cảm ứng, sinh sản quan hệ qua lại mật thiết', 'Metabolism, growth, response and reproduction act closely on each other'), correct: true,
                feedback: q('Đúng. Hình 42.2 vẽ bốn hoạt động sống quan hệ qua lại, đảm bảo sự thống nhất.', 'Right. Figure 42.2 shows the four activities acting on each other, which keeps the body unified.') },
              { text: q('Mỗi cơ quan làm việc riêng, không cần cơ quan khác', 'Each organ works alone and needs no other organ'),
                feedback: q('Sai. Phổi nghỉ thì tế bào cơ hết oxygen và tim cũng không còn việc. Đây chính là ngộ nhận mà bài này bác bỏ.', 'Wrong. Stop the lungs and muscle cells lose oxygen, leaving the heart with nothing to carry. This is the myth the lesson breaks.') },
              { text: q('Môi trường cung cấp chất cho cơ thể, cơ thể trả lại khí thải và chất thải', 'The environment supplies the body, and the body returns waste gas and waste'), correct: true,
                feedback: q('Đúng. Sơ đồ tế bào – cơ thể – môi trường cho thấy chuỗi khép kín ấy.', 'Right. The cell–body–environment diagram shows that closed loop.') }
            ],
            explain: q('Ba ý đúng là bằng chứng; ý sai phủ nhận đúng điều bài này chứng minh.', 'The three true statements are the evidence; the false one denies exactly what this lesson proves.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Bây giờ con giải thích được những chuyện rất thường ngày: vì sao phải uống nước khi tập, vì sao người bệnh yếu cả người.',
          'Now you can explain very ordinary things: why you must drink while training, and why a sick person feels weak all over.'),
        figure: { svg: picWater, alt: q('Cốc nước đầy bên trái ghi trước khi tập, cốc còn ít nước bên phải ghi sau khi tập, giữa là bạn nhỏ đang chạy với năm giọt mồ hôi.', 'A full glass on the left labelled before practice, a low one on the right labelled after, with a running child and five sweat drops in the middle.') },
        questions: [
          { id: 'a-water', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao sau khi đá bóng, huấn luyện viên bắt cả đội uống nước từng ngụm?', 'After a football match, why does the coach make the team sip water?'),
            options: [
              { text: q('Vì mồ hôi mang nước đi, máu cần nước để chở chất', 'Sweat takes water away; blood needs it to carry substances'), correct: true,
                feedback: q('Đúng. Mất nước làm máu vận chuyển khó, nên phải bù dần.', 'Right. Losing water makes transport harder, so you replace it slowly.') },
              { text: q('Vì uống nhiều nước giúp thận thải hết mồ hôi', 'Drinking a lot helps the kidneys flush out all the sweat'),
                feedback: q('Thận đang giữ nước chứ không thải thêm; uống là để bù phần đã mất qua da.', 'The kidneys are saving water, not adding more; you drink to replace what the skin lost.') },
              { text: q('Vì nước nguội làm mát da nên khỏi cần mồ hôi', 'Cool water cools the skin, so sweating is not needed'),
                feedback: q('Uống nước không thay được việc mồ hôi bay hơi trên da; hai việc khác nhau.', 'Drinking cannot replace sweat evaporating on the skin; they are different jobs.') }
            ],
            explain: q('Cơ thể giữ cân bằng bằng cách phối hợp: da thải nước thì thận giữ nước.', 'The body keeps balance by teamwork: if the skin loses water, the kidneys save it.'),
            hint: q('Nhìn lại ô Thận trong máy khi chọn chế độ Chạy.', 'Look back at the Kidneys tile when Running is on.') },

          { id: 'a-fever', type: 'mcq', kind: 'what-if',
            prompt: q('Bạn ấy bị viêm phổi, phổi trao đổi khí kém. Vì sao bạn ấy mệt cả người, chân tay bủn rủn?', 'A friend has pneumonia, so her lungs exchange gas poorly. Why is her whole body tired and weak?'),
            options: [
              { text: q('Vì mọi tế bào thiếu oxygen, không đủ năng lượng để làm việc', 'Every cell lacks oxygen and makes too little energy'), correct: true,
                feedback: q('Đúng. Oxygen đi từ phổi theo máu tới tế bào, nên phổi hỏng thì cả cơ thể chịu.', 'Right. Oxygen runs from the lungs through the blood to the cells, so bad lungs tire the whole body.') },
              { text: q('Vì bạn ấy đau nên chỉ chân tay yếu, các tế bào vẫn đủ oxygen', 'Pain weakens limbs while cells still get oxygen'),
                feedback: q('Đau thì có, nhưng cái chính là máu chở ít oxygen tới tế bào.', 'Pain is real, but the main shortage is oxygen-poor blood reaching the cells.') },
              { text: q('Vì thận lọc nhiều nước tiểu làm mất sức', 'The kidneys make too much urine and drain her strength'),
                feedback: q('Bài này không có chuyện thận tăng lọc khi phổi viêm; thủ phạm là thiếu oxygen.', 'Nothing here says the kidneys work harder when lungs are inflamed; the culprit is low oxygen.') }
            ],
            explain: q('Bệnh ở một cơ quan vẫn làm cả cơ thể yếu, vì các tế bào nối với nhau qua máu.', 'An illness in one organ still weakens the whole body, because the cells are joined through the blood.') },

          { id: 'a-brain', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Hà nói: “Tim đập nhanh lúc chạy chỉ vì nghe tiếng còi xuất phát.” Câu đó thiếu điều gì?', 'Ha says: “My heart beats fast during the run only because I heard the starting whistle.” What is missing?'),
            options: [
              { text: q('Thiếu kích thích bên trong: cơ cần thêm oxygen, máu nhiều CO₂', 'Inside stimuli: muscles need more oxygen, blood has more CO₂'), correct: true,
                feedback: q('Đúng. Tiếng còi là kích thích bên ngoài. Suốt lúc chạy, tế bào cơ cần thêm oxygen và máu nhiều carbon dioxide: kích thích bên trong ấy giữ cho tim đập nhanh.', 'Right. The whistle is an outside stimulus. All through the run, the muscle cells need more oxygen and the blood holds more carbon dioxide: that inside stimulus keeps the heart fast.') },
              { text: q('Không thiếu gì, vì cơ thể chỉ phản ứng với kích thích từ bên ngoài', 'Nothing: the body reacts only to outside stimuli'),
                feedback: q('Hình 42.1 vẽ kích thích đến từ cả môi trường bên ngoài lẫn bên trong cơ thể. Tiếng còi chỉ có lúc xuất phát, còn tim nhanh suốt cuộc chạy.', 'Figure 42.1 shows stimuli from outside and from inside the body. The whistle sounds only at the start, yet the heart stays fast all through the run.') },
              { text: q('Thiếu ý tim tự đổi nhịp ngẫu nhiên, không vì lí do gì', 'That the heart changes pace at random, for no reason'),
                feedback: q('Tim đổi nhịp theo nhu cầu của cơ thể, không phải ngẫu nhiên.', 'The heart changes pace to match what the body needs; it is not random.') }
            ],
            explain: q('Theo Hình 42.1, cơ thể phản ứng với kích thích từ cả môi trường bên ngoài lẫn bên trong cơ thể.', 'As Figure 42.1 shows, the body reacts to stimuli from the outside environment and from inside the body.') }
        ],
        mission: q('Trong ba ngày, mỗi chiều con đo nhịp thở và nhịp tim của mình lúc ngồi yên 1 phút rồi sau khi chạy tại chỗ 1 phút (đếm tay, không cần dụng cụ). Ghi lại và giải thích cho bố mẹ nghe: ai báo cho ai.',
          'For three afternoons, count your breaths and heartbeats for one minute while sitting, then for one minute after running on the spot. Write the numbers down and explain to your family: who tells whom.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'r-whole', front: q('Vì sao nói cơ thể là một thể thống nhất?', 'Why do we say the body is one whole?'),
            back: q('Vì mọi hoạt động của cơ thể là kết quả phối hợp của tế bào, mô, cơ quan và hệ cơ quan.', 'Because every body activity is the result of cells, tissues, organs and systems cooperating.') },
          { id: 'r-levels', front: q('Kể các cấp độ từ nhỏ đến lớn của cơ thể đa bào.', 'Name the levels of a multicellular body from small to large.'),
            back: q('Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'Cell → tissue → organ → organ system → body.') },
          { id: 'r-chain', figure: { svg: picA2, alt: q('Mạch máu nối tế bào cơ với ô phổi, da, thận.', 'A blood vessel joining the muscle cell to the lungs, skin and kidneys box.') },
            front: q('Ai mang tin giữa các cơ quan?', 'Who carries the message between organs?'),
            back: q('Máu. Nó chở oxygen và chất dinh dưỡng tới tế bào, chở carbon dioxide về phổi, chất thải về da và thận.', 'The blood. It carries oxygen and nutrients to cells, carbon dioxide back to the lungs, and waste to the skin and kidneys.') },
          { id: 'r-myth-sweat', front: q('Mồ hôi có ích gì?', 'What is sweat good for?'),
            back: q('Mồ hôi bay hơi mang nhiệt ra ngoài, hạ nhiệt cho cơ thể khi vận động.', 'Evaporating sweat carries heat off the body during exercise.') },
          { id: 'r-myth-brain', front: q('Cơ quan chỉ đổi nhịp khi có kích thích từ bên ngoài, đúng hay sai?', 'Do organs change pace only when something outside acts on them?'),
            back: q('Sai. Kích thích còn đến từ bên trong: khi chạy, máu nhiều carbon dioxide làm thở nhanh, tim đập nhanh. Cây không có não vẫn hướng sáng.', 'No. Stimuli also come from inside: while running, blood rich in carbon dioxide speeds breathing and heartbeat. A plant bends to light with no brain.') },
          { id: 'r-fish', figure: { svg: picFishQ, alt: q('Cá có mang bám bùn, mũi tên chỉ sang bốn tế bào và một dấu hỏi.', 'A fish with muddy gills, an arrow to four cells and a question mark.') },
            front: q('Vì sao mang bẩn làm cả con cá chết?', 'Why do dirty gills kill a whole fish?'),
            back: q('Vì máu không lấy đủ oxygen ở mang nên mọi tế bào bị thiếu, không riêng gì việc thở.', 'Because the blood cannot pick up enough oxygen at the gills, so every cell goes short.') },
          { id: 'r-obese', front: q('Rối loạn trao đổi chất liên quan gì tới béo phì?', 'How does a metabolism upset relate to obesity?'),
            back: q('Thu nhận quá nhiều năng lượng làm rối loạn trao đổi chất của tế bào và cơ thể, dẫn tới béo phì.', 'Taking in too much energy upsets metabolism in cells and body, which leads to obesity.') },
          { id: 'r-to-metabolism', front: q('Bài này nối với bài Hô hấp tế bào ở chỗ nào?', 'Where does this lesson meet the Cell Respiration lesson?'),
            back: q('Hô hấp tế bào là một phần của trao đổi chất và chuyển hoá năng lượng, một trong bốn hoạt động sống nối tế bào với cả cơ thể.', 'Cell respiration is part of metabolism and energy transformation, one of the four life activities joining cells to the whole body.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-whole-body", {
 "figures": {
  "p-cell-out": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"86\" cy=\"48\" r=\"18\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"60\" y=\"70\" width=\"52\" height=\"74\" rx=\"16\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"86\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#334155\">Cơ thể</text><text class=\"en\" x=\"86\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">Body</text></g><line x1=\"130\" y1=\"106\" x2=\"196\" y2=\"106\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"204,106 196,110 196,102\" fill=\"#2563eb\"/><ellipse cx=\"286\" cy=\"118\" rx=\"64\" ry=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"286\" cy=\"114\" r=\"14\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"2\"/><circle cx=\"286\" cy=\"48\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"286\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"286\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Tế bào tách riêng</text><text class=\"en\" x=\"286\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Isolated cell</text></g></svg>",
   "alt": {
    "vi": "Cơ thể người bên trái và một tế bào gan tách riêng trên đĩa thuỷ tinh kèm dấu hỏi.",
    "en": "Human body on the left and an isolated liver cell in a glass dish on the right with ?."
   }
  },
  "p-whole": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"20\" width=\"150\" height=\"68\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"236\" y=\"20\" width=\"150\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"14\" y=\"132\" width=\"150\" height=\"68\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"236\" y=\"132\" width=\"150\" height=\"68\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><line x1=\"172\" y1=\"54\" x2=\"228\" y2=\"54\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"166,54 172,57 172,51\" fill=\"#475569\"/><polygon points=\"234,54 228,57 228,51\" fill=\"#475569\"/><line x1=\"172\" y1=\"166\" x2=\"228\" y2=\"166\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"166,166 172,169 172,163\" fill=\"#475569\"/><polygon points=\"234,166 228,169 228,163\" fill=\"#475569\"/><line x1=\"89\" y1=\"96\" x2=\"89\" y2=\"124\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"89,90 86,96 92,96\" fill=\"#475569\"/><polygon points=\"89,130 86,124 92,124\" fill=\"#475569\"/><line x1=\"311\" y1=\"96\" x2=\"311\" y2=\"124\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"311,90 308,96 314,96\" fill=\"#475569\"/><polygon points=\"311,130 308,124 314,124\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"89\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Tiêu hoá</text><text class=\"en\" x=\"89\" y=\"73.5\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Digestive</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Hô hấp</text><text class=\"en\" x=\"311\" y=\"73.5\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Respiratory</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"89\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Tuần hoàn</text><text class=\"en\" x=\"89\" y=\"185.5\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Circulatory</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Thần kinh</text><text class=\"en\" x=\"311\" y=\"185.5\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Nervous</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ vòng kết nối hai chiều giữa 4 hệ: Tiêu hoá, Hô hấp, Tuần hoàn, Thần kinh.",
    "en": "Connected loop with two-way arrows among four systems: digestive, respiratory, circulatory, nervous."
   }
  },
  "a-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"96\" cy=\"64\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"76\" y=\"86\" width=\"40\" height=\"62\" rx=\"10\" fill=\"#2563eb\"/><rect x=\"166\" y=\"58\" width=\"44\" height=\"90\" rx=\"10\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><rect x=\"178\" y=\"42\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#0284c7\"/><circle cx=\"316\" cy=\"102\" r=\"24\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"316\" y=\"111\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Uống từng ngụm nhỏ</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Take small sips</text></g></svg>",
   "alt": {
    "vi": "Đội bóng nghỉ giữa giờ nhận chai nước lọc uống từng ngụm nhỏ kèm dấu hỏi.",
    "en": "Football team at halftime drinking small sips of plain water with a question mark."
   }
  },
  "a-fever": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"52\" width=\"120\" height=\"116\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"140\" y=\"52\" width=\"120\" height=\"116\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"272\" y=\"52\" width=\"120\" height=\"116\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"128\" y1=\"110\" x2=\"133\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"139,110 133,114 133,106\" fill=\"#334155\"/><line x1=\"260\" y1=\"110\" x2=\"265\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"271,110 265,114 265,106\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#991b1b\">Phổi viêm</text><text class=\"en\" x=\"68\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\"><tspan x=\"68\">Inflamed</tspan><tspan x=\"68\" dy=\"21\">lungs</tspan></text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Máu ít O₂</text><text class=\"en\" x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\"><tspan x=\"200\">Low-O₂</tspan><tspan x=\"200\" dy=\"21\">blood</tspan></text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Cơ bắp: ?</text><text class=\"en\" x=\"332\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Muscles: ?</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ mũi tên: phổi viêm trao đổi khí kém sang máu ít O2 tới cơ bắp dấu hỏi.",
    "en": "Flowchart: inflamed lungs with poor gas exchange to low-O2 blood to muscles with ?."
   }
  }
 },
 "cards": {
  "r-whole": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"66\" width=\"166\" height=\"88\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"226\" y=\"66\" width=\"166\" height=\"88\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"179\" y1=\"98\" x2=\"213\" y2=\"98\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"221,98 213,102 213,94\" fill=\"#334155\"/><line x1=\"221\" y1=\"122\" x2=\"187\" y2=\"122\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"179,122 187,126 187,118\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"91\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Tế bào, mô</text><text class=\"en\" x=\"91\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Cells, tissues</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"309\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Cơ thể</text><text class=\"en\" x=\"309\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Organism</text></g></svg>",
   "alt": {
    "vi": "Cơ thể thống nhất với các mũi tên hai chiều nối chặt từ tế bào tới cơ thể.",
    "en": "Unified organism linked by two-way arrows from cells up to the whole body."
   }
  },
  "r-levels": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"10\" width=\"372\" height=\"36\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"51\" width=\"372\" height=\"36\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"92\" width=\"372\" height=\"36\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"133\" width=\"372\" height=\"36\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"174\" width=\"372\" height=\"36\" rx=\"8\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"28\" y=\"36\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">1. Tế bào</text><text class=\"en\" x=\"372\" y=\"34\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#166534\">Cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"28\" y=\"77\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">2. Mô</text><text class=\"en\" x=\"372\" y=\"75\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#1e40af\">Tissue</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"28\" y=\"118\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">3. Cơ quan</text><text class=\"en\" x=\"372\" y=\"116\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#92400e\">Organ</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"28\" y=\"159\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">4. Hệ cơ quan</text><text class=\"en\" x=\"372\" y=\"157\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#9a3412\">Organ system</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"28\" y=\"200\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">5. Cơ thể</text><text class=\"en\" x=\"372\" y=\"198\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#5b21b6\">Organism</text></g></svg>",
   "alt": {
    "vi": "Năm bậc thang tăng dần từ tế bào, mô, cơ quan, hệ cơ quan đến cơ thể.",
    "en": "Five rising steps from cell, tissue, organ, organ system, to organism."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Khi cây bị úng làm thối rễ, vài ngày sau lá trên ngọn cũng héo rũ và ngừng quang hợp. Điều này chứng minh gì về mối quan hệ giữa các cơ quan?",
   "en": "When waterlogged soil rots a plant's roots, its upper leaves wilt and stop photosynthesising within days. What does this prove about how organs relate inside an organism?"
  },
  "points": [
   {
    "vi": "Rễ hỏng nên không hút được nước và muối khoáng đưa lên thân và lá theo mạch gỗ.",
    "en": "Damaged roots cannot absorb water and minerals to send up to the leaves via xylem."
   },
   {
    "vi": "Thiếu nước, lá không quang hợp được và mất sức trương nên héo rũ, làm cả cây suy yếu.",
    "en": "Without water, leaves lose turgor, wilt, and cannot photosynthesise, weakening the whole plant."
   },
   {
    "vi": "Điều đó chứng minh cơ thể sinh vật là một thể thống nhất, các cơ quan phụ thuộc lẫn nhau.",
    "en": "This proves an organism is a unified whole whose organs depend closely on one another."
   }
  ],
  "model": {
   "vi": "Khi rễ bị thối, rễ không còn hút được nước và muối khoáng cung cấp lên thân, lá. Thiếu nước, lá héo rũ và ngừng quang hợp, kéo theo cả cây thiếu chất hữu cơ. Điều này chứng minh mọi cơ quan gắn bó chặt chẽ, cơ thể là một thể thống nhất.",
   "en": "Rotted roots cannot absorb water and minerals for the stem and leaves. Without water, leaves wilt and stop photosynthesising, depriving the whole plant of food. This proves organs depend tightly on each other as one unified body."
  },
  "explain": {
   "vi": "Một cơ quan bị tổn thương sẽ ảnh hưởng tới các cơ quan khác vì cơ thể là một thể thống nhất.",
   "en": "Damage to one organ affects others because a living organism functions as a unified whole."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"156,132 244,132 232,194 168,194\" fill=\"#d97706\" fill-opacity=\"0.3\" stroke=\"#92400e\" stroke-width=\"2.2\"/><rect x=\"160\" y=\"132\" width=\"80\" height=\"22\" fill=\"#38bdf8\" fill-opacity=\"0.45\"/><path d=\"M200,132 L186,166 M200,132 L200,174 M200,132 L216,164\" stroke=\"#78350f\" stroke-width=\"3\"/><path d=\"M200,132 Q200,82 178,74\" fill=\"none\" stroke=\"#65a30d\" stroke-width=\"4\"/><path d=\"M200,114 Q224,96 238,108\" fill=\"none\" stroke=\"#65a30d\" stroke-width=\"3.5\"/><ellipse cx=\"168\" cy=\"84\" rx=\"16\" ry=\"7\" transform=\"rotate(30 168 84)\" fill=\"#a3e635\" stroke=\"#4d7c0f\" stroke-width=\"1.5\"/><ellipse cx=\"244\" cy=\"116\" rx=\"16\" ry=\"7\" transform=\"rotate(28 244 116)\" fill=\"#a3e635\" stroke=\"#4d7c0f\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#4d7c0f\">Lá héo rũ</text><text class=\"en\" x=\"78\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#4d7c0f\">Wilted leaves</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Ngập nước</text><text class=\"en\" x=\"322\" y=\"175\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Waterlogged</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#78350f\">Rễ thối nâu</text><text class=\"en\" x=\"78\" y=\"191\" text-anchor=\"middle\" font-size=\"18\" fill=\"#78350f\">Rotting roots</text></g></svg>",
   "alt": {
    "vi": "Cây trong chậu ngập nước có rễ thối nâu dưới đất và lá héo rũ trên cao.",
    "en": "Waterlogged potted plant with brown rotting roots below and drooping wilted leaves above."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-whole-body", [
 {
  "q": "c-messenger",
  "img": "student-running-school-track",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam mặc đồng phục thể thao đang chạy đều trên đường chạy sân trường nắng sáng.",
   "en": "A Vietnamese middle school boy in a sports uniform running steadily along a sunlit school track."
  }
 },
 {
  "q": "a-water",
  "img": "players-sipping-water-break",
  "h": 225,
  "alt": {
   "vi": "Thầy huấn luyện viên đứng trên sân bóng cỏ cạnh hai bạn cầu thủ mặc áo xanh đang uống từng ngụm nước từ bình cá nhân.",
   "en": "A friendly coach on a grassy football field beside two sweaty teenage players sipping from reusable water bottles."
  }
 },
 {
  "q": "a-fever",
  "img": "tired-student-resting-sofa",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh hơi mệt đang nghỉ ngơi yên tĩnh trên ghế sofa đắp chăn mỏng màu xanh nhạt, bên cạnh có cốc nước ấm.",
   "en": "A tired teenage student resting quietly on a living room sofa wrapped in a light blue blanket beside a warm cup of water."
  }
 },
 {
  "q": "a-brain",
  "img": "runners-at-starting-line",
  "h": 225,
  "alt": {
   "vi": "Hai bạn học sinh vào tư thế xuất phát trên đường chạy sân trường, bên cạnh thầy thể dục giơ chiếc còi bạc lên chuẩn bị thổi.",
   "en": "Two Vietnamese middle school runners crouched at a starting line on a school track while a teacher raises a silver whistle."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

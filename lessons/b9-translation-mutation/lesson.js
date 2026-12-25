/* Lesson: b9-translation-mutation — Dịch mã, từ gene đến tính trạng, đột biến gene (KHTN 9, Bài 40–41). */
/* Nâng cấp v2. Nguồn đã đối chiếu, đọc ngày 2026-12-25 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Cà chua giàu GABA: Nonaka và cộng sự, Scientific Reports 7 (2017), "Efficient increase of GABA content in tomato fruits by targeted mutagenesis",
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC5539196/ (trích đoạn: đặt codon kết thúc ngay trước đoạn tự kìm hãm của enzyme GAD, GABA tăng 7–15 lần);
 *   Scientific American, "CRISPR-Edited Tomatoes Are Supposed to Help You Chill Out", https://www.scientificamerican.com/article/crispr-edited-tomatoes-are-supposed-to-help-you-chill-out/
 *   (quả bán ở Nhật: khoảng 4–5 lần; bằng chứng về lợi ích sức khoẻ còn yếu). Sách học ghi 5–6 lần. Bài chỉ nói "gấp vài lần" và không hứa tốt cho sức khoẻ.
 * - Hồng cầu hình liềm: ClinVar (NCBI), HBB c.20A>T, GAG > GTG, Glu > Val, https://www.ncbi.nlm.nih.gov/clinvar/variation/15333/ (trích đoạn);
 *   MedlinePlus Genetics (NIH), "Sickle cell disease", https://medlineplus.gov/genetics/condition/sickle-cell-disease/ (bệnh lặn, cần hai bản gene đổi; người mang một bản thường
 *   không có triệu chứng); CDC, "What Is Sickle Cell Trait?", https://www.cdc.gov/sickle-cell/sickle-cell-trait/ (trích đoạn). Sách học ghi chung "người mang allele đột biến bị mắc bệnh".
 * - Đa số đột biến không gây ảnh hưởng hoặc có hại, đột biến có lợi hiếm: UC Berkeley, Understanding Evolution, "The effects of mutations",
 *   https://evolution.berkeley.edu/dna-and-mutations/the-effects-of-mutations/ . Sách học ghi "đa số là lặn và có hại".
 * - UUU ứng với Phe, năm 1961: American Chemical Society, "Deciphering the Genetic Code", https://www.acs.org/education/whatischemistry/landmarks/geneticcode.html (trích đoạn).
 * - Đổi Cys thành Ala ngay trên tRNA: Chapeville và cộng sự, PNAS 48 (1962) 1086–1092, "On the role of soluble ribonucleic acid in coding for amino acids" (trích đoạn).
 * - Lúa VND95-20 là giống đột biến, chịu mặn: IAEA (2007), https://www.iaea.org/node/95115 (trích đoạn). Lúa CM5 chịu mặn: theo sách học, chưa tìm được nguồn thứ hai.
 * - Đột biến do chiếu xạ là ngẫu nhiên, phải chọn lọc: IAEA, "Mutation induction", https://www.iaea.org/node/13246 (trích đoạn).
 * - Cẩm tú cầu: UMass Extension, "Hydrangeas: color and fertilizing", https://www.umass.edu/agriculture-food-environment/home-lawn-garden/fact-sheets/growing-tips-hydrangeas-color-fertilizing (trích đoạn).
 * - Aflatoxin làm hỏng DNA, mốc ăn sâu vào trong, bỏ hạt mốc: WHO, "Mycotoxins", https://www.who.int/news-room/fact-sheets/detail/mycotoxins . Rang chỉ giảm một phần:
 *   https://agris.fao.org/search/en/records/647369b908fd68d546063239 (trích đoạn).
 * - Tránh nắng 10–16 giờ, mũ rộng vành, bóng râm: WHO, "Ultraviolet radiation", https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation (trích đoạn). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', LINE = '#334155';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }

  /* One codon: a box 70 wide with up to three letters, 21 apart. hot: places (0, 1, 2) of changed letters, marked by a bar under the letter. */
  function codon(x, y, letters, fill, hot) {
    var w = letters.length === 3 ? 70 : 21 * letters.length + 7;
    var s = '<rect class="codon" data-c="' + letters + '" x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="8" fill="' + (fill || '#dbeafe') + '" stroke="' + (hot ? RED : LINE) + '" stroke-width="' + (hot ? 3.5 : 2) + '"/>';
    letters.split('').forEach(function (c, i) {
      s += same(x + 14 + 21 * i, y + 26, c);
      if (hot && hot.indexOf(i) >= 0) s += '<path d="M' + (x + 7 + 21 * i) + ',' + (y + 34) + ' h14" stroke="' + RED + '" stroke-width="4"/>';
    });
    return s;
  }
  function strip(x, y, list, fill) { return list.map(function (c, i) { return codon(x + 76 * i, y, c, fill); }).join(''); }
  /* One amino acid: a round bead with its short name. */
  function bead(x, y, name, fill) { return '<rect class="bead" data-a="' + name + '" x="' + x + '" y="' + y + '" width="70" height="36" rx="18" fill="' + (fill || '#fde68a') + '" stroke="' + AMBER + '" stroke-width="2"/>' + same(x + 35, y + 26, name); }
  function octagon(cx, cy, r) {
    var p = [];
    for (var i = 0; i < 8; i++) { var a = Math.PI / 8 + i * Math.PI / 4; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
    return '<polygon class="stop" points="' + p.join(' ') + '" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><path d="M' + (cx - r * 0.5) + ',' + cy + ' h' + r + '" stroke="#ffffff" stroke-width="5"/>';
  }
  function link(x1, x2, y) { return '<path d="M' + x1 + ',' + y + ' H' + x2 + '" stroke="' + AMBER + '" stroke-width="5"/>'; }

  function tomato(cx, cy, r) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 1.12 + '" ry="' + r + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><path d="M' + cx + ',' + (cy - r + 4) + ' l-22,-4 l14,12 l-6,14 l14,-12 l14,12 l-6,-14 l14,-12 z" fill="#16a34a" stroke="#14532d" stroke-width="2"/><path d="M' + cx + ',' + (cy - r + 2) + ' v-14" stroke="#14532d" stroke-width="5"/>';
  }
  /* An enzyme with, or without, its tail. */
  function enzyme(cx, cy, tail) {
    return (tail ? '<path class="tail" d="M' + (cx + 24) + ',' + cy + ' q10,-18 20,0 q10,18 20,0" fill="none" stroke="#ea580c" stroke-width="9" stroke-linecap="round"/>' : '') +
      '<path d="M' + (cx - 34) + ',' + (cy - 12) + ' q14,-26 42,-14 q28,8 18,30 q-12,24 -40,16 q-32,-6 -20,-32 z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>';
  }
  var figHook = card(tomato(92, 72, 42) + S.arrow(92, 158, 92, 128) + enzyme(84, 192, true) + '<path d="M200,24 V226" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    tomato(308, 72, 42) + S.arrow(308, 158, 308, 128) + enzyme(308, 192, false) + '<circle cx="372" cy="100" r="19" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + same(372, 108, '?', RED) +
    lab(100, 256, 'cây thường', 'usual plant') + lab(304, 256, 'cây đột biến', 'mutant plant', RED), 288);

  /* How many amino acids one, two and three letters can name: 4, 16 and 64 squares; 20 are needed. */
  function squares(x, y, cols, n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<rect class="n' + n + '" x="' + (x + 16 * (i % cols)) + '" y="' + (y + 16 * Math.floor(i / cols)) + '" width="16" height="16" fill="' + (i < 20 ? '#fbbf24' : '#e2e8f0') + '" stroke="' + LINE + '" stroke-width="1.5"/>';
    return s;
  }
  var figSize = card(squares(30, 142, 4, 4) + squares(154, 94, 4, 16) + squares(256, 30, 8, 64) + same(62, 188, '4') + same(186, 188, '16') + same(320, 188, '64') +
    lab(62, 222, 'một chữ', '1 letter') + lab(186, 222, 'hai chữ', '2 letters') + lab(320, 222, 'ba chữ', '3 letters'), 256);

  /* Start, meaning, stop. */
  var figCodes = card(codon(34, 24, 'AUG', '#bbf7d0') + codon(165, 24, 'UCA') + codon(296, 24, 'UGA', '#fecaca') + S.arrow(69, 74, 69, 98) + S.arrow(200, 74, 200, 98) + S.arrow(331, 74, 331, 98) +
    bead(34, 108, 'Met') + bead(165, 108, 'Ser') + octagon(331, 126, 22) + lab(69, 176, 'mở đầu', 'start', GREEN) + lab(331, 176, 'kết thúc', 'stop', RED), 208);

  /* Two tRNAs in the ribosome; each anticodon is complementary to its codon. */
  function trna(x, codonY, anti) { return '<path d="M' + (x + 35) + ',' + (codonY - 48) + ' V' + (codonY - 106) + '" stroke="#0f766e" stroke-width="9"/>' + codon(x, codonY - 48, anti, '#99f6e4'); }
  var figRibo = card('<ellipse cx="200" cy="156" rx="118" ry="100" fill="#ede9fe" stroke="#6d28d9" stroke-width="3"/>' + strip(51, 194, ['AUG', 'CAC', 'UUC', 'GAA']) + trna(127, 194, 'GUG') + trna(203, 194, 'AAG') +
    link(100, 140, 70) + bead(46, 52, 'Met') + bead(127, 52, 'His') + bead(203, 52, 'Phe') + same(357, 170, 'tRNA', '#0f766e') + '<path d="M318,163 H282" stroke="#0f766e" stroke-width="3"/>' + same(357, 264, 'mRNA', BLUE), 280);

  /* The stop codon frees the chain; the chain folds. */
  var figFold = card(strip(89, 18, ['CAC', 'UUC', 'UAG']) + octagon(276, 88, 20) + bead(16, 128, 'Met') + link(86, 98, 146) + bead(98, 128, 'His') + link(168, 180, 146) + bead(180, 128, 'Phe') + S.arrow(262, 146, 296, 146) +
    '<path d="M312,150 q4,-36 32,-26 q24,10 4,28 q-24,16 0,28 q34,6 34,-26 q0,-30 -22,-38" fill="none" stroke="#d97706" stroke-width="11" stroke-linecap="round"/>' + lab(133, 204, 'chuỗi', 'chain') + lab(332, 216, 'cuộn lại', 'folded'), 246);

  function helix(x, y, n) {
    var a = 'M' + x + ',' + y, b = 'M' + x + ',' + (y + 40), r = '';
    for (var i = 0; i < n; i++) {
      var up = i % 2 ? -40 : 40, x0 = x + 34 * i;
      a += ' c12,0 22,' + up + ' 34,' + up; b += ' c12,0 22,' + -up + ' 34,' + -up;
      r += '<path d="M' + (x0 + 5) + ',' + (y + 4) + ' V' + (y + 36) + ' M' + (x0 + 29) + ',' + (y + 4) + ' V' + (y + 36) + '" stroke="#94a3b8" stroke-width="3"/>';
    }
    return r + '<path d="' + a + '" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><path d="' + b + '" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>';
  }
  function roundCell(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.42 + '" fill="#f87171"/>'; }
  function blob(cx, cy) { return '<circle cx="' + (cx - 17) + '" cy="' + (cy - 15) + '" r="19" fill="#fca5a5" stroke="#7f1d1d" stroke-width="2.5"/><circle cx="' + (cx + 17) + '" cy="' + (cy - 15) + '" r="19" fill="#fdba74" stroke="#7f1d1d" stroke-width="2.5"/><circle cx="' + (cx - 17) + '" cy="' + (cy + 17) + '" r="19" fill="#fdba74" stroke="#7f1d1d" stroke-width="2.5"/><circle cx="' + (cx + 17) + '" cy="' + (cy + 17) + '" r="19" fill="#fca5a5" stroke="#7f1d1d" stroke-width="2.5"/>'; }
  /* Haemoglobin as the example: gene, mRNA, protein of four parts, red blood cell. */
  var figFlow = card(helix(30, 32, 3) + same(81, 106, 'GENE') + S.arrow(156, 52, 238, 52) + '<path d="M262,52 q12,-22 24,0 q12,22 24,0 q12,-22 24,0 q12,22 24,0" fill="none" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>' + same(310, 106, 'mRNA') +
    S.arrow(310, 118, 310, 146) + blob(310, 188) + same(310, 254, 'PROTEIN') + S.arrow(246, 188, 146, 188) + roundCell(84, 188, 38) + lab(84, 254, 'tính trạng', 'trait'), 288);

  /* Same rice, two fields. */
  function rice(cx, base, k, leafFill) {
    var s = '';
    [[-46, 54], [-30, 96], [-8, 120], [14, 116], [34, 92], [48, 50]].forEach(function (p) { s += '<path d="M' + cx + ',' + base + ' Q' + (cx + p[0] * 0.2 * k).toFixed(1) + ',' + (base - p[1] * 0.8 * k).toFixed(1) + ' ' + (cx + p[0] * k).toFixed(1) + ',' + (base - p[1] * k).toFixed(1) + '" fill="none" stroke="' + leafFill + '" stroke-width="8" stroke-linecap="round"/>'; });
    return s;
  }
  function ground(x, w, y, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="8" fill="' + fill + '"/>'; }
  var figEnv = card(ground(24, 160, 158, '#a16207') + rice(104, 160, 1.1, '#16a34a') + ground(216, 160, 158, '#a16207') + rice(296, 160, 0.8, '#eab308') + lab(104, 214, 'đủ đạm', 'enough nitrogen') + lab(296, 214, 'thiếu đạm', 'low nitrogen'), 246);

  /* Base pairs, 28 for one pair; hot: place of a changed pair; gap: place where one was lost. */
  function pairs(x, y, top, hot, gap) {
    var P = { A: 'T', T: 'A', G: 'C', C: 'G' };
    return top.split('').map(function (c, i) {
      var h = i === hot;
      return '<rect class="pair" x="' + (x + 28 * i) + '" y="' + y + '" width="28" height="62" fill="' + (h ? '#fecaca' : '#e0f2fe') + '" stroke="' + (h ? RED : LINE) + '" stroke-width="' + (h ? 4 : 2) + '"/>' + same(x + 28 * i + 14, y + 25, c) + same(x + 28 * i + 14, y + 53, P[c]);
    }).join('') + (gap === undefined ? '' : '<path d="M' + (x + 28 * gap) + ',' + (y - 2) + ' l-8,-12 h16 z M' + (x + 28 * gap) + ',' + (y + 64) + ' l-8,12 h16 z" fill="' + RED + '"/>');
  }
  var figTypes = card(lab(100, 34, 'ban đầu', 'original') + pairs(44, 66, 'GACT') + lab(300, 34, 'thay 1 cặp', '1 pair swapped', RED) + pairs(244, 66, 'GGCT', 1) +
    lab(100, 170, 'thêm 1 cặp', '1 pair added', RED) + pairs(30, 216, 'GTACT', 1) + lab(300, 170, 'mất 1 cặp', '1 pair lost', RED) + pairs(258, 216, 'GCT', undefined, 1), 304);

  function wave(y) { return '<path d="M100,' + y + ' q9,-12 18,0 q9,12 18,0 q9,-12 18,0" fill="none" stroke="#7c3aed" stroke-width="4"/>'; }
  var figCause = card('<circle cx="54" cy="74" r="28" fill="#facc15" stroke="#ca8a04" stroke-width="3"/><path d="M54,34 V22 M54,114 V126 M14,74 H4 M26,46 L18,38 M82,46 L90,38 M26,102 L18,110 M82,102 L90,110" stroke="#ca8a04" stroke-width="4"/>' + wave(62) + wave(88) +
    pairs(176, 44, 'CATGGAC', 4) + lab(116, 164, 'tia UV', 'UV rays', '#6d28d9') + lab(292, 164, 'một cặp bị đổi', 'one pair changed', RED), 196);

  /* UUA with one letter swapped: same meaning, other meaning, stop. */
  function result(y, c, i, end) { return S.arrow(110, 128, 158, y + 20) + codon(170, y, c, '#dbeafe', [i]) + S.arrow(252, y + 20, 286, y + 20) + end; }
  var figThree = card(codon(28, 90, 'UUA') + bead(28, 140, 'Leu') + result(22, 'UUG', 2, bead(300, 24, 'Leu')) + result(104, 'UCA', 1, bead(300, 106, 'Ser')) + result(186, 'UAA', 1, octagon(335, 206, 21)), 248);

  /* The fourth letter is lost: every group after it is read anew. */
  var figShift = card(lab(200, 32, 'ban đầu', 'original') + strip(51, 62, ['AUG', 'CAC', 'GUA', 'UUC']) + [ 'Met', 'His', 'Val', 'Phe' ].map(function (a, i) { return bead(51 + 76 * i, 108, a); }).join('') +
    lab(200, 176, 'mất chữ thứ tư', 'fourth letter lost', RED) + codon(51, 206, 'AUG') + codon(127, 206, 'ACG', '#fee2e2', [0, 1, 2]) + codon(203, 206, 'UAU', '#fee2e2', [0, 1, 2]) + codon(279, 206, 'UC', '#fee2e2', [0, 1]) + bead(51, 252, 'Met') + bead(127, 252, 'Thr') + bead(203, 252, 'Tyr'), 304);

  function sickle(cx, cy) { return '<path d="M' + (cx - 48) + ',' + (cy + 18) + ' C' + (cx - 30) + ',' + (cy - 46) + ' ' + (cx + 34) + ',' + (cy - 46) + ' ' + (cx + 50) + ',' + (cy + 20) + ' C' + (cx + 26) + ',' + (cy - 14) + ' ' + (cx - 22) + ',' + (cy - 14) + ' ' + (cx - 48) + ',' + (cy + 18) + ' Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>'; }
  var figSickle = card(codon(69, 18, 'GAG') + S.arrow(104, 66, 104, 82) + bead(69, 90, 'Glu') + S.arrow(104, 132, 104, 150) + roundCell(104, 194, 36) + S.arrow(166, 38, 230, 38, RED) + codon(253, 18, 'GUG', '#fee2e2', [1]) + S.arrow(288, 66, 288, 82) + bead(253, 90, 'Val') + S.arrow(288, 132, 288, 150) + sickle(288, 196) +
    lab(104, 262, 'hình đĩa', 'disc') + lab(288, 262, 'hình liềm', 'sickle'), 292);

  function salt(x, y) { return '<rect x="' + x + '" y="' + y + '" width="11" height="11" fill="#ffffff" stroke="#64748b" stroke-width="2"/>'; }
  var figRice = card(ground(20, 360, 158, '#a16207') + '<rect x="20" y="146" width="360" height="12" fill="#bae6fd"/>' + rice(90, 156, 1, '#16a34a') + rice(200, 156, 1.05, '#16a34a') + rice(310, 156, 1, '#16a34a') + [40, 78, 122, 160, 214, 250, 290, 338].map(function (x, i) { return salt(x, 163 + (i % 2) * 4); }).join('') + lab(200, 212, 'ruộng nhiễm mặn', 'salty field'), 244);

  /* Summary: template strand, mRNA, chain. */
  var figSummary = card(strip(51, 16, ['TAC', 'AGA', 'CTT', 'ATT'], '#e0e7ff') + S.arrow(120, 64, 120, 100) + lab(140, 88, 'phiên mã', 'transcription', GREEN, 'start') + strip(51, 118, ['AUG', 'UCU', 'GAA', 'UAA']) + S.arrow(120, 166, 120, 202) + lab(140, 190, 'dịch mã', 'translation', GREEN, 'start') +
    link(116, 210, 238) + bead(51, 220, 'Met') + bead(127, 220, 'Ser') + bead(203, 220, 'Glu') + octagon(314, 238, 21), 276);

  /* p2: the paper of An, with nothing under the third codon. */
  var figAn = card('<rect x="20" y="14" width="360" height="136" rx="6" fill="#fffef5" stroke="#a8a29e" stroke-width="2.5"/>' + strip(51, 30, ['AUG', 'GCA', 'UGA', 'CCU']) + bead(51, 92, 'Met') + bead(127, 92, 'Ala') + '<rect x="203" y="92" width="70" height="36" rx="18" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 5"/>' + bead(279, 92, 'Pro'), 166);

  /* p5: the template triplet before and after, and two rows of the codon table. */
  function family(y, list, name) { return list.map(function (c, i) { return '<rect class="cell" x="' + (16 + 64 * i) + '" y="' + y + '" width="60" height="38" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' + same(46 + 64 * i, y + 26, c); }).join('') + S.arrow(276, y + 19, 304, y + 19) + bead(314, y + 1, name); }
  var figTable = card(lab(200, 32, 'mạch khuôn DNA', 'DNA template strand') + codon(94, 60, 'CCA', '#e0e7ff') + S.arrow(178, 80, 222, 80) + codon(236, 60, 'CCG', '#fee2e2', [2]) + '<path d="M16,120 H384" stroke="#94a3b8" stroke-width="2"/>' + lab(200, 148, 'bảng codon mRNA', 'mRNA codon table') + family(178, ['GGU', 'GGC', 'GGA', 'GGG'], 'Gly') + family(226, ['CCU', 'CCC', 'CCA', 'CCG'], 'Pro'), 280);

  KL.registerLesson({
    id: 'b9-translation-mutation',
    version: 2,
    minutes: 30,
    summary: q(
      'Tế bào đọc mRNA từng ba chữ một để làm ra protein. Đổi, thêm hay mất một chữ thì protein và tính trạng ra sao?',
      'A cell reads mRNA three letters at a time to build a protein. What happens to the protein and the trait when one letter is swapped, added or lost?'
    ),
    terms: [
      q('mã di truyền (codon)', 'genetic code (codon)'),
      q('dịch mã', 'translation'),
      q('ribosome', 'ribosome'),
      q('tRNA', 'transfer RNA (tRNA)'),
      q('chuỗi polypeptide', 'polypeptide chain'),
      q('đột biến gene', 'gene mutation'),
      q('đột biến điểm', 'point mutation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dịch mã, gene đến tính trạng', en: 'Translation, gene to trait' }, url: 'https://www.youtube.com/watch?v=ImcoAkQ3ucY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đột biến gene', en: 'Gene mutations' }, url: 'https://www.youtube.com/watch?v=Z1uFtDcg1rU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Mã di truyền', en: 'The genetic code' }, url: 'https://www.youtube.com/watch?v=guPo5HXxM0M' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem dịch mã mRNA tại ribosome (EN)', 'mRNA translation at the ribosome (EN)'), url: search('mRNA translation codons tRNA ribosome biology') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem ba dạng đột biến điểm (EN)', 'Point mutations explained (EN)'), url: search('point mutation substitution insertion deletion frameshift') }
    ],
    steps: {
      hook: {
        scenario: q('Trong quả cà chua có một protein làm ra chất GABA. Các nhà khoa học gây đột biến ở gene của protein này. Protein mới bị cụt một đoạn ở đuôi.', 'Inside a tomato, one protein makes a substance called GABA. Scientists caused a mutation in the gene for this protein. The new protein is missing a piece of its tail.'),
        prompt: q('Con đoán xem lượng GABA trong quả cà chua đột biến thế nào?', 'What do you think happens to the amount of GABA in the mutant tomato?'),
        figure: { svg: figHook, alt: q('Bên trái là quả cà chua và protein còn nguyên đuôi. Bên phải là quả cà chua có dấu hỏi và protein bị cụt đuôi.', 'Left: a tomato and its protein with a tail. Right: a tomato with a question mark and its protein without the tail.') },
        options: [
          { text: q('Nhiều hơn hẳn quả thường', 'Much more than in a usual one') },
          { text: q('Ít hơn hẳn quả thường', 'Much less than in a usual one') },
          { text: q('Không còn chút GABA nào', 'No GABA is left at all') }
        ],
        answer: 0,
        reveal: q('Quả đột biến có GABA gấp vài lần quả thường. Đoạn đuôi bị mất vốn là cái phanh của protein. Mất phanh, protein làm GABA mạnh hơn. Vì sao chỉ sửa một chỗ nhỏ trên gene mà protein lại cụt? Con thử tự gây đột biến ở phần khám phá.', 'The mutant tomato has several times more GABA. The lost tail was the brake of the protein. Without the brake it makes GABA faster. Why can one small change in a gene cut a protein short? Make some mutations yourself in the Explore part.')
      },
      explore: {
        intro: q('mRNA là một dãy chữ A, U, G, C, mỗi chữ là một nucleotide. Tế bào đọc từng ba chữ, gọi là một codon. Mỗi codon ứng với một amino acid hoặc báo dừng. Con xem bảng codon rồi đoán chuỗi amino acid mới. Mỗi đoạn chỉ tính lần đoán đầu.', 'mRNA is a row of letters A, U, G, C; each letter is one nucleotide. A cell reads three letters at a time, called a codon. Each codon stands for one amino acid or says stop. Use the codon table to predict the new amino acid chain. Only the first guess for each piece counts.'),
        widget: 'b9-translation-mutation/point-mutation',
        tasks: [
          { id: 'b9tm-t1', auto: true, text: q('Mở Thay một chữ. Đoán đúng ngay lần đầu ở 4 đoạn mRNA.', 'Open Swap a letter. Get 4 pieces of mRNA right on the first guess.') },
          { id: 'b9tm-t2', auto: true, text: q('Mở Thêm hoặc mất. Đoán đúng chuỗi mới ngay lần đầu ở 4 đoạn mRNA.', 'Open Add or lose. Guess the new chain, right the first time, for 4 pieces of mRNA.') },
          { id: 'b9tm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: thay một chữ và mất một chữ, cách nào làm đổi nhiều codon hơn, vì sao?', 'Answer for yourself, then tick: which changes more codons, swapping one letter or losing one, and why?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('mRNA được dịch thành protein', 'How mRNA becomes protein'),
            items: [
              { svg: figSize, alt: q('Bốn ô, mười sáu ô và sáu mươi tư ô vuông; hai mươi ô cần dùng được tô vàng.', 'Four, sixteen and sixty-four squares; the twenty that are needed are yellow.'),
                text: q('Có 20 loại amino acid, mRNA chỉ có 4 chữ. Ghép đôi được 16 kiểu, chưa đủ. Ghép ba được 64 kiểu.', 'There are 20 amino acids but only 4 letters. Pairs give 16 codes, too few. Triplets give 64.') },
              { svg: figCodes, alt: q('Codon AUG ứng với Met và mở đầu, UCA ứng với Ser, UGA là biển dừng.', 'Codon AUG means Met and start, UCA means Ser, UGA is a stop sign.'),
                text: q('61 codon ứng với amino acid. Ba codon UAA, UAG, UGA báo kết thúc. AUG vừa mở đầu vừa ứng với Met.', '61 codons stand for amino acids. UAA, UAG and UGA say stop. AUG means start and also stands for Met.') },
              { svg: figRibo, alt: q('Ribosome màu tím ôm lấy mRNA. Hai tRNA mang His và Phe, bộ ba đối mã GUG và AAG khớp với CAC và UUC.', 'A purple ribosome holds the mRNA. Two tRNAs carry His and Phe; anticodons GUG and AAG fit CAC and UUC.'),
                text: q('Ribosome (khối tím) trượt dọc mRNA. Mỗi tRNA mang một amino acid và có bộ ba đối mã khớp với codon.', 'The ribosome (purple) slides along the mRNA. Each tRNA carries one amino acid and has an anticodon that fits the codon.') },
              { svg: figFold, alt: q('Gặp codon UAG, chuỗi Met, His, Phe rời ra rồi cuộn lại.', 'At codon UAG the chain Met, His, Phe comes off and folds.'),
                text: q('Các amino acid nối thành chuỗi polypeptide. Gặp codon kết thúc, chuỗi rời ribosome rồi cuộn lại thành protein.', 'Amino acids join into a polypeptide chain. At a stop codon the chain leaves the ribosome and folds into a protein.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Năm 1961, Nirenberg và Matthaei cho mRNA toàn chữ U vào ống nghiệm. Chuỗi tạo ra toàn Phe, vậy UUU ứng với Phe.', 'In 1961 Nirenberg and Matthaei put mRNA made only of U into a test tube. The chain was all Phe, so UUU stands for Phe.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn tưởng mỗi chữ trên mRNA ứng với một amino acid. Phải đủ ba chữ liền nhau mới thành một codon.', 'Many people think each mRNA letter stands for one amino acid. It takes three letters in a row to make a codon.') },
          { type: 'check', question:
            {
              id: 'b9tm-c1', type: 'mcq', kind: 'explain',
              prompt: q('Giả sử có một sinh vật mà mRNA chỉ gồm 2 loại nucleotide, protein vẫn cần 20 loại amino acid. Mỗi codon của sinh vật này phải dài ít nhất bao nhiêu?', 'Suppose a living thing has only 2 kinds of nucleotide in its mRNA, but its proteins still need 20 amino acids. How long must each codon be, at least?'),
              options: [
                { text: q('5 nucleotide', '5 nucleotides'), correct: true,
                  feedback: q('2 · 2 · 2 · 2 · 2 = 32 kiểu, đã đủ cho 20 loại.', '2 · 2 · 2 · 2 · 2 = 32 codons, enough for 20.') },
                { text: q('3 nucleotide', '3 nucleotides'),
                  feedback: q('Bộ ba đủ dùng khi có 4 loại nucleotide. Ở đây mỗi vị trí chỉ có 2 cách chọn, con đếm lại số kiểu.', 'Triplets are enough with 4 kinds of nucleotide. Here each place has only 2 choices; count the codons again.') },
                { text: q('4 nucleotide', '4 nucleotides'),
                  feedback: q('2 · 2 · 2 · 2 = 16 kiểu. Con so số này với số loại amino acid cần có.', '2 · 2 · 2 · 2 = 16 codons. Compare that with the number of amino acids needed.') },
                { text: q('10 nucleotide', '10 nucleotides'),
                  feedback: q('Con đã lấy 20 chia 2. Mỗi chữ thêm vào làm số kiểu nhân lên, không phải cộng lên.', 'You divided 20 by 2. Each extra letter multiplies the number of codons; it does not add to it.') }
              ],
              explain: q('Mỗi vị trí có 2 cách chọn. Codon 4 chữ chỉ có 16 kiểu, codon 5 chữ có 32 kiểu. 32 lớn hơn 20 nên 5 là độ dài ngắn nhất đủ dùng.', 'Each place has 2 choices. Four letters give only 16 codons, five letters give 32. Since 32 is more than 20, 5 is the shortest length that works.')
            } },
          {
            type: 'chain',
            title: q('Từ gene đến tính trạng', 'From gene to trait'),
            items: [
              { svg: figFlow, alt: q('Gene, mRNA, protein bốn phần rồi hồng cầu, nối nhau bằng mũi tên.', 'A gene, mRNA, a four-part protein and a red blood cell, joined by arrows.'),
                text: q('Gene được phiên mã thành mRNA, mRNA được dịch mã thành protein. Protein làm việc trong cơ thể nên tạo ra tính trạng.', 'A gene is copied into mRNA, and mRNA is translated into protein. The protein works in the body, and that gives the trait.') },
              { svg: figEnv, alt: q('Khóm lúa xanh cao ở ruộng đủ đạm, khóm lúa vàng thấp ở ruộng thiếu đạm.', 'Tall green rice where nitrogen is enough, short yellow rice where it is low.'),
                text: q('Môi trường cũng góp phần. Cùng một giống lúa, ruộng đủ đạm lá xanh, ruộng thiếu đạm lá vàng và cây thấp.', 'The surroundings matter too. The same rice is green with enough nitrogen, but yellow and short with too little.') }
            ]
          },
          {
            type: 'chain',
            title: q('Khi gene bị đột biến', 'When a gene mutates'),
            items: [
              { svg: figTypes, alt: q('Bốn đoạn DNA: ban đầu, thay một cặp, thêm một cặp, mất một cặp.', 'Four pieces of DNA: original, one pair swapped, one pair added, one pair lost.'),
                text: q('Đột biến gene là biến đổi trong cấu trúc gene. Đột biến điểm chỉ dính tới một cặp nucleotide: thay thế, thêm hoặc mất.', 'A gene mutation is a change in the structure of a gene. A point mutation involves one base pair: swapped, added or lost.') },
              { svg: figCause, alt: q('Mặt trời chiếu tia UV vào một đoạn DNA, một cặp nucleotide bị đổi.', 'The sun sends UV rays to a piece of DNA; one base pair is changed.'),
                text: q('Đột biến xảy ra ngẫu nhiên, có khi do chép sai DNA. Tia UV, tia X, một số hoá chất làm tăng đột biến.', 'Mutations happen at random, sometimes just from a copying mistake. UV rays, X-rays and some chemicals make them more likely.') },
              { svg: figThree, alt: q('UUA đổi một chữ thành UUG vẫn là Leu, thành UCA là Ser, thành UAA là biển dừng.', 'UUA with one letter swapped: UUG is still Leu, UCA is Ser, UAA is a stop sign.'),
                text: q('Thay một cặp chỉ chạm tới một codon. Codon mới có thể cùng nghĩa, đổi amino acid hoặc báo dừng sớm.', 'Swapping one pair touches only one codon. The new codon may mean the same, change the amino acid or say stop early.') },
              { svg: figShift, alt: q('Sau khi mất chữ thứ tư, CAC và GUA thành ACG và UAU, His và Val thành Thr và Tyr.', 'After the fourth letter is lost, CAC and GUA become ACG and UAU; His and Val become Thr and Tyr.'),
                text: q('Thêm hay mất một cặp thì các chữ phía sau dồn đi. Khung đọc lệch từ chỗ đó trở đi.', 'When one pair is added or lost, the letters after it move along. The reading frame is shifted from there on.') },
              { svg: figSickle, alt: q('GAG, Glu và hồng cầu hình đĩa; GUG, Val và hồng cầu hình liềm.', 'GAG, Glu and a disc-shaped red cell; GUG, Val and a sickle-shaped red cell.'),
                text: q('Ở allele hồng cầu hình liềm, GAG thành GUG, Glu thành Val. Các hemoglobin dính nhau, hồng cầu cong như lưỡi liềm.', 'In the sickle-cell allele, GAG becomes GUG and Glu becomes Val. Haemoglobin sticks together and red cells bend like a sickle.') },
              { svg: figRice, alt: q('Ba khóm lúa xanh tốt trên ruộng nhiễm mặn.', 'Three healthy rice plants in a salty field.'),
                text: q('Có đột biến giúp ích cho người trồng. VND95-20 và CM5 là các giống lúa đột biến chịu được đất mặn.', 'Some mutations help growers. VND95-20 and CM5 are mutant rice varieties that can live in salty soil.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nghe “đột biến” nhiều người nghĩ ngay tới bệnh. Thật ra nhiều đột biến trung tính, một số có hại, một ít có lợi.', '“Mutation” makes many people think of disease. In fact many mutations are neutral, some are harmful and a few are helpful.') },
          { type: 'callout', kind: 'real', text: q('Người bệnh hồng cầu hình liềm thường nhận allele này từ cả bố và mẹ. Mang một allele thường không có triệu chứng. Đây không phải lỗi của ai.', 'People with sickle-cell disease usually got this allele from both parents. One copy usually gives no symptoms. It is nobody’s fault.') },
          { type: 'callout', kind: 'warning', text: q('Từ 10 giờ đến 16 giờ, con tìm bóng râm, đội mũ rộng vành, mặc áo dài tay. Chỉ chụp X-quang khi bác sĩ yêu cầu.', 'From 10 a.m. to 4 p.m., stay in the shade, wear a wide hat and long sleeves. Have X-rays only when a doctor asks for them.') },
          { type: 'check', question:
            {
              id: 'b9tm-c2', type: 'mcq', kind: 'explain',
              prompt: q('Một gene mất 3 cặp nucleotide liền nhau, vừa trọn một codon. Vì sao thường ít gây rối hơn khi chỉ mất 1 cặp?', 'A gene loses 3 base pairs in a row, exactly one codon. Why does this often do less damage than losing only 1 pair?'),
              options: [
                { text: q('Các codon phía sau vẫn được đọc đúng nhóm cũ', 'The codons after it are still read in the same groups'), correct: true,
                  feedback: q('Mất trọn một nhóm ba thì ranh giới các nhóm sau không xê dịch.', 'With one whole group gone, the borders of the later groups do not move.') },
                { text: q('Ribosome tự thêm lại ba chữ đã bị mất trên mRNA', 'The ribosome puts the three lost letters back in the mRNA'),
                  feedback: q('Ribosome chỉ đọc mRNA, không sửa chữ trên đó.', 'A ribosome only reads the mRNA; it does not repair the letters.') },
                { text: q('Chuỗi polypeptide vẫn có đủ số amino acid', 'The polypeptide still has the full number of amino acids'),
                  feedback: q('Con đếm lại xem mất một codon thì chuỗi còn dài như trước không.', 'Count again: with one codon gone, is the chain as long as before?') },
                { text: q('Mất càng nhiều cặp thì hậu quả càng nhẹ', 'The more pairs are lost, the milder the effect'),
                  feedback: q('Con thử với 4 cặp: chia lại nhóm ba xem phần sau có còn như cũ không.', 'Try it with 4 pairs: make groups of three again and look at what follows.') }
              ],
              explain: q('Mất 3 cặp làm chuỗi thiếu một amino acid, phần sau vẫn đúng. Mất 1 cặp làm lệch cả phần sau. Tuy vậy, nếu amino acid bị thiếu rất quan trọng thì protein vẫn có thể hỏng.', 'Losing 3 pairs removes one amino acid and the rest stays right. Losing 1 pair shifts everything after it. Still, if the missing amino acid is a key one, the protein can fail.')
            } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạch khuôn DNA phiên mã thành mRNA, mRNA dịch mã thành chuỗi Met, Ser, Glu rồi dừng.', 'A DNA template strand is copied into mRNA; the mRNA is translated into Met, Ser, Glu, then stop.') },
        keyPoints: [
          { svg: figCodes, alt: q('Codon mở đầu, codon của Ser và codon kết thúc', 'A start codon, a codon for Ser and a stop codon'), text: q('64 codon gồm 61 codon ứng với amino acid và 3 codon kết thúc.', 'Of 64 codons, 61 stand for amino acids and 3 say stop.') },
          { svg: figRibo, alt: q('Ribosome và hai tRNA trên mRNA', 'A ribosome and two tRNAs on mRNA'), text: q('Ribosome đọc mRNA, tRNA mang amino acid tới để nối thành chuỗi.', 'Ribosomes read mRNA; tRNA brings amino acids to build the chain.') },
          { svg: figFlow, alt: q('Gene, mRNA, protein và hồng cầu', 'Gene, mRNA, protein and a red blood cell'), text: q('Gene → mRNA → protein → tính trạng. Môi trường cũng góp phần.', 'Gene → mRNA → protein → trait. The surroundings also matter.') },
          { svg: figTypes, alt: q('Ba dạng đột biến điểm', 'Three kinds of point mutation'), text: q('Đột biến điểm là thay thế, thêm hoặc mất một cặp nucleotide.', 'Point mutations: one base pair swapped, added or lost.') },
          { svg: figRice, alt: q('Lúa đột biến trên ruộng mặn', 'Mutant rice in a salty field'), text: q('Đột biến gene có thể trung tính, có hại hoặc có lợi.', 'Gene mutations can be neutral, harmful or helpful.') }
        ],
        links: [
          { lesson: 'b9-dna-gene',
            note: q('Ở bài về DNA con đã học phiên mã. Mạch khuôn đổi một chữ thì chữ tương ứng trên mRNA cũng đổi theo.', 'You learned transcription in the lesson on DNA. When one letter of the template strand changes, the matching mRNA letter changes too.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9tm-p1', type: 'mcq', kind: 'compute',
            prompt: q('Tính từ codon mở đầu tới hết codon kết thúc, một mRNA dài 456 nucleotide. Chuỗi polypeptide vừa dịch mã xong có bao nhiêu amino acid?', 'From the start codon to the end of the stop codon, an mRNA is 456 nucleotides long. How many amino acids are in the chain just after translation?'),
            options: [
              { text: q('151 amino acid', '151 amino acids'), correct: true,
                feedback: q('456 : 3 = 152 codon, bớt codon kết thúc.', '456 : 3 = 152 codons, minus the stop codon.') },
              { text: q('152 amino acid', '152 amino acids'),
                feedback: q('Con đã đếm mọi codon. Có phải codon nào cũng mang tới một amino acid không?', 'You counted every codon. Does every codon bring an amino acid?') },
              { text: q('150 amino acid', '150 amino acids'),
                feedback: q('Con đã bớt cả AUG. Con xem lại AUG có ứng với amino acid nào không.', 'You also took away AUG. Check whether AUG stands for an amino acid.') },
              { text: q('456 amino acid', '456 amino acids'),
                feedback: q('Con đang tính mỗi chữ một amino acid. Ribosome đọc mấy chữ một lần?', 'You gave one amino acid to each letter. How many letters does a ribosome read at a time?') }
            ],
            explain: q('456 : 3 = 152 codon. Codon cuối chỉ báo kết thúc nên còn 152 − 1 = 151 amino acid. AUG vẫn được tính vì ứng với Met.', '456 : 3 = 152 codons. The last one only says stop, so 152 − 1 = 151 amino acids. AUG counts because it stands for Met.')
          },
          {
            id: 'b9tm-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: figAn, alt: q('Bài của An: dưới AUG ghi Met, dưới GCA ghi Ala, dưới UGA để trống, dưới CCU ghi Pro.', 'An’s paper: Met under AUG, Ala under GCA, nothing under UGA, Pro under CCU.') },
            prompt: q('An dịch đoạn mRNA AUG-GCA-UGA-CCU từ trái sang phải thành chuỗi Met – Ala – Pro. Bảng codon ghi GCA là Ala, CCU là Pro. Bài của An sai ở đâu?', 'An translates the mRNA AUG-GCA-UGA-CCU from left to right as Met – Ala – Pro. The codon table says GCA is Ala and CCU is Pro. Where is the mistake?'),
            options: [
              { text: q('An dịch tiếp sau một codon kết thúc', 'An went on after a stop codon'), correct: true,
                feedback: q('Ribosome đã nhả chuỗi ở UGA nên không tới được CCU.', 'The ribosome lets the chain go at UGA and never reaches CCU.') },
              { text: q('An viết Met trong khi AUG chỉ để mở đầu', 'An wrote Met although AUG is only a start sign'),
                feedback: q('AUG làm hai việc một lúc. Con xem lại hình các loại codon.', 'AUG does two jobs at once. Look again at the picture of the kinds of codon.') },
              { text: q('An gộp ba chữ trong khi phải đọc từng chữ', 'An grouped three letters instead of reading one by one'),
                feedback: q('Bảng codon có 64 kiểu, kiểu nào cũng gồm ba chữ.', 'The table has 64 codons, and each one has three letters.') },
              { text: q('An dịch từ mRNA trong khi phải dịch từ DNA', 'An used mRNA, but translation reads DNA directly'),
                feedback: q('Con nhớ lại ribosome trượt dọc theo phân tử nào.', 'Remember which molecule the ribosome slides along.') }
            ],
            explain: q('UGA là codon kết thúc. Chuỗi đúng chỉ có Met – Ala, phần CCU phía sau không được dịch.', 'UGA is a stop codon. The right chain is only Met – Ala; the CCU after it is not translated.')
          },
          {
            id: 'b9tm-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Hai allele đột biến của cùng một gene. Allele M mất 1 cặp nucleotide ở gần đầu vùng mã hoá, allele N mất 1 cặp ở gần cuối. Protein nào thường khác bản gốc nhiều hơn?', 'Two mutant alleles come from the same gene. Allele M lost 1 base pair near the start of the coding part, allele N lost 1 pair near the end. Which protein usually differs more from the original?'),
            options: [
              { text: q('Protein do allele M tạo ra', 'The protein made from allele M'), correct: true,
                feedback: q('Phần nằm sau chỗ mất ở allele M dài hơn nhiều.', 'Much more of allele M lies after the lost pair.') },
              { text: q('Protein do allele N tạo ra', 'The protein made from allele N'),
                feedback: q('Con đánh dấu chỗ mất rồi xem phần nào của mRNA bị chia nhóm lại.', 'Mark the lost pair, then see which part of the mRNA is grouped anew.') },
              { text: q('Hai protein khác bản gốc như nhau', 'Both proteins differ equally'),
                feedback: q('Số cặp mất bằng nhau, nhưng số codon bị ảnh hưởng thì sao?', 'The same number of pairs is lost, but what about the number of codons affected?') },
              { text: q('Hai protein vẫn y như bản gốc', 'Both stay just like the original'),
                feedback: q('Con thử bỏ một chữ trong một dãy rồi chia lại nhóm ba.', 'Take one letter out of a row and make groups of three again.') }
            ],
            explain: q('Khung đọc lệch từ chỗ mất trở đi. Ở allele M gần như cả chuỗi bị đọc sai, ở allele N phần lớn chuỗi vẫn đúng.', 'The frame is shifted from the lost pair onwards. In allele M almost the whole chain is misread; in allele N most of it is still right.')
          },
          {
            id: 'b9tm-p4', type: 'mcq', kind: 'explain',
            prompt: q('Trên một tRNA đang mang Cys, các nhà khoa học đổi Cys thành Ala, còn bộ ba đối mã giữ nguyên. Trong ống nghiệm chỉ tRNA này nhận codon của Cys. Khi ribosome đọc codon đó thì sao?', 'On a tRNA carrying Cys, scientists turned the Cys into Ala and left the anticodon as it was. In the test tube only this tRNA fits the codon for Cys. What happens when a ribosome reads that codon?'),
            options: [
              { text: q('Ala được nối vào chuỗi polypeptide', 'Ala is added to the polypeptide'), correct: true,
                feedback: q('Codon chỉ khớp với bộ ba đối mã, còn tRNA mang gì thì nối nấy.', 'A codon only fits the anticodon; whatever the tRNA carries is added.') },
              { text: q('Cys vẫn được nối vào chuỗi', 'Cys is still added to the chain'),
                feedback: q('Con xem lúc này trên tRNA còn Cys không.', 'Check whether there is any Cys left on that tRNA.') },
              { text: q('Ribosome dừng lại và nhả chuỗi ra', 'The ribosome stops and drops the chain'),
                feedback: q('Việc nhả chuỗi xảy ra ở loại codon nào?', 'At which kind of codon is the chain released?') },
              { text: q('Codon đó tự đổi thành codon của Ala', 'That codon turns into a codon for Ala'),
                feedback: q('Dịch mã chỉ đọc mRNA, chữ trên mRNA không đổi.', 'Translation only reads the mRNA; its letters do not change.') }
            ],
            explain: q('Thí nghiệm này làm thật năm 1962. Bộ ba đối mã quyết định tRNA vào codon nào, ribosome không kiểm tra amino acid tRNA đang mang.', 'This was really done in 1962. The anticodon decides which codon a tRNA goes to; the ribosome does not check the amino acid it carries.')
          },
          {
            id: 'b9tm-p5', type: 'mcq', kind: 'connect',
            figure: { svg: figTable, alt: q('Trên mạch khuôn DNA, CCA đổi thành CCG. Bảng codon có một hàng của Gly và một hàng của Pro.', 'On the DNA template strand CCA changes to CCG. The codon table has one row for Gly and one for Pro.') },
            prompt: q('Ở bài về DNA con đã học phiên mã. Một đột biến đổi bộ ba CCA trên mạch khuôn DNA thành CCG. Con dùng bảng trong hình. Codon mRNA và amino acid đổi thế nào?', 'You learned transcription in the lesson on DNA. A mutation changes the triplet CCA on the DNA template strand to CCG. Use the table in the picture. What happens to the mRNA codon and the amino acid?'),
            options: [
              { text: q('GGU thành GGC, vẫn là Gly', 'GGU becomes GGC, still Gly'), correct: true,
                feedback: q('Chữ thứ ba đổi nhưng cả bốn codon GG… đều cùng nghĩa.', 'The third letter changes, but all four GG… codons mean the same.') },
              { text: q('GGT thành GGC, vẫn là Gly', 'GGT becomes GGC, still Gly'),
                feedback: q('Con tìm chữ T trong bảng codon mRNA xem có không.', 'Look for the letter T in the mRNA codon table.') },
              { text: q('CCA thành CCG, vẫn là Pro', 'CCA becomes CCG, still Pro'),
                feedback: q('Đó là chữ trên mạch khuôn DNA. mRNA phải ghép bổ sung với mạch này.', 'Those are the letters of the DNA template. The mRNA must pair with them.') },
              { text: q('GGA thành GGG, vẫn là Gly', 'GGA becomes GGG, still Gly'),
                feedback: q('Hai chữ đầu đúng rồi. Con ghép lại chữ thứ ba theo nguyên tắc bổ sung.', 'The first two letters are right. Pair the third one again.') }
            ],
            explain: q('C ghép với G, A ghép với U, G ghép với C. Vậy GGU thành GGC. Cả hai đều ứng với Gly nên protein không đổi. Đây là một đột biến trung tính.', 'C pairs with G, A with U, G with C. So GGU becomes GGC. Both stand for Gly and the protein stays the same. This mutation is neutral.')
          },
          {
            id: 'b9tm-p6', type: 'mcq', kind: 'explain',
            prompt: q('Cô Lan giâm một cành của cây cẩm tú cầu hoa xanh lam sang chậu đất khác, ít chua hơn. Cành lớn lên cho hoa màu hồng. Kết luận nào đúng?', 'Lan takes a cutting from a hydrangea with blue flowers and plants it in another soil, less acidic than before. The new plant has pink flowers. Which conclusion is right?'),
            options: [
              { text: q('Kiểu gene vẫn vậy, đất làm màu hoa khác đi', 'The genotype is the same; the soil changed the colour'), correct: true,
                feedback: q('Cành giâm mang nguyên bộ gene của cây cũ.', 'A cutting has all the genes of the old plant.') },
              { text: q('Đất mới đã gây đột biến ở gene màu hoa', 'The new soil caused a mutation in the colour gene'),
                feedback: q('Con thử nghĩ xem đem cành này trồng lại đất cũ thì hoa sẽ ra màu gì.', 'Think about what colour it would be if you moved it back to the old soil.') },
              { text: q('Màu hoa do đất tạo ra, gene không góp gì', 'Soil alone makes the colour; genes do nothing'),
                feedback: q('Nhiều loài hoa khác trồng ở đúng loại đất đó lại không đổi màu.', 'Many other flowers in the same soil do not change colour.') },
              { text: q('Cành giâm đã nhận thêm gene mới từ đất', 'The cutting took up new genes from the soil'),
                feedback: q('Rễ hút nước và chất khoáng, không hút gene.', 'Roots take in water and minerals, not genes.') }
            ],
            explain: q('Gene cho cây khả năng tạo chất màu, còn đất chua hay không quyết định chất màu ấy hiện lam hay hồng. Tính trạng là kết quả của cả gene và môi trường.', 'Genes let the plant make the pigment; the acidity of the soil decides whether it looks blue or pink. A trait comes from both genes and surroundings.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn giống lúa, giữ an toàn trong bếp và giải thích một đột biến.', 'Use what you have learned to choose rice plants, stay safe in the kitchen and explain a mutation.'),
        mission: q('Con viết một dãy từ có ba chữ cái, ví dụ CON CUA ĐEN. Xoá một chữ cái ở từ đầu rồi chia lại từng nhóm ba. Đố cả nhà đọc được, rồi giải thích vì sao đột biến mất một cặp làm lệch khung đọc.', 'Write a row of three-letter words, such as THE CAT SAT. Rub out one letter in the first word and make groups of three again. Ask your family to read it, then explain how losing one base pair shifts the reading frame.'),
        questions: [
          {
            id: 'b9tm-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử một nhóm chiếu tia gamma vào 10 000 hạt lúa để tìm giống chịu mặn, rồi gieo thành cây. Bước tiếp theo nào hợp lí nhất?', 'Suppose a team treats 10,000 rice seeds with gamma rays, looking for a variety that can stand salt, and grows the plants. Which next step makes the most sense?'),
            options: [
              { text: q('Trồng thử trên đất mặn, giữ lại cây sống khoẻ', 'Test the plants in salty soil and keep the strong ones'), correct: true,
                feedback: q('Phải thử mới biết cây nào mang đột biến cần tìm.', 'Only a test shows which plants carry the mutation they want.') },
              { text: q('Lấy hạt mọi cây, vì cây nào cũng đã chịu mặn', 'Keep seeds from all plants, as all can now stand salt'),
                feedback: q('Tia gamma đâu biết người ta cần tính trạng nào.', 'Gamma rays do not know which trait people want.') },
              { text: q('Chiếu thêm nhiều lần tới khi gene chịu mặn hiện ra', 'Add more rays until the salt gene has to appear'),
                feedback: q('Thêm tia là thêm đột biến ở chỗ bất kì, cây còn dễ chết hơn.', 'More rays mean more mutations anywhere, and more plants die.') },
              { text: q('Bỏ hết các cây, vì cây đột biến thì luôn yếu', 'Throw all plants away, as mutants are always weak'),
                feedback: q('Con nhớ lại các giống lúa trong phần giải thích.', 'Remember the rice varieties in the explanation part.') }
            ],
            explain: q('Đột biến ngẫu nhiên, phần lớn không giúp gì hoặc có hại. Người chọn giống phải trồng thử rất nhiều cây, chọn cây tốt qua nhiều vụ.', 'Mutations are random; most do not help or are harmful. Breeders test very many plants and choose good ones over many seasons.')
          },
          {
            id: 'b9tm-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Một số nấm mốc trên lạc tạo ra aflatoxin, chất có thể làm hỏng DNA. Con thấy vài hạt lạc đã mốc xanh. Nên làm gì với những hạt đó?', 'Some moulds on peanuts make aflatoxin, a substance that can damage DNA. You find a few peanuts with green mould. What should you do with those peanuts?'),
            options: [
              { text: q('Bỏ đi, không ăn và cũng không cho gà ăn', 'Throw them away and do not feed them to chickens'), correct: true,
                feedback: q('Mốc ăn sâu vào trong hạt nên không gỡ sạch được.', 'Mould grows deep into the nut and cannot be cleaned off.') },
              { text: q('Rang thật kĩ ở lửa to rồi ăn bình thường', 'Roast them well on high heat, then eat them'),
                feedback: q('Rang giết được nấm mốc, nhưng aflatoxin chịu nhiệt nên vẫn còn lại.', 'Roasting kills the mould, but aflatoxin stands heat and some is left.') },
              { text: q('Rửa sạch lớp mốc, để ráo rồi đem nấu xôi', 'Wash off the mould, dry them and cook them with rice'),
                feedback: q('Lớp mốc nhìn thấy chỉ là phần bên ngoài.', 'The mould you can see is only the outside part.') },
              { text: q('Phơi nắng cho lớp mốc khô rồi cất ăn dần', 'Dry the mould in the sun and store them to eat later'),
                feedback: q('Mốc khô đi nhưng chất độc đã tạo ra thì không bay mất.', 'The mould dries, but the poison already made does not go away.') }
            ],
            explain: q('Aflatoxin là một chất gây đột biến và có thể gây ung thư gan. Con bỏ hạt mốc, hạt đổi màu, hạt teo. Lạc mới mua thì cất chỗ khô, mát và không để quá lâu.', 'Aflatoxin causes mutations and can cause liver cancer. Throw away mouldy, discoloured or shrivelled nuts. Keep fresh peanuts dry and cool, and not for too long.')
          },
          {
            id: 'b9tm-a3', type: 'open', kind: 'explain',
            prompt: q('Cùng là thay một cặp nucleotide, có khi tính trạng đổi, có khi không. Con giải thích cả hai trường hợp, đi từ gene tới mRNA, protein và tính trạng.', 'Swapping one base pair sometimes changes a trait and sometimes does not. Explain both cases, going from gene to mRNA, protein and trait.'),
            points: [
              q('Gene đổi một cặp thì khi phiên mã, một codon trên mRNA đổi theo.', 'One pair changes in the gene, so one codon changes in the mRNA.'),
              q('Codon mới ứng với amino acid khác, protein làm việc khác đi, tính trạng có thể đổi.', 'The new codon stands for another amino acid, the protein works differently, and the trait may change.'),
              q('Codon mới cùng nghĩa với codon cũ thì protein và tính trạng giữ nguyên.', 'If the new codon means the same as the old one, the protein and the trait stay the same.')
            ],
            model: q('Thay một cặp trên gene làm một codon trên mRNA đổi. Nếu codon mới ứng với amino acid khác thì protein có thể đổi hình dạng và làm việc khác đi, tính trạng đổi theo, như ở hồng cầu hình liềm. Nếu codon mới vẫn ứng với amino acid cũ thì protein y như trước, tính trạng không đổi.', 'Swapping one pair in the gene changes one codon in the mRNA. If the new codon stands for another amino acid, the protein may change shape and work differently, and the trait changes, as in sickle cells. If the new codon still stands for the old amino acid, the protein is the same and so is the trait.'),
            explain: q('Bài làm tốt có đủ bốn mắt xích và nói được vì sao có codon đổi mà amino acid không đổi.', 'A good answer has all four links and says why a codon can change while the amino acid does not.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9tm-r1', front: q('Mã di truyền gồm bao nhiêu codon và mã hoá bao nhiêu amino acid?', 'How many codons are in the genetic code and how many amino acids do they code?'), back: q('64 codon (4³): 61 codon mã hoá 20 loại amino acid và 3 codon kết thúc (UAA, UAG, UGA).', '64 codons (4³): 61 code for 20 amino acids and 3 are stop codons (UAA, UAG, UGA).') },
          { id: 'b9tm-r2', front: q('Codon AUG có vai trò gì đặc biệt?', 'What special role does codon AUG have?'), back: q('AUG vừa là mã mở đầu dịch mã vừa mã hoá amino acid methionine (Met).', 'AUG both starts translation and codes for methionine (Met).') },
          { id: 'b9tm-r3', front: q('Dịch mã diễn ra ở đâu và tạo sản phẩm nào?', 'Where does translation happen and what does it build?'), back: q('Diễn ra tại ribosome với khuôn mRNA và tRNA, tổng hợp chuỗi polypeptide.', 'Occurs at ribosomes using mRNA and tRNA to synthesize a polypeptide chain.') },
          { id: 'b9tm-r4', front: q('Viết sơ đồ mối quan hệ từ gene đến tính trạng?', 'What is the flow from gene to trait?'), back: q('Gene (DNA) —phiên mã→ mRNA —dịch mã→ Protein → Tính trạng (chịu tác động môi trường).', 'Gene (DNA) —transcription→ mRNA —translation→ Protein → Trait (shaped by environment).') },
          { id: 'b9tm-r5', front: q('Kể tên 3 dạng đột biến điểm ở gene?', 'Name the 3 types of point mutations?'), back: q('Mất 1 cặp nucleotide, thêm 1 cặp nucleotide và thay thế 1 cặp nucleotide.', 'Deletion, insertion, and substitution of 1 nucleotide pair.') },
          { id: 'b9tm-r6', front: q('Đột biến gene luôn có hại đúng hay sai?', 'Are gene mutations always harmful?'), back: q('Sai. Đột biến có thể có hại, trung tính hoặc có lợi (như lúa CM5, cà chua giàu GABA).', 'False. Mutations can be harmful, neutral, or beneficial (CM5 rice, high-GABA tomatoes).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

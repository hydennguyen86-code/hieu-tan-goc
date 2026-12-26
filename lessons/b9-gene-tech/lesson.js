/* Lesson: b9-gene-tech — Đưa gene sang loài khác: làm thế nào, có nên không? (KHTN 9, Bài 48; bài viết mới, hình tự vẽ). */
/* Nguồn, đọc ngày 2026-12-26 (mục ghi "trích đoạn" là chỉ đọc phần trích của trang):
 * 1. Cắt, nối, đưa vào vi khuẩn, chọn bằng kháng sinh; plasmid có thể khép lại mà không có gene; người và vi khuẩn dùng chung mã di truyền:
 *    Khan Academy, "Overview: DNA cloning", https://en.khanacademy.org/science/ap-biology/gene-expression-and-regulation/biotechnology/a/overview-dna-cloning ;
 *    OpenStax, Microbiology 12.1, https://openstax.org/books/microbiology/pages/12-1-microbes-and-the-tools-of-genetic-engineering ;
 *    NCBI Bookshelf, Brown, Genomes, "Studying DNA" (chỉ một phần rất nhỏ tế bào nhận plasmid), https://www.ncbi.nlm.nih.gov/books/NBK21129/ (trích đoạn cả ba).
 * 2. Insulin: FDA, "100 Years of Insulin" (năm 1981: 1 pound insulin cần tuyến của 23 500 con vật; duyệt Humulin 28/10/1982),
 *    https://web.archive.org/web/20220705152640/https:/www.fda.gov/about-fda/fda-history-exhibits/100-years-insulin ; Riggs, Endocrine Reviews 42 (2021) 374–380,
 *    https://pmc.ncbi.nlm.nih.gov/articles/PMC8152450/ (hai chuỗi A, B làm riêng rồi ghép; gene do người ghép từ hoá chất theo bảng mã) (trích đoạn).
 * 3. Gene lan theo phấn: Watrud và cs., PNAS 101 (2004) 14533–14538, https://www.pnas.org/doi/10.1073/pnas.0405154101 (cỏ Agrostis, bang Oregon, 2003: cây mọc sẵn
 *    cách ruộng tới 14 km, cây đặt thử tới 21 km) (trích đoạn).
 * 4. WHO, "Food, genetically modified", https://www.who.int/news-room/questions-and-answers/item/food-genetically-modified (đánh giá từng trường hợp; độc, dị ứng, gene ổn định).
 * 5. Ghi nhãn, xác nhận: Nghị định 15/2018/NĐ-CP, Điều 9 và Điều 10 (trên 5% tổng nguyên liệu; các trường hợp miễn),
 *    https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2018/2/25858/21320-1-2018375-37615-2018-nd-cp.pdf . Nghị định 46/2026/NĐ-CP (cũng mức 5%) đang tạm ngưng;
 *    Nghị quyết 15/2026/NQ-CP ngày 6/4/2026 cho Nghị định 15/2018 áp dụng tiếp tới khi luật mới có hiệu lực:
 *    https://baochinhphu.vn/tiep-tuc-ap-dung-nghi-dinh-15-2018-nd-cp-ve-an-toan-thuc-pham-cho-den-khi-co-quy-dinh-moi-102260408123934123.htm . Cần xem lại khi có Luật An toàn thực phẩm sửa đổi.
 * 6. Đặc điểm di truyền là dữ liệu cá nhân nhạy cảm: Nghị định 356/2025/NĐ-CP, Điều 4 khoản 1 điểm đ, hiệu lực 1/1/2026,
 *    https://congbao.cdnchinhphu.vn/180507251028987904/2026/1/17/356signed-1768638052103952849513.pdf ; Luật 91/2025/QH15, Điều 9 và Điều 24. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  function q(vi, en) { return { vi: vi, en: en }; }
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#166534', ORANGE = '#f97316', LINE = '#334155';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill) { return lab(x, y, s, s, fill); }

  /* ---- DNA letters: one row of cells, 28 wide ---- */
  function row(x, y, letters, fill, cls) {
    return letters.split('').map(function (c, i) {
      return '<rect class="' + (cls || 'base') + '" data-b="' + c + '" x="' + (x + 28 * i) + '" y="' + y + '" width="28" height="30" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>' + same(x + 28 * i + 14, y + 22, c);
    }).join('');
  }
  var SKY = '#dbeafe', PEACH = '#fed7aa';
  /* A plasmid ring; gap or gene (orange arc) at the top; r: green arc = resistance gene. */
  function arc(cx, cy, r, a0, a1, color, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + S.arcPath(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>'; }
  function ring(cx, cy, r, w, gene, open) {
    return arc(cx, cy, r, 125, 270, BLUE, w) + arc(cx, cy, r, 270, 415, BLUE, w) + (open ? '' : arc(cx, cy, r, 55, 125, gene ? ORANGE : BLUE, w, gene ? 'gene' : '')) + arc(cx, cy, r, 235, 305, '#22c55e', w, 'resist');
  }
  function bacterium(cx, cy, w, h, inside) {
    return '<rect class="cell" x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + (inside || '');
  }
  function bug(cx, cy, has) { return bacterium(cx, cy, 58, 32, has ? ring(cx, cy, 10, 4, true) : ''); }
  function plate(cx, cy, r, dots) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 8) + '" fill="#fecdd3" stroke="#be123c" stroke-width="2"/>' +
      dots.map(function (p) { return '<circle class="colony" cx="' + (cx + p[0] * r) + '" cy="' + (cy + p[1] * r) + '" r="' + r * 0.09 + '" fill="#fef08a" stroke="#a16207" stroke-width="2"/>'; }).join('');
  }
  var DOTS = [[-0.4, -0.3], [0.3, -0.45], [0.05, 0.1], [0.5, 0.2], [-0.25, 0.5]];
  function tank(x, y, w, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/><rect x="' + (x + 5) + '" y="' + (y + h * 0.3) + '" width="' + (w - 10) + '" height="' + (h * 0.7 - 5) + '" rx="10" fill="#fef9c3"/>';
    for (var i = 0; i < 9; i++) s += '<ellipse cx="' + (x + w * (0.24 + 0.26 * (i % 3))) + '" cy="' + (y + h * (0.46 + 0.18 * Math.floor(i / 3))) + '" rx="' + w * 0.08 + '" ry="' + h * 0.035 + '" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>';
    return s + '<path d="M' + (x + w / 2) + ',' + y + ' v-14 M' + (x + w / 2 - 14) + ',' + (y - 14) + ' h28" stroke="' + LINE + '" stroke-width="4"/>';
  }
  function vial(cx, y, fill) { return '<rect x="' + (cx - 12) + '" y="' + y + '" width="24" height="12" rx="3" fill="#64748b"/><rect x="' + (cx - 20) + '" y="' + (y + 12) + '" width="40" height="52" rx="7" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (cx - 17) + '" y="' + (y + 32) + '" width="34" height="29" rx="5" fill="' + (fill || '#a5f3fc') + '"/>'; }

  /* Hook: a piece of DNA goes into a bacterium; what comes out? */
  function strand(x, y, n, color) { var s = ''; for (var i = 0; i < n; i++) s += '<path d="M' + (x + 14 * i + 7) + ',' + y + ' v26" stroke="#94a3b8" stroke-width="3"/>'; return s + '<path d="M' + x + ',' + y + ' h' + 14 * n + ' M' + x + ',' + (y + 26) + ' h' + 14 * n + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/>'; }
  var figHook = card(strand(30, 72, 6, ORANGE) + S.arrow(128, 85, 160, 85) + bacterium(226, 85, 112, 72, '<path d="M186,92 q12,-22 24,-6 q10,16 22,-4 q12,-18 24,2 q6,10 14,2" fill="none" stroke="' + BLUE + '" stroke-width="5"/>') + S.arrow(292, 85, 322, 85) + '<circle cx="354" cy="85" r="24" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + same(354, 93, '?', RED) +
    lab(98, 156, 'gene insulin', 'insulin gene', '#c2410c') + lab(260, 156, 'vi khuẩn', 'bacterium'), 190);

  /* Three species, one alphabet. */
  function letters(x, y) { return 'ATGC'.split('').map(function (c, i) { return '<rect class="letter" x="' + (x + 28 * i) + '" y="' + y + '" width="28" height="30" fill="' + ['#fef08a', '#bfdbfe', '#fecaca', '#bbf7d0'][i] + '" stroke="' + LINE + '" stroke-width="2"/>' + same(x + 28 * i + 14, y + 22, c); }).join(''); }
  function human(cx, cy) { return '<path d="M' + (cx - 32) + ',' + (cy + 44) + ' q0,-34 32,-34 q32,0 32,34 z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + (cy - 10) + '" r="20" fill="#fde2c4" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (cx - 19) + ',' + (cy - 14) + ' q19,-30 38,0" fill="#1f2937"/>'; }
  function flower(cx, cy) { return '<path d="M' + cx + ',' + (cy + 44) + ' V' + cy + ' M' + cx + ',' + (cy + 30) + ' q24,-4 28,-20" fill="none" stroke="#15803d" stroke-width="5"/>' + [0, 72, 144, 216, 288].map(function (a) { var p = S.polar(cx, cy - 10, 15, a + 90); return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="10" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>'; }).join('') + '<circle cx="' + cx + '" cy="' + (cy - 10) + '" r="8" fill="#facc15"/>'; }
  var figLetters = card(human(72, 62) + flower(200, 62) + bacterium(328, 68, 100, 56, ring(328, 68, 16, 5)) + [16, 144, 272].map(function (x) { return letters(x, 126); }).join('') + lab(200, 190, 'cùng bốn chữ DNA', 'the same four DNA letters'), 222);

  /* The same codon in a human cell and in a bacterium. */
  function word(x, y, w) { return '<rect class="codon" data-c="' + w + '" x="' + x + '" y="' + y + '" width="76" height="38" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>' + same(x + 38, y + 26, w); }
  function bead(x, y, a) { return '<rect class="bead" data-a="' + a + '" x="' + x + '" y="' + y + '" width="76" height="38" rx="19" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' + same(x + 38, y + 26, a); }
  var figCode = card('<ellipse cx="102" cy="96" rx="86" ry="80" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' + bacterium(298, 96, 172, 160) + [64, 260].map(function (x) { return word(x, 42, 'GAA') + S.arrow(x + 38, 84, x + 38, 106) + bead(x, 112, 'GLU'); }).join('') +
    lab(102, 206, 'tế bào người', 'human cell') + lab(298, 206, 'vi khuẩn', 'bacterium'), 238);

  /* EcoRI: G^AATTC. Staggered cut, then two pieces with hanging letters. */
  var figCut = card(row(116, 24, 'GAATTC', SKY) + row(116, 54, 'CTTAAG', SKY) + '<path class="cut" d="M144,12 V54 H256 V96" fill="none" stroke="' + RED + '" stroke-width="5"/>' + S.arrow(200, 104, 200, 128) +
    row(51, 140, 'G', SKY) + row(51, 170, 'CTTAA', SKY) + row(209, 140, 'AATTC', SKY) + row(321, 170, 'G', SKY) + lab(200, 232, 'đầu lẻ', 'sticky ends', RED), 262);

  /* An open plasmid and a gene, then the joined ring. */
  var figJoin = card(ring(88, 118, 56, 13, false, true) + strandGene(88, 34) + S.arrow(170, 110, 226, 110) + ring(306, 118, 56, 13, true) + same(88, 212, 'PLASMID', BLUE) + lab(306, 212, 'đã ghép gene', 'gene joined in', '#c2410c'), 244);
  function strandGene(cx, y) { return '<rect class="gene" x="' + (cx - 32) + '" y="' + (y - 14) + '" width="64" height="14" rx="3" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="2"/>'; }

  /* Many bacteria, one with the plasmid. */
  var CELLS = []; for (var ci = 0; ci < 15; ci++) CELLS.push([48 + 76 * (ci % 5), 40 + 52 * Math.floor(ci / 5)]);
  var figEnter = card(CELLS.map(function (p, i) { return bug(p[0], p[1], i === 8); }).join('') + lab(200, 204, 'rất ít con nhận plasmid', 'very few take the plasmid'), 236);
  var figPlate = card([[62, 46, 0], [62, 92, 1], [62, 138, 0]].map(function (p) { return bug(p[0], p[1], p[2]); }).join('') + S.arrow(108, 92, 158, 92) + plate(266, 92, 80, DOTS) + lab(266, 204, 'đĩa có kháng sinh', 'plate with antibiotic', '#be123c'), 236);
  var figTank = card(bug(56, 100, 1) + S.arrow(94, 100, 128, 100) + tank(142, 40, 120, 140) + S.arrow(274, 110, 312, 110) + vial(350, 78) + lab(202, 208, 'nuôi lớn và tinh chế', 'grow and purify'), 240);

  /* Benefit: many animals or one tank. */
  function pig(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fbcfe8" stroke="#9d174d" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="7" ry="5" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.5"/><path d="M' + (x - 13) + ',' + (y - 9) + ' l-1,-10 l9,4 M' + (x + 13) + ',' + (y - 9) + ' l1,-10 l-9,4" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>'; }
  var pigs = ''; for (var pi = 0; pi < 15; pi++) pigs += pig(38 + 36 * (pi % 5), 38 + 42 * Math.floor(pi / 5));
  var figBenefit = card(pigs + S.arrow(204, 80, 232, 80) + vial(268, 46) + '<path d="M312,16 V152" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' + tank(324, 52, 60, 84) + lab(150, 186, 'hàng nghìn con vật', 'thousands of animals') + lab(336, 186, 'vi khuẩn', 'bacteria'), 218);

  /* Pollen of a grass reaches its wild relative 14 km away. */
  function grass(x, base, color) { return '<path d="M' + x + ',' + base + ' q-4,-40 -22,-58 M' + x + ',' + base + ' q0,-50 -4,-78 M' + x + ',' + base + ' q4,-42 20,-66" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/><ellipse cx="' + (x - 4) + '" cy="' + (base - 82) + '" rx="5" ry="12" fill="#ca8a04"/>'; }
  var dust = ''; [[136, 92], [160, 78], [186, 94], [212, 76], [238, 90], [262, 80]].forEach(function (p) { dust += '<circle class="pollen" cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>'; });
  var figFlow = card('<rect x="16" y="148" width="368" height="14" rx="5" fill="#a16207"/>' + grass(46, 150, '#15803d') + grass(86, 150, '#15803d') + dust + S.arrow(140, 118, 262, 118, '#94a3b8') + grass(316, 150, '#65a30d') + grass(356, 150, '#65a30d') + lab(200, 34, 'tới 14 km', 'up to 14 km', RED) + lab(80, 192, 'cỏ trồng', 'sown grass') + lab(322, 192, 'cỏ hoang', 'wild grass'), 222);

  /* What is checked, product by product. */
  function corn(cx, cy) {
    var s = '<path d="M' + (cx - 26) + ',' + (cy + 62) + ' q-26,-60 6,-104 M' + (cx + 26) + ',' + (cy + 62) + ' q26,-60 -6,-104" fill="none" stroke="#16a34a" stroke-width="12" stroke-linecap="round"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="27" ry="66" fill="#facc15" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < 18; i++) s += '<circle cx="' + (cx - 13 + 13 * (i % 3)) + '" cy="' + (cy - 42 + 16 * Math.floor(i / 3)) + '" r="5" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>';
    return s;
  }
  function box(y, vi, en) { return '<path d="M154,' + (y - 16) + ' h18 v18 h-18 z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(186, y, vi, en, INK, 'start'); }
  var figCheck = card(corn(68, 98) + '<rect x="138" y="26" width="250" height="172" rx="10" fill="#fffef5" stroke="' + LINE + '" stroke-width="3"/><rect x="232" y="14" width="62" height="20" rx="6" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>' + box(66, 'có độc không?', 'poisonous?') + box(114, 'gây dị ứng?', 'allergy?') + box(160, 'gene ổn định?', 'gene stable?'), 212);

  /* apply 1: the plasmid is ready, the plant is the goal; how to get there is the question */
  var figPotato = card(ring(84, 78, 38, 11, true) + S.arrow(138, 92, 226, 92) + same(182, 74, '?', RED) +
    '<rect x="238" y="112" width="146" height="66" rx="8" fill="#d6a756" stroke="' + LINE + '" stroke-width="2"/><path d="M311,130 V46 M311,92 q-30,-4 -38,-30 M311,92 q30,-4 38,-30 M311,130 q-20,8 -36,18 M311,130 q20,8 36,18 M311,130 V160" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
    [[311, 38], [268, 56], [354, 56]].map(function (c) { return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="18" ry="12" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>'; }).join('') +
    [[270, 154], [352, 154], [311, 162]].map(function (c) { return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="15" ry="10" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>'; }).join('') +
    same(84, 154, 'PLASMID') + lab(270, 208, 'mọi tế bào có gene', 'gene in every cell'), 246);
  function person(cx, cy, color) { return '<path d="M' + (cx - 28) + ',' + (cy + 62) + ' q0,-38 28,-38 q28,0 28,38 z" fill="' + color + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#fde2c4" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (cx - 18) + ',' + (cy - 4) + ' q18,-28 36,0" fill="#1f2937"/>'; }
  var figCouncil = card(person(90, 48, '#93c5fd') + person(200, 48, '#86efac') + person(310, 48, '#fca5a5') + '<rect x="30" y="106" width="340" height="26" rx="8" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>' +
    '<path d="M174,140 h52 v36 h-52 z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M182,150 h36 M182,158 h24" stroke="#94a3b8" stroke-width="3"/><circle cx="214" cy="167" r="6" fill="#dc2626"/>' + lab(200, 206, 'hội đồng xét hồ sơ', 'a panel reviews the file'), 238);

  /* A packet of cakes with a list of ingredients and no word on GM. */
  function pack(x, y, text) { return '<path d="M' + x + ',' + y + ' h150 l-6,10 l6,10 v130 l-6,10 l6,10 h-150 l6,-10 l-6,-10 v-130 l6,-10 z" fill="#fde68a" stroke="#92400e" stroke-width="3"/><circle cx="' + (x + 50) + '" cy="' + (y + 56) + '" r="24" fill="#d97706" stroke="#92400e" stroke-width="2.5"/><circle cx="' + (x + 96) + '" cy="' + (y + 62) + '" r="24" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><rect x="' + (x + 16) + '" y="' + (y + 98) + '" width="118" height="46" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>' + text; }
  var figPack = card(pack(125, 14, '<path d="M151,126 h88 M151,138 h70 M151,148 h80" stroke="#94a3b8" stroke-width="4"/>'), 200);

  /* p3: where four enzymes cut. */
  var ENZ = [['V', 1, [70, 175, 118]], ['X', 0, [70, 175]], ['Y', 1, [70]], ['Z', 1, [70, 175]]];
  var figEnz = card(same(118, 32, 'PLASMID') + lab(282, 32, 'đoạn có gene', 'DNA with gene') + ENZ.map(function (e, i) {
    var y = 90 + 62 * i;
    return '<g class="enzyme" data-e="' + e[0] + '" data-p="' + e[1] + '" data-d="' + e[2].join(' ') + '">' + same(34, y + 8, e[0]) + '<circle cx="118" cy="' + y + '" r="20" fill="none" stroke="' + BLUE + '" stroke-width="7"/>' + (e[1] ? '<path d="M118,' + (y - 30) + ' v20" stroke="' + RED + '" stroke-width="5"/>' : '') +
      '<path d="M176,' + y + ' H388" stroke="' + BLUE + '" stroke-width="8"/><rect class="gene" x="254" y="' + (y - 8) + '" width="80" height="16" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="2"/>' + e[2].map(function (d) { return '<path class="mark" d="M' + (174 + d) + ',' + (y - 18) + ' v36" stroke="' + RED + '" stroke-width="5"/>'; }).join('') + '</g>';
  }).join(''), 310);

  /* Summary: five steps in order. */
  function step(cx, y, n) { return same(cx, y, String(n), RED); }
  var figSummary = card(ring(66, 66, 34, 9, false, true) + ring(200, 66, 34, 9, true) + bacterium(334, 66, 96, 62, ring(334, 66, 19, 6, true)) + S.arrow(114, 66, 146, 66) + S.arrow(250, 66, 278, 66) + S.arrow(334, 128, 320, 156) + plate(276, 212, 52, DOTS) + S.arrow(214, 212, 178, 212) + tank(86, 168, 80, 90) +
    step(66, 132, 1) + step(200, 132, 2) + step(374, 132, 3) + step(350, 220, 4) + step(52, 220, 5), 278);

  KL.registerLesson({
    id: 'b9-gene-tech',
    version: 1,
    minutes: 30,
    summary: q('Vì sao vi khuẩn đọc được gene của người, người ta chuyển gene bằng cách nào, và khi nào thì nên dùng?', 'Why can bacteria read a human gene, how is a gene moved, and when should we use it?'),
    terms: [
      q('công nghệ gene', 'gene technology'),
      q('sinh vật biến đổi gene', 'genetically modified organism (GMO)'),
      q('plasmid', 'plasmid (a small ring of DNA)'),
      q('enzyme cắt giới hạn', 'restriction enzyme'),
      q('enzyme nối (ligase)', 'joining enzyme (ligase)'),
      q('khuẩn lạc', 'colony'),
      q('an toàn sinh học', 'biosafety')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-26', title: { vi: 'Ứng dụng công nghệ di truyền vào đời sống', en: 'Uses of genetic technology in daily life' }, url: 'https://www.youtube.com/watch?v=0mrhrex820E' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: { vi: 'Công nghệ gene (bài giảng Sinh học 9)', en: 'Gene technology (grade 9 lecture)' }, url: 'https://www.youtube.com/watch?v=AsGrxPogTto' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-26', title: { vi: 'Công nghệ gene và sinh vật biến đổi gene (EN)', en: 'Genetic engineering and GMOs (EN)' }, url: 'https://www.youtube.com/watch?v=4Wu86ACPTKY' }
    ],
    steps: {
      hook: {
        scenario: q('Nhiều người bệnh đái tháo đường phải tiêm insulin. Trước năm 1982, insulin lấy từ tuyến tuỵ của lợn và bò. Các nhà khoa học bèn đưa đoạn DNA chỉ dẫn làm insulin người vào vi khuẩn.', 'Many people with diabetes need insulin injections. Before 1982, insulin came from the pancreas of pigs and cows. So scientists put DNA with the instructions for human insulin into bacteria.'),
        prompt: q('Con đoán xem vi khuẩn làm ra chất gì từ đoạn DNA ấy?', 'What do you think the bacteria make from that DNA?'),
        figure: { svg: figHook, alt: q('Một đoạn DNA màu cam chỉ dẫn làm insulin người đi vào vi khuẩn, chất làm ra còn là dấu hỏi.', 'An orange piece of DNA with the instructions for human insulin goes into a bacterium; what comes out is a question mark.') },
        options: [
          { text: q('Một loại insulin riêng của vi khuẩn', 'A kind of insulin special to bacteria') },
          { text: q('Insulin giống hệt của người', 'Insulin just like that of humans') },
          { text: q('Không ra gì, vì hai loài quá khác nhau', 'Nothing, as the two species are too different') }
        ],
        answer: 1,
        reveal: q('Chuỗi amino acid giống hệt insulin người. Vi khuẩn làm ra từng phần, người ta tách lấy rồi ghép lại. Thuốc này được duyệt ở Mỹ năm 1982. Vì sao vi khuẩn làm theo được chỉ dẫn của người? Bài này sẽ trả lời.', 'The amino acid chains are the same as in human insulin. The bacteria make the parts; people collect and join them. The US approved this medicine in 1982. Why can bacteria follow human instructions? This lesson explains.')
      },
      explore: {
        intro: q('Con tập hai việc của phòng thí nghiệm. Trò thứ nhất ghép gene vào plasmid, một vòng DNA nhỏ. Nhớ rằng A ghép với T, G ghép với C. Trò thứ hai đoán vi khuẩn mọc thế nào trên đĩa nuôi. Mỗi ca chỉ tính lần đoán đầu.', 'Try two lab jobs. In the first game, join a gene to a plasmid, a small ring of DNA. Remember that A pairs with T and G with C. In the second, predict how bacteria grow on a plate. Only the first guess in each case counts.'),
        widget: 'b9-gene-tech/gene-lab',
        tasks: [
          { id: 'b9gt-t1', auto: true, text: q('Mở Ghép đầu lẻ. Chọn đúng ngay lần đầu ở 4 ca khác nhau.', 'Open Match the ends. Be right on the first guess in 4 different cases.') },
          { id: 'b9gt-t2', auto: true, text: q('Mở Đĩa nào mọc. Đoán đúng ngay lần đầu ở 4 ca khác nhau.', 'Open What grows. Be right on the first guess in 4 different cases.') },
          { id: 'b9gt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao người ta cắt plasmid và DNA chứa gene bằng cùng một enzyme?', 'Answer for yourself, then tick: why are the plasmid and the DNA with the gene cut with the same enzyme?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao làm được?', 'Why does it work at all?'),
            items: [
              { svg: figLetters, alt: q('Một người, một bông hoa và một vi khuẩn, bên dưới đều là bốn chữ A, T, G, C.', 'A person, a flower and a bacterium; under each are the letters A, T, G, C.'),
                text: q('DNA của người, của cây và của vi khuẩn đều viết bằng bốn chữ. Vì thế các đoạn có thể nối vào nhau.', 'The DNA of people, plants and bacteria is written with four letters. So pieces of it can be joined together.') },
              { svg: figCode, alt: q('Trong tế bào người và trong vi khuẩn, codon GAA đều ứng với amino acid Glu.', 'In a human cell and in a bacterium, codon GAA stands for the amino acid Glu.'),
                text: q('Người và vi khuẩn còn dùng chung bảng codon. Đọc cùng một đoạn gene, cả hai dịch ra cùng một protein.', 'Humans and bacteria also share the codon table. Reading one gene, both make the same protein.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Năm 1978, nhóm làm insulin không lấy gene từ người. Họ xem chuỗi amino acid, tra bảng codon rồi tự ghép từng chữ DNA.', 'In 1978 the insulin team did not take the gene from a person. They read the amino acid chain, used the codon table and built the DNA themselves.') },
          { type: 'check', question:
            {
              id: 'b9gt-c1', type: 'mcq', kind: 'what-if',
              prompt: q('Giả sử có sinh vật lạ, DNA cũng gồm A, T, G, C nhưng bảng codon khác hẳn. Đưa một gene của sứa vào sinh vật ấy thì dễ ra gì nhất?', 'Suppose a strange living thing has DNA made of A, T, G and C, but a very different codon table. A jellyfish gene is put into it. What will it most likely make?'),
              options: [
                { text: q('Protein giống hệt của sứa', 'Exactly the jellyfish protein'),
                  feedback: q('Chữ trên gene giữ nguyên, nhưng mỗi nhóm ba chữ ở đây có còn nghĩa cũ không?', 'The letters stay the same, but does each group of three still mean the same here?') },
                { text: q('mRNA với bốn chữ hoàn toàn mới', 'mRNA with four brand-new letters'),
                  feedback: q('Phiên mã dựa vào ghép cặp các chữ, mà sinh vật này vẫn dùng bốn chữ quen thuộc.', 'Transcription pairs letters, and this living thing still uses the usual four.') },
                { text: q('Một chuỗi amino acid khác', 'A different amino acid chain'), correct: true,
                  feedback: q('Cùng một dãy codon mà tra bảng khác thì ra amino acid khác.', 'The same codons read with another table give other amino acids.') },
                { text: q('Gene tự đổi chữ cho hợp bảng mới', 'A gene rewritten to fit the new table'),
                  feedback: q('Gene không biết mình đang ở đâu. Con thử nghĩ cái gì đọc nó.', 'A gene does not know where it is. Think about what reads it.') }
              ],
              explain: q('Gene chỉ là một dãy chữ. Muốn ra đúng protein thì nơi nhận phải đọc các codon theo cùng một bảng. Chuyển gene được là nhờ các loài trên Trái Đất dùng bảng gần như chung.', 'A gene is only a row of letters. To get the right protein, the new home must read the codons with the same table. Moving genes works because life on Earth shares almost one table.')
            } },
          {
            type: 'chain',
            title: q('Năm bước đưa gene vào vi khuẩn', 'Five steps to put a gene into bacteria'),
            items: [
              { svg: figCut, alt: q('Dãy GAATTC bị cắt so le, mỗi mảnh thò ra bốn chữ.', 'The row GAATTC is cut unevenly; four letters hang out of each piece.'),
                text: q('Cắt: chọn enzyme cắt giới hạn loại cắt so le tại một dãy chữ. Cùng enzyme thì đầu lẻ nào cũng khớp.', 'Cut: choose a restriction enzyme that cuts one row of letters unevenly. The same enzyme leaves ends that fit.') },
              { svg: figJoin, alt: q('Vòng plasmid hở và đoạn gene màu cam, sau đó vòng kín có gene cam.', 'An open plasmid ring and an orange gene, then a closed ring with the gene in it.'),
                text: q('Nối: các đầu lẻ bắt cặp, enzyme nối gắn liền mạch. Gene cần chuyển đã nằm trong plasmid.', 'Join: the sticky ends pair up and a joining enzyme seals them. The gene is now in the plasmid.') },
              { svg: figEnter, alt: q('Mười lăm vi khuẩn, chỉ một con có vòng plasmid bên trong.', 'Fifteen bacteria; only one has a plasmid ring inside.'),
                text: q('Đưa vào: người ta trộn plasmid với vi khuẩn rồi làm nóng thật nhanh. Đa số vi khuẩn không nhận.', 'Bring in: plasmids are mixed with bacteria and warmed for a moment. Most bacteria take nothing.') },
              { svg: figPlate, alt: q('Vi khuẩn trải lên đĩa có kháng sinh, trên đĩa mọc năm khuẩn lạc.', 'Bacteria are spread on a plate with antibiotic; five colonies grow.'),
                text: q('Chọn: plasmid mang sẵn gene kháng kháng sinh (màu xanh lá). Trên đĩa có kháng sinh, con nào thiếu plasmid sẽ chết.', 'Select: the plasmid also carries a gene against an antibiotic (green). On that plate, bacteria without a plasmid die.') },
              { svg: figTank, alt: q('Một vi khuẩn mang plasmid, bồn nuôi đầy vi khuẩn và một lọ thuốc.', 'One bacterium with a plasmid, a tank full of bacteria and a bottle of medicine.'),
                text: q('Nuôi: vi khuẩn chia đôi, chép cả plasmid cho con cháu. Người ta tách protein ra và làm sạch.', 'Grow: the bacteria divide and copy the plasmid too. The protein is taken out and cleaned.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người sợ ăn món biến đổi gene thì gene mình đổi theo. Rau, thịt nào cũng có DNA, và ruột cắt nhỏ DNA ấy khi tiêu hoá.', 'Some fear that eating GM food changes their genes. All vegetables and meat contain DNA, and the gut breaks it up during digestion.') },
          { type: 'callout', kind: 'warning', text: q('Con đừng nuôi vi khuẩn hay thử kháng sinh ở nhà. Việc này cần phòng thí nghiệm. Thuốc kháng sinh chỉ uống khi bác sĩ kê.', 'Do not grow bacteria or test antibiotics at home. That needs a lab. Take antibiotics only when a doctor prescribes them.') },
          {
            type: 'chain',
            title: q('Có nên dùng không? Cân từng trường hợp', 'Should we use it? Weigh each case'),
            items: [
              { svg: figBenefit, alt: q('Mười lăm con lợn và một lọ insulin; bên kia là một bồn vi khuẩn.', 'Fifteen pigs and one bottle of insulin; on the other side, a tank of bacteria.'),
                text: q('Lợi ích phải cụ thể. Năm 1981, làm chưa tới nửa ki-lô-gam insulin cần tuyến tuỵ của 23 500 con vật.', 'A benefit must be specific. In 1981, less than half a kilogram of insulin took glands from 23,500 animals.') },
              { svg: figFlow, alt: q('Phấn từ ruộng cỏ biến đổi gene theo gió tới cỏ hoang cách 14 km.', 'Pollen from a field of GM grass is blown to wild grass 14 km away.'),
                text: q('Rủi ro cũng thế. Ở Mỹ năm 2003, phấn cỏ biến đổi gene đã đưa gene sang cỏ hoang họ gần cách 14 km.', 'So must a risk. In the US in 2003, pollen of a GM grass took the new gene to wild relatives 14 km away.') },
              { svg: figCheck, alt: q('Bắp ngô bên cạnh bảng kiểm tra độc, dị ứng và gene ổn định.', 'An ear of maize beside a list: poison, allergy, stable gene.'),
                text: q('Mỗi sản phẩm mang gene khác nhau nên phải kiểm tra riêng. Tổ chức Y tế Thế giới cũng khuyên như vậy.', 'Each product carries a different gene, so each is checked on its own. The World Health Organization advises this too.') },
              { svg: figCouncil, alt: q('Ba người ngồi sau bàn xét một tập hồ sơ.', 'Three people at a table review a file.'),
                text: q('Ai quyết định? Ở Việt Nam, sinh vật biến đổi gene phải được Nhà nước xác nhận mới được làm thực phẩm.', 'Who decides? In Vietnam, a GM organism needs state confirmation before it can be used as food.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Quy định đang dùng năm 2026: nguyên liệu biến đổi gene trên 5% thì nhãn phải ghi, trừ vài trường hợp được miễn. Nhãn để con tự chọn.', 'Vietnam’s rule in 2026: a GM ingredient above 5% must be on the label, with some exceptions. Labels let you choose for yourself.') },
          { type: 'callout', kind: 'myth', text: q('“Tự nhiên” chưa chắc lành, nấm độc cũng tự nhiên. “Công nghệ cao” chưa chắc tốt. Hãy hỏi món đó đã được kiểm tra thế nào.', '“Natural” is not always safe: poisonous mushrooms are natural. “High-tech” is not always good. Ask how it was tested.') },
          { type: 'check', question:
            {
              id: 'b9gt-c2', type: 'mcq', kind: 'explain',
              prompt: q('Ruộng ngô biến đổi gene nằm cạnh ruộng lúa. Bác Tư sợ phấn ngô bay sang làm hạt lúa mang gene mới. Nhận xét nào hợp lí nhất?', 'A field of GM maize lies next to a rice field. Mr Tu fears that maize pollen will put the new gene into his rice grains. Which comment makes the most sense?'),
              options: [
                { text: q('Khó xảy ra, vì phấn ngô không thụ tinh cho lúa', 'Unlikely, as maize pollen cannot fertilise rice'), correct: true,
                  feedback: q('Lan theo phấn thì hai cây phải lai được với nhau.', 'To spread by pollen, the two plants must be able to cross.') },
                { text: q('Dễ xảy ra, vì gió đưa phấn ngô sang tận ruộng lúa', 'Likely, as the wind carries maize pollen to the rice'),
                  feedback: q('Phấn tới nơi mới là một nửa chuyện. Sau đó còn cần điều gì để có hạt?', 'Reaching the flower is only half of it. What else is needed to form a grain?') },
                { text: q('Khó xảy ra, vì hạt phấn ngô không chứa gene mới', 'Unlikely, as maize pollen does not hold the new gene'),
                  feedback: q('Cây biến đổi gene có gene mới trong các tế bào, kể cả tế bào sinh ra phấn.', 'A GM plant has the new gene in its cells, also in those that make pollen.') },
                { text: q('Dễ xảy ra, vì gene đã chuyển thì tự nhảy sang cây khác', 'Likely, as a moved gene keeps jumping to other plants'),
                  feedback: q('Gene đã nằm trong nhiễm sắc thể của cây thì đi cùng tế bào, không tự bay ra.', 'Once in a plant chromosome, the gene travels with the cell; it does not fly out.') }
              ],
              explain: q('Ngô và lúa không lai được với nhau nên đường lan theo phấn gần như bị chặn. Phấn ngô vẫn có thể thụ phấn cho ruộng ngô thường ở gần, nên chỗ cần lo là ruộng ngô bên cạnh.', 'Maize and rice cannot cross, so spreading by pollen is practically blocked. Maize pollen can still reach ordinary maize nearby, so a neighbour’s maize field is what needs care.')
            } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Năm bước: 1 cắt, 2 nối, 3 đưa vào vi khuẩn, 4 chọn trên đĩa, 5 nuôi trong bồn.', 'Five steps: 1 cut, 2 join, 3 bring into a bacterium, 4 select on a plate, 5 grow in a tank.') },
        keyPoints: [
          { svg: figCode, alt: q('Cùng một codon ở hai loài', 'The same codon in two species'), text: q('Các loài dùng chung bốn chữ DNA và gần như chung bảng codon.', 'Species share four DNA letters and almost one codon table.') },
          { svg: figJoin, alt: q('Gene ghép vào plasmid', 'A gene joined into a plasmid'), text: q('Cắt cùng enzyme, nối gene vào plasmid, đưa vào tế bào.', 'Cut with one enzyme, join into a plasmid, bring into a cell.') },
          { svg: figPlate, alt: q('Khuẩn lạc trên đĩa có kháng sinh', 'Colonies on a plate with antibiotic'), text: q('Dùng kháng sinh để tìm ra tế bào mang plasmid, rồi nuôi lớn.', 'Use an antibiotic to find cells with the plasmid, then grow them.') },
          { svg: figFlow, alt: q('Phấn bay sang cỏ hoang', 'Pollen drifting to wild grass'), text: q('Gene mới có thể theo phấn sang cây họ gần lai được.', 'Pollen can take a new gene to relatives that can cross.') },
          { svg: figCheck, alt: q('Bảng kiểm tra một giống ngô', 'A checklist for a maize variety'), text: q('Cân lợi ích, rủi ro và bằng chứng cho từng sản phẩm.', 'Weigh benefit, risk and evidence for each product.') }
        ],
        links: [
          { lesson: 'b9-human-genetics', note: q('Bài trước kể vài sản phẩm như ngô Bt. Bài này cho con thấy từng bước làm ra chúng và cách cân nhắc.', 'The lesson before named products such as Bt maize. This one shows how they are made and how to weigh them.') },
          { lesson: 'b9-dna-gene', note: q('Đầu lẻ khớp nhau theo đúng nguyên tắc bổ sung con đã học ở bài về DNA.', 'Sticky ends fit by the base-pairing rule from the lesson on DNA.') },
          { lesson: 'b9-translation-mutation', note: q('Bảng codon con đã dùng để dịch mã cũng là bảng của vi khuẩn.', 'The codon table you used for translation is the one bacteria use too.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9gt-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ 10 000 vi khuẩn thì có 1 con nhận plasmid kháng kháng sinh. Trải 2 000 000 vi khuẩn lên đĩa có kháng sinh đó. Mỗi con sống được mọc thành một khuẩn lạc. Trên đĩa có khoảng bao nhiêu khuẩn lạc?', 'Suppose 1 in every 10,000 bacteria takes the plasmid against an antibiotic. You spread 2,000,000 bacteria on a plate with that antibiotic. Each survivor grows into one colony. About how many colonies are there?'),
            answer: 200, tolerance: 0, unit: q('khuẩn lạc', 'colonies'),
            hint: q('Con tìm số vi khuẩn sống được trên đĩa này trước.', 'First find how many bacteria can live on this plate.'),
            wrongFeedback: q('Con xem lại: trên đĩa có kháng sinh, những con nào sống? Rồi chia số vi khuẩn thành từng nhóm 10 000 con.', 'Check again: which bacteria live on a plate with antibiotic? Then split the bacteria into groups of 10,000.'),
            commonErrors: [
              { value: 2000000, feedback: q('Con đã tính cả những con không có plasmid. Chúng gặp kháng sinh thì sao?', 'You counted those without a plasmid too. What does the antibiotic do to them?') },
              { value: 1999800, feedback: q('Con đã đếm những con bị chết. Con xem lại con nào mọc thành khuẩn lạc.', 'You counted the ones that die. Check which ones grow into colonies.') },
              { value: 20, feedback: q('Cách nghĩ ổn rồi, con đếm lại số chữ số 0 khi chia.', 'Your idea is fine; count the zeros again when you divide.') },
              { value: 2000, feedback: q('Cách nghĩ ổn rồi, con đếm lại số chữ số 0 khi chia.', 'Your idea is fine; count the zeros again when you divide.') }
            ],
            explain: q('2 000 000 : 10 000 = 200 con nhận plasmid. Chỉ chúng sống được, mỗi con thành một khuẩn lạc. Không có kháng sinh thì 200 con này lẫn trong gần hai triệu con khác, không cách nào nhìn ra.', '2,000,000 : 10,000 = 200 bacteria have the plasmid. Only they live, each giving one colony. Without the antibiotic, these 200 would be hidden among almost two million others.')
          },
          {
            id: 'b9gt-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Minh trộn plasmid đã cắt, gene và enzyme nối, đưa vào vi khuẩn rồi trải lên đĩa có kháng sinh. Minh ghi: “Khuẩn lạc nào mọc được cũng chứa gene cần chuyển.” Vì sao kết luận này sai?', 'Minh mixes cut plasmids, the gene and joining enzyme, puts them into bacteria and spreads these on a plate with antibiotic. Minh writes: “Every colony that grows has the gene we want.” Why is this wrong?'),
            options: [
              { text: q('Khuẩn lạc mọc được là những con không có plasmid', 'The colonies that grow are the ones without a plasmid'),
                feedback: q('Con nhớ lại gene màu xanh lá trên plasmid giúp vi khuẩn chống được gì.', 'Remember what the green gene on the plasmid protects bacteria from.') },
              { text: q('Có plasmid khép lại mà chưa kịp nhận gene', 'Some plasmids closed up without taking the gene'), correct: true,
                feedback: q('Kháng sinh chỉ cho biết có plasmid, chưa cho biết có gene cần chuyển.', 'The antibiotic only shows there is a plasmid, not that the gene is in it.') },
              { text: q('Kháng sinh đã cắt gene cần chuyển thành từng đoạn', 'The antibiotic cut the gene we want into small pieces'),
                feedback: q('Kháng sinh này diệt vi khuẩn. Việc cắt DNA là của loại chất nào?', 'This antibiotic kills bacteria. What kind of substance cuts DNA?') },
              { text: q('Mỗi khuẩn lạc là nhiều loài vi khuẩn mọc lẫn với nhau', 'Each colony is a mix of many kinds of bacteria'),
                feedback: q('Con xem lại một khuẩn lạc bắt đầu từ mấy tế bào.', 'Check how many cells a colony starts from.') }
            ],
            explain: q('Hai đầu của cùng một plasmid do một enzyme cắt nên cũng khớp với nhau, vòng có thể khép lại khi chưa có gene. Vì vậy người ta còn lấy DNA của vài khuẩn lạc ra kiểm tra.', 'The two ends of one plasmid were cut by one enzyme, so they also fit each other and the ring can close without the gene. That is why DNA from several colonies is tested as well.')
          },
          {
            id: 'b9gt-p3', type: 'mcq', kind: 'real-world',
            figure: { svg: figEnz, alt: q('Bốn hàng cho bốn enzyme V, X, Y, Z. Mỗi hàng có vòng plasmid, đoạn DNA có gene màu cam và các vạch đỏ ở chỗ cắt.', 'Four rows for enzymes V, X, Y and Z. Each has a plasmid ring, DNA with an orange gene and red lines at the cuts.') },
            prompt: q('Con chỉ được dùng một enzyme để lấy trọn gene (màu cam) và ghép vào plasmid. Vạch đỏ là chỗ mỗi enzyme cắt. Con chọn enzyme nào?', 'You may use only one enzyme to take out the whole gene (orange) and join it into the plasmid. Red lines show where each enzyme cuts. Which one do you choose?'),
            options: [
              { text: q('Enzyme V', 'Enzyme V'), feedback: q('Con nhìn kĩ vạch nằm trên khối cam. Gene còn nguyên không?', 'Look closely at the line on the orange block. Is the gene still whole?') },
              { text: q('Enzyme X', 'Enzyme X'), feedback: q('Lấy được gene ra rồi, nhưng vòng plasmid có mở không?', 'The gene comes out, but does the plasmid ring open?') },
              { text: q('Enzyme Y', 'Enzyme Y'), feedback: q('Con đếm số vạch quanh gene. Gene đã tách khỏi đoạn DNA dài chưa?', 'Count the lines around the gene. Is it free from the long DNA?') },
              { text: q('Enzyme Z', 'Enzyme Z'), correct: true, feedback: q('Plasmid mở một chỗ, gene được cắt ở hai bên và còn nguyên.', 'The plasmid opens in one place; the gene is cut on both sides and stays whole.') }
            ],
            explain: q('Cần đủ ba điều: mở được plasmid, cắt ở cả hai bên gene, không cắt vào giữa gene. Khi đó mọi đầu lẻ đều khớp nhau nên gene ghép vào được.', 'Three things are needed: open the plasmid, cut on both sides of the gene, and do not cut inside it. Then all sticky ends fit and the gene can go in.')
          },
          {
            id: 'b9gt-p4', type: 'mcq', kind: 'real-world',
            prompt: q('Một bài đăng viết: “Cho 10 con chuột ăn ngô biến đổi gene, 3 con bị ốm. Ngô này gây bệnh!” Muốn biết kết luận có đứng vững không, con cần hỏi điều gì trước tiên?', 'A post says: “10 mice ate GM maize and 3 fell ill. This maize causes disease!” To see whether the conclusion holds, what should you ask first?'),
            options: [
              { text: q('Bài đăng này đã có bao nhiêu người thích và chia sẻ?', 'How many people have liked and shared this post?'),
                feedback: q('Nhiều người tin một điều thì điều đó có thành bằng chứng không?', 'Does a claim become evidence when many people believe it?') },
              { text: q('Gene mới trong ngô được lấy từ loài sinh vật nào?', 'Which species did the new gene in the maize come from?'),
                feedback: q('Điều này hay, nhưng chưa cho biết 3 con chuột ốm vì ngô hay vì chuyện khác.', 'Good to know, but it does not tell whether the 3 mice fell ill from maize or something else.') },
              { text: q('Chuột nuôi y hệt mà ăn ngô thường thì mấy con ốm?', 'How many mice kept alike but fed usual maize fell ill?'), correct: true,
                feedback: q('Có nhóm để so thì mới biết ngô có góp phần hay không.', 'Only a group to compare with shows whether the maize played a part.') },
              { text: q('Ba con chuột bị ốm ấy là chuột đực hay chuột cái?', 'Were the three mice that fell ill male or female?'),
                feedback: q('Biết điều này rồi, con vẫn chưa rõ nếu không ăn ngô ấy thì chúng có ốm không.', 'Even then, you would not know whether they would have been ill without that maize.') }
            ],
            explain: q('Nếu nhóm ăn ngô thường cũng ốm 3 con thì ngô biến đổi gene chưa hẳn là nguyên nhân. Ngoài nhóm so sánh, còn cần nhiều chuột hơn và nhóm khác làm lại được.', 'If 3 mice on usual maize were ill as well, GM maize may not be the cause. Besides a comparison group, more mice are needed and other teams should get the same result.')
          },
          {
            id: 'b9gt-p5', type: 'mcq', kind: 'real-world',
            prompt: q('Một nhóm tạo ra vi khuẩn biến đổi gene ăn dầu rất nhanh trong bình kín. Họ xin thả xuống vịnh đang có dầu tràn. Con ngồi trong hội đồng xét duyệt. Quyết định nào có cơ sở nhất?', 'A team makes GM bacteria that eat oil very fast in a closed flask. They ask to release them into a bay with an oil spill. You sit on the panel. Which decision has the best grounds?'),
            options: [
              { text: q('Cho thử tiếp ở bể nước biển cách li rồi mới xét', 'Allow more tests in a closed seawater tank, then decide'), correct: true,
                feedback: q('Bể cách li gần giống biển hơn, mà có sự cố vẫn giữ lại được.', 'A closed tank is closer to the sea, and any trouble stays inside.') },
              { text: q('Cho thả ngay, vì trong bình chúng đã ăn sạch dầu', 'Release them now, as they cleaned the oil in the flask'),
                feedback: q('Ngoài vịnh có sóng, có tôm cá và vi khuẩn khác. Bình kín đã cho biết những điều đó chưa?', 'The bay has waves, sea animals and other bacteria. Did the flask tell you about those?') },
              { text: q('Cấm hẳn, vì vi khuẩn nào cũng gây bệnh cho người', 'Ban them for good, as all bacteria make people ill'),
                feedback: q('Con nghĩ tới vi khuẩn làm sữa chua xem câu này còn đúng không.', 'Think of the bacteria in yoghurt. Is this still true?') },
              { text: q('Cho thả ngay, vì hết dầu thì chúng sẽ chết hết', 'Release them now, as they will all die without oil'),
                feedback: q('Đây mới là lời đoán. Nhóm đã có số liệu nào cho thấy điều đó chưa?', 'This is only a guess. Does the team have any data that shows it?') }
            ],
            explain: q('Thả ra biển rồi thì không thu lại được. Trước đó cần biết chúng có hại sinh vật khác không, hết dầu thì còn sống không, và có truyền plasmid cho vi khuẩn khác không.', 'Once in the sea, they cannot be collected again. First we need to know whether they harm other life, survive without oil, or pass plasmids to other bacteria.')
          },
          {
            id: 'b9gt-p6', type: 'mcq', kind: 'what-if',
            figure: { svg: figPack, alt: q('Một gói bánh có bảng thành phần.', 'A packet of cakes with a list of ingredients.') },
            prompt: q('Một nước buộc ghi nhãn khi nguyên liệu biến đổi gene trên 5%. Hãng bánh giảm bột ngô biến đổi gene từ 8% xuống 3% rồi bỏ dòng chữ ấy khỏi nhãn. Điều nào đúng?', 'In one country, a GM ingredient above 5% must be on the label. A cake maker cuts GM maize flour from 8% to 3% and drops the words from the label. Which is true?'),
            options: [
              { text: q('Bánh mới không còn nguyên liệu biến đổi gene nữa', 'The new cakes have no GM ingredient any more'),
                feedback: q('Con nhìn lại số phần trăm sau khi giảm.', 'Look again at the percentage after the cut.') },
              { text: q('Bánh mới lành hơn, vì nhãn không còn dòng chữ ấy', 'The new cakes are safer, as the words are gone'),
                feedback: q('Dòng chữ ấy nói nguyên liệu được tạo ra thế nào. Nó có đo độ lành không?', 'Those words say how an ingredient was made. Do they measure safety?') },
              { text: q('Hãng làm sai quy định, vì có là phải ghi', 'The maker broke the rule, as any amount must be shown'),
                feedback: q('Con so lượng bột mới với mức mà nước ấy đặt ra.', 'Compare the new amount with the limit that country set.') },
              { text: q('Bánh vẫn có một ít, mà nhìn nhãn thì không biết', 'There is still a little, but the label does not show it'), correct: true,
                feedback: q('3% thấp hơn mức phải ghi nên nhãn được phép im lặng.', '3% is below the limit, so the label may stay silent.') }
            ],
            explain: q('Nhãn không ghi thì có thể không có, cũng có thể có ít hơn mức quy định. Muốn biết chắc phải hỏi nơi sản xuất hoặc xét nghiệm.', 'No words on the label may mean none, or less than the limit. To be sure, ask the maker or have it tested.')
          }
        ]
      },
      apply: {
        intro: q('Giờ con dùng điều đã học để tạo một giống cây, giữ thông tin DNA của mình và góp ý cho xã.', 'Now use what you have learned to make a plant variety, protect your DNA data and advise your commune.'),
        mission: q('Con tìm trong bếp ba gói có ngô hoặc đậu nành. Đọc nhãn rồi ghi lại: nhãn có nói gì về biến đổi gene không? Kể cho cả nhà nghe từ nhãn ấy kết luận được gì và chưa kết luận được gì.', 'Find three packets with maize or soy in the kitchen. Read the labels and write down whether they say anything about GM. Tell your family what you can and cannot conclude from them.'),
        questions: [
          {
            id: 'b9gt-a1', type: 'mcq', kind: 'connect',
            prompt: q('Một nhóm đã ghép xong gene chống bệnh vào plasmid. Họ muốn có cây khoai tây mà mọi tế bào, từ rễ tới lá, đều mang gene ấy. Con nghĩ tới cách cơ thể lớn lên rồi chọn cách làm.', 'A team has joined a gene against disease into a plasmid. They want a potato plant with that gene in every cell, from root to leaf. Think of how a body grows, then choose what they should do.'),
            figure: { svg: figPotato, alt: q('Bên trái là plasmid đã ghép gene. Mũi tên có dấu hỏi chỉ sang cây khoai tây có lá, thân, rễ và củ, cần mọi tế bào đều có gene.', 'On the left, a plasmid with the gene joined in. An arrow with a question mark points to a potato plant with leaves, stem, roots and tubers, where every cell should have the gene.') },
            options: [
              { text: q('Tưới nước có plasmid vào gốc cây mỗi ngày', 'Water the plant with plasmids every day'),
                feedback: q('Rễ hút nước và chất khoáng. Gene có theo đường đó vào được từng tế bào không?', 'Roots take in water and minerals. Would a gene get into each cell that way?') },
              { text: q('Đưa gene vào vài tế bào rồi nuôi thành cây', 'Put the gene in a few cells and grow plants from them'), correct: true,
                feedback: q('Tế bào chia đôi thì chép cả gene mới cho tế bào con.', 'When a cell divides, it copies the new gene as well.') },
              { text: q('Tiêm gene vào một chiếc lá của cây đã lớn', 'Inject the gene into one leaf of a full-grown plant'),
                feedback: q('Con nghĩ xem chiếc lá ấy có sinh ra rễ, thân và các lá khác không.', 'Think: do the roots, stem and other leaves grow from that leaf?') },
              { text: q('Ghép cành có gene mới lên gốc cây khoai tây cũ', 'Graft a shoot with the new gene onto an old potato plant'),
                feedback: q('Sau khi ghép, phần gốc và rễ cũ vẫn dùng bộ gene nào?', 'After grafting, which genes do the old roots still have?') }
            ],
            explain: q('Cả cây lớn lên từ những tế bào ban đầu nhờ nguyên phân. Tế bào ban đầu có gene mới thì mọi tế bào sau đều có. Người ta cũng phải chọn ra tế bào đã nhận gene trước khi nuôi thành cây.', 'A whole plant grows from its first cells by mitosis. If those cells have the new gene, all later cells have it. The cells that took the gene must also be selected before growing plants.')
          },
          {
            id: 'b9gt-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Một ứng dụng mời con gửi nước bọt để xem DNA miễn phí. Phần chữ nhỏ ghi rằng họ được giữ dữ liệu DNA mãi mãi và chia sẻ cho công ty khác. Con nên làm gì?', 'An app offers a free DNA test if you send in your saliva. The small print says they may keep your DNA data forever and share it with other companies. What should you do?'),
            options: [
              { text: q('Gửi bằng tên giả để không ai biết đó là DNA của mình', 'Send it under a false name so nobody knows it is yours'),
                feedback: q('Tên thì đổi được. Dãy DNA trong nước bọt có đổi theo tên không?', 'You can change the name. Does the DNA in your saliva change with it?') },
              { text: q('Gửi mẫu của em trai để dữ liệu của mình không bị lộ', 'Send your brother’s sample so your own data stays safe'),
                feedback: q('Em trai cũng cần được hỏi ý kiến. Hơn nữa, hai anh em có DNA giống nhau tới đâu?', 'Your brother should be asked too. And how alike is the DNA of two siblings?') },
              { text: q('Chưa gửi, cùng bố mẹ hỏi ai giữ và dùng để làm gì', 'Wait, and ask with your parents who keeps it and why'), correct: true,
                feedback: q('Hỏi trước khi gửi, vì dữ liệu đã chia sẻ thì khó lấy lại.', 'Ask before sending, as shared data is hard to take back.') },
              { text: q('Gửi luôn, sau này đổi mật khẩu là dữ liệu lại an toàn', 'Send it now; a new password will make it safe later'),
                feedback: q('Mật khẩu lộ thì đổi được. DNA lộ thì sao?', 'A leaked password can be changed. What about leaked DNA?') }
            ],
            explain: q('DNA theo con cả đời và cho biết cả về người thân. Từ ngày 1/1/2026, Việt Nam xếp đặc điểm di truyền vào dữ liệu cá nhân nhạy cảm. Con chưa đủ tuổi tự quyết việc này một mình, hãy bàn với bố mẹ.', 'Your DNA stays with you for life and also tells about your relatives. Since 1 January 2026, Vietnam has listed genetic features as sensitive personal data. This is not a choice to make alone at your age; talk with your parents.')
          },
          {
            id: 'b9gt-a3', type: 'open', kind: 'real-world',
            prompt: q('Giả sử có giống lúa biến đổi gene chịu hạn. Quanh xã con có lúa dại lai được với lúa trồng. Con sẽ đồng ý, chưa đồng ý hay đồng ý kèm điều kiện? Nêu lí do.', 'Suppose there is a GM rice that stands drought. Wild rice that can cross with it grows around your commune. Would you say yes, not yet, or yes with conditions? Give your reasons.'),
            points: [
              q('Nêu một lợi ích cụ thể và nói rõ ai được lợi.', 'Name one specific benefit and who gets it.'),
              q('Nêu một rủi ro, ví dụ gene theo phấn sang lúa dại, và cách giảm hay theo dõi.', 'Name one risk, such as pollen reaching wild rice, and how to reduce or watch it.'),
              q('Nói cần bằng chứng nào, rồi chốt ý kiến khớp với các lí do.', 'Say what evidence you need, then give a decision that fits your reasons.')
            ],
            model: q('Con đồng ý kèm điều kiện. Nhà nông vùng hạn có thêm gạo. Nhưng phấn có thể đưa gene sang lúa dại, nên hãy trồng thử ở ruộng cách xa và theo dõi. Cần số liệu năng suất, độ an toàn khi ăn. Nếu chưa có số liệu, nói “chưa đồng ý” cũng hợp lí.', 'Yes, with conditions. Farmers in dry areas get more rice. But pollen may take the gene to wild rice, so try it in a far-off field and watch. We need data on yield and food safety. Without data, “not yet” is also reasonable.'),
            explain: q('Câu này không có một đáp án duy nhất. Bài làm tốt cân cả hai phía, nói rõ cần bằng chứng gì và quyết định khớp với lí do.', 'There is no single answer here. A good one weighs both sides, says what evidence is needed and reaches a decision that fits the reasons.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9gt-r1', front: q('Kể năm bước đưa một gene vào vi khuẩn.', 'Name the five steps for putting a gene into bacteria.'), back: q('Cắt gene và plasmid, nối lại, đưa plasmid vào vi khuẩn, chọn con đã nhận, nuôi lớn để lấy sản phẩm.', 'Cut the gene and plasmid, join them, bring the plasmid into bacteria, select those that took it, grow them.') },
          { id: 'b9gt-r2', front: q('Vì sao cắt gene và plasmid bằng cùng một enzyme?', 'Why cut the gene and the plasmid with the same enzyme?'), back: q('Để các đầu lẻ có dãy chữ khớp nhau theo nguyên tắc bổ sung, nhờ đó enzyme nối gắn được.', 'So that the sticky ends match by base pairing and the joining enzyme can seal them.') },
          { id: 'b9gt-r3', front: q('Vì sao gene của loài này chạy được trong loài khác?', 'Why does a gene of one species work in another?'), back: q('Các loài dùng chung bốn loại nucleotide và gần như chung một bảng mã di truyền.', 'Species share the same four nucleotides and almost the same genetic code.') },
          { id: 'b9gt-r4', front: q('Đĩa có kháng sinh giúp gì khi chuyển gene?', 'How does a plate with antibiotic help?'), back: q('Chỉ vi khuẩn mang plasmid có gene kháng mới sống. Sau đó vẫn cần kiểm tra plasmid đã có gene cần chuyển chưa.', 'Only bacteria with a plasmid that carries the resistance gene live. You still have to check that the wanted gene is in it.') },
          { id: 'b9gt-r5', front: q('Trước khi ủng hộ hay phản đối một sản phẩm biến đổi gene, con hỏi gì?', 'What do you ask before you support or oppose a GM product?'), back: q('Lợi ích gì, cho ai? Rủi ro nào, giảm được không? Bằng chứng có nhóm so sánh không? Ai kiểm tra và quyết định?', 'What benefit, for whom? What risk, and can it be reduced? Does the evidence have a comparison group? Who checks and decides?') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

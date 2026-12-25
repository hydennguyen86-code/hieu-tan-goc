/* Lesson: b9-chromosome-mutation — Đột biến nhiễm sắc thể (KHTN 9, Bài 46). */
/* Nâng cấp v2. Nguồn đã đối chiếu, đọc ngày 2026-12-25:
 * - t(9;22): MSD Manual (bản cho nhân viên y tế), "Chronic Myeloid Leukemia (CML)", https://www.msdmanuals.com/professional/hematology-and-oncology/leukemias/chronic-myeloid-leukemia-cml
 *   (NST Philadelphia có ở 90–95 % ca bạch cầu tuỷ MẠN tính); MedlinePlus Genetics (NIH), "Chronic myeloid leukemia",
 *   https://medlineplus.gov/genetics/condition/chronic-myeloid-leukemia/ (xuất hiện trong đời, chỉ ở tế bào máu bệnh, nhìn chung không di truyền). Sách học ghi "cấp tính".
 * - Mèo kêu: MedlinePlus Genetics, "Cri-du-chat syndrome", https://medlineplus.gov/genetics/condition/cri-du-chat-syndrome/ (mất đoạn đầu cánh ngắn NST số 5).
 * - Down: MedlinePlus Genetics, "Down syndrome", https://medlineplus.gov/genetics/condition/down-syndrome/ (phần lớn do ba NST 21, sai sót ngẫu nhiên khi tạo giao tử).
 * - Dưa hấu 22 / 33 / 44 NST: UF/IFAS Extension, "Watermelon, Seedless", https://edis.ifas.ufl.edu/publication/MV152 ; NC State University, "Seedless Watermelon Breeding",
 *   https://cucurbitbreeding.wordpress.ncsu.edu/watermelon-breeding/seedless-watermelon-breeding/ (đọc qua trích đoạn tìm kiếm).
 * - Ruồi giấm mắt dẹt là lặp đoạn trên NST X: https://pmc.ncbi.nlm.nih.gov/articles/PMC5105861/ ; tôm sú 3n lớn nhanh hơn 2n: Mahidol University,
 *   "Triploid Penaeus monodon: Sex ratio and growth rate", https://repository.li.mahidol.ac.th/handle/123456789/13421 (đọc qua trích đoạn tìm kiếm). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', LINE = '#334155';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }

  /* One chromosome: short arm up, long arm down, waist (centromere) at y. */
  function chrom(x, y, up, down, fill, w, cls) {
    w = w || 16;
    function arm(top, h) { return '<rect class="' + (cls || 'arm') + '" x="' + (x - w / 2) + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="' + Math.min(w, h) / 2 + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>'; }
    return arm(y - up, up) + arm(y, down);
  }
  /* A strip of lettered pieces, 36 wide. hot: letters drawn with a thick red frame. */
  function strip(x, y, letters, fill, hot) {
    return letters.split('').map(function (c, i) {
      var h = hot && hot.indexOf(c) >= 0;
      return '<rect class="seg" x="' + (x + 36 * i) + '" y="' + y + '" width="36" height="36" fill="' + (h ? '#fecaca' : fill) + '" stroke="' + (h ? RED : LINE) + '" stroke-width="' + (h ? 4 : 2) + '"/>' + same(x + 36 * i + 18, y + 25.5, c);
    }).join('');
  }
  function cell(x, y, rx, ry, fill) { return '<ellipse class="cell" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || rx) + '" fill="' + (fill || '#fef9c3') + '" stroke="#a16207" stroke-width="3"/>'; }

  /* Half melon; seeds: black and full, or small white empty coats. */
  function melon(cx, full) {
    var s = '<circle cx="' + cx + '" cy="92" r="72" fill="#166534"/><circle cx="' + cx + '" cy="92" r="64" fill="#ecfccb"/><circle cx="' + cx + '" cy="92" r="57" fill="#f87171"/>';
    for (var i = 0; i < 12; i++) {
      var p = S.onCircle(cx, 92, i % 2 ? 40 : 27, 30 * i);
      if (full) s += '<ellipse class="seed" cx="' + p.x + '" cy="' + p.y + '" rx="4" ry="7" fill="#1c1917"/>';
      else if (i % 3 === 0) s += '<ellipse class="coat" cx="' + p.x + '" cy="' + p.y + '" rx="2" ry="4" fill="#ffffff" stroke="#e7e5e4"/>';
    }
    return s;
  }
  var figHook = card(melon(104, true) + melon(296, false) + lab(104, 196, '22 NST', '22 chromosomes') + lab(296, 196, '33 NST', '33 chromosomes'), 232);

  /* Breaks: whole chromosome, then the same one in two pieces; rays coming in from the left. */
  function ray(y) { return '<path d="M24,' + y + ' q9,-12 18,0 q9,12 18,0 q9,-12 18,0 q9,12 18,0" fill="none" stroke="#7c3aed" stroke-width="4"/>'; }
  var figBreak = card(ray(70) + ray(110) + chrom(160, 72, 46, 96, '#93c5fd', 26) + S.arrow(200, 96, 248, 96, '#64748b') + chrom(300, 72, 46, 40, '#93c5fd', 26) +
    '<g transform="rotate(24 340 158)"><rect x="327" y="126" width="26" height="54" rx="6" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2"/></g>' + lab(64, 214, 'phóng xạ', 'radiation', '#6d28d9') + lab(312, 214, 'đứt rời', 'broken', RED), 248);

  /* Loss and doubling / turning and moving, pieces G H I K L. */
  var figLossDup = card(lab(200, 32, 'Mất đoạn', 'Deletion', RED) + strip(12, 62, 'GHIKL', '#dbeafe', 'HI') + S.arrow(206, 80, 244, 80) + strip(262, 62, 'GKL', '#dbeafe') +
    lab(200, 144, 'Lặp đoạn', 'Duplication', RED) + strip(24, 174, 'GHI', '#dbeafe', 'HI') + S.arrow(144, 192, 190, 192) + strip(204, 174, 'GHIHI', '#dbeafe', 'HI'), 228);
  var figInvMove = card(lab(200, 32, 'Đảo đoạn', 'Inversion', RED) + strip(12, 62, 'GHIK', '#dbeafe', 'HI') + S.arrow(176, 80, 222, 80) + strip(244, 62, 'GIHK', '#dbeafe', 'HI') +
    lab(200, 144, 'Chuyển đoạn', 'Translocation', RED) + strip(12, 174, 'GHIK', '#dbeafe', 'K') + strip(12, 222, 'UV', '#fde68a') + S.arrow(176, 214, 222, 214) + strip(244, 174, 'GHI', '#dbeafe') + strip(244, 222, 'UVK', '#fde68a', 'K'), 272);

  /* Pair of chromosome 5: about 1 unit for 1.5 million base pairs (short arm 48, whole 181); the right one has lost 24 at the tip. */
  var figCri = card(chrom(140, 62, 32, 89, '#93c5fd', 24, 'five') + chrom(240, 62, 16, 89, '#93c5fd', 24, 'five') + '<rect x="228" y="30" width="24" height="16" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 3"/>' + S.arrow(306, 38, 264, 38, RED) +
    lab(318, 46, 'thiếu', 'lost', RED, 'start') + lab(190, 186, 'cặp NST số 5', 'chromosome 5 pair'), 220);

  /* Fruit flies from the side: round eye, narrow eye. */
  function fly(cx, rx) {
    return '<path d="M' + (cx - 18) + ',98 l-14,30 M' + (cx - 4) + ',100 l0,30 M' + (cx + 8) + ',98 l14,28 M' + (cx + 58) + ',48 l10,-18 M' + (cx + 48) + ',44 l2,-20" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - 50) + '" cy="86" rx="36" ry="21" fill="#fcd34d" stroke="#92400e" stroke-width="3"/><path d="M' + (cx - 62) + ',67 V105 M' + (cx - 46) + ',66 V106" stroke="#92400e" stroke-width="5"/>' +
      '<ellipse cx="' + (cx - 4) + '" cy="80" rx="28" ry="25" fill="#fcd34d" stroke="#92400e" stroke-width="3"/><circle cx="' + (cx + 46) + '" cy="78" r="34" fill="#fcd34d" stroke="#92400e" stroke-width="3"/>' +
      '<ellipse cx="' + (cx - 44) + '" cy="56" rx="46" ry="14" fill="#e0f2fe" fill-opacity="0.85" stroke="#64748b" stroke-width="2.5"/><ellipse class="eye" cx="' + (cx + 52) + '" cy="76" rx="' + rx + '" ry="23" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/>';
  }
  var figFly = card(fly(104, 18) + fly(298, 5) + lab(108, 166, 'mắt thường', 'usual eye') + lab(292, 166, 'mắt dẹt', 'narrow eye', RED), 200);

  /* The pair stays together: 24 + 23 = 47. One chromosome 21 is drawn as a small amber rod. */
  function rods(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += chrom(x + 24 * (i - (n - 1) / 2), y - 6, 9, 24, '#fbbf24', 15, 'rod'); return s; }
  var figGamete = card(cell(76, 74, 50) + rods(76, 74, 2) + same(150, 82, '+') + cell(210, 74, 34) + rods(210, 74, 1) + S.arrow(254, 74, 282, 74) + cell(338, 74, 50) + rods(338, 74, 3) +
    lab(76, 154, 'trứng', 'egg') + lab(206, 154, 'tinh trùng', 'sperm') + lab(338, 154, 'hợp tử', 'zygote') + same(76, 212, '24') + same(142, 212, '+') + same(206, 212, '23') + same(270, 212, '=') + same(338, 212, '47', RED), 230);

  /* Two pairs unchanged, one group of three. */
  function group(x, y, n, up, down, fill, cls) { var s = ''; for (var i = 0; i < n; i++) s += chrom(x + 22 * (i - (n - 1) / 2), y, up, down, fill, 16, cls); return s; }
  var figAneu = card(group(60, 66, 2, 34, 46, '#93c5fd', 'g1') + group(140, 66, 2, 20, 44, '#86efac', 'g2') + '<rect x="196" y="24" width="86" height="96" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' + group(239, 66, 3, 9, 24, '#fbbf24', 'g3') + group(338, 66, 2, 20, 44, '#d8b4fe', 'g4') +
    lab(239, 154, 'ba NST 21', 'three no. 21', RED) + lab(80, 154, 'đủ cặp', 'full pairs'), 190);

  /* Sets of three different chromosomes. */
  function set(x, y) { return chrom(x - 20, y, 20, 26, '#93c5fd', 12, 's1') + chrom(x, y, 10, 26, '#86efac', 12, 's2') + chrom(x + 20, y, 7, 13, '#fbbf24', 12, 's3'); }
  function box(x, w, n) { var s = '<rect class="ploidy" x="' + x + '" y="14" width="' + w + '" height="166" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; for (var i = 0; i < n; i++) s += set(x + (n > 2 ? (i % 2 ? w - 34 : 34) : w / 2), 46 + (n > 2 ? Math.floor(i / 2) : i) * 78); return s; }
  var figPoly = card(box(14, 92, 2) + box(116, 132, 3) + box(258, 132, 4) + same(60, 212, '2n = 22') + same(182, 212, '3n = 33') + same(324, 212, '4n = 44'), 230);

  /* Same leaf, 1.5 times as long and wide. */
  function leaf(cx, base, k, fill) {
    function p(a, b) { return (cx + a * k).toFixed(1) + ',' + (base - b * k).toFixed(1); }
    return '<path d="M' + p(0, 0) + ' C' + p(-50, 20) + ' ' + p(-36, 76) + ' ' + p(0, 100) + ' C' + p(36, 76) + ' ' + p(50, 20) + ' ' + p(0, 0) + ' Z" fill="' + fill + '" stroke="#14532d" stroke-width="3"/><path d="M' + p(0, -14) + ' L' + p(0, 92) + ' M' + p(0, 30) + ' L' + p(-24, 50) + ' M' + p(0, 30) + ' L' + p(24, 50) + ' M' + p(0, 54) + ' L' + p(-19, 72) + ' M' + p(0, 54) + ' L' + p(19, 72) + '" stroke="#14532d" stroke-width="2.5" fill="none"/>';
  }
  var figLeaf = card(leaf(110, 166, 1, '#86efac') + leaf(284, 166, 1.45, '#4ade80') + lab(110, 214, 'cây 2n', '2n plant') + lab(284, 214, 'cây 4n', '4n plant'), 248);

  /* Three of a kind cannot be shared equally by two cells. */
  var figOdd = card(cell(200, 58, 60, 46) + group(200, 52, 3, 14, 30, '#93c5fd', 'odd') + S.arrow(142, 92, 100, 120) + S.arrow(258, 92, 300, 120) + cell(84, 166, 44) + group(84, 160, 2, 14, 30, '#93c5fd', 'odd') + cell(316, 166, 44) + group(316, 160, 1, 14, 30, '#93c5fd', 'odd') +
    lab(200, 160, 'chia lệch', 'uneven', RED), 224);

  /* Crops: ear of wheat, open cotton boll. */
  function wheat(x) { var s = '<path d="M' + x + ',170 V40" stroke="#a16207" stroke-width="4"/>'; for (var i = 0; i < 5; i++) s += '<ellipse cx="' + (x - 12) + '" cy="' + (44 + 20 * i) + '" rx="7" ry="13" fill="#facc15" stroke="#a16207" stroke-width="2" transform="rotate(-25 ' + (x - 12) + ' ' + (44 + 20 * i) + ')"/><ellipse cx="' + (x + 12) + '" cy="' + (44 + 20 * i) + '" rx="7" ry="13" fill="#facc15" stroke="#a16207" stroke-width="2" transform="rotate(25 ' + (x + 12) + ' ' + (44 + 20 * i) + ')"/>'; return s + '<ellipse cx="' + x + '" cy="28" rx="7" ry="14" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; }
  function cotton(x) { return '<path d="M' + x + ',170 V110" stroke="#4d7c0f" stroke-width="5"/><path d="M' + (x - 52) + ',92 Q' + x + ',150 ' + (x + 52) + ',92 L' + x + ',112 Z" fill="#a16207"/>' + [[-28, 76], [28, 76], [0, 54], [0, 90]].map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + p[1] + '" r="27" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }).join(''); }
  var figCrops = card(wheat(110) + cotton(286) + lab(110, 204, 'lúa mì 6n', 'wheat, 6n') + lab(286, 204, 'bông 4n', 'cotton, 4n'), 238);

  /* Summary: a broken chromosome, an odd group, full sets. */
  function row(k, inner, vi, en) { var y = 10 + 84 * k; return '<rect x="12" y="' + y + '" width="376" height="76" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><g transform="translate(0 ' + y + ')">' + inner + '</g>' + lab(280, y + 36, vi, en); }
  function trio(n) { return group(58, 34, n[0], 18, 24, '#93c5fd', 'k1') + group(136, 34, n[1], 10, 22, '#fbbf24', 'k2'); }
  var figSummary = card(row(0, strip(24, 20, 'GIHK', '#dbeafe', 'HI').replace(/<g class="bi-svg">.*?<\/g>/g, ''), 'Đổi cấu trúc', 'Structure') + row(1, trio([2, 3]), 'Lệch bội', 'Aneuploidy') + row(2, trio([3, 3]), 'Đa bội', 'Polyploidy'), 266);

  /* p1: a light microscope, nothing on the slide. */
  var figMicro = card('<path d="M120,186 H280" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/><path d="M236,180 C300,150 290,70 226,56" fill="none" stroke="#475569" stroke-width="16"/><g transform="rotate(-20 200 70)"><rect x="184" y="14" width="32" height="92" rx="6" fill="#94a3b8" stroke="#0f172a" stroke-width="3"/><rect x="190" y="2" width="20" height="16" fill="#0f172a"/><rect x="190" y="106" width="20" height="18" fill="#475569"/></g><rect x="150" y="142" width="100" height="10" fill="#0f172a"/><rect x="176" y="136" width="52" height="5" fill="#7dd3fc"/>', 206);

  /* p5: chromosomes 9 and 22 of a diseased blood cell, 0.9 unit for 1 million base pairs: 138 → 161 and 51 → 28 (breaks near 133 and 23). */
  function mb(x, short, all) { return chrom(x, 60, short * 0.9, (all - short) * 0.9, '#cbd5e1', 22, 'ph'); }
  var figNine = card(mb(84, 43, 138) + mb(130, 43, 161) + mb(270, 15, 51) + mb(316, 15, 28) + lab(107, 204, 'cặp số 9', 'pair 9') + lab(293, 204, 'cặp số 22', 'pair 22'), 238);

  KL.registerLesson({
    id: 'b9-chromosome-mutation',
    version: 2,
    minutes: 30,
    summary: q(
      'Dưa hấu không hạt có thêm hẳn một bộ nhiễm sắc thể. Vì sao cùng là đột biến mà có loại gây bệnh, có loại lại cho giống cây tốt?',
      'A seedless watermelon has one extra full set of chromosomes. Why do some chromosome mutations cause disease while others give useful crops?'
    ),
    terms: [
      q('Đột biến cấu trúc NST', 'Structural chromosome mutation'),
      q('Mất đoạn / Lặp đoạn / Đảo đoạn / Chuyển đoạn', 'Deletion / Duplication / Inversion / Translocation'),
      q('Đột biến lệch bội', 'Aneuploidy'),
      q('Đột biến đa bội', 'Polyploidy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đột biến nhiễm sắc thể', en: 'Chromosome mutations' }, url: 'https://www.youtube.com/watch?v=9wjGWC8mEqw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đột biến cấu trúc và số lượng', en: 'Structural and number mutations' }, url: 'https://www.youtube.com/watch?v=5PyEeAKy6ME' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Thể đa bội, lệch bội', en: 'Polyploidy and aneuploidy' }, url: 'https://www.youtube.com/watch?v=Ys3PHrQbWe0' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bốn dạng đột biến cấu trúc nhiễm sắc thể', 'Four types of chromosomal mutations explained'),
        url: 'https://www.youtube.com/results?search_query=chromosomal+mutations+deletion+duplication+inversion+translocation'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đa bội ở cây trồng như chuối và dưa hấu không hạt', 'Polyploidy in plants seedless watermelon and banana'),
        url: 'https://www.youtube.com/results?search_query=polyploidy+plants+seedless+watermelon+biology'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Hai quả dưa hấu đều chín, đều ngọt. Quả bên trái đầy hạt đen. Quả bên phải chỉ có vài vỏ hạt trắng, mỏng và rỗng. Tế bào của cây dưa bên phải có tới 33 nhiễm sắc thể (NST).',
          'Two ripe, sweet watermelons. The left one is full of black seeds. The right one has only a few thin, empty white seed coats. Cells of the plant on the right have 33 chromosomes.'
        ),
        prompt: q('Con đoán xem vì sao quả bên phải không có hạt chắc?', 'Why do you think the right one has no full seeds?'),
        figure: { svg: figHook, alt: q('Quả dưa 22 NST có nhiều hạt đen; quả dưa 33 NST chỉ có vài vỏ hạt trắng nhỏ.', 'The 22-chromosome melon has many black seeds; the 33-chromosome melon has only a few small white seed coats.') },
        options: [
          { text: q('Quả được hái sớm nên hạt chưa kịp lớn', 'It was picked early, before its seeds grew') },
          { text: q('Cây có ba bộ NST nên khó tạo giao tử', 'With three chromosome sets it can hardly make gametes') },
          { text: q('Người trồng đã tiêm thuốc làm tan hạt', 'The grower injected something to dissolve the seeds') }
        ],
        answer: 1,
        reveal: q(
          'Dưa thường có hai bộ NST, dưa này có ba. Ba bộ không chia đều cho hai giao tử được, nên gần như không có hạt chắc. Đây là một đột biến NST và nó có ích cho người trồng. Còn những đột biến NST khác thì sao?',
          'A usual melon has two chromosome sets, this one has three. Three sets cannot be shared equally by two gametes, so there are almost no full seeds. This is a chromosome mutation, and growers find it useful. What about the others?'
        )
      },
      explore: {
        intro: q(
          'Mỗi trò có 6 hình. Con chọn một hình, nhìn kĩ rồi bấm vào điều con đoán. Đoán xong mới thấy kết quả. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'Each game has 6 pictures. Pick one, look closely, then press your guess. The result shows after the guess. Only the first guess for each picture counts.'
        ),
        widget: 'b9-chromosome-mutation/chrom-editor',
        tasks: [
          { id: 'b9cm-t1', auto: true, text: q('Mở Gọi tên. So NST trước và sau, đoán đúng ngay lần đầu ở 4 hình.', 'Open Name it. Compare before and after; get 4 pictures right on the first guess.') },
          { id: 'b9cm-t2', auto: true, text: q('Mở Xếp đoạn. Đoán đúng dãy chữ sau đột biến ngay lần đầu ở 4 hình.', 'Open New order. Guess the letters after the mutation, right the first time, for 4 pictures.') },
          { id: 'b9cm-t3', auto: true, text: q('Mở Đếm NST. Đoán đúng loại tế bào ngay lần đầu ở 4 hình.', 'Open Count. Guess the kind of cell, right the first time, for 4 pictures.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khi một đoạn NST thay đổi', 'When a piece of a chromosome changes'),
            items: [
              { svg: figBreak, alt: q('Một NST nguyên vẹn, sau đó đứt thành hai khúc; bên trái có tia phóng xạ.', 'A whole chromosome, then the same one broken in two; rays come from the left.'),
                text: q('Khi tế bào phân chia, NST có lúc đứt hoặc chia nhầm. Phóng xạ và một số hoá chất khiến chuyện này nhiều lên.', 'Chromosomes can break or be shared wrongly when cells divide. Radiation and some chemicals make this more likely.') },
              { svg: figLossDup, alt: q('Mất đoạn: G H I K L thành G K L. Lặp đoạn: G H I thành G H I H I.', 'Deletion: G H I K L becomes G K L. Duplication: G H I becomes G H I H I.'),
                text: q('Mất đoạn làm NST thiếu gene. Lặp đoạn làm một số gene có thêm bản sao.', 'A deletion leaves the chromosome short of genes. A duplication gives some genes extra copies.') },
              { svg: figInvMove, alt: q('Đảo đoạn: G H I K thành G I H K. Chuyển đoạn: khúc K sang NST có khúc U V.', 'Inversion: G H I K becomes G I H K. Translocation: piece K moves to the chromosome with U and V.'),
                text: q('Đảo đoạn là một khúc quay ngược ngay tại chỗ. Chuyển đoạn là một khúc sang gắn vào NST khác.', 'In an inversion, a piece turns around in place. In a translocation, a piece moves to a different chromosome.') },
              { svg: figCri, alt: q('Cặp NST số 5, một chiếc thiếu khúc đầu của cánh ngắn.', 'The chromosome 5 pair; one of them lacks the tip of its short arm.'),
                text: q('Một khúc NST mang nhiều gene. Em bé thiếu khúc này ở NST số 5 mắc hội chứng mèo kêu và chậm phát triển.', 'One piece carries many genes. A baby missing this piece of chromosome 5 has cri-du-chat syndrome and develops more slowly.') },
              { svg: figFly, alt: q('Hai con ruồi giấm: một con mắt tròn, một con mắt hẹp.', 'Two fruit flies: one with a round eye, one with a narrow eye.'),
                text: q('Thừa gene cũng làm cơ thể khác đi. Ruồi giấm mắt dẹt có một đoạn bị lặp trên NST X.', 'Extra genes change the body too. Bar-eyed fruit flies have a doubled piece on the X chromosome.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9cm-c1', type: 'mcq', kind: 'explain',
              prompt: q('Một NST có các đoạn M-N-P-Q-R-S. Sau đột biến, nó thành M-R-Q-P-N-S. Chuyện gì đã xảy ra?', 'A chromosome has pieces M-N-P-Q-R-S. After a mutation it reads M-R-Q-P-N-S. What happened?'),
              options: [
                { text: q('Khúc N-P-Q-R đứt ra rồi mất hẳn', 'Piece N-P-Q-R broke off and was lost'), feedback: q('Con tìm lại từng chữ N, P, Q, R trong dãy mới xem còn hay mất.', 'Look for each of N, P, Q and R in the new row. Are they gone?') },
                { text: q('Khúc N-P-Q-R có thêm một bản sao', 'Piece N-P-Q-R got an extra copy'), feedback: q('Có thêm bản sao thì dãy phải dài ra. Con đếm số đoạn trước và sau.', 'An extra copy makes the row longer. Count the pieces before and after.') },
                { text: q('Khúc N-P-Q-R đứt ra rồi nối ngược lại', 'Piece N-P-Q-R broke off and rejoined backwards'), correct: true, feedback: q('Đúng. Vẫn đủ sáu đoạn, chỉ bốn đoạn giữa đọc theo chiều ngược.', 'Right. All six pieces are there; the middle four just read backwards.') },
                { text: q('Khúc N-P-Q-R đổi chỗ với NST khác', 'Piece N-P-Q-R was swapped with another chromosome'), feedback: q('Nếu đổi với NST khác thì phải thấy chữ lạ. Dãy mới có chữ nào lạ không?', 'A swap would bring in new letters. Do you see any?') }
              ],
              explain: q('Hai đầu M và S đứng yên. Đoạn giữa N-P-Q-R đọc ngược thành R-Q-P-N, đó là đảo đoạn. Gene không mất, nhưng gene nằm đúng chỗ đứt có thể hỏng.', 'M and S stay in place. The middle, N-P-Q-R, now reads R-Q-P-N: an inversion. No gene is lost, but a gene right at a break can be damaged.')
            }
          },
          {
            type: 'chain',
            title: q('Khi số NST thay đổi', 'When the number of chromosomes changes'),
            items: [
              { svg: figGamete, alt: q('Trứng 24 NST gặp tinh trùng 23 NST thành hợp tử 47 NST.', 'An egg with 24 chromosomes meets a sperm with 23; the zygote has 47.'),
                text: q('Khi tạo giao tử, có lúc một cặp NST không tách đôi. Một giao tử nhận thừa một chiếc.', 'When gametes form, a pair sometimes fails to separate. One gamete gets one chromosome too many.') },
              { svg: figAneu, alt: q('Các cặp NST đủ hai chiếc, riêng nhóm số 21 có ba chiếc.', 'Pairs with two chromosomes each, but three copies of chromosome 21.'),
                text: q('Lệch bội là chỉ một vài cặp đổi số chiếc. Ba NST 21 là hội chứng Down, bộ XXY là hội chứng Klinefelter.', 'In aneuploidy only a few pairs change. Three copies of chromosome 21 is Down syndrome; XXY is Klinefelter syndrome.') },
              { svg: figPoly, alt: q('Hai, ba và bốn bộ NST của dưa hấu: 22, 33 và 44 chiếc.', 'Two, three and four chromosome sets of watermelon: 22, 33 and 44.'),
                text: q('Đa bội là mọi cặp cùng tăng. Cây có ba bộ là tam bội (3n), bốn bộ là tứ bội (4n).', 'In polyploidy every pair grows in number. Three sets make a triploid (3n), four sets a tetraploid (4n).') },
              { svg: figLeaf, alt: q('Lá cây 4n to hơn lá cây 2n.', 'The leaf of a 4n plant is bigger than that of a 2n plant.'),
                text: q('Tế bào đa bội nhiều DNA hơn và thường to hơn. Vì thế lá, thân, củ của cây cũng thường to hơn.', 'Polyploid cells hold more DNA and are often larger, so leaves, stems and roots are often bigger too.') },
              { svg: figOdd, alt: q('Tế bào có ba NST cùng loại chia thành một tế bào hai chiếc và một tế bào một chiếc.', 'A cell with three chromosomes of one kind splits into one with two and one with one.'),
                text: q('Ba chiếc cùng loại không chia đều cho hai tế bào được. Giao tử hỏng gần hết nên cây 3n rất ít hạt.', 'Three of a kind cannot be split evenly between two cells. Most gametes fail, so 3n plants have very few seeds.') },
              { svg: figCrops, alt: q('Bông lúa mì 6n và quả bông 4n.', 'An ear of 6n wheat and a 4n cotton boll.'),
                text: q('Đa bội từng giúp tự nhiên có thêm loài cây mới. Lúa mì (6n) và cây bông (4n) đều là cây đa bội.', 'Polyploidy has helped new plant species appear in nature. Bread wheat (6n) and cotton (4n) are both polyploids.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9cm-c2', type: 'mcq', kind: 'explain',
              prompt: q('Lúa có 2n = 24, tức là 12 cặp NST. Một cây lúa có 26 NST, hai chiếc thừa nằm ở hai cặp khác nhau. Đó là dạng nào?', 'Rice has 2n = 24, which is 12 pairs. One rice plant has 26 chromosomes; the two extra ones belong to two different pairs. Which kind is it?'),
              options: [
                { text: q('Đa bội, loại 3n', 'Polyploidy, the 3n kind'), feedback: q('3n nghĩa là cặp nào cũng có ba chiếc. Con thử tính số NST khi đó.', '3n means three of every kind. Work out how many chromosomes that makes.') },
                { text: q('Lệch bội ở hai cặp', 'Aneuploidy in two pairs'), correct: true, feedback: q('Đúng. Mười cặp còn lại vẫn đủ hai chiếc.', 'Right. The other ten pairs still have two each.') },
                { text: q('Đa bội, loại 4n', 'Polyploidy, the 4n kind'), feedback: q('4n là bốn bộ NST. Thêm hai chiếc có đủ thành bộ mới không?', '4n is four full sets. Do two more chromosomes make a new set?') },
                { text: q('Lặp đoạn ở hai NST', 'Duplication in two chromosomes'), feedback: q('Lặp đoạn làm một NST dài thêm. Lúc đó số chiếc NST có tăng không?', 'A duplication makes a chromosome longer. Does the count go up then?') }
              ],
              explain: q('Một bộ của lúa là 12 chiếc. Muốn thành tam bội phải thêm cả 12, ở đây chỉ thêm hai. Hỏi có bao nhiêu cặp thay đổi thì chắc hơn là chỉ nhìn tổng số.', 'One rice set is 12 chromosomes. A triploid needs all 12 more; here there are only two. Asking how many pairs changed is safer than looking at the total.')
            }
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nhiều người tưởng hội chứng Down là do cha mẹ làm sai điều gì. Phần lớn là do ngẫu nhiên lúc tạo giao tử, không phải lỗi của ai.', 'Many people think Down syndrome comes from something the parents did. Mostly it happens by chance as gametes form. It is nobody’s fault.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nghe “đột biến” đừng vội sợ. Có đột biến gây bệnh, có đột biến không lợi cũng không hại, có đột biến cho giống cây tốt.', 'Do not fear the word “mutation”. Some cause disease, some do neither good nor harm, and some give good crops.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Đừng nhìn vẻ ngoài mà đoán ai đó có hội chứng gì. Chỉ bác sĩ, dựa vào xét nghiệm NST, mới kết luận được.', 'Never guess from someone’s looks that they have a syndrome. Only a doctor, using a chromosome test, can tell.')
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba kiểu: đổi cấu trúc, lệch bội có một nhóm ba chiếc, đa bội có mọi nhóm ba chiếc.', 'Three kinds: changed structure, aneuploidy with one group of three, polyploidy with every group of three.') },
        keyPoints: [
          { svg: figLossDup, alt: q('Mất đoạn và lặp đoạn', 'Deletion and duplication'), text: q('Đột biến cấu trúc gồm mất, lặp, đảo và chuyển đoạn.', 'Structural mutations are deletion, duplication, inversion and translocation.') },
          { svg: figAneu, alt: q('Một nhóm có ba chiếc', 'One group has three'), text: q('Vài cặp đổi số chiếc là lệch bội, mọi cặp là đa bội.', 'A few pairs change: aneuploidy. Every pair changes: polyploidy.') },
          { svg: figCri, alt: q('NST số 5 thiếu một khúc', 'A chromosome 5 with a piece missing'), text: q('Thừa hay thiếu nhiều gene thường gây hại cho người và động vật.', 'Many missing or extra genes usually harm people and animals.') },
          { svg: figLeaf, alt: q('Lá cây 4n to hơn', 'The 4n leaf is bigger'), text: q('Cây đa bội thường có lá, thân, củ to.', 'Polyploid plants often have big leaves, stems and roots.') },
          { svg: figOdd, alt: q('Ba chiếc chia lệch', 'Three do not split evenly'), text: q('Cây tam bội rất ít hạt vì giao tử hỏng gần hết.', 'Triploids have very few seeds because most gametes fail.') }
        ],
        links: [
          { lesson: 'b9-chromosomes-division', note: q('Ở bài giảm phân, con đã thấy các cặp NST tách đôi. Khi một cặp không tách, giao tử thừa hoặc thiếu một chiếc.', 'In the meiosis lesson you saw pairs separate. When one pair does not, a gamete has one chromosome too many or too few.') },
          { lesson: 'b9-translation-mutation', note: q('Đột biến gene chỉ đụng tới một gene. Đột biến NST đụng tới cả khúc nhiều gene, hoặc nguyên cả chiếc NST.', 'A gene mutation touches one gene. A chromosome mutation touches a piece with many genes, or whole chromosomes.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9cm-p1', type: 'mcq', kind: 'connect',
            figure: { svg: figMicro, alt: q('Kính hiển vi quang học', 'A light microscope') },
            prompt: q('Bài trước con đã học đột biến gene. Kĩ thuật viên nhuộm NST rồi soi bằng kính hiển vi quang học. Thay đổi nào soi như vậy không thể thấy?', 'You have already learned about gene mutations. A technician stains chromosomes and looks through a light microscope. Which change cannot be seen this way?'),
            options: [
              { text: q('Tế bào chỉ có 45 NST', 'The cell has only 45 chromosomes'), feedback: q('Dưới kính, con đếm được từng chiếc NST. Thiếu một chiếc thì số đếm ra sao?', 'You can count single chromosomes. What happens to the count if one is missing?') },
              { text: q('Một cặp A–T đổi thành G–C', 'One A–T pair turned into G–C'), correct: true, feedback: q('Đúng. Một cặp nucleotide quá nhỏ so với cả chiếc NST.', 'Right. One base pair is tiny next to a whole chromosome.') },
              { text: q('Một NST bị mất nửa cánh dài', 'One chromosome lost half its long arm'), feedback: q('Con so chiếc này với chiếc cùng cặp. Hai chiếc còn dài bằng nhau không?', 'Compare it with its partner. Are they still equally long?') },
              { text: q('Tế bào có tới ba bộ NST', 'The cell has three chromosome sets'), feedback: q('Thêm cả một bộ thì trên kính có thêm bao nhiêu chiếc?', 'With a whole extra set, how many more chromosomes would be in view?') }
            ],
            explain: q('Một NST dài hàng chục triệu cặp nucleotide. Đổi một cặp thì hình dạng và số lượng NST vẫn y nguyên, phải đọc trình tự DNA mới biết. Đột biến NST lớn thì soi kính là thấy.', 'A chromosome is tens of millions of base pairs long. Changing one pair alters neither its shape nor the count, so the DNA has to be read. Large chromosome mutations show under a microscope.')
          },
          {
            id: 'b9cm-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Khoa viết: “Vườn nhà mình không có phóng xạ, nên cây trong vườn không bao giờ có đột biến NST.” Khoa nhầm ở đâu?', 'Khoa writes: “There is no radiation in our garden, so its plants never get chromosome mutations.” Where is the mistake?'),
            options: [
              { text: q('Tế bào của cây vẫn có lúc tự chia NST không đều', 'Plant cells sometimes share chromosomes unevenly by themselves'), correct: true, feedback: q('Đúng. Phóng xạ làm đột biến nhiều lên, chứ không phải nguyên nhân duy nhất.', 'Right. Radiation raises the number of mutations; it is not the only cause.') },
              { text: q('Phóng xạ chỉ làm cháy lá, không đụng tới NST', 'Radiation only burns leaves and never touches chromosomes'), feedback: q('Con xem lại hình đầu tiên của phần giải thích. Tia chiếu vào thì NST thế nào?', 'Look again at the first picture of the explanation. What do rays do to a chromosome?') },
              { text: q('Cây không có NST nên không thể có đột biến NST', 'Plants have no chromosomes, so they cannot have such mutations'), feedback: q('Con nhớ lại quả dưa hấu đầu bài. Người ta đếm được gì trong tế bào của cây?', 'Think of the watermelons at the start. What was counted in the plant’s cells?') },
              { text: q('Chỉ cây mọc từ hạt mới có thể có đột biến NST', 'Only plants grown from seed can have chromosome mutations'), feedback: q('Cây trồng bằng cành vẫn lớn lên nhờ tế bào phân chia. Lúc chia có thể có nhầm lẫn không?', 'A plant grown from a cutting still grows by cell division. Can that go wrong?') }
            ],
            explain: q('Mỗi lần tế bào phân chia đều có một khả năng nhỏ bị nhầm. Cây có rất nhiều tế bào nên dù không gặp phóng xạ hay hoá chất, đột biến NST vẫn thỉnh thoảng xuất hiện.', 'Every cell division has a small chance of error. A plant has a huge number of cells, so chromosome mutations appear now and then even without radiation or chemicals.')
          },
          {
            id: 'b9cm-p3', type: 'mcq', kind: 'compute',
            prompt: q('Củ cải đường thường có 2n = 18 NST. Mỗi tế bào lá của một cây củ cải đường tam bội có bao nhiêu NST?', 'Usual sugar beet has 2n = 18 chromosomes. How many chromosomes are in each leaf cell of a triploid sugar beet?'),
            options: [
              { text: q('19 NST', '19 chromosomes'), feedback: q('Con chỉ thêm một chiếc ở một cặp. Chữ “tam bội” nói về cả bộ NST.', 'You added one chromosome to one pair. “Triploid” is about whole sets.') },
              { text: q('27 NST', '27 chromosomes'), correct: true, feedback: q('Đúng. Con đã tìm số NST của một bộ trước rồi mới nhân.', 'Right. You found the size of one set first, then multiplied.') },
              { text: q('36 NST', '36 chromosomes'), feedback: q('Con đã gấp đôi số NST của cây thường. Như thế là mấy bộ?', 'You doubled the usual number. How many sets is that?') },
              { text: q('54 NST', '54 chromosomes'), feedback: q('Con đã nhân ba con số 18. Nhưng 18 là một bộ hay hai bộ?', 'You multiplied 18 by three. But is 18 one set or two?') }
            ],
            explain: q('2n là hai bộ, nên một bộ là 18 : 2 = 9 chiếc. Ba bộ là 3 · 9 = 27 chiếc.', '2n means two sets, so one set is 18 : 2 = 9 chromosomes. Three sets make 3 · 9 = 27.')
          },
          {
            id: 'b9cm-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Chuột nhà có 2n = 40. Khi tạo trứng, một cặp NST không tách và trứng nhận cả hai chiếc. Trứng này gặp tinh trùng bình thường thì hợp tử có bao nhiêu NST?', 'House mice have 2n = 40. As an egg forms, one pair fails to separate and the egg keeps both. It meets a normal sperm. How many chromosomes does the zygote have?'),
            options: [
              { text: q('39 NST', '39 chromosomes'), feedback: q('Số này hợp với trứng bị thiếu. Trứng ở đây nhận thêm hay mất đi?', 'That fits an egg with one missing. Did this egg gain or lose?') },
              { text: q('40 NST', '40 chromosomes'), feedback: q('Tinh trùng không biết trứng bị thừa để bỏ bớt. Con cộng lại từng giao tử.', 'The sperm cannot drop one to make up for it. Add up the two gametes.') },
              { text: q('41 NST', '41 chromosomes'), correct: true, feedback: q('Đúng. Chỉ một cặp bị lỗi nên chỉ lệch một chiếc.', 'Right. Only one pair went wrong, so the count is off by one.') },
              { text: q('60 NST', '60 chromosomes'), feedback: q('Muốn có ba bộ thì mọi cặp đều phải thừa. Ở đây mấy cặp bị lỗi?', 'Three sets need every pair to have an extra. How many pairs went wrong here?') }
            ],
            explain: q('Giao tử thường có 40 : 2 = 20 chiếc, trứng này có 21. Hợp tử có 21 + 20 = 41 chiếc, là lệch bội. Ở người, thừa một NST 18 theo cách này gây hội chứng Edwards.', 'A normal gamete has 40 : 2 = 20; this egg has 21. The zygote has 21 + 20 = 41, an aneuploidy. In humans, an extra chromosome 18 arising this way causes Edwards syndrome.')
          },
          {
            id: 'b9cm-p5', type: 'mcq', kind: 'explain',
            figure: { svg: figNine, alt: q('Cặp số 9 có một chiếc dài hơn chiếc kia; cặp số 22 có một chiếc ngắn hơn chiếc kia.', 'In pair 9 one chromosome is longer than the other; in pair 22 one is shorter.') },
            prompt: q('Bệnh bạch cầu tuỷ mạn tính là một loại ung thư máu. Tế bào bệnh thường vẫn đủ 46 NST, nhưng một chiếc số 9 dài ra và một chiếc số 22 ngắn đi. Đột biến nào giải thích được cả hai?', 'Chronic myeloid leukemia is a blood cancer. Diseased cells usually still have 46 chromosomes, but one number 9 is longer and one number 22 is shorter. Which mutation explains both?'),
            options: [
              { text: q('Mất một đoạn ở NST số 22', 'Loss of a piece of chromosome 22'), feedback: q('Cách này giải thích được chiếc số 22. Còn chiếc số 9 dài ra thì vì sao?', 'That accounts for number 22. But why is number 9 longer?') },
              { text: q('Lặp một đoạn ở NST số 9', 'A doubled piece in chromosome 9'), feedback: q('Cách này giải thích được chiếc số 9. Còn chiếc số 22 ngắn đi thì vì sao?', 'That accounts for number 9. But why is number 22 shorter?') },
              { text: q('Chuyển đoạn giữa hai NST này', 'A translocation between the two'), correct: true, feedback: q('Đúng. Hai chiếc đổi khúc dài ngắn khác nhau nên bên dài ra, bên ngắn đi.', 'Right. They swapped pieces of unequal length, so one grew and one shrank.') },
              { text: q('Tế bào thừa một NST số 9', 'One extra chromosome 9 in the cell'), feedback: q('Thừa một chiếc thì tổng số NST phải đổi. Con xem lại con số trong đề.', 'An extra one would change the total. Check the number in the question.') }
            ],
            explain: q('Đột biến này xuất hiện trong tế bào máu khi người ta đã ra đời, không truyền cho con. Sách học của con có thể ghi “cấp tính”; tài liệu y khoa ghi “mạn tính”.', 'This mutation arises in blood cells during a person’s life and is not passed to children. Your school book may say “acute”; medical sources say “chronic”.')
          },
          {
            id: 'b9cm-p6', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử cả bốn loại cây dưới đây đều có giống tam bội. Bốn nhà cùng đổi sang giống tam bội. Nhà nào dễ mất mùa nhất?', 'Suppose all four plants below come in a triploid variety and all four growers switch to it. Who is most likely to lose the harvest?'),
            options: [
              { text: q('Nhà trồng dâu lấy lá nuôi tằm', 'The one growing mulberry leaves for silkworms'), feedback: q('Nhà này cần lá. Cây tam bội có kém lá đi không?', 'This grower needs leaves. Do triploids make poor leaves?') },
              { text: q('Nhà trồng đậu xanh lấy hạt', 'The one growing mung beans for their seeds'), correct: true, feedback: q('Đúng. Muốn chọn giống phải xem mình thu hoạch phần nào của cây.', 'Right. Choosing a variety depends on which part you harvest.') },
              { text: q('Nhà trồng cải củ lấy củ', 'The one growing radishes for their roots'), feedback: q('Củ lớn lên nhờ tế bào thường phân chia, không cần giao tử.', 'Roots grow from ordinary cells dividing. They need no gametes.') },
              { text: q('Nhà trồng dưa hấu lấy quả', 'The one growing watermelons for their fruit'), feedback: q('Con nhớ lại quả dưa bên phải ở đầu bài. Quả đó có bán được không?', 'Remember the melon on the right at the start. Could it be sold?') }
            ],
            explain: q('Hạt cần giao tử tốt, mà cây 3n hầu như không có. Đậu xanh 3n sẽ gần như không cho hạt. Lá, củ và phần thịt quả thì vẫn thu được.', 'Seeds need working gametes, and 3n plants have almost none. A 3n mung bean would give hardly any beans. Leaves, roots and fruit flesh can still be harvested.')
          }
        ]
      },
      apply: {
        intro: q('Con là người đi mua giống, trồng cây và trả lời thắc mắc của khách. Mỗi việc cần một quyết định.', 'You buy young stock, grow plants and answer customers. Each job needs a decision.'),
        mission: q('Cắt hai dải giấy khác màu, chia mỗi dải thành 6 ô và ghi chữ. Cắt rồi dán lại để làm đủ bốn dạng đột biến cấu trúc, đố người nhà gọi tên.', 'Cut two paper strips of different colours, mark 6 boxes on each and write letters in them. Cut and tape them to show all four structural mutations, then ask your family to name each one.'),
        questions: [
          {
            id: 'b9cm-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Một trại bán tôm sú giống và nói đó là tôm tam bội, lớn nhanh. Con muốn kiểm tra trước khi mua. Cách nào chắc nhất?', 'A hatchery sells young tiger shrimp and says they are fast-growing triploids. You want to check before buying. Which way is the most reliable?'),
            options: [
              { text: q('Đếm NST trong tế bào của vài con tôm', 'Count the chromosomes in cells of a few shrimp'), correct: true, feedback: q('Đúng. Tam bội là nói về số bộ NST nên phải đếm đúng thứ đó.', 'Right. Triploid is about chromosome sets, so check exactly that.') },
              { text: q('Cân từng con, con nào nặng là tam bội', 'Weigh each one; the heavy ones are triploid'), feedback: q('Tôm được ăn nhiều cũng nặng. Cân nặng có nói được số NST không?', 'Well-fed shrimp are heavy too. Does weight tell you the chromosome number?') },
              { text: q('Nhìn màu vỏ, con nào sẫm là tam bội', 'Look at the shells; the dark ones are triploid'), feedback: q('Màu vỏ còn đổi theo nước và thức ăn. Con cần thứ gắn thẳng với chữ “tam bội”.', 'Shell colour also changes with water and food. Look for something tied directly to “triploid”.') },
              { text: q('Đọc một gene xem có cặp nucleotide nào đổi', 'Read one gene to see if a base pair has changed'), feedback: q('Cách này tìm đột biến gene. Tam bội có cần gene nào đổi trình tự không?', 'That finds a gene mutation. Does a triploid need any gene to change its sequence?') }
            ],
            explain: q('Tôm tam bội có ba bộ NST, đếm là biết. Trong các thử nghiệm, tôm sú 3n lớn nhanh hơn tôm 2n, nhưng con to chưa chắc đã là 3n.', 'A triploid has three chromosome sets, so counting settles it. In trials 3n tiger shrimp grew faster than 2n ones, but a big shrimp is not always 3n.')
          },
          {
            id: 'b9cm-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Bác Tư có một cây chuối tam bội rất ngon và muốn thêm nhiều cây giống hệt như vậy. Bác nên làm cách nào?', 'A farmer has one excellent triploid banana plant and wants many more exactly like it. What is the best way?'),
            options: [
              { text: q('Gom hạt trong những quả chín để gieo', 'Collect seeds from ripe fruit and sow them'), feedback: q('Con thử nhớ lần gần nhất ăn chuối. Con có thấy hạt nào gieo được không?', 'Think of the last banana you ate. Did you see any seed you could sow?') },
              { text: q('Tách các chồi con mọc từ gốc đem trồng', 'Split off the shoots at its base and plant them'), correct: true, feedback: q('Đúng. Chồi lớn lên nhờ nguyên phân nên giữ đủ ba bộ NST của cây mẹ.', 'Right. Shoots grow by mitosis, so they keep all three chromosome sets.') },
              { text: q('Lấy phấn chuối rừng thụ phấn cho cây', 'Pollinate it with pollen from wild bananas'), feedback: q('Con của hai cây khác nhau có giống hệt một cây không? Cây 3n có giao tử tốt không?', 'Is the offspring of two plants identical to one of them? Does a 3n plant have good gametes?') },
              { text: q('Chiếu tia phóng xạ vào hoa cho đậu hạt', 'Expose its flowers to radiation to get seeds'), feedback: q('Tia phóng xạ gây thêm sai hỏng ngẫu nhiên, lại nguy hiểm. Bác cần cây giống hệt cơ mà.', 'Radiation adds random damage and is dangerous. The farmer wants identical plants.') }
            ],
            explain: q('Tách chồi là nhân giống không cần giao tử, nên không bị vướng chuyện ba bộ NST. Các cây con giống nhau nên cũng dễ cùng mắc một bệnh, cần chọn chồi khoẻ.', 'Splitting shoots needs no gametes, so the three sets cause no trouble. The new plants are all alike, so one disease can hit them all. Choose healthy shoots.')
          },
          {
            id: 'b9cm-a3', type: 'open', kind: 'real-world',
            prompt: q('Một người khách thấy bảng “dưa hấu tam bội” liền nói: “Đột biến nào cũng có hại, tôi không mua.” Con trả lời người đó thế nào? Nêu một ví dụ có ích, một ví dụ gây bệnh và giải thích.', 'A customer sees the sign “triploid watermelon” and says: “Every mutation is harmful. I won’t buy it.” What would you answer? Give one useful example, one that causes disease, and explain.'),
            points: [
              q('Nêu một đột biến NST có ích và nói rõ ích ở chỗ nào.', 'Names a useful chromosome mutation and says what it is good for.'),
              q('Nêu một đột biến NST gây bệnh ở người và nói NST nào thay đổi.', 'Names one that causes disease in people and says which chromosome changed.'),
              q('Giải thích vì sao thừa hay thiếu vài NST thường hại hơn tăng đều cả bộ.', 'Explains why a few extra or missing chromosomes often do more harm than whole extra sets.')
            ],
            model: q(
              'Không phải đột biến nào cũng có hại. Dưa hấu tam bội gần như không có hạt, ăn rất tiện. Còn thiếu một đoạn NST số 5 gây hội chứng mèo kêu. Thừa hoặc thiếu một phần làm các gene mất cân bằng. Tăng đều cả bộ thì các gene vẫn cân nhau, nhất là cây chịu được khá tốt.',
              'Not every mutation is harmful. A triploid watermelon has almost no seeds and is easy to eat. But a missing piece of chromosome 5 causes cri-du-chat syndrome. Losing or gaining a part throws the genes off balance, while whole extra sets keep them in proportion, and plants in particular cope well with that.'
            ),
            explain: q('Có hại hay không tuỳ vào gene nào thay đổi, thay đổi bao nhiêu và ở loài nào.', 'Whether it is harmful depends on which genes change, by how much, and in which species.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9cm-r1', front: q('Đột biến nhiễm sắc thể gồm hai nhóm lớn nào?', 'What are the two major groups of chromosome mutations?'), back: q('Đột biến cấu trúc NST (mất, lặp, đảo, chuyển đoạn) và đột biến số lượng NST (lệch bội, đa bội).', 'Structural mutations (deletion, duplication, inversion, translocation) and numerical mutations (aneuploidy, polyploidy).') },
          { id: 'b9cm-r2', front: q('Mất đoạn và lặp đoạn khác nhau thế nào về số lượng gene?', 'How do deletion and duplication differ in gene count?'), back: q('Mất đoạn làm giảm số lượng gene trên NST; lặp đoạn làm tăng số bản sao của một đoạn gene.', 'Deletion reduces gene count on a chromosome; duplication increases copies of a gene segment.') },
          { id: 'b9cm-r3', front: q('Đảo đoạn có làm thay đổi số lượng đoạn trên NST không?', 'Does inversion change the number of segments on a chromosome?'), back: q('Không; đảo đoạn chỉ quay ngược 180° trình tự các đoạn gene trên NST đó.', 'No; inversion only rotates the order of gene segments by 180 degrees.') },
          { id: 'b9cm-r4', front: q('Nêu 2 ví dụ đột biến cấu trúc NST ở người.', 'Name 2 structural chromosome mutations in humans.'), back: q('Mất đoạn cánh ngắn NST số 5 gây hội chứng mèo kêu; chuyển đoạn giữa NST số 9 và 22 gây ung thư bạch cầu tuỷ mạn tính.', 'Short-arm deletion on chromosome 5 causes cri-du-chat; translocation between chromosomes 9 and 22 causes chronic myeloid leukemia.') },
          { id: 'b9cm-r5', front: q('Phân biệt lệch bội và đa bội.', 'Distinguish aneuploidy from polyploidy.'), back: q('Lệch bội tăng/giảm NST ở một vài cặp (Down 3 NST 21, Edwards 3 NST 18, Klinefelter XXY); đa bội tăng đều mọi cặp (> 2n: 3n, 4n, 6n).', 'Aneuploidy alters one or a few pairs (Down 3 chr 21, Edwards 3 chr 18, Klinefelter XXY); polyploidy multiplies every set (> 2n: 3n, 4n, 6n).') },
          { id: 'b9cm-r6', front: q('Kể 3 giống đa bội có ích trong nông nghiệp và thuỷ sản.', 'Name 3 useful polyploid varieties in farming and aquaculture.'), back: q('Dưa hấu/chuối/nho 3n không hạt, củ cải đường 3n = 27, lúa mì 6n, bông 4n, tôm sú 3n lớn nhanh.', 'Seedless 3n watermelon/banana/grape, 3n = 27 sugar beet, 6n wheat, 4n cotton, and fast-growing 3n tiger shrimp.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

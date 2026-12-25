/* Lesson: b9-chromosomes-division (Nhiễm sắc thể, nguyên phân, giảm phân, Sinh 9). Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn KHTN 9.
 * Sources, all read 2026-12-25:
 * - Human 46 chromosomes, 23 pairs: MedlinePlus Genetics (NIH), "How many chromosomes do people have?", https://medlineplus.gov/genetics/understanding/basics/howmanychromosomes/
 * - Dog 2n = 78: Szczerbal & Switonski 2021, "Clinical Cytogenetics of the Dog: A Review", Animals 11(4):947, https://www.mdpi.com/2076-2615/11/4/947/html
 * - Chicken 2n = 78: Griffin et al. 2026, "Chromosome evolution in birds", Encyclopedia 6(6), https://doi.org/10.3390/encyclopedia6060130 (read at https://kar.kent.ac.uk/115606/)
 * - Corn 20, rice 24, tomato 24, pea 14, cabbage 18, fruit fly 8, chimpanzee 48: list citing Simmonds and others, https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count
 * - One egg from each primary oocyte, polar bodies degenerate; four sperm from each primary spermatocyte: OpenStax Biology 2e, 43.3,
 *   https://openstax.org/books/biology-2e/pages/43-3-human-reproductive-anatomy-and-gametogenesis
 * - Blood cells stopped in metaphase to look at chromosomes: Thermo Fisher protocol "Preparation of Peripheral Blood Cells for Chromosome Analysis",
 *   https://www.thermofisher.com/us/en/home/references/protocols/immunology/immunology-protocols/preparation-of-peripheral-blood-cells-for-chromosome-analysis.html
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg, card = S.card, INK = '#0f172a';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }

  /* Chromosomes: token = size (L, M, S) + parent (1 mother, 2 father) + x when it has two sister chromatids.
   * One path.ct for each chromatid, one circle.cen for each centromere, so every drawing can be counted. */
  var LEN = { L: 36, M: 25, S: 15 }, RED = '#dc2626', BLUE = '#1d4ed8';
  function chr(tok, x, y) {
    var h = LEN[tok[0]] / 2, dad = tok[1] === '2', two = tok[2] === 'x', c = dad ? BLUE : RED;
    var d = two ? ['M-8,' + -h + ' Q3,0 -8,' + h, 'M8,' + -h + ' Q-3,0 8,' + h] : ['M0,' + -h + ' V' + h];
    return '<g class="chr" data-c="' + tok + '" transform="translate(' + x + ' ' + y + ')">' + d.map(function (p) {
      return '<path class="ct" d="' + p + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' + (dad ? '<path class="band" d="' + p + '" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 4"/>' : '');
    }).join('') + '<circle class="cen" cx="0" cy="0" r="3.5" fill="#0f172a"/></g>';
  }
  function list(s) { return s.split(' ').filter(Boolean); }
  function row(toks, cx, y, gap) {
    return toks.map(function (t, i) { return chr(t, cx + (i - (toks.length - 1) / 2) * gap, y); }).join('');
  }
  /** What lies in a 120 x 124 cell. "a|b" = two groups on their way to the two ends. */
  function inside(s) {
    var g = s.split('|');
    if (g.length === 2) return row(list(g[0]), 60, 33, /x/.test(s) ? 28 : 17) + row(list(g[1]), 60, 91, /x/.test(s) ? 28 : 17);
    var t = list(s), per = t.length === 4 || t.length === 6 ? 2 : t.length > 6 ? 4 : t.length, rows = [], all = -6;
    while (t.length) rows.push(t.splice(0, per));
    var hs = rows.map(function (r) { var h = Math.max.apply(null, r.map(function (k) { return LEN[k[0]]; })) + 7; all += h + 6; return h; }), y = 62 - all / 2;
    return rows.map(function (r, i) { var out = row(r, 60, y + hs[i] / 2, per === 4 ? 22 : 32); y += hs[i] + 6; return out; }).join('');
  }
  function cell(x, y, k, s, line, wide, zoom) {
    return '<g class="cell" data-s="' + s + '" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><rect x="0" y="0" width="120" height="124" rx="34" fill="#fefce8" stroke="' + (line || '#a16207') + '" stroke-width="' + (wide || 3) + '"/>' + (zoom ? '<g transform="translate(' + 60 * (1 - zoom) + ' ' + 62 * (1 - zoom) + ') scale(' + zoom + ')">' + inside(s) + '</g>' : inside(s)) + '</g>';
  }
  /** A small cell with few chromosomes: they are drawn 1.5 times bigger. */
  function small(x, y, k, s) { return cell(x, y, k, s, null, null, 1.5); }
  function big(tok, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + chr(tok, 0, 0) + '</g>'; }
  /** A big dividing cell (200 x 200) with spindle lines. One group = a row in the middle; two groups = on their way to the ends. */
  function spindle(x, y, s) {
    var g = s.split('|').map(list), out = '<rect x="' + x + '" y="' + y + '" width="200" height="200" rx="60" fill="#fefce8" stroke="#a16207" stroke-width="3"/>', body = '';
    var cx = x + 100, gap = /x/.test(s) ? 42 : 34, top = y + 12, end = y + 188;
    function put(toks, cy, poles) {
      toks.forEach(function (t, i) {
        var px = cx + (i - (toks.length - 1) / 2) * gap;
        poles.forEach(function (p) { out += '<path class="spin" d="M' + cx + ',' + p + ' L' + px + ',' + cy + '" stroke="#94a3b8" stroke-width="1.8" fill="none"/>'; });
        body += '<g transform="translate(' + px + ' ' + cy + ') scale(1.4)">' + chr(t, 0, 0) + '</g>';
      });
    }
    if (g.length === 1) put(g[0], y + 100, [top, end]); else { put(g[0], y + 58, [top]); put(g[1], y + 142, [end]); }
    return '<g class="cell" data-s="' + s + '">' + out + body + '</g>';
  }

  /* Hook: a cut finger, one skin cell with 46, two new cells with "?". */
  function skin(x, y, r, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffe4d6" stroke="#c2410c" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 14) + '" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/>' + same(x, y + 8, s, '#5b21b6'); }
  var figHook = card(
    '<path d="M26,206 V74 Q26,34 62,34 Q98,34 98,74 V206" fill="#fcd9bd" stroke="#9a5b34" stroke-width="3"/><path d="M42,70 Q42,46 62,46 Q82,46 82,70 Q62,80 42,70" fill="#fff1e8" stroke="#9a5b34" stroke-width="2"/>' +
    '<path d="M30,150 h64" stroke="#e8b48f" stroke-width="3"/><path d="M50,118 q12,-8 24,2" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M76,118 L140,104" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>' + skin(184, 104, 42, '46') +
    S.arrow(232, 88, 272, 64) + S.arrow(232, 120, 272, 146) + skin(322, 56, 40, '?') + skin(322, 156, 40, '?') + lab(196, 190, 'tế bào da', 'skin cell'), 226);

  /* DNA -> DNA around histones -> packed chromosome. */
  function wave(up) { var d = 'M16,78', x = 16, k; for (k = 0; k < 5; k++, x += 20) d += ' Q' + (x + 10) + ',' + (78 + (k % 2 === up ? -26 : 26)) + ' ' + (x + 20) + ',78'; return d; }
  var beads = '';
  [172, 206, 240].forEach(function (x, i) { var y = i % 2 ? 92 : 64; beads += '<circle class="bead" cx="' + x + '" cy="' + y + '" r="14" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><path d="M' + (x - 14) + ',' + (y - 6) + ' Q' + x + ',' + (y + 3) + ' ' + (x + 14) + ',' + (y - 6) + ' M' + (x - 14) + ',' + (y + 5) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 14) + ',' + (y + 5) + '" fill="none" stroke="#7c3aed" stroke-width="3"/>'; });
  var figPack = card('<path d="' + wave(0) + '" fill="none" stroke="#7c3aed" stroke-width="4"/><path d="' + wave(1) + '" fill="none" stroke="#a78bfa" stroke-width="4"/>' + same(66, 146, 'DNA', '#5b21b6') +
    S.arrow(124, 78, 148, 78) + beads + lab(206, 146, 'quấn histone', 'on histones', '#92400e') + S.arrow(264, 78, 292, 78) + big('L1', 332, 74, 2.4) + lab(332, 146, 'NST', 'chromosome', '#991b1b'), 184);

  var figPairs = card(big('M1', 214, 44, 1.2) + lab(234, 50, 'từ mẹ', 'from mother', '#991b1b', 'start') + big('M2', 214, 106, 1.2) + lab(234, 112, 'từ bố', 'from father', '#1e3a8a', 'start') + same(270, 172, '2n = 4') + cell(20, 14, 1.35, 'L1 L2 S1 S2'), 196);
  var figGamete = card(cell(14, 16, 1, 'L1 L2 S1 S2') + S.arrow(142, 78, 176, 78) + small(186, 26, 0.8, 'L1 S2') + small(290, 26, 0.8, 'L2 S1') + same(74, 172, '2n = 4') + same(234, 160, 'n = 2') + same(338, 160, 'n = 2'), 188);

  var KINDS = [['Gà', 'Chicken', 78], ['Người', 'Human', 46], ['Lúa', 'Rice', 24], ['Ruồi giấm', 'Fruit fly', 8]];
  var figSpecies = card(KINDS.map(function (k, i) { var y = 14 + 52 * i; return lab(12, y + 18, k[0], k[1], INK, 'start') + '<rect class="bar" x="146" y="' + y + '" width="' + 2.4 * k[2] + '" height="26" rx="4" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>' + same(146 + 2.4 * k[2] + 12, y + 21, String(k[2]), '#1e3a8a', 'start'); }).join(''), 220);

  var figDouble = card(lab(62, 30, 'NST đơn', 'single', '#991b1b') + big('L1', 62, 122, 2.8) + S.arrow(106, 122, 156, 122) + lab(214, 30, 'NST kép', 'doubled', '#991b1b') + big('L1x', 214, 122, 2.8) +
    '<path d="M228,122 H268" stroke="#0f172a" stroke-width="2.5"/>' + lab(276, 128, 'tâm động', 'centromere', INK, 'start') + lab(214, 214, '2 chromatid chị em', '2 sister chromatids'), 246);

  function stage(s, vi, en, vi2, en2) { return card(spindle(14, 14, s) + lab(306, 84, vi, en, '#5b21b6') + lab(306, 146, vi2, en2), 228); }
  var figMeta = stage('L1x L2x S1x S2x', 'Kì giữa', 'Metaphase', 'một hàng', 'one row');
  var figAna = stage('L1 L2 S1 S2|L1 L2 S1 S2', 'Kì sau', 'Anaphase', 'bản rời nhau', 'copies part');
  var figMeio1 = stage('L1x S2x|L2x S1x', 'Giảm phân I', 'Meiosis I', 'cặp rời nhau', 'pairs part');
  function anaCell(x, s) { return cell(x, 48, 1.15, s); }
  var figMeio2 = card(lab(200, 30, 'Giảm phân II', 'Meiosis II', '#5b21b6') + '<g transform="translate(0 18)">' + anaCell(44, 'L1 S2|L1 S2') + anaCell(218, 'L2 S1|L2 S1') + '</g>', 222);
  var figMito = card(cell(10, 14, 1, 'L1 L2 S1 S2') + S.arrow(136, 76, 162, 76) + cell(172, 22, 0.86, 'L1 L2 S1 S2') + cell(284, 22, 0.86, 'L1 L2 S1 S2') + same(70, 172, '2n = 4') + same(224, 160, '2n = 4') + same(336, 160, '2n = 4'), 188);
  function four(y, a, b) { return [a, a, b, b].map(function (s, i) { return small(14 + 94 * i, y, 0.74, s); }).join(''); }
  var figFour = card(four(12, 'L1 S2', 'L2 S1') + lab(200, 134, 'hoặc', 'or') + four(168, 'L1 S1', 'L2 S2'), 270);
  var figJoin = card(small(12, 30, 0.86, 'L1 S2') + same(136, 90, '+') + small(154, 30, 0.86, 'L2 S2') + S.arrow(262, 82, 284, 82) + cell(290, 28, 0.82, 'L1 L2 S2 S2') +
    lab(64, 164, 'trứng', 'egg', '#991b1b') + lab(184, 164, 'tinh trùng', 'sperm', '#1e3a8a') + same(64, 214, 'n = 2') + same(180, 214, 'n = 2') + lab(336, 164, 'hợp tử', 'zygote') + same(336, 214, '2n = 4'), 232);

  var figSummary = card(lab(200, 28, 'Nguyên phân', 'Mitosis', '#166534') + cell(16, 56, 0.72, 'L1 L2 S1 S2') + S.arrow(112, 100, 138, 100) + cell(150, 56, 0.72, 'L1 L2 S1 S2') + cell(246, 56, 0.72, 'L1 L2 S1 S2') +
    lab(200, 180, 'Giảm phân', 'Meiosis', '#92400e') + cell(16, 212, 0.72, 'L1 L2 S1 S2') + S.arrow(112, 256, 130, 256) + small(138, 228, 0.51, 'L1 S2') + small(202, 228, 0.51, 'L1 S2') + small(266, 228, 0.51, 'L2 S1') + small(330, 228, 0.51, 'L2 S1'), 314);

  var figC2 = card(spindle(100, 12, 'L1x M2x S1x|L2x M1x S2x'), 224);

  /* p5: one pair after copying; the gene sits at the same height on all four chromatids. */
  function box(x, s) { return '<rect x="' + (x - 18) + '" y="42" width="36" height="36" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>' + same(x, 68, s); }
  function gene(x) { return '<rect class="gene" x="' + (x - 13) + '" y="56" width="26" height="9" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="2"/>'; }
  var figP5 = card(big('L1x', 114, 96, 3) + big('L2x', 290, 96, 3) + gene(99) + gene(129) + gene(275) + gene(305) + same(66, 68, 'A', '#991b1b') + box(172, '1') + same(240, 68, 'a', '#1e3a8a') + box(348, '2'), 190);

  KL.registerLesson({
    id: 'b9-chromosomes-division',
    version: 2,
    minutes: 30,
    summary: q(
      'Tế bào da chia đôi mà không mất nhiễm sắc thể nào, còn trứng và tinh trùng chỉ có một nửa. Con xem từng cặp nhiễm sắc thể đi đâu khi tế bào chia.',
      'A skin cell splits in two and loses no chromosome, yet eggs and sperm have only half. See where each chromosome pair goes when a cell divides.'
    ),
    terms: [
      q('nhiễm sắc thể (NST)', 'chromosome'),
      q('chromatid chị em', 'sister chromatids'),
      q('tâm động', 'centromere'),
      q('bộ NST lưỡng bội (2n)', 'diploid set (2n)'),
      q('bộ NST đơn bội (n)', 'haploid set (n)'),
      q('nguyên phân', 'mitosis'),
      q('giảm phân', 'meiosis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Nhiễm sắc thể', en: 'Chromosomes' }, url: 'https://www.youtube.com/watch?v=m153-DpIfVE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nguyên phân và giảm phân', en: 'Mitosis and meiosis' }, url: 'https://www.youtube.com/watch?v=QSGGUw8yy1A' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các kì phân bào', en: 'Stages of cell division' }, url: 'https://www.youtube.com/watch?v=SVHx6lKhxmo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem cấu trúc nhiễm sắc thể và bộ 2n, n (EN)', 'Chromosome structure diploid vs haploid (EN)'), url: search('chromosome structure sister chromatids centromere diploid haploid') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem so sánh nguyên phân và giảm phân (EN)', 'Mitosis vs meiosis compared (EN)'), url: search('mitosis vs meiosis side by side biology') }
    ],
    steps: {
      hook: {
        scenario: q('Con bị đứt tay, vài ngày sau vết thương lành. Tế bào da ở đó đã chia đôi để có thêm tế bào mới. Một tế bào da có 46 nhiễm sắc thể (NST).',
          'You cut your finger, and a few days later it has healed. Skin cells there split in two to make new ones. One skin cell has 46 chromosomes.'),
        prompt: q('Một tế bào da chia thành hai. Mỗi tế bào mới có bao nhiêu NST?', 'One skin cell splits into two. How many chromosomes does each new cell have?'),
        figure: { svg: figHook, alt: q('Ngón tay bị đứt; một tế bào da có 46 nhiễm sắc thể chia thành hai tế bào chưa biết số', 'A cut finger; one skin cell with 46 chromosomes splits into two cells with unknown numbers') },
        options: [
          { text: q('46 NST', '46 chromosomes') },
          { text: q('23 NST', '23 chromosomes') },
          { text: q('92 NST', '92 chromosomes') }
        ],
        answer: 0,
        reveal: q('Vẫn là 46. Trước khi chia, tế bào chép mỗi NST thành hai bản giống nhau. Hai bản tách ra, mỗi tế bào mới nhận một bản. Trứng và tinh trùng thì chỉ có 23 NST, vì chúng sinh ra từ giảm phân.',
          'Still 46. Before it splits, the cell copies each chromosome. The two copies part, and each new cell gets one. Eggs and sperm have only 23, because they come from meiosis.')
      },

      explore: {
        intro: q('Hai NST cùng cỡ là một cặp: chiếc đỏ từ mẹ, chiếc xanh vạch trắng từ bố. Chấm đen là chỗ hai bản dính nhau, gọi là **tâm động**. Con đọc câu hỏi, chọn hình A, B hoặc C. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'Two chromosomes of the same size are a pair: the red one from the mother, the blue one with white stripes from the father. The black dot, where two copies join, is the **centromere**. Read the question and pick A, B or C. Only the first guess counts.'),
        widget: 'b9-chromosomes-division/cell-divider',
        tasks: [
          { id: 'b9cd-t1', auto: true, text: q('Mở Nguyên phân. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Mitosis. Get 4 different questions right on the first guess.') },
          { id: 'b9cd-t2', auto: true, text: q('Mở Giảm phân. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Meiosis. Get 4 different questions right on the first guess.') },
          { id: 'b9cd-t3', auto: false, text: q('Nói thành lời cho một người nghe: tế bào con của hai cách chia khác nhau ở điểm nào?', 'Tell someone in your own words: how do the daughter cells of the two ways differ?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiễm sắc thể', 'Chromosomes'),
            items: [
              { svg: figPack, alt: q('Sợi DNA quấn quanh các hạt histone rồi cuộn thành nhiễm sắc thể', 'A DNA thread winds around histone beads and packs into a chromosome'),
                text: q('Sợi DNA rất dài quấn quanh protein histone rồi cuộn chặt thành NST. Các gene nằm nối nhau dọc theo NST.', 'A very long DNA thread winds around histone proteins and packs into a chromosome. Genes sit one after another along it.') },
              { svg: figPairs, alt: q('Tế bào có hai cặp nhiễm sắc thể tương đồng, mỗi cặp một chiếc từ mẹ và một chiếc từ bố', 'A cell with two homologous pairs; in each pair one is from the mother and one from the father'),
                text: q('Trong tế bào cơ thể, NST đi thành cặp tương đồng. Bộ NST có đủ các cặp là bộ lưỡng bội, kí hiệu 2n.', 'In body cells chromosomes come in homologous pairs. A set with complete pairs is diploid, written 2n.') },
              { svg: figGamete, alt: q('Tế bào 2n = 4 và hai giao tử n = 2, mỗi giao tử có một chiếc của mỗi cặp', 'A cell with 2n = 4 and two gametes with n = 2, each with one of each pair'),
                text: q('Trứng và tinh trùng là giao tử. Chúng chỉ có một chiếc của mỗi cặp, gọi là bộ đơn bội n.', 'Eggs and sperm are gametes. They carry only one of each pair, the haploid set n.') },
              { svg: figSpecies, alt: q('Số nhiễm sắc thể trong tế bào cơ thể: gà 78, người 46, lúa 24, ruồi giấm 8', 'Chromosomes in a body cell: chicken 78, human 46, rice 24, fruit fly 8'),
                text: q('Mỗi loài có bộ NST riêng, không chỉ khác số lượng mà còn khác hình dạng và cấu trúc.', 'Each species has its own set. Not only the number differs, but also the shape and structure.') },
              { svg: figDouble, alt: q('Một nhiễm sắc thể đơn được chép thành nhiễm sắc thể kép có hai chromatid dính nhau ở tâm động', 'A single chromosome is copied into a doubled one with two chromatids joined at the centromere'),
                text: q('Trước khi chia, DNA tái bản. NST đơn thành một NST kép, có hai chromatid chị em dính nhau ở tâm động.', 'Before division the DNA replicates. A single chromosome becomes one doubled chromosome: two sister chromatids joined at the centromere.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Gà có nhiều NST hơn người, nhưng không vì thế mà gà tiến hoá hơn. Số NST nhiều hay ít không cho biết mức độ tiến hoá.', 'Chickens have more chromosomes than humans, but that does not make them more evolved. The number says nothing about how evolved a species is.') },
          {
            type: 'check',
            question: {
              id: 'b9cd-c1', type: 'mcq', kind: 'explain',
              prompt: q('Tế bào rễ ngô có 2n = 20. Tế bào vừa chép xong NST và chưa chia. Lúc này trong tế bào có gì?', 'A corn root cell has 2n = 20. It has just copied its chromosomes and has not divided yet. What is in the cell now?'),
              options: [
                { text: q('20 NST, 40 chromatid', '20 chromosomes, 40 chromatids'), correct: true, feedback: q('Đúng. Hai chromatid còn chung một tâm động thì vẫn là một NST.', 'Right. While two chromatids share a centromere, they are one chromosome.') },
                { text: q('40 NST, 40 chromatid', '40 chromosomes, 40 chromatids'), feedback: q('Con đếm theo tâm động thử xem. Hai chromatid đang dính nhau có mấy tâm động?', 'Try counting centromeres. How many do two joined chromatids have?') },
                { text: q('40 NST, 80 chromatid', '40 chromosomes, 80 chromatids'), feedback: q('Con đã nhân đôi hai lần. Tế bào này mới chép mấy lần?', 'You doubled twice. How many times has this cell copied?') },
                { text: q('20 NST, 20 chromatid', '20 chromosomes, 20 chromatids'), feedback: q('Con vẽ thử một NST sau khi chép. Nó có mấy chromatid?', 'Draw one chromosome after copying. How many chromatids does it have?') }
              ],
              explain: q('Đếm NST thì đếm tâm động. Chép xong, mỗi NST có thêm một chromatid nhưng vẫn một tâm động, nên có 20 NST kép và 20 · 2 = 40 chromatid.', 'Count chromosomes by their centromeres. After copying, each one gains a chromatid but keeps one centromere: 20 doubled chromosomes and 20 · 2 = 40 chromatids.')
            }
          },
          {
            type: 'chain',
            title: q('Nguyên phân', 'Mitosis'),
            items: [
              { svg: figMeta, alt: q('Bốn nhiễm sắc thể kép xếp thành một hàng giữa tế bào', 'Four doubled chromosomes in one row across the middle of the cell'),
                text: q('Ở kì giữa, các NST kép xếp thành một hàng giữa tế bào. Lúc này NST cuộn chặt nhất nên hiện rõ.', 'At metaphase the doubled chromosomes stand in one row in the middle. They are packed most tightly now, so each one shows clearly.') },
              { svg: figAna, alt: q('Các chromatid chị em tách nhau, mỗi phía có đủ bốn nhiễm sắc thể đơn', 'Sister chromatids split; each side has all four single chromosomes'),
                text: q('Ở kì sau, hai chromatid chị em tách nhau đi về hai phía. Phía nào cũng có một bản của từng NST.', 'At anaphase the sister chromatids split and move to opposite sides. Each side gets one copy of every chromosome.') },
              { svg: figMito, alt: q('Một tế bào 2n = 4 thành hai tế bào con 2n = 4 giống nhau', 'One cell with 2n = 4 becomes two identical cells with 2n = 4'),
                text: q('Hai tế bào con giống hệt tế bào mẹ. Lớn lên, thay tế bào già, sinh sản vô tính đều nhờ nguyên phân.', 'Both daughter cells match the mother cell. Growth, replacing old cells and asexual reproduction all rely on mitosis.') }
            ]
          },
          {
            type: 'chain',
            title: q('Giảm phân', 'Meiosis'),
            items: [
              { svg: figMeio1, alt: q('Hai chiếc của mỗi cặp đi về hai phía, mỗi chiếc vẫn có hai chromatid', 'The two chromosomes of each pair go to opposite sides, each still with two chromatids'),
                text: q('Lần chia đầu (giảm phân I), hai NST của mỗi cặp tương đồng rời nhau. Chromatid chị em vẫn dính nhau.', 'In the first division (meiosis I) the two chromosomes of each homologous pair part. Sister chromatids stay joined.') },
              { svg: figMeio2, alt: q('Hai tế bào cùng chia, trong mỗi tế bào các chromatid chị em tách nhau', 'Two cells divide; in each one the sister chromatids split'),
                text: q('NST không chép thêm. Lần chia sau (giảm phân II), chromatid chị em mới tách nhau, tạo bốn tế bào con n.', 'There is no more copying. In the second division (meiosis II) the sister chromatids split, making four n daughter cells.') },
              { svg: figFour, alt: q('Hai cách các cặp rời nhau cho các tế bào con mang tổ hợp nhiễm sắc thể khác nhau', 'Two ways the pairs can part give daughter cells with different combinations'),
                text: q('Các cặp rời nhau độc lập, nên tế bào con mang những tổ hợp NST từ mẹ và từ bố khác nhau.', 'The pairs part independently, so daughter cells carry different mixes of the mother’s and father’s chromosomes.') },
              { svg: figJoin, alt: q('Trứng n = 2 gặp tinh trùng n = 2 tạo hợp tử 2n = 4', 'An egg with n = 2 meets a sperm with n = 2 and makes a zygote with 2n = 4'),
                text: q('Trứng gặp tinh trùng thì n thêm n thành 2n. Hợp tử nguyên phân nhiều lần để lớn thành cơ thể.', 'When egg meets sperm, n plus n makes 2n. The zygote then goes through mitosis many times to grow into a body.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bốn tế bào con không phải lúc nào cũng là bốn giao tử. Ở nữ, chỉ một tế bào lớn thành trứng, các tế bào kia rất nhỏ rồi tiêu biến.', 'Four daughter cells are not always four gametes. In females only one large cell becomes the egg; the others are tiny and break down.') },
          { type: 'callout', kind: 'tip', text: q('Tế bào nào giảm phân? Chỉ tế bào sinh dục ở giai đoạn chín. Hình ở đây vẽ gọn, chưa vẽ lúc hai NST tương đồng đổi đoạn cho nhau.', 'Which cells do meiosis? Only maturing germ cells. These drawings are simplified: they leave out homologous chromosomes swapping pieces.') },
          {
            type: 'check',
            question: {
              id: 'b9cd-c2', type: 'mcq', kind: 'explain',
              figure: { svg: figC2, alt: q('Tế bào đang chia, mỗi phía có ba nhiễm sắc thể kép: một dài, một vừa, một ngắn', 'A dividing cell; each side has three doubled chromosomes: one long, one medium, one short') },
              prompt: q('Một tế bào của loài có 2n = 6 đang chia như trong hình. Đây là lúc nào?', 'A cell of a species with 2n = 6 is dividing as in the picture. Which moment is this?'),
              options: [
                { text: q('Kì sau của giảm phân I', 'Anaphase of meiosis I'), correct: true, feedback: q('Đúng. Con đã nhìn xem cái gì đang rời nhau.', 'Right. You checked what is moving apart.') },
                { text: q('Kì sau của nguyên phân', 'Anaphase of mitosis'), feedback: q('Con nhìn từng NST đang đi về một phía. Chromatid chị em đã rời nhau chưa?', 'Look at each moving chromosome. Have its sister chromatids split yet?') },
                { text: q('Kì sau của giảm phân II', 'Anaphase of meiosis II'), feedback: q('Lúc đó mỗi tế bào chỉ còn một chiếc của mỗi cặp. Con tìm xem trong hình có đủ cả hai chiếc cùng cỡ không.', 'By then a cell has only one of each pair. Does this one still have both of the same size?') },
                { text: q('Kì giữa của nguyên phân', 'Metaphase of mitosis'), feedback: q('Ở kì giữa, các NST đứng ở đâu trong tế bào? Con so với hình.', 'Where do chromosomes stand at metaphase? Compare with the picture.') }
              ],
              explain: q('Mỗi NST vẫn có hai chromatid, còn hai chiếc cùng cỡ thì đi về hai phía. Các cặp tương đồng chỉ rời nhau như vậy ở lần chia đầu của giảm phân.', 'Each chromosome still has two chromatids, while the two of the same size go to opposite sides. Homologous pairs part like this only in the first division of meiosis.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Nguyên phân cho hai tế bào con đủ cặp; giảm phân cho bốn tế bào con, mỗi tế bào một chiếc của mỗi cặp', 'Mitosis gives two cells with complete pairs; meiosis gives four cells with one of each pair') },
        keyPoints: [
          { svg: figPack, alt: q('DNA cuộn thành nhiễm sắc thể', 'DNA packed into a chromosome'), text: q('NST gồm DNA quấn quanh protein histone, mang gene.', 'A chromosome is DNA wound around histones, and it carries genes.') },
          { svg: figDouble, alt: q('Nhiễm sắc thể đơn và kép', 'Single and doubled chromosome'), text: q('NST kép có hai chromatid chị em, chung một tâm động.', 'A doubled chromosome has two sister chromatids and one centromere.') },
          { svg: figGamete, alt: q('Bộ 2n và bộ n', 'Sets 2n and n'), text: q('Tế bào cơ thể có bộ 2n, giao tử có bộ n.', 'Body cells have 2n, gametes have n.') },
          { svg: figMito, alt: q('Kết quả nguyên phân', 'Result of mitosis'), text: q('Nguyên phân: hai tế bào con 2n, giống tế bào mẹ.', 'Mitosis: two 2n daughter cells, like the mother cell.') },
          { svg: figFour, alt: q('Kết quả giảm phân', 'Result of meiosis'), text: q('Giảm phân: bốn tế bào con n, mang tổ hợp NST khác nhau.', 'Meiosis: four n daughter cells with different mixes of chromosomes.') }
        ],
        links: [
          { lesson: 'b9-dna-gene', note: q('Hai chromatid chị em giống nhau vì DNA tái bản theo nguyên tắc bổ sung. Con xem lại cách DNA được chép.', 'Sister chromatids match because DNA is copied by base pairing. Look again at how DNA is copied.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9cd-p1', type: 'mcq', kind: 'compute',
            prompt: q('Trong bao phấn cây lúa (2n = 24) có 5 tế bào giảm phân xong. Có tất cả bao nhiêu tế bào con, mỗi tế bào có mấy NST?', 'In a rice anther (2n = 24), 5 cells finish meiosis. How many daughter cells are there in all, and how many chromosomes are in each?'),
            options: [
              { text: q('20 tế bào con, mỗi tế bào 12 NST', '20 daughter cells, 12 chromosomes in each'), correct: true, feedback: q('Đúng. Con đã tính cả hai lần chia.', 'Right. You counted both divisions.') },
              { text: q('10 tế bào con, mỗi tế bào 12 NST', '10 daughter cells, 12 chromosomes in each'), feedback: q('Con mới tính một lần chia. Sau đó các tế bào còn chia nữa không?', 'You counted one division. Do the cells divide again after it?') },
              { text: q('20 tế bào con, mỗi tế bào 24 NST', '20 daughter cells, 24 chromosomes in each'), feedback: q('Nếu hạt phấn vẫn đủ 24 NST thì sau khi thụ tinh, cây con sẽ có bao nhiêu?', 'If pollen kept all 24, how many would the new plant have after fertilization?') },
              { text: q('10 tế bào con, mỗi tế bào 24 NST', '10 daughter cells, 24 chromosomes in each'), feedback: q('Đó là kết quả khi 5 tế bào nguyên phân một lần.', 'That is what 5 cells give after one mitosis.') }
            ],
            explain: q('Mỗi tế bào chia hai lần ra 4 tế bào con, nên 5 · 4 = 20. Mỗi tế bào con giữ một chiếc của mỗi cặp, 24 : 2 = 12 NST.', 'Each cell divides twice and gives 4, so 5 · 4 = 20. Each daughter cell keeps one of each pair: 24 : 2 = 12 chromosomes.')
          },
          {
            id: 'b9cd-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết: “Tế bào cơ thể của chó và của gà đều có 78 NST. Vậy chó và gà có chung một bộ NST.” Minh sai ở đâu?', 'Minh writes: “Body cells of dogs and of chickens both have 78 chromosomes. So dogs and chickens share one chromosome set.” Where is the mistake?'),
            options: [
              { text: q('Chỉ so số lượng thì chưa đủ để kết luận', 'Comparing only the number is not enough to conclude'), correct: true, feedback: q('Đúng. Hai chùm chìa khoá có cùng số chìa vẫn mở những ổ khác nhau.', 'Right. Two key rings with the same number of keys still open different locks.') },
              { text: q('Chó phải nhiều NST hơn vì là động vật có vú', 'Dogs must have more because they are mammals'), feedback: q('Con nhìn lại số NST của người và của gà. Số NST có đi theo nhóm động vật không?', 'Look again at the numbers for humans and chickens. Does the number follow the animal group?') },
              { text: q('Số 78 là của giao tử, không phải tế bào cơ thể', 'The number 78 is for gametes, not for body cells'), feedback: q('Giao tử chỉ giữ một chiếc của mỗi cặp. Con thử tính số NST trong trứng gà.', 'A gamete keeps one of each pair. Work out the number in a hen’s egg cell.') },
              { text: q('Tế bào cơ thể của gà không có cặp tương đồng', 'Body cells of chickens have no homologous pairs'), feedback: q('Gà con nhận NST từ cả gà trống lẫn gà mái. Con nghĩ xem điều đó tạo ra gì.', 'A chick gets chromosomes from both the rooster and the hen. Think what that makes.') }
            ],
            explain: q('Hai con số bằng nhau chỉ là trùng hợp. NST của chó và của gà khác nhau về hình dạng, kích thước và các gene nằm trên đó.', 'The equal numbers are a coincidence. Dog and chicken chromosomes differ in shape, size and the genes they carry.')
          },
          {
            id: 'b9cd-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Ruồi giấm có 2n = 8. Giả sử đời nào trứng và tinh trùng cũng do nguyên phân tạo ra. Ruồi cháu (sau hai đời) có bao nhiêu NST trong mỗi tế bào?', 'Fruit flies have 2n = 8. Suppose eggs and sperm came from mitosis in every generation. How many chromosomes would a grandchild fly (two generations later) have in each cell?'),
            options: [
              { text: q('32 NST', '32 chromosomes'), correct: true, feedback: q('Đúng. Con đã tính đủ hai lần thụ tinh.', 'Right. You counted both fertilizations.') },
              { text: q('16 NST', '16 chromosomes'), feedback: q('Đó mới là ruồi con. Ruồi con lại tạo trứng và tinh trùng rồi thụ tinh thêm lần nữa.', 'That is only the child. It makes eggs and sperm too, and fertilization happens again.') },
              { text: q('24 NST', '24 chromosomes'), feedback: q('Con đang cộng thêm 8 ở mỗi đời. Ở đời thứ hai, mỗi giao tử mang bao nhiêu NST?', 'You added 8 each time. In the second generation, how many does each gamete carry?') },
              { text: q('8 NST', '8 chromosomes'), feedback: q('Số NST chỉ giữ nguyên khi giao tử mang một nửa. Giao tử ở đây mang bao nhiêu?', 'The number stays only if gametes carry half. How many do these gametes carry?') }
            ],
            explain: q('Trứng và tinh trùng đều mang 8 nên ruồi con có 8 + 8 = 16. Đời sau 16 + 16 = 32. Giảm phân giúp số NST của loài không tăng mãi như vậy.', 'Egg and sperm each carry 8, so the child has 8 + 8 = 16. The next one has 16 + 16 = 32. Meiosis keeps the number from growing like this.')
          },
          {
            id: 'b9cd-p4', type: 'mcq', kind: 'explain',
            prompt: q('Bệnh viện muốn đếm NST trong tế bào bạch cầu nên cho tế bào phân chia rồi dùng chất làm chúng dừng lại. Nên dừng tế bào vào lúc nào?', 'A hospital wants to count the chromosomes in white blood cells. It lets the cells divide, then stops them with a chemical. When should the cells be stopped?'),
            options: [
              { text: q('Khi NST xếp hàng ở giữa tế bào', 'When chromosomes line up mid-cell'), correct: true, feedback: q('Đúng. Lúc này từng chiếc ngắn, dày và dễ đếm.', 'Right. Each one is short, thick and easy to count now.') },
              { text: q('Khi DNA trong nhân đang tái bản', 'When the DNA in the nucleus is being copied'), feedback: q('Lúc DNA được chép, NST là sợi dài và mảnh. Con có đếm được một mớ sợi rối không?', 'During copying, chromosomes are long thin threads. Could you count a tangle of threads?') },
              { text: q('Khi hai tế bào con vừa tách khỏi nhau', 'When two daughter cells have just separated'), feedback: q('Lúc này NST bắt đầu giãn ra trong nhân mới. Con nghĩ xem như thế có dễ nhìn không.', 'By now chromosomes are loosening in the new nuclei. Would they be easy to see?') },
              { text: q('Khi tế bào đang lớn, chưa chép NST', 'While the cell grows, before copying'), feedback: q('Ở tế bào chưa chuẩn bị chia, NST giãn dài trong nhân. Con thử hình dung khi soi kính hiển vi.', 'In a cell not ready to divide, chromosomes are stretched out. Imagine that under a microscope.') }
            ],
            explain: q('Đó là kì giữa. Các NST kép cuộn chặt nhất và nằm riêng từng chiếc, nên chụp ảnh rồi đếm được.', 'That is metaphase. The doubled chromosomes are packed most tightly and lie apart, so they can be photographed and counted.')
          },
          {
            id: 'b9cd-p5', type: 'mcq', kind: 'connect',
            figure: { svg: figP5, alt: q('Một cặp nhiễm sắc thể kép; chiếc đỏ có một chromatid ghi A, chiếc xanh có một chromatid ghi a, hai chromatid còn lại là ô 1 và ô 2', 'One pair of doubled chromosomes; one red chromatid is marked A, one blue chromatid is marked a; the other two are box 1 and box 2') },
            prompt: q('Một cây đậu có kiểu gene Aa. Trong một tế bào, cặp NST mang gene này vừa tái bản xong. Ô 1 và ô 2 trong hình là allele nào?', 'A pea plant has the genotype Aa. In one cell, the pair carrying this gene has just replicated. Which alleles are in box 1 and box 2?'),
            options: [
              { text: q('Ô 1 là A, ô 2 là a', 'Box 1 is A, box 2 is a'), correct: true, feedback: q('Đúng. Mỗi chromatid mới là bản chép của chính chiếc bên cạnh.', 'Right. Each new chromatid is a copy of the one beside it.') },
              { text: q('Ô 1 là a, ô 2 là A', 'Box 1 is a, box 2 is A'), feedback: q('Chiếc màu đỏ mang A. Khi DNA của nó được chép, chữ có đổi không?', 'The red one carries A. When its DNA is copied, does the letter change?') },
              { text: q('Cả hai ô đều là A', 'Both boxes are A'), feedback: q('Ô 2 nằm trên chiếc màu xanh. Bản gốc ở chiếc đó mang chữ gì?', 'Box 2 is on the blue one. Which letter does its original carry?') },
              { text: q('Mỗi ô là A hay a đều được', 'Each box can be either A or a'), feedback: q('Hai chromatid chị em do cùng một sợi DNA chép ra. Con so với cách ghép cặp A–T, G–C.', 'Sister chromatids are copied from one DNA molecule. Think of the pairing A–T, G–C.') }
            ],
            explain: q('DNA tái bản cho hai bản giống nhau, nên hai chromatid của cùng một NST mang cùng allele. Hai NST tương đồng thì có thể mang allele khác nhau.', 'Replication makes two equal copies, so the two chromatids of one chromosome carry the same allele. Homologous chromosomes may carry different ones.')
          },
          {
            id: 'b9cd-p6', type: 'mcq', kind: 'explain',
            prompt: q('Một cây hoa tự thụ phấn. Con gieo hạt của cây thì cây con ra nhiều màu hoa. Con giâm cành thì cây con chỉ có một màu. Vì sao gieo hạt lại ra nhiều màu?', 'A flower plant pollinates itself. Its seeds grow into plants with several flower colours. Its cuttings all have one colour. Why do the seeds give several colours?'),
            options: [
              { text: q('Mỗi hạt nhận một tổ hợp NST riêng', 'Each seed gets its own mix of chromosomes'), correct: true, feedback: q('Đúng. Giao tử đã khác nhau, lại gặp nhau ngẫu nhiên.', 'Right. The gametes already differ, and they meet by chance.') },
              { text: q('Mỗi hạt có nhiều NST hơn tế bào của cành', 'Each seed has more chromosomes than a cutting'), feedback: q('Phôi trong hạt do hai giao tử n gặp nhau. Con cộng lại rồi so với tế bào cành.', 'The embryo in a seed comes from two n gametes. Add them and compare with a cutting.') },
              { text: q('Hạt lớn lên nhờ giảm phân, cành thì không', 'Seeds grow by meiosis, but cuttings do not'), feedback: q('Nếu cây lớn lên nhờ giảm phân thì sau mỗi lần chia, số NST trong tế bào sẽ ra sao?', 'If a plant grew by meiosis, what would happen to its chromosome number each time?') },
              { text: q('Hạt chỉ nhận NST từ hạt phấn, không từ noãn', 'Seeds get chromosomes from pollen only'), feedback: q('Nếu chỉ nhận từ hạt phấn thì tế bào phôi có đủ cặp tương đồng không?', 'If they came only from pollen, would the embryo have complete pairs?') }
            ],
            explain: q('Khi giảm phân, các cặp NST rời nhau độc lập nên có nhiều loại giao tử. Thụ tinh ghép chúng ngẫu nhiên. Cành giâm lớn lên nhờ nguyên phân nên giữ nguyên bộ gene của cây mẹ.', 'In meiosis the pairs part independently, so there are many kinds of gametes, and fertilization joins them by chance. A cutting grows by mitosis, so it keeps the parent’s genes.')
          }
        ]
      },

      apply: {
        intro: q('Con chọn cách làm cho một vườn lan, rồi theo dõi một phôi trong phòng thụ tinh ống nghiệm.', 'Choose a method for an orchid garden, then follow an embryo in an IVF lab.'),
        mission: q('Lấy 8 sợi len gồm hai màu và hai độ dài, buộc thành 4 NST kép của tế bào 2n = 4. Con di chuyển chúng qua nguyên phân, rồi qua giảm phân, và đếm NST trong từng tế bào con.', 'Take 8 pieces of yarn in two colours and two lengths. Tie them into the 4 doubled chromosomes of a cell with 2n = 4. Move them through mitosis, then meiosis, and count the chromosomes in each daughter cell.'),
        questions: [
          {
            id: 'b9cd-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn lan có một cây lai cho hoa rất lạ. Chủ vườn cần 500 cây có hoa y hệt cây đó. Nên chọn cách nào?', 'An orchid garden has one hybrid plant with very unusual flowers. The owner needs 500 plants with exactly the same flowers. Which way is best?'),
            options: [
              { text: q('Lấy một mẩu mô của cây đó đem nuôi cấy', 'Take a bit of its tissue and culture it'), correct: true, feedback: q('Đúng. Mọi tế bào mới đều mang bộ NST của cây đó.', 'Right. Every new cell carries that plant’s chromosome set.') },
              { text: q('Cho cây đó tự thụ phấn rồi gieo hạt', 'Let it pollinate itself and sow the seeds'), feedback: q('Cây lai có những cặp allele khác nhau. Khi tạo giao tử, các cặp đó đi đâu?', 'A hybrid has pairs of different alleles. Where do those go when gametes form?') },
              { text: q('Lai cây đó với cây có hoa giống nhất', 'Cross it with the most similar plant'), feedback: q('Cây con nhận một nửa số NST từ cây kia. Con nghĩ xem hoa có còn y hệt không.', 'The young plants get half their chromosomes from the other plant. Will the flowers stay the same?') },
              { text: q('Nuôi từng hạt phấn của cây đó thành cây', 'Grow each of its pollen grains into a plant'), feedback: q('Hạt phấn mang bộ n. So với cây ban đầu, nó thiếu gì?', 'A pollen grain carries n. What is missing compared with the first plant?') }
            ],
            explain: q('Nuôi cấy mô dựa vào nguyên phân nên cây con có bộ gene như cây ban đầu. Nuôi cấy tế bào gốc cũng dựa vào nguyên phân. Các cách còn lại đều qua giảm phân nên cây con khác đi.', 'Tissue culture relies on mitosis, so the young plants have the same genes as the first one. Stem-cell culture relies on it too. The other ways go through meiosis, so the plants differ.')
          },
          {
            id: 'b9cd-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trong thụ tinh ống nghiệm, trứng và tinh trùng gặp nhau ngoài cơ thể, phôi lớn vài ngày rồi được đưa vào tử cung. Ở bước nào một tế bào từ 23 NST thành 46 NST?', 'In IVF an egg and a sperm meet outside the body. The embryo grows for a few days and is then placed in the womb. At which step does a cell go from 23 to 46 chromosomes?'),
            options: [
              { text: q('Khi nhân tinh trùng kết hợp với nhân trứng', 'When the sperm nucleus joins the egg nucleus'), correct: true, feedback: q('Đúng. Hai bộ n gộp lại, các NST có đôi trở lại.', 'Right. Two n sets come together, and the chromosomes are in pairs again.') },
              { text: q('Khi hợp tử chia thành phôi có hai tế bào', 'When the zygote divides into a two-cell embryo'), feedback: q('Lần chia này là nguyên phân. Trước và sau khi chia, số NST của một tế bào có khác không?', 'This division is mitosis. Does the number in one cell differ before and after?') },
              { text: q('Khi phôi lớn lên có hàng chục tế bào', 'When the embryo grows to dozens of cells'), feedback: q('Số tế bào tăng lên. Con xem số NST trong từng tế bào có tăng theo không.', 'The number of cells goes up. Does the number inside each cell go up too?') },
              { text: q('Khi phôi được đưa vào tử cung người mẹ', 'When the embryo is placed in the mother’s womb'), feedback: q('Đưa phôi vào tử cung là đổi chỗ ở. Việc đó có thêm NST nào vào tế bào không?', 'Moving the embryo changes where it lives. Does that add any chromosome to a cell?') }
            ],
            explain: q('Giảm phân tạo trứng và tinh trùng có 23 NST. Thụ tinh gộp thành 23 + 23 = 46. Từ đó phôi lớn lên nhờ nguyên phân nên tế bào nào cũng giữ 46.', 'Meiosis makes eggs and sperm with 23. Fertilization joins them: 23 + 23 = 46. After that the embryo grows by mitosis, so each cell keeps 46.')
          },
          {
            id: 'b9cd-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Giảm phân chỉ là hai lần nguyên phân nối nhau.” Con giải thích cho bạn vì sao nói vậy chưa đúng.', 'Your friend says: “Meiosis is just two mitoses in a row.” Explain why that is not right.'),
            points: [
              q('Giảm phân chỉ chép NST một lần rồi chia hai lần; hai lần nguyên phân thì chép hai lần.', 'Meiosis copies the chromosomes once and divides twice; two mitoses copy them twice.'),
              q('Ở giảm phân I, các NST tương đồng rời nhau, còn nguyên phân tách chromatid chị em.', 'In meiosis I homologous chromosomes part, while mitosis splits sister chromatids.'),
              q('Giảm phân cho 4 tế bào con n khác nhau; hai lần nguyên phân cho 4 tế bào 2n giống nhau.', 'Meiosis gives 4 different n cells; two mitoses give 4 equal 2n cells.')
            ],
            model: q('Cả hai đều cho 4 tế bào con. Hai lần nguyên phân thì chép NST hai lần, nên 4 tế bào con đều 2n như tế bào mẹ. Giảm phân chỉ chép một lần. Lần chia đầu tách các cặp tương đồng, lần sau mới tách chromatid chị em, nên 4 tế bào con chỉ còn n và mang tổ hợp NST khác nhau.',
              'Both give 4 daughter cells. Two mitoses copy the chromosomes twice, so all 4 cells are 2n like the mother cell. Meiosis copies only once. The first division parts homologous pairs and only the second splits sister chromatids, so the 4 cells have n and carry different mixes.'),
            explain: q('Câu trả lời tốt nêu được số lần chép NST, cái gì rời nhau ở lần chia đầu, và bộ NST của tế bào con.', 'A good answer gives the number of copyings, what parts in the first division, and the set in the daughter cells.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9cd-r1', front: q('Nhiễm sắc thể được cấu tạo từ hai thành phần chính nào?', 'What two main components make up a chromosome?'), back: q('Cấu tạo từ DNA và protein histone, sắp xếp các gene theo chiều dọc trên NST.', 'Made of DNA and histone proteins, with genes arranged linearly along the chromosome.') },
          { id: 'b9cd-r2', front: q('Hình thái NST quan sát rõ nhất ở kì nào và gồm những phần nào?', 'When is chromosome shape clearest and what parts does it show?'), back: q('Rõ nhất ở kì giữa (trạng thái kép, đóng xoắn cực đại), gồm 2 chromatid chị em gắn ở tâm động.', 'Clearest at metaphase (maximally condensed), showing 2 sister chromatids joined at the centromere.') },
          { id: 'b9cd-r3', front: q('Phân biệt bộ NST lưỡng bội (2n) và đơn bội (n)?', 'Distinguish diploid (2n) and haploid (n) sets?'), back: q('Lưỡng bội 2n có ở tế bào sinh dưỡng (các cặp tương đồng); đơn bội n có ở giao tử (giảm một nửa).', 'Diploid 2n occurs in body cells (homologous pairs); haploid n occurs in gametes (half the count).') },
          { id: 'b9cd-r4', front: q('Số lượng NST nhiều hơn có chứng tỏ loài tiến hoá hơn không?', 'Does a higher chromosome count mean a species is more evolved?'), back: q('Không. Ví dụ gà 2n = 78 nhiều hơn người 2n = 46; cà chua và lúa nước đều 2n = 24 nhưng khác loài.', 'No. Chickens (2n = 78) have more than humans (2n = 46); tomato and rice both have 2n = 24 yet differ.') },
          { id: 'b9cd-r5', front: q('Kết quả và ý nghĩa chính của nguyên phân là gì?', 'What are the outcome and main roles of mitosis?'), back: q('1 tế bào mẹ (2n) → 2 tế bào con (2n) giống mẹ; giúp sinh trưởng, sửa chữa mô và sinh sản vô tính.', '1 parent (2n) → 2 identical 2n cells; enables growth, tissue repair, and asexual reproduction.') },
          { id: 'b9cd-r6', front: q('Kết quả và ý nghĩa chính của giảm phân là gì?', 'What are the outcome and main roles of meiosis?'), back: q('1 tế bào sinh dục chín (2n) → 4 tế bào con (n); kết hợp thụ tinh giữ ổn định 2n và tạo biến dị tổ hợp.', '1 maturing germ cell (2n) → 4 haploid (n) cells; with fertilization maintains 2n and creates diversity.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

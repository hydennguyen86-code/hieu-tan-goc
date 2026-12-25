/* Lesson: b9-dna-gene — DNA và gene, tái bản, phiên mã (KHTN 9). */
/* Nâng cấp v2, nguồn đã đối chiếu (đọc ngày 25/12/2026):
 * 1. Số gene người: GENCODE, Human Release 47, 19 433 gene mã hoá protein: https://www.gencodegenes.org/human/stats_47.html (sách học ghi khoảng 21 300 gene).
 * 2. Nhiễm sắc thể số 1 dài khoảng 249 triệu cặp nucleotide: MedlinePlus Genetics, Chromosome 1: https://medlineplus.gov/genetics/chromosome/1/
 *    249 000 000 × 3,4 Å ≈ 8,5 cm (sách học ghi DNA dài "hàng trăm micromet").
 * 3. Khoảng cách 3,4 Å giữa hai cặp: BioNumbers 100667, 100669 (dẫn Lehninger): https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100669
 *    Sợi DNA khô có 10 cặp mỗi vòng (34 Å, như sách học); trong dung dịch là 10,4–10,5 cặp. Bài viết "khoảng 10 cặp", không câu hỏi nào dùng số này.
 * 4. Hai người bất kì khác nhau trung bình khoảng 0,4 % hệ gene (tức vài chữ trên 1 000): NHGRI, Human Genomic Variation (1/2/2023):
 *    https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genomic-variation
 * 5. Sinh đôi cùng trứng có hồ sơ DNA (STR) giống nhau: NIJ, Statistical Calculations and Source Attribution (nij.ojp.gov).
 * 6. Amatoxin trong nấm độc chặn RNA polymerase II, làm giảm mRNA và protein: https://pmc.ncbi.nlm.nih.gov/articles/PMC10671307/ ;
 *    nấu chín không làm nấm hết độc: StatPearls, https://statpearls.com/point-of-care/30396
 * 7. Thành phần RNA của SARS-CoV-2 (NC_045512): A 29,94 %, U 32,08 %, G 19,61 %, C 18,37 %: Sci Rep 2020, https://doi.org/10.1038/s41598-020-69342-y
 *    (câu b9dg-a2 dùng số làm tròn 30, 32, 20, 18); RNA một mạch: https://pmc.ncbi.nlm.nih.gov/articles/PMC7875716/ */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', GREY = '#475569', OLD = '#1d4ed8', NEW = '#c2410c', RNA = '#7e22ce';
  var FILL = { A: '#bbf7d0', T: '#fecaca', G: '#fde68a', C: '#bfdbfe', U: '#e9d5ff', '?': '#ffffff' };
  var DNA_MAP = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA_MAP = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pair(seq, map) { return seq.split('').map(function (c) { return map[c]; }).join(''); }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function path(d, line, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  /** A wavy thread: n arches of width w and height h. */
  function wave(x, y, w, n, h) { var d = 'M' + x + ',' + y; for (var i = 0; i < n; i++) d += ' q' + w / 2 + ',' + (i % 2 ? h : -h) + ' ' + w + ',0'; return d; }
  function disc(x, y, r, fill, line, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (line || GREY) + '" stroke-width="' + (w || 3) + '"/>'; }
  /** One letter tile, a wide. s names the strand: the tests read data-s and data-b. */
  function tile(x, y, c, s, a) {
    a = a || 34;
    return '<rect class="base" data-s="' + s + '" data-b="' + c + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + a + '" height="' + a + '" rx="6" fill="' + FILL[c] + '" stroke="#475569" stroke-width="2"' + (c === '?' ? ' stroke-dasharray="5 4"' : '') + '/>' + same(r1(x + a / 2), r1(y + a / 2 + 7.5), c, INK, 'middle', a < 32 ? 21 : 22);
  }
  function row(x, y, seq, s, step, a) { return seq.split('').map(function (c, i) { return tile(x + i * step, y, c, s, a); }).join(''); }
  function rail(x1, x2, y, color) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/>'; }
  /** Hydrogen bonds between two rows: 2 for A–T and A–U, 3 for G–C. */
  function bonds(x, y1, y2, seq, step, a) {
    return seq.split('').map(function (c, i) {
      return (c === 'G' || c === 'C' ? [-8, 0, 8] : [-5, 5]).map(function (dx) { var X = r1(x + i * step + a / 2 + dx); return '<line class="bond" x1="' + X + '" y1="' + y1 + '" x2="' + X + '" y2="' + y2 + '" stroke="#334155" stroke-width="3"/>'; }).join('');
    }).join('');
  }
  /** A double-stranded piece: top row seq, bottom row paired by map. */
  function duplex(x, y, seq, o) {
    var a = o.a || 34, step = o.step || a + 8, gap = o.gap || 14, w = step * (seq.length - 1) + a, low = y + a + gap;
    return rail(x - 4, x + w + 4, y - 6, o.top || OLD) + rail(x - 4, x + w + 4, low + a + 6, o.low || OLD) +
      row(x, y, seq, o.id + '-top', step, a) + row(x, low, pair(seq, o.map || DNA_MAP), o.id + '-low', step, a) + bonds(x, y + a + 2, low - 2, seq, step, a);
  }
  function face(x, y, hair) { return disc(x, y, 24, '#fcd9b6', '#7c2d12') + path('M' + (x - 24) + ',' + (y - 4) + ' Q' + x + ',' + (y - 44) + ' ' + (x + 24) + ',' + (y - 4), hair, 8) + disc(x - 8, y + 1, 2, INK, INK, 1) + disc(x + 8, y + 1, 2, INK, INK, 1) + path('M' + (x - 8) + ',' + (y + 11) + ' Q' + x + ',' + (y + 17) + ' ' + (x + 8) + ',' + (y + 11), '#7c2d12', 2.5); }
  /** A plain ladder (or half of it, for RNA) as an icon. */
  function ladder(x, y, w, h, c1, c2) {
    var out = '';
    for (var i = 0; i * 14 + 7 < w; i++) out += '<line x1="' + (x + 7 + i * 14) + '" y1="' + y + '" x2="' + (x + 7 + i * 14) + '" y2="' + (c2 ? y + h : y + h / 2) + '" stroke="#64748b" stroke-width="4"/>';
    return out + rail(x, x + w, y, c1) + (c2 ? rail(x, x + w, y + h, c2) : '');
  }

  var picHook = card(face(50, 52, '#1e293b') + face(50, 172, '#78350f') + lab(50, 100, 'Con', 'You', INK) + lab(50, 220, 'Bạn', 'Friend', INK) +
    row(112, 38, 'GATTCA', 'hook', 44) + row(112, 158, '??????', 'hidden', 44), 252);
  var picCell = card(disc(98, 104, 82, '#ecfccb', '#4d7c0f', 4) + disc(92, 104, 42, '#dbeafe', OLD, 3) + path(wave(66, 104, 16, 3, 20), OLD, 5) + path(wave(128, 150, 16, 2, 14), RNA, 5) +
    path('M138,96 L222,62', '#64748b', 3, ' stroke-dasharray="6 6"') + path('M166,150 L222,154', '#64748b', 3, ' stroke-dasharray="6 6"') + ladder(236, 42, 140, 38, OLD, OLD) + same(306, 112, 'DNA', OLD) + ladder(236, 146, 140, 38, RNA) + same(306, 198, 'RNA', RNA), 212);
  var picStrand = card(rail(40, 360, 56, OLD) + ['A', 'C', 'G', 'T'].map(function (c, i) { var x = 66 + i * 82; return path('M' + (x + 17) + ',56 V84', '#64748b', 4) + disc(x + 17, 56, 12, '#e2e8f0', OLD) + tile(x, 84, c, 'strand'); }).join('') +
    '<rect x="134" y="32" width="62" height="98" rx="10" fill="none" stroke="#b91c1c" stroke-width="3" stroke-dasharray="7 5"/>' + lab(165, 162, 'một nucleotide', 'one nucleotide', '#b91c1c'), 196);
  function bigPair(y, c, d) {
    var n = c === 'G' ? 3 : 2, out = tile(92, y, c, 'rule-left', 46) + tile(262, y, d, 'rule-right', 46);
    (n === 3 ? [-14, 0, 14] : [-8, 8]).forEach(function (dy) { out += '<line class="bond" x1="144" y1="' + (y + 23 + dy) + '" x2="256" y2="' + (y + 23 + dy) + '" stroke="#334155" stroke-width="5" stroke-dasharray="10 7"/>'; });
    return out;
  }
  var picPairs = card('<line x1="80" y1="20" x2="80" y2="182" stroke="' + OLD + '" stroke-width="7"/><line x1="320" y1="20" x2="320" y2="182" stroke="' + OLD + '" stroke-width="7"/>' + bigPair(34, 'A', 'T') + bigPair(122, 'G', 'C') + same(42, 65, '2', '#b91c1c', 'middle', 26) + same(42, 153, '3', '#b91c1c', 'middle', 26), 202);
  /* unzipping: pairs 1–3 closed, 4–6 open */
  var picOpen = (function () {
    var seq = 'ACGTGA', low = pair(seq, DNA_MAP), out = '', X = function (i) { return 62 + 48 * i; };
    out += path('M54,68 H196 L212,28 H342', OLD, 6) + path('M54,172 H196 L212,212 H342', OLD, 6);
    seq.split('').forEach(function (c, i) { var d = i < 3 ? 0 : 40; out += tile(X(i), 74 - d, c, 'open-top') + tile(X(i), 132 + d, low[i], 'open-low'); });
    out += bonds(X(0), 110, 130, seq.slice(0, 3), 48, 34);
    return card(out + same(28, 76, '5′') + same(28, 180, '3′') + same(368, 36, '3′') + same(368, 220, '5′'), 240);
  })();
  /* 4 units for 1 Å: radius 10 Å = 40, one turn 34 Å = 136, a base pair every 3.4 Å. Right-handed: the front half runs down to the right. */
  var picHelix = (function () {
    var x0 = 92, cy = 86, R = 40, P = 136, SHIFT = 2.4, back = '', front = '', rungs = '';
    function at(t, ph) { return [r1(x0 + P * t / (2 * Math.PI)), r1(cy - R * Math.cos(t + ph))]; }
    [[0, OLD], [SHIFT, '#0f766e']].forEach(function (s) {
      for (var k = 0; k < 80; k++) {
        var a = k * Math.PI / 20, m = a + Math.PI / 40 + s[0], p = at(a, s[0]), z = at(a + Math.PI / 20, s[0]), f = Math.sin(m) > 0;
        var d = 'M' + p.join(',') + ' L' + z.join(',');
        if (f) front += path(d, s[1], 8, ' class="front"'); else back += path(d, s[1], 5, ' class="back" stroke-opacity="0.55"');
      }
    });
    for (var i = 0; i < 20; i++) { var t = (i + 0.5) * Math.PI / 5, u = at(t, 0), v = at(t, SHIFT); rungs += '<line class="rung" x1="' + u[0] + '" y1="' + u[1] + '" x2="' + v[0] + '" y2="' + v[1] + '" stroke="#94a3b8" stroke-width="3"/>'; }
    return card(back + rungs + front + path('M80,46 V126 M72,46 H88 M72,126 H88', '#b91c1c', 3, ' class="wide"') + path('M92,150 H228 M92,142 V158 M228,142 V158', '#b91c1c', 3, ' class="turn"') + same(38, 94, '20 Å', '#b91c1c') + same(160, 184, '34 Å', '#b91c1c'), 202);
  })();
  var picGene = card('<g transform="translate(0 12)">' + ladder(22, 58, 356, 44, OLD, OLD) + '<rect x="64" y="46" width="98" height="68" rx="8" fill="#fde047" fill-opacity="0.45" stroke="#a16207" stroke-width="3"/><rect x="232" y="46" width="112" height="68" rx="8" fill="#86efac" fill-opacity="0.45" stroke="#166534" stroke-width="3"/>' +
    '</g>' + lab(113, 24, 'gene này', 'one gene', '#713f12') + lab(288, 24, 'gene kia', 'another', '#166534') + S.arrow(113, 134, 113, 164, '#64748b', 4) + S.arrow(288, 134, 288, 164, '#64748b', 4) +
    path(wave(78, 184, 18, 4, 16), '#a16207', 6) + path(wave(243, 184, 18, 5, 16), '#166534', 6), 206);
  var picHair = card(path('M52,24 Q74,90 44,150', '#1e293b', 5) + '<ellipse cx="43" cy="164" rx="10" ry="17" fill="#fed7aa" stroke="#7c2d12" stroke-width="3"/>' + S.arrow(68, 112, 96, 112, '#64748b', 4) +
    [['Mẫu', 'Sample', 'GATC'], ['Người 1', 'Person 1', 'GTTC'], ['Người 2', 'Person 2', 'GATC']].map(function (p, i) { return lab(108, 45 + i * 60, p[0], p[1], INK, 'start') + row(222, 26 + i * 60, p[2], 'id' + i, 42); }).join('') + '<rect x="214" y="138" width="176" height="50" rx="10" fill="none" stroke="#166534" stroke-width="4"/>', 204);
  var picTwins = card(face(94, 60, '#1e293b') + face(306, 60, '#1e293b') + row(14, 104, 'CAGT', 'twin1', 42) + row(226, 104, 'CAGT', 'twin2', 42) + same(200, 128, '=', INK, 'middle', 26), 160);
  /* replication: the middle of the drawing, old strands apart, new letters pairing */
  var picFork = (function () {
    var seq = 'TCAGTC', low = pair(seq, DNA_MAP), X = function (i) { return 34 + 56 * i; };
    var out = rail(28, 356, 22, OLD) + rail(28, 356, 240, OLD) + row(34, 28, seq, 'f-old1', 56) + row(34, 200, low, 'f-old2', 56);
    out += row(X(0), 76, low.slice(0, 4), 'f-new1', 56) + row(X(0), 152, seq.slice(0, 4), 'f-new2', 56) + rail(28, X(3) + 40, 116, NEW) + rail(28, X(3) + 40, 146, NEW);
    out += bonds(X(0), 64, 74, seq.slice(0, 4), 56, 34) + bonds(X(0), 188, 198, seq.slice(0, 4), 56, 34);
    return card(out + S.arrow(356, 131, 278, 131, NEW, 4), 262);
  })();
  var picTwo = card(duplex(22, 70, 'ACTG', { id: 'mum', a: 30, step: 38, gap: 12 }) + S.arrow(180, 88, 222, 62, '#64748b', 4) + S.arrow(180, 124, 222, 150, '#64748b', 4) +
    duplex(238, 18, 'ACTG', { id: 'kid1', a: 30, step: 38, gap: 12, low: NEW }) + duplex(238, 124, 'ACTG', { id: 'kid2', a: 30, step: 38, gap: 12, top: NEW }), 218);
  var picRna = card(lab(14, 45, 'DNA', 'DNA', OLD, 'start') + rail(118, 368, 20, OLD) + row(122, 26, pair('TAGCA', DNA_MAP), 't-other', 50) +
    lab(14, 123, 'Khuôn', 'Template', OLD, 'start') + rail(118, 368, 98, OLD) + row(122, 104, 'TAGCA', 't-old', 50) + bonds(122, 140, 150, 'TAGCA', 50, 34) + same(14, 178, 'RNA', RNA, 'start') + row(122, 152, pair('TAGCA', RNA_MAP), 't-rna', 50) + rail(118, 368, 192, RNA), 208);
  var picThree = card(path(wave(20, 72, 24, 4, 26), RNA, 7) + same(68, 150, 'mRNA', RNA) +
    path('M186,38 V68 Q160,56 160,76 Q160,94 186,82 Q178,112 200,112 Q222,112 214,82 Q240,94 240,76 Q240,56 214,68 V38', RNA, 6) + disc(214, 26, 13, '#fde047', '#a16207') + same(200, 150, 'tRNA', RNA) +
    '<ellipse cx="332" cy="74" rx="46" ry="34" fill="#e9d5ff" stroke="' + RNA + '" stroke-width="4"/><ellipse cx="332" cy="108" rx="34" ry="14" fill="#d8b4fe" stroke="' + RNA + '" stroke-width="4"/>' + same(332, 150, 'rRNA', RNA), 170);
  var picSummary = card(ladder(24, 84, 112, 40, OLD, OLD) + same(80, 156, 'DNA', OLD) + S.arrow(150, 86, 236, 48, '#64748b', 4) + S.arrow(150, 126, 236, 164, '#64748b', 4) +
    ladder(252, 18, 126, 26, OLD, NEW) + ladder(252, 62, 126, 26, NEW, OLD) + lab(146, 40, 'Tái bản', 'Copy', NEW) + ladder(252, 150, 126, 38, RNA) + lab(152, 188, 'Phiên mã', 'Transcribe', RNA) + same(315, 196, 'RNA', RNA), 222);

  var picSameCount = card(same(28, 60, 'X') + duplex(62, 20, 'AGTCGACT', { id: 'x', a: 30, step: 40, gap: 12 }) + same(28, 164, 'Y') + duplex(62, 124, 'GGATCATC', { id: 'y', a: 30, step: 40, gap: 12 }), 218);
  var picP1 = card(rail(36, 364, 24, OLD) + row(40, 30, 'TGACCAG', 'p1-old', 47.5) + row(40, 82, '???????', 'p1-new', 47.5) + rail(36, 364, 122, NEW), 146);
  var picP2 = card([1, 2, 3, 4, 5, 6].map(function (n, i) { return same(143 + 42 * i, 32, String(n), GREY); }).join('') + lab(12, 69, 'Khuôn', 'Template', OLD, 'start') + row(126, 46, 'GATCAT', 'p2-old', 42) + lab(12, 125, 'Bài làm', 'Minh\'s', RNA, 'start') + row(126, 102, 'CUUGUA', 'p2-rna', 42), 156);
  function bar(x, y, c1, c2) { return rail(x, x + 76, y, c1) + rail(x, x + 76, y + 14, c2); }
  var picP4 = card(bar(24, 96, OLD, OLD) + S.arrow(118, 103, 158, 103, '#64748b', 4) + [0, 1].map(function (i) { return '<rect x="170" y="' + (56 + i * 58) + '" width="70" height="36" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>' + same(205, 82 + i * 58, '?', GREY); }).join('') + S.arrow(252, 103, 292, 103, '#64748b', 4) +
    [0, 1, 2, 3].map(function (i) { return '<rect x="304" y="' + (14 + i * 48) + '" width="76" height="36" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>' + same(342, 40 + i * 48, '?', GREY); }).join(''), 208);
  var picP5 = card([['A', 82], ['a', 152]].map(function (p) { return ladder(74, p[1] - 14, 300, 28, OLD, OLD) + '<rect x="168" y="' + (p[1] - 24) + '" width="98" height="48" rx="8" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + same(217, p[1] + 8, '?', INK) + same(40, p[1] + 8, p[0], INK, 'middle', 26); }).join('') + lab(217, 26, 'cùng một chỗ', 'the same place', '#713f12'), 194);
  var picA1 = card([[1, 50], [2, 150], [4, 250]].map(function (p) { var out = ''; for (var i = 0; i < p[0]; i++) out += bar(p[1] - 38, 88 + (i - (p[0] - 1) / 2) * 38, OLD, NEW); return '<g class="round" data-n="' + p[0] + '">' + out + '</g>'; }).join('') + same(350, 104, '…', INK, 'middle', 30), 186);
  /* 4 units for 1 % */
  var picA2 = card([['A', 30], ['U', 32], ['G', 20], ['C', 18]].map(function (p, i) { var x = 40 + 88 * i, h = p[1] * 4; return '<rect class="part" data-b="' + p[0] + '" x="' + x + '" y="' + (176 - h) + '" width="56" height="' + h + '" fill="' + FILL[p[0]] + '" stroke="#475569" stroke-width="2"/>' + same(x + 28, 176 - h - 10, p[1] + '%', INK) + same(x + 28, 206, p[0], INK, 'middle', 24); }).join('') + path('M24,177 H380', INK, 3), 220);

  function opt(vi, en, fvi, fen, ok) { var o = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) o.correct = true; return o; }
  KL.registerLesson({
    id: 'b9-dna-gene',
    version: 2,
    minutes: 30,
    summary: q('Vì sao chỉ bốn loại nucleotide mà làm nên DNA của mọi loài, và tế bào chép DNA thành DNA mới, thành RNA ra sao?',
      'How can just four nucleotides make the DNA of every species, and how do cells copy DNA into new DNA and into RNA?'),
    terms: [
      q('nucleic acid', 'nucleic acid'),
      q('nucleotide', 'nucleotide'),
      q('nguyên tắc bổ sung', 'base-pairing rule'),
      q('gene', 'gene'),
      q('tái bản DNA', 'DNA replication'),
      q('phiên mã', 'transcription')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Nucleic acid và gene', en: 'Nucleic acids and genes' }, url: 'https://www.youtube.com/watch?v=i0jAWERQG40' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tái bản DNA, phiên mã', en: 'DNA replication and transcription' }, url: 'https://www.youtube.com/watch?v=-CtC6NpX8ZQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cấu trúc DNA', en: 'DNA structure' }, url: 'https://www.youtube.com/watch?v=Nu49TYHfo2g' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem mô phỏng cấu trúc và tái bản DNA (EN)', 'DNA structure and replication animation (EN)'), url: search('DNA double helix structure and semiconservative replication animation') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem mô phỏng phiên mã DNA sang mRNA (EN)', 'Transcription DNA to mRNA animation (EN)'), url: search('transcription DNA to mRNA RNA polymerase animation') }
    ],
    steps: {
      hook: {
        scenario: q('Phòng thí nghiệm đọc DNA của con và của một bạn không họ hàng. DNA đọc ra là một dãy rất dài chỉ có bốn chữ A, T, G, C.',
          'A lab reads your DNA and the DNA of a friend who is not a relative. Each comes out as a very long row of just four letters: A, T, G, C.'),
        prompt: q('Đặt hai dãy cạnh nhau. Con đoán xem, cứ 1 000 chữ thì trung bình có khoảng bao nhiêu chữ khác nhau?',
          'Put the two rows side by side. In every 1,000 letters, about how many differ on average?'),
        figure: { svg: picHook, alt: q('Hai bạn nhỏ, mỗi bạn có một dãy chữ DNA. Dãy của bạn thứ hai còn bị che.', 'Two children, each with a row of DNA letters. The second row is still covered.') },
        options: [{ text: q('Chỉ vài chữ', 'Only a few') }, { text: q('Khoảng 100 chữ', 'About 100') }, { text: q('Khoảng 500 chữ', 'About 500') }],
        answer: 0,
        reveal: q('Chỉ khoảng 4 chữ. Hai người lạ vẫn có DNA giống nhau đến hơn 99%. Nhưng cả bộ DNA dài khoảng ba tỉ chữ, nên cộng lại vẫn là hàng triệu chỗ khác. Bài này cho con thấy dãy chữ ấy được giữ và chép lại thế nào.',
          'Only about 4. Two strangers still share over 99% of their DNA. But a full set is about three billion letters long, so that adds up to millions of differences. This lesson shows how those letters are kept and copied.')
      },

      explore: {
        intro: q('Phía trên là một đoạn mẫu đã ghép xong. Con nhìn mẫu để tìm luật ghép chữ, rồi đặt năm chữ cho mạch còn thiếu và bấm Kiểm tra. Mỗi đoạn chỉ tính lần kiểm tra đầu.',
          'At the top is a finished sample. Use it to find the pairing rule, then place five letters for the missing strand and press Check. Only the first check of each piece counts.'),
        widget: 'b9-dna-gene/strand-builder',
        tasks: [
          { id: 'b9dg-t1', auto: true, text: q('Chọn Chép DNA. Ráp đúng hai đoạn, mỗi đoạn đúng ngay lần kiểm tra đầu.', 'Choose Copy DNA. Build two pieces, each right on its first check.') },
          { id: 'b9dg-t2', auto: true, text: q('Chọn Làm RNA. Ráp đúng hai đoạn, mỗi đoạn đúng ngay lần kiểm tra đầu.', 'Choose Make RNA. Build two pieces, each right on its first check.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('DNA được ghép từ gì?', 'What is DNA made of?'),
            items: [
              { svg: picCell, alt: q('Một tế bào có DNA trong nhân và RNA ở ngoài nhân. DNA vẽ hai mạch, RNA vẽ một mạch.', 'A cell with DNA in its nucleus and RNA outside it. DNA is drawn with two strands, RNA with one.'),
                text: q('DNA và RNA gọi chung là nucleic acid. Tế bào có cả hai, còn mỗi loại virus chỉ mang một trong hai.', 'DNA and RNA are nucleic acids. Cells have both; each kind of virus carries just one of them.') },
              { svg: picStrand, alt: q('Một mạch gồm bốn nucleotide A, C, G, T nối nhau, một nucleotide được khoanh lại.', 'A strand of four linked nucleotides A, C, G, T, with one nucleotide circled.'),
                text: q('Mỗi mạch là một chuỗi nucleotide, làm từ C, H, O, N, P. DNA có bốn loại nucleotide: A, T, G, C.', 'Each strand is a chain of nucleotides, made of C, H, O, N, P. DNA has four kinds: A, T, G, C.') },
              { svg: picPairs, alt: q('A ghép với T bằng 2 liên kết hydrogen, G ghép với C bằng 3 liên kết hydrogen.', 'A pairs with T by 2 hydrogen bonds, G pairs with C by 3 hydrogen bonds.'),
                text: q('Hai mạch ghép theo nguyên tắc bổ sung: A với T bằng 2 liên kết hydrogen, G với C bằng 3.', 'The two strands follow the base-pairing rule: A with T by 2 hydrogen bonds, G with C by 3.') },
              { svg: picOpen, alt: q('Một đoạn DNA sáu cặp, ba cặp bên phải đã tách ra mà mỗi mạch vẫn liền. Mạch trên từ 5′ đến 3′, mạch dưới từ 3′ đến 5′.', 'A six-pair piece of DNA with the three pairs on the right pulled apart, each strand still whole. The top strand runs 5′ to 3′, the bottom one 3′ to 5′.'),
                text: q('Dọc mỗi mạch là liên kết cộng hoá trị, bền hơn nhiều. Vì thế hai mạch tách ra mà mỗi mạch vẫn liền.', 'Along each strand are covalent bonds, which are much stronger. So the strands can part while each one stays whole.') },
              { svg: picHelix, alt: q('Chuỗi xoắn kép rộng 20 Å, một vòng xoắn dài khoảng 34 Å.', 'A double helix 20 Å wide; one turn is about 34 Å long.'),
                text: q('Hai mạch chạy ngược chiều và xoắn quanh nhau, rộng 20 Å. Mỗi vòng dài khoảng 34 Å, chứa khoảng 10 cặp.', 'The strands run in opposite directions and twist together, 20 Å wide. Each turn is about 34 Å long, with about 10 pairs.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('1 Å chỉ bằng một phần mười tỉ mét. Vậy mà duỗi thẳng ra, DNA của nhiễm sắc thể số 1 ở người dài khoảng 8,5 cm.', '1 Å is one ten-billionth of a metre. Yet pulled straight, the DNA of human chromosome 1 is about 8.5 cm long.') },
          {
            type: 'check',
            question: {
              id: 'b9dg-chk1', type: 'mcq', kind: 'explain',
              figure: { svg: picSameCount, alt: q('Đoạn X có mạch trên AGTCGACT. Đoạn Y có mạch trên GGATCATC.', 'Piece X has the top strand AGTCGACT. Piece Y has the top strand GGATCATC.') },
              prompt: q('Đoạn X và đoạn Y cùng có 4 cặp A–T và 4 cặp G–C. Vì sao chúng vẫn mang thông tin khác nhau?', 'Pieces X and Y both have 4 A–T pairs and 4 G–C pairs. Why do they still carry different information?'),
              options: [
                opt('Vì các chữ xếp theo thứ tự khác nhau', 'Because the letters come in a different order', 'Đúng. Cùng những chữ ấy, xếp lại là thành thông tin khác.', 'Right. The same letters in a new order carry new information.', true),
                opt('Vì một đoạn có nhiều liên kết hydrogen hơn', 'Because one piece has more hydrogen bonds', 'Con đếm thử: mỗi đoạn có 4 cặp A–T và 4 cặp G–C. Tổng số liên kết có khác nhau không?', 'Count them: each piece has 4 A–T and 4 G–C pairs. Are the totals different?'),
                opt('Vì hai đoạn dùng hai bộ chữ khác nhau', 'Because they use two different sets of letters', 'Con nhìn lại hình xem hai đoạn có dùng đủ bốn chữ như nhau không.', 'Look again: do both pieces use the same four letters?'),
                opt('Vì chỉ một trong hai đoạn có hai mạch', 'Because only one of them has two strands', 'Con đếm số hàng chữ của từng đoạn trong hình.', 'Count the rows of letters in each piece.')
              ],
              explain: q('Hai đoạn dài bằng nhau, số chữ mỗi loại cũng bằng nhau, chỉ khác trình tự. DNA còn khác nhau về số lượng và thành phần nucleotide nữa, nên bốn chữ đủ làm nên DNA của mọi loài.',
                'The pieces are equally long, with equal numbers of each letter; only the sequence differs. DNA can also differ in the number and mix of nucleotides, so four letters are enough for every species.')
            }
          },
          {
            type: 'chain',
            title: q('Gene nằm ở đâu, và đọc DNA để làm gì?', 'Where are genes, and why read DNA?'),
            items: [
              { svg: picGene, alt: q('Một phân tử DNA dài có hai đoạn tô màu là hai gene, mỗi gene cho ra một phân tử RNA riêng.', 'A long DNA molecule with two coloured pieces, two genes, each giving its own RNA.'),
                text: q('Gene là một đoạn DNA có chức năng xác định. Mỗi gene chỉ dẫn làm ra một RNA hoặc một chuỗi polypeptide (protein).', 'A gene is a piece of DNA with a set function. Each gene guides the making of an RNA or a polypeptide (protein).') },
              { svg: picHair, alt: q('Một sợi tóc còn chân tóc. Trình tự của mẫu giống người 2 và khác người 1.', 'A hair with its root. The sample sequence matches person 2 and not person 1.'),
                text: q('Chân tóc, máu, tế bào trong miệng đều có DNA. So trình tự ở nhiều chỗ là biết mẫu của ai.', 'Hair roots, blood and mouth cells all hold DNA. Comparing sequences at many places shows whose sample it is.') },
              { svg: picTwins, alt: q('Hai anh em sinh đôi cùng trứng có trình tự giống nhau.', 'Identical twins with the same sequence.'),
                text: q('Con nhận DNA từ cả bố và mẹ. Riêng anh em sinh đôi cùng trứng có DNA gần như giống hệt nhau.', 'You get DNA from both parents. Only identical twins have almost exactly the same DNA.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Sách học của con có thể ghi người có khoảng 21 300 gene. Tài liệu mới ghi khoảng 20 000 gene mã hoá protein.', 'Your school book may say humans have about 21,300 genes. Newer sources give about 20,000 protein-coding genes.') },
          { type: 'callout', kind: 'myth', text: q('Tế bào da và tế bào cơ không mang hai bộ gene khác nhau. DNA của chúng gần như giống hệt, chỉ khác ở những gene đang được dùng.', 'Skin and muscle cells do not carry different sets of genes. Their DNA is almost identical; they just use different genes.') },
          {
            type: 'chain',
            title: q('Tế bào chép DNA thế nào?', 'How does a cell copy DNA?'),
            items: [
              { svg: picFork, alt: q('Hai mạch DNA cũ màu xanh đã tách ra. Hai mạch mới màu cam đang được ghép theo từng mạch cũ.', 'Two old blue DNA strands have parted. Two new orange strands are being paired along them.'),
                text: q('Trước khi tế bào chia đôi, DNA phải tái bản. Hai mạch tách ra, mỗi mạch cũ làm khuôn để ghép một mạch mới.', 'Before a cell divides, its DNA must replicate. The strands part, and each old one is a template for a new one.') },
              { svg: picTwo, alt: q('Một DNA mẹ cho hai DNA con có trình tự giống mẹ, mỗi DNA con có một mạch xanh cũ và một mạch cam mới.', 'One parent DNA gives two copies with the same sequence, each with one old blue strand and one new orange strand.'),
                text: q('Hai DNA con giống nhau và giống DNA mẹ, mỗi DNA giữ một mạch cũ. Nhờ vậy tế bào con nhận đủ thông tin.', 'Both copies match the parent, and each keeps one old strand. So daughter cells get all the information.') },
              { svg: picRna, alt: q('RNA ghép theo mạch khuôn DNA: A ghép với U, T với A, G với C, C với G.', 'RNA pairs along the DNA template: A with U, T with A, G with C, C with G.'),
                text: q('Phiên mã chép một gene thành RNA. RNA chỉ có một mạch, dùng U thay cho T, nên A trên khuôn ghép với U.', 'Transcription copies a gene into RNA. RNA has just one strand and uses U, not T, so template A pairs with U.') },
              { svg: picThree, alt: q('Ba loại RNA: mRNA là sợi dài, tRNA mang một amino acid, rRNA nằm trong ribosome.', 'Three kinds of RNA: mRNA is a long thread, tRNA carries an amino acid, rRNA is in the ribosome.'),
                text: q('mRNA đem bản chép của gene tới ribosome. tRNA chở amino acid. rRNA là phần chính làm nên ribosome.', 'mRNA takes the copy of a gene to the ribosome. tRNA brings amino acids. rRNA is the main part of the ribosome.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Gene không phải hạt nhỏ gắn thêm vào DNA. Gene chính là một đoạn của DNA.', 'Genes are not little beads stuck onto DNA. A gene is itself a stretch of the DNA.') },
          {
            type: 'check',
            question: {
              id: 'b9dg-chk2', type: 'mcq', kind: 'explain',
              prompt: q('Chất độc của nấm độc tán trắng chặn enzyme phiên mã. DNA và ribosome trong gan vẫn còn nguyên. Vì sao gan vẫn dần ngừng làm protein?', 'The poison of a deadly white mushroom blocks the enzyme for transcription. The DNA and ribosomes in the liver are unharmed. Why does the liver still slowly stop making protein?'),
              options: [
                opt('Vì ribosome không nhận thêm được khuôn mRNA nào', 'Because ribosomes no longer receive any mRNA templates', 'Đúng. Gene còn đó nhưng không được chép ra, nên ribosome không có gì để đọc.', 'Right. The gene is still there but is not copied, so ribosomes have nothing to read.', true),
                opt('Vì gene quy định protein đã bị cắt khỏi nhiễm sắc thể', 'Because the genes for protein were cut out of the chromosomes', 'Đề bài nói DNA vẫn nguyên. Gene là một đoạn DNA, vậy gene có mất không?', 'The question says the DNA is unharmed. A gene is a piece of DNA, so is it gone?'),
                opt('Vì tế bào phải tái bản DNA trước mỗi lần làm protein', 'Because a cell must replicate DNA before making each protein', 'Tái bản để chuẩn bị cho tế bào chia đôi. Tế bào không chia có vẫn làm protein không?', 'Replication prepares a cell to divide. Do cells that are not dividing still make protein?'),
                opt('Vì ribosome phải đọc thẳng DNA mà DNA không ra khỏi nhân', 'Because ribosomes read DNA directly, and DNA stays in the nucleus', 'Lúc khoẻ mạnh, DNA cũng ở trong nhân mà gan vẫn làm được protein. Con xem lại thứ gì đi từ nhân ra.', 'In a healthy liver DNA also stays in the nucleus, yet protein gets made. Check what travels out of the nucleus.')
              ],
              explain: q('Phiên mã bị chặn thì không có mRNA mới, còn mRNA cũ hỏng dần. Gan thiếu protein nên tế bào gan chết. Vì vậy loại nấm này rất nguy hiểm.', 'With transcription blocked there is no new mRNA, and the old mRNA breaks down. Without protein, liver cells die. That is why this mushroom is so dangerous.')
            }
          },
          { type: 'callout', kind: 'warning', text: q('Con không hái, không nếm nấm mọc hoang. Nấm độc nấu chín vẫn độc. Lỡ ăn phải thì đến bệnh viện ngay, đừng chờ thấy đau.', 'Never pick or taste wild mushrooms. Cooking does not make a poisonous one safe. If someone eats one, go to hospital at once; do not wait for pain.') }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Từ DNA, tái bản cho hai DNA con, phiên mã cho RNA.', 'From DNA, replication gives two DNA copies and transcription gives RNA.') },
        keyPoints: [
          { svg: picPairs, alt: q('Cặp A–T và cặp G–C', 'An A–T pair and a G–C pair'), text: q('DNA có hai mạch xoắn kép, A ghép với T, G ghép với C.', 'DNA is a double helix: A pairs with T, G with C.') },
          { svg: picGene, alt: q('Hai gene trên một DNA', 'Two genes on one DNA'), text: q('Gene là một đoạn DNA có chức năng di truyền xác định.', 'A gene is a piece of DNA with a set genetic function.') },
          { svg: picTwo, alt: q('Tái bản DNA', 'DNA replication'), text: q('Tái bản cho hai DNA giống nhau, mỗi DNA giữ một mạch cũ.', 'Replication gives two identical DNAs, each keeping one old strand.') },
          { svg: picRna, alt: q('Phiên mã', 'Transcription'), text: q('Phiên mã chép gene thành RNA. RNA dùng U thay cho T.', 'Transcription copies a gene into RNA, which has U instead of T.') },
          { svg: picThree, alt: q('Ba loại RNA', 'Three kinds of RNA'), text: q('mRNA mang bản chép, tRNA chở amino acid, rRNA làm nên ribosome.', 'mRNA carries the copy, tRNA brings amino acids, rRNA builds ribosomes.') }
        ],
        links: [
          { lesson: 'b9-genetics-intro', note: q('Ở bài khái quát về di truyền học, con gặp nhân tố di truyền của Mendel. Giờ con biết nhân tố ấy nằm trên DNA và được chép lại ra sao.', 'In the overview of genetics you met Mendel’s hereditary factors. Now you know they lie on DNA and how they are copied.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9dg-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picP1, alt: q('Một mạch khuôn DNA gồm bảy chữ và bảy ô trống của mạch mới.', 'A DNA template strand of seven letters and seven empty places for the new strand.') },
            prompt: q('Tế bào đang tái bản DNA. Mạch khuôn là T–G–A–C–C–A–G. Mạch mới ghép vào, đọc từ trái sang phải, là gì?', 'A cell is replicating its DNA. The template is T–G–A–C–C–A–G. What is the new strand, read from left to right?'),
            options: [
              opt('A–C–T–G–G–T–C', 'A–C–T–G–G–T–C', 'Đúng. Từng ô đều ghép A với T, G với C.', 'Right. Every place pairs A with T and G with C.', true),
              opt('A–C–U–G–G–U–C', 'A–C–U–G–G–U–C', 'Mạch này có U. Con nghĩ xem U thuộc loại nucleic acid nào.', 'This strand has U. Which nucleic acid does U belong to?'),
              opt('T–G–A–C–C–A–G', 'T–G–A–C–C–A–G', 'Đây là mạch khuôn viết lại. Đặt hai mạch này cạnh nhau thì T đứng đối diện T.', 'This is the template again. Side by side, T would face T.'),
              opt('C–A–G–T–T–G–A', 'C–A–G–T–T–G–A', 'Ở ô đầu, con đã cho T ghép với C. Con xem lại chữ nào đi với T.', 'In the first place you paired T with C. Check which letter goes with T.')
            ],
            explain: q('T ghép với A, G ghép với C, A ghép với T, cứ thế từng ô một. Mạch mới là DNA nên không có U.', 'T pairs with A, G with C, A with T, one place at a time. The new strand is DNA, so it has no U.')
          },
          {
            id: 'b9dg-p2', type: 'mcq', kind: 'find-error',
            figure: { svg: picP2, alt: q('Mạch khuôn DNA là G, A, T, C, A, T. RNA của Minh là C, U, U, G, U, A.', 'The DNA template is G, A, T, C, A, T. Minh’s RNA is C, U, U, G, U, A.') },
            prompt: q('Minh viết RNA phiên mã từ mạch khuôn trong hình. Bài của Minh sai đúng một ô. Đó là ô nào, và phải sửa ra sao?', 'Minh wrote the RNA transcribed from the template in the picture. Exactly one place is wrong. Which one, and what should it be?'),
            options: [
              opt('Ô 3: khuôn là T nên phải ghi A', 'Place 3: the template is T, so write A', 'Đúng. Minh thấy U thay cho T nên ghi luôn U, trong khi T trên khuôn vẫn ghép với A.', 'Right. Minh knew U replaces T and wrote U, but T on the template still pairs with A.', true),
              opt('Ô 2: khuôn là A nên phải ghi T', 'Place 2: the template is A, so write T', 'Minh đang viết RNA. Con xem lại bốn chữ mà RNA dùng.', 'Minh is writing RNA. Check which four letters RNA uses.'),
              opt('Ô 4: khuôn là C nên phải ghi A', 'Place 4: the template is C, so write A', 'Cặp C với A không theo nguyên tắc bổ sung. Con tìm lại bạn ghép của C.', 'C with A does not follow the pairing rule. Find the partner of C again.'),
              opt('Ô 1: khuôn là G nên phải ghi U', 'Place 1: the template is G, so write U', 'U là bạn ghép của một chữ khác. Con đối chiếu ô 1 với đoạn mẫu trong phần khám phá.', 'U is the partner of another letter. Compare place 1 with the sample you explored.')
            ],
            explain: q('RNA đúng là C–U–A–G–U–A. Chỉ A trên khuôn mới ghép với U, còn T trên khuôn ghép với A.', 'The correct RNA is C–U–A–G–U–A. Only A on the template pairs with U; T on the template pairs with A.')
          },
          {
            id: 'b9dg-p3', type: 'mcq', kind: 'compute',
            prompt: q('Một phân tử DNA hai mạch có A chiếm 28% tổng số nucleotide. G chiếm bao nhiêu phần trăm?', 'In a double-stranded DNA molecule, A makes up 28% of all nucleotides. What percentage is G?'),
            options: [
              opt('22%', '22%', 'Đúng. Bỏ phần A và T đi, phần còn lại chia đều cho G và C.', 'Right. Take away A and T, and G and C share the rest equally.', true),
              opt('28%', '28%', 'Con đã cho G bằng A. A luôn đi cặp với chữ nào?', 'You made G equal to A. Which letter does A always pair with?'),
              opt('44%', '44%', 'Đây là phần của hai loại nucleotide gộp lại, con chưa tách riêng G.', 'This is two kinds of nucleotide together; you have not separated G yet.'),
              opt('72%', '72%', 'Đây là phần của cả ba loại còn lại, trong đó có T.', 'This is the share of all three other kinds, including T.')
            ],
            explain: q('A ghép với T nên T cũng 28%. G và C chiếm 100% − 2 · 28% = 44%, mỗi loại một nửa là 22%.', 'A pairs with T, so T is 28% too. G and C make up 100% − 2 · 28% = 44%, half each: 22%.')
          },
          {
            id: 'b9dg-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picP4, alt: q('Một DNA có hai mạch xanh, sau lần tái bản thứ nhất và thứ hai các phân tử con còn bị che.', 'One DNA with two blue strands; the molecules after the first and second rounds are covered.') },
            prompt: q('Giả sử hai mạch của một DNA đều nhuộm xanh, còn mọi nucleotide tự do đều màu cam. Tái bản hai lần liền được bốn phân tử. Mấy phân tử có mạch xanh?', 'Suppose both strands of a DNA are dyed blue, and all free nucleotides are orange. Two rounds of replication give four molecules. How many have a blue strand?'),
            options: [
              opt('2 phân tử', '2 molecules', 'Đúng. Chỉ có hai mạch xanh, và chúng nằm ở hai phân tử khác nhau.', 'Right. There are only two blue strands, and they sit in two different molecules.', true),
              opt('4 phân tử', '4 molecules', 'Muốn cả bốn phân tử có mạch xanh thì cần bốn mạch xanh. Lúc đầu có mấy mạch?', 'For all four to have blue you would need four blue strands. How many were there at first?'),
              opt('1 phân tử', '1 molecule', 'Như thế hai mạch xanh vẫn ở chung một phân tử. Khi tái bản, hai mạch cũ có tách nhau ra không?', 'That keeps both blue strands together. Do the old strands part during replication?'),
              opt('Không có', 'None', 'Mạch cũ làm khuôn xong thì đi đâu? Con vẽ lại lần tái bản thứ nhất nhé.', 'Where does an old strand go after serving as a template? Draw the first round again.')
            ],
            explain: q('Lần đầu, hai mạch xanh tách ra, mỗi mạch vào một DNA con. Lần sau, mỗi DNA con cho một phân tử có mạch xanh và một phân tử toàn cam.', 'In round one the blue strands part, one into each copy. In round two each copy gives one molecule with a blue strand and one that is all orange.')
          },
          {
            id: 'b9dg-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picP5, alt: q('Hai phân tử DNA mang allele A và allele a ở cùng một chỗ, bên trong còn để dấu hỏi.', 'Two DNA molecules carrying allele A and allele a at the same place, with question marks inside.') },
            prompt: q('Ở đậu của Mendel, allele A cho thân cao, allele a cho thân thấp. Khi đọc DNA, người ta thấy hai allele này khác nhau ở đâu?', 'In Mendel’s peas, allele A gives tall stems and allele a gives short ones. Reading the DNA, where do the two alleles differ?'),
            options: [
              opt('Ở trình tự nucleotide của cùng một gene', 'In the nucleotide sequence of the same gene', 'Đúng. Hai allele là hai phiên bản của một gene, lệch nhau ở vài chữ.', 'Right. Two alleles are two versions of one gene, differing in some letters.', true),
              opt('Ở loại acid, A là DNA còn a là RNA', 'In the acid: A is DNA while a is RNA', 'Bố mẹ truyền cho cây con cả A lẫn a trong nhiễm sắc thể. Nhiễm sắc thể chứa nucleic acid nào?', 'Parent plants pass on both A and a in chromosomes. Which nucleic acid do chromosomes hold?'),
              opt('Ở vị trí, A và a là hai gene nằm xa nhau', 'In position: A and a are two genes far apart', 'Con nhìn hình: hai allele nằm ở cùng một chỗ trên hai phân tử DNA.', 'Look at the picture: they sit at the same place on two DNA molecules.'),
              opt('Ở cách ghép, allele a cho A ghép với G', 'In pairing: allele a pairs A with G', 'Nguyên tắc bổ sung giống nhau ở mọi DNA. Nếu A ghép với G thì hai mạch không khớp.', 'The pairing rule is the same in all DNA. If A paired with G, the strands would not fit.')
            ],
            explain: q('Mendel chưa biết DNA nên gọi chung là nhân tố di truyền. Nay ta biết đó là gene, và mỗi allele là một phiên bản của gene ấy.', 'Mendel did not know about DNA, so he spoke of hereditary factors. We now know they are genes, and each allele is one version of a gene.')
          },
          {
            id: 'b9dg-p6', type: 'mcq', kind: 'explain',
            prompt: q('Hai đoạn DNA cùng dài 10 cặp. Đoạn X có 8 cặp A–T và 2 cặp G–C, đoạn Y có 2 cặp A–T và 8 cặp G–C. Đun nóng từ từ, đoạn nào tách hai mạch trước?', 'Two pieces of DNA are both 10 pairs long. Piece X has 8 A–T and 2 G–C pairs; piece Y has 2 A–T and 8 G–C. Heated slowly, which one comes apart first?'),
            options: [
              opt('Đoạn X, vì có ít liên kết hydrogen hơn', 'Piece X, because it has fewer hydrogen bonds', 'Đúng. Càng ít liên kết giữa hai mạch thì càng dễ tách.', 'Right. The fewer the bonds between the strands, the easier they part.', true),
              opt('Đoạn Y, vì có ít liên kết hydrogen hơn', 'Piece Y, because it has fewer hydrogen bonds', 'Con tính lại số liên kết của Y. Một cặp G–C có mấy liên kết?', 'Work out the bonds in Y again. How many does one G–C pair have?'),
              opt('Đoạn Y, vì có nhiều liên kết cộng hoá trị hơn', 'Piece Y, because it has more covalent bonds', 'Liên kết cộng hoá trị chạy dọc từng mạch. Nó có giữ hai mạch với nhau không?', 'Covalent bonds run along each strand. Do they hold the two strands together?'),
              opt('Cùng lúc, vì hai đoạn đều dài 10 cặp', 'Both together, because each is 10 pairs long', 'Độ dài bằng nhau, nhưng các cặp có bám chắc như nhau không?', 'The lengths are equal, but do all pairs hold equally well?')
            ],
            explain: q('X có 8 · 2 + 2 · 3 = 22 liên kết hydrogen, Y có 2 · 2 + 8 · 3 = 28. Nhiều cặp G–C hơn thì cần nóng hơn mới tách được.', 'X has 8 · 2 + 2 · 3 = 22 hydrogen bonds, Y has 2 · 2 + 8 · 3 = 28. More G–C pairs need more heat to come apart.')
          }
        ]
      },

      apply: {
        intro: q('Con thử ra quyết định như người làm trong phòng xét nghiệm.', 'Try making decisions like the people who work in a testing lab.'),
        mission: q('Con cắt giấy hai màu. Màu thứ nhất làm một đoạn DNA hai mạch dài sáu cặp. Tách hai mạch ra, dùng màu thứ hai ghép mạch mới cho từng mạch, rồi so hai bản với nhau và chỉ cho người nhà mạch nào là mạch cũ.',
          'Cut paper in two colours. With the first, make a two-stranded piece of DNA six pairs long. Part the strands, add new strands in the second colour, then compare the two copies and show your family which strands are old.'),
        questions: [
          {
            id: 'b9dg-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picA1, alt: q('Số bản DNA qua các vòng đầu là một, hai, rồi bốn.', 'The number of DNA copies over the first rounds: one, two, then four.') },
            prompt: q('Máy PCR tái bản DNA trong ống nghiệm, sau mỗi vòng số bản tăng gấp đôi. Mẫu chỉ có một bản, kĩ thuật viên cần ít nhất 2 000 bản. Cần cài máy chạy ít nhất mấy vòng?', 'A PCR machine replicates DNA in a tube; each round doubles the copies. The sample has just one copy, and the technician needs at least 2,000. What is the smallest number of rounds to set?'),
            options: [
              opt('11 vòng', '11 rounds', 'Đúng. Gấp đôi liên tiếp nên số bản tăng rất nhanh.', 'Right. Doubling again and again grows very fast.', true),
              opt('10 vòng', '10 rounds', 'Con nhân đôi tiếp từ 1, 2, 4, 8… xem sau từng ấy vòng đã đủ chưa.', 'Keep doubling from 1, 2, 4, 8… and see if that is enough yet.'),
              opt('1 000 vòng', '1,000 rounds', 'Con đang cho mỗi vòng thêm 2 bản. Ở vòng sau, các bản mới có làm khuôn tiếp không?', 'You are adding 2 copies per round. In the next round, do the new copies serve as templates too?'),
              opt('2 000 vòng', '2,000 rounds', 'Con đang cho mỗi vòng thêm 1 bản. Hãy đếm số bản trong hình qua từng vòng.', 'You are adding 1 copy per round. Count the copies in the picture round by round.')
            ],
            explain: q('Sau 10 vòng có 1 024 bản, sau 11 vòng có 2 048 bản. Nhờ vậy một dấu vết rất nhỏ cũng đủ để xét nghiệm.', 'After 10 rounds there are 1,024 copies, after 11 there are 2,048. That is how a tiny trace becomes enough to test.')
          },
          {
            id: 'b9dg-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picA2, alt: q('Biểu đồ cột: A 30%, U 32%, G 20%, C 18%.', 'Bar chart: A 30%, U 32%, G 20%, C 18%.') },
            prompt: q('Phòng xét nghiệm đo thành phần nucleotide trong nucleic acid của một virus, kết quả ở trong hình. Đó là loại nucleic acid nào?', 'A lab measures the nucleotides in the nucleic acid of a virus; the picture shows the result. Which kind is it?'),
            options: [
              opt('RNA một mạch', 'Single-stranded RNA', 'Đúng. Có U, và các chữ ghép cặp lại không bằng nhau.', 'Right. It has U, and the partner letters are not equal.', true),
              opt('DNA một mạch', 'Single-stranded DNA', 'Con nhìn lại tên bốn cột. DNA có dùng cả bốn chữ này không?', 'Look at the names of the four bars. Does DNA use all four letters?'),
              opt('RNA hai mạch', 'Double-stranded RNA', 'Nếu có hai mạch, mỗi chữ đều có bạn ghép. Khi đó cột G và cột C phải thế nào?', 'With two strands every letter has a partner. What would the G and C bars look like then?'),
              opt('DNA hai mạch', 'Double-stranded DNA', 'Con kiểm tra hai điều: có chữ T không, và G có bằng C không.', 'Check two things: is there any T, and is G equal to C?')
            ],
            explain: q('Có U mà không có T nên là RNA. Nếu có hai mạch bổ sung thì A phải bằng U và G phải bằng C, ở đây không bằng. Đây là số liệu làm tròn của virus gây COVID-19.', 'It has U and no T, so it is RNA. With two paired strands A would equal U and G would equal C, and they do not. These are rounded figures for the virus that causes COVID-19.')
          },
          {
            id: 'b9dg-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Tách đôi DNA ra, lấy một mạch là được RNA.” Con hãy nêu ít nhất hai điểm cho thấy RNA khác với một mạch DNA.', 'A friend says, “Split DNA and take one strand, and you have RNA.” Give at least two ways RNA differs from a DNA strand.'),
            points: [
              q('RNA dùng A, U, G, C, còn mạch DNA dùng A, T, G, C.', 'RNA uses A, U, G, C, while a DNA strand uses A, T, G, C.'),
              q('RNA do tế bào chép ra khi phiên mã, không phải tách từ DNA. DNA vẫn đủ hai mạch.', 'The cell makes RNA by transcription; it is not split off from DNA. The DNA keeps both strands.'),
              q('Mỗi RNA thường chỉ ứng với một gene nên ngắn hơn DNA nhiều.', 'An RNA usually matches one gene, so it is much shorter than DNA.')
            ],
            model: q('RNA không phải là nửa phân tử DNA. Mạch DNA có T, còn RNA có U. RNA được chép từ một gene khi phiên mã rồi rời ra, nên ngắn hơn DNA nhiều, và DNA sau đó vẫn đủ hai mạch xoắn kép.',
              'RNA is not half of a DNA molecule. A DNA strand has T, while RNA has U. RNA is copied from one gene by transcription and then leaves, so it is much shorter, and the DNA is still a whole double helix.'),
            explain: q('Con có nhắc tới chữ U thay cho T, và nói được RNA từ đâu ra hoặc ngắn hơn DNA là đạt.', 'You did well if you mentioned U instead of T, and said where RNA comes from or that it is shorter than DNA.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9dg-r1', front: q('Nucleic acid gồm những loại nào và nguyên tố cấu tạo?', 'Types and elements of nucleic acids?'), back: q('Gồm DNA và RNA, cấu tạo từ C, H, O, N, P theo nguyên tắc đa phân (đơn phân nucleotide).', 'DNA and RNA, made of C, H, O, N, P as polymers of nucleotide monomers.') },
          { id: 'b9dg-r2', front: q('Nguyên tắc bổ sung và kích thước chuẩn của DNA?', 'DNA base-pairing rule and standard dimensions?'), back: q('A–T (2 liên kết hydrogen), G–C (3 liên kết hydrogen). Đường kính 20 Å, mỗi vòng xoắn dài khoảng 34 Å, có khoảng 10 cặp nucleotide.', 'A–T (2 hydrogen bonds), G–C (3 hydrogen bonds). Diameter 20 Å; each turn is about 34 Å with about 10 base pairs.') },
          { id: 'b9dg-r3', front: q('Gene là gì? Người có khoảng bao nhiêu gene mã hoá protein?', 'What is a gene? About how many protein-coding genes do humans have?'), back: q('Gene là một đoạn DNA có chức năng di truyền xác định. Người có khoảng 20 000 gene mã hoá protein.', 'A gene is a piece of DNA with a set genetic function. Humans have about 20,000 protein-coding genes.') },
          { id: 'b9dg-r4', front: q('Phân biệt chức năng mRNA, tRNA và rRNA?', 'Compare functions of mRNA, tRNA, and rRNA?'), back: q('mRNA làm khuôn tổng hợp polypeptide; tRNA vận chuyển amino acid; rRNA cấu tạo nên ribosome.', 'mRNA templates polypeptides; tRNA transports amino acids; rRNA forms ribosomes.') },
          { id: 'b9dg-r5', front: q('Kết quả và ý nghĩa của quá trình tái bản DNA?', 'Outcome and significance of DNA replication?'), back: q('Tạo 2 DNA con giống nhau và giống DNA mẹ (1 mạch cũ + 1 mạch mới), truyền thông tin ổn định qua thế hệ.', 'Makes 2 identical daughter DNAs (1 old + 1 new strand), preserving genetic info across generations.') },
          { id: 'b9dg-r6', front: q('Nguyên tắc bổ sung trong phiên mã tạo RNA?', 'Base-pairing rule in RNA transcription?'), back: q('Từ mạch khuôn DNA sang RNA: A–U, T–A, G–C, C–G (RNA không có T).', 'From DNA template to RNA: A–U, T–A, G–C, C–G (RNA has U, not T).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

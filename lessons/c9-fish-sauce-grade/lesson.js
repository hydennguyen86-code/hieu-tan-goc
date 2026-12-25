/* c9-fish-sauce-grade, v3: reading the nitrogen grade of fish sauce (Science 9, protein + Maths 9, systems of two linear equations).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Sources read 2026-12-25:
 * - TCVN 5107:2018 Nước mắm (Decision 672/QĐ-BKHCN, 28 March 2018), text on
 *   https://caselaw.vn/van-ban-phap-luat/345127-tieu-chuan-quoc-gia-tcvn-5107-2018-ve-nuoc-mam-nam-2018 :
 *   3.1 "nước mắm nguyên chất" = only fish and salt, fermented at least 6 months; 3.2 "nước mắm" may also hold brine, sugar and additives;
 *   table 2: total nitrogen at least 10 g/L, amino acid nitrogen at least 35% and ammonia nitrogen at most 30% of total nitrogen,
 *   salt at least 245 g/L (nguyên chất) or 200 g/L; 7.2.1: the retail label gives total nitrogen and the amino acid share. No quality grades.
 * - WHO, Sodium reduction, fact sheet of 11 May 2026 (adults: less than 5 g of salt a day; less for children 2-15):
 *   https://www.who.int/news-room/fact-sheets/detail/salt-reduction
 * Read only as a search abstract:
 * - Codex CXS 302-2011, Standard for Fish Sauce (total nitrogen at least 10 g/L, salt at least 200 g/L):
 *   https://www.fao.org/input/download/standards/11796/CXS_302e.pdf
 * The factor 6.25 (protein from nitrogen) is the usual convention: protein is about 16% nitrogen, 100 : 16 = 6.25.
 * All bottles, volumes and prices are invented ("giả sử"). Volumes are taken to add up when liquids are mixed.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', VIOLET = '#5b21b6', AMBER = '#92400e', SKY = '#0369a1';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || '#334155') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function round(cx, cy, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2"/>'; }
  function right(x1, x2, y) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 9) + ',' + (y - 9) + ' L' + x2 + ',' + y + ' L' + (x2 - 9) + ',' + (y + 9), '', '#475569', 4); }
  function down(x, y1, y2) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 8) + ',' + (y2 - 8) + ' L' + x + ',' + y2 + ' L' + (x + 8) + ',' + (y2 - 8), '', '#475569', 4); }
  /* one violet dot = 1 g of nitrogen; n dots in rows of k, centred at cx, the last row at y */
  function grams(n, cx, y, k, step) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle class="gN" cx="' + (cx + (i % k - (k - 1) / 2) * step).toFixed(1) + '" cy="' + (y - Math.floor(i / k) * step).toFixed(1) + '" r="4" fill="#6d28d9"/>';
    return s;
  }
  /* open jug standing on y = floor, liquid `high` px deep */
  function jug(cx, floor, w, tall, high, colour) {
    return '<rect class="liquid" x="' + (cx - w / 2 + 2) + '" y="' + (floor - high) + '" width="' + (w - 4) + '" height="' + high + '" fill="' + colour + '"/>' +
      path('M' + (cx - w / 2) + ',' + (floor - tall) + ' V' + floor + ' H' + (cx + w / 2) + ' V' + (floor - tall));
  }
  function bottle(cx, y, colour) {
    return path('M' + (cx - 12) + ',' + y + ' H' + (cx + 12) + ' V' + (y + 26) + ' Q' + (cx + 42) + ',' + (y + 38) + ' ' + (cx + 42) + ',' + (y + 66) + ' V' + (y + 160) + ' H' + (cx - 42) + ' V' + (y + 66) + ' Q' + (cx - 42) + ',' + (y + 38) + ' ' + (cx - 12) + ',' + (y + 26) + ' Z', colour, '#78350f') +
      '<rect x="' + (cx - 14) + '" y="' + (y - 10) + '" width="28" height="14" rx="3" fill="#b91c1c"/>';
  }
  function fish(x, y) { return '<ellipse class="fish" cx="' + x + '" cy="' + y + '" rx="20" ry="8" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' + path('M' + (x + 20) + ',' + y + ' L' + (x + 32) + ',' + (y - 7) + ' V' + (y + 7) + ' Z', '#94a3b8', '#334155', 2) + '<circle cx="' + (x - 12) + '" cy="' + (y - 2) + '" r="2" fill="#0f172a"/>'; }
  function salt(x0, x1, y) { var s = ''; for (var x = x0; x <= x1; x += 12) s += '<rect x="' + x + '" y="' + (y + (x / 12) % 2 * 4).toFixed(1) + '" width="6" height="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>'; return s; }
  var BEAD = ['#fca5a5', '#93c5fd', '#86efac', '#fde047'];
  function beads(x, y, from, n) {
    var s = n > 1 ? path('M' + x + ',' + y + ' H' + (x + 30 * (n - 1)), '', '#334155', 4) : '';
    for (var i = 0; i < n; i++) s += round(x + 30 * i, y, 12, BEAD[(from + i) % 4], '#334155', 'amino');
    return s;
  }

  /* ---------- pictures ---------- */
  var figHook = card(bottle(110, 30, '#b45309') + box(58, 108, 104, 74, '#fffbeb', '#92400e') + same(110, 154, '30°N', RED, 26) +
    lab(286, 70, 'Nước mắm', 'Fish sauce', AMBER) + same(286, 136, '500 mL', INK) + same(286, 190, '30°N = ?', RED, 26), 220);

  var picVat = card(path('M50,40 V196 H214 V40', '#fef3c7', '#78350f', 5) +
    [70, 118, 166].map(function (y) { return fish(86, y) + fish(158, y) + salt(62, 200, y + 18); }).join('') +
    path('M236,70 H262', '', '#475569') + lab(272, 77, 'Cá', 'Fish', INK, 22, 'start') + path('M236,140 H262', '', '#475569') + lab(272, 147, 'Muối', 'Salt', INK, 22, 'start'), 220);
  var picCut = card(lab(200, 32, 'Chuỗi protein', 'Protein chain', INK) + beads(80, 80, 0, 9) +
    down(200, 102, 134) + lab(218, 122, 'enzyme cắt', 'enzymes cut', RED, 22, 'start') +
    beads(44, 176, 0, 3) + beads(176, 176, 3, 2) + beads(252, 176, 5, 1) + beads(290, 176, 6, 1) + beads(328, 176, 7, 1) + beads(366, 176, 8, 1) +
    lab(108, 216, 'Mẩu peptide', 'Peptides', VIOLET) + lab(310, 216, 'Amino acid', 'Amino acids', VIOLET), 250);
  function nBead(x, y, c) { return round(x, y, 24, c, '#334155') + same(x, y + 8, 'N', INK, 22); }
  var picKinds = card(nBead(42, 74, '#fca5a5') + nBead(90, 74, '#93c5fd') + nBead(138, 74, '#86efac') + nBead(236, 74, '#fde047') +
    [[318, 56], [370, 56], [344, 108]].map(function (p) { return round(p[0], p[1], 9, '#ffffff', '#334155'); }).join('') + nBead(344, 74, '#d8b4fe') +
    lab(90, 146, 'Peptide', 'Peptides', INK) + lab(236, 146, 'Amino acid', 'Amino acids', INK) + same(350, 146, 'NH₃', INK) +
    lab(200, 206, 'Cộng hết là nitrogen tổng', 'All of it is total nitrogen', VIOLET), 242);
  var picGrade = card(jug(110, 192, 120, 160, 130, '#f0c987') + grams(20, 110, 172, 5, 21) +
    same(110, 218, '1 L', INK) + round(204, 52, 5, '#6d28d9', '#6d28d9') + lab(220, 60, '1 chấm = 1 g', '1 dot = 1 g', VIOLET, 22, 'start') +
    lab(290, 122, '20 g mỗi lít', '20 g per litre', INK) + same(290, 192, '20°N', RED, 28), 232);
  /* bars to scale: 1.5 px for 1 g */
  var picSalt = card(lab(30, 36, 'Trong 1 L loại 20°N', 'In 1 L of 20°N sauce', INK, 22, 'start') + '<rect class="bar" x="30" y="78" width="30" height="34" fill="#6d28d9"/>' + lab(76, 94, '20 g nitrogen tổng', '20 g of total nitrogen', VIOLET, 22, 'start') +
    '<rect class="bar" x="30" y="140" width="300" height="34" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' + lab(30, 200, 'từ 200 g muối trở lên', '200 g of salt or more', INK, 22, 'start'), 236);
  var picFormula = card(bottle(74, 30, '#f0c987') + grams(4, 74, 168, 4, 16) + same(74, 218, '200 mL', INK) +
    lab(256, 50, '200 mL = 0,2 L', '200 mL = 0.2 L', SKY) + lab(256, 118, '20 × 0,2 = 4 g', '20 × 0.2 = 4 g', VIOLET) + lab(256, 186, 'độ đạm × số lít', 'grade × litres', INK), 232);
  var picWater = card(same(90, 32, '20°N', RED) + jug(90, 190, 90, 130, 24, '#f0c987') + grams(4, 90, 178, 4, 18) + same(90, 218, '200 mL', INK) +
    right(154, 238, 150) + lab(196, 104, '+ nước', '+ water', SKY) + same(310, 32, '4°N', RED) + jug(310, 190, 90, 130, 120, '#fbeed3') + grams(4, 310, 178, 4, 18) + same(310, 218, '1 L', INK), 232);
  var picMix = card(same(62, 32, '20°N', RED) + jug(62, 200, 84, 146, 44, '#f0c987') + grams(20, 62, 193, 7, 11) + same(62, 228, '1 L', INK) + same(126, 156, '+', INK, 26) +
    same(190, 32, '8°N', RED) + jug(190, 200, 84, 146, 88, '#f8e3bd') + grams(16, 190, 193, 4, 18) + same(190, 228, '2 L', INK) + right(244, 274, 148) +
    same(332, 32, '12°N', RED) + jug(332, 200, 84, 146, 132, '#f5d9a5') + grams(36, 332, 188, 6, 12) + same(332, 228, '3 L', INK), 240);
  var picSystem = card(jug(58, 118, 80, 78, 16, '#f0c987') + jug(172, 118, 80, 78, 62, '#f8e3bd') + right(224, 262, 84) + jug(326, 118, 80, 88, 78, '#f5d9a5') +
    same(58, 28, '18°N', RED) + same(172, 28, '8°N', RED) + same(326, 24, '10°N', RED) + same(58, 146, 'x (L)', INK) + same(172, 146, 'y (L)', INK) + same(326, 146, '2 L', INK) +
    lab(24, 188, 'Thể tích', 'Volume', SKY, 22, 'start') + same(270, 188, 'x + y = 2', INK) + lab(24, 240, 'Gam nitrogen', 'Grams of nitrogen', VIOLET, 22, 'start') + same(290, 240, '18x + 8y = 20', INK), 276);
  function offer(cx, n, name, vi, en, vi2, en2) { return same(cx, 30, name, INK) + jug(cx, 122, 84, 78, 62, '#f5d9a5') + grams(n, cx, 112, 4, 17) + lab(cx, 152, vi, en, INK) + lab(cx, 210, vi2, en2, RED); }
  var picPrice = card(offer(100, 12, 'A', '60 000 đ', '60,000 VND', '5 000 đ mỗi g', '5,000 a gram') + offer(300, 8, 'B', '48 000 đ', '48,000 VND', '6 000 đ mỗi g', '6,000 a gram'), 246);
  var picLabel = card(box(20, 14, 360, 222, '#fffbeb', '#92400e') + lab(200, 46, 'Nước mắm', 'Fish sauce', AMBER) + lab(200, 100, 'Cá, muối, nước, đường', 'Fish, salt, water, sugar', INK) +
    lab(200, 154, 'Nitrogen tổng 15 g/L', 'Total nitrogen 15 g/L', VIOLET) + lab(200, 206, 'Amino acid chiếm 45%', 'Amino acid share 45%', SKY), 250);

  var figConnect = card(jug(62, 170, 84, 110, 27, '#e0a458') + jug(190, 170, 84, 110, 63, '#f5d9a5') + same(126, 128, '+', INK, 26) + right(244, 274, 120) + jug(332, 170, 84, 110, 90, '#edc07f') +
    same(62, 40, '35°N', RED) + same(190, 40, '15°N', RED) + same(332, 40, '21°N', RED) + same(62, 200, 'x (L)', INK) + same(190, 200, 'y (L)', INK) + same(332, 200, '1 L', INK), 216);
  function tag(y, name, vi, en, vi2, en2) { return box(12, y, 376, 124, '#fffbeb', '#92400e') + same(44, y + 70, name, AMBER, 30) + lab(222, y + 34, vi, en, VIOLET) + lab(222, y + 88, vi2, en2, SKY); }
  var figLabels = card(tag(10, 'P', 'Nitrogen tổng 30 g/L', 'Total nitrogen 30 g/L', 'Amino acid chiếm 40%', 'Amino acid share 40%') +
    tag(144, 'Q', 'Nitrogen tổng 25 g/L', 'Total nitrogen 25 g/L', 'Amino acid chiếm 52%', 'Amino acid share 52%'), 278);
  function sale(cx, name, g, vi, en, colour) { return bottle(cx - 44, 30, colour) + same(cx - 44, 144, name, '#ffffff', 30) + same(cx + 50, 84, g, RED) + same(cx + 48, 132, '500', INK) + same(cx + 48, 158, 'mL', INK) + lab(cx, 222, vi, en, AMBER); }
  var figApply = card(sale(100, 'X', '32°N', '48 000 đ', '48,000 VND', '#92400e') + sale(300, 'Y', '20°N', '35 000 đ', '35,000 VND', '#a16207'), 256);

  function branch(y, vi, en, line) { return path('M34,' + (y + 28) + ' H62 M54,' + (y + 20) + ' L62,' + (y + 28) + ' L54,' + (y + 36), '', '#475569', 4) + box(66, y, 324, 58, '#ffffff', line) + lab(228, y + 26, vi, en, INK); }
  var figMap = card(box(90, 10, 220, 58, '#fee2e2', RED) + lab(200, 36, 'Protein cá', 'Fish protein', INK) + down(200, 70, 122) + lab(218, 94, 'enzyme cắt', 'enzymes cut', RED, 22, 'start') +
    box(14, 126, 372, 58, '#ede9fe', VIOLET) + lab(200, 152, 'Gam nitrogen trong chai', 'Grams of nitrogen inside', VIOLET) + path('M34,186 V437', '', '#475569', 4) +
    branch(200, 'Chia cho số lít ra °N', 'Divide by litres: °N', RED) + branch(270, 'Thêm nước, gam như cũ', 'Add water: same grams', SKY) +
    branch(340, 'Trộn: cộng gam, lập hệ', 'Mix: add grams, solve', GREEN) + branch(410, 'Giá chia gam, so chai', 'Price ÷ grams: compare', AMBER), 480);

  KL.registerLesson({
    id: 'c9-fish-sauce-grade',
    version: 3,
    minutes: 24,
    summary: q('Con số 30°N trên chai nước mắm đo cái gì, và làm sao pha được đúng độ đạm mình cần?', 'What does 30°N on a fish sauce bottle measure, and how do you mix the exact grade you need?'),

    terms: [
      { vi: 'độ đạm (°N)', en: 'nitrogen grade (°N)', note: q('số gam nitrogen tổng có trong 1 lít nước mắm (g/L)', 'grams of total nitrogen in 1 litre of fish sauce (g/L)') },
      { vi: 'thuỷ phân protein', en: 'protein hydrolysis', note: q('nước phản ứng và cắt chuỗi protein thành peptide rồi amino acid; khi ủ cá, enzyme làm phản ứng này nhanh hơn', 'water reacts and cuts protein chains into peptides, then amino acids; in fermenting fish, enzymes speed this up') },
      { vi: 'nitrogen tổng', en: 'total nitrogen', note: q('cộng hết nitrogen trong peptide, amino acid, ammonia và các chất khác; nhiều nhãn ghi là nitơ toàn phần hay nitơ tổng số', 'all the nitrogen in peptides, amino acids, ammonia and other substances added together') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Độ đạm của nước mắm: hiểu sao cho đúng? (VTC14)', en: 'Fish-sauce nitrogen degree explained (VTC14)' }, url: 'https://www.youtube.com/watch?v=j8vmg0w_hAU' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Cách làm nước mắm truyền thống từ cá và muối', en: 'How traditional fish sauce is made from fish and salt' }, url: 'https://www.youtube.com/watch?v=XXHNj-4BVsk' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Quá trình thuỷ phân protein làm nước mắm (tiếng Anh)', en: 'How fish sauce is made protein hydrolysis science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how fish sauce is made protein hydrolysis fermentation science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hệ phương trình bài toán pha trộn dung dịch (tiếng Anh)', en: 'Mixture word problems systems of linear equations' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('mixture word problems systems of linear equations algebra') }
    ],

    steps: {
      hook: {
        scenario: q('Con đi chợ mua nước mắm. Trên nhãn chai in số 30°N rất to, bên cạnh là 500 mL (giả sử).', 'You are buying fish sauce at the market. The label shows a big 30°N next to 500 mL (assumed).'),
        figure: { svg: figHook, alt: q('Một chai nước mắm 500 mL, trên nhãn in 30°N, bên cạnh là dấu hỏi.', 'A 500 mL bottle of fish sauce with 30°N on its label and a question mark beside it.') },
        prompt: q('Con đoán số 30°N cho biết điều gì?', 'What do you think 30°N tells you?'),
        options: [
          { text: q('Mỗi lít nước mắm có 30 g nitrogen', 'Each litre of sauce holds 30 g of nitrogen') },
          { text: q('Nước mắm có 30% khối lượng là muối ăn', 'Salt makes up 30% of the mass of the sauce') },
          { text: q('Nước mắm có 30% khối lượng là protein', 'Protein makes up 30% of the mass of the sauce') }
        ],
        answer: 0,
        reveal: q('**30°N là 30 g nitrogen trong mỗi lít.** Chữ N là kí hiệu của nitrogen, nhiều người quen gọi là nitơ hay đạm. Số này không đo muối, cũng không phải phần trăm protein.', '**30°N means 30 g of nitrogen in each litre.** N is the symbol of nitrogen. The number does not measure salt, and it is not a percentage of protein.')
      },

      explore: {
        intro: q('Con cần biết trước, số °N là số gam nitrogen trong 1 lít nước mắm. Phần đầu con đoán độ đạm sau khi trộn, phần sau con chọn lượng rót. Mỗi câu chỉ tính lần đoán đầu tiên. Các số đều là giả sử.', 'First you need to know that °N is the grams of nitrogen in 1 litre of sauce. In part one, guess the grade after mixing. In part two, choose how much to pour. Only your first guess counts for each case. All numbers are assumed.'),
        widget: 'c9-fish-sauce-grade/blend-grade-lab',
        tasks: [
          { id: 'predict-blend', auto: true, text: q('Mở phần “Đoán độ đạm” và đoán đúng ngay lần đầu ở 4 câu.', 'Open “Guess the grade” and get 4 cases right on the first guess.') },
          { id: 'pour-target', auto: true, text: q('Mở phần “Chọn lượng rót” và chọn đúng ngay lần đầu ở 4 câu.', 'Open “Choose the pour” and get 4 cases right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Muốn đọc đúng số °N, con cần biết nitrogen từ đâu ra. Sau đó chỉ cần đếm gam nitrogen là tính được chuyện pha trộn và giá tiền.', 'To read °N correctly, first find out where the nitrogen comes from. After that, counting grams of nitrogen is enough to work out mixing and prices.') },
          { type: 'chain', title: q('Nitrogen từ đâu ra?', 'Where does the nitrogen come from?'), items: [
            { svg: picVat, alt: q('Thùng ủ có các lớp cá xen với các lớp muối.', 'A vat with layers of fish and layers of salt.'),
              text: q('Người ta ủ cá với muối ít nhất **6 tháng**. Muối nhiều nên vi khuẩn gây thối khó sống.', 'Fish and salt ferment for at least **6 months**. So much salt makes it hard for rotting bacteria to live.') },
            { svg: picCut, alt: q('Chuỗi protein chín hạt bị cắt thành hai mẩu peptide và bốn amino acid rời.', 'A protein chain of nine beads is cut into two peptides and four single amino acids.'),
              text: q('Enzyme giúp nước cắt **protein cá** thành mẩu ngắn là peptide, rồi thành amino acid, tan vào nước mắm.', 'Enzymes help water cut **fish protein** into short peptides, then amino acids, which dissolve in the sauce.') },
            { svg: picKinds, alt: q('Peptide, amino acid và ammonia đều có nguyên tử nitrogen.', 'Peptides, amino acids and ammonia all have nitrogen atoms.'),
              text: q('Peptide, amino acid và cả **ammonia** đều có nitrogen. Đo gộp tất cả thì được **nitrogen tổng**.', 'Peptides, amino acids and even **ammonia** hold nitrogen. Measured together they give **total nitrogen**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**Độ đạm cao là nhiều protein và ngon hơn? Chưa chắc.** °N đếm cả ammonia. Nhân 6,25 ra protein cũng chỉ là ước tính.', '**Does a high grade mean more protein and better taste? Not always.** °N counts ammonia too. Nitrogen times 6.25 only estimates protein.') },
          { type: 'chain', title: q('Số °N đếm cái gì?', 'What does °N count?'), items: [
            { svg: picGrade, alt: q('Bình 1 lít có hai mươi chấm, mỗi chấm là 1 g nitrogen, ghi 20°N.', 'A 1-litre jug with twenty dots, each dot 1 g of nitrogen, marked 20°N.'),
              text: q('**°N** là số gam nitrogen tổng trong **1 lít**. Loại 20°N có 20 g trong mỗi lít.', '**°N** is the grams of total nitrogen in **1 litre**. A 20°N sauce has 20 g in each litre.') },
            { svg: picSalt, alt: q('Hai thanh vẽ đúng tỉ lệ: 20 g nitrogen tổng và 200 g muối trong 1 lít.', 'Two bars to scale: 20 g of total nitrogen and 200 g of salt in 1 litre.'),
              text: q('Trong 1 lít ấy còn có ít nhất **200 g muối** theo tiêu chuẩn. Số °N không đếm phần này.', 'By the standard, the same litre holds at least **200 g of salt**. °N does not count it.') }
          ] },
          { type: 'check', question: { id: 'c9fs-c1', type: 'mcq',
            prompt: q('Chai nước mắm 36°N nhà con đã dùng hết một nửa. Phần còn lại trong chai thế nào so với lúc mới mua?', 'Half of your 36°N bottle has been used. How does the sauce left in it compare with the new bottle?'),
            options: [
              { text: q('Vẫn là 36°N, số gam nitrogen còn một nửa', 'Still 36°N, with half the grams of nitrogen'), correct: true, feedback: q('Rót đi một nửa thì mất một nửa số gam, còn mỗi lít vẫn đậm như cũ.', 'Pouring out half takes away half the grams, but each litre is as strong as before.') },
              { text: q('Còn 18°N, số gam nitrogen còn một nửa', 'Now 18°N, with half the grams of nitrogen'), feedback: q('Nếu vậy thì cứ rót ra là nước mắm tự nhạt đi. Con nếm muỗng đầu và muỗng cuối của một chai xem có khác không?', 'Then sauce would get weaker just by being poured. Do the first and last spoonfuls of a bottle taste different?') },
              { text: q('Vẫn là 36°N, số gam nitrogen vẫn như cũ', 'Still 36°N, with the same grams of nitrogen'), feedback: q('Phần nước mắm đã rót đi có mang theo nitrogen không?', 'Did the sauce that was poured out carry any nitrogen with it?') },
              { text: q('Còn 18°N, số gam nitrogen vẫn như cũ', 'Now 18°N, with the same grams of nitrogen'), feedback: q('Con xem lại hai điều. Phần rót đi có nitrogen không? Phần còn lại có bị thêm nước không?', 'Check two things. Did the poured sauce hold nitrogen? Was any water added to the rest?') }
            ],
            explain: q('°N tính cho mỗi lít nên không đổi khi rót bớt. Số gam trong cả chai thì giảm theo thể tích.', '°N is counted per litre, so pouring some out does not change it. The grams in the bottle fall with the volume.') } },
          { type: 'chain', title: q('Đếm gam khi pha và trộn', 'Counting grams when you dilute and mix'), items: [
            { svg: picFormula, alt: q('Chai 200 mL loại 20°N có bốn chấm, tức 4 g nitrogen.', 'A 200 mL bottle of 20°N sauce has four dots, 4 g of nitrogen.'),
              text: q('Muốn biết cả chai có mấy gam, đổi ra lít rồi nhân: **m = °N × V**.', 'To find the grams in a whole bottle, change to litres and multiply: **m = °N × V**.') },
            { svg: picWater, alt: q('200 mL loại 20°N thêm nước thành 1 lít 4°N, vẫn bốn chấm nitrogen.', '200 mL of 20°N sauce becomes 1 litre of 4°N with water, still four dots of nitrogen.'),
              text: q('Nước lọc không có nitrogen. Thêm nước thì **số gam giữ nguyên**, chỉ độ đạm giảm.', 'Water has no nitrogen. Adding it **keeps the grams the same**; only the grade falls.') },
            { svg: picMix, alt: q('1 lít 20°N trộn với 2 lít 8°N được 3 lít 12°N, 20 chấm và 16 chấm thành 36 chấm.', '1 litre of 20°N and 2 litres of 8°N make 3 litres of 12°N; 20 dots and 16 dots make 36.'),
              text: q('Trộn hai loại thì **cộng số gam**, cộng số lít, rồi mới chia. Không cộng độ đạm.', 'When you mix two sauces, **add the grams**, add the litres, then divide. Do not add the grades.') },
            { svg: picSystem, alt: q('Trộn x lít 18°N với y lít 8°N thành 2 lít 10°N: x + y = 2 và 18x + 8y = 20.', 'Mix x litres of 18°N with y litres of 8°N into 2 litres of 10°N: x + y = 2 and 18x + 8y = 20.'),
              text: q('Chưa biết rót bao nhiêu thì đặt **x, y**. Một phương trình cho số lít, một cho số gam.', 'If the amounts are unknown, call them **x, y**. One equation counts litres, the other counts grams.') }
          ] },
          { type: 'check', question: { id: 'c9fs-c2', type: 'mcq',
            prompt: q('Bà trộn 600 mL nước mắm 10°N với 200 mL nước mắm 30°N để kho cá. Nước mắm trộn xong là bao nhiêu °N?', 'Grandma mixes 600 mL of 10°N sauce with 200 mL of 30°N sauce for a fish stew. What grade is the mixture?'),
            options: [
              { text: q('20°N', '20°N'), feedback: q('Lấy trung bình cộng chỉ hợp khi hai loại rót bằng nhau. Ở đây loại nào nhiều hơn?', 'A plain average only works for equal amounts. Which sauce is there more of here?') },
              { text: q('15°N', '15°N'), correct: true, feedback: q('Có 6 g và 6 g, cộng lại 12 g trong 0,8 L.', 'There are 6 g and 6 g, so 12 g in 0.8 L.') },
              { text: q('40°N', '40°N'), feedback: q('Trộn với loại nhạt hơn mà lại đậm hơn cả loại đậm nhất, con thấy có hợp lí không?', 'Can mixing with a weaker sauce give something stronger than the strongest one?') },
              { text: q('25°N', '25°N'), feedback: q('Số này gần loại đậm hơn. Con xem lại 600 mL là của loại nào.', 'This is closer to the strong sauce. Check again which one has 600 mL.') }
            ],
            explain: q('10 × 0,6 = 6 g và 30 × 0,2 = 6 g. Tổng cộng 12 g trong 0,8 L, nên 12 : 0,8 = 15°N.', '10 × 0.6 = 6 g and 30 × 0.2 = 6 g. That is 12 g in 0.8 L, so 12 ÷ 0.8 = 15°N.') } },
          { type: 'callout', kind: 'warning', text: q('**Nước mắm rất mặn.** Một thìa 15 mL thường có từ 3 g muối. WHO khuyên người lớn ăn dưới 5 g mỗi ngày, trẻ em ít hơn.', '**Fish sauce is very salty.** One 15 mL spoon usually holds at least 3 g of salt. WHO advises adults to eat under 5 g a day, and children even less.') },
          { type: 'chain', title: q('Đọc nhãn để chọn mua', 'Reading labels before buying'), items: [
            { svg: picPrice, alt: q('Chai A có 12 chấm giá 60 000 đồng, chai B có 8 chấm giá 48 000 đồng.', 'Bottle A has 12 dots for 60,000 VND, bottle B has 8 dots for 48,000 VND.'),
              text: q('Lấy **giá chia cho số gam nitrogen**. Chai A đắt hơn, nhưng mỗi gam nitrogen lại rẻ hơn.', 'Divide the **price by the grams of nitrogen**. Bottle A costs more, yet each gram of nitrogen is cheaper.') },
            { svg: picLabel, alt: q('Nhãn ghi tên nước mắm, thành phần, nitrogen tổng 15 g/L và phần amino acid 45%.', 'A label with the name, the ingredients, total nitrogen 15 g/L and amino acid share 45%.'),
              text: q('Nhãn còn ghi **thành phần** và phần nitrogen nằm trong **amino acid**. Đọc hết rồi hãy chọn.', 'The label also gives the **ingredients** and the share of nitrogen in **amino acids**. Read it all before choosing.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('“Nước mắm nguyên chất” chỉ làm từ cá và muối. “Nước mắm” có thể thêm nước muối, đường, phụ gia. “Nước chấm” là loại khác, xem kĩ thành phần.', '“Pure fish sauce” is only fish and salt. “Fish sauce” may also have brine, sugar, additives. “Dipping sauce” is another product, so read the ingredients.') },
          { type: 'callout', kind: 'myth', text: q('**Độ đạm thấp là hàng giả? Sai.** Tiêu chuẩn Việt Nam cho phép từ 10 g nitrogen mỗi lít. Một con số chưa đủ để nói thật hay giả.', '**Is a low grade a fake? No.** The Vietnamese standard allows 10 g of nitrogen per litre and up. One number cannot prove a bottle real or fake.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: enzyme cắt protein cá, cho ra gam nitrogen trong chai. Từ số gam rẽ bốn nhánh: chia cho số lít ra độ đạm; thêm nước thì số gam như cũ; trộn thì cộng gam và lập hệ; giá chia gam để so chai.', 'Map: enzymes cut fish protein, giving the grams of nitrogen in the bottle. Four branches: divide by litres for the grade; adding water keeps the grams; mixing adds grams and gives a system; price divided by grams compares bottles.'),
          caption: q('Biết số gam nitrogen là con tính được cả bốn việc bên dưới.', 'Once you know the grams of nitrogen, you can do all four things below.') },
        keyPoints: [
          { svg: picGrade, alt: q('Bình 1 lít có 20 chấm nitrogen, ghi 20°N.', 'A 1-litre jug with 20 dots of nitrogen, marked 20°N.'), text: q('°N là số gam nitrogen tổng trong 1 lít.', '°N is the grams of total nitrogen in 1 litre.') },
          { svg: picWater, alt: q('Thêm nước, số chấm nitrogen không đổi.', 'Water is added and the number of dots stays the same.'), text: q('Thêm nước, số gam nitrogen giữ nguyên, độ đạm giảm.', 'Add water: same grams of nitrogen, lower grade.') },
          { svg: picSystem, alt: q('Hai phương trình, một cho thể tích và một cho gam nitrogen.', 'Two equations, one for volume and one for grams of nitrogen.'), text: q('Trộn hai loại, lập hệ theo số lít và số gam.', 'Mixing two sauces: one equation for litres, one for grams.') },
          { svg: picPrice, alt: q('Hai chai với giá và số gam nitrogen.', 'Two bottles with their prices and grams of nitrogen.'), text: q('So chai bằng giá của mỗi gam nitrogen.', 'Compare bottles by the price of each gram of nitrogen.') }
        ],
        links: [
          { lesson: 'c9-starch-protein', note: q('Bài đó cho con biết protein ghép từ các amino acid và bị cắt ra khi thuỷ phân.', 'That lesson shows how proteins are built from amino acids and cut apart by hydrolysis.') },
          { lesson: 'm9-linear-systems', note: q('Con dùng lại cách thế hoặc cộng đại số để giải hệ khi pha trộn.', 'You use substitution or elimination again to solve the mixing system.') }
        ]
      },

      practice: {
        questions: [
          { id: 'c9fs-p1', type: 'mcq', kind: 'connect',
            figure: { svg: figConnect, alt: q('x lít 35°N trộn với y lít 15°N thành 1 lít 21°N.', 'x litres of 35°N mixed with y litres of 15°N into 1 litre of 21°N.') },
            prompt: q('Trộn x lít nước mắm 35°N với y lít nước mắm 15°N để được đúng 1 L nước mắm 21°N. Hệ phương trình nào đúng?', 'Mix x litres of 35°N sauce with y litres of 15°N sauce to get exactly 1 L of 21°N sauce. Which system is right?'),
            options: [
              { text: q('x + y = 1 và 35x + 15y = 21', 'x + y = 1 and 35x + 15y = 21'), correct: true, feedback: q('Một phương trình đếm lít, một phương trình đếm gam nitrogen.', 'One equation counts litres, the other counts grams of nitrogen.') },
              { text: q('x + y = 21 và 35x + 15y = 1', 'x + y = 21 and 35x + 15y = 1'), feedback: q('x và y đo bằng lít. Con xem tổng số lít phải bằng bao nhiêu.', 'x and y are in litres. What should the litres add up to?') },
              { text: q('x + y = 1 và 35x + 15y = 50', 'x + y = 1 and 35x + 15y = 50'), feedback: q('50 là cộng hai độ đạm lại. Vế phải phải là số gam nitrogen có trong 1 L đã pha.', '50 adds the two grades. The right side must be the grams of nitrogen in the finished 1 L.') },
              { text: q('x + y = 1 và 15x + 35y = 21', 'x + y = 1 and 15x + 35y = 21'), feedback: q('Con đọc lại đề xem x là số lít của loại nào.', 'Read again: x is the litres of which sauce?') }
            ],
            explain: q('Số lít cộng lại là 1. Loại 35°N góp 35x gam, loại 15°N góp 15y gam, còn 1 L loại 21°N có 21 g.', 'The litres add up to 1. The 35°N gives 35x grams, the 15°N gives 15y grams, and 1 L of 21°N holds 21 g.') },

          { id: 'c9fs-p2', type: 'numeric', kind: 'compute',
            prompt: q('Bếp cần 500 mL nước mắm 22°N, pha từ loại 28°N và loại 13°N. Phải rót bao nhiêu mL loại 28°N?', 'A kitchen needs 500 mL of 22°N sauce, mixed from 28°N and 13°N sauces. How many mL of the 28°N are needed?'),
            answer: 300, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 0.3, feedback: q('Con giải đúng rồi nhưng đang tính bằng lít. Đề hỏi mL.', 'You solved it, but in litres. The question asks for mL.') },
              { value: 200, feedback: q('Đây là lượng của loại 13°N. Con xem đề hỏi loại nào.', 'This is the amount of the 13°N sauce. Check which one is asked for.') },
              { value: 600, feedback: q('Con đang pha cả 1 L. Bếp chỉ cần 500 mL.', 'You are making a whole litre. The kitchen needs only 500 mL.') }
            ],
            wrongFeedback: q('Gọi x, y là số lít mỗi loại. Tổng x + y là 0,5; tổng số gam nitrogen là 22 × 0,5.', 'Let x, y be the litres of each sauce. x + y is 0.5, and the grams of nitrogen add up to 22 × 0.5.'),
            explain: q('x + y = 0,5 và 28x + 13y = 11. Thế y = 0,5 − x được 15x = 4,5, nên x = 0,3 L = 300 mL.', 'x + y = 0.5 and 28x + 13y = 11. With y = 0.5 − x we get 15x = 4.5, so x = 0.3 L = 300 mL.') },

          { id: 'c9fs-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Hà tính cho chai 750 mL loại 20°N. “20°N là 20 g mỗi lít. 750 mL là 0,75 L. Lấy 20 : 0,75 thì chai có khoảng 26,7 g nitrogen.” Hà sai ở đâu?', 'Ha works on a 750 mL bottle of 20°N: “20°N is 20 g per litre. 750 mL is 0.75 L. 20 ÷ 0.75 gives about 26.7 g of nitrogen.” Where is the mistake?'),
            options: [
              { text: q('Ở phép tính, vì chai chưa đầy 1 L mà ra hơn 20 g', 'In the calculation: under 1 L cannot hold over 20 g'), correct: true, feedback: q('Chai nhỏ hơn 1 L thì phải có ít hơn 20 g, nên ở đây phải nhân.', 'A bottle under 1 L must hold less than 20 g, so you multiply here.') },
              { text: q('Ở chỗ đổi đơn vị, vì 750 mL phải bằng 7,5 L mới đúng', 'In the units: 750 mL should be 7.5 L instead'), feedback: q('Chai 1 L có 1 000 mL. Con so 750 với 1 000.', 'A 1 L bottle holds 1,000 mL. Compare 750 with 1,000.') },
              { text: q('Ở chỗ đọc nhãn, vì 20°N là 20 g trong 100 mL', 'In reading the label: 20°N is 20 g in 100 mL'), feedback: q('Nếu 100 mL có 20 g thì 1 L có tới 200 g. Con xem lại °N tính cho bao nhiêu nước mắm.', 'If 100 mL held 20 g, 1 L would hold 200 g. Check how much sauce °N is counted for.') },
              { text: q('Ở câu cuối, vì còn phải nhân 6,25 mới ra nitrogen', 'In the last step: multiply by 6.25 to get nitrogen'), feedback: q('Nhân 6,25 là để ước tính protein. Hà đang tìm gì?', 'Multiplying by 6.25 estimates protein. What is Ha looking for?') }
            ],
            explain: q('Số gam bằng độ đạm nhân số lít, 20 × 0,75 = 15 g. Ra số lớn hơn 20 cho chai chưa đầy 1 L là dấu hiệu tính nhầm.', 'Grams are grade times litres: 20 × 0.75 = 15 g. Getting more than 20 for a bottle under 1 L is a sign of a mistake.') },

          { id: 'c9fs-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: figLabels, alt: q('Nhãn P ghi nitrogen tổng 30 g/L, amino acid chiếm 40%. Nhãn Q ghi nitrogen tổng 25 g/L, amino acid chiếm 52%.', 'Label P: total nitrogen 30 g/L, amino acid share 40%. Label Q: total nitrogen 25 g/L, amino acid share 52%.') },
            prompt: q('An xem hai nhãn (giả sử) rồi nói: “Chai P độ đạm cao hơn, nên mỗi lít chai P chắc chắn có nhiều nitrogen trong amino acid hơn.” An sai ở đâu?', 'An looks at two labels (assumed) and says: “P has the higher grade, so each litre of P must hold more nitrogen in amino acids.” Where is the mistake?'),
            options: [
              { text: q('An chưa dùng đến số phần trăm amino acid', 'An did not use the amino acid percentage'), correct: true, feedback: q('Độ đạm là số gộp. Muốn biết riêng phần amino acid thì phải nhân thêm phần trăm.', 'The grade is the total. To find the amino acid part, multiply by its percentage.') },
              { text: q('An đọc nhầm, chai Q mới có độ đạm cao hơn', 'An misread: Q is the one with the higher grade'), feedback: q('Con so lại dòng nitrogen tổng trên hai nhãn.', 'Compare the total nitrogen lines on the two labels again.') },
              { text: q('An quên rằng amino acid không chứa nitrogen', 'An forgot that amino acids hold no nitrogen'), feedback: q('Amino acid là mảnh cắt ra từ protein. Con nhớ lại protein có những nguyên tố nào.', 'Amino acids are pieces of protein. Which elements does protein contain?') },
              { text: q('An phải nhân độ đạm với 6,25 rồi mới so được', 'An must multiply the grade by 6.25 before comparing'), feedback: q('Nhân cả hai chai với cùng một số thì chai nào hơn vẫn hơn. Cách này không tách được phần amino acid.', 'Multiply both by the same number and the order stays the same. It does not separate out the amino acids.') }
            ],
            explain: q('Chai P có 30 × 40% = 12 g mỗi lít. Chai Q có 25 × 52% = 13 g mỗi lít. Độ đạm thấp hơn mà phần amino acid lại nhiều hơn.', 'P has 30 × 40% = 12 g per litre. Q has 25 × 52% = 13 g per litre. The lower grade holds more amino acid nitrogen.') },

          { id: 'c9fs-p5', type: 'numeric', kind: 'compute',
            prompt: q('Để so sánh công bằng, nhóm con muốn cốc nào cũng có đúng 6 g nitrogen. Với nước mắm 24°N thì phải đong bao nhiêu mL?', 'For a fair comparison, your group wants exactly 6 g of nitrogen in every beaker. How many mL of 24°N sauce must you measure out?'),
            answer: 250, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 0.25, feedback: q('Số này tính bằng lít. Đề hỏi mL.', 'This is in litres. The question asks for mL.') },
              { value: 4, feedback: q('Con đã lấy 24 : 6. Thử lại xem 4 mL nước mắm này có nổi 6 g nitrogen không.', 'You worked out 24 ÷ 6. Could 4 mL of this sauce hold 6 g of nitrogen?') },
              { value: 144, feedback: q('Con đã nhân 24 với 6. Ở đây đã biết số gam, cần tìm thể tích.', 'You multiplied 24 by 6. Here the grams are known and the volume is not.') }
            ],
            wrongFeedback: q('1 L loại này có 24 g. Con tìm xem 6 g là mấy phần của 24 g.', '1 L of this sauce holds 24 g. What part of 24 g is 6 g?'),
            explain: q('V = 6 : 24 = 0,25 L = 250 mL. Mẫu trong phòng thí nghiệm chỉ để đo, không được nếm.', 'V = 6 ÷ 24 = 0.25 L = 250 mL. Lab samples are for measuring only, never for tasting.') },

          { id: 'c9fs-p6', type: 'mcq', kind: 'what-if',
            prompt: q('Có hai bát, mỗi bát 200 mL nước mắm 30°N. Bát một thêm 100 mL nước lọc. Nếu bát hai thêm 100 mL nước muối thay cho nước lọc thì hai bát khác nhau thế nào?', 'Two bowls each hold 200 mL of 30°N sauce. Bowl one gets 100 mL of plain water. If bowl two gets 100 mL of salt water instead, how do the bowls differ?'),
            options: [
              { text: q('Hai bát có độ đạm bằng nhau, bát hai mặn hơn', 'Same grade, but bowl two is saltier'), correct: true, feedback: q('Muối NaCl không có nitrogen. Hai bát cùng số gam nitrogen, cùng thể tích.', 'Salt, NaCl, has no nitrogen. Both bowls have the same grams of nitrogen and the same volume.') },
              { text: q('Bát hai có độ đạm cao hơn và mặn hơn', 'Bowl two has a higher grade and is saltier'), feedback: q('Độ đạm chỉ đếm nitrogen. Con xem công thức NaCl có nguyên tố đó không.', 'The grade counts only nitrogen. Is that element in the formula NaCl?') },
              { text: q('Bát hai có độ đạm thấp hơn nhưng mặn hơn', 'Bowl two has a lower grade but is saltier'), feedback: q('Muốn độ đạm thấp hơn thì phải mất bớt nitrogen hoặc thêm nhiều nước hơn. Con so lượng rót vào hai bát.', 'A lower grade needs less nitrogen or more liquid. Compare what was poured into each bowl.') },
              { text: q('Hai bát như nhau cả độ đạm lẫn độ mặn', 'The bowls match in both grade and saltiness'), feedback: q('Nước muối có mang thêm muối vào bát không?', 'Does the salt water bring extra salt into the bowl?') }
            ],
            explain: q('Mỗi bát có 30 × 0,2 = 6 g nitrogen trong 0,3 L, nên đều là 20°N. Nước mắm mặn hơn chưa chắc nhiều đạm hơn.', 'Each bowl has 30 × 0.2 = 6 g of nitrogen in 0.3 L, so both are 20°N. A saltier sauce does not have to hold more nitrogen.') }
        ]
      },

      apply: {
        intro: q('Hai chai trong hình đều là giả sử. Con tính rồi chọn giúp nhà mình, và chỉ pha đủ dùng cho bữa đó vì nước mắm pha loãng mau hỏng.', 'Both bottles are assumed. Work out the best choice for your family, and only dilute enough for one meal, because diluted sauce spoils sooner.'),
        figure: { svg: figApply, alt: q('Chai X 32°N, 500 mL, giá 48 000 đồng. Chai Y 20°N, 500 mL, giá 35 000 đồng.', 'Bottle X: 32°N, 500 mL, 48,000 VND. Bottle Y: 20°N, 500 mL, 35,000 VND.') },
        questions: [
          { id: 'c9fs-a1', type: 'numeric', kind: 'real-world',
            prompt: q('Cả chai X trong hình chứa bao nhiêu gam nitrogen?', 'How many grams of nitrogen does the whole bottle X in the picture hold?'),
            answer: 16, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 32, feedback: q('Đó là số gam trong 1 L. Chai X có đủ 1 L không?', 'That is the amount in 1 L. Does bottle X hold a full litre?') },
              { value: 64, feedback: q('Chai chưa đầy 1 L mà nhiều hơn cả 1 L thì không hợp lí. Con xem lại phép tính.', 'A bottle under 1 L cannot hold more than 1 L does. Check the calculation.') },
              { value: 16000, feedback: q('Con đã nhân với số mL. °N tính cho mỗi lít.', 'You multiplied by mL. °N is counted per litre.') }
            ],
            wrongFeedback: q('Đổi 500 mL ra lít rồi nhân với độ đạm của chai X.', 'Change 500 mL to litres, then multiply by the grade of bottle X.'),
            explain: q('500 mL = 0,5 L, nên chai X có 32 × 0,5 = 16 g nitrogen.', '500 mL = 0.5 L, so bottle X holds 32 × 0.5 = 16 g of nitrogen.') },

          { id: 'c9fs-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà con kho cá bằng nước mắm 20°N. Chai X phải pha thêm nước lọc cho xuống 20°N, chai Y dùng luôn. Tính theo mỗi lít nước mắm 20°N thì chai nào rẻ hơn?', 'Your family stews fish with 20°N sauce. Bottle X must be diluted with water to 20°N; bottle Y is ready to use. Per litre of 20°N sauce, which is cheaper?'),
            options: [
              { text: q('Chai Y, rẻ hơn 13 000 đ', 'Bottle Y, by 13,000 VND'), feedback: q('Con đang so giá hai chai. Sau khi pha, chai X cho ra nhiều nước mắm hơn 500 mL.', 'You are comparing bottle prices. Once diluted, bottle X gives more than 500 mL.') },
              { text: q('Chai X, rẻ hơn 10 000 đ', 'Bottle X, by 10,000 VND'), correct: true, feedback: q('Chai X pha ra được 0,8 L, nên mỗi lít chỉ tốn 60 000 đ.', 'Bottle X makes 0.8 L, so each litre costs only 60,000 VND.') },
              { text: q('Chai Y, rẻ hơn 26 000 đ', 'Bottle Y, by 26,000 VND'), feedback: q('Con đã tính giá mỗi lít khi chưa pha. Chai X còn được thêm nước.', 'You found the price per litre before diluting. Bottle X still gets water added.') },
              { text: q('Hai chai tốn bằng nhau', 'Both cost the same'), feedback: q('Hai chai cùng thể tích nhưng số gam nitrogen và giá đều khác nhau.', 'The bottles have the same volume, but different grams of nitrogen and prices.') }
            ],
            explain: q('16 g nitrogen pha xuống 20°N được 16 : 20 = 0,8 L, giá 48 000 : 0,8 = 60 000 đ mỗi lít. Chai Y là 35 000 : 0,5 = 70 000 đ mỗi lít.', '16 g of nitrogen at 20°N makes 16 ÷ 20 = 0.8 L, so 48,000 ÷ 0.8 = 60,000 VND a litre. Bottle Y costs 35,000 ÷ 0.5 = 70,000 VND a litre.') },

          { id: 'c9fs-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bếp có một can 25°N và một can 15°N. Món mới cần 1 L nước mắm 30°N. Con khuyên bếp làm thế nào?', 'A kitchen has a can of 25°N sauce and a can of 15°N sauce. A new dish needs 1 L of 30°N sauce. What do you advise?'),
            options: [
              { text: q('Tìm thêm loại đậm hơn 30°N để pha', 'Find a sauce stronger than 30°N to mix in'), correct: true, feedback: q('Trộn hai loại thì độ đạm luôn nằm giữa hai loại đó, không vượt lên trên được.', 'A mixture always lands between its two sauces, never above both.') },
              { text: q('Trộn hai loại thành 40°N rồi thêm nước', 'Mix both into 40°N, then add water'), feedback: q('Con đã cộng 25 với 15. Thử tính số gam nitrogen khi trộn mỗi loại 1 L xem.', 'You added 25 and 15. Work out the grams of nitrogen when you mix 1 L of each.') },
              { text: q('Lấy 1,5 L loại 25°N, bỏ hẳn loại 15°N', 'Take 1.5 L of 25°N and leave out the 15°N'), feedback: q('1,5 L ấy vẫn là 25°N. Rót nhiều hơn không làm mỗi lít đậm lên.', 'That 1.5 L is still 25°N. Pouring more does not make each litre stronger.') },
              { text: q('Trộn thật nhiều 25°N với rất ít 15°N', 'Mix a lot of 25°N with very little 15°N'), feedback: q('Càng ít loại 15°N thì hỗn hợp càng gần loại kia. Con thử xem nó lên cao nhất tới đâu.', 'The less 15°N you add, the closer you get to the other sauce. How high can that go?') }
            ],
            explain: q('Giải hệ x + y = 1 và 25x + 15y = 30 được x = 1,5 và y = −0,5. Không ai rót được −0,5 L, nên hai can này không pha ra 30°N.', 'Solving x + y = 1 and 25x + 15y = 30 gives x = 1.5 and y = −0.5. Nobody can pour −0.5 L, so these two cans cannot make 30°N.') }
        ],
        mission: q('Con đọc nhãn chai nước mắm ở nhà. Chai ghi “nước mắm” hay “nước chấm”, thành phần có gì, bao nhiêu °N? Đổi thể tích ra lít rồi tính số gam nitrogen trong cả chai.', 'Read the label of the sauce bottle at home. Is it fish sauce or dipping sauce, what is in it, and what is its °N? Change the volume to litres and work out the grams of nitrogen in the bottle.')
      },

      review: {
        cards: [
          { id: 'c9fs-r1', front: { vi: 'Độ đạm (°N) in trên chai nước mắm đo đại lượng nào và có nguồn gốc từ chất gì?', en: 'What does nitrogen grade (°N) on a fish sauce bottle measure, and where does it come from?' },
            back: { vi: '°N là số gam nitrogen tổng trong 1 lít (g N/L), phần lớn đến từ protein cá thuỷ phân thành peptide và amino acid, có cả một phần ammonia.', en: '°N is grams of total nitrogen per litre (g N/L), mostly from fish protein hydrolysed into peptides and amino acids, with some ammonia too.' } },
          { id: 'c9fs-r2', front: { vi: 'Tính số gam nitrogen tổng trong một chai nước mắm và đơn giá mỗi gam nitrogen như thế nào?', en: 'How do you calculate total nitrogen in a bottle and its cost per gram of nitrogen?' },
            back: { vi: 'Đổi thể tích sang lít rồi tính m_N = °N × V (L); sau đó lấy giá chai chia cho m_N.', en: 'Convert volume to liters, compute m_N = °N × V (L), then divide bottle price by m_N.' } },
          { id: 'c9fs-r3', front: { vi: 'Khi pha trộn hai loại nước mắm có độ đạm khác nhau thành 1 lít, ta lập hệ hai phương trình dựa vào hai điều nào?', en: 'When blending two fish sauces of different grades into 1 litre, which two facts give the linear system?' },
            back: { vi: 'Thể tích coi như cộng lại được (x + y = 1), và tổng gam nitrogen giữ nguyên (a·x + b·y = c·1).', en: 'Volumes are taken to add up (x + y = 1), and the total grams of nitrogen stay the same (a·x + b·y = c·1).' } },
          { id: 'c9fs-r4', front: { vi: 'Khi thêm nước lọc vào nước mắm 40°N để pha nước chấm, tổng gam nitrogen và độ đạm thay đổi ra sao?', en: 'When diluting 40°N fish sauce with plain water, how do total nitrogen grams and °N grade change?' },
            back: { vi: 'Tổng gam nitrogen không đổi vì nước lọc không chứa nitrogen, còn độ đạm (°N) giảm tỉ lệ nghịch với tổng thể tích.', en: 'Total nitrogen stays constant because water has no nitrogen, while °N drops inversely with total volume.' } },
          { id: 'c9fs-r5', front: { vi: 'Vì sao không được dùng duy nhất chỉ số °N trên nhãn để suy tỉ lệ đạm amino acid hay kết luận hàng giả?', en: 'Why can you not use a single °N number on a label to infer amino-acid share or claim a fake?' },
            back: { vi: 'Nhãn chỉ cho biết đúng chỉ tiêu được in (nitrogen tổng); không suy vượt dữ liệu và không quy chụp hàng giả chỉ từ một nhãn.', en: 'A label only tells what is printed (total nitrogen); never infer beyond the data or claim counterfeit from a label alone.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

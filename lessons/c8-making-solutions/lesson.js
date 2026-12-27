/* KHTN 8: pha dung dịch theo nồng độ cho trước, pha loãng, tìm và sửa lỗi khi pha. Bài mới, chữ, số và hình tự soạn.
 * Scope and terms only checked against the grade-8 curriculum topic "Dung dịch và nồng độ"; nothing copied.
 * Sources, read 2026-12-26:
 * - Making up to the mark: dissolve in a beaker, pour into the volumetric flask, rinse the beaker at least twice into the flask, add water until the
 *   bottom of the meniscus touches the line, stopper and invert: Royal Society of Chemistry, https://edu.rsc.org/download?ac=509654 (search extract)
 *   and the RSC video "Preparing a standard solution", https://www.youtube.com/watch?v=iPYyRNjXkgY
 * - 100 g sucrose + 100 g water: density of a 50 % solution at 20 °C is about 1.23 g/cm³, so 200 : 1.23 ≈ 163 mL:
 *   https://engineeringtoolbox.com/density-aqueous-solution-organic-sugar-alcohol-concentration-d_1954.html
 * - Molar masses: urea 60, glucose 180, KNO₃ 101, NaCl 58.5 g/mol (computed from H 1, C 12, N 14, O 16, Na 23, Cl 35.5, K 39).
 * - Oral rehydration salts: exactly the volume on the packet, measured, never split a packet, finish within 24 hours, too strong can raise blood
 *   sodium (seizures, coma), too weak works less well: Bệnh viện Nhi Trung ương, 06/04/2018,
 *   https://benhviennhitrunguong.gov.vn/uong-oresol-khong-dung-cach-co-the-gay-bien-chung-than-kinh-nguy-hiem.html ;
 *   one sachet in its stated volume of clean water, use within 24 hours: MSF Essential Drugs, October 2024,
 *   https://medicalguidelines.msf.org/en/viewport/EssDr/english/oral-rehydration-salts-ors-16684387.html
 * - Too much soluble fertilizer slows the flow of water into roots; check the weight before mixing: Penn State Extension,
 *   https://extension.psu.edu/over-fertilization-of-potted-plants (search extract). The label rate in question a2 is invented and says "giả sử".
 * - Concentrated acid goes slowly into water, never the reverse: Flinn Scientific, Science Reference Manual,
 *   https://www.flinnsci.com/catalogs/Flinn_ScienceREFman_2021_V1_DE4/page_703.html (search extract). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#0f766e', RED = '#b91c1c', MUTED = '#475569', SOL = '#b45309', WATER = '#dbeafe';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function rect(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="3" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  /** n solute particles spread evenly inside a box */
  function dots(x, y, w, h, n, cols) {
    var s = '', rows = Math.ceil(n / cols);
    for (var i = 0; i < n; i++) s += '<circle class="solute" cx="' + r1(x + w * (i % cols + (Math.floor(i / cols) % 2 ? 0.7 : 0.35)) / cols) + '" cy="' + r1(y + h * (Math.floor(i / cols) + 0.5) / rows) + '" r="5" fill="' + SOL + '"/>';
    return s;
  }
  /** Beaker: water from y = level down to the bottom. */
  function beaker(cx, top, w, h, level, fill) {
    return rect(cx - w / 2 + 2, level, w - 4, top + h - level - 2, fill || WATER, null, 'liquid') + line('M' + (cx - w / 2) + ',' + top + ' V' + (top + h) + ' H' + (cx + w / 2) + ' V' + top, MUTED, 4);
  }
  /** Measuring cylinder 46 wide: ml(v) = y of a volume; ticks every 50 mL up to 200. */
  function cylinder(cx, bottom, unit, ml) {
    var s = rect(cx - 21, bottom - ml * unit, 42, ml * unit, WATER, null, 'liquid') + line('M' + (cx - 23) + ',' + r1(bottom - 200 * unit - 10) + ' V' + bottom + ' H' + (cx + 23) + ' V' + r1(bottom - 200 * unit - 10), MUTED, 4) + line('M' + (cx - 34) + ',' + (bottom + 4) + ' H' + (cx + 34), MUTED, 6);
    [50, 100, 150, 200].forEach(function (v) { s += line('M' + (cx - 21) + ',' + r1(bottom - v * unit) + ' h' + (v % 100 ? 9 : 16), INK, 2); });
    return s;
  }
  /** Flask with one mark on its neck; level = 'mark' or a y inside the body. */
  function flask(cx, top, level) {
    var mark = top + 34, b = top + 128, body = 'Q' + (cx + 46) + ',' + (top + 74) + ' ' + (cx + 46) + ',' + (top + 104) + ' Q' + (cx + 46) + ',' + b + ' ' + (cx + 26) + ',' + b + ' H' + (cx - 26) + ' Q' + (cx - 46) + ',' + b + ' ' + (cx - 46) + ',' + (top + 104) + ' Q' + (cx - 46) + ',' + (top + 74) + ' ';
    return (level === 'mark' ? '<path class="liquid" d="M' + (cx + 11) + ',' + mark + ' V' + (top + 56) + ' ' + body + (cx - 11) + ',' + (top + 56) + ' V' + mark + ' Z" fill="' + WATER + '"/>'
      : '<path class="liquid" d="M' + (cx + 44) + ',' + (top + 96) + ' Q' + (cx + 46) + ',' + b + ' ' + (cx + 26) + ',' + b + ' H' + (cx - 26) + ' Q' + (cx - 46) + ',' + b + ' ' + (cx - 44) + ',' + (top + 96) + ' Z" fill="' + WATER + '"/>') +
      line('M' + (cx + 11) + ',' + top + ' V' + (top + 56) + ' ' + body + (cx - 11) + ',' + (top + 56) + ' V' + top, MUTED, 4) + line('M' + (cx - 17) + ',' + mark + ' H' + (cx + 17), RED, 3, null, 'mark');
  }
  function pile(cx, y, w) { return '<path class="pile" d="M' + (cx - w / 2) + ',' + y + ' Q' + cx + ',' + (y - w * 0.8) + ' ' + (cx + w / 2) + ',' + y + ' Z" fill="#fde68a" stroke="' + SOL + '" stroke-width="2"/>'; }
  function scale(cx, y, show) {
    return line('M' + (cx - 56) + ',' + y + ' H' + (cx + 56), MUTED, 6) + rect(cx - 62, y + 8, 124, 42, '#e2e8f0', MUTED) + same(cx, y + 37, show);
  }
  function eye(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="12" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x - 7) + '" cy="' + y + '" r="6" fill="' + INK + '"/>'; }

  /* ---------- hook: 100 g of sugar into 100 mL of water; the level after stirring is 200 g : 1.23 g/mL = 163 mL ---------- */
  var U = 0.8;
  var hookPic = card(cylinder(110, 206, U, 100) + same(40, 134, '100') + pile(290, 120, 90) + same(290, 156, '100 g') + line('M232,84 Q190,30 142,44', GREEN, 4) + line('M156,34 L140,45 L157,54', GREEN, 4) + lab(290, 196, 'Đường', 'Sugar', SOL), 230);
  var volumePic = card(cylinder(80, 206, U, 100) + arrow(172, 172, 218, 172, GREEN) + cylinder(290, 206, U, 163) + dots(270, 206 - 163 * U + 6, 40, 163 * U - 12, 14, 2) +
    same(158, 134, '100 mL') + same(352, 84, '163') + lab(80, 240, 'Nước', 'Water', BLUE) + lab(290, 240, 'Nước đường', 'Sugar water', SOL), 274);

  /* ---------- reading the order ---------- */
  var W = 340;
  var percentPic = card(rect(30, 80, W * 0.04, 76, SOL, null, 'part') + rect(30 + W * 0.04, 80, W * 0.96, 76, WATER, null, 'part') + rect(30, 80, W, 76, 'none', INK) + lab(210, 112, '288 g nước', '288 g water', BLUE) +
    line('M30,68 V58 H370 V68', MUTED, 3) + same(200, 44, '300 g · 4%') + line('M37,162 V174', SOL, 3) + lab(28, 200, '12 g muối', '12 g salt', SOL, 'start'), 236);
  var molarPic = card(flask(80, 30, 'mark') + same(80, 190, '100 mL') + lab(78, 222, '0,5 M', '0.5 M', BLUE) + arrow(146, 122, 206, 122, GREEN) + lab(192, 74, '0,05 mol', '0.05 mol', GREEN) + pile(306, 118, 60) + scale(306, 122, '3 g') + same(306, 208, 'M = 60'), 254);

  /* ---------- five steps ---------- */
  var weighPic = card(line('M150,96 L164,112 H236 L250,96', MUTED, 4) + pile(200, 110, 60) + scale(200, 118, '3 g') + lab(200, 46, 'Trừ bì về 0, rồi cân', 'Set to zero, then weigh', GREEN), 192);
  var dissolvePic = card(beaker(200, 70, 130, 110, 124) + dots(146, 130, 108, 44, 12, 6) + line('M236,30 L196,166', '#94a3b8', 7) + lab(332, 134, 'Ít nước', 'Some water', BLUE) + lab(66, 108, 'Khuấy', 'Stir', GREEN), 206);
  var rinsePic = card(flask(270, 62, 'low') + line('M244,34 L264,60 V78 H276 V60 L296,34', MUTED, 4) + '<g transform="translate(150 64) rotate(62)">' + rect(-32, -42, 64, 84, '#f1f5f9') + line('M-32,-42 V42 H32 V-42', MUTED, 4) + '</g>' +
    line('M196,40 Q232,30 262,44', BLUE, 5) + lab(100, 160, 'Tráng cốc', 'Rinse the', GREEN) + lab(100, 212, 'rót nốt vào', 'beaker, pour in', GREEN), 246);
  /* reading at eye level: the lowest point of the curved surface sits on the mark */
  var readPic = card('<path class="liquid" d="M102,86 Q140,114 178,86 V200 H102 Z" fill="' + WATER + '"/>' + line('M102,86 Q140,114 178,86', BLUE, 3) + line('M100,40 V202 H180 V40', MUTED, 4) + line('M100,100 H124 M180,100 H156', RED, 3, null, 'mark') +
    line('M196,100 H290', GREEN, 3) + eye(322, 100) + same(58, 108, '100') + lab(292, 150, 'Mắt ngang vạch', 'Eye level', GREEN), 220);
  var mixPic = card(flask(100, 36, 'mark') + rect(91, 24, 18, 14, INK) + arrow(166, 104, 222, 104, GREEN) + '<g transform="translate(300 190) scale(1 -1)">' + flask(0, 20, 'mark') + rect(-9, 8, 18, 14, INK) + '</g>' + lab(200, 224, 'Đậy nút, lật vài lần', 'Stopper, turn over a few times', GREEN), 256);

  /* ---------- diluting and repairing: 12 particles before and after ---------- */
  var dilutePic = card(cylinder(90, 200, U, 50) + dots(71, 200 - 50 * U + 3, 38, 50 * U - 6, 12, 4) + arrow(172, 120, 224, 120, BLUE) + cylinder(284, 200, U, 150) + dots(265, 200 - 150 * U + 6, 38, 150 * U - 12, 12, 2) +
    lab(156, 176, '0,6 M', '0.6 M', SOL) + lab(352, 120, '0,2 M', '0.2 M', SOL) + lab(187, 54, 'Thêm nước', 'Add water', BLUE) + same(90, 232, '50 mL') + same(284, 232, '150 mL'), 248);
  var strongPic = card(beaker(100, 70, 110, 110, 130) + dots(52, 134, 96, 42, 14, 7) + arrow(174, 130, 222, 130, BLUE) + beaker(300, 70, 110, 110, 90) + dots(252, 94, 96, 82, 14, 5) + lab(196, 40, 'Đặc quá: thêm nước', 'Too strong: add water', BLUE), 204);
  var weakPic = card(beaker(100, 70, 110, 110, 100) + dots(52, 104, 96, 72, 6, 3) + arrow(174, 130, 222, 130, SOL) + beaker(300, 70, 110, 110, 96) + dots(252, 100, 96, 76, 14, 5) + lab(196, 40, 'Loãng quá: thêm chất tan', 'Too weak: add solute', SOL), 204);

  /* ---------- summary ---------- */
  function box(y, h, fill, stroke) { return rect(14, y, 372, h, fill, stroke); }
  var summaryPic = card(box(14, 116, '#fef3c7', SOL) + lab(200, 44, 'C%: cân cả hai thứ', 'C%: weigh both', SOL) + lab(200, 96, 'nước = tổng − chất tan', 'water = total − solute') + arrow(200, 136, 200, 156, GREEN) +
    box(162, 116, '#dbeafe', BLUE) + lab(200, 192, 'C_M: tính mol, rồi cân', 'C_M: find moles, then weigh', BLUE) + lab(200, 244, 'thêm nước tới vạch', 'add water to the mark') + arrow(200, 284, 200, 304, GREEN) +
    box(310, 116, '#ccfbf1', GREEN) + lab(200, 340, 'Pha loãng: giữ chất tan', 'Diluting: same solute', GREEN) + same(200, 398, 'C₁ · V₁ = C₂ · V₂'), 440);

  /* ---------- question pictures ---------- */
  /* the eye is above: the line of sight crosses the near wall at the mark, but the water in the middle is lower */
  var EYE = [330, 46], MID = [190, 134], WALL = 230, MARK = r1(MID[1] - (MID[1] - EYE[1]) * (WALL - MID[0]) / (EYE[0] - MID[0]));
  var lookPic = card('<path class="liquid" d="M152,122 Q190,146 228,122 V196 H152 Z" fill="' + WATER + '"/>' + line('M152,122 Q190,146 228,122', BLUE, 3) + line('M150,40 V198 H230 V40', MUTED, 4) + line('M206,' + MARK + ' H230', RED, 3, null, 'mark') +
    line('M' + (EYE[0] - 22) + ',' + r1(EYE[1] + 22 * (MID[1] - EYE[1]) / (EYE[0] - MID[0])) + ' L' + MID[0] + ',' + MID[1], GREEN, 3, null, 'sight') + eye(EYE[0], EYE[1]) + same(266, 128, '100'), 216);
  var twoCups = card([100, 300].map(function (x) { return beaker(x, 40, 110, 100, 74) + dots(x - 48, 78, 96, 56, 8, 4) + same(x, 172, '100 g · 10%'); }).join('') + line('M200,86 V110 M188,98 H212', INK, 4), 194);
  /* apply 1: what is wanted (two flasks) and what is left (10 g) */
  var stockPic = card(flask(66, 24, 'mark') + flask(182, 24, 'mark') + pile(320, 108, 60) + scale(320, 112, '10 g') + lab(124, 182, 'mỗi lọ 250 mL', '250 mL each') + lab(124, 230, '0,4 M', '0.4 M', BLUE) + same(320, 200, 'NaCl'), 264);
  var canPic = card(beaker(130, 40, 150, 130, 58, '#d9f99d') + line('M55,58 H75', RED, 3, null, 'mark') + same(130, 122, '10 L') + [0, 1, 2, 3].map(function (i) { return rect(262 + (i % 2) * 56, 56 + Math.floor(i / 2) * 50, 36, 30, '#65a30d', INK, 'cap'); }).join('') + lab(310, 190, '4 nắp', '4 caps', GREEN), 226);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, correct?]
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }

  var volumeAlt = q('Ống đong bên trái có 100 mL nước. Ống bên phải là nước đường, mặt chất lỏng ở 163 mL.', 'The left cylinder holds 100 mL of water. The right one holds sugar water with its surface at 163 mL.');
  var percentAlt = q('Thanh dài là 300 g dung dịch 4%, gồm phần nhỏ 12 g muối và phần lớn 288 g nước.', 'A long bar is 300 g of 4% solution: a small part, 12 g of salt, and a large part, 288 g of water.');
  var molarAlt = q('Bình 100 mL ghi 0,5 M, mũi tên ghi 0,05 mol, rồi cân hiện 3 g chất rắn có M = 60 g/mol.', 'A 100 mL flask marked 0.5 M, an arrow marked 0.05 mol, then a balance showing 3 g of a solid with M = 60 g/mol.');
  var readAlt = q('Mắt nhìn ngang vạch 100. Đáy phần cong của mặt nước chạm đúng vạch.', 'The eye is level with the 100 mark. The bottom of the curved water surface touches the mark.');
  var diluteAlt = q('Ống trái có 50 mL dung dịch 0,6 M với 12 hạt chất tan. Ống phải có 150 mL dung dịch 0,2 M, vẫn 12 hạt.', 'The left cylinder has 50 mL of 0.6 M solution with 12 solute particles. The right one has 150 mL of 0.2 M solution, still 12 particles.');
  var strongAlt = q('Cốc trái ít nước, 14 hạt chất tan nằm sát nhau. Sau khi thêm nước vẫn là 14 hạt nhưng thưa hơn.', 'The left beaker has little water and 14 crowded solute particles. After adding water there are still 14, further apart.');

  KL.registerLesson({
    id: 'c8-making-solutions', version: 1, minutes: 25,
    summary: q('Muốn có dung dịch đúng nồng độ thì cân gì, đong gì, làm bước nào trước, và lỡ pha sai thì sửa ra sao?', 'What do you weigh and measure to get the right concentration, in which order, and how do you repair a wrong mix?'),
    terms: [q('pha chế dung dịch', 'making a solution'), q('ống đong', 'measuring cylinder'), q('bình định mức', 'volumetric flask'), q('trừ bì', 'taring the balance'), q('dung dịch gốc', 'stock solution'), q('pha loãng', 'dilution')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-26', title: q('Thực hành pha chế dung dịch, KHTN 8', 'Practical: making a solution, grade 8'), url: 'https://www.youtube.com/watch?v=urkROU56ZvA' },
      { kind: 'video', lang: 'vi', source: 'Nguyễn Hồng Điệp - KHTN- Hoá học', verified: '2026-12-26', title: q('Pha 100 gam dung dịch muối ăn nồng độ 0,9%', 'Making 100 g of 0.9% salt solution'), url: 'https://www.youtube.com/watch?v=merPX7Tt8s4' },
      { kind: 'video', lang: 'en', source: 'Royal Society of Chemistry', verified: '2026-12-26', title: q('Pha dung dịch chuẩn bằng bình định mức', 'Preparing a standard solution'), url: 'https://www.youtube.com/watch?v=iPYyRNjXkgY' }
    ],
    steps: {
      hook: {
        scenario: q('Lan đong đúng 100 mL nước. Lan đổ vào đó 100 g đường rồi khuấy đến khi không còn thấy hạt đường nào.', 'Lan measures exactly 100 mL of water. She adds 100 g of sugar and stirs until no grain can be seen.'),
        figure: { svg: hookPic, alt: q('Ống đong có nước tới vạch 100, bên cạnh là một đống đường 100 g sắp đổ vào.', 'A measuring cylinder with water up to the 100 mark; beside it, a 100 g pile of sugar about to go in.') },
        prompt: q('Con đoán xem, lúc này trong ống có bao nhiêu mL nước đường?', 'How many mL of sugar water are in the cylinder now?'),
        options: [{ text: q('Vẫn 100 mL', 'Still 100 mL') }, { text: q('Khoảng 160 mL', 'About 160 mL') }, { text: q('Đúng 200 mL', 'Exactly 200 mL') }],
        answer: 1,
        reveal: q('Khoảng 163 mL. Đường tan rồi thì không nhìn thấy nữa, nhưng các phân tử đường vẫn chiếm chỗ. Chúng xen vào giữa các phân tử nước nên cũng không tăng đủ 100 mL. Vậy muốn có đúng 100 mL dung dịch thì phải làm thế nào?',
          'About 163 mL. Dissolved sugar cannot be seen, but its molecules still take up room. They fit in among the water molecules, so the rise is less than 100 mL. So how do you get exactly 100 mL of solution?')
      },
      explore: {
        intro: q('Có hai trò. **Lên đơn pha**: chọn cách lấy đúng cho từng đơn. **Soát mẻ pha**: đoán mẻ này đặc hơn, loãng hơn hay vẫn đúng. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Plan the mix**: choose what to take for each order. **Check the batch**: guess whether it is stronger, weaker or still right. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c8-making-solutions/prep-bench',
        tasks: [
          { id: 'c8mk-t1', auto: true, text: q('Lên đơn pha: chọn đúng ngay lần đầu ở 4 đơn.', 'Plan the mix: choose right the first time in 4 orders.') },
          { id: 'c8mk-t2', auto: true, text: q('Soát mẻ pha: đoán đúng ngay lần đầu ở 4 mẻ.', 'Check the batch: guess right the first time in 4 batches.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đọc đơn, rồi tính', 'Read the order, then calculate'), items: [
            { svg: percentPic, alt: percentAlt, text: q('C% tính trên cả dung dịch. 300 g nước muối 4% có 12 g muối, phần còn lại 288 g mới là nước.', 'C% is a share of the whole solution. 300 g of 4% salt water has 12 g of salt; only the other 288 g is water.') },
            { svg: molarPic, alt: molarAlt, text: q('C_M tính trên thể tích dung dịch. Lấy C_M · V (lít) ra số mol, nhân M ra số gam cần cân.', 'C_M is based on the volume of solution. C_M · V (litres) gives moles; times M gives the grams to weigh.') }
          ] },
          { type: 'figure', id: 'c8mk-volume', svg: volumePic, alt: volumeAlt, caption: q('Chất tan cũng chiếm chỗ, mà mỗi chất chiếm một kiểu. Vì vậy với C_M, con thêm nước **cho tới vạch**, không đong sẵn nước.', 'Solute takes up room too, and each substance differs. So for C_M you add water **up to the mark**; you do not measure the water first.') },
          { type: 'chain', title: q('Làm theo thứ tự nào?', 'In what order?'), items: [
            { svg: weighPic, alt: q('Đĩa cân có đống chất rắn, màn hình cân hiện 3 g.', 'A dish with a pile of solid on a balance showing 3 g.'), text: q('Đặt đĩa trống lên cân, bấm trừ bì cho về 0. Sau đó mới xúc chất rắn.', 'Put the empty dish on the balance and press tare to get 0. Only then add the solid.') },
            { svg: dissolvePic, alt: q('Cốc có ít nước, đũa thuỷ tinh đang khuấy, 12 hạt chất tan toả đều.', 'A beaker with some water, a glass rod stirring, 12 solute particles spread out.'), text: q('Hoà tan trong cốc với ít nước hơn thể tích cần pha. Khuấy bằng đũa thuỷ tinh đến khi tan hết.', 'Dissolve it in a beaker with less water than the final volume. Stir with a glass rod until it is all gone.') },
            { svg: rinsePic, alt: q('Rót từ cốc qua phễu vào bình có một vạch ở cổ.', 'Pouring from the beaker through a funnel into a flask with one mark on its neck.'), text: q('Rót hết sang ống đong hoặc bình định mức. Tráng cốc bằng chút nước, rót nốt vào, vì chất tan còn dính ở cốc.', 'Pour it all into a cylinder or volumetric flask. Rinse the beaker with a little water and add that too: some solute clings to it.') },
            { svg: readPic, alt: readAlt, text: q('Thêm nước, gần tới vạch thì nhỏ từng giọt. Để mắt ngang vạch, đọc ở đáy phần cong của mặt nước.', 'Add water, drop by drop near the mark. Keep your eye level with it and read the bottom of the curve.') },
            { svg: mixPic, alt: q('Bình đã đậy nút, bên cạnh là bình đó lật ngược.', 'The stoppered flask, and beside it the same flask upside down.'), text: q('Đậy nút, lật bình vài lần cho đều. Dán nhãn có tên chất, nồng độ và ngày pha.', 'Stopper it and turn it over a few times to mix. Label it with the name, concentration and date.') }
          ] },
          { type: 'check', question: mc('c8mk-c1', 'explain', q('Có ba đơn pha. Với đơn nào con không tính trước được lượng nước, mà phải hoà tan rồi thêm nước tới vạch?', 'Here are three orders. For which one can you not work out the water first, but must dissolve and then fill to a mark?'), [
            [q('150 g nước đường 3%', '150 g of 3% sugar water'), q('Đơn này cho khối lượng cả dung dịch. Con thử trừ đi phần đường xem còn gì.', 'This order gives the mass of the whole solution. Take away the sugar and see what is left.')],
            [q('150 mL nước đường 0,3 M', '150 mL of 0.3 M sugar water'), q('Chỉ biết thể tích cuối, còn đường chiếm bao nhiêu chỗ thì chưa biết.', 'Only the final volume is known, not the room the sugar takes.'), true],
            [q('5 g đường tan trong 145 g nước', '5 g of sugar in 145 g of water'), q('Con đọc lại xem đơn đã ghi sẵn lượng nước chưa.', 'Read it again: is the amount of water already given?')]
          ], q('Đơn ghi khối lượng thì chỉ cần trừ và cân. Đơn ghi C_M tính theo mL dung dịch, nên phải dùng vạch chia.', 'With masses you just subtract and weigh. C_M is counted per volume of solution, so you need a volume mark.')) },
          { type: 'chain', title: q('Pha loãng và sửa mẻ pha', 'Diluting and repairing'), items: [
            { svg: dilutePic, alt: diluteAlt, text: q('Thêm nước thì số hạt chất tan giữ nguyên. Thể tích gấp 3 nên nồng độ còn một phần ba.', 'Adding water keeps the number of solute particles. Three times the volume means a third of the concentration.') },
            { svg: strongPic, alt: strongAlt, text: q('Số mol không đổi nên C₁ · V₁ = C₂ · V₂. Đặc quá thì tính V₂, thêm nước tới đó.', 'Moles stay equal, so C₁ · V₁ = C₂ · V₂. Too strong? Find V₂, then add water up to it.') },
            { svg: weakPic, alt: q('Cốc trái loãng, có 6 hạt chất tan. Sau khi thêm chất tan, cốc phải có 14 hạt.', 'The left beaker is weak, with 6 solute particles. After adding solute, the right one has 14.'), text: q('Pha loãng quá thì thêm chất tan. Nhớ là lúc đó cả dung dịch cũng nặng thêm.', 'Too weak? Add solute. Remember that the whole solution gets heavier too.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('“Pha 100 g nước muối thì lấy 100 g nước”? Không. 100 g là cả muối lẫn nước, nên nước phải ít hơn 100 g.', '“For 100 g of salt water, take 100 g of water”? No. The 100 g is salt and water together, so the water is less than 100 g.') },
          { type: 'callout', kind: 'myth', text: q('“Thêm nước làm chất tan mất bớt”? Không. Chất tan còn đủ, chỉ nằm thưa ra nên dung dịch loãng hơn.', '“Adding water removes some solute”? No. It is all still there, only more spread out, so the solution is weaker.') },
          { type: 'callout', kind: 'warning', text: q('Chỉ thầy cô được pha loãng acid. Không nếm thứ gì trong phòng thí nghiệm. Ở nhà, con chỉ tập pha với đường hoặc muối ăn.', 'Only teachers dilute acids. Never taste anything in a lab. At home, practise only with sugar or table salt.') },
          { type: 'callout', kind: 'warning', text: q('Oresol là thuốc. Người lớn pha đúng như gói ghi, đo nước bằng dụng cụ có vạch. Không bao giờ tự chế từ muối và đường.', 'Oral rehydration salts are a medicine. An adult mixes them exactly as the packet says, with a marked measure. Never make your own.') },
          { type: 'check', question: mc('c8mk-c2', 'predict', q('Con cho 20 mL dung dịch gốc vào ống đong. Muốn nồng độ chỉ còn một phần năm, con thêm nước tới vạch nào?', 'You put 20 mL of stock solution in a measuring cylinder. To cut the concentration to one fifth, which mark do you fill to?'), [
            [q('Vạch 100 mL', 'The 100 mL mark'), q('Thể tích gấp 5 thì nồng độ chia 5.', 'Five times the volume divides the concentration by 5.'), true],
            [q('Vạch 120 mL', 'The 120 mL mark'), q('Con lấy 120 chia 20 xem thể tích đã gấp lên mấy lần.', 'Divide 120 by 20: how many times bigger is the volume?')],
            [q('Vạch 80 mL', 'The 80 mL mark'), q('Con tính phần nước thêm, hay tính cả dung dịch? Vạch chia đo cái nào?', 'Is that the added water or the whole solution? Which one does the mark show?')]
          ], q('Chất tan giữ nguyên, nên cả dung dịch phải là 5 · 20 = 100 mL. Con không cần tính riêng phần nước thêm.', 'The solute stays the same, so the whole solution must be 5 · 20 = 100 mL. No need to work out the added water.')) }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Ba ô nối bằng mũi tên. Đơn ghi C% thì cân chất tan và nước, cộng lại bằng cả dung dịch. Đơn ghi C_M thì tính mol, cân, hoà tan, thêm nước tới vạch. Pha loãng thì chất tan giữ nguyên, C₁ · V₁ = C₂ · V₂.',
          'Three boxes joined by arrows. C% order: weigh solute and water, together the whole solution. C_M order: find moles, weigh, dissolve, add water to the mark. Diluting: solute stays the same, C₁ · V₁ = C₂ · V₂.') },
        keyPoints: [
          { svg: percentPic, alt: percentAlt, text: q('C%: nước = cả dung dịch trừ chất tan.', 'C%: water = whole solution minus solute.') },
          { svg: molarPic, alt: molarAlt, text: q('C_M: số mol = C_M · V, rồi nhân M ra gam.', 'C_M: moles = C_M · V, then times M for grams.') },
          { svg: readPic, alt: readAlt, text: q('Thêm nước tới vạch, mắt ngang vạch.', 'Fill to the mark with your eye level with it.') },
          { svg: dilutePic, alt: diluteAlt, text: q('Pha loãng: chất tan giữ nguyên.', 'Diluting: the solute stays the same.') },
          { svg: strongPic, alt: strongAlt, text: q('Đặc quá thêm nước, loãng quá thêm chất tan.', 'Too strong, add water; too weak, add solute.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Ở bài Dung dịch, con biết C% và C_M nghĩa là gì. Bài này đi ngược lại, từ nồng độ cho trước ra thứ cần cân, cần đong.', 'In the solutions lesson you learned what C% and C_M mean. Here you go backwards, from a given concentration to what to weigh and measure.') },
          { lesson: 'c8-mole', note: q('Đơn ghi C_M cho ra số mol. Con dùng m = n · M để đổi số mol thành số gam trên cân.', 'A C_M order gives moles. You use m = n · M to turn them into grams on the balance.') }
        ]
      },
      practice: {
        questions: [
          { id: 'c8mk-p1', type: 'numeric', kind: 'compute', prompt: q('Nhóm con chỉ còn 24 g muối và muốn dùng hết để pha nước muối 3%. Cần cân bao nhiêu gam nước?', 'Your group has only 24 g of salt left and wants to use it all for 3% salt water. How many grams of water must you weigh?'),
            answer: 776, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [{ value: 800, feedback: q('Đó là khối lượng cả dung dịch. Trong đó đã có muối rồi.', 'That is the mass of the whole solution. The salt is already in it.') }, { value: 72, feedback: q('Con đang nhân 24 với 3. Trong nước muối 3%, muối là phần nhỏ, nên nước phải nhiều hơn muối rất nhiều.', 'You multiplied 24 by 3. In 3% salt water the salt is a small part, so there must be far more water than salt.') }],
            wrongFeedback: q('24 g muối là 3 phần trong 100 phần. Con tìm cả 100 phần trước, rồi mới tách phần nước ra.', '24 g of salt is 3 parts out of 100. Find all 100 parts first, then separate the water.'),
            explain: q('Cả dung dịch nặng 24 : 3 · 100 = 800 g. Nước là 800 − 24 = 776 g.', 'The whole solution is 24 ÷ 3 · 100 = 800 g. The water is 800 − 24 = 776 g.') },
          { id: 'c8mk-p2', type: 'order', kind: 'explain', prompt: q('Con pha 150 g nước đường 6% mà chỉ có một cái cân và một cái cốc khô, không có ống đong. Xếp các việc theo đúng thứ tự.', 'You make 150 g of 6% sugar water with only a balance and a dry beaker, no measuring cylinder. Put the jobs in order.'),
            items: [{ text: q('Đặt cốc lên cân, bấm trừ bì cho về 0', 'Put the beaker on the balance and press tare for 0') }, { text: q('Xúc đường vào cốc đến khi cân hiện 9 g', 'Spoon in sugar until the balance shows 9 g') }, { text: q('Rót nước vào cốc đến khi cân hiện 150 g', 'Pour in water until the balance shows 150 g') }, { text: q('Nhấc cốc xuống, khuấy cho tan hết', 'Take the beaker off and stir until it all dissolves') }],
            wrongFeedback: q('Cân luôn hiện tổng mọi thứ đang nằm trên nó. Con xem số nào phải hiện ra trước, số nào hiện ra sau.', 'The balance shows the total of everything on it. Which number must appear first, and which later?'),
            explain: q('Đường cần 150 · 6 : 100 = 9 g. Cân không về 0 nữa nên khi rót nước, số 150 là cả đường lẫn nước, đúng bằng khối lượng dung dịch.', 'The sugar is 150 · 6 ÷ 100 = 9 g. The balance is not reset, so 150 is sugar plus water: exactly the mass of the solution.') },
          mc('c8mk-p3', 'explain', q('Nam đã hoà tan chất rắn, giờ thêm nước cho đủ 100 mL. Nam nhìn từ trên xuống như hình và thấy mặt nước trùng vạch 100. Dung dịch của Nam thật ra thế nào?', 'Nam has dissolved the solid and now adds water to make 100 mL. Looking down as in the picture, Nam sees the surface on the 100 mark. What is the solution really like?'), [
            [q('Đã quá 100 mL, nên loãng hơn dự định', 'Over 100 mL, so weaker than planned'), q('Con so chỗ mặt nước thật với vạch đỏ trong hình. Bên nào cao hơn?', 'Compare the real water surface with the red mark. Which is higher?')],
            [q('Vừa đúng 100 mL, nên đúng như dự định', 'Exactly 100 mL, so just as planned'), q('Mắt Nam không ngang vạch. Con lần theo đường nhìn xem nó chạm mặt nước ở đâu.', 'Nam\'s eye is not level with the mark. Follow the line of sight down to the water.')],
            [q('Chưa tới 100 mL, nên đặc hơn dự định', 'Under 100 mL, so stronger than planned'), q('Đường nhìn chéo xuống, nên mặt nước thật nằm thấp hơn vạch.', 'The line of sight slants down, so the real surface is below the mark.'), true]
          ], q('Chất tan đã đủ mà nước còn thiếu nên dung dịch đặc hơn. Nam chưa làm hỏng gì, chỉ cần hạ mắt xuống ngang vạch rồi nhỏ thêm nước.', 'All the solute is there but water is missing, so it is stronger. Nothing is spoiled: Nam lowers the eye to the mark and adds drops of water.'),
            { svg: lookPic, alt: q('Mắt ở cao hơn ống đong. Đường nhìn chéo xuống, đi qua vạch 100 ở thành ống rồi tới mặt nước ở giữa ống.', 'The eye is higher than the cylinder. The line of sight slants down past the 100 mark on the wall to the water in the middle.') }),
          { id: 'c8mk-p4', type: 'numeric', kind: 'compute', prompt: q('Mẻ nước đường nặng 160 g mới có 5% đường, trong khi cần 20%. Phải cho thêm bao nhiêu gam đường?', 'A batch of sugar water weighs 160 g and has only 5% sugar, but 20% is needed. How many grams of sugar must be added?'),
            answer: 30, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [{ value: 24, feedback: q('Con lấy 20% của 160 g. Nhưng thêm đường vào thì cả dung dịch có còn nặng 160 g không?', 'You took 20% of 160 g. But once sugar is added, does the solution still weigh 160 g?') }, { value: 32, feedback: q('Đó là 20% của 160 g. Trong mẻ đã có sẵn một ít đường, và khối lượng cũng sẽ tăng.', 'That is 20% of 160 g. The batch already has some sugar, and its mass will grow too.') }],
            wrongFeedback: q('Gọi x là số gam đường thêm vào. Con viết khối lượng đường và khối lượng cả dung dịch sau khi thêm, rồi lập tỉ số.', 'Let x be the grams of sugar added. Write the mass of sugar and of the whole solution afterwards, then form the ratio.'),
            explain: q('Ban đầu có 8 g đường. Sau khi thêm, 8 + x = 0,2 · (160 + x), nên x = 30. Thử lại: 38 : 190 = 20%.', 'There are 8 g of sugar at first. After adding, 8 + x = 0.2 · (160 + x), so x = 30. Check: 38 ÷ 190 = 20%.') },
          mc('c8mk-p5', 'find-error', q('Cần nước muối 20%. An có hai cốc như hình. An đổ chung lại rồi nói: “10% + 10% = 20%, vừa đủ.” An sai ở đâu?', '20% salt water is needed. An has the two cups shown. An pours them together and says: “10% + 10% = 20%, just right.” Where is the mistake?'), [
            [q('Muối gấp đôi thì nước cũng gấp đôi', 'Twice the salt comes with twice the water'), q('Hai thứ cùng tăng như nhau nên tỉ lệ không đổi.', 'Both grow equally, so the ratio does not change.'), true],
            [q('Phải khuấy thật kĩ thì mới lên được 20%', 'It only reaches 20% after a good stir'), q('Khuấy làm muối toả đều. Nó có sinh thêm muối không?', 'Stirring spreads the salt evenly. Does it make more salt?')],
            [q('Phải đổ chung bốn cốc thì mới được 20%', 'It takes four such cups to reach 20%'), q('Con thử tính với bốn cốc: bao nhiêu gam muối, bao nhiêu gam dung dịch?', 'Try four cups: how many grams of salt, how many of solution?')]
          ], q('Có 20 g muối trong 200 g dung dịch, vẫn là 10%. Muốn đặc hơn thì phải thêm muối hoặc bớt nước.', 'There are 20 g of salt in 200 g of solution, still 10%. To make it stronger, add salt or remove water.'),
            { svg: twoCups, alt: q('Hai cốc giống nhau, mỗi cốc 100 g nước muối 10%.', 'Two equal cups, each with 100 g of 10% salt water.') }),
          mc('c8mk-p6', 'what-if', q('Công thức cần 12 g muối khô. Hộp muối để hở nên đã hút ẩm, cả hạt cũng dính nước. Nếu vẫn cân đủ 12 g muối ẩm đó thì dung dịch thế nào, sửa ra sao?', 'A recipe needs 12 g of dry salt. The salt box was left open and the grains are damp. If you still weigh 12 g of this damp salt, what happens and how do you repair it?'), [
            [q('Đặc hơn dự định, thêm một ít nước', 'Stronger than planned, add a little water'), q('Trong 12 g ấy có cả nước. Phần muối thật nhiều hơn hay ít hơn 12 g?', 'Some of those 12 g are water. Is the real salt more or less than 12 g?')],
            [q('Loãng hơn dự định, thêm một ít muối', 'Weaker than planned, add a little salt'), q('Cân tính cả nước bám nên muối thật bị thiếu.', 'The balance counts the clinging water, so salt is missing.'), true],
            [q('Vẫn đúng, vì cân đã hiện đủ 12 g', 'Still right, as the balance shows 12 g'), q('Cân không phân biệt được muối với nước. Trên đĩa cân đang có những gì?', 'A balance cannot tell salt from water. What is lying on the dish?')]
          ], q('Vì vậy người ta dùng muối khan, đậy kín lọ sau khi lấy. Cân sai số cũng gây lỗi như thế, nên phải kiểm tra cân trước.', 'That is why dry salt is used and the jar is closed at once. A faulty balance causes the same kind of error, so check it first.'))
        ]
      },
      apply: {
        intro: q('Giờ con quyết định như người phụ phòng thí nghiệm, người trồng rau và người chăm em ốm.', 'Now decide like a lab helper, a vegetable grower and someone caring for a sick child.'),
        questions: [
          mc('c8mk-a1', 'connect', q('Nối với bài Mol. Cô cần 2 lọ dung dịch NaCl 0,4 M, mỗi lọ 250 mL. Trong tủ còn 10 g NaCl (M = 58,5 g/mol). Có đủ không?', 'Linked to the mole. A teacher needs 2 bottles of 0.4 M NaCl, 250 mL each. There are 10 g of NaCl left (M = 58.5 g/mol). Is that enough?'), [
            [q('Đủ, vì chỉ cần 5,85 g', 'Yes, only 5.85 g is needed'), q('Con đọc lại xem cô cần tất cả bao nhiêu mL.', 'Read again: how many mL does the teacher need in all?')],
            [q('Đủ, vì chỉ cần 0,2 g', 'Yes, only 0.2 g is needed'), q('0,2 là số mol hay số gam? Cái cân đo theo đơn vị nào?', 'Is 0.2 in moles or grams? Which unit does a balance use?')],
            [q('Thiếu, vì cần 11,7 g', 'No, 11.7 g is needed'), q('0,4 · 0,5 = 0,2 mol, rồi nhân với 58,5.', '0.4 · 0.5 = 0.2 mol, then times 58.5.'), true]
          ], q('Hai lọ là 0,5 L, cần 0,2 mol, tức 11,7 g. Với 10 g thì chỉ đủ một lọ, nên phải báo cô trước khi pha.', 'Two bottles are 0.5 L and need 0.2 mol, or 11.7 g. With 10 g only one bottle can be made, so tell the teacher before starting.'),
            { svg: stockPic, alt: q('Hai lọ giống nhau, mỗi lọ 250 mL, 0,4 M. Bên phải là cân có đống NaCl 10 g.', 'Two equal flasks, 250 mL each, 0.4 M. On the right, a balance holds a 10 g pile of NaCl.') }),
          mc('c8mk-a2', 'real-world', q('Bố trồng xà lách thuỷ canh. Giả sử nhãn phân ghi 1 nắp cho 5 L nước. Can 10 L đã đầy thì bố nhớ ra mình lỡ cho 4 nắp. Can không chứa thêm được. Con khuyên bố làm gì?', 'Dad grows lettuce in water. Suppose the label says 1 cap for 5 L of water. The 10 L can is already full when Dad realises he put in 4 caps. The can holds no more. What do you suggest?'), [
            [q('Rót ra một nửa rồi tưới luôn phần còn lại', 'Pour out half, then use what is left'), q('Rót bớt thì phân và nước cùng ra theo. Phần còn lại có loãng đi chút nào không?', 'Fertilizer and water both leave. Is what stays any weaker?')],
            [q('Rót ra một nửa rồi thêm nước tới vạch 10 L', 'Pour out half, then add water to the 10 L mark'), q('Trong can còn lượng phân của 2 nắp, trong 10 L.', 'The can now holds 2 caps of fertilizer in 10 L.'), true],
            [q('Rót ra 2 L rồi thêm nước tới vạch 10 L', 'Pour out 2 L, then add water to the 10 L mark'), q('Hướng này đúng, nhưng con tính xem trong can còn mấy nắp phân.', 'The idea is right, but how many caps of fertilizer are still in the can?')]
          ], q('10 L cần 2 nắp, mà bố cho gấp đôi. Quá nhiều phân làm rễ khó hút nước, cây héo. Nửa rót ra đậy kín, dán nhãn, sau này thêm nước dùng tiếp.', '10 L needs 2 caps, and Dad used double. Too much fertilizer makes it hard for roots to take in water, so plants wilt. Close and label the other half, and dilute it later.'),
            { svg: canPic, alt: q('Can đầy tới vạch 10 L, bên cạnh là 4 nắp phân đã dùng.', 'A can full to the 10 L mark; beside it, the 4 caps of fertilizer used.') }),
          { id: 'c8mk-a3', type: 'open', kind: 'real-world', prompt: q('Em nhỏ bị tiêu chảy. Gói oresol ghi pha với 200 mL nước. Chú không có đồ đong nên đổ đại nửa cốc, bảo: “Đặc cho mau khỏi.” Con nói gì với chú, và nên làm thế nào?', 'A small child has diarrhoea. The rehydration packet says 200 mL of water. Uncle has no measure, pours in about half a cup and says: “Stronger works faster.” What do you tell him, and what should be done?'),
            points: [q('Ít nước hơn thì muối đặc hơn, có thể gây hại cho em bé.', 'Less water makes the salts stronger, which can harm the child.'), q('Bỏ cốc đó, pha gói mới đúng 200 mL, đo bằng dụng cụ có vạch.', 'Throw it away; mix a new packet in exactly 200 mL, using a marked measure.'), q('Không chia gói. Em mệt nhiều thì đi khám ngay.', 'Never split a packet. If the child is very unwell, see a doctor at once.')],
            model: q('Chú ơi, pha đặc thì em bị thừa muối, nguy hiểm lắm. Mình bỏ cốc này, lấy bình có vạch đong đúng 200 mL nước đun sôi để nguội, pha cả gói mới. Em lừ đừ hay nôn nhiều thì đưa đi khám ngay.', 'Uncle, a strong mix gives too much salt and is dangerous. Let us throw it away, measure exactly 200 mL of cooled boiled water in a marked jug and use a whole new packet. If the child is drowsy or vomits a lot, go to a doctor now.'),
            explain: q('Pha đặc quá có thể làm natri trong máu tăng, gây co giật. Pha loãng quá thì kém tác dụng. Vì vậy gói ghi sao phải làm đúng vậy, và chỉ dùng trong 24 giờ.', 'Too strong can raise sodium in the blood and cause seizures. Too weak does not work well. So follow the packet exactly, and use it within 24 hours.') }
        ],
        mission: q('Con lấy cốc có vạch chia, đong nước tới một vạch. Đoán xem sau khi khuấy tan 4 thìa đường thì mặt nước lên tới đâu, rồi làm thử. Nhớ để mắt ngang vạch khi đọc.', 'Take a marked measuring cup and fill it with water to a line. Guess where the surface will be after stirring in 4 spoons of sugar, then try it. Keep your eye level with the line.')
      },
      review: {
        cards: [
          { id: 'c8mk-r1', front: q('Pha theo C% thì tính lượng nước thế nào?', 'For a C% order, how do you find the water?'), back: q('Lấy khối lượng cả dung dịch trừ khối lượng chất tan.', 'Mass of the whole solution minus mass of the solute.') },
          { id: 'c8mk-r2', front: q('Pha theo C_M: vì sao thêm nước tới vạch mà không đong sẵn nước?', 'C_M order: why fill to the mark, not measure the water first?'), back: q('Vì chất tan cũng chiếm chỗ. V trong C_M là thể tích cả dung dịch.', 'Because the solute takes up room too. V in C_M is the volume of the whole solution.') },
          { id: 'c8mk-r3', front: q('Đọc vạch chia trên ống đong thế nào cho đúng?', 'How do you read a measuring cylinder correctly?'), back: q('Để mắt ngang vạch, đọc ở đáy phần cong của mặt nước.', 'Eye level with the mark, read at the bottom of the curved surface.') },
          { id: 'c8mk-r4', front: q('Khi pha loãng, cái gì giữ nguyên?', 'What stays the same when you dilute?'), back: q('Lượng chất tan. Vì vậy C₁ · V₁ = C₂ · V₂.', 'The amount of solute. So C₁ · V₁ = C₂ · V₂.') },
          { id: 'c8mk-r5', front: q('Pha đặc quá hoặc loãng quá thì sửa thế nào?', 'How do you repair a mix that is too strong or too weak?'), back: q('Đặc quá thì thêm nước. Loãng quá thì thêm chất tan, nhớ tính cả khối lượng tăng thêm. Riêng thuốc như oresol thì bỏ, pha gói mới.', 'Too strong: add water. Too weak: add solute, counting the extra mass. A medicine such as rehydration salts is thrown away and mixed again.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

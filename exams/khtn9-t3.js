/* Thi thử tháng 3 · Khoa học tự nhiên 9 (Kết nối tri thức): Chương X (Bài 33–35) khai thác tài nguyên từ vỏ Trái Đất;
 * Chương XI (Bài 38–41) nucleic acid, gene, tái bản, phiên mã, dịch mã, đột biến gene.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 9 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q02, q05, q09, q11, q14, q15, q16, q18, q20, tl1, tl2.
 * tests/exams-khtn9-t3.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', AMBER = '#b45309', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn) { return { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } }; }
  /** Đáp án đúng viết đầu tiên trong options; at là vị trí hiện ra của đáp án đó (0 = A … 3 = D). review: bài mở bằng link "Xem lại bài". */
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, cls, rx) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Bảng: x, y là các mép cột, hàng; ô là chuỗi, [vi, en] hoặc [vi, en, vi2, en2] (hai dòng). */
  function table(x, y, cells) {
    var s = '';
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var cx = (x[c] + x[c + 1]) / 2, cy = (y[r] + y[r + 1]) / 2;
        s += rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r === 0 || c === 0 ? FILL : '#fff', SOFT);
        if (typeof v === 'string') v = [v, v];
        var two = v.length > 2;
        s += '<g class="cell" data-row="' + r + '" data-col="' + c + '">' + label(cx, two ? cy - 13 : cy, v[0], v[1]) + (two ? label(cx, cy + 13, v[2], v[3], { weight: 500, color: SOFT }) : '') + '</g>';
      });
    });
    return s;
  }

  /* ---------- q01: năm nguyên tố nhiều nhất trong vỏ Trái Đất, 1% = 3,6 đơn vị ---------- */
  var CRUST = [['O', 46.1], ['Si', 28.2], ['Al', 8.2], ['Fe', 5.6], ['Ca', 4.2]];
  var figCrust = (function () {
    var Y = 226, s = label(16, 20, 'Phần trăm khối lượng', 'Per cent by mass', { anchor: 'start' });
    CRUST.forEach(function (b, i) {
      var x = 30 + i * 72, h = b[1] * 3.6;
      s += rect(x, Y - h, 48, h, '#bfdbfe', SOFT, 'crust') + label(x + 24, Y - h - 14, String(b[1]).replace('.', ','), String(b[1])) + label(x + 24, Y + 20, b[0]);
    });
    return fig(262, s + line(16, Y, 384, Y, INK, 3), 'Biểu đồ cột phần trăm khối lượng các nguyên tố trong vỏ Trái Đất: O 46,1%; Si 28,2%; Al 8,2%; Fe 5,6%; Ca 4,2%.', 'A bar chart of elements in the Earth’s crust by mass: O 46.1%; Si 28.2%; Al 8.2%; Fe 5.6%; Ca 4.2%.');
  })();

  /* ---------- q02: nguyên liệu của bốn sản phẩm ---------- */
  var figRaw = fig(256, table([6, 62, 166, 394], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Làm ra', 'Product'], ['Nguyên liệu chính', 'Main materials']],
    ['1', ['Gạch', 'Brick'], ['Đất sét', 'Clay']], ['2', ['Thuỷ tinh', 'Glass'], ['Cát, soda, đá vôi', 'Sand, soda, limestone']], ['3', ['Clinker', 'Clinker'], ['Đá vôi, đất sét', 'Limestone, clay']], ['4', ['Vôi sống', 'Quicklime'], ['Cát trắng', 'White sand']]
  ]), 'Bảng của Thu. Dòng 1: gạch, làm từ đất sét. Dòng 2: thuỷ tinh, từ cát, soda, đá vôi. Dòng 3: clinker, từ đá vôi, đất sét. Dòng 4: vôi sống, từ cát trắng.', 'Thu’s table. Row 1: brick, from clay. Row 2: glass, from sand, soda and limestone. Row 3: clinker, from limestone and clay. Row 4: quicklime, from white sand.');

  /* ---------- q05: phần CO₂ trong không khí, 0,001% = 4 đơn vị ---------- */
  var figAir = (function () {
    var Y = 220, s = label(16, 20, 'CO₂ trong không khí (%)', 'CO₂ in the air (%)', { anchor: 'start' });
    [['1750', 28, 80], ['2023', 42, 230]].forEach(function (b) { s += rect(b[2], Y - b[1] * 4, 90, b[1] * 4, '#fecaca', SOFT, 'air') + label(b[2] + 45, Y - b[1] * 2, '0,0' + b[1], '0.0' + b[1]) + label(b[2] + 45, Y + 20, b[0]); });
    return fig(256, s + line(40, Y, 360, Y, INK, 3), 'Biểu đồ cột phần trăm thể tích CO₂ trong không khí. Năm 1750: 0,028%. Năm 2023: 0,042%.', 'A bar chart of the percentage of CO₂ in the air by volume. 1750: 0.028%. 2023: 0.042%.');
  })();

  /* ---------- q09: bốn đoạn DNA, mỗi đoạn 6 cặp ---------- */
  var SEQ = ['ATGCAA', 'TTATGA', 'GGCATC', 'GCTTAC'], PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var figSeq = (function () {
    var s = line(200, 10, 200, 250, GRID, 2) + line(10, 130, 390, 130, GRID, 2);
    SEQ.forEach(function (q0, i) {
      var x0 = 14 + (i % 2) * 200, y0 = 14 + Math.floor(i / 2) * 122, g = '';
      q0.split('').forEach(function (c, k) {
        var x = x0 + 14 + k * 29;
        g += line(x, y0 + 56, x, y0 + 68, SOFT, 3) + rect(x - 13, y0 + 30, 26, 26, '#dbeafe', SOFT, 'top') + label(x, y0 + 43, c) + rect(x - 13, y0 + 68, 26, 26, '#ffedd5', SOFT, 'bot') + label(x, y0 + 81, PAIR[c]);
      });
      s += '<g class="seq" data-n="' + (i + 1) + '">' + g + '</g>' + label(x0, y0 + 12, 'Đoạn ' + (i + 1), 'Piece ' + (i + 1), { anchor: 'start', color: BLUE });
    });
    return fig(260, s, 'Bốn đoạn DNA, mỗi đoạn 6 cặp. Mạch trên của đoạn 1: ATGCAA. Đoạn 2: TTATGA. Đoạn 3: GGCATC. Đoạn 4: GCTTAC. Mạch dưới ghép bổ sung.', 'Four DNA pieces of 6 pairs each. Top strand of piece 1: ATGCAA. Piece 2: TTATGA. Piece 3: GGCATC. Piece 4: GCTTAC. The lower strands are complementary.');
  })();

  /* ---------- q11: trình tự DNA của mẫu và của bốn loài cá ---------- */
  var figFish = fig(256, table([30, 194, 370], [16, 60, 104, 148, 192, 236], [
    [['Mẫu đọc được', 'Sample read'], 'TAGCCATG'], [['Loài 1', 'Species 1'], 'ATCGGTAC'], [['Loài 2', 'Species 2'], 'TAGCCATG'], [['Loài 3', 'Species 3'], 'ATCGCTAC'], [['Loài 4', 'Species 4'], 'CATGGCTA']
  ]), 'Bảng trình tự DNA. Mẫu đọc được: TAGCCATG. Loài 1: ATCGGTAC. Loài 2: TAGCCATG. Loài 3: ATCGCTAC. Loài 4: CATGGCTA.', 'A table of DNA sequences. Sample read: TAGCCATG. Species 1: ATCGGTAC. Species 2: TAGCCATG. Species 3: ATCGCTAC. Species 4: CATGGCTA.');

  /* ---------- q14: hai DNA con sau một lần tái bản; c = mạch cũ, m = mạch mới ---------- */
  var COPY = [['cc', 'mm'], ['mm', 'mm'], ['cm', 'cm'], ['cc', 'cc']];
  var figCopy = (function () {
    var s = line(20, 20, 60, 20, BLUE, 7) + label(70, 20, 'Mạch cũ', 'Old strand', { anchor: 'start' }) + line(210, 20, 250, 20, AMBER, 7, null, '8 5') + label(260, 20, 'Mạch mới', 'New strand', { anchor: 'start' });
    COPY.forEach(function (p, i) {
      var y = 60 + i * 50, g = '';
      p.forEach(function (d, k) { d.split('').forEach(function (c, j) { var x = 110 + k * 145; g += line(x, y - 8 + j * 16, x + 120, y - 8 + j * 16, c === 'c' ? BLUE : AMBER, 7, c === 'c' ? 'old' : 'new', c === 'c' ? null : '8 5'); }); });
      s += '<g class="copy" data-n="' + (i + 1) + '">' + g + '</g>' + label(20, y, 'Hình ' + (i + 1), 'Pic. ' + (i + 1), { anchor: 'start' });
    });
    return fig(240, s, 'Bốn hình, mỗi hình có hai DNA con. Hình 1: một DNA có hai mạch cũ, một DNA có hai mạch mới. Hình 2: cả bốn mạch đều mới. Hình 3: mỗi DNA có một mạch cũ và một mạch mới. Hình 4: cả bốn mạch đều cũ.',
      'Four pictures, each with two daughter DNA molecules. Picture 1: one has two old strands, the other two new ones. Picture 2: all four strands are new. Picture 3: each has one old and one new strand. Picture 4: all four strands are old.');
  })();

  /* ---------- q15: số nucleotide trên mạch khuôn ---------- */
  var figCount = fig(108, table([20, 160, 215, 270, 325, 380], [16, 54, 92], [
    [['Loại', 'Type'], 'A', 'T', 'G', 'C'], [['Số lượng', 'Number'], '100', '200', '120', '180']
  ]), 'Bảng số nucleotide trên mạch khuôn của một gene. A: 100, T: 200, G: 120, C: 180.', 'A table of nucleotides on the template strand of a gene. A: 100, T: 200, G: 120, C: 180.');

  /* ---------- q16, tl1: bảng codon rút gọn ---------- */
  var figCodon = fig(212, table([75, 180, 325], [16, 60, 104, 148, 192], [['Codon', 'Amino acid'], ['UUC', 'Phe'], ['GAG', 'Glu'], ['GCA', 'Ala']]), 'Bảng codon. UUC: Phe. GAG: Glu. GCA: Ala.', 'A codon table. UUC: Phe. GAG: Glu. GCA: Ala.');

  /* ---------- q18: ví dịch mã với nhà bếp ---------- */
  var figKitchen = fig(256, table([8, 74, 236, 392], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Trong tế bào', 'In the cell'], ['Trong bếp', 'In the kitchen']],
    ['1', 'mRNA', ['Bản chép món', 'Copied recipe']], ['2', 'tRNA', ['Chỗ nấu món', 'Place to cook']], ['3', 'Amino acid', ['Nguyên liệu', 'Ingredients']], ['4', ['Codon kết thúc', 'Stop codon'], ['Câu “xong rồi”', '“All done” line']]
  ]), 'Bảng ví dịch mã với nhà bếp. Dòng 1: mRNA là bản chép món. Dòng 2: tRNA là chỗ nấu món. Dòng 3: amino acid là nguyên liệu. Dòng 4: codon kết thúc là câu “xong rồi”.', 'A table comparing translation with a kitchen. Row 1: mRNA is the copied recipe. Row 2: tRNA is the place to cook. Row 3: amino acids are the ingredients. Row 4: the stop codon is the “all done” line.');

  /* ---------- q20: số cặp nucleotide của gene trước và sau đột biến ---------- */
  var figPairs = fig(168, table([20, 180, 280, 380], [16, 60, 104, 148], [
    ['Gene', 'A–T', 'G–C'], [['Ban đầu', 'Original'], '500', '400'], [['Đột biến', 'Mutant'], '499', '401']
  ]), 'Bảng số cặp nucleotide. Gene ban đầu: 500 cặp A–T, 400 cặp G–C. Gene đột biến: 499 cặp A–T, 401 cặp G–C.', 'A table of nucleotide pairs. Original gene: 500 A–T pairs, 400 G–C pairs. Mutant gene: 499 A–T pairs, 401 G–C pairs.');

  var figCodon2 = fig(256, table([75, 180, 325], [16, 60, 104, 148, 192, 236], [['Codon', 'Amino acid'], ['CCU', 'Pro'], ['GUG', 'Val'], ['GAG', 'Glu'], ['UAG', ['Kết thúc', 'Stop']]]), 'Bảng codon. CCU: Pro. GUG: Val. GAG: Glu. UAG: kết thúc.', 'A codon table. CCU: Pro. GUG: Val. GAG: Glu. UAG: stop.');

  /* ---------- tl2: than dùng trong bốn tháng, 1 tấn = 26 đơn vị ---------- */
  var figKiln = (function () {
    var Y = 206, s = label(16, 20, 'Than đã đốt (tấn)', 'Coal burned (tonnes)', { anchor: 'start' });
    [3, 4, 6, 5].forEach(function (v, i) { var x = 36 + i * 88; s += rect(x, Y - v * 26, 60, v * 26, '#94a3b8', SOFT, 'coal') + label(x + 30, Y - v * 13, String(v)) + label(x + 30, Y + 20, 'Tháng ' + (i + 1), 'Mon. ' + (i + 1)); });
    return fig(242, s + line(20, Y, 380, Y, INK, 3), 'Biểu đồ cột số tấn than một lò gạch đốt trong bốn tháng. Tháng 1: 3. Tháng 2: 4. Tháng 3: 6. Tháng 4: 5.', 'A bar chart of tonnes of coal burned by a brick kiln in four months. Month 1: 3. Month 2: 4. Month 3: 6. Month 4: 5.');
  })();

  var ER = 'c9-earth-resources', DG = 'b9-dna-gene', TM = 'b9-translation-mutation';

  var groups = [
    { title: { vi: 'Phần 1 · Tài nguyên từ vỏ Trái Đất (Bài 33–35)', en: 'Part 1 · Resources from the Earth’s crust (Lessons 33–35)' }, items: [
      // q01 · đọc biểu đồ · 200 × 8,2% = 16,4
      q('q01', 'compute', ER, 1,
        'Biểu đồ ghi năm nguyên tố nhiều nhất trong vỏ Trái Đất. Tính trung bình, 200 kg đất đá có bao nhiêu kilôgam của kim loại nhiều nhất?',
        'The chart shows the five most common elements in the Earth’s crust. On average, how many kilograms of the most common metal are in 200 kg of rock and soil?',
        [
          o('16,4 kg', '16.4 kg', 'Kim loại nhiều nhất là nhôm, chiếm 8,2%.', 'The most common metal is aluminium, at 8.2%.'),
          o('11,2 kg', '11.2 kg', 'Số này tính theo sắt. Con dò lại xem có kim loại nào cột cao hơn.', 'This uses iron. See whether another metal has a taller bar.'),
          o('56,4 kg', '56.4 kg', 'Số này tính theo silicon. Con xem lại silicon có phải kim loại không.', 'This uses silicon. Check whether silicon is a metal.'),
          o('8,2 kg', '8.2 kg', 'Số này chỉ đúng cho 100 kg đất đá. Con đọc lại khối lượng trong đề.', 'This is right for 100 kg of rock. Check the mass in the question.')
        ],
        'Oxygen là phi kim, silicon không phải kim loại, nên kim loại nhiều nhất là nhôm: 200 · 8,2 : 100 = 16,4 kg.',
        'Oxygen is a non-metal and silicon is not a metal, so the most common metal is aluminium: 200 · 8.2 ÷ 100 = 16.4 kg.', figCrust),
      // q02 · nhận biết · vôi sống từ đá vôi
      q('q02', 'find-error', ER, 3,
        'Thu ghi nguyên liệu chính để làm bốn sản phẩm. Dòng nào trong bảng sai?',
        'Thu writes the main materials for four products. Which row of the table is wrong?',
        [
          o('Dòng 4', 'Row 4', 'Cát là SiO₂, không có calcium, nên không thể cho CaO.', 'Sand is SiO₂. It has no calcium, so it cannot give CaO.'),
          o('Dòng 1', 'Row 1', 'Thứ này ướt thì dẻo, nung thì cứng. Con xét các dòng khác.', 'This is soft when wet and hard when fired. Check the other rows.'),
          o('Dòng 2', 'Row 2', 'Ba thứ này nấu chảy cùng nhau rồi thổi thành chai. Con xét dòng khác.', 'These three are melted together and blown into bottles. Check another row.'),
          o('Dòng 3', 'Row 3', 'Nung hai thứ này với ít quặng sắt rồi mới nghiền thành xi măng. Con tìm dòng khác.', 'These two are fired with a little iron ore, then ground for cement. Look at another row.')
        ],
        'Vôi sống là CaO, làm từ đá vôi: CaCO₃ → CaO + CO₂.',
        'Quicklime is CaO and is made from limestone: CaCO₃ → CaO + CO₂.', figRaw),
      // q03 · vận dụng · 10,6 × 44 : 106 = 4,4
      q('q03', 'compute', ER, 0,
        'Khi nấu thuỷ tinh có phản ứng Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂. Lò dùng hết 10,6 tấn Na₂CO₃. Phản ứng này thải ra bao nhiêu tấn CO₂? (Na₂CO₃ = 106, CO₂ = 44)',
        'When glass is made, Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂. A furnace uses up 10.6 tonnes of Na₂CO₃. How many tonnes of CO₂ does this reaction give off? (Na₂CO₃ = 106, CO₂ = 44)',
        [
          o('4,4 tấn', '4.4 tonnes', 'Cứ 106 tấn Na₂CO₃ cho 44 tấn CO₂.', 'Every 106 tonnes of Na₂CO₃ give 44 tonnes of CO₂.'),
          o('10,6 tấn', '10.6 tonnes', 'Cách này coi cả khối soda bay thành khí. Con xem natri nằm lại ở chất nào.', 'This assumes all the soda leaves as gas. See where the sodium ends up.'),
          o('6,2 tấn', '6.2 tonnes', 'Đây là phần của soda nằm lại trong thuỷ tinh. Con tính phần bay đi.', 'This is the part of the soda that stays in the glass. Work out the part that leaves.'),
          o('5,3 tấn', '5.3 tonnes', 'Cách này lấy một nửa khối lượng. Con dùng hai số cho trong ngoặc để lập tỉ lệ.', 'This takes half of the mass. Use the two numbers in brackets to set up the ratio.')
        ],
        '10,6 · 44 : 106 = 4,4 tấn. Nấu lại chai vỡ thì bớt dùng soda và đá vôi, nên bớt được một phần CO₂.',
        '10.6 · 44 ÷ 106 = 4.4 tonnes. Melting old bottles uses less soda and limestone, so it saves some CO₂.'),
      // q04 · đời sống · nung đất sét
      q('q04', 'explain', ER, 2,
        'Khôi nặn hai con trâu bằng đất sét. Một con chỉ phơi khô, một con đem vào lò gốm nung. Thả vào chậu nước, con phơi khô nhão ra, con đã nung vẫn cứng. Vì sao?',
        'Khoi makes two clay buffaloes. One is only dried in the sun and the other is fired in a kiln. In a bowl of water, the dried one goes soft but the fired one stays hard. Why?',
        [
          o('Nung nóng làm đất sét biến đổi, cứng hẳn', 'Firing changes the clay and hardens it for good', 'Sau khi nung, đất sét đã thành gốm, không dẻo trở lại được.', 'After firing, the clay has become pottery and cannot turn soft again.'),
          o('Nung nóng chỉ làm khô nước, như khi phơi', 'Firing only dries it, just like the sun', 'Nếu giống nhau thì hai con trâu thả vào nước phải ra sao? Con so kết quả.', 'If they were the same, what should happen to both in water? Compare the results.'),
          o('Nung nóng biến đất sét thành vôi sống', 'Firing turns the clay into quicklime', 'Vôi sống gặp nước thì rã và nóng lên. Con trâu nung có như vậy không?', 'Quicklime crumbles and gets hot in water. Does the fired buffalo do that?'),
          o('Nung nóng làm đất sét phủ một lớp dầu', 'Firing coats the clay with a layer of oil', 'Trong lò không có dầu nào ngấm vào đất. Con nghĩ về bản thân đất sét.', 'No oil soaks into the clay in the kiln. Think about the clay itself.')
        ],
        'Đất sét ướt thì dẻo nên nặn được. Nung ở nhiệt độ cao thì nó thành gốm, như gạch, ngói, bát đĩa.',
        'Wet clay is soft, so it can be shaped. Fired at a high temperature it becomes pottery, like bricks, tiles and bowls.'),
      // q05 · đọc biểu đồ · 10 000 × 0,014% = 1,4 L
      q('q05', 'compute', ER, 1,
        'Biểu đồ ghi phần trăm thể tích CO₂ trong không khí. So với năm 1750, cứ 10 000 L không khí năm 2023 có thêm bao nhiêu lít CO₂?',
        'The chart shows the percentage of CO₂ in the air by volume. Compared with 1750, how many more litres of CO₂ were in every 10 000 L of air in 2023?',
        [
          o('1,4 L', '1.4 L', 'Lấy 0,042% trừ 0,028% rồi tính trên 10 000 L.', 'Take 0.028% from 0.042%, then work it out for 10 000 L.'),
          o('4,2 L', '4.2 L', 'Đây là toàn bộ CO₂ của năm 2023. Đề hỏi phần tăng thêm.', 'This is all the CO₂ in 2023. The question asks for the increase.'),
          o('2,8 L', '2.8 L', 'Đây là lượng CO₂ của năm 1750. Con so nó với năm 2023.', 'This is the CO₂ in 1750. Compare it with 2023.'),
          o('140 L', '140 L', 'Cách này nhân thẳng 0,014 với 10 000. Con nhớ dấu % nghĩa là chia cho 100.', 'This multiplies 0.014 by 10 000 directly. Remember that % means divided by 100.')
        ],
        '10 000 · (0,042 − 0,028) : 100 = 1,4 L. Nghe thì ít, nhưng phần CO₂ đã tăng thêm một nửa.',
        '10 000 · (0.042 − 0.028) ÷ 100 = 1.4 L. It sounds small, but the share of CO₂ has grown by half.', figAir),
      // q06 · nhận biết · đơn chất carbon
      q('q06', 'connect', ER, 0,
        'Cặp nào gồm hai chất đều là carbon ở dạng đơn chất?',
        'Which pair has two substances that are both carbon as an element?',
        [
          o('Kim cương và than chì', 'Diamond and graphite', 'Hai chất này chỉ gồm nguyên tử carbon.', 'Both contain only carbon atoms.'),
          o('Kim cương và đá vôi', 'Diamond and limestone', 'Con viết công thức của đá vôi rồi đếm số nguyên tố.', 'Write the formula of limestone and count the elements.'),
          o('Than chì và đường kính', 'Graphite and table sugar', 'Đường được ghép từ mấy nguyên tố? Con nhớ lại công thức saccharose.', 'How many elements make up sugar? Recall the formula of sucrose.'),
          o('Khí CO₂ và khí CH₄', 'CO₂ gas and CH₄ gas', 'Mỗi công thức này có hai kí hiệu nguyên tố. Đơn chất thì có mấy?', 'Each formula has two element symbols. How many does an element have?')
        ],
        'Đơn chất chỉ gồm một nguyên tố. Đá vôi, đường, CO₂, CH₄ đều có carbon nhưng là hợp chất.',
        'An element has only one kind of atom. Limestone, sugar, CO₂ and CH₄ all contain carbon, but they are compounds.'),
      // q07 · vận dụng · 2,5 × 28 = 70
      q('q07', 'compute', ER, 3,
        'Tính trong 100 năm, 1 tấn CH₄ giữ nhiệt bằng khoảng 28 tấn CO₂. Nhờ đổi cách tưới, một cánh đồng lúa bớt thải 2,5 tấn CH₄ mỗi vụ (giả sử). Như vậy bằng bớt thải bao nhiêu tấn CO₂?',
        'Over 100 years, 1 tonne of CH₄ traps as much heat as about 28 tonnes of CO₂. With a new way of watering, a rice field gives off 2.5 tonnes less CH₄ each season (made-up). How many tonnes of CO₂ is that equal to?',
        [
          o('70 tấn', '70 tonnes', 'Mỗi tấn CH₄ tính bằng 28 tấn CO₂.', 'Each tonne of CH₄ counts as 28 tonnes of CO₂.'),
          o('2,5 tấn', '2.5 tonnes', 'Cách này coi hai khí giữ nhiệt như nhau. Con đọc lại câu đầu của đề.', 'This treats the two gases as equal. Read the first sentence again.'),
          o('30,5 tấn', '30.5 tonnes', 'Cách này cộng hai số lại. Con nghĩ: 2 tấn CH₄ thì bằng mấy lần 28 tấn?', 'This adds the two numbers. Think: 2 tonnes of CH₄ is how many times 28 tonnes?'),
          o('11,2 tấn', '11.2 tonnes', 'Cách này lấy 28 chia cho 2,5. Nhiều CH₄ hơn thì số tấn CO₂ phải lớn lên hay nhỏ đi?', 'This divides 28 by 2.5. Should more CH₄ mean more or less CO₂?')
        ],
        '2,5 · 28 = 70 tấn CO₂. Ruộng lúa ngập nước và trâu bò đều thải CH₄, nên trồng trọt cũng góp phần giảm khí nhà kính được.',
        '2.5 · 28 = 70 tonnes of CO₂. Flooded rice fields and cattle give off CH₄, so farming can help cut greenhouse gases too.'),
      // q08 · thông hiểu · biển acid hơn
      q('q08', 'what-if', ER, 2,
        'Khi không khí có thêm CO₂, một phần khí này tan vào biển. Nước biển thay đổi thế nào?',
        'When the air has more CO₂, some of it dissolves in the sea. How does sea water change?',
        [
          o('Độ pH giảm, nước biển acid hơn', 'Its pH falls and it becomes more acidic', 'CO₂ tan vào nước tạo ra acid, nên pH đi xuống.', 'CO₂ makes an acid when it dissolves in water, so the pH goes down.'),
          o('Độ pH tăng, nước biển base hơn', 'Its pH rises and it becomes more basic', 'CO₂ là oxide acid hay oxide base? Con nhớ lại rồi xét chiều của pH.', 'Is CO₂ an acidic or a basic oxide? Recall that, then think which way pH moves.'),
          o('Độ mặn tăng, vì CO₂ là một loại muối', 'It gets saltier, because CO₂ is a salt', 'Muối gồm ion kim loại và gốc acid. Con xem CO₂ có kim loại không.', 'A salt has a metal ion and an acid part. Does CO₂ have a metal?'),
          o('Không đổi, vì biển quá rộng', 'Nothing changes, as the sea is too big', 'Biển rộng thật, nhưng lượng CO₂ tan vào cũng rất lớn và tan mãi nhiều năm.', 'The sea is big, but so is the amount of CO₂ dissolving in it year after year.')
        ],
        'CO₂ là oxide acid nên làm pH của nước biển giảm dần. Đó là một lí do nữa để bớt đốt than, dầu, khí.',
        'CO₂ is an acidic oxide, so the pH of sea water slowly falls. That is one more reason to burn less coal, oil and gas.')
    ] },
    { title: { vi: 'Phần 2 · DNA, gene, tái bản và phiên mã (Bài 38–39)', en: 'Part 2 · DNA, genes, replication and transcription (Lessons 38–39)' }, items: [
      // q09 · đếm trong hình · 4 G–C + 2 A–T = 16
      q('q09', 'connect', DG, 2,
        'Hình vẽ bốn đoạn DNA dài bằng nhau. Đoạn nào có nhiều liên kết hydrogen giữa hai mạch nhất?',
        'The picture shows four DNA pieces of the same length. Which piece has the most hydrogen bonds between its strands?',
        [
          o('Đoạn 3', 'Piece 3', 'Đoạn này có 4 cặp G–C và 2 cặp A–T, tổng là 16 liên kết.', 'It has 4 G–C pairs and 2 A–T pairs, 16 bonds in all.'),
          o('Đoạn 1', 'Piece 1', 'Con đếm số cặp G–C ở đây rồi so với các đoạn khác. Cặp nào nối bằng nhiều liên kết hơn?', 'Count the G–C pairs here and compare. Which kind of pair has more bonds?'),
          o('Đoạn 2', 'Piece 2', 'Ở đây phần lớn là cặp A–T. Mỗi cặp A–T có mấy liên kết hydrogen?', 'Most pairs here are A–T. How many hydrogen bonds does an A–T pair have?'),
          o('Đoạn 4', 'Piece 4', 'Đoạn này có nửa số cặp là G–C. Con tìm xem đoạn nào còn nhiều hơn.', 'Half of its pairs are G–C. See whether another piece has more.')
        ],
        'A–T có 2 liên kết, G–C có 3. Các đoạn dài bằng nhau thì đoạn nào nhiều cặp G–C hơn sẽ có nhiều liên kết hơn.',
        'A–T has 2 bonds and G–C has 3. For pieces of equal length, the one with more G–C pairs has more bonds.', figSeq),
      // q10 · vận dụng · 3g + 2(10 − g) = 26 → g = 6
      q('q10', 'compute', DG, 1,
        'Một đoạn DNA có 10 cặp nucleotide, giữa hai mạch có tất cả 26 liên kết hydrogen. Đoạn này có bao nhiêu cặp G–C?',
        'A piece of DNA has 10 nucleotide pairs and 26 hydrogen bonds between its strands. How many G–C pairs does it have?',
        [
          o('6 cặp', '6 pairs', 'Nếu cả 10 cặp là A–T thì có 20 liên kết. Dư 6, mỗi cặp G–C thêm 1.', 'If all 10 were A–T there would be 20 bonds. The extra 6 come from 6 G–C pairs.'),
          o('4 cặp', '4 pairs', 'Số này là của loại cặp kia. Con thử lại: 4 cặp G–C cho tổng bao nhiêu liên kết?', 'This is the number of the other kind. Test it: how many bonds would 4 G–C pairs give in all?'),
          o('5 cặp', '5 pairs', 'Cách này chia đều hai loại. Tổng khi đó là 5 · 3 + 5 · 2, con so với đề.', 'This splits the two kinds equally. The total would be 5 · 3 + 5 · 2; compare it with the question.'),
          o('8 cặp', '8 pairs', 'Con thử lại: 8 cặp G–C và 2 cặp A–T cho 28 liên kết, nhiều hơn đề.', 'Test it: 8 G–C and 2 A–T pairs give 28 bonds, more than in the question.')
        ],
        'Gọi số cặp G–C là x: 3x + 2 · (10 − x) = 26, suy ra x = 6. Thử lại: 6 · 3 + 4 · 2 = 26.',
        'Let x be the number of G–C pairs: 3x + 2 · (10 − x) = 26, so x = 6. Check: 6 · 3 + 4 · 2 = 26.'),
      // q11 · đời sống · dò trình tự bổ sung
      q('q11', 'real-world', DG, 0,
        'Phòng kiểm nghiệm muốn biết một hộp cá làm từ loài nào. Bảng ghi **một mạch** DNA của bốn loài. Với mẫu trong hộp, máy lại đọc **mạch bổ sung**, viết cùng thứ tự từ trái sang phải (giả sử). Cá trong hộp là loài nào?',
        'A lab wants to know which species is in a can of fish. The table gives **one strand** of DNA for four species. For the sample, the machine read the **complementary strand**, written in the same left-to-right order (made-up). Which species is it?',
        [
          o('Loài 1', 'Species 1', 'Từng chữ của loài này đều ghép đúng với chữ của mẫu: T–A, A–T, G–C, C–G.', 'Every letter pairs correctly with the sample: T–A, A–T, G–C, C–G.'),
          o('Loài 2', 'Species 2', 'Trình tự này giống hệt mẫu. Hai mạch bổ sung có giống hệt nhau không?', 'This is identical to the sample. Are two complementary strands identical?'),
          o('Loài 3', 'Species 3', 'Gần khớp rồi. Con dò kĩ từng cặp, nhất là chữ thứ năm.', 'It nearly fits. Check each pair carefully, especially the fifth letter.'),
          o('Loài 4', 'Species 4', 'Con ghép chữ đầu tiên của mẫu với chữ đầu tiên ở đây. T có đi với C không?', 'Pair the first letter of the sample with the first letter here. Does T go with C?')
        ],
        'Mẫu là TAGCCATG thì mạch kia phải là ATCGGTAC. So trình tự DNA giúp phát hiện thực phẩm ghi sai tên.',
        'If the sample is TAGCCATG, the other strand must be ATCGGTAC. Comparing DNA helps find wrongly labelled food.', figFish),
      // q12 · nhận biết
      q('q12', 'explain', DG, 3,
        'Câu nào nói đúng về gene?',
        'Which sentence about genes is right?',
        [
          o('Gene là một đoạn DNA có chức năng xác định', 'A gene is a stretch of DNA with a set function', 'Mỗi gene chỉ dẫn làm ra một RNA hoặc một chuỗi polypeptide.', 'Each gene tells the cell how to make one RNA or one polypeptide chain.'),
          o('Gene là hạt nhỏ gắn bên ngoài phân tử DNA', 'A gene is a tiny bead stuck on the outside of DNA', 'Không có hạt nào gắn thêm cả. Con nhớ lại hình hai gene tô màu trên một DNA.', 'Nothing extra is stuck on. Recall the picture of two coloured genes on one DNA.'),
          o('Mỗi phân tử DNA chỉ chứa đúng một gene', 'Each DNA molecule holds exactly one gene', 'DNA của một nhiễm sắc thể dài nhiều xăng-ti-mét. Con nghĩ xem trên đó có bao nhiêu gene.', 'The DNA of one chromosome is centimetres long. Think how many genes fit on it.'),
          o('Tế bào da chỉ giữ lại những gene của da', 'A skin cell keeps only the genes for skin', 'Các tế bào trong cơ thể có bộ gene gần như giống hệt. Chúng khác nhau ở điều gì?', 'Cells in the body have nearly the same genes. So what differs?')
        ],
        'Một phân tử DNA mang rất nhiều gene. Tế bào nào cũng có gần đủ bộ gene, nhưng mỗi loại tế bào dùng những gene khác nhau.',
        'One DNA molecule carries many genes. Each cell has nearly the full set, but different cells use different genes.'),
      // q13 · vận dụng · 500 − 150 = 350
      q('q13', 'compute', DG, 1,
        'Một phân tử DNA có 500 cặp nucleotide, trong đó 150 cặp là G–C. Phân tử này tái bản một lần thì cần lấy thêm bao nhiêu nucleotide loại A?',
        'A DNA molecule has 500 nucleotide pairs, and 150 of them are G–C. How many new A nucleotides are needed when it replicates once?',
        [
          o('350', '350', 'Có 350 cặp A–T. Hai DNA con có 700 chữ A, một nửa là chữ có sẵn.', 'There are 350 A–T pairs. The two new molecules hold 700 A, and half were already there.'),
          o('150', '150', 'Số này đúng cho loại G hoặc C. Con tìm số cặp A–T trước.', 'This is right for G or C. First find the number of A–T pairs.'),
          o('700', '700', 'Đây là số chữ A trong cả hai DNA con. Một phần trong đó là mạch cũ có sẵn.', 'This is the number of A in both new molecules. Some of them are on the old strands.'),
          o('500', '500', 'Đây là tổng số cặp. Con bớt những cặp không có chữ A.', 'This is the total number of pairs. Leave out the pairs with no A.')
        ],
        'Số cặp A–T: 500 − 150 = 350. Tái bản một lần làm thêm lượng nucleotide bằng một phân tử DNA, nên cần 350 chữ A.',
        'A–T pairs: 500 − 150 = 350. One replication adds as many nucleotides as one DNA molecule, so 350 A are needed.'),
      // q14 · thông hiểu · mỗi DNA con giữ một mạch cũ
      q('q14', 'connect', DG, 2,
        'Một phân tử DNA vừa tái bản xong một lần. Hình nào vẽ đúng hai phân tử DNA con?',
        'A DNA molecule has just replicated once. Which picture shows the two daughter molecules correctly?',
        [
          o('Hình 3', 'Picture 3', 'Mỗi DNA con giữ một mạch cũ và có một mạch mới.', 'Each daughter keeps one old strand and has one new strand.'),
          o('Hình 1', 'Picture 1', 'Ở đây hai mạch cũ vẫn ở với nhau. Khi tái bản, hai mạch ấy có tách ra không?', 'Here the two old strands are still together. Do they separate during replication?'),
          o('Hình 2', 'Picture 2', 'Ở đây không còn mạch cũ nào. Mạch cũ làm khuôn xong thì đi đâu?', 'Here no old strand is left. Where do the old strands go after acting as templates?'),
          o('Hình 4', 'Picture 4', 'Ở đây có tới bốn mạch cũ. Lúc đầu phân tử DNA có mấy mạch?', 'Here there are four old strands. How many strands did the DNA have at first?')
        ],
        'Hai mạch cũ tách ra, mỗi mạch làm khuôn cho một mạch mới. Vì vậy hai DNA con giống nhau và giống DNA mẹ.',
        'The two old strands separate, and each is a template for a new one. So both daughters match each other and the parent.', figCopy),
      // q15 · vận dụng · T trên khuôn → A trên RNA: 200
      q('q15', 'compute', DG, 0,
        'Bảng ghi số nucleotide mỗi loại trên mạch khuôn của một gene (giả sử). Cả mạch này được phiên mã thành RNA. Phân tử RNA có bao nhiêu nucleotide loại A?',
        'The table shows how many nucleotides of each type are on the template strand of a gene (made-up). The whole strand is transcribed into RNA. How many A nucleotides does the RNA have?',
        [
          o('200', '200', 'Mỗi T trên mạch khuôn ghép với một A của RNA.', 'Each T on the template pairs with one A in the RNA.'),
          o('100', '100', 'Số này là số A trên mạch khuôn. Chữ A ấy ghép với chữ nào của RNA?', 'This is the number of A on the template. What does that A pair with in RNA?'),
          o('120', '120', 'Số này là của G. Con tìm xem trên khuôn, chữ nào ghép với A.', 'This is for G. Find which letter on the template pairs with A.'),
          o('180', '180', 'Số này là của C. C trên khuôn ghép với G. Con tìm chữ ghép với A.', 'This is for C, which pairs with G. Find the letter that pairs with A.')
        ],
        'Khuôn T → RNA A, khuôn A → RNA U, khuôn G → RNA C, khuôn C → RNA G. Khuôn có 200 T nên RNA có 200 A.',
        'Template T → RNA A, A → U, G → C and C → G. The template has 200 T, so the RNA has 200 A.', figCount)
    ] },
    { title: { vi: 'Phần 3 · Dịch mã và đột biến gene (Bài 40–41)', en: 'Part 3 · Translation and gene mutations (Lessons 40–41)' }, items: [
      // q16 · vận dụng · TAC–AAG–CTC → AUG–UUC–GAG
      q('q16', 'connect', TM, 3,
        'Một đoạn mạch khuôn DNA là TAC–AAG–CTC, đọc từ trái sang phải. Dùng bảng codon trong hình, đoạn này cho chuỗi amino acid nào?',
        'A piece of DNA template strand reads TAC–AAG–CTC from left to right. Using the codon table, which chain of amino acids does it give?',
        [
          o('Met – Phe – Glu', 'Met – Phe – Glu', 'mRNA là AUG–UUC–GAG, mỗi codon ứng với một amino acid.', 'The mRNA is AUG–UUC–GAG, with one amino acid for each codon.'),
          o('Met – Glu – Phe', 'Met – Glu – Phe', 'Hai amino acid sau bị đổi chỗ. Con phiên mã lần lượt từ trái sang phải.', 'The last two are swapped. Transcribe step by step from left to right.'),
          o('Phe – Glu – Ala', 'Phe – Glu – Ala', 'Con xem lại codon đầu tiên. AUG vừa mở đầu vừa ứng với một amino acid.', 'Look at the first codon again. AUG is the start and also gives an amino acid.'),
          o('Met – Phe – Ala', 'Met – Phe – Ala', 'Con phiên mã lại bộ ba CTC, rồi tra kĩ trong bảng.', 'Transcribe the triplet CTC again, then check the table carefully.')
        ],
        'TAC → AUG (Met, mở đầu), AAG → UUC (Phe), CTC → GAG (Glu).',
        'TAC → AUG (Met, the start), AAG → UUC (Phe), CTC → GAG (Glu).', figCodon),
      // q17 · vận dụng · 300 × 3 : 15 = 60 s
      q('q17', 'compute', TM, 2,
        'Giả sử ribosome trượt qua 15 nucleotide của mRNA mỗi giây. Muốn đọc xong các codon ứng với 300 amino acid thì ribosome mất bao nhiêu giây?',
        'Suppose a ribosome moves along 15 nucleotides of mRNA each second. How many seconds does it take to read the codons for 300 amino acids?',
        [
          o('60 giây', '60 seconds', '300 amino acid cần 900 nucleotide, chia cho 15.', '300 amino acids need 900 nucleotides, divided by 15.'),
          o('20 giây', '20 seconds', 'Cách này coi mỗi nucleotide ứng với một amino acid. Mỗi codon có mấy chữ?', 'This takes one nucleotide per amino acid. How many letters are in a codon?'),
          o('100 giây', '100 seconds', 'Cách này lấy 300 chia 3. Số nucleotide phải nhiều hơn hay ít hơn số amino acid?', 'This is 300 ÷ 3. Should there be more or fewer nucleotides than amino acids?'),
          o('900 giây', '900 seconds', 'Đây là số nucleotide cần đọc. Con chia tiếp cho tốc độ của ribosome.', 'This is the number of nucleotides to read. Now divide by the speed.')
        ],
        'Số nucleotide: 300 · 3 = 900. Thời gian: 900 : 15 = 60 giây.',
        'Nucleotides: 300 · 3 = 900. Time: 900 ÷ 15 = 60 seconds.'),
      // q18 · thông hiểu · tRNA là người mang nguyên liệu
      q('q18', 'find-error', TM, 1,
        'Gia Hân ví việc dịch mã với việc nấu ăn trong bếp. Dòng nào trong bảng ví chưa đúng?',
        'Gia Han compares translation with cooking in a kitchen. Which row of the table does not fit?',
        [
          o('Dòng 2', 'Row 2', 'tRNA là người mang nguyên liệu tới. Chỗ nấu phải là ribosome.', 'tRNA is the helper that brings ingredients. The place to cook is the ribosome.'),
          o('Dòng 1', 'Row 1', 'Phân tử này chép từ gene rồi đem tới ribosome. Con xét các dòng khác.', 'This molecule is copied from a gene and carried to the ribosome. Check the other rows.'),
          o('Dòng 3', 'Row 3', 'Protein được ghép từ chính những phân tử này. Con xét dòng khác.', 'Proteins are built from these molecules. Check another row.'),
          o('Dòng 4', 'Row 4', 'Tới đây thì chuỗi rời ra, không nối thêm nữa. Con xét dòng khác.', 'Here the chain leaves and nothing more is added. Check another row.')
        ],
        'mRNA mang bản chép, tRNA chở amino acid, ribosome là nơi nối các amino acid thành chuỗi.',
        'mRNA carries the copy, tRNA brings amino acids and the ribosome joins them into a chain.', figKitchen),
      // q19 · thông hiểu · môi trường
      q('q19', 'real-world', TM, 3,
        'Bác Tâm cắt một cây khoai lang thành nhiều đoạn dây, nên các cây con có bộ gene như nhau. Dây trồng ở đất tơi xốp cho củ to, dây trồng ở đất sét cứng cho củ nhỏ. Điều này cho thấy gì?',
        'Uncle Tam cuts one sweet potato plant into many vines, so the new plants have the same genes. Vines in loose soil give big roots and vines in hard clay give small ones. What does this show?',
        [
          o('Tính trạng còn tuỳ vào môi trường sống', 'Traits also depend on the environment', 'Gene như nhau mà củ khác nhau, vậy phần khác đến từ đất trồng.', 'The genes are the same but the roots differ, so the difference comes from the soil.'),
          o('Đất sét đã xoá bớt gene làm củ to', 'Clay soil has erased the genes for big roots', 'Đề nói các cây có bộ gene như nhau. Đất cứng có lấy mất gene được không?', 'The plants have the same genes. Can hard soil take genes away?'),
          o('Gene không có vai trò gì với cỡ củ', 'Genes play no part in the size of the roots', 'Thí nghiệm giữ gene như nhau nên chưa nói được điều này. Con xem yếu tố nào đã đổi.', 'The genes were kept the same, so this cannot be concluded. See what was changed.'),
          o('Mỗi đoạn dây tự đổi gene cho hợp với đất', 'Each vine changed its genes to fit the soil', 'Đột biến xảy ra ngẫu nhiên, không theo ý cây. Con tìm cách giải thích đơn giản hơn.', 'Mutations happen by chance, not because a plant needs them. Look for a simpler reason.')
        ],
        'Gene → mRNA → protein → tính trạng, và môi trường cũng góp phần. Giống tốt vẫn cần đất và cách chăm hợp lí.',
        'Gene → mRNA → protein → trait, and the environment also plays a part. A good variety still needs good soil and care.'),
      // q20 · vận dụng · thay A–T bằng G–C
      q('q20', 'connect', TM, 0,
        'Bảng ghi số cặp nucleotide của một gene trước và sau khi bị đột biến. Biết đột biến chỉ dính tới **một** cặp. Đó là đột biến nào?',
        'The table shows the nucleotide pairs of a gene before and after a mutation. The mutation involves only **one** pair. Which mutation is it?',
        [
          o('Thay một cặp A–T bằng một cặp G–C', 'One A–T pair replaced by a G–C pair', 'Tổng vẫn 900 cặp, loại này bớt một thì loại kia thêm một.', 'The total is still 900 pairs: one kind loses one and the other gains one.'),
          o('Thay một cặp G–C bằng một cặp A–T', 'One G–C pair replaced by an A–T pair', 'Loại đột biến thì hợp lí. Con xem lại cột nào bớt đi, cột nào thêm vào.', 'The type makes sense. See which column went down and which went up.'),
          o('Mất một cặp A–T ở giữa gene', 'One A–T pair lost from the gene', 'Nếu chỉ mất thì số cặp G–C phải giữ nguyên. Con xem cột bên phải.', 'If it were only lost, the G–C number would stay the same. Look at the right column.'),
          o('Thêm một cặp G–C vào giữa gene', 'One G–C pair added to the gene', 'Nếu chỉ thêm thì tổng số cặp phải tăng. Con cộng thử cả hai hàng.', 'If one were only added, the total would rise. Add up both rows.')
        ],
        'Trước: 500 + 400 = 900 cặp. Sau: 499 + 401 = 900 cặp. Tổng không đổi nên đây là đột biến thay thế.',
        'Before: 500 + 400 = 900 pairs. After: 499 + 401 = 900 pairs. The total is the same, so it is a substitution.', figPairs),
      // q21 · vận dụng · UAA là codon kết thúc
      q('q21', 'what-if', TM, 1,
        'Ở gần đầu một mRNA có codon GAA ứng với Glu. Do đột biến gene, codon này đổi một chữ. Biết GAG cũng ứng với Glu, GCA ứng với Ala, AAA ứng với Lys. Thay đổi nào làm chuỗi polypeptide ngắn đi nhiều?',
        'Near the start of an mRNA there is a codon GAA, which gives Glu. A gene mutation changes one letter of it. GAG also gives Glu, GCA gives Ala and AAA gives Lys. Which change makes the polypeptide chain much shorter?',
        [
          o('GAA thành UAA', 'GAA to UAA', 'UAA là codon kết thúc nên chuỗi rời ribosome từ rất sớm.', 'UAA is a stop codon, so the chain leaves the ribosome very early.'),
          o('GAA thành GAG', 'GAA to GAG', 'Codon mới vẫn ứng với Glu. Khi ấy chuỗi có đổi gì không?', 'The new codon still gives Glu. Does the chain change at all?'),
          o('GAA thành GCA', 'GAA to GCA', 'Chuỗi đổi một amino acid, nhưng ribosome có dừng lại ở đây không?', 'One amino acid changes, but does the ribosome stop here?'),
          o('GAA thành AAA', 'GAA to AAA', 'Codon này vẫn ứng với một amino acid nên chuỗi còn dài tiếp. Con tìm codon báo dừng.', 'This codon still gives an amino acid, so the chain goes on. Look for a stop codon.')
        ],
        'UAA, UAG, UGA báo kết thúc. Codon kết thúc xuất hiện sớm thì phần sau của mRNA không được dịch.',
        'UAA, UAG and UGA mean stop. If a stop codon comes early, the rest of the mRNA is not translated.'),
      // q22 · đời sống · tránh UV
      q('q22', 'real-world', TM, 2,
        'Nhà Bảo Anh định cho cả nhà tắm biển lúc 12 giờ trưa. Mẹ đề nghị dời sang 16 giờ 30. Xét về đột biến gene, lời mẹ đúng vì sao?',
        'Bao Anh’s family plans to swim at the beach at 12 noon. Mum suggests 4:30 in the afternoon instead. In terms of gene mutations, why is she right?',
        [
          o('Buổi trưa tia UV mạnh, dễ gây đột biến ở tế bào da', 'UV rays are strong at noon and can cause mutations in skin cells', 'Tia UV làm hỏng DNA, nên con tránh nắng từ 10 giờ đến 16 giờ.', 'UV rays damage DNA, so stay out of the sun from 10 a.m. to 4 p.m.'),
          o('Buổi trưa nước biển mặn hơn, muối làm đứt gene ở da', 'The sea is saltier at noon and the salt cuts genes in the skin', 'Muối ăn không nằm trong các tác nhân gây đột biến. Con nghĩ về ánh nắng.', 'Salt is not one of the causes of mutations. Think about the sunlight.'),
          o('Sau 16 giờ, mọi đột biến ở da đều tự sửa hết', 'After 4 p.m. all mutations in the skin repair themselves', 'Đột biến không tự biến mất theo giờ. Con xem nắng lúc nào mạnh nhất.', 'Mutations do not vanish at a set hour. Think when the sun is strongest.'),
          o('Nước ấm buổi trưa làm DNA của da tái bản sai', 'Warm water at noon makes skin DNA copy wrongly', 'Nước biển ấm chỉ khoảng nhiệt độ cơ thể trở xuống. Tác nhân nằm ở trên trời.', 'Warm sea water is no hotter than the body. The cause comes from the sky.')
        ],
        'Tia UV, tia X và một số hoá chất làm tăng đột biến. Khi ra nắng, con đội mũ rộng vành, mặc áo dài tay và tìm bóng râm.',
        'UV rays, X-rays and some chemicals increase mutations. In the sun, wear a wide hat and long sleeves, and look for shade.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · khuôn TAC–GGA–CAC–CTC–ATC: 7 cặp A–T, 8 cặp G–C → 38 liên kết
    { id: 'tl1', points: 1.5, review: TM,
      prompt: { vi: '**Bài 1** (1,5 điểm). Mạch khuôn của một gene rất ngắn (giả sử) là TAC–GGA–CAC–CTC–ATC, đọc từ trái sang phải. Con dùng bảng codon trong hình.\na) Viết trình tự mRNA được phiên mã từ mạch khuôn này.\nb) Viết chuỗi amino acid được dịch mã từ mRNA ấy.\nc) Cả đoạn gene hai mạch có bao nhiêu liên kết hydrogen?\nd) Một đột biến đổi bộ ba thứ tư trên mạch khuôn từ CTC thành ATC. Viết chuỗi amino acid mới.\ne) Đây là dạng đột biến điểm nào? Vì sao chuỗi ngắn đi?\ng) Kể hai việc nên làm để giảm nguy cơ đột biến gene trong đời sống.',
        en: '**Problem 1** (1.5 points). The template strand of a very short gene (made-up) is TAC–GGA–CAC–CTC–ATC, read from left to right. Use the codon table.\na) Write the mRNA transcribed from this strand.\nb) Write the chain of amino acids translated from that mRNA.\nc) How many hydrogen bonds does the whole two-strand piece have?\nd) A mutation changes the fourth triplet on the template from CTC to ATC. Write the new chain of amino acids.\ne) What type of point mutation is this? Why does the chain get shorter?\ng) Give two things people should do to lower the risk of gene mutations.' },
      solution: { vi: '• a) mRNA: AUG–CCU–GUG–GAG–UAG (0,25 điểm)\n• b) Met – Pro – Val – Glu, rồi dừng ở UAG (0,25 điểm)\n• c) Có 7 cặp A–T và 8 cặp G–C: 7 · 2 + 8 · 3 = 38 (liên kết) (0,25 điểm)\n• d) Codon thứ tư thành UAG, chuỗi mới là Met – Pro – Val (0,25 điểm)\n• e) Dạng thay thế một cặp nucleotide. Codon của Glu thành codon kết thúc nên ribosome dừng sớm (0,25 điểm)\n• g) Ví dụ: tránh nắng gắt từ 10 giờ đến 16 giờ, chỉ chụp X-quang khi bác sĩ yêu cầu, tránh hoá chất độc; hai việc hợp lí là được (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay sai một chữ trên mRNA rồi làm tiếp đúng cách, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) mRNA: AUG–CCU–GUG–GAG–UAG (0.25 pts)\n• b) Met – Pro – Val – Glu, then it stops at UAG (0.25 pts)\n• c) There are 7 A–T pairs and 8 G–C pairs: 7 · 2 + 8 · 3 = 38 bonds (0.25 pts)\n• d) The fourth codon becomes UAG, so the new chain is Met – Pro – Val (0.25 pts)\n• e) It is a substitution of one nucleotide pair. The codon for Glu becomes a stop codon, so the ribosome stops early (0.25 pts)\n• g) For example: avoid strong sun from 10 a.m. to 4 p.m., have X-rays only when a doctor asks, avoid toxic chemicals; any two sensible ones count (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or one wrong letter in the mRNA followed by a right method, is **Partly right**; one point at most is **Not yet right**.' },
      figure: figCodon2 },
    // tl2 · 18 tấn C × 44 : 12 = 66 tấn; 66 : 11 = 6 ha
    { id: 'tl2', points: 1.5, review: ER,
      prompt: { vi: '**Bài 2** (1,5 điểm). Biểu đồ ghi số tấn than một lò gạch đốt trong bốn tháng (giả sử). Coi than chỉ gồm carbon và cháy hết.\na) Cả bốn tháng, lò đốt bao nhiêu tấn than?\nb) Viết phương trình than cháy.\nc) Tính số tấn CO₂ thải ra trong bốn tháng. (C = 12, O = 16)\nd) Giả sử mỗi hecta rừng trồng lấy đi 11 tấn CO₂ một năm. Cần bao nhiêu hecta rừng để trong một năm lấy lại lượng CO₂ ấy?\ne) Đốt củi cũng thải CO₂. Vì sao đốt than làm CO₂ trong không khí tăng lâu dài hơn đốt củi từ rừng trồng lại?\ng) Nêu một ảnh hưởng của việc Trái Đất ấm lên và một cách tiết kiệm tài nguyên trong xây dựng.',
        en: '**Problem 2** (1.5 points). The chart shows how many tonnes of coal a brick kiln burns in four months (made-up). Treat coal as pure carbon that burns completely.\na) How many tonnes of coal does the kiln burn in all four months?\nb) Write the equation for the burning of coal.\nc) Find the tonnes of CO₂ given off in the four months. (C = 12, O = 16)\nd) Suppose each hectare of planted forest takes in 11 tonnes of CO₂ a year. How many hectares are needed to take back that CO₂ in one year?\ne) Burning firewood also gives off CO₂. Why does burning coal raise the CO₂ in the air for longer than burning wood from a forest that is replanted?\ng) Give one effect of global warming and one way to save resources in building.' },
      solution: { vi: '• a) 3 + 4 + 6 + 5 = 18 (tấn) (0,25 điểm)\n• b) C + O₂ → CO₂ (0,25 điểm)\n• c) Cứ 12 tấn C cho 44 tấn CO₂, nên có 18 · 44 : 12 = 66 (tấn) (0,25 điểm)\n• d) 66 : 11 = 6 (ha) (0,25 điểm)\n• e) Carbon trong củi vừa được cây lấy từ không khí, cây trồng lại sẽ lấy tiếp. Carbon trong than bị vùi hàng triệu năm, nay mới đưa thêm vào không khí (0,25 điểm)\n• g) Ví dụ: nắng nóng, mưa lớn dữ hơn, nước biển dâng; dùng lại gạch cũ, tái chế sắt, nhôm, thuỷ tinh. Đủ một ảnh hưởng và một cách là được (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; đúng từ hai tới năm ý, hay làm đúng cách mà tính sai số, là **Đúng một phần**; đúng nhiều nhất một ý là **Chưa đúng**.',
        en: '• a) 3 + 4 + 6 + 5 = 18 tonnes (0.25 pts)\n• b) C + O₂ → CO₂ (0.25 pts)\n• c) Every 12 tonnes of C give 44 tonnes of CO₂, so 18 · 44 ÷ 12 = 66 tonnes (0.25 pts)\n• d) 66 ÷ 11 = 6 ha (0.25 pts)\n• e) The carbon in wood was taken from the air recently, and replanted trees take it in again. The carbon in coal was buried for millions of years and is now added to the air (0.25 pts)\n• g) For example: worse heat waves, heavier rain, rising seas; reuse old bricks, recycle steel, aluminium and glass. One effect and one way are enough (0.25 pts)\n• Mark yourself: all six points is **All right**; two to five points, or the right method with a wrong number, is **Partly right**; one point at most is **Not yet right**.' },
      figure: figKiln }
  ];

  KL.mockExams.register({
    id: 'khtn9-t3', course: 'khtn9', grade: 9, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Khoa học tự nhiên 9', en: 'March practice test · Grade 9 science' },
    scope: { vi: 'Chương X · Khai thác tài nguyên từ vỏ Trái Đất (Bài 33–35); Chương XI · DNA, gene, dịch mã, đột biến gene (Bài 38–41)', en: 'Chapter X · Using resources from the Earth’s crust (Lessons 33–35); Chapter XI · DNA, genes, translation, gene mutations (Lessons 38–41)' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

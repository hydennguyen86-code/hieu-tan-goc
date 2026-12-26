/* ==========================================================================
   Đề ôn cuối học kì 1 · Khoa học tự nhiên 8 (Kết nối tri thức)
   Phần chính 20 câu: 12 câu Hoá (Mở đầu, Chương I–II) và 8 câu Lí (Chương III–IV).
   Hai phần tuỳ chọn, mỗi phần 4 câu: Điện (Chương V), Cơ thể người (Chương VII).
   3 bài tự luận · khoảng 60 phút.
   Nguồn tham khảo: SGK Khoa học tự nhiên 8, bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu phạm vi và thuật ngữ,
   cùng các bài học c8-*, p8-*, b8-* trong lessons/.
   Khuôn mã theo js/semester-khtn9.js.
   Câu hỏi, bài tự luận và 9 hình SVG đều tự soạn; số liệu thí nghiệm là số giả sử.
   tests/semester-khtn8.test.js tính lại mọi đáp số, đếm nguyên tử và đo lại các hình.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) item.figure = figure;
    return item;
  }
  function fig(svg, altVi, altEn) {
    return { svg: svg, alt: { vi: altVi, en: altEn } };
  }

  /* ── Bộ vẽ: khung rộng 400, chữ cỡ 20 trở lên ── */
  function frame(height, inner) {
    return '<svg viewBox="0 0 400 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="392" height="' + (height - 8) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>';
  }
  function tx(x, y, s, fill, anchor, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (fill || '#0f172a') + '">' + s + '</text>';
  }
  /* Nhãn song ngữ: dòng tiếng Anh ở (x2, y2). */
  function tx2(x, y, vi, en, x2, y2, anchor) {
    return '<g class="bi-svg">' + tx(x, y, vi, '#0f172a', anchor, 'vi') + tx(x2, y2, en, '#475569', anchor, 'en') + '</g>';
  }
  function line(x1, y1, x2, y2, color, width, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + width + '"' + (extra || '') + '/>';
  }
  function down(x, y1, y2, color, part, extra) {
    return line(x, y1, x, y2 - 8, color, 4, ' data-part="' + part + '"' + (extra || '')) + '<polygon points="' + x + ',' + y2 + ' ' + (x - 8) + ',' + (y2 - 13) + ' ' + (x + 8) + ',' + (y2 - 13) + '" fill="' + color + '"/>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* Hình 1 (k8-c-2): 2 phân tử CO và 1 phân tử O₂. */
  function atom(x, y, s) {
    return '<circle data-atom="' + s + '" cx="' + x + '" cy="' + y + '" r="24" fill="' + (s === 'C' ? '#cbd5e1' : '#fecaca') + '" stroke="#1e293b" stroke-width="2"/>' + tx(x, y + 7, s);
  }
  var figMolecules = fig(
    frame(170,
      tx2(200, 34, 'Trước phản ứng', 'Before the reaction', 200, 60) +
      atom(56, 112, 'C') + atom(100, 112, 'O') + atom(178, 112, 'C') + atom(222, 112, 'O') + atom(300, 112, 'O') + atom(344, 112, 'O')),
    'Ba phân tử trước phản ứng: hai phân tử, mỗi phân tử gồm một C nối một O; một phân tử gồm hai O nối nhau.',
    'Three molecules before the reaction: two with one C joined to one O, and one with two O atoms joined together.'
  );

  /* Hình 2 (k8-c-4): độ tan giả sử S = 0,05t² − t + 25 (g / 100 g nước); 1 g = 1,6 đơn vị, 1 °C = 5,8 đơn vị. */
  function sx(t) { return r1(66 + 5.8 * t); }
  function sy(g) { return r1(250 - 1.6 * g); }
  function solubilityGraph() {
    var s = '', pts = [], t, g;
    for (g = 20; g <= 100; g += 20) s += line(66, sy(g), 370, sy(g), '#cbd5e1', 1.5) + tx(58, sy(g) + 7, g, '#334155', 'end');
    for (t = 10; t <= 50; t += 10) s += line(sx(t), 90, sx(t), 250, '#e2e8f0', 1.5) + tx(sx(t), 274, t, '#334155');
    for (t = 10; t <= 50; t += 2) pts.push(sx(t) + ',' + sy(0.05 * t * t - t + 25));
    s += '<path d="M66,84 V250 H376" fill="none" stroke="#334155" stroke-width="2.5"/>';
    s += '<polyline data-part="curve" points="' + pts.join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="3.5"/>';
    [10, 30, 50].forEach(function (k) { s += '<circle data-part="dot" cx="' + sx(k) + '" cy="' + sy(0.05 * k * k - k + 25) + '" r="5" fill="#1d4ed8"/>'; });
    return s + tx(58, 257, '0', '#334155', 'end') + tx2(20, 34, 'Độ tan (g trong 100 g nước)', 'Solubility (g in 100 g water)', 20, 60, 'start') +
      tx2(66, 300, 'Nhiệt độ (°C)', 'Temperature (°C)', 210, 300, 'start');
  }
  var figSolubility = fig(
    frame(314, solubilityGraph()),
    'Đồ thị độ tan theo nhiệt độ. Đường cong đi lên khi nhiệt độ tăng, có chấm đánh dấu ở 10 °C, 30 °C và 50 °C. Trục đứng chia vạch từ 0 đến 100 gam.',
    'Graph of solubility against temperature. The curve rises with temperature, with dots at 10 °C, 30 °C and 50 °C. The vertical axis runs from 0 to 100 grams.'
  );

  /* Hình 3 (k8-c-7): bảng ba lần thử. */
  function rateTable() {
    var s = '<rect x="12" y="12" width="376" height="62" fill="#e0f2fe"/>', y;
    for (y = 12; y <= 236; y += (y === 12 ? 62 : 54)) s += line(12, y, 388, y, '#64748b', 1.5);
    [12, 72, 172, 278, 388].forEach(function (x) { s += line(x, 12, x, 236, '#64748b', 1.5); });
    s += tx2(42, 38, 'Lần', 'Test', 42, 64) + tx2(122, 38, 'Nhiệt độ', 'Temp.', 122, 64) + tx2(225, 38, 'Đá vôi', 'Limestone', 225, 64) + tx2(333, 38, 'Thời gian', 'Time', 333, 64);
    [['1', '25 °C', 'miếng', 'lump', '120 s'], ['2', '25 °C', 'bột', 'powder', '40 s'], ['3', '45 °C', 'bột', 'powder', '10 s']].forEach(function (r, i) {
      var top = 74 + 54 * i;
      s += tx(42, top + 34, r[0]) + tx(122, top + 34, r[1]) + tx2(225, top + 22, r[2], r[3], 225, top + 46) + tx(333, top + 34, r[4]);
    });
    return s;
  }
  var figRate = fig(
    frame(248, rateTable()),
    'Bảng ba lần thử. Lần 1: 25 °C, đá vôi miếng, 120 giây. Lần 2: 25 °C, đá vôi bột, 40 giây. Lần 3: 45 °C, đá vôi bột, 10 giây.',
    'Table of three tests. Test 1: 25 °C, limestone lump, 120 seconds. Test 2: 25 °C, powder, 40 seconds. Test 3: 45 °C, powder, 10 seconds.'
  );

  /* Hình 4 (k8-c-11): trích bảng tính tan. */
  function saltTable() {
    var s = '<rect x="30" y="14" width="340" height="44" fill="#ede9fe"/><rect x="30" y="58" width="100" height="88" fill="#ede9fe"/>';
    [14, 58, 102, 146].forEach(function (y) { s += line(30, y, 370, y, '#64748b', 1.5); });
    [30, 130, 210, 290, 370].forEach(function (x) { s += line(x, 14, x, 146, '#64748b', 1.5); });
    ['Na⁺', 'Mg²⁺', 'Ba²⁺'].forEach(function (c, i) { s += tx(170 + 80 * i, 43, c); });
    [['Cl⁻', 't', 't', 't'], ['SO₄²⁻', 't', 't', 'k']].forEach(function (r, i) {
      r.forEach(function (c, j) { s += tx(j ? 90 + 80 * j : 80, 87 + 44 * i, c, j ? (c === 'k' ? '#b91c1c' : '#15803d') : '#0f172a'); });
    });
    return s + tx2(30, 174, 't: tan', 't: soluble', 200, 174, 'start') + tx2(30, 202, 'k: không tan', 'k: insoluble', 200, 202, 'start');
  }
  var figSalts = fig(
    frame(218, saltTable()),
    'Trích bảng tính tan. Dòng chloride: với sodium, magnesium, barium đều tan. Dòng sulfate: với sodium và magnesium thì tan, với barium thì không tan.',
    'Part of a solubility table. Chloride row: soluble with sodium, magnesium and barium. Sulfate row: soluble with sodium and magnesium, insoluble with barium.'
  );

  /* Hình 5 (k8-l-1): khối lượng theo thể tích; 1 cm³ = 7 đơn vị, 1 g = 1,5 đơn vị. A: 3 g/cm³, B: 1,5 g/cm³. */
  function massGraph() {
    var s = '', k;
    for (k = 30; k <= 120; k += 30) s += line(66, 260 - 1.5 * k, 352, 260 - 1.5 * k, '#cbd5e1', 1.5) + tx(58, 267 - 1.5 * k, k, '#334155', 'end');
    for (k = 10; k <= 40; k += 10) s += line(66 + 7 * k, 80, 66 + 7 * k, 260, '#cbd5e1', 1.5) + tx(66 + 7 * k, 284, k, '#334155');
    return s + '<path d="M66,72 V260 H360" fill="none" stroke="#334155" stroke-width="2.5"/>' + tx(58, 267, '0', '#334155', 'end') +
      line(66, 260, 346, 80, '#1d4ed8', 3.5, ' data-part="a"') + line(66, 260, 346, 170, '#c2410c', 3.5, ' data-part="b"') +
      tx(368, 86, 'A', '#1d4ed8') + tx(368, 176, 'B', '#c2410c') +
      tx2(20, 34, 'Khối lượng (g)', 'Mass (g)', 20, 60, 'start') + tx2(66, 310, 'Thể tích (cm³)', 'Volume (cm³)', 220, 310, 'start');
  }
  var figDensity = fig(
    frame(324, massGraph()),
    'Đồ thị khối lượng theo thể tích của hai chất A và B, hai đường thẳng đi từ gốc 0. Đường A dốc hơn đường B. Trục ngang tới 40 cm³, trục đứng tới 120 g.',
    'Graph of mass against volume for substances A and B, two straight lines from 0. Line A is steeper than line B. The horizontal axis goes to 40 cm³ and the vertical axis to 120 g.'
  );

  /* Hình 6 (k8-l-4): hai bình nước trên cùng mặt bàn; 1 cm = 2,5 đơn vị. */
  function depth(x, y1, y2, label, lx) {
    return line(x, y1, x, y2, '#b91c1c', 2, ' data-part="depth"') + line(x - 6, y1, x + 6, y1, '#b91c1c', 2) + line(x - 6, y2, x + 6, y2, '#b91c1c', 2) + tx(lx, (y1 + y2) / 2 + 7, label, '#b91c1c', 'start');
  }
  var figDepth = fig(
    frame(214,
      '<rect data-part="water1" x="20" y="90" width="152" height="100" fill="#bfdbfe"/><rect data-part="water2" x="200" y="40" width="104" height="150" fill="#bfdbfe"/>' +
      '<path d="M20,30 V190 H172 V30 M200,20 V190 H304 V20" fill="none" stroke="#334155" stroke-width="3"/>' + line(12, 192, 388, 192, '#92400e', 4) +
      '<circle data-part="A" cx="50" cy="190" r="6" fill="#0f172a"/><circle data-part="B" cx="222" cy="140" r="6" fill="#0f172a"/><circle data-part="C" cx="222" cy="190" r="6" fill="#0f172a"/>' +
      tx(50, 176, 'A') + tx(242, 147, 'B') + tx(242, 180, 'C') +
      depth(90, 90, 190, '40 cm', 100) + depth(222, 40, 140, '40 cm', 232) + depth(320, 40, 190, '60 cm', 329)),
    'Hai bình nước đặt trên cùng mặt bàn. Bình rộng có nước sâu 40 cm, điểm A ở đáy. Bình hẹp có nước sâu 60 cm, điểm C ở đáy, điểm B ở độ sâu 40 cm.',
    'Two water containers on the same table. The wide one holds water 40 cm deep with point A at the bottom. The narrow one holds water 60 cm deep with point C at the bottom and point B at a depth of 40 cm.'
  );

  /* Hình 7 (k8-l-6): ba quả cầu cùng bán kính 26; quả 1 chìm đúng một nửa. */
  var figBalls = fig(
    frame(214,
      '<rect data-part="water" x="30" y="66" width="340" height="128" fill="#bfdbfe"/>' +
      '<path d="M30,26 V194 H370 V26" fill="none" stroke="#334155" stroke-width="3"/>' + line(30, 66, 370, 66, '#1d4ed8', 2.5) +
      [[90, 66, 1, '#fde68a'], [200, 124, 2, '#bbf7d0'], [310, 166, 3, '#e2e8f0']].map(function (b) {
        return '<circle data-part="ball" cx="' + b[0] + '" cy="' + b[1] + '" r="26" fill="' + b[3] + '" stroke="#1e293b" stroke-width="2.5"/>' + tx(b[0], b[1] + 7, b[2]);
      }).join('')),
    'Ba quả cầu bằng nhau trong một bể nước. Quả 1 nổi, chìm một nửa. Quả 2 lơ lửng giữa nước. Quả 3 nằm ở đáy.',
    'Three balls of the same size in a tank of water. Ball 1 floats half under water. Ball 2 hovers in the middle. Ball 3 rests on the bottom.'
  );

  /* Hình 8 (k8-l-7): đòn bẩy nằm ngang, 1 cm = 3 đơn vị. Mũi tên F nét đứt vì chưa biết độ lớn. */
  var figLever = fig(
    frame(210,
      '<rect x="36" y="104" width="328" height="10" rx="3" fill="#a16207"/><polygon data-part="O" points="170,114 150,150 190,150" fill="#475569"/>' + tx(170, 176, 'O') +
      down(50, 46, 104, '#1d4ed8', 'left') + down(350, 46, 104, '#b91c1c', 'right', ' stroke-dasharray="7 5"') + tx(50, 36, '15 N', '#1d4ed8') + tx(350, 36, 'F = ?', '#b91c1c') +
      line(50, 84, 170, 84, '#334155', 2, ' data-part="armL"') + line(170, 84, 350, 84, '#334155', 2, ' data-part="armR"') + line(170, 74, 170, 104, '#334155', 2) +
      tx(112, 74, '40 cm') + tx(258, 74, '60 cm')),
    'Thanh nằm ngang có điểm tựa O. Bên trái, lực 15 N hướng xuống, cách O 40 cm. Bên phải, lực F hướng xuống, cách O 60 cm.',
    'A level bar with pivot O. On the left a downward 15 N force is 40 cm from O. On the right a downward force F is 60 cm from O.'
  );

  /* Hình 9 (k8-d-4): mặt vôn kế 0–3 V, 15 khoảng, mỗi khoảng 10°, kim ở vạch thứ 9. */
  function polar(r, k) {
    var a = (165 - 10 * k) * Math.PI / 180;
    return [r1(200 + r * Math.cos(a)), r1(196 - r * Math.sin(a))];
  }
  function voltmeter() {
    var s = '', k, a, b;
    for (k = 0; k <= 15; k++) {
      a = polar(k % 5 ? 126 : 118, k); b = polar(140, k);
      s += line(a[0], a[1], b[0], b[1], '#0f172a', k % 5 ? 2 : 3.5, ' data-part="tick"');
      if (k % 5 === 0) { a = polar(160, k); s += tx(a[0], r1(a[1] + 7), k / 5); }
    }
    b = polar(122, 9);
    return s + line(200, 196, b[0], b[1], '#dc2626', 3.5, ' data-part="needle"') + '<circle cx="200" cy="196" r="8" fill="#334155"/>' + tx(150, 172, 'V', '#1d4ed8');
  }
  var figMeter = fig(
    frame(220, voltmeter()),
    'Mặt vôn kế có các số 0, 1, 2, 3. Giữa hai số liền nhau có năm khoảng bằng nhau. Kim nằm giữa số 1 và số 2.',
    'Voltmeter dial with the numbers 0, 1, 2, 3. There are five equal spaces between neighbouring numbers. The needle is between 1 and 2.'
  );

  var groups = [
    /* ══════════ PHẦN CHÍNH: HOÁ (12 câu) ══════════ */
    {
      title: { vi: 'Phần chính · Hoá học (Mở đầu, Chương I–II)', en: 'Main part · Chemistry (Introduction, Chapters I–II)' },
      recap: [
        { vi: 'Đổi khối lượng ra số mol bằng **n = m / M**. Với chất khí ở 25 °C, 1 bar thì **V = n × 24,79** (lít).', en: 'Turn mass into moles with **n = m / M**. For a gas at 25 °C and 1 bar, **V = n × 24.79** (litres).' },
        { vi: 'Phản ứng chỉ xếp lại các nguyên tử. **Số nguyên tử mỗi loại và tổng khối lượng không đổi.**', en: 'A reaction only rearranges atoms. **The number of each kind of atom and the total mass stay the same.**' },
        { vi: 'Độ tan S là số gam chất tan nhiều nhất trong **100 g nước** ở một nhiệt độ.', en: 'Solubility S is the greatest mass of solute, in grams, that dissolves in **100 g of water** at a given temperature.' }
      ],
      items: [
        {
          review: 'c8-lab-safety',
          question: q('k8-c-1', 'real-world',
            'Trong giờ thực hành, bạn bên cạnh làm rơi vỡ một ống nghiệm đang đựng dung dịch. Con nên làm gì trước tiên?',
            'During a lab lesson, the student next to you drops a test tube of solution and it breaks. What should you do first?',
            [
              o('Lấy khăn giấy lau khô chỗ đó', 'Wipe the spot dry with a tissue', 'Khăn giấy thấm dung dịch rồi chạm vào tay con. Con nghĩ xem ai là người biết cách xử lí hoá chất.', 'The tissue soaks up the solution and it touches your hand. Think about who knows how to handle chemicals.'),
              o('Lùi ra xa rồi báo thầy cô', 'Step back and tell the teacher', 'Đứng xa thì không chạm phải mảnh vỡ hay hoá chất, còn thầy cô biết cách dọn an toàn.', 'At a distance you touch neither glass nor chemical, and the teacher knows how to clean up safely.', true),
              o('Nhặt mảnh vỡ kẻo bạn khác giẫm', 'Pick up the glass so nobody steps on it', 'Cách này dễ đứt tay, và mảnh vỡ còn dính hoá chất. Con xem lại việc cần làm khi có đồ đổ vỡ.', 'This can cut your hand, and the glass still carries the chemical. Review what to do about spills and breakages.'),
              o('Dội nhiều nước lên mặt bàn', 'Pour lots of water over the bench', 'Nước làm hoá chất loang rộng hơn. Rửa nhiều nước là việc cần làm khi hoá chất dính vào da.', 'Water spreads the chemical further. Plenty of water is for chemicals on your skin.')
            ],
            'Có gì đổ hay vỡ thì con lùi ra, nhắc bạn tránh xa và báo thầy cô. Thầy cô là người dọn mảnh vỡ và hoá chất.',
            'If something spills or breaks, step back, warn others and tell the teacher. The teacher clears up the glass and the chemical.')
        },
        {
          review: 'c8-reactions',
          question: q('k8-c-2', 'explain',
            'Hình vẽ mọi phân tử có lúc đầu. Chúng phản ứng vừa hết và chỉ tạo ra khí CO₂. Lúc sau có bao nhiêu phân tử CO₂?',
            'The picture shows all the molecules at the start. They react completely and form only CO₂. How many CO₂ molecules are there afterwards?',
            [
              o('1 phân tử', '1 molecule', 'Cách này mới dùng một nguyên tử C. Con đếm lại số nguyên tử C trong hình.', 'This uses only one C atom. Count the C atoms in the picture again.'),
              o('3 phân tử', '3 molecules', 'Số này là số phân tử lúc đầu. Phản ứng giữ nguyên số nguyên tử, còn số phân tử có thể đổi.', 'This is the number of molecules at the start. A reaction keeps the atoms, but the number of molecules can change.'),
              o('4 phân tử', '4 molecules', 'Số này là số nguyên tử O. Mỗi phân tử CO₂ cần mấy nguyên tử O?', 'This is the number of O atoms. How many O atoms does each CO₂ molecule need?'),
              o('2 phân tử', '2 molecules', 'Có 2 C và 4 O, mà mỗi phân tử CO₂ gồm 1 C và 2 O.', 'There are 2 C and 4 O, and each CO₂ molecule has 1 C and 2 O.', true)
            ],
            'Lúc đầu có 2 nguyên tử C và 4 nguyên tử O, vừa đủ ghép thành 2 phân tử CO₂: 2CO + O₂ → 2CO₂.',
            'At the start there are 2 C atoms and 4 O atoms, just enough for 2 CO₂ molecules: 2CO + O₂ → 2CO₂.',
            figMolecules)
        },
        {
          review: 'c8-mole',
          question: q('k8-c-3', 'compute',
            'Giả sử 12,395 L khí X ở 25 °C, 1 bar nặng 16 g. Khối lượng mol của khí X là bao nhiêu?',
            'Suppose 12.395 L of gas X at 25 °C and 1 bar has a mass of 16 g. What is the molar mass of X?',
            [
              o('32 g/mol', '32 g/mol', 'Tìm số mol khí trước, rồi lấy khối lượng chia cho số mol.', 'Find the moles of gas first, then divide the mass by the moles.', true),
              o('8 g/mol', '8 g/mol', 'Số này do lấy khối lượng nhân với số mol. Con viết lại n = m / M rồi rút ra M.', 'This comes from multiplying mass by moles. Write n = m / M again and rearrange it for M.'),
              o('1,29 g/mol', '1.29 g/mol', 'Số này do chia gam cho lít, nên chưa phải khối lượng của 1 mol. Con đổi lít ra mol trước.', 'This comes from dividing grams by litres, so it is not the mass of 1 mole. Turn litres into moles first.'),
              o('24,79 g/mol', '24.79 g/mol', 'Số này là thể tích của 1 mol khí tính bằng lít. Con dùng nó để tìm số mol.', 'This is the volume of 1 mole of gas in litres. Use it to find the number of moles.')
            ],
            'n = 12,395 / 24,79 = 0,5 mol, nên M = m / n = 16 / 0,5 = 32 g/mol.',
            'n = 12.395 / 24.79 = 0.5 mol, so M = m / n = 16 / 0.5 = 32 g/mol.')
        },
        {
          review: 'c8-solutions',
          question: q('k8-c-4', 'compute',
            'Đồ thị giả sử cho độ tan của muối X. Cốc có 100 g nước đã bão hoà X ở 50 °C được để nguội tới 10 °C, nước không bay hơi. Bao nhiêu gam X tách ra?',
            'This made-up graph shows the solubility of salt X. A cup with 100 g of water saturated with X at 50 °C cools to 10 °C and no water evaporates. How many grams of X come out of solution?',
            [
              o('100 g', '100 g', 'Số này là lượng X tan được lúc còn nóng. Con xem khi nguội nước còn giữ được bao nhiêu.', 'This is how much X dissolves while hot. See how much the water can still hold when cool.'),
              o('20 g', '20 g', 'Số này là phần X vẫn còn tan khi nguội. Đề hỏi phần không tan được nữa.', 'This is the X still dissolved when cool. The question asks for the part that can no longer dissolve.'),
              o('80 g', '80 g', 'So độ tan ở hai nhiệt độ, phần chênh lệch sẽ tách ra.', 'Compare the solubility at the two temperatures. The difference comes out.', true),
              o('60 g', '60 g', 'Số này do đọc nhầm ở 30 °C. Con dóng lại từ vạch 10 °C lên đường cong.', 'This comes from reading at 30 °C by mistake. Go up again from the 10 °C mark to the curve.')
            ],
            'Ở 50 °C, 100 g nước hoà tan 100 g X. Ở 10 °C chỉ còn hoà tan 20 g. Phần tách ra là 100 − 20 = 80 g.',
            'At 50 °C, 100 g of water dissolves 100 g of X. At 10 °C it dissolves only 20 g. So 100 − 20 = 80 g comes out.',
            figSolubility)
        },
        {
          review: 'c8-conservation',
          question: q('k8-c-5', 'compute',
            'Giả sử một bình kín lúc đầu có 14 g chất X và 10 g chất Y. Phản ứng dừng khi còn 2 g X và 4 g Y. Chất mới duy nhất là Z. Có bao nhiêu gam Z?',
            'Suppose a sealed container starts with 14 g of X and 10 g of Y. The reaction stops with 2 g of X and 4 g of Y left. Z is the only new substance. How many grams of Z are there?',
            [
              o('24 g', '24 g', 'Số này là khối lượng của mọi chất trong bình. Con nhớ tính cả phần X và Y còn dư.', 'This is the mass of everything in the container. Remember the X and Y left over.'),
              o('6 g', '6 g', 'Số này là khối lượng X và Y còn dư. Con so nó với tổng khối lượng lúc đầu.', 'This is the mass of X and Y left over. Compare it with the total mass at the start.'),
              o('30 g', '30 g', 'Cách này cộng thêm phần dư vào tổng lúc đầu, trong khi bình kín không nhận thêm chất nào.', 'This adds the leftovers to the starting total, but nothing enters a sealed container.'),
              o('18 g', '18 g', 'Tổng khối lượng trong bình không đổi, bớt phần còn dư thì ra Z.', 'The total mass stays the same. Take away the leftovers to get Z.', true)
            ],
            'Tổng khối lượng luôn là 14 + 10 = 24 g. Lúc sau có 2 + 4 = 6 g chất còn dư, nên Z nặng 24 − 6 = 18 g.',
            'The total mass is always 14 + 10 = 24 g. At the end 2 + 4 = 6 g is left over, so Z has a mass of 24 − 6 = 18 g.')
        },
        {
          review: 'c8-stoichiometry',
          question: q('k8-c-6', 'what-if',
            'Lò nung 25 g CaCO₃ ở nhiệt độ cao: CaCO₃ → CaO + CO₂. Đã biết Ca = 40, C = 12, O = 16. Muốn tính hiệu suất, con cần thêm số liệu nào?',
            'A furnace heats 25 g of CaCO₃ strongly: CaCO₃ → CaO + CO₂. You know Ca = 40, C = 12, O = 16. Which extra value do you need to find the percentage yield?',
            [
              o('Khối lượng CaO cân được', 'The weighed mass of CaO', 'Hiệu suất so lượng thu được thật với lượng lí thuyết. Lượng thật thì phải đo.', 'Yield compares the real amount with the theoretical amount. The real amount must be measured.', true),
              o('Khối lượng mol của CaO', 'The molar mass of CaO', 'Đại lượng này tính được ngay từ Ca = 40 và O = 16. Con tìm thứ không tính ra được từ đề.', 'You can work this out from Ca = 40 and O = 16. Look for something the question cannot give you.'),
              o('Lượng CaO theo lí thuyết', 'The theoretical mass of CaO', 'Đại lượng này tính được từ 25 g CaCO₃ và phương trình. Hiệu suất còn cần một số đo thật.', 'You can work this out from 25 g of CaCO₃ and the equation. Yield also needs a real measurement.'),
              o('Nhiệt độ chính xác của lò', 'The exact furnace temperature', 'Nhiệt độ giúp phản ứng xảy ra, nhưng không có trong công thức hiệu suất. Con viết lại công thức đó.', 'Heat makes the reaction happen, but it is not in the yield formula. Write that formula again.')
            ],
            'H = (m′ / m) × 100%. Lượng lí thuyết m tính được: 25 g CaCO₃ là 0,25 mol, cho 0,25 × 56 = 14 g CaO. Lượng thu được m′ thì phải cân.',
            'Yield = (m′ / m) × 100%. The theoretical m can be worked out: 25 g of CaCO₃ is 0.25 mol, giving 0.25 × 56 = 14 g of CaO. The real amount m′ must be weighed.')
        },
        {
          review: 'c8-reaction-rate',
          question: q('k8-c-7', 'explain',
            'Thầy cô cho cùng khối lượng đá vôi vào cùng một dung dịch acid lấy dư, rồi đo thời gian tới khi tan hết (số giả sử). So hai lần nào thì biết riêng ảnh hưởng của nhiệt độ?',
            'The teacher puts equal masses of limestone into the same acid solution, in excess, and times how long it takes to dissolve (made-up values). Which two tests show the effect of temperature alone?',
            [
              o('Lần 1 và lần 2', 'Tests 1 and 2', 'Hai lần này có cùng nhiệt độ, chỉ khác dạng miếng hay bột. Con tìm hai lần có nhiệt độ khác nhau.', 'These two have the same temperature and differ in lump or powder. Find two with different temperatures.'),
              o('Lần 1 và lần 3', 'Tests 1 and 3', 'Hai lần này khác cả nhiệt độ lẫn dạng đá vôi, nên không biết yếu tố nào làm phản ứng nhanh lên.', 'These differ in both temperature and form, so you cannot tell which one sped things up.'),
              o('Lần 2 và lần 3', 'Tests 2 and 3', 'Hai lần này đều dùng bột, chỉ nhiệt độ khác nhau.', 'Both use powder. Only the temperature is different.', true),
              o('Không có hai lần nào', 'No two tests do', 'Con so từng cột của bảng. Hai lần cần tìm chỉ được khác nhau ở đúng một cột điều kiện.', 'Compare the table column by column. The two tests may differ in just one condition.')
            ],
            'Muốn biết riêng một yếu tố thì chỉ đổi yếu tố đó. Lần 2 và lần 3 cùng dùng bột, nhiệt độ tăng từ 25 °C lên 45 °C thì phản ứng xong sớm hơn.',
            'To test one factor, change only that factor. Tests 2 and 3 both use powder, and going from 25 °C to 45 °C makes the reaction finish sooner.',
            figRate)
        },
        {
          review: 'c8-acids-bases',
          question: q('k8-c-8', 'find-error',
            'Thầy cô thêm nước vào một dung dịch, pH tăng từ 4 lên 6 (25 °C). Bình nói: “pH tăng nên dung dịch đã thành base.” Câu nào chỉ đúng chỗ sai của Bình?',
            'The teacher adds water to a solution and its pH rises from 4 to 6 (25 °C). Binh says, “The pH went up, so it is now a base.” Which sentence points out his mistake?',
            [
              o('pH tăng thì tính acid mạnh lên', 'A rising pH means a stronger acid', 'Chiều này bị ngược. Con nhớ lại dung dịch acid mạnh có pH gần 0 hay gần 14.', 'This is the wrong way round. Is a strong acid near pH 0 or near pH 14?'),
              o('pH 6 vẫn nhỏ hơn mốc trung tính', 'pH 6 is still below the neutral mark', 'Ở 25 °C, mốc trung tính là 7. Dung dịch này chỉ bớt tính acid.', 'At 25 °C the neutral mark is 7. This solution has only become less acidic.', true),
              o('Base phải có pH nhỏ hơn 7', 'A base must have a pH below 7', 'Con xem lại hai phía của số 7 trên thang pH, phía nào là base.', 'Look again at the two sides of 7 on the pH scale. Which side is basic?'),
              o('pH 6 là dung dịch trung tính', 'A solution at pH 6 is neutral', 'Ở 25 °C, dung dịch trung tính có pH khác số này. Con xem nước tinh khiết có pH bao nhiêu.', 'At 25 °C a neutral solution has a different pH. Check the pH of pure water.')
            ],
            'pH tăng cho biết tính acid giảm, nhưng 6 vẫn nhỏ hơn 7 nên dung dịch vẫn có tính acid.',
            'A rising pH means it is less acidic, but 6 is still below 7, so the solution is still acidic.')
        },
        {
          review: 'c8-acids-bases',
          question: q('k8-c-9', 'real-world',
            'Một loại thuốc dạ dày chứa Mg(OH)₂. Chất này phản ứng với acid HCl trong dạ dày thì tạo ra gì?',
            'A stomach medicine contains Mg(OH)₂. What forms when it reacts with the HCl acid in the stomach?',
            [
              o('MgCl₂ và khí hydrogen', 'MgCl₂ and hydrogen gas', 'Khí này sinh ra khi kim loại magnesium gặp acid. Con xem Mg(OH)₂ là kim loại hay base.', 'That gas forms when magnesium metal meets acid. Is Mg(OH)₂ a metal or a base?'),
              o('Mg và khí chlorine', 'Mg and chlorine gas', 'Cách này tách từng nguyên tố ra. Con xem ion H⁺ của acid gặp ion OH⁻ của base thì thành gì.', 'This splits the elements apart. Think what H⁺ from the acid and OH⁻ from the base make together.'),
              o('MgCl₂ và nước', 'MgCl₂ and water', 'Base gặp acid tạo muối và nước.', 'A base and an acid make a salt and water.', true),
              o('MgCl₂ và khí CO₂', 'MgCl₂ and CO₂ gas', 'Khí này cần nguyên tử C, mà hai chất ban đầu không có C. Con đếm lại các nguyên tố.', 'That gas needs C atoms, but neither starting substance has any. List the elements again.')
            ],
            'Đây là phản ứng trung hoà: Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O. Con chỉ uống thuốc khi bác sĩ hoặc bố mẹ cho.',
            'This is neutralisation: Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O. Only take medicine given by a doctor or your parents.')
        },
        {
          review: 'c8-oxides',
          question: q('k8-c-10', 'explain',
            'Oxide nào phản ứng với dung dịch HCl nhưng không phản ứng với dung dịch NaOH loãng?',
            'Which oxide reacts with HCl solution but not with dilute NaOH solution?',
            [
              o('CuO', 'CuO', 'Đây là oxide base, nên phản ứng với acid.', 'This is a basic oxide, so it reacts with acid.', true),
              o('SO₂', 'SO₂', 'Chất này là oxide acid nên phản ứng với NaOH. Con tìm một oxide thuộc nhóm ngược lại.', 'This is an acidic oxide, so it reacts with NaOH. Look for an oxide of the opposite group.'),
              o('CO', 'CO', 'Chất này là oxide trung tính, không phản ứng với cả hai dung dịch. Con tìm chất phản ứng với acid.', 'This is a neutral oxide and reacts with neither solution. Look for one that reacts with acid.'),
              o('Al₂O₃', 'Al₂O₃', 'Chất này lưỡng tính nên phản ứng được với cả HCl lẫn NaOH. Đề cần chất chỉ phản ứng với một bên.', 'This is amphoteric, so it reacts with both HCl and NaOH. The question needs one that reacts with only one of them.')
            ],
            'CuO là oxide base: CuO + 2HCl → CuCl₂ + H₂O. SO₂ là oxide acid, CO là oxide trung tính, Al₂O₃ là oxide lưỡng tính.',
            'CuO is a basic oxide: CuO + 2HCl → CuCl₂ + H₂O. SO₂ is acidic, CO is neutral and Al₂O₃ is amphoteric.')
        },
        {
          review: 'c8-salts',
          question: q('k8-c-11', 'explain',
            'Con dựa vào bảng tính tan trong hình. Thầy cô trộn hai dung dịch nào thì có kết tủa?',
            'Use the solubility table in the picture. Which two solutions give a precipitate when the teacher mixes them?',
            [
              o('MgCl₂ và Na₂SO₄', 'MgCl₂ and Na₂SO₄', 'Cặp này đổi ion thì được MgSO₄ và NaCl. Con tra hai muối đó trong bảng xem tan hay không.', 'Swapping ions gives MgSO₄ and NaCl. Look up those two salts in the table.'),
              o('BaCl₂ và MgCl₂', 'BaCl₂ and MgCl₂', 'Cặp này có cùng gốc chloride nên không đổi ra muối mới. Con chọn hai muối khác cả hai ion.', 'These two share chloride, so no new salt forms. Pick two salts that differ in both ions.'),
              o('NaCl và MgSO₄', 'NaCl and MgSO₄', 'Cặp này không có Ba²⁺. Con tìm ô ghi chữ k rồi xem cần hai ion nào.', 'This pair has no Ba²⁺. Find the box marked k and see which two ions it needs.'),
              o('BaCl₂ và Na₂SO₄', 'BaCl₂ and Na₂SO₄', 'Ion Ba²⁺ gặp ion SO₄²⁻ tạo muối không tan.', 'Ba²⁺ meets SO₄²⁻ and forms an insoluble salt.', true)
            ],
            'Ô ghi k là của Ba²⁺ với SO₄²⁻: BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl. Muối BaCl₂ độc nên chỉ thầy cô làm thí nghiệm này.',
            'The box marked k is Ba²⁺ with SO₄²⁻: BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl. BaCl₂ is poisonous, so only the teacher does this experiment.',
            figSalts)
        },
        {
          review: 'c8-fertilizers',
          question: q('k8-c-12', 'real-world',
            'Giả sử một vườn cần 3 kg K₂O. Bác nông dân có loại phân ghi NPK 16-8-12. Bác cần dùng bao nhiêu ki-lô-gam phân này?',
            'Suppose a garden needs 3 kg of K₂O. The farmer has fertiliser labelled NPK 16-8-12. How many kilograms of this fertiliser are needed?',
            [
              o('37,5 kg', '37.5 kg', 'Số này tính theo số ở giữa, là phần trăm P₂O₅. Con xem K₂O đứng thứ mấy trên nhãn.', 'This uses the middle number, which is the percentage of P₂O₅. Check where K₂O stands on the label.'),
              o('25 kg', '25 kg', 'K₂O chiếm 12% khối lượng phân, nên lấy 3 chia cho 12%.', 'K₂O makes up 12% of the mass, so divide 3 by 12%.', true),
              o('18,75 kg', '18.75 kg', 'Số này tính theo số đầu tiên, là phần trăm N. Con xem K₂O đứng thứ mấy trên nhãn.', 'This uses the first number, which is the percentage of N. Check where K₂O stands on the label.'),
              o('0,36 kg', '0.36 kg', 'Số này còn nhỏ hơn 3 kg K₂O cần có. Khối lượng phân phải lớn hơn khối lượng K₂O trong đó.', 'This is even less than the 3 kg of K₂O needed. The fertiliser must weigh more than the K₂O inside it.')
            ],
            'Số thứ ba là phần trăm K₂O. Khối lượng phân là 3 : 12% = 3 : 0,12 = 25 kg. Việc cân và bón phân là của người lớn.',
            'The third number is the percentage of K₂O. The fertiliser needed is 3 ÷ 12% = 3 ÷ 0.12 = 25 kg. Adults weigh and spread fertiliser.')
        }
      ]
    },
    /* ══════════ PHẦN CHÍNH: LÍ (8 câu) ══════════ */
    {
      title: { vi: 'Phần chính · Vật lí (Chương III–IV)', en: 'Main part · Physics (Chapters III–IV)' },
      recap: [
        { vi: 'Khối lượng riêng **D = m/V**. Áp suất **p = F/S**, với F tính bằng N, S bằng m² và p bằng Pa.', en: 'Density **D = m/V**. Pressure **p = F/S**, with F in N, S in m² and p in Pa.' },
        { vi: 'Lực đẩy Archimedes **F_A = d · V**, trong đó V là thể tích phần chìm trong chất lỏng.', en: 'Archimedes’ buoyant force **F_A = d · V**, where V is the volume under the liquid.' },
        { vi: 'Moment lực **M = F · d**. Đòn bẩy cân bằng khi hai moment ngược chiều bằng nhau.', en: 'Moment **M = F · d**. A lever balances when the two opposite moments are equal.' }
      ],
      items: [
        {
          review: 'p8-density',
          question: q('k8-l-1', 'compute',
            'Đồ thị cho khối lượng theo thể tích của hai chất A và B (số giả sử). Một khối đặc 50 cm³ làm bằng chất A nặng bao nhiêu?',
            'The graph shows mass against volume for substances A and B (made-up values). What is the mass of a solid 50 cm³ block of A?',
            [
              o('75 g', '75 g', 'Số này tính theo đường B. Con xem lại nhãn ở cuối mỗi đường.', 'This uses line B. Check the label at the end of each line.'),
              o('120 g', '120 g', 'Số này ứng với 40 cm³, là chỗ đường A dừng lại trên hình. Khối của đề to hơn.', 'This is for 40 cm³, where line A ends in the picture. The block in the question is bigger.'),
              o('150 g', '150 g', 'Tìm khối lượng riêng từ đường A, rồi nhân với 50 cm³.', 'Find the density from line A, then multiply by 50 cm³.', true),
              o('170 g', '170 g', 'Số này do cộng thêm 50 vào 120. Con tìm xem mỗi cm³ chất A nặng bao nhiêu gam.', 'This adds 50 to 120. Find how many grams each cm³ of A has.')
            ],
            'Đường A cho 40 cm³ nặng 120 g, nên D = 120 / 40 = 3 g/cm³. Khối 50 cm³ nặng 3 × 50 = 150 g.',
            'Line A gives 120 g for 40 cm³, so D = 120 / 40 = 3 g/cm³. A 50 cm³ block has a mass of 3 × 50 = 150 g.',
            figDensity)
        },
        {
          review: 'p8-pressure',
          question: q('k8-l-2', 'what-if',
            'Xe tải chở thêm hàng nên áp lực lên đường gấp 3 lần lúc trước. Giả sử tổng diện tích bánh xe chạm đường cũng tăng, gấp 2 lần. Áp suất lên mặt đường thay đổi thế nào?',
            'A lorry takes on more cargo, so its force on the road becomes 3 times as large. Suppose the total tyre contact area also grows to 2 times. How does the pressure on the road change?',
            [
              o('Gấp 1,5 lần', '1.5 times as large', 'F gấp 3 và S gấp 2, nên F : S gấp 3 : 2.', 'F is 3 times and S is 2 times, so F ÷ S is 3 ÷ 2 times.', true),
              o('Gấp 6 lần', '6 times as large', 'Số này do nhân 3 với 2. Con nhớ áp suất là lực ép chia cho diện tích.', 'This multiplies 3 by 2. Remember that pressure is force divided by area.'),
              o('Gấp 3 lần', '3 times as large', 'Cách này mới xét áp lực. Con xét thêm diện tích bị ép cũng tăng.', 'This looks only at the force. Include the larger contact area as well.'),
              o('Giảm một nửa', 'Half as large', 'Cách này mới xét diện tích. Con xét thêm áp lực cũng tăng.', 'This looks only at the area. Include the larger force as well.')
            ],
            'p = F/S. Áp lực gấp 3, diện tích gấp 2 thì áp suất gấp 3 : 2 = 1,5 lần.',
            'p = F/S. With 3 times the force on 2 times the area, the pressure is 3 ÷ 2 = 1.5 times as large.')
        },
        {
          review: 'p8-pressure',
          question: q('k8-l-3', 'what-if',
            'Hai thùng đặt yên trên sàn ngang. Thùng A nặng gấp đôi thùng B. Thùng nào gây áp suất lên sàn lớn hơn?',
            'Two boxes stand still on a level floor. Box A weighs twice as much as box B. Which box puts more pressure on the floor?',
            [
              o('Thùng A, vì ép xuống mạnh hơn', 'Box A, because it pushes down harder', 'Lực ép lớn hơn chưa chắc áp suất lớn hơn. Con xem công thức còn đại lượng nào nữa.', 'A bigger force does not always mean a bigger pressure. See what else is in the formula.'),
              o('Thùng B, vì thùng nhẹ thì đáy nhỏ', 'Box B, because light boxes have small bases', 'Đề không cho biết đáy thùng B to hay nhỏ. Con đừng tự thêm dữ kiện.', 'The question does not say how big the base of B is. Do not add your own facts.'),
              o('Bằng nhau, vì cùng đặt trên một sàn', 'The same, because they share one floor', 'Cùng một mặt sàn không làm áp suất bằng nhau. Con viết p = F/S cho từng thùng.', 'Sharing a floor does not make the pressures equal. Write p = F/S for each box.'),
              o('Chưa biết, vì thiếu diện tích đáy', 'Not known, because the base areas are missing', 'Có F mà chưa có S thì chưa so được F : S.', 'With F but no S, you cannot compare F ÷ S.', true)
            ],
            'Áp suất p = F/S cần cả áp lực và diện tích bị ép. Ví dụ đáy thùng A rộng gấp ba đáy thùng B thì A lại gây áp suất nhỏ hơn.',
            'Pressure p = F/S needs both force and area. For example, if the base of A is three times as large as that of B, then A gives less pressure.')
        },
        {
          review: 'p8-fluid-pressure',
          question: q('k8-l-4', 'explain',
            'Hai bình nước để hở đặt trên cùng mặt bàn như hình. Áp suất do nước gây ra tại ba điểm A, B, C so với nhau thế nào?',
            'Two open containers of water stand on the same table, as shown. How do the water pressures at points A, B and C compare?',
            [
              o('A và C bằng nhau, B nhỏ nhất', 'A and C are equal, B is the lowest', 'Cách này so độ cao tới mặt bàn. Con đo từ mặt nước của mỗi bình xuống từng điểm.', 'This compares heights above the table. Measure down from the water surface in each container.'),
              o('A và B bằng nhau, C lớn nhất', 'A and B are equal, C is the highest', 'A và B cùng cách mặt nước 40 cm, còn C sâu hơn.', 'A and B are both 40 cm below the surface, while C is deeper.', true),
              o('B và C bằng nhau, A lớn nhất', 'B and C are equal, A is the highest', 'Bình rộng chứa nhiều nước hơn, nhưng áp suất nước phụ thuộc độ sâu. Con so ba độ sâu.', 'The wide container holds more water, but water pressure depends on depth. Compare the three depths.'),
              o('Ba điểm A, B, C đều bằng nhau', 'All three points are equal', 'Cùng là nước nhưng ba điểm không ở cùng độ sâu. Con đọc lại các số đo trong hình.', 'It is all water, but the three points are not at the same depth. Read the measurements again.')
            ],
            'Trong cùng một chất lỏng đứng yên, càng sâu thì áp suất càng lớn, bình rộng hay hẹp không quan trọng. A và B ở độ sâu 40 cm, C ở độ sâu 60 cm.',
            'In the same still liquid, pressure grows with depth, and the width of the container does not matter. A and B are 40 cm deep, and C is 60 cm deep.',
            figDepth)
        },
        {
          review: 'p8-fluid-pressure',
          question: q('k8-l-5', 'real-world',
            'Uống hết sữa trong hộp giấy, con hút thêm một hơi thì vỏ hộp bẹp vào. Vì sao?',
            'You finish a carton of milk and suck once more on the straw. The carton caves in. Why?',
            [
              o('Không khí bên ngoài ép vỏ hộp vào', 'The air outside presses the carton in', 'Hút bớt khí thì áp suất trong hộp nhỏ hơn áp suất khí quyển.', 'Sucking out air makes the pressure inside lower than atmospheric pressure.', true),
              o('Khí còn lại trong hộp kéo vỏ hộp vào', 'The air left inside pulls the carton in', 'Chất khí chỉ đẩy ra thành hộp chứ không kéo vào. Con so áp suất ở hai phía của vỏ hộp.', 'A gas only pushes on the walls, it does not pull. Compare the pressures on the two sides of the carton.'),
              o('Miệng con hút trực tiếp vào vỏ hộp', 'Your mouth sucks directly on the carton', 'Miệng chỉ chạm ống hút, nên chỉ lấy bớt khí ra. Con tìm xem vật gì đang chạm khắp mặt ngoài hộp.', 'Your mouth touches only the straw, so it just removes air. What touches the whole outside of the carton?'),
              o('Vỏ hộp nhẹ đi nên tự co lại', 'The carton gets lighter and shrinks', 'Hộp rỗng để yên vẫn phồng như cũ. Con xem việc hút đã làm thay đổi gì bên trong hộp.', 'An empty carton left alone keeps its shape. What did sucking change inside it?')
            ],
            'Khí quyển ép lên hộp từ mọi phía. Khi khí bên trong bớt đi, áp suất bên trong nhỏ hơn bên ngoài nên vỏ hộp bị ép bẹp.',
            'The atmosphere presses on the carton from all sides. With less air inside, the inside pressure is lower than outside, so the carton is crushed.')
        },
        {
          review: 'p8-buoyancy',
          question: q('k8-l-6', 'explain',
            'Ba quả cầu cùng thể tích nằm yên trong nước như hình. Lực đẩy Archimedes lên ba quả so với nhau thế nào?',
            'Three balls of equal volume are at rest in water, as shown. How do the buoyant forces on them compare?',
            [
              o('Quả 1 lớn nhất, quả 2 và 3 bằng nhau', 'Ball 1 has the most, 2 and 3 are equal', 'Quả 1 nổi vì nhẹ, chưa phải vì được đẩy mạnh nhất. Con so thể tích phần chìm.', 'Ball 1 floats because it is light, not because it gets the biggest push. Compare the volumes under water.'),
              o('Quả 3 lớn nhất, rồi tới quả 2 và quả 1', 'Ball 3 has the most, then 2, then 1', 'Độ sâu làm áp suất tăng, nhưng F_A = d · V không có độ sâu. Con xem phần chìm của quả 2 và quả 3.', 'Depth raises the pressure, but F_A = d · V has no depth in it. Compare how much of balls 2 and 3 is under water.'),
              o('Cả ba quả bằng nhau, vì cùng thể tích', 'All three are equal, as volumes match', 'V trong công thức là thể tích phần chìm, chưa chắc là cả quả cầu. Con nhìn lại quả 1.', 'V in the formula is the volume under water, which may not be the whole ball. Look at ball 1 again.'),
              o('Quả 1 nhỏ nhất, quả 2 và 3 bằng nhau', 'Ball 1 has the least, 2 and 3 are equal', 'Quả 1 chỉ chìm một nửa, hai quả kia chìm hẳn.', 'Ball 1 is only half under water, while the other two are fully under.', true)
            ],
            'F_A = d · V với V là thể tích phần chìm. Quả 2 và quả 3 chìm hẳn nên V bằng nhau, quả 1 chỉ chìm một nửa nên lực đẩy bằng một nửa.',
            'F_A = d · V, where V is the volume under water. Balls 2 and 3 are fully under, so V is the same. Ball 1 is half under, so its buoyant force is half as large.',
            figBalls)
        },
        {
          review: 'p8-lever',
          question: q('k8-l-7', 'compute',
            'Thanh rất nhẹ trong hình đang nằm ngang cân bằng, hai lực đều vuông góc với thanh. Lực F lớn bao nhiêu?',
            'The very light bar in the picture is level and balanced. Both forces are at right angles to it. How large is force F?',
            [
              o('22,5 N', '22.5 N', 'Số này do nhân 15 với 60 : 40. Tay đòn bên F dài hơn, vậy F cần lớn hơn hay nhỏ hơn 15 N?', 'This multiplies 15 by 60 ÷ 40. F has the longer arm, so should it be larger or smaller than 15 N?'),
              o('10 N', '10 N', 'Moment hai bên bằng nhau, nên F · 0,6 bằng 15 · 0,4.', 'The two moments are equal, so F × 0.6 equals 15 × 0.4.', true),
              o('15 N', '15 N', 'Cách này cho hai lực bằng nhau, chỉ đúng khi hai cánh tay đòn bằng nhau. Con so hai khoảng cách tới O.', 'This makes the forces equal, which works only for equal arms. Compare the two distances to O.'),
              o('6 N', '6 N', 'Số này là moment bên trái, đơn vị N·m. Con chia tiếp cho cánh tay đòn của F.', 'This is the left moment, in N·m. Now divide it by the arm of F.')
            ],
            'Bên trái: 15 · 0,4 = 6 N·m. Bên phải: F · 0,6 = 6 N·m, nên F = 6 : 0,6 = 10 N.',
            'Left side: 15 × 0.4 = 6 N·m. Right side: F × 0.6 = 6 N·m, so F = 6 ÷ 0.6 = 10 N.',
            figLever)
        },
        {
          review: 'p8-lever',
          question: q('k8-l-8', 'real-world',
            'Con dùng kéo cắt một miếng bìa cứng. Đặt bìa và tay cầm ở đâu thì cắt nhẹ tay nhất?',
            'You cut a piece of stiff card with scissors. Where should the card and your hand be to cut with the least effort?',
            [
              o('Bìa ở mũi kéo, tay ở cuối cán', 'Card at the tip, hand at the handle end', 'Bìa ở xa chốt nên lực cản có cánh tay đòn dài. Con thử dời miếng bìa.', 'The card is far from the pivot, so its force has a long arm. Try moving the card.'),
              o('Bìa ở mũi kéo, tay ở gần chốt', 'Card at the tip, hand near the pivot', 'Cách này nặng tay nhất, vì tay có cánh tay đòn ngắn còn bìa có cánh tay đòn dài. Con đổi cả hai.', 'This is the hardest way: your hand has a short arm and the card a long one. Change both.'),
              o('Bìa ở sát chốt, tay ở cuối cán', 'Card by the pivot, hand at the handle end', 'Bìa có cánh tay đòn ngắn, tay có cánh tay đòn dài.', 'The card has a short arm and your hand has a long arm.', true),
              o('Bìa ở sát chốt, tay ở gần chốt', 'Card by the pivot, hand near the pivot', 'Chỗ đặt bìa thì ổn, nhưng tay ở gần chốt nên cánh tay đòn ngắn. Con thử dời tay.', 'The card is well placed, but your hand is near the pivot and has a short arm. Try moving your hand.')
            ],
            'Chốt kéo là điểm tựa. Tay ở xa chốt, bìa ở gần chốt thì chỉ cần lực nhỏ cũng tạo đủ moment để cắt. Con cắt chậm và giữ ngón tay xa lưỡi kéo.',
            'The screw is the pivot. With your hand far from it and the card close to it, a small force gives enough moment to cut. Cut slowly and keep fingers away from the blades.')
        }
      ]
    },
    /* ══════════ TUỲ CHỌN: ĐIỆN (4 câu) ══════════ */
    {
      title: { vi: 'Ôn thêm · Điện (Chương V)', en: 'Optional · Electricity (Chapter V)' },
      optional: true,
      optionalLabel: { vi: 'Thêm 4 câu Điện (Chương V) nếu trường con đã dạy ở học kì 1', en: 'Add 4 electricity questions (Chapter V) if your school taught them in semester 1' },
      recap: [
        { vi: 'Hai vật nhiễm điện cùng dấu thì đẩy nhau, khác dấu thì hút nhau.', en: 'Charged objects with like charges repel. Those with unlike charges attract.' },
        { vi: 'Mạch kín có nguồn điện mới có dòng điện. Vôn kế đo hiệu điện thế, ampe kế đo cường độ dòng điện.', en: 'Current flows only in a closed circuit with a source. A voltmeter measures voltage and an ammeter measures current.' }
      ],
      items: [
        {
          review: 'p8-charges',
          question: q('k8-d-1', 'explain',
            'Ba quả cầu nhẹ A, B, C đều đã nhiễm điện. A đẩy B, còn B hút C. Biết A nhiễm điện âm. Quả C nhiễm điện gì?',
            'Three light balls A, B and C are all charged. A repels B, and B attracts C. A is negative. What is the charge on C?',
            [
              o('Âm, vì C cùng dấu với A', 'Negative, because C is like A', 'Cách này bỏ qua việc B hút C. Con tìm dấu của B trước, rồi mới tới C.', 'This skips the fact that B attracts C. Find the sign of B first, then C.'),
              o('Âm, vì C bị quả B hút lại', 'Negative, because B attracts C', 'Hai vật cùng nhiễm điện mà hút nhau thì cùng dấu hay khác dấu? Con xem B mang dấu gì.', 'If two charged objects attract, are the charges like or unlike? Check the sign of B.'),
              o('Dương, vì C khác dấu với B', 'Positive, because C is unlike B', 'A đẩy B nên B cũng âm. B hút C nên C khác dấu với B.', 'A repels B, so B is negative too. B attracts C, so C is unlike B.', true),
              o('Chưa biết, vì chưa thử A với C', 'Not known, as A and C are untested', 'Không cần thử A với C. Hai kết quả đã cho đủ để suy ra lần lượt dấu của B rồi của C.', 'You do not need to test A with C. The two results give the sign of B, then of C.')
            ],
            'A âm và đẩy B nên B âm. Cả ba đều nhiễm điện, B hút C nên C khác dấu với B, tức là C nhiễm điện dương.',
            'A is negative and repels B, so B is negative. All three are charged and B attracts C, so C is unlike B, which makes C positive.')
        },
        {
          review: 'p8-circuits',
          question: q('k8-d-2', 'explain',
            'Một pin, một bóng đèn và hai công tắc K₁, K₂ nằm trên cùng một vòng dây. K₁ đang đóng, K₂ đang mở nên đèn tắt. Làm cách nào thì đèn sáng?',
            'A battery, a bulb and two switches K₁ and K₂ are in one single loop. K₁ is closed and K₂ is open, so the bulb is off. What makes the bulb light up?',
            [
              o('Đóng K₂, để nguyên K₁', 'Close K₂, leave K₁ as it is', 'Đóng nốt chỗ hở thì cả vòng dây kín.', 'Closing the last gap completes the loop.', true),
              o('Mở K₁, để nguyên K₂', 'Open K₁, leave K₂ as it is', 'Cách này làm mạch hở ở cả hai chỗ. Con xem công tắc đóng hay mở thì dòng điện đi qua được.', 'This leaves two gaps in the circuit. Does current pass through an open or a closed switch?'),
              o('Mở K₁ rồi đóng K₂', 'Open K₁, then close K₂', 'Cách này chỉ dời chỗ hở từ K₂ sang K₁. Cả vòng dây phải kín.', 'This only moves the gap from K₂ to K₁. The whole loop must be closed.'),
              o('Đảo hai cực của pin', 'Turn the battery round', 'Đảo pin chỉ đổi chiều dòng điện, còn chỗ hở vẫn hở. Con tìm chỗ hở trong vòng dây.', 'Turning the battery only reverses the current. The gap is still there. Find the gap in the loop.')
            ],
            'Trên một vòng dây, chỉ một chỗ hở là đèn tắt. Phải đóng cả hai công tắc. Con chỉ lắp mạch pin cùng bố mẹ hoặc thầy cô.',
            'In a single loop, one gap is enough to turn the bulb off. Both switches must be closed. Only build battery circuits with a parent or teacher.')
        },
        {
          review: 'p8-current-effects',
          question: q('k8-d-3', 'real-world',
            'Ở bệnh viện, kĩ thuật viên dùng máy cho dòng điện rất nhỏ chạy qua cơ để cơ co nhẹ, giúp người bệnh tập phục hồi. Máy này dùng tác dụng nào của dòng điện?',
            'In hospital, a trained technician uses a machine that sends a very small current through a muscle. The muscle twitches gently and helps the patient recover. Which effect of current is this?',
            [
              o('Tác dụng nhiệt', 'Heating effect', 'Tác dụng này làm vật nóng lên, như ở bàn là. Đề nói cơ co lại.', 'This effect makes things hot, as in an iron. The question says the muscle twitches.'),
              o('Tác dụng hoá học', 'Chemical effect', 'Tác dụng này làm chất tách ra khỏi dung dịch, như khi mạ điện. Con xem dòng điện tác động lên đâu.', 'This effect separates substances from a solution, as in plating. See what the current acts on here.'),
              o('Tác dụng phát sáng', 'Lighting effect', 'Tác dụng này làm đèn sáng. Con xem máy đang làm thay đổi bộ phận nào của cơ thể.', 'This effect makes lamps glow. See which part of the body the machine changes.'),
              o('Tác dụng sinh lí', 'Physiological effect', 'Dòng điện tác động lên cơ của người bệnh.', 'The current acts on the patient’s muscle.', true)
            ],
            'Dòng điện làm cơ co là tác dụng sinh lí. Chỉ nhân viên y tế được đào tạo mới dùng máy này. Con không bao giờ cho dòng điện chạy qua cơ thể mình.',
            'When current makes a muscle twitch, that is the physiological effect. Only trained medical staff use this machine. Never let a current pass through your own body.')
        },
        {
          review: 'p8-meters',
          question: q('k8-d-4', 'explain',
            'Con và thầy cô dùng vôn kế đo một bộ pin. Kim chỉ như trong hình. Hiệu điện thế đo được là bao nhiêu?',
            'You and your teacher measure a battery with a voltmeter. The needle is as shown. What is the voltage?',
            [
              o('1,4 V', '1.4 V', 'Số này coi mỗi khoảng là 0,1 V. Con đếm xem từ số 1 tới số 2 có mấy khoảng.', 'This treats each space as 0.1 V. Count the spaces between 1 and 2.'),
              o('1,8 V', '1.8 V', 'Mỗi khoảng là 0,2 V, kim ở vạch thứ tư sau số 1.', 'Each space is 0.2 V, and the needle is on the fourth mark after 1.', true),
              o('2,2 V', '2.2 V', 'Kim chưa tới số 2. Con đếm từ số 1 theo chiều số tăng dần.', 'The needle has not reached 2. Count from 1 in the direction of increasing numbers.'),
              o('9 V', '9 V', 'Số này là số khoảng đếm từ 0. Con tìm xem mỗi khoảng ứng với bao nhiêu vôn.', 'This is the number of spaces counted from 0. Find how many volts each space stands for.')
            ],
            'Từ 1 tới 2 có 5 khoảng, nên mỗi khoảng là 1 : 5 = 0,2 V. Kim ở 1 + 4 × 0,2 = 1,8 V. Con chỉ đo với pin, không bao giờ thử ở ổ cắm 220 V.',
            'There are 5 spaces from 1 to 2, so each space is 1 ÷ 5 = 0.2 V. The needle is at 1 + 4 × 0.2 = 1.8 V. Only measure batteries, never a 220 V socket.',
            figMeter)
        }
      ]
    },
    /* ══════════ TUỲ CHỌN: CƠ THỂ NGƯỜI (4 câu) ══════════ */
    {
      title: { vi: 'Ôn thêm · Cơ thể người (Chương VII)', en: 'Optional · The human body (Chapter VII)' },
      optional: true,
      optionalLabel: { vi: 'Thêm 4 câu Cơ thể người (Chương VII) nếu trường con đã dạy ở học kì 1', en: 'Add 4 human body questions (Chapter VII) if your school taught them in semester 1' },
      recap: [
        { vi: 'Cơ chỉ kéo được xương chứ không đẩy, nên quanh khớp luôn cần cặp cơ làm việc ngược nhau.', en: 'Muscles can only pull bones, not push them, so each joint needs a pair of muscles working against each other.' },
        { vi: 'Tĩnh mạch đưa máu về tâm nhĩ, còn tâm thất bơm máu ra động mạch.', en: 'Veins bring blood back to the atria, and the ventricles pump it out into arteries.' }
      ],
      items: [
        {
          review: 'b8-movement',
          question: q('k8-s-1', 'explain',
            'Khi chống đẩy, lúc nâng người lên thì khuỷu tay duỗi thẳng ra. Hai cơ ở cánh tay trên làm việc thế nào?',
            'In a push-up, your elbows straighten as you rise. What do the two muscles of the upper arm do?',
            [
              o('Cơ trước co, cơ sau dãn', 'Front contracts, back relaxes', 'Cách này làm khuỷu tay gập lại. Con xem lúc nâng người thì khuỷu gập hay duỗi.', 'This bends the elbow. Does the elbow bend or straighten as you rise?'),
              o('Cả hai cơ cùng dãn ra', 'Both muscles relax', 'Cả hai cơ dãn thì không có lực kéo xương. Con tìm cơ nào phải kéo để tay duỗi.', 'If both relax, nothing pulls the bone. Find which muscle must pull to straighten the arm.'),
              o('Cơ trước đẩy, cơ sau kéo', 'Front pushes, back pulls', 'Cơ không đẩy được xương. Con xét từng cơ xem đang co hay đang dãn.', 'A muscle cannot push a bone. For each muscle, ask if it contracts or relaxes.'),
              o('Cơ sau co, cơ trước dãn', 'Back contracts, front relaxes', 'Cơ sau cánh tay co ngắn lại, kéo cẳng tay duỗi thẳng.', 'The back muscle shortens and pulls the forearm straight.', true)
            ],
            'Muốn duỗi khuỷu tay thì cơ sau co lại, kéo xương cẳng tay, còn cơ trước dãn ra. Khi tập mà đau nhói, con dừng lại và báo người lớn.',
            'To straighten the elbow, the back muscle contracts and pulls the forearm bone while the front one relaxes. If you feel a sharp pain while exercising, stop and tell an adult.')
        },
        {
          review: 'b8-digestion',
          question: q('k8-s-2', 'explain',
            'Một chất trong thức ăn qua miệng vẫn chưa bị enzyme cắt. Tới dạ dày, chất này bị cắt một phần, rồi được cắt xong ở ruột non. Đó là chất nào?',
            'One food substance is not cut by enzymes in the mouth. It is partly cut in the stomach and finished in the small intestine. Which substance is it?',
            [
              o('Tinh bột', 'Starch', 'Chất này đã bị enzyme trong nước bọt cắt một phần ngay ở miệng. Con tìm chất bắt đầu biến đổi ở dạ dày.', 'Enzymes in saliva already cut some of this in the mouth. Find the one that starts to change in the stomach.'),
              o('Protein', 'Protein', 'Enzyme của dịch vị bắt đầu cắt chất này ở dạ dày.', 'Enzymes in gastric juice start to cut it in the stomach.', true),
              o('Lipid', 'Lipids', 'Chất này gần như không đổi cho tới ruột non, nơi có dịch mật. Con tìm chất đổi sớm hơn một chặng.', 'This hardly changes until the small intestine, where there is bile. Find the one that changes one stage earlier.'),
              o('Chất xơ', 'Fibre', 'Chất này không bị enzyme của người cắt, nên đi tới ruột già rồi ra ngoài. Con tìm chất được cắt xong ở ruột non.', 'Human enzymes do not cut this, so it goes on to the large intestine and out. Find the one finished in the small intestine.')
            ],
            'Protein bắt đầu bị cắt ở dạ dày nhờ enzyme của dịch vị, rồi thành amino acid ở ruột non.',
            'Protein starts to be cut in the stomach by enzymes in gastric juice, then becomes amino acids in the small intestine.')
        },
        {
          review: 'b8-circulation',
          question: q('k8-s-3', 'real-world',
            'Y tá tiêm thuốc vào tĩnh mạch ở cánh tay một người bệnh. Thuốc theo máu tới ngăn nào của tim đầu tiên?',
            'A nurse injects medicine into a vein in a patient’s arm. Which chamber of the heart does it reach first?',
            [
              o('Tâm nhĩ phải', 'Right atrium', 'Máu từ các cơ quan theo tĩnh mạch chủ về ngăn này.', 'Blood from the body returns to this chamber through the main vein.', true),
              o('Tâm nhĩ trái', 'Left atrium', 'Ngăn này nhận máu từ phổi về. Con xem máu ở cánh tay đã qua phổi chưa.', 'This chamber receives blood from the lungs. Has blood from the arm been to the lungs yet?'),
              o('Tâm thất phải', 'Right ventricle', 'Máu có tới ngăn này, nhưng còn qua một ngăn khác trước. Con nhớ lại ngăn nào nhận máu từ tĩnh mạch.', 'Blood does get here, but passes another chamber first. Which kind of chamber receives blood from veins?'),
              o('Tâm thất trái', 'Left ventricle', 'Ngăn này bơm máu đi khắp cơ thể, chứ không nhận máu từ tĩnh mạch. Con lần theo chiều máu về tim.', 'This chamber pumps blood out to the body, it does not receive it from veins. Follow the blood back to the heart.')
            ],
            'Tĩnh mạch tay dẫn về tĩnh mạch chủ rồi vào tâm nhĩ phải. Từ đó máu xuống tâm thất phải, lên phổi rồi mới sang nửa trái. Chỉ nhân viên y tế được tiêm.',
            'Arm veins lead to the main vein and into the right atrium. From there blood goes to the right ventricle and the lungs before the left side. Only medical staff may give injections.')
        },
        {
          review: 'b8-breathing',
          question: q('k8-s-4', 'explain',
            'Mặc áo bó rất chặt quanh ngực và bụng thì khó hít một hơi thật sâu. Vì sao?',
            'Wearing something very tight around your chest and belly makes it hard to take a deep breath. Why?',
            [
              o('Không khí khó đi qua lớp vải để vào phổi', 'Air cannot easily pass through the cloth into the lungs', 'Không khí vào phổi qua mũi, không đi xuyên qua ngực. Con xem lồng ngực phải làm gì khi hít vào.', 'Air reaches the lungs through the nose, not through the chest. What must the chest do as you breathe in?'),
              o('Cơ của phổi bị ép nên không tự phồng lên', 'The lung muscles are squeezed and cannot inflate', 'Phổi không có cơ. Con tìm xem bộ phận nào làm phổi nở theo.', 'Lungs have no muscles. Find what makes the lungs expand.'),
              o('Lồng ngực khó rộng ra nên phổi nở được ít', 'The chest can hardly widen, so the lungs expand less', 'Phổi chỉ nở khi lồng ngực rộng ra.', 'The lungs expand only when the chest gets wider.', true),
              o('Phế nang bị ép nên không còn khí oxygen', 'The air sacs are squeezed and have no oxygen left', 'Phế nang vẫn còn khí chứa oxygen. Con xem lại việc xảy ra với lồng ngực lúc hít vào.', 'The air sacs still hold air with oxygen. Review what happens to the chest as you breathe in.')
            ],
            'Khi hít vào, cơ hoành hạ xuống, xương sườn nâng lên, lồng ngực rộng ra và phổi nở theo. Áo bó chặt cản việc đó. Thấy khó thở thì con nới áo và báo ngay người lớn.',
            'When you breathe in, the diaphragm moves down, the ribs lift, the chest widens and the lungs follow. Tight clothes get in the way. If you find it hard to breathe, loosen them and tell an adult at once.')
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      review: ['c8-conservation', 'c8-stoichiometry', 'c8-solutions'],
      prompt: {
        vi: '**Bài 1** (1 điểm). Trong phòng thí nghiệm, thầy cô cho 2,7 g nhôm (Al = 27) phản ứng vừa hết với 250 mL dung dịch HCl, tạo ra AlCl₃ và khí H₂.\na) Lập phương trình hoá học.\nb) Tính thể tích khí H₂ theo lí thuyết ở 25 °C, 1 bar.\nc) Tính nồng độ mol của dung dịch HCl.\nd) Khi thu khí, một ít H₂ bị thoát ra ngoài nên chỉ thu được 2,9748 L. Hiệu suất thu khí là bao nhiêu phần trăm?',
        en: '**Problem 1** (1 pt). In the lab, the teacher lets 2.7 g of aluminium (Al = 27) react exactly with 250 mL of HCl solution, forming AlCl₃ and H₂ gas.\na) Write the balanced equation.\nb) Find the theoretical volume of H₂ at 25 °C and 1 bar.\nc) Find the molar concentration of the HCl solution.\nd) Some H₂ escapes during collection, so only 2.9748 L is collected. What is the percentage yield of collected gas?'
      },
      solution: {
        vi: '• a) 2Al + 6HCl → 2AlCl₃ + 3H₂ (0,25 điểm)\n' +
            '• b) n(Al) = 2,7 / 27 = 0,1 mol. Tỉ lệ Al : H₂ = 2 : 3 nên n(H₂) = 0,1 × 3 / 2 = 0,15 mol. V = 0,15 × 24,79 = **3,7185 L** (0,25 điểm)\n' +
            '• c) Tỉ lệ Al : HCl = 2 : 6 nên n(HCl) = 0,1 × 3 = 0,3 mol. Đổi 250 mL = 0,25 L. C_M = 0,3 / 0,25 = **1,2 M** (0,25 điểm)\n' +
            '• d) H = 2,9748 / 3,7185 × 100% = **80%** (0,25 điểm)\n' +
            '• An toàn: acid ăn da và khí H₂ dễ cháy nổ, nên chỉ thầy cô làm thí nghiệm này.\n' +
            '• Xem lại các bài: Tính theo phương trình hoá học, Dung dịch và nồng độ.',
        en: '• a) 2Al + 6HCl → 2AlCl₃ + 3H₂ (0.25 pts)\n' +
            '• b) n(Al) = 2.7 / 27 = 0.1 mol. The ratio Al : H₂ is 2 : 3, so n(H₂) = 0.1 × 3 / 2 = 0.15 mol. V = 0.15 × 24.79 = **3.7185 L** (0.25 pts)\n' +
            '• c) The ratio Al : HCl is 2 : 6, so n(HCl) = 0.1 × 3 = 0.3 mol. 250 mL = 0.25 L. C_M = 0.3 / 0.25 = **1.2 M** (0.25 pts)\n' +
            '• d) Yield = 2.9748 / 3.7185 × 100% = **80%** (0.25 pts)\n' +
            '• Safety: acid burns skin and H₂ can catch fire or explode, so only the teacher does this experiment.\n' +
            '• Lessons to review: Calculating with chemical equations, Solutions and concentration.'
      }
    },
    {
      id: 'w2',
      review: ['p8-density', 'p8-pressure', 'p8-buoyancy'],
      prompt: {
        vi: '**Bài 2** (1 điểm). Một khối thuỷ tinh đặc hình hộp có ba cạnh 10 cm, 6 cm, 5 cm, nặng 0,75 kg. Lấy g ≈ 10 N/kg, trọng lượng riêng của nước là 10 000 N/m³.\na) Tính khối lượng riêng của thuỷ tinh theo kg/m³.\nb) Đặt khối lên bàn ngang bằng mặt lớn nhất. Tính áp suất khối gây lên bàn.\nc) Treo khối vào lực kế rồi nhúng chìm hẳn trong nước, không chạm đáy. Lực kế chỉ bao nhiêu?',
        en: '**Problem 2** (1 pt). A solid glass block has edges of 10 cm, 6 cm and 5 cm and a mass of 0.75 kg. Take g ≈ 10 N/kg and the weight of water per unit volume as 10,000 N/m³.\na) Find the density of the glass in kg/m³.\nb) The block rests on a level table on its largest face. Find its pressure on the table.\nc) The block hangs from a spring balance and is fully under water without touching the bottom. What does the balance read?'
      },
      solution: {
        vi: '• a) V = 10 × 6 × 5 = 300 cm³ = 0,0003 m³. D = m / V = 0,75 / 0,0003 = **2500 kg/m³** (0,25 điểm)\n' +
            '• b) Áp lực bằng trọng lượng: F = 0,75 × 10 = 7,5 N. Mặt lớn nhất có S = 10 × 6 = 60 cm² = 0,006 m². p = 7,5 / 0,006 = **1250 Pa** (0,25 điểm)\n' +
            '• c) Lực đẩy Archimedes: F_A = d · V = 10 000 × 0,0003 = **3 N** (0,25 điểm)\n' +
            '• Lực kế chỉ 7,5 − 3 = **4,5 N** (0,25 điểm)\n' +
            '• Xem lại các bài: Khối lượng riêng, Áp suất trên một bề mặt, Lực đẩy Archimedes.',
        en: '• a) V = 10 × 6 × 5 = 300 cm³ = 0.0003 m³. D = m / V = 0.75 / 0.0003 = **2500 kg/m³** (0.25 pts)\n' +
            '• b) The force equals the weight: F = 0.75 × 10 = 7.5 N. The largest face has S = 10 × 6 = 60 cm² = 0.006 m². p = 7.5 / 0.006 = **1250 Pa** (0.25 pts)\n' +
            '• c) Buoyant force: F_A = d · V = 10,000 × 0.0003 = **3 N** (0.25 pts)\n' +
            '• The balance reads 7.5 − 3 = **4.5 N** (0.25 pts)\n' +
            '• Lessons to review: Density, Pressure on a surface, Archimedes’ buoyant force.'
      }
    },
    {
      id: 'w3',
      review: ['c8-reactions', 'c8-salts', 'c8-reaction-rate', 'c8-acids-bases'],
      prompt: {
        vi: '**Bài 3** (1 điểm). Đáy ấm đun nước lâu ngày có lớp cặn trắng, chủ yếu là CaCO₃. Mẹ rút điện, chờ ấm nguội rồi đổ giấm vào. Cặn sủi bọt và tan dần.\na) Đây là biến đổi vật lí hay hoá học? Bọt khí là khí gì? Giải thích.\nb) Vì sao dùng giấm hơi ấm thì cặn tan nhanh hơn dùng giấm lạnh?\nc) Một bạn muốn đổ thêm nước tẩy vào cùng giấm cho sạch hơn. Con khuyên bạn thế nào?',
        en: '**Problem 3** (1 pt). An old kettle has a white layer at the bottom, mostly CaCO₃. Mum unplugs it, waits until it is cool and pours in vinegar. The layer bubbles and slowly disappears.\na) Is this a physical or a chemical change? What gas is in the bubbles? Explain.\nb) Why does slightly warm vinegar remove the layer faster than cold vinegar?\nc) A friend wants to add bleach to the vinegar to clean better. What advice do you give?'
      },
      solution: {
        vi: '• a) Đây là biến đổi hoá học, vì có chất mới tạo thành (0,25 điểm)\n' +
            '• Giấm có tính acid. Acid tác dụng với muối carbonate CaCO₃ sinh ra khí **carbon dioxide (CO₂)**, nên ta thấy sủi bọt (0,25 điểm)\n' +
            '• b) Khi ấm hơn, các hạt chuyển động nhanh hơn, va chạm mạnh và nhiều lần hơn, nên tốc độ phản ứng tăng (0,25 điểm)\n' +
            '• c) Không được trộn. Giấm gặp nước tẩy có thể sinh khí độc. Con giữ hai thứ riêng, để người lớn làm việc này và báo ngay người lớn nếu có ai lỡ trộn (0,25 điểm)\n' +
            '• Xem lại các bài: Biến đổi vật lí và phản ứng hoá học, Muối, Tốc độ phản ứng và chất xúc tác.',
        en: '• a) It is a chemical change, because a new substance forms (0.25 pts)\n' +
            '• Vinegar is acidic. Acid reacts with the carbonate salt CaCO₃ and gives off **carbon dioxide (CO₂)**, which makes the bubbles (0.25 pts)\n' +
            '• b) When it is warmer, the particles move faster and collide harder and more often, so the reaction is faster (0.25 pts)\n' +
            '• c) Never mix them. Vinegar and bleach can give off a poisonous gas. Keep them apart, leave this job to adults and tell an adult at once if someone mixes them by mistake (0.25 pts)\n' +
            '• Lessons to review: Physical changes and chemical reactions, Salts, Reaction rate and catalysts.'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.science8 = {
    id: 'science8',
    grade: 8,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn cuối học kì 1 · Khoa học tự nhiên 8', en: 'Semester 1 final practice · Grade 8 science' },
    entry: { vi: 'Làm đề ôn · 20 câu', en: 'Start practice · 20 questions' },
    intro: [
      { vi: 'Phần chính có 12 câu Hoá (Chương I–II), 8 câu Lí (Chương III–IV) và 3 bài tự luận, làm trong khoảng 60 phút. Đề theo sách Khoa học tự nhiên 8 Kết nối tri thức.', en: 'The main part has 12 chemistry questions (Chapters I–II), 8 physics questions (Chapters III–IV) and 3 written problems, about 60 minutes in all. It follows the Grade 8 science textbook (KNTT).' },
      { vi: 'Trường con đã dạy phần Điện hoặc Cơ thể người ở học kì 1 thì con đánh dấu chọn thêm ở bên dưới. Bài tự luận con làm ra giấy, nộp xong thì xem lời giải có điểm từng ý để tự chấm.', en: 'If your school taught Electricity or The human body in semester 1, tick the optional parts below. Solve the written problems on paper, then submit to see worked solutions with points and mark yourself.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);

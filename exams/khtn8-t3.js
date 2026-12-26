/* Thi thử tháng 3 · Khoa học tự nhiên 8 (Kết nối tri thức): Chương VII, phần đầu (Bài 30–34): khái quát cơ thể người, hệ vận động,
 * dinh dưỡng và tiêu hoá, máu và hệ tuần hoàn, hệ hô hấp.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 8 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu
 * phạm vi và thuật ngữ, cùng các bài gốc trong lessons/. Câu chữ, số liệu và hình đều tự soạn; số liệu tự đặt ghi "giả sử".
 * Hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo số đo): q01, q03, q04, q07, q11, q12, q14, q19, q21, tl2.
 * tests/exams-khtn8-t3.test.js tính lại mọi đáp số, kiểm phương án sai dạng số và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', AMBER = '#b45309', FILL = '#dbeafe';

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
  function circle(x, y, r, fill, stroke, cls) {
    return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }
  function path(d, fill, stroke, w, cls) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại (x, y); en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(x, y, vi, en, opt) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) + '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en && en !== vi ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  /** Mũi tên từ (x1, y1) tới mũi nhọn (x2, y2). */
  function arrow(x1, y1, x2, y2, color, cls) {
    var l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, bx = x2 - ux * 12, by = y2 - uy * 12;
    return line(x1, y1, bx, by, color, 3, cls) + '<polygon points="' + [[x2, y2], [bx - uy * 6, by + ux * 6], [bx + uy * 6, by - ux * 6]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '"/>';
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

  /* ---------- q01: thân người nhìn từ trước, vạch đứt là cơ hoành ---------- */
  var figBall = (function () {
    var s = circle(150, 40, 24, '#fde8d7', INK, 'head') + path('M150,64 V76 M92,96 Q96,78 122,76 H178 Q204,78 208,96 L202,236 H98 Z', '#fde8d7', INK, 3, 'trunk');
    s += path('M97,162 Q150,118 203,162', 'none', RED, 4, 'diaphragm') + label(224, 152, 'Cơ hoành', 'Diaphragm', { anchor: 'start', color: RED });
    s += circle(150, 194, 3, INK, null, 'navel') + circle(150, 218, 15, '#bfdbfe', BLUE, 'ball') + line(166, 218, 220, 218, BLUE, 3) + label(226, 218, 'Quả cầu', 'Shuttlecock', { anchor: 'start', color: BLUE });
    return fig(252, s, 'Hình đơn giản đầu và thân một người nhìn từ trước. Cơ hoành là tấm hình vòm nằm giữa thân. Chỗ quả cầu đập vào nằm phía dưới cơ hoành và ngay dưới rốn.',
      'A simple front view of a person’s head and trunk. The diaphragm is a dome across the middle of the trunk. The shuttlecock hits below the diaphragm, just under the navel.');
  })();

  /* ---------- q03: ba hệ X, Y, Z đưa glucose và O₂ tới cơ chân ---------- */
  var figSystems = (function () {
    var s = rect(12, 26, 112, 40, '#fef3c7', AMBER, 'box', 8) + label(68, 46, 'Thức ăn', 'Food') + rect(12, 134, 112, 40, '#e0f2fe', BLUE, 'box', 8) + label(68, 154, 'Không khí', 'Air');
    s += arrow(126, 46, 152, 46, INK, 'flow') + arrow(126, 154, 152, 154, INK, 'flow') + circle(174, 46, 20, '#fff', INK, 'sys') + label(174, 46, 'X') + circle(174, 154, 20, '#fff', INK, 'sys') + label(174, 154, 'Y');
    s += arrow(192, 57, 236, 88, INK, 'flow') + arrow(192, 143, 236, 112, INK, 'flow') + circle(254, 100, 20, '#fff', INK, 'sys') + label(254, 100, 'Z') + arrow(276, 100, 296, 100, INK, 'flow');
    s += rect(298, 78, 90, 44, '#fecaca', RED, 'box', 8) + label(343, 100, 'Cơ chân', 'Leg') + label(222, 48, 'Glucose', '', { anchor: 'start', color: AMBER }) + label(222, 152, 'O₂', '', { anchor: 'start', color: BLUE });
    return fig(200, s, 'Sơ đồ: hệ X lấy glucose từ thức ăn, hệ Y lấy khí oxygen từ không khí, cả hai thứ được hệ Z chở tới cơ chân.',
      'A diagram: system X takes glucose from food, system Y takes oxygen from the air, and system Z carries both to the leg muscles.');
  })();

  /* ---------- q04: bốn mẫu xương, 1% = 1,5 đơn vị ---------- */
  var BONES = [['A', 65], ['B', 40], ['C', 72], ['D', 55]];
  var figBones = (function () {
    var Y = 214, s = rect(20, 14, 20, 20, '#cbd5e1', SOFT) + label(48, 24, 'Chất khoáng', 'Minerals', { anchor: 'start' }) + rect(204, 14, 20, 20, '#fde68a', AMBER) + label(232, 24, 'Chất hữu cơ', 'Organic', { anchor: 'start' });
    BONES.forEach(function (b, i) {
      var x = 34 + i * 88, h = b[1] * 1.5;
      s += rect(x, Y - h, 64, h, '#cbd5e1', SOFT, 'mineral') + rect(x, Y - 150, 64, 150 - h, '#fde68a', AMBER, 'organic');
      s += label(x + 32, Y - h / 2, b[1] + '%') + label(x + 32, Y - h - (150 - h) / 2, (100 - b[1]) + '%') + label(x + 32, Y + 18, 'Mẫu ' + b[0], 'Bone ' + b[0]);
    });
    return fig(246, s, 'Biểu đồ thành phần bốn mẫu xương, sau khi bỏ phần nước. Mẫu A: 65% chất khoáng, 35% chất hữu cơ. Mẫu B: 40% và 60%. Mẫu C: 72% và 28%. Mẫu D: 55% và 45%.',
      'A chart of what four bone samples are made of, leaving out water. Bone A: 65% minerals, 35% organic matter. Bone B: 40% and 60%. Bone C: 72% and 28%. Bone D: 55% and 45%.');
  })();

  /* ---------- q07: tuyến tiêu hoá và nơi nhận dịch ---------- */
  var figGlands = fig(256, table([14, 78, 200, 386], [16, 60, 104, 148, 192, 236], [
    [['Dòng', 'Row'], ['Tuyến', 'Gland'], ['Nơi nhận dịch', 'Juice goes to']],
    ['1', ['Nước bọt', 'Salivary'], ['Miệng', 'Mouth']], ['2', ['Tuyến vị', 'Gastric'], ['Dạ dày', 'Stomach']],
    ['3', ['Tuỵ', 'Pancreas'], ['Ruột già', 'Large intestine']], ['4', ['Gan', 'Liver'], ['Ruột non', 'Small intestine']]
  ]), 'Bảng của Hiếu. Dòng 1: tuyến nước bọt, miệng. Dòng 2: tuyến vị, dạ dày. Dòng 3: tuỵ, ruột già. Dòng 4: gan, ruột non.',
  'Hieu’s table. Row 1: salivary glands, mouth. Row 2: gastric glands, stomach. Row 3: pancreas, large intestine. Row 4: liver, small intestine.');

  /* ---------- q11: số phần ăn trong một ngày ---------- */
  var figDay = fig(256, table([14, 168, 278, 386], [16, 60, 104, 148, 192, 236], [
    [['Nhóm', 'Group'], ['Gợi ý', 'Advised'], ['Hà ăn', 'Ha ate']],
    [['Tinh bột', 'Starchy food'], '4', '4'], [['Rau, quả', 'Veg and fruit'], '5', '1'], [['Chất đạm', 'Protein'], '3', '3'], [['Đồ ngọt', 'Sweet things'], '1', '4']
  ]), 'Bảng số phần ăn trong một ngày. Tinh bột: gợi ý 4, Hà ăn 4. Rau, quả: gợi ý 5, Hà ăn 1. Chất đạm: gợi ý 3, Hà ăn 3. Đồ ngọt: gợi ý nhiều nhất 1, Hà ăn 4.',
  'A table of portions in one day. Starchy food: advised 4, Ha ate 4. Vegetables and fruit: advised 5, Ha ate 1. Protein: advised 3, Ha ate 3. Sweet things: advised at most 1, Ha ate 4.');

  /* ---------- q12: ba loại tế bào máu lúc ốm so với lúc khoẻ, 1 đơn vị = 1 ---------- */
  var figCells = (function () {
    var Y = 264, s = '';
    [[98, ['Hồng cầu', 'Red'], '#fca5a5', RED, 'red'], [190, ['Bạch cầu', 'White'], '#e2e8f0', SOFT, 'white'], [103, ['Tiểu cầu', 'Platelets'], '#fde68a', AMBER, 'plate']].forEach(function (b, i) {
      var x = 40 + i * 118;
      s += rect(x, Y - b[0], 72, b[0], b[2], b[3], 'cells ' + b[4]) + label(x + 36, Y - b[0] - 16, String(b[0])) + label(x + 36, Y + 20, b[1][0], b[1][1]);
    });
    s += line(24, Y, 384, Y, INK, 3) + line(24, Y - 100, 384, Y - 100, BLUE, 3, 'healthy', true) + label(20, 26, 'Nét đứt: lúc khoẻ = 100', 'Dashed: when well = 100', { anchor: 'start', color: BLUE });
    return fig(298, s, 'Biểu đồ số tế bào máu của Minh lúc ốm, lấy lúc khoẻ là 100: hồng cầu 98, bạch cầu 190, tiểu cầu 103.',
      'A chart of Minh’s blood cells while ill, taking the count when well as 100: red cells 98, white cells 190, platelets 103.');
  })();

  /* ---------- q14: một nửa tim vẽ đơn giản, tâm thất đang co ---------- */
  var figHeart = (function () {
    var s = rect(40, 28, 150, 92, '#fecaca', INK, 'atrium', 14) + rect(40, 120, 270, 118, '#fecaca', INK, 'ventricle', 18) + rect(58, 132, 234, 88, '#fee2e2', null, 'cavity', 12) + rect(216, 16, 58, 104, '#fecaca', INK, 'artery', 4);
    s += line(78, 120, 152, 120, '#fff', 9) + line(222, 120, 268, 120, '#fff', 9) + line(78, 120, 152, 120, BLUE, 6, 'valve', true) + line(222, 120, 268, 120, BLUE, 6, 'valve', true);
    s += circle(20, 120, 15, '#fff', BLUE, 'mark') + label(20, 120, '1', '', { color: BLUE }) + line(36, 120, 74, 120, BLUE, 2) + circle(346, 120, 15, '#fff', BLUE, 'mark') + label(346, 120, '2', '', { color: BLUE }) + line(272, 120, 330, 120, BLUE, 2);
    s += label(115, 68, 'Tâm nhĩ', 'Atrium') + label(175, 158, 'Tâm thất', 'Ventricle') + label(281, 40, 'Động mạch', 'Artery', { anchor: 'start' });
    s += arrow(40, 192, 96, 192, RED, 'squeeze') + arrow(310, 192, 254, 192, RED, 'squeeze') + label(175, 192, 'Đang co', 'Squeezing', { color: RED });
    return fig(254, s, 'Hình đơn giản một nửa tim. Van 1 nằm giữa tâm nhĩ và tâm thất. Van 2 nằm giữa tâm thất và động mạch. Tâm thất đang co. Hình không vẽ van đóng hay mở.',
      'A simple drawing of one half of the heart. Valve 1 is between the atrium and the ventricle. Valve 2 is between the ventricle and the artery. The ventricle is squeezing. The drawing does not show whether the valves are open or closed.');
  })();

  /* ---------- q19: mô hình bình chuông, màng cao su đang bị kéo xuống ---------- */
  var figJar = (function () {
    var s = path('M80,214 V78 Q80,42 122,42 H198 Q240,42 240,78 V214', '#f0f9ff', INK, 4, 'jar');
    s += path('M160,14 V92 L124,118 M160,92 L196,118', 'none', SOFT, 8, 'tube') + '<ellipse class="balloon" cx="120" cy="150" rx="25" ry="33" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/><ellipse class="balloon" cx="200" cy="150" rx="25" ry="33" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>';
    s += path('M80,214 Q160,268 240,214', 'none', AMBER, 5, 'sheet') + arrow(160, 246, 160, 284, RED, 'pull');
    s += line(228, 150, 262, 150, SOFT, 2) + label(268, 150, 'Quả bóng', 'Balloon', { anchor: 'start' }) + line(222, 224, 262, 224, SOFT, 2) + label(268, 224, 'Màng cao su', 'Rubber', { anchor: 'start' }) + label(176, 272, 'Kéo xuống', 'Pulled down', { anchor: 'start', color: RED });
    return fig(300, s, 'Mô hình bình chuông: bình kín có ống thông ra ngoài, hai quả bóng ở đầu ống bên trong, đáy bình bịt bằng màng cao su. Tay đang kéo màng xuống, hai quả bóng phồng.',
      'A bell-jar model: a sealed jar with a tube open to the outside, two balloons on the tube inside, and a rubber sheet across the bottom. The sheet is being pulled down and the balloons are full.');
  })();

  /* ---------- q21: khí trong một hơi thở ---------- */
  var figBreath = fig(168, table([14, 142, 264, 386], [16, 60, 104, 148], [
    [['Khí', 'Gas'], ['Hít vào', 'In'], ['Thở ra', 'Out']], ['O₂', '21%', '17%'], [['Khí khác', 'Other gases'], '79%', '83%']
  ]), 'Bảng phần trăm thể tích khí. Khí hít vào: 21% O₂, 79% khí khác. Khí thở ra: 17% O₂, 83% khí khác.',
  'A table of gases by volume. Air breathed in: 21% O₂, 79% other gases. Air breathed out: 17% O₂, 83% other gases.');

  /* ---------- tl2: bảng tiêu hoá bữa sáng còn ba ô trống ---------- */
  var figFood = fig(212, table([14, 118, 244, 386], [16, 72, 116, 160, 204], [
    [['Chất', 'Nutrient'], ['Bắt đầu', 'First cut', 'bị cắt ở', 'in the'], ['Cuối cùng', 'In the end', 'thành', 'it becomes']],
    [['Tinh bột', 'Starch'], '(1)', 'Glucose'], ['Protein', ['Dạ dày', 'Stomach'], '(2)'], ['Lipid', '(3)', ['Glycerol, …', 'Glycerol, …']]
  ]), 'Bảng còn ba ô trống. Tinh bột: bắt đầu bị cắt ở (1), cuối cùng thành glucose. Protein: bắt đầu ở dạ dày, cuối cùng thành (2). Lipid: bắt đầu ở (3), cuối cùng thành glycerol và một chất nữa.',
  'A table with three gaps. Starch: first cut in (1), becomes glucose. Protein: first cut in the stomach, becomes (2). Lipid: first cut in (3), becomes glycerol and one more substance.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Khái quát cơ thể và hệ vận động (Bài 30, 31)', en: 'Part 1 · Body overview and the locomotor system (Lessons 30, 31)' }, items: [
      // q01 · nhận biết · dưới cơ hoành là khoang bụng
      q('q01', 'real-world', 'b8-body-overview', 2,
        'Chơi đá cầu, Nam bị quả cầu đập vào bụng, ngay dưới rốn như hình. Bên trong chỗ đó là khoang nào, có cơ quan nào?',
        'Playing shuttlecock kicking, Nam is hit just below the navel, as shown. Which cavity is inside that spot, and which organ is there?',
        [
          o('Khoang bụng, có ruột', 'Abdominal cavity, with the intestines', 'Chỗ đó nằm dưới cơ hoành. Ruột cuộn gọn trong khoang bụng.', 'The spot is below the diaphragm. The intestines are coiled inside the abdominal cavity.'),
          o('Khoang ngực, có phổi', 'Chest cavity, with the lungs', 'Khoang này nằm phía trên cơ hoành. Con xem lại quả cầu ở phía nào của cơ hoành.', 'This cavity lies above the diaphragm. Check which side of it the shuttlecock hits.'),
          o('Khoang bụng, có tim', 'Abdominal cavity, with the heart', 'Tên khoang hợp với hình, nhưng tim nằm sát hai lá phổi. Con xem lại cơ quan.', 'The cavity fits the picture, but the heart sits next to the lungs. Check the organ again.'),
          o('Khoang ngực, có ruột', 'Chest cavity, with the intestines', 'Cơ quan này không nằm cùng khoang với tim và phổi. Con xem lại tên khoang.', 'This organ does not share a cavity with the heart and lungs. Check the cavity again.')
        ],
        'Cơ hoành ngăn khoang ngực (tim, phổi) với khoang bụng (gan, dạ dày, ruột, thận). Bị va vào bụng mà đau nhiều thì con báo ngay người lớn.',
        'The diaphragm separates the chest cavity (heart, lungs) from the abdominal cavity (liver, stomach, intestines, kidneys). If a knock on the belly hurts a lot, tell an adult at once.', figBall),
      // q02 · nhận biết
      q('q02', 'explain', 'b8-body-overview', 0,
        'Trong cổ có bốn bộ phận nằm gần nhau: thực quản, khí quản, mạch máu và tuỷ sống. Theo thứ tự ấy, chúng thuộc những hệ nào?',
        'Four parts lie close together in the neck: the oesophagus, the windpipe, blood vessels and the spinal cord. In that order, which systems do they belong to?',
        [
          o('Tiêu hoá, hô hấp, tuần hoàn, thần kinh', 'Digestive, respiratory, circulatory, nervous', 'Thực quản đưa thức ăn, khí quản dẫn khí, mạch máu dẫn máu, tuỷ sống dẫn và xử lí tín hiệu.', 'The oesophagus moves food, the windpipe carries air, vessels carry blood, and the spinal cord handles signals.'),
          o('Hô hấp, tiêu hoá, tuần hoàn, thần kinh', 'Respiratory, digestive, circulatory, nervous', 'Hai hệ đầu bị đổi chỗ. Con nghĩ xem ống nào dẫn thức ăn, ống nào dẫn khí.', 'The first two are swapped. Think about which tube carries food and which carries air.'),
          o('Tiêu hoá, hô hấp, bài tiết, vận động', 'Digestive, respiratory, excretory, locomotor', 'Hai hệ đầu hợp lí. Con xem lại việc của mạch máu và của tuỷ sống.', 'The first two fit. Look again at the jobs of blood vessels and the spinal cord.'),
          o('Tiêu hoá, tuần hoàn, hô hấp, thần kinh', 'Digestive, circulatory, respiratory, nervous', 'Khí quản không chở máu. Con xem lại hai hệ ở giữa.', 'The windpipe does not carry blood. Check the two in the middle.')
        ],
        'Các cơ quan nằm cạnh nhau chưa chắc cùng một hệ. Muốn biết cơ quan thuộc hệ nào, con hỏi xem cơ quan đó làm việc gì.',
        'Organs that sit side by side may belong to different systems. To find the system, ask what job the organ does.'),
      // q03 · thông hiểu
      q('q03', 'connect', 'b8-body-overview', 3,
        'Khi leo dốc, cơ chân cần nhiều glucose và oxygen. Sơ đồ cho thấy ba hệ cơ quan cùng lo việc này. X, Y, Z lần lượt là hệ nào?',
        'Walking uphill, your leg muscles need a lot of glucose and oxygen. The diagram shows three systems sharing this work. In order, what are X, Y and Z?',
        [
          o('Tiêu hoá, hô hấp, tuần hoàn', 'Digestive, respiratory, circulatory', 'X lấy glucose từ thức ăn, Y lấy oxygen từ không khí, Z chở cả hai theo dòng máu.', 'X gets glucose from food, Y gets oxygen from air, and Z carries both in the blood.'),
          o('Hô hấp, tiêu hoá, tuần hoàn', 'Respiratory, digestive, circulatory', 'Hệ thứ ba hợp lí. Con lần lại mũi tên đi vào X bắt đầu từ đâu.', 'The third one fits. Trace where the arrow into X starts.'),
          o('Tiêu hoá, tuần hoàn, hô hấp', 'Digestive, circulatory, respiratory', 'Hệ thứ nhất hợp lí. Con nghĩ xem hệ nào có mặt khắp cơ thể để chở các chất.', 'The first one fits. Think about which system reaches the whole body to carry things.'),
          o('Bài tiết, hô hấp, tuần hoàn', 'Excretory, respiratory, circulatory', 'Hệ thứ nhất ở đây chuyên đưa chất thải ra ngoài. Con đọc lại ô “Thức ăn”.', 'The first one here gets rid of waste. Read the “Food” box again.')
        ],
        'Mỗi hệ làm một việc nhưng không hệ nào làm một mình được. Hệ thần kinh và hệ nội tiết còn điều khiển để các hệ cùng nhanh lên khi con leo dốc.',
        'Each system has its own job, but none can manage alone. The nervous and endocrine systems also make them all speed up together when you climb.', figSystems),
      // q04 · đọc biểu đồ · chất khoáng ít nhất 40%
      q('q04', 'explain', 'b8-movement', 1,
        'Biểu đồ cho thành phần của bốn mẫu xương cùng cỡ, chỉ khác tỉ lệ các chất (số giả sử). Thầy cô uốn nhẹ từng mẫu như nhau. Mẫu nào dễ cong nhất?',
        'The chart shows what four bone samples of the same size are made of; only the shares differ (made-up numbers). The teacher bends each one gently in the same way. Which bends most easily?',
        [
          o('Mẫu B', 'Bone B', 'Mẫu này ít chất khoáng nhất nên kém cứng nhất, lại nhiều chất hữu cơ nhất.', 'It has the least mineral matter, so it is the least stiff, and it has the most organic matter.'),
          o('Mẫu A', 'Bone A', 'Mẫu này có phần chất khoáng khá cao. Con nhớ lại chất nào làm xương cứng rồi so bốn cột.', 'Its share of minerals is quite high. Recall which substance makes bone hard, then compare the bars.'),
          o('Mẫu C', 'Bone C', 'Đây là mẫu nhiều chất khoáng nhất. Con xem lại chất khoáng làm xương cứng hay mềm.', 'This one has the most minerals. Check whether minerals make bone hard or soft.'),
          o('Mẫu D', 'Bone D', 'Mẫu này hơn một nửa là chất khoáng. Con tìm xem còn cột nào ít chất khoáng hơn không.', 'More than half of this one is mineral. See whether another bar has even less.')
        ],
        'Chất khoáng làm xương cứng, chất hữu cơ làm xương đàn hồi. Mẫu càng ít chất khoáng thì càng dễ uốn cong. Xương khoẻ cần đủ cả hai.',
        'Minerals make bone hard; organic matter makes it springy. The less mineral there is, the easier the bone bends. Healthy bone needs both.', figBones),
      // q05 · vận dụng
      q('q05', 'explain', 'b8-movement', 1,
        'Phần lớn sức nặng của đầu nằm phía trước khớp nối đầu với cổ. Vì vậy, ngủ gật khi ngồi thì đầu gục về trước. Lúc thức, nhờ đâu đầu được giữ thẳng?',
        'Most of the head’s weight lies in front of the joint between the head and the neck, so if you doze off sitting up, your head drops forward. What keeps it upright when you are awake?',
        [
          o('Cơ sau cổ co, kéo giữ đầu lại', 'Muscles at the back of the neck pull on it', 'Khớp là điểm tựa. Sức nặng ở phía trước, còn cơ phía sau kéo để giữ thăng bằng.', 'The joint is the pivot. The weight is in front and the muscles behind pull to balance it.'),
          o('Cơ trước cổ co, đẩy đầu lên', 'Muscles at the front of the neck push it up', 'Cơ chỉ kéo được, không đẩy được. Con nghĩ xem phải kéo từ phía nào.', 'Muscles can only pull, not push. Think about which side the pull must come from.'),
          o('Khớp cổ tự khoá cứng khi con thức', 'The neck joint locks while you are awake', 'Khi thức con vẫn gật và quay đầu được, nên khớp không bị khoá. Con tìm thứ tạo ra lực.', 'You can still nod and turn when awake, so the joint is not locked. Find what makes the force.'),
          o('Xương cổ tự uốn cong về phía sau', 'The neck bones bend backwards themselves', 'Xương không tự cử động. Con nhớ lại phần nào của hệ vận động tạo lực.', 'Bones do not move on their own. Recall which part of the locomotor system makes the force.')
        ],
        'Đầu và cổ cũng làm việc như một đòn bẩy: khớp là điểm tựa, cơ tạo lực kéo. Khi ngủ, cơ dãn ra nên đầu gục xuống. Ngồi học lâu thì con đứng dậy cho cổ được nghỉ.',
        'The head and neck work like a lever: the joint is the pivot and muscles provide the pull. When you sleep they relax, so the head drops. After sitting a long time, stand up and rest your neck.'),
      // q06 · an toàn · nghi gãy xương thì không cho cử động
      q('q06', 'find-error', 'b8-movement', 3,
        'Bạn Quân ngã xe đạp, cẳng chân đau dữ dội và trông lệch hẳn. Tùng định cõng bạn vào phòng y tế cho nhanh. Vì sao không nên?',
        'Quan falls off a bike. The lower leg hurts badly and looks out of line. Tung wants to carry Quan to the school nurse to save time. Why is this a bad idea?',
        [
          o('Chỗ gãy bị động vào có thể nặng thêm', 'Moving the broken part may make it worse', 'Nghi gãy xương thì để bạn nằm yên tại chỗ, rồi gọi người đến giúp.', 'With a possible fracture, keep the person still and call for help to come.'),
          o('Phải nắn chân cho thẳng rồi mới cõng', 'The leg must be straightened before carrying', 'Nắn kéo có thể làm mạch máu và dây thần kinh bị thương. Con nhớ lại ba điều không được làm.', 'Pulling on it can hurt blood vessels and nerves. Recall the things you must not do.'),
          o('Quân nên tự đi để máu lưu thông tốt', 'Quan should walk to keep the blood flowing', 'Tự đi thì chân phải chịu cả sức nặng cơ thể. Con nghĩ xem điều đó hại gì cho chỗ đau.', 'Walking puts the body’s weight on the leg. Think about what that does to the injury.'),
          o('Phải chờ hết đau hẳn rồi mới gọi ai', 'They should wait for the pain to stop first', 'Chờ như vậy làm chậm việc cứu giúp. Con nghĩ xem ai cần biết chuyện này ngay.', 'Waiting delays help. Think about who needs to know right away.')
        ],
        'Nghi gãy xương thì không nắn, không kéo, không cho cử động. Tùng nên ở cạnh bạn, nhờ người gọi ngay thầy cô hoặc 115. Người đã học sơ cứu mới đặt nẹp.',
        'With a possible fracture: do not straighten, pull or move it. Tung should stay with Quan and have someone call a teacher or 115 at once. Only a person trained in first aid should fit a splint.')
    ] },
    { title: { vi: 'Phần 2 · Dinh dưỡng và tiêu hoá (Bài 32)', en: 'Part 2 · Nutrition and digestion (Lesson 32)' }, items: [
      // q07 · nhận biết · dịch tuỵ đổ vào ruột non
      q('q07', 'find-error', 'b8-digestion', 2,
        'Hiếu lập bảng: mỗi tuyến tiêu hoá đưa dịch của mình tới phần nào của ống tiêu hoá. Dòng nào sai?',
        'Hieu makes a table showing which part of the digestive tract each gland sends its juice to. Which row is wrong?',
        [
          o('Dòng 3', 'Row 3', 'Dịch tuỵ đi theo ống dẫn vào ruột non, giúp cắt cả tinh bột, protein và lipid.', 'Pancreatic juice flows through a duct into the small intestine, where it helps to cut starch, protein and lipid.'),
          o('Dòng 1', 'Row 1', 'Dòng này đúng. Nhai cơm lâu thấy ngọt là nhờ dịch ấy. Con xét tiếp các dòng sau.', 'This row is right. That juice is why rice tastes sweet after long chewing. Check the other rows.'),
          o('Dòng 2', 'Row 2', 'Dòng này đúng, tuyến ấy nằm ngay trong thành của cơ quan ghi bên cạnh. Con xét dòng khác.', 'This row is right; the gland lies in the wall of the organ beside it. Check another row.'),
          o('Dòng 4', 'Row 4', 'Dịch mật từ gan đi theo ống dẫn mật và giúp chia nhỏ dầu mỡ. Dòng này đúng, con xét dòng khác.', 'Bile from the liver flows down the bile duct and helps break up fat. This row is right; check another.')
        ],
        'Tuyến nước bọt đổ dịch vào miệng, tuyến vị vào dạ dày. Gan, tuỵ và tuyến ruột đều đổ dịch vào ruột non, nên ở đó tiêu hoá được nhiều chất nhất.',
        'Salivary glands empty into the mouth and gastric glands into the stomach. The liver, pancreas and intestinal glands all empty into the small intestine, so most digestion happens there.', figGlands),
      // q08 · thông hiểu
      q('q08', 'explain', 'b8-digestion', 0,
        'Thầy cô ngâm hai phần lòng trắng trứng chín nặng bằng nhau vào dịch vị ấm như nhau. Phần để nguyên miếng tan hết sau 60 phút, phần băm nhỏ sau 25 phút (giả sử). Thí nghiệm này cho thấy điều gì?',
        'A teacher soaks two equal portions of cooked egg white in the same warm gastric juice. The whole piece is gone after 60 minutes, the chopped one after 25 minutes (made-up numbers). What does this show?',
        [
          o('Thức ăn càng nhỏ thì enzyme cắt càng nhanh', 'Enzymes work faster on smaller pieces', 'Miếng nhỏ có nhiều mặt tiếp xúc với dịch hơn, nên enzyme cắt được nhiều chỗ cùng lúc.', 'Small pieces touch the juice over more surface, so enzymes can cut in many places at once.'),
          o('Băm nhỏ đã biến protein thành chất khác', 'Chopping turned the protein into something else', 'Băm chỉ đổi kích thước, trứng vẫn là trứng. Con nghĩ xem thứ gì trong dịch vị mới tạo ra chất mới.', 'Chopping only changes the size; it is still egg. Think about what in the juice makes new substances.'),
          o('Miếng trứng to không bao giờ tiêu hoá được', 'A large piece of egg can never be digested', 'Miếng to cũng tan hết, chỉ là lâu hơn. Con so hai khoảng thời gian.', 'The large piece also went, only later. Compare the two times.'),
          o('Dịch vị chỉ có tác dụng khi còn thật lạnh', 'Gastric juice works only when it is very cold', 'Hai phần đều ngâm trong dịch ấm. Con tìm điều duy nhất khác nhau giữa hai phần trứng.', 'Both portions were in warm juice. Find the one thing that differed between them.')
        ],
        'Hai phần trứng chỉ khác nhau ở kích thước miếng. Vì vậy nhai kĩ giúp dạ dày và ruột làm việc dễ hơn.',
        'The two portions differed only in the size of the pieces. That is why chewing well makes the work of the stomach and intestine easier.'),
      // q09 · vận dụng · ruột ngắn thì diện tích hấp thụ nhỏ
      q('q09', 'what-if', 'b8-digestion', 3,
        'Một người phải mổ cắt bỏ một đoạn dài ruột non. Sau mổ, bác sĩ dặn ăn mỗi bữa ít một nhưng chia nhiều bữa. Lí do chính là gì?',
        'A person has a long section of the small intestine removed. Afterwards the doctor advises small meals, but more of them. What is the main reason?',
        [
          o('Mặt hấp thụ nhỏ đi, mỗi lần chỉ thu được ít chất', 'There is less surface, so less can be absorbed at a time', 'Ruột non là nơi hấp thụ chủ yếu. Ruột ngắn lại thì nếp gấp và lông ruột cũng ít đi.', 'Most absorption happens there. A shorter intestine has fewer folds and villi.'),
          o('Dạ dày sẽ phải hấp thụ thay hết cho đoạn ruột đã cắt', 'The stomach must now absorb everything for the missing part', 'Dạ dày chủ yếu nhào trộn và cắt một phần protein. Con nghĩ về phần ruột còn lại.', 'The stomach mainly churns food and starts on protein. Think about the intestine that is left.'),
          o('Cơ thể sau khi mổ không còn cần chất dinh dưỡng', 'After the operation the body no longer needs nutrients', 'Tế bào nào cũng cần chất dinh dưỡng, lúc hồi phục càng cần. Con xét việc của ruột non.', 'Every cell needs nutrients, even more while healing. Think about the job of the small intestine.'),
          o('Thức ăn sẽ đi thẳng từ dạ dày sang gan', 'Food will go straight from the stomach to the liver', 'Gan nằm ngoài ống tiêu hoá, thức ăn không đi qua đó. Con xem lại đường đi của thức ăn.', 'The liver lies outside the digestive tract; food never passes through it. Trace the path again.')
        ],
        'Diện tích hấp thụ của ruột non rất quan trọng. Ăn từng bữa nhỏ thì phần ruột còn lại kịp hấp thụ hơn. Ăn uống sau mổ luôn theo lời bác sĩ.',
        'The absorbing surface of the small intestine matters a lot. With small meals, the part that is left can keep up. After an operation, always eat as the doctor advises.'),
      // q10 · an toàn thực phẩm
      q('q10', 'real-world', 'b8-digestion', 1,
        'Mẹ vừa thái thịt gà sống xong. Lan định dùng luôn cái thớt ấy để thái dưa chuột ăn sống. Lan nên làm thế nào?',
        'Mum has just cut raw chicken. Lan wants to use the same board to slice cucumber to eat raw. What should Lan do?',
        [
          o('Dùng thớt sạch khác và rửa kĩ dưa chuột', 'Use another clean board and wash the cucumber', 'Mầm bệnh từ thịt sống không dính sang món ăn sống.', 'This way germs from raw meat do not get onto food eaten raw.'),
          o('Lau thớt bằng khăn khô rồi thái ngay', 'Wipe the board with a dry cloth and carry on', 'Lau khô không lấy hết mầm bệnh trong các vết xước của thớt. Con nghĩ cách tách riêng đồ sống.', 'A dry wipe leaves germs in the scratches on the board. Think of a way to keep raw meat apart.'),
          o('Cứ thái, vì dịch vị diệt được hết vi khuẩn', 'Carry on, as gastric juice kills all bacteria', 'Dịch vị không diệt được hết, nên mới có người bị ngộ độc thức ăn. Con tìm cách phòng từ đầu.', 'It cannot kill them all, which is why people get food poisoning. Look for a way to prevent it.'),
          o('Cứ thái, rồi ngâm dưa vào nước đá là sạch', 'Carry on, then soak the slices in iced water', 'Nước đá làm dưa mát chứ không diệt mầm bệnh. Con nghĩ về cái thớt.', 'Iced water cools the cucumber but does not kill germs. Think about the board.')
        ],
        'Món ăn sống không được nấu chín để diệt mầm bệnh, nên dao, thớt, tay và rau quả đều phải sạch. Đau bụng dữ dội hay nôn nhiều thì con báo ngay bố mẹ.',
        'Food eaten raw is not cooked to kill germs, so knives, boards, hands and vegetables must all be clean. If you have bad stomach pain or vomit a lot, tell your parents at once.'),
      // q11 · đọc bảng · rau quả 1 < 5, đồ ngọt 4 > 1
      q('q11', 'real-world', 'b8-digestion', 2,
        'Bảng ghi số phần thức ăn gợi ý trong một ngày và số phần Hà đã ăn (giả sử, đồ ngọt nhiều nhất 1 phần). Hà nên đổi điều gì trước tiên?',
        'The table shows advised portions for one day and what Ha ate (made-up; sweet things, at most 1). What should Ha change first?',
        [
          o('Thêm rau quả, bớt đồ ngọt', 'More vegetables and fruit, fewer sweets', 'Rau quả thiếu 4 phần, còn đồ ngọt thừa 3 phần. Hai nhóm kia đã vừa.', 'Vegetables and fruit are 4 portions short and sweets are 3 over. The other two groups are fine.'),
          o('Thêm chất đạm, bớt tinh bột', 'More protein, less starchy food', 'Hai nhóm này đã khớp với gợi ý. Con tìm hai hàng có số lệch nhau.', 'These two already match the advice. Find the rows where the numbers differ.'),
          o('Bớt tinh bột, giữ nguyên đồ ngọt', 'Less starchy food, the same sweets', 'Tinh bột cho năng lượng và đang đủ. Con xem lại hàng cuối của bảng.', 'Starchy food gives energy and is just right. Look at the last row again.'),
          o('Ăn ít đi ở tất cả các nhóm', 'Eat less from every group', 'Như vậy nhóm đang thiếu lại càng thiếu. Con so từng hàng một.', 'Then the group that is short gets even shorter. Compare row by row.')
        ],
        'Ăn cân đối là đủ các nhóm, không phải ăn thật ít hay thật nhiều một thứ. So từng nhóm với gợi ý sẽ thấy chỗ cần đổi.',
        'A balanced diet covers every group; it is not about eating very little or a lot of one thing. Comparing each group with the advice shows what to change.', figDay)
    ] },
    { title: { vi: 'Phần 3 · Máu và hệ tuần hoàn (Bài 33)', en: 'Part 3 · Blood and the circulatory system (Lesson 33)' }, items: [
      // q12 · đọc biểu đồ · bạch cầu 190 so với 100
      q('q12', 'explain', 'b8-circulation', 0,
        'Minh bị viêm họng do vi khuẩn. Biểu đồ so số tế bào máu của Minh lúc ốm với lúc khoẻ (số giả sử). Thay đổi rõ nhất cho thấy điều gì?',
        'Minh has a throat infection caused by bacteria. The chart compares Minh’s blood cells while ill and when well (made-up numbers). What does the clearest change show?',
        [
          o('Cơ thể tăng bạch cầu để chống vi khuẩn', 'The body made more white cells to fight bacteria', 'Bạch cầu lên gần gấp đôi, còn hai loại kia gần như cũ.', 'White cells nearly doubled while the other two hardly changed.'),
          o('Cơ thể tăng hồng cầu để chở thêm khí', 'The body made more red cells to carry more gas', 'Cột hồng cầu gần sát vạch lúc khoẻ. Con tìm cột cao vượt hẳn vạch.', 'The red-cell bar is almost at the healthy line. Find the bar far above it.'),
          o('Cơ thể tăng tiểu cầu để cầm máu ở họng', 'The body made more platelets to stop bleeding', 'Cột tiểu cầu chỉ nhích hơn vạch một chút. Con so độ cao ba cột.', 'The platelet bar is only just above the line. Compare the three heights.'),
          o('Cơ thể mất gần hết hồng cầu vì bị ốm', 'The body lost most of its red cells', '98 so với 100 là gần như không đổi. Con đọc lại số trên các cột.', '98 compared with 100 is hardly a change. Read the numbers on the bars again.')
        ],
        'Bạch cầu bảo vệ cơ thể: nuốt vi khuẩn và tạo kháng thể. Kết quả xét nghiệm thật thì để bác sĩ đọc. Đau họng kèm sốt thì con nói với bố mẹ.',
        'White cells protect the body: they swallow bacteria and make antibodies. Leave real test results to a doctor. If you have a sore throat with a fever, tell your parents.', figCells),
      // q13 · thông hiểu · áp suất thấp nhất ở tĩnh mạch
      q('q13', 'explain', 'b8-circulation', 2,
        'Khi xét nghiệm, y tá thường lấy máu ở tĩnh mạch cánh tay chứ không lấy ở động mạch. Đặc điểm nào của tĩnh mạch giúp cầm máu dễ hơn?',
        'For a blood test, a nurse usually takes blood from a vein in the arm, not an artery. Which feature of veins makes the bleeding easier to stop?',
        [
          o('Máu trong đó có áp suất thấp', 'The blood in it is at low pressure', 'Càng xa tim, áp suất của máu càng giảm, nên máu ở đây chảy ra yếu.', 'Pressure falls the further blood is from the heart, so here it flows out weakly.'),
          o('Thành của nó dày hơn động mạch', 'Its wall is thicker than an artery’s', 'Con nhớ lại ba mặt cắt mạch máu: loại nào có thành dày và đàn hồi nhất?', 'Recall the three cross-sections: which vessel has the thickest, springiest wall?'),
          o('Máu trong đó vừa rời khỏi tim', 'The blood in it has just left the heart', 'Tĩnh mạch đưa máu theo chiều ngược lại. Con nghĩ xem máu vừa rời tim thì phun mạnh hay yếu.', 'Veins carry blood the other way. Think whether blood fresh from the heart comes out strongly or weakly.'),
          o('Máu trong đó không có tiểu cầu', 'The blood in it has no platelets', 'Máu ở mạch nào cũng có tiểu cầu, và tiểu cầu giúp máu đông. Con xét lực đẩy của máu.', 'Blood in every vessel has platelets, and they help it clot. Think about how hard the blood pushes.')
        ],
        'Huyết áp cao nhất ở động mạch và thấp nhất ở tĩnh mạch. Lấy máu chỉ do nhân viên y tế làm. Lấy xong con ấn giữ miếng bông như lời dặn.',
        'Blood pressure is highest in arteries and lowest in veins. Only medical staff take blood. Afterwards, press on the cotton pad as you are told.'),
      // q14 · vận dụng · tâm thất co: van nhĩ – thất đóng, van động mạch mở
      q('q14', 'explain', 'b8-circulation', 3,
        'Hình vẽ đơn giản một nửa tim, lúc tâm thất đang co. Khi đó hai van ở vị trí 1 và 2 thế nào để máu đi đúng chiều?',
        'The simple drawing shows one half of the heart while the ventricle squeezes. What are the valves at 1 and 2 doing, so that blood goes the right way?',
        [
          o('Van 1 đóng, van 2 mở', 'Valve 1 closed, valve 2 open', 'Máu không chảy ngược lên tâm nhĩ được, chỉ còn một lối là ra động mạch.', 'Blood cannot go back up to the atrium; the only way out is into the artery.'),
          o('Van 1 mở, van 2 đóng', 'Valve 1 open, valve 2 closed', 'Đây là lúc tâm thất đang nhận máu từ tâm nhĩ. Con xem lại mũi tên đỏ trong hình.', 'That is when the ventricle is filling from the atrium. Look at the red arrows again.'),
          o('Van 1 mở, van 2 mở', 'Valve 1 open, valve 2 open', 'Như vậy một phần máu sẽ chảy ngược lên tâm nhĩ. Con xét lại từng lối ra của tâm thất.', 'Then some blood would flow back into the atrium. Check each way out of the ventricle.'),
          o('Van 1 đóng, van 2 đóng', 'Valve 1 closed, valve 2 closed', 'Như vậy máu không đi đâu được dù tâm thất co. Con nghĩ xem máu cần tới đâu.', 'Then blood could go nowhere even as the ventricle squeezes. Think where it needs to go.')
        ],
        'Van tim là cửa một chiều: tâm nhĩ → tâm thất → động mạch. Tâm thất co thì van phía tâm nhĩ đóng lại, van phía động mạch mở ra.',
        'Heart valves are one-way doors: atrium → ventricle → artery. When the ventricle squeezes, the valve on the atrium side shuts and the one on the artery side opens.', figHeart),
      // q15 · vận dụng · tĩnh mạch chân → tâm nhĩ phải → tâm thất phải → phổi
      q('q15', 'what-if', 'b8-circulation', 1,
        'Giả sử một cục máu đông nhỏ hình thành trong tĩnh mạch ở chân rồi trôi theo máu. Cục máu lọt qua được các ngăn tim nhưng quá to so với mao mạch. Nó dễ mắc lại ở cơ quan nào đầu tiên?',
        'Suppose a small blood clot forms in a vein in the leg and drifts with the blood. It can pass through the heart chambers but is too big for capillaries. Which organ is it likely to get stuck in first?',
        [
          o('Phổi', 'The lungs', 'Máu từ tĩnh mạch chân về nửa phải của tim, rồi được bơm ngay vào vòng tuần hoàn nhỏ.', 'Blood from leg veins returns to the right side of the heart and is pumped straight into the pulmonary loop.'),
          o('Não', 'The brain', 'Muốn tới đây, máu phải ra từ nửa trái của tim. Con lần theo đường máu về tim từ chân.', 'To get here, blood must leave the left side of the heart. Trace the path of blood from the leg.'),
          o('Thận', 'The kidneys', 'Cơ quan này nhận máu của vòng tuần hoàn lớn. Con xem máu từ chân đi qua vòng nào trước.', 'This organ gets blood from the systemic loop. See which loop blood from the leg enters first.'),
          o('Ruột', 'The intestines', 'Máu ở tĩnh mạch chân chảy về tim chứ không rẽ vào đây. Con đi tiếp từ ngăn tim nhận máu.', 'Blood in leg veins flows to the heart, not into here. Carry on from the chamber that receives it.')
        ],
        'Đường đi: tĩnh mạch chân → tâm nhĩ phải → tâm thất phải → động mạch phổi → mao mạch ở phổi. Ai một bên chân sưng đau, hoặc đột ngột khó thở, đau ngực thì báo ngay người lớn và gọi 115.',
        'The path: leg vein → right atrium → right ventricle → pulmonary artery → capillaries in the lungs. If someone has one swollen, painful leg, or sudden chest pain or trouble breathing, tell an adult at once and call 115.'),
      // q16 · thiếu dữ kiện
      q('q16', 'find-error', 'b8-circulation', 0,
        'Vân đếm được tim mình đập 78 nhịp mỗi phút. Vân muốn biết mỗi phút tâm thất trái đẩy đi bao nhiêu mL máu. Vân còn cần biết gì?',
        'Van counts 78 heartbeats a minute. Van wants to know how many mL of blood the left ventricle pumps out each minute. What else does Van need?',
        [
          o('Lượng máu tim đẩy đi trong một nhịp', 'How much blood leaves in one beat', 'Lấy lượng máu của một nhịp nhân với số nhịp trong một phút là ra.', 'Multiply the blood per beat by the number of beats per minute.'),
          o('Số hồng cầu có trong một mL máu', 'How many red cells are in one mL', 'Số này cho biết máu chở khí tốt tới đâu, chưa cho biết lượng máu. Con nghĩ về từng nhịp đập.', 'This tells how well blood carries gas, not how much blood there is. Think about each beat.'),
          o('Tổng chiều dài của các mạch máu', 'The total length of the blood vessels', 'Chiều dài mạch không cho biết mỗi phút tim bơm bao nhiêu. Con nghĩ về từng nhịp đập.', 'Length does not tell how much the heart pumps in a minute. Think about each beat.'),
          o('Thời gian giữa hai nhịp liền nhau', 'The time between two beats in a row', 'Số này tính được từ 78 nhịp mỗi phút rồi, không phải điều còn thiếu.', 'This can be worked out from 78 beats a minute, so it is not what is missing.')
        ],
        'Lượng máu mỗi phút = lượng máu mỗi nhịp × số nhịp mỗi phút. Biết một thừa số thì chưa tính được tích.',
        'Blood per minute = blood per beat × beats per minute. Knowing one factor is not enough to find the product.')
    ] },
    { title: { vi: 'Phần 4 · Hệ hô hấp (Bài 34)', en: 'Part 4 · The respiratory system (Lesson 34)' }, items: [
      // q17 · thông hiểu
      q('q17', 'what-if', 'b8-breathing', 2,
        'Khi bị viêm phế quản, thành các phế quản sưng lên nên lòng ống hẹp lại. Điều gì xảy ra với không khí con hít vào?',
        'In bronchitis, the walls of the bronchi swell, so the tubes get narrower. What happens to the air you breathe in?',
        [
          o('Khó tới được phế nang hơn', 'It reaches the alveoli less easily', 'Phế quản là đoạn cuối của đường dẫn khí. Ống hẹp thì khí qua chậm và ít hơn.', 'The bronchi are the last part of the airway. In a narrow tube, less air gets through.'),
          o('Chuyển sang đi theo thực quản', 'It goes down the oesophagus instead', 'Thực quản dẫn tới dạ dày, không dẫn tới phổi. Con xem lại đường đi của khí.', 'The oesophagus leads to the stomach, not the lungs. Trace the path of air again.'),
          o('Vào máu ngay ở thành phế quản', 'It enters the blood through the bronchi', 'Phế quản chỉ dẫn khí. Con nhớ lại nơi có thành rất mỏng và nhiều mao mạch bao quanh.', 'The bronchi only carry air. Recall where the walls are very thin and wrapped in capillaries.'),
          o('Vẫn tới phổi nhiều như khi khoẻ', 'As much reaches the lungs as before', 'Con thử nghĩ tới việc thổi qua ống hút to và ống hút nhỏ.', 'Imagine blowing through a wide straw and a thin one.')
        ],
        'Đường dẫn khí hẹp lại thì thông khí ở phổi kém đi, người bệnh thấy nặng ngực, hay ho. Khó thở hay tím môi thì báo ngay người lớn và gọi 115.',
        'A narrower airway means poorer ventilation; the person may cough and feel tight in the chest. If breathing is hard or the lips turn blue, tell an adult at once and call 115.'),
      // q18 · đời sống
      q('q18', 'find-error', 'b8-breathing', 1,
        'Một chú khách hút thuốc trong phòng khách và nói: “Cháu có hút đâu mà lo.” Vì sao lời này không đúng?',
        'A guest smokes in the living room and says: “You are not the one smoking, so why worry?” Why is this wrong?',
        [
          o('Người ngồi gần vẫn hít phải chất độc trong khói', 'People nearby still breathe in the toxic smoke', 'Khói có nicotine, carbon monoxide và nhiều chất độc khác, bay khắp phòng.', 'Smoke contains nicotine, carbon monoxide and many other poisons, and it fills the room.'),
          o('Khói thuốc lá chỉ làm bẩn tường và rèm cửa', 'Smoke only makes the walls and curtains dirty', 'Khói còn đi vào đường thở của mọi người trong phòng. Con nghĩ xem khói chứa những gì.', 'It also enters the airways of everyone in the room. Think about what it contains.'),
          o('Lông mũi giữ lại được hết khói nên không sao', 'Nose hairs catch all the smoke, so it is fine', 'Lông mũi chỉ giữ bớt bụi to. Con nghĩ về các chất khí và hạt rất nhỏ trong khói.', 'Nose hairs stop only some larger dust. Think about the gases and tiny particles in smoke.'),
          o('Khói chỉ hại người đã hút từ nhiều năm nay', 'Smoke harms only those who have smoked for years', 'Đường thở của người không hút cũng có lông rung và chất nhầy dễ bị hại. Con xét ai đang hít khói.', 'Non-smokers’ airways can be harmed too. Think about who is breathing the smoke.')
        ],
        'Tránh xa khói thuốc là một cách bảo vệ phổi. Con có thể ra chỗ thoáng và nhờ bố mẹ mời chú ra ngoài hút.',
        'Keeping away from smoke is one way to protect your lungs. You can move to fresh air and ask your parents to have the guest smoke outside.'),
      // q19 · thông hiểu · màng cao su như cơ hoành
      q('q19', 'explain', 'b8-breathing', 0,
        'Trong mô hình bình chuông, bạn Thư đang kéo màng cao su xuống như hình. Muốn mô hình cho thấy lúc thở ra, Thư phải làm gì tiếp?',
        'In the bell-jar model, Thu is pulling the rubber sheet down, as shown. To show breathing out, what should Thu do next?',
        [
          o('Thả cho màng nâng lên lại', 'Let the sheet rise back up', 'Bình nhỏ lại thì khí bị đẩy ra và bóng xẹp, giống lúc cơ hoành dãn, nâng lên.', 'The jar gets smaller, air is pushed out and the balloons shrink, like the diaphragm relaxing upwards.'),
          o('Kéo màng xuống sâu hơn nữa', 'Pull the sheet down further', 'Làm vậy bình càng rộng, bóng càng phồng. Con nghĩ xem lúc thở ra lồng ngực to lên hay nhỏ lại.', 'That makes the jar bigger and the balloons fuller. Does the chest get bigger or smaller when you breathe out?'),
          o('Bịt kín miệng ống phía trên', 'Block the top of the tube', 'Bịt ống thì khí không ra được. Con tìm cách làm khoảng trống trong bình nhỏ đi.', 'With the tube blocked, air cannot leave. Find a way to make the space in the jar smaller.'),
          o('Thổi thêm hơi vào ống phía trên', 'Blow more air into the tube', 'Thổi hơi vào là đưa khí đi vào bóng. Con nghĩ về chiều ngược lại và về vai trò của màng.', 'Blowing sends air into the balloons. Think about the opposite direction and the job of the sheet.')
        ],
        'Màng cao su giống cơ hoành, hai quả bóng giống hai lá phổi. Lồng ngực to ra thì khí vào, nhỏ lại thì khí ra. Phổi không tự co bóp.',
        'The sheet acts like the diaphragm and the balloons like the lungs. When the chest gets bigger, air comes in; when it gets smaller, air goes out. Lungs do not squeeze by themselves.', figJar),
      // q20 · vận dụng · 20 × 300 = 6 000; 12 × 600 = 7 200
      q('q20', 'compute', 'b8-breathing', 3,
        'Lúc ngồi nghỉ, An thở nhanh và nông: 20 lần mỗi phút, mỗi lần hít 300 mL. Bình thở chậm và sâu: 12 lần mỗi phút, mỗi lần hít 600 mL (số giả sử). Mỗi phút ai hít vào nhiều không khí hơn?',
        'At rest, An breathes fast and shallow: 20 breaths a minute, 300 mL each. Binh breathes slowly and deeply: 12 breaths a minute, 600 mL each (made-up numbers). Who breathes in more air per minute?',
        [
          o('Bình, vì mỗi phút hít được 7 200 mL', 'Binh, who takes in 7 200 mL a minute', '12 × 600 = 7 200 mL, nhiều hơn 20 × 300 = 6 000 mL của An.', '12 × 600 = 7 200 mL, more than An’s 20 × 300 = 6 000 mL.'),
          o('An, vì mỗi phút hít được 6 000 mL', 'An, who takes in 6 000 mL a minute', 'Số này tính đúng cho An. Con tính tiếp cho Bình rồi mới so.', 'This is right for An. Work out Binh’s total before comparing.'),
          o('An, vì mỗi phút An thở nhiều lần hơn', 'An, who takes more breaths each minute', 'Số lần thở mới là một nửa câu chuyện. Con tính cả lượng khí của mỗi lần.', 'The number of breaths is only half the story. Include the size of each breath.'),
          o('Bằng nhau, vì cả hai đều ngồi nghỉ', 'The same, since both are resting', 'Cùng ngồi nghỉ nhưng số lần thở và độ sâu khác nhau. Con nhân để kiểm tra.', 'Both rest, but their breathing rate and depth differ. Multiply to check.')
        ],
        'Lượng khí mỗi phút = lượng khí mỗi lần × số lần thở. Thở sâu còn giúp thay được nhiều khí mới trong phế nang hơn.',
        'Air per minute = air per breath × number of breaths. Deep breathing also renews more of the air in the alveoli.'),
      // q21 · vận dụng · 500 × (21% − 17%) = 20 mL
      q('q21', 'compute', 'b8-breathing', 2,
        'Mỗi lần thở, một người hít vào rồi thở ra 500 mL khí. Bảng ghi thành phần của hai loại khí này (số giả sử, làm tròn). Mỗi lần thở, cơ thể lấy được bao nhiêu mL O₂?',
        'With each breath, a person takes in and gives out 500 mL of gas. The table shows what the two are made of (made-up, rounded). How many mL of O₂ does the body take from each breath?',
        [
          o('20 mL', '20 mL', '21% của 500 là 105 mL, 17% của 500 là 85 mL. Phần chênh lệch đã vào máu.', '21% of 500 is 105 mL and 17% of 500 is 85 mL. The difference went into the blood.'),
          o('105 mL', '105 mL', 'Đây là toàn bộ O₂ hít vào. Một phần lớn lại theo khí thở ra, con trừ phần đó đi.', 'This is all the O₂ breathed in. Much of it goes out again, so subtract that part.'),
          o('85 mL', '85 mL', 'Đây là lượng O₂ còn trong khí thở ra. Con so với lượng hít vào.', 'This is the O₂ still in the air breathed out. Compare it with the amount breathed in.'),
          o('4 mL', '4 mL', 'Số này là phần trăm chênh lệch, chưa phải mL. Con tính số ấy trên 500 mL.', 'This is the difference in per cent, not in mL. Apply it to 500 mL.')
        ],
        '500 × 21% − 500 × 17% = 105 − 85 = 20 (mL). Khí thở ra vẫn còn khá nhiều O₂.',
        '500 × 21% − 500 × 17% = 105 − 85 = 20 mL. The air you breathe out still has quite a lot of O₂.', figBreath),
      // q22 · vận dụng · khuếch tán cần chênh lệch
      q('q22', 'what-if', 'b8-breathing', 1,
        'Giả sử một tế bào cơ bỗng ngừng dùng O₂, còn máu giàu O₂ vẫn chảy qua mao mạch bên cạnh. Sau một lúc, O₂ đi từ máu vào tế bào đó thế nào?',
        'Suppose a muscle cell suddenly stops using O₂ while oxygen-rich blood keeps flowing through the capillary next to it. After a while, what happens to the O₂ moving from the blood into the cell?',
        [
          o('Ngừng lại, vì hai bên đã nhiều O₂ như nhau', 'It stops, as both sides have as much O₂', 'O₂ dồn lại trong tế bào tới khi hết chênh lệch, khí không khuếch tán thêm vào nữa.', 'O₂ builds up in the cell until there is no difference, so no more diffuses in.'),
          o('Vẫn như cũ, vì tim vẫn đẩy O₂ vào tế bào', 'It goes on, as the heart pushes O₂ in', 'Tim đẩy máu trong mạch, còn khí qua thành mao mạch theo cách khác. Con nhớ lại cách đó.', 'The heart pushes blood along vessels; gas crosses the wall in another way. Recall which.'),
          o('Nhanh hơn, vì tế bào còn trống chỗ chứa', 'It speeds up, as the cell has empty space', 'Không ai dùng thì O₂ trong tế bào nhiều dần lên. Con so lượng O₂ ở hai bên thành mạch.', 'With nobody using it, O₂ in the cell builds up. Compare the amounts on the two sides.'),
          o('Đổi chiều hẳn, tế bào đẩy O₂ ngược ra máu', 'It reverses, as the cell pumps O₂ back out', 'Tế bào không bơm khí. Khí chỉ đi từ nơi nhiều sang nơi ít, con xét xem nơi nào nhiều hơn.', 'Cells do not pump gas. It only goes from more to less; check which side has more.')
        ],
        'Khí khuếch tán từ nơi nhiều sang nơi ít. Nhờ tế bào luôn dùng O₂ nên bên trong luôn ít hơn trong máu, và O₂ cứ thế đi vào.',
        'Gas diffuses from where there is more to where there is less. Because cells keep using O₂, there is always less inside than in the blood, so O₂ keeps moving in.')
    ] }
  ];

  /* ---------- tự luận ---------- */
  var written = [
    // tl1 · hô hấp và tuần hoàn · 5 600 : 100 × 5 = 280 mL
    { id: 'tl1', points: 1.5, review: 'b8-breathing',
      prompt: { vi: '**Bài 1** (1,5 điểm). Con đi theo một phân tử O₂ từ không khí tới một tế bào ở ngón tay.\na) Kể theo thứ tự các phần của đường dẫn khí mà O₂ đi qua, từ mũi tới phế quản.\nb) Ở phế nang, O₂ vào máu bằng cách nào? Vì sao O₂ đi theo chiều đó?\nc) Từ mao mạch ở phổi, O₂ theo máu qua hai ngăn nào của tim rồi mới tới ngón tay?\nd) Giả sử lúc nghỉ, tim đẩy đi 5 600 mL máu mỗi phút, và cứ 100 mL máu nhường cho các cơ quan 5 mL O₂. Mỗi phút các cơ quan nhận được bao nhiêu mL O₂?\ne) Đang chạy, một bạn thấy khó thở và đau ngực. Nên làm gì?',
        en: '**Problem 1** (1.5 points). Follow one O₂ molecule from the air to a cell in a finger.\na) List in order the parts of the airway it passes, from the nose to the bronchi.\nb) In an alveolus, how does O₂ get into the blood? Why does it go that way?\nc) From the capillaries in the lungs, which two chambers of the heart does the O₂ pass through in the blood before it reaches the finger?\nd) Suppose that at rest the heart pumps 5 600 mL of blood a minute, and every 100 mL of blood gives the organs 5 mL of O₂. How many mL of O₂ do the organs get each minute?\ne) While running, a friend has trouble breathing and chest pain. What should be done?' },
      solution: { vi: '• a) Mũi → họng → thanh quản → khí quản → phế quản (0,25 điểm)\n• b) O₂ khuếch tán qua thành phế nang và thành mao mạch rất mỏng (0,25 điểm)\n• Khí đi từ nơi nhiều sang nơi ít: phế nang nhiều O₂, máu vừa tới phổi thì ít O₂ (0,25 điểm)\n• c) Máu từ phổi về tâm nhĩ trái, xuống tâm thất trái rồi được đẩy vào động mạch chủ, tới ngón tay (0,25 điểm)\n• d) 5 600 : 100 = 56 phần, mỗi phần nhường 5 mL. Vậy các cơ quan nhận 56 × 5 = 280 (mL) O₂ mỗi phút (0,25 điểm)\n• e) Cho bạn dừng chạy ngay, báo người lớn và gọi 115 (0,25 điểm)\n• Tự chấm: đúng cả năm câu là **Đúng hết**; đúng ba hoặc bốn câu, hay kể thiếu một phần của đường dẫn khí, là **Đúng một phần**; đúng nhiều nhất hai câu là **Chưa đúng**.',
        en: '• a) Nose → throat → larynx → windpipe → bronchi (0.25 pts)\n• b) O₂ diffuses through the very thin walls of the alveolus and the capillary (0.25 pts)\n• Gas goes from more to less: there is a lot of O₂ in the alveolus and little in blood arriving at the lungs (0.25 pts)\n• c) Blood from the lungs enters the left atrium, goes down to the left ventricle, and is pushed into the aorta and on to the finger (0.25 pts)\n• d) 5 600 ÷ 100 = 56 lots, each giving 5 mL. So the organs get 56 × 5 = 280 mL of O₂ a minute (0.25 pts)\n• e) Have the friend stop running at once, tell an adult and call 115 (0.25 pts)\n• Mark yourself: all five parts right is **All right**; three or four parts, or one part of the airway missing, is **Partly right**; two parts or fewer is **Not yet right**.' } },
    // tl2 · tiêu hoá và vận động
    { id: 'tl2', points: 1.5, review: 'b8-digestion',
      prompt: { vi: '**Bài 2** (1,5 điểm). Trước giờ tập cầu lông, Ngọc ăn sáng với bánh mì, trứng rán, dưa leo và một cốc sữa.\na) Bảng cho biết enzyme cắt ba chất trong bữa sáng thế nào. Con điền vào (1), (2), (3).\nb) Dịch mật không có enzyme. Vậy dịch mật giúp tiêu hoá lipid bằng cách nào?\nc) Chuẩn bị đánh cầu, Ngọc gập khuỷu tay lại rồi duỗi thẳng ra thật nhanh. Ở mỗi động tác, cơ nào của cánh tay co?\nd) Sữa có nhiều calcium. Calcium góp phần giúp xương có tính chất gì? Kể thêm một việc hằng ngày giúp xương chắc khoẻ.',
        en: '**Problem 2** (1.5 points). Before badminton practice, Ngoc has bread, a fried egg, cucumber and a glass of milk for breakfast.\na) The table shows how enzymes cut three nutrients in this breakfast. Fill in (1), (2) and (3).\nb) Bile has no enzymes. So how does it help to digest lipid?\nc) Getting ready to hit, Ngoc bends the elbow, then straightens it very fast. Which upper-arm muscle contracts in each movement?\nd) Milk is rich in calcium. What property does calcium help to give bones? Name one more daily habit that keeps bones strong.' },
      solution: { vi: '• a) (1) là miệng: enzyme trong nước bọt cắt một phần tinh bột (0,25 điểm)\n• (2) là amino acid (0,25 điểm)\n• (3) là ruột non, nơi có dịch tuỵ và dịch ruột (0,25 điểm)\n• b) Dịch mật chia dầu mỡ thành nhiều giọt nhỏ, nhờ vậy enzyme cắt dễ hơn (0,25 điểm)\n• c) Gập khuỷu thì cơ mặt trước cánh tay co. Duỗi thẳng thì cơ mặt sau co, vì cơ chỉ kéo chứ không đẩy (0,25 điểm)\n• d) Calcium là chất khoáng giúp xương cứng. Việc hằng ngày: chạy nhảy, tập thể thao đều; nêu việc khác hợp lí cũng được (0,25 điểm)\n• Tự chấm: đúng cả sáu ý là **Đúng hết**; đúng từ ba đến năm ý là **Đúng một phần**; đúng nhiều nhất hai ý là **Chưa đúng**.',
        en: '• a) (1) is the mouth: an enzyme in saliva cuts part of the starch (0.25 pts)\n• (2) is amino acids (0.25 pts)\n• (3) is the small intestine, which receives pancreatic and intestinal juices (0.25 pts)\n• b) Bile breaks fat into many small droplets, so enzymes can cut it more easily (0.25 pts)\n• c) To bend the elbow, the muscle at the front of the upper arm contracts. To straighten it, the one at the back contracts, because muscles pull and never push (0.25 pts)\n• d) Calcium is a mineral that helps to make bones hard. Daily habits: running, playing sport regularly; any other sensible one counts (0.25 pts)\n• Mark yourself: all six points right is **All right**; three to five is **Partly right**; two or fewer is **Not yet right**.' },
      figure: figFood }
  ];

  KL.mockExams.register({
    id: 'khtn8-t3', course: 'khtn8', grade: 8, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Khoa học tự nhiên 8', en: 'March practice test · Grade 8 science' },
    scope: { vi: 'Chương VII · Cơ thể người, phần đầu (Bài 30–34): khái quát cơ thể, vận động, tiêu hoá, tuần hoàn, hô hấp', en: 'Chapter VII · The human body, first part (Lessons 30–34): overview, movement, digestion, circulation, breathing' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

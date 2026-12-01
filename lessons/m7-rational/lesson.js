/* [Qoder] m7-rational - lesson: rational numbers (Toan 7 KNTT, Bai 1-2).
 * Original content and figures; the textbook is used only for scope, order and terminology.
 * Colour code: BLUE = point A / first fraction, ORANGE = point B / second fraction, GREEN = result.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';

  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }

  /* Figure (hook): a thermometer at -2, warming by 5 */
  var figTherm = (function () {
    var s = '<svg viewBox="0 0 660 320" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="320" fill="#f8fafc"/>';
    function y(d) { return 165 - 10 * d; }
    s += T(250, 24, 'Đỉnh Mẫu Sơn (Lạng Sơn)', 'Mau Son peak (Lang Son)', { size: 16, weight: 800, fill: INK });
    s += '<rect x="240" y="55" width="20" height="210" rx="10" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="244" y="' + y(-2) + '" width="12" height="' + (265 - y(-2)) + '" fill="' + RED + '"/>';
    s += '<circle cx="250" cy="275" r="20" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    [-10, -5, 0, 5, 10].forEach(function (d) {
      s += ln(262, y(d), 274, y(d), INK, 2.5) + L(288, y(d) + 6, (d > 0 ? '+' : '') + d + '°C', INK, 14, 'start');
    });
    s += ln(340, y(-2), 340, y(3) + 8, GREEN, 4) + '<path d="M340,' + (y(3)) + ' l-7,12 l14,0 z" fill="' + GREEN + '"/>';
    s += L(362, (y(-2) + y(3)) / 2 + 6, '+5°C', GREEN, 17, 'start');
    s += L(340, y(3) - 12, '?', PURPLE, 22);
    s += box(420, 70, 220, 130, '#ffffff', PURPLE);
    s += T(530, 100, 'Đêm qua: −2°C', 'Last night: -2°C', { size: 15, weight: 800, fill: INK });
    s += T(530, 136, 'Trưa nay ấm thêm 5°C', 'Noon: 5°C warmer', { size: 14, weight: 700, fill: INK });
    s += T(530, 172, 'Nhiệt độ mới = ?', 'New temperature = ?', { size: 15, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* Figure (why): placing fractions and the opposite pair on the line */
  var figLine = (function () {
    var s = '<svg viewBox="0 0 700 250" xmlns="http://www.w3.org/2000/svg"><rect width="700" height="250" fill="#f8fafc"/>';
    function x(v) { return 350 + v * 96.667; }
    s += ln(50, 130, 650, 130, INK, 3.5) + '<path d="M650,130 l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = -3; v <= 3; v += 0.5) {
      var big = v === Math.round(v);
      s += ln(x(v), 130 - (big ? 11 : 6), x(v), 130 + (big ? 11 : 6), big ? INK : MUTED, big ? 3 : 2.5);
      if (big) s += L(x(v), 162, String(v), INK, 16);
    }
    s += '<path d="M' + x(-1.5) + ',130 A145,62 0 0 1 ' + x(1.5) + ',130" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += T(350, 52, 'hai số đối cách đều 0', 'opposites: same distance to 0', { size: 14, weight: 700, fill: PURPLE });
    s += dot(x(-1.5), 130, 6, BLUE) + L(x(-1.5), 100, '−3/2', '#1d4ed8', 18);
    s += dot(x(1.5), 130, 6, BLUE) + L(x(1.5), 100, '3/2', '#1d4ed8', 18);
    s += dot(x(0.5), 130, 6, ORANGE) + L(x(0.5), 196, '1/2 = 0,5', '#c2410c', 16);
    s += T(350, 226, 'Mỗi số hữu tỉ là một điểm. Chia đơn vị thành b phần để đặt a/b (b > 0)', 'To plot a/b (b > 0), split each unit into b equal parts', { size: 13.5, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* Figure (check c-compare): zoom on -1..0 in twelfths */
  var figCompare = (function () {
    var s = '<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="220" fill="#f8fafc"/>';
    function x(v) { return 80 + (v + 1) * 480; }
    s += ln(60, 110, 580, 110, INK, 3.5) + '<path d="M580,110 l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var k = 0; k <= 12; k++) {
      var xx = 80 + k * 40, big = k % 12 === 0;
      s += ln(xx, 110 - (big ? 11 : 6), xx, 110 + (big ? 11 : 6), big ? INK : MUTED, big ? 3 : 2.5);
    }
    s += L(80, 142, '−1', INK, 17) + L(560, 142, '0', INK, 17);
    s += dot(x(-0.75), 110, 6, ORANGE) + L(x(-0.75), 168, '−3/4', '#c2410c', 18);
    s += dot(x(-2 / 3), 110, 6, BLUE) + L(x(-2 / 3), 76, '−2/3', '#1d4ed8', 18);
    s += T(320, 190, 'Mỗi ô nhỏ là 1/12', 'Each small cell is 1/12', { size: 13, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* Figure (why): cutting halves and thirds into sixths to add */
  var figAdd = (function () {
    var s = '<svg viewBox="0 0 700 280" xmlns="http://www.w3.org/2000/svg"><rect width="700" height="280" fill="#f8fafc"/>';
    var x0 = 110, w = 480;
    function bar(y, frac, color) {
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="34" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>';
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + (w * frac) + '" height="34" rx="6" fill="' + color + '" fill-opacity="0.55"/>';
    }
    bar(60, 1 / 2, BLUE); bar(120, 1 / 3, ORANGE); bar(180, 5 / 6, GREEN);
    for (var k = 1; k < 6; k++) s += ln(x0 + k * 80, 50, x0 + k * 80, 224, MUTED, 2.5, '5 5');
    s += L(60, 82, '1/2', '#1d4ed8', 18) + L(60, 142, '1/3', '#c2410c', 18) + L(60, 202, '5/6', '#14532d', 18);
    s += L(x0 + 120, 240, '3/6', '#14532d', 15) + L(x0 + 320, 240, '2/6', '#14532d', 15);
    s += T(350, 266, '1/2 + 1/3 = 3/6 + 2/6 = 5/6', '1/2 + 1/3 = 3/6 + 2/6 = 5/6', { size: 17, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* Figure (check c-mult): a 2x3 grid, half of a third */
  var figGrid = (function () {
    var s = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="260" fill="#f8fafc"/>';
    var x = 140, y = 50, cw = 60, ch = 90;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + (2 * ch) + '" fill="' + ORANGE + '" fill-opacity="0.35"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + GREEN + '" fill-opacity="0.75"/>';
    for (var i = 0; i <= 3; i++) s += ln(x + i * cw, y, x + i * cw, y + 2 * ch, INK, 2.5);
    for (var j = 0; j <= 2; j++) s += ln(x, y + j * ch, x + 3 * cw, y + j * ch, INK, 2.5);
    s += T(x + cw / 2, 30, '1/3 của hình', '1/3 of the shape', { size: 14, weight: 800, fill: '#c2410c' });
    s += T(x + cw / 2, y + 38, 'phần lấy', 'taken', { size: 12, weight: 700, fill: '#052e16' });
    s += box(380, 60, 240, 150, '#ffffff', PURPLE);
    s += T(500, 92, 'Cả hình: 6 ô bằng nhau', 'Whole: 6 equal cells', { size: 14, weight: 700, fill: INK });
    s += T(500, 128, 'Phần đậm: 1 ô', 'Dark part: 1 cell', { size: 14, weight: 700, fill: GREEN });
    s += T(500, 168, '1/2 của 1/3 là mấy phần?', '1/2 of 1/3 is what fraction?', { size: 14, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* Figure (summary): the whole lesson on one page */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="560" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M300,132 L105,180"/><path d="M350,132 L285,180"/><path d="M410,132 L475,180"/><path d="M460,132 L655,180"/></g>';
    s += box(230, 36, 300, 96, '#ede9fe', PURPLE);
    s += T(380, 64, 'SỐ HỮU TỈ · Q', 'RATIONAL NUMBERS · Q', { size: 20, weight: 800, fill: '#4c1d95' });
    s += T(380, 108, 'a/b với a, b nguyên, b ≠ 0', 'a/b with integer a, b and b ≠ 0', { size: 14, weight: 700, fill: INK });
    s += box(20, 180, 170, 110, '#ffffff', BLUE) + T(105, 208, 'Trục số', 'Number line', { size: 16, weight: 800, fill: '#1d4ed8' });
    s += T(105, 240, 'mỗi số một điểm', 'one point each', { size: 12.5, fill: INK }) + T(105, 268, 'bên phải lớn hơn', 'right > left', { size: 12.5, fill: INK });
    s += box(200, 180, 170, 110, '#ffffff', BLUE) + T(285, 208, 'So sánh', 'Compare', { size: 16, weight: 800, fill: '#1d4ed8' });
    s += T(285, 240, 'quy đồng mẫu dương', 'common positive bottom', { size: 12.5, fill: INK }) + T(285, 268, 'rồi so tử số', 'then compare tops', { size: 12.5, fill: INK });
    s += box(390, 180, 170, 110, '#ffffff', ORANGE) + T(475, 208, 'Cộng · trừ', 'Add · subtract', { size: 16, weight: 800, fill: '#c2410c' });
    s += T(475, 240, 'cùng cỡ miếng (quy đồng)', 'same piece size', { size: 12.5, fill: INK }) + T(475, 268, 'trừ = cộng số đối', 'subtract = add opposite', { size: 12.5, fill: INK });
    s += box(570, 180, 170, 110, '#ffffff', ORANGE) + T(655, 208, 'Nhân · chia', 'Multiply · divide', { size: 16, weight: 800, fill: '#c2410c' });
    s += T(655, 240, 'tử×tử, mẫu×mẫu', 'top×top, bottom×bottom', { size: 12.5, fill: INK }) + T(655, 268, 'số chia phải khác 0', 'divisor must be nonzero', { size: 12.5, fill: INK });
    s += box(20, 330, 720, 90, '#fef3c7', '#b45309') + T(380, 356, 'Ba cái bẫy', 'Three traps', { size: 16, weight: 800, fill: '#78350f' });
    s += T(140, 392, '−5 < −2 (nợ nhiều hơn thì nghèo hơn)', '-5 < -2 (more debt, poorer)', { size: 12.5, fill: INK });
    s += T(380, 392, '1/2 + 1/3 khác 2/5', '1/2 + 1/3 is not 2/5', { size: 12.5, fill: INK });
    s += T(620, 380, 'số dương chia cho 0 < b < 1', 'positive number ÷ (0 < b < 1)', { size: 12.5, fill: INK });
    s += T(620, 402, '→ kết quả lớn hơn', '→ larger result', { size: 11, fill: INK });
    s += box(20, 448, 720, 96, '#dcfce7', GREEN) + T(380, 476, 'Đời sống', 'Real life', { size: 15, weight: 800, fill: '#14532d' });
    s += T(380, 514, 'nhiệt độ âm · nợ/có · mực nước · công thức nấu ăn', 'negative temperatures · debt/credit · water levels · recipes', { size: 13.5, fill: INK });
    return s + '</svg>';
  })();

  /* Figure (apply): a river level gauge */
  var figGauge = (function () {
    var s = '<svg viewBox="0 0 660 300" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="300" fill="#f8fafc"/>';
    function y(m) { return 150 - 100 * m; }
    s += T(330, 24, 'Trạm đo mực nước sông', 'River level gauge', { size: 16, weight: 800, fill: INK });
    s += '<rect x="120" y="40" width="200" height="220" fill="#eff6ff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="122" y="' + y(-0.5) + '" width="196" height="' + (258 - y(-0.5)) + '" fill="' + BLUE + '" fill-opacity="0.45"/>';
    for (var m = -1; m <= 1; m += 0.25) {
      var big = m === 0 || m === Math.round(m);
      s += ln(104, y(m), 120, y(m), big ? INK : MUTED, big ? 3 : 2.5);
    }
    s += L(96, y(-0.5) + 6, '−1/2 m', '#1d4ed8', 15, 'end');
    s += ln(120, y(0), 320, y(0), PURPLE, 3, '7 5');
    s += T(98, y(0) + 5, 'vạch chuẩn 0', 'mark 0', { size: 13, weight: 800, fill: PURPLE, anchor: 'end' });
    s += ln(360, y(-0.5), 360, y(0.25) + 8, GREEN, 4) + '<path d="M360,' + (y(0.25)) + ' l-7,12 l14,0 z" fill="' + GREEN + '"/>';
    s += L(380, (y(-0.5) + y(0.25)) / 2 + 6, '+3/4 m', GREEN, 16, 'start');
    s += L(360, y(0.25) - 12, '?', PURPLE, 22);
    s += box(460, 70, 180, 110, '#ffffff', PURPLE);
    s += T(550, 104, 'Mực nước mới', 'New water level', { size: 15, weight: 800, fill: INK });
    s += T(550, 140, 'so với vạch chuẩn?', 'vs the mark?', { size: 15, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-rational',
    version: 1,
    minutes: 34,
    summary: { vi: 'Vì sao nợ 5 nghìn lại "nhỏ hơn" nợ 2 nghìn, và vì sao cộng 1/2 với 1/3 không thể ra 2/5.', en: 'Why owing 5 thousand is "less" than owing 2 thousand, and why adding 1/2 and 1/3 cannot give 2/5.' },

    terms: [
      { vi: 'số hữu tỉ', en: 'rational number', note: { vi: 'số viết được dạng a/b với a, b nguyên, b khác 0', en: 'a number writable as a/b with integers a, b and b not 0' } },
      { vi: 'tập hợp Q', en: 'the set Q', note: { vi: 'tập hợp tất cả các số hữu tỉ', en: 'the set of all rational numbers' } },
      { vi: 'số nguyên', en: 'integer' },
      { vi: 'phân số', en: 'fraction' },
      { vi: 'tử số', en: 'numerator' },
      { vi: 'mẫu số', en: 'denominator' },
      { vi: 'trục số', en: 'number line' },
      { vi: 'số đối', en: 'opposite (additive inverse)', note: { vi: 'hai số đối nhau cách 0 bằng nhau; số đối của 0 là 0', en: 'opposites are equally far from 0; the opposite of 0 is 0' } },
      { vi: 'quy đồng mẫu số', en: 'writing with a common denominator' },
      { vi: 'số nghịch đảo', en: 'reciprocal', note: { vi: 'nếu a và b khác 0, số nghịch đảo của a/b là b/a; tích bằng 1', en: 'if a and b are nonzero, the reciprocal of a/b is b/a; their product is 1' } }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Toán 7: tập hợp các số hữu tỉ (Bài 1)', en: 'Vietnamese Math 7 lessons: the set of rational numbers' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('số hữu tỉ toán 7 bài 1 tập hợp các số hữu tỉ') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Toán 7: cộng trừ nhân chia số hữu tỉ (Bài 2)', en: 'Vietnamese Math 7 lessons: adding, subtracting, multiplying, dividing rationals' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('cộng trừ nhân chia số hữu tỉ toán 7 bài 2') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Số hữu tỉ trên trục số và cộng phân số (tiếng Anh)', en: 'Rational numbers on the number line and adding fractions' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('rational numbers number line adding fractions Khan Academy') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong bản tin thời tiết mùa đông, đêm qua đỉnh Mẫu Sơn (Lạng Sơn) lạnh −2°C. Đến trưa trời hửng nắng, nhiệt độ tăng thêm đúng 5°C so với đêm qua.', en: 'A winter weather report: last night the Mau Son peak (Lang Son) was at -2°C. By noon the sun comes out and the temperature rises exactly 5°C from last night.' },
        figure: { svg: figTherm, alt: { vi: 'Nhiệt kế chỉ −2°C, mũi tên xanh đi lên 5°C, dấu hỏi ở mức nhiệt độ mới.', en: 'A thermometer reading -2°C, a green arrow going up 5°C, a question mark at the new temperature.' } },
        prompt: { vi: 'Nhiệt độ lúc trưa ở Mẫu Sơn là bao nhiêu?', en: 'What is the temperature at noon on Mau Son?' },
        options: [
          { text: { vi: '7°C, vì lấy 2 cộng 5.', en: '7°C, because 2 plus 5.' } },
          { text: { vi: '3°C, vì −2 cộng 5.', en: '3°C, because -2 plus 5.' } },
          { text: { vi: '−7°C, vì đã âm thì lạnh thêm.', en: '-7°C, because once negative it only gets colder.' } }
        ],
        answer: 1,
        reveal: { vi: 'Đúng là 3°C. Xuất phát từ −2 rồi ấm thêm 5, con đi lên 5 nấc trên trục số, vượt qua 0 và tới 3. Những số như −2, 3, và cả những phân số như −1/2, 3/4 đều là **số hữu tỉ**. Hôm nay con sẽ tự thấy vì sao các số này xếp được lên một trục số, so sánh được, và cộng trừ nhân chia được, mà không cần học vẹt quy tắc.', en: 'It is 3°C: starting at -2 and warming by 5, you climb 5 notches on the number line, cross 0 and land on 3. Numbers like -2, 3, and fractions like -1/2, 3/4 are all **rational numbers**. Today you will see why they fit on one number line, can be compared, and can be added, subtracted, multiplied and divided without memorising rules by rote.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Trục số dưới đây chạy từ −5 đến 5, mỗi ô nhỏ dài 1/6. Con **kéo điểm A và điểm B** (hoặc dùng thanh trượt) để đặt các số hữu tỉ. Bấm **Số đối của A** để thấy điểm biểu diễn số đối của A, đối xứng qua gốc 0. Rồi bấm **A đi thêm B** để xem phép cộng như một bước đi. Bài mô phỏng này chỉ chọn được các bội của 1/6. Chẳng hạn, 1/4 nằm giữa vạch 1/6 và 2/6, nên con không đặt được A đúng vào 1/4.', en: 'The number line below runs from -5 to 5 and is cut into small cells of 1/6. **Drag points A and B** (or use the sliders) to place rational numbers. Press **Opposite of A** to see the mirror point across 0, then **A walks B** to see addition as a walk. The simulator only selects multiples of 1/6. For instance, 1/4 lies between the 1/6 and 2/6 ticks, so you cannot put A exactly at 1/4.' },
        widget: 'm7-rational/line',
        tasks: [
          { id: 'place', auto: true, text: { vi: 'Kéo A đến ít nhất 3 vị trí khác nhau, trong đó có một điểm âm nằm giữa hai số nguyên (ví dụ giữa −2 và −1). Đọc giá trị phân số của nó.', en: 'Drag A to at least 3 different positions, including a negative point between two integers (for example between -2 and -1). Read its fraction value.' } },
          { id: 'compare', auto: true, text: { vi: 'Đặt A bên trái B, rồi đổi lại cho A bên phải B. Con nhìn dấu so sánh đổi chiều. Điểm ở bên nào thì lớn hơn?', en: 'Put A to the left of B, then swap so A is to the right of B. Watch the comparison sign flip: which side is greater?' } },
          { id: 'mirror', auto: true, text: { vi: 'Bật "Số đối của A" khi A dương và khi A âm. Hai điểm A và số đối của nó nằm thế nào so với 0?', en: 'Turn on "Opposite of A" with A positive and with A negative. How do A and its opposite sit relative to 0?' } },
          { id: 'walk', auto: true, text: { vi: 'Dùng "A đi thêm B", đặt A = −2, B = 5 rồi cho A đi, giống như bản tin thời tiết. Sau đó thử A = 1/2, B = 1/3 và đọc phép cộng ở dưới.', en: 'Use "A walks B": set A = -2, B = 5 and walk (just like the report). Then try A = 1/2, B = 1/3 and read the addition equation below.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Con đã quen dùng số tự nhiên để đếm và phân số để chia đều. Nhưng đời sống còn cần số âm, như nhiệt độ dưới 0, tiền nợ, mực nước dưới vạch chuẩn. Có lúc ta cần cả hai cùng một lúc, ví dụ mực nước thấp hơn vạch chuẩn nửa mét. Vậy loại số nào chứa được tất cả những số đó?', en: 'You know whole numbers for counting and fractions for sharing equally. But life also needs negative numbers: temperatures below 0, money owed, water below the mark. And sometimes both at once: water half a metre below the mark. What kind of number holds all of these?' } },
          { type: 'chain', title: { vi: 'Từ đếm số đến số hữu tỉ', en: 'From counting to rational numbers' }, items: [
            { vi: 'Số tự nhiên 0, 1, 2, 3… dùng để đếm đồ vật. Nhưng chúng không nói được "nợ 5 nghìn" hay "âm 2 độ".', en: 'Whole numbers 0, 1, 2, 3… count things. But they cannot show "owing 5 thousand" or "minus 2 degrees".' },
            { vi: 'Thêm các số âm vào, ta có số nguyên: …, −2, −1, 0, 1, 2… Số nguyên nói được nợ và nhiệt độ âm, nhưng chưa nói được "nửa mét".', en: 'Adding negatives gives the integers: …, -2, -1, 0, 1, 2… They show debt and cold, but not "half a metre".' },
            { vi: 'Phân số như 1/2, 3/4 nói được phần chia đều. Ghép cả hai nhu cầu lại, ta được các số viết được dưới dạng a/b với a, b nguyên, b khác 0.', en: 'Fractions like 1/2, 3/4 show equal shares. Combine both needs: numbers writable as a/b with integers a, b and b not 0.' },
            { vi: 'Đó là các **số hữu tỉ**, tập hợp của chúng kí hiệu là **Q**. Mọi số nguyên đều là số hữu tỉ, vì 5 = 5/1 và −2 = −2/1. Mọi phân số cũng vậy.', en: 'Those are the **rational numbers**, the set **Q**. Every integer is rational because 5 = 5/1, -2 = -2/1; every fraction is too.' }
          ] },
          { type: 'figure', svg: figLine,
            alt: { vi: 'Trục số từ −3 đến 3 chia nửa đơn vị. Điểm −3/2 và 3/2 đối nhau qua 0, cách 0 bằng nhau; điểm 1/2 = 0,5.', en: 'A number line from -3 to 3 in half units. The points -3/2 and 3/2 are opposites across 0 at equal distance; the point 1/2 = 0.5.' },
            caption: { vi: 'Mỗi số hữu tỉ là một điểm trên trục số.', en: 'Each rational number is one point on the number line.' } },
          { type: 'check', question: { id: 'c-place', type: 'mcq',
            prompt: { vi: 'Điểm biểu diễn số −3/2 trên trục số nằm ở đâu?', en: 'Where does the point for -3/2 sit on the number line?' },
            options: [
              { text: { vi: 'Giữa −2 và −1', en: 'Between -2 and -1' }, correct: true, feedback: { vi: '−3/2 = −1,5. Chia mỗi đơn vị làm 2 phần rồi đi 3 phần về bên trái từ 0, điểm sẽ rơi giữa −2 và −1.', en: '-3/2 = -1.5: cut each unit into 2 parts and step 3 parts left from 0; the point lands between -2 and -1.' } },
              { text: { vi: 'Giữa −1 và 0', en: 'Between -1 and 0' }, feedback: { vi: 'Đó là chỗ của −1/2. −3/2 có độ lớn 1,5 nên phải xa 0 hơn −1, tức là nằm bên trái −1.', en: 'That is where -1/2 sits. -3/2 has size 1.5, so it is farther from 0 than -1: left of -1.' } },
              { text: { vi: 'Giữa 1 và 2', en: 'Between 1 and 2' }, feedback: { vi: 'Số âm nằm bên trái 0. Con đã bỏ dấu âm và đặt 3/2 thay vì −3/2.', en: 'Negatives lie left of 0. You dropped the sign and placed 3/2 instead of -3/2.' } }
            ],
            explain: { vi: 'Con viết phân số với mẫu dương b, rồi chia mỗi đơn vị thành b phần bằng nhau. Từ 0, nếu a dương thì đi a phần sang phải. Nếu a âm thì đi sang trái số phần bằng số đối của a. Tử số bằng 0 thì ta được điểm 0.', en: 'Use a positive denominator b. Divide each unit into b equal parts. From 0, go a parts right if a is positive, or -a parts left if a is negative. A zero numerator gives the point 0.' } } },
          { type: 'chain', title: { vi: 'Vì sao số bên phải thì lớn hơn?', en: 'Comparing: why is the right greater?' }, items: [
            { vi: 'Trên trục số, đi từ trái sang phải là chiều tăng, vì đi sang phải một quãng nghĩa là cộng thêm một số dương. Nên điểm bên phải luôn lớn hơn điểm bên trái.', en: 'The number line grows left to right: moving right adds a positive amount. So the right point is always greater than the left point.' },
            { vi: 'Với hai phân số, ta quy đồng về cùng mẫu dương rồi so sánh tử số. Tử số lớn hơn thì số đó lớn hơn. Ví dụ 2/3 = 8/12 và 3/4 = 9/12 nên 2/3 < 3/4.', en: 'For two fractions, write them with the same positive denominator and compare numerators: the bigger numerator is the bigger number. E.g. 2/3 = 8/12 and 3/4 = 9/12, so 2/3 < 3/4.' },
            { vi: 'Số âm thì ngược với cảm giác "số to hơn thì lớn hơn". Ví dụ −5/6 và −2/3 = −4/6. Vì −5 < −4 nên −5/6 < −2/3. Càng xa 0 về bên trái thì số càng nhỏ.', en: 'Negatives reverse the "bigger digits" instinct: -5/6 and -2/3 = -4/6; since -5 < -4, -5/6 < -2/3. Farther left of 0 means smaller.' },
            { vi: 'Mọi số âm đều nhỏ hơn 0 và nhỏ hơn mọi số dương. Số 0 là ranh giới.', en: 'Every negative is less than 0 and less than every positive. Zero is the boundary.' }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"−5 lớn hơn −2 vì 5 lớn hơn 2."** Sai. Con thử nghĩ bằng tiền nợ. Nợ 5 nghìn thì nghèo hơn nợ 2 nghìn, nên −5 < −2. Nghĩ bằng nhiệt độ thì −5°C lạnh hơn −2°C. Trên trục số, −5 nằm bên trái −2. Trong hai số âm, số có điểm biểu diễn xa 0 hơn thì nhỏ hơn.', en: '**"-5 is greater than -2 because 5 is greater than 2."** Wrong. Think in debt: owing 5 thousand is poorer than owing 2 thousand, so -5 < -2. Think in temperature: -5°C is colder than -2°C. On the line, -5 lies left of -2. Of two negative numbers, the one farther from 0 is smaller.' } },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            figure: { svg: figCompare, alt: { vi: 'Đoạn trục số từ −1 đến 0 chia 12 ô. Điểm −3/4 và −2/3 được đánh dấu.', en: 'The segment from -1 to 0 cut into 12 cells. The points -3/4 and -2/3 are marked.' } },
            prompt: { vi: 'So sánh −2/3 và −3/4. Dấu nào đúng?', en: 'Compare -2/3 and -3/4. Which sign is correct?' },
            options: [
              { text: { vi: '−2/3 > −3/4', en: '-2/3 > -3/4' }, correct: true, feedback: { vi: 'Quy đồng mẫu 12 thì −2/3 = −8/12 và −3/4 = −9/12. Vì −8 > −9 nên −2/3 > −3/4. Trên trục số, −2/3 nằm bên phải.', en: 'Common denominator 12: -2/3 = -8/12, -3/4 = -9/12. Since -8 > -9, -2/3 > -3/4; on the line -2/3 is to the right.' } },
              { text: { vi: '−2/3 < −3/4', en: '-2/3 < -3/4' }, feedback: { vi: 'Con so 8 < 9 rồi giữ nguyên dấu. Nhưng với số âm, số nào có tử lớn hơn (−8 > −9) mới là số lớn hơn, vì −8/12 nằm bên phải −9/12.', en: 'You compared 8 < 9 and kept the sign. But for negatives the larger (less negative) numerator wins: -8 > -9, and -8/12 lies right of -9/12.' } },
              { text: { vi: '−2/3 = −3/4', en: '-2/3 = -3/4' }, feedback: { vi: 'Hai phân số chỉ bằng nhau khi quy đồng về cùng mẫu mà tử số cũng bằng nhau. Ở đây −8/12 khác −9/12. Nhìn hình thì hai điểm không trùng nhau.', en: 'Two fractions are equal only if a common denominator gives the same numerator: -8/12 differs from -9/12. In the picture the points do not coincide.' } }
            ],
            explain: { vi: 'Muốn so sánh số hữu tỉ âm, ta quy đồng về mẫu dương. Số nào có tử số lớn hơn thì số đó lớn hơn (ít âm hơn).', en: 'To compare negative rationals: use a common positive denominator; the larger numerator is the larger (less negative) number.' } } },
          { type: 'text', text: { vi: 'Ở bước 2, con đã thấy cộng một số là bước thêm trên trục số. Cộng số dương thì đi sang phải, cộng số âm thì đi sang trái. Trừ một số chính là cộng số đối của nó, ví dụ 3 − 5 = 3 + (−5) = −2. Vậy mọi phép trừ đều quay về phép cộng.', en: 'In step 2, adding a number means stepping on along the line: adding a positive steps right, adding a negative steps left. Subtracting a number is adding its opposite: 3 - 5 = 3 + (-5) = -2. So every subtraction turns into addition.' } },
          { type: 'chain', title: { vi: 'Vì sao khi cộng phân số phải cùng cỡ miếng?', en: 'Adding fractions: why the same piece size?' }, items: [
            { vi: '1/2 là "1 miếng cỡ một nửa", còn 1/3 là "1 miếng cỡ một phần ba". Hai cỡ miếng khác nhau thì không đếm gộp được, vì một miếng to và một miếng nhỏ không giống nhau.', en: '1/2 is "1 piece of size half", 1/3 is "1 piece of size third". Different piece sizes cannot be counted together, just like you cannot tally mismatched pieces.' },
            { vi: 'Cắt cả hai về cùng cỡ miếng 1/6 thì 1/2 = 3/6 và 1/3 = 2/6. Bây giờ các miếng cùng cỡ nên đếm gộp được: 3 miếng + 2 miếng = 5 miếng cỡ 1/6.', en: 'Cut both into the same piece size 1/6: 1/2 = 3/6 and 1/3 = 2/6. Now the sizes match and you can count: 3 pieces + 2 pieces = 5 pieces of size 1/6.' },
            { vi: 'Vậy 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Tổng quát: a/b + c/d = (a×d + c×b)/(b×d). Phép trừ làm tương tự, hoặc con cộng với số đối.', en: 'So 1/2 + 1/3 = 3/6 + 2/6 = 5/6. In general: a/b + c/d = (a×d + c×b)/(b×d). Subtraction works the same way, or add the opposite.' }
          ] },
          { type: 'figure', svg: figAdd,
            alt: { vi: 'Ba thanh bằng nhau: thanh 1 tô 1/2, thanh 2 tô 1/3, thanh 3 cắt thành 6 ô và tô 5 ô. Các vạch đứt cho thấy 1/2 = 3/6 và 1/3 = 2/6.', en: 'Three equal bars: the first shades 1/2, the second 1/3, the third is cut into 6 cells with 5 shaded. Dashed lines show 1/2 = 3/6 and 1/3 = 2/6.' },
            caption: { vi: 'Cùng cỡ miếng 1/6 thì mới cộng được tử số.', en: 'Only with the same piece size 1/6 can the numerators add.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cộng tử với tử, mẫu với mẫu, nên 1/2 + 1/3 = 2/5."** Sai. Cộng thêm một lượng dương mà kết quả 2/5 lại nhỏ hơn 1/2 ban đầu thì vô lí. Con thử 1/2 + 1/2 xem. Cách đó cho 2/4 = 1/2, tức là cộng thêm một nửa mà số không tăng. Phải quy đồng mẫu rồi mới cộng tử số. (Chỉ với phép nhân mới là tử nhân tử, mẫu nhân mẫu.)', en: '**"Add top to top and bottom to bottom": 1/2 + 1/3 = 2/5.** Wrong. Adding a positive amount gives 2/5, smaller than the starting 1/2: absurd. Try 1/2 + 1/2: that method gives 2/4 = 1/2, adding a half with no growth. You must use a common denominator before adding numerators. (Only multiplication is top×top, bottom×bottom.)' } },
          { type: 'chain', title: { vi: 'Nhân và chia', en: 'Multiplying and dividing' }, items: [
            { vi: '1/2 × 1/3 nghĩa là lấy một nửa của một phần ba. Cắt phần ba làm 2 rồi lấy 1, ta được 1 ô trong 6 ô của cả hình, tức là 1/6. Vì thế ta nhân tử với tử, mẫu với mẫu: số ô lấy là 1×1, tổng số ô là 2×3.', en: '1/2 × 1/3 means taking half of a third. Cut the third in 2 and take 1: that is 1 cell out of the whole\'s 6 cells, i.e. 1/6. That is why you multiply tops and bottoms: taken cells = 1×1, total cells = 2×3.' },
            { vi: 'Với hai thừa số khác 0, cùng dấu thì tích dương, khác dấu thì tích âm. Có thừa số 0 thì tích bằng 0. Ví dụ (−2/3) × (−3/4) = +6/12 = 1/2.', en: 'For two nonzero factors, like signs give a positive product and unlike signs a negative product. A zero factor makes the product zero. E.g. (-2/3) × (-3/4) = +6/12 = 1/2.' },
            { vi: 'Với số chia khác 0, chia nghĩa là đi tìm số mà nhân với số chia thì được số bị chia. Chẳng hạn 3/4 : 2/3 hỏi "2/3 nhân với số nào thì ra 3/4?". Nhân với số nghịch đảo 3/2 làm đúng điều đó, vì 2/3 × 3/2 = 1. Vậy 3/4 : 2/3 = 3/4 × 3/2 = 9/8.', en: 'With a nonzero divisor, division asks which number times the divisor gives the dividend: 3/4 : 2/3 asks "2/3 times what gives 3/4?". Multiplying by the reciprocal 3/2 does exactly that because 2/3 × 3/2 = 1. So 3/4 : 2/3 = 3/4 × 3/2 = 9/8.' }
          ] },
          { type: 'chain', title: { vi: 'Tính nhanh nhờ đổi chỗ và nhóm lại', en: 'Calculate efficiently by reordering and grouping' }, items: [
            { vi: 'Trong một tổng, ta có thể đổi chỗ và nhóm các số hạng. Chẳng hạn, −2/3 + 1/2 + 2/3 = (−2/3 + 2/3) + 1/2 = 1/2.', en: 'In a sum you can reorder and group the terms. For example: -2/3 + 1/2 + 2/3 = (-2/3 + 2/3) + 1/2 = 1/2.' },
            { vi: 'Muốn trừ một biểu thức, ta cộng số đối của biểu thức đó. Vì thế khi bỏ ngoặc sau dấu trừ, ta đổi dấu từng số hạng trong ngoặc. Ví dụ 1/2 − (1/2 − 2/3) = 1/2 − 1/2 + 2/3 = 2/3.', en: 'To subtract an expression, add its opposite. So when removing parentheses after a minus sign, reverse the signs inside: 1/2 - (1/2 - 2/3) = 1/2 - 1/2 + 2/3 = 2/3.' },
            { vi: 'Tính chất phân phối giúp ta nhóm lại trước khi nhân. Ví dụ (−3/4) × 1/3 + (−3/4) × 2/3 = (−3/4) × (1/3 + 2/3) = −3/4.', en: 'The distributive property lets you group before multiplying: (-3/4) × 1/3 + (-3/4) × 2/3 = (-3/4) × (1/3 + 2/3) = -3/4.' }
          ] },
          { type: 'check', question: { id: 'c-mult', type: 'mcq',
            figure: { svg: figGrid, alt: { vi: 'Hình chữ nhật chia 6 ô bằng nhau (3 cột, 2 hàng). Cột đầu là 1/3 của hình; nửa trên của cột đó được tô đậm.', en: 'A rectangle cut into 6 equal cells (3 columns, 2 rows). The first column is 1/3 of the shape; its top half is shaded dark.' } },
            prompt: { vi: 'Nhìn lưới ô, vì sao 1/2 × 1/3 = 1/6?', en: 'Look at the cell grid: why is 1/2 × 1/3 = 1/6?' },
            options: [
              { text: { vi: 'Cả hình có 6 ô bằng nhau, phần lấy đúng 1 ô', en: 'The whole has 6 equal cells and the taken part is exactly 1 cell' }, correct: true, feedback: { vi: 'Lấy một nửa của một phần ba thì phần ba bị cắt đôi, lấy một nửa là 1 ô. Cả hình có 2×3 = 6 ô nên kết quả là 1/6.', en: 'Half of a third: the third is cut in two and one half taken is 1 cell; the whole has 2×3 = 6 cells, so it is 1/6.' } },
              { text: { vi: 'Vì cộng tử với tử, mẫu với mẫu', en: 'Because you add top to top and bottom to bottom' }, feedback: { vi: 'Cách đó đã sai cho phép cộng, và ở đây 1+1=2, 2+3=5 cho 2/5 chứ không phải 1/6. Nhân là lấy một phần của một phần.', en: 'That method is already wrong for addition, and here 1+1=2, 2+3=5 gives 2/5, not 1/6. Multiplication is taking a part of a part.' } },
              { text: { vi: 'Vì nhân luôn làm số lớn hơn nên phải hơn 1/3', en: 'Because multiplying always makes a number bigger, so it must exceed 1/3' }, feedback: { vi: 'Ở đây, nhân số dương 1/3 với 1/2 nghĩa là lấy một nửa của nó, nên kết quả nhỏ đi: 1/6 < 1/3. Nhìn lưới: phần đậm nhỏ hơn cột 1/3.', en: 'Here, multiplying the positive number 1/3 by 1/2 takes half of it, so the result is smaller: 1/6 < 1/3. In the grid the dark part is smaller than the 1/3 column.' } }
            ],
            explain: { vi: 'Hình cho thấy cách lấy một nửa của một phần ba. Quy tắc nhân phân số là nhân hai tử số và nhân hai mẫu số.', en: 'The grid shows half of a third. To multiply fractions, multiply their numerators and multiply their denominators.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ có số hữu tỉ Q ở giữa, bốn nhánh là Trục số, So sánh, Cộng trừ, Nhân chia. Hàng dưới là ba cái bẫy và ứng dụng đời sống.', en: 'Diagram: Rational numbers Q in the centre with four branches Number line, Compare, Add/subtract, Multiply/divide; below are three traps and real-life uses.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { vi: 'Số hữu tỉ là số viết được dạng a/b với a, b nguyên, b khác 0. Tập hợp Q chứa cả số nguyên và phân số.', en: 'A rational is writable as a/b with integers a, b and b not 0; the set Q contains integers and fractions.' },
          { vi: 'Mỗi số hữu tỉ là một điểm trên trục số, điểm bên phải thì lớn hơn. Hai số đối nhau thì có hai điểm đối xứng qua 0. Số đối của 0 là 0.', en: 'Each rational is one point on the line; the right point is greater. Opposites reflect across 0. The opposite of 0 is 0.' },
          { vi: 'Muốn so sánh, ta quy đồng về mẫu dương rồi so tử số. Trong hai số âm, số nằm xa 0 hơn thì nhỏ hơn (−5 < −2).', en: 'Compare: common positive denominator, then numerators; of two negatives, the one farther from 0 is smaller (-5 < -2).' },
          { vi: 'Muốn cộng trừ, ta quy đồng về cùng cỡ miếng rồi cộng trừ tử số. Trừ một số là cộng với số đối của nó.', en: 'Add/subtract: cut to the same piece size then add/subtract numerators; subtracting is adding the opposite.' },
          { vi: 'Khi nhân phân số, ta nhân hai tử số và nhân hai mẫu số. Muốn chia cho một số khác 0, ta nhân với số nghịch đảo của nó.', en: 'Multiply the numerators and multiply the denominators. To divide by a nonzero number, multiply by its reciprocal.' },
          { vi: 'Cộng tử với tử, mẫu với mẫu là sai. Chia một số dương cho một số lớn hơn 0 và nhỏ hơn 1 thì kết quả lớn hơn số bị chia.', en: 'Adding tops and bottoms is wrong; dividing a positive number by a number between 0 and 1 gives a result larger than the dividend.' }
        ],
        links: [
          { lesson: 'm3-fractions', note: { vi: 'Bài "Một phần mấy" ở lớp 3 cho con khái niệm phân số và chia đều. Bài này nâng phân số lên thành số hữu tỉ có dấu và đặt chúng lên trục số.', en: 'The grade-3 "Unit fractions" lesson gave you fractions and equal sharing; this lesson lifts fractions to signed rationals and places them on the number line.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi số vào đúng khoảng trên trục số.', en: 'Put each number in the right interval on the number line.' },
            buckets: [
              { id: 'lt', label: { vi: 'Nhỏ hơn −1', en: 'Less than -1' } },
              { id: 'mid', label: { vi: 'Từ −1 đến 0', en: 'From -1 to 0' } },
              { id: 'gt', label: { vi: 'Lớn hơn 0', en: 'Greater than 0' } }
            ],
            items: [
              { text: { vi: '−5/4', en: '-5/4' }, bucket: 'lt', feedback: { vi: '−5/4 = −1,25, nằm xa 0 hơn −1 về bên trái nên nhỏ hơn −1.', en: '-5/4 = -1.25: farther left of 0 than -1, so less than -1.' } },
              { text: { vi: '−2/3', en: '-2/3' }, bucket: 'mid', feedback: { vi: '−2/3 ≈ −0,67 nên nằm giữa −1 và 0.', en: '-2/3 is about -0.67: between -1 and 0.' } },
              { text: { vi: '0,3', en: '0.3' }, bucket: 'gt', feedback: { vi: '0,3 = 3/10 là số dương nên lớn hơn 0.', en: '0.3 = 3/10 is positive, so greater than 0.' } },
              { text: { vi: '−0,9', en: '-0.9' }, bucket: 'mid', feedback: { vi: '−0,9 = −9/10, gần 0 hơn −1 nên vẫn lớn hơn −1, tức là nằm trong khoảng từ −1 đến 0.', en: '-0.9 = -9/10: closer to 0 than -1, so still greater than -1, inside -1 to 0.' } },
              { text: { vi: '7/2', en: '7/2' }, bucket: 'gt', feedback: { vi: '7/2 = 3,5 là số dương nên lớn hơn 0.', en: '7/2 = 3.5 is positive, so greater than 0.' } },
              { text: { vi: '−3/2', en: '-3/2' }, bucket: 'lt', feedback: { vi: '−3/2 = −1,5 nên nằm bên trái −1, tức là nhỏ hơn −1.', en: '-3/2 = -1.5: left of -1, so less than -1.' } }
            ],
            explain: { vi: 'Con đổi mỗi số ra phân số hoặc số thập phân, rồi xem nó nằm ở đâu so với −1 và 0: bên trái −1, giữa −1 và 0, hay bên phải 0.', en: 'Turn each number into a fraction or decimal and see where it sits against -1 and 0: left of -1, between -1 and 0, or right of 0.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các số từ **nhỏ nhất** đến **lớn nhất**.', en: 'Put the numbers from SMALLEST to LARGEST:' },
            items: [
              { text: { vi: '−3/2', en: '-3/2' } },
              { text: { vi: '−5/6', en: '-5/6' } },
              { text: { vi: '0', en: '0' } },
              { text: { vi: '1/4', en: '1/4' } },
              { text: { vi: '2/3', en: '2/3' } }
            ],
            wrongFeedback: { vi: 'Số âm đứng trước 0, số dương đứng sau. Trong các số âm, số nào nằm xa 0 hơn về bên trái thì nhỏ hơn. Chẳng hạn −3/2 = −1,5 nhỏ hơn −5/6 ≈ −0,83.', en: 'Negatives come before 0, positives after. Among negatives, the one farther left of 0 is smaller: -3/2 = -1.5 is less than -5/6 (about -0.83).' },
            explain: { vi: 'Thứ tự đúng là −3/2 < −5/6 < 0 < 1/4 < 2/3. Trên trục số, đi từ trái sang phải chính là đi từ nhỏ đến lớn.', en: 'Correct order: -3/2 < -5/6 < 0 < 1/4 < 2/3. On the line, left to right is smallest to largest.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Mai tính 1/2 + 1/3 = 2/5 (cộng tử với tử, mẫu với mẫu). Mai sai ở đâu?', en: 'Mai computes 1/2 + 1/3 = 2/5 (adding top to top, bottom to bottom). Where is Mai wrong?' },
            options: [
              { text: { vi: 'Phải quy đồng mẫu rồi cộng tử số: 3/6 + 2/6 = 5/6', en: 'Use a common denominator then add numerators: 3/6 + 2/6 = 5/6' }, correct: true, feedback: { vi: 'Đúng. Hai phân số khác cỡ miếng phải cắt về cùng cỡ 1/6 rồi mới cộng: 3 + 2 = 5 miếng, tức là 5/6. Và 5/6 > 1/2, đúng như ta mong đợi khi cộng thêm một lượng dương.', en: 'Right. Different piece sizes must be cut to the same size 1/6 before adding: 3 + 2 = 5 pieces, i.e. 5/6. And 5/6 > 1/2, as expected when adding a positive.' } },
              { text: { vi: 'Mai chỉ sai vì chưa rút gọn 2/5', en: 'Mai is only wrong for not reducing 2/5' }, feedback: { vi: '2/5 đã tối giản rồi. Lỗi không nằm ở rút gọn mà ở cách cộng. Cộng tử với tử, mẫu với mẫu cho 2/5, nhỏ hơn 1/2 dù đang cộng thêm 1/3.', en: '2/5 is already in lowest terms. The error is not reducing but the method: adding tops and bottoms gives 2/5, less than 1/2 even though 1/3 was added.' } },
              { text: { vi: 'Phải lấy tử cộng tử nhưng mẫu nhân mẫu: 2/6', en: 'Add tops but multiply bottoms: 2/6' }, feedback: { vi: 'Đó là trộn lẫn quy tắc cộng và nhân. 6 là một mẫu chung đúng, nhưng phải đổi cả tử số: 1/2 = 3/6 và 1/3 = 2/6, nên tử của tổng là 3 + 2 = 5.', en: 'That mixes the addition and multiplication rules. 6 is a valid common denominator, but the numerators must change too: 1/2 = 3/6 and 1/3 = 2/6, so the sum has numerator 3 + 2 = 5.' } },
              { text: { vi: 'Không sai, cộng phân số là cộng tử với tử, mẫu với mẫu', en: 'Not wrong: adding fractions means adding tops and bottoms' }, feedback: { vi: 'Con thử 1/2 + 1/2 xem. Cách đó cho 2/4 = 1/2, tức là thêm một nửa mà số không tăng. Vô lí. Phải quy đồng mẫu.', en: 'Try 1/2 + 1/2: that method gives 2/4 = 1/2, adding a half with no growth. Absurd. Use a common denominator.' } }
            ],
            explain: { vi: 'Cộng phân số là đếm các miếng cùng cỡ: quy đồng mẫu rồi cộng tử số, không cộng mẫu số.', en: 'Adding fractions counts same-size pieces: common denominator then add numerators, never add denominators.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con đang ở điểm −1/2 trên trục số. Nếu con cộng thêm một số âm nữa, điểm đến nằm đâu so với −1/2?', en: 'You stand at -1/2 on the number line. If you add another negative number, where does the landing point sit relative to -1/2?' },
            options: [
              { text: { vi: 'Bên trái −1/2 (nhỏ hơn)', en: 'Left of -1/2 (smaller)' }, correct: true, feedback: { vi: 'Cộng số âm là bước sang trái, nên điểm đến nhỏ hơn −1/2. Ví dụ −1/2 + (−1/4) = −3/4.', en: 'Adding a negative steps left, so the landing point is less than -1/2. E.g. -1/2 + (-1/4) = -3/4.' } },
              { text: { vi: 'Bên phải, vì cộng thì luôn lớn hơn', en: 'Right, because adding always makes it greater' }, feedback: { vi: '"Cộng thì lớn hơn" chỉ đúng khi cộng số dương. Cộng số âm là đi sang trái. Chẳng hạn vay thêm 1 nghìn thì số dư ròng giảm thêm 1 nghìn.', en: '"Adding makes it greater" holds only for adding positives. Adding a negative steps left, for example, taking on another thousand of debt lowers the net balance by another thousand.' } },
              { text: { vi: 'Về 0, vì hai số âm triệt tiêu nhau', en: 'Back at 0, because two negatives cancel' }, feedback: { vi: 'Hai số âm cộng nhau càng âm hơn, không triệt tiêu. Chỉ số đối của nhau (như −1/2 và 1/2) mới cộng về 0.', en: 'Two negatives add to something more negative, they do not cancel. Only opposites (like -1/2 and 1/2) add to 0.' } }
            ],
            explain: { vi: 'Cộng số dương đi phải, cộng số âm đi trái. Dấu của số được cộng quyết định chiều bước đi.', en: 'Adding a positive steps right, adding a negative steps left. The sign of the added number sets the direction.' } },

          { id: 'p-temp', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Sa Pa đêm qua −3°C. Trưa nay nhiệt độ tăng 5°C. Nhiệt độ lúc trưa là bao nhiêu °C?', en: 'Sa Pa was -3°C last night. By noon the temperature rises 5°C. What is the noon temperature in °C?' },
            answer: 2, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: -8, feedback: { vi: 'Con lấy −3 − 5. Nhưng "tăng 5°C" là cộng 5, đi lên trên trục số, không phải đi xuống.', en: 'You did -3 - 5. But "rises 5°C" means add 5, stepping up the line, not down.' } },
              { value: 8, feedback: { vi: 'Con lấy 3 + 5, bỏ dấu âm của −3. Phải bắt đầu từ −3 rồi mới cộng 5.', en: 'You did 3 + 5, dropping the sign of -3. Start at -3, then add 5.' } }
            ],
            wrongFeedback: { vi: 'Bắt đầu ở −3 rồi đi lên 5 nấc, vượt qua 0 để tới 2. Tức là −3 + 5 = 2.', en: 'Start at -3 and climb 5 notches: cross 0 to reach 2. That is -3 + 5 = 2.' },
            explain: { vi: '−3 + 5 = 2°C. Từ −3 đi lên 3 nấc tới 0, còn 2 nấc nữa tới 2.', en: '-3 + 5 = 2°C. From -3 climb 3 notches to 0, then 2 more to 2.' } },

          { id: 'p-water', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mực nước hồ đang thấp hơn vạch chuẩn 3/4 m. Sau mưa, mực nước dâng thêm 1/2 m. Mực nước mới còn thấp hơn vạch chuẩn bao nhiêu mét? Ghi số thập phân dương.', en: 'A lake is 3/4 m below the mark. After rain the level rises 1/2 m. How many metres below the mark is the new level? Enter a positive decimal.' },
            answer: 0.25, tolerance: 0.001, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1.25, feedback: { vi: 'Con cộng 3/4 + 1/2 = 5/4, bỏ dấu âm của mực nước ban đầu. Mực nước bắt đầu ở −3/4, và dâng thêm 1/2 nghĩa là −3/4 + 1/2.', en: 'You added 3/4 + 1/2 = 5/4, dropping the sign of the starting level. It starts at -3/4; rising 1/2 is -3/4 + 1/2.' } },
              { value: -0.25, feedback: { vi: '−1/4 là độ cao so với vạch chuẩn (âm nghĩa là dưới vạch). Câu hỏi là "thấp hơn bao nhiêu", nên con ghi độ lớn 1/4 = 0,25.', en: '-1/4 is the height relative to the mark (negative = below). The question asks "how far below", so give the size 1/4 = 0.25.' } }
            ],
            wrongFeedback: { vi: 'Quy đồng mẫu 4 thì −3/4 + 2/4 = −1/4. Mực nước mới ở dưới vạch 1/4 m, tức là 0,25 m.', en: 'Common denominator 4: -3/4 + 2/4 = -1/4. The new level is 1/4 m below the mark, i.e. 0.25 m.' },
            explain: { vi: '−3/4 + 1/2 = −3/4 + 2/4 = −1/4. Vậy mực nước vẫn còn thấp hơn vạch 0,25 m.', en: '-3/4 + 1/2 = -3/4 + 2/4 = -1/4. Still 0.25 m below the mark.' } },

          { id: 'p-sign', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Nam tính (−2/3) × (−3/4) = −1/2. Nam sai ở đâu?', en: 'Nam computes (-2/3) × (-3/4) = -1/2. Where is Nam wrong?' },
            options: [
              { text: { vi: 'Hai số âm nhân nhau cho số dương, phải là +1/2', en: 'Two negatives multiply to a positive: it must be +1/2' }, correct: true, feedback: { vi: 'Đúng. Độ lớn 2/3 × 3/4 = 6/12 = 1/2 là đúng, nhưng hai số cùng dấu âm thì tích dương, tức là +1/2.', en: 'Right. The size 2/3 × 3/4 = 6/12 = 1/2 is correct, but same (negative) signs give a positive product: +1/2.' } },
              { text: { vi: 'Không sai, tích hai số âm vẫn âm', en: 'Not wrong: the product of two negatives stays negative' }, feedback: { vi: 'Theo quy tắc dấu, hai số cùng dấu cho tích dương, hai số khác dấu cho tích âm. Hai số âm cùng dấu nên tích dương.', en: 'Sign rule: same signs give positive, different signs give negative. Two negatives share a sign, so the product is positive.' } },
              { text: { vi: 'Sai vì phải nghịch đảo số thứ hai rồi nhân', en: 'Wrong because you must flip the second number then multiply' }, feedback: { vi: 'Nghịch đảo chỉ dùng cho phép chia. Đây là phép nhân, nên con nhân thẳng tử với tử, mẫu với mẫu, rồi xét dấu.', en: 'Reciprocals are only for division. This is multiplication: multiply tops and bottoms directly, then fix the sign.' } }
            ],
            explain: { vi: 'Khi nhân số hữu tỉ, ta nhân độ lớn rồi đặt dấu theo quy tắc: cùng dấu thì dương, khác dấu thì âm.', en: 'Multiplying rationals: multiply the sizes, then set the sign by same-signs-positive, different-signs-negative.' } },

          { id: 'p-div', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Con chia một số dương cho 2/3 (một số nhỏ hơn 1). Không cần tính, con đoán xem kết quả lớn hơn, nhỏ hơn hay bằng số ban đầu?', en: 'You divide a positive number by 2/3 (a number below 1). Without computing, predict the result against the starting number.' },
            options: [
              { text: { vi: 'Lớn hơn số ban đầu', en: 'Larger than the starting number' }, correct: true, feedback: { vi: 'Chia cho 2/3 là nhân với 3/2 > 1, nên kết quả tăng. Ví dụ 3/4 : 2/3 = 9/8 > 3/4.', en: 'Dividing by 2/3 is multiplying by 3/2 > 1, so the result grows. E.g. 3/4 : 2/3 = 9/8 > 3/4.' } },
              { text: { vi: 'Nhỏ hơn, vì phép chia luôn làm giảm', en: 'Smaller, because division always shrinks' }, feedback: { vi: 'Với số bị chia dương, chia cho số lớn hơn 1 làm kết quả nhỏ đi. Chia cho 2/3 lại là nhân với 3/2, nên kết quả lớn hơn.', en: '"Division shrinks" can apply to a positive dividend when the divisor is greater than 1. Here 0 < 2/3 < 1. Dividing by 2/3 asks "how many such small pieces fit", so you get more.' } },
              { text: { vi: 'Bằng số ban đầu', en: 'Equal to the starting number' }, feedback: { vi: 'Số dương này chỉ giữ nguyên nếu chia cho 1. Chia cho 2/3 là nhân với 3/2, nên kết quả tăng.', en: 'Dividing this positive number by 1 leaves it unchanged. Dividing by 2/3 multiplies it by 3/2, making it larger.' } }
            ],
            explain: { vi: 'Với số bị chia dương, chia cho số nằm giữa 0 và 1 làm kết quả lớn hơn. Chia cho số lớn hơn 1 làm kết quả nhỏ hơn.', en: 'For a positive dividend, dividing by a number between 0 and 1 makes it larger; dividing by more than 1 makes it smaller.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Số hữu tỉ có dấu xuất hiện mỗi ngày, như bản tin nhiệt độ, số dư tài khoản, trạm đo mực nước sông. Hãy dùng trục số và quy tắc dấu để tìm kết quả mà không cần máy tính.', en: 'Signed rationals appear every day: weather forecasts, account balances, river level gauges. Use the number line and the sign rules to work out results without a calculator.' },
        figure: { svg: figGauge,
          alt: { vi: 'Bể trạm đo mực nước: vạch chuẩn 0 ở giữa, mực nước đang ở −1/2 m, mũi tên xanh dâng +3/4 m, dấu hỏi ở mức mới.', en: 'A gauge tank: mark 0 in the middle, the level at -1/2 m, a green arrow rising +3/4 m, a question mark at the new level.' },
          caption: { vi: 'Mực nước dưới vạch là số âm, dâng lên là cộng số dương.', en: 'Below the mark is negative; rising adds a positive.' } },
        questions: [
          { id: 'a-bank', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Tài khoản của bố có 200 nghìn đồng. Bố trả tiền điện 250 nghìn, và ngân hàng cho phép tài khoản bị âm (gọi là thấu chi). Số dư mới là bao nhiêu?', en: 'Dad\'s account holds 200 thousand dong. He pays a 250 thousand electricity bill (overdraft allowed). What is the new balance?' },
            options: [
              { text: { vi: '−50 nghìn (âm 50 nghìn)', en: '-50 thousand (negative 50 thousand)' }, correct: true, feedback: { vi: '200 − 250 = −50. Trả nhiều hơn số tiền đang có thì tài khoản bị âm, tức là bố nợ ngân hàng 50 nghìn.', en: '200 - 250 = -50: paying more than you hold makes the balance negative, i.e. Dad owes the bank 50 thousand.' } },
              { text: { vi: '50 nghìn', en: '50 thousand' }, feedback: { vi: '250 − 200 = 50 là số tiền còn thiếu. Số dư phải mang dấu âm. Trả nhiều hơn số tiền đang có thì số dư âm, nên 200 − 250 = −50, không phải +50.', en: '250 - 200 = 50 is the shortfall. The balance must carry a minus sign. Paying more than you hold must be negative: 200 - 250 = -50, not +50.' } },
              { text: { vi: '−450 nghìn', en: '-450 thousand' }, feedback: { vi: 'Con cộng 200 + 250 rồi đặt dấu âm. Trả tiền là trừ khỏi số dư: 200 − 250, không phải cộng hai số.', en: 'You added 200 + 250 then made it negative. Paying subtracts from the balance: 200 - 250, not adding the two.' } }
            ],
            explain: { vi: 'Số dư bằng số tiền có trừ số tiền trả. Kết quả âm nghĩa là nợ (thấu chi).', en: 'Balance = held - paid. A negative result means debt (overdraft).' } },

          { id: 'a-flood', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mực nước sông tại trạm đo đang thấp hơn vạch chuẩn 1/2 m. Sau trận mưa, mực nước dâng 3/4 m. Mực nước mới so với vạch chuẩn thế nào?', en: 'The river at the gauge is 1/2 m below the mark. After a storm the level rises 3/4 m. How does the new level compare with the mark?' },
            options: [
              { text: { vi: 'Cao hơn vạch 1/4 m', en: '1/4 m above the mark' }, correct: true, feedback: { vi: '−1/2 + 3/4 = −2/4 + 3/4 = 1/4, tức là nước dâng quá vạch chuẩn 1/4 m.', en: '-1/2 + 3/4 = -2/4 + 3/4 = 1/4: it rises past the mark by 1/4 m.' } },
              { text: { vi: 'Thấp hơn vạch 1/4 m', en: '1/4 m below the mark' }, feedback: { vi: 'Con giữ dấu âm của mực nước cũ. Nhưng dâng 3/4 nhiều hơn khoảng dưới vạch 1/2, nên mực nước vượt lên trên vạch.', en: 'You kept the old negative sign. But rising 3/4 is more than the 1/2 below the mark, so the level crosses above it.' } },
              { text: { vi: 'Cao hơn vạch 5/4 m', en: '5/4 m above the mark' }, feedback: { vi: 'Con cộng 1/2 + 3/4 = 5/4, bỏ dấu âm ban đầu. Phải bắt đầu từ −1/2 rồi cộng 3/4.', en: 'You added 1/2 + 3/4 = 5/4, dropping the starting sign. Start at -1/2 then add 3/4.' } }
            ],
            explain: { vi: '−1/2 + 3/4 = 1/4, nên mực nước ở trên vạch 1/4 m. Nước dâng 3/4 m, nhiều hơn 1/2 m cần để vừa chạm vạch.', en: '-1/2 + 3/4 = 1/4 m above the mark. The water rose 3/4 m, more than the 1/2 m needed to reach the mark.' } },

          { id: 'a-temp', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bản tin thời tiết cho biết Mẫu Sơn −4°C, Sa Pa −1°C, Hà Nội 12°C. Nơi nào lạnh nhất, và vì sao?', en: 'Forecast: Mau Son -4°C, Sa Pa -1°C, Ha Noi 12°C. Which place is coldest, and why?' },
            options: [
              { text: { vi: 'Mẫu Sơn, vì −4 < −1 < 12', en: 'Mau Son, because -4 < -1 < 12' }, correct: true, feedback: { vi: 'Nhiệt độ càng nhỏ càng lạnh. −4 nhỏ nhất nên Mẫu Sơn lạnh nhất.', en: 'The smaller the temperature, the colder. -4 is smallest, so Mau Son is coldest.' } },
              { text: { vi: 'Sa Pa, vì −1 gần 0 nhất', en: 'Sa Pa, because -1 is closest to 0' }, feedback: { vi: 'Gần 0 nhất trong các số âm nghĩa là **ấm** nhất trong các số âm, không phải lạnh nhất. Sa Pa ấm hơn Mẫu Sơn.', en: 'Closest to 0 among negatives means WARMEST among negatives, not coldest. Sa Pa is warmer than Mau Son.' } },
              { text: { vi: 'Mẫu Sơn, vì 4 là số lớn nhất trong bản tin', en: 'Mau Son, because 4 is the biggest number in the report' }, feedback: { vi: 'Mẫu Sơn đúng là nơi lạnh nhất, nhưng nhiệt độ của Mẫu Sơn là −4°C chứ không phải 4°C, và 4 cũng nhỏ hơn 12. Con phải so sánh các số có dấu: −4 < −1 < 12.', en: 'Mau Son is correct, but its temperature is not 4°C, and 4 is less than 12. Compare the signed values: -4 < -1 < 12.' } }
            ],
            explain: { vi: 'So sánh nhiệt độ âm chính là so sánh số hữu tỉ: số càng nhỏ càng lạnh.', en: 'Comparing negative temperatures is comparing rationals: the smaller the number, the colder.' } },

          { id: 'a-cups', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Một bình có 3/2 lít nước. Con rót đầy các cốc, mỗi cốc đúng 1/4 lít. Rót được bao nhiêu cốc?', en: 'A jug holds 3/2 litres of water. You fill cups holding exactly 1/4 litre each. How many cups can you fill?' },
            answer: 6, tolerance: 0, unit: { vi: 'cốc', en: 'cups' },
            commonErrors: [
              { value: 0.375, feedback: { vi: 'Con nhân 3/2 × 1/4 = 3/8. Nhưng muốn biết có bao nhiêu cốc 1/4 lít trong 3/2 lít thì phải chia: 3/2 : 1/4.', en: 'You multiplied 3/2 × 1/4 = 3/8. But "how many 1/4 cups fit in 3/2" is division: 3/2 : 1/4.' } },
              { value: 1.25, feedback: { vi: 'Con trừ 3/2 − 1/4 = 5/4. Phép trừ chỉ cho phần còn lại sau **một** cốc. Muốn đếm số cốc thì phải chia.', en: 'You subtracted 3/2 - 1/4 = 5/4. Subtraction gives what is left after ONE cup; to count cups you divide.' } }
            ],
            wrongFeedback: { vi: 'Số cốc = 3/2 : 1/4 = 3/2 × 4 = 6. Chia cho 1/4 là nhân với nghịch đảo 4.', en: 'Cups = 3/2 : 1/4 = 3/2 × 4 = 6. Dividing by 1/4 is multiplying by its reciprocal 4.' },
            explain: { vi: '3/2 : 1/4 = 3/2 × 4/1 = 12/4 = 6 cốc. Mỗi lít có 4 cốc 1/4, nên 1,5 lít có 6 cốc.', en: '3/2 : 1/4 = 3/2 × 4/1 = 12/4 = 6 cups. One litre fills four cups of 1/4 litre each, so 1.5 litres fills six.' } }
        ],
        mission: { vi: 'Con hỏi bố mẹ nhiệt độ ngăn mát và ngăn đá của tủ lạnh nhà mình (thường khoảng 4°C và −18°C). Con vẽ đoạn trục số từ −25 đến 10 trên giấy (mở rộng nếu cần) và đặt hai nhiệt độ đó lên. Sau đó con tính xem ngăn mát ấm hơn ngăn đá bao nhiêu độ (4 − (−18)). Nếu ngăn đá giảm thêm 3°C thì nhiệt độ mới là bao nhiêu (−18 − 3)? Con ghi kết quả, rồi nhờ bố mẹ kiểm tra bằng nhiệt kế tủ lạnh nếu nhà có.', en: 'Ask your parents for the fridge and freezer temperatures at home (often about 4°C and -18°C). Draw the number line from -25 to 10 on paper (extend it if needed) and place both temperatures. Then work out: how much warmer is the fridge than the freezer (4 - (-18))? If the freezer drops 3°C more, what is the new temperature (-18 - 3)? Write the results and check with the fridge thermometer if there is one.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def', front: { vi: 'Số hữu tỉ là gì? Lấy ví dụ một số nguyên và một phân số cũng là số hữu tỉ.', en: 'What is a rational number? Show that an integer and a fraction are both rational.' },
            back: { vi: 'Số viết được dạng a/b với a, b nguyên, b khác 0. Ví dụ −2 = −2/1 và 3/4 đều là số hữu tỉ.', en: 'A number writable as a/b with integers a, b and b not 0. E.g. -2 = -2/1 and 3/4 are both rational.' } },
          { id: 'place', front: { vi: 'Đặt số −3/2 lên trục số thế nào?', en: 'How do you place -3/2 on the number line?' },
            back: { vi: 'Chia mỗi đơn vị làm 2 phần, rồi đi 3 phần về bên trái từ 0. Điểm đó rơi giữa −2 và −1 (là −1,5).', en: 'Cut each unit into 2 parts, step 3 parts left from 0: the point lands between -2 and -1 (-1.5).' } },
          { id: 'opposite', front: { vi: 'Số đối của a là gì? Hai điểm a và số đối nằm thế nào trên trục số?', en: 'What is the opposite of a? How do a and its opposite sit on the line?' },
            back: { vi: 'Số đối của a là −a. Nếu a ≠ 0 thì hai điểm ở hai phía của 0 và cách 0 bằng nhau. Số đối của 0 là 0. Luôn có a + (−a) = 0.', en: 'The opposite of a is -a; if a ≠ 0, the points lie on opposite sides of 0 at equal distance. The opposite of 0 is 0. Always a + (-a) = 0.' } },
          { id: 'compare', front: { vi: 'So sánh hai số hữu tỉ thế nào?', en: 'How do you compare two rational numbers?' },
            back: { vi: 'Quy đồng về cùng mẫu dương rồi so tử số. Hoặc nhìn trên trục số, điểm bên phải thì lớn hơn.', en: 'Write with a common positive denominator and compare numerators; or read the line: the right point is greater.' } },
          { id: 'myth-neg', front: { vi: 'Câu sau đúng hay sai? "−5 lớn hơn −2 vì 5 lớn hơn 2."', en: 'True or false: "-5 is greater than -2 because 5 is greater than 2."' },
            back: { vi: 'Sai. Nợ 5 nghìn thì nghèo hơn nợ 2 nghìn, và −5 nằm bên trái −2 nên −5 < −2.', en: 'False. Owing 5 thousand is poorer than owing 2; -5 lies left of -2, so -5 < -2.' } },
          { id: 'add-why', front: { vi: 'Vì sao cộng phân số phải quy đồng mẫu?', en: 'Why must adding fractions use a common denominator?' },
            back: { vi: 'Có cùng cỡ miếng thì mới đếm gộp được, ví dụ 1/2 + 1/3 = 3/6 + 2/6 = 5/6.', en: 'Only same-size pieces can be tallied: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.' } },
          { id: 'myth-add', front: { vi: 'Câu sau đúng hay sai? "1/2 + 1/3 = 2/5."', en: 'True or false: "1/2 + 1/3 = 2/5."' },
            back: { vi: 'Sai. Cộng thêm một lượng dương thì số phải tăng, mà 2/5 < 1/2. Kết quả đúng là 5/6 sau khi quy đồng.', en: 'False. Adding a positive must grow, but 2/5 < 1/2. Correct is 5/6 after a common denominator.' } },
          { id: 'mult-div', front: { vi: 'Nhân và chia số hữu tỉ làm thế nào?', en: 'The rules for multiplying and dividing rationals?' },
            back: { vi: 'Nhân thì nhân hai tử số và nhân hai mẫu số. Chia cho số khác 0 thì nhân với số nghịch đảo của số chia. Không được chia cho 0.', en: 'Multiply the numerators and multiply the denominators. To divide by a nonzero number, multiply by its reciprocal.' } },
          { id: 'link', front: { vi: 'Kiến thức phân số ở lớp 3 giúp gì cho bài số hữu tỉ?', en: 'Link: how does grade-3 fraction knowledge help with rational numbers?' },
            back: { vi: 'Lớp 3 cho con khái niệm chia đều và tử số, mẫu số. Bài này thêm dấu âm, đặt số lên trục số và dạy cộng trừ nhân chia có dấu.', en: 'It gives equal sharing and numerator/denominator; this lesson adds signs, places them on the line and teaches signed operations.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
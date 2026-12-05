/* Thi thử tháng 5 · Tự nhiên và Xã hội 3 (Kết nối tri thức): Chủ đề 6 · Bài 28 Bề mặt Trái Đất, Bài 29 Mặt Trời, Trái Đất,
 * Mặt Trăng, Bài 30 Ôn tập chủ đề Trái Đất và bầu trời.
 * 3 câu mượn từ bài "Ngày và đêm" (s3-day-night); còn lại viết riêng cho đề.
 * Hình: núi, đồi, đồng bằng đánh số 1–3; tám hành tinh xếp theo thứ tự (không đúng tỉ lệ), Trái Đất ở vị trí thứ ba
 * (tests/exams-t3-5.test.js kiểm số và thứ tự).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function borrow(id) { return { lesson: 's3-day-night', ref: id }; }
  function badge(n, cx, cy) {
    return '<circle class="badge" data-n="' + n + '" cx="' + cx + '" cy="' + cy + '" r="17" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + T(cx, cy + 8, String(n), '', { size: 22, weight: 900, fill: INK });
  }

  /* ---------- hình: bề mặt Trái Đất ---------- */
  /** Trái Đất nhìn từ vũ trụ: phần lớn là biển xanh, vài mảng đất liền. */
  var figOcean = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#0f172a"/><circle cx="200" cy="110" r="92" fill="#3b82f6" stroke="#bfdbfe" stroke-width="3"/>' +
    '<path d="M140,58 q26,-20 52,-6 q12,16 -6,28 q-24,6 -30,24 q-20,4 -24,-14 q-4,-20 8,-32 Z M222,120 q26,-8 36,12 q2,30 -18,44 q-20,-6 -22,-26 q-6,-18 4,-30 Z M150,150 q16,-6 22,6 q-2,14 -16,14 q-10,-8 -6,-20 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
    '<circle cx="40" cy="30" r="2" fill="#fff"/><circle cx="360" cy="50" r="2" fill="#fff"/><circle cx="330" cy="190" r="2" fill="#fff"/><circle cx="70" cy="180" r="2" fill="#fff"/>', 220);
  /** Núi (1) cao, đỉnh nhọn, sườn dốc; đồi (2) thấp, đỉnh tròn, sườn thoải; đồng bằng (3) bằng phẳng có ruộng lúa. */
  var LAND = { mountain: [96, 50], hill: [232, 118], plain: [330, 176] };
  var figLandforms = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#e0f2fe"/>' +
    '<path class="mountain" d="M10,196 L96,46 L182,196 Z" fill="#a8a29e" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/><path d="M78,78 L96,46 L114,78 q-9,8 -18,0 q-9,8 -18,0 Z" fill="#fff"/>' +
    '<path class="hill" d="M150,196 C176,120 288,120 312,196 Z" fill="#86efac" stroke="#15803d" stroke-width="3"/>' +
    '<rect class="plain" x="0" y="196" width="400" height="34" fill="#bef264" stroke="#4d7c0f" stroke-width="2"/>' +
    [300, 324, 348, 372].map(function (x) { return '<path d="M' + x + ',214 l-6,-12 M' + x + ',214 l0,-14 M' + x + ',214 l6,-12" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>'; }).join('') +
    badge(1, 150, 60) + '<line x1="133" y1="64" x2="104" y2="70" stroke="' + INK + '" stroke-width="2"/>' +
    badge(2, 300, 102) + '<line x1="283" y1="108" x2="256.1" y2="142.3" stroke="' + INK + '" stroke-width="2"/>' +
    badge(3, 360, 160) + '<line x1="360" y1="177" x2="352" y2="200" stroke="' + INK + '" stroke-width="2"/>', 230);
  /** Đồng bằng: ruộng lúa thẳng tít tắp, mặt đất phẳng. */
  var figPlain = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#e0f2fe"/><rect x="0" y="110" width="400" height="120" fill="#bef264"/><line x1="0" y1="110" x2="400" y2="110" stroke="#4d7c0f" stroke-width="3"/>' +
    [130, 160, 192, 226].map(function (y, i) { var s = ''; for (var x = 20 + i * 6; x < 400; x += 34 + i * 4) s += '<path d="M' + x + ',' + y + ' l-' + (4 + i) + ',-' + (8 + 2 * i) + ' M' + x + ',' + y + ' l0,-' + (10 + 2 * i) + ' M' + x + ',' + y + ' l' + (4 + i) + ',-' + (8 + 2 * i) + '" stroke="#15803d" stroke-width="' + (2 + i * 0.5) + '" stroke-linecap="round"/>'; return s; }).join('') +
    '<circle cx="330" cy="46" r="22" fill="#fbbf24"/>', 230);
  /** A: sông uốn khúc chảy dài ra biển; B: hồ nước tròn giữa đồng cỏ. */
  var figRiverLake = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#dcfce7"/>' +
    '<path class="river" d="M20,20 C80,60 40,110 100,140 C150,166 120,200 170,214" stroke="#3b82f6" stroke-width="22" fill="none" stroke-linecap="round"/>' +
    '<ellipse class="lake" cx="290" cy="110" rx="80" ry="52" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>' +
    T(98, 92, 'A', '', { size: 26, weight: 900, fill: INK }) + T(290, 120, 'B', '', { size: 26, weight: 900, fill: '#fff' }), 220);

  /* ---------- hình: hệ Mặt Trời (không đúng tỉ lệ) ---------- */
  var PLANETS = [[7, '#a8a29e'], [10, '#fcd34d'], [11, '#3b82f6'], [8, '#ef4444'], [17, '#fb923c'], [15, '#fde68a'], [12, '#67e8f9'], [12, '#2563eb']];
  var figPlanets = (function () {
    var s = '<rect x="0" y="0" width="400" height="210" rx="16" fill="#0f172a"/><path d="M0,30 a70,70 0 0 1 0,140 Z" fill="#fbbf24"/>';
    PLANETS.forEach(function (p, i) {
      var x = 92 + i * 40;
      if (i === 5) s += '<ellipse cx="' + x + '" cy="100" rx="24" ry="6" fill="none" stroke="#fde68a" stroke-width="3"/>';
      s += '<circle class="planet" data-order="' + (i + 1) + '" cx="' + x + '" cy="100" r="' + p[0] + '" fill="' + p[1] + '"/>';
    });
    s += arrow(172, 36, 172, 80, RED, 5) + T(172, 30, '?', '', { size: 30, weight: 900, fill: RED });
    return card(s + T(84, 182, 'Mặt Trời', 'Sun', { size: 22, weight: 800, fill: '#fde68a' }), 210);
  })();
  /** Mũi tên tròn quanh Trái Đất, ngược chiều kim đồng hồ (nhìn từ phía cực Bắc): từ góc 200° giảm dần 290°. */
  function spin(cx, cy, r) {
    function p(deg) { var a = deg * Math.PI / 180; return [Math.round((cx + r * Math.cos(a)) * 100) / 100, Math.round((cy + r * Math.sin(a)) * 100) / 100]; }
    var a = p(200), b = p(-90), c = p(-70);
    return '<path class="spin" d="M' + a[0] + ',' + a[1] + ' A' + r + ',' + r + ' 0 1 0 ' + b[0] + ',' + b[1] + '" stroke="#4ade80" stroke-width="3" fill="none"/>' + arrow(c[0], c[1], b[0], b[1], '#4ade80', 3);
  }
  /** Mặt Trời ở giữa, Trái Đất trên quỹ đạo, mũi tên tròn quanh Trái Đất (tự quay) và mũi tên trên quỹ đạo. */
  var figMotion = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#0f172a"/>' +
    '<ellipse cx="200" cy="115" rx="160" ry="80" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="8 6"/>' +
    '<circle cx="200" cy="115" r="28" fill="#fbbf24"/>' + T(200, 60, 'Mặt Trời', 'Sun', { size: 22, weight: 900, fill: '#fde68a' }) +
    '<circle cx="342" cy="78" r="18" fill="#3b82f6" stroke="#bfdbfe" stroke-width="2"/>' +
    spin(342, 78, 30) +
    '<path d="M140,190 q40,6 90,4" stroke="#f9a8d4" stroke-width="4" fill="none"/><path d="M244,193 l-14,-8 l0,16 Z" fill="#f9a8d4"/>' +
    '<line x1="336" y1="184" x2="340" y2="98" stroke="#bfdbfe" stroke-width="1.5"/>' + T(330, 204, 'Trái Đất', 'Earth', { size: 22, weight: 800, fill: '#bfdbfe' }), 230);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Bề mặt Trái Đất (Bài 28)', en: 'Part 1 · The Earth’s surface (Lesson 28)' }, items: [
      q('n3-land-water', 'explain', 'Nhìn Trái Đất từ vũ trụ như hình. Trên bề mặt Trái Đất, phần nào rộng hơn?', 'This is the Earth seen from space. Which covers more of its surface?', [
        o('Biển và đại dương', 'Seas and oceans', 'Đúng rồi. Phần nước rộng hơn đất liền rất nhiều.', 'Right. Water covers far more than land.', true),
        o('Đất liền', 'Land', 'Con sống trên đất liền nên nghĩ đất nhiều hơn. Nhìn hình thấy màu xanh nước biển chiếm phần lớn.', 'You live on land, so it seems bigger. In the picture, blue sea covers most of it.'),
        o('Bằng nhau', 'About the same', 'Hai phần không bằng nhau. Biển và đại dương rộng hơn đất liền nhiều.', 'They are not equal. Seas and oceans cover much more than land.')
      ], 'Bề mặt Trái Đất có lục địa (đất liền) và đại dương; đại dương rộng hơn lục địa.', 'The Earth’s surface has continents and oceans; the oceans are bigger.',
        fig(figOcean, 'Trái Đất nhìn từ vũ trụ: phần lớn màu xanh nước biển, chỉ có vài mảng đất liền màu xanh lá.', 'The Earth from space: mostly blue sea with a few green patches of land.')),
      q('n3-landform-2', 'explain', 'Trong hình, số 2 chỉ dạng địa hình nào?', 'In the picture, which landform is number 2?', [
        o('Đồi', 'A hill', 'Đúng rồi. Đồi thấp hơn núi, đỉnh tròn, sườn thoải.', 'Right. A hill is lower than a mountain, with a round top and gentle slopes.', true),
        o('Núi', 'A mountain', 'Núi là số 1 vì cao, đỉnh nhọn, sườn dốc. Số 2 thấp, đỉnh tròn.', 'The mountain is number 1: high, pointed, steep. Number 2 is low and round.'),
        o('Đồng bằng', 'A plain', 'Đồng bằng là số 3 vì bằng phẳng, có ruộng lúa. Số 2 nhô lên, đỉnh tròn.', 'The plain is number 3: flat, with rice fields. Number 2 rises up with a round top.')
      ], 'Số 1 là núi (cao, đỉnh nhọn, sườn dốc), số 2 là đồi (thấp, đỉnh tròn, sườn thoải), số 3 là đồng bằng (bằng phẳng).', '1 is a mountain (high, pointed, steep), 2 a hill (low, round, gentle), 3 a plain (flat).',
        fig(figLandforms, 'Hình có ba dạng địa hình: số 1 là khối cao, đỉnh nhọn phủ tuyết, sườn dốc; số 2 là khối thấp, đỉnh tròn màu xanh; số 3 là vùng đất phẳng có ruộng lúa.', 'Three landforms: 1 is high with a pointed snowy top and steep sides; 2 is low and round and green; 3 is flat land with rice.')),
      q('n3-mountain', 'explain', 'Núi khác đồi ở điểm nào?', 'How is a mountain different from a hill?', [
        o('Núi cao hơn, đỉnh nhọn, sườn dốc', 'Higher, with a pointed top and steep sides', 'Đúng rồi. Đồi thấp hơn, đỉnh tròn, sườn thoải.', 'Right. A hill is lower, with a round top and gentle sides.', true),
        o('Núi thấp hơn, đỉnh tròn, sườn thoải', 'Lower, with a round top and gentle sides', 'Con nói ngược rồi. Đó là đặc điểm của đồi.', 'That is the wrong way round: those are a hill’s features.'),
        o('Núi bằng phẳng và rộng lớn', 'Flat and very wide', 'Bằng phẳng, rộng lớn là đồng bằng. Núi cao, đỉnh nhọn, sườn dốc.', 'Flat and wide is a plain. A mountain is high, pointed and steep.')
      ], 'Núi cao, đỉnh nhọn, sườn dốc. Đồi thấp hơn, đỉnh tròn, sườn thoải.', 'Mountains: high, pointed, steep. Hills: lower, round, gentle.'),
      q('n3-plain', 'explain', 'Dạng địa hình trong hình là gì?', 'What landform is in the picture?', [
        o('Đồng bằng', 'A plain', 'Đúng rồi. Đất bằng phẳng, rộng, trồng được nhiều lúa.', 'Right. Flat, wide land, good for growing rice.', true),
        o('Đồi', 'A hill', 'Đồi nhô lên, đỉnh tròn. Vùng đất trong hình bằng phẳng.', 'A hill rises up with a round top. This land is flat.'),
        o('Núi', 'A mountain', 'Núi cao, đỉnh nhọn, sườn dốc. Ở đây không có chỗ nào nhô cao.', 'A mountain is high and pointed. Nothing rises up here.')
      ], 'Đồng bằng bằng phẳng, rộng lớn, thuận lợi cho trồng lúa.', 'A plain is flat and wide, good for rice.',
        fig(figPlain, 'Cánh đồng lúa phẳng, kéo dài tới chân trời, có Mặt Trời trên cao.', 'A flat rice field stretching to the horizon, with the Sun above.')),
      q('n3-plateau', 'explain', 'Cao nguyên và đồng bằng đều khá bằng phẳng. Hai dạng địa hình này khác nhau ở điểm nào?', 'Plateaus and plains are both fairly flat. How are they different?', [
        o('Cao nguyên ở cao hơn nhiều', 'A plateau is much higher up', 'Đúng rồi. Cao nguyên là vùng đất bằng phẳng nằm trên cao.', 'Right. A plateau is flat land high up.', true),
        o('Cao nguyên có đỉnh nhọn', 'A plateau has a pointed top', 'Đỉnh nhọn, sườn dốc là núi. Mặt cao nguyên bằng phẳng.', 'A pointed top and steep sides is a mountain. A plateau’s top is flat.'),
        o('Cao nguyên là một vùng nước', 'A plateau is a stretch of water', 'Vùng nước là sông, hồ, biển. Cao nguyên là đất liền.', 'Stretches of water are rivers, lakes and seas. A plateau is land.')
      ], 'Đồng bằng và cao nguyên đều bằng phẳng, nhưng cao nguyên ở cao hơn nhiều so với mặt biển.', 'Both are flat, but a plateau is much higher above the sea.'),
      q('n3-river-lake', 'explain', 'Trong hình, chỗ nào là hồ?', 'In the picture, which one is a lake?', [
        o('Chỗ B', 'B', 'Đúng rồi. Hồ là vùng nước nằm trong chỗ trũng, có bờ bao quanh.', 'Right. A lake is water lying in a hollow, with land all round.', true),
        o('Chỗ A', 'A', 'Chỗ A là sông, một dòng nước dài chảy mãi về một phía.', 'A is a river: a long stream of flowing water.'),
        o('Cả hai đều là biển', 'Both are seas', 'Biển rộng mênh mông, nước mặn. Hai chỗ trong hình là sông (A) và hồ (B).', 'A sea is huge and salty. These are a river (A) and a lake (B).')
      ], 'Sông là dòng nước chảy dài; hồ là vùng nước đọng trong chỗ trũng, có bờ bao quanh.', 'A river is a long flowing stream; a lake is still water in a hollow with land round it.',
        fig(figRiverLake, 'Đồng cỏ xanh. Chữ A ghi ngay cạnh một dải nước dài uốn khúc. Chữ B ghi trên vùng nước tròn, xung quanh là đất.', 'Green grassland. A is written next to a long winding strip of water. B is on a round patch of water with land all round.'))
    ] },
    { title: { vi: 'Phần 2 · Mặt Trời, Trái Đất, Mặt Trăng (Bài 29)', en: 'Part 2 · The Sun, the Earth and the Moon (Lesson 29)' }, items: [
      q('n3-planet', 'explain', 'Trong hệ Mặt Trời, Trái Đất là gì?', 'In the Solar System, what is the Earth?', [
        o('Một hành tinh', 'A planet', 'Đúng rồi. Trái Đất là một trong tám hành tinh quay quanh Mặt Trời.', 'Right. The Earth is one of eight planets going round the Sun.', true),
        o('Một ngôi sao', 'A star', 'Ngôi sao tự phát sáng, như Mặt Trời. Trái Đất không tự phát sáng.', 'A star makes its own light, like the Sun. The Earth does not.'),
        o('Một vệ tinh', 'A moon', 'Vệ tinh quay quanh một hành tinh, như Mặt Trăng quay quanh Trái Đất. Trái Đất quay quanh Mặt Trời.', 'A moon goes round a planet, like the Moon round the Earth. The Earth goes round the Sun.')
      ], 'Mặt Trời là ngôi sao ở giữa; Trái Đất là hành tinh quay quanh Mặt Trời; Mặt Trăng quay quanh Trái Đất.', 'The Sun is the star; the Earth is a planet going round it; the Moon goes round the Earth.'),
      q('n3-third', 'compute', 'Hình xếp các hành tinh theo thứ tự xa dần Mặt Trời. Trái Đất (có dấu hỏi) là hành tinh thứ mấy?', 'The planets are drawn in order going away from the Sun. Which number is the Earth (with the question mark)?', [
        o('Thứ ba', 'The third', 'Đúng rồi. Đếm từ Mặt Trời ra: một, hai, ba.', 'Right. Count out from the Sun: one, two, three.', true),
        o('Thứ nhất', 'The first', 'Hành tinh gần Mặt Trời nhất là hành tinh nhỏ màu xám. Trái Đất ở sau hai hành tinh.', 'The nearest is the small grey one. The Earth comes after two planets.'),
        o('Thứ tư', 'The fourth', 'Con đếm cả Mặt Trời. Mặt Trời là ngôi sao, không phải hành tinh; chỉ đếm các hành tinh.', 'You counted the Sun. The Sun is a star, not a planet; count only planets.')
      ], 'Trái Đất là hành tinh thứ ba tính từ Mặt Trời ra.', 'The Earth is the third planet from the Sun.',
        fig(figPlanets, 'Bên trái là một phần Mặt Trời màu vàng. Tám hành tinh xếp thành hàng sang phải; hành tinh thứ ba màu xanh dương có mũi tên đỏ và dấu hỏi. Hình không đúng tỉ lệ.', 'Part of the yellow Sun on the left. Eight planets in a row to the right; the third, blue, has a red arrow and a question mark. Not to scale.')),
      q('n3-earth-moves', 'explain', 'Hình vẽ Trái Đất và Mặt Trời. Trái Đất chuyển động thế nào?', 'The picture shows the Earth and the Sun. How does the Earth move?', [
        o('Vừa tự quay, vừa quay quanh Mặt Trời', 'It spins and also goes round the Sun', 'Đúng rồi. Mũi tên nhỏ là tự quay, mũi tên trên đường nét đứt là quay quanh Mặt Trời.', 'Right. The small arrow is the spin; the arrow on the dashed path is the trip round the Sun.', true),
        o('Chỉ quay quanh Mặt Trời', 'Only round the Sun', 'Trái Đất còn tự quay quanh mình nó. Nhờ tự quay mà có ngày và đêm.', 'The Earth also spins. That spin gives us day and night.'),
        o('Đứng yên, Mặt Trời quay quanh', 'It stays still; the Sun goes round it', 'Ta thấy Mặt Trời như chạy qua bầu trời là do Trái Đất tự quay. Trái Đất mới là vật quay quanh Mặt Trời.', 'The Sun only seems to move because the Earth spins. It is the Earth that goes round the Sun.')
      ], 'Trái Đất vừa tự quay quanh mình nó, vừa chuyển động quanh Mặt Trời.', 'The Earth spins on itself and also travels round the Sun.',
        fig(figMotion, 'Mặt Trời ở giữa. Trái Đất màu xanh nằm trên đường nét đứt quanh Mặt Trời. Một mũi tên tròn nhỏ quanh Trái Đất và một mũi tên dọc đường nét đứt, cả hai ngược chiều kim đồng hồ.', 'The Sun in the middle. The blue Earth on a dashed path round it, with a small round arrow about the Earth and an arrow along the path, both anticlockwise.')),
      q('n3-spin-dir', 'connect', 'Trái Đất tự quay quanh mình nó theo hướng nào?', 'In which direction does the Earth spin?', [
        o('Từ tây sang đông', 'From west to east', 'Đúng rồi. Vì vậy ta thấy Mặt Trời mọc ở phương Đông.', 'Right. That is why we see the Sun rise in the east.', true),
        o('Từ đông sang tây', 'From east to west', 'Đó là hướng Mặt Trời như đang chạy trên bầu trời. Trái Đất quay theo hướng ngược lại, từ tây sang đông.', 'That is how the Sun seems to move. The Earth turns the other way, west to east.'),
        o('Từ bắc xuống nam', 'From north to south', 'Trái Đất quay quanh trục nối hai cực, nên quay theo chiều tây – đông, không theo chiều bắc – nam.', 'The Earth turns about the line through the poles, so it turns west–east, not north–south.')
      ], 'Trái Đất quay từ tây sang đông, nên mỗi sáng phía đông quay tới chỗ có nắng trước, vì vậy Mặt Trời mọc ở phương Đông.', 'The Earth turns west to east, so the east side reaches the sunlight first: the Sun rises in the east.'),
      q('n3-moon', 'explain', 'Mặt Trăng chuyển động thế nào?', 'How does the Moon move?', [
        o('Quay quanh Trái Đất', 'It goes round the Earth', 'Đúng rồi. Mặt Trăng là vệ tinh của Trái Đất.', 'Right. The Moon is the Earth’s satellite.', true),
        o('Đứng yên một chỗ trên trời', 'It stays still in the sky', 'Mặt Trăng luôn chuyển động quanh Trái Đất. Mỗi đêm con thấy Mặt Trăng ở chỗ khác, hình dạng khác.', 'The Moon is always moving round the Earth. You see it in a different place and shape each night.'),
        o('Trái Đất quay quanh Mặt Trăng', 'The Earth goes round the Moon', 'Ngược rồi. Mặt Trăng nhỏ hơn và quay quanh Trái Đất.', 'The wrong way round. The smaller Moon goes round the Earth.')
      ], 'Mặt Trăng chuyển động quanh Trái Đất; Trái Đất chuyển động quanh Mặt Trời.', 'The Moon goes round the Earth; the Earth goes round the Sun.'),
      borrow('p-cause'),
      borrow('p-error'),
      borrow('p-noon')
    ] },
    { title: { vi: 'Phần 3 · Ôn tập chủ đề Trái Đất và bầu trời (Bài 30)', en: 'Part 3 · Review: Earth and sky (Lesson 30)' }, items: [
      q('n3-north-to-eq', 'explain', 'Đi từ cực Bắc về xích đạo, con lần lượt gặp các đới khí hậu nào?', 'Travelling from the North Pole to the equator, which climate zones do you pass in order?', [
        o('Lạnh, rồi ôn hoà, rồi nóng', 'Cold, then temperate, then hot', 'Đúng rồi. Càng gần xích đạo càng nóng.', 'Right. The nearer the equator, the hotter.', true),
        o('Nóng, rồi ôn hoà, rồi lạnh', 'Hot, then temperate, then cold', 'Con đi ngược rồi. Xuất phát ở cực Bắc là đang ở đới lạnh.', 'That is backwards. Starting at the North Pole you are in the cold zone.'),
        o('Lạnh, rồi nóng, rồi ôn hoà', 'Cold, then hot, then temperate', 'Đới ôn hoà nằm giữa đới lạnh và đới nóng. Đới nóng ở quanh xích đạo, gặp sau cùng.', 'The temperate zone lies between cold and hot. The hot zone is round the equator, so it comes last.')
      ], 'Từ cực Bắc về xích đạo lần lượt có đới lạnh, đới ôn hoà, đới nóng.', 'From the North Pole to the equator: cold, temperate, hot.'),
      q('n3-back-sun', 'explain', 'Buổi sáng, con đứng quay lưng về phía Mặt Trời mọc. Trước mặt con là phương nào?', 'In the morning you stand with your back to the rising Sun. Which direction are you facing?', [
        o('Phương Tây', 'West', 'Đúng rồi. Sau lưng là phương Đông thì trước mặt là phương Tây.', 'Right. East is behind you, so you face west.', true),
        o('Phương Đông', 'East', 'Phương Đông ở sau lưng con, phía Mặt Trời mọc. Trước mặt là phía ngược lại.', 'East is behind you, where the Sun rises. You face the opposite way.'),
        o('Phương Bắc', 'North', 'Phương Bắc ở bên tay phải con khi quay lưng về phương Đông. Trước mặt là phương Tây.', 'With your back to the east, north is on your right. You face west.')
      ], 'Đông và Tây ngược nhau. Quay lưng về phương Đông thì trước mặt là phương Tây.', 'East and west are opposite. Back to the east means facing west.')
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    's3-climate-zones': 'n3-north-to-eq',
    's3-day-night': 'n3-earth-moves n3-spin-dir'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('tnxh3-t5: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'tnxh3-t5', course: 'tnxh3', grade: 3, month: 5, minutes: 30,
    title: { vi: 'Thi thử tháng 5 · Tự nhiên và Xã hội 3', en: 'May practice test · Grade 3 nature and society' },
    scope: { vi: 'Chủ đề 6 · Bề mặt Trái Đất; Mặt Trời, Trái Đất, Mặt Trăng; ôn tập (Bài 28–30)', en: 'Topic 6 · Earth’s surface; Sun, Earth and Moon; review (Lessons 28–30)' },
    intro: [{ vi: 'Con nhìn kĩ hình, đếm cẩn thận rồi mới chọn.', en: 'Look carefully at the pictures and count carefully before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);

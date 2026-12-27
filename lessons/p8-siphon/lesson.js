/* Lesson: p8-siphon — Nước tự leo qua thành bể?: vì sao ống đầy nước đưa được nước qua thành bể, mồi ống an toàn, vì sao ống ngừng chảy (KHTN 8, Bài 16). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, trừ khi ghi khác):
 * - Nước chảy từ bình có mặt nước cao sang bình có mặt nước thấp; phải nâng nước để mồi đầy ống; ống chỉ có khí thì không chảy; chênh lệch hai mặt nước càng lớn, ống càng to thì chảy
 *   càng nhanh, ống dài thì chậm; đầu lấy nước phải ngập trong nước: University of Kentucky, Physics & Astronomy, https://www.pa.uky.edu/sciworks/courses/em/fluid4d.htm .
 * - Đổ đầy ống, bịt hai đầu bằng ngón tay, đặt hai đầu rồi mới buông; chảy tới khi hai mặt nước ngang nhau: Simon Fraser University,
 *   https://www.sfu.ca/physics/about-us/outreach/activities/activity/the-siphon.html .
 * - Chênh lệch áp suất làm nước chảy, giảm dần khi bể vơi: TU Delft, Show the Physics, https://interactivetextbooks.tudelft.nl/showthephysics/demos/demo71/demo71.html .
 * - Nước chảy xuống làm áp suất ở chỗ cong giảm; áp suất tuỳ độ cao cột nước chứ không tuỳ sức nặng, nhánh trong nặng hơn thì ống vẫn chảy ra; cốc Pythagoras cạn sạch khi nước vượt đỉnh ống:
 *   UC Santa Cruz Physics Demonstrations, https://ucscphysicsdemo.sites.ucsc.edu/?p=3433 .
 * - Độ cao tối đa thường lấy khoảng 10 m ở mặt biển (nước đã khử khí thì vượt được); vai trò của trọng lực, lực liên kết và khí quyển còn được bàn:
 *   Boatwright, Hughes, Barry, The height limit of a siphon, Scientific Reports 5 (2015), 16790, https://pmc.ncbi.nlm.nih.gov/articles/PMC4667279/ .
 *   Vì thế bài không nói "chỉ khí quyển đẩy nước lên": nước chảy nhờ hai mặt nước cao thấp khác nhau, khí quyển giúp cột nước khỏi đứt.
 * - Khí lọt vào ống hoặc tụ ở đỉnh thì ngừng: This Old House, https://www.thisoldhouse.com/plumbing/how-does-a-siphon-work ; Wikipedia, Siphon (đọc phần đầu trang), https://en.wikipedia.org/wiki/Siphon .
 * - Bồn cầu kiểu hút xả: nước ào xuống đẩy hết khí trong ống cong, khí vào lại thì ngừng: Kohler, https://assist.kohler.com/en/toilets-and-seats/How-a-Toilet-Flushes ;
 *   USC Viterbi, Illumin, https://illumin.usc.edu/worthy-of-praise-the-modern-flush-toilet/ .
 * - Không mút xăng bằng miệng; xăng vào phổi gây viêm phổi, hôn mê, chết; một lượng rất nhỏ cũng gây hại nặng: National Capital Poison Center, https://www.poison.org/articles/siphoning-gasoline .
 *   Cần giúp đỡ y tế ngay, không gây nôn: MedlinePlus, Gasoline poisoning, https://medlineplus.gov/ency/article/002806.htm . Số 115 là số cấp cứu của Việt Nam.
 * - Nước bể cá có thể có mầm bệnh; rửa tay xà phòng, đeo găng, không đổ ở bồn rửa bát, trẻ dưới 5 tuổi không dọn bể: CDC, https://cdc.gov/healthy-pets/about/fish.html .
 * - Hút cặn trong sỏi bằng ống, mỗi lần thay 10 tới 25 % nước, tắt máy lọc và máy sưởi trước: PetMD, https://www.petmd.com/fish/how-clean-fish-tank .
 * - Mất điện thì nước bể theo ống bơm chảy ngược, dừng khi khí vào ống: chỉ đọc đoạn trích trong kết quả tìm kiếm (diễn đàn nuôi cá, tạp chí Pet Age).
 * Độ cao, số lít, tên người và chuyện trong bài là giả sử. Phép tính bỏ qua lượng nước nhỏ nằm trong ống. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-siphon/hose-lab'].model.draw;
  var path = D.path, box = D.box, dot = D.dot, vessel = D.vessel, hose = D.hose, cap = D.cap, drops = D.drops, level = D.level, table = D.table, floorLine = D.floorLine, bubble = D.bubble;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#92400e', AIR = '#7c3aed', WATER = '#bae6fd';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (cm²|cm|m|lít|litres|%)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 23, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function vs(h) { return path('M200,16 V' + h, '#cbd5e1', 2); }
  function T(s) { return { x: 40, y: 70, w: 120, h: 110, s: s }; }
  /** The tank on its table, the hose over its side and a bucket on the floor. */
  function rig(o) { return (o.bare ? '' : floorLine(218) + table(24, 182, 152, 216)) + (o.right ? vessel(o.right) : '') + vessel(T(o.s)) + hose(o.hose); }
  var PAIL = { x: 222, y: 178, w: 80, h: 38, s: 200 };

  var figHook = card(rig({ s: 92, hose: { x1: 134, x2: 262, y1: 158, y2: 166, top: 48 }, right: { x: 222, y: 178, w: 80, h: 38 } }) + cap(134, 158) + cap(262, 166) + lab(334, 110, 'bịt kín', 'plugged', RED) + path('M322,142 L278,163', RED, 3), 236);

  /* learning part 1: why it flows */
  var RUN = { x1: 134, x2: 262, y1: 158, y2: 166, top: 48 };
  var figFull = card(rig({ s: 92, hose: RUN, right: PAIL }) + go(118, 28, 278, 28), 236);
  var figAir = card(rig({ s: 92, hose: RUN }) + go(62, 54, 62, 86, AIR, 6) + go(94, 54, 94, 86, AIR, 6) + go(262, 210, 262, 176, AIR, 6) + lab(78, 24, 'khí ép', 'air', AIR) + lab(334, 170, 'khí ép', 'air', AIR), 236);
  var figCols = card(rig({ s: 92, hose: RUN, right: PAIL }) + level(48, 144, 336) + level(92, 40, 128) + level(166, 270, 336) + path('M318,52 V162', RED, 7) + path('M176,52 V88', BLUE, 7) + level(92, 142, 186) + lab(194, 80, 'thấp', 'short', BLUE, 'start') + lab(334, 116, 'cao', 'tall', RED, 'start'), 236);
  var figTop = card(rig({ s: 92, hose: { x1: 110, x2: 250, y1: 158, y2: 214, top: 48, w: 34 }, bare: true }) + go(110, 146, 110, 78, '#ffffff', 5) + go(150, 48, 208, 48, '#ffffff', 5) + go(250, 78, 250, 190, '#ffffff', 5), 232);
  function pair(x, s, y2, n) { return at(x, 12, 0.62, floorLine(300).replace('H386', 'H310').replace('M14', 'M10') + table(24, 182, 152, 298) + vessel(T(s)) + hose({ x1: 134, x2: 222, y1: 160, y2: y2 - 12, top: 48 }) + vessel({ x: 186, y: y2 - 50, w: 86, h: 84, s: y2 - 24 }) + (y2 < 250 ? table(176, y2 + 36, 106, 298) : '')) + n; }
  var figFast = card(pair(8, 92, 164, '') + pair(204, 92, 264, '') + path('M200,16 V200', '#cbd5e1', 2) + lab(100, 230, 'chảy chậm', 'slow') + lab(298, 230, 'chảy nhanh', 'fast'), 264);

  /* learning part 2: using it */
  var figPrime = card(vessel({ x: 50, y: 66, w: 300, h: 120, s: 88 }) + path('M96,158 V136 Q96,116 116,116 H284 Q304,116 304,136 V158', LINE, 16) + path('M96,158 V136 Q96,116 116,116 H284 Q304,116 304,136 V158', '#38bdf8', 11) + bubble(304, 102, 6) + bubble(316, 70, 7) + bubble(296, 48, 8) + bubble(312, 28, 6) + cap(96, 158), 206);
  var figPlace = card(rig({ s: 92, hose: RUN, right: PAIL }) + level(92, 164, 380) + cap(262, 166) + go(334, 100, 334, 160, RED, 6) + lab(334, 56, 'thấp hơn', 'lower', RED), 236);
  function pebbles(x1, x2, y) { var s = '', i, x; for (i = 0, x = x1; x < x2; i++, x += 17) s += dot(x, y - (i % 2) * 3, 8, i % 3 ? '#d6b48a' : '#a8a29e'); return s; }
  var figGravel = card(vessel({ x: 40, y: 58, w: 220, h: 130, s: 78 }) + pebbles(52, 252, 176) + hose({ x1: 206, x2: 314, y1: 126, y2: 200, top: 36 }) + '<rect x="190" y="118" width="32" height="54" rx="4" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="3"/>' + [[200, 160], [212, 152], [203, 142], [211, 132]].map(function (p) { return dot(p[0], p[1], 3, '#713f12', '#713f12'); }).join('') + '<ellipse cx="100" cy="116" rx="18" ry="9" fill="#fb923c" stroke="' + LINE + '" stroke-width="2"/>' + path('M118,116 l12,-8 v16 z', '#fb923c', 4), 212);
  function mini(x, body) { return at(x, 14, 0.44, body); }
  var figStops = card(
    mini(2, vessel(T(120)) + hose({ x1: 134, x2: 222, y1: 164, y2: 170, top: 48 }) + vessel({ x: 190, y: 84, w: 90, h: 100, s: 120 }) + level(120, 30, 290)) +
    mini(136, vessel(T(160)) + hose({ x1: 134, x2: 222, y1: 150, y2: 240, top: 48, fill: 'air' }) + '<circle cx="134" cy="152" r="24" fill="none" stroke="#b45309" stroke-width="7"/>') +
    mini(270, vessel(T(96)) + hose({ x1: 134, x2: 222, y1: 164, y2: 240, top: 48, fill: 'gap' }) + '<circle cx="178" cy="48" r="28" fill="none" stroke="#b45309" stroke-width="7"/>') +
    path('M134,20 V170 M268,20 V170', '#cbd5e1', 2) + lab(68, 158, 'ngang', 'level') + lab(201, 158, 'nhô lên', 'out') + lab(334, 158, 'có khí', 'air'), 190);

  /* learning part 3: around us */
  function toilet(x, full) {   // side view: bowl, the bend behind it, the drain
    var y = full ? 74 : 122;
    return '<path d="M' + (x + 20) + ',' + y + ' H' + (x + 104) + ' L' + (x + 90) + ',146 Q' + (x + 62) + ',168 ' + (x + 36) + ',146 Z" fill="' + WATER + '"/>' + path('M' + (x + 8) + ',56 L' + (x + 36) + ',146 Q' + (x + 62) + ',170 ' + (x + 84) + ',150', LINE, 5) + path('M' + (x + 116) + ',56 L' + (x + 100) + ',116', LINE, 5) +
      path('M' + (x + 84) + ',138 Q' + (x + 112) + ',88 ' + (x + 134) + ',112 V196', LINE, 24) + path('M' + (x + 84) + ',138 Q' + (x + 112) + ',88 ' + (x + 134) + ',112 V196', full ? '#38bdf8' : '#ffffff', 17);
  }
  var figToilet = card(toilet(10, true) + go(48, 22, 48, 62) + go(84, 22, 84, 62) + toilet(212, false) + bubble(300, 116, 6) + bubble(318, 104, 7) + vs(200) + lab(96, 226, 'ống đầy', 'bend full') + lab(296, 226, 'khí lọt vào', 'air gets in'), 258);
  /** A cup with a hidden bend: the inner mouth low, the top of the bend at y 86, the outer end through the bottom. */
  function cup(x, s, o) { o = o || {}; return vessel({ x: x, y: 40, w: 120, h: 130, s: s }) + hose({ x1: x + 40, x2: x + 80, y1: 156, y2: 186, top: 86, fill: o.fill, w: 13 }) + (o.run ? drops(x + 80, 186, 224) : ''); }
  var figCup = card(cup(40, 110, { fill: 'air' }) + cup(240, 62, { run: true }) + vs(222) + lab(100, 250, 'giữ nước', 'holds') + lab(300, 250, 'chảy cạn', 'empties'), 282);
  var figDrum = card(floorLine(178) + box(56, 44, 110, 132, '#60a5fa', 8) + path('M56,78 H166 M56,142 H166', '#1e40af', 4) + hose({ x1: 140, x2: 206, y1: 44, y2: 170, top: 18 }) + drops(206, 170, 204) + path('M14,178 H190 V206 H232 V178 H386', '#78716c', 5) + path('M300,176 V120 M300,140 q-24,-4 -28,-26 q26,0 28,26 M300,130 q22,-6 26,-28 q-24,2 -26,28', '#15803d', 6), 224);

  /* summary map */
  var figSummary = card(rig({ s: 92, hose: RUN, right: PAIL }) + level(92, 164, 330) + level(200, 306, 330) + path('M318,96 V196', RED, 6) + lab(330, 50, 'độ lệch', 'difference', RED) + drops(262, 166, 198) + path('M20,238 H380', '#94a3b8', 2) +
    '<g transform="translate(0 246)">' + figStops.replace(/^<svg[^>]*><rect[^>]*>/, '').replace('</svg>', '') + '</g>', 436);

  /* questions */
  var figC1 = card(rig({ s: 92, hose: { x1: 134, x2: 262, y1: 166, y2: 140, top: 48 } }) + cap(134, 166) + cap(262, 140) + level(92, 164, 380) + lab(330, 56, 'mặt nước', 'surface', OCHRE), 236);
  var figHang = card(rig({ s: 92, hose: { x1: 134, x2: 262, y1: 168, y2: 125, top: 48 } }) + cap(262, 125) + level(180, 164, 380) + level(125, 276, 380) + path('M300,129 V176', RED, 5) + same(350, 160, '25 cm', RED), 236);
  var figWide = card(floorLine(218) + table(24, 182, 152, 216) + vessel(PAIL) + vessel(T(92)) + path('M112,160 V48', LINE, 44) + path('M112,48 H262 V176', LINE, 16, ' stroke-linejoin="round"') + path('M112,158 V50', '#38bdf8', 38) + path('M112,50 H262 V174', '#38bdf8', 10, ' stroke-linejoin="round"'), 236);
  var figPail = card(floorLine(218) + table(24, 150, 152, 216) + vessel({ x: 40, y: 56, w: 120, h: 92, s: 78 }) + vessel({ x: 216, y: 96, w: 140, h: 118, s: 120 }) + hose({ x1: 128, x2: 262, y1: 132, y2: 190, top: 34 }) + lab(64, 28, 'xô sạch', 'clean', BLUE) + lab(326, 62, 'bể cá', 'fish tank'), 236);
  var figCrack = card(rig({ s: 92, hose: RUN, right: PAIL }) + path('M196,38 l5,7 l-6,5 l6,8', RED, 4) + path('M262,22 L212,40', RED, 3) + lab(322, 28, 'vết nứt', 'crack', RED), 236);
  var figSame = card(rig({ s: 122, hose: { x1: 134, x2: 262, y1: 164, y2: 170, top: 48 }, right: { x: 210, y: 92, w: 110, h: 100, s: 122 } }) + table(200, 194, 130, 216), 236);
  var figPump = card(vessel({ x: 40, y: 22, w: 130, h: 96, s: 40 }) + table(24, 120, 162, 216) + floorLine(218) + vessel({ x: 236, y: 146, w: 130, h: 70, s: 170 }) + path('M100,100 V30 Q100,12 118,12 H282 Q300,12 300,30 V186', LINE, 14) + path('M100,100 V30 Q100,12 118,12 H282 Q300,12 300,30 V186', '#38bdf8', 9) + box(280, 184, 40, 26, '#475569', 5) + go(326, 140, 326, 70) + lab(236, 84, 'bể cá', 'tank') + lab(206, 186, 'bơm', 'pump'), 236);
  var figLan = card(rig({ s: 128, hose: { x1: 134, x2: 262, y1: 166, y2: 100, top: 46, fill: 'gap' } }) + vessel({ x: 222, y: 112, w: 86, h: 50 }) + table(210, 164, 110, 216), 236);

  var altCols = q('Hai cột nước tính từ đỉnh ống. Cột trong chỉ xuống tới mặt nước nên thấp. Cột ngoài xuống tới đầu ống nên cao.', 'Two columns of water measured from the top of the hose. The inner one ends at the surface and is short. The outer one ends at the open end and is tall.');
  var altFull = q('Ống đầy nước vắt qua thành bể. Mũi tên chỉ nước đi từ bể sang xô.', 'A hose full of water over the side of a tank. An arrow shows water going from the tank to the bucket.');
  var altFast = q('Hai ống giống nhau. Bên trái xô kê cao, hai mặt nước chênh ít. Bên phải xô để thấp, chênh nhiều.', 'Two identical hoses. On the left the bucket is raised and the surfaces differ little. On the right it is low and they differ a lot.');
  var altPrime = q('Ống nằm chìm trong chậu nước. Bọt khí thoát ra ở một đầu, đầu kia đã bịt.', 'A hose lies under water in a basin. Bubbles leave one end, the other end is plugged.');
  var altStops = q('Ba hình nhỏ. Hai mặt nước ngang nhau. Đầu ống nhô khỏi mặt nước. Khí nằm ở đỉnh ống.', 'Three small pictures. Two level surfaces. The end of the hose above the water. Air at the top of the hose.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-siphon',
    version: 1,
    minutes: 30,
    summary: q('Một cái ống nhựa, không có bơm, có đưa được nước qua thành bể không? Con tìm hiểu vì sao, cách dùng an toàn và lí do ống ngừng chảy.', 'Can a plain plastic hose, with no pump, get water over the side of a tank? Find out why, how to use it safely and why it stops.'),
    terms: [q('ống siphon (ống xi phông)', 'siphon'), q('mồi ống', 'to prime (fill) the hose'), q('áp suất chất lỏng', 'liquid pressure'), q('áp suất khí quyển', 'atmospheric pressure'), q('mặt nước (mặt thoáng)', 'water surface')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Đăng Minh Phúc', verified: '2026-12-26', title: q('Cốc Pythagoras in 3D, rót nước vào thử', 'A 3D-printed Pythagoras cup put to the test (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3AHs8FjF67g' },
      { kind: 'video', lang: 'vi', source: 'CiBi Aqua', verified: '2026-12-26', title: q('Cho nước bể cá chảy ra mà không dùng miệng hút', 'Starting the flow from a fish tank without using your mouth (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7ebaZCJUv7Q' },
      { kind: 'video', lang: 'en', source: 'Fluids Explained', verified: '2026-12-26', title: q('Ống siphon hoạt động thế nào (tiếng Anh)', 'How a siphon (syphon) works'), url: 'https://www.youtube.com/watch?v=xmZNUqcSI94' }
    ],
    steps: {
      hook: {
        scenario: q('Bể cá nặng quá, không bê đi đổ được. An nhúng một ống nhựa cho đầy nước, bịt hai đầu rồi vắt qua thành bể. Đầu trong ngập trong nước. Đầu ngoài treo trên cái xô dưới sàn.', 'The fish tank is too heavy to lift and empty. An fills a plastic hose with water, plugs both ends and hangs it over the side. The inner end is under water. The outer end hangs above a bucket on the floor.'),
        prompt: q('An mở cả hai đầu ống. Nước trong ống sẽ đi đâu?', 'An opens both ends. Where does the water in the hose go?'),
        figure: { svg: figHook, alt: q('Bể cá trên bàn, xô dưới sàn. Ống đầy nước vắt qua thành bể, hai đầu ống đang bịt nút đỏ.', 'A fish tank on a table and a bucket on the floor. A hose full of water hangs over the side, both ends closed with red plugs.') },
        options: [
          { text: q('Mỗi bên đổ xuống một nửa, rồi ống trống không', 'Half falls down each side, then the hose is empty') },
          { text: q('Chảy hết sang xô, nước trong bể còn chảy theo', 'All into the bucket, and tank water follows it') },
          { text: q('Đứng yên trong ống, vì hai bên giữ nhau', 'It stays in the hose, as the two sides hold each other') }
        ],
        answer: 1,
        reveal: q('Nước chảy sang xô, và nước trong bể cứ thế leo lên theo, dù không có bơm. Ống ấy gọi là **ống siphon**. Nếu ống trống thì nước trong bể chẳng nhúc nhích. Vậy ống đầy nước có gì đặc biệt?', 'It runs into the bucket, and water from the tank keeps climbing after it, with no pump. Such a hose is called a **siphon**. With an empty hose, the water in the tank would not move at all. So what is special about a full one?')
      },
      explore: {
        intro: q('Các cảnh dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The scenes below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-siphon/hose-lab',
        tasks: [
          { id: 'p8si-t1', auto: true, text: q('Mở Buông tay, nước đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Let go: where does the water go? Get 4 cases right on the first guess.') },
          { id: 'p8si-t2', auto: true, text: q('Mở Vì sao ống ngừng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Why did it stop? Get 4 cases right on the first guess.') },
          { id: 'p8si-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn biết nước chảy về phía nào, con so hai độ cao nào với nhau?', 'Answer for yourself, then tick: to know which way the water goes, which two heights do you compare?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nước leo qua được?', 'Why can the water get over?'),
            items: [
              { svg: figFull, alt: altFull, text: q('Ống phải đầy nước. Khi đó nước trong ống liền thành một dòng, từ bể qua đỉnh ống rồi xuống dưới.', 'The hose must be full. Then the water in it is one unbroken stream, from the tank over the top and down.') },
              { svg: figAir, alt: q('Mũi tên tím chỉ không khí ép xuống mặt nước trong bể và ép vào đầu ống bên ngoài.', 'Purple arrows show air pressing on the water surface in the tank and on the outer end of the hose.'), text: q('Không khí ép lên mặt nước trong bể và ép vào đầu ống ngoài mạnh gần như nhau. Vậy cái gì làm lệch?', 'Air presses on the tank surface and on the outer end almost equally. So what makes the difference?') },
              { svg: figCols, alt: altCols, text: q('Đầu ngoài thấp hơn mặt nước, nên cột nước ngoài cao hơn cột trong. Áp suất hai bên lệch nhau, nước chảy ra.', 'The outer end is below the surface, so the outer column is taller than the inner one. The pressures differ and water runs out.') },
              { svg: figTop, alt: q('Đoạn cong của ống phóng to. Mũi tên trắng đi từ nhánh trong bể lên đỉnh rồi xuống nhánh ngoài.', 'The bend of the hose enlarged. White arrows go up from the tank, over the top and down outside.'), text: q('Nước chạy xuống nhánh ngoài làm áp suất ở đỉnh ống giảm. Nước trong bể bị đẩy lên, lấp ngay vào chỗ ấy.', 'As water runs down outside, the pressure at the top drops. Water from the tank is pushed up and fills that place at once.') },
              { svg: figFast, alt: altFast, text: q('Hai mặt nước chênh nhau càng nhiều, nước chảy càng nhanh. Chênh ít thì chảy chậm.', 'The more the two surfaces differ in height, the faster the flow. With a small difference it is slow.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước tự leo dốc mà không tốn gì? Không. Con đã nâng nước lên để mồi ống. Sau đó, tính cả dòng thì nước vẫn đi từ cao xuống thấp.', 'Does water climb for free? No. You lifted water to fill the hose. After that, the stream as a whole still goes from high to low.') },
          { type: 'callout', kind: 'model', text: q('Không khí ép hai đầu giúp dòng nước khỏi đứt ở đỉnh. Với nước, đỉnh ống thường chỉ cao được tối đa khoảng 10 m so với mặt nước.', 'Air pressing on both sides helps keep the stream from breaking at the top. For water, the top can usually be at most about 10 m above the surface.') },
          { type: 'check', question: mc('p8si-c1', 'predict',
            q('Đầu trong của ống nằm sát đáy bể. Đầu ngoài thấp hơn mặt nước, nhưng lại cao hơn đầu trong. Ống đầy nước. Mở hai đầu thì sao?', 'The inner end of the hose is near the bottom of the tank. The outer end is below the water surface but higher than the inner end. The hose is full. What happens when both ends open?'), [
              [q('Nước chảy ngược về bể', 'Water runs back into the tank'), q('Con đang so hai đầu ống với nhau. Trong bể, chỗ nào chạm vào không khí?', 'You are comparing the two ends of the hose. In the tank, where does the water meet the air?')],
              [q('Nước đứng yên trong ống', 'Water stays still in the hose'), q('Muốn đứng yên thì áp suất hai bên phải bằng nhau. Cột nước hai bên tính từ đỉnh ống có bằng nhau không?', 'To stay still, both sides must press equally. Are the two columns, measured from the top, equal?')],
              [q('Nước chảy ra ngoài', 'Water runs out of the tank'), q('Mốc để so là mặt nước, không phải chỗ đầu trong nằm.', 'The mark to compare with is the surface, not where the inner end lies.'), true]
            ], q('Đầu trong nằm nông hay sâu không quan trọng, miễn là còn ngập. Nước xung quanh đã ép vào đầu ấy, càng sâu càng mạnh, bù đúng phần ống dài thêm.', 'It does not matter how deep the inner end is, as long as it is under water. The water around it presses in harder the deeper it is, which makes up for the extra length of hose.'),
            { svg: figC1, alt: q('Đầu ống trong bể nằm gần đáy. Đầu ống ngoài ở dưới vạch mặt nước nhưng cao hơn đầu trong. Hai đầu còn bịt.', 'The inner end is near the bottom of the tank. The outer end is below the line of the surface but above the inner end. Both are still plugged.') }) },
          {
            type: 'chain',
            title: q('Dùng ống thế nào?', 'How do you use the hose?'),
            items: [
              { svg: figPrime, alt: altPrime, text: q('**Mồi ống**: con nhúng cả ống vào chậu nước, chờ bọt khí ra hết rồi bịt chặt hai đầu bằng ngón tay.', '**Fill the hose**: put all of it under water in a basin, wait until the bubbles are gone and close both ends with your fingers.') },
              { svg: figPlace, alt: q('Đầu trong ngập trong bể. Đầu ngoài còn bịt, treo thấp hơn vạch mặt nước.', 'The inner end is under water in the tank. The outer end, still plugged, hangs below the line of the surface.'), text: q('Đặt một đầu ngập trong bể, đầu kia thấp hơn mặt nước. Xong xuôi con mới buông tay.', 'Put one end under water in the tank and the other below the level of the surface. Only then let go.') },
              { svg: figGravel, alt: q('Ống có đầu to cắm vào lớp sỏi dưới đáy bể cá, hút theo những hạt cặn nhỏ.', 'A hose with a wide mouth stands in the gravel of a fish tank and carries small bits of dirt away.'), text: q('Thay nước bể cá, người ta cắm đầu ống to vào sỏi. Nước chảy ra cuốn theo cặn bẩn.', 'To change the water of a fish tank, people push a wide mouth into the gravel. The flow carries the dirt away.') },
              { svg: figStops, alt: altStops, text: q('Ống ngừng khi hai bên đã ngang nhau, khi đầu trong nhô khỏi nước, hoặc khi khí chiếm mất đỉnh ống.', 'The flow stops when both sides are level, when the inner end leaves the water, or when air fills the top of the hose.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không bao giờ mút ống bằng miệng để mồi. Chỉ một chút xăng hay hoá chất lọt vào phổi cũng có thể gây chết người.', 'Never suck on a hose to start it. Even a little petrol or chemical that gets into the lungs can kill.') },
          { type: 'callout', kind: 'warning', text: q('Ai lỡ mút phải xăng thì gọi 115 ngay, kể cả khi thấy đỡ. Đừng bắt người ấy nôn. Con không tự rót hay chuyển xăng.', 'If someone sucks in petrol, call 115 (emergency) at once, even if they feel better. Do not make them vomit. Never move petrol yourself.') },
          { type: 'check', question: mc('p8si-c2', 'real-world',
            q('Nước đang chảy đều thì xô đầy. Con muốn ngừng một lát để thay xô, rồi cho chảy tiếp mà không phải mồi lại ống. Làm cách nào?', 'The water is running well when the bucket gets full. You want to pause while you change buckets, then go on without filling the hose again. How?'), [
              [q('Nhấc đầu trong lên khỏi nước', 'Lift the inner end out of the water'), q('Nước ngừng thật. Nhưng lúc ấy thứ gì chui vào đầu ống?', 'The flow does stop. But what goes into that end then?')],
              [q('Dùng ngón tay bịt đầu ngoài', 'Close the outer end with a finger'), q('Không gì vào, không gì ra, nên ống vẫn đầy nước.', 'Nothing goes in or out, so the hose stays full.'), true],
              [q('Rút cả ống ra để lên bàn', 'Take the whole hose out onto the table'), q('Đặt ống nằm trên bàn thì nước trong ống còn nguyên không?', 'Does the water stay in a hose lying on a table?')],
              [q('Giơ đầu ngoài lên cao quá bể', 'Hold the outer end above the tank'), q('Đầu ngoài cao hơn mặt nước thì nước trong ống đi về đâu?', 'When the outer end is above the surface, where does the water in the hose go?')]
            ], q('Bịt đầu ngoài thì cả dòng nước dừng lại mà không đứt. Mở tay ra là chảy tiếp. Ống mua ở tiệm thường có một cái van để làm đúng việc này.', 'With the outer end closed, the whole stream stops but does not break. Let go and it runs again. Hoses from a shop often have a valve for exactly this.')) },
          {
            type: 'chain',
            title: q('Ống siphon ở quanh con', 'Siphons around you'),
            items: [
              { svg: figToilet, alt: q('Bồn cầu nhìn từ bên. Trái: nước đầy ống cong. Phải: nước đã rút, bọt khí chui vào ống.', 'A toilet from the side. Left: water fills the bent pipe. Right: the water has gone and bubbles enter the pipe.'), text: q('Ở nhiều bồn cầu, nước ào xuống lấp đầy ống cong rồi kéo cả bồn đi. Khí lọt vào kêu ọc là ngừng.', 'In many toilets the rush of water fills a bent pipe, which then empties the bowl. Air gets in with a gurgle and it stops.') },
              { svg: figCup, alt: q('Hai cái cốc cắt đôi, trong mỗi cốc có ống cong. Trái: nước thấp hơn đỉnh ống, cốc giữ nước. Phải: nước cao quá đỉnh ống, cốc chảy cạn.', 'Two cups cut open, each with a bent tube inside. Left: the water is below the top of the bend and stays. Right: it is above the top and the cup empties.'), text: q('Cốc Pythagoras giấu một ống cong. Rót vừa thì cốc giữ nước. Rót quá đỉnh ống thì chảy cạn cả cốc.', 'The Pythagoras cup hides a bent tube. Pour a little and it holds water. Pour above the bend and the whole cup empties.') },
              { svg: figDrum, alt: q('Thùng nước mưa có ống vắt qua miệng, đầu ngoài thả xuống rãnh thấp cạnh cây.', 'A rainwater drum with a hose over its rim. The outer end hangs in a low ditch near a plant.'), text: q('Thùng nước mưa không có vòi cũng xả được bằng ống siphon. Đầu ngoài thả xuống rãnh thấp cho chảy mạnh.', 'A rainwater drum without a tap can be emptied with a siphon. Hang the outer end in a low ditch for a good flow.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ống cong dưới bồn rửa cũng hay được gọi là xi phông. Nhưng việc của nó là giữ lại chút nước để chặn mùi cống.', 'The bent pipe under a sink also gets called a siphon in Vietnamese. But its job is to hold a little water that blocks drain smells.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nước đi từ bể cao sang xô thấp, chênh lệch giữa hai mặt nước được đánh dấu. Bên dưới là ba lí do ống ngừng: ngang nhau, đầu ống nhô lên, có khí.', 'Water goes from the high tank to the low bucket, with the height difference marked. Below are three reasons why it stops: level, end out of the water, air.') },
        keyPoints: [
          { svg: figFull, alt: altFull, text: q('Ống phải đầy nước thì mới chảy.', 'The hose must be full of water to run.') },
          { svg: figCols, alt: altCols, text: q('Hai bên lệch áp suất, nước chảy về phía thấp.', 'The pressures differ, so water flows to the lower side.') },
          { svg: figFast, alt: altFast, text: q('Chênh lệch càng lớn, chảy càng nhanh.', 'The bigger the difference, the faster the flow.') },
          { svg: figPrime, alt: altPrime, text: q('Mồi ống bằng chậu nước, không dùng miệng.', 'Fill the hose in a basin, never by mouth.') },
          { svg: figStops, alt: altStops, text: q('Ngừng khi ngang nhau, hở đầu ống hoặc có khí.', 'It stops when level, when an end is out, or with air.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Con đã biết càng sâu áp suất chất lỏng càng lớn, và không khí ép lên mọi vật. Ống siphon dùng cả hai điều ấy.', 'You know that liquid pressure grows with depth and that air presses on everything. A siphon uses both.') },
          { lesson: 'p8-pressure', note: q('Áp suất là lực ép trên một đơn vị diện tích. Vì thế ở đây con so độ cao cột nước chứ chưa cần biết nước nặng bao nhiêu.', 'Pressure is force on each unit of area. That is why you compare the heights of the columns here.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8si-p1', type: 'numeric', kind: 'compute',
            prompt: q('Bể kính có đáy 2 400 cm², nước sâu 40 cm. Đầu trong của ống sát đáy bể. Đầu ngoài treo cao hơn đáy bể 25 cm. Tới khi ống tự ngừng, bao nhiêu lít nước đã chảy ra?', 'A glass tank has a base of 2,400 cm² and water 40 cm deep. The inner end of the hose is at the bottom. The outer end hangs 25 cm above that level. How many litres run out before the flow stops?'),
            figure: { svg: figHang, alt: q('Đầu ống ngoài treo cao hơn mức đáy bể 25 cm và thấp hơn mặt nước.', 'The outer end hangs 25 cm above the level of the tank’s bottom and below the water surface.') },
            answer: 36, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 96, feedback: q('Đó là toàn bộ nước trong bể. Khi nước hạ tới ngang đầu ngoài thì còn gì làm nước chảy nữa không?', 'That is all the water in the tank. When the surface is level with the outer end, is there still anything to drive the flow?') },
              { value: 60, feedback: q('Đó là phần nước còn lại trong bể. Đề hỏi phần đã chảy ra.', 'That is what stays in the tank. The question asks what ran out.') },
              { value: 36000, feedback: q('Con tính đúng ra xăng-ti-mét khối rồi. Một lít là bao nhiêu xăng-ti-mét khối?', 'That is right in cubic centimetres. How many of them make one litre?') }
            ],
            wrongFeedback: q('Con tìm xem mặt nước hạ được mấy xăng-ti-mét thì ngang đầu ngoài, rồi nhân với đáy bể.', 'Find how many centimetres the surface can fall until it is level with the outer end, then multiply by the base.'),
            hint: q('Mặt nước trong bể hạ tới đâu thì hai bên ngang nhau?', 'How low does the tank surface get before both sides are level?'),
            explain: q('Mặt nước hạ từ 40 cm xuống 25 cm, tức là 15 cm. Thể tích 2 400 · 15 = 36 000 cm³, bằng 36 lít. Muốn lấy thêm nước thì treo đầu ngoài thấp xuống nữa.', 'The surface falls from 40 cm to 25 cm, which is 15 cm. The volume is 2,400 · 15 = 36,000 cm³, or 36 litres. To get more out, hang the outer end lower.')
          },
          {
            id: 'p8si-p2', type: 'order', kind: 'compute',
            prompt: q('Bốn ống siphon giống nhau, đầu ngoài ngập trong xô. Mỗi dòng ghi độ cao tính từ sàn của mặt nước bể, mặt nước xô và đầu ống trong xô. Xếp từ chảy chậm nhất tới nhanh nhất.', 'Four identical siphons end under water in a bucket. Each line gives heights above the floor: the tank surface, the bucket surface and the hose end in the bucket. Order them from slowest to fastest.'),
            items: [
              { text: q('Bể 120 cm, xô 110 cm, đầu ống 20 cm', 'Tank 120 cm, bucket 110 cm, hose end 20 cm') },
              { text: q('Bể 90 cm, xô 60 cm, đầu ống 50 cm', 'Tank 90 cm, bucket 60 cm, hose end 50 cm') },
              { text: q('Bể 70 cm, xô 20 cm, đầu ống 10 cm', 'Tank 70 cm, bucket 20 cm, hose end 10 cm') },
              { text: q('Bể 100 cm, xô 30 cm, đầu ống 25 cm', 'Tank 100 cm, bucket 30 cm, hose end 25 cm') }
            ],
            wrongFeedback: q('Đầu ống đã ngập trong xô thì nằm nông hay sâu có đổi được gì không? Con tìm hai độ cao thật sự cần so.', 'Once the end is under water in the bucket, does its depth change anything? Find the two heights that really matter.'),
            hint: q('Mỗi dòng có một số thừa.', 'Each line has one number you do not need.'),
            explain: q('Lấy mặt nước bể trừ mặt nước xô, được 10, 30, 50 và 70 cm. Ống đầu tiên có bể cao nhất mà chảy chậm nhất, vì xô của nó cũng được kê cao gần bằng bể.', 'Tank surface minus bucket surface gives 10, 30, 50 and 70 cm. The first has the highest tank but the slowest flow, because its bucket stands almost as high.')
          },
          mc('p8si-p3', 'find-error',
            q('Ống đầy nước, đầu ngoài thấp hơn mặt nước. Nhánh trong bể to nên chứa nhiều nước hơn hẳn. Nam nói: “Nhánh trong nặng hơn, sẽ kéo nước về bể.” Nam nhầm ở đâu?', 'The hose is full and its outer end is below the surface. The part inside the tank is much wider, so it holds more water. Nam says, “The inner side is heavier, so it will pull the water back.” What is the mistake?'), [
              [q('Hai nhánh chứa lượng nước bằng nhau', 'Both sides hold the same amount of water'), q('Con nhìn lại hình. Nhánh to và nhánh nhỏ chứa bằng nhau được không?', 'Look at the picture again. Can a wide side and a thin side hold the same amount?')],
              [q('Nước trong nhánh to không lên tới đỉnh', 'Water in the wide side does not reach the top'), q('Đề đã nói ống đầy nước. Con xem Nam dùng đại lượng nào để so hai bên.', 'The hose is full, as the question says. Check which quantity Nam uses to compare the sides.')],
              [q('Bên nào nặng hơn thì phải chảy nhanh hơn', 'The heavier side must always flow faster'), q('Vẫn là so nặng nhẹ. Ở bài áp suất chất lỏng, áp suất tuỳ vào độ sâu hay tuỳ vào bình to nhỏ?', 'That still compares weights. In the liquid pressure lesson, did pressure depend on depth or on the size of the vessel?')],
              [q('Phải so độ cao hai cột nước, không so nặng nhẹ', 'He should compare heights of water, not weights'), q('Ống to hay nhỏ, cùng độ cao thì áp suất như nhau.', 'Wide or thin, the same height gives the same pressure.'), true]
            ], q('Nhánh to có nhiều nước hơn, nhưng sức nặng ấy trải ra trên diện tích rộng hơn. Cột nước ngoài vẫn cao hơn, nên nước vẫn chảy ra ngoài.', 'The wide side holds more water, but that weight is spread over a larger area. The outer column is still taller, so water still runs out.'),
            { svg: figWide, alt: q('Ống vắt qua thành bể. Nhánh trong bể rất to, nhánh ngoài nhỏ và xuống thấp hơn mặt nước.', 'A hose over the side of a tank. The part in the tank is very wide, the outer part is thin and ends below the water surface.') }),
          {
            id: 'p8si-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Bể cá thành thẳng, nước sâu 32 cm. Con chỉ muốn bớt 25% nước rồi để ống tự ngừng, khỏi phải canh. Ống xả xuống cống ngoài sân, thấp hơn bể nhiều. Treo đầu trong cách đáy bể bao nhiêu xăng-ti-mét?', 'A fish tank has straight sides and water 32 cm deep. You want to remove only 25% and have the flow stop by itself. The hose empties into a drain far below the tank. How many centimetres above the bottom should the inner end hang?'),
            answer: 24, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 8, feedback: q('Đó là bề dày lớp nước con muốn bỏ đi. Lớp ấy nằm ở trên hay ở dưới?', 'That is the thickness of the layer you want to remove. Is that layer at the top or at the bottom?') },
              { value: 0, feedback: q('Đầu ống sát đáy thì bao giờ nó mới nhô khỏi nước?', 'If the end is at the bottom, when will it come out of the water?') }
            ],
            wrongFeedback: q('Khi bớt đủ nước, mặt nước phải vừa hạ tới đầu ống. Lúc ấy nước còn sâu bao nhiêu?', 'When enough water has gone, the surface must just reach the end of the hose. How deep is the water then?'),
            hint: q('Tính xem bớt xong thì nước còn sâu bao nhiêu.', 'Work out how deep the water is afterwards.'),
            explain: q('Bớt 25% của 32 cm là 8 cm, nước còn sâu 24 cm. Treo đầu trong ở đúng độ cao ấy, nước hạ tới nơi thì khí lọt vào và ống ngừng. Quên canh cũng không làm cạn bể của cá.', '25% of 32 cm is 8 cm, so 24 cm is left. Hang the inner end at that height: when the surface gets there, air enters and the flow stops. Even if you forget it, the fish keep their water.')
          },
          mc('p8si-p5', 'what-if',
            q('Ống đang dẫn nước từ xô sạch kê cao xuống bể cá. Hai đầu ống đều ngập trong nước. Nếu em Bi bê xô đặt xuống sàn, thấp hơn hẳn mặt nước bể, mà ống vẫn đầy nước thì sao?', 'A hose is carrying water from a raised clean bucket down into a fish tank. Both ends are under water. What if little Bi puts the bucket on the floor, far below the tank’s surface, and the hose stays full?'), [
              [q('Nước bể cá chảy vào xô sạch', 'Tank water runs into the clean bucket'), q('Ống không nhớ chiều cũ, chỉ có hai mặt nước quyết định.', 'The hose does not remember the old direction. Only the two surfaces decide.'), true],
              [q('Nước xô vẫn chảy sang bể theo đà', 'Bucket water keeps going, as it is already moving'), q('Đà của nước giữ được bao lâu khi hai bên ép ngược lại?', 'How long can moving water keep going when the pressures push the other way?')],
              [q('Nước trong ống ngừng hẳn', 'The water stops completely'), q('Hai mặt nước bây giờ có ngang nhau không?', 'Are the two surfaces level now?')]
            ], q('Mặt nước bể giờ cao hơn, nên dòng nước đổi chiều và làm bẩn xô nước sạch. Trước khi dời xô, con rút ống ra đã.', 'The tank’s surface is now the higher one, so the flow turns round and dirties the clean bucket. Take the hose out before you move the bucket.'),
            { svg: figPail, alt: q('Xô sạch trên bàn cao, bể cá ở dưới thấp. Ống nối hai bên, hai đầu đều ngập trong nước.', 'A clean bucket on a high table and a fish tank lower down. A hose joins them, with both ends under water.') }),
          mc('p8si-p6', 'connect',
            q('Nối với bài Áp suất khí quyển. Ống siphon đang chảy đều thì bị nứt một lỗ nhỏ ở đoạn cao nhất, chỗ vắt qua miệng bể. Điều gì xảy ra ở vết nứt?', 'Link to the atmospheric pressure lesson. A siphon is running well when a small crack opens in its highest part, where it crosses the rim. What happens at the crack?'), [
              [q('Nước phun ra ngoài thành tia', 'Water sprays out in a jet'), q('Nước chỉ phun ra khi trong ống ép mạnh hơn bên ngoài. Con nhớ lại áp suất ở đỉnh ống.', 'Water sprays out only if the inside presses harder than the outside. Remember the pressure at the top of the hose.')],
              [q('Không khí bên ngoài chui vào ống', 'Outside air gets into the hose'), q('Bên ngoài ép mạnh hơn bên trong.', 'The outside presses harder than the inside.'), true],
              [q('Không có gì chui vào hay chui ra', 'Nothing goes in or comes out'), q('Muốn vậy thì trong và ngoài phải ép bằng nhau. Có bằng nhau không?', 'For that, inside and outside would have to press equally. Do they?')]
            ], q('Áp suất ở đỉnh ống thấp hơn áp suất khí quyển, nên khí bị đẩy vào. Khí vào nhiều thì dòng nước đứt. Ống nứt ở chỗ thấp gần đầu xả thì khó nhận ra hơn, vì ở đó hai bên ép gần bằng nhau.', 'The pressure at the top is lower than that of the atmosphere, so air is pushed in. With enough air the stream breaks. A crack low down near the outlet is harder to notice, as inside and outside press almost equally there.'),
            { svg: figCrack, alt: q('Ống siphon đang chảy từ bể sang xô, có vết nứt đỏ ở đoạn cao nhất.', 'A siphon running from a tank to a bucket, with a red crack in its highest part.') })
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Các con số và tên người là giả sử.', 'Three real tasks are waiting for your decision. The numbers and names are made up.'),
        questions: [
          mc('p8si-a1', 'real-world',
            q('Cô Hoa rút nước từ bể sang một xô to kê cao. Chảy được nửa chừng thì ngừng. Ống vẫn đầy nước, không có bọt khí, hai đầu vẫn ngập. Làm gì để nước chảy tiếp?', 'Hoa is moving water from a tank to a large raised bucket. Halfway through, the flow stops. The hose is still full, without bubbles, and both ends are under water. How can Hoa get it going again?'), [
              [q('Múc bớt nước trong xô ra', 'Scoop some water out of the bucket'), q('Mặt nước trong xô hạ xuống thì hai bên lại chênh nhau.', 'When the bucket’s surface falls, the two sides differ again.'), true],
              [q('Mồi lại ống cho thật đầy nước', 'Fill the hose with water once more'), q('Ống đang đầy, không có bọt. Mồi lại thì có gì khác lúc này?', 'The hose is full and has no bubbles. What would filling it again change?')],
              [q('Cắm đầu trong sâu thêm xuống đáy', 'Push the inner end deeper down'), q('Đầu trong đang ngập rồi. Cắm sâu hơn thì mặt nước bể có cao thêm không?', 'The inner end is already under water. Does pushing it deeper raise the tank’s surface?')],
              [q('Thay một cái ống to hơn hẳn', 'Use a much wider hose instead'), q('Ống to giúp chảy nhanh khi đang có chênh lệch. Lúc này có chênh lệch không?', 'A wide hose helps when there is a difference in height. Is there one now?')]
            ], q('Ống đầy, đầu ống ngập, vậy chỉ còn lí do hai mặt nước đã ngang nhau. Hạ thấp cái xô cũng được, nhưng xô đầy rất nặng, bê dễ đổ.', 'The hose is full and its ends are under water, so only one reason is left: the two surfaces are level. Lowering the bucket would work too, but a full one is heavy and spills easily.'),
            { svg: figSame, alt: q('Bể nước và xô to kê trên ghế, nối nhau bằng ống đầy nước. Hai đầu ống đều ngập.', 'A tank and a large bucket on a stool, joined by a hose full of water. Both ends are under water.') }),
          mc('p8si-a2', 'real-world',
            q('Bơm ở thùng dưới sàn đẩy nước lên bể cá, đầu ống cắm gần đáy bể. Đêm mất điện, sáng ra bể gần cạn, sàn ướt sũng. Lần sau chú Bảy nên làm gì?', 'A pump in a box on the floor sends water up to a fish tank. The hose ends near the tank’s bottom. The power fails overnight, the tank almost empties and the floor is soaked. What should Bay do next time?'), [
              [q('Cắm đầu ống sát đáy bể hơn nữa', 'Push the hose end even nearer the bottom'), q('Đầu ống càng sâu thì mặt nước hạ bao lâu mới tới nó?', 'The deeper the end, how long until the surface falls to it?')],
              [q('Mua cái bơm mạnh gấp đôi', 'Buy a pump twice as strong'), q('Mất điện thì bơm mạnh hay yếu có khác nhau không?', 'With no power, does it matter how strong the pump is?')],
              [q('Treo đầu ống cao hơn mặt nước bể', 'Hang the hose end above the tank’s surface'), q('Đầu ống ở trong không khí thì không lấy được nước.', 'An end that hangs in the air cannot take in water.'), true],
              [q('Đậy kín miệng thùng dưới sàn', 'Cover the box on the floor tightly'), q('Nắp đậy có đổi được độ cao của hai mặt nước không?', 'Does a lid change the height of the two surfaces?')]
            ], q('Bơm tắt mà ống còn đầy nước thì ống thành siphon, chảy ngược từ bể xuống thùng. Đầu ống treo trên mặt nước thì bơm vừa tắt là khí vào ngay. Việc với máy bơm điện để người lớn làm, và phải rút phích cắm trước.', 'When the pump stops and the hose is full, it becomes a siphon running back from the tank to the box. If the end hangs above the surface, air enters as soon as the pump stops. An adult should do any work on an electric pump, after unplugging it.'),
            { svg: figPump, alt: q('Bơm trong thùng dưới sàn đẩy nước theo ống lên bể cá trên bàn. Đầu ống cắm sâu gần đáy bể.', 'A pump in a box on the floor pushes water through a hose up to a tank on a table. The hose ends deep in the tank.') }),
          {
            id: 'p8si-a3', type: 'open', kind: 'explain',
            prompt: q('Lan muốn rút nước bể cá sang xô, nhưng ống không chịu chảy. Minh bảo: “Mút mạnh một cái là được.” Con nhìn hình, tìm hai chỗ cần sửa và trả lời Minh.', 'Lan wants to move water from a fish tank to a bucket, but the hose will not run. Minh says, “Just suck hard on it.” Look at the picture, find two things to change and answer Minh.'),
            figure: { svg: figLan, alt: q('Bể cá và một cái xô kê trên bàn. Đầu ống ngoài ở phía trên xô, cao hơn mặt nước trong bể. Đoạn cao nhất của ống có khí.', 'A fish tank and a bucket on a table. The outer end is over the bucket, higher than the water surface in the tank. There is air in the highest part of the hose.') },
            points: [
              q('Thấy đầu ngoài đang cao hơn mặt nước trong bể, phải hạ xô và đầu ống xuống thấp.', 'See that the outer end is higher than the tank’s surface, so the bucket and the hose end must go lower.'),
              q('Thấy đỉnh ống còn khí, phải mồi lại cho đầy.', 'See that there is air at the top, so the hose must be filled again.'),
              q('Không mút bằng miệng, nêu được lí do và cách mồi khác.', 'Do not use the mouth, say why and give another way to fill the hose.')
            ],
            model: q('Lan đặt xô xuống sàn để đầu ngoài thấp hơn mặt nước trong bể. Đỉnh ống đang có khí, Lan nhúng cả ống vào chậu cho hết bọt, bịt hai đầu rồi mới vắt qua thành bể. Minh ơi đừng mút, nước bể cá có thể có mầm bệnh. Mà để ống như thế này thì mút vào rồi nước lại tụt về bể thôi.', 'Lan, put the bucket on the floor so that the outer end is below the tank’s surface. There is air at the top, so put the whole hose under water in a basin until the bubbles are gone, close both ends and then hang it over the side. Minh, do not suck on it: tank water can carry germs. And with the hose like this, the water would only fall back into the tank.'),
            explain: q('Bài làm tốt sửa được cả hai lỗi. Chỉ mồi lại mà vẫn để đầu ngoài cao thì nước chảy ngược về bể. Chỉ hạ xô mà ống còn nhiều khí thì dòng nước vẫn đứt.', 'A good answer fixes both faults. Fill the hose but leave the end high, and the water runs back. Lower the bucket but leave a lot of air, and the stream is still broken.')
          }
        ],
        mission: q('Con lấy hai cốc nhựa và một đoạn ống nhựa trong, làm trong chậu. Nhúng ống cho đầy nước, bịt hai đầu, nối hai cốc có nước rồi buông tay. Nâng từng cốc lên khoảng 10 cm, xem nước chảy về đâu và ngừng lúc nào. Không mút ống bằng miệng.', 'Take two plastic cups and a piece of clear plastic tube, and work in a basin. Fill the tube under water, close both ends, join the two cups of water and let go. Raise one cup about 10 cm, then the other. Which way does the water go, and when does it stop? Do not suck on the tube.')
      },
      review: {
        cards: [
          { id: 'p8si-r1', front: q('Vì sao nước trong ống siphon chảy từ bể ra ngoài được?', 'Why does water in a siphon run out of the tank?'), back: q('Đầu ngoài thấp hơn mặt nước, nên cột nước ngoài cao hơn. Áp suất hai bên lệch nhau làm cả dòng nước chảy về phía thấp.', 'The outer end is below the surface, so the outer column of water is taller. The pressures differ and the whole stream moves to the lower side.') },
          { id: 'p8si-r2', front: q('Muốn ống siphon chảy nhanh hơn, con đổi độ cao thế nào?', 'How do you change the heights to make a siphon run faster?'), back: q('Tăng chênh lệch giữa hai mặt nước. Con hạ xô và đầu ngoài thấp xuống, hoặc kê bể cao lên.', 'Increase the difference between the two surfaces. Lower the bucket and the outer end, or raise the tank.') },
          { id: 'p8si-r3', front: q('Mồi ống siphon thế nào cho an toàn?', 'How do you start a siphon safely?'), back: q('Nhúng cả ống trong nước cho hết bọt khí, bịt hai đầu, đặt vào chỗ rồi mới buông. Không bao giờ mút bằng miệng.', 'Put the whole hose under water until the bubbles are gone, close both ends, place them and let go. Never suck on it.') },
          { id: 'p8si-r4', front: q('Kể ba lí do làm ống siphon ngừng chảy.', 'Name three reasons why a siphon stops.'), back: q('Hai bên đã ngang nhau. Đầu trong nhô khỏi nước. Khí lọt vào hoặc tụ ở đỉnh ống.', 'Both sides are level. The inner end is out of the water. Air has got in or gathered at the top.') },
          { id: 'p8si-r5', front: q('Đầu trong nằm sát đáy hay gần mặt nước thì khác gì nhau?', 'What difference does it make if the inner end is near the bottom or near the surface?'), back: q('Nằm sâu hay nông không làm nước chảy nhanh hơn. Nhưng đầu ống càng gần mặt nước thì càng sớm hở ra và ngừng.', 'That depth does not change the speed. But the nearer it is to the surface, the sooner it comes out of the water and the flow stops.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

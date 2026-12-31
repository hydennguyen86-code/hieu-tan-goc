/* Widget for p8-chick-lamp: two guess-first games on brooder warmth and chick behavior clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BOX = '#d97706', CHAFF = '#fef3c7', RAY = '#f97316', CHICK = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|°C|câu|con|tuần)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|°C|cases?|chicks?|weeks?)(?![a-z²])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }

  /* Cross-section cardboard brooder box with rice-hull bedding */
  function brooderBox(x, y, w, h) {
    return rect(x, y + h - 14, w, 14, CHAFF, BOX, 1.4, 2) +
      path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, BOX, 3);
  }

  /* Hanging lamp with grey shade, cord, warm bulb and straight orange thermal rays */
  function lamp(cx, cy, rays, big) {
    var r = big ? 10 : 7;
    var s = path('M' + cx + ',12 V' + (cy - 12), LINE, 2.2) +
      path('M' + (cx - 22) + ',' + (cy + 4) + ' L' + (cx - 10) + ',' + (cy - 12) + ' H' + (cx + 10) + ' L' + (cx + 22) + ',' + (cy + 4) + ' Z', LINE, 1.6, '#cbd5e1') +
      '<circle cx="' + cx + '" cy="' + (cy + 6) + '" r="' + r + '" fill="#fde047" stroke="' + RAY + '" stroke-width="1.6"/>';
    if (rays) {
      [-26, 0, 26].forEach(function (dx) {
        s += path('M' + (cx + dx * 0.35) + ',' + (cy + 16) + ' L' + (cx + dx) + ',' + (cy + 54), RAY, 2);
      });
    }
    return s;
  }

  /* Small round yellow chick with orange beak */
  function chick(cx, cy, flip) {
    var d = flip ? -1 : 1;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + CHICK + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
      path('M' + (cx + 7 * d) + ',' + (cy - 2) + ' L' + (cx + 13 * d) + ',' + cy + ' L' + (cx + 7 * d) + ',' + (cy + 2) + ' Z', RAY, 1, RAY);
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(354, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Ấm hơn', 'Warmer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Mát hơn', 'Cooler')
  ];

  var GAMES = [
    {
      id: 'warmth',
      name: q('Gà ấm hơn hay mát hơn?', 'Are chicks warmer or cooler?'),
      intro: q('So với thùng úm mẫu giả sử (1 bóng dây tóc, treo cao 50 cm, phòng kín gió): đoán trước rồi xem.', 'Compared with the supposed baseline (1 filament bulb, 50 cm high, draft-free room): guess first.'),
      cases: [
        {
          id: 'g1-power',
          label: q('1. Bóng công suất lớn', '1. Higher-watt bulb'),
          prompt: q('Giả sử người lớn thay bằng bóng dây tóc công suất lớn hơn, giữ nguyên độ cao 50 cm. Chỗ gà đứng ấm hơn hay mát hơn?', 'Suppose an adult swaps in a higher-wattage filament bulb at the same 50 cm height. Is the chick spot warmer or cooler?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, true) + chick(174, 112) + chick(200, 112) + chick(226, 112, true) + lab(200, 168, 'bóng công suất lớn hơn', 'higher-wattage bulb', RED, 22), 256); },
          after: function () { return badge(0, 'ấm hơn', 'warmer', RED); },
          why: q('Bóng công suất lớn phát nhiều tia nhiệt hơn nên nền ấm lên (giả sử lên 36 °C).', 'A higher-wattage bulb emits more thermal rays so the floor warms (supposed 36 °C).')
        },
        {
          id: 'g1-higher',
          label: q('2. Kéo đèn cao thêm', '2. Raise lamp 15 cm'),
          prompt: q('Giả sử người lớn kéo bóng đèn lên cao thêm 15 cm so với mẫu. Chỗ gà đứng ấm hơn hay mát hơn?', 'Suppose an adult raises the lamp 15 cm higher than baseline. Is the chick spot warmer or cooler?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(brooderBox(76, 72, 248, 62) + lamp(200, 24, true, false) + S.arrow(256, 64, 256, 26, BLUE, 2.8) + chick(180, 112) + chick(220, 112, true) + lab(200, 168, 'kéo đèn cao thêm 15 cm', 'raise lamp 15 cm higher', BLUE, 22), 256); },
          after: function () { return badge(2, 'mát hơn', 'cooler', BLUE); },
          why: q('Đèn xa nền hơn nên mỗi xăngtimét vuông nhận ít tia nhiệt hơn (giả sử còn 29 °C).', 'Farther from the floor, each square cm gets fewer thermal rays (supposed 29 °C).')
        },
        {
          id: 'g1-draft',
          label: q('3. Mở cửa có gió', '3. Open window draft'),
          prompt: q('Giả sử người lớn mở cửa phòng cho luồng gió thổi ngang qua thùng úm. Chỗ gà đứng ấm hơn hay mát hơn?', 'Suppose an adult opens the window so a draft blows across the brooder. Is the chick spot warmer or cooler?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + S.arrow(28, 76, 98, 76, BLUE, 3) + S.arrow(28, 98, 98, 98, BLUE, 3) + chick(184, 112) + chick(216, 112, true) + lab(200, 168, 'gió thổi ngang thùng úm', 'draft blows across box', BLUE, 22), 256); },
          after: function () { return badge(2, 'mát hơn', 'cooler', BLUE); },
          why: q('Gió lùa mang bớt năng lượng nhiệt ra khỏi thùng nên gà lạnh đi (giả sử còn 28 °C).', 'A draft carries thermal energy away so the chicks feel cooler (supposed 28 °C).')
        },
        {
          id: 'g1-feeder',
          label: q('4. Đổi màu máng ăn', '4. New feeder color'),
          prompt: q('Giả sử đổi chiếc máng ăn nhựa từ màu đỏ sang màu xanh, giữ nguyên đèn và độ cao. Chỗ gà đứng ra sao?', 'Suppose you swap the plastic feeder from red to blue while keeping lamp and height fixed. How does warmth change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + rect(252, 108, 42, 12, '#3b82f6', LINE, 1.4, 3) + chick(164, 112) + chick(196, 112) + lab(200, 168, 'đổi màu chiếc máng ăn', 'change feeder color', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu máng ăn không đổi tia nhiệt tới lưng gà nên chỗ đứng vẫn ấm như cũ (giả sử 33 °C).', 'Feeder color does not change rays reaching the chicks (supposed still 33 °C).')
        },
        {
          id: 'g1-sticker',
          label: q('5. Dán hình ngoài thùng', '5. Sticker on outside'),
          prompt: q('Giả sử dán thêm tấm hình con gà lên mặt ngoài thành thùng giấy. Chỗ gà đứng bên trong ra sao?', 'Suppose you stick a chick picture on the outside of the cardboard box. How does warmth inside change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + rect(328, 82, 26, 26, '#fef08a', BOX, 1.4, 4) + chick(176, 112) + chick(214, 112, true) + lab(200, 168, 'dán hình mặt ngoài thùng', 'sticker on box outside', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Hình dán mặt ngoài không đổi tia nhiệt hay độ kín thùng nên nhiệt độ vẫn thế (giả sử 33 °C).', 'An outside sticker changes neither rays nor drafts so warmth stays the same (supposed 33 °C).')
        },
        {
          id: 'g1-two',
          label: q('6. Treo thêm bóng nữa', '6. Add second bulb'),
          prompt: q('Giả sử người lớn treo thêm một bóng dây tóc giống hệt ngay bên cạnh ở cùng độ cao. Chỗ gà đứng ra sao?', 'Suppose an adult hangs a second identical filament bulb right beside the first at the same height. How does warmth change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(164, 34, true, false) + lamp(236, 34, true, false) + chick(184, 112) + chick(216, 112, true) + lab(200, 168, 'treo thêm 1 bóng giống hệt', 'add an identical bulb', RED, 22), 256); },
          after: function () { return badge(0, 'ấm hơn', 'warmer', RED); },
          why: q('Hai bóng cùng phát tia nhiệt xuống nền nên chỗ gà đứng ấm hơn hẳn (giả sử lên 37 °C).', 'Two bulbs send more thermal rays to the floor so the spot warms up (supposed 37 °C).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật trong thùng úm, đoán xem nó cho thấy điều gì.', 'Read one real brooder observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-huddle',
          label: q('1. Chụm sát dưới đèn', '1. Huddled under lamp'),
          prompt: q('Đàn gà con chụm sát thành cục ngay dưới bóng đèn và kêu chiêm chiếp rất to. Dấu này nói gì?', 'The chicks huddle tightly right under the lamp and peep loudly. What does this clue show?'),
          opts: [
            q('A. Chỗ dưới đèn đang quá nóng nên gà phải đứng sát nhau chịu nóng', 'A. Under the lamp is too hot so chicks crowd together'),
            q('B. Gà đã no bụng nên kéo nhau vào giữa thùng để ngủ trưa', 'B. The chicks are full and gathering in the middle to nap'),
            q('C. Gà con đang thiếu ấm nên tìm chỗ sát nguồn tia nhiệt nhất', 'C. The chicks are too cold and crowd where rays are strongest')
          ],
          answer: 2,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + chick(184, 112) + chick(200, 112) + chick(216, 112, true) + lab(200, 168, 'gà chụm sát ngay dưới đèn', 'chicks huddle under lamp', BLUE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Khi thiếu ấm, gà dồn sát ngay dưới đèn để nhận nhiều tia nhiệt hơn và kêu to.', 'When cold, chicks pile under the lamp for stronger rays and peep loudly.')
        },
        {
          id: 'g2-even',
          label: q('2. Rải đều, kêu nhỏ', '2. Spread out, quiet'),
          prompt: q('Đàn gà nằm rải đều khắp vùng quanh đèn, kêu nhỏ và đi lại nhặt thức ăn. Dấu này nói gì?', 'The chicks spread evenly around the lamp, peeping softly while pecking food. What does this show?'),
          opts: [
            q('A. Nhiệt độ vùng úm đang vừa ấm, gà thấy dễ chịu', 'A. Brooder warmth is comfortable and just right for the chicks'),
            q('B. Bóng đèn đã bị tắt nên gà phải tản ra tìm đường đi', 'B. The lamp is off so the chicks wander looking for light'),
            q('C. Nền thùng quá nóng khiến gà không dám đứng yên một chỗ', 'C. The floor is far too hot for any chick to rest')
          ],
          answer: 0,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + chick(118, 112) + chick(168, 112) + chick(232, 112, true) + chick(282, 112, true) + lab(200, 168, 'gà rải đều, nhặt thức ăn', 'spread evenly, pecking', GREEN, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Gà tản đều, ăn uống bình thường và kêu nhỏ là dấu hiệu độ ấm đang vừa.', 'Even spacing, eating well and soft peeping show the warmth is just right.')
        },
        {
          id: 'g2-ring',
          label: q('3. Chừa trống giữa thùng', '3. Empty center ring'),
          prompt: q('Đàn gà đứng vòng quanh sát ngoài rìa, bỏ trống hẳn khoảng nền ngay dưới đèn. Dấu này nói gì?', 'The chicks ring the outer edges, leaving the floor right under the lamp empty. What does this show?'),
          opts: [
            q('A. Chỗ ngay dưới bóng đèn đang quá nóng nên gà tránh ra xa', 'A. The spot right under the lamp is too hot so chicks move away'),
            q('B. Gà sợ ánh sáng vàng nên không bao giờ dám đi qua giữa thùng', 'B. Chicks fear yellow light and never walk near the center'),
            q('C. Chỗ giữa thùng đang lạnh hơn sát thành giấy cứng', 'C. The center of the box is colder than the cardboard walls')
          ],
          answer: 0,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + chick(96, 112) + chick(116, 112) + chick(284, 112, true) + chick(304, 112, true) + lab(200, 168, 'gà tránh hẳn khoảng giữa', 'chicks avoid the center', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Nền ngay dưới đèn quá nóng khiến gà dạt ra vòng ngoài để chọn chỗ mát hơn.', 'Excess heat right under the lamp drives chicks outward to cooler spots.')
        },
        {
          id: 'g2-card',
          label: q('4. Bìa đen ấm trước', '4. Black card warms first'),
          prompt: q('Vừa bật đèn, mặt tấm bìa đen đặt dưới nền đã ấm lên trong khi nhiệt kế đo không khí gần đó chưa nhích. Dấu này nói gì?', 'Right after switching the lamp on, a black card below warms up while an air thermometer nearby barely moves. What does this show?'),
          opts: [
            q('A. Nhiệt kế đo không khí luôn bị hỏng mỗi khi đặt gần bóng đèn', 'A. Air thermometers always break whenever placed near a lamp'),
            q('B. Tia nhiệt đi qua không khí và làm ấm vật hấp thụ nó trước', 'B. Thermal rays pass through air and warm absorbing objects first'),
            q('C. Tấm bìa đen tự sinh ra năng lượng nhiệt mà không cần đèn', 'C. A black card generates thermal energy on its own without a lamp')
          ],
          answer: 1,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 34, true, false) + rect(154, 110, 92, 10, '#1e293b', LINE, 1.2, 2) + rect(288, 74, 8, 42, '#f8fafc', LINE, 1.2, 3) + rect(290, 96, 4, 18, RED, null, 0, 1) + lab(200, 168, 'bìa đen ấm trước không khí', 'black card warms before air', RAY, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Không khí ít hấp thụ tia nhiệt, còn vật sẫm màu hấp thụ mạnh nên ấm lên trước.', 'Air absorbs few thermal rays while a dark surface absorbs strongly and warms first.')
        },
        {
          id: 'g2-shade',
          label: q('5. Chụp đèn sáng bóng', '5. Shiny metal shade'),
          prompt: q('Mặt trong chụp đèn úm được làm bằng kim loại sáng bóng úp xuống nền thùng. Dấu này nói gì?', 'The inside of the brooder lamp shade is shiny metal facing down toward the floor. What does this show?'),
          opts: [
            q('A. Mặt sáng bóng hút hết tia nhiệt vào chụp để giữ đèn thật nóng', 'A. A shiny surface absorbs all thermal rays to keep the shade hot'),
            q('B. Mặt sáng bóng hắt các tia nhiệt hướng xuống nền chỗ gà đứng', 'B. A shiny surface reflects thermal rays down toward the chicks'),
            q('C. Chụp sáng bóng chỉ để trang trí cho bóng đèn trông đẹp hơn', 'C. The shiny shade is only for decoration so the lamp looks nicer')
          ],
          answer: 1,
          before: function () { return card(lamp(200, 48, true, true) + S.arrow(176, 46, 152, 86, RAY, 2.4) + S.arrow(224, 46, 248, 86, RAY, 2.4) + lab(200, 168, 'mặt trong chụp sáng bóng', 'shiny inside lamp shade', SLATE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Mặt kim loại sáng bóng phản xạ tia nhiệt, hướng thêm năng lượng nhiệt xuống nền.', 'Shiny metal reflects thermal rays, directing extra thermal energy down to the floor.')
        },
        {
          id: 'g2-week4',
          label: q('6. Tuần tư ít lại đèn', '6. Week 4: less near lamp'),
          prompt: q('Sang tuần thứ tư, đàn gà lớn nhanh và ít đứng gần dưới đèn hơn hẳn tuần đầu. Dấu này nói gì?', 'By week four, the chicks have grown and spend far less time under the lamp than in week one. What does this show?'),
          opts: [
            q('A. Bóng đèn sang tuần thứ tư đã ngừng phát ra mọi tia nhiệt', 'A. By week four the filament lamp stops emitting any thermal rays'),
            q('B. Gà con lớn hơn nên cần nhiệt độ cao hơn nữa mới chịu đứng', 'B. Older chicks need an even higher temperature before staying'),
            q('C. Lông gà đã mọc dày hơn nên tự giữ ấm cơ thể tốt hơn trước', 'C. Thicker feathers now help the chicks keep themselves warm')
          ],
          answer: 2,
          before: function () { return card(brooderBox(76, 62, 248, 72) + lamp(200, 30, true, false) + '<circle cx="114" cy="110" r="11" fill="' + CHICK + '" stroke="' + LINE + '" stroke-width="1.4"/>' + '<circle cx="286" cy="110" r="11" fill="' + CHICK + '" stroke="' + LINE + '" stroke-width="1.4"/>' + lab(200, 168, 'tuần 4: gà ít lại gần đèn', 'week 4: rarely under lamp', GREEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Khi lông mọc dày hơn, gà tự giữ ấm tốt hơn nên cần ít nhiệt từ đèn hơn.', 'With thicker feathers, chicks retain warmth better and need less heat from the lamp.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['p8cz-t1', 'p8cz-t2'];

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var mode = 0, ci = [0, 0], solved = [{}, {}], lock = [{}, {}], picked = [{}, {}];

    var modeBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'mode' });
    var caseBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'case' });
    var intro = h('p', { 'class': 'kl-note' });
    var promptEl = h('p', { 'class': 'kl-prompt' });
    var pic = h('div', { 'class': 'kl-fig', 'data-role': 'picture' });
    var pickBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'pick' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', function () { mode = i; render(); });
      modeBar.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { ci[mode] = i; render(); });
      caseBar.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickBar.appendChild(b);
      return b;
    });

    function onPick(p) {
      var g = GAMES[mode], idx = ci[mode], c = g.cases[idx], id = c.id;
      if (picked[mode][id] !== undefined) {
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Ca này đã hiện kết quả rồi; con chuyển sang ca khác để đoán tiếp nhé.',
          'This case already showed its result; pick another case to guess next.'
        )));
        return;
      }
      if (lock[mode][id]) {
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Ca này đang khoá sau lần đoán sai; con giải một ca khác rồi quay lại ca này.',
          'This case is locked after a miss; try another case first to unlock it.'
        )));
        return;
      }
      picked[mode][id] = p;
      if (p === c.answer) {
        var unlocked = [];
        Object.keys(lock[mode]).forEach(function (k) {
          if (k !== id && lock[mode][k]) {
            delete lock[mode][k];
            delete picked[mode][k];
            unlocked.push(k);
          }
        });
        solved[mode][id] = true;
        var count = Object.keys(solved[mode]).length;
        if (count >= NEED && ctx && ctx.done) ctx.done(TASKS[mode]);
        var extra = unlocked.length
          ? q(' Ca trước đã mở lại rồi đó.', ' Earlier locked cases are unlocked now.')
          : q('', '');
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Chuẩn! ' + c.why.vi + ' (' + count + '/' + NEED + ' câu đúng lần đầu).' + extra.vi,
          'Spot on! ' + c.why.en + ' (' + count + '/' + NEED + ' right on first try).' + extra.en
        )));
      } else {
        lock[mode][id] = true;
        var allLocked = g.cases.every(function (x) { return solved[mode][x.id] || lock[mode][x.id]; });
        if (allLocked) {
          g.cases.forEach(function (x) {
            if (lock[mode][x.id]) { delete lock[mode][x.id]; delete picked[mode][x.id]; }
          });
          msg.innerHTML = '';
          msg.appendChild(bi(q(
            'Chưa trúng: ' + c.why.vi + ' Các ca chưa đúng đã mở lại, con bấm thử lại nhé.',
            'Not quite: ' + c.why.en + ' Missed cases are unlocked again—try another.'
          )));
        } else {
          msg.innerHTML = '';
          msg.appendChild(bi(q(
            'Chưa trúng: ' + c.why.vi + ' Thử một ca khác rồi quay lại ca này.',
            'Not quite: ' + c.why.en + ' Try another case, then come back to this one.'
          )));
        }
      }
      render(true);
    }

    function render(keepMsg) {
      var g = GAMES[mode], idx = ci[mode], c = g.cases[idx], id = c.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      intro.innerHTML = ''; intro.appendChild(bi(g.intro));
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        b.innerHTML = ''; b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', String(i === idx));
        b.setAttribute('data-mark', solved[mode][cc.id] ? 'ok' : (lock[mode][cc.id] ? 'lock' : ''));
      });
      promptEl.innerHTML = ''; promptEl.appendChild(bi(c.prompt));
      pickBtns.forEach(function (b, i) {
        b.innerHTML = ''; b.appendChild(bi(c.opts[i]));
        b.setAttribute('aria-pressed', String(picked[mode][id] === i));
      });
      var svg = c.before();
      if (picked[mode][id] !== undefined) {
        svg = svg.replace('</svg>', c.after() + '</svg>');
      }
      pic.innerHTML = svg;
      if (!keepMsg) {
        msg.innerHTML = '';
        if (lock[mode][id]) {
          msg.appendChild(bi(q('Ca này đang khoá; con thử một ca khác để mở lại.', 'This case is locked; try another case to unlock it.')));
        } else if (picked[mode][id] !== undefined) {
          msg.appendChild(bi(c.why));
        } else {
          msg.appendChild(bi(q('Chọn một phương án trước khi xem kết quả.', 'Pick an option before seeing the result.')));
        }
      }
    }

    container.appendChild(modeBar);
    container.appendChild(intro);
    container.appendChild(caseBar);
    container.appendChild(promptEl);
    container.appendChild(pic);
    container.appendChild(pickBar);
    container.appendChild(msg);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-chick-lamp/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

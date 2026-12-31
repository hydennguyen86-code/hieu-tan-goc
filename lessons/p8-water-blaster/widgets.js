/* Widget for p8-water-blaster: two guess-first games on stream distance and blaster clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', TOY_O = '#f97316', TOY_G = '#22c55e', WATER = '#38bdf8', PUMP = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cái|câu|giọt)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|pumps?|cases?|drops?)(?![a-z²])/g, '$1\u00a0$2');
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

  function dots(x1, x2, y1, y2, n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var x = x1 + ((i * 23 + 7) % Math.max(10, x2 - x1));
      var y = y1 + ((i * 13 + 4) % Math.max(8, y2 - y1));
      s += '<circle cx="' + x + '" cy="' + y + '" r="2.2" fill="' + SLATE + '"/>';
    }
    return s;
  }

  /* Cross-section rounded toy water blaster: orange/green body, clear oval tank with water & air dots, dip tube, grey pump */
  function blaster(x, y, opts) {
    opts = opts || {};
    var waterCol = opts.waterCol || WATER;
    var airDots = opts.dots !== undefined ? opts.dots : 8;
    var waterFrac = opts.waterFrac !== undefined ? opts.waterFrac : 0.62;
    var tankH = 54, waterH = Math.round(tankH * waterFrac);
    var tankY = y, waterY = tankY + tankH - waterH;
    var s = '';
    /* Clear rounded tank */
    s += rect(x + 28, tankY, 108, tankH, '#ffffff', LINE, 1.8, 18);
    /* Water lower part */
    s += rect(x + 30, waterY, 104, waterH - 2, waterCol, null, 0, 10);
    /* Air dots in upper part */
    if (airDots > 0 && waterY > tankY + 12) s += dots(x + 36, x + 126, tankY + 6, waterY - 4, airDots);
    /* Dip tube curving down to tank bottom */
    s += path('M' + (x + 120) + ',' + (tankY + tankH - 5) + ' V' + (tankY + 34) + ' Q' + (x + 120) + ',' + (tankY + 26) + ' ' + (x + 146) + ',' + (tankY + 26) + ' H' + (x + 188), LINE, 3);
    /* Rounded toy body (orange & light green) */
    s += rect(x + 134, tankY + 18, 56, 30, TOY_O, LINE, 1.6, 12);
    s += rect(x + 184, tankY + 24, 14, 14, TOY_G, LINE, 1.4, 5);
    /* Handle & trigger */
    s += rect(x + 114, tankY + 52, 22, 34, TOY_G, LINE, 1.5, 8);
    s += path('M' + (x + 142) + ',' + (tankY + 52) + ' V' + (tankY + 64), RED, 2.6);
    /* Grey sliding pump rod under barrel */
    s += rect(x + 140, tankY + 54, 48, 12, PUMP, LINE, 1.4, 5);
    /* Cap */
    s += rect(x + 56, tankY - 8, 28, 9, TOY_O, LINE, 1.4, 3);
    /* Optional sticker */
    if (opts.sticker) s += '<circle cx="' + (x + 160) + '" cy="' + (tankY + 33) + '" r="6" fill="#facc15" stroke="' + LINE + '" stroke-width="1"/>';
    /* Optional pressure arrows */
    if (opts.arrows) {
      s += S.arrow(x + 64, tankY + 10, x + 64, waterY - 2, RED, 2.2) +
        S.arrow(x + 96, tankY + 10, x + 96, waterY - 2, RED, 2.2);
    }
    return s;
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(366, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Xa hơn', 'Farther'),
    q('Gần như vẫn thế', 'About the same'),
    q('Gần hơn', 'Shorter')
  ];

  var GAMES = [
    {
      id: 'range',
      name: q('Tia nước xa hơn hay gần hơn?', 'Farther stream or shorter?'),
      intro: q('So với súng mẫu giả sử (đầy 2/3 nước, bơm 15 cái, nòng ngang, lặng gió): đoán trước rồi xem.', 'Compared with supposed baseline (2/3 full, 15 pumps, level nozzle, calm): guess first.'),
      cases: [
        {
          id: 'g1-dye',
          label: q('1. Pha màu vào nước', '1. Add food dye'),
          prompt: q('Giả sử pha vài giọt màu thực phẩm vào bình nước, vẫn bơm 15 cái như mẫu. Tia nước bay xa hơn hay gần hơn?', 'Suppose you add a few drops of food dye and still pump 15 times. Does the stream go farther or shorter?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(blaster(96, 44, { waterCol: '#a855f7', dots: 8 }) + lab(200, 168, 'pha vài giọt màu vào nước', 'add drops of food dye', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Vài giọt màu không làm đổi áp suất khí nén nên tầm bắn vẫn thế (giả sử 7 m).', 'A few dye drops leave air pressure unchanged, so range stays steady (supposed 7 m).')
        },
        {
          id: 'g1-few',
          label: q('2. Chỉ bơm 5 cái', '2. Pump only 5 times'),
          prompt: q('Giả sử con chỉ bơm đúng 5 cái thay vì 15 cái như mẫu. Tia nước bay xa hơn hay gần hơn?', 'Suppose you pump only 5 times instead of the baseline 15 pumps. Farther or shorter?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(blaster(96, 44, { dots: 3 }) + lab(200, 168, 'chỉ bơm 5 cái', 'only 5 pumps', BLUE, 22), 256); },
          after: function () { return badge(2, 'gần hơn', 'shorter', BLUE); },
          why: q('Ít khí bị nén nên áp suất trong bình nhỏ, đẩy nước ra yếu hơn (giả sử còn 3 m).', 'Less compressed air means lower tank pressure and a shorter stream (supposed 3 m).')
        },
        {
          id: 'g1-vent',
          label: q('3. Mở hé nắp xì khí', '3. Crack cap to vent'),
          prompt: q('Giả sử vừa bơm 15 cái xong thì mở hé nắp cho xì bớt khí rồi đóng lại. Tia nước ra sao?', 'Suppose right after 15 pumps you crack the cap to vent air, then close it. Farther or shorter?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(blaster(96, 44, { dots: 4 }) + S.arrow(166, 36, 166, 18, RED, 2.6) + lab(200, 168, 'mở hé nắp cho xì bớt khí', 'crack cap, air vents out', BLUE, 22), 256); },
          after: function () { return badge(2, 'gần hơn', 'shorter', BLUE); },
          why: q('Khí thoát bớt làm áp suất trong bình tụt xuống nên tia nước yếu đi (giả sử còn 4 m).', 'Letting air escape drops tank pressure, making the stream shorter (supposed 4 m).')
        },
        {
          id: 'g1-more',
          label: q('4. Bơm 25 cái', '4. Pump 25 times'),
          prompt: q('Giả sử con bơm 25 cái, vẫn trong mức súng cho phép, giữ nguyên lượng nước. Tia nước ra sao?', 'Suppose you pump 25 times within the safe limit, same water level. Farther or shorter?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(blaster(96, 44, { dots: 18, arrows: true }) + lab(200, 168, 'bơm 25 cái (mức an toàn)', '25 pumps (safe limit)', RED, 22), 256); },
          after: function () { return badge(0, 'xa hơn', 'farther', RED); },
          why: q('Nhiều khí bị nén vào cùng chỗ trống nên áp suất lớn hơn, tia vọt xa (giả sử 11 m).', 'More air packed into the same space raises pressure for a farther stream (supposed 11 m).')
        },
        {
          id: 'g1-tilt',
          label: q('5. Chếch nòng lên chút', '5. Aim slightly upward'),
          prompt: q('Giả sử vẫn bơm 15 cái như mẫu nhưng hơi chếch nòng lên trời thay vì để ngang. Tia nước rơi xa hơn hay gần hơn?', 'Suppose you still pump 15 times but tilt the nozzle slightly upward instead of level. Farther or shorter?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(blaster(86, 52, { dots: 8 }) + path('M286,78 Q322,44 362,64', WATER, 3) + lab(200, 168, 'hơi chếch nòng lên trời', 'aim nozzle slightly up', RED, 22), 256); },
          after: function () { return badge(0, 'xa hơn', 'farther', RED); },
          why: q('Hơi chếch lên giúp tia bay thành vòng cung lâu hơn trước khi chạm đất (giả sử 9 m).', 'Tilting slightly upward gives a higher arc so water travels farther before landing (supposed 9 m).')
        },
        {
          id: 'g1-sticker',
          label: q('6. Dán hình lên vỏ', '6. Add shell sticker'),
          prompt: q('Giả sử con dán thêm một miếng hình trang trí lên vỏ nhựa ngoài súng, vẫn bơm 15 cái. Tia nước ra sao?', 'Suppose you stick a decal onto the plastic outer shell, still 15 pumps. Farther or shorter?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(blaster(96, 44, { dots: 8, sticker: true }) + lab(200, 168, 'dán hình lên vỏ súng', 'sticker on outer shell', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Hình dán ngoài vỏ không đổi áp suất bên trong bình nên tầm bắn vẫn thế (giả sử 7 m).', 'A shell sticker does not alter pressure inside the tank, so range stays steady (supposed 7 m).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật khi chơi súng nước bơm khí, đoán xem nó chứng tỏ điều gì.', 'Read one real observation on a pump-up water blaster and guess what it shows.'),
      cases: [
        {
          id: 'g2-hard',
          label: q('1. Bơm càng nặng tay', '1. Pump feels heavier'),
          prompt: q('Kéo đẩy cần bơm càng về sau càng thấy nặng tay hơn hẳn mấy cái đầu. Dấu này nói gì?', 'Pushing the pump rod feels much heavier after many strokes than at the start. What does this show?'),
          opts: [
            q('A. Khí trong bình đã bị dồn chặt hơn nên ép ngược lại mạnh hơn', 'A. Compressed air in the tank pushes back harder against the pump'),
            q('B. Nước trong bình tự đông đặc lại nên chặn cần bơm di chuyển', 'B. Water in the tank freezes solid and blocks the pump rod'),
            q('C. Ống bơm bằng nhựa tự co nhỏ lại sau mỗi lần con kéo cần', 'C. The plastic pump barrel shrinks tighter after each stroke')
          ],
          answer: 0,
          before: function () { return card(blaster(96, 44, { dots: 16, arrows: true }) + S.arrow(222, 104, 266, 104, RED, 3) + lab(200, 168, 'càng bơm càng nặng tay', 'pumping gets heavier', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Càng bơm thêm khí vào chỗ chật, áp suất trong bình càng tăng nên đẩy ngược cần bơm mạnh hơn.', 'More air squeezed into the same volume raises tank pressure, pushing back harder.')
        },
        {
          id: 'g2-hiss',
          label: q('2. Mở nắp nghe tiếng xì', '2. Cap hisses open'),
          prompt: q('Khi bình đang căng mà vặn hé nắp ra thì nghe tiếng "xì" rất rõ ở miệng bình. Dấu này nói gì?', 'Cracking the cap of a pumped tank produces a sharp hiss at the mouth. What does this show?'),
          opts: [
            q('A. Không khí ngoài trời đang tràn ào vào bên trong bình nước', 'A. Outside air is rushing rapidly inward into the water tank'),
            q('B. Áp suất khí trong bình lớn hơn không khí ngoài nên khí phun ra', 'B. Air pressure inside exceeds outside air, so compressed air rushes out'),
            q('C. Nước bên trong bình đang sôi sục bốc hơi qua miệng nắp', 'C. Water inside the tank is boiling into steam out the cap')
          ],
          answer: 1,
          before: function () { return card(blaster(96, 44, { dots: 14 }) + S.arrow(166, 34, 166, 16, RED, 2.8) + lab(200, 168, 'mở nắp nghe tiếng xì mạnh', 'sharp hiss when opening cap', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Khí luôn tràn từ nơi áp suất cao ra nơi áp suất thấp, tạo ra tiếng xì.', 'Air rushes from higher pressure inside to lower outside air, causing the hiss.')
        },
        {
          id: 'g2-stop',
          label: q('3. Thả cò là nước ngừng', '3. Release stops flow'),
          prompt: q('Đang bắn mạnh mà con thả cò ra thì tia nước ngừng ngay, dù bình vẫn còn rất căng. Dấu này nói gì?', 'Releasing the trigger stops the stream at once even though the tank stays pressurized. What does this show?'),
          opts: [
            q('A. Khí nén trong bình lập tức biến mất sạch khi con thả tay', 'A. All compressed air in the tank vanishes the instant you let go'),
            q('B. Van ở nòng đóng kín giữ nước lại, sức ép vẫn còn để dành', 'B. The nozzle valve seals the water in, saving the stored pressure'),
            q('C. Nước trong ống hút tự chảy ngược ra ngoài không khí', 'C. Water in the tube flows backward out into the open air')
          ],
          answer: 1,
          before: function () { return card(blaster(96, 44, { dots: 14, arrows: true }) + lab(200, 168, 'thả cò -> nước ngừng ngay', 'release -> stream stops', GREEN, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Van ở cò đóng kín chặn lối ra nên nước đứng yên và áp suất được giữ cho lần bắn sau.', 'Closing the trigger valve blocks the outlet, keeping pressure stored for the next shot.')
        },
        {
          id: 'g2-easy',
          label: q('4. Cái bơm đầu nhẹ tênh', '4. First pump feels light'),
          prompt: q('Khi mới đổ nước và đóng nắp, cái đẩy bơm đầu tiên cảm giác rất nhẹ tay. Dấu này nói gì?', 'Right after filling and capping, the very first pump stroke feels effortless. What does this show?'),
          opts: [
            q('A. Lúc đó bên trong bình hoàn toàn không có chút không khí nào', 'A. There is no air at all inside the tank at that moment'),
            q('B. Van một chiều bị hỏng nên khí không hề đi vào trong bình', 'B. The one-way valve is broken so no air enters the tank'),
            q('C. Lúc đầu khí trong bình và ngoài trời ép ngang nhau nên dễ đẩy', 'C. Inside and outside air pressures start equal, so pushing is easy')
          ],
          answer: 2,
          before: function () { return card(blaster(96, 44, { dots: 5 }) + lab(200, 168, 'cái bơm đầu tiên rất nhẹ', 'first pump feels effortless', SLATE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Lúc mới đóng nắp, khí trong bình chưa bị nén nên áp suất ngang không khí bên ngoài.', 'Freshly capped, tank air is uncompressed and matches outside atmospheric pressure.')
        },
        {
          id: 'g2-tiny',
          label: q('5. Súng nhỏ tia ngắn', '5. Small blaster short jet'),
          prompt: q('Cây súng nhỏ không có bình nén khí, mỗi lần bóp cò chỉ ra một tia ngắn rồi dừng. Dấu này nói gì?', 'A tiny blaster with no pressure tank shoots only a short squirt per squeeze. What does this show?'),
          opts: [
            q('A. Nước trong cây súng nhỏ nặng hơn nước trong cây súng to', 'A. Water in the small blaster is heavier than water in the big one'),
            q('B. Súng nhỏ không dùng nước mà chỉ đẩy không khí ra ngoài', 'B. The small blaster contains no water and only blows air'),
            q('C. Tay bóp trực tiếp vào nước nên không trữ sẵn áp suất để phun dài', 'C. The finger pushes water directly without storing pressure for a long jet')
          ],
          answer: 2,
          before: function () { return card(rect(128, 60, 118, 34, TOY_O, LINE, 1.6, 12) + rect(146, 94, 24, 30, TOY_G, LINE, 1.4, 6) + path('M248,74 Q282,78 302,102', WATER, 3) + lab(200, 168, 'súng nhỏ: mỗi bóp tia ngắn', 'small blaster: short jet', BLUE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Không có bình khí nén để trữ áp suất, tia nước chỉ chạy đúng lúc ngón tay đang bóp.', 'Without a pressurized air tank, water moves only while your finger squeezes.')
        },
        {
          id: 'g2-thick',
          label: q('6. Vỏ bình dày bầu tròn', '6. Thick round tank'),
          prompt: q('Bình chứa của súng bơm khí thường làm bằng nhựa dày và có dáng bầu tròn, không góc nhọn. Dấu này nói gì?', 'A pump-up blaster tank uses thick plastic with a rounded shape rather than sharp corners. What does this show?'),
          opts: [
            q('A. Dáng bầu và thành dày giúp bình chịu được áp suất lớn từ trong', 'A. Thick rounded walls help the tank withstand high internal pressure'),
            q('B. Dáng bầu giúp bình chứa nhẹ hơn túi ni-lông mỏng ngoài chợ', 'B. A thick round tank weighs less than a thin plastic market bag'),
            q('C. Thành nhựa dày để làm nước trong bình nóng lên khi bơm', 'C. Thick walls are made to heat up the water while pumping')
          ],
          answer: 0,
          before: function () { return card(rect(116, 44, 168, 74, '#ffffff', LINE, 4.2, 28) + rect(120, 74, 160, 40, WATER, null, 0, 16) + dots(130, 270, 50, 70, 14) + lab(200, 168, 'thành bình dày và bầu tròn', 'thick rounded tank wall', INK, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Khí nén ép mạnh ra mọi phía nên bình cần thành dày và bầu tròn để không nứt vỡ.', 'Compressed air pushes outward everywhere, so thick rounded walls resist bursting.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['p8sn-t1', 'p8sn-t2'];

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
  KL.registerWidget('p8-water-blaster/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

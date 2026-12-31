/* Widget for c8-oxygen-sachet: two guess-first games on oxygen drop rate and packet clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CAKE_F = '#f59e0b', CAKE_S = '#b45309', O2 = '#2563eb', N2 = '#94a3b8',
    RUST = '#9a3412', WATER = '#38bdf8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|g|giờ|°C|gói|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|g|h|°C|packets?|cases?)(?![a-z²])/g, '$1\u00a0$2');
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
  function pair(x, y, col) {
    return '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="' + col + '"/>' +
      '<circle cx="' + (x + 4.4) + '" cy="' + y + '" r="2.6" fill="' + col + '"/>';
  }
  function drop(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="2.3" fill="' + WATER + '"/>';
  }
  function sachet(x, y, rusted) {
    var s = rect(x, y, 36, 36, '#ffffff', LINE, 1.5, 5);
    var col = rusted ? RUST : LINE;
    var i;
    for (i = 0; i < 6; i++) {
      s += '<circle cx="' + (x + 8 + (i % 3) * 10) + '" cy="' + (y + 10 + Math.floor(i / 3) * 14) + '" r="2.1" fill="' + col + '"/>';
    }
    return s;
  }
  function bagScene(opts) {
    opts = opts || {};
    var bx = opts.bx || 104, by = opts.by || 28, bw = opts.bw || 192, bh = opts.bh || 104;
    var fill = opts.boxFill || '#f8fafc';
    var stroke = opts.boxStroke || SLATE;
    var s = rect(bx, by, bw, bh, fill, stroke, 2, 14);
    if (!opts.noCake) {
      s += '<circle cx="' + (bx + 62) + '" cy="' + (by + 56) + '" r="30" fill="' + CAKE_F + '" stroke="' + CAKE_S + '" stroke-width="2"/>' +
        '<circle cx="' + (bx + 62) + '" cy="' + (by + 56) + '" r="20" fill="none" stroke="' + CAKE_S + '" stroke-width="1.2"/>';
    }
    s += sachet(bx + 114, by + 36, !!opts.rusted);
    if (opts.twoPackets) s += sachet(bx + 152, by + 36, !!opts.rusted);
    if (!opts.noGas) {
      /* 1 blue O2 pair per 4 grey N2 pairs */
      s += pair(bx + 22, by + 16, O2) + pair(bx + 54, by + 14, N2) + pair(bx + 92, by + 16, N2) +
        pair(bx + 132, by + 16, N2) + pair(bx + 164, by + 18, N2);
    }
    if (!opts.dry) {
      s += drop(bx + 104, by + 84) + drop(bx + 156, by + 86);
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
    q('Nhanh hơn', 'Faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Chậm hơn', 'Slower')
  ];

  var GAMES = [
    {
      id: 'rate',
      name: q('Oxygen cạn nhanh hơn hay chậm hơn?', 'Does oxygen run out faster or slower?'),
      intro: q('So với túi mẫu giả sử (kín 500 mL không khí ẩm vừa, một gói mới 2 g bột sắt, 25 °C): đoán trước rồi xem.', 'Compared with supposed baseline (sealed 500 mL humid air, one fresh 2 g iron packet, 25 °C): guess first.'),
      cases: [
        {
          id: 'g1-cold',
          label: q('1. Ngăn mát 8 °C', '1. Fridge at 8 °C'),
          prompt: q('Giả sử đặt túi mẫu vào ngăn mát 8 °C thay vì để ở 25 °C. Oxygen trong túi cạn nhanh hơn hay chậm hơn?', 'Suppose you put the baseline bag in an 8 °C fridge instead of 25 °C. Does oxygen drop faster or slower?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(bagScene({ boxFill: '#eff6ff', boxStroke: BLUE }) + lab(200, 168, 'ngăn mát 8 °C', 'fridge at 8 °C', BLUE, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', BLUE); },
          why: q('Nhiệt độ thấp làm phản ứng của sắt với oxygen chậm lại (giả sử mất 36 giờ thay vì 16 giờ).', 'Lower temperature slows iron reacting with oxygen (supposed 36 h instead of 16 h).')
        },
        {
          id: 'g1-two',
          label: q('2. Bỏ hai gói mới', '2. Use two packets'),
          prompt: q('Giả sử bỏ hai gói mới giống hệt nhau vào túi mẫu thay vì một gói. Oxygen cạn nhanh hơn hay chậm hơn?', 'Suppose you place two identical fresh packets in the baseline bag instead of one. Faster or slower?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(bagScene({ twoPackets: true }) + lab(200, 168, 'bỏ hai gói bột sắt mới', 'two fresh iron packets', RED, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', RED); },
          why: q('Gấp đôi lượng bột sắt phản ứng cùng lúc nên oxygen cạn nhanh hơn (giả sử còn 9 giờ).', 'Twice the iron powder reacts at once, dropping oxygen faster (supposed 9 h).')
        },
        {
          id: 'g1-warm',
          label: q('3. Chỗ ấm 35 °C', '3. Warm spot 35 °C'),
          prompt: q('Giả sử để túi mẫu ở chỗ ấm 35 °C thay vì 25 °C. Oxygen trong túi cạn nhanh hơn hay chậm hơn?', 'Suppose you keep the baseline bag at a warm 35 °C instead of 25 °C. Faster or slower?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(bagScene({ boxFill: '#fff7ed', boxStroke: '#ea580c' }) + lab(200, 168, 'chỗ ấm 35 °C', 'warm spot 35 °C', RED, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', RED); },
          why: q('Nhiệt độ cao hơn làm sắt phản ứng với oxygen nhanh hơn (giả sử còn 11 giờ).', 'Higher temperature speeds up iron reacting with oxygen (supposed 11 h).')
        },
        {
          id: 'g1-color',
          label: q('4. Đổi màu hộp giấy', '4. Change outer box'),
          prompt: q('Giả sử đặt túi mẫu vào hộp giấy màu xanh thay vì hộp màu đỏ bên ngoài. Oxygen cạn ra sao?', 'Suppose you put the baseline bag into a blue paper box instead of a red one. Faster or slower?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(rect(88, 22, 224, 116, '#dbeafe', BLUE, 2, 10) + bagScene({ bx: 108, by: 30, bw: 184, bh: 100 }) + lab(200, 168, 'đổi màu hộp giấy ngoài', 'different box colour', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu hộp bên ngoài không đổi điều kiện phản ứng trong túi nên vẫn khoảng 16 giờ (giả sử).', 'Outer box colour does not alter inside conditions, staying about 16 h (supposed).')
        },
        {
          id: 'g1-tilt',
          label: q('5. Đặt túi nằm nghiêng', '5. Tilt bag sideways'),
          prompt: q('Giả sử đặt túi mẫu nằm nghiêng thay vì đặt phẳng trên bàn, giữ nguyên mọi thứ khác. Oxygen cạn ra sao?', 'Suppose you rest the baseline bag sideways instead of flat on the table. Faster or slower?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card('<g transform="rotate(-8 200 80)">' + bagScene() + '</g>' + lab(200, 168, 'đặt túi nằm nghiêng', 'bag resting sideways', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Khí vẫn lan đều quanh gói nên tốc độ phản ứng không đổi, vẫn khoảng 16 giờ (giả sử).', 'Air still surrounds the packet evenly, keeping reaction time around 16 h (supposed).')
        },
        {
          id: 'g1-dry',
          label: q('6. Không khí rất khô', '6. Very dry air'),
          prompt: q('Giả sử không khí trong túi mẫu rất khô, hầu như không có hơi nước. Oxygen cạn nhanh hơn hay chậm hơn?', 'Suppose the air inside the baseline bag is very dry with almost no moisture. Faster or slower?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(bagScene({ dry: true }) + lab(200, 168, 'không khí rất khô', 'very dry air inside', BLUE, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', BLUE); },
          why: q('Thiếu hơi nước nên sắt phản ứng rất chậm và hút được rất ít oxygen (giả sử kéo dài quá 48 giờ).', 'Without moisture iron reacts very slowly and absorbs far less oxygen (supposed over 48 h).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở gói nhỏ trong hộp bánh, đoán xem nó chứng tỏ điều gì.', 'Read one real observation on a cake-box packet and guess what it shows.'),
      cases: [
        {
          id: 'g2-hard',
          label: q('1. Gói mới rời, cũ cứng', '1. Loose then hard'),
          prompt: q('Bóp ngoài vỏ, gói mới thấy bột rời tơi, còn gói trong hộp bánh lâu ngày cứng thành cục. Dấu này nói gì?', 'Through the wrapper, a fresh packet feels like loose powder, while an old cake-box one is hard. What does this show?'),
          opts: [
            q('A. Nhà máy quên đổ bột mà bỏ nhầm viên đá nhỏ vào gói cũ', 'A. The factory accidentally put a pebble inside the old packet'),
            q('B. Bột bên trong đã phản ứng và biến thành chất mới cứng hơn', 'B. The powder inside reacted and turned into a harder new substance'),
            q('C. Dầu từ bánh thấm qua vỏ giấy làm bột tan chảy rồi đóng băng', 'C. Cake oil soaked in and froze the powder solid at room temperature')
          ],
          answer: 1,
          before: function () { return card(sachet(118, 52, false) + S.arrow(170, 70, 226, 70, LINE, 3) + sachet(242, 52, true) + lab(200, 168, 'mới: rời -> cũ: cứng cục', 'new: loose -> old: hard', RUST, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Bột sắt đen rời đã phản ứng với oxygen và hơi nước, biến thành gỉ sắt nâu đỏ đóng cục.', 'Loose black iron powder reacted with oxygen and moisture, turning into lumpy reddish-brown rust.')
        },
        {
          id: 'g2-shrink',
          label: q('2. Túi hàn kín xẹp dần', '2. Sealed bag shrinks'),
          prompt: q('Túi bánh hàn kín ban đầu hơi phồng, sau một ngày xẹp dần và ôm sát lấy cái bánh. Dấu này nói gì?', 'A sealed cake bag starts slightly puffy, then shrinks snugly around the cake after a day. What does this show?'),
          opts: [
            q('A. Cái bánh bên trong tự nở to gấp đôi nên ép căng vỏ túi', 'A. The cake inside doubled in size and stretched the bag tight'),
            q('B. Vỏ túi ni lông tự co rút nhỏ lại khi để trong hộp giấy', 'B. The plastic wrapper shrinks on its own inside a paper box'),
            q('C. Một phần khí bên trong túi đã bị hút bớt nên túi xẹp lại', 'C. Part of the gas inside the bag was used up, so the bag shrank')
          ],
          answer: 2,
          before: function () { return card(rect(64, 34, 110, 88, '#f8fafc', SLATE, 2, 16) + '<circle cx="119" cy="78" r="24" fill="' + CAKE_F + '" stroke="' + CAKE_S + '" stroke-width="1.8"/>' + S.arrow(186, 78, 224, 78, BLUE, 3) + rect(244, 46, 86, 64, '#f8fafc', SLATE, 2, 14) + '<circle cx="287" cy="78" r="24" fill="' + CAKE_F + '" stroke="' + CAKE_S + '" stroke-width="1.8"/>' + lab(200, 168, 'túi hàn kín xẹp ôm bánh', 'sealed bag hugs the cake', BLUE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Oxygen trong túi phản ứng với sắt nên lượng khí giảm bớt, không khí ngoài ép túi ôm vào bánh.', 'Oxygen reacted with iron, lowering gas volume so outside air presses the bag around the cake.')
        },
        {
          id: 'g2-stop',
          label: q('3. Xẹp tới mức rồi dừng', '3. Shrinks then stops'),
          prompt: q('Túi chỉ xẹp bớt khoảng một phần năm rồi dừng lại, không bao giờ xẹp lép sạch khí. Dấu này nói gì?', 'The bag shrinks by roughly one-fifth and then stops, never losing all its air. What does this show?'),
          opts: [
            q('A. Bột sắt trong gói đã bay hơi ra ngoài hết sau vài giờ', 'A. All the iron powder evaporated out of the bag after a few hours'),
            q('B. Gói chỉ hút được khí ở góc túi, còn khí phía trên không tới', 'B. The packet only reaches corner gas while top air never moves'),
            q('C. Khí còn lại chủ yếu là nitrogen, không phản ứng với bột sắt', 'C. The leftover gas is mostly nitrogen, which does not react with iron')
          ],
          answer: 2,
          before: function () { return card(rect(108, 34, 184, 92, '#f8fafc', SLATE, 2, 14) + pair(136, 56, N2) + pair(184, 54, N2) + pair(236, 58, N2) + pair(156, 94, N2) + pair(214, 92, N2) + sachet(246, 76, true) + lab(200, 168, 'chỉ xẹp bớt ~1/5 rồi dừng', 'shrinks ~1/5 then stops', SLATE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Không khí có gần bốn phần năm là nitrogen không phản ứng với sắt, nên phần khí này vẫn ở lại.', 'Air is nearly four-fifths nitrogen, which stays behind because it does not react with iron.')
        },
        {
          id: 'g2-warm',
          label: q('4. Gói mới cầm hơi ấm', '4. Fresh packet warms'),
          prompt: q('Gói vừa lấy từ bao kín ra ngoài không khí vài phút, sờ ngoài vỏ thấy hơi ấm tay. Dấu này nói gì?', 'A few minutes after leaving its sealed pouch, a fresh packet feels slightly warm to touch. What does this show?'),
          opts: [
            q('A. Phản ứng giữa sắt và oxygen bên trong gói đang toả nhiệt', 'A. The reaction between iron and oxygen inside is releasing heat'),
            q('B. Vỏ giấy gói tự hút điện từ bàn tay người cầm rồi nóng lên', 'B. The paper wrapper draws electricity from your hand and heats up'),
            q('C. Không khí ngoài trời đang làm lạnh bột sắt nên tay thấy ấm', 'C. Outside air cools the iron down, making your fingers feel warm')
          ],
          answer: 0,
          before: function () { return card(sachet(182, 56, false) + '<path d="M166,48 Q160,34 168,24 M200,44 Q194,30 202,20 M234,48 Q228,34 236,24" fill="none" stroke="' + RED + '" stroke-width="2.4"/>' + lab(200, 168, 'gói mới cầm thấy hơi ấm', 'fresh packet feels warm', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Sắt phản ứng với oxygen là phản ứng toả nhiệt nhẹ, giống nguyên lí túi sưởi tay.', 'Iron reacting with oxygen releases gentle heat, just like disposable hand warmers.')
        },
        {
          id: 'g2-magnet',
          label: q('5. Nam châm hút gói mới', '5. Magnet pulls packet'),
          prompt: q('Đưa thanh nam châm lại gần gói mới còn nguyên vỏ thì thấy gói bị hút dính vào nam châm. Dấu này nói gì?', 'Holding a magnet near an unopened fresh packet pulls the packet onto the magnet. What does this show?'),
          opts: [
            q('A. Bên trong gói có chứa sắt nên mới bị nam châm hút mạnh', 'A. The packet contains iron inside, which is attracted by a magnet'),
            q('B. Vỏ giấy trắng ngoài gói được làm từ nhựa có từ tính mạnh', 'B. The white paper wrapper itself is made of magnetic plastic'),
            q('C. Mọi gói hút ẩm hạt trong hộp giày đều bị nam châm hút vậy', 'C. Every moisture-absorbing bead packet in shoeboxes sticks to magnets')
          ],
          answer: 0,
          before: function () { return card(rect(96, 56, 48, 36, RED, LINE, 1.5, 4) + rect(144, 56, 48, 36, BLUE, LINE, 1.5, 4) + S.arrow(204, 74, 240, 74, LINE, 2.8) + sachet(252, 56, false) + lab(200, 168, 'nam châm hút gói mới', 'magnet pulls fresh packet', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Sắt bị nam châm hút, còn hạt hút ẩm thường thấy ở hộp giày thì không bị hút.', 'Iron is attracted to a magnet, whereas ordinary moisture beads are not.')
        },
        {
          id: 'g2-dot',
          label: q('6. Viên báo đổi màu', '6. Colour dot shifts'),
          prompt: q('Loại này có viên báo màu trong túi đang hồng; mở túi một lúc thì viên đổi sang tím. Dấu này nói gì?', 'This type has an indicator dot inside that stays pink, then turns purple soon after opening. What does this show?'),
          opts: [
            q('A. Bánh trong túi vừa tự sinh thêm khí nitrogen màu tím đậm', 'A. The cake inside just made extra dark-purple nitrogen gas'),
            q('B. Oxygen từ ngoài đã vào lại túi nên viên báo đổi màu báo hiệu', 'B. Oxygen from outside entered the bag, making the dot change colour'),
            q('C. Ánh đèn trong phòng làm vỏ túi đổi màu cả viên báo lẫn bánh', 'C. Room light permanently dyed both the indicator dot and the cake')
          ],
          answer: 1,
          before: function () { return card('<circle cx="136" cy="74" r="24" fill="#f472b6" stroke="' + LINE + '" stroke-width="1.8"/>' + S.arrow(174, 74, 224, 74, LINE, 3) + '<circle cx="264" cy="74" r="24" fill="#9333ea" stroke="' + LINE + '" stroke-width="1.8"/>' + lab(200, 168, 'mở túi: hồng -> tím', 'opened: pink -> purple', '#9333ea', 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Loại viên báo này giữ màu hồng khi thiếu oxygen và đổi tím khi oxygen quay trở lại.', 'This type of indicator stays pink when oxygen is absent and turns purple when oxygen returns.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['c8ho-t1', 'c8ho-t2'];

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
  KL.registerWidget('c8-oxygen-sachet/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

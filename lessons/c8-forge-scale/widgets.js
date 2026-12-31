/* Widget for c8-forge-scale: two guess-first games on forge scale amount and workshop clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', HOT = '#ea580c', SCALE = '#1e293b', BRICK = '#92400e', WOOD = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|phút|câu|giây)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|min|cases?|s)(?![a-z²])/g, '$1\u00a0$2');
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

  /* Cross-section hot iron bar: glowing orange-red core, thin dark scale shell */
  function hotBar(x, y, w, h, thickScale) {
    var st = thickScale ? 4.5 : 2.2;
    return rect(x, y, w, h, HOT, SCALE, st, 4);
  }

  /* Brick forge hearth with glowing coals */
  function forge(x, y, w, h, hot) {
    var glow = hot ? '#f97316' : '#fb923c';
    return rect(x, y, w, h, '#fed7aa', BRICK, 2.2, 6) +
      rect(x + 12, y + h - 22, w - 24, 16, glow, RED, 1.2, 4);
  }

  /* Dark-grey anvil block */
  function anvil(cx, y) {
    return path('M' + (cx - 56) + ',' + y + ' H' + (cx + 56) + ' L' + (cx + 42) + ',' + (y + 18) + ' H' + (cx + 22) + ' V' + (y + 34) + ' H' + (cx + 38) + ' V' + (y + 42) + ' H' + (cx - 38) + ' V' + (y + 34) + ' H' + (cx - 22) + ' V' + (y + 18) + ' H' + (cx - 42) + ' Z', LINE, 1.6, '#475569');
  }

  /* Hammer with brown wooden handle and grey steel head */
  function hammer(cx, cy, handleCol) {
    return rect(cx - 4, cy + 4, 8, 42, handleCol || WOOD, LINE, 1.3, 2) +
      rect(cx - 24, cy - 12, 48, 18, '#94a3b8', LINE, 1.6, 3);
  }

  /* Angular dark scale flakes */
  function flakes(pts) {
    return pts.map(function (p) {
      return path('M' + p[0] + ',' + (p[1] - 4) + ' L' + (p[0] + 6) + ',' + (p[1] + 2) + ' L' + (p[0] - 4) + ',' + (p[1] + 5) + ' Z', SCALE, 1, SCALE);
    }).join('');
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(354, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Less')
  ];

  var GAMES = [
    {
      id: 'scale',
      name: q('Vảy nhiều hơn hay ít hơn?', 'More forge scale or less?'),
      intro: q('So với thanh sắt mẫu giả sử (để trần, nung 10 phút ở 1 100 °C): đoán trước rồi xem.', 'Compared with the supposed baseline bar (bare, heated 10 min at 1,100 °C): guess first.'),
      cases: [
        {
          id: 'g1-handle',
          label: q('1. Đổi gỗ cán búa', '1. New hammer handle'),
          prompt: q('Giả sử thợ thay cán búa sang một loại gỗ khác, giữ nguyên cách nung mẫu. Lượng vảy đen tạo ra nhiều hơn hay ít hơn?', 'Suppose the smith swaps the hammer handle to different wood while heating the same way. Is there more scale or less?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(anvil(156, 86) + hotBar(118, 70, 76, 14) + hammer(276, 64, '#d97706') + lab(200, 168, 'đổi gỗ làm cán búa', 'different wood handle', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Gỗ cán búa không đổi nhiệt độ hay thời gian nung nên vảy vẫn thế (giả sử 2,4%).', 'Handle wood changes neither furnace heat nor time, so scale stays the same (supposed 2.4%).')
        },
        {
          id: 'g1-cooler',
          label: q('2. Lò nguội hơn 200 °C', '2. Furnace 200 °C cooler'),
          prompt: q('Giả sử lò nung nguội hơn mẫu 200 °C, vẫn nung đúng 10 phút. Lượng vảy đen nhiều hơn hay ít hơn?', 'Suppose the furnace runs 200 °C cooler for the same 10 min. Is there more scale or less?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(forge(104, 34, 192, 92, false) + hotBar(138, 72, 124, 18) + lab(200, 168, 'lò nguội hơn 200 °C', 'furnace 200 °C cooler', BLUE, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'less', BLUE); },
          why: q('Nhiệt độ thấp hơn làm phản ứng chậm lại nên vảy mỏng hơn (giả sử còn 1,2%).', 'Lower temperature slows the reaction so less scale forms (supposed down to 1.2%).')
        },
        {
          id: 'g1-short',
          label: q('3. Chỉ nung 4 phút', '3. Heat only 4 min'),
          prompt: q('Giả sử thợ lấy thanh sắt ra sớm, chỉ nung 4 phút ở cùng nhiệt độ mẫu. Lượng vảy đen ra sao?', 'Suppose the smith pulls the bar out early after only 4 min at baseline heat. How does scale change?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(forge(104, 34, 192, 92, true) + hotBar(138, 72, 124, 18) + lab(200, 168, 'lấy ra sớm sau 4 phút', 'pulled out after 4 min', BLUE, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'less', BLUE); },
          why: q('Thời gian tiếp xúc ở nhiệt độ cao ngắn hơn nên ít sắt phản ứng hơn (giả sử 1,1%).', 'Shorter time at red heat means less iron reacts (supposed 1.1%).')
        },
        {
          id: 'g1-hotter',
          label: q('4. Lò nóng thêm 100 °C', '4. Furnace 100 °C hotter'),
          prompt: q('Giả sử lò nóng thêm 100 °C so với mẫu, vẫn nung 10 phút. Lượng vảy đen ra sao?', 'Suppose the furnace is 100 °C hotter than baseline for the same 10 min. How does scale change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(forge(104, 34, 192, 92, true) + hotBar(138, 72, 124, 18, true) + lab(200, 168, 'lò nóng thêm 100 °C', 'furnace 100 °C hotter', RED, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', RED); },
          why: q('Nhiệt độ cao hơn làm tốc độ phản ứng tăng mạnh nên lớp vảy dày hơn (giả sử 3,2%).', 'Higher temperature speeds up the reaction so thicker scale forms (supposed 3.2%).')
        },
        {
          id: 'g1-sheets',
          label: q('5. Cắt thành nhiều lá', '5. Cut into thin strips'),
          prompt: q('Giả sử cắt thanh sắt mẫu thành nhiều lá mỏng xếp rời nhau rồi nung cùng chế độ. Tổng lượng vảy ra sao?', 'Suppose the baseline bar is cut into thin separate strips heated the same way. How does total scale change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(forge(96, 32, 208, 94, true) + hotBar(116, 48, 168, 10) + hotBar(116, 66, 168, 10) + hotBar(116, 84, 168, 10) + lab(200, 168, 'cắt nhiều lá mỏng xếp rời', 'thin separated strips', RED, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', RED); },
          why: q('Diện tích mặt tiếp xúc với không khí tăng vọt nên vảy tạo ra nhiều hơn (giả sử 4,8%).', 'Much more surface area contacts air so far more scale forms (supposed 4.8%).')
        },
        {
          id: 'g1-door',
          label: q('6. Sơn lại cửa xưởng', '6. Repaint shop door'),
          prompt: q('Giả sử chủ xưởng sơn lại cánh cửa ngoài xưởng từ màu xanh sang màu xám. Lượng vảy trên thanh sắt ra sao?', 'Suppose the workshop owner repaints the front door from green to grey. How does scale on the bar change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(forge(72, 34, 164, 92, true) + hotBar(96, 72, 116, 18) + rect(266, 36, 62, 90, '#cbd5e1', LINE, 1.8, 3) + lab(200, 168, 'sơn lại cánh cửa xưởng', 'repaint workshop door', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu sơn cửa xưởng không liên quan gì tới phản ứng trong lò (giả sử vẫn 2,4%).', 'Door paint has nothing to do with the furnace reaction (supposed still 2.4%).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở lò rèn, đoán xem nó chứng tỏ điều gì.', 'Read one real forge observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-brittle',
          label: q('1. Vảy bóp là vụn', '1. Flakes crumble easily'),
          prompt: q('Mảnh vảy đen đã nguội bóp tay là vỡ vụn, còn thanh sắt nguội bẻ không gãy. Dấu này nói gì?', 'A cool black flake crumbles between your fingers, while the iron bar bends without snapping. What does this show?'),
          opts: [
            q('A. Vảy là chất sản phẩm mới, không còn tính dẻo như thanh sắt', 'A. Scale is a new product that no longer has iron’s malleability'),
            q('B. Vảy vẫn là sắt nguyên chất chỉ bị cắt nhỏ ra thành miếng mỏng', 'B. Scale is still pure iron simply sliced into thinner pieces'),
            q('C. Sắt nguội bị mềm ra như sáp nên mới không bẻ gãy được', 'C. Cold iron turns soft like wax so it cannot snap')
          ],
          answer: 0,
          before: function () { return card(rect(68, 68, 100, 20, '#94a3b8', LINE, 1.6, 3) + flakes([[244, 68], [268, 82], [292, 66], [280, 92], [254, 94]]) + lab(200, 168, 'vảy bóp vụn, sắt khó gãy', 'flake crumbles, bar holds', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Tính chất đổi hẳn từ dẻo sang giòn chứng tỏ đã có chất mới sinh ra.', 'Shifting from tough and ductile to brittle proves a new substance formed.')
        },
        {
          id: 'g2-darken',
          label: q('2. Chà xong lại sẫm', '2. Darkens in seconds'),
          prompt: q('Thợ vừa chà sạch mặt thanh sắt đỏ rực, chỉ vài giây sau mặt đó lại sẫm đen ngay. Dấu này nói gì?', 'Right after brushing a red-hot bar clean, the glowing surface darkens again within seconds. What does this show?'),
          opts: [
            q('A. Cây bàn chải sắt để lại mực đen dính trên bề mặt thanh thép', 'A. The wire brush left black ink smeared on the hot steel'),
            q('B. Mặt sắt nóng mới lộ ra lại phản ứng nhanh để tạo lớp vảy mới', 'B. Freshly exposed hot iron reacts rapidly to form a new scale layer'),
            q('C. Thanh sắt đỏ lập tức nguội hẳn về nhiệt độ phòng chỉ sau hai giây', 'C. The glowing bar cools completely to room temperature in two seconds')
          ],
          answer: 1,
          before: function () { return card(hotBar(56, 66, 112, 24, false) + S.arrow(178, 78, 220, 78, RED, 3) + hotBar(232, 66, 112, 24, true) + lab(200, 168, 'vài giây sau mặt lại sẫm', 'surface darkens in seconds', HOT, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Khi còn nóng đỏ ngoài không khí, lớp sắt mới lộ ra lập tức phản ứng tiếp.', 'While red-hot in air, freshly exposed iron immediately reacts again.')
        },
        {
          id: 'g2-coolend',
          label: q('3. Đầu tay cầm không vảy', '3. Cool end stays clean'),
          prompt: q('Đoạn sắt phía tay cầm không nóng đỏ thì không có lớp vảy đen, dù vẫn ở ngay trong xưởng. Dấu này nói gì?', 'The cooler handle end of the same bar stays free of black scale even in the same shop air. What does this show?'),
          opts: [
            q('A. Không khí trong xưởng chỉ tập trung quanh phần đầu thanh sắt', 'A. Workshop air only gathers around the tip of the iron bar'),
            q('B. Thanh sắt phải đủ nóng thì phản ứng tạo vảy mới xảy ra nhanh', 'B. Iron must reach high heat before scale forms rapidly'),
            q('C. Đầu tay cầm được làm bằng nhựa chứ không phải làm bằng sắt', 'C. The handle end must be made of plastic instead of iron')
          ],
          answer: 1,
          before: function () { return card(rect(68, 66, 128, 24, '#94a3b8', LINE, 1.6, 3) + hotBar(196, 66, 136, 24, true) + lab(200, 168, 'đoạn nguội không có vảy', 'cool end has no scale', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Cùng thanh sắt và cùng không khí, nhưng chỉ chỗ nóng đỏ phản ứng mới chạy nhanh.', 'Same iron and air, yet only the red-hot section reacts rapidly.')
        },
        {
          id: 'g2-edge',
          label: q('4. Cạnh mỏng nhiều vảy', '4. Thin edge scales more'),
          prompt: q('Phần lưỡi dao mỏng có tỉ lệ hao thành vảy cao hơn hẳn phần sống dao dày. Dấu này nói gì?', 'The thin knife edge loses a higher share to scale than the thick spine. What does this show?'),
          opts: [
            q('A. Phần cạnh mỏng có nhiệt độ thấp hơn phần sống dày của con dao', 'A. The thin edge stays much cooler than the thick blade spine'),
            q('B. Cạnh mỏng có ít sắt hơn nên không thể xảy ra phản ứng hoá học', 'B. The thin edge has too little iron for any chemical reaction'),
            q('C. Cạnh mỏng có diện tích tiếp xúc lớn so với lượng sắt ở chỗ đó', 'C. The thin edge exposes more surface area per unit of iron')
          ],
          answer: 2,
          before: function () { return card(path('M112,56 H288 L288,88 L112,68 Z', SCALE, 3, HOT) + lab(200, 168, 'cạnh mỏng hao vảy nhiều hơn', 'thin edge loses higher share', HOT, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Chỗ mỏng có mặt tiếp xúc lớn so với khối lượng sắt nên tỉ lệ hao cao hơn.', 'Thin sections have more surface area relative to mass, so a larger share scales.')
        },
        {
          id: 'g2-sweep',
          label: q('5. Quét sạch mặt đe', '5. Sweeps anvil clean'),
          prompt: q('Thợ rèn thường quét sạch vụn vảy đen trên mặt đe trước mỗi lượt đập tiếp theo. Dấu này nói gì?', 'The smith sweeps black flakes off the anvil face before each new round of hammering. What does this show?'),
          opts: [
            q('A. Vảy đen mềm hơn sắt nóng nên sẽ tan chảy dính bết vào mặt đe', 'A. Black scale is softer than hot iron and melts onto the anvil'),
            q('B. Vảy đen nặng hơn chiếc đe nên để lâu sẽ làm nghiêng đe', 'B. Scale flakes outweigh the anvil and could tip it over'),
            q('C. Vảy đen cứng hơn sắt nóng nên đập đè lên sẽ hằn lỗ vào mặt dao', 'C. Hard scale pressed into soft hot iron leaves pits in the blade')
          ],
          answer: 2,
          before: function () { return card(anvil(200, 74) + flakes([[156, 68], [186, 66], [218, 68], [244, 66]]) + S.arrow(140, 50, 260, 50, BLUE, 2.8) + lab(200, 168, 'quét vảy khỏi mặt đe', 'sweeps scale off anvil', SLATE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Vảy oxide cứng sẽ bị búa ép lún vào lõi sắt nóng đang dẻo, làm rỗ bề mặt dao.', 'Hard oxide flakes pressed into soft hot iron pit and scar the blade surface.')
        },
        {
          id: 'g2-reheat',
          label: q('6. Nung lại thêm vảy', '6. Each reheat adds scale'),
          prompt: q('Mỗi lần đập rụng vảy cũ rồi đưa thanh sắt vào nung lại thì lại rơi thêm một lượt vảy mới. Dấu này nói gì?', 'Each time old scale falls off and the bar goes back into the forge, a fresh layer of flakes falls. What does this show?'),
          opts: [
            q('A. Mặt sắt mới lộ ra sau khi bong vảy lại tiếp tục phản ứng ở lượt nung sau', 'A. Fresh iron exposed after flaking reacts again on the next heat'),
            q('B. Lớp vảy cũ dưới đất tự bay ngược lên bám trở lại vào thanh sắt nóng', 'B. Old flakes from the floor jump back up onto the hot bar'),
            q('C. Thanh sắt chỉ có đúng một lớp vảy có sẵn từ lúc khai thác quặng', 'C. Iron bars come with only one built-in scale layer from mining')
          ],
          answer: 0,
          before: function () { return card(anvil(118, 80) + hotBar(86, 64, 64, 14) + flakes([[96, 124], [134, 126]]) + S.arrow(168, 72, 212, 72, HOT, 3) + forge(224, 42, 114, 78, true) + lab(200, 168, 'nung lại thì thêm vảy mới', 'reheating adds fresh scale', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Khi lớp vảy vỡ rụng, mặt sắt mới bên dưới lại lộ ra và tiếp tục tạo lớp vảy mới.', 'Once brittle scale falls away, fresh iron underneath reacts again on reheating.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['c8vx-t1', 'c8vx-t2'];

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
  KL.registerWidget('c8-forge-scale/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

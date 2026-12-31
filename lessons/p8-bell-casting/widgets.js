/* Widget for p8-bell-casting: two guess-first games on bronze bell casting and thermal contraction. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CORE = '#d6b48a', COPE = '#7c4a2d', MOLTEN = '#f97316', BRONZE = '#b45309',
    GOLD = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|%|độ|ngày|tuần|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|%|°C|days?|weeks?|cases?)(?![a-z²])/g, '$1\u00a0$2');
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
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }

  /* Cross-section of a bell mould in earth pit */
  function mouldSection(cx, cy, opts) {
    opts = opts || {};
    var metal = opts.molten ? MOLTEN : GOLD;
    var s = rect(cx - 72, cy - 36, 144, 92, COPE, LINE, 1.8, 6);
    /* Outer bell silhouette filled with metal */
    s += path(
      'M' + (cx - 48) + ',' + (cy + 50) +
      ' Q' + (cx - 38) + ',' + (cy + 10) + ' ' + (cx - 26) + ',' + (cy - 18) +
      ' Q' + cx + ',' + (cy - 30) + ' ' + (cx + 26) + ',' + (cy - 18) +
      ' Q' + (cx + 38) + ',' + (cy + 10) + ' ' + (cx + 48) + ',' + (cy + 50) + ' Z',
      LINE, 1.6, metal
    );
    /* Inner clay core */
    s += path(
      'M' + (cx - 36) + ',' + (cy + 50) +
      ' Q' + (cx - 28) + ',' + (cy + 14) + ' ' + (cx - 18) + ',' + (cy - 8) +
      ' Q' + cx + ',' + (cy - 18) + ' ' + (cx + 18) + ',' + (cy - 8) +
      ' Q' + (cx + 28) + ',' + (cy + 14) + ' ' + (cx + 36) + ',' + (cy + 50) + ' Z',
      LINE, 1.4, CORE
    );
    /* Pouring gate and vent */
    s += rect(cx - 8, cy - 48, 16, 22, metal, LINE, 1.4);
    if (opts.vent) {
      s += rect(cx + 24, cy - 48, 8, 26, '#e2e8f0', LINE, 1.2) +
        path('M' + (cx + 28) + ',' + (cy - 52) + ' Q' + (cx + 22) + ',' + (cy - 62) + ' ' + (cx + 32) + ',' + (cy - 68), SLATE, 2);
    }
    return s;
  }

  /* Finished bronze bell silhouette */
  function bellShape(cx, cy, scale) {
    var k = scale || 1;
    var dx1 = Math.round(44 * k), dx2 = Math.round(24 * k), dy1 = Math.round(42 * k), dy2 = Math.round(26 * k);
    return path(
      'M' + (cx - dx1) + ',' + (cy + dy1) +
      ' Q' + (cx - dx2 - 8) + ',' + (cy + 6) + ' ' + (cx - dx2) + ',' + (cy - dy2) +
      ' Q' + cx + ',' + (cy - dy2 - 14) + ' ' + (cx + dx2) + ',' + (cy - dy2) +
      ' Q' + (cx + dx2 + 8) + ',' + (cy + 6) + ' ' + (cx + dx1) + ',' + (cy + dy1) + ' Z',
      LINE, 1.8, GOLD
    ) + path('M' + (cx - 10) + ',' + (cy - dy2 - 8) + ' Q' + cx + ',' + (cy - dy2 - 22) + ' ' + (cx + 10) + ',' + (cy - dy2 - 8), BRONZE, 3.2);
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(354, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Lớn hơn', 'Larger'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhỏ hơn', 'Smaller')
  ];

  var GAMES = [
    {
      id: 'size',
      name: q('Chuông ra lớn hơn hay nhỏ hơn?', 'Does the bell come out larger or smaller?'),
      intro: q('So với chuông mẫu giả sử (lòng khuôn 500 mm, đồng thanh co 1,5%, không mài): đoán trước rồi xem.', 'Compared with the supposed baseline bell (500 mm mould, 1.5% shrinkage, unground): guess first.'),
      cases: [
        {
          id: 'g1-name',
          label: q('1. Khắc chữ nông', '1. Shallow text'),
          prompt: q('Giả sử thợ khắc thêm một dòng tên chùa rất nông vào khuôn. Bề rộng chuông nguội ra sao?', 'Suppose the founder carves one very shallow line of temple text into the mould. How does bell width change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(bellShape(200, 86, 1) + path('M178,84 L222,84', BRONZE, 2) + lab(200, 168, 'khắc dòng chữ rất nông', 'add one shallow line', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Nét chữ nông không đổi bề rộng lòng khuôn hay độ co của đồng nên cỡ chuông gần như không đổi.', 'Shallow lettering changes neither mould width nor alloy shrinkage, so bell width stays the same.')
        },
        {
          id: 'g1-wider',
          label: q('2. Khuôn rộng +3%', '2. Mould +3% wide'),
          prompt: q('Giả sử thợ làm lòng khuôn rộng thêm 3% so với mẫu cũ. Chuông nguội sẽ ra sao?', 'Suppose the founder makes the mould cavity 3% wider than the baseline. How does the cooled bell compare?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(mouldSection(200, 84, { molten: true }) + lab(200, 168, 'lòng khuôn rộng thêm 3%', 'mould cavity 3% wider', BLUE, 22), 256); },
          after: function () { return badge(0, 'lớn hơn', 'larger', BLUE); },
          why: q('Lòng khuôn lớn hơn sẵn 3% trong khi tỉ lệ co vẫn 1,5% nên chuông nguội rộng hơn mẫu.', 'Starting 3% wider with the same 1.5% shrinkage leaves the cooled bell larger.')
        },
        {
          id: 'g1-less',
          label: q('3. Hợp kim co 1%', '3. 1% shrink alloy'),
          prompt: q('Giả sử dùng một hợp kim chỉ co 1% thay vì 1,5% trong cùng khuôn. Chuông nguội ra sao?', 'Suppose an alloy shrinking only 1% instead of 1.5% is poured into the same mould. How does it compare?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(mouldSection(200, 84, { molten: false }) + lab(200, 168, 'hợp kim chỉ co 1%', 'alloy shrinks only 1%', GREEN, 22), 256); },
          after: function () { return badge(0, 'lớn hơn', 'larger', BLUE); },
          why: q('Cùng lòng khuôn nhưng co ít hơn (1% thay vì 1,5%) nên chuông nguội lớn hơn một chút.', 'Same mould but less contraction (1% vs 1.5%) leaves the cooled bell slightly larger.')
        },
        {
          id: 'g1-more',
          label: q('4. Hợp kim co 2,1%', '4. 2.1% shrink alloy'),
          prompt: q('Giả sử dùng loại đồng pha co tới 2,1% thay vì 1,5% trong cùng khuôn. Chuông nguội ra sao?', 'Suppose a bronze alloy shrinking 2.1% instead of 1.5% is poured into the same mould. How does it compare?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(mouldSection(200, 84, { molten: false }) + lab(200, 168, 'hợp kim co tới 2,1%', 'alloy shrinks 2.1%', RED, 22), 256); },
          after: function () { return badge(2, 'nhỏ hơn', 'smaller', RED); },
          why: q('Cùng lòng khuôn nhưng co nhiều hơn (2,1% so với 1,5%) nên quả chuông ra nhỏ hơn mẫu.', 'Same mould with greater contraction (2.1% vs 1.5%) makes the cooled bell smaller.')
        },
        {
          id: 'g1-grind',
          label: q('5. Mài lớp dày', '5. Grind thick layer'),
          prompt: q('Giả sử sau khi dỡ khuôn, thợ mài bớt mặt ngoài quả chuông đi một lớp dày. Chuông sẽ ra sao?', 'Suppose after demoulding, the founder grinds a thick layer off the outer surface. How does the bell compare?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(bellShape(200, 86, 1) + path('M146,112 L166,94 M254,112 L234,94', RED, 2.8) + lab(200, 168, 'mài mặt ngoài lớp dày', 'grind thick outer layer', RED, 22), 256); },
          after: function () { return badge(2, 'nhỏ hơn', 'smaller', RED); },
          why: q('Bớt đi một lớp kim loại bên ngoài sau khi nguội làm bề rộng quả chuông giảm thêm.', 'Removing an outer layer of metal after cooling reduces the bell’s width further.')
        },
        {
          id: 'g1-coal',
          label: q('6. Đốt than thay củi', '6. Coal instead wood'),
          prompt: q('Giả sử thợ đốt lò bằng than thay cho củi nhưng vẫn rót đồng ở đúng cùng nhiệt độ. Chuông ra sao?', 'Suppose the founder fires the furnace with coal instead of wood but pours at the exact same temperature. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(mouldSection(200, 84, { molten: true }) + lab(200, 168, 'đốt than, cùng độ nóng', 'coal, same pour heat', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Cùng hợp kim, cùng khuôn và cùng nhiệt độ rót thì nhiên liệu lò không đổi kích thước chuông.', 'With the same alloy, mould and pouring temperature, furnace fuel does not change bell size.')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở xưởng đúc chuông, đoán xem nó chứng tỏ điều gì.', 'Read one real foundry observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-flow',
          label: q('1. Đồng lấp hoa văn', '1. Fills fine relief'),
          prompt: q('Đồng nóng chảy rót vào khuôn chảy kín tới từng ngóc ngách nhỏ của hoa văn. Dấu này nói gì?', 'Molten bronze poured into the mould flows into every tiny groove of the pattern. What does this show?'),
          opts: [
            q('A. Chất lỏng không có hình riêng nên mang hình của lòng khuôn', 'A. A liquid has no fixed shape and takes the mould’s shape'),
            q('B. Đồng lỏng nhẹ hơn không khí nên tự bay lên lấp hoa văn', 'B. Molten bronze is lighter than air and floats into grooves'),
            q('C. Hoa văn tự nở to ra sau khi đồng đã đông cứng lại', 'C. The pattern expands itself after the bronze turns solid')
          ],
          answer: 0,
          before: function () { return card(mouldSection(200, 82, { molten: true }) + lab(200, 168, 'đồng chảy kín hoa văn', 'fills fine grooves', MOLTEN, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Khi nóng chảy thành chất lỏng, đồng dễ dàng chảy tràn và nhận đúng hình dạng lòng khuôn.', 'As a liquid, molten bronze flows freely to copy the exact shape of the cavity.')
        },
        {
          id: 'g2-vent',
          label: q('2. Lỗ trên phụt hơi', '2. Top vent puffs'),
          prompt: q('Lúc thợ rót đồng vào khuôn, các lỗ nhỏ phía trên vỏ khuôn phụt ra luồng hơi nóng. Dấu này nói gì?', 'While molten bronze is poured, small top vents puff out streams of hot gas. What does this show?'),
          opts: [
            q('A. Lỗ trên dùng để rót thêm nước lạnh vào giữa lòng khuôn', 'A. Top holes are meant for pouring cold water into the mould'),
            q('B. Khí nằm sẵn trong khe khuôn đang bị đồng lỏng đẩy thoát ra', 'B. Air inside the mould cavity is being pushed out by bronze'),
            q('C. Toàn bộ khối đồng trong lò vừa biến thành hơi bay hết ra ngoài', 'C. All bronze in the furnace turned into gas and escaped')
          ],
          answer: 1,
          before: function () { return card(mouldSection(200, 88, { molten: true, vent: true }) + lab(200, 168, 'lỗ trên phụt hơi lúc rót', 'top vent puffs while pouring', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Đồng lỏng chảy xuống chiếm chỗ nên đẩy không khí trong khe khuôn thoát ra qua các lỗ thoát.', 'Incoming bronze displaces air in the cavity, forcing it out through the top vents.')
        },
        {
          id: 'g2-sink',
          label: q('3. Miệng rót lõm xuống', '3. Gate sinks down'),
          prompt: q('Khi đồng trong ống rót nguội và đông lại, bề mặt trên cùng ở miệng rót lõm xuống một hố nhỏ. Dấu này nói gì?', 'As bronze in the pouring gate cools and solidifies, its top surface dips into a hollow. What does this show?'),
          opts: [
            q('A. Phần đồng ở miệng rót chiếm thể tích lớn hơn khi nóng chảy', 'A. Solid bronze at the gate takes up more space than liquid'),
            q('B. Phần đồng ấy khi đông và nguội đã chiếm chỗ ít hơn trước', 'B. That bronze takes up less space once it solidifies and cools'),
            q('C. Có ai đó múc bớt đồng ra khỏi ống rót sau khi đồng cứng', 'C. Someone scooped bronze out of the gate after it hardened')
          ],
          answer: 1,
          before: function () { return card(rect(164, 42, 72, 92, COPE, LINE, 1.8, 4) + path('M180,58 Q200,76 220,58 L220,130 L180,130 Z', LINE, 1.6, GOLD) + lab(200, 168, 'miệng rót lõm khi đông', 'top gate dips on cool', BRONZE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Mặt trên lõm xuống cho thấy thể tích khối đồng giảm đi khi chuyển từ nóng lỏng sang nguội rắn.', 'The sunken surface shows the bronze volume decreased as it solidified and cooled.')
        },
        {
          id: 'g2-warm',
          label: q('4. Hôm sau đất vẫn ấm', '4. Pit still warm'),
          prompt: q('Sáng hôm sau rót đồng, đặt tay lên lớp đất đắp quanh hố khuôn vẫn thấy còn ấm. Dấu này nói gì?', 'The next morning after pouring, soil around the mould pit still feels warm. What does this show?'),
          opts: [
            q('A. Lớp đất trong hố tự sinh ra lửa suốt cả đêm không tắt', 'A. Soil in the pit generates its own fire all night long'),
            q('B. Quả chuông bên trong đã nguội lạnh hoàn toàn ngay từ tối qua', 'B. The bell inside already cooled completely the night before'),
            q('C. Lớp đất giữ nhiệt nên năng lượng nhiệt truyền ra ngoài chậm', 'C. The soil holds heat so thermal energy escapes slowly')
          ],
          answer: 2,
          before: function () { return card(rect(84, 52, 232, 84, '#d6b48a', LINE, 1.8, 6) + mouldSection(200, 80, { molten: false }) + lab(200, 168, 'hôm sau đất hố vẫn ấm', 'pit earth still warm', MOLTEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Đất dẫn nhiệt kém nên hố đất giữ nhiệt tốt, giúp quả chuông nguội đi từ từ.', 'Soil conducts heat poorly, keeping the pit warm so the bell cools slowly.')
        },
        {
          id: 'g2-invert',
          label: q('5. Nét chìm thành nổi', '5. Sunk turns raised'),
          prompt: q('Hoa văn nổi sắc nét trên thân chuông đồng vốn được thợ khắc chìm vào mặt trong vỏ khuôn. Dấu này nói gì?', 'Raised patterns on the bronze bell were originally carved recessed inside the outer mould. What does this show?'),
          opts: [
            q('A. Hoa văn tự mọc thêm trên mặt đồng sau khi dỡ khuôn', 'A. Relief patterns grow by themselves after demoulding'),
            q('B. Thợ chỉ khắc hoa văn sau khi quả chuông đã nguội hẳn', 'B. Founders only carve relief after the bell cools completely'),
            q('C. Hình dạng mặt trong khuôn và mặt ngoài chuông ngược nhau', 'C. Inner mould surface and outer bell surface are opposites')
          ],
          answer: 2,
          before: function () { return card(rect(112, 46, 56, 86, COPE, LINE, 1.6, 4) + rect(232, 46, 56, 86, GOLD, LINE, 1.6, 4) + path('M168,78 L156,88 L168,98', LINE, 2) + path('M232,78 L220,88 L232,98', LINE, 2) + lab(200, 168, 'chìm khuôn -> nổi chuông', 'sunk mould -> raised bell', BRONZE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Đồng chảy lấp chỗ lõm của khuôn nên nét khắc chìm trên vỏ khuôn trở thành nét nổi trên chuông.', 'Bronze fills recessed grooves so carved-in lines become raised relief on the bell.')
        },
        {
          id: 'g2-repeat',
          label: q('6. Hai chuông đều cỡ', '6. Two bells match'),
          prompt: q('Hai quả chuông đúc từ cùng cỡ khuôn mẫu và cùng loại đồng thanh khi nguội rộng gần bằng nhau. Dấu này nói gì?', 'Two bells cast from the same mould size and bronze alloy finish at nearly the same width. What does this show?'),
          opts: [
            q('A. Mức co của hợp kim gần như ổn định nên thợ tính trước được', 'A. Alloy shrinkage is consistent so founders can plan ahead'),
            q('B. Quả chuông thứ hai không hề co lại chút nào khi nguội đi', 'B. The second bell did not shrink at all when cooling down'),
            q('C. Kích thước chuông nguội hoàn toàn ngẫu nhiên, không đoán được', 'C. Cooled bell size is completely random and unpredictable')
          ],
          answer: 0,
          before: function () { return card(bellShape(136, 86, 0.85) + bellShape(264, 86, 0.85) + lab(200, 168, 'hai chuông rộng như nhau', 'two bells match width', GOLD, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Vì cùng hợp kim co theo tỉ lệ khá đều, thợ đúc có thể làm mẫu khuôn lớn hơn để trừ hao.', 'Consistent shrinkage lets founders size the pattern slightly larger in advance.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['p8dc-t1', 'p8dc-t2'];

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
  KL.registerWidget('p8-bell-casting/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

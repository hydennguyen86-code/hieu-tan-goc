/* Widget for c8-egg-ring: two guess-first games on boiled-egg green ring chemistry. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', YOLK = '#facc15', RING = '#4d7c0f', BROWN = '#92400e', GAS = '#86efac';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|tuần|mg|%|quả|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mins?|minutes?|hours?|weeks?|mg|%|eggs?|cases?)(?![a-z²])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }

  /* Longitudinal half of a boiled egg: oval white, round yellow yolk, optional thin green-grey ring at boundary */
  function eggHalf(cx, cy, opts) {
    opts = opts || {};
    var shell = opts.brown ? '#b45309' : LINE;
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="42" ry="56" fill="#ffffff" stroke="' + shell + '" stroke-width="2.4"/>';
    if (!opts.whiteOnly) {
      var ringCol = opts.ring === 'dark' ? '#365314' : (opts.ring === 'light' ? '#84cc16' : (opts.ring ? RING : null));
      if (ringCol) {
        s += dot(cx, cy + 8, 25, ringCol);
      }
      s += dot(cx, cy + 8, 21, YOLK, '#ca8a04', 1.2);
      if (opts.iron) {
        s += dot(cx - 7, cy + 4, 2.5, BROWN) + dot(cx + 8, cy + 12, 2.5, BROWN) + dot(cx, cy + 16, 2.5, BROWN);
      }
    }
    if (opts.gas) {
      s += dot(cx - 28, cy - 18, 3, GAS) + dot(cx + 28, cy - 14, 3, GAS) + dot(cx, cy - 34, 3, GAS);
    }
    return s;
  }

  function pot(cx, cy, steam) {
    var s = rect(cx - 56, cy - 18, 112, 62, '#e2e8f0', LINE, 2, 6) +
      rect(cx - 52, cy - 4, 104, 44, '#bae6fd', null);
    if (steam) {
      s += path('M' + (cx - 24) + ',' + (cy - 24) + ' Q' + (cx - 30) + ',' + (cy - 38) + ' ' + (cx - 22) + ',' + (cy - 48), SLATE, 2);
      s += path('M' + cx + ',' + (cy - 24) + ' Q' + (cx - 6) + ',' + (cy - 38) + ' ' + (cx + 2) + ',' + (cy - 48), SLATE, 2);
      s += path('M' + (cx + 24) + ',' + (cy - 24) + ' Q' + (cx + 18) + ',' + (cy - 38) + ' ' + (cx + 26) + ',' + (cy - 48), SLATE, 2);
    }
    return s;
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(354, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Đậm hơn', 'Darker'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhạt hơn', 'Paler')
  ];

  var GAMES = [
    {
      id: 'ring',
      name: q('Viền đậm hơn hay nhạt hơn?', 'Is the ring darker or paler?'),
      intro: q('So với trứng mẫu giả sử (mua một tuần, luộc 15 phút, nguội dần trên đĩa): đoán trước rồi xem kết quả.', 'Compared with the supposed baseline egg (one week old, boiled 15 min, air-cooled): guess first.'),
      cases: [
        {
          id: 'g1-30m',
          label: q('1. Luộc 30 phút', '1. Boil 30 min'),
          prompt: q('Luộc quả trứng tới 30 phút thay vì 15 phút. Viền xanh quanh lòng đỏ sẽ ra sao?', 'Boil the egg for 30 minutes instead of 15 minutes. How does the ring change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(pot(200, 86, true) + eggHalf(200, 96, {}) + lab(200, 168, 'luộc 30 phút (lâu gấp đôi)', 'boiled 30 min (twice as long)', RED, 22), 256); },
          after: function () { return badge(0, 'viền đậm hơn hẳn', 'much darker ring', RED); },
          why: q('Đun lâu hơn giúp lòng trắng nhả nhiều khí chứa lưu huỳnh hơn và phản ứng tạo thêm chất mới màu sẫm.', 'Longer heating releases more sulfur gas from the white and forms more dark iron sulfide.')
        },
        {
          id: 'g1-basket',
          label: q('2. Đổi màu rổ', '2. Swap basket'),
          prompt: q('Đổi rổ đựng trứng trước khi luộc từ rổ đỏ sang rổ xanh. Viền xanh sẽ ra sao?', 'Swap the egg basket before boiling from red to blue. How does the ring change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(rect(128, 72, 144, 56, '#93c5fd', BLUE, 2, 10) + eggHalf(200, 74, {}) + lab(200, 168, 'đổi rổ đựng sang màu khác', 'swap to another basket', BLUE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu chiếc rổ đựng trứng không đổi thành phần trong trứng hay nhiệt độ và thời gian luộc.', 'Basket colour changes neither the egg contents nor the cooking temperature and time.')
        },
        {
          id: 'g1-shell',
          label: q('3. Vỏ nâu/trắng', '3. Brown shell'),
          prompt: q('Dùng quả trứng vỏ nâu thay cho vỏ trắng, cùng tuổi và cùng cỡ. Viền xanh sẽ ra sao?', 'Use a brown-shelled egg instead of a white-shelled one of the same age and size. What happens?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(eggHalf(130, 82, {}) + eggHalf(270, 82, { brown: true }) + lab(200, 168, 'vỏ nâu cùng tuổi, cùng cỡ', 'brown shell, same age & size', BROWN, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu vỏ chỉ nằm ở lớp vỏ ngoài; bên trong lòng trắng vẫn có lưu huỳnh và lòng đỏ vẫn có sắt như nhau.', 'Shell colour is only on the outer shell; both eggs still have sulfur in the white and iron in the yolk.')
        },
        {
          id: 'g1-9m',
          label: q('4. Luộc 9 phút', '4. Boil 9 min'),
          prompt: q('Giảm thời gian luộc xuống 9 phút vừa chín tới. Viền xanh sẽ ra sao?', 'Shorten boiling time to 9 minutes so it is just cooked through. How does the ring change?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(pot(200, 86, true) + eggHalf(200, 96, {}) + lab(200, 168, 'rút ngắn còn 9 phút', 'shortened to 9 min', GREEN, 22), 256); },
          after: function () { return badge(2, 'nhạt hơn rõ rệt', 'clearly paler', GREEN); },
          why: q('Thời gian nóng ngắn hơn nên lòng trắng nhả ít khí hơn, lượng chất màu xanh xám tạo thành ít hẳn.', 'Shorter heating releases less gas from the egg white, forming far less dark ring compound.')
        },
        {
          id: 'g1-gentle',
          label: q('5. Nước nóng nhẹ', '5. Gentle heat'),
          prompt: q('Giữ nước nóng nhẹ, thấp hơn sôi hẳn, trong cùng 15 phút. Viền xanh sẽ ra sao?', 'Keep the water gently simmering below a rolling boil for the same 15 minutes. What happens?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(pot(200, 86, false) + eggHalf(200, 96, {}) + lab(200, 168, 'nước nóng nhẹ, cùng 15 phút', 'gentle heat, same 15 min', BLUE, 22), 256); },
          after: function () { return badge(2, 'nhạt hơn', 'paler', GREEN); },
          why: q('Nhiệt độ thấp hơn làm tốc độ phản ứng nhả khí và tạo chất mới chậm lại nên viền nhạt hơn.', 'Lower temperature slows gas release and ring formation, leaving a paler boundary.')
        },
        {
          id: 'g1-steep',
          label: q('6. Ủ nước nóng', '6. Steep hot'),
          prompt: q('Luộc 15 phút rồi ủ thêm nửa giờ trong nồi nước nóng già. Viền xanh sẽ ra sao?', 'Boil 15 minutes, then leave steeping half an hour in hot water. How does the ring change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(pot(200, 86, true) + eggHalf(200, 96, {}) + lab(200, 168, 'ủ thêm nửa giờ nước nóng', 'steep 30 min in hot water', RED, 22), 256); },
          after: function () { return badge(0, 'viền đậm hơn', 'darker ring', RED); },
          why: q('Trứng nằm nóng lâu thêm nửa giờ nên khí từ lòng trắng tiếp tục thấm tới lòng đỏ tạo thêm viền.', 'Staying hot for another half hour lets sulfur gas keep reacting with yolk iron.')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu đo hay quan sát thật, đoán xem nó chứng tỏ điều gì.', 'Read one real observation or test and guess what it shows.'),
      cases: [
        {
          id: 'g2-border',
          label: q('1. Đúng ranh giới', '1. At boundary'),
          prompt: q('Màu xanh xám chỉ hiện ở mặt ngoài lòng đỏ, giữa lòng đỏ vẫn vàng ươm. Dấu này nói gì?', 'The green-grey colour appears only at the yolk surface while the centre stays bright yellow. Why?'),
          opts: [
            q('A. Màu xanh tự thấm từ vỏ nồi đi xuyên vào giữa trứng', 'A. Green dye soaked from the pot straight into the egg'),
            q('B. Hai chất từ lòng trắng và lòng đỏ chỉ gặp nhau ở ranh giới', 'B. Substances from white and yolk meet right at the boundary'),
            q('C. Giữa lòng đỏ không hề nóng lên dù luộc rất lâu', 'C. The yolk centre never warmed up even after long boiling')
          ],
          answer: 1,
          before: function () { return card(eggHalf(200, 78, { ring: 'dark' }) + lab(200, 168, 'chỉ xanh ở viền ngoài', 'green only at boundary', RING, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Khí chứa lưu huỳnh từ lòng trắng đi vào, gặp sắt ở mặt ngoài lòng đỏ nên phản ứng xảy ra ngay tại ranh giới.', 'Sulfur gas from the white meets iron at the yolk edge, so the reaction happens right at the boundary.')
        },
        {
          id: 'g2-smell',
          label: q('2. Mùi hăng nhẹ', '2. Faint smell'),
          prompt: q('Bóc quả trứng mới luộc kĩ thấy thoảng mùi hăng đặc trưng của trứng. Dấu này nói gì?', 'Peeling a well-boiled egg releases a faint characteristic eggy smell. What does this show?'),
          opts: [
            q('A. Lòng trắng bị nóng lâu đã nhả ra khí có lưu huỳnh', 'A. Heated egg white released a sulfur-containing gas'),
            q('B. Sắt trong lòng đỏ vừa bay hơi biến thành khí mùi hăng', 'B. Iron in the yolk evaporated into a sharp-smelling gas'),
            q('C. Nước máy trong nồi tự đổi thành khí có mùi trứng', 'C. Tap water in the pot turned itself into egg-smelling gas')
          ],
          answer: 0,
          before: function () { return card(eggHalf(200, 78, { gas: true }) + lab(200, 168, 'thoảng mùi hăng đặc trưng', 'faint eggy smell', GREEN, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Khi bị đun nóng lâu, chất chứa lưu huỳnh trong lòng trắng tạo ra một ít khí hydrogen sulfide có mùi hăng.', 'Prolonged heating makes sulfur compounds in egg white release small amounts of hydrogen sulfide gas.')
        },
        {
          id: 'g2-white',
          label: q('3. Luộc lòng trắng', '3. White alone'),
          prompt: q('Tách riêng lòng trắng ra đun trong nước sôi rất lâu mà gần như không có màu xanh. Dấu này nói gì?', 'Boiling egg white alone for a long time produces almost no green colour. What does this show?'),
          opts: [
            q('A. Lòng trắng có lưu huỳnh nhưng gần như thiếu sắt để tạo màu xanh', 'A. Egg white has sulfur yet lacks enough iron to form the green colour'),
            q('B. Lòng trắng không hề chứa chút lưu huỳnh nào khi đun sôi', 'B. Egg white contains zero sulfur when heated in boiling water'),
            q('C. Lòng trắng chỉ đổi màu khi được đun bằng nồi thật cũ', 'C. Egg white only changes colour when cooked in an old pot')
          ],
          answer: 0,
          before: function () { return card(eggHalf(200, 78, { whiteOnly: true, gas: true }) + lab(200, 168, 'lòng trắng riêng: không xanh', 'white boiled alone: no green', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Lòng trắng gần như không có sắt; chỉ riêng lưu huỳnh trong lòng trắng không đủ tạo lớp chất màu xanh đen.', 'Egg white contains almost no iron; sulfur from the white alone cannot form the dark green compound.')
        },
        {
          id: 'g2-iron',
          label: q('4. Thử lớp xanh', '4. Test green bit'),
          prompt: q('Cạo một chút lớp xanh xám ở vành lòng đỏ đem thử hoá học thấy có sắt. Dấu này nói gì?', 'Scraping a bit of the green-grey layer and testing it reveals iron. What does this show?'),
          opts: [
            q('A. Lớp xanh chỉ là phẩm màu hữu cơ từ thức ăn của gà', 'A. The green layer is just plant dye from chicken feed'),
            q('B. Sắt trong lòng đỏ không tham gia tạo ra lớp màu xanh', 'B. Iron in the yolk takes no part in forming the green layer'),
            q('C. Chất mới màu xanh xám được tạo nên có chứa sắt', 'C. The newly formed green-grey substance contains iron')
          ],
          answer: 2,
          before: function () { return card(eggHalf(200, 78, { ring: 'dark', iron: true }) + lab(200, 168, 'thử lớp xanh thấy có sắt', 'green layer tests for iron', BROWN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Kết quả thử cho thấy sắt từ lòng đỏ đã kết hợp với lưu huỳnh để tạo thành chất sản phẩm mới là iron sulfide.', 'The test confirms yolk iron combined with sulfur to form the new product iron sulfide.')
        },
        {
          id: 'g2-raw',
          label: q('5. Trứng còn sống', '5. Raw egg'),
          prompt: q('Đập quả trứng sống cùng rổ ra bát thấy lòng đỏ vàng trơn, không có vành xanh nào. Dấu này nói gì?', 'Cracking a raw egg from the same basket shows a plain yellow yolk with no green ring. Why?'),
          opts: [
            q('A. Quả trứng sống này chắc chắn đến từ đàn gà khác', 'A. This raw egg must have come from a different flock'),
            q('B. Vành xanh có sẵn nhưng chỉ hiện ra khi tiếp xúc không khí', 'B. The ring was already there and only showed up in air'),
            q('C. Chất màu xanh chỉ sinh ra khi đun nóng làm xảy ra phản ứng', 'C. The green substance forms only when heating drives the reaction')
          ],
          answer: 2,
          before: function () { return card(eggHalf(200, 78, {}) + lab(200, 168, 'trứng sống: không có viền', 'raw egg: no ring at all', BROWN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Lúc còn sống chưa có phản ứng tạo iron sulfide; chính nhiệt độ khi luộc lâu mới làm sinh ra chất mới này.', 'No iron sulfide exists in a raw egg; heating during boiling drives the reaction that creates it.')
        },
        {
          id: 'g2-thin',
          label: q('6. Lớp rất mỏng', '6. Very thin ring'),
          prompt: q('Dù luộc lâu, lớp màu xanh xám quanh lòng đỏ vẫn chỉ là một vành cực mỏng. Dấu này nói gì?', 'Even after long boiling, the green-grey band remains paper-thin. What does this show?'),
          opts: [
            q('A. Toàn bộ lòng đỏ đã biến hết thành kim loại sắt', 'A. The entire yolk turned completely into solid iron metal'),
            q('B. Lượng chất phản ứng tạo màu ở vùng ranh giới rất ít', 'B. Only a tiny amount of reactant forms colour at the border'),
            q('C. Phản ứng hoá học không hề xảy ra trong quả trứng', 'C. No chemical reaction happened inside the egg at all')
          ],
          answer: 1,
          before: function () { return card(eggHalf(200, 78, { ring: 'light' }) + lab(200, 168, 'vành xanh chỉ là lớp mỏng', 'ring is only a thin film', RING, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Lượng sắt ở bề mặt lòng đỏ và khí lưu huỳnh gặp nhau rất nhỏ nên chất sản phẩm tạo ra chỉ là lớp mỏng.', 'Very little yolk iron and sulfur gas meet at the boundary, so only a thin film of product forms.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['c8gt-t1', 'c8gt-t2'];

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
  KL.registerWidget('c8-egg-ring/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

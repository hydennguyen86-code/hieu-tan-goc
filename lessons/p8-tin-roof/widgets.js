/* Widget for p8-tin-roof: two guess-first games on tin roof vs leaf roof heat transfer. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', AMBER = '#f59e0b', TIN = '#94a3b8', LEAF = '#a16207', BROWN = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|độ C|m²|J|%|năm|giờ|phút|lớp|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m²|J|%|years?|hours?|mins?|layers?|cases?)(?![a-z²])/g, '$1\u00a0$2');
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

  /* Simple cross-section house with thin wavy tin roof or thick layered leaf roof */
  function house(x, y, opts) {
    opts = opts || {};
    var s = rect(x + 14, y + 48, 120, 74, '#f8fafc', LINE, 1.8, 2);
    /* simple sitting silhouette (no face) */
    s += dot(x + 74, y + 92, 7, SLATE) + rect(x + 66, y + 100, 16, 20, SLATE, null, 0, 4);
    if (opts.leaf) {
      /* thick multi-layer leaf roof with small air pockets */
      s += '<polygon points="' + (x - 2) + ',' + (y + 52) + ' ' + (x + 74) + ',' + (y + 10) + ' ' + (x + 150) + ',' + (y + 52) + ' ' + (x + 142) + ',' + (y + 62) + ' ' + (x + 74) + ',' + (y + 26) + ' ' + (x + 6) + ',' + (y + 62) + '" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.8"/>';
      s += path('M' + (x + 26) + ',' + (y + 44) + ' L' + (x + 74) + ',' + (y + 18) + ' L' + (x + 122) + ',' + (y + 44), '#fef3c7', 1.4);
    } else {
      var roofColor = opts.black ? '#1e293b' : TIN;
      s += path('M' + (x + 2) + ',' + (y + 50) + ' L' + (x + 74) + ',' + (y + 18) + ' L' + (x + 146) + ',' + (y + 50), roofColor, 4.5);
      if (opts.leafOnTop) {
        s += '<polygon points="' + (x - 2) + ',' + (y + 46) + ' ' + (x + 74) + ',' + (y + 8) + ' ' + (x + 150) + ',' + (y + 46) + ' ' + (x + 142) + ',' + (y + 52) + ' ' + (x + 74) + ',' + (y + 20) + ' ' + (x + 6) + ',' + (y + 52) + '" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.6"/>';
      }
    }
    if (opts.sun) {
      s += dot(x + 132, y + 12, 10, AMBER);
      s += path('M' + (x + 118) + ',' + (y + 18) + ' L' + (x + 96) + ',' + (y + 28), AMBER, 2.2);
      if (opts.strongSun) {
        s += path('M' + (x + 124) + ',' + (y + 26) + ' L' + (x + 106) + ',' + (y + 38), AMBER, 2.2);
      }
    }
    if (opts.tree) {
      s += rect(x + 156, y + 66, 12, 56, BROWN, null);
      s += '<ellipse cx="' + (x + 126) + '" cy="' + (y + 26) + '" rx="48" ry="24" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.6"/>';
    }
    if (opts.gate) {
      s += rect(x + 156, y + 84, 34, 38, '#93c5fd', BLUE, 1.8, 2);
    }
    if (opts.table) {
      s += rect(x + 94, y + 100, 30, 6, '#d97706', BROWN, 1.2) + path('M' + (x + 98) + ',' + (y + 106) + ' V' + (y + 122) + ' M' + (x + 120) + ',' + (y + 106) + ' V' + (y + 122), BROWN, 1.8);
    }
    if (opts.rays) {
      s += path('M' + (x + 58) + ',' + (y + 52) + ' Q' + (x + 52) + ',' + (y + 62) + ' ' + (x + 58) + ',' + (y + 72), RED, 2.2);
      s += path('M' + (x + 90) + ',' + (y + 52) + ' Q' + (x + 84) + ',' + (y + 62) + ' ' + (x + 90) + ',' + (y + 72), RED, 2.2);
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
    q('Nóng hơn', 'Hotter'),
    q('Gần như vẫn thế', 'About the same'),
    q('Mát hơn', 'Cooler')
  ];

  var GAMES = [
    {
      id: 'hotter',
      name: q('Mặt dưới mái nóng hơn hay mát hơn?', 'Is the roof underside hotter or cooler?'),
      intro: q('So với mái tôn xám một lớp lúc trưa nắng (giả sử): đoán trước rồi xem kết quả.', 'Compared with a grey single-layer tin roof at sunny noon (supposed): guess first.'),
      cases: [
        {
          id: 'g1-leaf',
          label: q('1. Phủ lá khô', '1. Add dry leaves'),
          prompt: q('Phủ thêm một lớp lá khô dày lên trên mái tôn. Mặt dưới mái sẽ ra sao?', 'Add a thick layer of dry leaves on top of the tin roof. What happens underneath?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(house(126, 22, { leafOnTop: true, sun: true }) + lab(200, 168, 'phủ lớp lá dày lên tôn', 'thick leaves on tin', BROWN, 22), 256); },
          after: function () { return badge(2, 'mát hơn nhiều', 'much cooler', GREEN); },
          why: q('Lớp lá dày và khe không khí dẫn nhiệt kém, nên nhiệt từ nắng đi xuống tấm tôn ít và chậm hơn.', 'Thick leaves and trapped air conduct heat poorly, so far less heat reaches the tin below.')
        },
        {
          id: 'g1-sun',
          label: q('2. Mây tan', '2. Clouds clear'),
          prompt: q('Mây tan hẳn, trời nắng gắt hơn. Mặt dưới mái tôn sẽ ra sao?', 'Clouds clear and sunlight grows stronger. What happens to the tin underside?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(house(126, 22, { sun: true, strongSun: true }) + lab(200, 168, 'mây tan, nắng gắt hơn', 'stronger direct sun', AMBER, 22), 256); },
          after: function () { return badge(0, 'nóng hơn', 'hotter', RED); },
          why: q('Nắng gắt mang thêm năng lượng bức xạ nhiệt tới mái, làm tôn nóng lên thêm rồi truyền xuống mặt dưới.', 'Stronger sunlight delivers more radiant energy to the roof, heating both sides of the tin further.')
        },
        {
          id: 'g1-black',
          label: q('3. Sơn đen mái', '3. Paint roof black'),
          prompt: q('Sơn mặt trên mái tôn sang màu đen. Mặt dưới mái sẽ ra sao?', 'Paint the top of the tin roof black. What happens to the underside?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(house(126, 22, { black: true, sun: true }) + lab(200, 168, 'sơn mặt trên màu đen', 'top painted black', INK, 22), 256); },
          after: function () { return badge(0, 'nóng hơn (giả sử +5 °C)', 'hotter (suppose +5 °C)', RED); },
          why: q('Trong ca giả sử này, số đo mặt dưới mái tôn tăng thêm vài độ C so với mái tôn xám ban đầu.', 'In this supposed case, the underside temperature rises by several °C compared with bare grey tin.')
        },
        {
          id: 'g1-gate',
          label: q('4. Sơn cổng sân', '4. Paint yard gate'),
          prompt: q('Sơn lại cánh cổng ngoài sân sang màu khác. Mặt dưới mái tôn sẽ ra sao?', 'Repaint the yard gate outside in a new colour. What happens to the roof underside?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(house(96, 22, { sun: true, gate: true }) + lab(200, 168, 'sơn lại cánh cổng sân', 'repaint yard gate', BLUE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Cánh cổng ở ngoài sân không che nắng cho mái và không đổi lớp vật liệu của mái.', 'The yard gate neither shades the roof nor changes the roof material.')
        },
        {
          id: 'g1-table',
          label: q('5. Đổi bàn tre', '5. Swap to bamboo table'),
          prompt: q('Đổi cái bàn gỗ trong nhà sang bàn tre. Mặt dưới mái tôn sẽ ra sao?', 'Swap the wooden table inside for a bamboo table. What happens to the roof underside?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(house(126, 22, { sun: true, table: true }) + lab(200, 168, 'đổi bàn gỗ sang bàn tre', 'swap wood to bamboo', BROWN, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Đổi đồ đạc dưới sàn không làm giảm lượng nắng chiếu vào mái hay độ dẫn nhiệt của tấm tôn.', 'Changing furniture on the floor does not reduce sunlight on the roof or tin conduction.')
        },
        {
          id: 'g1-tree',
          label: q('6. Cây to che mái', '6. Tree shades roof'),
          prompt: q('Cây lớn cạnh nhà toả bóng che kín cả mái tôn. Mặt dưới mái sẽ ra sao?', 'A large tree next to the house shades the whole tin roof. What happens underneath?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(house(106, 22, { tree: true }) + lab(200, 168, 'tán cây che kín mái', 'tree shades whole roof', GREEN, 22), 256); },
          after: function () { return badge(2, 'mát hơn nhiều', 'much cooler', GREEN); },
          why: q('Tán cây chặn bớt bức xạ nhiệt từ mặt trời trước khi chạm mái tôn nên mái ít nóng lên hẳn.', 'The canopy blocks solar radiation before it hits the tin, keeping the roof much cooler.')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu đo hay thấy thật, đoán xem nó chứng tỏ điều gì.', 'Read one observation or measurement and guess what it shows.'),
      cases: [
        {
          id: 'g2-tin',
          label: q('1. Hai mặt tôn', '1. Both tin sides'),
          prompt: q('Đo mặt trên và mặt dưới tấm tôn giữa trưa thấy nhiệt độ gần bằng nhau. Dấu này nói gì?', 'Top and underside of a tin sheet measure nearly the same at noon. What does this show?'),
          opts: [
            q('A. Nắng không hề chạm tới mặt trên tấm tôn', 'A. Sunlight never touched the top of the tin'),
            q('B. Tôn mỏng và dẫn nhiệt tốt nên hai mặt nóng gần như nhau', 'B. Tin is thin and conducts heat well so both sides heat alike'),
            q('C. Không khí trong phòng tự làm nóng tấm tôn từ dưới lên', 'C. Room air heated the tin sheet from underneath')
          ],
          answer: 1,
          before: function () { return card(house(126, 22, { sun: true }) + lab(200, 168, 'mặt trên ≈ mặt dưới tôn', 'tin top ≈ underside', RED, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Tấm tôn kim loại mỏng và dẫn nhiệt tốt, nên mặt trên nóng bao nhiêu thì mặt dưới nhanh chóng nóng gần bấy nhiêu.', 'Thin metal tin conducts heat rapidly, so the underside quickly approaches the top temperature.')
        },
        {
          id: 'g2-leaf',
          label: q('2. Hai mặt mái lá', '2. Both leaf sides'),
          prompt: q('Đo mặt trên và mặt dưới mái lá thấy chênh nhau rất nhiều độ C. Dấu này nói gì?', 'Top and underside of a leaf roof differ by many °C. What does this show?'),
          opts: [
            q('A. Mái lá không hề nhận ánh nắng mặt trời lúc trưa', 'A. The leaf roof received zero sunlight at noon'),
            q('B. Lá khô là chất dẫn nhiệt tốt hơn cả kim loại', 'B. Dry leaves conduct heat better than metal'),
            q('C. Lớp lá dày dẫn nhiệt kém nên ít nhiệt xuống mặt dưới', 'C. The thick leaf layer conducts poorly so little heat reaches below')
          ],
          answer: 2,
          before: function () { return card(house(126, 22, { leaf: true, sun: true }) + lab(200, 168, 'trên nóng, dưới dịu hẳn', 'hot top, cool underside', GREEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Lớp lá dày nhiều tầng dẫn nhiệt kém, giữ phần lớn nhiệt ở mặt ngoài nên mặt dưới nóng lên rất ít.', 'A thick layered leaf roof conducts heat poorly, keeping most heat outside while the underside stays cool.')
        },
        {
          id: 'g2-air',
          label: q('3. Hai nhiệt kế', '3. Two thermometers'),
          prompt: q('Treo hai nhiệt kế trong phòng: cái sát mái luôn chỉ cao hơn cái sát sàn. Dấu này nói gì?', 'Two room thermometers: the one near the roof always reads higher than near the floor. Why?'),
          opts: [
            q('A. Sàn nhà tự hút hết nhiệt của nhiệt kế đặt thấp', 'A. The floor absorbs all heat from the lower thermometer'),
            q('B. Nhiệt kế treo cao bị hỏng do ở gần mái nhà hơn', 'B. The upper thermometer is broken from hanging high'),
            q('C. Không khí nóng nhẹ hơn nên tụ lại phía trên sát mái', 'C. Hot air is lighter so it stays collected up near the roof')
          ],
          answer: 2,
          before: function () { return card(house(126, 22, { sun: true }) + rect(154, 72, 8, 22, RED, INK, 1) + rect(154, 118, 8, 22, BLUE, INK, 1) + lab(200, 168, 'sát mái cao hơn sát sàn', 'higher near roof than floor', RED, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Không khí sát mái nhận nhiệt rồi nở ra, nhẹ hơn nên nổi ở phía trên chứ không tự chìm xuống sàn.', 'Air near the hot roof expands and becomes lighter, staying trapped up high instead of sinking.')
        },
        {
          id: 'g2-book',
          label: q('4. Che quyển vở', '4. Hold a notebook'),
          prompt: q('Ngồi dưới mái tôn, giơ quyển vở lên che phía trên đầu thấy đỡ rát ngay. Dấu này nói gì?', 'Sitting under tin, holding a notebook over your head brings instant relief. What does this show?'),
          opts: [
            q('A. Tia nhiệt đi thẳng từ mái xuống đầu đã bị quyển vở chặn lại', 'A. Heat rays travelling straight down from the roof were blocked'),
            q('B. Quyển vở tự toả ra luồng gió lạnh làm mát không khí', 'B. The notebook produces a cold breeze that chills the air'),
            q('C. Không khí cả căn phòng vừa hạ nhiệt độ xuống ngay lập tức', 'C. All room air suddenly dropped in temperature at once')
          ],
          answer: 0,
          before: function () { return card(house(126, 22, { sun: true, rays: true }) + rect(182, 100, 36, 6, BLUE, INK, 1.2) + lab(200, 168, 'giơ vở che đầu: đỡ rát', 'notebook over head: relief', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Tia bức xạ nhiệt đi thẳng từ mặt dưới mái nóng xuống đầu; vật chắn đặt trên đường truyền sẽ chặn tia nhiệt lại.', 'Thermal radiation travels straight from the hot roof underside; an object in its path blocks those rays.')
        },
        {
          id: 'g2-cloud',
          label: q('5. Mây che nắng', '5. Cloud hides sun'),
          prompt: q('Đám mây dày che khuất mặt trời, một lát sau mái tôn bớt nóng hẳn. Dấu này nói gì?', 'A thick cloud hides the sun, and soon the tin roof cools noticeably. What does this show?'),
          opts: [
            q('A. Năng lượng làm nóng mái tôn chủ yếu đến từ nắng mặt trời', 'A. The energy heating the tin roof comes mainly from sunlight'),
            q('B. Đám mây ở trên cao đã chạm trực tiếp vào mái tôn', 'B. The cloud high in the sky directly touched the roof'),
            q('C. Tấm tôn tự phát nhiệt nhưng nghỉ chạy mỗi khi trời râm', 'C. Tin generates its own heat but pauses when skies turn cloudy')
          ],
          answer: 0,
          before: function () { return card(house(126, 22, {}) + '<ellipse cx="252" cy="34" rx="34" ry="16" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="1.6"/>' + lab(200, 168, 'mây che: mái bớt nóng', 'cloud blocks sun: cooler', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Khi mây chặn bớt bức xạ mặt trời, nguồn năng lượng làm nóng mái giảm đi nên mái tôn nguội xuống.', 'When clouds block solar radiation, the energy source heating the roof drops and the tin cools.')
        },
        {
          id: 'g2-airgap',
          label: q('6. Khe trong mái lá', '6. Gaps in leaf roof'),
          prompt: q('Vạch nhẹ lớp mái lá thấy giữa các tàu lá có nhiều khe nhỏ chứa không khí. Dấu này nói gì?', 'Parting the leaf roof reveals tiny air pockets between layers. What does this show?'),
          opts: [
            q('A. Các khe hở làm nắng trưa rọi thẳng vào đầu người dưới nhà', 'A. Those pockets let noon sunlight shine straight onto heads below'),
            q('B. Không khí đứng yên trong các khe dẫn nhiệt kém, giúp cách nhiệt', 'B. Still air trapped in those pockets conducts poorly, helping insulate'),
            q('C. Không khí trong khe tự sinh ra hơi lạnh đẩy xuống sàn nhà', 'C. Air inside the pockets generates cold air and pushes it down')
          ],
          answer: 1,
          before: function () { return card(house(126, 22, { leaf: true }) + lab(200, 168, 'nhiều khe không khí nhỏ', 'many tiny air pockets', BROWN, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Không khí đứng yên là vật cách nhiệt tốt; kết hợp với nhiều lớp lá khô, mái lá cản nhiệt đi xuống rất hiệu quả.', 'Still air is a strong thermal insulator; combined with dry leaf layers, it slows downward heat flow.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['p8mt-t1', 'p8mt-t2'];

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
  KL.registerWidget('p8-tin-roof/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

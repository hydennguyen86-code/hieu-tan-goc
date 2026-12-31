/* Widget for b8-forest-vine: two guess-first games on forest vine growth and field clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', TRUNK = '#78350f', CANOPY = '#166534', VINE = '#65a30d', LEAF = '#84cc16',
    FLOWER = '#facc15', SUN = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ha|tháng|ngày|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ha|months?|days?|cases?)(?![a-z²])/g, '$1\u00a0$2');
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

  /* Simple heart-shaped vine leaf */
  function heartLeaf(cx, cy, s) {
    var r = s || 8;
    return path(
      'M' + cx + ',' + (cy + r) +
      ' C' + (cx - r * 1.4) + ',' + (cy + r * 0.1) + ' ' + (cx - r) + ',' + (cy - r) + ' ' + cx + ',' + (cy - r * 0.3) +
      ' C' + (cx + r) + ',' + (cy - r) + ' ' + (cx + r * 1.4) + ',' + (cy + r * 0.1) + ' ' + cx + ',' + (cy + r) + ' Z',
      GREEN, 1.2, LEAF
    );
  }

  /* Side-view tree with brown trunk, dark-green canopy, optional vine blanket */
  function forestTree(cx, groundY, opts) {
    opts = opts || {};
    var s = rect(cx - 10, groundY - 72, 20, 72, TRUNK, LINE, 1.6, 2) +
      '<ellipse cx="' + cx + '" cy="' + (groundY - 82) + '" rx="42" ry="30" fill="' + CANOPY + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    if (opts.vine) {
      s += path('M' + (cx - 14) + ',' + groundY + ' Q' + (cx + 14) + ',' + (groundY - 24) + ' ' + (cx - 12) + ',' + (groundY - 48) + ' Q' + (cx + 12) + ',' + (groundY - 64) + ' ' + (cx - 8) + ',' + (groundY - 80), VINE, 3);
      s += heartLeaf(cx - 24, groundY - 94, 8) + heartLeaf(cx, groundY - 98, 9) + heartLeaf(cx + 24, groundY - 94, 8);
      s += dot(cx - 12, groundY - 100, 3.2, FLOWER) + dot(cx + 14, groundY - 98, 3.2, FLOWER);
    }
    if (opts.sun) {
      s += dot(cx + 68, groundY - 112, 12, FLOWER, SUN, 1.8) +
        path('M' + (cx + 52) + ',' + (groundY - 104) + ' L' + (cx + 24) + ',' + (groundY - 88), SUN, 2.4) +
        path('M' + (cx + 58) + ',' + (groundY - 94) + ' L' + (cx + 34) + ',' + (groundY - 74), SUN, 2.4);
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
    q('Nhanh hơn', 'Faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Chậm hơn', 'Slower')
  ];

  var GAMES = [
    {
      id: 'spread',
      name: q('Bìm phủ nhanh hơn hay chậm hơn?', 'Does the vine spread faster or slower?'),
      intro: q('So với vạt bìm mẫu giả sử (nắng vừa, không ai chăm): đoán trước rồi xem kết quả.', 'Compared with a supposed baseline patch (moderate sun, untended): guess first.'),
      cases: [
        {
          id: 'g1-road',
          label: q('1. Mở đường thêm nắng', '1. New sunny road'),
          prompt: q('Giả sử mở đường làm vạt cây có thêm nhiều nắng. Bìm ở đó sẽ phủ ra sao?', 'Suppose a new road lets far more sunlight hit the patch. How does the vine spread?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(forestTree(180, 144, { vine: true, sun: true }) + lab(200, 170, 'mở đường, thêm nhiều nắng', 'road opened, much more sun', RED, 22), 256); },
          after: function () { return badge(0, 'phủ nhanh hơn (giả sử)', 'spreads faster (supposed)', RED); },
          why: q('Thêm ánh sáng giúp lá dây quang hợp nhiều hơn nên độ phủ giả sử tăng lên.', 'More light lets vine leaves make more food, so supposed cover increases.')
        },
        {
          id: 'g1-net',
          label: q('2. Căng lưới che nắng', '2. Shade netting'),
          prompt: q('Giả sử căng lưới che bớt phần lớn ánh nắng phía trên vạt bìm. Bìm sẽ phủ ra sao?', 'Suppose shade netting blocks most sunlight above the vine patch. How does it spread?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(rect(90, 26, 220, 16, '#cbd5e1', LINE, 1.8, 4) + forestTree(200, 144, { vine: true }) + lab(200, 170, 'căng lưới che bớt nắng', 'shade net blocks sunlight', BLUE, 22), 256); },
          after: function () { return badge(2, 'phủ chậm hơn (giả sử)', 'spreads slower (supposed)', GREEN); },
          why: q('Bớt ánh sáng khiến dây tạo ít chất hữu cơ hơn nên độ phủ giả sử chậm lại.', 'Less light reduces food production, so supposed vine growth slows down.')
        },
        {
          id: 'g1-cut',
          label: q('3. Cắt chồi mỗi tháng', '3. Monthly cutting'),
          prompt: q('Giả sử mỗi tháng đều có người quay lại cắt bỏ chồi bìm mới. Bìm sẽ phủ ra sao?', 'Suppose workers return every month to cut new vine shoots. How does the vine spread?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(forestTree(200, 144, {}) + path('M170,136 L230,118', RED, 3) + lab(200, 170, 'mỗi tháng cắt chồi mới', 'new shoots cut each month', GREEN, 22), 256); },
          after: function () { return badge(2, 'phủ chậm hơn (giả sử)', 'spreads slower (supposed)', GREEN); },
          why: q('Cắt chồi đều đặn làm dây mất lá non liên tục nên độ phủ giả sử giảm mạnh.', 'Repeated cutting removes young leaves, so supposed cover drops steadily.')
        },
        {
          id: 'g1-sign',
          label: q('4. Thay biển tên rừng', '4. New park sign'),
          prompt: q('Giả sử người ta thay tấm biển tên khu rừng ở ven đường bằng biển mới. Bìm phủ ra sao?', 'Suppose staff replace the roadside forest name sign with a new one. How does the vine spread?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(forestTree(140, 144, { vine: true }) + rect(248, 72, 64, 34, '#dbeafe', BLUE, 2, 4) + rect(277, 106, 6, 38, SLATE, LINE, 1.2) + lab(200, 170, 'thay tấm biển tên rừng', 'replace forest name sign', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Đổi tấm biển không làm đổi ánh sáng, nước hay sức mọc của dây nên độ phủ vẫn vậy.', 'Swapping a sign changes neither light, water nor growth, so cover stays the same.')
        },
        {
          id: 'g1-tower',
          label: q('5. Sơn lại chòi canh', '5. Paint watchtower'),
          prompt: q('Giả sử người ta sơn lại chòi canh rừng từ màu xanh sang màu vàng. Bìm phủ ra sao?', 'Suppose staff repaint the watchtower from green to yellow. How does the vine spread?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(forestTree(140, 144, { vine: true }) + rect(252, 68, 56, 38, '#fef08a', LINE, 1.8, 4) + path('M260,106 L254,144 M300,106 L306,144', LINE, 2.4) + lab(200, 170, 'sơn lại chòi canh rừng', 'repaint forest watchtower', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu sơn chòi canh không tác động vào dây hay cây gỗ nên độ phủ gần như không đổi.', 'Tower paint colour does not affect the vine or trees, so cover stays unchanged.')
        },
        {
          id: 'g1-storm',
          label: q('6. Bão làm hở tán', '6. Storm canopy gap'),
          prompt: q('Giả sử trận bão làm gãy nhiều cành lớn khiến tán cây hở ra khoảng rộng. Bìm phủ ra sao?', 'Suppose a storm snaps large branches and opens a wide canopy gap. How does the vine spread?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(forestTree(136, 144, { vine: true }) + forestTree(264, 144, {}) + path('M186,28 L206,120', SUN, 3) + path('M214,28 L194,120', SUN, 3) + lab(200, 170, 'bão làm hở khoảng tán lớn', 'storm opens wide canopy gap', RED, 22), 256); },
          after: function () { return badge(0, 'phủ nhanh hơn (giả sử)', 'spreads faster (supposed)', RED); },
          why: q('Khoảng hở đón thêm nhiều nắng xuống thấp nên tốc độ lan giả sử tăng lên.', 'The open gap lets bright sunlight reach low vines, so supposed spread speeds up.')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu quan sát ngoài rừng, đoán xem nó chứng tỏ điều gì.', 'Read one field observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-bark',
          label: q('1. Vỏ cây lành lặn', '1. Smooth bark'),
          prompt: q('Gỡ dây bìm ra khỏi thân cây gỗ thấy vỏ cây trơn láng, không có vết rễ đâm vào. Dấu này nói gì?', 'Unwrapping the vine reveals intact bark with no root holes entering the trunk. What does this show?'),
          opts: [
            q('A. Thân cây gỗ quá cứng nên không có nước bên trong', 'A. The tree trunk is too hard to contain any water'),
            q('B. Dây bìm tự rụng hết rễ ngay khi gặp gió lớn', 'B. The vine drops all its roots whenever wind blows'),
            q('C. Dây bìm chỉ bám nhờ bên ngoài thân cây để leo lên', 'C. The vine only clings outside the trunk to climb')
          ],
          answer: 2,
          before: function () { return card(rect(182, 34, 36, 108, TRUNK, LINE, 2, 4) + path('M172,136 Q226,110 172,84 Q226,58 176,38', VINE, 3.2) + lab(200, 170, 'vỏ cây không có vết rễ đâm', 'bark has no root punctures', TRUNK, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Không có vết rễ đâm vào vỏ chứng tỏ dây chỉ dùng thân cây làm chỗ tựa bên ngoài.', 'Unbroken bark shows the vine only uses the trunk externally for support.')
        },
        {
          id: 'g2-mosaic',
          label: q('2. Lá xếp cạnh nhau', '2. Side-by-side leaves'),
          prompt: q('Nhìn từ trên xuống thấy lá bìm hình trái tim xếp sát cạnh nhau, rất ít lá chồng lên nhau. Dấu này nói gì?', 'From above, heart-shaped vine leaves lie side by side with little overlap. What does this show?'),
          opts: [
            q('A. Cách xếp lá giúp dây hứng được nhiều ánh nắng hơn', 'A. This leaf layout lets the vine catch far more sun'),
            q('B. Lá bìm sợ gió nên phải tự xếp thành hàng thẳng tắp', 'B. Vine leaves fear wind so they form straight rows'),
            q('C. Cây bìm chỉ mọc được đúng bốn chiếc lá mỗi nhánh', 'C. Each vine branch can grow only four leaves total')
          ],
          answer: 0,
          before: function () { return card(heartLeaf(132, 80, 18) + heartLeaf(200, 80, 18) + heartLeaf(268, 80, 18) + lab(200, 170, 'lá xếp cạnh, ít chồng nhau', 'leaves side by side', GREEN, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Lá ít che khuất nhau giúp cả tấm lá đón được lượng ánh sáng lớn nhất để quang hợp.', 'Minimal self-shading lets the whole leaf sheet capture maximum sunlight.')
        },
        {
          id: 'g2-thin',
          label: q('3. Thân nhỏ mà dài', '3. Thin long stem'),
          prompt: q('Một dây bìm dài hàng chục mét vươn tới ngọn cây mà thân chỉ nhỏ hơn cổ tay. Dấu này nói gì?', 'A vine stretches tens of metres to the treetop with a stem thinner than a wrist. What does this show?'),
          opts: [
            q('A. Nó không làm thân to nên dồn sức để dài ra thật nhanh', 'A. Skipping a thick trunk lets it spend energy growing long'),
            q('B. Dây bìm bị thiếu nước nặng nên thân không lớn nổi', 'B. The vine is severely thirsty so its stem cannot thicken'),
            q('C. Dây bìm không cần dùng chất hữu cơ để tạo thân lá', 'C. The vine needs no organic matter to build stems or leaves')
          ],
          answer: 0,
          before: function () { return card(rect(120, 44, 28, 96, TRUNK, LINE, 1.8) + path('M258,140 Q272,110 258,82 Q272,58 260,40', VINE, 3.6) + lab(200, 170, 'dài hàng chục mét, thân mảnh', 'tens of metres long, thin stem', VINE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Nhờ tựa vào cây khác, dây không tốn nhiều chất hữu cơ đắp thân gỗ nên vươn dài rất nhanh.', 'Leaning on other trees saves woody bulk, letting it invest in rapid lengthening.')
        },
        {
          id: 'g2-dark',
          label: q('4. Giữa trưa mà tối', '4. Dark at noon'),
          prompt: q('Đứng ngay dưới vạt bìm phủ kín vào giữa trưa nắng gắt mà bên dưới vẫn tối hẳn. Dấu này nói gì?', 'Standing beneath a vine-blanketed patch at bright noon feels deeply shaded. What does this show?'),
          opts: [
            q('A. Mặt trời ở khu rừng này yếu hơn vùng bên cạnh', 'A. The sun shines more weakly above this forest patch'),
            q('B. Lớp lá dày phía trên đã giữ lại phần lớn ánh sáng', 'B. The thick top leaf layer blocks most incoming light'),
            q('C. Đất rừng tự hút hết ánh sáng làm thân cây tối lại', 'C. Forest soil sucks away sunlight and darkens trunks')
          ],
          answer: 1,
          before: function () { return card(rect(70, 56, 260, 86, '#334155', LINE, 1.8, 6) + heartLeaf(120, 52, 16) + heartLeaf(200, 52, 16) + heartLeaf(280, 52, 16) + path('M160,20 L160,42 M240,20 L240,42', SUN, 2.8) + lab(200, 170, 'giữa trưa dưới tán vẫn tối', 'dark under canopy at noon', INK, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Tấm lá bìm trải kín ở tầng trên chặn phần lớn tia nắng trước khi xuống tới tầng dưới.', 'The dense vine canopy intercepts most sunlight before it reaches lower layers.')
        },
        {
          id: 'g2-sapling',
          label: q('5. Ít cây con dưới đất', '5. Few saplings below'),
          prompt: q('Dưới vạt rừng bị bìm trùm kín, mặt đất hầu như không thấy cây gỗ con nào mọc lên. Dấu này nói gì?', 'Under a vine-smothered patch, almost no young tree saplings grow on the floor. What does this show?'),
          opts: [
            q('A. Hạt cây gỗ không bao giờ rơi được xuống nền đất', 'A. Tree seeds can never fall down onto forest soil'),
            q('B. Cây gỗ con ở tầng thấp cũng cần đủ ánh sáng để lớn', 'B. Young saplings on the floor also need enough light'),
            q('C. Nền đất dưới tán bìm biến thành đá cứng không có đất', 'C. Soil under vines turns into solid rock with no dirt')
          ],
          answer: 1,
          before: function () { return card(rect(60, 114, 280, 26, '#d6d3d1', LINE, 1.6, 4) + heartLeaf(130, 48, 16) + heartLeaf(200, 48, 16) + heartLeaf(270, 48, 16) + lab(200, 170, 'dưới đất rất ít cây con', 'few saplings on floor', TRUNK, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Bị lớp lá phía trên che tối, cây gỗ con không đủ ánh sáng quang hợp nên khó sống sót.', 'Shaded by the dense vine blanket, young saplings lack light to grow.')
        },
        {
          id: 'g2-node',
          label: q('6. Rễ trắng ở đốt dây', '6. White node roots'),
          prompt: q('Lật một đoạn dây bìm bò sát mặt đất lên thấy ngay các đốt dây có chùm rễ trắng bám đất. Dấu này nói gì?', 'Lifting a vine runner lying on the soil reveals white root tufts at its nodes. What does this show?'),
          opts: [
            q('A. Dây bìm chỉ sống được khi không chạm vào đất ẩm', 'A. The vine only survives when kept off damp ground'),
            q('B. Chùm sợi trắng là tơ nhện bám ngẫu nhiên vào thân', 'B. The white tufts are random spider silk on the stem'),
            q('C. Đốt dây chạm đất có thể mọc rễ riêng để tự hút nước', 'C. Grounded nodes can grow their own roots for water')
          ],
          answer: 2,
          before: function () { return card(rect(60, 108, 280, 32, '#e7e5e4', LINE, 1.6, 4) + path('M80,104 L320,104', VINE, 4) + dot(150, 104, 4, GREEN) + dot(250, 104, 4, GREEN) + path('M150,108 L142,126 M150,108 L158,126 M250,108 L242,126 M250,108 L258,126', '#ffffff', 2.4) + lab(200, 170, 'đốt chạm đất có rễ trắng', 'nodes have white roots', GREEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Các đốt bò sát đất có thể mọc rễ phụ cắm vào đất, giúp đoạn dây đó tự hút nước và nảy chồi.', 'Nodes touching soil grow roots into the ground, letting that stem draw water and sprout.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['b8dl-t1', 'b8dl-t2'];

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
  KL.registerWidget('b8-forest-vine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

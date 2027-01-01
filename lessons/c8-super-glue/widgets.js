/* Widget for c8-super-glue: two guess-first games on super glue setting speed and real clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', PLASTIC = '#cbd5e1', GLUE = '#bae6fd', DROP = '#38bdf8', ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|g|%|độ|giây|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|g|%|°C|s|sec|cases?)(?![a-z²])/g, '$1\u00a0$2');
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

  /* Cross-section of two grey plastic pieces with bumpy inner faces and thin blue glue layer */
  function jointSection(cx, cy, gap, opts) {
    opts = opts || {};
    var g = gap || 10;
    var topY = cy - Math.round(g / 2) - 24;
    var botY = cy + Math.round(g / 2);
    var s = rect(cx - 72, topY, 144, 24, PLASTIC, LINE, 1.6, 3) +
      rect(cx - 72, botY, 144, 24, PLASTIC, LINE, 1.6, 3) +
      rect(cx - 68, topY + 24, 136, g, GLUE, DROP, 1.2);
    /* Tiny bumpy inner edges */
    s += path('M' + (cx - 64) + ',' + (topY + 24) + ' L' + (cx - 48) + ',' + (topY + 21) + ' L' + (cx - 32) + ',' + (topY + 24) + ' L' + (cx - 16) + ',' + (topY + 21) + ' L' + cx + ',' + (topY + 24) + ' L' + (cx + 16) + ',' + (topY + 21) + ' L' + (cx + 32) + ',' + (topY + 24) + ' L' + (cx + 48) + ',' + (topY + 21) + ' L' + (cx + 64) + ',' + (topY + 24), LINE, 1.2);
    s += path('M' + (cx - 64) + ',' + botY + ' L' + (cx - 48) + ',' + (botY + 3) + ' L' + (cx - 32) + ',' + botY + ' L' + (cx - 16) + ',' + (botY + 3) + ' L' + cx + ',' + botY + ' L' + (cx + 16) + ',' + (botY + 3) + ' L' + (cx + 32) + ',' + botY + ' L' + (cx + 48) + ',' + (botY + 3) + ' L' + (cx + 64) + ',' + botY, LINE, 1.2);
    if (opts.spacer) {
      s += rect(cx - 70, topY + 24, 12, g, '#94a3b8', LINE, 1.2) + rect(cx + 58, topY + 24, 12, g, '#94a3b8', LINE, 1.2);
    }
    if (opts.humid) {
      [-44, -18, 12, 42].forEach(function (dx) {
        s += dot(cx + dx, topY + 25, 2.4, BLUE) + dot(cx + dx + 6, botY - 1, 2.4, BLUE);
      });
    }
    if (opts.press) {
      s += S.arrow(cx, topY - 22, cx, topY - 4, BLUE, 2.6) + S.arrow(cx, botY + 46, cx, botY + 28, BLUE, 2.6);
    }
    if (opts.sticker) {
      s += rect(cx - 22, topY - 10, 44, 10, '#fde047', LINE, 1.2, 2);
    }
    return s;
  }

  /* Small pointed-cap glue bottle (no brand) */
  function bottle(cx, cy, labelCol) {
    return path('M' + (cx - 8) + ',' + (cy - 44) + ' L' + cx + ',' + (cy - 62) + ' L' + (cx + 8) + ',' + (cy - 44) + ' Z', LINE, 1.6, '#e2e8f0') +
      rect(cx - 22, cy - 44, 44, 68, '#f8fafc', LINE, 1.8, 6) +
      rect(cx - 18, cy - 22, 36, 32, labelCol || '#93c5fd', LINE, 1.2, 3);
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
      id: 'speed',
      name: q('Keo cứng nhanh hơn hay chậm hơn?', 'Does the glue set faster or slower?'),
      intro: q('So với mối dán mẫu giả sử (hai tấm nhựa sạch, lớp keo dày 0,1 mm, không khí hơi khô): đoán trước rồi xem.', 'Compared with the supposed baseline joint (two clean plastic sheets, 0.1 mm glue layer, slightly dry air): guess first.'),
      cases: [
        {
          id: 'g1-label',
          label: q('1. Đổi nhãn chai', '1. New label color'),
          prompt: q('Giả sử nhà máy đổi nhãn ngoài chai keo sang màu khác, còn phần keo bên trong giữ nguyên. Keo cứng nhanh hay chậm hơn?', 'Suppose the maker changes the outer bottle label color while keeping the glue identical. Does it set faster or slower?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(bottle(150, 96, '#93c5fd') + bottle(250, 96, '#fca5a5') + lab(200, 168, 'chỉ đổi màu nhãn chai', 'only change label color', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu nhãn ngoài chai không đổi chất keo hay lớp keo nên thời gian cứng (giả sử 18 giây) vẫn giữ nguyên.', 'Bottle label color does not alter the glue or joint, so setting time (supposed 18 s) stays unchanged.')
        },
        {
          id: 'g1-thick',
          label: q('2. Lớp keo dày ×5', '2. Layer 5× thicker'),
          prompt: q('Giả sử thợ kê thêm miếng đệm làm lớp keo giữa hai tấm nhựa dày gấp năm lần (0,5 mm). Keo cứng ra sao?', 'Suppose a worker adds spacers making the glue layer five times thicker (0.5 mm). How does setting speed change?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(jointSection(200, 88, 30, { spacer: true }) + lab(200, 168, 'kê đệm: keo dày 0,5 mm', 'spacers: 0.5 mm glue', RED, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', RED); },
          why: q('Lớp keo dày 0,5 mm cứng chậm hơn hẳn mẫu (giả sử mất tới 75 giây thay vì 18 giây).', 'A 0.5 mm layer sets much slower than baseline (supposed 75 s instead of 18 s).')
        },
        {
          id: 'g1-cold',
          label: q('3. Phòng lạnh hơn', '3. Room 10 °C cooler'),
          prompt: q('Giả sử đưa hai tấm nhựa sang phòng lạnh hơn 10 độ C rồi mới dán. Keo cứng nhanh hay chậm hơn?', 'Suppose both plastic pieces are glued in a room 10 °C cooler than baseline. Does the glue set faster or slower?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(jointSection(200, 88, 10) + lab(200, 168, 'phòng lạnh hơn 10 độ C', 'room 10 °C cooler', BLUE, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', RED); },
          why: q('Nhiệt độ hạ 10 độ C làm tốc độ phản ứng giảm xuống (giả sử mất 35 giây thay vì 18 giây).', 'A 10 °C drop slows the reaction rate (supposed 35 s instead of 18 s).')
        },
        {
          id: 'g1-humid',
          label: q('4. Phòng ẩm vừa', '4. Moderate humidity'),
          prompt: q('Giả sử chuyển từ phòng hơi khô sang phòng có độ ẩm vừa phải (khoảng 50%). Keo cứng ra sao?', 'Suppose work moves from slightly dry air to a room with moderate humidity (~50%). How does setting change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(jointSection(200, 88, 10, { humid: true }) + lab(200, 168, 'phòng ẩm vừa phải', 'moderate humidity', GREEN, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', GREEN); },
          why: q('Độ ẩm vừa phải giúp mặt nhựa có đủ hơi nước mỏng nên keo cứng nhanh hơn (giả sử còn 9 giây).', 'Moderate humidity supplies steady surface moisture so it sets faster (supposed 9 s).')
        },
        {
          id: 'g1-press',
          label: q('5. Ép lớp keo mỏng', '5. Press layer thinner'),
          prompt: q('Giả sử thợ ép chặt hai tấm nhựa hơn để lớp keo mỏng bớt so với mức 0,1 mm. Keo cứng ra sao?', 'Suppose the worker presses the sheets tighter so the glue layer is thinner than 0.1 mm. How does setting change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(jointSection(200, 88, 6, { press: true }) + lab(200, 168, 'ép chặt: keo mỏng hơn', 'pressed: thinner glue', GREEN, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', GREEN); },
          why: q('Ép mỏng hơn 0,1 mm làm mối dán cứng nhanh hơn mẫu (giả sử chỉ mất 11 giây).', 'Pressing thinner than 0.1 mm sets faster than baseline (supposed 11 s).')
        },
        {
          id: 'g1-sticker',
          label: q('6. Dán hình mặt ngoài', '6. Outer sticker'),
          prompt: q('Giả sử dán thêm một hình trang trí nhỏ ở mặt ngoài tấm nhựa, xa khe keo. Keo cứng ra sao?', 'Suppose a small sticker is placed on the outer face of the plastic, away from the glue. Does speed change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(jointSection(200, 92, 10, { sticker: true }) + lab(200, 168, 'hình dán ở mặt ngoài', 'sticker on outer face', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Hình dán ở mặt ngoài không chạm vào khe keo nên thời gian cứng (giả sử 18 giây) gần như không đổi.', 'An outer sticker never touches the glue gap, so setting time (supposed 18 s) stays about the same.')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở phòng thử keo, đoán xem nó chứng tỏ điều gì.', 'Read one real observation from testing super glue and guess what it shows.'),
      cases: [
        {
          id: 'g2-moist',
          label: q('1. Máy đo thấy nước', '1. Meter detects water'),
          prompt: q('Tấm nhựa sờ tay thấy khô ráo nhưng máy đo bề mặt vẫn báo có một chút nước. Dấu này nói gì?', 'A plastic sheet feels dry to the touch yet a surface sensor still detects water. What does this show?'),
          opts: [
            q('A. Tấm nhựa đang bị ngâm chìm hoàn toàn trong chậu nước', 'A. The plastic sheet is completely soaked under water'),
            q('B. Trên mặt nhựa luôn có lớp hơi nước mỏng mắt thường không thấy', 'B. A thin unseen moisture film sits on the plastic surface'),
            q('C. Máy đo bề mặt chắc chắn đã bị hỏng và báo sai số liệu', 'C. The surface moisture sensor must be broken and wrong')
          ],
          answer: 1,
          before: function () { return card(rect(96, 86, 208, 28, PLASTIC, LINE, 1.8, 4) + dot(136, 82, 3, BLUE) + dot(176, 82, 3, BLUE) + dot(224, 82, 3, BLUE) + dot(264, 82, 3, BLUE) + lab(200, 168, 'sờ khô, máy thấy nước', 'feels dry, still wet', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Mọi bề mặt trong không khí bình thường đều bám một lớp hơi nước cực mỏng dù sờ tay thấy khô.', 'Surfaces in ordinary air hold a microscopic moisture film even when they feel dry.')
        },
        {
          id: 'g2-newsub',
          label: q('2. Nhỏ nước không tan', '2. Water won’t dissolve'),
          prompt: q('Miếng keo đã cứng hẳn, đem nhỏ nước vào ngâm lâu vẫn không tan lỏng trở lại. Dấu này nói gì?', 'Once the glue hardens completely, soaking it in water does not turn it liquid again. What does this show?'),
          opts: [
            q('A. Phản ứng hoá học đã tạo thành chất mới không giống keo lỏng ban đầu', 'A. A chemical reaction formed a new substance unlike liquid glue'),
            q('B. Keo chỉ tạm đông lạnh lại như cục nước đá rồi gặp ấm sẽ chảy', 'B. The glue merely froze like an ice cube and melts when warm'),
            q('C. Nước đã biến miếng keo cứng trở lại thành chất lỏng trong chai', 'C. Water turned the hard glue right back into bottled liquid')
          ],
          answer: 0,
          before: function () { return card(rect(144, 82, 112, 26, GLUE, LINE, 1.8, 6) + dot(180, 56, 6, BLUE) + dot(220, 48, 6, BLUE) + lab(200, 168, 'nhỏ nước keo cứng không tan', 'water won’t soften set glue', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Keo cứng không tan lại thành keo lỏng chứng tỏ đã có phản ứng hoá học sinh ra chất mới.', 'Refusing to re-liquefy shows a chemical reaction created a new solid substance.')
        },
        {
          id: 'g2-warm',
          label: q('3. Mối dán hơi ấm', '3. Joint feels warm'),
          prompt: q('Chạm nhẹ mặt ngoài tấm nhựa ngay chỗ mối dán vừa đông cứng thấy hơi ấm lên. Dấu này nói gì?', 'Touching the outside of the plastic right as the joint sets feels slightly warm. What does this show?'),
          opts: [
            q('A. Phản ứng làm cứng keo là phản ứng toả nhiệt ra xung quanh', 'A. The setting reaction releases heat to its surroundings'),
            q('B. Tấm nhựa tự sinh điện mỗi khi đặt gần một chai keo bất kì', 'B. Plastic generates electricity whenever placed near any bottle'),
            q('C. Phản ứng làm cứng keo hút hết nhiệt nên mối dán phải lạnh buốt', 'C. Setting absorbs heat so the joint should feel freezing cold')
          ],
          answer: 0,
          before: function () { return card(jointSection(200, 92, 10) + path('M170,56 Q165,44 172,34 M200,56 Q195,44 202,34 M230,56 Q225,44 232,34', ORANGE, 2.4) + lab(200, 168, 'mặt ngoài mối dán hơi ấm', 'joint outside feels warm', ORANGE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Nhiệt độ tăng nhẹ ngay lúc keo cứng cho thấy quá trình nối chuỗi toả nhiệt.', 'Warming right as the glue sets shows the chain-forming reaction releases heat.')
        },
        {
          id: 'g2-rough',
          label: q('4. Mặt nhựa lồi lõm', '4. Bumpy surface'),
          prompt: q('Soi dưới kính hiển vi, mặt nhựa tưởng phẳng lì lại đầy khe lồi lõm li ti. Dấu này nói gì?', 'Under a microscope, a smooth-looking plastic face is full of tiny pits and ridges. What does this show?'),
          opts: [
            q('A. Tấm nhựa bị rách thủng hoàn toàn nên không thể dán được nữa', 'A. The plastic is torn through and can no longer be glued'),
            q('B. Keo rắn từng cục lớn tự nhảy vào lấp đầy các khe li ti ấy', 'B. Solid glue chunks jump into those tiny microscopic pits'),
            q('C. Keo lỏng chảy len vào các khe nhỏ rồi cứng lại giúp bám chặt', 'C. Liquid glue flows into tiny pits then hardens to grip tight')
          ],
          answer: 2,
          before: function () { return card(path('M96,96 L124,78 L152,98 L180,76 L208,96 L236,78 L264,98 L304,80 L304,124 L96,124 Z', LINE, 1.8, PLASTIC) + lab(200, 168, 'soi kính: mặt đầy lồi lõm', 'zoom in: tiny ridges & pits', SLATE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Nhờ còn lỏng lúc mới ép, keo len sâu vào chỗ gồ ghề nhỏ trước khi cứng lại để khóa chặt hai mảnh.', 'While liquid, glue seeps into micro-grooves before hardening to lock both surfaces.')
        },
        {
          id: 'g2-brittle',
          label: q('5. Lớp keo gãy giòn', '5. Glue snaps brittle'),
          prompt: q('Khi bẻ mạnh một mối dán thử, lớp keo ở giữa gãy giòn thành mảnh cứng như nhựa. Dấu này nói gì?', 'When a test joint is snapped hard, the glue layer breaks crisply like hard plastic. What does this show?'),
          opts: [
            q('A. Lớp keo ở giữa thực ra vẫn đang ở thể lỏng chảy được', 'A. The glue layer inside is actually still a runny liquid'),
            q('B. Lớp keo đã bay hơi biến mất sạch không còn chút nào', 'B. The glue layer completely evaporated and vanished away'),
            q('C. Lớp keo lỏng đã chuyển thành chất rắn cứng giữ hai mảnh', 'C. The liquid glue turned into a hard solid holding both parts')
          ],
          answer: 2,
          before: function () { return card(path('M112,84 L194,84 L188,108 L112,108 Z', LINE, 1.8, GLUE) + path('M206,84 L288,84 L288,108 L212,108 Z', LINE, 1.8, GLUE) + lab(200, 168, 'bẻ mạnh: keo gãy giòn', 'snapped: glue breaks hard', LINE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Gãy giòn như mảnh nhựa cho thấy các chuỗi phân tử đã nối chặt biến keo lỏng thành chất rắn.', 'Breaking crisply like plastic shows linked molecular chains turned the liquid into a solid.')
        },
        {
          id: 'g2-cap',
          label: q('6. Ghi giữ khô, đậy kín', '6. Keep dry & capped'),
          prompt: q('Nhãn chai keo luôn ghi rõ "giữ nơi khô ráo, đậy kín nắp sau khi dùng". Dấu này nói gì?', 'The bottle label says "store dry and cap tightly after use." What does this show?'),
          opts: [
            q('A. Chai keo cần uống thêm hơi nước ẩm trong phòng để đỡ hỏng', 'A. The bottle needs extra room moisture to stay fresh'),
            q('B. Nhà sản xuất muốn ngăn phản ứng làm cứng xảy ra ngay trong chai', 'B. The maker wants to stop the setting reaction inside the bottle'),
            q('C. Nắp chai chỉ để che bụi chứ hơi nước không ảnh hưởng tới keo', 'C. The cap only blocks dust and moisture has no effect on glue')
          ],
          answer: 1,
          before: function () { return card(bottle(200, 96, '#93c5fd') + lab(200, 168, 'giữ khô ráo, đậy kín nắp', 'keep dry, cap tightly', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Đậy kín và giữ khô giúp tránh hơi ẩm lọt vào khơi mào phản ứng khi keo còn nằm trong chai.', 'Keeping it dry and capped prevents moisture from triggering setting inside the bottle.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['c8kd-t1', 'c8kd-t2'];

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
  KL.registerWidget('c8-super-glue/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

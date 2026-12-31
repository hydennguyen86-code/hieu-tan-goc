/* Widget for b8-cricket-song: two guess-first games on cricket chirp rate and field clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', NIGHT = '#1e293b', MOON = '#fef08a', BODY = '#5c3a21', WING = '#92400e',
    CHIRP = '#eab308', GRASS = '#16a34a', CAGE = '#78716c', WARM = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|phút|câu|giây|tiếng)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|min|cases?|chirps?)(?![a-z²])/g, '$1\u00a0$2');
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

  function nightBox(x, y, w, h) {
    return rect(x, y, w, h, NIGHT, LINE, 1.6, 8) +
      path('M' + (x + w - 26) + ',' + (y + 12) + ' A10,10 0 1,0 ' + (x + w - 16) + ',' + (y + 26) + ' A8,8 0 1,1 ' + (x + w - 26) + ',' + (y + 12) + ' Z', MOON, 1, MOON);
  }

  /* Side-view cricket: brown body, long antennae, bent hind leg, raised leaf wings on back */
  function cricket(cx, cy, sc, smooth) {
    var k = sc || 1;
    var wWing = smooth
      ? path('M' + (cx - 12 * k) + ',' + (cy - 4 * k) + ' Q' + (cx + 2 * k) + ',' + (cy - 14 * k) + ' ' + (cx + 18 * k) + ',' + (cy - 4 * k) + ' Z', WING, 1.4, '#b45309')
      : path('M' + (cx - 12 * k) + ',' + (cy - 4 * k) + ' Q' + (cx + 2 * k) + ',' + (cy - 20 * k) + ' ' + (cx + 18 * k) + ',' + (cy - 8 * k) + ' Z', '#fef3c7', 1.2, WING);
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (22 * k) + '" ry="' + (8 * k) + '" fill="' + BODY + '" stroke="#1e293b" stroke-width="1.3"/>' +
      '<circle cx="' + (cx - 21 * k) + '" cy="' + (cy - 2 * k) + '" r="' + (6 * k) + '" fill="' + BODY + '"/>' +
      wWing +
      path('M' + (cx - 26 * k) + ',' + (cy - 5 * k) + ' Q' + (cx - 42 * k) + ',' + (cy - 20 * k) + ' ' + (cx - 52 * k) + ',' + (cy - 14 * k), '#d6d3d1', 1.2) +
      path('M' + (cx - 26 * k) + ',' + (cy - 2 * k) + ' Q' + (cx - 40 * k) + ',' + (cy - 12 * k) + ' ' + (cx - 48 * k) + ',' + (cy - 6 * k), '#d6d3d1', 1.2) +
      path('M' + (cx + 6 * k) + ',' + (cy + 2 * k) + ' L' + (cx + 18 * k) + ',' + (cy - 12 * k) + ' L' + (cx + 28 * k) + ',' + (cy + 14 * k), '#78350f', 2.4) +
      path('M' + (cx - 8 * k) + ',' + (cy + 5 * k) + ' L' + (cx - 14 * k) + ',' + (cy + 14 * k) + ' M' + (cx + 2 * k) + ',' + (cy + 5 * k) + ' L' + (cx + 6 * k) + ',' + (cy + 14 * k), '#78350f', 1.6);
  }

  function chirps(cx, cy, n, gap) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var r = 10 + i * (gap || 7);
      s += path('M' + (cx - r * 0.7) + ',' + (cy - r * 0.6) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r * 0.7) + ',' + (cy - r * 0.6), CHIRP, 2.2);
    }
    return s;
  }

  function thermo(x, y, h, level) {
    var fillH = Math.round(h * level);
    return rect(x - 6, y, 12, h, '#f8fafc', LINE, 1.5, 6) +
      rect(x - 3, y + h - fillH, 6, fillH, RED, null, 0, 2) +
      '<circle cx="' + x + '" cy="' + (y + h + 4) + '" r="9" fill="' + RED + '" stroke="' + LINE + '" stroke-width="1.4"/>';
  }

  function cage(x, y, w, h, barCol) {
    var s = rect(x, y, w, h, 'none', barCol || CAGE, 2.2, 6), i;
    for (i = 1; i <= 4; i++) {
      var bx = x + Math.round((w * i) / 5);
      s += path('M' + bx + ',' + y + ' V' + (y + h), barCol || CAGE, 1.3);
    }
    return s;
  }

  function grass(x1, x2, y) {
    var s = '', x;
    for (x = x1; x <= x2; x += 14) {
      s += path('M' + x + ',' + y + ' L' + (x - 3) + ',' + (y - 14) + ' M' + (x + 5) + ',' + y + ' L' + (x + 8) + ',' + (y - 11), GRASS, 1.8);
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
      name: q('Dế gáy nhanh hơn hay chậm hơn?', 'Faster chirps or slower?'),
      intro: q('So với cảnh mẫu giả sử (một dế trống trong lồng ở hiên, đêm 24 °C): đoán trước rồi xem.', 'Compared with the supposed baseline (one male cricket in a porch cage, 24 °C): guess first.'),
      cases: [
        {
          id: 'g1-paint',
          label: q('1. Sơn màu nan lồng', '1. Repainted cage bars'),
          prompt: q('Giả sử nan lồng được sơn sang màu khác từ tuần trước, đêm vẫn 24 °C. Dế gáy nhanh hơn hay chậm hơn?', 'Suppose the cage bars were repainted a week ago, still 24 °C at night. Does it chirp faster or slower?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(200, 96, 1) + cage(128, 48, 144, 72, '#38bdf8') + lab(200, 168, 'nan lồng sơn màu khác', 'cage bars different colour', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu nan lồng không đổi nhiệt độ không khí nên nhịp gáy vẫn thế (giả sử 118 tiếng/phút).', 'Bar colour does not change air temperature, so chirp rate stays steady (supposed 118 chirps/min).')
        },
        {
          id: 'g1-muggy',
          label: q('2. Đêm oi hơn 4 °C', '2. Night 4 °C warmer'),
          prompt: q('Giả sử đêm nay oi ấm hơn đêm mẫu 4 °C, vẫn con dế và chiếc lồng ấy. Dế gáy nhanh hơn hay chậm hơn?', 'Suppose tonight is 4 °C warmer than the baseline night, same cricket and cage. Faster or slower?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(186, 98, 1) + thermo(288, 36, 72, 0.82) + lab(200, 168, 'đêm oi ấm hơn 4 °C', 'night 4 °C warmer', RED, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', RED); },
          why: q('Không khí ấm hơn làm thân dế ấm lên, cơ cánh kéo nhanh hơn (giả sử 146 tiếng/phút).', 'Warmer air warms the cricket so wing muscles move faster (supposed 146 chirps/min).')
        },
        {
          id: 'g1-warm',
          label: q('3. Phòng ấm 29 °C', '3. Warm 29 °C room'),
          prompt: q('Giả sử dời lồng sang phòng ấm 29 °C đã nửa giờ. Lúc này dế gáy nhanh hơn hay chậm hơn?', 'Suppose the cage has sat in a warm 29 °C room for half an hour. Does it chirp faster or slower?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(rect(72, 24, 256, 108, '#ffedd5', WARM, 1.8, 8) + cricket(186, 98, 1) + thermo(288, 36, 72, 0.88) + lab(200, 168, 'phòng ấm 29 °C đã nửa giờ', 'warm 29 °C room, 30 min', RED, 22), 256); },
          after: function () { return badge(0, 'nhanh hơn', 'faster', RED); },
          why: q('Sau nửa giờ thân dế đã ấm lên theo phòng 29 °C nên nhịp gáy tăng (giả sử 152 tiếng/phút).', 'After 30 min the cricket warmed to 29 °C so its chirp rate rises (supposed 152 chirps/min).')
        },
        {
          id: 'g1-rain',
          label: q('4. Sau mưa mát 5 °C', '4. Rain cools by 5 °C'),
          prompt: q('Giả sử mưa rào vừa tạnh, không khí ngoài hiên mát đi 5 °C so với mẫu. Dế gáy nhanh hơn hay chậm hơn?', 'Suppose a shower just cooled the porch air by 5 °C below baseline. Does it chirp faster or slower?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(186, 98, 1) + thermo(288, 36, 72, 0.38) + lab(200, 168, 'mưa xong mát đi 5 °C', 'rain cooled air by 5 °C', BLUE, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', BLUE); },
          why: q('Không khí mát đi làm thân dế nguội theo, nhịp kéo cánh thưa hẳn (giả sử 84 tiếng/phút).', 'Cooler air cools the cricket so wing strokes slow down (supposed 84 chirps/min).')
        },
        {
          id: 'g1-brick',
          label: q('5. Gian nhà mát 18 °C', '5. Cool 18 °C brick room'),
          prompt: q('Giả sử đặt lồng ở gian nhà gạch mát 18 °C đã nửa giờ. Lúc này dế gáy nhanh hơn hay chậm hơn?', 'Suppose the cage has sat in a cool 18 °C brick room for half an hour. Faster or slower?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(rect(72, 24, 256, 108, '#dbeafe', BLUE, 1.8, 8) + cricket(186, 98, 1) + thermo(288, 36, 72, 0.32) + lab(200, 168, 'gian nhà mát 18 °C', 'cool 18 °C brick room', BLUE, 22), 256); },
          after: function () { return badge(2, 'chậm hơn', 'slower', BLUE); },
          why: q('Thân dế mát đi ở 18 °C nên phản ứng trong cơ chậm lại (giả sử 78 tiếng/phút).', 'Cooling to 18 °C slows muscle reactions so chirps slow down (supposed 78 chirps/min).')
        },
        {
          id: 'g1-cord',
          label: q('6. Thay dây treo lồng', '6. New hanging cord'),
          prompt: q('Giả sử thay sợi dây treo lồng mới cùng độ cao, đêm vẫn 24 °C. Dế gáy nhanh hơn hay chậm hơn?', 'Suppose the cage gets a new hanging cord at the same height, still 24 °C. Faster or slower?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(nightBox(72, 24, 256, 108) + path('M200,24 V48', '#f59e0b', 3) + cricket(200, 96, 1) + cage(132, 48, 136, 70, CAGE) + lab(200, 168, 'thay dây treo lồng mới', 'new hanging cord', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Sợi dây treo không làm đổi nhiệt độ quanh con dế nên nhịp gáy vẫn thế (giả sử 118 tiếng/phút).', 'A new cord leaves air temperature unchanged, so chirp rate stays steady (supposed 118 chirps/min).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở loài dế, đoán xem nó chứng tỏ điều gì.', 'Read one real cricket observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-comb',
          label: q('1. Hàng gờ trên cánh', '1. Ridge on wing'),
          prompt: q('Soi kính lúp thấy cánh trước dế trống có hàng gờ nhỏ như răng lược. Dấu này nói gì?', 'Under a hand lens, a male cricket’s forewing has a row of tiny comb-like ridges. What does this show?'),
          opts: [
            q('A. Đó là chỗ hai cánh cọ vào nhau để phát ra tiếng gáy', 'A. That is where the two wings rub together to make sound'),
            q('B. Hàng gờ giúp con dế bay vút lên cao như loài chim', 'B. The ridges let the cricket soar high like a bird'),
            q('C. Hàng gờ dùng để giữ nước mưa trên lưng con dế', 'C. The ridges store rainwater along the cricket’s back')
          ],
          answer: 0,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(200, 94, 1.1) + chirps(204, 68, 3, 7) + lab(200, 168, 'cánh có hàng gờ răng lược', 'wing has comb-like ridges', WING, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Dế trống dựng hai cánh trước cọ hàng gờ vào mép cánh kia nên phát ra tiếng gáy.', 'Males raise their forewings and rub the ridge against the other wing to chirp.')
        },
        {
          id: 'g2-female',
          label: q('2. Dế cái bò lại gần', '2. Female walks over'),
          prompt: q('Người quan sát thấy dế cái thường bò về phía bụi cỏ có tiếng dế trống gáy. Dấu này nói gì?', 'Observers see female crickets walk toward grass patches where males are chirping. What does this show?'),
          opts: [
            q('A. Dế cái tới để bắt chước gáy cùng con dế trống', 'A. The female comes over to chirp along with the male'),
            q('B. Tiếng gáy của dế trống giúp gọi bạn tìm tới đúng chỗ', 'B. The male’s chirp helps attract a mate to its spot'),
            q('C. Dế cái nghe tiếng gáy để biết sắp có cơn mưa to', 'C. The female listens for chirps to tell when rain starts')
          ],
          answer: 1,
          before: function () { return card(nightBox(52, 24, 282, 108) + grass(62, 318, 130) + cricket(126, 102, 0.85) + chirps(130, 80, 3, 6) + cricket(262, 104, 0.85, true) + S.arrow(230, 102, 172, 102, '#facc15', 2.8) + lab(200, 168, 'dế cái bò về phía tiếng gáy', 'female walks toward chirps', GREEN, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Dế cái tìm tới nguồn âm chứng tỏ tiếng gáy dùng để gọi bạn.', 'Females moving toward the sound show chirping calls mates.')
        },
        {
          id: 'g2-steps',
          label: q('3. Có bước chân là im', '3. Quiet on footsteps'),
          prompt: q('Con dế đang gáy ran bỗng im bặt ngay khi có người bước lại gần. Dấu này nói gì?', 'A loudly chirping cricket goes completely silent the moment footsteps approach. What does this show?'),
          opts: [
            q('A. Không khí quanh bụi cỏ lập tức hạ xuống lạnh cóng', 'A. The air around the grass suddenly turned freezing cold'),
            q('B. Nó cảm nhận được rung động và im đi để tránh nguy hiểm', 'B. It senses vibrations and goes quiet to stay safe'),
            q('C. Con dế vừa cọ mòn hết hàng gờ trên đôi cánh trước', 'C. The cricket just wore out the ridges on its wings')
          ],
          answer: 1,
          before: function () { return card(nightBox(72, 24, 256, 108) + grass(84, 316, 130) + cricket(200, 104, 1) + lab(200, 168, 'có bước chân -> im bặt', 'footsteps -> goes silent', SLATE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Im lặng khi nghe tiếng động gần giúp con dế tránh bị kẻ thù phát hiện.', 'Falling silent on nearby vibrations helps crickets avoid predators.')
        },
        {
          id: 'g2-species',
          label: q('4. Hai loài khác nhịp', '4. Two species differ'),
          prompt: q('Cùng một góc sân trong cùng một đêm, hai loài dế khác nhau lại gáy hai nhịp khác hẳn. Dấu này nói gì?', 'In the same yard on the same night, two cricket species chirp at quite different rates. What does this show?'),
          opts: [
            q('A. Nhiệt độ giữa hai ngọn cỏ cạnh nhau chênh tới mười độ', 'A. Air temperature between two nearby blades differs by ten degrees'),
            q('B. Tiếng gáy của loài dế hoàn toàn không phụ thuộc nhiệt độ', 'B. Cricket chirp rate has nothing to do with temperature at all'),
            q('C. Mỗi loài có nhịp riêng, muốn so phải đếm đúng một loài', 'C. Each species has its own rate, so compare within one species')
          ],
          answer: 2,
          before: function () { return card(nightBox(52, 24, 282, 108) + cricket(126, 100, 0.85) + chirps(130, 78, 4, 5) + cricket(258, 100, 0.85) + chirps(262, 78, 2, 10) + lab(200, 168, 'cùng sân, hai loài khác nhịp', 'same yard, two rates', BLUE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Mỗi loài dế có nhịp gáy đặc trưng, nên số đếm chỉ so được trong cùng một loài.', 'Each species has its own baseline rate, so only compare within one species.')
        },
        {
          id: 'g2-body',
          label: q('5. Thân bằng nhiệt khí', '5. Body matches air'),
          prompt: q('Đo nhiệt độ thân con dế thấy luôn xấp xỉ nhiệt độ không khí xung quanh nó. Dấu này nói gì?', 'Measuring a cricket’s body shows its temperature closely matches the surrounding air. What does this show?'),
          opts: [
            q('A. Dế luôn giữ thân nóng đều khoảng 37 °C như người', 'A. Crickets keep a steady 37 °C body temperature like people'),
            q('B. Dế chỉ sống được khi không khí ngoài trời trên 40 °C', 'B. Crickets only survive when outdoor air exceeds 40 °C'),
            q('C. Dế không tự giữ thân ấm đều, thân ấm hay mát theo môi trường', 'C. Crickets do not keep constant warmth; body follows air')
          ],
          answer: 2,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(178, 98, 1) + thermo(282, 36, 72, 0.58) + lab(200, 168, 'nhiệt thân ≈ nhiệt không khí', 'body temp ≈ air temp', RED, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Vì thân dế ấm hay mát theo không khí nên nhiệt độ môi trường kéo nhịp cơ thay đổi.', 'Because body heat follows the air, ambient temperature drives muscle speed.')
        },
        {
          id: 'g2-smooth',
          label: q('6. Cánh dế cái nhẵn', '6. Smooth female wings'),
          prompt: q('Đôi cánh trước của dế cái nhẵn trơn, không có hàng gờ răng lược như dế trống. Dấu này nói gì?', 'A female cricket’s forewings are smooth, lacking the male’s comb-like ridges. What does this show?'),
          opts: [
            q('A. Dế cái không có bộ phận cọ cánh nên nó không gáy', 'A. Females lack the rubbing ridges, so they do not chirp'),
            q('B. Dế cái dùng miệng để gáy to hơn con dế trống', 'B. Females chirp louder than males using their mouths'),
            q('C. Dế cái không có cánh mà chỉ có hai chân sau dài', 'C. Females have no wings at all, only long hind legs')
          ],
          answer: 0,
          before: function () { return card(nightBox(72, 24, 256, 108) + cricket(200, 98, 1.1, true) + lab(200, 168, 'cánh dế cái nhẵn, không gờ', 'female wing smooth, no ridge', SLATE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Không có hàng gờ cọ cánh nên dế cái không gáy; chỉ dế trống gáy.', 'Without wing ridges females stay silent; only male crickets chirp.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['b8dy-t1', 'b8dy-t2'];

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
  KL.registerWidget('b8-cricket-song/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

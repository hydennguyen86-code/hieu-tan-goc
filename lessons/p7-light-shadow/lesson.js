(function (root) {
  'use strict';
  /* KHTN 7 KNTT Bai 15 "Nang luong anh sang. Tia sang, vung toi". v2: energy, straight path, beam types,
   * umbra/penumbra with a measurable rule, eclipses and tree shadows (descriptive), myth callouts, numeric + classify. */
  var KL = root.KL, T = KL.svg.t;
  var ink = '#172554', edge = '#334155', gold = '#b45309', ray = '#9a3412';

  function bi(vi, en) { return { vi: vi, en: en }; }
  function a(vi, en, fv, fe, correct) {
    return { text: bi(vi, en), feedback: bi(fv, fe), correct: correct === true };
  }
  function q(id, kind, vi, en, options, ev, ee, extra) {
    return Object.assign({ id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(ev, ee) }, extra || {});
  }
  function card(id, vi, en, bv, be) { return { id: id, front: bi(vi, en), back: bi(bv, be) }; }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { fill: fill || ink, weight: 700, size: size }); }
  function line(x1, y1, x2, y2, color, width, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + width + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra || '') + '/>';
  }
  function circle(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function panel(x, y, width, height) {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="12" fill="#fff" stroke="#94a3b8"/>';
  }
  function canvas(w, h, content) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + content + '</svg>';
  }
  function poly(points, fill, opacity) {
    return '<polygon points="' + points.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '"' + (opacity ? ' opacity="' + opacity + '"' : '') + '/>';
  }

  /* source / blocker / screen cross-section used by several figures */
  function diagram(x, width, lampHalf, mid) {
    var middle = mid || 156, source = x + 22, object = x + 114, screen = x + width - 16;
    var ratio = (screen - source) / (object - source);
    var block = 18, lamp = lampHalf || 22;
    var outer = -lamp + ratio * (block + lamp), inner = lamp + ratio * (block - lamp);
    var shapes = '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - outer) +
      ' V' + (middle + outer) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#93c5fd"/>' +
      '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - inner) +
      ' V' + (middle + inner) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#1e293b"/>';
    [-lamp, lamp].forEach(function (s) {
      [-block, block].forEach(function (b) {
        shapes += line(source, middle + s, screen, middle + s + ratio * (b - s), gold, 1.4);
      });
    });
    return shapes + line(source, middle - lamp, source, middle + lamp, gold, 7) +
      line(object, middle - block, object, middle + block, edge, 8) +
      line(screen, middle - outer - 8, screen, middle + outer + 8, edge, 2);
  }

  /* ---------- figures ---------- */
  var hookFigure = {
    svg: canvas(640, 250, panel(8, 10, 624, 232) +
      circle(150, 90, 13, '#fde68a', gold) + line(150, 103, 150, 118, edge, 4) + rect(100, 118, 100, 10, edge, ' rx="3"') +
      rect(380, 84, 190, 22, '#fef9c3', ' stroke="' + gold + '" stroke-width="2" rx="6"') +
      rect(105, 168, 90, 22, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="10"') +
      rect(425, 168, 90, 22, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="10"') +
      rect(30, 200, 580, 8, '#cbd5e1') +
      label(150, 36, 'Đèn bàn nhỏ', 'Small desk lamp', 16) + label(475, 36, 'Đèn tuýp dài', 'Long tube light', 16) +
      label(150, 232, 'Bàn tay cách mặt bàn 10 cm', 'Hand 10 cm above the table', 13) + label(475, 232, 'Bàn tay cách mặt bàn 10 cm', 'Hand 10 cm above the table', 13)),
    alt: bi('Hai bàn tay đặt cách mặt bàn như nhau: một bàn tay dưới đèn bàn nhỏ, một bàn tay dưới đèn tuýp dài.', 'Two hands at the same height above a table: one under a small desk lamp, one under a long tube light.')
  };

  function cardRow(y, off, pass) {
    var out = circle(64, y, 9, '#fde68a', gold);
    [190, 310, 430].forEach(function (x, i) {
      var hy = y + (i === 1 ? off : 0);
      out += rect(x - 6, y - 40, 12, hy - 7 - (y - 40), edge) + rect(x - 6, hy + 7, 12, y + 40 - hy - 7, edge);
    });
    out += line(74, y, pass ? 515 : 304, y, ray, 3);
    out += rect(515, y - 40, 12, 80, pass ? '#fef3c7' : '#e2e8f0', ' stroke="' + edge + '" stroke-width="2"');
    out += pass ? circle(521, y, 7, '#f59e0b') : circle(296, y, 5, '#f59e0b');
    return out;
  }
  var figStraight = {
    svg: canvas(640, 300, panel(8, 8, 624, 284) + cardRow(105, 0, true) + cardRow(238, 20, false) +
      label(580, 103, 'Màn sáng', 'Screen lit', 14) + label(580, 236, 'Màn tối', 'Screen dark', 14) +
      label(320, 30, 'Ba lỗ thẳng hàng thì ánh sáng tới màn', 'Holes in line: light reaches the screen', 14) +
      label(320, 172, 'Lỗ giữa lệch thì bìa đặc chặn chùm', 'Middle hole off: solid card stops the beam', 14)),
    alt: bi('Ở hàng trên, ba tấm bìa có lỗ thẳng hàng nên chùm hẹp tới màn. Ở hàng dưới, lỗ giữa lệch nên chùm bị chặn ở tấm bìa thứ hai.', 'Top row: three cards with holes in line, the narrow beam reaches the screen. Bottom row: the middle hole is off, the beam is stopped at the second card.')
  };

  function beamPanel(x, type) {
    var x0 = x + 26, x1 = x + 196, cy = 120, out = '';
    var offs = [-48, -24, 0, 24, 48];
    function y(off, t) { return cy + (type === 'parallel' ? off : type === 'convergent' ? off * (1 - t / 0.7) : off * t); }
    var top = [], bot = [];
    for (var i = 0; i <= 10; i++) { top.push([x0 + (x1 - x0) * i / 10, y(-48, i / 10)]); bot.unshift([x0 + (x1 - x0) * i / 10, y(48, i / 10)]); }
    out += poly(top.concat(bot), '#fde68a', 0.6);
    offs.forEach(function (o) {
      out += line(x0, y(o, 0), x1, y(o, 1), ray, 1.8);
      var mx = x0 + (x1 - x0) * 0.5, my = y(o, 0.5);
      out += '<path d="M' + (mx - 7) + ' ' + (my - 4) + ' L' + (mx + 3) + ' ' + my + ' L' + (mx - 7) + ' ' + (my + 4) + '" fill="none" stroke="' + ray + '" stroke-width="1.8" transform="rotate(' +
        Math.round(Math.atan2(y(o, 0.55) - y(o, 0.45), (x1 - x0) * 0.1) * 57.3) + ' ' + mx + ' ' + my + ')"/>';
    });
    out += type === 'divergent' ? circle(x0, cy, 8, '#fde68a', gold) : line(x0, cy - 54, x0, cy + 54, gold, 8, ' stroke-linecap="round"');
    if (type === 'convergent') out += circle(x0 + (x1 - x0) * 0.7, cy, 5, '#dc2626');
    return out;
  }
  var figBeams = {
    svg: canvas(700, 262, panel(6, 8, 224, 246) + panel(238, 8, 224, 246) + panel(470, 8, 224, 246) +
      beamPanel(6, 'parallel') + beamPanel(238, 'convergent') + beamPanel(470, 'divergent') +
      label(118, 204, 'Chùm song song', 'Parallel beam', 15) + label(350, 204, 'Chùm hội tụ', 'Convergent beam', 15) + label(582, 204, 'Chùm phân kì', 'Divergent beam', 15)),
    alt: bi('Ba chùm sáng: song song (các tia cách đều nhau), hội tụ (các tia gặp nhau ở một điểm) và phân kì (các tia tỏa ra từ một điểm).', 'Three beams: parallel (rays stay the same distance apart), convergent (rays meet at a point) and divergent (rays spread from a point).')
  };

  var shadowFigure = {
    svg: canvas(640, 330, panel(8, 8, 624, 314) +
      label(320, 34, 'Nguồn rộng tạo vùng nửa tối', 'Wide sources create partial shadow', 20) +
      diagram(113, 385, 10, 190) +
      label(135, 304, 'Nguồn', 'Source', 16) + label(227, 304, 'Vật chắn', 'Blocker', 16) + label(482, 304, 'Màn', 'Screen', 16) +
      label(570, 132, 'Nửa tối', 'Partial', 14, '#1d4ed8') + label(570, 196, 'Tối', 'Full', 14) + label(570, 262, 'Nửa tối', 'Partial', 14, '#1d4ed8')),
    alt: bi('Bốn tia biên đi từ hai đầu nguồn qua hai mép vật chắn. Trên màn, vùng tối nằm giữa hai vùng nửa tối.', 'Four boundary rays run from the ends of the source past the blocker’s edges. On the screen, full shadow lies between two partial shadows.')
  };

  var eclipseFigure = (function () {
    var x0 = 90, x1 = 380, x2 = 560, cy = 140, H = 60, b = 26, r = (x2 - x0) / (x1 - x0);
    var outer = -H + r * (b + H), inner = Math.max(0, H + r * (b - H));
    var s = poly([[x1, cy - b], [x2, cy - outer], [x2, cy + outer], [x1, cy + b]], '#93c5fd', 0.7) +
      poly([[x1, cy - b], [x2, cy - inner], [x2, cy + inner], [x1, cy + b]], '#1e293b', 0.9);
    [[-H, -b], [-H, b], [H, -b], [H, b]].forEach(function (p) { s += line(x0, cy + p[0], x2, cy + p[0] + r * (p[1] - p[0]), gold, 1.2); });
    return {
      svg: canvas(700, 306, panel(8, 8, 684, 290) + s +
        circle(x0, cy, H, '#fde68a', gold) + circle(x1, cy, b, '#94a3b8', edge) + circle(600, cy, 44, '#bfdbfe', '#1d4ed8') +
        label(x0, 236, 'Mặt Trời (nguồn rộng)', 'Sun (wide source)', 15) + label(x1, 236, 'Mặt Trăng', 'Moon', 15) + label(618, 236, 'Trái Đất', 'Earth', 15) +
        label(470, 36, 'Vùng nửa tối cho nhật thực một phần', 'Partial shadow: partial solar eclipse', 14, '#1d4ed8') +
        label(470, 276, 'Vùng tối (rất nhỏ) cho nhật thực toàn phần', 'Full shadow (tiny): total solar eclipse', 14) +
        label(170, 44, 'Không theo tỉ lệ', 'Not to scale', 13, edge)),
      alt: bi('Mặt Trời là nguồn rộng, Mặt Trăng là vật chắn, Trái Đất là màn. Vùng nửa tối rộng, vùng tối rất nhỏ chạm tới Trái Đất. Hình không theo tỉ lệ.', 'The Sun is a wide source, the Moon is the blocker and the Earth is the screen. A broad partial shadow and a tiny full shadow reach the Earth. Not to scale.')
    };
  })();

  function treePanel(px, elevDeg, lbVi, lbEn) {
    var gy = 205, top = 125, hgt = gy - top, len = hgt / Math.tan(elevDeg * Math.PI / 180), tx = px + 90;
    var tipX = tx + len, k = (gy - 40) / hgt, sunX = tipX - len * k, sunY = gy - hgt * k;
    sunY = Math.max(sunY, 34);
    var kk = (gy - sunY) / hgt; sunX = tipX - len * kk;
    return line(px, gy, px + 300, gy, '#94a3b8', 3) + line(sunX, sunY, tipX, gy, '#f59e0b', 1.8, ' stroke-dasharray="5 4"') +
      line(tx, gy, tx + len, gy, '#1e293b', 7) + rect(tx - 4, top, 8, hgt, '#78350f') + circle(tx, top - 12, 22, '#4d7c0f') +
      circle(sunX, sunY, 14, '#fde68a', gold) + label(px + 150, 244, lbVi, lbEn, 14);
  }
  var treeFigure = {
    svg: canvas(700, 280, panel(8, 8, 342, 264) + panel(358, 8, 334, 264) + treePanel(26, 62, 'Lúc trưa Mặt Trời cao, bóng ngắn', 'Noon: Sun high, short shadow') +
      treePanel(372, 30, 'Lúc chiều Mặt Trời thấp, bóng dài', 'Afternoon: Sun low, long shadow')),
    alt: bi('Hai cây giống nhau. Trưa Mặt Trời cao, bóng ngắn. Chiều Mặt Trời thấp, bóng dài hơn nhiều.', 'Two identical trees. At noon the Sun is high and the shadow is short. In the afternoon the Sun is low and the shadow is much longer.')
  };

  var overview = {
    svg: canvas(700, 300, panel(8, 10, 220, 280) + panel(240, 10, 220, 280) + panel(472, 10, 220, 280) +
      label(118, 40, 'Ánh sáng đi thẳng', 'Light travels straight', 16) +
      line(34, 110, 200, 110, ray, 2) + line(34, 140, 200, 140, ray, 2) + line(34, 170, 200, 170, ray, 2) + line(34, 95, 34, 185, gold, 7) +
      '<path d="M120 105l8 5-8 5m0 20l8 5-8 5m0 20l8 5-8 5" fill="none" stroke="' + ray + '" stroke-width="2"/>' +
      label(118, 224, 'Tia chỉ hướng đi', 'Ray: direction', 14) + label(118, 256, 'Chùm có bề rộng', 'Beam: has width', 14) +
      label(350, 40, 'Vật chắn tạo bóng', 'A blocker casts a shadow', 16) + diagram(240, 220) +
      label(350, 256, 'Tối giữa, nửa tối hai bên', 'Dark centre, partial sides', 14) +
      label(582, 40, 'Ánh sáng mang năng lượng', 'Light carries energy', 16) +
      circle(510, 130, 16, '#fde68a', gold) + line(530, 120, 590, 100, ray, 2) + line(530, 130, 590, 130, ray, 2) + line(530, 140, 590, 160, ray, 2) +
      rect(596, 80, 70, 52, '#1e3a8a', ' rx="4"') + rect(596, 152, 70, 40, '#0f172a', ' rx="3"') +
      label(582, 224, 'Pin ra điện, bìa đen nóng', 'Panel: electricity. Black card: warmth', 14)),
    alt: bi('Ba nhóm ý: ánh sáng đi thẳng (tia và chùm), vật chắn tạo vùng tối và nửa tối, ánh sáng mang năng lượng tới pin và bìa đen.', 'Three ideas: light travels straight (rays and beams), a blocker makes full and partial shadow, and light carries energy to a panel and a black card.')
  };

  KL.registerLesson({
    id: 'p7-light-shadow', version: 2, minutes: 34,
    summary: bi('Vì sao bóng có khi viền sắc, có khi mờ? Con tự đo bóng và tìm ra quy luật từ những tia sáng đi thẳng.', 'Why do some shadows have sharp edges while others are soft? Measure shadows and find the rule from straight rays of light.'),
    terms: [bi('nguồn sáng', 'light source'), bi('năng lượng ánh sáng', 'light energy'), bi('tia sáng', 'light ray'),
      bi('chùm sáng', 'light beam'), bi('chùm song song', 'parallel beam'), bi('chùm hội tụ', 'convergent beam'), bi('chùm phân kì', 'divergent beam'),
      bi('vùng tối', 'umbra (full shadow)'), bi('vùng nửa tối', 'penumbra (partial shadow)'), bi('nhật thực', 'solar eclipse'), bi('nguyệt thực', 'lunar eclipse')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Tia sáng và vùng tối, phần 1', en: 'Light rays and shadows, part 1' },
        url: 'https://www.youtube.com/watch?v=a18y7VbjyzI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Tia sáng và vùng tối, phần 2', en: 'Light rays and shadows, part 2' },
        url: 'https://www.youtube.com/watch?v=kZvI2X7rXU0' },
      { kind: 'video', lang: 'en', source: 'ThinkTac', verified: '2026-11-30',
        title: { vi: 'Vùng tối và vùng nửa tối', en: 'Umbra and penumbra' },
        url: 'https://www.youtube.com/watch?v=rgzCJMITswA' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: bi('Nhật thực và nguyệt thực giải thích bằng bóng', 'Solar and lunar eclipse explained with shadows (Vietnamese)'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('nhật thực toàn phần một phần vùng tối nửa tối giải thích lớp 7') }
    ],
    steps: {
      hook: {
        scenario: bi('Con giơ bàn tay dưới đèn bàn nhỏ, bóng trên mặt bàn có viền rõ nét. Rồi con giơ đúng bàn tay ấy, ở đúng độ cao ấy, dưới một đèn tuýp dài.', 'You hold a hand under a small desk lamp and the shadow on the table has a clear edge. Then you hold the same hand at the same height under a long tube light.'),
        figure: hookFigure,
        prompt: bi('Viền bóng bàn tay sẽ ra sao khi đổi sang đèn tuýp?', 'What will the edge of the hand’s shadow look like under the tube light?'),
        options: [{ text: bi('Viền bóng mờ đi', 'The edge gets blurry') },
          { text: bi('Viền bóng sắc hơn', 'The edge gets sharper') },
          { text: bi('Viền bóng giữ nguyên', 'The edge stays the same') }],
        answer: 0,
        reveal: bi('Đèn tuýp là nguồn rộng. Chỗ gần viền bóng chỉ bị che một phần của đèn nên vẫn nhận ánh sáng, và viền thành một dải mờ. Con sẽ tự đo dải ấy ở bước sau.', 'The tube is a wide source. Spots near the edge of the shadow are hidden from only part of the tube, so they still get light and the edge becomes a soft band. You will measure that band next.')
      },
      explore: {
        intro: bi('Bốn phần thí nghiệm, mỗi phần đổi một thứ. Phần 1 và 2 cho con thấy ánh sáng đi thế nào. Phần 3 nói về bóng, con hãy đọc các số đo. Phần 4 nói về năng lượng.', 'Four parts, each changing one thing. Parts 1 and 2 show how light travels. Part 3 is about shadows: read the measurements. Part 4 is about energy.'),
        widget: 'p7-light-shadow/shadow-lab',
        tasks: [
          { id: 'straight', auto: true, text: bi('Ở phần 1, con dời lỗ của bìa 2. Hãy tìm lúc chùm hẹp tới màn và lúc nó bị chặn.', 'Part 1: move the hole of card 2. Find when the narrow beam reaches the screen and when it is stopped.') },
          { id: 'beams', auto: true, text: bi('Ở phần 2, con xem cả ba loại chùm. Chùm nào thu hẹp dần, chùm nào mở rộng dần?', 'Part 2: view all three beams. Which one narrows, which one widens?') },
          { id: 'compare-source', auto: true, text: bi('Ở phần 3, con so rìa bóng của nguồn điểm (0 cm) với nguồn rộng.', 'Part 3: compare the shadow edge for a point source (0 cm) with a wide source.') },
          { id: 'compare-screen', auto: true, text: bi('Cũng ở phần 3, con giữ nguồn rộng rồi dời màn gần, sau đó dời xa. Ghi lại bề rộng mỗi dải nửa tối.', 'Part 3: keep the source wide and move the screen near, then far. Note the width of each partial-shadow band.') },
          { id: 'energy', auto: true, text: bi('Ở phần 4, con bật đèn rồi đặt tấm chắn. Điều gì xảy ra với quạt và bìa đen?', 'Part 4: switch the lamp on, then put in the shield. What happens to the fan and the black card?') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: bi('Ở phần 1, chùm hẹp chỉ tới màn khi ba lỗ nằm trên một đường thẳng. Lệch lỗ giữa một chút là bìa đặc chặn ngay. Vệt nắng qua khe cửa cũng là một vệt thẳng. Từ các quan sát ấy, ta thấy trong không khí ánh sáng truyền theo đường thẳng.', 'In part 1 the narrow beam reached the screen only when the three holes were on one straight line. Move the middle hole a little and solid card stops it. A sunbeam through a door gap is also a straight streak. So in air, light travels in straight lines.') },
          Object.assign({ type: 'figure' }, figStraight),
          { type: 'chain', title: bi('Từ đường thẳng đến tia và chùm', 'From straight lines to rays and beams'), items: [
            bi('Vì ánh sáng đi thẳng, ta vẽ đường đi của nó bằng một đường thẳng có mũi tên. Đó là **tia sáng**. Tia là nét vẽ để theo dõi hướng, không phải sợi dây thật.', 'Because light goes straight, we draw its path as a straight line with an arrow. That is a **light ray**. A ray is a drawn line to follow direction, not a real thread.'),
            bi('Nhưng đèn pin không phát ra một sợi mảnh. Nó phát ra cả **chùm sáng**, có bề rộng, gồm vô số tia. Khi vẽ, ta chỉ chọn vài tia đại diện.', 'But a flashlight does not send out one thin thread. It sends a whole **beam** with width, made of countless rays. In a drawing we pick a few sample rays.'),
            bi('Chùm **song song** có các tia không gặp nhau, và chùm giữ nguyên bề rộng. Nắng Mặt Trời tới mặt đất gần như thế.', 'A **parallel** beam: the rays never meet and the beam keeps its width. Sunlight arriving on the ground is almost like this.'),
            bi('Chùm **hội tụ** có các tia gặp nhau ở một điểm, như kính lúp gom nắng thành chấm nhỏ. Chùm **phân kì** có các tia tỏa ra từ một điểm, như ánh sáng một bóng đèn nhỏ.', 'A **convergent** beam: the rays meet at one point, like a magnifying glass gathering sunlight into a small spot. A **divergent** beam: the rays spread out from one point, like light from a small bulb.'),
            bi('Dù loại chùm nào, mỗi tia vẫn là đường thẳng. Chỉ khác ở cách các tia xếp cạnh nhau.', 'Whatever the beam, each ray is still a straight line. Only how the rays sit next to each other differs.')
          ] },
          Object.assign({ type: 'figure' }, figBeams),
          { type: 'callout', kind: 'myth', text: bi('Có bạn nghĩ rằng ánh sáng chỉ có ở mấy nét con vẽ. Không phải vậy. Ánh sáng lấp đầy cả chùm, còn tia chỉ là vài nét đại diện giúp đọc hướng đi. Rọi đèn pin lên tường, con thấy một mảng sáng liền, không phải vài chấm.', 'Myth: light exists only along the few lines you draw. Not true. Light fills the whole beam; rays are just a few sample lines to read direction. Shine a flashlight on a wall and you see one lit patch, not a few dots.') },
          { type: 'chain', title: bi('Theo tia để giải thích bóng', 'Follow rays to explain shadows'), items: [
            bi('Vật **đục** (gỗ, bìa, tường) không cho ánh sáng đi qua. Vật **trong suốt** (kính trong, nước trong) cho đi qua gần hết. Vật **mờ** chỉ cho qua một phần. Ánh sáng không uốn quanh vật đục, nên sau vật đục có chỗ mất đường sáng.', 'An **opaque** object (wood, card, wall) lets no light through; a **transparent** one (clear glass, clear water) lets almost all through; a **translucent** one lets some through. Light does not bend round an opaque object, so some paths behind it are lost.'),
            bi('Muốn biết một điểm P trên màn sáng hay tối, hãy hỏi rằng nếu đứng ở P nhìn về nguồn, ta còn thấy phần nào của nguồn?', 'To decide whether a screen point P is lit or dark, ask: standing at P and looking at the source, which part of the source can I still see?'),
            bi('Nếu thấy cả nguồn, P sáng đầy đủ. Nếu vật chắn che cả nguồn, mọi đường sáng tới P bị chặn, và P ở **vùng tối**.', 'If I see the whole source, P is fully lit. If the blocker hides the whole source, every light path to P is cut: P is in **full shadow** (umbra).'),
            bi('Nếu vật chắn chỉ che một phần nguồn, phần còn lại vẫn gửi ánh sáng tới P. Khi đó P ở **vùng nửa tối**, sáng hơn vùng tối và tối hơn chỗ sáng đầy đủ.', 'If the blocker hides only part of the source, the rest still sends light to P: P is in **partial shadow** (penumbra), brighter than full shadow and darker than fully lit ground.'),
            bi('Nguồn điểm không có "một phần", vì từ mỗi chỗ trên màn, nguồn hoặc bị che hoặc không. Vì vậy chỉ nguồn có bề rộng mới tạo vùng nửa tối.', 'A point source has no "part": from each screen position it is either hidden or visible. So only a source with width makes partial shadow.')
          ] },
          Object.assign({ type: 'figure' }, shadowFigure),
          { type: 'callout', kind: 'model', text: bi('Hình là một mặt cắt. Vật chắn không cho ánh sáng đi qua. Ta chỉ xét ánh sáng trực tiếp của một nguồn và bỏ qua ánh sáng hắt từ tường. Màu xanh nhạt chỉ đánh dấu vùng nửa tối; bóng thật thường chuyển độ sáng dần.', 'The diagram is a cross-section. The blocker lets no light through. We count only direct light from one source and ignore light bouncing off walls. Blue marks partial shadow; real brightness usually changes gradually.') },
          { type: 'check', question: q('c-source', 'explain', 'Từ điểm P trên màn, vật chắn che đúng một nửa nguồn rộng. Tại P có ánh sáng thế nào?', 'From screen point P, the blocker hides exactly half of a wide source. What is it like at P?', [
            a('P vẫn nhận ánh sáng trực tiếp từ nửa nguồn còn lộ', 'P still gets direct light from the visible half of the source', 'Đúng vì đường sáng từ nửa nguồn lộ ra không bị chặn, nên P thuộc vùng nửa tối.', 'Right: paths from the visible half are not blocked, so P is in partial shadow.', true),
            a('P tối hẳn, vì chỉ cần che một phần là mất hết ánh sáng', 'P is fully dark, because hiding any part removes all the light', 'Mỗi phần của nguồn gửi ánh sáng riêng. Che nửa này không làm mất ánh sáng của nửa kia, như phần 3 của thí nghiệm cho thấy.', 'Each part of the source sends its own light. Hiding one half does not remove the other half’s light, as part 3 of the lab showed.'),
            a('P sáng bằng chỗ không bị chắn, vì nguồn rộng vẫn đủ sáng', 'P is as bright as unshaded ground, because a wide source is bright enough', 'Một nửa nguồn bị che thì ánh sáng tới P ít hơn chỗ thấy cả nguồn. Trên màn thí nghiệm, vùng nửa tối đậm hơn vùng sáng.', 'With half the source hidden, P gets less light than a spot that sees all of it. On the lab screen the partial shadow is darker than the lit area.')
          ], 'P thuộc vùng nửa tối vì một phần nguồn vẫn có đường sáng tới P.', 'P is in partial shadow because light from part of the source can still reach it.') },
          { type: 'chain', title: bi('Vì sao dải nửa tối rộng ra khi màn xa?', 'Why does partial shadow widen when the screen moves away?'), items: [
            bi('Mỗi dải nửa tối bị giới hạn bởi hai tia biên. Một tia đi từ mép này của nguồn, tia kia đi từ mép còn lại, và cả hai cùng sát mép vật chắn.', 'Each partial-shadow band is bounded by two edge rays: one from one end of the source, one from the other end, both grazing the blocker’s edge.'),
            bi('Hai tia ấy rời mép vật chắn ở cùng một chỗ rồi tách xa nhau đều đặn, vì ánh sáng đi thẳng.', 'The two rays leave the blocker’s edge at the same spot and then spread apart steadily, because light goes straight.'),
            bi('Đi xa gấp đôi thì hai tia cách nhau gấp đôi. Vậy dải nửa tối rộng tỉ lệ với khoảng cách từ vật chắn tới màn.', 'Twice as far, twice as far apart. So the band’s width is proportional to the blocker-to-screen distance.'),
            bi('Nguồn rộng gấp đôi thì dải rộng gấp đôi, còn dời đèn ra xa vật chắn thì dải hẹp lại. **Mở rộng (không bắt buộc).** Với các tam giác đồng dạng, bề rộng dải = bề rộng nguồn × (vật chắn–màn) ÷ (nguồn–vật chắn), khi vẫn còn vùng tối.', 'A source twice as wide gives a band twice as wide; moving the lamp farther from the blocker narrows it. **Extension (optional):** using similar triangles, band width = source width × (blocker-to-screen) ÷ (source-to-blocker), as long as a full shadow remains.')
          ] },
          { type: 'callout', kind: 'myth', text: bi('Có bạn nghĩ rằng rìa bóng mờ là vì ánh sáng yếu. Nhưng trong thí nghiệm, độ sáng của nguồn không hề đổi mà rìa vẫn đổi khi con đổi bề rộng nguồn. Bóng mờ vì nguồn có bề rộng. Mặt Trời rất sáng, vậy mà bóng ngoài nắng vẫn hơi mờ ở rìa, nhất là bóng ở xa vật.', 'Myth: a shadow edge is soft because the light is weak. In the lab the source’s brightness never changed, yet the edge changed when you changed the source width. Shadows are soft because the source has width. The Sun is very bright, yet outdoor shadows are slightly soft at the edge, especially far from the object.') },
          { type: 'check', question: q('c-band', 'predict', 'Giữ nguyên nguồn rộng và vật chắn, rồi tăng khoảng cách từ vật chắn tới màn lên gấp đôi. Mỗi dải nửa tối sẽ thế nào?', 'Keep the wide source and blocker fixed and double the distance from the blocker to the screen. What happens to each partial-shadow band?', [
            a('Hẹp lại, vì ánh sáng tới màn xa thì yếu đi', 'It narrows, because light is weaker at a far screen', 'Độ yếu của ánh sáng không quyết định bề rộng dải. Hãy nhìn khoảng cách giữa hai tia biên ở phần 3.', 'Weaker light does not set the band’s width. Look at the gap between the two edge rays in part 3.'),
            a('Rộng gấp đôi, vì hai tia biên tách đều', 'It is twice as wide, because the two edge rays spread steadily', 'Đúng vì xa gấp đôi thì hai tia biên cách nhau gấp đôi.', 'Right: twice as far means the edge rays are twice as far apart.', true),
            a('Giữ nguyên, vì nguồn vẫn rộng như cũ', 'It stays the same, because the source is as wide as before', 'Nguồn không đổi nhưng màn cắt hai tia biên ở chỗ khác. Thử kéo thanh trượt vật chắn–màn để thấy số đo đổi.', 'The source is the same, but the screen cuts the two edge rays at another place. Drag the blocker-to-screen slider and watch the reading change.')
          ], 'Dải nửa tối rộng tỉ lệ với khoảng cách từ vật chắn tới màn.', 'Band width is proportional to the blocker-to-screen distance.') },
          { type: 'chain', title: bi('Ánh sáng mang năng lượng', 'Light carries energy'), items: [
            bi('Ở phần 4, đèn bật mà không có tấm chắn thì quạt quay và bìa đen ấm lên. Có tấm chắn thì cả hai đứng yên. Vậy có thứ gì đó truyền từ đèn tới, và đó là **năng lượng ánh sáng**.', 'In part 4, with the lamp on and no shield, the fan turned and the black card warmed. With the shield, neither changed. So something travels from the lamp: **light energy**.'),
            bi('Vật hấp thụ ánh sáng thì nhận năng lượng và nóng lên. Bìa đen hấp thụ nhiều ánh sáng nên ấm lên rõ hơn bìa trắng.', 'An object that absorbs light gains energy and warms up. Black card absorbs more light than white card, so it warms more.'),
            bi('Pin mặt trời biến một phần năng lượng ánh sáng thành điện năng, đủ cho quạt nhỏ quay. Ít ánh sáng thì ít điện.', 'A solar panel turns part of the light energy into electrical energy, enough for a small fan. Less light, less electricity.'),
            bi('Che ánh sáng là cắt đường truyền năng lượng. Vì thế chỗ trong bóng ít nóng hơn chỗ nắng.', 'Blocking the light cuts the energy’s path. That is why a spot in shadow stays cooler than a sunny spot.')
          ] },
          { type: 'callout', kind: 'real', text: bi('Máy nước nóng năng lượng mặt trời trên mái nhà dùng ống màu tối hấp thụ nắng để làm nóng nước. Tấm pin mặt trời thì biến nắng thành điện. Cả hai đều lấy năng lượng từ ánh sáng.', 'A rooftop solar water heater uses dark tubes that absorb sunlight to heat the water. A solar panel turns sunlight into electricity. Both take their energy from light.') }
        ]
      },
      summary: {
        figure: overview,
        keyPoints: [
          bi('Trong không khí, ánh sáng truyền thẳng. Tia sáng là nét vẽ chỉ hướng; chùm sáng có bề rộng và có thể song song, hội tụ hoặc phân kì.', 'In air, light travels straight. A ray is a drawn line showing direction; a beam has width and can be parallel, convergent or divergent.'),
          bi('Ánh sáng mang năng lượng. Năng lượng ấy làm vật hấp thụ nóng lên, và pin mặt trời có thể biến nó thành điện.', 'Light carries energy: it warms what absorbs it and can become electricity in a solar panel.'),
          bi('Một điểm ở vùng tối khi vật chắn che toàn bộ nguồn; che một phần nguồn thì ở vùng nửa tối.', 'A point is in full shadow when the blocker hides the whole source; hiding only part of it gives partial shadow.'),
          bi('Nguồn điểm cho bóng sắc. Nguồn rộng cho dải nửa tối, và dải ấy rộng ra khi màn xa vật chắn hơn hoặc khi nguồn rộng hơn.', 'A point source gives a sharp shadow. A wide source gives a penumbra that widens with a farther screen and a wider source.'),
          bi('Nhật thực, nguyệt thực và bóng cây dài ngắn trong ngày đều là bóng của một vật chắn và giải thích được bằng tia sáng đi thẳng.', 'Eclipses and the changing length of a tree’s shadow are all shadows of a blocker and follow from straight rays.')
        ],
        links: [{ lesson: 'p7-reflection', note: bi('Bài sau, tia sáng chạm gương rồi đổi hướng. Ta vẫn dùng đúng mô hình tia thẳng của bài này.', 'In the next lesson a ray hits a mirror and changes direction. We keep using this lesson’s straight-ray model.') }]
      },
      practice: {
        questions: [
          q('p-beam', 'find-error', 'Nam vẽ ba tia đại diện cho chùm đèn pin rồi nói rằng ánh sáng chỉ có ở ba nét đó. Con góp ý gì cho Nam?', 'Nam draws three sample rays for a flashlight beam and says light exists only along those three lines. What would you tell Nam?', [
            a('Ba nét chỉ là mẫu, khoảng giữa vẫn sáng', 'The lines only sample the direction; the space between them is lit too', 'Đúng vì tia chỉ là nét đại diện; cả chùm đều có ánh sáng, như vệt sáng liền trên tường.', 'Right: rays are just samples; the whole beam carries light, like the continuous patch on a wall.', true),
            a('Nam đúng, vì trên tường chỉ hiện ba chấm sáng', 'Nam is right, the wall can only show three bright dots', 'Rọi đèn pin lên tường là thấy một mảng sáng liền, không phải ba chấm. Số nét vẽ không bằng số chỗ có ánh sáng.', 'Shine a flashlight on a wall and you see one lit patch, not three dots. The number of lines drawn is not the number of lit places.'),
            a('Ba nét nghĩa là chiếc đèn pin này có đúng ba nguồn sáng', 'Three lines mean this flashlight has exactly three sources', 'Một nguồn sáng phát ánh sáng theo nhiều hướng. Số nét vẽ không phải số nguồn sáng.', 'One source sends light in many directions. The number of lines is not the number of sources.')
          ], 'Tia đại diện chỉ giúp theo dõi hướng truyền; không đếm được chỗ có ánh sáng.', 'Sample rays help track direction; they do not count where light exists.'),
          q('p-point', 'what-if', 'Giữ vật chắn và màn, thay nguồn rộng bằng nguồn điểm đặt ở giữa nguồn cũ. Rìa bóng ra sao?', 'Keep the blocker and screen, and replace the wide source with a point source at its centre. What happens to the edge?', [
            a('Hết dải nửa tối, rìa bóng sắc', 'The partial-shadow band is gone and the edge is sharp', 'Đúng vì từ mỗi chỗ trên màn, điểm nguồn hoặc bị che hoặc không, nên không còn "một phần nguồn".', 'Right: from each screen spot the point is either hidden or visible, so there is no "part of the source".', true),
            a('Dải nửa tối rộng thêm vì nguồn nhỏ đi', 'The partial-shadow band gets wider because the source is smaller', 'Dải nửa tối cần nguồn có bề rộng. Trong thí nghiệm, kéo bề rộng nguồn về 0 thì dải co lại thành 0.', 'Partial shadow needs a source with width. In the lab, sliding the width to 0 shrinks the band to 0.'),
            a('Bóng biến mất vì nguồn quá nhỏ để chiếu tới', 'The shadow disappears because the source is too small to reach', 'Vật chắn vẫn ở chỗ cũ và vẫn chặn các tia từ điểm nguồn đi thẳng qua nó. Bóng vẫn còn.', 'The blocker is still there and still stops the rays that go straight from the point past it. The shadow remains.')
          ], 'Với nguồn điểm, một điểm trên màn hoặc nhận hoặc không nhận ánh sáng trực tiếp.', 'With a point source, a screen point either gets direct light or does not.'),
          q('p-screen', 'predict', 'Giữ nguồn rộng, vật chắn và màn đứng yên. Dời đèn ra xa vật chắn hơn. Mỗi dải nửa tối thế nào?', 'Keep the wide source, blocker and screen where they are, and move the lamp farther from the blocker. What happens to each partial-shadow band?', [
            a('Hẹp lại, vì từ xa nguồn trông nhỏ hơn', 'It narrows, because the source looks smaller from far away', 'Đúng vì đèn càng xa thì từ vật chắn nhìn về nguồn, nguồn trông càng nhỏ, nên dải nửa tối hẹp lại.', 'Right: the farther the lamp, the smaller the source looks from the blocker, so the penumbra narrows.', true),
            a('Rộng ra, vì đèn xa thì các tia tách nhau nhiều hơn', 'It widens, because rays from a far lamp spread apart more', 'Đèn càng xa thì các tia từ hai đầu nguồn tới mép vật chắn càng gần song song, nên dải hẹp lại. Thử kéo thanh trượt nguồn–vật chắn.', 'The farther the lamp, the closer to parallel the rays from the two ends are, so the band narrows. Try the source-to-blocker slider.'),
            a('Không đổi, vì màn đứng yên', 'It stays the same, because the screen has not moved', 'Màn đứng yên nhưng góc giữa hai tia biên đổi, nên chúng cắt màn ở chỗ khác. Số đo ở phần 3 đổi theo.', 'The screen stays put but the angle between the two edge rays changes, so they cut the screen elsewhere. The part 3 readout changes.')
          ], 'Dời đèn ra xa vật chắn làm dải nửa tối hẹp lại.', 'Moving the lamp away from the blocker narrows the partial shadow.'),
          q('p-dark', 'explain', 'Khi nào điểm P nằm trong vùng tối của một nguồn rộng duy nhất?', 'When is point P in full shadow from one wide light source?', [
            a('Khi từ P không còn thấy phần nào của nguồn', 'When no part of the source can be seen from P', 'Đúng vì không còn đường sáng trực tiếp nào từ nguồn tới P.', 'Right: no direct light path from the source reaches P.', true),
            a('Khi từ P chỉ còn thấy một nửa của nguồn', 'When only half of the source can be seen from P', 'Còn thấy một nửa nguồn tức còn đường sáng trực tiếp tới P, nên P ở vùng nửa tối.', 'Seeing half the source means direct light still reaches P, so P is in partial shadow.'),
            a('Khi P nằm ngay sau vật chắn, bất kể P thấy được gì của nguồn', 'When P is right behind the blocker, whatever it sees of the source', 'Nằm sau vật chắn chưa đủ, vì chỗ ấy có thể vẫn thấy một phần nguồn. Phải xét xem từ P nhìn thấy gì.', 'Being behind the blocker is not enough: the spot may still see part of the source. What matters is what P can see.')
          ], 'Vùng tối là nơi vật chắn chặn mọi đường ánh sáng trực tiếp từ nguồn.', 'Full shadow is where the blocker stops every direct light path from the source.'),
          q('p-energy', 'explain', 'Hai tấm bìa giống nhau để trong một phòng. Một tấm được rọi đèn, và sau ít phút tấm đó ấm hơn tấm kia. Quan sát này ủng hộ điều gì?', 'Two matching cards sit in the same room. A lamp shines on one, and a few minutes later it is warmer than the other. What does this support?', [
            a('Ánh sáng đã truyền năng lượng cho tấm bìa', 'Light transferred energy to the card', 'Đúng vì hai tấm khác nhau chỉ ở chỗ có ánh sáng tới, nên năng lượng ấm lên đến từ ánh sáng hấp thụ.', 'Right: the cards differ only in whether light reaches them, so the warmth comes from absorbed light.', true),
            a('Tấm bìa tự nóng lên nếu để trong phòng đủ lâu', 'A card warms up by itself if left in a room long enough', 'Tấm bìa kia cũng ở trong phòng đó mà không ấm hơn. Khác biệt duy nhất là có ánh sáng rọi vào.', 'The other card sat in the same room and did not warm. The only difference is the light on it.'),
            a('Ánh sáng chỉ giúp ta nhìn thấy bìa, không truyền năng lượng', 'Light only lets us see the card and carries no energy', 'Nếu ánh sáng không mang năng lượng thì bìa không ấm lên. Pin mặt trời tạo điện từ ánh sáng cũng cho thấy điều đó.', 'If light carried no energy the card would not warm up. A solar panel making electricity from light shows it too.')
          ], 'Ánh sáng mang năng lượng; năng lượng hấp thụ làm vật ấm lên.', 'Light carries energy; absorbed energy warms the object.'),
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: bi('Mỗi vật sau cho ánh sáng đi qua thế nào?', 'How much light does each object let through?'),
            buckets: [{ id: 'clear', label: bi('Cho qua gần hết', 'Lets almost all through') }, { id: 'some', label: bi('Cho qua một phần', 'Lets some through') }, { id: 'none', label: bi('Không cho qua', 'Lets none through') }],
            items: [
              { text: bi('Kính cửa sổ trong', 'Clear window glass'), bucket: 'clear', feedback: bi('Nhìn rõ cảnh bên ngoài nghĩa là gần hết ánh sáng đi thẳng qua kính.', 'Seeing the scene outside clearly means almost all the light goes straight through.') },
              { text: bi('Nước trong ly', 'Clear water in a glass'), bucket: 'clear', feedback: bi('Ta nhìn xuyên qua nước trong thấy đáy ly, tức ánh sáng đi qua gần hết.', 'We see the bottom of the glass through clear water, so almost all light passes.') },
              { text: bi('Giấy can (giấy bóng mờ)', 'Tracing paper'), bucket: 'some', feedback: bi('Có ánh sáng lọt qua nhưng hình phía sau nhòe, nên chỉ một phần ánh sáng đi qua.', 'Some light gets through but the view behind is blurred: only part passes.') },
              { text: bi('Kính nhám cửa phòng tắm', 'Frosted bathroom glass'), bucket: 'some', feedback: bi('Phòng vẫn sáng nhưng không nhìn rõ người bên trong, nên đây là vật mờ.', 'The room stays bright but you cannot see a person clearly: it is translucent.') },
              { text: bi('Tấm gỗ', 'A wooden board'), bucket: 'none', feedback: bi('Đặt tấm gỗ trước đèn pin thì phía sau tối, nên gỗ là vật đục.', 'Put a board in front of a flashlight and the far side is dark: wood is opaque.') },
              { text: bi('Bìa các tông', 'Cardboard'), bucket: 'none', feedback: bi('Bìa các tông chặn gần hết ánh sáng; thí nghiệm ba lỗ cũng dùng tính chất này.', 'Cardboard stops nearly all light; the three-hole experiment relies on this.') }
            ],
            explain: bi('Vật trong suốt cho ánh sáng đi qua gần hết, vật mờ cho qua một phần, vật đục không cho qua.', 'A transparent object passes almost all light, a translucent one passes some, an opaque one passes none.') },
          q('p-band', 'what-if', 'Giữ nguyên vị trí vật chắn và màn, thay đèn tuýp bằng một đèn tuýp dài gấp đôi, cùng độ sáng. Mỗi dải nửa tối thế nào?', 'Keep the blocker and screen where they are and swap the tube light for one twice as long with the same brightness. What happens to each partial-shadow band?', [
            a('Rộng hơn, vì hai tia biên xuất phát xa nhau hơn', 'It gets wider, because the two edge rays start farther apart', 'Đúng vì nguồn rộng hơn thì hai tia biên từ hai đầu nguồn tách nhau nhiều hơn, dải nửa tối rộng ra.', 'Right: a wider source means the edge rays from its two ends spread farther apart, so the penumbra widens.', true),
            a('Hẹp lại, vì đèn dài thì ánh sáng đều hơn', 'It narrows, because a longer tube gives more even light', 'Độ đều của ánh sáng không quyết định bề rộng dải. Trong thí nghiệm, kéo rộng nguồn là dải rộng ra.', 'How even the light is does not set the band width. In the lab, widening the source widened the band.'),
            a('Không đổi, vì độ sáng đèn vẫn như cũ', 'It stays the same, because the brightness is unchanged', 'Độ sáng giữ nguyên nhưng bề rộng nguồn đổi, mà rìa bóng phụ thuộc bề rộng nguồn chứ không phải độ sáng.', 'Brightness is unchanged but the source width changed, and the edge depends on width, not brightness.')
          ], 'Nguồn càng rộng thì dải nửa tối càng rộng.', 'The wider the source, the wider the penumbra.'),
          { id: 'p-height', type: 'numeric', kind: 'compute',
            prompt: bi('(Mở rộng, không bắt buộc) Một đèn rất nhỏ đặt cách một tấm bìa cao 10 cm là 20 cm. Tường nằm sau tấm bìa, cách tấm bìa 40 cm. Bóng của tấm bìa trên tường cao bao nhiêu cm?', '(Extension, optional) A tiny lamp is 20 cm from a card 10 cm tall. The wall is 40 cm behind the card. How tall is the card’s shadow on the wall, in cm?'),
            answer: 30, tolerance: 0, unit: bi('cm', 'cm'),
            commonErrors: [
              { value: 10, feedback: bi('Bóng cao bằng vật chỉ khi các tia song song. Ở đây các tia từ đèn nhỏ tỏa ra nên bóng lớn hơn vật.', 'A shadow equals the object only for parallel rays. Here the rays spread from a small lamp, so the shadow is bigger.') },
              { value: 20, feedback: bi('Con mới nhân 10 với 40 ÷ 20. Hãy tính tỉ số cả đoạn từ đèn tới tường (60 cm) so với đoạn từ đèn tới bìa (20 cm).', 'You multiplied 10 by 40 ÷ 20 only. Compare the whole lamp-to-wall length (60 cm) with the lamp-to-card length (20 cm).') },
              { value: 50, feedback: bi('Con đã cộng 40 vào 10. Bóng lớn lên theo tỉ số, không phải cộng thêm khoảng cách.', 'You added 40 to 10. A shadow grows by a ratio, not by adding the distance.') }
            ],
            wrongFeedback: bi('Vẽ tia từ đèn qua mép trên tấm bìa tới tường. Tỉ số chiều cao bằng tỉ số khoảng cách tính từ đèn.', 'Draw the ray from the lamp past the top of the card to the wall. Heights scale like distances measured from the lamp.'),
            explain: bi('Tường cách đèn 20 + 40 = 60 cm, gấp 3 lần khoảng đèn–bìa, nên bóng cao 10 × 3 = 30 cm.', 'The wall is 20 + 40 = 60 cm from the lamp, 3 times the lamp-to-card distance, so the shadow is 10 × 3 = 30 cm tall.') }
        ]
      },
      apply: {
        intro: bi('Nhật thực, bóng cây ngoài sân, tấm pin trên mái nhà và ánh đèn khi chụp ảnh đều dựa vào cùng các tia thẳng ấy.', 'Eclipses, tree shadows in the yard, roof solar panels and photography lighting all rest on the same straight rays.'),
        figure: eclipseFigure,
        questions: [
          q('a-eclipse', 'real-world', 'Trong hình (không theo tỉ lệ), một người đứng trong vùng nửa tối của Mặt Trăng trên Trái Đất. Người ấy thấy gì?', 'In the figure (not to scale), a person on Earth stands inside the Moon’s partial shadow. What do they see?', [
            a('Mặt Trời bị che một phần, tức nhật thực một phần', 'The Sun is partly hidden: a partial solar eclipse', 'Đúng vì ở vùng nửa tối chỉ một phần Mặt Trời bị Mặt Trăng che, như điểm P ở bước 3.', 'Right: in partial shadow the Moon hides only part of the Sun, like point P in step 3.', true),
            a('Mặt Trời bị che hoàn toàn, tức nhật thực toàn phần', 'The Sun is completely hidden: a total solar eclipse', 'Che hoàn toàn chỉ xảy ra trong vùng tối, và vùng ấy trên hình rất nhỏ. Hãy xem người ấy đứng ở dải nào.', 'Complete hiding happens only in full shadow, which is tiny in the figure. Check which band the person stands in.'),
            a('Mặt Trời sáng như thường vì Mặt Trăng ở quá xa', 'The Sun looks normal because the Moon is too far away', 'Dải nửa tối chính là chỗ ánh sáng Mặt Trời đã bị chắn bớt. Chỗ ấy không còn thấy cả Mặt Trời.', 'The partial-shadow band is exactly where some sunlight is blocked. There the whole Sun is no longer visible.')
          ], 'Vùng tối cho nhật thực toàn phần, vùng nửa tối cho nhật thực một phần. Nguyệt thực xảy ra khi Mặt Trăng đi vào vùng tối của Trái Đất. Không bao giờ nhìn thẳng vào Mặt Trời.', 'Full shadow gives a total solar eclipse, partial shadow a partial one. A lunar eclipse happens when the Moon enters Earth’s full shadow. Never look straight at the Sun.'),
          q('a-solar', 'real-world', 'Một tấm pin mặt trời cấp điện cho quạt nhỏ dưới đèn. Con dùng bìa đặc che hết ánh sáng tới pin. Vì sao quạt chậm lại rồi dừng?', 'A solar panel powers a small fan under a lamp. You use solid card to block all the light reaching the panel. Why does the fan slow down and stop?', [
            a('Pin hết ánh sáng để biến thành điện', 'The panel no longer gets light energy to make electricity', 'Đúng vì pin biến năng lượng ánh sáng thành điện; cắt ánh sáng là cắt nguồn năng lượng của quạt.', 'Right: the panel turns light energy into electricity; cutting the light cuts the fan’s energy supply.', true),
            a('Bìa chặn gió nên cánh quạt không còn quay được nữa', 'The card blocks the air, so the blades can no longer spin', 'Bìa nằm trên đường ánh sáng từ đèn tới pin, xa cánh quạt. Quạt chạy bằng điện của pin, không bằng gió.', 'The card sits in the light path between lamp and panel, away from the blades. The fan runs on the panel’s electricity, not on wind.'),
            a('Pin cần hơi nóng của đèn chứ không phải ánh sáng', 'The panel needs the lamp’s heat, not its light', 'Pin mặt trời tạo điện nhờ ánh sáng; đèn ít toả nhiệt vẫn chạy được pin. Che sáng mới làm pin hết điện.', 'A solar panel works from light; even a cool lamp can drive it. Blocking the light is what removes its electricity.')
          ], 'Pin nhận năng lượng ánh sáng rồi chuyển một phần thành điện cho quạt.', 'The panel receives light energy and turns part of it into electricity for the fan.'),
          q('a-street', 'connect', 'Trên sân có hai đèn đặt ở hai phía của một cái cột. Một điểm nằm trong bóng cột của đèn A, nhưng vẫn sáng khi đèn B bật. Lời giải thích nào hợp lí?', 'On a court, two lamps stand on opposite sides of a pole. A point behind the pole as seen from lamp A is still lit when lamp B is on. What explains it?', [
            a('Đèn B chiếu tới điểm đó qua đường không vướng cột', 'Lamp B’s light reaches the point along a path clear of the pole', 'Đúng vì mỗi đèn có bóng riêng; chỗ nằm trong bóng của A vẫn có đường thẳng từ B tới.', 'Right: each lamp casts its own shadow; a spot in A’s shadow can still have a straight path from B.', true),
            a('Cột trở nên trong suốt khi đèn thứ hai được bật lên', 'The pole becomes transparent once the second lamp is on', 'Bật thêm đèn không đổi vật liệu của cột. Cột vẫn chặn ánh sáng đi qua nó.', 'Switching on another lamp does not change the pole’s material. It still blocks light passing through it.'),
            a('Ánh sáng đèn A uốn quanh cột để tới được điểm đó', 'Lamp A’s light bends around the pole to reach the point', 'Ánh sáng đi thẳng, không uốn quanh vật đục. Thí nghiệm ba lỗ cho thấy chỉ cần lệch một chút là bị chặn.', 'Light travels straight and does not bend round an opaque object. The three-hole lab showed a small offset is enough to block it.')
          ], 'Hãy xét riêng từng nguồn. Một điểm có thể ở trong bóng của đèn này mà vẫn sáng nhờ đèn kia.', 'Treat each source separately: a point can be in one lamp’s shadow and still lit by the other.'),
          q('a-noon', 'real-world', 'Hai cây cao bằng nhau. Vì sao bóng cây lúc chiều dài hơn bóng cây lúc trưa?', 'Two trees have the same height. Why is a tree’s shadow longer in the afternoon than at noon?', [
            a('Chiều Mặt Trời thấp hơn nên tia nắng nghiêng hơn', 'In the afternoon the Sun is lower, so its rays slant more', 'Đúng vì tia nắng đi thẳng sát đỉnh cây, và khi nghiêng hơn thì nó chạm đất ở xa hơn, như hình vẽ.', 'Right: a straight ray past the treetop lands farther away when it slants more, as in the drawing.', true),
            a('Chiều Mặt Trời ở xa Trái Đất hơn nên kéo bóng dài ra', 'In the afternoon the Sun is farther from Earth, stretching the shadow', 'Khoảng cách Trái Đất–Mặt Trời gần như không đổi trong một ngày. Điều đổi là độ cao của Mặt Trời trên bầu trời.', 'The Earth-Sun distance barely changes in a day. What changes is the Sun’s height in the sky.'),
            a('Chiều nắng yếu hơn nên bóng loang rộng ra', 'In the afternoon the light is weaker, so the shadow spreads out', 'Độ mạnh của nắng không quyết định chiều dài bóng. Hãy nhìn góc nghiêng của tia nắng sát đỉnh cây.', 'The strength of sunlight does not set a shadow’s length. Look at the slant of the ray touching the treetop.')
          ], 'Mặt Trời càng thấp, tia nắng càng nghiêng, bóng càng dài.', 'The lower the Sun, the more the rays slant, and the longer the shadow.', { figure: treeFigure }),
          q('a-photo', 'real-world', 'Thợ ảnh đặt tấm tán sáng trắng trước đèn, và bóng của người mẫu trên phông có rìa mềm hơn. Vì sao?', 'A photographer puts a white diffuser in front of the lamp, and the model’s shadow on the backdrop gets a softer edge. Why?', [
            a('Tấm tán là nguồn rộng, nên ở rìa bóng chỉ che được một phần nguồn', 'The diffuser is a wide source, so near the shadow edge only part of it is hidden', 'Đúng vì ánh sáng đến từ cả mặt tấm tán, tạo dải nửa tối ở rìa như đèn tuýp.', 'Right: light comes from the whole diffuser face, making a penumbra at the edge like the tube light.', true),
            a('Tấm tán làm đèn yếu đi nên cả bóng lẫn rìa nhạt hơn', 'The diffuser dims the lamp, so the shadow gets fainter', 'Đèn yếu đi thì cả bóng lẫn vùng sáng cùng tối đi, nhưng rìa không tự mềm hơn. Rìa chỉ mềm khi nguồn rộng ra.', 'A dimmer lamp darkens both the shadow and the lit area, but the edge does not soften by itself. It softens when the source gets wider.'),
            a('Tấm tán làm ánh sáng đi vòng qua người mẫu để tới phông', 'The diffuser makes the light go around the model', 'Ánh sáng vẫn đi thẳng. Rìa mềm đến từ nhiều đường thẳng đi từ nhiều điểm của tấm tán.', 'Light still travels straight. The soft edge comes from many straight paths from many points of the diffuser.')
          ], 'Nguồn rộng hơn cho dải nửa tối rộng hơn, nên rìa bóng mềm hơn.', 'A wider source gives a wider penumbra, so a softer shadow edge.')
        ],
        mission: bi('Con làm hai việc nhỏ. (1) Dưới đèn bàn (đừng chạm vào bóng đèn đang nóng), con giơ bàn tay cách mặt bàn 5 cm rồi 20 cm, và so độ mờ của rìa bóng. (2) Ngoài sân nắng, con cắm một que thẳng đứng, đánh dấu đầu bóng lúc gần trưa và lúc chiều, rồi đo độ dài hai bóng. Hãy đặt đèn thật chắc, đừng chiếu vào mắt và tuyệt đối không nhìn thẳng vào Mặt Trời.', 'Two small jobs. (1) Under a desk lamp (do not touch the hot bulb) hold a hand 5 cm and then 20 cm above the table; compare how blurry the shadow edge is. (2) Out in the sun, stand a stick upright; mark the end of its shadow near noon and in the afternoon, then measure both. Set the lamp down securely, keep it out of eyes, and never look straight at the Sun.')
      },
      review: {
        cards: [
          card('r-energy', 'Nêu một dấu hiệu cho thấy ánh sáng mang năng lượng.', 'Give one sign that light carries energy.', 'Pin mặt trời tạo điện khi được chiếu sáng, hoặc bìa đen ấm lên dưới đèn.', 'A solar panel makes electricity when lit, or black card warms up under a lamp.'),
          card('r-ray', 'Tia sáng và chùm sáng khác nhau thế nào? Kể ba loại chùm.', 'How do a ray and a beam differ? Name three kinds of beam.', 'Tia là nét vẽ chỉ đường đi thẳng; chùm có bề rộng. Chùm song song, hội tụ và phân kì.', 'A ray is a drawn straight path; a beam has width. Parallel, convergent and divergent.'),
          card('r-beam', 'Con đã thấy bằng chứng nào cho thấy ánh sáng đi thẳng?', 'Light travels straight: what evidence have you seen?', 'Ba lỗ thẳng hàng cho ánh sáng qua; lệch lỗ thì bị chặn. Vệt nắng qua khe cửa cũng thẳng.', 'Three aligned holes let light through; shift one and it is blocked. A sunbeam through a gap is straight too.'),
          card('r-dark', 'Khi nào một điểm nằm trong vùng tối của một nguồn?', 'When is a point in full shadow from a source?', 'Khi vật chắn che mọi đường ánh sáng trực tiếp từ nguồn đến điểm.', 'When the blocker stops every direct path from that source to the point.'),
          card('r-partial', 'Tại sao vùng nửa tối vẫn nhận được ánh sáng trực tiếp?', 'Why does partial shadow still receive direct light?', 'Vật chắn chỉ che một phần nguồn. Phần nguồn còn lộ vẫn chiếu tới đó.', 'The blocker hides only part of the source. The visible part still lights the point.'),
          card('r-point', 'Vì sao bóng của nguồn điểm có rìa sắc trong mô hình?', 'Why does a point source cast a sharp-edged shadow in the model?', 'Điểm nguồn chỉ có thể bị che hoặc không bị che từ một chỗ trên màn.', 'From each screen point, the single source point is either hidden or visible.'),
          card('r-wall', 'Giữ nguồn rộng và vật chắn, đưa màn ra xa. Dải nửa tối đổi ra sao, vì sao?', 'Keep the wide source and blocker fixed and move the screen away. What happens to the partial shadow, and why?', 'Dải rộng ra tỉ lệ với khoảng cách vật chắn–màn, vì hai tia biên tách đều ra.', 'It widens in proportion to the blocker-to-screen distance, because the two edge rays spread steadily.'),
          card('r-lamps', 'Một điểm trong bóng của đèn A có thể được đèn B chiếu sáng không?', 'Can lamp B light a point in lamp A’s shadow?', 'Có, nếu đường thẳng từ đèn B đến điểm ấy không bị chắn.', 'Yes, if the straight path from lamp B to the point stays open.'),
          card('r-soft', 'Bóng mờ rìa có phải vì ánh sáng yếu không?', 'Is a soft shadow edge caused by weak light?', 'Không. Rìa mờ vì nguồn có bề rộng nên tạo vùng nửa tối.', 'No. The edge is soft because the source has width, which creates partial shadow.'),
          card('r-eclipse', 'Nhật thực toàn phần và một phần khác nhau thế nào về vùng bóng?', 'How do total and partial solar eclipses differ in terms of shadow?', 'Nhật thực toàn phần là khi đứng trong vùng tối của Mặt Trăng. Nhật thực một phần là khi đứng trong vùng nửa tối.', 'Total: standing in the Moon’s full shadow. Partial: standing in its partial shadow.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

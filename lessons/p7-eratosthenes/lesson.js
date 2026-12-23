/* p7-eratosthenes — Đo vòng quanh Trái Đất bằng hai cái bóng
 * Liên môn: KHTN 7 (Bài 15: Chùm sáng song song) × Toán 7 (Hai đường thẳng song song, góc so le trong, tỉ lệ thức).
 * Nguồn lịch sử & số liệu (làm tròn): Khan Academy (Eratosthenes of Cyrene) & Eratosthenes Experiment (eratosthenes.ea.gr).
 *   Syene – Alexandria (~240 TCN): góc α ≈ 7,2° (= 1/50 của 360°), khoảng cách d ≈ 800 km (số làm tròn) → chu vi C ≈ 40 000 km.
 * Luật 70, 75, 91: tia nắng song song nằm ngang (y1 === y2), cọc hướng tâm O, figConnect vẽ đúng góc 10°, mọi SVG viewBox <= 400, VI >= 21, EN >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', PURPLE = '#7c3aed', TEAL = '#0f766e';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var sz = opts.size || 21, an = opts.anchor || 'middle', fill = opts.fill || INK, w = opts.weight || 700;
    var enSz = Math.min(18, sz - 2), gap = Math.max(25, Math.round(sz * 1.15));
    var vEl = '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + an + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>';
    /* same words in both languages: no class, or English mode would hide the label */
    if (!en || en === vi) return '<g class="bi-svg">' + vEl.replace(' class="vi"', '') + '</g>';
    return '<g class="bi-svg">' + vEl + '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + an + '" font-size="' + enSz + '" font-weight="600" fill="' + fill + '">' + en + '</text></g>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* ---- drawing kit: every point is computed, the sunlight comes from the left and is always horizontal ---- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (extra ? ' ' + extra : '') + '/>';
  }
  function ray(x1, y, x2, id) { return ln(x1, y, x2, y, '#f59e0b', 3, 'stroke-dasharray="8 5" data-ray="' + id + '"'); }
  function sign(x, y, s, color, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="800" fill="' + color + '">' + s + '</text>';
  }
  /** Point at distance r from (cx,cy), deg degrees above the direction "left". */
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx - r * Math.cos(a), cy - r * Math.sin(a)]; }
  /** Arc between two directions measured like pt(). */
  function arc(cx, cy, r, d1, d2, color, w, extra) {
    var a = pt(cx, cy, r, d1), b = pt(cx, cy, r, d2);
    return '<path d="M' + r1(a[0]) + ',' + r1(a[1]) + ' A' + r + ',' + r + ' 0 0 ' + (d2 > d1 ? 1 : 0) + ' ' + r1(b[0]) + ',' + r1(b[1]) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' + (extra ? ' ' + extra : '') + '/>';
  }
  /** A stick on the ground pointing away from the centre, deg above "left". */
  function stick(cx, cy, r, len, deg, color, w, id) {
    var a = pt(cx, cy, r, deg), b = pt(cx, cy, r + len, deg);
    return ln(a[0], a[1], b[0], b[1], color, w, 'data-stick="' + id + '" data-deg="' + deg + '"');
  }

  /* Hook: Mặt cong Trái Đất với cọc A (0° bóng) và cọc B (góc vẽ phóng to 28° để dễ nhìn); bóng của B kết thúc đúng chỗ tia qua đầu cọc chạm đất */
  function figHook() {
    var cx = 360, cy = 204, R = 128, L = 40, B = 28;
    var tip = pt(cx, cy, R + L, B), hit = Math.asin((cy - tip[1]) / R) * 180 / Math.PI;
    function edge(y) { return cx - Math.sqrt(R * R - (cy - y) * (cy - y)); }
    var top = pt(cx, cy, R, 43), bot = pt(cx, cy, R, -9);
    var s = [
      T(200, 28, 'Chính ngọ: cọc A không bóng', 'Noon: stick A casts no shadow', { weight: 800 }),
      '<path d="M' + r1(top[0]) + ',' + r1(top[1]) + ' A' + R + ',' + R + ' 0 0 0 ' + r1(bot[0]) + ',' + r1(bot[1]) + ' L386,' + r1(bot[1]) + ' L386,' + r1(top[1]) + ' Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      ray(16, r1(tip[1]), r1(edge(tip[1])), 1),
      ray(16, 164, r1(edge(164)), 2),
      ray(16, cy, cx - R - L, 3),
      arc(cx, cy, R, B, hit, '#334155', 6, 'data-shadow="B"'),
      stick(cx, cy, R, L, 0, TEAL, 4.5, 'A'),
      stick(cx, cy, R, L, B, RED, 4.5, 'B'),
      T(112, 84, 'Cọc B: có bóng', 'Stick B: shadow', { weight: 800, fill: RED }),
      T(112, 238, 'Cọc A: 0° bóng', 'Stick A: 0° shadow', { weight: 800, fill: TEAL }),
      T(200, 302, 'Góc vẽ phóng to để dễ nhìn', 'Angle magnified for clarity', { fill: SLATE })
    ];
    return svgWrap(400, 338, s.join(''));
  }

  /* Why 1: hình chữ Z góc so le trong; hai cung tím cùng số đo vì đường đỏ cắt hai tia song song */
  function zShape(x0, yTop, yBot, xo, deg, ext, rArc, xEnd) {
    var len = (yBot - yTop) / Math.sin(deg * Math.PI / 180), p = pt(xo, yBot, len, deg), far = pt(xo, yBot, len + ext, deg);
    var back = pt(p[0], p[1], rArc, 180), low = pt(p[0], p[1], rArc, 180 + deg);
    return {
      p: p,
      svg: ln(x0, yTop, xEnd, yTop, '#f59e0b', 3.5, 'data-ray="top"') + ln(x0, yBot, xo, yBot, '#f59e0b', 3.5, 'data-ray="bot"') +
        ln(far[0], far[1], xo, yBot, RED, 4, 'data-radius="B"') +
        arc(xo, yBot, rArc, 0, deg, PURPLE, 3, 'data-z-arc="O"') +
        '<path d="M' + r1(back[0]) + ',' + r1(back[1]) + ' A' + rArc + ',' + rArc + ' 0 0 1 ' + r1(low[0]) + ',' + r1(low[1]) + '" fill="none" stroke="' + PURPLE + '" stroke-width="3" data-z-arc="B"/>' +
        '<circle cx="' + xo + '" cy="' + yBot + '" r="5" fill="' + INK + '"/>'
    };
  }
  function figWhyParallel() {
    var deg = 28, xo = 328, z = zShape(18, 98, 192, xo, deg, 30, 40, 300), a = pt(xo, 192, 60, deg / 2), b = pt(z.p[0], z.p[1], 60, 180 + deg / 2);
    return svgWrap(400, 286, T(200, 28, 'Tia song song → so le trong', 'Parallel rays → alt. angles', { weight: 800 }) + z.svg +
      sign(350, 200, 'O', INK) + sign(a[0], a[1] + 7, 'α', PURPLE) + sign(b[0], b[1] + 7, 'α', PURPLE) +
      T(200, 236, 'Góc bóng = góc ở tâm O', 'Shadow = central angle', { weight: 800, fill: PURPLE }));
  }

  /* Why 2: một phần quạt 40° là 1/9 vòng tròn; các phần còn lại vẽ mờ để thấy "ghép đủ vòng" */
  function figWhyRatio() {
    var cx = 90, cy = 172, R = 70, w = 40, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>', i, e;
    for (i = 1; i < 360 / w - 1; i++) { e = pt(cx, cy, R, 90 + w / 2 + i * w); s += ln(cx, cy, e[0], e[1], '#bfdbfe', 2, 'data-wedge="1"'); }
    var a = pt(cx, cy, R, 90 - w / 2), b = pt(cx, cy, R, 90 + w / 2);
    s += '<path d="M' + cx + ',' + cy + ' L' + r1(a[0]) + ',' + r1(a[1]) + ' A' + R + ',' + R + ' 0 0 1 ' + r1(b[0]) + ',' + r1(b[1]) + ' Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      arc(cx, cy, R, 90 - w / 2, 90 + w / 2, RED, 6, 'data-arc="d"') +
      sign(cx, cy - 42, 'α', AMBER) + sign(cx, cy - R - 12, 'd', RED) +
      '<rect x="172" y="100" width="216" height="144" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      T(280, 146, 'C/d = 360°/α', null, { weight: 800, fill: GREEN }) + T(280, 210, 'C = d×(360°/α)', null, { weight: 800, fill: BLUE });
    return svgWrap(400, 262, T(200, 28, 'Từ 1 phần quạt ra vòng 360°', 'One wedge to full 360°', { weight: 800 }) + s);
  }

  /* Connect: Hai trường cùng kinh tuyến lúc chính ngọ, α = 10° VẼ ĐÚNG GÓC 10° (Luật 75)
   * Tâm O(316, 182), R = 76; cọc A (316, 182) -> (202, 182) dài 114;
   * Cọc B (316, 182) -> (203.7, 162.2): dx = 112.3, dy = 19.8 => atan2(19.8, 112.3) = 10.00°
   */
  function figConnect() {
    var s = [
      T(200, 28, 'Hai trường cùng kinh tuyến', 'Two schools, one meridian', { weight: 800 }),
      '<circle cx="316" cy="182" r="76" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      '<line x1="18" y1="162.2" x2="276" y2="162.2" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 5" data-ray="c1"/>',
      '<line x1="18" y1="182" x2="202" y2="182" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 5" data-ray="c2"/>',
      '<line x1="316" y1="182" x2="202" y2="182" stroke="' + TEAL + '" stroke-width="4" data-connect-stick="A"/>',
      '<line x1="316" y1="182" x2="203.7" y2="162.2" stroke="' + RED + '" stroke-width="4" data-connect-stick="B"/>',
      '<circle cx="316" cy="182" r="4.5" fill="' + INK + '"/>',
      sign(338, 190, 'O', INK), sign(190, 210, 'A', TEAL), sign(188, 152, 'B', RED),
      arc(316, 182, 50, 0, 10, PURPLE, 2.5),
      '<line x1="266" y1="174" x2="284" y2="112" stroke="' + PURPLE + '" stroke-width="2" stroke-dasharray="4 3"/>',
      sign(288, 96, '10°', PURPLE),
      '<path d="M233.7,162.2 A30,30 0 0 1 233.2,167.4" fill="none" stroke="' + PURPLE + '" stroke-width="2.5"/>',
      '<line x1="232" y1="158" x2="228" y2="112" stroke="' + PURPLE + '" stroke-width="2" stroke-dasharray="4 3"/>',
      sign(227, 102, '?', PURPLE),
      T(200, 288, 'Cung AB ≈ 1 110 km', 'Arc AB ≈ 1,110 km', { weight: 800, fill: SLATE })
    ];
    return svgWrap(400, 324, s.join(''));
  }

  /* Trái Đất nhỏ: các tia ngang tới mặt đất, cọc B lệch deg so với cọc A */
  function miniEarth(cx, cy, R, L, deg, x0) {
    var tip = pt(cx, cy, R + L, deg), s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += ray(x0, r1(tip[1]), r1(cx - Math.sqrt(R * R - (cy - tip[1]) * (cy - tip[1]))), 'm1') + ray(x0, cy, cx - R - L, 'm2') + ray(x0, cy + R * 0.6, r1(cx - R * 0.8), 'm3');
    return s + stick(cx, cy, R, L, 0, TEAL, 4, 'A') + stick(cx, cy, R, L, deg, RED, 4, 'B');
  }

  /* Summary map: hai hình nhỏ (tia song song tới Trái Đất; chữ Z) + công thức C */
  function figSummaryMap() {
    var s = [
      T(200, 28, 'Sơ đồ phép đo Eratosthenes', 'Eratosthenes measurement map', { weight: 800 }),
      '<rect x="8" y="74" width="188" height="206" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(102, 104, 'KHTN 7', 'Science 7', { weight: 800, fill: AMBER }),
      miniEarth(148, 184, 36, 18, 28, 20),
      T(102, 246, 'Tia song song', 'Parallel rays'),
      '<rect x="204" y="74" width="188" height="206" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(298, 104, 'Toán 7', 'Maths 7', { weight: 800, fill: GREEN }),
      zShape(220, 152, 206, 372, 28, 14, 26, 350).svg,
      T(298, 246, 'So le trong', 'Alt. interior'),
      '<rect x="24" y="292" width="352" height="48" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(200, 323, 'C = d × (360° / α)', null, { weight: 800, fill: BLUE })
    ];
    return svgWrap(400, 350, s.join(''));
  }

  /* KeyPoint card: viewBox 400, hình nhỏ bên trái + chữ >= 21 */
  function figKpCard(accent, picture, vi, en) {
    return '<svg viewBox="0 0 400 116" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="104" rx="14" fill="#ffffff" stroke="' + accent + '" stroke-width="2.5"/>' + picture +
      T(257, 52, vi, en, { weight: 800 }) + '</svg>';
  }
  function pin(x, y, color) {
    return '<path d="M' + x + ',' + y + ' C' + (x - 16) + ',' + (y - 20) + ' ' + (x - 13) + ',' + (y - 36) + ' ' + x + ',' + (y - 36) + ' C' + (x + 13) + ',' + (y - 36) + ' ' + (x + 16) + ',' + (y - 20) + ' ' + x + ',' + y + ' Z" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="' + (y - 24) + '" r="5" fill="#ffffff"/>';
  }
  /** Two places and one clock without hands: the card names what to choose, not the choice. */
  function pinsAndClock() {
    return pin(28, 78, TEAL) + pin(58, 78, RED) + '<circle cx="98" cy="58" r="21" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>' + sign(98, 65, '?', GREEN);
  }

  KL.registerLesson({
    id: 'p7-eratosthenes',
    version: 2,
    minutes: 30,
    summary: q(
      'Hơn 2 200 năm trước, không cần vệ tinh hay máy bay, làm sao chỉ hai cây gậy cắm thẳng đứng và góc bóng nắng lại đo được vòng quanh Trái Đất?',
      'Over 2,200 years ago, with no satellites or aircraft, how did two vertical sticks and their shadows measure the distance around Earth?'
    ),
    terms: [
      { vi: 'chùm sáng song song', en: 'parallel light beam', note: q('vì Mặt Trời ở rất xa (~150 triệu km), các tia nắng chiếu tới hai thành phố trên Trái Đất gần như song song nhau', 'because the Sun is vast and far away (~150 million km), sun rays reaching two cities arrive nearly parallel') },
      { vi: 'kinh tuyến, chính ngọ', en: 'meridian, solar noon', note: q('kinh tuyến: đường nối cực Bắc–Nam; chính ngọ: lúc Mặt Trời lên cao nhất trong ngày', 'meridian: a North–South line between the poles; solar noon: when the Sun is highest that day') },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: q('cặp góc tạo bởi hai tia nắng song song và đường thẳng kéo dài cọc B hướng về tâm Trái Đất nên có số đo bằng nhau', 'equal angles formed where the radial line through stick B crosses two parallel sun rays') },
      { vi: 'tỉ lệ thức vòng tròn', en: 'circle proportion', note: q('C / d = 360° / α: biết khoảng cách cung d và góc ở tâm α thì suy ra chu vi cả vòng Trái Đất C', 'C / d = 360° / α: knowing arc distance d and central angle α yields Earth’s full circumference C') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Đo chu vi Trái Đất bằng một cái bóng', en: 'Measuring Earth with a shadow' }, url: 'https://www.youtube.com/watch?v=pct518Sp-B4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Eratosthenes và cách đo chu vi Trái Đất', en: 'Eratosthenes and Earth\'s circumference' }, url: 'https://www.youtube.com/watch?v=8wHI6Vz56Ys' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Eratosthenes đo Trái Đất bằng cây gậy', en: 'How Eratosthenes measured Earth with a stick' }, url: 'https://www.youtube.com/watch?v=Lkr8corhtBg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How Eratosthenes measured the Earth (tiếng Anh)', 'How Eratosthenes measured the Earth (English)'), url: search('how eratosthenes measured the circumference of the earth kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Eratosthenes sticks and shadows experiment (tiếng Anh)', 'Eratosthenes sticks and shadows experiment (English)'), url: search('eratosthenes sticks shadows parallel rays geometry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chính ngọ ngày hạ chí, hai thành phố cách nhau khoảng 800 km theo hướng Bắc–Nam cùng cắm hai cây gậy thẳng đứng. Ở Syene (A) gậy không có bóng, còn ở Alexandria (B) gậy có bóng nghiêng rõ.',
          'At summer-solstice solar noon, two cities about 800 km apart North–South plant identical vertical sticks. Stick A (Syene) has no shadow while stick B (Alexandria) casts a clear shadow.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Các tia nắng song song nằm ngang chiếu tới một phần Trái Đất: cọc A không có bóng, cọc B có vệt bóng đậm trên mặt đất (góc vẽ phóng to để dễ nhìn).', 'Horizontal, parallel sun rays reach part of Earth: stick A has no shadow, stick B has a dark shadow on the ground (angle magnified for clarity).')
        },
        prompt: q('Dưới chùm tia nắng song song lúc chính ngọ, vì sao cọc B có bóng còn cọc A không có bóng?', 'Under parallel sun rays at solar noon, why does stick B cast a shadow while stick A casts none?'),
        options: [
          { text: q('Mặt đất cong nên hai cọc thẳng đứng ở A và B nghiêng lệch nhau.', 'Earth curves, so vertical sticks at A and B tilt at different angles.') },
          { text: q('Thành phố B nằm ở xa Mặt Trời hơn nhiều so với thành phố A.', 'City B sits much farther from the Sun than City A does.') },
          { text: q('Tia nắng từ Mặt Trời tới hai thành phố tỏa rộng ra hai phía.', 'Sunlight spreads outward strongly between City A and City B.') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Cả hai gậy đều cắm thẳng đứng hướng về tâm Trái Đất. Vì mặt Trái Đất cong, hai bán kính hợp nhau góc α ở tâm — đúng bằng góc nghiêng của bóng nắng tại B!',
          'Correct! Both vertical sticks point toward Earth’s center. Because Earth curves, the two radii meet at central angle α — equal to the shadow angle at B!'
        )
      },
      explore: {
        intro: q(
          'Dự đoán số phần quạt 18° trên vòng tròn 360° để mở khóa cặp góc so le trong màu tím, rồi thử các góc khác của thành phố B (12°, 15°, 24°, 30°) để kiểm chứng.',
          'Predict how many 18° wedges fit around 360° to unlock the purple alternate interior angles, then test other City B angles (12°, 15°, 24°, 30°) to verify.'
        ),
        widget: 'p7-eratosthenes/eratosthenes-lab',
        tasks: [
          { id: 'predict-wedges', auto: true, text: q('Dự đoán đúng số phần quạt 18° trên vòng tròn 360° để mở khóa cặp góc so le trong và các góc đo.', 'Predict how many 18° wedges fit in 360° to unlock alternate interior angles and angle presets.') },
          { id: 'drag-angle', auto: true, text: q('Thử ít nhất 3 góc đo khác nhau của thành phố B (ví dụ 12°, 15°, 24°) để thấy góc bóng luôn bằng góc ở tâm.', 'Test at least 3 City B angles (e.g., 12°, 15°, 24°) to see the shadow angle always match the central angle.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ghép tia sáng song song với góc so le trong và tỉ lệ thức', 'Linking parallel sun rays with alternate interior angles and ratios'),
            items: [
              {
                svg: figWhyParallel(),
                alt: q('Hai tia nắng song song bị đường kéo dài cọc B hướng về tâm O cắt tạo thành hai góc so le trong bằng nhau.', 'Two parallel sun rays cut by the radial line through stick B form equal alternate interior angles.'),
                text: q('Tia nắng song song gặp bán kính cọc B tạo hai góc so le trong bằng nhau: góc bóng = α.', 'Parallel rays and radius OB form equal alternate interior angles: shadow angle = α.')
              },
              {
                svg: figWhyRatio(),
                alt: q('Vòng tròn chia thành các phần quạt bằng nhau, một phần tô vàng có góc alpha và cung d; bên phải là tỉ lệ thức C chia d bằng 360 độ chia alpha.', 'A circle cut into equal wedges, one shaded with angle alpha and arc d; on the right, C / d = 360° / alpha.'),
                text: q('Khi thỏa đủ điều kiện vị trí và thời điểm đo: C = d × (360° / α).', 'When site alignment and timing conditions hold: C = d × (360° / α).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Số liệu lịch sử làm tròn: d ≈ 800 km, α ≈ 7,2°. Phép đo cần chọn đúng hai nơi và đúng lúc đo.',
              'Rounded historical data: d ≈ 800 km, α ≈ 7.2°. The method depends on choosing the right places and time.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'An toàn mắt: KHÔNG BAO GIỜ nhìn thẳng vào Mặt Trời — chỉ nhìn bóng của cây gậy in trên mặt đất.',
              'Eye safety: NEVER look directly at the Sun — only look at the stick’s shadow on the ground.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p7er-w1',
              type: 'mcq',
              prompt: q('Cọc C cắm giữa A và B, cùng kinh tuyến, góc ở tâm ∠AOC là 3° (giả sử). Lúc chính ngọ cọc A không có bóng. Góc bóng tại C là bao nhiêu, vì sao?', 'Stick C stands between A and B on the same meridian, with central angle ∠AOC = 3° (assumed). At solar noon stick A has no shadow. What is the shadow angle at C, and why?'),
              options: [
                { text: q('3°, vì nó so le trong với góc ở tâm', '3°, as it is alternate to the central angle'), correct: true, feedback: q('Đúng! Tia nắng qua đầu cọc C song song với tia nắng đi tới tâm O.', 'Right! The ray at the tip of C is parallel to the ray heading for centre O.') },
                { text: q('87°, vì nó phụ nhau với góc ở tâm', '87°, as it adds to 90° with that angle'), feedback: q('Tìm hình chữ Z do hai tia nắng và đường OC tạo ra.', 'Look for the Z made by the two rays and line OC.') },
                { text: q('177°, vì nó bù nhau với góc ở tâm', '177°, as it adds to 180° with that angle'), feedback: q('Góc bù nằm cùng một phía của OC. Góc bóng nằm phía nào?', 'The supplementary angle is on the same side of OC. Which side is the shadow angle?') },
                { text: q('6°, vì nó gấp đôi góc ở tâm Trái Đất', '6°, as it is double the central angle'), feedback: q('Không có quy tắc gấp đôi ở đây. Xem lại hai tia song song.', 'No doubling rule applies here. Look again at the two parallel rays.') }
              ],
              explain: q('Đường OC cắt hai tia nắng song song nên góc bóng tại C và góc ở tâm là hai góc so le trong, đều bằng 3°.', 'Line OC crosses two parallel rays, so the shadow angle at C and the central angle are alternate interior angles, both 3°.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ phép đo Eratosthenes: KHTN 7 là tia nắng song song tới hai cọc trên Trái Đất, Toán 7 là chữ Z có hai góc so le trong, bên dưới là công thức C = d nhân (360 độ chia alpha).', 'Eratosthenes map: Science 7 shows parallel rays reaching two sticks on Earth, Maths 7 a Z shape with alternate interior angles, and below them C = d × (360° / α).')
        },
        keyPoints: [
          {
            svg: figKpCard(AMBER, miniEarth(98, 62, 28, 14, 28, 16), 'Nắng tới gần song song', 'Sun rays nearly parallel'),
            alt: q('Các tia nắng nằm ngang, song song, chiếu tới hai cây cọc trên Trái Đất.', 'Horizontal, parallel sun rays reach two sticks on Earth.'),
            text: q('Tia nắng tới hai thành phố coi như song song.', 'Sun rays reaching both cities are nearly parallel.')
          },
          {
            svg: figKpCard(PURPLE, zShape(16, 38, 82, 118, 30, 10, 24, 112).svg, 'Góc bóng = góc ở tâm O', 'Shadow = central angle'),
            alt: q('Đường bán kính qua cọc cắt hai tia nắng song song tạo chữ Z.', 'The stick’s radial line crosses two parallel sun rays in a Z shape.'),
            text: q('Bán kính qua cọc cắt hai tia nắng, tạo góc bằng nhau.', 'The radius through a stick cuts two rays at equal angles.')
          },
          {
            svg: figKpCard(GREEN, pinsAndClock(), 'Đúng nơi, đúng lúc', 'Right places, right time'),
            alt: q('Hai ghim vị trí và một mặt đồng hồ có dấu hỏi.', 'Two location pins and a clock face with a question mark.'),
            text: q('Cần chọn đúng vị trí hai điểm và thời điểm đo.', 'Choose the right two places and the right time.')
          }
        ],
        links: [
          {
            lesson: 'p7-light-shadow',
            note: q('Ôn lại đường truyền thẳng của ánh sáng và chùm sáng song song trong KHTN 7 Bài 15.', 'Review straight-line light travel and parallel beams in Science 7 Lesson 15.')
          },
          {
            lesson: 'm7-parallel',
            note: q('Ôn lại tính chất góc so le trong (hình chữ Z) của hai đường thẳng song song trong Toán 7.', 'Review alternate interior angles (Z shape) of parallel lines in Maths 7.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p7er-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Syene không có bóng, Alexandria có góc bóng 7,2°. Hai nơi gần cùng kinh tuyến, cách nhau 800 km. Theo Eratosthenes, chu vi Trái Đất là bao nhiêu ki-lô-mét?', 'Syene has no shadow; Alexandria’s shadow angle is 7.2°. They lie near one meridian, 800 km apart. By Eratosthenes’ method, what is Earth’s circumference in kilometres?'),
            answer: 40000,
            unit: q('km', 'km'),
            wrongFeedback: q('7,2° là một phần mấy của cả vòng tròn? Quãng đường giữa hai nơi cũng chiếm từng ấy phần của chu vi.', 'What fraction of a full circle is 7.2°? The distance is the same fraction of the circumference.'),
            explain: q('Vì 360° / 7,2° = 50 phần quạt, chu vi Trái Đất C = 800 × 50 = 40 000 km.', 'Since 360° / 7.2° = 50 wedges, circumference C = 800 × 50 = 40,000 km.')
          },
          {
            id: 'p7er-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hai bạn ở Hà Nội và Tokyo (lệch 2 múi giờ theo chiều Đông–Tây) cùng đo bóng lúc 12:00 giờ Hà Nội rồi áp dụng ngay công thức Eratosthenes. Hai bạn sai ở đâu?',
              'Students in Ha Noi and Tokyo (2 time zones apart East–West) measure shadows at 12:00 Ha Noi time and use Eratosthenes’ formula. What condition broke?'
            ),
            options: [
              { text: q('Hai nơi lệch kinh tuyến Bắc–Nam và không cùng chính ngọ địa phương.', 'Both sites lie off one meridian and miss simultaneous local noon.'), correct: true, feedback: q('Chính xác! Lúc 12:00 ở Hà Nội thì Tokyo đã là 14:00 chiều; công thức cần hai điểm gần cùng kinh tuyến Bắc–Nam và đo đúng chính ngọ.', 'Correct! At 12:00 in Ha Noi it is already 14:00 in Tokyo; the formula needs nearly the same North–South meridian at solar noon.') },
              { text: q('Một trong hai thành phố bắt buộc phải có góc bóng bằng 0° như Syene.', 'One of the two cities must strictly have a 0° shadow like Syene.'), feedback: q('Thử nghĩ tới hai nơi đều có bóng nhưng góc khác nhau. Có tính được không?', 'Think of two places that both have shadows, with different angles. Could it still work?') },
              { text: q('Khoảng cách giữa Hà Nội và Tokyo quá lớn nên phương pháp cổ không dùng được.', 'The distance from Ha Noi to Tokyo is too large for this ancient method.'), feedback: q('Xa nhau không phải là lỗi. Xem hai thành phố lệch nhau theo hướng nào.', 'Distance is not the problem. Check in which direction the two cities differ.') },
              { text: q('Chỉ cần đổi sang đo lúc 12:00 giờ UTC thì không cần cùng kinh tuyến.', 'Simply measuring at 12:00 UTC removes the need for a shared meridian.'), feedback: q('Đồng hồ chỉ cùng một giờ, nhưng Mặt Trời có đứng cao nhất ở cả hai nơi không?', 'The clocks agree, but is the Sun at its highest in both places?') }
            ],
            explain: q('Phép đo Eratosthenes đòi hỏi hai nơi nằm gần cùng một kinh tuyến Bắc–Nam và đo đúng chính ngọ địa phương.', 'Eratosthenes’ method requires both sites to lie near the same North–South meridian and measure at local solar noon.')
          },
          {
            id: 'p7er-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Hai trường A và B trên cùng kinh tuyến dưới tia nắng song song: góc ở tâm 10 độ, góc bóng tại B ghi dấu hỏi, cung AB khoảng 1 110 km.', 'Schools A and B on one meridian under parallel rays: central angle 10 degrees, shadow angle at B marked with a question mark, arc AB about 1,110 km.')
            },
            prompt: q('Theo hình (số liệu giả sử), góc ở tâm giữa hai trường là 10°. Lúc chính ngọ, trường A không có bóng, còn nhóm ở trường B ghi góc bóng 18°. Nhận xét nào đúng?', 'In the diagram (assumed data), the central angle between the schools is 10°. At solar noon School A has no shadow, and the team at School B records an 18° shadow angle. Which comment is right?'),
            options: [
              { text: q('Ghi nhầm, vì góc bóng tại B phải gần 10°', 'Misread: the shadow angle at B must be near 10°'), correct: true, feedback: q('Đúng! Lệch 8° là quá lớn so với sai số thước đo góc.', 'Right! Being 8° off is far more than a protractor error.') },
              { text: q('Hợp lí, vì góc bóng luôn lớn hơn góc ở tâm', 'Fine: shadow angles always exceed central ones'), feedback: q('Dùng hình chữ Z để so hai góc này.', 'Use the Z shape to compare these two angles.') },
              { text: q('Hợp lí, vì 1 110 × 20 cho gần 40 000 km', 'Fine: 1,110 × 20 gives close to 40,000 km'), feedback: q('Nhân lại thử xem kết quả có gần 40 000 không.', 'Multiply again and see whether it is close to 40,000.') },
              { text: q('Chưa biết, vì đề chưa cho chiều cao gậy B', 'Unknown: the height of stick B is not given'), feedback: q('Gậy cao thì bóng dài hơn, nhưng góc giữa gậy và tia nắng có đổi không?', 'A taller stick has a longer shadow, but does the angle to the ray change?') }
            ],
            explain: q('Cọc A không có bóng nên góc bóng tại B bằng góc ở tâm, tức 10°. Kiểm tra lại: 1 110 × 36 ≈ 40 000 km.', 'Stick A has no shadow, so the shadow angle at B equals the central angle, 10°. Check: 1,110 × 36 ≈ 40,000 km.')
          },
          {
            id: 'p7er-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Hai trường cùng kinh tuyến muốn góc bóng lúc chính ngọ chênh nhau đúng 9°. Lấy chu vi Trái Đất là 40 000 km, hai trường cần cách nhau bao nhiêu ki-lô-mét?', 'Two schools on one meridian want noon shadow angles that differ by exactly 9°. Taking Earth’s circumference as 40,000 km, how many kilometres apart should they be?'),
            answer: 1000,
            unit: q('km', 'km'),
            wrongFeedback: q('9° là một phần mấy của cả vòng tròn?', 'What fraction of a full circle is 9°?'),
            explain: q('d = 40 000 × (9 / 360) = 40 000 / 40 = 1 000 km.', 'd = 40,000 × (9 / 360) = 40,000 / 40 = 1,000 km.')
          },
          {
            id: 'p7er-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu Trái Đất là một mặt phẳng nằm ngang dưới chùm tia nắng song song, lúc chính ngọ bóng của hai cây gậy thẳng đứng giống hệt nhau cách nhau 800 km sẽ thế nào?',
              'If Earth were a flat horizontal plane under parallel sunlight, how would noon shadows of two identical vertical sticks 800 km apart compare?'
            ),
            options: [
              { text: q('Hai cọc song song nhau nên góc bóng và chiều dài bóng ở hai nơi bằng nhau.', 'Both sticks stay parallel, so both shadows share the same angle and length.'), correct: true, feedback: q('Chính xác! Chính vì mặt Trái Đất cong nên hai cọc thẳng đứng mới nghiêng khác góc so với tia nắng song song.', 'Correct! Only Earth’s curvature tilts the two vertical sticks at different angles to parallel sunlight.') },
              { text: q('Cọc ở xa hơn vẫn tạo góc bóng lệch 7,2° y hệt trên Trái Đất hình cầu.', 'The farther stick still casts a 7.2° different shadow just as on a sphere.'), feedback: q('Trên mặt phẳng nằm ngang dưới tia nắng song song, mọi cọc thẳng đứng đều tạo cùng một góc với tia nắng.', 'On a flat plane under parallel rays, every vertical stick meets sunlight at the exact same angle.') },
              { text: q('Cả hai cây gậy đều hoàn toàn không tạo ra bóng vào bất kỳ giờ nào trong ngày.', 'Neither stick casts any shadow at all at any hour of the entire day.'), feedback: q('Khi tia nắng chiếu xiên, cọc vẫn có bóng — chỉ là hai cọc giống nhau sẽ có bóng dài bằng nhau.', 'Slanted rays still cast shadows — the two identical sticks simply cast identical shadows.') },
              { text: q('Bóng của cây gậy thứ hai sẽ dài hơn hẳn chỉ vì đặt dịch đi 800 km.', 'The second stick’s shadow becomes far longer simply from shifting 800 km.'), feedback: q('Khoảng cách 800 km trên mặt phẳng không làm đổi góc nghiêng giữa cọc thẳng đứng và chùm tia song song.', 'An 800 km horizontal shift on a flat plane does not change the angle with parallel rays.') }
            ],
            explain: q('Trên mặt phẳng dưới chùm tia nắng song song, hai cọc thẳng đứng song song nhau nên góc bóng luôn bằng nhau; độ lệch góc bóng là dấu hiệu Trái Đất cong.', 'On a flat plane under parallel rays, vertical sticks are parallel and cast identical shadows; differing angles show Earth curves.')
          },
          {
            id: 'p7er-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hai trường cùng kinh tuyến cách nhau 1 000 km, góc ở tâm thật là 9°. Nếu đo nhầm thành 10° thì chu vi Trái Đất tính ra thế nào so với 40 000 km?', 'Two schools on one meridian are 1,000 km apart, with a true central angle of 9°. If it is misread as 10°, how does the computed circumference compare with 40,000 km?'),
            options: [
              { text: q('Hụt xuống 36 000 km (nhỏ đi 4 000 km) vì góc α nằm ở mẫu số công thức.', 'Drops to 36,000 km (4,000 km smaller) since α sits in the denominator.'), correct: true, feedback: q('Chuẩn xác! 1 000 × (360° / 10°) = 36 000 km, hụt mất 4 000 km so với 40 000 km dù chỉ đo lệch 1°.', 'Spot on! 1,000 × (360° / 10°) = 36,000 km, short by 4,000 km from just a 1° error.') },
              { text: q('Tăng lên 44 000 km (lớn hơn 4 000 km) vì góc đo được lớn hơn thực tế.', 'Rises to 44,000 km (4,000 km larger) since the measured angle is bigger.'), feedback: q('Góc lớn hơn thì vòng tròn chia được nhiều phần hơn hay ít phần hơn?', 'With a bigger angle, does the circle split into more parts or fewer?') },
              { text: q('Vẫn giữ sát 40 000 km vì sai số 1° chỉ làm kết quả lệch vài trăm km.', 'Stays close to 40,000 km since a 1° error shifts C by only a few hundred km.'), feedback: q('So 1° với 9° xem sai lệch ấy lớn hay nhỏ.', 'Compare 1° with 9° to see how large that error is.') },
              { text: q('Giảm hẳn một nửa xuống 20 000 km do góc bóng tăng thêm đúng 1 độ.', 'Drops by half to 20,000 km because the angle increased by one degree.'), feedback: q('Muốn chu vi giảm một nửa thì góc phải gấp đôi. Ở đây góc tăng bao nhiêu?', 'To halve the result the angle must double. How much did it grow here?') }
            ],
            explain: q('Với d = 1 000 km và α = 10°, C = 1 000 × (360 / 10) = 36 000 km, hụt 4 000 km so với 40 000 km vì α nằm ở mẫu số.', 'With d = 1,000 km and α = 10°, C = 1,000 × (360 / 10) = 36,000 km, 4,000 km below 40,000 km because α is in the denominator.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng phương pháp Eratosthenes và các điều kiện đo đạc vào những thí nghiệm thực tế giữa các trường học ngày nay.', 'Apply Eratosthenes’ method and its strict conditions to modern school collaborations.'),
        questions: [
          {
            id: 'p7er-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Hà Nội và Vinh gần cùng kinh tuyến. Chính ngọ ngày xuân phân, bóng ở cả hai nơi đổ về phía bắc, góc bóng 21° và 18,7°. Tìm góc ở tâm thế nào?', 'Ha Noi and Vinh lie near one meridian. At solar noon on the spring equinox both shadows point north, with angles 21° and 18.7°. How do you find the central angle?'),
            options: [
              { text: q('Lấy hiệu hai góc bóng cùng hướng lúc chính ngọ: 21° − 18,7° = 2,3°.', 'Subtract the two same-direction noon angles: 21° − 18.7° = 2.3°.'), correct: true, feedback: q('Đúng! Không cần nơi nào có bóng 0°, chỉ cần hai góc bóng cùng phía.', 'Right! Neither place needs a 0° shadow; the two angles just have to be on the same side.') },
              { text: q('Cộng hai góc bóng lúc chính ngọ lại với nhau: 21° + 18,7° = 39,7°.', 'Add the two noon shadow angles together: 21° + 18.7° = 39.7°.'), feedback: q('Hai bóng cùng đổ về phía bắc. Vẽ hai gậy ra xem chúng lệch nhau nhiều hay ít.', 'Both shadows point north. Sketch the two sticks and see how far apart they tilt.') },
              { text: q('Không tính được vì phép đo bắt buộc một nơi phải có góc bóng đúng 0°.', 'Impossible since the method strictly needs a 0° shadow at one school.'), feedback: q('Bóng 0° chỉ giúp tính nhanh. Hai gậy vẫn lệch nhau một góc đo được.', 'A 0° shadow only makes it quicker. The two sticks still differ by a measurable angle.') },
              { text: q('Lấy trung bình cộng của hai góc bóng đo được: (21° + 18,7°) / 2.', 'Take the average of the two measured angles: (21° + 18.7°) / 2.'), feedback: q('Trung bình cộng cho một góc nằm giữa, chưa cho biết hai nơi lệch nhau bao nhiêu.', 'The average gives an angle in between, not how far apart the places are.') }
            ],
            explain: q('Khi cả hai trường ở cùng một phía so với điểm Mặt Trời thiên đỉnh trên cùng kinh tuyến lúc chính ngọ, góc ở tâm bằng hiệu hai góc bóng (21° − 18,7° = 2,3°).', 'When both schools on one meridian have same-direction noon shadows, the central angle equals their difference (21° − 18.7° = 2.3°).')
          },
          {
            id: 'p7er-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Thước đo góc học sinh có sai số khoảng 0,5°. Để chu vi Trái Đất ít sai lệch hơn, nên chọn cặp trường cùng kinh tuyến cách nhau góc ở tâm 5° hay 15°?',
              'A student protractor has ~0.5° error. For a more reliable Earth circumference, should you pick two meridian schools separated by 5° or 15°?'
            ),
            options: [
              { text: q('Chọn cặp cách nhau 15° vì sai số 0,5° chỉ bằng 1/30 góc thay vì 1/10.', 'Pick the 15° pair so the 0.5° error is 1/30 of the angle, not 1/10.'), correct: true, feedback: q('Tuyệt vời! Góc đo càng lớn thì cùng một sai số 0,5° gây sai số tương đối càng nhỏ khi nhân lên 360°.', 'Great! A larger angular separation keeps the same 0.5° error to a much smaller relative error when scaled to 360°.') },
              { text: q('Chọn cặp cách nhau 5° vì hai trường càng gần thì tỉ lệ sai số góc càng nhỏ.', 'Pick the 5° pair because closer schools make the relative angle error smaller.'), feedback: q('Thử xem 0,5° là một phần mấy của 5°, rồi của 15°.', 'Find what fraction 0.5° is of 5°, then of 15°.') },
              { text: q('Cả hai cặp chính xác như nhau vì sai số thước đo góc đều bằng 0,5°.', 'Both pairs give equal accuracy because the protractor error stays 0.5°.'), feedback: q('Khi chia 360° cho α, cùng sai số tuyệt đối 0,5° nhưng α nhỏ hơn sẽ phóng đại sai số kết quả nhiều hơn.', 'Dividing 360° by α magnifies a 0.5° error far more when α is small.') },
              { text: q('Chọn hai cọc cách nhau 100 m trong cùng sân trường để dễ đo khoảng cách.', 'Pick two sticks 100 m apart in one yard to measure distance easily.'), feedback: q('Cách nhau 100 m chỉ tạo góc ở tâm ~0,0009° — nhỏ hơn sai số thước đo hàng trăm lần nên không đo nổi.', '100 m spans only ~0.0009°, hundreds of times smaller than protractor error.') }
            ],
            explain: q('Cùng sai số đo 0,5°, cặp trường cách nhau góc lớn hơn (15°) có sai số tương đối nhỏ hơn gấp 3 lần so với cặp 5°.', 'With a 0.5° error, a 15° separation has one-third the relative error of a 5° separation.')
          },
          {
            id: 'p7er-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trước khi đo bóng nắng lúc chính ngọ, các nhóm đều dùng dây dọi kiểm tra cây gậy thật thẳng đứng. Vì sao bước này rất quan trọng?',
              'Before measuring the solar noon shadow, teams check the stick with a plumb line so it stands vertical. Why is this step essential?'
            ),
            options: [
              { text: q('Chỉ gậy thẳng đứng mới hướng đúng về tâm Trái Đất để đo đúng góc bóng.', 'Only a vertical stick points toward Earth’s center to give the true angle.'), correct: true, feedback: q('Chính xác! Nếu gậy cắm nghiêng đi 2°, góc bóng đo được sẽ lệch luôn 2° dù tia nắng vẫn song song.', 'Correct! Tilting the stick by 2° shifts the measured shadow angle by 2° even with parallel rays.') },
              { text: q('Gậy cắm hơi nghiêng sẽ làm đổi phương tia nắng chiếu từ Mặt Trời xuống.', 'A slightly tilted stick changes the direction of rays arriving from the Sun.'), feedback: q('Tia nắng không đổi hướng; chỉ có phương của gậy không còn trùng bán kính hướng tâm Trái Đất nên góc bóng bị lệch.', 'Incoming sun rays do not shift; the stick itself leaves Earth’s radial line, skewing the angle.') },
              { text: q('Chỉ gậy thẳng đứng mới tạo ra bóng đủ dài để đọc bằng thước đo góc.', 'Only a vertical stick casts a shadow long enough for a protractor reading.'), feedback: q('Gậy nghiêng vẫn tạo bóng, nhưng góc giữa gậy và tia nắng không còn bằng góc ở tâm Trái Đất.', 'A tilted stick still casts a shadow, yet the angle between stick and ray no longer matches the central angle.') },
              { text: q('Dây dọi giúp đo luôn khoảng cách Bắc–Nam giữa hai trường trên bản đồ.', 'The plumb line also measures the North–South distance between schools.'), feedback: q('Dây dọi chỉ xác định phương thẳng đứng hướng tâm Trái Đất, còn khoảng cách d lấy theo bản đồ kinh tuyến.', 'A plumb line only finds true vertical; distance d comes from North–South meridian measurements.') }
            ],
            explain: q('Cọc thẳng đứng theo dây dọi trùng với bán kính hướng tâm Trái Đất; nếu cắm nghiêng, góc đo được không còn bằng góc ở tâm.', 'A plumb-vertical stick aligns with Earth’s radius; any tilt directly corrupts the angle measurement.')
          },
          {
            id: 'p7er-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q('Chính ngọ, cùng kinh tuyến (giả sử): trường bắc có góc bóng 12° về phía bắc, trường nam 5° về phía nam. (1) Góc ở tâm? Vì sao? (2) Bảo vệ mắt thế nào?', 'Solar noon, one meridian (assumed): the northern school’s shadow angle is 12° to the north, the southern school’s 5° to the south. (1) What is the central angle, and why? (2) How do you protect your eyes?'),
            points: [
              q('Hai bóng đổ về hai phía nên cộng hai góc: 12° + 5° = 17°.', 'The shadows point opposite ways, so add: 12° + 5° = 17°.'),
              q('Nơi Mặt Trời ở đỉnh đầu nằm giữa hai trường.', 'The place with the Sun overhead lies between the schools.'),
              q('Không nhìn thẳng vào Mặt Trời, chỉ nhìn bóng trên mặt đất.', 'Never look at the Sun; only look at the shadow on the ground.')
            ],
            model: q('Góc ở tâm là 12° + 5° = 17°. Bóng đổ về hai phía cho biết nơi Mặt Trời ở đỉnh đầu nằm giữa hai trường: trường bắc cách nơi đó 12°, trường nam cách 5°. Khi đo, em chỉ nhìn bóng trên mặt đất, không nhìn thẳng vào Mặt Trời.', 'The central angle is 12° + 5° = 17°. Shadows pointing opposite ways show the place with the Sun overhead lies between the schools: 12° from the northern one and 5° from the southern one. While measuring, I only look at the shadow on the ground, never at the Sun.'),
            explain: q('Bóng cùng phía thì lấy hiệu, bóng khác phía thì lấy tổng.', 'Same-side shadows: subtract. Opposite-side shadows: add.')
          }
        ],
        mission: q(
          'Trưa nắng, cắm thẳng đứng cây thước trên sân phẳng (tuyệt đối KHÔNG nhìn thẳng vào Mặt Trời — chỉ nhìn bóng thước trên mặt đất), đánh dấu đầu bóng mỗi 15 phút quanh 12 giờ để tìm lúc bóng ngắn nhất (chính ngọ).',
          'On a sunny noon, stand a ruler vertically on flat ground (NEVER look directly at the Sun — only look at the ruler’s shadow on the ground), and mark the shadow tip every 15 minutes around noon to spot the shortest shadow.'
        )
      },
      review: {
        cards: [
          { id: 'p7er-r1', front: q('Vì sao hai cây gậy cắm thẳng đứng ở hai thành phố trên cùng kinh tuyến không song song nhau?', 'Why are vertical sticks in two cities on the same meridian not parallel?'), back: q('Vì bề mặt Trái Đất hình cầu nên cả hai cây gậy đều hướng về tâm Trái Đất O, tạo thành góc ở tâm α.', 'Because Earth is spherical, so both vertical sticks point toward Earth’s center O, forming central angle α.') },
          { id: 'p7er-r2', front: q('Vì sao góc bóng tại B bằng đúng góc ở tâm ∠AOB trong phép đo Eratosthenes?', 'Why does the shadow angle at B equal the central angle ∠AOB?'), back: q('Vì tia nắng Mặt Trời gần như song song, nên đường bán kính qua cọc B tạo cặp góc so le trong bằng nhau.', 'Because sun rays are nearly parallel, so stick B’s radial line forms equal alternate interior angles.') },
          { id: 'p7er-r3', front: q('Nêu hai điều kiện bắt buộc để áp dụng trực tiếp công thức C = d × (360° / α).', 'State the two required conditions to apply C = d × (360° / α) directly.'), back: q('Hai địa điểm gần trên cùng một kinh tuyến Bắc–Nam và đo đồng thời vào chính ngọ địa phương bằng cọc thẳng đứng.', 'Both sites lie near the same North–South meridian and measure simultaneously at local solar noon with vertical sticks.') },
          { id: 'p7er-r4', front: q('Nếu học sinh đo nhầm góc bóng α lớn hơn thực tế (ví dụ 10° thay vì 9°), chu vi Trái Đất tính ra bị lớn lên hay nhỏ đi?', 'If students overestimate shadow angle α (e.g., 10° instead of 9°), is the calculated Earth circumference too large or too small?'), back: q('Bị nhỏ đi, vì α nằm ở mẫu số trong C = d × (360° / α): α lớn hơn thì số phần quạt 360° / α giảm.', 'Too small, because α sits in the denominator of C = d × (360° / α): a larger α yields fewer wedges 360° / α.') },
          { id: 'p7er-r5', front: q('Nếu không có địa điểm nào có bóng 0° lúc chính ngọ, hai trường cùng kinh tuyến tìm góc ở tâm thế nào?', 'If neither school has a 0° shadow at solar noon, how do two meridian schools find the central angle?'), back: q('Lấy hiệu hai góc bóng cùng hướng đo vào chính ngọ địa phương.', 'Subtract the two same-direction shadow angles measured at local solar noon.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* m9-regular-polygons — Đa giác đều và phép quay
 * (Toán 9 tập hai, Chương IX Bài 30, Kết nối tri thức; trang 84–92).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  function regularPolyStr(cx, cy, R, n, startDeg) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (startDeg + i * 360 / n) * Math.PI / 180;
      pts.push(r1(cx + R * Math.cos(a)) + ',' + r1(cy + R * Math.sin(a)));
    }
    return pts.join(' ');
  }

  /* 1. Hook figure: Regular hexagon vs 60° rhombus */
  function picHook() {
    var hex = regularPolyStr(92, 122, 50, 6, -90);
    var s = '<line x1="180" y1="14" x2="180" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>';
    s += T(92, 22, 'Lục giác đều', 'Regular hexagon', { size: 15, fill: '#15803d' });
    s += '<polygon points="' + hex + '" fill="#dcfce7" fill-opacity="0.55" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<circle cx="92" cy="122" r="3.5" fill="#15803d"/>';
    s += T(268, 22, 'Hình thoi (60°)', 'Rhombus (60°)', { size: 15, fill: '#c2410c' });
    s += '<polygon points="268,74 324,122 268,170 212,122" fill="#ffedd5" fill-opacity="0.55" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += '<text x="268" y="128" text-anchor="middle" font-size="16" font-weight="800" fill="#c2410c">60° ≠ 120°</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Rotation of equilateral triangle by 120° */
  function picRotation() {
    var cx = 108, cy = 124, R = 54;
    var tri = regularPolyStr(cx, cy, R, 3, -90);
    var A = { x: cx, y: cy - R };
    var B = { x: r1(cx + R * Math.cos(30 * Math.PI / 180)), y: r1(cy + R * Math.sin(30 * Math.PI / 180)) };
    var C = { x: r1(cx - R * Math.cos(30 * Math.PI / 180)), y: r1(cy + R * Math.sin(30 * Math.PI / 180)) };
    var s = T(180, 22, 'Phép quay giữ nguyên đa giác đều', 'Rotations preserving regular polygons', { size: 15, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<polygon points="' + tri + '" fill="#dbeafe" fill-opacity="0.35" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + A.x + '" y2="' + A.y + '" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + B.x + '" y2="' + B.y + '" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + INK + '"/>';
    s += '<text x="' + (A.x - 5) + '" y="' + (A.y - 8) + '" font-size="15" font-weight="800" fill="' + ORANGE + '">A</text>';
    s += '<text x="' + (B.x + 8) + '" y="' + (B.y + 8) + '" font-size="15" font-weight="800" fill="#15803d">B</text>';
    s += '<text x="' + (C.x - 18) + '" y="' + (C.y + 8) + '" font-size="15" font-weight="800" fill="' + INK + '">C</text>';
    s += '<text x="192" y="92" font-size="16" font-weight="800" fill="' + ORANGE + '">360° / 3 = 120°</text>';
    s += '<text x="192" y="122" font-size="16" font-weight="800" fill="#1d4ed8">A → B → C → A</text>';
    s += T(266, 152, '120°, 240°, 360°', '120°, 240°, 360°', { size: 15, fill: INK });
    return svgWrap(360, 204, s);
  }

  /* Why step 2: Rectangle vs Square counterexample */
  function picRectVsSquare() {
    var s = '<line x1="180" y1="14" x2="180" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>';
    s += T(92, 22, 'Chỉ bằng góc (90°)', 'Equal angles only', { size: 15, fill: '#c2410c' });
    s += '<rect x="34" y="84" width="114" height="58" fill="#ffedd5" fill-opacity="0.55" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(92, 168, 'Quay 90° không trùng', '90° turn fails', { size: 15, fill: '#c2410c' });
    s += T(268, 22, 'Bằng cạnh & góc', 'Equal sides & angles', { size: 15, fill: '#15803d' });
    s += '<rect x="234" y="78" width="68" height="68" fill="#dcfce7" fill-opacity="0.55" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(268, 168, 'Quay 90° trùng khít', '90° turn matches', { size: 15, fill: '#15803d' });
    return svgWrap(360, 208, s);
  }

  /* Connect figure: 8-cabin Ferris wheel (SGK 9.30) */
  function picConnectFerris() {
    var cx = 110, cy = 120, R = 56;
    var oct = regularPolyStr(cx, cy, R, 8, -90);
    var spokes = '', cabins = '';
    for (var i = 0; i < 8; i++) {
      var a = (-90 + i * 45) * Math.PI / 180;
      var x = r1(cx + R * Math.cos(a)), y = r1(cy + R * Math.sin(a));
      spokes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="#94a3b8" stroke-width="1.4"/>';
      cabins += '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (i === 5 ? ORANGE : (i === 0 ? GREEN : BLUE)) + '"/>';
    }
    var s = T(180, 22, 'Vòng quay mặt trời 8 cabin đều', '8-cabin regular Ferris wheel', { size: 15, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += '<polygon points="' + oct + '" fill="none" stroke="#cbd5e1" stroke-width="1.4"/>';
    s += spokes + cabins + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    s += '<text x="' + (cx - 52) + '" y="' + (cy + 54) + '" font-size="16" font-weight="800" fill="#c2410c">A</text>';
    s += '<text x="192" y="92" font-size="16" font-weight="800" fill="#1d4ed8">360° / 8 = 45°</text>';
    s += T(266, 126, 'Thuận chiều 3 nhịp', '3 steps clockwise', { size: 15, fill: '#c2410c' });
    s += T(266, 168, 'từ A lên đỉnh cao nhất', 'from A to top cabin', { size: 15, fill: MUTED });
    return svgWrap(360, 206, s);
  }

  /* Apply figure: Honeycomb tiling of 3 regular hexagons at a vertex */
  function picApplyHoneycomb() {
    var r = 34;
    var centers = [
      { x: 180, y: 92 },
      { x: r1(180 - r * Math.sqrt(3) / 2), y: 143 },
      { x: r1(180 + r * Math.sqrt(3) / 2), y: 143 }
    ];
    var s = T(180, 22, 'Ba ô tổ ong lục giác đều ghép khít', 'Three regular honeycomb hexagons', { size: 15, weight: 800 });
    centers.forEach(function (c) {
      s += '<polygon points="' + regularPolyStr(c.x, c.y, r, 6, -90) + '" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>';
    });
    s += '<circle cx="180" cy="126" r="5" fill="' + BLUE + '"/>';
    s += '<text x="180" y="198" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">120° + 120° + 120° = 360°</text>';
    return svgWrap(360, 212, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Đa giác đều', 'Regular'), n: q('lồi, mọi cạnh và góc bằng nhau', 'convex, equal sides & angles'), c: BLUE },
      { t: q('Góc trong', 'Interior'), n: q('(n − 2) · 180° / n', '(n − 2) · 180° / n'), c: GREEN },
      { t: q('Phép quay', 'Rotation'), n: q('n bội của 360° / n quanh tâm O', 'n multiples of 360° / n about O'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ đa giác đều và phép quay', 'Regular polygons & rotations map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(82, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-regular-polygons',
    version: 1,
    minutes: 30,
    summary: q(
      'Nhận diện đa giác đều, tính góc trong và liệt kê các phép quay giữ nguyên đa giác đều quanh tâm O.',
      'Identify regular polygons, compute interior angles, and list symmetry rotations about center O.'
    ),

    terms: [
      { vi: 'đa giác đều', en: 'regular polygon', note: q('đa giác lồi có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau', 'a convex polygon with all sides equal and all interior angles equal') },
      { vi: 'tâm đa giác đều', en: 'center of a regular polygon', note: q('tâm O của đường tròn ngoại tiếp (cũng là tâm đường tròn nội tiếp) đa giác đều', 'center O of the polygon’s circumcircle and incircle') },
      { vi: 'phép quay tâm O', en: 'rotation about O', note: q('biến điểm A thành B trên (O; OA) theo chiều thuận hoặc ngược kim đồng hồ một góc α°', 'maps A to B on circle (O; OA) by angle α° clockwise or counterclockwise') },
      { vi: 'phép quay giữ nguyên hình', en: 'symmetry rotation', note: q('phép quay k · 360° / n quanh tâm O đưa mỗi đỉnh đa giác đều tới một đỉnh của nó', 'rotation by k · 360° / n about O mapping every vertex onto a vertex') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đa giác đều', en: 'Regular polygons' }, url: 'https://www.youtube.com/watch?v=ofUkrEGmLrQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phép quay giữ nguyên đa giác đều', en: 'Rotations of regular polygons' }, url: 'https://www.youtube.com/watch?v=WMDrax0IG-o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phép quay', en: 'Rotations' }, url: 'https://www.youtube.com/watch?v=TZ1rZxpmVGE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Rotational symmetry of regular polygons (tiếng Anh)', 'Rotational symmetry of regular polygons (English)'), url: search('rotational symmetry of regular polygons geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Interior angle formula of regular polygons (tiếng Anh)', 'Interior angle formula of regular polygons (English)'), url: search('interior angle formula regular polygon examples') }
    ],

    steps: {
      hook: {
        scenario: q('Hình thoi có cả bốn cạnh bằng nhau. Có bạn kết luận hình thoi là một đa giác đều 4 cạnh.',
          'A rhombus has all four sides equal. A student concludes that every rhombus is a regular 4-sided polygon.'),
        figure: { svg: picHook(), alt: q('Lục giác đều (trái) và hình thoi góc 60° (phải).', 'Regular hexagon (left) vs 60° rhombus (right).') },
        text: q('Hình thoi góc 60° có phải là đa giác đều không?', 'Is a 60° rhombus a regular polygon?'),
        prompt: q('Kết luận của bạn ấy đúng hay sai?', 'Is the student’s claim right or wrong?'),
        options: [
          { text: q('Đúng, chỉ cần các cạnh bằng nhau là đủ', 'Right, equal sides alone are enough') },
          { text: q('Sai, đa giác đều phải bằng cả cạnh lẫn góc', 'Wrong, a regular polygon needs equal sides AND equal angles') },
          { text: q('Đúng, vì hình thoi có 2 trục đối xứng', 'Right, because a rhombus has 2 axes of symmetry') }
        ],
        answer: 1,
        reveal: q('Sai! Đa giác đều bắt buộc là đa giác lồi có CẢ các cạnh bằng nhau VÀ các góc bằng nhau. Hình thoi chỉ trở thành đa giác đều khi các góc bằng 90° (hình vuông).',
          'Wrong! A regular polygon must be convex with BOTH equal sides AND equal angles. A rhombus is regular only when it is a square.')
      },

      explore: {
        intro: q('Kéo thanh góc quay từ 0° đến 360°, bấm các góc bội 72° hoặc đổi chiều quay để xem khi nào ngũ giác đều ABCDE trùng khít chính nó.',
          'Drag the rotation slider from 0° to 360°, tap multiples of 72°, or flip direction to see when regular pentagon ABCDE maps onto itself.'),
        widget: 'm9-regular-polygons/rotate-pentagon',
        tasks: [
          { id: 'hit-144', auto: true, text: q('Quay ngũ giác đều đúng 144° để thấy 5 đỉnh trùng khít hoàn toàn.', 'Rotate the regular pentagon by 144° to align all 5 vertices.') },
          { id: 'flip-dir', auto: true, text: q('Đổi chiều quay sang ngược chiều kim đồng hồ và kiểm tra lại góc 72°.', 'Switch to counterclockwise and test 72° again.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tính chất góc và phép quay của đa giác đều n cạnh', 'Angles and rotations of a regular n-gon'),
            items: [
              {
                svg: picRotation(),
                alt: q('Phép quay thuận chiều 120° quanh tâm O giữ nguyên tam giác đều ABC.', '120° clockwise rotation about O preserving equilateral triangle ABC.'),
                text: q('Đa giác đều n cạnh nội tiếp đường tròn tâm O; bước góc ở tâm là 360°/n và mỗi góc trong là (n−2)·180°/n.', 'A regular n-gon sits on circle (O); its central step is 360°/n and each interior angle is (n−2)·180°/n.')
              },
              {
                svg: picRectVsSquare(),
                alt: q('Hình chữ nhật chỉ bằng góc nên quay 90° không trùng, khác hình vuông.', 'Rectangle has equal angles only so a 90° turn fails, unlike a square.'),
                text: q('Đa giác đều n cạnh được giữ nguyên bởi n phép quay thuận (hoặc ngược) chiều k·360°/n (k = 1, ..., n).', 'A regular n-gon is preserved by n clockwise (or counterclockwise) rotations k·360°/n.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng chỉ kiểm tra cạnh bằng nhau (như hình thoi) hoặc góc bằng nhau (như hình chữ nhật): phải đủ cả hai điều kiện, và bước góc quay luôn là 360°/n.',
              'Neither equal sides alone (rhombus) nor equal angles alone (rectangle) suffice: both are required, and the rotation step is always 360°/n.')
          },
          {
            type: 'check',
            question: {
              id: 'm9rp-w1',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Một bát giác đều (8 cạnh) nội tiếp đường tròn (O). Số đo mỗi góc trong của bát giác đều bằng bao nhiêu?',
                'A regular octagon (8 sides) is inscribed in (O). What is each interior angle?'),
              options: [
                { text: q('135°', '135°'), correct: true, feedback: q('Chính xác! (8 − 2) · 180° / 8 = 1080° / 8 = 135° (hoặc 180° − 360°/8 = 135°).', 'Correct! (8 − 2)·180°/8 = 135°.') },
                { text: q('120°', '120°'), feedback: q('120° là góc trong của lục giác đều (6 cạnh).', '120° is for a regular hexagon.') },
                { text: q('140°', '140°'), feedback: q('140° là góc trong của cửu giác đều (9 cạnh).', '140° is for a regular nonagon.') },
                { text: q('45°', '45°'), feedback: q('45° = 360°/8 là góc ở tâm hoặc góc ngoài, không phải góc trong.', '45° is the central/exterior angle, not interior.') }
              ],
              explain: q('Mỗi góc trong bát giác đều bằng (8 − 2)·180°/8 = 135°.', 'Interior angle = (8 − 2)·180°/8 = 135°.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9rp-w2',
              type: 'mcq',
              kind: 'find-error',
              prompt: q('Huy bảo: “Phép quay thuận chiều 60° tâm O giữ nguyên ngũ giác đều ABCDE vì 60 chia hết cho 5”. Huy sai ở đâu?',
                'Huy claims: “A 60° clockwise turn about O preserves regular pentagon ABCDE because 60 is divisible by 5.” What is Huy’s error?'),
              options: [
                { text: q('Bước góc ngũ giác đều là 360° / 5 = 72°, không phải 60°', 'The pentagon step angle is 360° / 5 = 72°, not 60°'), correct: true, feedback: q('Chuẩn xác! 60° là bước góc lục giác đều; ngũ giác đều cần bội của 72°.', 'Spot on! 60° is for a hexagon; pentagons require multiples of 72°.') },
                { text: q('Phải quay ngược chiều kim đồng hồ thì 60° mới đúng', '60° works counterclockwise'), feedback: q('Thuận hay ngược chiều thì 60° vẫn không phải bội của 72°.', 'Either direction, 60° is not a multiple of 72°.') },
                { text: q('Ngũ giác đều chỉ giữ nguyên khi quay 360°', 'Only 360° preserves a pentagon'), feedback: q('Ngũ giác đều có tới 5 góc quay thuận chiều giữ nguyên hình: 72°, 144°, 216°, 288°, 360°.', 'It has 5 preserving angles: 72°, 144°, 216°, 288°, 360°.') }
              ],
              explain: q('Góc quay phải là bội của 360°/n = 72°, không phải bội của 5.', 'Rotation angles must be multiples of 360°/5 = 72°.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt đa giác đều và phép quay.', 'Regular polygons & rotations map.') },
        keyPoints: [
          { svg: picHook(), alt: q('Đa giác đều vs hình thoi.', 'Regular vs rhombus.'), text: q('Đa giác đều lồi có mọi cạnh và góc bằng nhau.', 'Regular polygons are convex with equal sides and angles.') },
          { svg: picRotation(), alt: q('Phép quay giữ nguyên.', 'Preserving rotations.'), text: q('Góc quay giữ nguyên n-giác đều là bội 360°/n.', 'Preserving rotations of an n-gon are multiples of 360°/n.') },
          { svg: picRectVsSquare(), alt: q('Hình chữ nhật không đều.', 'Non-regular rectangle.'), text: q('Hình thoi, hình chữ nhật nói chung không phải đa giác đều.', 'General rhombuses and rectangles are not regular.') }
        ],
        links: [
          { lesson: 'm9-circum-incircle', note: q('Mọi đa giác đều đều có đường tròn ngoại tiếp và nội tiếp đồng tâm O.', 'Every regular polygon has concentric circumcircle and incircle centered at O.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9rp-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Các góc quay thuận chiều (từ 1° đến 360°) quanh tâm O giữ nguyên một lục giác đều là dãy nào?',
              'Which list gives all clockwise rotation angles (1° to 360°) about O preserving a regular hexagon?'),
            options: [
              { text: q('60°, 120°, 180°, 240°, 300°, 360°', '60°, 120°, 180°, 240°, 300°, 360°'), correct: true, feedback: q('Chính xác! Bước góc là 360°/6 = 60° nên có 6 bội từ 60° đến 360°.', 'Correct! Step angle is 60°, giving 6 multiples.') },
              { text: q('72°, 144°, 216°, 288°, 360°', '72°, 144°, 216°, 288°, 360°'), feedback: q('Dãy bội 72° là của ngũ giác đều (5 cạnh).', 'Multiples of 72° are for a pentagon.') },
              { text: q('90°, 180°, 270°, 360°', '90°, 180°, 270°, 360°'), feedback: q('Dãy bội 90° là của hình vuông (4 cạnh).', 'Multiples of 90° are for a square.') },
              { text: q('45°, 90°, 135°, 180°, 225°, 270°, 315°, 360°', '45°, 90°, 135°, 180°, 225°, 270°, 315°, 360°'), feedback: q('Dãy bội 45° là của bát giác đều (8 cạnh).', 'Multiples of 45° are for an octagon.') }
            ],
            explain: q('Lục giác đều (n = 6) có bước góc 360°/6 = 60°.', 'Regular hexagon (n = 6) has step 60°.')
          },
          {
            id: 'm9rp-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectFerris(), alt: q('Vòng quay mặt trời 8 cabin, cabin A cách đỉnh cao nhất 3 nhịp thuận chiều kim đồng hồ.', '8-cabin Ferris wheel with cabin A 3 clockwise steps from the top.') },
            prompt: q('Vòng quay mặt trời gồm 8 cabin đều nhau (xem hình). Để cabin A đi thuận chiều kim đồng hồ 3 nhịp lên đỉnh cao nhất, vòng quay phải quay bao nhiêu độ?',
              'An 8-cabin Ferris wheel moves cabin A clockwise by 3 steps to the top (see figure). How many degrees must it rotate?'),
            options: [
              { text: q('135°', '135°'), correct: true, feedback: q('Tuyệt vời! Mỗi nhịp là 360°/8 = 45°, nên 3 nhịp thuận chiều bằng 3 × 45° = 135°.', 'Great! Each step is 45°, so 3 clockwise steps equal 135°.') },
              { text: q('90°', '90°'), feedback: q('90° chỉ đi được 2 nhịp (2 × 45°).', '90° moves only 2 steps.') },
              { text: q('120°', '120°'), feedback: q('120° không phải bội của 45°.', '120° is not a multiple of 45°.') },
              { text: q('225°', '225°'), feedback: q('225° = 5 × 45° là góc quay ngược chiều kim đồng hồ từ A lên đỉnh.', '225° is the counterclockwise turn.') }
            ],
            explain: q('Mỗi nhịp 360°/8 = 45° ⇒ 3 nhịp thuận chiều là 135°.', '3 × (360°/8) = 135°.')
          },
          {
            id: 'm9rp-p3',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Cho lục giác đều ABCDEF tâm O (đỉnh xếp thuận chiều kim đồng hồ). Phép quay ngược chiều 120° tâm O biến đỉnh A thành đỉnh nào?',
              'In regular hexagon ABCDEF (vertices clockwise about O), a 120° counterclockwise rotation maps A to which vertex?'),
            options: [
              { text: q('Đỉnh E', 'Vertex E'), correct: true, feedback: q('Đúng rồi! Mỗi bước 60°, quay ngược chiều 120° là lùi 2 bước: A → F → E.', 'Right! 120° counterclockwise is 2 steps back: A → F → E.') },
              { text: q('Đỉnh C', 'Vertex C'), feedback: q('C là ảnh qua phép quay THUẬN chiều 120° (A → B → C).', 'C is the CLOCKWISE 120° image.') },
              { text: q('Đỉnh D', 'Vertex D'), feedback: q('D cách A 3 bước (180°).', 'D is 3 steps (180°) away.') },
              { text: q('Đỉnh F', 'Vertex F'), feedback: q('F chỉ cách A 1 bước ngược chiều (60°).', 'F is only 60° counterclockwise.') }
            ],
            explain: q('120° / 60° = 2 bước ngược chiều: A → F → E.', 'Two counterclockwise steps: A → F → E.')
          },
          {
            id: 'm9rp-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Một đa giác đều có bước góc quay nhỏ nhất giữ nguyên hình là 40°. Lan chia 180° cho 40° và kết luận không tồn tại đa giác đều như vậy. Lan sai ở đâu?',
              'A regular polygon has smallest symmetry turn 40°. Lan divides 180° by 40° and concludes no such polygon exists. What is Lan’s error?'),
            options: [
              { text: q('Phải chia 360° cho bước góc; đa giác đều này có chín cạnh', 'Must divide 360° by the step angle; this regular polygon has nine sides'), correct: true, feedback: q('Chính xác! Một vòng tròn quanh tâm O là 360°, nên n = 360°/40° = 9 cạnh (cửu giác đều).', 'Correct! A full turn about O is 360°, so n = 360°/40° = 9 sides.') },
              { text: q('Phải nhân bước góc lên gấp đôi rồi mới chia cho tổng các góc', 'Must double the step angle before dividing into the angle sum'), feedback: q('Không cần nhân đôi; chỉ lấy 360° chia cho bước góc 40°.', 'No doubling needed; divide 360° by 40°.') },
              { text: q('Bước góc quay nhỏ nhất của mọi đa giác đều luôn là 60°', 'The smallest symmetry rotation of every regular polygon is 60°'), feedback: q('60° chỉ là bước góc của lục giác đều (n = 6).', '60° is only for a regular hexagon.') },
              { text: q('Lan nói đúng vì góc bẹt không chia hết cho số đo góc đã cho', 'Lan is right because a straight angle is not divisible by the given turn'), feedback: q('Phải chia cả vòng 360°, không phải nửa vòng 180°.', 'Divide a full 360° turn, not 180°.') }
            ],
            explain: q('n = 360° / 40° = 9 cạnh.', 'n = 360° / 40° = 9 sides.')
          },
          {
            id: 'm9rp-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nối lần lượt trung điểm năm cạnh của ngũ giác đều ABCDE thì đa giác mới MNPQK là hình gì?',
              'Connecting the midpoints of consecutive sides of regular pentagon ABCDE forms what shape MNPQK?'),
            options: [
              { text: q('Ngũ giác đều nhỏ hơn cùng tâm O', 'A smaller regular pentagon with the same center O'), correct: true, feedback: q('Chuẩn xác! 5 tam giác cân ở 5 góc bằng nhau (c-g-c) tạo 5 cạnh mới bằng nhau và 5 góc đều bằng 108°.', 'Exact! Five congruent corner triangles yield 5 equal sides and 5 equal 108° angles.') },
              { text: q('Ngũ giác không đều vì các góc bị co lại', 'An irregular pentagon'), feedback: q('Mọi góc của MNPQK vẫn bằng 108°.', 'Every angle stays 108°.') },
              { text: q('Lục giác đều', 'A regular hexagon'), feedback: q('5 trung điểm chỉ tạo ra 5 đỉnh (ngũ giác).', '5 midpoints form a pentagon, not a hexagon.') }
            ],
            explain: q('Năm tam giác cân ở góc bằng nhau suy ra MNPQK có 5 cạnh và 5 góc bằng nhau.', 'Congruent corner triangles make MNPQK regular.')
          },
          {
            id: 'm9rp-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao phép quay thuận chiều 360°/n quanh tâm O luôn biến đa giác đều n cạnh thành chính nó?',
              'Why does a 360°/n clockwise rotation about O map a regular n-gon onto itself?'),
            options: [
              { text: q('Vì n đỉnh chia đường tròn ngoại tiếp (O) thành n cung bằng nhau cùng số đo 360°/n', 'Because the n vertices divide circumcircle (O) into n equal arcs of 360°/n'), correct: true, feedback: q('Rất rõ ràng! Quay 360°/n đưa từng đỉnh tới đúng vị trí đỉnh kế tiếp trên (O).', 'Crystal clear! Turning by 360°/n shifts each vertex to the next vertex on (O).') },
              { text: q('Vì tổng các góc trong của mọi đa giác đều luôn là 360°', 'Because interior angles always sum to 360°'), feedback: q('Tổng góc trong là (n−2)·180°, chỉ bằng 360° khi n = 4.', 'Interior sum is (n−2)·180°.') },
              { text: q('Vì mọi góc quay bất kì đều giữ nguyên đa giác đều', 'Because any angle preserves it'), feedback: q('Chỉ các bội của 360°/n mới giữ nguyên đa giác đều.', 'Only multiples of 360°/n work.') }
            ],
            explain: q('n đỉnh cách đều tâm O và cách đều nhau từng cung 360°/n nên phép quay 360°/n hoán vị vòng quanh các đỉnh.', 'Rotating by 360°/n cyclically shifts every vertex onto the next.')
          }
        ]
      },

      apply: {
        intro: q('Quan sát tính đều trong tự nhiên (tổ ong lục giác đều) và đời sống (bàn ăn xoay 6 đĩa).',
          'See regular polygons in nature (hexagonal honeycombs) and everyday objects (6-dish rotating table).'),
        figure: { svg: picApplyHoneycomb(), alt: q('Ba ô tổ ong hình lục giác đều ghép khít tại một đỉnh chung tạo tổng 360°.', 'Three regular honeycomb hexagons meeting at a vertex summing to 360°.') },
        mission: q('Tìm 2 vật thể hình đa giác đều trong nhà (bu-lông, gạch lát, biển báo...) rồi đo hoặc đếm số cạnh để tính bước góc quay 360°/n.',
          'Spot 2 regular-polygon objects around you (hex nut, tile, sign) and compute their rotation step 360°/n.'),
        questions: [
          {
            id: 'm9rp-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyHoneycomb(), alt: q('Ba ô tổ ong lục giác đều ghép khít.', 'Three regular honeycomb hexagons.') },
            prompt: q('Các ô tổ ong mật hình lục giác đều xếp khít nhau không chừa kẽ hở. Tại một đỉnh chung của 3 ô lục giác đều, tổng ba góc bằng bao nhiêu độ?',
              'Honeycomb cells are regular hexagons tiling without gaps. At a vertex shared by 3 regular hexagons, what is the sum of the three angles?'),
            options: [
              { text: q('360°', '360°'), correct: true, feedback: q('Hoàn toàn đúng! Mỗi góc lục giác đều bằng 120°, ba ô ghép lại vừa tròn 3 × 120° = 360°.', 'Exact! 3 × 120° = 360° leaves zero gap.') },
              { text: q('324°', '324°'), feedback: q('324° = 3 × 108° là ba ngũ giác đều, còn hở góc 36°.', '324° is three pentagons, leaving a 36° gap.') },
              { text: q('300°', '300°'), feedback: q('3 × 120° = 360°, không phải 300°.', '3 × 120° = 360°, not 300°.') },
              { text: q('270°', '270°'), feedback: q('270° là ba hình vuông (3 × 90°).', '270° is three squares.') }
            ],
            explain: q('Mỗi góc lục giác đều là 120° ⇒ 3 × 120° = 360°.', '3 × 120° = 360°.')
          },
          {
            id: 'm9rp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bàn ăn xoay hình tròn đặt 6 đĩa cách đều quanh viền (đỉnh lục giác đều). Muốn đưa đĩa số 1 đến vị trí đĩa số 3 thuận chiều kim đồng hồ cần xoay bao nhiêu độ?',
              'A circular rotating table holds 6 evenly spaced dishes (regular hexagon). How many degrees clockwise moves dish 1 to dish 3?'),
            options: [
              { text: q('120°', '120°'), correct: true, feedback: q('Chính xác! Từ vị trí 1 sang 3 là 2 bước × 60° = 120°.', 'Correct! Two steps of 60° equal 120°.') },
              { text: q('60°', '60°'), feedback: q('60° mới đưa đĩa 1 sang vị trí đĩa 2 (1 bước).', '60° moves only 1 step to dish 2.') },
              { text: q('180°', '180°'), feedback: q('180° là 3 bước, đưa đĩa 1 sang vị trí đĩa 4.', '180° is 3 steps to dish 4.') },
              { text: q('90°', '90°'), feedback: q('90° không phải bội của 60°.', '90° is not a multiple of 60°.') }
            ],
            explain: q('2 bước × (360°/6) = 120°.', '2 × 60° = 120°.')
          },
          {
            id: 'm9rp-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu hai vật thể có dạng đa giác đều trong đời sống, cho biết số cạnh n và liệt kê các góc quay thuận chiều giữ nguyên hình của một trong hai vật thể đó.',
              'Name two real-world objects shaped like regular polygons, state their side count n, and list the clockwise preserving rotations for one of them.'),
            points: [
              q('Nêu ≥ 2 ví dụ thực tế đúng số cạnh (VD: tổ ong lục giác n = 6; biển STOP n = 8)', 'Give ≥ 2 valid examples with correct n (e.g., honeycomb n = 6; STOP sign n = 8)'),
              q('Tính đúng bước góc quay 360°/n', 'Compute the step angle 360°/n'),
              q('Liệt kê đủ n bội của 360°/n (VD: n = 6 → 60°, 120°, 180°, 240°, 300°, 360°)', 'List all n multiples of 360°/n')
            ],
            model: q('Hai ví dụ: (1) Ô tổ ong hoặc đầu bu-lông hình lục giác đều (n = 6); (2) Biển báo STOP hình bát giác đều (n = 8). Với lục giác đều, bước góc là 360°/6 = 60°, nên 6 phép quay thuận chiều giữ nguyên hình quanh tâm là: 60°, 120°, 180°, 240°, 300°, 360°.',
              'Two examples: (1) honeycomb cell / hex nut (regular hexagon, n = 6); (2) STOP sign (regular octagon, n = 8). For n = 6, step = 60°, so the 6 preserving clockwise rotations are 60°, 120°, 180°, 240°, 300°, 360°.'),
            explain: q('Đa giác đều n cạnh có đúng n phép quay thuận chiều giữ nguyên hình: k · 360°/n.', 'A regular n-gon has n clockwise preserving rotations: k · 360°/n.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-rp-def', front: q('Đa giác đều phải thỏa mãn mấy điều kiện?', 'What conditions define a regular polygon?'), back: q('Là đa giác lồi có tất cả các cạnh bằng nhau VÀ tất cả các góc bằng nhau.', 'Convex with all sides equal AND all angles equal.'), figure: { svg: picHook(), alt: q('Lục giác đều vs hình thoi.', 'Hexagon vs rhombus.') } },
          { id: 'r-rp-angle', front: q('Công thức tính mỗi góc trong của đa giác đều n cạnh?', 'Formula for each interior angle of a regular n-gon?'), back: q('(n − 2) · 180° / n (hoặc 180° − 360°/n).', '(n − 2) · 180° / n (or 180° − 360°/n).'), figure: { svg: picMap(), alt: q('Sơ đồ đa giác đều.', 'Regular polygon map.') } },
          { id: 'r-rp-rot', front: q('Những phép quay nào quanh tâm O giữ nguyên đa giác đều n cạnh?', 'Which rotations about O preserve a regular n-gon?'), back: q('Các phép quay thuận (hoặc ngược) chiều k · 360° / n với k = 1, 2, ..., n.', 'Clockwise (or counterclockwise) rotations k · 360° / n for k = 1, ..., n.'), figure: { svg: picRotation(), alt: q('Phép quay 120°.', '120° rotation.') } },
          { id: 'r-rp-counter', front: q('Vì sao hình thoi và hình chữ nhật nói chung không phải đa giác đều?', 'Why are general rhombuses and rectangles not regular?'), back: q('Hình thoi không bằng góc; hình chữ nhật không bằng cạnh. Chỉ hình vuông mới đủ cả hai.', 'Rhombuses lack equal angles; rectangles lack equal sides. Only squares have both.'), figure: { svg: picRectVsSquare(), alt: q('Chữ nhật và vuông.', 'Rectangle vs square.') } },
          { id: 'r-rp-tiling', front: q('Vì sao ba ô tổ ong hình lục giác đều ghép khít nhau tại một đỉnh?', 'Why do three regular honeycomb hexagons meet cleanly at a vertex?'), back: q('Vì mỗi góc trong lục giác đều là 120°, ba góc ghép lại vừa tròn 3 × 120° = 360°.', 'Each interior angle is 120°, so three together make 3 × 120° = 360°.'), figure: { svg: picApplyHoneycomb(), alt: q('Ba ô tổ ong lục giác đều.', 'Three regular honeycomb hexagons.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

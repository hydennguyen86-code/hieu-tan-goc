/* m9-cyclic-quad — Tứ giác nội tiếp
 * (Toán 9 tập hai, Chương IX Bài 29, Kết nối tri thức; trang 80–83).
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

  /* 1. Hook figure: Cyclic quad vs 60° rhombus */
  function picHook() {
    var Ox = 92, Oy = 122, R = 52;
    var pt = function (deg) {
      var a = deg * Math.PI / 180;
      return { x: r1(Ox + R * Math.cos(a)), y: r1(Oy + R * Math.sin(a)) };
    };
    var A = pt(-145), B = pt(-35), C = pt(45), D = pt(135);
    var s = '<line x1="180" y1="14" x2="180" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>';
    s += T(92, 22, '4 đỉnh trên (O)', '4 vertices on (O)', { size: 15, fill: '#15803d' });
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<polygon points="' + A.x + ',' + A.y + ' ' + B.x + ',' + B.y + ' ' + C.x + ',' + C.y + ' ' + D.x + ',' + D.y + '" fill="#dcfce7" fill-opacity="0.5" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="3.5" fill="' + BLUE + '"/>';

    s += T(268, 22, 'Hình thoi góc 60°', '60° Rhombus', { size: 15, fill: '#c2410c' });
    s += '<polygon points="268,68 338,122 268,176 198,122" fill="#ffedd5" fill-opacity="0.55" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="268" y="118" text-anchor="middle" font-size="15" font-weight="800" fill="#c2410c">60° + 60°</text>';
    s += '<text x="268" y="138" text-anchor="middle" font-size="15" font-weight="800" fill="#c2410c">120° ≠ 180°</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Opposite angles sum to 180° */
  function picOppSum() {
    var Ox = 104, Oy = 114, R = 58;
    var pt = function (deg) {
      var a = deg * Math.PI / 180;
      return { x: r1(Ox + R * Math.cos(a)), y: r1(Oy + R * Math.sin(a)) };
    };
    var A = pt(-130), B = pt(-25), C = pt(55), D = pt(150);
    var s = T(180, 22, 'Tổng hai góc đối bằng 180°', 'Opposite angles sum to 180°', { size: 15, weight: 800 });
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<polygon points="' + A.x + ',' + A.y + ' ' + B.x + ',' + B.y + ' ' + C.x + ',' + C.y + ' ' + D.x + ',' + D.y + '" fill="#dbeafe" fill-opacity="0.35" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="' + (A.x - 14) + '" y="' + (A.y - 4) + '" font-size="15" font-weight="800" fill="#1d4ed8">A</text>';
    s += '<text x="' + (B.x + 8) + '" y="' + (B.y - 2) + '" font-size="15" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="' + (C.x + 8) + '" y="' + (C.y + 12) + '" font-size="15" font-weight="800" fill="#1d4ed8">C</text>';
    s += '<text x="' + (D.x - 18) + '" y="' + (D.y + 10) + '" font-size="15" font-weight="800" fill="' + INK + '">D</text>';
    s += '<text x="190" y="96" font-size="16" font-weight="800" fill="#1d4ed8">∠A + ∠C = 180°</text>';
    s += '<text x="190" y="128" font-size="16" font-weight="800" fill="#15803d">∠B + ∠D = 180°</text>';
    s += T(266, 158, 'Hai cung gộp đủ 360°', 'Two arcs total 360°', { size: 15, fill: MUTED });
    return svgWrap(360, 204, s);
  }

  /* Why step 2: Rectangle & Square circumcircle */
  function picRectSquare() {
    var rx = 96, ry = 120, R = 48, rw = 38.4, rh = 28.8;
    var tx = 264, ty = 120;
    var pt = function (cx, cy, deg) {
      var a = deg * Math.PI / 180;
      return { x: r1(cx + R * Math.cos(a)), y: r1(cy + R * Math.sin(a)) };
    };
    var T1 = pt(tx, ty, -135), T2 = pt(tx, ty, -45), T3 = pt(tx, ty, 25), T4 = pt(tx, ty, 155);
    var s = '<line x1="180" y1="14" x2="180" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>';
    s += T(96, 22, 'Hình chữ nhật', 'Rectangle', { size: 15, fill: '#1d4ed8' });
    s += '<circle cx="' + rx + '" cy="' + ry + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<rect x="' + (rx - rw) + '" y="' + (ry - rh) + '" width="' + (2 * rw) + '" height="' + (2 * rh) + '" fill="#dbeafe" fill-opacity="0.35" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + (rx - rw) + '" y1="' + (ry - rh) + '" x2="' + (rx + rw) + '" y2="' + (ry + rh) + '" stroke="' + BLUE + '" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + rx + '" cy="' + ry + '" r="3.5" fill="' + BLUE + '"/>';

    s += T(264, 22, 'Hình thang cân', 'Isosceles trapezoid', { size: 15, fill: '#15803d' });
    s += '<circle cx="' + tx + '" cy="' + ty + '" r="' + R + '" fill="none" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="' + T1.x + ',' + T1.y + ' ' + T2.x + ',' + T2.y + ' ' + T3.x + ',' + T3.y + ' ' + T4.x + ',' + T4.y + '" fill="#dcfce7" fill-opacity="0.45" stroke="' + INK + '" stroke-width="2"/>';
    return svgWrap(360, 200, s);
  }

  /* Connect figure: Cyclic ABCD with A=70°, B=130° */
  function picConnectEx2() {
    var Ox = 114, Oy = 122, R = 56;
    var pt = function (deg) {
      var a = deg * Math.PI / 180;
      return { x: r1(Ox + R * Math.cos(a)), y: r1(Oy + R * Math.sin(a)) };
    };
    var A = pt(165), B = pt(-115), C = pt(-25), D = pt(75);
    var s = T(180, 22, 'Tứ giác ABCD nội tiếp (O)', 'Cyclic quadrilateral ABCD in (O)', { size: 15, weight: 800 });
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<polygon points="' + A.x + ',' + A.y + ' ' + B.x + ',' + B.y + ' ' + C.x + ',' + C.y + ' ' + D.x + ',' + D.y + '" fill="#dbeafe" fill-opacity="0.35" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="' + (A.x - 16) + '" y="' + (A.y + 5) + '" font-size="15" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="' + (B.x - 6) + '" y="' + (B.y - 8) + '" font-size="15" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="' + (C.x + 8) + '" y="' + (C.y + 4) + '" font-size="15" font-weight="800" fill="#1d4ed8">C</text>';
    s += '<text x="' + (D.x + 4) + '" y="' + (D.y + 16) + '" font-size="15" font-weight="800" fill="' + INK + '">D</text>';
    s += '<text x="206" y="88" font-size="16" font-weight="700" fill="' + INK + '">∠DAB = 70°</text>';
    s += '<text x="206" y="116" font-size="16" font-weight="700" fill="' + INK + '">∠ABC = 130°</text>';
    s += '<text x="206" y="148" font-size="16" font-weight="800" fill="#1d4ed8">∠BCD = ?</text>';
    s += '<text x="206" y="176" font-size="16" font-weight="800" fill="#15803d">∠CDA = ?</text>';
    return svgWrap(360, 206, s);
  }

  /* Apply figure: Rectangular window 60 x 80 inside circular arch */
  function picApplyArch() {
    var Ox = 180, Oy = 124, R = 60, rw = 36, rh = 48;
    var s = T(180, 22, 'Khung chữ nhật 60×80 trong vòm tròn', '60×80 frame inside a circular arch', { size: 15, weight: 800 });
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<rect x="' + (Ox - rw) + '" y="' + (Oy - rh) + '" width="' + (2 * rw) + '" height="' + (2 * rh) + '" fill="#dbeafe" fill-opacity="0.4" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + (Ox - rw) + '" y1="' + (Oy + rh) + '" x2="' + (Ox + rw) + '" y2="' + (Oy - rh) + '" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<text x="' + Ox + '" y="' + (Oy + rh + 20) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">60 cm</text>';
    s += '<text x="' + (Ox + rw + 10) + '" y="' + (Oy + 6) + '" font-size="15" font-weight="700" fill="' + INK + '">80 cm</text>';
    return svgWrap(360, 206, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Định nghĩa', 'Definition'), n: q('cả 4 đỉnh nằm trên một đường tròn', 'all 4 vertices lie on one circle'), c: BLUE },
      { t: q('Góc đối', 'Opposite'), n: q('∠A + ∠C = ∠B + ∠D = 180°', '∠A + ∠C = ∠B + ∠D = 180°'), c: GREEN },
      { t: q('Hình đặc biệt', 'Special'), n: q('chữ nhật, vuông, thang cân', 'rectangle, square, isos. trapezoid'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ tứ giác nội tiếp', 'Cyclic quadrilateral map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(82, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-cyclic-quad',
    version: 1,
    minutes: 30,
    summary: q(
      'Điều kiện tổng hai góc đối bằng 180° của tứ giác nội tiếp và cách tìm đường tròn ngoại tiếp hình chữ nhật, hình vuông, hình thang cân.',
      'The 180° opposite-angle condition for cyclic quadrilaterals and circumcircles of rectangles, squares, and isosceles trapezoids.'
    ),

    terms: [
      { vi: 'tứ giác nội tiếp', en: 'cyclic quadrilateral', note: q('tứ giác có cả bốn đỉnh cùng nằm trên một đường tròn', 'a quadrilateral whose four vertices all lie on a single circle') },
      { vi: 'đường tròn ngoại tiếp tứ giác', en: 'circumcircle of a quadrilateral', note: q('đường tròn đi qua cả bốn đỉnh của tứ giác nội tiếp', 'the circle passing through all four vertices of a cyclic quadrilateral') },
      { vi: 'hai góc đối nhau', en: 'opposite angles', note: q('cặp góc ở hai đỉnh không kề nhau (∠A và ∠C; ∠B và ∠D); tổng bằng 180° nếu nội tiếp', 'angles at non-adjacent vertices (∠A & ∠C; ∠B & ∠D); they sum to 180° when cyclic') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tứ giác nội tiếp', en: 'Cyclic quadrilaterals' }, url: 'https://www.youtube.com/watch?v=hCTC782ZrKY' },
      { kind: 'video', lang: 'vi', source: 'Thầy An', verified: '2026-12-17', title: { vi: 'Lí thuyết tứ giác nội tiếp', en: 'Cyclic quadrilateral theory' }, url: 'https://www.youtube.com/watch?v=mw7PznhvqtE' },
      { kind: 'video', lang: 'vi', source: 'Trung Anh Siêu Nhân', verified: '2026-12-17', title: { vi: 'Luyện tập tứ giác nội tiếp', en: 'Practice: cyclic quadrilaterals' }, url: 'https://www.youtube.com/watch?v=fg38TFRJsJk' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cyclic quadrilateral opposite angles proof (tiếng Anh)', 'Cyclic quadrilateral opposite angles proof (English)'), url: search('cyclic quadrilateral opposite angles 180 proof') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Which quadrilaterals are cyclic (tiếng Anh)', 'Which quadrilaterals are cyclic (English)'), url: search('which quadrilaterals are cyclic rectangle trapezoid') }
    ],

    steps: {
      hook: {
        scenario: q('Mọi tam giác đều có một đường tròn đi qua cả ba đỉnh. Vậy với tứ giác — chẳng hạn một hình thoi có góc 60° — ta có vẽ được đường tròn đi qua cả bốn đỉnh không?',
          'Every triangle has a circle through all three vertices. What about a 60° rhombus—can one circle pass through all four vertices?'),
        figure: { svg: picHook(), alt: q('Tứ giác nội tiếp (trái) đối chiếu hình thoi góc 60° không nội tiếp được (phải).', 'Cyclic quadrilateral (left) vs 60° rhombus that is not cyclic (right).') },
        text: q('Một hình thoi có góc 60° có nội tiếp được đường tròn nào không?', 'Can a 60° rhombus be inscribed in any circle?'),
        prompt: q('Hình thoi góc 60° có phải tứ giác nội tiếp không?', 'Is a 60° rhombus a cyclic quadrilateral?'),
        options: [
          { text: q('Có, vì bốn cạnh bằng nhau', 'Yes, because all four sides are equal') },
          { text: q('Không, vì tổng hai góc đối 60° + 60° = 120° ≠ 180°', 'No, because opposite angles sum to 120° ≠ 180°') },
          { text: q('Có, tâm nằm ở giao hai đường chéo', 'Yes, centered at the diagonal intersection') }
        ],
        answer: 1,
        reveal: q('Không! Tứ giác nội tiếp bắt buộc có tổng hai góc đối bằng 180°. Hình thoi góc 60° có hai góc đối cộng bằng 120° ≠ 180° nên không có đường tròn nào đi qua cả 4 đỉnh.',
          'No! A cyclic quadrilateral must have opposite angles summing to 180°. A 60° rhombus gives 120° ≠ 180°, so it is not cyclic.')
      },

      explore: {
        intro: q('Kéo đỉnh D vào trong, lên trên hoặc ra ngoài đường tròn qua A, B, C để theo dõi tổng ∠B + ∠D thay đổi quanh mốc 180°.',
          'Move vertex D inside, onto, or outside the circle through A, B, C and observe ∠B + ∠D around 180°.'),
        widget: 'm9-cyclic-quad/drag-d',
        tasks: [
          { id: 'hit-in', auto: true, text: q('Chọn “D nằm trong (O)” và xem tổng ∠B + ∠D lớn hơn hay nhỏ hơn 180°.', 'Click “D inside (O)” and check if ∠B + ∠D exceeds 180°.') },
          { id: 'hit-out', auto: true, text: q('Chọn “D nằm ngoài (O)” rồi đưa lại “D nằm trên (O)” để thấy đúng 180°.', 'Click “D outside (O)” then back to “D on (O)” to hit exactly 180°.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Định lí góc đối và các tứ giác đặc biệt', 'Opposite-angles theorem and special quadrilaterals'),
            items: [
              {
                svg: picOppSum(),
                alt: q('Tứ giác ABCD nội tiếp (O) có ∠A + ∠C = 180° và ∠B + ∠D = 180°.', 'Cyclic ABCD in (O) with ∠A + ∠C = 180° and ∠B + ∠D = 180°.'),
                text: q('Hai góc đối của tứ giác nội tiếp chắn hai cung ghép thành 360°, nên tổng chúng bằng 180° (và ngược lại).', 'Opposite angles subtend two arcs totalling 360°, so they sum to 180° (and conversely).')
              },
              {
                svg: picRectSquare(),
                alt: q('Hình chữ nhật có bán kính bằng nửa đường chéo và hình thang cân nội tiếp đường tròn.', 'Rectangle with R = half diagonal and cyclic isosceles trapezoid.'),
                text: q('Hình chữ nhật, hình vuông (R = nửa đường chéo) và hình thang cân đều luôn nội tiếp đường tròn.', 'Rectangles, squares (R = half diagonal), and isosceles trapezoids are always cyclic.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm góc kề với góc đối: trong hình bình hành hay hình thoi, hai góc KỀ bù nhau (180°), nhưng hai góc ĐỐI lại không bù nhau nên không nội tiếp được.',
              'Do not confuse adjacent with opposite angles: parallelograms and rhombuses have supplementary adjacent angles, not opposite ones.')
          },
          {
            type: 'check',
            question: {
              id: 'm9cq-w1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Trong các tứ giác sau, hình nào LUÔN nội tiếp được một đường tròn?',
                'Which quadrilateral below is ALWAYS cyclic?'),
              options: [
                { text: q('Hình thang cân', 'Isosceles trapezoid'), correct: true, feedback: q('Chính xác! Trong hình thang cân, hai góc kề đáy bằng nhau và hai góc kề cạnh bên bù nhau nên hai góc đối luôn có tổng 180°.', 'Correct! Equal base angles and supplementary same-side interior angles guarantee opposite angles sum to 180°.') },
                { text: q('Hình bình hành bất kì', 'Any parallelogram'), feedback: q('Hình bình hành chỉ nội tiếp khi có góc vuông (hình chữ nhật).', 'Only rectangular parallelograms are cyclic.') },
                { text: q('Hình thoi bất kì', 'Any rhombus'), feedback: q('Hình thoi chỉ nội tiếp khi là hình vuông.', 'A rhombus is cyclic only when it is a square.') },
                { text: q('Hình thang vuông không phải hình chữ nhật', 'Non-rectangular right trapezoid'), feedback: q('Góc tù đối diện góc 90° tạo tổng lớn hơn 180°.', 'An obtuse angle opposite 90° exceeds 180°.') }
              ],
              explain: q('Hình chữ nhật, hình vuông và hình thang cân đều có tổng hai góc đối bằng 180°.', 'Rectangles, squares, and isosceles trapezoids always have opposite angles summing to 180°.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9cq-w2',
              type: 'mcq',
              kind: 'find-error',
              prompt: q('Nam nói: “Hình bình hành ABCD có ∠A + ∠B = 180° nên ABCD nội tiếp”. Nam sai ở đâu?',
                'Nam says: “Parallelogram ABCD has ∠A + ∠B = 180°, so ABCD is cyclic.” Where is Nam wrong?'),
              options: [
                { text: q('∠A và ∠B là hai góc kề, không phải hai góc đối', '∠A and ∠B are adjacent, not opposite'), correct: true, feedback: q('Chuẩn xác! Muốn nội tiếp phải kiểm tra cặp góc đối ∠A + ∠C = 180°.', 'Spot on! Cyclicity checks opposite angles ∠A + ∠C = 180°.') },
                { text: q('Trong hình bình hành, ∠A + ∠B chỉ bằng 90°', 'In a parallelogram ∠A + ∠B is 90°'), feedback: q('∠A + ∠B = 180° là đúng, nhưng đó là hai góc kề nhau.', '∠A + ∠B = 180° is true, just for adjacent angles.') },
                { text: q('Tứ giác nội tiếp cần tổng hai góc đối bằng 360°', 'Opposite angles must sum to 360°'), feedback: q('Tổng bốn góc mới là 360°; tổng hai góc đối là 180°.', 'Opposite angles sum to 180°, not 360°.') }
              ],
              explain: q('Điều kiện nội tiếp là tổng hai góc ĐỐI (∠A + ∠C = 180°), không phải hai góc kề.', 'Cyclicity requires OPPOSITE angles to sum to 180°.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt tứ giác nội tiếp.', 'Cyclic quadrilateral overview map.') },
        keyPoints: [
          { svg: picOppSum(), alt: q('Tổng hai góc đối 180°.', 'Opposite angles 180°.'), text: q('Tứ giác lồi nội tiếp ⇔ tổng hai góc đối bằng 180°.', 'Convex quad is cyclic ⇔ opposite angles sum to 180°.') },
          { svg: picRectSquare(), alt: q('Hình chữ nhật và hình thang cân.', 'Rectangle & isosceles trapezoid.'), text: q('Hình chữ nhật, hình vuông, hình thang cân luôn nội tiếp.', 'Rectangles, squares, isosceles trapezoids are always cyclic.') },
          { svg: picHook(), alt: q('Hình thoi không nội tiếp.', 'Non-cyclic rhombus.'), text: q('Hình bình hành và hình thoi nói chung không nội tiếp.', 'General parallelograms and rhombuses are not cyclic.') }
        ],
        links: [
          { lesson: 'm9-inscribed-angles', note: q('Định lí góc nội tiếp là cơ sở chứng minh tổng hai góc đối bằng 180°.', 'Inscribed angles prove why opposite angles sum to 180°.') },
          { lesson: 'm9-circum-incircle', note: q('Mọi tam giác đều nội tiếp được, còn tứ giác cần điều kiện góc đối.', 'Every triangle is cyclic, whereas quadrilaterals need an extra angle condition.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cq-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectEx2(), alt: q('Tứ giác ABCD nội tiếp (O) có góc DAB = 70°, góc ABC = 130°.', 'Cyclic ABCD in (O) with ∠DAB = 70°, ∠ABC = 130°.') },
            prompt: q('Cho tứ giác ABCD nội tiếp (O) có ∠DAB = 70°, ∠ABC = 130° (xem hình). Số đo ∠BCD và ∠CDA lần lượt là bao nhiêu?',
              'In cyclic ABCD with ∠DAB = 70° and ∠ABC = 130° (see figure), what are ∠BCD and ∠CDA?'),
            options: [
              { text: q('110° và 50°', '110° and 50°'), correct: true, feedback: q('Đúng rồi! ∠BCD = 180° − 70° = 110° và ∠CDA = 180° − 130° = 50°.', 'Right! ∠BCD = 180° − 70° = 110° and ∠CDA = 180° − 130° = 50°.') },
              { text: q('50° và 110°', '50° and 110°'), feedback: q('Đảo thứ tự: C đối diện A (110°), còn D đối diện B (50°).', 'Reversed: C is opposite A (110°), D is opposite B (50°).') },
              { text: q('70° và 130°', '70° and 130°'), feedback: q('Hai góc đối bù nhau (tổng 180°), không phải bằng nhau.', 'Opposite angles sum to 180°, not equal.') },
              { text: q('100° và 60°', '100° and 60°'), feedback: q('Kiểm tra phép trừ: 180° − 70° = 110° và 180° − 130° = 50°.', 'Check subtraction: 110° and 50°.') }
            ],
            explain: q('∠BCD = 180° − ∠DAB = 110°; ∠CDA = 180° − ∠ABC = 50°.', '∠BCD = 110° and ∠CDA = 50°.')
          },
          {
            id: 'm9cq-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Hình chữ nhật ABCD có AB = 3 cm, AD = 4 cm. Bán kính R của đường tròn ngoại tiếp hình chữ nhật ABCD bằng bao nhiêu?',
              'Rectangle ABCD has AB = 3 cm and AD = 4 cm. What is its circumradius R?'),
            options: [
              { text: q('2,5 cm', '2.5 cm'), correct: true, feedback: q('Tuyệt vời! Đường chéo BD = √(3² + 4²) = 5 cm, nên R = BD / 2 = 2,5 cm.', 'Awesome! Diagonal BD = 5 cm, so R = 2.5 cm.') },
              { text: q('5 cm', '5 cm'), feedback: q('5 cm là cả đường chéo BD (đường kính); bán kính bằng một nửa là 2,5 cm.', '5 cm is the full diagonal; halve it for R = 2.5 cm.') },
              { text: q('3,5 cm', '3.5 cm'), feedback: q('3,5 cm là trung bình hai cạnh, không phải nửa đường chéo.', '3.5 cm averages the sides.') },
              { text: q('2 cm', '2 cm'), feedback: q('2 cm là nửa cạnh AD, ngắn hơn bán kính ngoại tiếp.', '2 cm is half of AD, too short.') }
            ],
            explain: q('BD = √(3² + 4²) = 5 cm ⇒ R = BD / 2 = 2,5 cm.', 'BD = 5 cm ⇒ R = 2.5 cm.')
          },
          {
            id: 'm9cq-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Hình vuông MNPQ có cạnh 6 cm. Bán kính đường tròn ngoại tiếp hình vuông đó là bao nhiêu?',
              'Square MNPQ has side 6 cm. What is its circumradius?'),
            options: [
              { text: q('3√2 cm', '3√2 cm'), correct: true, feedback: q('Chính xác! Đường chéo là 6√2 cm, nên R = 6√2 / 2 = 3√2 cm.', 'Correct! Diagonal is 6√2 cm, so R = 3√2 cm.') },
              { text: q('6√2 cm', '6√2 cm'), feedback: q('6√2 cm là cả đường chéo; cần chia đôi thành 3√2 cm.', '6√2 cm is the full diagonal; halve it.') },
              { text: q('3 cm', '3 cm'), feedback: q('3 cm là bán kính nội tiếp (chạm 4 cạnh), không phải ngoại tiếp.', '3 cm is the inradius, not circumradius.') },
              { text: q('3√3 cm', '3√3 cm'), feedback: q('Đường chéo hình vuông dùng √2, không phải √3.', 'Square diagonals use √2, not √3.') }
            ],
            explain: q('Đường chéo hình vuông cạnh 6 cm là 6√2 cm ⇒ R = 3√2 cm.', 'Diagonal = 6√2 cm ⇒ R = 3√2 cm.')
          },
          {
            id: 'm9cq-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Tứ giác PQRS có bốn góc liên tiếp 85°, 110°, 95°, 70°. Bình cộng 85° + 110° = 195° ≠ 180° rồi kết luận PQRS không nội tiếp. Bình sai ở đâu?',
              'Quad PQRS has consecutive angles 85°, 110°, 95°, 70°. Binh adds 85° + 110° = 195° ≠ 180° and says PQRS is not cyclic. What is Binh’s error?'),
            options: [
              { text: q('Cộng nhầm hai góc kề nhau; hai cặp góc đối đều bù nhau', 'Added adjacent angles; both opposite angle pairs are supplementary'), correct: true, feedback: q('Rất tốt! Cặp góc đối là (P, R): 85° + 95° = 180° và (Q, S): 110° + 70° = 180°, nên PQRS nội tiếp.', 'Well done! Opposite pairs (P, R) and (Q, S) both sum to 180°, so PQRS is cyclic.') },
              { text: q('Cộng sai phép tính; hai góc đầu tiên có tổng đúng bằng góc bẹt', 'Added wrong; the first two angles actually sum to a straight angle'), feedback: q('85° + 110° = 195° tính đúng, lỗi ở chỗ chọn sai cặp góc (kề thay vì đối).', 'The sum 195° is arithmetically right; the mistake is picking adjacent angles.') },
              { text: q('Tứ giác nội tiếp bắt buộc phải có bốn góc bằng nhau', 'A cyclic quadrilateral must have all four angles equal'), feedback: q('Tứ giác nội tiếp không cần bốn góc bằng nhau.', 'Cyclic quadrilaterals need not have equal angles.') },
              { text: q('Bình kết luận đúng vì tứ giác không có góc vuông nào', 'Binh is right because there are no right angles'), feedback: q('Không cần góc vuông, chỉ cần tổng hai góc đối bằng 180°.', 'Right angles are not required—only opposite angles summing to 180°.') }
            ],
            explain: q('∠P + ∠R = 85° + 95° = 180° nên PQRS là tứ giác nội tiếp.', '∠P + ∠R = 180° makes PQRS cyclic.')
          },
          {
            id: 'm9cq-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong tứ giác ABCD nội tiếp (O), kéo dài cạnh AB qua B đến E tạo góc ngoài ∠CBE = 82°. Góc trong đối diện ∠ADC bằng bao nhiêu?',
              'In cyclic ABCD, extend AB past B to E so exterior angle ∠CBE = 82°. What is opposite interior angle ∠ADC?'),
            options: [
              { text: q('82°', '82°'), correct: true, feedback: q('Chuẩn xác! ∠CBE và ∠ADC cùng bù với ∠ABC nên ∠ADC = ∠CBE = 82°.', 'Exact! Both ∠CBE and ∠ADC supplement ∠ABC, so ∠ADC = 82°.') },
              { text: q('98°', '98°'), feedback: q('98° là góc trong ∠ABC; góc đối ∠ADC = 180° − 98° = 82°.', '98° is ∠ABC; ∠ADC = 180° − 98° = 82°.') },
              { text: q('90°', '90°'), feedback: q('Không nhất thiết 90°; ∠ADC luôn bằng góc ngoài ∠CBE.', 'Not 90°; ∠ADC equals ∠CBE.') },
              { text: q('164°', '164°'), feedback: q('Không nhân đôi góc ngoài; hai góc bằng nhau là 82°.', 'Do not double it; it equals 82°.') }
            ],
            explain: q('∠ABC = 180° − 82° = 98° ⇒ ∠ADC = 180° − 98° = 82°.', '∠ABC = 98° ⇒ ∠ADC = 82°.')
          },
          {
            id: 'm9cq-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Cho tứ giác ABCD có ∠A = ∠C = 90°. Vì sao trung điểm O của đoạn BD là tâm đường tròn ngoại tiếp tứ giác ABCD?',
              'Quadrilateral ABCD has ∠A = ∠C = 90°. Why is midpoint O of BD the circumcenter of ABCD?'),
            options: [
              { text: q('Hai tam giác vuông BAD, BCD chung cạnh huyền BD nên OA = OB = OC = OD', 'Right triangles BAD and BCD share hypotenuse BD, so OA = OB = OC = OD'), correct: true, feedback: q('Hoàn toàn đúng! Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên O cách đều cả 4 đỉnh.', 'Spot on! Median to hypotenuse equals half BD, so O is equidistant from A, B, C, D.') },
              { text: q('Vì hai đường chéo AC và BD luôn vuông góc', 'Because AC and BD are always perpendicular'), feedback: q('AC và BD không nhất thiết vuông góc.', 'AC and BD need not be perpendicular.') },
              { text: q('Vì bốn cạnh của tứ giác bắt buộc bằng nhau', 'Because all four sides must be equal'), feedback: q('Bốn cạnh không cần bằng nhau.', 'The sides need not be equal.') }
            ],
            explain: q('Trong △BAD và △BCD vuông tại A, C ta có OA = OC = OB = OD = BD/2.', 'OA = OC = OB = OD = BD/2 in both right triangles.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng tính chất đường tròn ngoại tiếp hình chữ nhật và hình thang cân vào thiết kế vòm cửa và đồ gỗ.',
          'Apply circumcircles of rectangles and isosceles trapezoids to arch framing and furniture design.'),
        figure: { svg: picApplyArch(), alt: q('Khung cửa sổ chữ nhật 60 cm × 80 cm nằm khít trong vòm tròn.', '60 cm × 80 cm rectangular frame inscribed in a circular arch.') },
        mission: q('Đo chiều dài, chiều rộng bìa một cuốn vở hình chữ nhật rồi tính bán kính đường tròn nhỏ nhất bao quanh cả bốn góc bìa vở.',
          'Measure a rectangular notebook cover and compute the radius of the smallest circle passing through all four corners.'),
        questions: [
          {
            id: 'm9cq-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyArch(), alt: q('Khung chữ nhật 60×80 trong vòm tròn.', '60×80 frame in circular arch.') },
            prompt: q('Khung cửa sổ chữ nhật rộng 60 cm, cao 80 cm lắp vừa khít trong một vòm tròn chạm cả bốn góc. Đường kính của vòm tròn đó bằng bao nhiêu?',
              'A 60 cm by 80 cm rectangular window fits inside a circular arch touching all four corners. What is the circle’s diameter?'),
            options: [
              { text: q('100 cm', '100 cm'), correct: true, feedback: q('Chính xác! Đường kính bằng độ dài đường chéo: √(60² + 80²) = 100 cm.', 'Correct! The diameter equals the diagonal: √(60² + 80²) = 100 cm.') },
              { text: q('50 cm', '50 cm'), feedback: q('50 cm là bán kính R; đề hỏi ĐƯỜNG KÍNH nên là 100 cm.', '50 cm is the radius; the diameter is 100 cm.') },
              { text: q('140 cm', '140 cm'), feedback: q('140 cm là 60 + 80, lớn hơn đường chéo.', '140 cm is 60 + 80, larger than the diagonal.') },
              { text: q('80 cm', '80 cm'), feedback: q('Đường tròn đường kính 80 cm không bao nổi 4 góc khung.', 'An 80 cm circle cannot reach all four corners.') }
            ],
            explain: q('Đường kính ngoại tiếp hình chữ nhật bằng đường chéo √(60² + 80²) = 100 cm.', 'Circumdiameter = diagonal = √(60² + 80²) = 100 cm.')
          },
          {
            id: 'm9cq-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Mặt bàn hình thang cân ABCD (AB // CD) nội tiếp vành tròn. Biết góc ở đáy lớn ∠D = 68°. Góc đối diện ∠B bằng bao nhiêu?',
              'An isosceles trapezoid tabletop ABCD (AB // CD) is inscribed in a circular rim with ∠D = 68°. What is opposite angle ∠B?'),
            options: [
              { text: q('112°', '112°'), correct: true, feedback: q('Đúng rồi! Vì ABCD nội tiếp nên ∠B = 180° − ∠D = 180° − 68° = 112°.', 'Right! Since ABCD is cyclic, ∠B = 180° − 68° = 112°.') },
              { text: q('122°', '122°'), feedback: q('Kiểm tra phép trừ: 180° − 68° = 112°, không phải 122°.', 'Check subtraction: 180° − 68° = 112°.') },
              { text: q('68°', '68°'), feedback: q('68° là góc ở đáy lớn còn lại ∠C, không phải ∠B.', '68° is ∠C, not opposite angle ∠B.') },
              { text: q('102°', '102°'), feedback: q('102° + 68° = 170° < 180°.', '102° + 68° = 170° < 180°.') }
            ],
            explain: q('∠B + ∠D = 180° ⇒ ∠B = 180° − 68° = 112°.', '∠B = 180° − 68° = 112°.')
          },
          {
            id: 'm9cq-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Cho tam giác ABC có hai đường cao BE và CF (E ∈ AC, F ∈ AB). Giải thích vì sao tứ giác BCEF nội tiếp đường tròn và chỉ ra tâm đường tròn đó.',
              'In △ABC with altitudes BE and CF (E on AC, F on AB), explain why quadrilateral BCEF is cyclic and name its circumcenter.'),
            points: [
              q('Chỉ ra ∠BFC = ∠BEC = 90° do BE, CF là đường cao', 'Note ∠BFC = ∠BEC = 90° from the altitudes'),
              q('Hai tam giác vuông BFC và BEC chung cạnh huyền BC', 'Right triangles BFC and BEC share hypotenuse BC'),
              q('Trung điểm M của BC thỏa MB = MC = ME = MF = BC/2 ⇒ BCEF nội tiếp đường tròn tâm M', 'Midpoint M of BC satisfies MB = MC = ME = MF = BC/2 ⇒ BCEF is cyclic centered at M')
            ],
            model: q('Vì BE, CF là đường cao nên ∠BEC = ∠BFC = 90°. Gọi M là trung điểm BC. Trong hai tam giác vuông BEC và BFC chung cạnh huyền BC, trung tuyến ứng với cạnh huyền cho MB = MC = ME = MF = BC/2. Vậy BCEF nội tiếp đường tròn tâm M.',
              'Since BE and CF are altitudes, ∠BEC = ∠BFC = 90°. Let M be the midpoint of BC. In right triangles BEC and BFC, medians to the shared hypotenuse give MB = MC = ME = MF = BC/2, so BCEF is cyclic with center M.'),
            explain: q('Hai đỉnh liên tiếp cùng nhìn cạnh BC dưới góc 90° luôn cùng thuộc đường tròn đường kính BC.', 'Two vertices viewing BC at 90° lie on the circle with diameter BC.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-cq-def', front: q('Tứ giác nội tiếp là gì?', 'What is a cyclic quadrilateral?'), back: q('Là tứ giác có cả bốn đỉnh nằm trên một đường tròn.', 'A quadrilateral whose four vertices all lie on one circle.'), figure: { svg: picHook(), alt: q('Tứ giác nội tiếp.', 'Cyclic quad.') } },
          { id: 'r-cq-thm', front: q('Định lí góc đối của tứ giác nội tiếp phát biểu thế nào?', 'What is the opposite-angles theorem for cyclic quadrilaterals?'), back: q('Tứ giác lồi nội tiếp khi và chỉ khi tổng số đo hai góc đối nhau bằng 180°.', 'A convex quadrilateral is cyclic iff its opposite angles sum to 180°.'), figure: { svg: picOppSum(), alt: q('Tổng góc đối 180°.', 'Opposite angles sum to 180°.') } },
          { id: 'r-cq-rect', front: q('Tâm và bán kính đường tròn ngoại tiếp hình chữ nhật (hoặc hình vuông)?', 'Circumcenter and radius of a rectangle or square?'), back: q('Tâm là giao hai đường chéo, bán kính R bằng một nửa độ dài đường chéo.', 'Center is the diagonal intersection; radius R is half the diagonal.'), figure: { svg: picRectSquare(), alt: q('Hình chữ nhật nội tiếp.', 'Inscribed rectangle.') } },
          { id: 'r-cq-trap', front: q('Vì sao hình bình hành nói chung không nội tiếp được?', 'Why is a general parallelogram not cyclic?'), back: q('Vì hai góc đối của hình bình hành bằng nhau; trừ khi bằng 90°, tổng chúng khác 180°.', 'Its opposite angles are equal, so unless they are 90° their sum is not 180°.'), figure: { svg: picHook(), alt: q('Hình thoi góc 60°.', '60° rhombus.') } },
          { id: 'r-cq-ext', front: q('Góc ngoài tại một đỉnh tứ giác nội tiếp liên hệ gì với góc trong đối diện?', 'How does an exterior angle of a cyclic quad relate to the opposite interior angle?'), back: q('Chúng bằng nhau, vì cả hai đều bù với góc trong tại đỉnh đang xét.', 'They are equal, since both are supplementary to the same interior angle.'), figure: { svg: picConnectEx2(), alt: q('Tứ giác nội tiếp ABCD.', 'Cyclic quadrilateral ABCD.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

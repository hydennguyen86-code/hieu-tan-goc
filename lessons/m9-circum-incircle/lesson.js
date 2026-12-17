/* m9-circum-incircle — Đường tròn ngoại tiếp và đường tròn nội tiếp tam giác
 * (Toán 9 tập hai, Chương IX Bài 28, Kết nối tri thức; trang 72–79).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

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

  /* 1. Hook figure (distinct from why figures): Circumcircle vs Incircle */
  function picHook() {
    var Ax = 90, Ay = 72, Bx = 46, By = 158, Cx = 142, Cy = 158;
    var D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    var Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    var Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;
    var R = Math.hypot(Ax - Ox, Ay - Oy);

    var Dx = 268, Dy = 72, Ex = 216, Ey = 158, Fx = 320, Fy = 158;
    var da = Math.hypot(Ex - Fx, Ey - Fy), db = Math.hypot(Dx - Fx, Dy - Fy), dc = Math.hypot(Dx - Ex, Dy - Ey);
    var p = da + db + dc, sp = p / 2;
    var Ix = (da * Dx + db * Ex + dc * Fx) / p;
    var Iy = (da * Dy + db * Ey + dc * Fy) / p;
    var r = Math.sqrt(sp * (sp - da) * (sp - db) * (sp - dc)) / sp;

    var s = '<line x1="180" y1="14" x2="180" y2="196" stroke="#cbd5e1" stroke-dasharray="4 4"/>';
    s += T(92, 22, 'Qua 3 đỉnh (O)', 'Through 3 vertices', { size: 15, fill: '#1d4ed8' });
    s += '<circle cx="' + r1(Ox) + '" cy="' + r1(Oy) + '" r="' + r1(R) + '" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<polygon points="' + Ax + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + r1(Ox) + '" cy="' + r1(Oy) + '" r="4" fill="' + BLUE + '"/>';
    s += '<text x="' + r1(Ox + 8) + '" y="' + r1(Oy + 5) + '" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';

    s += T(268, 22, 'Chạm 3 cạnh (I)', 'Tangent to 3 sides', { size: 15, fill: '#15803d' });
    s += '<circle cx="' + r1(Ix) + '" cy="' + r1(Iy) + '" r="' + r1(r) + '" fill="#dcfce7" fill-opacity="0.55" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="' + Dx + ',' + Dy + ' ' + Ex + ',' + Ey + ' ' + Fx + ',' + Fy + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + r1(Ix) + '" cy="' + r1(Iy) + '" r="4" fill="' + GREEN + '"/>';
    s += '<text x="' + r1(Ix + 8) + '" y="' + r1(Iy + 5) + '" font-size="16" font-weight="800" fill="#15803d">I</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Right triangle circumcircle */
  function picRight() {
    var Ox = 180, Oy = 120, R = 54;
    var Bx = Ox - R, By = Oy, Cx = Ox + R, Cy = Oy;
    var ang = -2.2;
    var Ax = r1(Ox + R * Math.cos(ang)), Ay = r1(Oy + R * Math.sin(ang));
    var s = T(180, 22, 'Tam giác vuông: tâm O là trung điểm BC', 'Right triangle: O is midpoint of BC', { size: 15, weight: 800 });
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<polygon points="' + Ax + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '" fill="#dbeafe" fill-opacity="0.3" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + Ox + '" cy="' + Oy + '" r="4.5" fill="' + BLUE + '"/>';
    s += '<text x="' + Ox + '" y="' + (Oy + 20) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';
    s += '<text x="' + (Ax - 12) + '" y="' + (Ay - 6) + '" font-size="16" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="' + (Bx - 16) + '" y="' + (By + 5) + '" font-size="16" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="' + (Cx + 8) + '" y="' + (Cy + 5) + '" font-size="16" font-weight="800" fill="' + INK + '">C</text>';
    s += '<text x="180" y="198" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">R = BC / 2</text>';
    return svgWrap(360, 212, s);
  }

  /* Why step 2: Equilateral triangle R = a√3/3, r = a√3/6 */
  function picEquilateral() {
    var Gx = 122, Gy = 124, R = 58, r = 29;
    var p1x = Gx, p1y = Gy - R;
    var p2x = r1(Gx - R * Math.sqrt(3) / 2), p2y = Gy + r;
    var p3x = r1(Gx + R * Math.sqrt(3) / 2), p3y = Gy + r;
    var s = T(180, 22, 'Tam giác đều cạnh a: chung tâm G', 'Equilateral (side a): shared center G', { size: 15, weight: 800 });
    s += '<circle cx="' + Gx + '" cy="' + Gy + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<circle cx="' + Gx + '" cy="' + Gy + '" r="' + r + '" fill="#dcfce7" fill-opacity="0.5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="' + p1x + ',' + p1y + ' ' + p2x + ',' + p2y + ' ' + p3x + ',' + p3y + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + Gx + '" cy="' + Gy + '" r="4" fill="' + ORANGE + '"/>';
    s += '<text x="' + (Gx + 8) + '" y="' + (Gy + 5) + '" font-size="16" font-weight="800" fill="' + ORANGE + '">G</text>';
    s += '<text x="206" y="102" font-size="16" font-weight="800" fill="#1d4ed8">R = a√3 / 3</text>';
    s += '<text x="206" y="132" font-size="16" font-weight="800" fill="#15803d">r = a√3 / 6</text>';
    s += '<text x="206" y="162" font-size="16" font-weight="800" fill="' + ORANGE + '">R = 2r</text>';
    return svgWrap(360, 204, s);
  }

  /* Why step 3: Obtuse triangle circumcenter outside */
  function picObtuse() {
    var Ax = 112, Ay = 78, Bx = 166, By = 122, Cx = 266, Cy = 110;
    var D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    var Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    var Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;
    var R = Math.hypot(Ax - Ox, Ay - Oy);
    var s = T(180, 22, 'Tam giác tù: tâm O nằm ngoài', 'Obtuse triangle: O lies outside', { size: 15, weight: 800, fill: '#c2410c' });
    s += '<circle cx="' + r1(Ox) + '" cy="' + r1(Oy) + '" r="' + r1(R) + '" fill="none" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="5 3"/>';
    s += '<polygon points="' + Ax + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '" fill="#ffedd5" fill-opacity="0.55" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + r1(Ox) + '" cy="' + r1(Oy) + '" r="4.5" fill="' + ORANGE + '"/>';
    s += '<text x="' + r1(Ox + 8) + '" y="' + r1(Oy + 5) + '" font-size="16" font-weight="800" fill="' + ORANGE + '">O</text>';
    s += '<text x="' + (Ax - 14) + '" y="' + (Ay - 4) + '" font-size="15" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="' + (Bx - 10) + '" y="' + (By + 18) + '" font-size="15" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="' + (Cx + 8) + '" y="' + (Cy + 6) + '" font-size="15" font-weight="800" fill="' + INK + '">C</text>';
    return svgWrap(360, 198, s);
  }

  /* Connect figure: Incenter angles (SGK Ví dụ 3: A=40, B=60, C=80) */
  function picConnectIncenter() {
    var Ax = 180, Ay = 58, Bx = 78, By = 172, Cx = 282, Cy = 172;
    var a = Math.hypot(Bx - Cx, By - Cy), b = Math.hypot(Ax - Cx, Ay - Cy), c = Math.hypot(Ax - Bx, Ay - By);
    var p = a + b + c, sp = p / 2;
    var Ix = (a * Ax + b * Bx + c * Cx) / p;
    var Iy = (a * Ay + b * By + c * Cy) / p;
    var r = Math.sqrt(sp * (sp - a) * (sp - b) * (sp - c)) / sp;

    var s = T(180, 22, 'Tam giác ABC ngoại tiếp đường tròn (I)', 'Triangle ABC around incircle (I)', { size: 15, weight: 800 });
    s += '<circle cx="' + r1(Ix) + '" cy="' + r1(Iy) + '" r="' + r1(r) + '" fill="#dcfce7" fill-opacity="0.45" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="' + Ax + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + Bx + '" y1="' + By + '" x2="' + r1(Ix) + '" y2="' + r1(Iy) + '" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<line x1="' + Cx + '" y1="' + Cy + '" x2="' + r1(Ix) + '" y2="' + r1(Iy) + '" stroke="' + BLUE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + r1(Ix) + '" cy="' + r1(Iy) + '" r="4" fill="' + GREEN + '"/>';
    s += '<text x="' + r1(Ix + 8) + '" y="' + r1(Iy - 4) + '" font-size="16" font-weight="800" fill="#15803d">I</text>';
    s += '<text x="' + Ax + '" y="' + (Ay - 6) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">A (40°)</text>';
    s += '<text x="' + (Bx - 8) + '" y="' + (By + 18) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">B (60°)</text>';
    s += '<text x="' + (Cx + 8) + '" y="' + (Cy + 18) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">C (80°)</text>';
    return svgWrap(360, 206, s);
  }

  /* Apply figure: Cutting largest circular tabletop from equilateral board side 12 dm */
  function picApplyWood() {
    var Gx = 180, Gy = 132, R = 60, r = 30;
    var p1x = Gx, p1y = Gy - R;
    var p2x = r1(Gx - R * Math.sqrt(3) / 2), p2y = Gy + r;
    var p3x = r1(Gx + R * Math.sqrt(3) / 2), p3y = Gy + r;
    var s = T(180, 22, 'Cắt tấm tròn lớn nhất từ ván đều 12 dm', 'Largest disc from 12 dm equilateral board', { size: 15, weight: 800 });
    s += '<polygon points="' + p1x + ',' + p1y + ' ' + p2x + ',' + p2y + ' ' + p3x + ',' + p3y + '" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>';
    s += '<circle cx="' + Gx + '" cy="' + Gy + '" r="' + r + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<line x1="' + Gx + '" y1="' + Gy + '" x2="' + Gx + '" y2="' + (Gy + r) + '" stroke="' + RED + '" stroke-width="2"/>';
    s += '<text x="' + (Gx + 10) + '" y="' + (Gy + 18) + '" font-size="16" font-weight="800" fill="' + RED + '">r</text>';
    s += '<text x="' + Gx + '" y="' + (Gy + r + 24) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">a = 12 dm</text>';
    return svgWrap(360, 200, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Ngoại tiếp O', 'Circum O'), n: q('giao 3 trung trực; vuông: R = c/2', '3 perp bisectors; right: R = c/2'), c: BLUE },
      { t: q('Nội tiếp I', 'Incircle I'), n: q('giao 3 phân giác; luôn ở trong', '3 angle bisectors; always inside'), c: GREEN },
      { t: q('Tam giác đều', 'Equilateral'), n: q('R = a√3/3, r = a√3/6 (R = 2r)', 'R = a√3/3, r = a√3/6 (R = 2r)'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ ngoại tiếp và nội tiếp', 'Circumcircle & incircle map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(82, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-circum-incircle',
    version: 1,
    minutes: 30,
    summary: q(
      'Cách xác định tâm, bán kính đường tròn ngoại tiếp và nội tiếp tam giác, đặc biệt với tam giác vuông và tam giác đều.',
      'How to find the center and radius of a triangle’s circumcircle and incircle, especially for right and equilateral triangles.'
    ),

    terms: [
      { vi: 'đường tròn ngoại tiếp', en: 'circumcircle', note: q('đường tròn đi qua cả ba đỉnh của tam giác; tâm O là giao ba đường trung trực', 'circle through all three vertices; center O is where the three perpendicular bisectors meet') },
      { vi: 'đường tròn nội tiếp', en: 'incircle', note: q('đường tròn tiếp xúc với cả ba cạnh của tam giác; tâm I là giao ba đường phân giác trong', 'circle tangent to all three sides; center I is where the three internal angle bisectors meet') },
      { vi: 'đường trung trực', en: 'perpendicular bisector', note: q('đường thẳng vuông góc với một cạnh tại trung điểm của cạnh đó', 'line perpendicular to a side at its midpoint') },
      { vi: 'đường phân giác trong', en: 'internal angle bisector', note: q('tia chia đôi một góc trong tam giác, cách đều hai cạnh của góc đó', 'ray bisecting an interior angle, equidistant from its two sides') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đường tròn ngoại tiếp, nội tiếp', en: 'Circumcircle and incircle' }, url: 'https://www.youtube.com/watch?v=6HgCMojJfQQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đường tròn ngoại tiếp tam giác', en: 'Circumcircle of a triangle' }, url: 'https://www.youtube.com/watch?v=6KEbO_62j6M' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-17', title: { vi: 'Tâm ngoại tiếp tam giác', en: 'The circumcentre' }, url: 'https://www.youtube.com/watch?v=XgBrzlXo_EA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circumcenter vs Incenter of a triangle (tiếng Anh)', 'Circumcenter vs Incenter of a triangle (English)'), url: search('circumcenter and incenter of a triangle explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circumradius and inradius formulas (tiếng Anh)', 'Circumradius and inradius formulas (English)'), url: search('circumradius and inradius right equilateral triangle') }
    ],

    steps: {
      hook: {
        scenario: q('Trên khu đất hình tam giác, kĩ sư muốn đặt một tháp phát sóng cách đều ba đỉnh và một bồn hoa tròn lớn nhất chạm cả ba con đường bao quanh.',
          'On a triangular plot, an engineer wants a tower equidistant from all three corners and the largest circular flowerbed touching all three roads.'),
        figure: { svg: picHook(), alt: q('Đường tròn ngoại tiếp đi qua 3 đỉnh (trái) và đường tròn nội tiếp chạm 3 cạnh (phải).', 'Circumcircle through 3 vertices (left) and incircle tangent to 3 sides (right).') },
        text: q('Hai tâm O (tháp phát sóng) và I (bồn hoa) có luôn trùng nhau không?', 'Do centers O (tower) and I (flowerbed) always coincide?'),
        prompt: q('Khi nào hai tâm O và I trùng nhau?', 'When do centers O and I coincide?'),
        options: [
          { text: q('Luôn trùng nhau ở mọi tam giác', 'Always in every triangle') },
          { text: q('Chỉ trùng nhau ở tam giác đều', 'Only in an equilateral triangle') },
          { text: q('Không bao giờ trùng nhau', 'Never coincide') }
        ],
        answer: 1,
        reveal: q('Chỉ trùng nhau ở tam giác đều! Thông thường, tâm ngoại tiếp O là giao ba đường trung trực, còn tâm nội tiếp I là giao ba đường phân giác nên là hai điểm khác nhau.',
          'Only in an equilateral triangle! Generally O (perpendicular bisectors) and I (angle bisectors) are two distinct points.')
      },

      explore: {
        intro: q('Kéo thanh trượt hoặc chọn nhanh loại tam giác để xem tâm ngoại tiếp O và tâm nội tiếp I di chuyển ra sao.',
          'Drag the slider or click triangle presets to watch circumcenter O and incenter I move.'),
        widget: 'm9-circum-incircle/drag-vertex',
        tasks: [
          { id: 'hit-right', auto: true, text: q('Chọn “Tam giác vuông (tại B)” để thấy tâm O rơi đúng lên trung điểm cạnh huyền.', 'Click “Right triangle (at B)” to see O land on the hypotenuse midpoint.') },
          { id: 'hit-obtuse', auto: true, text: q('Chọn “Tam giác tù (tại B)” để thấy tâm O thoát ra ngoài trong khi tâm I vẫn ở trong.', 'Click “Obtuse triangle (at B)” to see O move outside while I stays inside.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai đường tròn đặc biệt của mọi tam giác', 'Two special circles of every triangle'),
            items: [
              {
                svg: picRight(),
                alt: q('Tam giác vuông ABC nội tiếp đường tròn có tâm O là trung điểm cạnh huyền BC.', 'Right triangle ABC inscribed in circle with center O at hypotenuse midpoint BC.'),
                text: q('Tâm ngoại tiếp O là giao ba trung trực; riêng tam giác vuông có O là trung điểm cạnh huyền, R = c/2.', 'Circumcenter O meets three perpendicular bisectors; in right triangles O is the hypotenuse midpoint, R = c/2.')
              },
              {
                svg: picEquilateral(),
                alt: q('Tam giác đều cạnh a có đường tròn ngoại tiếp bán kính a√3/3 và nội tiếp bán kính a√3/6.', 'Equilateral triangle of side a with R = a√3/3 and r = a√3/6.'),
                text: q('Tâm nội tiếp I là giao ba phân giác trong; tam giác đều cạnh a có R = a√3/3 và r = a√3/6.', 'Incenter I meets three angle bisectors; equilateral side a gives R = a√3/3 and r = a√3/6.')
              },
              {
                svg: picObtuse(),
                alt: q('Tam giác tù ABC có tâm đường tròn ngoại tiếp O nằm hẳn ngoài tam giác.', 'Obtuse triangle ABC with circumcenter O lying outside.'),
                text: q('Tâm nội tiếp I luôn nằm trong tam giác, còn tâm ngoại tiếp O nằm ngoài khi tam giác tù.', 'Incenter I is always inside, whereas circumcenter O lies outside for obtuse triangles.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm trung trực với phân giác: đường trung trực cách đều hai đỉnh (tìm tâm ngoại tiếp O), còn đường phân giác cách đều hai cạnh (tìm tâm nội tiếp I).',
              'Never confuse perpendicular bisectors (equidistant from vertices → O) with angle bisectors (equidistant from sides → I).')
          },
          {
            type: 'check',
            question: {
              id: 'm9cic-w1',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Cho tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Bán kính R của đường tròn ngoại tiếp tam giác ABC bằng bao nhiêu?',
                'Right triangle ABC (at A) has AB = 6 cm and AC = 8 cm. What is its circumradius R?'),
              options: [
                { text: q('5 cm', '5 cm'), correct: true, feedback: q('Chính xác! Cạnh huyền BC = √(6² + 8²) = 10 cm, suy ra R = BC / 2 = 5 cm.', 'Correct! Hypotenuse BC = 10 cm, so R = BC / 2 = 5 cm.') },
                { text: q('10 cm', '10 cm'), feedback: q('10 cm là đường kính BC; bán kính R bằng một nửa là 5 cm.', '10 cm is the diameter BC; halve it for R = 5 cm.') },
                { text: q('7 cm', '7 cm'), feedback: q('7 cm là trung bình cộng hai cạnh góc vuông, không phải nửa cạnh huyền.', '7 cm averages the legs instead of halving the hypotenuse.') },
                { text: q('4 cm', '4 cm'), feedback: q('4 cm là nửa cạnh AC, nhỏ hơn nửa cạnh huyền 5 cm.', '4 cm is half of AC, less than 5 cm.') }
              ],
              explain: q('Theo Pythagore BC = 10 cm là đường kính ngoại tiếp ⇒ R = 10 / 2 = 5 cm.', 'By Pythagoras BC = 10 cm is the circumdiameter ⇒ R = 5 cm.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9cic-w2',
              type: 'mcq',
              kind: 'find-error',
              prompt: q('Lan nói: “Muốn vẽ đường tròn ngoại tiếp tam giác, ta lấy giao ba đường phân giác làm tâm”. Lan nhầm ở đâu?',
                'Lan says: “Use the three angle bisectors to find the circumcenter.” What did Lan confuse?'),
              options: [
                { text: q('Phân giác tìm tâm nội tiếp; trung trực mới tìm tâm ngoại tiếp', 'Angle bisectors give the incenter; perpendicular bisectors give the circumcenter'), correct: true, feedback: q('Chuẩn xác! Giao ba đường trung trực cách đều ba đỉnh, còn giao ba phân giác cách đều ba cạnh.', 'Spot on! Perpendicular bisectors are equidistant from vertices; angle bisectors from sides.') },
                { text: q('Phải lấy giao ba đường cao làm tâm ngoại tiếp', 'Should use the three altitudes instead'), feedback: q('Giao ba đường cao là trực tâm, không cách đều ba đỉnh.', 'Three altitudes meet at the orthocenter.') },
                { text: q('Lan nói đúng cho mọi tam giác', 'Lan is right for every triangle'), feedback: q('Chỉ đúng ở tam giác đều; tam giác thường hai tâm này tách rời nhau.', 'True only for equilateral triangles.') }
              ],
              explain: q('Tâm ngoại tiếp O là giao ba đường trung trực; tâm nội tiếp I là giao ba đường phân giác.', 'Circumcenter O uses perpendicular bisectors; incenter I uses angle bisectors.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt ngoại tiếp, nội tiếp và tam giác đều.', 'Overview map of circumcircle, incircle, and equilateral formulas.') },
        keyPoints: [
          { svg: picRight(), alt: q('Tam giác vuông ngoại tiếp.', 'Right triangle circumcircle.'), text: q('Tam giác vuông: O là trung điểm cạnh huyền, R = c/2.', 'Right triangle: O is hypotenuse midpoint, R = c/2.') },
          { svg: picEquilateral(), alt: q('Tam giác đều.', 'Equilateral triangle.'), text: q('Tam giác đều cạnh a: R = a√3/3, r = a√3/6.', 'Equilateral side a: R = a√3/3, r = a√3/6.') },
          { svg: picObtuse(), alt: q('Tâm O ở tam giác tù.', 'Obtuse circumcenter.'), text: q('Tâm I luôn ở trong; tâm O ra ngoài khi tam giác tù.', 'Incenter I is always inside; O goes outside when obtuse.') }
        ],
        links: [
          { lesson: 'm9-line-circle', note: q('Tính chất tiếp tuyến giải thích vì sao đường tròn nội tiếp tiếp xúc ba cạnh.', 'Tangent properties explain why the incircle touches all three sides.') },
          { lesson: 'm9-inscribed-angles', note: q('Liên hệ góc nội tiếp chắn nửa đường tròn với tam giác vuông nội tiếp.', 'Connect inscribed right angles to right triangles in a circle.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cic-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho tam giác đều cạnh 6 cm. Bán kính đường tròn ngoại tiếp R và bán kính đường tròn nội tiếp r lần lượt là bao nhiêu?',
              'For an equilateral triangle of side 6 cm, what are its circumradius R and inradius r?'),
            options: [
              { text: q('R = 2√3 cm và r = √3 cm', 'R = 2√3 cm and r = √3 cm'), correct: true, feedback: q('Đúng rồi! R = 6√3 / 3 = 2√3 cm và r = 6√3 / 6 = √3 cm (luôn có R = 2r).', 'Right! R = 6√3/3 = 2√3 cm and r = 6√3/6 = √3 cm.') },
              { text: q('R = 3√3 cm và r = √3 cm', 'R = 3√3 cm and r = √3 cm'), feedback: q('3√3 cm là đường cao, không phải bán kính ngoại tiếp (R bằng 2/3 đường cao).', '3√3 cm is the altitude, not R.') },
              { text: q('R = 2√3 cm và r = 2 cm', 'R = 2√3 cm and r = 2 cm'), feedback: q('r = a√3 / 6 = √3 cm, không phải 2 cm.', 'r = √3 cm, not 2 cm.') },
              { text: q('R = √3 cm và r = 2√3 cm', 'R = √3 cm and r = 2√3 cm'), feedback: q('Bị đảo ngược: đường tròn ngoại tiếp luôn lớn hơn nội tiếp (R > r).', 'Swapped: circumradius R is always greater than inradius r.') }
            ],
            explain: q('Áp dụng R = a√3/3 = 2√3 cm và r = a√3/6 = √3 cm.', 'Using R = a√3/3 = 2√3 cm and r = a√3/6 = √3 cm.')
          },
          {
            id: 'm9cic-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectIncenter(), alt: q('Tam giác ABC ngoại tiếp (I) có góc A = 40°, B = 60°, C = 80° và hai phân giác BI, CI.', 'Triangle ABC around (I) with A=40°, B=60°, C=80° and bisectors BI, CI.') },
            prompt: q('Tam giác ABC ngoại tiếp đường tròn (I) với ∠A = 40°, ∠B = 60° (xem hình). Số đo góc BIC bằng bao nhiêu?',
              'Triangle ABC circumscribes (I) with ∠A = 40° and ∠B = 60° (see figure). What is ∠BIC?'),
            options: [
              { text: q('110°', '110°'), correct: true, feedback: q('Tuyệt vời! ∠C = 80°; vì BI, CI là phân giác nên ∠IBC = 30°, ∠ICB = 40° ⇒ ∠BIC = 180° − 70° = 110°.', 'Great! ∠IBC = 30° and ∠ICB = 40°, so ∠BIC = 180° − 70° = 110°.') },
              { text: q('100°', '100°'), feedback: q('Kiểm tra tổng góc trong △BIC: 180° − 30° − 40° = 110°.', 'Check △BIC: 180° − 30° − 40° = 110°.') },
              { text: q('120°', '120°'), feedback: q('120° là số đo góc CIA, không phải góc BIC.', '120° is angle CIA, not BIC.') },
              { text: q('130°', '130°'), feedback: q('130° là số đo góc AIB, không phải góc BIC.', '130° is angle AIB, not BIC.') }
            ],
            explain: q('∠IBC = 60°/2 = 30°, ∠ICB = 80°/2 = 40° ⇒ ∠BIC = 180° − 30° − 40° = 110°.', '∠IBC = 30° and ∠ICB = 40° ⇒ ∠BIC = 110°.')
          },
          {
            id: 'm9cic-p3',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Tam giác MNP có độ dài ba cạnh là 5 cm, 6 cm và 9 cm. Tâm đường tròn ngoại tiếp tam giác MNP nằm ở đâu?',
              'Triangle MNP has side lengths 5 cm, 6 cm, and 9 cm. Where does its circumcenter lie?'),
            options: [
              { text: q('Bên ngoài tam giác', 'Outside the triangle'), correct: true, feedback: q('Chuẩn xác! Vì 5² + 6² = 61 < 81 = 9² nên tam giác MNP tù, suy ra tâm O nằm ngoài.', 'Exact! 5² + 6² = 61 < 9² = 81 means the triangle is obtuse, so O lies outside.') },
              { text: q('Bên trong tam giác', 'Inside the triangle'), feedback: q('Chỉ nằm trong khi tam giác nhọn (a² + b² > c²).', 'Only inside for acute triangles.') },
              { text: q('Trên trung điểm cạnh dài 9 cm', 'On the midpoint of the 9 cm side'), feedback: q('Chỉ nằm trên cạnh huyền khi 5² + 6² = 9² (tam giác vuông).', 'Only on the longest side if it were a right triangle.') },
              { text: q('Trùng với một đỉnh', 'At a vertex'), feedback: q('Tâm ngoại tiếp không bao giờ trùng với đỉnh tam giác.', 'Circumcenter never coincides with a vertex.') }
            ],
            explain: q('5² + 6² = 61 < 81 = 9² ⇒ tam giác tù ⇒ tâm ngoại tiếp nằm ngoài.', '5² + 6² < 9² ⇒ obtuse triangle ⇒ circumcenter outside.')
          },
          {
            id: 'm9cic-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Một tam giác đều nội tiếp đường tròn (O) bán kính R = 4 cm. Hùng lấy độ dài cạnh bằng đường kính 2R = 8 cm. Hùng sai ở đâu?',
              'An equilateral triangle is inscribed in a circle of radius R = 4 cm. Hung sets the side equal to the diameter 2R = 8 cm. What is Hung’s error?'),
            options: [
              { text: q('Cạnh tam giác đều nội tiếp bằng R√3, ngắn hơn đường kính', 'The inscribed equilateral side equals R√3, shorter than the diameter'), correct: true, feedback: q('Chính xác! Từ R = a√3 / 3 suy ra a = R√3 = 4√3 ≈ 6,93 cm, nhỏ hơn đường kính 8 cm.', 'Correct! R = a√3 / 3 gives a = R√3 = 4√3 ≈ 6.93 cm < 8 cm.') },
              { text: q('Cạnh tam giác đều nội tiếp phải bằng R√2 như hình vuông', 'The inscribed equilateral side equals R√2 like a square'), feedback: q('R√2 là cạnh hình vuông nội tiếp; tam giác đều có cạnh R√3.', 'R√2 is for an inscribed square; equilateral triangles use R√3.') },
              { text: q('Cạnh tam giác đều luôn bằng đúng bán kính đường tròn ngoại tiếp', 'The side always equals the circumradius itself'), feedback: q('Cạnh bằng R là của lục giác đều, không phải tam giác đều.', 'Side = R holds for a regular hexagon, not a triangle.') },
              { text: q('Hùng tính đúng vì cạnh tam giác đều đi qua tâm đường tròn', 'Hung is right because the side passes through the center'), feedback: q('Không có cạnh nào của tam giác đều đi qua tâm O.', 'No side of an equilateral triangle passes through O.') }
            ],
            explain: q('a = R√3 = 4√3 cm < 2R = 8 cm.', 'a = R√3 = 4√3 cm < 2R = 8 cm.')
          },
          {
            id: 'm9cic-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu tăng độ dài cả ba cạnh của một tam giác lên gấp đôi thì bán kính đường tròn nội tiếp r thay đổi thế nào?',
              'If all three sides of a triangle are doubled, how does its inradius r change?'),
            options: [
              { text: q('Tăng gấp đôi', 'Doubles'), correct: true, feedback: q('Đúng bản chất! Diện tích tăng 4 lần còn nửa chu vi tăng 2 lần, nên r = S/p tăng 2 lần.', 'Spot on! Area scales by 4 and semiperimeter by 2, so r = S/p doubles.') },
              { text: q('Tăng gấp bốn lần', 'Quadruples'), feedback: q('Diện tích mới tăng 4 lần; bán kính là độ dài nên chỉ tăng gấp đôi.', 'Area quadruples; length doubles.') },
              { text: q('Không thay đổi', 'Stays unchanged'), feedback: q('Phóng to tam giác gấp đôi thì đường tròn nội tiếp cũng lớn gấp đôi.', 'Scaling the triangle scales its incircle too.') },
              { text: q('Giảm một nửa', 'Halves'), feedback: q('Tam giác lớn lên thì r phải tăng theo.', 'A larger triangle has a larger inradius.') }
            ],
            explain: q('Hai tam giác đồng dạng tỉ số 2 có tỉ số bán kính nội tiếp bằng 2.', 'Similar triangles with scale factor 2 have inradii in ratio 2.')
          },
          {
            id: 'm9cic-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao tâm I của đường tròn nội tiếp luôn nằm bên trong mọi tam giác (kể cả tam giác tù)?',
              'Why does the incenter I always lie inside every triangle (even obtuse ones)?'),
            options: [
              { text: q('Vì hai tia phân giác trong luôn cắt nhau bên trong tam giác', 'Because internal angle bisectors always intersect inside the triangle'), correct: true, feedback: q('Rất chính xác! Mỗi tia phân giác trong đi vào miền trong tam giác nên giao điểm I luôn nằm trong.', 'Exact! Internal angle bisectors travel through the interior, so their intersection I is always inside.') },
              { text: q('Vì mọi tam giác đều có ba góc nhọn', 'Because every triangle has three acute angles'), feedback: q('Tam giác tù vẫn có một góc lớn hơn 90° nhưng tâm nội tiếp I vẫn nằm trong.', 'Obtuse triangles still have their incenter inside.') },
              { text: q('Vì đường tròn nội tiếp luôn có bán kính bằng một nửa đường tròn ngoại tiếp', 'Because r always equals R/2'), feedback: q('R = 2r chỉ đúng với tam giác đều; nói chung R ≥ 2r.', 'R = 2r holds only for equilateral triangles.') }
            ],
            explain: q('Các tia phân giác trong đều nằm trong miền tam giác nên giao điểm I luôn ở bên trong.', 'Internal angle bisectors lie inside the triangle, so I is always inside.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng công thức bán kính nội tiếp tam giác đều và ngoại tiếp tam giác vuông vào cắt gỗ và bố trí trạm cứu hộ.',
          'Apply equilateral inradius and right-triangle circumradius to woodworking and rescue station placement.'),
        figure: { svg: picApplyWood(), alt: q('Miếng ván tam giác đều cạnh 12 dm và tấm tròn nội tiếp lớn nhất bán kính r.', 'Equilateral 12 dm board with largest inscribed circle of radius r.') },
        mission: q('Vẽ một tam giác nhọn và một tam giác tù trên giấy, gấp giấy tìm hai đường trung trực để tự kiểm tra vị trí tâm O.',
          'Draw an acute and an obtuse triangle on paper and fold two perpendicular bisectors to check where O lands.'),
        questions: [
          {
            id: 'm9cic-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyWood(), alt: q('Miếng ván tam giác đều cạnh 12 dm có đường tròn nội tiếp.', 'Equilateral 12 dm board with incircle.') },
            prompt: q('Xưởng gỗ muốn cắt tấm tròn lớn nhất từ miếng ván tam giác đều cạnh 12 dm. Bán kính tấm tròn lớn nhất đó là bao nhiêu?',
              'A carpenter cuts the largest circular disc from an equilateral board of side 12 dm. What is its radius?'),
            options: [
              { text: q('2√3 dm', '2√3 dm'), correct: true, feedback: q('Hoàn toàn đúng! Tấm tròn lớn nhất là đường tròn nội tiếp, có r = 12√3 / 6 = 2√3 dm (≈ 3,46 dm).', 'Exact! The largest disc is the incircle with r = 12√3/6 = 2√3 dm (≈ 3.46 dm).') },
              { text: q('4√3 dm', '4√3 dm'), feedback: q('4√3 dm là bán kính ngoại tiếp (nằm ngoài miếng ván).', '4√3 dm is the circumradius, outside the board.') },
              { text: q('6 dm', '6 dm'), feedback: q('6 dm là nửa cạnh, lớn hơn bán kính nội tiếp 2√3 ≈ 3,46 dm.', '6 dm exceeds the inradius 2√3 ≈ 3.46 dm.') },
              { text: q('3√3 dm', '3√3 dm'), feedback: q('3√3 dm là nửa đường cao, vẫn vượt khỏi đường tròn nội tiếp.', '3√3 dm is half the altitude, still too big.') }
            ],
            explain: q('Bán kính đường tròn nội tiếp tam giác đều cạnh 12 dm là r = 12√3 / 6 = 2√3 dm.', 'Inradius of an equilateral triangle with side 12 dm is 12√3/6 = 2√3 dm.')
          },
          {
            id: 'm9cic-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ba trạm cứu hộ A, B, C tạo tam giác vuông tại A với AB = 9 km, AC = 12 km. Kho vật tư đặt cách đều cả ba trạm sẽ cách mỗi trạm bao nhiêu ki-lô-mét?',
              'Three rescue posts A, B, C form a right triangle at A with AB = 9 km and AC = 12 km. How far is a depot equidistant from all three posts?'),
            options: [
              { text: q('7,5 km', '7.5 km'), correct: true, feedback: q('Chính xác! Cạnh huyền BC = √(9² + 12²) = 15 km, nên kho nằm ở trung điểm BC với R = 7,5 km.', 'Correct! Hypotenuse BC = 15 km, so the depot is at its midpoint with R = 7.5 km.') },
              { text: q('15 km', '15 km'), feedback: q('15 km là cả cạnh huyền BC; bán kính ngoại tiếp bằng nửa BC là 7,5 km.', '15 km is the full hypotenuse; halve it to get 7.5 km.') },
              { text: q('10,5 km', '10.5 km'), feedback: q('10,5 km là trung bình 9 và 12, không phải R.', '10.5 km averages 9 and 12.') },
              { text: q('6 km', '6 km'), feedback: q('6 km là nửa cạnh AC, không cách đều điểm B.', '6 km is half of AC, not equidistant from B.') }
            ],
            explain: q('BC = √(9² + 12²) = 15 km ⇒ R = BC / 2 = 7,5 km.', 'BC = 15 km ⇒ R = BC/2 = 7.5 km.')
          },
          {
            id: 'm9cic-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu cách dùng thước kẻ và compa dựng tâm ngoại tiếp O và tâm nội tiếp I của tam giác ABC, rồi giải thích vì sao I cách đều cả ba cạnh.',
              'State how to construct circumcenter O and incenter I of △ABC with straightedge and compass, and explain why I is equidistant from all three sides.'),
            points: [
              q('Dựng hai đường trung trực của hai cạnh bất kì, giao điểm là tâm ngoại tiếp O', 'Construct two perpendicular bisectors; their intersection is circumcenter O'),
              q('Dựng hai tia phân giác trong của hai góc bất kì, giao điểm là tâm nội tiếp I', 'Construct two internal angle bisectors; their intersection is incenter I'),
              q('Điểm trên phân giác cách đều hai cạnh của góc nên I cách đều AB, BC, CA', 'Points on an angle bisector are equidistant from both sides, so I is equidistant from AB, BC, CA')
            ],
            model: q('Dựng hai đường trung trực của AB, AC cắt nhau tại tâm ngoại tiếp O (OA = OB = OC). Dựng hai phân giác trong góc B, C cắt nhau tại tâm nội tiếp I. Vì I thuộc phân giác góc B và C nên I cách đều BA, BC và CA, tức cách đều ba cạnh.',
              'Intersect two perpendicular bisectors for O, and two internal angle bisectors for I. Because every point on an angle bisector is equidistant from both sides of the angle, I is equidistant from AB, BC, and CA.'),
            explain: q('Tính chất đường trung trực cho khoảng cách đều tới đỉnh; tính chất tia phân giác cho khoảng cách đều tới cạnh.', 'Perpendicular bisectors equalize vertex distances; angle bisectors equalize side distances.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-cic-circum', front: q('Tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường nào?', 'Which three lines meet at the circumcenter?'), back: q('Giao điểm của ba đường trung trực; cách đều ba đỉnh tam giác.', 'The three perpendicular bisectors; equidistant from all three vertices.'), figure: { svg: picHook(), alt: q('Đường tròn ngoại tiếp và nội tiếp.', 'Circumcircle and incircle.') } },
          { id: 'r-cic-in', front: q('Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường nào?', 'Which three lines meet at the incenter?'), back: q('Giao điểm của ba đường phân giác trong; luôn nằm bên trong tam giác và cách đều ba cạnh.', 'The three internal angle bisectors; always inside and equidistant from all three sides.'), figure: { svg: picConnectIncenter(), alt: q('Tâm nội tiếp I.', 'Incenter I.') } },
          { id: 'r-cic-right', front: q('Tâm và bán kính đường tròn ngoại tiếp tam giác vuông cạnh huyền c?', 'Circumcenter and circumradius of a right triangle with hypotenuse c?'), back: q('Tâm là trung điểm cạnh huyền, bán kính R = c / 2.', 'Center is the hypotenuse midpoint, radius R = c / 2.'), figure: { svg: picRight(), alt: q('Tam giác vuông nội tiếp.', 'Right triangle circumcircle.') } },
          { id: 'r-cic-eq', front: q('Bán kính R và r của tam giác đều cạnh a bằng bao nhiêu?', 'What are R and r for an equilateral triangle of side a?'), back: q('R = a√3 / 3 và r = a√3 / 6 (luôn có R = 2r).', 'R = a√3 / 3 and r = a√3 / 6 (always R = 2r).'), figure: { svg: picEquilateral(), alt: q('Tam giác đều.', 'Equilateral triangle.') } },
          { id: 'r-cic-obtuse', front: q('Vị trí tâm ngoại tiếp O thay đổi thế nào theo loại tam giác?', 'How does circumcenter O move with triangle type?'), back: q('Tam giác nhọn: O ở trong; tam giác vuông: O là trung điểm cạnh huyền; tam giác tù: O ở ngoài.', 'Acute: O inside; right: O at hypotenuse midpoint; obtuse: O outside.'), figure: { svg: picObtuse(), alt: q('Tâm O của tam giác tù nằm ngoài.', 'Obtuse circumcenter outside.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* m9-line-circle — Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến
 * (Toán 9 tập một, Chương V Bài 16, Kết nối tri thức; trang 99–103; manifest ghi Bài 16–17).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): bicycle wheel touching flat road */
  function picHook() {
    var s = T(180, 24, 'Bánh xe chạm mặt đường tại 1 điểm H', 'Wheel meets flat road at 1 point H', { size: 16, weight: 800 });
    s += '<line x1="20" y1="168" x2="340" y2="168" stroke="' + INK + '" stroke-width="3"/>';
    s += '<circle cx="170" cy="108" r="60" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<line x1="170" y1="108" x2="170" y2="168" stroke="' + ORANGE + '" stroke-width="2.6"/>';
    s += '<path d="M 170 156 L 182 156 L 182 168" fill="none" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<circle cx="170" cy="108" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="170" cy="168" r="5.5" fill="' + RED + '"/>';
    s += '<text x="154" y="112" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="178" y="140" text-anchor="start" font-size="16" font-weight="800" fill="' + ORANGE + '">R</text>';
    s += '<text x="170" y="190" text-anchor="middle" font-size="16" font-weight="800" fill="' + RED + '">H</text>';
    s += T(288, 140, 'Mặt đường', 'Road', { size: 15, fill: INK });
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Three relative positions */
  function picThreeCases() {
    var s = T(180, 24, 'So sánh khoảng cách d = OH với R', 'Compare distance d = OH with R', { size: 16, weight: 800 });
    /* Secant */
    s += '<circle cx="58" cy="102" r="34" fill="#f0fdf4" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<line x1="76" y1="54" x2="76" y2="150" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<line x1="58" y1="102" x2="76" y2="102" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<circle cx="58" cy="102" r="3.5" fill="' + INK + '"/>';
    s += '<circle cx="76" cy="73" r="4" fill="' + GREEN + '"/><circle cx="76" cy="131" r="4" fill="' + GREEN + '"/>';
    s += '<text x="62" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">d &lt; R</text>';
    s += T(62, 190, 'Cắt (2)', 'Secant (2)', { size: 15, fill: INK });
    /* Tangent */
    s += '<circle cx="170" cy="102" r="34" fill="#fff7ed" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<line x1="204" y1="54" x2="204" y2="150" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<line x1="170" y1="102" x2="204" y2="102" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<circle cx="170" cy="102" r="3.5" fill="' + INK + '"/><circle cx="204" cy="102" r="4.5" fill="' + ORANGE + '"/>';
    s += '<text x="180" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">d = R</text>';
    s += T(180, 190, 'Tiếp xúc (1)', 'Tangent (1)', { size: 15, fill: INK });
    /* Disjoint */
    s += '<circle cx="274" cy="102" r="34" fill="#fef2f2" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<line x1="324" y1="54" x2="324" y2="150" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<line x1="274" y1="102" x2="324" y2="102" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<circle cx="274" cy="102" r="3.5" fill="' + INK + '"/>';
    s += '<text x="296" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="' + RED + '">d &gt; R</text>';
    s += T(296, 190, 'Ngoài (0)', 'Disjoint (0)', { size: 15, fill: INK });
    return svgWrap(360, 226, s);
  }

  /* Why step 2: Tangent test OH perp a */
  function picTangentTest() {
    var s = T(180, 24, 'Dấu hiệu nhận biết tiếp tuyến', 'Tangent line test (OH ⊥ a)', { size: 16, weight: 800 });
    s += '<circle cx="140" cy="116" r="54" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.6"/>';
    s += '<line x1="194" y1="54" x2="194" y2="178" stroke="' + ORANGE + '" stroke-width="2.8"/>';
    s += '<line x1="140" y1="116" x2="194" y2="116" stroke="' + GREEN + '" stroke-width="2.4"/>';
    s += '<line x1="140" y1="116" x2="194" y2="74" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<path d="M 182 116 L 182 104 L 194 104" fill="none" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<circle cx="140" cy="116" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="194" cy="116" r="5" fill="' + ORANGE + '"/>';
    s += '<circle cx="194" cy="74" r="4.5" fill="' + RED + '"/>';
    s += '<text x="124" y="122" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="206" y="122" text-anchor="start" font-size="16" font-weight="800" fill="' + ORANGE + '">H</text>';
    s += '<text x="206" y="78" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">X</text>';
    s += '<text x="206" y="172" text-anchor="start" font-size="16" font-weight="800" fill="' + ORANGE + '">a</text>';
    s += T(286, 114, 'OX > OH = R', 'OX > OH = R', { size: 15, fill: RED });
    return svgWrap(360, 198, s);
  }

  /* Why step 3: Two intersecting tangents */
  function picTwoTangents() {
    var s = T(180, 24, 'Hai tiếp tuyến cắt nhau tại M', 'Two tangents meeting at M', { size: 16, weight: 800 });
    var cx = 112, cy = 118, R = 52;
    /* M = (302, 118), OM = 190, cos = 52/190 = 0.2737, sin = 0.9618 */
    var ax = 126, ay = 68, bx = 126, by = 168, mx = 302, my = 118;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.6"/>';
    s += '<line x1="' + mx + '" y1="' + my + '" x2="' + ax + '" y2="' + ay + '" stroke="' + ORANGE + '" stroke-width="2.6"/>';
    s += '<line x1="' + mx + '" y1="' + my + '" x2="' + bx + '" y2="' + by + '" stroke="' + ORANGE + '" stroke-width="2.6"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax + '" y2="' + ay + '" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx + '" y2="' + by + '" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx + '" y2="' + my + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="' + ax + '" cy="' + ay + '" r="5" fill="' + ORANGE + '"/>';
    s += '<circle cx="' + bx + '" cy="' + by + '" r="5" fill="' + ORANGE + '"/>';
    s += '<circle cx="' + mx + '" cy="' + my + '" r="5" fill="' + GREEN + '"/>';
    s += '<text x="' + (cx - 12) + '" y="' + (cy + 5) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="' + ax + '" y="' + (ay - 10) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">A</text>';
    s += '<text x="' + bx + '" y="' + (by + 20) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">B</text>';
    s += '<text x="' + (mx + 12) + '" y="' + (my + 5) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">M</text>';
    s += T(226, 186, 'MA = MB', 'MA = MB', { size: 16, fill: ORANGE });
    return svgWrap(360, 206, s);
  }

  /* Practice connect figure: Pythagoras on right triangle OAM */
  function picConnectPyth() {
    var s = T(180, 24, 'Tiếp tuyến MA và định lí Pythagore', 'Tangent MA & Pythagoras theorem', { size: 16, weight: 800 });
    s += '<circle cx="108" cy="116" r="50" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="108" y1="116" x2="132" y2="72" stroke="' + BLUE + '" stroke-width="2.4"/>';
    s += '<line x1="132" y1="72" x2="296" y2="116" stroke="' + ORANGE + '" stroke-width="2.6"/>';
    s += '<line x1="108" y1="116" x2="296" y2="116" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<circle cx="108" cy="116" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="132" cy="72" r="5" fill="' + ORANGE + '"/>';
    s += '<circle cx="296" cy="116" r="5" fill="' + GREEN + '"/>';
    s += '<text x="92" y="122" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="132" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">A</text>';
    s += '<text x="310" y="122" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">M</text>';
    s += '<text x="104" y="92" text-anchor="end" font-size="15" font-weight="700" fill="' + BLUE + '">6 cm</text>';
    s += '<text x="206" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">OM = 10 cm</text>';
    s += '<text x="226" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">MA = ?</text>';
    return svgWrap(360, 188, s);
  }

  /* Apply figure: V-block pipe measurement */
  function picVBlock() {
    var s = T(180, 24, 'Thước chữ V kẹp ống thép tròn', 'V-block measuring a round pipe', { size: 16, weight: 800 });
    s += '<circle cx="122" cy="118" r="48" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.6"/>';
    /* angle AMB = 60 deg -> AMO = 30 deg -> OM = 2R = 96 px -> M = (122 + 96, 118) = (218, 118) -> scale up slightly */
    s += '<line x1="258" y1="118" x2="140" y2="74" stroke="' + ORANGE + '" stroke-width="2.8"/>';
    s += '<line x1="258" y1="118" x2="140" y2="162" stroke="' + ORANGE + '" stroke-width="2.8"/>';
    s += '<line x1="122" y1="118" x2="140" y2="74" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<line x1="122" y1="118" x2="258" y2="118" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<circle cx="122" cy="118" r="4.5" fill="' + INK + '"/>';
    s += '<circle cx="140" cy="74" r="4.5" fill="' + ORANGE + '"/>';
    s += '<circle cx="258" cy="118" r="5" fill="' + GREEN + '"/>';
    s += '<text x="108" y="122" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="140" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">A</text>';
    s += '<text x="272" y="122" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">M (60°)</text>';
    s += '<text x="190" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">OM = 10 cm</text>';
    return svgWrap(360, 192, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('3 vị trí', '3 cases'), n: q('d < R cắt; d = R tiếp xúc; d > R ngoài', 'd < R cut; d = R tangent; d > R out'), c: BLUE },
      { t: q('Tiếp tuyến', 'Tangent'), n: q('đi qua H ∈ (O) và OH ⊥ a', 'passes H ∈ (O) with OH ⊥ a'), c: ORANGE },
      { t: q('2 tiếp tuyến', '2 tangents'), n: q('MA = MB, MO & OM là phân giác', 'MA = MB, MO & OM bisect'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ đường thẳng và đường tròn', 'Line & circle overview', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  KL.registerLesson({
    id: 'm9-line-circle',
    version: 1,
    minutes: 30,
    summary: q(
      'So sánh khoảng cách d từ tâm đến đường thẳng với bán kính R để biết số điểm chung, dấu hiệu tiếp tuyến và tính chất hai tiếp tuyến cắt nhau.',
      'Compare center-to-line distance d with radius R to find intersections, tangent tests, and two-tangent properties.'
    ),

    terms: [
      { vi: 'cát tuyến', en: 'secant line', note: q('đường thẳng cắt đường tròn tại hai điểm phân biệt (d < R)', 'a line intersecting a circle at two distinct points (d < R)') },
      { vi: 'tiếp tuyến', en: 'tangent line', note: q('đường thẳng chỉ có đúng một điểm chung với đường tròn (d = R)', 'a line touching a circle at exactly one point (d = R)') },
      { vi: 'tiếp điểm', en: 'point of tangency', note: q('điểm chung duy nhất H của tiếp tuyến và đường tròn; luôn có OH ⊥ a', 'the unique shared point H where radius OH ⊥ tangent line a') },
      { vi: 'hai tiếp tuyến cắt nhau', en: 'two intersecting tangents', note: q('từ M ngoài (O) kẻ MA, MB tiếp xúc tại A, B thì MA = MB và MO, OM là tia phân giác', 'tangents MA, MB from exterior M satisfy MA = MB with angle bisectors MO and OM') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đường thẳng và đường tròn', en: 'A line and a circle' }, url: 'https://www.youtube.com/watch?v=meGBv_bYiFg' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Tiếp tuyến của đường tròn', en: 'Tangents to a circle' }, url: 'https://www.youtube.com/watch?v=S2vEGTb_-B0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 16 Chương V', en: 'Lesson 16, Chapter V' }, url: 'https://www.youtube.com/watch?v=jPA1RHpIWkU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tangents and secants of a circle (tiếng Anh)', 'Tangents and secants of a circle (English)'), url: search('tangent line circle perpendicular radius geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Two-tangent theorem worked examples (tiếng Anh)', 'Two-tangent theorem worked examples (English)'), url: search('two tangent theorem circle geometry examples') }
    ],

    steps: {
      hook: {
        scenario: q('Khi bánh xe đạp lăn trên mặt đường phẳng, vành bánh tròn chỉ chạm mặt đường tại đúng một điểm H ở đáy bánh xe.',
          'When a bicycle wheel rolls on a flat road, the circular rim meets the road at just one point H at the bottom.'),
        figure: { svg: picHook(), alt: q('Bánh xe tròn tâm O bán kính R tiếp xúc mặt đường thẳng tại điểm H, có góc vuông tại H.', 'Circular wheel centered at O with radius R tangent to flat road at right angle H.') },
        text: q('Bán kính OH nối tâm bánh xe xuống tiếp điểm H tạo với mặt đường góc bao nhiêu độ?', 'What angle does radius OH make with the flat road at contact point H?'),
        prompt: q('Góc giữa bán kính OH và mặt đường tại điểm chạm H là:', 'The angle between radius OH and the road at contact point H is:'),
        options: [
          { text: q('Góc nhọn 60°', 'An acute 60° angle') },
          { text: q('Góc vuông 90°', 'A right 90° angle') },
          { text: q('Góc tù 120°', 'An obtuse 120° angle') }
        ],
        answer: 1,
        reveal: q('Mặt đường là tiếp tuyến của bánh xe tại H nên bán kính OH luôn vuông góc với mặt đường (90°), và khoảng cách OH đúng bằng bán kính R!',
          'The road is tangent to the wheel at H, so radius OH is always perpendicular (90°) to the road and OH = R!')
      },

      explore: {
        intro: q('Dời đường thẳng a lại gần hoặc ra xa tâm O của đường tròn (O; R) để quan sát mối liên hệ giữa d = OH, R và số điểm chung.',
          'Move line a closer to or farther from center O of (O; R) to see how d = OH compares with R and the intersection count.'),
        widget: 'm9-line-circle/move-line',
        tasks: [
          { id: 'hit-tan', auto: true, text: q('Chỉnh d = R để đường thẳng a tiếp xúc đường tròn tại đúng 1 tiếp điểm H.', 'Set d = R so line a is tangent at exactly 1 point H.') },
          { id: 'hit-out', auto: true, text: q('Tăng d > R để đường thẳng không còn giao với đường tròn.', 'Increase d > R so the line no longer meets the circle.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba vị trí tương đối, dấu hiệu tiếp tuyến và hai tiếp tuyến cắt nhau', 'Three positions, tangent test, and two intersecting tangents'),
            items: [
              {
                svg: picThreeCases(),
                alt: q('Ba hình minh họa d < R cắt 2 điểm, d = R tiếp xúc 1 điểm, d > R không giao nhau.', 'Three diagrams showing d < R (2 points), d = R (1 point), and d > R (0 points).'),
                text: q('Hạ OH ⊥ a: d < R cắt 2 điểm, d = R tiếp xúc, d > R ngoài.', 'Drop OH ⊥ a (d = OH): d < R cuts at 2 points, d = R is tangent at 1, d > R has 0.')
              },
              {
                svg: picTangentTest(),
                alt: q('Đường tròn (O) có OH ⊥ a tại H trên đường tròn và điểm X bất kì trên a có OX > OH = R.', 'Circle (O) with OH ⊥ a at H on the circle and any other X on a having OX > OH = R.'),
                text: q('Đường qua H ∈ (O) vuông góc OH là tiếp tuyến, vì mọi X ≠ H có OX > R.', 'A line through H ∈ (O) perpendicular to OH is tangent because every X ≠ H has OX > R.')
              },
              {
                svg: picTwoTangents(),
                alt: q('Hai tiếp tuyến MA và MB từ M tới (O) với bán kính OA, OB và tia phân giác OM.', 'Two tangents MA and MB from M to (O) with radii OA, OB and bisector OM.'),
                text: q('Hai tiếp tuyến MA, MB cắt tại M thì MA = MB và MO, OM là phân giác.', 'Two tangents MA, MB meeting at M satisfy MA = MB, MO bisects ∠AMB, OM bisects ∠AOB.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Khoảng cách d bắt buộc là độ dài đoạn vuông góc OH từ O đến a, không phải khoảng cách tới một điểm bất kì trên a. Nhìn hình thấy chạm 1 điểm cũng chưa đủ nếu chưa chứng minh OH ⊥ a.',
              'Distance d must be the perpendicular OH from O to a, not the distance to a random point on a. Visually touching once is not enough without proving OH ⊥ a.')
          },
          {
            type: 'check',
            question: {
              id: 'm9lc-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Cho đường tròn (O; 5 cm) và đường thẳng a có khoảng cách từ O đến a là 5 cm. Quan hệ giữa a và (O) là gì?',
                'Given circle (O; 5 cm) and line a at distance 5 cm from O, how are a and (O) related?'),
              options: [
                { text: q('Tiếp xúc nhau tại một tiếp điểm', 'Tangent at one point of tangency'), correct: true, feedback: q('Đúng: d = 5 cm = R nên đường thẳng a là tiếp tuyến của (O).', 'Right: d = 5 cm = R makes line a tangent to (O).') },
                { text: q('Cắt nhau tại hai điểm phân biệt', 'Intersect at two distinct points'), feedback: q('Cắt nhau xảy ra khi d < R; ở đây d = R.', 'Intersection requires d < R; here d = R.') },
                { text: q('Không có điểm chung nào', 'Have no common points'), feedback: q('Không giao nhau xảy ra khi d > R; ở đây d = R.', 'Disjoint requires d > R; here d = R.') }
              ],
              explain: q('Vì khoảng cách d = 5 cm bằng đúng bán kính R = 5 cm nên a tiếp xúc (O).', 'Since distance d = 5 cm equals radius R = 5 cm, a is tangent to (O).')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9lc-w2',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Hai tiếp tuyến MA, MB của (O) cắt nhau tại M, biết MA = 9 cm và góc AMO = 30°. Tính MB và góc AMB.',
                'Tangents MA, MB to (O) meet at M with MA = 9 cm and ∠AMO = 30°. Find MB and ∠AMB.'),
              options: [
                { text: q('MB = 9 cm và góc AMB = 60°', 'MB = 9 cm and ∠AMB = 60°'), correct: true, feedback: q('Đúng: MA = MB = 9 cm và MO là phân giác nên ∠AMB = 2·30° = 60°.', 'Right: MA = MB = 9 cm and MO bisects ∠AMB, so ∠AMB = 60°.') },
                { text: q('MB = 9 cm và góc AMB = 30°', 'MB = 9 cm and ∠AMB = 30°'), feedback: q('30° mới là một nửa góc AMB vì MO là tia phân giác.', '30° is only half of ∠AMB since MO is the bisector.') },
                { text: q('MB = 4,5 cm và góc AMB = 60°', 'MB = 4.5 cm and ∠AMB = 60°'), feedback: q('Hai đoạn tiếp tuyến MA và MB luôn bằng nhau, không chia đôi.', 'The two tangent segments MA and MB are equal, not halved.') }
              ],
              explain: q('Theo tính chất hai tiếp tuyến cắt nhau: MB = MA = 9 cm và ∠AMB = 2·∠AMO = 60°.', 'By the two-tangent theorem, MB = MA = 9 cm and ∠AMB = 2·30° = 60°.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt 3 ý: 3 vị trí tương đối, dấu hiệu tiếp tuyến và hai tiếp tuyến cắt nhau.', 'Summary diagram of 3 positions, tangent test, and two tangents.') },
        keyPoints: [
          { svg: picThreeCases(), alt: q('Ba vị trí d so với R.', 'Three cases of d vs R.'), text: q('d < R: cắt nhau; d = R: tiếp xúc; d > R: ngoài.', 'd < R: secant; d = R: tangent; d > R: disjoint.') },
          { svg: picTangentTest(), alt: q('Tiếp tuyến vuông góc bán kính.', 'Tangent perpendicular to radius.'), text: q('Tiếp tuyến tại H luôn vuông góc với bán kính OH.', 'A tangent at H is always perpendicular to radius OH.') },
          { svg: picTwoTangents(), alt: q('Hai tiếp tuyến cắt nhau.', 'Two intersecting tangents.'), text: q('Hai tiếp tuyến cắt nhau tại M có MA = MB.', 'Two tangents meeting at M satisfy MA = MB.') }
        ],
        links: [
          { lesson: 'm9-circle-intro', note: q('Mở rộng phép so sánh khoảng cách OM với R từ điểm sang đường thẳng.', 'Extends comparing distance with R from a point to a line.') },
          { lesson: 'm8-pythagoras', note: q('Góc vuông tại tiếp điểm biến △OAM thành tam giác vuông để áp dụng Pythagore.', 'The right angle at tangency lets you apply Pythagoras in △OAM.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9lc-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho đường tròn (O; 5 cm) và đường thẳng a cách O một khoảng d = 3 cm, cắt (O) tại A và B. Tính độ dài dây cung AB.',
              'Circle (O; 5 cm) and line a at distance d = 3 cm from O intersect at A and B. Find chord length AB.'),
            options: [
              { text: q('8 cm', '8 cm'), correct: true, feedback: q('Đúng: HA = √(5² − 3²) = 4 cm ⇒ dây AB = 2·4 = 8 cm.', 'Right: HA = √(5² − 3²) = 4 cm, so chord AB = 8 cm.') },
              { text: q('4 cm', '4 cm'), feedback: q('4 cm mới là nửa dây HA; cả dây AB = 2·HA = 8 cm.', '4 cm is only half-chord HA; full chord AB = 8 cm.') },
              { text: q('6 cm', '6 cm'), feedback: q('Đừng lấy 2·d; phải tính HA = √(R² − d²) = 4 rồi nhân 2.', 'Do not double d; compute HA = √(R² − d²) = 4 then double.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 cm là đường kính (khi d = 0); ở đây d = 3 cm nên AB < 10 cm.', '10 cm is the diameter (d = 0); here d = 3 cm so AB < 10 cm.') }
            ],
            explain: q('Hạ OH ⊥ AB tại H thì H là trung điểm AB và HA = √(25 − 9) = 4 cm ⇒ AB = 8 cm.', 'Dropping OH ⊥ AB gives midpoint H with HA = √(25 − 9) = 4 cm, so AB = 8 cm.')
          },
          {
            id: 'm9lc-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectPyth(), alt: q('Đường tròn (O; 6 cm), tiếp tuyến MA tại A và OM = 10 cm.', 'Circle (O; 6 cm) with tangent MA at A and OM = 10 cm.') },
            prompt: q('Nối với định lí Pythagore: trong hình bên, MA là tiếp tuyến tại A của (O; 6 cm) và OM = 10 cm. Tính độ dài MA.',
              'Connecting to Pythagoras: in the figure, MA is tangent at A to (O; 6 cm) and OM = 10 cm. Find MA.'),
            options: [
              { text: q('8 cm', '8 cm'), correct: true, feedback: q('Đúng: OA ⊥ MA nên MA = √(10² − 6²) = √64 = 8 cm.', 'Right: OA ⊥ MA gives MA = √(10² − 6²) = 8 cm.') },
              { text: q('4 cm', '4 cm'), feedback: q('Đừng lấy 10 − 6 = 4; hãy dùng định lí Pythagore trong △OAM vuông tại A.', 'Do not subtract 10 − 6; apply Pythagoras in right △OAM.') },
              { text: q('12 cm', '12 cm'), feedback: q('MA là cạnh góc vuông nên phải ngắn hơn cạnh huyền OM = 10 cm.', 'MA is a leg, so it must be shorter than hypotenuse OM = 10 cm.') }
            ],
            explain: q('Vì MA là tiếp tuyến tại A nên ∠OAM = 90° ⇒ MA = √(OM² − OA²) = √(100 − 36) = 8 cm.', 'Since MA is tangent at A, ∠OAM = 90° and MA = √(100 − 36) = 8 cm.')
          },
          {
            id: 'm9lc-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh thấy đường thẳng a đi qua điểm A nằm trên (O; 5 cm) nên kết luận ngay a là tiếp tuyến của (O). Minh đã bỏ sót điều kiện nào?',
              'Minh sees line a passing through point A on (O; 5 cm) and concludes a is tangent to (O). What condition did Minh miss?'),
            options: [
              { text: q('Chưa kiểm tra a có vuông góc với bán kính OA tại A hay không', 'Did not check whether line a is perpendicular to radius OA at A'), correct: true, feedback: q('Đúng: đường đi qua A trên (O) vẫn có thể cắt (O) tại điểm thứ hai nếu không vuông góc OA.', 'Right: a line through A can still cut (O) a second time unless it is perpendicular to OA.') },
              { text: q('Chưa kiểm tra đường thẳng a có đi qua tâm O hay không', 'Did not check whether line a passes through center O'), feedback: q('Đường qua tâm O sẽ cắt (O) tại 2 điểm, không thể là tiếp tuyến.', 'A line through center O cuts (O) at 2 points and is never tangent.') },
              { text: q('Chưa kiểm tra bán kính có lớn hơn 5 cm hay không', 'Did not check whether the radius exceeds 5 cm'), feedback: q('Dấu hiệu tiếp tuyến không phụ thuộc bán kính lớn hay nhỏ, mà ở góc vuông tại A.', 'The tangent test depends on the right angle at A, not radius size.') }
            ],
            explain: q('Đường thẳng đi qua A ∈ (O) chỉ là tiếp tuyến khi nó vuông góc với bán kính OA tại A.', 'A line through A ∈ (O) is tangent only when it is perpendicular to radius OA at A.')
          },
          {
            id: 'm9lc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Một đường thẳng a đang tiếp xúc với (O; R). Nếu giữ nguyên vị trí đường thẳng a và tăng bán kính R thêm 1 cm, vị trí tương đối đổi thành gì?',
              'Line a is tangent to (O; R). If line a stays fixed and radius R increases by 1 cm, what becomes the new position?'),
            options: [
              { text: q('Cắt nhau tại hai điểm phân biệt', 'Intersects at two distinct points'), correct: true, feedback: q('Đúng: ban đầu d = R, sau khi tăng bán kính thành R + 1 thì d < R + 1 nên cắt 2 điểm.', 'Right: initially d = R, then d < R + 1 so it cuts at 2 points.') },
              { text: q('Vẫn tiếp xúc tại đúng một điểm', 'Remains tangent at one point'), feedback: q('Khi R tăng còn d giữ nguyên thì d không còn bằng bán kính mới.', 'Once R grows while d stays fixed, d is no longer equal to the new radius.') },
              { text: q('Không còn điểm chung nào', 'Has no common points'), feedback: q('Đường tròn phình to ra sẽ ôm qua đường thẳng, không rời xa đường thẳng.', 'An expanding circle crosses the line rather than moving away.') }
            ],
            explain: q('Ban đầu d = R; khi bán kính mới là R + 1 thì d < R + 1 ⇒ đường thẳng cắt đường tròn tại 2 điểm.', 'Initially d = R; with new radius R + 1 we have d < R + 1, giving 2 intersections.')
          },
          {
            id: 'm9lc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Từ điểm M ngoài (O) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Vì sao đường thẳng OM luôn vuông góc với dây AB?',
              'From exterior M, draw tangents MA and MB to (O). Why is line OM always perpendicular to chord AB?'),
            options: [
              { text: q('Vì OA = OB và MA = MB nên OM là đường trung trực của AB', 'Because OA = OB and MA = MB make OM the perpendicular bisector of AB'), correct: true, feedback: q('Đúng: cả O và M đều cách đều hai đầu mút A, B nên OM là trung trực của AB.', 'Right: both O and M are equidistant from A and B, so OM perpendicularly bisects AB.') },
              { text: q('Vì tam giác MAB luôn là tam giác vuông tại M', 'Because triangle MAB is always right-angled at M'), feedback: q('Góc AMB có thể nhọn, vuông hoặc tù tùy khoảng cách OM.', 'Angle AMB can be acute, right, or obtuse depending on OM.') },
              { text: q('Vì AB luôn là đường kính của đường tròn (O)', 'Because AB is always a diameter of circle (O)'), feedback: q('Hai tiếp tuyến tại đầu mút đường kính song song nhau, không cắt nhau tại M.', 'Tangents at diameter endpoints are parallel and never meet at M.') }
            ],
            explain: q('OA = OB (= R) và MA = MB ⇒ O, M cùng nằm trên đường trung trực của AB ⇒ OM ⊥ AB.', 'OA = OB and MA = MB put O and M on the perpendicular bisector of AB, so OM ⊥ AB.')
          },
          {
            id: 'm9lc-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho điểm O cách đường thẳng a một khoảng 7 cm. Để đường tròn tâm O tiếp xúc với a, cần vẽ đường tròn có đường kính bằng bao nhiêu?',
              'Point O is 7 cm from line a. What diameter must a circle centered at O have to be tangent to a?'),
            options: [
              { text: q('14 cm', '14 cm'), correct: true, feedback: q('Đúng: bán kính R = d = 7 cm nên đường kính bằng 2R = 14 cm.', 'Right: radius R = d = 7 cm, so diameter 2R = 14 cm.') },
              { text: q('7 cm', '7 cm'), feedback: q('7 cm là bán kính R; câu hỏi hỏi đường kính 2R.', '7 cm is the radius R; the question asks for diameter 2R.') },
              { text: q('3,5 cm', '3.5 cm'), feedback: q('Nếu đường kính 3,5 cm thì bán kính chỉ 1,75 cm < 7 cm (không giao nhau).', 'Diameter 3.5 cm gives radius 1.75 cm < 7 cm (disjoint).') }
            ],
            explain: q('Tiếp xúc khi R = d = 7 cm ⇒ đường kính D = 2R = 14 cm.', 'Tangency needs R = d = 7 cm, so diameter D = 2R = 14 cm.')
          }
        ]
      },

      apply: {
        intro: q('Ứng dụng điều kiện d so với R và tính chất hai tiếp tuyến cắt nhau vào vùng phủ sóng và thước đo đường kính ống thép.',
          'Apply d vs R and the two-tangent theorem to radio coverage and measuring steel pipe diameters.'),
        figure: { svg: picVBlock(), alt: q('Thước kẹp chữ V góc 60° ôm ống tròn tâm O, hai cạnh là tiếp tuyến tại A và B, OM = 10 cm.', '60° V-block holding round pipe centered at O with tangents at A, B and OM = 10 cm.') },
        mission: q('Đặt một đồng xu hoặc nắp chai kẹp vào góc vuông của hai mép thước kẻ; đo khoảng cách từ tâm nắp đến đỉnh góc vuông rồi kiểm chứng bằng R√2.',
          'Place a coin or bottle cap snug inside the 90° corner of two rulers; measure center-to-corner distance and verify it equals R√2.'),
        questions: [
          {
            id: 'm9lc-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picVBlock(), alt: q('Thước chữ V góc 60° tiếp xúc ống tròn tâm O với OM = 10 cm.', '60° V-block tangent to pipe centered at O with OM = 10 cm.') },
            prompt: q('Dùng thước kẹp chữ V góc mở 60° ôm sát ống thép tròn sao cho hai cạnh thước là hai tiếp tuyến tại A, B cắt nhau tại M. Biết OM = 10 cm, bán kính ống thép bằng bao nhiêu?',
              'A 60° V-block holds a round steel pipe with its arms tangent at A and B meeting at M. If OM = 10 cm, what is the pipe radius?'),
            options: [
              { text: q('5 cm', '5 cm'), correct: true, feedback: q('Đúng: ∠AMO = 30° và △OAM vuông tại A nên R = OA = 10·sin 30° = 5 cm.', 'Right: ∠AMO = 30° in right △OAM gives R = 10·sin 30° = 5 cm.') },
              { text: q('5√3 cm', '5√3 cm'), feedback: q('5√3 cm là đoạn tiếp tuyến MA = 10·cos 30°, không phải bán kính OA.', '5√3 cm is tangent segment MA = 10·cos 30°, not radius OA.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 cm là cạnh huyền OM; bán kính OA là cạnh đối diện góc 30° nên ngắn hơn.', '10 cm is hypotenuse OM; radius OA opposite 30° is half of it.') }
            ],
            explain: q('MO là tia phân giác góc 60° ⇒ ∠AMO = 30°. Tam giác OAM vuông tại A nên R = OA = OM·sin 30° = 5 cm.', 'MO bisects 60° so ∠AMO = 30°; in right △OAM, R = OM·sin 30° = 5 cm.')
          },
          {
            id: 'm9lc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một trạm phát sóng tại O phủ bán kính 12 km. Tuyến đường cao tốc thẳng đi qua cách trạm gần nhất 15 km. Tuyến đường đó có đi vào vùng phủ sóng không?',
              'A radio tower at O has a 12 km coverage radius. A straight highway passes at a closest distance of 15 km. Does it enter coverage?'),
            options: [
              { text: q('Không, nằm hoàn toàn ngoài vùng phủ sóng', 'No, lies completely outside coverage'), correct: true, feedback: q('Đúng: khoảng cách ngắn nhất d = 15 km > R = 12 km nên không có điểm chung.', 'Right: closest distance d = 15 km > R = 12 km means 0 intersections.') },
              { text: q('Có, đi qua một đoạn trong vùng phủ sóng', 'Yes, crosses through the coverage zone'), feedback: q('Chỉ cắt qua vùng phủ sóng khi d < 12 km.', 'It enters coverage only if d < 12 km.') },
              { text: q('Chạm đúng một điểm trên đường cao tốc', 'Touches just one point on the highway'), feedback: q('Chỉ tiếp xúc 1 điểm khi d = 12 km.', 'It touches one point only when d = 12 km.') }
            ],
            explain: q('Vì d = 15 km > R = 12 km nên đường thẳng và đường tròn không giao nhau.', 'Since d = 15 km > R = 12 km, the highway and coverage circle are disjoint.')
          },
          {
            id: 'm9lc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Giải thích vì sao khi đường thẳng a đi qua điểm H thuộc (O; R) và vuông góc với bán kính OH, ta chắc chắn a chỉ có đúng một điểm chung với (O).',
              'Explain why a line a through H on (O; R) perpendicular to OH must share exactly one point with (O).'),
            points: [
              q('H nằm trên (O) nên OH = R, do đó H là một điểm chung của a và (O)', 'H lies on (O) so OH = R, making H a common point'),
              q('Lấy điểm X ≠ H bất kì trên a, tam giác OHX vuông tại H nên OX > OH = R', 'For any X ≠ H on a, right triangle OHX gives OX > OH = R'),
              q('Mọi điểm X ≠ H đều nằm ngoài (O), suy ra H là điểm chung duy nhất', 'Every X ≠ H lies outside (O), so H is the unique common point')
            ],
            model: q('Vì H thuộc (O; R) nên OH = R, suy ra H là một điểm chung. Với mọi điểm X khác H trên đường thẳng a, tam giác OHX vuông tại H nên cạnh huyền OX > OH = R, tức X nằm ngoài đường tròn. Vậy a và (O) chỉ có duy nhất một điểm chung là H.',
              'Since H lies on (O; R), OH = R so H is shared. For any X ≠ H on line a, right triangle OHX has hypotenuse OX > OH = R, placing X outside (O). Hence H is the unique common point.'),
            explain: q('Quan hệ cạnh huyền > cạnh góc vuông chứng minh ngay mọi điểm khác chân đường vuông góc đều nằm ngoài đường tròn.', 'Hypotenuse > leg proves every point other than H lies outside the circle.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-lc-cases', front: q('Nêu 3 vị trí tương đối của đường thẳng a và (O; R) theo d = OH.', 'State the 3 relative positions of line a and (O; R) by d = OH.'), back: q('d < R: cắt nhau (2 điểm); d = R: tiếp xúc (1 điểm); d > R: không giao nhau (0 điểm).', 'd < R: secant (2 pts); d = R: tangent (1 pt); d > R: disjoint (0 pts).'), figure: { svg: picThreeCases(), alt: q('Ba vị trí d so với R.', 'Three cases of d vs R.') } },
          { id: 'r-lc-test', front: q('Dấu hiệu nhận biết đường thẳng a là tiếp tuyến của (O; R)?', 'What is the test for line a to be tangent to (O; R)?'), back: q('Đường thẳng đi qua một điểm H trên (O) và vuông góc với bán kính OH tại H.', 'Passes through a point H on (O) and is perpendicular to radius OH at H.'), figure: { svg: picTangentTest(), alt: q('Dấu hiệu tiếp tuyến.', 'Tangent line test.') } },
          { id: 'r-lc-two', front: q('Ba tính chất của hai tiếp tuyến MA, MB cắt nhau tại M?', 'Three properties of two tangents MA, MB meeting at M?'), back: q('MA = MB; MO là phân giác góc AMB; OM là phân giác góc AOB.', 'MA = MB; MO bisects ∠AMB; OM bisects ∠AOB.'), figure: { svg: picTwoTangents(), alt: q('Hai tiếp tuyến cắt nhau.', 'Two intersecting tangents.') } },
          { id: 'r-lc-bisect', front: q('Quan hệ giữa đoạn nối tâm OM và dây nối hai tiếp điểm AB?', 'How is line OM related to chord AB joining the tangency points?'), back: q('OM là đường trung trực của AB (OM ⊥ AB tại trung điểm của AB).', 'OM is the perpendicular bisector of AB.'), figure: { svg: picTwoTangents(), alt: q('OM là trung trực AB.', 'OM bisects AB perpendicularly.') } },
          { id: 'r-lc-pyth', front: q('Hệ thức Pythagore gắn với tiếp tuyến MA tại A của (O; R)?', 'Pythagorean relation for tangent MA at A of (O; R)?'), back: q('Vì OA ⊥ MA nên OM² = OA² + MA² = R² + MA².', 'Since OA ⊥ MA, OM² = OA² + MA² = R² + MA².'), figure: { svg: picConnectPyth(), alt: q('Pythagore trong △OAM.', 'Pythagoras in △OAM.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

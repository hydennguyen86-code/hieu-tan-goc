/* m9-circle-intro — Mở đầu về đường tròn
 * (Toán 9 tập một, Chương V Bài 13, Kết nối tri thức; trang 84–87).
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
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.88));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): folding a round paper disc twice to find center O */
  function picHook() {
    var s = T(180, 24, 'Gấp đôi tờ giấy tròn 2 lần tìm tâm O', 'Fold a round disc twice to find O', { size: 16, weight: 800 });
    s += '<circle cx="180" cy="126" r="64" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
    s += '<line x1="116" y1="126" x2="244" y2="126" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<line x1="148" y1="71" x2="212" y2="181" stroke="' + GREEN + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<circle cx="180" cy="126" r="6" fill="' + RED + '"/>';
    s += '<text x="196" y="118" text-anchor="start" font-size="18" font-weight="800" fill="' + RED + '">O</text>';
    s += T(64, 124, 'Nếp gấp 1', 'Fold 1', { size: 15, fill: BLUE });
    s += T(296, 124, 'Nếp gấp 2', 'Fold 2', { size: 15, fill: GREEN });
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Đường tròn vs Hình tròn + vị trí điểm M */
  function picPointPos() {
    var s = T(180, 24, 'Vị trí điểm so với đường tròn (O; R)', 'Point position relative to (O; R)', { size: 16, weight: 800 });
    s += '<circle cx="132" cy="128" r="56" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<circle cx="132" cy="128" r="4.5" fill="' + INK + '"/>';
    s += '<text x="122" y="144" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    /* Inside C */
    s += '<circle cx="152" cy="112" r="5.5" fill="' + BLUE + '"/>';
    s += '<text x="162" y="110" text-anchor="start" font-size="16" font-weight="800" fill="' + BLUE + '">C</text>';
    /* On A */
    s += '<circle cx="188" cy="128" r="5.5" fill="' + GREEN + '"/>';
    s += '<text x="198" y="134" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">A</text>';
    /* Outside B */
    s += '<circle cx="222" cy="96" r="5.5" fill="' + RED + '"/>';
    s += '<text x="232" y="100" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">B</text>';

    s += T(286, 128, 'OC < R', 'OC < R', { size: 15, fill: BLUE });
    s += T(286, 152, 'OA = R', 'OA = R', { size: 15, fill: GREEN });
    s += T(286, 176, 'OB > R', 'OB > R', { size: 15, fill: RED });
    return svgWrap(360, 206, s);
  }

  /* Why step 2: Tâm đối xứng và vô số trục đối xứng */
  function picSymmetry() {
    var s = T(180, 24, '1 tâm đối xứng, vô số trục đối xứng', '1 center, infinitely many axes', { size: 16, weight: 800 });
    s += '<circle cx="180" cy="126" r="58" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    /* 3 axes through O */
    s += '<line x1="104" y1="126" x2="256" y2="126" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<line x1="180" y1="54" x2="180" y2="198" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<line x1="128" y1="74" x2="232" y2="178" stroke="' + PURPLE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<circle cx="180" cy="126" r="5" fill="' + RED + '"/>';
    s += '<text x="190" y="118" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">O</text>';
    /* Symmetric pair M, M' */
    s += '<circle cx="139" cy="85" r="5" fill="' + INK + '"/>';
    s += '<text x="126" y="82" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">M</text>';
    s += '<circle cx="221" cy="167" r="5" fill="' + INK + '"/>';
    s += '<text x="234" y="176" text-anchor="start" font-size="16" font-weight="800" fill="' + INK + '">M′</text>';
    return svgWrap(360, 210, s);
  }

  /* Why step 3: Dây và đường kính (đường kính là dây lớn nhất) */
  function picChordDiam() {
    var s = T(180, 24, 'Đường kính là dây lớn nhất', 'Diameter is the longest chord', { size: 17, weight: 800 });
    var cx = 180, cy = 128, R = 60;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Diameter AB = 120 */
    s += '<line x1="' + (cx - R) + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="' + RED + '" stroke-width="3.5"/>';
    /* Chord CD at y = cy - 36 -> half-len = sqrt(60^2 - 36^2) = 48 */
    s += '<line x1="' + (cx - 48) + '" y1="' + (cy - 36) + '" x2="' + (cx + 48) + '" y2="' + (cy - 36) + '" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    s += '<text x="' + (cx - R - 10) + '" y="' + (cy + 5) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + RED + '">A</text>';
    s += '<text x="' + (cx + R + 10) + '" y="' + (cy + 5) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">B</text>';
    s += '<text x="' + (cx - 54) + '" y="' + (cy - 34) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + GREEN + '">C</text>';
    s += '<text x="' + (cx + 54) + '" y="' + (cy - 34) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">D</text>';
    s += T(180, 206, 'CD < AB = 2R', 'CD < AB = 2R', { size: 16, fill: RED });
    return svgWrap(360, 224, s);
  }

  /* Connect figure: m9-circle-intro -> m9-inscribed-angles */
  function picConnectInscribed() {
    var s = T(180, 24, 'Từ đường tròn (O) sang góc nội tiếp', 'From circle (O) to inscribed angles', { size: 16, weight: 800 });
    var cx = 180, cy = 128, R = 58;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* A, B on lower arc, M on top */
    var ax = r2(cx - 48), ay = r2(cy + 32), bx = r2(cx + 48), by = r2(cy + 32), mx = cx, my = cy - R;
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax + '" y2="' + ay + '" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx + '" y2="' + by + '" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<line x1="' + mx + '" y1="' + my + '" x2="' + ax + '" y2="' + ay + '" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<line x1="' + mx + '" y1="' + my + '" x2="' + bx + '" y2="' + by + '" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    s += '<text x="' + (cx + 12) + '" y="' + (cy - 4) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + INK + '">O</text>';
    s += '<text x="' + (mx + 12) + '" y="' + (my + 8) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">M</text>';
    s += '<text x="' + (ax - 10) + '" y="' + (ay + 12) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">A</text>';
    s += '<text x="' + (bx + 10) + '" y="' + (by + 12) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + BLUE + '">B</text>';
    return svgWrap(360, 204, s);
  }

  /* Apply figure: Wi-Fi coverage circle R = 12 m */
  function picWifi() {
    var s = T(180, 24, 'Vùng phủ sóng Wi-Fi (R = 12 m)', 'Wi-Fi coverage circle (R = 12 m)', { size: 16, weight: 800 });
    var ox = 110, oy = 166, rPx = 84; /* 7 px per m -> 12 m = 84 px */
    s += '<circle cx="' + ox + '" cy="' + oy + '" r="' + rPx + '" fill="rgba(37,99,235,0.10)" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Desk A at (+8m, -9m) -> (110+56, 166-63) = (166, 103) */
    var ax = ox + 56, ay = oy - 63;
    s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ax + '" y2="' + oy + '" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<line x1="' + ax + '" y1="' + oy + '" x2="' + ax + '" y2="' + ay + '" stroke="' + LINE + '" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ax + '" y2="' + ay + '" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="' + BLUE + '"/>';
    s += '<circle cx="' + ax + '" cy="' + ay + '" r="6" fill="' + RED + '"/>';
    s += '<text x="' + (ox - 10) + '" y="' + (oy + 6) + '" text-anchor="end" font-size="16" font-weight="800" fill="' + BLUE + '">O</text>';
    s += '<text x="' + (ax + 10) + '" y="' + (ay - 4) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">A</text>';
    s += '<text x="' + r2((ox + ax) / 2) + '" y="' + (oy + 20) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">8 m</text>';
    s += '<text x="' + (ax + 10) + '" y="' + r2((oy + ay) / 2 + 5) + '" text-anchor="start" font-size="15" font-weight="700" fill="' + INK + '">9 m</text>';
    s += T(278, 128, 'OA = √145', 'OA = √145', { size: 15, fill: RED });
    return svgWrap(360, 210, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Vị trí M', 'Point M'), n: q('trong < R, trên = R, ngoài > R', 'in < R, on = R, out > R'), c: BLUE },
      { t: q('Đối xứng', 'Symmetry'), n: q('1 tâm O, vô số trục qua O', '1 center O, ∞ axes via O'), c: GREEN },
      { t: q('Dây & ĐK', 'Chord & D'), n: q('đường kính 2R là dây lớn nhất', 'diameter 2R is longest chord'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ mở đầu về đường tròn', 'Circle basics overview', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 16, fill: r.c });
      s += T(236, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  KL.registerLesson({
    id: 'm9-circle-intro',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao chỉ cần gấp đôi tờ giấy tròn hai lần là tìm ngay được tâm O, và đường tròn có bao nhiêu trục đối xứng?',
      'Why do just two folds find a paper disc’s center O, and how many symmetry axes does a circle have?'
    ),

    terms: [
      { vi: 'đường tròn (O; R)', en: 'circle (O; R)', note: q('tập hợp tất cả các điểm cách tâm O một khoảng đúng bằng bán kính R > 0', 'the set of all points at exact distance R > 0 from center O') },
      { vi: 'hình tròn (O; R)', en: 'disc / circular region', note: q('gồm tất cả các điểm nằm trên và nằm trong đường tròn (O; R)', 'all points on and inside the circle (O; R)') },
      { vi: 'tâm đối xứng', en: 'center of symmetry', note: q('tâm O của đường tròn; mọi điểm đối xứng qua O đều thuộc đường tròn', 'center O; reflecting any point on the circle across O stays on the circle') },
      { vi: 'trục đối xứng', en: 'axis of symmetry', note: q('mọi đường thẳng đi qua tâm O đều là trục đối xứng của đường tròn', 'every line passing through center O is an axis of symmetry') },
      { vi: 'dây và đường kính', en: 'chord and diameter', note: q('dây nối hai điểm trên đường tròn; đường kính đi qua tâm và là dây lớn nhất (2R)', 'a chord joins two circle points; a diameter passes through O and is longest (2R)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Mở đầu về đường tròn', en: 'Introduction to circles' }, url: 'https://www.youtube.com/watch?v=uVRnn5iv3AQ' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Đường tròn, dây, đường kính', en: 'Circles, chords and diameters' }, url: 'https://www.youtube.com/watch?v=0jUqGQshM1g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 13 Chương V', en: 'Lesson 13, Chapter V' }, url: 'https://www.youtube.com/watch?v=HTpGNUYGzQo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circles, radius, diameter, chords & symmetry (tiếng Anh)', 'Circles, radius, diameter, chords & symmetry (English)'), url: search('circle radius diameter chord center symmetry geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Points inside, on, or outside a circle (tiếng Anh)', 'Points inside, on, or outside a circle (English)'), url: search('points inside on outside a circle distance from center') }
    ],

    steps: {
      hook: {
        scenario: q('Em có một tờ giấy hình tròn không còn dấu chấm tâm O. Em gấp đôi tờ giấy hai lần theo hai đường kính khác nhau.',
          'You have a round paper disc with no center mark. You fold it cleanly in half twice along two different creases.'),
        figure: { svg: picHook(), alt: q('Tờ giấy hình tròn có hai nếp gấp đôi cắt nhau đúng tại tâm O màu đỏ.', 'A circular paper disc with two half-fold creases meeting at center O.') },
        text: q('Giao điểm của hai nếp gấp đôi đó chính là điểm nào của hình tròn?', 'What special point of the circle is the intersection of the two fold creases?'),
        prompt: q('Hai nếp gấp đôi luôn giao nhau tại đâu?', 'Where do the two fold creases always meet?'),
        options: [
          { text: q('Một điểm bất kì nằm trên mép giấy', 'A random point on the paper edge') },
          { text: q('Chính là tâm O của đường tròn', 'Exactly at center O of the circle') },
          { text: q('Bên ngoài tờ giấy hình tròn', 'Outside the circular paper') }
        ],
        answer: 1,
        reveal: q('Mỗi nếp gấp đôi là một trục đối xứng nên bắt buộc đi qua tâm O; hai trục đối xứng khác nhau cắt nhau đúng tại tâm O!',
          'Each half-fold is an axis of symmetry passing through O, so two distinct axes intersect right at O!')
      },

      explore: {
        intro: q('Dời điểm M ở các khoảng cách OM khác nhau so với đường tròn (O; 5 cm) để thấy quy tắc so sánh OM với R.',
          'Move point M to different distances OM from center O of (O; 5 cm) to see how OM compares with R.'),
        widget: 'm9-circle-intro/point-pos',
        tasks: [
          { id: 'hit-on', auto: true, text: q('Đặt OM = 5 cm để điểm M nằm đúng trên đường tròn (O; 5).', 'Set OM = 5 cm so M lies right on the circle (O; 5).') },
          { id: 'hit-out', auto: true, text: q('Chọn OM > 5 cm để đưa điểm M ra ngoài đường tròn.', 'Pick OM > 5 cm to move M outside the circle.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vị trí điểm, tính đối xứng và đường kính', 'Point position, symmetry, and diameters'),
            items: [
              {
                svg: picPointPos(),
                alt: q('Đường tròn (O; R) với điểm C nằm trong (OC < R), điểm A nằm trên (OA = R), điểm B nằm ngoài (OB > R).', 'Circle (O; R) with C inside (OC < R), A on (OA = R), and B outside (OB > R).'),
                text: q('So sánh OM với R: nhỏ hơn là nằm trong, bằng nhau là nằm trên, lớn hơn là nằm ngoài.', 'Compare OM with R: less means inside, equal means on, greater means outside.')
              },
              {
                svg: picSymmetry(),
                alt: q('Đường tròn (O) có tâm đối xứng O và nhiều đường kính nét đứt qua O là các trục đối xứng.', 'Circle (O) with symmetry center O and multiple dashed axes passing through O.'),
                text: q('Đường tròn có đúng một tâm đối xứng O nhưng có vô số trục đối xứng (mọi đường qua O).', 'A circle has exactly one symmetry center O but infinitely many axes (every line through O).')
              },
              {
                svg: picChordDiam(),
                alt: q('Đường tròn (O) có đường kính AB = 2R màu đỏ dài hơn dây CD màu xanh không đi qua tâm.', 'Circle (O) showing red diameter AB = 2R longer than green non-diameter chord CD.'),
                text: q('Mọi dây nối hai điểm trên (O; R) đều không dài hơn đường kính 2R; đường kính là dây lớn nhất.', 'No chord of (O; R) exceeds diameter 2R; every diameter is a longest chord.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm đường tròn với hình tròn: đường tròn chỉ là đường biên (OM = R), còn hình tròn gồm cả đường biên lẫn phần bên trong (OM ≤ R).',
              'Do not confuse a circle with a disc: a circle is just the rim (OM = R), whereas a disc includes the interior too (OM ≤ R).')
          },
          {
            type: 'check',
            question: {
              id: 'm9ci-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Trong mặt phẳng tọa độ Oxy, xét đường tròn (O; 5) và điểm M(3; 4). Vị trí của M so với (O; 5) là gì?',
                'In the coordinate plane, consider circle (O; 5) and point M(3, 4). Where is M relative to (O; 5)?'),
              options: [
                { text: q('Nằm trên đường tròn', 'On the circle'), correct: true, feedback: q('Đúng: OM = √(3² + 4²) = √25 = 5 = R nên M thuộc (O; 5).', 'Right: OM = √(3² + 4²) = 5 = R, so M lies on (O; 5).') },
                { text: q('Nằm trong đường tròn', 'Inside the circle'), feedback: q('Kiểm tra lại OM = √(9 + 16) = 5, không nhỏ hơn 5.', 'Check OM = √(9 + 16) = 5, not less than 5.') },
                { text: q('Nằm ngoài đường tròn', 'Outside the circle'), feedback: q('Đừng cộng 3 + 4 = 7; khoảng cách OM tính theo Pythagore là 5.', 'Do not add 3 + 4 = 7; by Pythagoras OM = 5.') }
              ],
              explain: q('Tính OM = √(3² + 4²) = 5 = R, nên M nằm trên đường tròn (O; 5).', 'OM = √(3² + 4²) = 5 = R, so M lies on the circle (O; 5).')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt 3 ý: Vị trí điểm M, Đối xứng tâm/trục, Dây và đường kính.', 'Overview map of point position, symmetry, and chords/diameters.') },
        keyPoints: [
          { svg: picPointPos(), alt: q('So sánh OM với R.', 'Compare OM with R.'), text: q('OM < R: trong; OM = R: trên; OM > R: ngoài.', 'OM < R: inside; OM = R: on; OM > R: outside.') },
          { svg: picSymmetry(), alt: q('Đối xứng đường tròn.', 'Circle symmetry.'), text: q('Có 1 tâm đối xứng O và vô số trục đối xứng.', 'Has 1 center of symmetry O and infinitely many axes.') },
          { svg: picChordDiam(), alt: q('Đường kính là dây lớn nhất.', 'Diameter is longest chord.'), text: q('Đường kính bằng 2R và là dây lớn nhất của đường tròn.', 'Diameter equals 2R and is the longest chord.') }
        ],
        links: [
          { lesson: 'm9-inscribed-angles', note: q('Nắm vững tâm, bán kính và dây để học tiếp góc ở tâm và góc nội tiếp.', 'Mastering center, radius, and chords prepares you for central and inscribed angles.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9ci-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Điểm K thỏa mãn OK = 3 cm. Với đường tròn (O; 5 cm), phát biểu nào ĐÚNG về sự khác nhau giữa đường tròn và hình tròn?',
              'Point K has OK = 3 cm. For radius R = 5 cm, which statement accurately distinguishes the circle from the disc?'),
            options: [
              { text: q('K thuộc hình tròn, không thuộc đường tròn', 'K belongs to the disc (O; 5 cm) but not to the circle (O; 5 cm)'), correct: true, feedback: q('Đúng: 3 < 5 nên K nằm trong — thuộc hình tròn nhưng không nằm trên đường biên.', 'Right: 3 < 5 puts K inside the disc, not on the boundary circle.') },
              { text: q('K vừa thuộc đường tròn vừa thuộc hình tròn (O; 5 cm)', 'K belongs to both the circle and the disc (O; 5 cm)'), feedback: q('Muốn thuộc đường tròn phải có OK = 5 cm.', 'Being on the circle requires OK = 5 cm.') },
              { text: q('K không thuộc cả đường tròn lẫn hình tròn (O; 5 cm)', 'K belongs to neither the circle nor the disc'), feedback: q('Hình tròn gồm tất cả điểm có khoảng cách ≤ R; vì 3 ≤ 5 nên K thuộc hình tròn.', 'The disc includes all points with distance ≤ R, so K is in the disc.') }
            ],
            explain: q('Đường tròn chỉ gồm các điểm cách O đúng R; hình tròn gồm mọi điểm cách O không quá R.', 'The circle has distance = R; the disc has distance ≤ R.')
          },
          {
            id: 'm9ci-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho tam giác ABC vuông tại A có AB = 6 cm và AC = 8 cm. Bán kính đường tròn đi qua cả ba đỉnh A, B, C bằng bao nhiêu?',
              'Right triangle ABC has right angle at A, AB = 6 cm, AC = 8 cm. What is the radius of the circle through A, B, and C?'),
            options: [
              { text: q('5 cm', '5 cm'), correct: true, feedback: q('Đúng: BC = √(6² + 8²) = 10 cm là đường kính nên bán kính R = 10 / 2 = 5 cm.', 'Right: BC = 10 cm is the diameter, so radius R = 5 cm.') },
              { text: q('10 cm', '10 cm'), feedback: q('10 cm là đường kính BC; bán kính bằng một nửa đường kính.', '10 cm is diameter BC; radius is half of that.') },
              { text: q('7 cm', '7 cm'), feedback: q('Đừng lấy trung bình (6 + 8)/2; hãy tính cạnh huyền BC theo Pythagore rồi chia 2.', 'Do not average 6 and 8; find hypotenuse BC by Pythagoras then halve it.') },
              { text: q('4 cm', '4 cm'), feedback: q('4 cm là nửa cạnh AC, nhỏ hơn nửa cạnh huyền BC = 5 cm.', '4 cm is half of AC, less than half of BC = 5 cm.') }
            ],
            explain: q('Trung điểm O của cạnh huyền BC thỏa OA = OB = OC = BC/2 = √(6² + 8²)/2 = 5 cm.', 'Midpoint O of hypotenuse BC satisfies OA = OB = OC = BC/2 = 5 cm.')
          },
          {
            id: 'm9ci-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho điểm M thuộc đường tròn (O; 7 cm). Điểm N đối xứng với M qua tâm O. Tính độ dài đoạn thẳng MN.',
              'Point M lies on circle (O; 7 cm), and N is symmetric to M across center O. Find the length of segment MN.'),
            options: [
              { text: q('14 cm', '14 cm'), correct: true, feedback: q('Đúng: O là trung điểm MN và OM = ON = 7 cm nên MN là đường kính 14 cm.', 'Right: O is the midpoint of MN with OM = ON = 7 cm, so MN = 14 cm.') },
              { text: q('7 cm', '7 cm'), feedback: q('7 cm chỉ là bán kính OM; từ M qua O đến N dài gấp đôi.', '7 cm is just radius OM; M to N through O is twice as long.') },
              { text: q('3,5 cm', '3.5 cm'), feedback: q('O là trung điểm của MN nên MN = 2·OM, không phải OM/2.', 'O is the midpoint of MN, so MN = 2·OM, not OM/2.') },
              { text: q('21 cm', '21 cm'), feedback: q('MN = OM + ON = 7 + 7 = 14 cm.', 'MN = OM + ON = 7 + 7 = 14 cm.') }
            ],
            explain: q('Vì N đối xứng với M qua O nên O là trung điểm MN ⇒ MN = 2·OM = 2·7 = 14 cm.', 'Since O is the midpoint of MN, MN = 2·OM = 14 cm.')
          },
          {
            id: 'm9ci-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Huy bảo: "Đường tròn chỉ có đúng 2 trục đối xứng là đường kính nằm ngang và đường kính thẳng đứng." Huy sai ở đâu?',
              'Huy says: "A circle has only 2 axes of symmetry: the horizontal and vertical diameters." What is Huy’s error?'),
            options: [
              { text: q('Có vô số trục đối xứng qua tâm O', 'Every line through center O is an axis of symmetry, so there are infinitely many'), correct: true, feedback: q('Đúng: xoay đường thẳng qua O góc nào cũng chia đôi đường tròn thành hai phần đối xứng.', 'Right: any line through O splits the circle into two symmetric halves.') },
              { text: q('Đường tròn có 4 trục đối xứng giống hình vuông', 'A circle has 4 axes of symmetry like a square'), feedback: q('Hình vuông mới có 4 trục; đường tròn quay góc bất kì vẫn trùng chính nó nên có vô số trục.', 'A square has 4 axes; a circle has infinitely many.') },
              { text: q('Đường tròn không có trục đối xứng mà chỉ có tâm đối xứng', 'A circle has no axes of symmetry, only a center'), feedback: q('Đường tròn có cả tâm đối xứng lẫn vô số trục đối xứng.', 'A circle has both a center and infinitely many axes of symmetry.') }
            ],
            explain: q('Mọi đường thẳng đi qua tâm O đều là trục đối xứng của (O), do đó đường tròn có vô số trục đối xứng.', 'Every line through O is an axis of symmetry, giving infinitely many axes.')
          },
          {
            id: 'm9ci-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Xét đường tròn (O; 6 cm). Nếu vẽ một dây AB bất kì không đi qua tâm O thì độ dài AB có thể bằng bao nhiêu?',
              'In circle (O; 6 cm), if chord AB does not pass through center O, which length is possible for AB?'),
            options: [
              { text: q('11 cm', '11 cm'), correct: true, feedback: q('Đúng: đường kính bằng 12 cm; dây không qua tâm luôn ngắn hơn 12 cm (0 < AB < 12).', 'Right: diameter is 12 cm; any non-diameter chord satisfies 0 < AB < 12.') },
              { text: q('12 cm', '12 cm'), feedback: q('12 cm = 2R là độ dài đường kính (phải đi qua tâm O).', '12 cm = 2R is the diameter, which must pass through O.') },
              { text: q('13 cm', '13 cm'), feedback: q('Không có dây nào trong đường tròn (O; 6 cm) dài vượt quá đường kính 12 cm.', 'No chord of (O; 6 cm) can exceed the 12 cm diameter.') }
            ],
            explain: q('Theo bất đẳng thức tam giác OAB: AB < OA + OB = 2R = 12 cm nên 11 cm là độ dài hợp lệ.', 'By triangle inequality in △OAB, AB < OA + OB = 12 cm, so 11 cm is valid.')
          },
          {
            id: 'm9ci-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectInscribed(), alt: q('Đường tròn (O) với góc ở tâm AOB và góc nội tiếp AMB cùng chắn cung AB.', 'Circle (O) showing central angle AOB and inscribed angle AMB subtending arc AB.') },
            prompt: q('Nối với bài Góc nội tiếp đã học: trên đường tròn (O), vì sao tam giác OAM luôn là tam giác cân tại O?',
              'Connecting to Inscribed Angles: on circle (O), why is triangle OAM always isosceles at O?'),
            options: [
              { text: q('Vì A và M cùng thuộc (O) nên OA = OM = R', 'Because both A and M lie on (O), so OA = OM = R'), correct: true, feedback: q('Đúng: định nghĩa đường tròn cho mọi bán kính bằng nhau — nền tảng chứng minh góc nội tiếp bằng nửa góc ở tâm.', 'Right: all radii are equal — the exact foundation for the inscribed-angle theorem.') },
              { text: q('Vì AM luôn bằng đường kính 2R', 'Because AM always equals diameter 2R'), feedback: q('AM là dây bất kì, chưa chắc là đường kính.', 'AM is just a chord, not necessarily a diameter.') },
              { text: q('Vì góc O luôn bằng 90°', 'Because angle O is always 90°'), feedback: q('Góc AOM thay đổi theo vị trí A và M, không nhất thiết 90°.', 'Angle AOM depends on A and M, not always 90°.') }
            ],
            explain: q('Mọi điểm trên (O; R) đều cách O đúng bằng R nên OA = OM = R ⇒ △OAM cân tại O.', 'Every point on (O; R) is distance R from O, so OA = OM = R makes △OAM isosceles.')
          }
        ]
      },

      apply: {
        intro: q('Dùng khái niệm khoảng cách OM so với R và tính đối xứng để kiểm tra vùng phủ sóng Wi-Fi và xác định tâm vật tròn.',
          'Use distance OM vs R and circle symmetry to check Wi-Fi coverage and locate the center of round objects.'),
        figure: { svg: picWifi(), alt: q('Bộ phát Wi-Fi tại O phủ bán kính 12 m; bàn học A lệch 8 m ngang và 9 m dọc, cách O đúng √145 m.', 'Wi-Fi router at O with 12 m radius; desk A is 8 m over and 9 m up, distance √145 m.') },
        mission: q('Cắt một hình tròn nhỏ bằng giấy nháp, gấp đôi hai lần rồi kiểm chứng giao điểm hai nếp gấp cách đều mép giấy bằng thước kẻ.',
          'Cut a small paper circle, fold it in half twice, and measure with a ruler to verify the crease intersection is equidistant from the rim.'),
        questions: [
          {
            id: 'm9ci-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWifi(), alt: q('Sơ đồ vùng phủ Wi-Fi bán kính 12 m và điểm A cách O theo hai phương vuông góc 8 m và 9 m.', 'Wi-Fi 12 m radius map with desk A at (8 m, 9 m) from O.') },
            prompt: q('Bộ phát Wi-Fi đặt tại O phủ sóng mạnh trong hình tròn bán kính R = 12 m. Bàn học A nằm cách O theo hai bức tường vuông góc lần lượt 8 m và 9 m. Bàn học A có nằm trong vùng phủ sóng mạnh không?',
              'A Wi-Fi router at O gives strong signal within radius R = 12 m. Desk A is 8 m along one wall and 9 m along the perpendicular wall from O. Is desk A inside strong coverage?'),
            options: [
              { text: q('Không, vì OA = √145 ≈ 12,04 m > 12 m (nằm ngoài)', 'No, because OA = √145 ≈ 12.04 m > 12 m (outside)'), correct: true, feedback: q('Đúng: OA² = 8² + 9² = 145 > 12² = 144 nên A nằm sát bên ngoài vùng phủ sóng.', 'Right: OA² = 64 + 81 = 145 > 144 = 12², so A lies just outside.') },
              { text: q('Có, vì cả 8 m và 9 m đều nhỏ hơn 12 m', 'Yes, because both 8 m and 9 m are under 12 m'), feedback: q('Phải tính đường chéo OA = √(8² + 9²) = √145 ≈ 12,04 m, không so từng cạnh riêng.', 'You must compare diagonal OA = √145 ≈ 12.04 m with 12 m, not each leg separately.') },
              { text: q('Nằm đúng trên biên vì 8 + 9 − 5 = 12', 'Right on the boundary'), feedback: q('OA² = 145 ≠ 144 nên A không nằm trên đường tròn.', 'OA² = 145 ≠ 144, so A is not on the circle.') }
            ],
            explain: q('Theo Pythagore: OA = √(8² + 9²) = √145 ≈ 12,04 m (làm tròn đến chữ số thập phân thứ hai) > 12 m → bàn A nằm ngoài.', 'By Pythagoras, OA = √145 ≈ 12.04 m (2 d.p.) > 12 m → desk A is outside.')
          },
          {
            id: 'm9ci-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bác thợ mộc có một mặt bàn tròn bị mất dấu tâm. Bác vẽ hai dây bất kì không song song rồi dựng hai đường trung trực của chúng. Giao điểm hai đường trung trực đó là gì?',
              'A carpenter has a round tabletop with no center mark. He draws two non-parallel chords and constructs their perpendicular bisectors. What is their intersection?'),
            options: [
              { text: q('Tâm O của mặt bàn tròn', 'Center O of the round tabletop'), correct: true, feedback: q('Đúng: mọi điểm trên đường trung trực dây AB cách đều A, B nên tâm O thuộc cả hai trung trực.', 'Right: O is equidistant from each chord’s endpoints, so O lies on both perpendicular bisectors.') },
              { text: q('Một điểm trên viền bàn', 'A point on the table rim'), feedback: q('Đường trung trực của dây luôn đi qua tâm O, nên giao điểm là tâm O.', 'Perpendicular bisectors of chords always pass through center O.') },
              { text: q('Trung điểm của một dây', 'Midpoint of one chord'), feedback: q('Hai đường trung trực của hai dây không song song cắt nhau tại tâm O, không nhất thiết tại trung điểm dây.', 'They meet at center O, not necessarily at a chord midpoint.') }
            ],
            explain: q('Vì OA = OB nên O thuộc đường trung trực dây AB; tương tự với dây thứ hai ⇒ giao điểm chính là tâm O.', 'Since OA = OB, O lies on every chord’s perpendicular bisector, so two of them meet at O.')
          },
          {
            id: 'm9ci-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Cho hình vuông ABCD cạnh 6 cm có hai đường chéo cắt nhau tại E. Giải thích vì sao bốn đỉnh A, B, C, D cùng thuộc một đường tròn và tính bán kính đường tròn đó.',
              'Square ABCD has side 6 cm and diagonals intersecting at E. Explain why all four vertices lie on one circle and find its radius.'),
            points: [
              q('Hai đường chéo hình vuông bằng nhau và cắt nhau tại trung điểm E nên EA = EB = EC = ED', 'Diagonals of a square are equal and bisect at E, so EA = EB = EC = ED'),
              q('Do đó A, B, C, D cùng thuộc đường tròn tâm E, bán kính R = EA', 'Thus A, B, C, D all lie on the circle centered at E with radius EA'),
              q('Đường chéo AC = 6√2 cm ⇒ bán kính R = AC/2 = 3√2 cm (≈ 4,24 cm)', 'Diagonal AC = 6√2 cm ⇒ radius R = 3√2 cm (≈ 4.24 cm)')
            ],
            model: q('Trong hình vuông ABCD, hai đường chéo bằng nhau và cắt nhau tại trung điểm E mỗi đường nên EA = EB = EC = ED. Vậy bốn đỉnh cùng thuộc đường tròn tâm E bán kính R = AC/2. Theo Pythagore, AC = √(6² + 6²) = 6√2 cm nên R = 3√2 cm (≈ 4,24 cm, làm tròn 2 chữ số thập phân).',
              'In square ABCD, diagonals are equal and bisect at E, so EA = EB = EC = ED. All four vertices lie on circle (E; AC/2). By Pythagoras, AC = 6√2 cm, so R = 3√2 cm (≈ 4.24 cm, 2 d.p.).'),
            explain: q('Muốn chứng minh nhiều điểm cùng thuộc một đường tròn, chỉ cần tìm một điểm cách đều tất cả chúng.', 'To prove points are concyclic, find one point equidistant from all of them.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ci-pos', front: q('Nêu quy tắc xác định điểm M nằm trong, trên hay ngoài đường tròn (O; R).', 'How do you tell if M is inside, on, or outside circle (O; R)?'), back: q('OM < R: nằm trong; OM = R: nằm trên; OM > R: nằm ngoài.', 'OM < R: inside; OM = R: on; OM > R: outside.'), figure: { svg: picPointPos(), alt: q('Vị trí 3 điểm với đường tròn.', 'Three point positions.') } },
          { id: 'r-ci-disc', front: q('Đường tròn (O; R) khác hình tròn (O; R) ở điểm nào?', 'How does circle (O; R) differ from disc (O; R)?'), back: q('Đường tròn chỉ là đường biên (OM = R); hình tròn gồm cả đường biên và phần bên trong (OM ≤ R).', 'The circle is only the boundary (OM = R); the disc includes the interior too (OM ≤ R).'), figure: { svg: picPointPos(), alt: q('Đường tròn và hình tròn.', 'Circle vs disc.') } },
          { id: 'r-ci-sym', front: q('Đường tròn có mấy tâm đối xứng và mấy trục đối xứng?', 'How many centers and axes of symmetry does a circle have?'), back: q('Có duy nhất 1 tâm đối xứng (tâm O) và vô số trục đối xứng (mọi đường thẳng đi qua O).', 'Exactly 1 center of symmetry (O) and infinitely many axes of symmetry (every line through O).'), figure: { svg: picSymmetry(), alt: q('Đối xứng tâm và trục.', 'Center and axes of symmetry.') } },
          { id: 'r-ci-diam', front: q('Trong một đường tròn, dây lớn nhất là gì?', 'What is the longest chord in a circle?'), back: q('Là đường kính (đi qua tâm O, độ dài 2R); mọi dây không qua tâm đều ngắn hơn 2R.', 'A diameter (through O, length 2R); every non-diameter chord is shorter than 2R.'), figure: { svg: picChordDiam(), alt: q('Dây và đường kính.', 'Chord and diameter.') } },
          { id: 'r-ci-right', front: q('Tâm và bán kính đường tròn đi qua ba đỉnh tam giác vuông ABC (vuông tại A) ở đâu?', 'Where is the center and what is the radius of the circle through right triangle ABC (right at A)?'), back: q('Tâm là trung điểm cạnh huyền BC, bán kính R = BC / 2.', 'Center is the midpoint of hypotenuse BC, radius R = BC / 2.'), figure: { svg: picMap(), alt: q('Sơ đồ mở đầu đường tròn.', 'Circle basics map.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

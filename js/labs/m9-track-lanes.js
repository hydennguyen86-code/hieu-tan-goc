/* Phòng thử · Toán 9 · m9-track-lanes · bài m9-arc-length · kỹ năng m9-al-arc (Lô VD-16).
 * Staggered starts on an 8-lane 400 m running track (simulated: 1 m lane width, pi = 3.14, 2 semicircular turns = 1 full circle).
 * Controls: lane in [1, 2, 4, 8] x radius in [30, 40] -> 8 combos:
 *   lane 1: r=30 -> 188,4  m | r=40 -> 251,2  m | extra  0    m
 *   lane 2: r=30 -> 194,68 m | r=40 -> 257,48 m | extra  6,28 m
 *   lane 4: r=30 -> 207,24 m | r=40 -> 270,04 m | extra 18,84 m
 *   lane 8: r=30 -> 232,36 m | r=40 -> 295,16 m | extra 43,96 m
 * Surprise equal case: for any lane k, extra distance = 6,28 * (k - 1) m is IDENTICAL for r = 30 m and r = 40 m!
 * SVG: top-down upper half of track (concentric semicircular turn + straight start section), selected lane highlighted,
 * staggered start mark shifted proportionally (data-stagger, data-stagger-px), track visibly larger at r = 40 m vs 30 m
 * while stagger shift stays identical. Base SVG does NOT reveal 44 m or 43,96 m (luật 14, 18). font-size >= 22.
 * No ASCII single quotes inside single-quoted JS strings. No parentheses on transfer options (luật 18).
 * Hints never write out the calculation to the answer (luật 19). Question ids xp-tl-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 9, Tập một (Kết nối tri thức), Chương V Bài 15 Độ dài của cung tròn (công thức độ dài cung tròn,
 * trang 91, bản OCR HK2-LOP4-LOP8/SGK-OCR/t9a/092.txt) và bài REPO-GOC/lessons/m9-arc-length/lesson.js (commit 8f71218,
 * widget paper-fan). Phần đường chạy điền kinh là mở rộng, SGK không có ví dụ này.
 * Lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#b91c1c';
  var TRACK_BG = '#ffedd5', TRACK_LINE = '#fdba74', GRASS = '#dcfce7', GRASS_STROKE = '#86efac';

  var PI = 3.14;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function r2(num) {
    return Math.round(num * 100) / 100;
  }

  function fmtEn(num) {
    return String(r2(num));
  }

  function fmtVi(num) {
    return fmtEn(num).replace('.', ',');
  }

  function calcTrack(lane, radius) {
    var lane1Turns = r2(2 * PI * radius);
    var laneTurns = r2(2 * PI * (radius + lane - 1));
    var extra = r2(2 * PI * (lane - 1));
    return {
      lane: lane,
      radius: radius,
      lane1Turns: lane1Turns,
      laneTurns: laneTurns,
      extra: extra
    };
  }

  function drawBase() {
    var s = '<rect width="400" height="464" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Đường chạy 400 m (8 làn)', '400 m track (8 lanes)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Middle illustration card: top-down semicircular turn + straight section (NO 44 m or 43,96 m revealed)
    s += '<rect x="14" y="64" width="372" height="248" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 90, 'Mỗi làn rộng 1 m · 2 khúc cua', 'Each lane 1 m wide · 2 turns', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });

    // Top-down semicircle curve on right + straight on left (cx=232, cy=210)
    var cx = 232, cy = 210, rIn = 34, lw = 7, rOut = rIn + 8 * lw;
    // Outer track fill (straight from x=46..cx, semicircle on right)
    s += '<path d="M46,' + (cy - rOut) + ' L' + cx + ',' + (cy - rOut) + ' A' + rOut + ',' + rOut + ' 0 0,1 ' + cx + ',' + (cy + rOut) + ' L46,' + (cy + rOut) + ' Z" fill="' + TRACK_BG + '" stroke="' + ORANGE + '" stroke-width="2"/>';
    // Inner grass field
    s += '<path d="M46,' + (cy - rIn) + ' L' + cx + ',' + (cy - rIn) + ' A' + rIn + ',' + rIn + ' 0 0,1 ' + cx + ',' + (cy + rIn) + ' L46,' + (cy + rIn) + ' Z" fill="' + GRASS + '" stroke="' + GRASS_STROKE + '" stroke-width="2"/>';

    // Lane dividers (light)
    for (var i = 1; i < 8; i++) {
      var ri = rIn + i * lw;
      s += '<path d="M46,' + (cy - ri) + ' L' + cx + ',' + (cy - ri) + ' A' + ri + ',' + ri + ' 0 0,1 ' + cx + ',' + (cy + ri) + ' L46,' + (cy + ri) + '" fill="none" stroke="' + TRACK_LINE + '" stroke-width="1"/>';
    }

    // Highlight lane 1 inner edge (blue) and lane 8 inner edge (red)
    var rL1 = rIn + 2;
    var rL8 = rIn + 7 * lw + 2;
    s += '<path d="M90,' + (cy + rL1) + ' L' + cx + ',' + (cy + rL1) + ' A' + rL1 + ',' + rL1 + ' 0 0,0 ' + cx + ',' + (cy - rL1) + ' L90,' + (cy - rL1) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<path d="M90,' + (cy + rL8) + ' L' + cx + ',' + (cy + rL8) + ' A' + rL8 + ',' + rL8 + ' 0 0,0 ' + cx + ',' + (cy - rL8) + ' L90,' + (cy - rL8) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';

    // Start line at x=90 + question mark on lane 8
    s += '<line x1="90" y1="' + (cy + rIn) + '" x2="90" y2="' + (cy + rOut) + '" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
    s += '<circle cx="90" cy="' + (cy + rL1) + '" r="5" fill="' + BLUE + '"/>';
    s += '<circle cx="152" cy="' + (cy + rL8) + '" r="5" fill="' + RED + '"/>';
    s += '<text x="122" y="' + (cy + rL8 - 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + RED + '">? m</text>';

    // Bottom claim box (Bin misconception)
    s += '<rect x="14" y="324" width="372" height="128" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 354, 'Bin: Làn ngoài dài hơn chút,', 'Bin: Outer lane barely longer,', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 408, 'xuất phát cùng vạch là được?', 'just start on the same line?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });

    return svg(400, 464, s);
  }

  function drawModel(lane, radius) {
    var m = calcTrack(lane, radius);
    var s = '<rect width="400" height="548" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Làn ' + lane + ' · bán kính r = ' + radius + ' m',
      'Lane ' + lane + ' · radius r = ' + radius + ' m',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Main track diagram card
    s += '<rect x="14" y="64" width="372" height="292" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 90, 'Thu nhỏ · làn 1 m · so le tỉ lệ', 'Scaled · 1 m lanes · true stagger', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });

    // Top-down semicircular turn (upper half of track rotated sideways: curve on right, straight on left)
    // r = 30 m -> inner radius 32 px; r = 40 m -> inner radius 46 px (visibly larger!)
    // Lane width = 6 px -> 8 lanes = 48 px. Outer radius: 80 px (r=30) or 94 px (r=40).
    var cx = 248, cy = 224;
    var rIn = radius === 30 ? 32 : 46;
    var lw = 6;
    var rOut = rIn + 8 * lw;
    var leftX = 34;

    // Outer track body
    s += '<path data-track-r="' + rIn + '" d="M' + leftX + ',' + (cy - rOut) + ' L' + cx + ',' + (cy - rOut) + ' A' + rOut + ',' + rOut + ' 0 0,1 ' + cx + ',' + (cy + rOut) + ' L' + leftX + ',' + (cy + rOut) + ' Z" fill="' + TRACK_BG + '" stroke="' + ORANGE + '" stroke-width="2"/>';
    // Inner grass
    s += '<path d="M' + leftX + ',' + (cy - rIn) + ' L' + cx + ',' + (cy - rIn) + ' A' + rIn + ',' + rIn + ' 0 0,1 ' + cx + ',' + (cy + rIn) + ' L' + leftX + ',' + (cy + rIn) + ' Z" fill="' + GRASS + '" stroke="' + GRASS_STROKE + '" stroke-width="2"/>';

    // Lane dividers
    for (var i = 1; i < 8; i++) {
      var ri = rIn + i * lw;
      s += '<path d="M' + leftX + ',' + (cy - ri) + ' L' + cx + ',' + (cy - ri) + ' A' + ri + ',' + ri + ' 0 0,1 ' + cx + ',' + (cy + ri) + ' L' + leftX + ',' + (cy + ri) + '" fill="none" stroke="' + TRACK_LINE + '" stroke-width="1"/>';
    }

    // Lane 1 reference path (blue) and start dot at x = 80 on bottom straight
    var startX1 = 80;
    var rL1 = rIn + 2;
    s += '<path d="M' + startX1 + ',' + (cy + rL1) + ' L' + cx + ',' + (cy + rL1) + ' A' + rL1 + ',' + rL1 + ' 0 0,0 ' + cx + ',' + (cy - rL1) + ' L' + leftX + ',' + (cy - rL1) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';

    // Selected lane path (red if lane > 1, else blue) with proportional stagger forward along straight (3 px per metre -> 0, 19, 57, 132 px)
    var staggerPx = Math.round(m.extra * 3);
    var startXk = startX1 + staggerPx;
    var rLk = rIn + (lane - 1) * lw + 2;

    if (lane > 1) {
      s += '<path d="M' + startXk + ',' + (cy + rLk) + ' L' + cx + ',' + (cy + rLk) + ' A' + rLk + ',' + rLk + ' 0 0,0 ' + cx + ',' + (cy - rLk) + ' L' + leftX + ',' + (cy - rLk) + '" fill="none" stroke="' + RED + '" stroke-width="3.5"/>';
    }

    // Reference start line at x = startX1 across bottom straight
    s += '<line x1="' + startX1 + '" y1="' + (cy + rIn) + '" x2="' + startX1 + '" y2="' + (cy + rOut) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';

    // Lane 1 dot
    s += '<circle cx="' + startX1 + '" cy="' + (cy + rL1) + '" r="5" fill="' + BLUE + '"/>';

    // Stagger bracket & selected lane dot (always emitted with data-lane, data-radius, data-stagger, data-stagger-px)
    s += '<line data-lane="' + lane + '" data-radius="' + radius + '" data-stagger="' + fmtEn(m.extra) + '" data-stagger-px="' + staggerPx + '" x1="' + startX1 + '" y1="' + (cy + rOut + 12) + '" x2="' + startXk + '" y2="' + (cy + rOut + 12) + '" stroke="' + (lane > 1 ? RED : BLUE) + '" stroke-width="4"/>';
    s += '<circle cx="' + startXk + '" cy="' + (cy + rLk) + '" r="6" fill="' + (lane > 1 ? RED : BLUE) + '"/>';

    // Label inside grass showing radius clearly (centered inside grass area left of curve)
    s += '<text x="148" y="' + (cy + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">r = ' + radius + ' m</text>';

    // Bottom readout card
    s += '<rect x="14" y="368" width="372" height="168" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 396, '2 khúc cua làn ' + lane + ': ' + fmtVi(m.laneTurns) + ' m',
      'Lane ' + lane + ' (2 turns): ' + fmtEn(m.laneTurns) + ' m',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    if (lane === 1) {
      s += T(200, 450, 'Làn mốc · không cần lên trước', 'Reference lane · no stagger', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
      s += T(200, 502, 'Sân r = ' + radius + ' m · số giả sử', 'Track r = ' + radius + ' m · simulated', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      s += T(200, 450, 'Dài hơn làn 1: +' + fmtVi(m.extra) + ' m',
        'Longer than lane 1: +' + fmtEn(m.extra) + ' m',
        { size: 22, weight: 800, fill: RED, anchor: 'middle' });
      s += T(200, 502, 'Làn 1: ' + fmtVi(m.lane1Turns) + ' m (làm mốc)', 'Lane 1: ' + fmtEn(m.lane1Turns) + ' m (reference)', { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });
    }

    return svg(400, 548, s);
  }

  KL.labs.define({
    id: 'm9-track-lanes',
    lesson: 'm9-arc-length',
    skill: 'm9-al-arc',
    minutes: [1, 3, 2],
    use: B('So sánh độ dài hai khúc cua của các làn 1, 2, 4, 8 trên đường chạy 400 m ở hai bán kính khúc cua 30 m và 40 m để thấy phần dài thêm của làn ngoài chỉ phụ thuộc bề rộng làn và số khúc cua, không phụ thuộc sân to hay nhỏ.',
      'Compare the two-turn length of lanes 1, 2, 4, and 8 on a 400 m track at curve radii 30 m and 40 m to see that the outer-lane stagger depends only on lane width and number of turns, not track radius.'),
    hero: {
      tag: B('Độ dài hai cung tròn đồng tâm', 'Length of concentric circular arcs'),
      question: B('Chạy 400 m, vì sao bạn ở làn ngoài được đứng xuất phát lên trước?',
        'In a 400 m race, why do runners in outer lanes start further ahead?'),
      lead: B('Chọn số làn và bán kính khúc cua của làn 1 (số giả sử) để xem phần dài thêm ở hai khúc cua và khoảng xuất phát so le thay đổi thế nào.',
        'Pick a lane and inner curve radius (simulated) to see how the extra turn distance and staggered start behave.')
    },
    base: {
      text: B('Một đường chạy có 8 làn, mỗi làn rộng 1 m (số giả sử; làn thật rộng 1,22 m). Chạy 400 m thì đi qua hai khúc cua nửa đường tròn, cộng lại là một đường tròn. Mỗi bạn chạy sát mép trong làn của mình. Lấy π ≈ 3,14. Bin nói: "Làn ngoài chỉ dài hơn một chút, cho xuất phát cùng một vạch là được."',
        'A running track has 8 lanes, each 1 m wide (simulated; real lanes are 1.22 m wide). A 400 m race covers two semicircular turns, making one full circle. Each runner runs along the inner edge of their lane, with π ≈ 3.14. Bin says: "Outer lanes are barely longer, so everyone can start on the same line."'),
      draw: drawBase,
      alt: B('Sơ đồ nhìn từ trên xuống của khúc cua đường chạy 8 làn rộng 1 m với vạch xuất phát và dấu hỏi ở làn 8.',
        'Top-down diagram of an 8-lane track curve with 1 m lanes, a start line, and a question mark on lane 8.')
    },
    predict: {
      question: B('Chạy 400 m (mỗi làn rộng 1 m), làn 8 phải xuất phát trước làn 1 khoảng bao nhiêu mét?',
        'In a 400 m race with 1 m lanes, about how far ahead of lane 1 must lane 8 start?'),
      options: [
        B('Khoảng 44 m trước làn 1', 'About 44 m ahead of lane 1'),
        B('Khoảng 7 m trước làn 1', 'About 7 m ahead of lane 1'),
        B('Không cần, vì đoạn thẳng bằng nhau', 'No stagger, straights are equal')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn làn chạy và bán kính khúc cua', 'Choose running lane and curve radius'),
      keep: B('Giữ nguyên bề rộng mỗi làn là 1 m, hai khúc cua nửa đường tròn cộng thành một đường tròn, mỗi bạn chạy trong làn của mình và lấy π ≈ 3,14 (số giả sử).',
        'Keep 1 m lane width, two semicircular turns forming one full circle, each runner staying in their lane, and π ≈ 3.14 (simulated).'),
      controls: [
        {
          id: 'lane', kind: 'choice',
          label: B('Làn chạy (k)', 'Running lane (k)'),
          values: [1, 2, 4, 8], start: 8,
          text: function (val) { return B('Làn ' + val, 'Lane ' + val); },
          spec: {
            change: B('số thứ tự làn chạy tính từ trong ra ngoài', 'lane number counted from inside to outside'),
            unit: B('làn (mỗi làn thêm 1 m bán kính)', 'lane (each adds 1 m radius)'),
            range: B('làn 1, làn 2, làn 4 hoặc làn 8', 'lane 1, lane 2, lane 4, or lane 8'),
            keep: B('bán kính khúc cua r của làn 1, bề rộng làn 1 m và số khúc cua (2 khúc cua nửa vòng)', 'lane 1 curve radius r, 1 m lane width, and two semicircular turns'),
            rule: B('làn k có bán kính khúc cua lớn hơn làn 1 đúng (k − 1) m, nên hai khúc cua dài thêm 2 · 3,14 · (k − 1) = 6,28 · (k − 1) m; khoảng xuất phát so le chỉ làm mọi làn chạy đúng 400 m khi mỗi bạn chạy trong làn của mình suốt hai khúc cua',
              'lane k has curve radius (k − 1) m larger than lane 1, so two turns add 2 · 3.14 · (k − 1) = 6.28 · (k − 1) m; staggered starts give an equal 400 m only when each runner stays in their lane through both turns')
          }
        },
        {
          id: 'radius', kind: 'choice',
          label: B('Bán kính khúc cua làn 1 (r)', 'Lane 1 curve radius (r)'),
          values: [30, 40], start: 30,
          text: function (val) { return B('r = ' + val + ' m', 'r = ' + val + ' m'); },
          spec: {
            change: B('bán kính khúc cua của làn trong cùng (sân nhỏ hơn hay sân to hơn)', 'inner curve radius of lane 1 (smaller or larger track)'),
            unit: B('m', 'm'),
            range: B('30 m hoặc 40 m', '30 m or 40 m'),
            keep: B('số làn k đang chọn, bề rộng mỗi làn 1 m và hai khúc cua nửa đường tròn', 'chosen lane k, 1 m lane width, and two semicircular turns'),
            rule: B('đổi r từ 30 m sang 40 m làm hai khúc cua của mọi làn cùng dài thêm 62,8 m, nên hiệu độ dài giữa làn k và làn 1 triệt tiêu r và giữ nguyên tuyệt đối',
              'changing r from 30 m to 40 m adds 62.8 m to every lane equally, so r cancels out and the extra length of lane k over lane 1 stays identical')
          }
        }
      ],
      draw: function (v) { return drawModel(v.lane, v.radius); },
      alt: function (v) {
        var m = calcTrack(v.lane, v.radius);
        if (v.lane === 1) {
          return B('Đường chạy bán kính r = ' + v.radius + ' m, chọn làn 1 làm mốc: hai khúc cua dài ' + fmtVi(m.laneTurns) + ' m, không cần xuất phát lên trước.',
            'Track of radius r = ' + v.radius + ' m, lane 1 reference: two turns measure ' + fmtEn(m.laneTurns) + ' m, no stagger needed.');
        }
        return B('Đường chạy bán kính r = ' + v.radius + ' m, tô đỏ làn ' + v.lane + ': hai khúc cua dài ' + fmtVi(m.laneTurns) + ' m, dài hơn làn 1 đúng ' + fmtVi(m.extra) + ' m nên vạch xuất phát dời lên trước tỉ lệ.',
          'Track of radius r = ' + v.radius + ' m, lane ' + v.lane + ' highlighted: two turns measure ' + fmtEn(m.laneTurns) + ' m, ' + fmtEn(m.extra) + ' m longer than lane 1 with proportional staggered start.');
      },
      readout: function (v) {
        var m = calcTrack(v.lane, v.radius);
        var line1, line2;

        if (v.lane === 1) {
          line1 = B('Làn 1, bán kính r = ' + v.radius + ' m (số giả sử): hai khúc cua dài ' + fmtVi(m.laneTurns) + ' m; đây là làn trong cùng làm mốc so sánh nên không cần đứng xuất phát lên trước.',
            'Lane 1, radius r = ' + v.radius + ' m (simulated): two turns total ' + fmtEn(m.laneTurns) + ' m; as the inner reference lane, it needs no forward stagger.');
          line2 = v.radius === 30
            ? B('Với r = 30 m, làn 1 có chu vi hai khúc cua là 188,4 m; các làn ngoài sẽ đứng lên trước làn 1 đúng bằng phần dài thêm của khúc cua.',
              'At r = 30 m, lane 1 covers 188.4 m on the two turns; outer lanes start ahead of lane 1 by their extra curve distance.')
            : B('Khi tăng r từ 30 m lên 40 m, hai khúc cua làn 1 dài thêm 62,8 m thành 251,2 m — mọi làn ngoài cũng tăng đúng 62,8 m nên khoảng so le không đổi.',
              'Raising r from 30 m to 40 m adds 62.8 m to lane 1 (to 251.2 m); every outer lane gains the same 62.8 m, leaving staggers unchanged.');
        } else {
          line1 = B('Làn ' + v.lane + ', bán kính r = ' + v.radius + ' m (số giả sử): hai khúc cua dài ' + fmtVi(m.laneTurns) + ' m (làn 1 dài ' + fmtVi(m.lane1Turns) + ' m) → dài thêm ' + fmtVi(m.extra) + ' m so với làn 1.',
            'Lane ' + v.lane + ', radius r = ' + v.radius + ' m (simulated): two turns total ' + fmtEn(m.laneTurns) + ' m (lane 1 is ' + fmtEn(m.lane1Turns) + ' m) → ' + fmtEn(m.extra) + ' m longer than lane 1.');

          if (v.lane === 2) {
            line2 = v.radius === 30
              ? B('Chỉ ra ngoài thêm 1 làn rộng 1 m (ở r = 30 m), hai khúc cua đã dài thêm trọn 6,28 m; thử đổi sang r = 40 m để thấy con số 6,28 m vẫn giữ nguyên.',
                'Moving out just 1 lane of 1 m (at r = 30 m) already adds 6.28 m over two turns; switch to r = 40 m to see 6.28 m stay unchanged.')
              : B('Ca bằng nhau ở làn 2: dù bán kính tăng lên 40 m (257,48 m so với 251,2 m), phần dài thêm của làn 2 vẫn đúng 6,28 m như khi r = 30 m.',
                'Equal-stagger case for lane 2: even at r = 40 m (257.48 m vs 251.2 m), lane 2 still adds exactly 6.28 m, identical to r = 30 m.');
          } else if (v.lane === 4) {
            line2 = v.radius === 30
              ? B('Làn 4 cách làn 1 là 3 m bán kính (ở r = 30 m), nên phải đứng xuất phát trước 18,84 m; đổi sang r = 40 m sẽ thấy khoảng so le vẫn là 18,84 m.',
                'Lane 4 sits 3 m outside lane 1 (at r = 30 m), requiring an 18.84 m stagger; switching to r = 40 m keeps the stagger at 18.84 m.')
              : B('Ca bằng nhau ở làn 4: sân to hơn với r = 40 m (270,04 m so với 251,2 m), nhưng phần dài thêm của làn 4 vẫn đúng 18,84 m như ở r = 30 m.',
                'Equal-stagger case for lane 4: a larger track at r = 40 m (270.04 m vs 251.2 m) keeps lane 4’s extra distance at exactly 18.84 m.');
          } else {
            line2 = v.radius === 30
              ? B('Làn 8 cách làn 1 tới 7 m bán kính (ở r = 30 m) nên dài thêm 43,96 m (gần 44 m) — bác lời Bin rằng làn ngoài chỉ dài hơn một chút.',
                'Lane 8 sits 7 m outside lane 1 (at r = 30 m), adding 43.96 m (nearly 44 m)—refuting Bin’s claim that outer lanes are barely longer.')
              : B('Ca bằng nhau bất ngờ ở làn 8: dù bán kính khúc cua tăng từ 30 m lên 40 m (295,16 m so với 251,2 m), làn 8 vẫn dài thêm đúng 43,96 m, không phụ thuộc sân to hay nhỏ.',
                'Surprise equal case for lane 8: even when radius rises from 30 m to 40 m (295.16 m vs 251.2 m), lane 8 still adds exactly 43.96 m, independent of track size.');
          }
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Hiệu độ dài hai cung đồng tâm không phụ thuộc bán kính r', 'Length difference of concentric arcs is independent of radius r'),
      lines: [
        B('Hai cung đồng tâm có cùng góc ở tâm và bán kính hơn nhau d thì độ dài hơn nhau bằng (góc tính theo phần đường tròn) × 2πd. Với hai khúc cua nửa đường tròn (đủ một đường tròn), bán kính r bị triệt tiêu: 2π(r + d) − 2πr = 2πd, nên phần dài thêm chỉ phụ thuộc bề rộng làn và số khúc cua, không phụ thuộc sân to hay nhỏ.',
          'Two concentric arcs with the same central angle and radii differing by d differ in length by (fraction of a full circle) × 2πd. For two semicircular turns (one full circle), r cancels out: 2π(r + d) − 2πr = 2πd, depending only on lane width and number of turns, not track size.'),
        B('Xuất phát so le làm mọi làn chạy đủ 400 m, nhưng chỉ khi mỗi bạn giữ đúng làn của mình suốt đường (điều kiện cần). Ở cự li 800 m, các vận động viên được nhập vào làn trong sau khúc cua đầu tiên nên khoảng xuất phát so le nhỏ hơn.',
          'Staggered starts ensure every lane runs 400 m only when each runner stays in their own lane all the way (a necessary condition). In an 800 m race, runners merge inward after the first turn, so the stagger is smaller.'),
        B('Ngoài đời: đây là lí do có vạch xuất phát so le trên sân điền kinh, là lí do bánh xe phía ngoài của ô tô khi vào cua đi quãng đường dài hơn bánh phía trong, và cũng giải thích câu đố sợi dây vòng quanh Trái Đất.',
          'In daily life: this explains staggered track starts, why a car’s outer wheels travel farther than its inner wheels around a bend, and the classic rope-around-the-Earth puzzle.')
      ],
      limit: B('Bề rộng làn 1 m và bán kính 30 m, 40 m là số giả sử; phần đường chạy điền kinh là mở rộng từ bài độ dài cung tròn (SGK không có ví dụ này). Sân điền kinh thật có làn rộng 1,22 m, đo đường chạy cách vạch trong một khoảng nhỏ và lấy π chính xác hơn 3,14 nên khoảng so le thực tế khác số trong bài.',
        'The 1 m lane width and 30 m / 40 m radii are simulated, and the track example is an extension of the arc-length lesson. Real tracks use 1.22 m lanes, measure slightly off the inner curb, and use a more precise π than 3.14, so real stagger marks differ.')
    },
    transfer: [
      {
        id: 'xp-tl-calc',
        question: B('Trên đường chạy có các làn rộng 1 m (số giả sử, lấy π ≈ 3,14), cự li 200 m chỉ đi qua một khúc cua nửa đường tròn. Làn 3 phải xuất phát trước làn 1 bao nhiêu mét?',
          'On a track with 1 m lanes (simulated, π ≈ 3.14), a 200 m race passes only one semicircular turn. How many metres ahead of lane 1 must lane 3 start?'),
        options: [
          { text: B('6,28 m', '6.28 m') },
          { text: B('12,56 m', '12.56 m'),
            hint: B('12,56 m là phần dài thêm của làn 3 khi chạy đủ hai khúc cua (400 m); còn cự li 200 m chỉ qua mấy khúc cua?',
              '12.56 m is the extra length for lane 3 over two turns (400 m); how many turns does a 200 m race cover?') },
          { text: B('3,14 m', '3.14 m'),
            hint: B('3,14 m là phần dài thêm qua một khúc cua khi ra ngoài thêm 1 m (làn 2); còn làn 3 cách làn 1 mấy mét bán kính?',
              '3.14 m is the one-turn extra for moving out 1 m (lane 2); how many metres farther out is lane 3 from lane 1?') },
          { text: B('9,42 m', '9.42 m'),
            hint: B('Con đếm khoảng cách từ làn 1 sang làn 3: đi từ làn 1 qua làn 2 rồi tới làn 3 là tăng thêm mấy làn, chứ không phải 3 làn.',
              'Count the steps from lane 1 to lane 3: going from lane 1 to 2 to 3 adds 2 lane widths, not 3.') }
        ],
        correct: 0,
        proof: B('Làn 3 có bán kính lớn hơn làn 1 là 3 − 1 = 2 m. Vì cự li 200 m chỉ đi qua một nửa đường tròn nên phần dài thêm là π · 2 ≈ 3,14 · 2 = 6,28 m.',
          'Lane 3 has a radius 3 − 1 = 2 m larger than lane 1. Over one semicircular turn, the extra distance is π · 2 ≈ 3.14 · 2 = 6.28 m.')
      },
      {
        id: 'xp-tl-error',
        question: B('Na nói: "Sân càng to thì khúc cua càng dài, nên làn ngoài phải xuất phát trước làn trong càng nhiều." Nhận xét nào đúng?',
          'Na says: "A bigger stadium has longer turns, so outer lanes must start even further ahead of inner lanes." Which statement is right?'),
        options: [
          { text: B('Sai; phần dài thêm chỉ phụ thuộc bề rộng làn và số khúc cua, bán kính lớn hay nhỏ thì cùng một làn vẫn dài thêm như nhau',
            'Wrong; extra distance depends only on lane width and number of turns, so the same lane adds the same length on any radius') },
          { text: B('Đúng; bán kính khúc cua càng lớn thì chu vi mỗi làn càng dài ra nhanh hơn, nên làn ngoài cần xuất phát trước nhiều mét hơn',
            'Right; a larger curve radius makes each lane much longer, so outer lanes need a larger forward stagger ahead of inner lanes'),
            hint: B('Thử đổi r từ 30 m sang 40 m trên mô hình với cùng một làn (chẳng hạn làn 8): phần dài thêm có thay đổi không?',
              'Switch r from 30 m to 40 m in the model for the same lane (such as lane 8): does the extra length change?') },
          { text: B('Sai; sân càng to thì khúc cua càng thoải gần giống đường thẳng, nên làn ngoài chỉ cần xuất phát trước ít hơn so với sân nhỏ',
            'Wrong; a bigger stadium has gentler curves closer to straight lines, so outer lanes need a smaller stagger than on a small track'),
            hint: B('Khi bán kính r lớn hơn, hiệu 2π(r + d) − 2πr có giảm đi theo r hay triệt tiêu hoàn toàn r?',
              'When radius r gets larger, does 2π(r + d) − 2πr shrink with r, or does r cancel out completely?') },
          { text: B('Sai; khoảng xuất phát trước của làn ngoài chỉ phụ thuộc chiều dài đoạn thẳng hai bên sân, không liên quan tới hai khúc cua',
            'Wrong; the forward stagger of outer lanes depends only on the length of the straight sections, not on the two curved turns'),
            hint: B('Hai đoạn thẳng của mọi làn có dài bằng nhau không? Sự chênh lệch độ dài giữa các làn đến từ phần nào của đường chạy?',
              'Are the straight sections equal in length across all lanes? Which part of the track creates the length difference?') }
        ],
        correct: 0,
        proof: B('Với mọi bán kính r, hiệu độ dài hai khúc cua giữa làn k và làn 1 là 2π(r + d) − 2πr = 2πd, không chứa r. Vì vậy bán kính lớn hay nhỏ thì cùng một làn vẫn dài thêm như nhau (như làn 8 luôn dài thêm 43,96 m ở cả r = 30 m và r = 40 m).',
          'For any radius r, the two-turn length difference is 2π(r + d) − 2πr = 2πd, independent of r. Thus the same lane always adds the same distance (lane 8 adds 43.96 m at both r = 30 m and r = 40 m).')
      },
      {
        id: 'xp-tl-earth',
        question: B('Quấn một sợi dây sát quanh một quả bóng hình tròn, rồi muốn nâng dây cách đều mặt bóng 1 m ở mọi chỗ (lấy π ≈ 3,14). Cần nối thêm bao nhiêu mét dây?',
          'A rope wraps tightly around a round ball, and you want to raise the rope 1 m off the surface everywhere (π ≈ 3.14). How much extra rope is needed?'),
        options: [
          { text: B('Khoảng 6,28 m, với quả bóng nhỏ hay quả cầu to bằng Trái Đất cũng vậy',
            'About 6.28 m, whether for a small ball or a sphere as big as Earth') },
          { text: B('Khoảng 1 m, đúng bằng khoảng cách nâng sợi dây ra xa mặt quả bóng',
            'About 1 m, equal to the distance the rope is lifted off the surface'),
            hint: B('Nâng sợi dây cách đều 1 m ở mọi chỗ là tăng bán kính vòng tròn thêm 1 m — chu vi vòng tròn tăng theo 2π nhân độ tăng bán kính.',
              'Raising the rope by 1 m everywhere increases the circle radius by 1 m; circumference grows by 2π times the radius increase.') },
          { text: B('Khoảng 3,14 m, vì chỉ tăng bán kính thêm 1 m chứ không tăng đường kính',
            'About 3.14 m, because only the radius grows by 1 m, not the diameter'),
            hint: B('Tăng bán kính thêm 1 m thì đường kính tăng thêm 2 m — giống hệt việc bước ra ngoài thêm một làn rộng 1 m trên đủ một vòng tròn.',
              'Increasing radius by 1 m increases diameter by 2 m—just like stepping out one 1 m lane around a full circular turn.') },
          { text: B('Còn tuỳ bóng to hay nhỏ, quả cầu càng to thì càng cần nối thêm nhiều dây',
            'It depends on the ball size; a bigger sphere needs much more extra rope'),
            hint: B('Nhớ lại ca bằng nhau giữa r = 30 m và r = 40 m trên đường chạy: bán kính ban đầu có nằm trong phần chu vi dài thêm không?',
              'Recall the equal case between r = 30 m and r = 40 m on the track: does the original radius appear in the extra circumference?') }
        ],
        correct: 0,
        proof: B('Nâng sợi dây cách đều mặt cầu 1 m làm bán kính vòng dây tăng từ R lên R + 1 m. Phần dây cần nối thêm là 2π(R + 1) − 2πR = 2π ≈ 6,28 m, hoàn toàn không phụ thuộc bán kính R ban đầu.',
          'Lifting the rope 1 m off the surface increases the circle radius from R to R + 1 m. Extra rope needed is 2π(R + 1) − 2πR = 2π ≈ 6.28 m, completely independent of the initial radius R.')
      }
    ],
    done: B('Hiệu độ dài hai cung đồng tâm chỉ phụ thuộc hiệu bán kính (bề rộng làn) và số khúc cua, không phụ thuộc bán kính sân to hay nhỏ: ở 400 m (2 khúc cua nửa đường tròn, làn rộng 1 m), làn k luôn dài hơn làn 1 đúng 6,28 × (k − 1) m dù r = 30 m hay 40 m. Xuất phát so le làm mọi làn chạy đủ 400 m chỉ khi mỗi bạn chạy trong làn của mình suốt đường.',
      'The length difference between concentric arcs depends only on the radius gap (lane width) and number of turns, not on track size: for 400 m (two semicircular turns, 1 m lanes), lane k is always 6.28 × (k − 1) m longer than lane 1 whether r = 30 m or 40 m. Staggered starts give an equal 400 m only when each runner stays in their own lane throughout.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

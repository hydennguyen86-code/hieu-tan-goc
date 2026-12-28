/* [Gemini] m2-points-lines · Điểm, đoạn thẳng, đường thẳng, ba điểm thẳng hàng (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * mạch Hình học và Đo lường lớp 2 (chưa đối chiếu số bài và lời văn trong SGK Toán 2).
 * Scope: điểm (chấm + chữ in hoa), đoạn thẳng (nối 2 điểm, dừng ở 2 chấm, AB = BA),
 * đường thẳng (kéo dài mãi hai phía, AB = BA), ba điểm thẳng hàng (ngang, xiên, đứng).
 * Out of scope: tia, góc, trung điểm, điểm ở giữa, đo độ dài.
 * All text, drawings, and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /** Clip infinite straight line through a, b to box { x0, y0, x1, y1 }. */
  function clipLine(a, b, box) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var pts = [];
    function add(x, y) {
      if (x < box.x0 - 1e-6 || x > box.x1 + 1e-6 || y < box.y0 - 1e-6 || y > box.y1 + 1e-6) return;
      for (var i = 0; i < pts.length; i++) {
        if (Math.hypot(pts[i].x - x, pts[i].y - y) < 1e-4) return;
      }
      pts.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    }
    if (Math.abs(dx) > 1e-9) {
      add(box.x0, a.y + ((box.x0 - a.x) / dx) * dy);
      add(box.x1, a.y + ((box.x1 - a.x) / dx) * dy);
    }
    if (Math.abs(dy) > 1e-9) {
      add(a.x + ((box.y0 - a.y) / dy) * dx, box.y0);
      add(a.x + ((box.y1 - a.y) / dy) * dx, box.y1);
    }
    return pts.length >= 2 ? [pts[0], pts[1]] : [a, b];
  }

  /** Shared geometry drawing helper: points, segments (stop at dots), straight lines (extend to frame edges), optional curve. */
  function drawGeo(spec) {
    var w = 400, h = spec.h || 190;
    var box = spec.box || { x0: 22, y0: 18, x1: 378, y1: h - 18 };
    var out = '<rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>';
    if (spec.frame !== false) {
      out += '<rect x="' + box.x0 + '" y="' + box.y0 + '" width="' + (box.x1 - box.x0) + '" height="' + (box.y1 - box.y0) + '" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    }
    (spec.lines || []).forEach(function (ln) {
      var ends = clipLine(ln.a, ln.b, box);
      out += '<line x1="' + ends[0].x + '" y1="' + ends[0].y + '" x2="' + ends[1].x + '" y2="' + ends[1].y + '" stroke="' + (ln.color || BLUE) + '" stroke-width="' + (ln.w || 4) + '" stroke-linecap="round"/>';
    });
    (spec.segments || []).forEach(function (sg) {
      out += '<line x1="' + sg.a.x + '" y1="' + sg.a.y + '" x2="' + sg.b.x + '" y2="' + sg.b.y + '" stroke="' + (sg.color || BLUE) + '" stroke-width="' + (sg.w || 4) + '" stroke-linecap="round"/>';
    });
    (spec.curves || []).forEach(function (cv) {
      out += '<path d="M' + cv.a.x + ',' + cv.a.y + ' Q' + cv.c.x + ',' + cv.c.y + ' ' + cv.b.x + ',' + cv.b.y + '" fill="none" stroke="' + (cv.color || BLUE) + '" stroke-width="' + (cv.w || 4) + '" stroke-linecap="round"/>';
    });
    if (spec.extra) out += spec.extra;
    (spec.points || []).forEach(function (p) {
      var col = p.color || INK;
      var r = p.r || 6.5;
      out += '<g class="obj-point">' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + r + '" fill="' + col + '" stroke="#ffffff" stroke-width="2"/>' +
        '<text x="' + (p.lx != null ? p.lx : p.x) + '" y="' + (p.ly != null ? p.ly : p.y - 16) + '" text-anchor="middle" font-size="26" font-weight="800" fill="' + col + '">' + p.label + '</text>' +
        '</g>';
    });
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** Recognizable potted flower at (cx, cy). */
  function flowerPot(cx, cy) {
    return '<g class="obj-pot">' +
      '<path d="M' + (cx - 14) + ',' + (cy + 2) + ' L' + (cx - 10) + ',' + (cy + 22) + ' H' + (cx + 10) + ' L' + (cx + 14) + ',' + (cy + 2) + ' Z" fill="#d97706" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - 16) + '" y="' + (cy - 3) + '" width="32" height="6" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 3) + '" x2="' + cx + '" y2="' + (cy - 20) + '" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - 7) + '" cy="' + (cy - 10) + '" rx="6" ry="3.5" fill="#22c55e" transform="rotate(-25 ' + (cx - 7) + ' ' + (cy - 10) + ')"/>' +
      '<ellipse cx="' + (cx + 7) + '" cy="' + (cy - 12) + '" rx="6" ry="3.5" fill="#22c55e" transform="rotate(25 ' + (cx + 7) + ' ' + (cy - 12) + ')"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 23) + '" r="5" fill="#fb7185"/>' +
      '<circle cx="' + (cx + 6) + '" cy="' + (cy - 23) + '" r="5" fill="#fb7185"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 29) + '" r="5" fill="#fb7185"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 18) + '" r="5" fill="#fb7185"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 23) + '" r="4" fill="#facc15"/>' +
      '</g>';
  }

  /** Recognizable sapling tree with trunk base at (cx, cy). */
  function treeIcon(cx, cy) {
    return '<g class="obj-tree">' +
      '<rect x="' + (cx - 4) + '" y="' + (cy - 16) + '" width="8" height="18" rx="2" fill="#92400e"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 24) + '" r="14" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<circle cx="' + (cx - 8) + '" cy="' + (cy - 18) + '" r="9" fill="#4ade80"/>' +
      '<circle cx="' + (cx + 8) + '" cy="' + (cy - 18) + '" r="9" fill="#4ade80"/>' +
      '</g>';
  }

  /** Wooden stake at (cx, cy). */
  function stakeIcon(cx, cy) {
    return '<g class="obj-stake">' +
      '<rect x="' + (cx - 5) + '" y="' + (cy - 18) + '" width="10" height="36" rx="2" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#fef08a" stroke="#78350f" stroke-width="1.5"/>' +
      '</g>';
  }

  function potsScene(pts) {
    var out = '<rect width="400" height="190" rx="16" fill="#f0fdf4"/>' +
      '<rect x="18" y="16" width="364" height="158" rx="10" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.5"/>';
    pts.forEach(function (p) { out += flowerPot(p.x, p.y); });
    return '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  function stringTreeScene(treePos) {
    var out = '<rect width="400" height="190" rx="16" fill="#f0fdf4"/>' +
      '<rect x="18" y="16" width="364" height="158" rx="10" fill="#fefce8" stroke="#bbf7d0" stroke-width="1.5"/>' +
      '<line x1="60" y1="112" x2="340" y2="112" stroke="#d97706" stroke-width="3.5" stroke-dasharray="8 5"/>' +
      stakeIcon(60, 112) + stakeIcon(340, 112) +
      treeIcon(112, 112) + treeIcon(288, 112);
    if (treePos) out += treeIcon(treePos.x, treePos.y);
    return '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  /** A desk seen from the front corner; the front edge of its top runs from corner to corner. */
  function deskScene() {
    return '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="190" rx="16" fill="#fffbeb"/>' +
      '<rect x="84" y="92" width="12" height="80" fill="#b45309"/><rect x="304" y="92" width="12" height="80" fill="#b45309"/>' +
      '<polygon points="110,40 290,40 330,80 70,80" fill="#fcd34d" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="70" y="80" width="260" height="14" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
      '<g class="obj-book"><polygon points="170,50 224,50 230,68 166,68" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" stroke-linejoin="round"/></g>' +
      '<path d="M78,112 H322 M88,104 L76,112 L88,120 M312,104 L324,112 L312,120" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  /** Summary figure: 4 clean boxes. */
  function summaryFigure() {
    var out = '<rect width="400" height="260" rx="16" fill="#f8fafc"/>';
    // Box 1: Point I
    out += '<rect x="14" y="12" width="180" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<g class="obj-point"><circle cx="96" cy="40" r="6.5" fill="' + INK + '"/><text x="120" y="48" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">I</text></g>' +
      T(104, 82, 'Điểm', 'Point', { size: 22, weight: 800, fill: INK });
    // Box 2: Segment
    out += '<rect x="206" y="12" width="180" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="246" y1="40" x2="346" y2="40" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<g class="obj-point"><circle cx="246" cy="40" r="5.5" fill="' + INK + '"/></g>' +
      '<g class="obj-point"><circle cx="346" cy="40" r="5.5" fill="' + INK + '"/></g>' +
      T(296, 82, 'Đoạn thẳng', 'Segment', { size: 22, weight: 800, fill: BLUE });
    // Box 3: Straight line
    out += '<rect x="14" y="136" width="180" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="22" y1="164" x2="186" y2="164" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
      '<g class="obj-point"><circle cx="64" cy="164" r="5.5" fill="' + INK + '"/></g>' +
      '<g class="obj-point"><circle cx="144" cy="164" r="5.5" fill="' + INK + '"/></g>' +
      T(104, 206, 'Đường thẳng', 'Straight line', { size: 22, weight: 800, fill: GREEN });
    // Box 4: 3 collinear points
    out += '<rect x="206" y="136" width="180" height="112" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="224" y1="176" x2="368" y2="152" stroke="' + AMBER + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<g class="obj-point"><circle cx="248" cy="172" r="5.5" fill="' + INK + '"/></g>' +
      '<g class="obj-point"><circle cx="296" cy="164" r="5.5" fill="' + INK + '"/></g>' +
      '<g class="obj-point"><circle cx="344" cy="156" r="5.5" fill="' + INK + '"/></g>' +
      T(296, 206, 'Thẳng hàng', 'Collinear', { size: 22, weight: 800, fill: AMBER });
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  var figPoint = drawGeo({
    h: 165,
    points: [{ x: 200, y: 92, label: 'A', ly: 66 }]
  });
  var figSeg = drawGeo({
    h: 165,
    segments: [{ a: { x: 100, y: 92 }, b: { x: 300, y: 92 } }],
    points: [
      { x: 100, y: 92, label: 'D', ly: 68 },
      { x: 300, y: 92, label: 'E', ly: 68 }
    ]
  });
  var figLine = drawGeo({
    h: 165,
    lines: [{ a: { x: 115, y: 92 }, b: { x: 285, y: 92 }, color: GREEN }],
    points: [
      { x: 115, y: 92, label: 'H', ly: 68 },
      { x: 285, y: 92, label: 'K', ly: 68 }
    ]
  });
  var figCollinear = drawGeo({
    h: 165,
    lines: [{ a: { x: 88, y: 120 }, b: { x: 312, y: 56 }, color: AMBER }],
    points: [
      { x: 88, y: 120, label: 'A', ly: 100 },
      { x: 200, y: 88, label: 'B', ly: 68 },
      { x: 312, y: 56, label: 'C', ly: 42 }
    ]
  });

  var lesson = {
    id: 'm2-points-lines',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết điểm, đoạn thẳng, đường thẳng và ba điểm thẳng hàng.', 'Spot points, line segments, straight lines and collinear points.'),
    terms: [
      { vi: 'điểm', en: 'point' },
      { vi: 'đoạn thẳng', en: 'line segment' },
      { vi: 'đường thẳng', en: 'straight line' },
      { vi: 'ba điểm thẳng hàng', en: 'three collinear points' }
    ],
    videos: [
      {
        kind: 'search',
        lang: 'vi',
        source: 'YouTube',
        title: q('Điểm, đoạn thẳng, đường thẳng, ba điểm thẳng hàng lớp 2', 'Points, line segments and straight lines Grade 2'),
        url: searchUrl('Toán lớp 2 điểm đoạn thẳng đường thẳng ba điểm thẳng hàng')
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: q('Điểm, đoạn thẳng và đường thẳng cho trẻ (tiếng Anh)', 'Points, line segments and lines for kids'),
        url: searchUrl('points line segments and straight lines for kids')
      }
    ],
    steps: {
      hook: {
        scenario: q('Sân trường có ba hàng chậu hoa. Hàng nào xếp thẳng hàng?', 'The schoolyard has three rows of flower pots. Which row is in one line?'),
        figure: {
          svg: potsScene([{ x: 90, y: 112 }, { x: 200, y: 82 }, { x: 310, y: 122 }]),
          alt: q('Ba chậu hoa đang chuẩn bị xếp thẳng hàng trên sân trường.', 'Three flower pots in the schoolyard ready to line up.')
        },
        prompt: q('Chọn hàng có ba chậu hoa thẳng hàng.', 'Pick the row with three pots in one line.'),
        options: [
          {
            text: q('Hàng A', 'Row A'),
            svg: potsScene([{ x: 90, y: 120 }, { x: 200, y: 74 }, { x: 310, y: 120 }]),
            alt: q('Hàng A: chậu giữa nhô cao hẳn lên trên.', 'Row A: middle pot sits well above.')
          },
          {
            text: q('Hàng B', 'Row B'),
            svg: potsScene([{ x: 90, y: 132 }, { x: 200, y: 102 }, { x: 310, y: 72 }]),
            alt: q('Hàng B: ba chậu nằm xiên trên một đường thẳng.', 'Row B: three pots in one slanted line.')
          },
          {
            text: q('Hàng C', 'Row C'),
            svg: potsScene([{ x: 90, y: 82 }, { x: 200, y: 134 }, { x: 310, y: 82 }]),
            alt: q('Hàng C: chậu giữa tụt sâu xuống dưới.', 'Row C: middle pot sits well below.')
          }
        ],
        answer: 1,
        reveal: q('Đặt thước qua hai chậu ngoài: chậu giữa hàng B nằm đúng mép thước nên ba chậu thẳng hàng.', 'Place a ruler along the outer pots: row B touches the middle pot too, so they are in one line.')
      },

      explore: {
        intro: q('Con chọn ba điểm trên bảng rồi bấm Đặt thước để xem có thẳng hàng không.', 'Pick three points on the board, then tap Place ruler to check.'),
        widget: 'm2-points-lines/ruler',
        tasks: [
          {
            id: 'find-collinear',
            text: q('Chọn 3 điểm rồi bấm Đặt thước để tìm bộ thẳng hàng.', 'Pick 3 points and tap Place ruler to find a collinear set.'),
            auto: true
          },
          {
            id: 'find-not-collinear',
            text: q('Chọn 3 điểm khác rồi bấm Đặt thước để thấy bộ không thẳng hàng.', 'Pick 3 other points and tap Place ruler to see a non-collinear set.'),
            auto: true
          },
          {
            id: 'predict-slanted',
            text: q('Mở Đoán trước, đoán 3 điểm nằm xiên rồi bấm Đặt thước.', 'Open Predict, guess on 3 slanted points, then tap Place ruler.'),
            auto: true
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Điểm, đoạn thẳng và đường thẳng', 'Points, segments and lines'),
            items: [
              {
                text: q('Điểm là dấu chấm, đặt tên bằng chữ hoa.', 'A point is a dot named with a capital letter.'),
                svg: figPoint,
                alt: q('Một dấu chấm đen ghi chữ A ở phía trên.', 'A black dot labelled A above.')
              },
              {
                text: q('Đoạn thẳng nối hai điểm và dừng ở đó.', 'A segment joins two points and stops there.'),
                svg: figSeg,
                alt: q('Đoạn thẳng DE dừng lại ở đúng hai chấm D và E.', 'Line segment DE stopping at dots D and E.')
              },
              {
                text: q('Đường thẳng đi qua hai điểm, kéo dài mãi.', 'A straight line passes two points and goes on.'),
                svg: figLine,
                alt: q('Đường thẳng HK kéo dài vượt qua H và K tới sát hai mép khung.', 'Straight line HK extending past H and K to both frame edges.')
              }
            ]
          },
          {
            type: 'text',
            text: q('Đường cong thì uốn lượn. Đoạn thẳng và đường thẳng thì không.', 'A curved line bends. A segment and a straight line do not.')
          },
          {
            type: 'check',
            question: {
              id: 'w-seg',
              type: 'mcq',
              prompt: q('Hình nào vẽ đoạn thẳng RS?', 'Which picture shows line segment RS?'),
              options: [
                {
                  text: q('Hình 1', 'Picture 1'),
                  svg: drawGeo({
                    h: 170,
                    segments: [{ a: { x: 105, y: 96 }, b: { x: 295, y: 96 } }],
                    points: [
                      { x: 105, y: 96, label: 'R', ly: 72 },
                      { x: 295, y: 96, label: 'S', ly: 72 }
                    ]
                  }),
                  alt: q('Hình 1: nét thẳng nối R và S, dừng ở hai chấm.', 'Picture 1: straight stroke stopping at dots R and S.'),
                  correct: true,
                  feedback: q('Đúng rồi! Đoạn thẳng RS nối điểm R với điểm S và dừng ở đúng hai chấm đó.', 'Right! Segment RS joins R and S and stops at both dots.')
                },
                {
                  text: q('Hình 2', 'Picture 2'),
                  svg: drawGeo({
                    h: 170,
                    lines: [{ a: { x: 115, y: 96 }, b: { x: 285, y: 96 } }],
                    points: [
                      { x: 115, y: 96, label: 'R', ly: 72 },
                      { x: 285, y: 96, label: 'S', ly: 72 }
                    ]
                  }),
                  alt: q('Hình 2: nét thẳng đi qua R và S kéo dài sát hai mép khung.', 'Picture 2: straight stroke extending past R and S to frame edges.'),
                  feedback: q('Con nhìn hai đầu hình 2 xem nét vẽ có vượt qua R và S không nhé.', 'Look at both ends of picture 2 to see if the line passes R and S.')
                },
                {
                  text: q('Hình 3', 'Picture 3'),
                  svg: drawGeo({
                    h: 170,
                    curves: [{ a: { x: 105, y: 104 }, c: { x: 200, y: 42 }, b: { x: 295, y: 104 } }],
                    points: [
                      { x: 105, y: 104, label: 'R', ly: 138 },
                      { x: 295, y: 104, label: 'S', ly: 138 }
                    ]
                  }),
                  alt: q('Hình 3: đường cong uốn nối R và S.', 'Picture 3: curved stroke joining R and S.'),
                  feedback: q('Con nhìn nét nối hình 3 xem nó thẳng hay bị uốn cong nhé.', 'Look at the stroke in picture 3 to see if it bends.')
                }
              ],
              explain: q('Đoạn thẳng RS dừng ở đúng hai điểm R và S, không vượt quá và không cong.', 'Line segment RS stops at dots R and S, without going past or bending.')
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đường thẳng không dừng ở mép giấy đâu, nó kéo dài mãi hai phía, dù nằm ngang, xiên hay đứng.', 'A straight line does not stop at the page edge; it goes on forever, flat, slanted or upright.')
          },
          {
            type: 'check',
            question: {
              id: 'w-col',
              type: 'mcq',
              prompt: q('Ba điểm X, Y, Z trong mẫu nào thẳng hàng?', 'In which card are X, Y and Z in one line?'),
              options: [
                {
                  text: q('Mẫu 1', 'Card 1'),
                  svg: drawGeo({
                    h: 190,
                    points: [
                      { x: 185, y: 42, label: 'X', lx: 155, ly: 50 },
                      { x: 235, y: 96, label: 'Y', lx: 266, ly: 104 },
                      { x: 185, y: 152, label: 'Z', lx: 155, ly: 160 }
                    ]
                  }),
                  alt: q('Mẫu 1: ba điểm X, Y, Z với Y lệch sang phải.', 'Card 1: X, Y, Z with Y shifted right.'),
                  feedback: q('Con ngắm từ X xuống Z ở mẫu 1 xem Y có nằm thẳng hàng không nhé.', 'Sight from X down to Z in card 1 to see if Y lines up.')
                },
                {
                  text: q('Mẫu 2', 'Card 2'),
                  svg: drawGeo({
                    h: 190,
                    points: [
                      { x: 205, y: 42, label: 'X', lx: 236, ly: 50 },
                      { x: 205, y: 96, label: 'Y', lx: 236, ly: 104 },
                      { x: 155, y: 152, label: 'Z', lx: 126, ly: 160 }
                    ]
                  }),
                  alt: q('Mẫu 2: ba điểm X, Y, Z với Z lệch sang trái.', 'Card 2: X, Y, Z with Z shifted left.'),
                  feedback: q('Con nhìn từ X qua Y ở mẫu 2 xem Z có bị lệch sang trái không nhé.', 'Look down from X through Y in card 2 to see if Z shifts left.')
                },
                {
                  text: q('Mẫu 3', 'Card 3'),
                  svg: drawGeo({
                    h: 190,
                    points: [
                      { x: 200, y: 42, label: 'X', lx: 232, ly: 50 },
                      { x: 200, y: 96, label: 'Y', lx: 232, ly: 104 },
                      { x: 200, y: 152, label: 'Z', lx: 232, ly: 160 }
                    ]
                  }),
                  alt: q('Mẫu 3: ba điểm X, Y, Z xếp thẳng đứng trên một đường thẳng.', 'Card 3: X, Y, Z standing vertically in one straight line.'),
                  correct: true,
                  feedback: q('Chính xác! Cả ba điểm X, Y, Z ở mẫu 3 cùng nằm trên một đường thẳng đứng.', 'Spot on! Points X, Y and Z in card 3 all lie on one upright line.')
                }
              ],
              explain: q('Ba điểm X, Y, Z ở mẫu 3 cùng nằm trên một đường thẳng đứng nên thẳng hàng.', 'Points X, Y and Z in card 3 lie on one upright straight line.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summaryFigure(),
          alt: q('Bốn ô tóm tắt: điểm, đoạn thẳng, đường thẳng và ba điểm thẳng hàng.', 'Four summary boxes: point, segment, straight line and collinear points.')
        },
        keyPoints: [
          {
            text: q('Điểm là chấm, tên chữ hoa.', 'A point is a named dot.'),
            svg: figPoint,
            alt: q('Điểm A là một dấu chấm ghi chữ hoa.', 'Point A shown as a labelled dot.')
          },
          {
            text: q('Đoạn thẳng dừng ở hai điểm.', 'A segment stops at two points.'),
            svg: figSeg,
            alt: q('Đoạn thẳng DE dừng ở hai chấm D và E.', 'Line segment DE stopping at dots D and E.')
          },
          {
            text: q('Đường thẳng kéo dài mãi.', 'A straight line goes on forever.'),
            svg: figLine,
            alt: q('Đường thẳng HK kéo dài vượt qua H và K.', 'Straight line HK extending past H and K.')
          },
          {
            text: q('Ba điểm cùng đường: thẳng hàng.', 'Three points on one line: collinear.'),
            svg: figCollinear,
            alt: q('Ba điểm A, B, C cùng nằm trên một đường thẳng.', 'Three points A, B, C on one straight line.')
          }
        ],
        links: [
          {
            lesson: 'm1-shapes',
            note: q('Các cạnh của hình tam giác, hình vuông, hình chữ nhật đều là đoạn thẳng.', 'The sides of triangles, squares and rectangles are all line segments.')
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p1',
            kind: 'connect',
            type: 'mcq',
            prompt: q('Hình nào vẽ đường thẳng UV?', 'Which picture shows straight line UV?'),
            options: [
              {
                text: q('Hình A', 'Picture A'),
                svg: drawGeo({
                  h: 175,
                  segments: [{ a: { x: 110, y: 124 }, b: { x: 290, y: 64 } }],
                  points: [
                    { x: 110, y: 124, label: 'U', lx: 92, ly: 108 },
                    { x: 290, y: 64, label: 'V', lx: 306, ly: 52 }
                  ]
                }),
                alt: q('Hình A: nét thẳng dừng ở hai chấm U và V.', 'Picture A: straight stroke stopping at dots U and V.'),
                feedback: q('Con nhìn hai đầu hình A xem nét vẽ đã dừng lại ở U và V chưa nhé.', 'Look at both ends of picture A to see if it stops at U and V.')
              },
              {
                text: q('Hình B', 'Picture B'),
                svg: drawGeo({
                  h: 175,
                  lines: [{ a: { x: 110, y: 124 }, b: { x: 290, y: 64 } }],
                  points: [
                    { x: 110, y: 124, label: 'U', lx: 102, ly: 104 },
                    { x: 290, y: 64, label: 'V', lx: 282, ly: 48 }
                  ]
                }),
                alt: q('Hình B: nét thẳng đi qua U và V, kéo dài tới sát hai mép khung.', 'Picture B: straight stroke passing U and V to both frame edges.'),
                correct: true,
                feedback: q('Đúng rồi! Đường thẳng UV đi qua U, V và còn kéo dài mãi về cả hai phía.', 'Right! Straight line UV passes through U and V and goes on both ways.')
              },
              {
                text: q('Hình C', 'Picture C'),
                svg: drawGeo({
                  h: 175,
                  curves: [{ a: { x: 60, y: 132 }, c: { x: 200, y: 36 }, b: { x: 340, y: 112 } }],
                  points: [
                    { x: 116, y: 100.5, label: 'U', lx: 100, ly: 86 },
                    { x: 284, y: 88.5, label: 'V', lx: 298, ly: 74 }
                  ]
                }),
                alt: q('Hình C: đường cong đi qua U và V.', 'Picture C: curved stroke passing through U and V.'),
                feedback: q('Con nhìn hình C xem nét vẽ có bị uốn cong không nhé.', 'Look at picture C to see if the stroke bends.')
              }
            ],
            explain: q('Đường thẳng không dừng ở hai chấm mà kéo dài mãi về hai phía, nên chọn hình B.', 'A straight line extends endlessly past both dots, so picture B is right.')
          },
          {
            id: 'p2',
            kind: 'compute',
            type: 'mcq',
            prompt: q('Hình nào có ba điểm O, T, Q không thẳng hàng?', 'Which picture has O, T and Q not in one line?'),
            options: [
              {
                text: q('Hình A', 'Picture A'),
                svg: drawGeo({
                  h: 175,
                  points: [
                    { x: 80, y: 96, label: 'O', ly: 72 },
                    { x: 200, y: 96, label: 'T', ly: 72 },
                    { x: 320, y: 96, label: 'Q', ly: 72 }
                  ]
                }),
                alt: q('Hình A: ba điểm O, T, Q nằm ngang trên một hàng.', 'Picture A: O, T, Q level in one horizontal line.'),
                feedback: q('Con ngắm ngang từ O sang Q ở hình A xem T có nằm đúng hàng không nhé.', 'Look straight across from O to Q in picture A to check T.')
              },
              {
                text: q('Hình B', 'Picture B'),
                svg: drawGeo({
                  h: 175,
                  points: [
                    { x: 80, y: 56, label: 'O', lx: 80, ly: 42 },
                    { x: 200, y: 96, label: 'T', lx: 200, ly: 76 },
                    { x: 320, y: 136, label: 'Q', lx: 320, ly: 116 }
                  ]
                }),
                alt: q('Hình B: ba điểm O, T, Q nằm xiên đều trên một đường.', 'Picture B: O, T, Q evenly slanted on one line.'),
                feedback: q('Con thử ngắm dọc theo hướng xiên O, T, Q ở hình B xem có thẳng không nhé.', 'Sight along the slant from O through T to Q in picture B.')
              },
              {
                text: q('Hình C', 'Picture C'),
                svg: drawGeo({
                  h: 175,
                  points: [
                    { x: 80, y: 66, label: 'O', ly: 48 },
                    { x: 200, y: 118, label: 'T', ly: 150 },
                    { x: 320, y: 66, label: 'Q', ly: 48 }
                  ]
                }),
                alt: q('Hình C: điểm T tụt hẳn xuống dưới đường nối O và Q.', 'Picture C: point T drops well below O and Q.'),
                correct: true,
                feedback: q('Đúng rồi! Ở hình C, điểm T lệch hẳn xuống dưới nên O, T, Q không thẳng hàng.', 'Right! In picture C, point T drops well below, so they are not in one line.')
              }
            ],
            explain: q('Ở hình C, điểm T nằm thấp hơn hẳn đường nối O và Q nên ba điểm không thẳng hàng.', 'In picture C, point T sits well below line OQ, so the three points are not in one line.')
          },
          {
            id: 'p3',
            kind: 'find-error',
            type: 'mcq',
            prompt: q('Minh nói đoạn FG khác đoạn GF. Đúng ra thế nào?', 'Minh says segment FG is not the same as GF. What is really true?'),
            figure: {
              svg: drawGeo({
                h: 165,
                segments: [{ a: { x: 96, y: 96 }, b: { x: 304, y: 96 } }],
                points: [
                  { x: 96, y: 96, label: 'F', ly: 72 },
                  { x: 304, y: 96, label: 'G', ly: 72 }
                ]
              }),
              alt: q('Một đoạn thẳng nối hai điểm F và G.', 'One line segment joining points F and G.')
            },
            options: [
              {
                text: q('Chúng là cùng một đoạn', 'They are the same segment'),
                svg: drawGeo({
                  h: 145,
                  segments: [{ a: { x: 96, y: 80 }, b: { x: 304, y: 80 }, color: BLUE }],
                  points: [
                    { x: 96, y: 80, label: 'F', ly: 58 },
                    { x: 304, y: 80, label: 'G', ly: 58 }
                  ]
                }),
                alt: q('Một đoạn thẳng duy nhất nối F và G.', 'One single segment joining F and G.'),
                correct: true,
                feedback: q('Đúng rồi! Đọc từ F sang G hay từ G sang F đều chỉ cùng một đoạn thẳng.', 'Right! Reading from F to G or G to F names the very same segment.')
              },
              {
                text: q('Chỉ đọc theo một chiều', 'Only read in one way'),
                svg: drawGeo({
                  h: 145,
                  segments: [{ a: { x: 96, y: 80 }, b: { x: 304, y: 80 }, color: SLATE }],
                  extra: '<path d="M165,108 L235,108 M225,100 L237,108 L225,116" fill="none" stroke="' + SLATE + '" stroke-width="3" stroke-linecap="round"/>',
                  points: [
                    { x: 96, y: 80, label: 'F', ly: 58 },
                    { x: 304, y: 80, label: 'G', ly: 58 }
                  ]
                }),
                alt: q('Đoạn thẳng FG với mũi tên một chiều.', 'Segment FG with a one-way arrow.'),
                feedback: q('Đọc từ G sang F thì đoạn trên hình có đổi đi không con?', 'If you read from G to F, does the segment in the picture change?')
              },
              {
                text: q('Phải kéo dài hai đầu', 'Both ends must keep going'),
                svg: drawGeo({
                  h: 145,
                  lines: [{ a: { x: 110, y: 80 }, b: { x: 290, y: 80 }, color: SLATE }],
                  points: [
                    { x: 110, y: 80, label: 'F', ly: 58 },
                    { x: 290, y: 80, label: 'G', ly: 58 }
                  ]
                }),
                alt: q('Đường thẳng kéo dài qua hai đầu F và G.', 'Line extending past both F and G.'),
                feedback: q('Kéo dài mãi hai đầu thì còn là đoạn thẳng nữa không con?', 'If both ends keep going, is it still a segment?')
              }
            ],
            explain: q('Chỉ có một đoạn thẳng nối hai điểm F và G, nên gọi FG hay GF đều là một.', 'Only one segment joins F and G, so FG and GF are the same segment.')
          },
          {
            id: 'p4',
            kind: 'what-if',
            type: 'mcq',
            prompt: q('K, L, N đang thẳng hàng. Nếu dời L lên cao thì thế nào?', 'Points K, L and N are in one line. What if L moves higher?'),
            figure: {
              svg: drawGeo({
                h: 175,
                extra: '<line x1="200" y1="104" x2="200" y2="52" stroke="' + SLATE + '" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M192,62 L200,50 L208,62" fill="none" stroke="' + SLATE + '" stroke-width="2.5" stroke-linecap="round"/>',
                points: [
                  { x: 84, y: 114, label: 'K', ly: 144 },
                  { x: 200, y: 114, label: 'L', ly: 144 },
                  { x: 316, y: 114, label: 'N', ly: 144 }
                ]
              }),
              alt: q('Ba điểm K, L, N thẳng hàng với mũi tên nét đứt chỉ lên trên ở điểm L.', 'Collinear points K, L, N with a dashed upward arrow above L.')
            },
            options: [
              {
                text: q('Vẫn thẳng hàng như cũ', 'Still in one straight line'),
                svg: drawGeo({
                  h: 145,
                  lines: [{ a: { x: 84, y: 84 }, b: { x: 316, y: 84 }, color: BLUE }],
                  points: [
                    { x: 84, y: 84, label: 'K', ly: 62 },
                    { x: 200, y: 84, label: 'L', ly: 62 },
                    { x: 316, y: 84, label: 'N', ly: 62 }
                  ]
                }),
                alt: q('Ba điểm K, L, N nằm ngang trên một đường.', 'K, L, N still on one straight line.'),
                feedback: q('Con thử đặt thước qua K và N: điểm L lên cao có còn chạm thước không nhé.', 'Picture a ruler across K and N: would a higher L still touch it?')
              },
              {
                text: q('Không còn thẳng hàng nữa', 'No longer in one line'),
                svg: drawGeo({
                  h: 145,
                  points: [
                    { x: 84, y: 94, label: 'K', ly: 122 },
                    { x: 200, y: 56, label: 'L', lx: 224, ly: 62 },
                    { x: 316, y: 94, label: 'N', ly: 122 }
                  ]
                }),
                alt: q('Điểm L lên cao, lệch hẳn khỏi hàng K và N.', 'Point L sits high, off the line of K and N.'),
                correct: true,
                feedback: q('Đúng rồi! Khi L nhấc lên cao, L rời khỏi đường thẳng KN nên ba điểm không còn thẳng hàng.', 'Right! Moving L up takes it off line KN, so they are no longer in one line.')
              },
              {
                text: q('Thành một đoạn thẳng mới', 'Makes one new line segment'),
                svg: drawGeo({
                  h: 145,
                  segments: [{ a: { x: 84, y: 84 }, b: { x: 316, y: 84 }, color: BLUE }],
                  points: [
                    { x: 84, y: 84, label: 'K', ly: 62 },
                    { x: 316, y: 84, label: 'N', ly: 62 }
                  ]
                }),
                alt: q('Một đoạn thẳng nối K và N.', 'One line segment joining K and N.'),
                feedback: q('Vẫn còn đủ ba điểm K, L, N, con xem cả ba có cùng trên một đường không nhé.', 'All three points K, L and N are still there; check if they share one line.')
              }
            ],
            explain: q('Điểm L dời lên trên thì không còn nằm trên đường thẳng đi qua K và N nữa.', 'When L moves up, it leaves the line through K and N, so they are not collinear.')
          }
        ]
      },

      apply: {
        intro: q('Điểm và đường có ở quanh con. Mình cùng tìm nhé.', 'Points and lines are all around you. Let us look.'),
        questions: [
          {
            id: 'a1',
            kind: 'real-world',
            type: 'mcq',
            prompt: q('Hai cây trên dây căng. Trồng cây thứ ba ở đâu cho thẳng hàng?', 'Two trees stand on a tight string. Where should the third tree go to be in line?'),
            figure: {
              svg: stringTreeScene(null),
              alt: q('Hai cây đã trồng dọc sợi dây căng thẳng giữa hai cọc.', 'Two trees planted along a tight string between two stakes.')
            },
            options: [
              {
                text: q('Lệch lên trên sợi dây', 'Off above the tight string'),
                svg: stringTreeScene({ x: 200, y: 66 }),
                alt: q('Cây thứ ba trồng lệch hẳn lên trên sợi dây.', 'Third tree planted well above the string.'),
                feedback: q('Con nhìn gốc cây giữa xem có chạm sợi dây căng thẳng không nhé.', 'Check if the middle tree base touches the tight string.')
              },
              {
                text: q('Lệch xuống dưới sợi dây', 'Off below the tight string'),
                svg: stringTreeScene({ x: 200, y: 158 }),
                alt: q('Cây thứ ba trồng lệch hẳn xuống dưới sợi dây.', 'Third tree planted well below the string.'),
                feedback: q('Con đặt ngón tay dọc sợi dây. Ngón tay có chạm gốc cây này không?', 'Run a finger along the string. Does it touch the foot of this tree?')
              },
              {
                text: q('Nằm đúng trên sợi dây', 'Right on the tight string'),
                svg: stringTreeScene({ x: 200, y: 112 }),
                alt: q('Cây thứ ba trồng ngay trên sợi dây cùng hai cây kia.', 'Third tree planted right on the string with the other two.'),
                correct: true,
                feedback: q('Đúng rồi! Trồng đúng trên sợi dây căng thẳng thì cả ba cây thẳng hàng.', 'Right! Planting right on the tight string keeps all three trees in one line.')
              }
            ],
            explain: q('Dây căng thì thẳng. Ba gốc cây cùng nằm trên dây nên thẳng hàng.', 'A tight string is straight. All three trees stand on it, so they are in line.')
          },
          {
            id: 'a2', kind: 'real-world', type: 'mcq',
            prompt: q('Cạnh bàn chạy từ góc này tới góc kia, giống hình nào?', 'The edge of a desk runs from one corner to the other. What is it like?'),
            figure: { svg: deskScene(), alt: q('Bàn học có mũi tên hai đầu chỉ cạnh trước của mặt bàn, từ góc trái tới góc phải.', 'A desk with a two-headed arrow along the front edge of the top, corner to corner.') },
            options: [
              { text: q('Đoạn thẳng', 'Line segment'), svg: drawGeo({ h: 150, segments: [{ a: { x: 90, y: 84 }, b: { x: 310, y: 84 } }], points: [{ x: 90, y: 84, label: 'P', ly: 60 }, { x: 310, y: 84, label: 'Q', ly: 60 }] }), alt: q('Nét thẳng dừng ở hai điểm P và Q.', 'A straight stroke that stops at P and Q.'), correct: true, feedback: q('Đúng rồi. Cạnh bàn thẳng và dừng ở hai góc.', 'Right. The edge is straight and stops at both corners.') },
              { text: q('Đường thẳng', 'Straight line'), svg: drawGeo({ h: 150, lines: [{ a: { x: 90, y: 84 }, b: { x: 310, y: 84 } }], points: [{ x: 90, y: 84, label: 'P', ly: 60 }, { x: 310, y: 84, label: 'Q', ly: 60 }] }), alt: q('Nét thẳng đi qua P, Q tới sát hai mép khung.', 'A straight stroke through P and Q to both edges of the frame.'), feedback: q('Con nhìn hai góc bàn. Cạnh bàn có chạy tiếp ra ngoài không?', 'Look at the two corners. Does the edge keep going past them?') },
              { text: q('Đường cong', 'Curved line'), svg: drawGeo({ h: 150, curves: [{ a: { x: 90, y: 100 }, c: { x: 200, y: 20 }, b: { x: 310, y: 100 } }], points: [{ x: 90, y: 100, label: 'P', ly: 78 }, { x: 310, y: 100, label: 'Q', ly: 78 }] }), alt: q('Nét cong nối P và Q.', 'A curved stroke joining P and Q.'), feedback: q('Con vuốt tay dọc cạnh bàn xem nó thẳng hay uốn nhé.', 'Run your hand along a desk edge. Is it straight or bent?') }
            ],
            explain: q('Cạnh bàn dừng ở hai góc, như đoạn thẳng dừng ở hai điểm.', 'The edge stops at two corners, just as a segment stops at two points.')
          }
        ],
        mission: q('Con xếp ba chiếc cốc trên bàn rồi đặt thước thẳng kiểm tra xem chúng có thẳng hàng không.', 'Line up three cups on a table and place a ruler against them to check if they are in one line.')
      },

      review: {
        cards: [
          {
            id: 'r-point',
            front: q('Điểm được vẽ và đặt tên thế nào?', 'How is a point drawn and named?'),
            back: q('Là một dấu chấm, đặt tên bằng chữ in hoa như A, B.', 'A dot named with a capital letter such as A or B.')
          },
          {
            id: 'r-seg-line',
            front: q('Đoạn thẳng khác đường thẳng ở đâu?', 'How is a segment different from a line?'),
            back: q('Đoạn thẳng dừng ở hai điểm; đường thẳng kéo dài mãi hai phía.', 'A segment stops at two points; a line goes on both ways.')
          },
          {
            id: 'r-ab-ba',
            front: q('Đoạn thẳng AB và BA có giống nhau không?', 'Are segment AB and segment BA the same?'),
            back: q('Có, đều chỉ cùng một đoạn thẳng nối A và B.', 'Yes, both name the same segment between A and B.')
          },
          {
            id: 'r-col',
            front: q('Làm sao nhận ra ba điểm thẳng hàng?', 'How can you tell three points are collinear?'),
            back: q('Cả ba điểm cùng chạm một đường thẳng, dù ngang, xiên hay đứng.', 'All three touch one straight line, flat, slanted or upright.')
          },
          {
            id: 'r-ruler',
            front: q('Dùng thước thẳng kiểm tra thẳng hàng ra sao?', 'How do you check collinearity with a ruler?'),
            back: q('Đặt mép thước qua hai điểm, xem điểm thứ ba có chạm thước không.', 'Place the ruler on two points and see if the third touches its edge.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

/* Phòng thử · Toán 7 · m7-cube-scale · bài m7-prisms · kỹ năng box-cube (Lô VD-12).
 * Scaling a cube by factor k: surface area scales by k * k, volume scales by k * k * k (independent of initial edge a).
 * Simulated data ("số giả sử"):
 *   a in [2, 5] cm, k in [1, 2, 3] -> 6 combos:
 *     (2, 1): edge  2 cm, S =    24 cm², V =     8 cm³ (×1, ×1)
 *     (2, 2): edge  4 cm, S =    96 cm², V =    64 cm³ (×4, ×8)
 *     (2, 3): edge  6 cm, S =   216 cm², V =   216 cm³ (×9, ×27) — UNIT TRAP: 216 cm² vs 216 cm³ are different quantities
 *     (5, 1): edge  5 cm, S =   150 cm², V =   125 cm³ (×1, ×1)
 *     (5, 2): edge 10 cm, S =   600 cm², V = 1 000 cm³ (×4, ×8)
 *     (5, 3): edge 15 cm, S = 1 350 cm², V = 3 375 cm³ (×9, ×27)
 * SVG: shared unit cell size (20 px) across original cube (1 cell), 1 face (k x k countable cells), and k layers of k x k countable cells (= k*k*k total). font-size >= 22.
 * Hints never write out the calculation to the answer (luật 19). No parentheses on options (luật 18).
 * Question ids xp-cs-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/m7-prisms/lesson.js và lessons/m7-powers/lesson.js dòng 609), SGK Toán 7 Kết nối tri thức tập 2 (Bài 36: Hình hộp chữ nhật và hình lập phương — chưa đối chiếu số trang cụ thể), Khan Academy (bài "Scale factors and volume" / quy luật bình phương – lập phương, đọc đối chiếu ngày 19/12/2026, chỉ lấy ý); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', BLUE_FILL = '#bae6fd', ORANGE = '#c2410c', ORANGE_FILL = '#fed7aa', GREEN = '#15803d', RED = '#b91c1c';

  var CELL = 20;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function drawGrid(x0, y0, k, fill, stroke, attrPrefix, layerIdx) {
    var s = '';
    var idx = 0;
    for (var r = 0; r < k; r++) {
      for (var c = 0; c < k; c++) {
        idx++;
        var x = x0 + c * CELL;
        var y = y0 + r * CELL;
        var extra = layerIdx
          ? 'data-vol-cell="' + ((layerIdx - 1) * k * k + idx) + '" data-layer="' + layerIdx + '"'
          : 'data-face-cell="' + idx + '"';
        s += '<rect ' + extra + ' x="' + x + '" y="' + y + '" width="' + CELL + '" height="' + CELL + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>';
      }
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="416" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Phóng to cạnh hình lập phương', 'Scaling a cube’s edges', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left: original small cube (edge a)
    s += '<rect x="14" y="64" width="166" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(97, 88, 'Hộp gốc: a', 'Base: a', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    s += '<rect x="75" y="156" width="44" height="44" rx="4" fill="' + BLUE_FILL + '" stroke="' + BLUE + '" stroke-width="2.5"/>';

    // Right: scaled cube outline (edge k * a, unknown area/volume)
    s += '<rect x="188" y="64" width="198" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(287, 88, 'Hộp mới: k · a', 'New: k · a', { size: 22, weight: 700, fill: ORANGE, anchor: 'middle' });
    s += '<rect x="243" y="138" width="88" height="88" rx="6" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<text x="287" y="190" text-anchor="middle" font-size="24" font-weight="800" fill="' + ORANGE + '">?</text>';

    // Bottom claim box (no answer revealed)
    s += '<rect x="14" y="254" width="372" height="148" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 286, 'Lan: Cạnh gấp đôi thì giấy bọc', 'Lan: Double edge means double', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 342, 'và cát đổ đầy đều gấp đôi?', 'paper and double sand?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 416, s);
  }

  function drawModel(a, k) {
    var edge = a * k;
    var area = 6 * edge * edge;
    var vol = edge * edge * edge;
    var areaRatio = k * k;
    var volRatio = k * k * k;

    var s = '<rect width="400" height="504" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'a = ' + a + ' cm · k = ' + k + ' → cạnh ' + edge + ' cm',
      'a = ' + a + ' cm · k = ' + k + ' → edge ' + edge + ' cm',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Top-left: original cube = 1 unit cell
    s += '<rect x="14" y="64" width="166" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(97, 88, 'Hộp gốc: 1 ô', 'Original: 1 cube', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    s += '<rect data-orig-cell="1" x="87" y="142" width="' + CELL + '" height="' + CELL + '" fill="' + BLUE_FILL + '" stroke="' + BLUE + '" stroke-width="2"/>';

    // Top-right: 1 face = k x k countable cells
    s += '<rect x="188" y="64" width="198" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(287, 88, '1 mặt: ' + areaRatio + ' ô', '1 face: ' + areaRatio + (areaRatio === 1 ? ' square' : ' squares'), { size: 22, weight: 700, fill: ORANGE, anchor: 'middle' });
    var faceSide = k * CELL;
    var faceX = Math.round(287 - faceSide / 2);
    var faceY = Math.round(152 - faceSide / 2);
    s += drawGrid(faceX, faceY, k, ORANGE_FILL, ORANGE, 'face', 0);

    // Middle: k layers side-by-side, each k x k cells -> total k^3 countable cells
    s += '<rect x="14" y="202" width="372" height="144" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 226, 'Cả hộp: ' + k + ' lớp = ' + volRatio + ' ô',
      'Whole box: ' + k + (k === 1 ? ' layer = ' : ' layers = ') + volRatio + (volRatio === 1 ? ' cube' : ' cubes'),
      { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });

    var gap = 28;
    var totalW = k * faceSide + (k - 1) * gap;
    var startX = Math.round(200 - totalW / 2);
    var layerY = Math.round(296 - faceSide / 2);
    for (var l = 1; l <= k; l++) {
      var lx = startX + (l - 1) * (faceSide + gap);
      s += drawGrid(lx, layerY, k, BLUE_FILL, BLUE, 'vol', l);
    }

    // Bottom readout card
    s += '<rect x="14" y="356" width="372" height="136" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 382, 'Diện tích: ' + fmtNum(area) + ' cm² (gấp ' + areaRatio + ')',
      'Area: ' + fmtNum(area) + ' cm² (' + areaRatio + '×)',
      { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(200, 438, 'Thể tích: ' + fmtNum(vol) + ' cm³ (gấp ' + volRatio + ')',
      'Volume: ' + fmtNum(vol) + ' cm³ (' + volRatio + '×)',
      { size: 22, weight: 800, fill: (a === 2 && k === 3 ? RED : GREEN), anchor: 'middle' });

    return svg(400, 504, s);
  }

  KL.labs.define({
    id: 'm7-cube-scale',
    lesson: 'm7-prisms',
    skill: 'box-cube',
    minutes: [1, 3, 2],
    use: B('Phóng to mọi cạnh hình lập phương gấp k lần để đếm số ô trên một mặt (k · k) và số ô khối trong cả hộp (k · k · k), thấy diện tích và thể tích lớn lên khác nhau và không phụ thuộc cạnh ban đầu.',
      'Scale all edges of a cube by factor k to count face squares (k · k) and volume blocks (k · k · k), seeing that area and volume grow differently regardless of starting edge a.'),
    hero: {
      tag: B('Phóng to hình lập phương', 'Scaling a cube'),
      question: B('Hộp lập phương có cạnh gấp đôi thì cần gấp đôi giấy bọc và chứa gấp đôi cát?',
        'If a cube’s edge doubles, does it need double the wrapping paper and hold double the sand?'),
      lead: B('Chọn cạnh ban đầu a và hệ số phóng to cạnh k (số giả sử) rồi đếm ô trên một mặt và trên k lớp của cả hộp.',
        'Pick the starting edge a and scale factor k (simulated), then count the squares on one face and across all k layers.')
    },
    base: {
      text: B('Một hộp lập phương có cạnh a cm (số giả sử). Lan làm một hộp mới có cạnh gấp k lần. Lan nói: "Cạnh gấp đôi thì giấy bọc kín 6 mặt và cát đổ đầy hộp đều gấp đôi."',
        'A cube box has edge a cm (simulated). Lan builds a new cube whose edge is k times as long. Lan says: "Doubling the edge doubles both the wrapping paper for all 6 faces and the sand inside."'),
      draw: drawBase,
      alt: B('Hộp lập phương ban đầu cạnh a và hộp mới cạnh k · a nét đứt có dấu hỏi, kèm lời nhận xét của Lan.',
        'Original cube of edge a next to a dashed scaled cube of edge k · a with a question mark and Lan’s claim.')
    },
    predict: {
      question: B('Khi cạnh hình lập phương gấp đôi, lượng cát đổ đầy hộp gấp mấy lần?',
        'When a cube’s edge doubles, how many times as much sand fills the box?'),
      options: [
        B('Gấp 8 lần', '8 times as much'),
        B('Gấp 2 lần', '2 times as much'),
        B('Gấp 4 lần', '4 times as much')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn cạnh ban đầu a và hệ số phóng to k', 'Choose starting edge a and scale factor k'),
      keep: B('Giữ nguyên dạng hình lập phương (cả ba chiều dài, rộng, cao đều cùng gấp k lần) và bỏ qua bề dày giấy, nắp gấp (số giả sử).',
        'Keep the box a cube (all three dimensions scaled by the same k) and ignore paper thickness or flaps (simulated).'),
      controls: [
        {
          id: 'a', kind: 'choice',
          label: B('Cạnh hộp ban đầu (a)', 'Starting edge (a)'),
          values: [2, 5], start: 2,
          text: function (val) { return B(val + ' cm', val + ' cm'); },
          spec: {
            change: B('độ dài cạnh của hộp lập phương ban đầu', 'edge length of the original cube'),
            unit: B('cm', 'cm'),
            range: B('2 cm hoặc 5 cm', '2 cm or 5 cm'),
            keep: B('hệ số phóng to k và dạng hình lập phương', 'scale factor k and cube shape'),
            rule: B('đổi cạnh ban đầu làm đổi giá trị diện tích và thể tích nhưng không làm đổi tỉ số phóng to k · k và k · k · k',
              'changing the starting edge changes area and volume values but leaves the ratios k · k and k · k · k unchanged')
          }
        },
        {
          id: 'k', kind: 'choice',
          label: B('Cạnh gấp mấy lần (k)', 'Edge scale factor (k)'),
          values: [1, 2, 3], start: 2,
          text: function (val) { return B('Gấp ' + val + ' lần', val + ' times'); },
          spec: {
            change: B('hệ số phóng to đồng thời mọi cạnh của hình lập phương', 'scale factor applied to every edge of the cube'),
            unit: B('lần', 'times'),
            range: B('gấp 1, 2 hoặc 3 lần', '1, 2, or 3 times'),
            keep: B('cạnh hộp ban đầu a và điều kiện mọi cạnh cùng gấp k lần', 'starting edge a and scaling all edges equally by k'),
            rule: B('khi mọi cạnh cùng gấp k lần thì diện tích 6 mặt gấp k · k lần và thể tích gấp k · k · k lần so với hộp ban đầu',
              'when every edge scales by k, surface area scales by k · k and volume scales by k · k · k compared to the original cube')
          }
        }
      ],
      draw: function (v) { return drawModel(v.a, v.k); },
      alt: function (v) {
        var edge = v.a * v.k;
        var area = 6 * edge * edge;
        var vol = edge * edge * edge;
        return B('Hộp lập phương cạnh gốc ' + v.a + ' cm gấp ' + v.k + ' lần thành ' + edge + ' cm: một mặt gồm ' + (v.k * v.k) + ' ô, cả hộp gồm ' + v.k + ' lớp tổng ' + (v.k * v.k * v.k) + ' ô; diện tích ' + fmtNum(area) + ' cm², thể tích ' + fmtNum(vol) + ' cm³.',
          'Cube scaled from ' + v.a + ' cm by ' + v.k + ' to ' + edge + ' cm: one face has ' + (v.k * v.k) + ' squares, ' + v.k + ' layers have ' + (v.k * v.k * v.k) + ' blocks; area ' + fmtNum(area) + ' cm², volume ' + fmtNum(vol) + ' cm³.');
      },
      readout: function (v) {
        var a = v.a, k = v.k;
        var edge = a * k;
        var area = 6 * edge * edge;
        var vol = edge * edge * edge;
        var aRatio = k * k;
        var vRatio = k * k * k;

        var line1 = B('Cạnh ban đầu a = ' + a + ' cm, gấp k = ' + k + ' lần → cạnh mới ' + edge + ' cm (số giả sử): diện tích 6 mặt ' + fmtNum(area) + ' cm² (gấp ' + aRatio + ' lần hộp cạnh ' + a + ' cm), thể tích ' + fmtNum(vol) + ' cm³ (gấp ' + vRatio + ' lần hộp cạnh ' + a + ' cm).',
          'Starting edge a = ' + a + ' cm, k = ' + k + ' → new edge ' + edge + ' cm (simulated): surface area ' + fmtNum(area) + ' cm² (' + aRatio + '× the ' + a + ' cm cube), volume ' + fmtNum(vol) + ' cm³ (' + vRatio + '× the ' + a + ' cm cube).');

        var line2;
        if (a === 2 && k === 1) {
          line2 = B('Với k = 1, hộp giữ nguyên kích thước 2 cm: 1 mặt gồm 1 ô và cả hộp gồm 1 lớp (1 ô), diện tích và thể tích đều gấp 1 lần.',
            'At k = 1, the 2 cm cube stays unchanged: 1 square per face and 1 layer (1 block), both ratios equal 1.');
        } else if (a === 2 && k === 2) {
          line2 = B('Cạnh gấp đôi thành 4 cm: mỗi mặt xếp được 2 · 2 = 4 ô nên giấy bọc gấp 4 lần, còn cả hộp có 2 lớp × 4 ô = 8 ô nên lượng cát gấp 8 lần.',
            'Doubling the edge to 4 cm gives 2 × 2 = 4 squares per face (4× area) and 2 layers × 4 = 8 blocks (8× volume).');
        } else if (a === 2 && k === 3) {
          line2 = B('Ca bẫy đơn vị: 216 cm² và 216 cm³ cùng có con số 216 nhưng là hai đại lượng khác nhau (diện tích và thể tích). Không thể nói diện tích bằng thể tích và không so sánh được cm² với cm³.',
            'Unit trap: 216 cm² and 216 cm³ share the number 216 but are different quantities (area and volume). You cannot say area equals volume or compare cm² with cm³.');
        } else if (a === 5 && k === 1) {
          line2 = B('Với a = 5 cm và k = 1, hộp giữ nguyên cạnh 5 cm: tỉ số diện tích (gấp 1) và thể tích (gấp 1) giống hệt khi a = 2 cm.',
            'At a = 5 cm and k = 1, the 5 cm cube stays unchanged: area ratio (1×) and volume ratio (1×) match a = 2 cm.');
        } else if (a === 5 && k === 2) {
          line2 = B('Dù cạnh ban đầu đổi sang a = 5 cm, tỉ số vẫn giống hệt a = 2 cm: cạnh gấp 2 thì diện tích gấp 2 · 2 = 4 lần (150 → 600 cm²) và thể tích gấp 2 · 2 · 2 = 8 lần (125 → 1 000 cm³).',
            'Even with a = 5 cm, the ratios match a = 2 cm: doubling the edge scales area by 2 × 2 = 4 (150 → 600 cm²) and volume by 2 × 2 × 2 = 8 (125 → 1 000 cm³).');
        } else {
          line2 = B('Dù cạnh ban đầu là a = 5 cm, tỉ số vẫn không đổi so với a = 2 cm: cạnh gấp 3 thì diện tích gấp 3 · 3 = 9 lần (150 → 1 350 cm²) và thể tích gấp 3 · 3 · 3 = 27 lần (125 → 3 375 cm³).',
            'Even with a = 5 cm, the ratios match a = 2 cm: tripling the edge scales area by 3 × 3 = 9 (150 → 1 350 cm²) and volume by 3 × 3 × 3 = 27 (125 → 3 375 cm³).');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Cạnh gấp k lần (cả ba chiều): diện tích gấp k · k, thể tích gấp k · k · k', 'Scaling all edges by k: area grows by k · k, volume grows by k · k · k'),
      lines: [
        B('Khi mọi cạnh của hình lập phương cùng gấp k lần, mỗi mặt vuông chứa k · k ô gốc nên diện tích 6 mặt gấp k · k lần; còn cả hộp xếp được k lớp nên thể tích gấp k · k · k lần. Các tỉ số này không phụ thuộc cạnh ban đầu a.',
          'When every edge of a cube scales by k, each square face holds k · k original squares (area scales by k · k), and k layers fill the box (volume scales by k · k · k). These ratios do not depend on starting edge a.'),
        B('Điều kiện "mọi cạnh cùng gấp k lần" là cần: nếu chỉ tăng một cạnh gấp đôi (ví dụ từ hộp 2 × 2 × 2 cm thành hộp 2 × 2 × 4 cm) thì thể tích chỉ tăng gấp đôi (từ 8 cm³ lên 16 cm³), không gấp 8 lần.',
          'Scaling every edge by k is necessary: doubling only one edge (from a 2 × 2 × 2 cm box to 2 × 2 × 4 cm) only doubles volume (from 8 cm³ to 16 cm³), not 8 times.'),
        B('Ngoài đời: sơn hay giấy bọc tốn theo diện tích (cm²), còn nước, cát, gạo đầy hộp tính theo thể tích (cm³); thùng to gấp đôi mọi cạnh chứa gấp 8 lần. Nhiều viên đá nhỏ tan nhanh hơn một cục đá to có cùng khối lượng, vì tổng diện tích bề mặt lớn hơn.',
          'In real life: paint and wrapping paper depend on surface area, while water, sand, or rice depend on volume; a box twice as big on every edge holds 8 times as much. Smaller ice cubes melt faster than one big block of equal ice because they expose more total surface area.')
      ],
      limit: B('Hộp trong bài là hộp tưởng tượng, bỏ qua bề dày giấy và phần mép dán. Quy tắc gấp k · k về diện tích và gấp k · k · k về thể tích chỉ áp dụng khi hình giữ nguyên dạng (tức mọi cạnh cùng gấp k lần). Không bao giờ so sánh số đo diện tích (cm²) với số đo thể tích (cm³) như ở ca 216 cm² và 216 cm³.',
        'The box is idealized, ignoring paper thickness and glue flaps. The k · k area ratio and k · k · k volume ratio apply only when the shape keeps its proportions (every edge scaled by k). Never compare area (cm²) with volume (cm³), even when both equal 216.')
    },
    transfer: [
      {
        id: 'xp-cs-calc',
        question: B('Một hộp lập phương có cạnh 3 cm (số giả sử). Làm một hộp lập phương mới có cạnh gấp đôi. Thể tích hộp mới là bao nhiêu?',
          'A cube box has edge 3 cm (simulated). A new cube is made with double the edge. What is the new volume?'),
        options: [
          { text: B('216 cm³', '216 cm³') },
          { text: B('54 cm³', '54 cm³'),
            hint: B('54 cm³ mới gấp đôi thể tích hộp ban đầu. Khi mọi cạnh đều gấp đôi thì thể tích gấp mấy lần?',
              '54 cm³ is only double the original volume. When every edge doubles, by what factor does volume grow?') },
          { text: B('108 cm³', '108 cm³'),
            hint: B('108 cm³ mới gấp 4 lần thể tích ban đầu; gấp 4 là tỉ số của diện tích, chưa phải thể tích.',
              '108 cm³ is 4 times the original volume; 4× is the area ratio, not the volume ratio.') },
          { text: B('36 cm³', '36 cm³'),
            hint: B('Cạnh mới của hộp lập phương là mấy cm? Thể tích hình lập phương bằng tích của cả ba cạnh.',
              'What is the new edge length? A cube’s volume is the product of all three edges.') }
        ],
        correct: 0,
        proof: B('Hộp ban đầu có thể tích 3 · 3 · 3 = 27 cm³. Khi cạnh gấp đôi thành 6 cm, thể tích mới là 6 · 6 · 6 = 216 cm³ (gấp 2 · 2 · 2 = 8 lần 27 cm³).',
          'Original volume: 3 × 3 × 3 = 27 cm³. With doubled edge 6 cm, new volume is 6 × 6 × 6 = 216 cm³ (8 times 27 cm³).')
      },
      {
        id: 'xp-cs-error',
        question: B('Minh nói: "Cạnh hộp lập phương gấp 3 lần thì giấy bọc kín 6 mặt hộp cũng chỉ cần gấp 3 lần." Nhận xét nào đúng?',
          'Minh says: "If a cube’s edge triples, wrapping paper for all 6 faces only needs to triple too." Which statement is right?'),
        options: [
          { text: B('Sai, diện tích 6 mặt gấp 9 lần', 'Wrong, surface area grows 9 times') },
          { text: B('Đúng, cạnh gấp 3 thì diện tích gấp 3', 'Right, triple edge means triple area'),
            hint: B('Hãy nhìn hình 1 mặt hộp khi k = 3: mỗi mặt vuông được ghép từ mấy hàng và mấy cột ô gốc?',
              'Look at one face when k = 3: how many rows and columns of original squares make up each face?') },
          { text: B('Sai, diện tích 6 mặt gấp 27 lần', 'Wrong, surface area grows 27 times'),
            hint: B('Gấp 27 lần là tỉ số của thể tích chứa bên trong; còn giấy bọc kín 6 mặt tính theo diện tích.',
              '27 times is the volume ratio inside the box; wrapping paper covers the surface area.') },
          { text: B('Sai, diện tích 6 mặt gấp 6 lần', 'Wrong, surface area grows 6 times'),
            hint: B('Cả hộp gốc lẫn hộp mới đều có 6 mặt giống nhau; mỗi mặt phóng to gấp bao nhiêu lần thì tổng 6 mặt gấp bấy nhiêu lần.',
              'Both cubes have 6 faces; the total area scales by the same factor as one single face.') }
        ],
        correct: 0,
        proof: B('Khi mọi cạnh gấp 3 lần, mỗi mặt vuông có chiều dài và chiều rộng đều gấp 3 nên diện tích 1 mặt (và cả 6 mặt) gấp 3 · 3 = 9 lần.',
          'When every edge triples, both length and width of each face triple, so the area of all 6 faces grows by 3 × 3 = 9 times.')
      },
      {
        id: 'xp-cs-paint',
        question: B('Sơn kín 6 mặt một hộp lập phương cạnh 10 cm hết 1 lọ sơn (số giả sử). Sơn kín 6 mặt hộp lập phương cạnh 30 cm cùng độ dày thì cần khoảng mấy lọ sơn?',
          'Painting all 6 faces of a 10 cm cube takes 1 jar of paint (simulated). At the same thickness, about how many jars are needed for a 30 cm cube?'),
        options: [
          { text: B('9 lọ', '9 jars') },
          { text: B('3 lọ', '3 jars'),
            hint: B('Cạnh 30 cm gấp mấy lần cạnh 10 cm? Lượng sơn phủ kín 6 mặt tỉ lệ theo diện tích chứ không tỉ lệ theo độ dài một cạnh.',
              'How many times longer is 30 cm than 10 cm? Paint covers surface area, not just one edge.') },
          { text: B('27 lọ', '27 jars'),
            hint: B('Gấp 27 lần là dùng cho thể tích chứa bên trong hộp; còn sơn kín 6 mặt bên ngoài tính theo đại lượng nào?',
              '27 times applies to volume inside the box; which quantity determines paint on the outside faces?') },
          { text: B('6 lọ', '6 jars'),
            hint: B('Cả hai hộp đều có 6 mặt; con hãy kiểm xem mỗi mặt của hộp lớn rộng gấp mấy lần mỗi mặt của hộp nhỏ.',
              'Both boxes have 6 faces; check how many times larger each face of the big cube is than the small cube.') }
        ],
        correct: 0,
        proof: B('Cạnh hộp lớn gấp 30 : 10 = 3 lần cạnh hộp nhỏ. Sơn kín 6 mặt tốn theo diện tích nên cần gấp 3 · 3 = 9 lần lượng sơn, tức khoảng 9 lọ.',
          'The edge is 30 ÷ 10 = 3 times as long. Painting depends on surface area, so it needs 3 × 3 = 9 times as much paint, about 9 jars.')
      }
    ],
    done: B('Khi mọi cạnh hình lập phương cùng gấp k lần, diện tích 6 mặt gấp k · k lần và thể tích gấp k · k · k lần, không phụ thuộc cạnh ban đầu a. Luôn giữ rõ đơn vị cm² (diện tích) và cm³ (thể tích), và nhớ quy tắc chỉ đúng khi mọi cạnh cùng phóng to theo tỉ số k.',
      'When every edge of a cube scales by k, surface area scales by k · k and volume by k · k · k, regardless of starting edge a. Keep cm² (area) and cm³ (volume) separate, and remember all edges must scale together by k.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

/* Phòng thử · Toán 9 · m9-cone-half · bài m9-cylinder-cone · kỹ năng m9-cc-cone (Lô VD-16).
 * Filling a pointed cone cup (tip down, full 320 ml) vs a matching cylinder cup (same rim & height, full 960 ml)
 * to 1/4, 1/2, 3/4, or full height. Simulated data ("số giả sử"):
 *   1/4:  cone   5 ml =  1/64 cup ( 1/64 cells) | cylinder 240 ml = 1/4 cup (16/64 cells)
 *   1/2:  cone  40 ml =  1/8  cup ( 8/64 cells) | cylinder 480 ml = 1/2 cup (32/64 cells)  [main comparison]
 *   3/4:  cone 135 ml = 27/64 cup (27/64 cells) | cylinder 720 ml = 3/4 cup (48/64 cells)  [surprise: < half!]
 *   full: cone 320 ml =  1    cup (64/64 cells) | cylinder 960 ml = 1   cup (64/64 cells)
 * SVG: vertical cross-section (triangle for cone, rectangle for cylinder) with 1/4, 1/2, 3/4 marks +
 * 8 x 8 = 64 countable cells ("Mỗi ô = 1/64 ly", luật 36). Base SVG does NOT reveal 1/8 or 40 ml (luật 14, 18).
 * font-size >= 22. No ASCII single quotes inside single-quoted JS strings. No parentheses on transfer options (luật 18).
 * Hints never write out the calculation to the answer (luật 19). Question ids xp-ch-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 9, Tập hai (Kết nối tri thức), Chương X Bài 31 Hình trụ và hình nón (công thức thể tích
 * hình nón, trang 99, bản OCR HK2-LOP4-LOP8/SGK-OCR/t9b/100.txt) và bài REPO-GOC/lessons/m9-cylinder-cone/lesson.js
 * (commit 8f71218, widget spin-shape). Phần rót tới nửa chiều cao là mở rộng, SGK không có ví dụ này.
 * Lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', WATER = '#38bdf8', WATER_LIGHT = '#bae6fd';
  var GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var SHAPES = {
    cone:     { full: 320, vi: 'Ly nón', en: 'Cone cup', stroke: '#0284c7', cellFill: '#0284c7' },
    cylinder: { full: 960, vi: 'Ly trụ', en: 'Cylinder cup', stroke: '#15803d', cellFill: '#15803d' }
  };

  var LEVELS = {
    q1:   { k: 0.25, num: 1, den: 4, vi: '1/4', en: '1/4' },
    half: { k: 0.5,  num: 1, den: 2, vi: '1/2', en: '1/2' },
    q3:   { k: 0.75, num: 3, den: 4, vi: '3/4', en: '3/4' },
    full: { k: 1,    num: 1, den: 1, vi: 'cả ly', en: 'full' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function calcVolume(shapeKey, levelKey) {
    var lv = LEVELS[levelKey];
    var sh = SHAPES[shapeKey];
    var k = lv.k;
    var ratio = shapeKey === 'cone' ? k * k * k : k;
    var ml = Math.round(sh.full * ratio);
    var cells = Math.round(64 * ratio);
    var fracVi, fracEn;
    if (levelKey === 'full') {
      fracVi = 'cả ly'; fracEn = 'full cup';
    } else if (shapeKey === 'cone') {
      if (levelKey === 'q1') { fracVi = '1/64 ly'; fracEn = '1/64 cup'; }
      else if (levelKey === 'half') { fracVi = '1/8 ly'; fracEn = '1/8 cup'; }
      else { fracVi = '27/64 ly'; fracEn = '27/64 cup'; }
    } else {
      fracVi = lv.vi + ' ly'; fracEn = lv.en + ' cup';
    }
    return {
      k: k,
      ratio: ratio,
      ml: ml,
      full: sh.full,
      cells: cells,
      fracVi: fracVi,
      fracEn: fracEn
    };
  }

  function drawBase() {
    var s = '<rect width="400" height="464" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Ly nón & ly trụ cùng cao', 'Cone & cylinder, same height', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Middle comparison card (NO 1/8 or 40 ml revealed, luật 14 & 18)
    s += '<rect x="14" y="64" width="372" height="248" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';

    // Left: Cone cup (tip down, dashed halfway mark)
    var topY = 92, botY = 232, midY = 162;
    s += '<polygon points="50,' + topY + ' 154,' + topY + ' 102,' + botY + '" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="68" y1="' + midY + '" x2="136" y2="' + midY + '" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<text x="102" y="146" text-anchor="middle" font-size="22" font-weight="800" fill="' + RED + '">?</text>';
    s += T(102, 260, 'Ly nón 320 ml', 'Cone 320 ml', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });

    // Right: Cylinder cup (same rim width 104 and same height 140)
    s += '<rect x="246" y="' + topY + '" width="104" height="' + (botY - topY) + '" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<line x1="246" y1="' + midY + '" x2="350" y2="' + midY + '" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 4"/>';
    s += T(298, 260, 'Ly trụ 960 ml', 'Cylinder 960 ml', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });

    // Bottom claim box (seller misconception)
    s += '<rect x="14" y="324" width="372" height="128" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 354, 'Vạch giữa ly nón (1/2 cao):', 'Halfway mark on cone cup:', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 408, 'Đã được nửa ly nước chưa?', 'Is that half a cup of water?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });

    return svg(400, 464, s);
  }

  function drawModel(shapeKey, levelKey) {
    var sh = SHAPES[shapeKey];
    var lv = LEVELS[levelKey];
    var v = calcVolume(shapeKey, levelKey);

    var s = '<rect width="400" height="548" rx="14" fill="#f8fafc"/>';
    var titleVi = sh.vi + ' · mực ' + lv.vi;
    var titleEn = sh.en + ' · ' + lv.en + ' height';
    s += T(200, 26, titleVi, titleEn, { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Main visualization card: cross-section on left + 8x8 countable grid on right
    s += '<rect x="14" y="64" width="372" height="292" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';

    // Left: Vertical cross-section of cup (topY=96, botY=276, height=180, cx=116, halfW=58)
    var topY = 96, botY = 276, cupH = 180, cx = 116, halfW = 58;
    var waterH = Math.round(cupH * v.k);
    var waterY = botY - waterH;

    if (shapeKey === 'cone') {
      // Cup background
      s += '<polygon points="' + (cx - halfW) + ',' + topY + ' ' + (cx + halfW) + ',' + topY + ' ' + cx + ',' + botY + '" fill="#f8fafc" stroke="' + sh.stroke + '" stroke-width="2.5"/>';
      // Proportional water triangle
      var wHalf = Math.round(halfW * v.k * 10) / 10;
      s += '<polygon data-shape="cone" data-level="' + levelKey + '" data-ml="' + v.ml + '" data-filled-cells="' + v.cells + '" points="' + (cx - wHalf) + ',' + waterY + ' ' + (cx + wHalf) + ',' + waterY + ' ' + cx + ',' + botY + '" fill="' + WATER + '" stroke="' + sh.stroke + '" stroke-width="1.5"/>';
      // Re-draw crisp cup rim & walls on top
      s += '<polygon points="' + (cx - halfW) + ',' + topY + ' ' + (cx + halfW) + ',' + topY + ' ' + cx + ',' + botY + '" fill="none" stroke="' + sh.stroke + '" stroke-width="2.5"/>';
    } else {
      // Cylinder background
      s += '<rect x="' + (cx - halfW) + '" y="' + topY + '" width="' + (halfW * 2) + '" height="' + cupH + '" fill="#f8fafc" stroke="' + sh.stroke + '" stroke-width="2.5"/>';
      // Proportional water rectangle
      s += '<rect data-shape="cylinder" data-level="' + levelKey + '" data-ml="' + v.ml + '" data-filled-cells="' + v.cells + '" x="' + (cx - halfW) + '" y="' + waterY + '" width="' + (halfW * 2) + '" height="' + waterH + '" fill="#4ade80" stroke="' + sh.stroke + '" stroke-width="1.5"/>';
      // Re-draw crisp outline
      s += '<rect x="' + (cx - halfW) + '" y="' + topY + '" width="' + (halfW * 2) + '" height="' + cupH + '" fill="none" stroke="' + sh.stroke + '" stroke-width="2.5"/>';
    }

    // Height tick marks on the left side of the cup (1/4, 1/2, 3/4)
    var ticks = [
      { k: 0.75, label: '3/4' },
      { k: 0.5,  label: '1/2' },
      { k: 0.25, label: '1/4' }
    ];
    for (var ti = 0; ti < ticks.length; ti++) {
      var tk = ticks[ti];
      var ty = botY - Math.round(cupH * tk.k);
      var active = Math.abs(v.k - tk.k) < 0.001;
      s += '<line x1="' + (cx - halfW - 6) + '" y1="' + ty + '" x2="' + (cx - halfW + 6) + '" y2="' + ty + '" stroke="' + (active ? RED : MUTED) + '" stroke-width="' + (active ? 3 : 2) + '"/>';
      s += '<text x="' + (cx - halfW - 10) + '" y="' + (ty + 7) + '" text-anchor="end" font-size="22" font-weight="' + (active ? 800 : 700) + '" fill="' + (active ? RED : MUTED) + '">' + tk.label + '</text>';
    }

    // Right: 8 x 8 = 64 countable cells representing the whole cup (luật 36)
    var gridStartX = 204, gridStartY = 104, cellSize = 17, gap = 3;
    var cellIdx = 0;
    // Fill from bottom row (row 7) up to top row (row 0), left to right
    for (var row = 7; row >= 0; row--) {
      for (var col = 0; col < 8; col++) {
        cellIdx++;
        var gx = gridStartX + col * (cellSize + gap);
        var gy = gridStartY + row * (cellSize + gap);
        var isFilled = cellIdx <= v.cells;
        s += '<rect data-cell="' + cellIdx + '" data-filled="' + (isFilled ? 1 : 0) + '" x="' + gx + '" y="' + gy + '" width="' + cellSize + '" height="' + cellSize + '" rx="2" fill="' + (isFilled ? sh.cellFill : '#f1f5f9') + '" stroke="' + (isFilled ? sh.stroke : '#cbd5e1') + '" stroke-width="1"/>';
      }
    }

    // Shared caption at bottom of main card (centered across full 400 px width so zero clipping)
    s += T(200, 306, 'Mỗi ô = 1/64 ly · tô ' + v.cells + '/64 ô',
      '1 box = 1/64 cup · ' + v.cells + '/64 filled',
      { size: 22, weight: 800, fill: sh.stroke, anchor: 'middle' });

    // Bottom readout card
    s += '<rect x="14" y="368" width="372" height="168" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 396, v.ml + ' ml = ' + v.fracVi + ' (đầy ' + v.full + ' ml)',
      v.ml + ' ml = ' + v.fracEn + ' (full ' + v.full + ' ml)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    var noteVi, noteEn, noteFill;
    if (shapeKey === 'cone' && levelKey === 'q1') {
      noteVi = 'Chỉ 1/64 ly vì đáy rất nhọn';
      noteEn = 'Only 1/64 cup near pointy tip';
      noteFill = ORANGE;
    } else if (shapeKey === 'cone' && levelKey === 'half') {
      noteVi = 'Nửa cao mới được 1/8 ly!';
      noteEn = 'Half height is only 1/8 cup!';
      noteFill = RED;
    } else if (shapeKey === 'cone' && levelKey === 'q3') {
      noteVi = '135 ml vẫn chưa tới nửa ly!';
      noteEn = '135 ml is still under half!';
      noteFill = RED;
    } else if (shapeKey === 'cone' && levelKey === 'full') {
      noteVi = '1/4 trên chứa tới 185 ml';
      noteEn = 'Top 1/4 holds 185 ml alone';
      noteFill = BLUE;
    } else if (shapeKey === 'cylinder' && levelKey === 'q1') {
      noteVi = 'Bán kính đều: 1/4 cao = 1/4 ly';
      noteEn = 'Fixed radius: 1/4 h = 1/4 cup';
      noteFill = GREEN;
    } else if (shapeKey === 'cylinder' && levelKey === 'half') {
      noteVi = 'Ly trụ: nửa cao đúng nửa ly';
      noteEn = 'Cylinder: half height = half';
      noteFill = GREEN;
    } else if (shapeKey === 'cylinder' && levelKey === 'q3') {
      noteVi = 'Ly trụ: 3/4 cao đúng 3/4 ly';
      noteEn = 'Cylinder: 3/4 height = 3/4';
      noteFill = GREEN;
    } else {
      noteVi = 'Cùng miệng và cao: gấp 3 ly nón';
      noteEn = 'Same rim & h: 3 times cone';
      noteFill = GREEN;
    }
    s += T(200, 450, noteVi, noteEn, { size: 22, weight: 800, fill: noteFill, anchor: 'middle' });
    s += T(200, 502, 'Số giả sử · so 64 ô bằng nhau', 'Simulated · 64 equal boxes', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });

    return svg(400, 548, s);
  }

  KL.labs.define({
    id: 'm9-cone-half',
    lesson: 'm9-cylinder-cone',
    skill: 'm9-cc-cone',
    minutes: [1, 3, 2],
    use: B('So sánh lượng nước trong ly hình nón đáy nhọn và ly hình trụ cùng miệng, cùng chiều cao ở bốn mực 1/4, 1/2, 3/4 và cả ly kèm lưới 64 ô đếm được để thấy vì sao rót tới nửa chiều cao ly nón chỉ được 1/8 ly.',
      'Compare water volume in a pointed cone cup and a matching cylinder cup at 1/4, 1/2, 3/4, and full height using a countable 64-box grid to see why filling a cone cup halfway in height gives only 1/8 of the cup.'),
    hero: {
      tag: B('Tỉ lệ thể tích hình nón đồng dạng', 'Volume scaling in similar cones'),
      question: B('Ly hình nón rót tới nửa chiều cao thì được nửa ly chưa?',
        'If you fill a cone cup to half its height, do you get half a cup?'),
      lead: B('Đổi hình dáng ly và mực nước (số giả sử) rồi đếm số ô trong lưới 64 ô để thấy phần nước trong ly nón tăng rất chậm ở đáy nhọn.',
        'Switch the cup shape and water level (simulated) and count the 64-box grid to see how little water fits near the cone tip.')
    },
    base: {
      text: B('Một ly hình nón đáy nhọn ở dưới, miệng tròn ở trên, đầy là 320 ml (số giả sử). Cạnh đó là một ly hình trụ có cùng miệng và cùng chiều cao, đầy là 960 ml. Chị bán nước kẻ một vạch ở đúng nửa chiều cao ly nón và nói: "Rót tới vạch này là được nửa ly."',
        'A pointed cone cup (tip down, round rim on top) holds 320 ml when full (simulated). Beside it is a cylinder cup with the same rim and height holding 960 ml. The drink seller marks halfway up the cone and says: "Filling to this line gives half a cup."'),
      draw: drawBase,
      alt: B('Mặt cắt đứng của ly hình nón 320 ml có vạch nét đứt ở nửa chiều cao kèm dấu hỏi, cạnh ly hình trụ 960 ml cùng chiều cao.',
        'Cross-section of a 320 ml cone cup with a dashed halfway mark and question mark beside a 960 ml cylinder cup of equal height.')
    },
    predict: {
      question: B('Rót nước vào ly hình nón đáy nhọn tới đúng nửa chiều cao thì được khoảng bao nhiêu?',
        'Filling a pointed cone cup to exactly half its height gives about how much?'),
      options: [
        B('Khoảng 1/8 ly', 'About 1/8 of the cup'),
        B('Đúng một nửa ly', 'Exactly half the cup'),
        B('Khoảng 1/4 ly', 'About 1/4 of the cup')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn hình dáng ly và mực nước', 'Choose cup shape and water level'),
      keep: B('Giữ nguyên miệng ly và chiều cao ly như nhau: ly nón đáy nhọn đầy 320 ml, ly trụ đầy 960 ml; cả ly luôn chia thành 64 ô bằng nhau (số giả sử).',
        'Keep the same rim and height: full cone is 320 ml, full cylinder is 960 ml; each full cup is split into 64 equal boxes (simulated).'),
      controls: [
        {
          id: 'shape', kind: 'choice',
          label: B('Hình dáng chiếc ly', 'Cup shape'),
          values: ['cone', 'cylinder'], start: 'cone',
          text: function (val) {
            return val === 'cone'
              ? B('Ly nón (đầy 320 ml)', 'Cone cup (full 320 ml)')
              : B('Ly trụ (đầy 960 ml)', 'Cylinder cup (full 960 ml)');
          },
          spec: {
            change: B('hình dáng ly: ly hình nón đáy nhọn ở dưới hay ly hình trụ thành thẳng', 'cup shape: pointed cone tip down or straight-walled cylinder'),
            unit: B('loại ly', 'cup type'),
            range: B('ly nón (320 ml) hoặc ly trụ (960 ml)', 'cone cup (320 ml) or cylinder cup (960 ml)'),
            keep: B('mực nước theo tỉ lệ chiều cao k và lưới 64 ô biểu diễn cả ly', 'water height fraction k and the 64-box full-cup grid'),
            rule: B('trong ly nón đáy nhọn, phần nước đồng dạng với cả ly nên thể tích bằng k³ lần cả ly; quy tắc k³ cần phần nước đồng dạng với cả ly (ly nón cụt hay ly úp ngược không theo k³); còn ở ly trụ bán kính mặt nước không đổi nên thể tích bằng k lần cả ly',
              'in a pointed cone tip down, the water forms a smaller similar cone so volume scales as k³ (this requires similarity and fails for frustums or inverted cones); in a cylinder the radius stays fixed so volume scales as k')
          }
        },
        {
          id: 'level', kind: 'choice',
          label: B('Mực nước theo chiều cao ly (k)', 'Water height fraction (k)'),
          values: ['q1', 'half', 'q3', 'full'], start: 'half',
          text: function (val) {
            return val === 'full' ? B('Cả ly (1)', 'Full (1)') : B(LEVELS[val].vi + ' chiều cao', LEVELS[val].en + ' height');
          },
          spec: {
            change: B('tỉ số k giữa chiều cao cột nước và chiều cao cả ly', 'ratio k of water height to total cup height'),
            unit: B('phần chiều cao', 'fraction of height'),
            range: B('1/4, 1/2, 3/4 hoặc cả chiều cao ly', '1/4, 1/2, 3/4, or full cup height'),
            keep: B('hình dáng ly đã chọn và dung tích khi đầy của ly đó', 'chosen cup shape and its full capacity'),
            rule: B('khi mực nước bằng k lần chiều cao: ở ly trụ phần nước bằng k lần cả ly; ở ly nón đáy nhọn bán kính mặt nước cũng bằng k lần bán kính miệng nên phần nước bằng k · k · k = k³ lần cả ly; muốn được nửa ly nón phải rót tới khoảng 0,79 chiều cao vì căn bậc ba của 1/2 xấp xỉ 0,79',
              'at height fraction k: a cylinder holds k of its volume, while a pointed cone holds k · k · k = k³ because radius also scales by k; reaching half a cone cup requires filling to about 0.79 of its height since the cube root of 1/2 is about 0.79')
          }
        }
      ],
      draw: function (v) { return drawModel(v.shape, v.level); },
      alt: function (v) {
        var sh = SHAPES[v.shape];
        var lv = LEVELS[v.level];
        var info = calcVolume(v.shape, v.level);
        return B(sh.vi + ' ở mực ' + lv.vi + ': nước chứa ' + info.ml + ' ml (' + info.fracVi + '), lưới 64 ô tô ' + info.cells + ' ô.',
          sh.en + ' at ' + lv.en + ' height: water holds ' + info.ml + ' ml (' + info.fracEn + '), with ' + info.cells + ' of 64 boxes filled.');
      },
      readout: function (v) {
        var info = calcVolume(v.shape, v.level);
        var line1, line2;

        if (v.shape === 'cone') {
          if (v.level === 'q1') {
            line1 = B('Ly nón, mực 1/4 chiều cao (số giả sử): 5 ml = 1/64 ly (tô 1 trong 64 ô; cả ly 320 ml).',
              'Cone cup, 1/4 height (simulated): 5 ml = 1/64 cup (1 of 64 boxes filled; full cup 320 ml).');
            line2 = B('Chiều cao bằng 1/4 làm bán kính mặt nước cũng bằng 1/4 miệng ly, nên thể tích chỉ bằng (1/4)³ = 1/64 ly — gần đáy nhọn chứa rất ít nước.',
              'At 1/4 height the water radius is also 1/4 of the rim, so volume is only (1/4)³ = 1/64 of the cup near the pointed tip.');
          } else if (v.level === 'half') {
            line1 = B('Ly nón, mực 1/2 chiều cao (số giả sử): 40 ml = 1/8 ly (tô 8 trong 64 ô; cả ly 320 ml).',
              'Cone cup, 1/2 height (simulated): 40 ml = 1/8 cup (8 of 64 boxes filled; full cup 320 ml).');
            line2 = B('Ca so sánh chính: rót tới nửa chiều cao ly nón chỉ được 1/8 ly (40 ml), ít hơn rất nhiều so với nửa ly (160 ml) — bác lời chị bán nước.',
              'Main comparison: filling a cone cup to half height yields only 1/8 cup (40 ml), far below half a cup (160 ml)—refuting the seller.');
          } else if (v.level === 'q3') {
            line1 = B('Ly nón, mực 3/4 chiều cao (số giả sử): 135 ml = 27/64 ly (tô 27 trong 64 ô; cả ly 320 ml).',
              'Cone cup, 3/4 height (simulated): 135 ml = 27/64 cup (27 of 64 boxes filled; full cup 320 ml).');
            line2 = B('Ca bất ngờ: rót tới tận 3/4 chiều cao mà mới có 135 ml, vẫn chưa tới nửa ly (160 ml)! Riêng 1/4 chiều cao trên cùng chứa 185 ml, nhiều hơn cả 3/4 chiều cao bên dưới.',
              'Surprise case: even at 3/4 height, 135 ml is still less than half the cup (160 ml). The top 1/4 of the height alone holds 185 ml, more than the bottom 3/4.');
          } else {
            line1 = B('Ly nón, đầy cả ly (số giả sử): 320 ml = 64/64 ô, bằng đúng 1/3 ly trụ cùng miệng và cùng chiều cao (960 ml).',
              'Cone cup, full height (simulated): 320 ml = 64/64 boxes, exactly 1/3 of the matching cylinder cup (960 ml).');
            line2 = B('Phần nước tập trung chủ yếu ở khúc gần miệng ly: riêng 1/4 chiều cao trên cùng chứa 185 ml (hơn nửa ly).',
              'Most of the cone volume sits near the wide rim: the top 1/4 of the height alone holds 185 ml, over half the cup.');
          }
        } else {
          if (v.level === 'q1') {
            line1 = B('Ly trụ, mực 1/4 chiều cao (số giả sử): 240 ml = 1/4 ly (tô 16 trong 64 ô; cả ly 960 ml).',
              'Cylinder cup, 1/4 height (simulated): 240 ml = 1/4 cup (16 of 64 boxes filled; full cup 960 ml).');
            line2 = B('Ở ly trụ, bán kính mặt nước không đổi theo độ cao nên mực nước bằng 1/4 chiều cao thì thể tích đúng bằng 1/4 ly (16 ô), trong khi ly nón ở cùng mực chỉ tô 1 ô.',
              'In a cylinder the water radius stays constant, so 1/4 height gives exactly 1/4 of the cup (16 boxes versus 1 box in the cone).');
          } else if (v.level === 'half') {
            line1 = B('Ly trụ, mực 1/2 chiều cao (số giả sử): 480 ml = 1/2 ly (tô 32 trong 64 ô; cả ly 960 ml).',
              'Cylinder cup, 1/2 height (simulated): 480 ml = 1/2 cup (32 of 64 boxes filled; full cup 960 ml).');
            line2 = B('Ca so sánh chính: với ly trụ, nửa chiều cao cho đúng nửa ly (32/64 ô), khác hẳn ly nón ở cùng mực 1/2 chỉ được 1/8 ly (8/64 ô).',
              'Main comparison: in a cylinder, half height gives exactly half the cup (32/64 boxes), unlike the cone which holds only 1/8 cup (8/64 boxes).');
          } else if (v.level === 'q3') {
            line1 = B('Ly trụ, mực 3/4 chiều cao (số giả sử): 720 ml = 3/4 ly (tô 48 trong 64 ô; cả ly 960 ml).',
              'Cylinder cup, 3/4 height (simulated): 720 ml = 3/4 cup (48 of 64 boxes filled; full cup 960 ml).');
            line2 = B('Ở ly trụ, 3/4 chiều cao cho đúng 3/4 ly (48/64 ô) và 1/4 trên cùng chỉ còn 240 ml; trái ngược với ly nón còn tới hơn nửa ly ở 1/4 trên cùng.',
              'In a cylinder, 3/4 height gives exactly 3/4 of the cup (48/64 boxes) and the top 1/4 holds 240 ml, unlike the cone where the top 1/4 holds over half.');
          } else {
            line1 = B('Ly trụ, đầy cả ly (số giả sử): 960 ml = 64/64 ô, gấp 3 lần ly nón cùng miệng và cùng chiều cao (320 ml).',
              'Cylinder cup, full height (simulated): 960 ml = 64/64 boxes, 3 times the matching cone cup (320 ml).');
            line2 = B('Mỗi lát cắt ngang của ly trụ đều có cùng diện tích đáy, nên thể tích luôn tỉ lệ bậc nhất theo chiều cao mực nước.',
              'Every horizontal slice of a cylinder has the same cross-sectional area, so volume grows linearly with water height.');
          }
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Nước trong ly nón tỉ lệ theo lập phương chiều cao (k³)', 'Water in a cone cup scales as the cube of height (k³)'),
      lines: [
        B('Nước trong ly nón đáy nhọn tạo thành một hình nón nhỏ đồng dạng với cả ly. Khi chiều cao cột nước bằng k lần chiều cao ly thì bán kính mặt nước cũng bằng k lần bán kính miệng ly, nên diện tích mặt nước bằng k² lần và thể tích nước bằng k · k · k = k³ lần cả ly. Ở ly trụ, bán kính không đổi nên thể tích chỉ bằng k lần.',
          'Water in a pointed cone cup forms a smaller cone similar to the whole cup. At height fraction k, the water radius is also k times the rim radius, so area scales by k² and volume scales by k · k · k = k³. In a cylinder, radius stays fixed so volume scales by k.'),
        B('Quy tắc k³ cần phần nước đồng dạng với cả ly (ly hình nón đáy nhọn ở dưới). Thiếu điều kiện này — như cốc nhựa hình nón cụt hay hình nón úp ngược — thì thể tích không theo k³. Muốn rót được đúng nửa ly nón phải rót tới khoảng 0,79 chiều cao, vì căn bậc ba của 1/2 xấp xỉ 0,79.',
          'The k³ rule requires the water to be similar to the full cup (a pointed cone tip down). Without that—such as a frustum plastic cup or inverted cone—volume does not follow k³. Getting half a cone cup requires filling to about 0.79 of its height, because the cube root of 1/2 is about 0.79.'),
        B('Ngoài đời: vạch nửa ly trên ly hình nón phải kẻ cao gần sát miệng; phần gần miệng ốc quế kem chứa nhiều kem nhất; và một đống cát hay đống thóc hình nón cao gấp đôi (đồng dạng) thì thể tích gấp 8 lần.',
          'In daily life: the half-volume line on a cone cup sits surprisingly near the rim; the wide top of an ice-cream cone holds the most ice cream; and a similar conical pile of sand or grain twice as tall holds 8 times the volume.')
      ],
      limit: B('Số ml (320 ml và 960 ml) là số giả sử; phần rót tới nửa chiều cao là mở rộng từ công thức thể tích hình nón (SGK không có ví dụ này). Ly thật có thành dày và đáy bo tròn, và nhiều ly ngoài đời thật ra là hình nón cụt nên không theo đúng quy tắc k³.',
        'The volumes (320 ml and 960 ml) are simulated, and this half-height example is an extension of the cone volume formula. Real cups have wall thickness and rounded bottoms, and many real cups are frustums rather than pointed cones, so they do not follow k³ exactly.')
    },
    transfer: [
      {
        id: 'xp-ch-calc',
        question: B('Một ly hình nón đáy nhọn chứa đầy được 640 ml nước (số giả sử). Rót nước tới đúng nửa chiều cao ly thì trong ly có bao nhiêu ml?',
          'A pointed cone cup holds 640 ml when full (simulated). If filled to exactly half its height, how many ml of water are in the cup?'),
        options: [
          { text: B('80 ml', '80 ml') },
          { text: B('320 ml', '320 ml'),
            hint: B('320 ml là đúng một nửa của 640 ml — đó là kết quả của ly hình trụ, còn ở ly nón cả bán kính lẫn chiều cao phần nước đều giảm một nửa.',
              '320 ml is half of 640 ml, which holds for a cylinder; in a cone cup both water radius and height drop by half.') },
          { text: B('160 ml', '160 ml'),
            hint: B('160 ml là 1/4 của 640 ml — con mới tính phần diện tích mặt nước giảm 4 lần, chưa nhân thêm chiều cao cũng giảm một nửa.',
              '160 ml is 1/4 of 640 ml—that accounts for the water surface area shrinking by 4, but height also shrinks by half.') },
          { text: B('40 ml', '40 ml'),
            hint: B('40 ml là lượng nước ở nửa chiều cao của chiếc ly 320 ml trong mô hình, còn chiếc ly mới này đầy tới 640 ml.',
              '40 ml was the half-height amount for the 320 ml cup in the model, whereas this new cup holds 640 ml when full.') }
        ],
        correct: 0,
        proof: B('Khi mực nước bằng 1/2 chiều cao ly nón đáy nhọn, thể tích nước bằng (1/2)³ = 1/8 thể tích cả ly: 640 : 8 = 80 ml.',
          'At 1/2 the height of a pointed cone cup, water volume is (1/2)³ = 1/8 of the full cup: 640 ÷ 8 = 80 ml.')
      },
      {
        id: 'xp-ch-error',
        question: B('Chị bán nước kẻ vạch ở đúng nửa chiều cao ly hình nón đáy nhọn rồi nói: "Rót tới vạch này là được nửa ly." Nhận xét nào đúng?',
          'The drink seller marks halfway up a pointed cone cup and says: "Filling to this line gives half a cup." Which statement is right?'),
        options: [
          { text: B('Sai; chỉ được 1/8 ly vì bán kính và chiều cao nước đều còn một nửa, muốn nửa ly cần rót tới khoảng 0,79 chiều cao',
            'Wrong; it gives only 1/8 cup as radius and height are halved, so half a cup needs about 0.79 of the height') },
          { text: B('Đúng; vạch chia chiều cao làm hai phần bằng nhau nên phần nước phía dưới luôn bằng đúng một nửa thể tích của cả chiếc ly',
            'Right; the mark splits the height into two equal halves, so the water underneath always equals half the volume of the whole cup'),
            hint: B('Hãy đối chiếu trên mô hình ở mức 1/2 chiều cao: ly nón tô bao nhiêu ô trong lưới 64 ô?',
              'Check the model at 1/2 height: how many of the 64 boxes are filled for the cone cup?') },
          { text: B('Sai; chỉ được 1/4 ly vì bán kính mặt nước bằng một nửa miệng ly nên phần nước phía dưới chỉ bằng một phần tư của cả ly',
            'Wrong; it gives only 1/4 cup because the water radius is half the rim, so the water underneath is one quarter of the whole cup'),
            hint: B('Thể tích hình nón gồm diện tích đáy nhân chiều cao rồi chia 3: khi cả bán kính và chiều cao cùng giảm một nửa thì thể tích giảm mấy lần?',
              'Cone volume multiplies base area by height divided by 3: when both radius and height are halved, by what factor does volume shrink?') },
          { text: B('Sai; được nhiều hơn nửa ly vì phần đáy nhọn phía dưới hẹp nên nước dâng lên nhanh hơn và chiếm nhiều thể tích hơn miệng ly',
            'Wrong; it gives more than half a cup because the narrow tip makes water rise faster and hold more volume than the wide rim'),
            hint: B('Nước dâng nhanh ở đáy nhọn nghĩa là chỉ cần rất ít ml nước đã lên cao được nhiều — vậy phần dưới chứa ít hay nhiều nước hơn?',
              'Water rising fast near the tip means very few ml raise the level quickly—so does the bottom hold less water or more?') }
        ],
        correct: 0,
        proof: B('Phần nước ở nửa chiều cao ly nón là hình nón đồng dạng có bán kính và chiều cao đều bằng 1/2 cả ly, nên thể tích chỉ bằng (1/2)³ = 1/8 ly. Muốn được 1/2 ly cần k³ = 1/2, tức k = ∛(1/2) ≈ 0,79 chiều cao.',
          'Water at half height forms a similar cone with half the radius and half the height, so its volume is (1/2)³ = 1/8 of the cup. Half the cup requires k³ = 1/2, or k = ∛(1/2) ≈ 0.79 of the height.')
      },
      {
        id: 'xp-ch-sand',
        question: B('Một đống cát hình nón cao 2 m có thể tích 24 m³ (số giả sử). Một đống cát hình nón đồng dạng cao 1 m có thể tích bao nhiêu?',
          'A conical sand pile 2 m tall has a volume of 24 m³ (simulated). What is the volume of a similar conical sand pile 1 m tall?'),
        options: [
          { text: B('3 m³', '3 m³') },
          { text: B('12 m³', '12 m³'),
            hint: B('12 m³ là giảm theo tỉ lệ chiều cao 1/2; nhưng đống cát đồng dạng thấp đi một nửa thì đáy cũng hẹp đi một nửa.',
              '12 m³ scales only with the 1/2 height ratio; for a similar cone, halving the height also halves the base radius.') },
          { text: B('6 m³', '6 m³'),
            hint: B('6 m³ ứng với 1/4 của 24 m³; đó là tỉ lệ diện tích đáy, chưa tính chiều cao cũng giảm còn một nửa.',
              '6 m³ is 1/4 of 24 m³—that is the base area ratio, before accounting for the height also being halved.') },
          { text: B('8 m³', '8 m³'),
            hint: B('Con kiểm lại: số 8 là thể tích của đống cát nhỏ, hay là số lần thể tích giảm đi?',
              'Check: is 8 the volume of the small pile, or the number of times the volume shrinks?') }
        ],
        correct: 0,
        proof: B('Hai đống cát hình nón đồng dạng có tỉ số chiều cao là 1 : 2 = 1/2, nên tỉ số thể tích là (1/2)³ = 1/8. Vậy thể tích đống cát cao 1 m là 24 : 8 = 3 m³.',
          'The two similar cones have a height ratio of 1/2, so their volume ratio is (1/2)³ = 1/8. Thus the 1 m pile has volume 24 ÷ 8 = 3 m³.')
      }
    ],
    done: B('Trong ly hình nón đáy nhọn, phần nước đồng dạng với cả ly nên mực nước bằng k lần chiều cao thì thể tích bằng k³ lần cả ly: nửa chiều cao chỉ được 1/8 ly, 3/4 chiều cao mới được 27/64 ly (chưa tới nửa ly), và muốn được nửa ly phải rót tới khoảng 0,79 chiều cao. Quy tắc k³ cần phần nước đồng dạng với cả ly (không áp dụng cho ly nón cụt hay ly úp ngược).',
      'In a pointed cone cup tip down, the water is similar to the whole cup, so height fraction k gives volume fraction k³: half height is only 1/8 cup, 3/4 height is 27/64 cup (still under half), and half a cup requires filling to about 0.79 of the height. The k³ rule requires similarity and does not apply to frustums or inverted cones.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

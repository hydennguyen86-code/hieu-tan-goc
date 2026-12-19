/* Phòng thử · Toán 7 · m7-box-surface · bài m7-prisms · kỹ năng box-cube (Lô VD-5).
 * Comparing surface area ("bìa") and volume ("chứa") of rectangular prisms vs a 4x4x4 cm cube.
 * Fixed left box: 4 x 4 x 4 cm (V = 64 cm³, S = 96 cm²).
 * Adjustable right box (5 choices): 4x4x4, 2x4x8, 1x8x8, 2x2x15, 3x4x5 -> 5 combos.
 * Equal-volume cases: 4x4x4, 2x4x8 (S=112), 1x8x8 (S=160) all hold 64 cm³.
 * Grade 7 rules: font-size >= 18 in 400 px viewBox; proportional oblique boxes (9 px/cm) and bars.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-bs-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức tập hai (Bài 36: Hình hộp chữ nhật và hình lập phương), REPO-GOC commit 8f71218 (lessons/m7-prisms/lesson.js); lời, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d';

  var SCALE = 9; // 9 px per cm for both boxes
  var DEPTH_X = 0.5, DEPTH_Y = -0.35;
  var CUBE = { id: '4x4x4', dims: [4, 4, 4], w: 4, h: 4, d: 4, label: '4 × 4 × 4 cm' };
  var BOXES = {
    '4x4x4':  { id: '4x4x4',  dims: [4, 4, 4],  w: 4,  h: 4, d: 4, label: '4 × 4 × 4 cm' },
    '2x4x8':  { id: '2x4x8',  dims: [2, 4, 8],  w: 8,  h: 4, d: 2, label: '2 × 4 × 8 cm' },
    '1x8x8':  { id: '1x8x8',  dims: [1, 8, 8],  w: 8,  h: 8, d: 1, label: '1 × 8 × 8 cm' },
    '2x2x15': { id: '2x2x15', dims: [2, 2, 15], w: 15, h: 2, d: 2, label: '2 × 2 × 15 cm' },
    '3x4x5':  { id: '3x4x5',  dims: [3, 4, 5],  w: 5,  h: 4, d: 3, label: '3 × 4 × 5 cm' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function r1(x) { return Math.round(x * 10) / 10; }
  function calcBox(b) {
    var a = b.dims[0], c = b.dims[1], e = b.dims[2];
    var vol = a * c * e;
    var area = 2 * (a * c + c * e + e * a);
    return { vol: vol, area: area, info: b };
  }

  function drawPrism(tag, b, cx, yBase, fills, stroke) {
    var fw = r1(b.w * SCALE);
    var fh = r1(b.h * SCALE);
    var dx = r1(b.d * SCALE * DEPTH_X);
    var dy = r1(b.d * SCALE * DEPTH_Y);
    var totW = fw + dx;
    var x0 = r1(cx - totW / 2);
    var y0 = r1(yBase - fh);

    var pFront = x0 + ',' + y0 + ' ' + r1(x0 + fw) + ',' + y0 + ' ' + r1(x0 + fw) + ',' + yBase + ' ' + x0 + ',' + yBase;
    var pTop = x0 + ',' + y0 + ' ' + r1(x0 + dx) + ',' + r1(y0 + dy) + ' ' + r1(x0 + fw + dx) + ',' + r1(y0 + dy) + ' ' + r1(x0 + fw) + ',' + y0;
    var pSide = r1(x0 + fw) + ',' + y0 + ' ' + r1(x0 + fw + dx) + ',' + r1(y0 + dy) + ' ' + r1(x0 + fw + dx) + ',' + r1(yBase + dy) + ' ' + r1(x0 + fw) + ',' + yBase;

    var s = '<g data-box="' + tag + '" data-dims="' + b.w + ',' + b.h + ',' + b.d + '" data-fw="' + fw + '" data-fh="' + fh + '">';
    s += '<polygon points="' + pTop + '" fill="' + fills[0] + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<polygon points="' + pSide + '" fill="' + fills[1] + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<polygon points="' + pFront + '" fill="' + fills[2] + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '</g>';
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="278" rx="14" fill="#f8fafc"/>';
    s += T(200, 24, 'Hai hộp cùng tỉ lệ cạnh', 'Two boxes at the same scale', { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    // Left: 4x4x4 cube (known V=64, S=96)
    s += drawPrism('left', CUBE, 84, 152, ['#eff6ff', '#bfdbfe', '#dbeafe'], BLUE);
    s += '<text x="84" y="180" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="middle">4 × 4 × 4 cm</text>';
    s += T(84, 206, '96 cm² · 64 cm³', '96 cm² · 64 cm³', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    // Right: 2x2x15 box (known S=128, V hidden as ? to avoid spoiling prediction)
    s += drawPrism('right', BOXES['2x2x15'], 278, 152, ['#fff7ed', '#fed7aa', '#ffedd5'], ORANGE);
    s += '<text x="278" y="180" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">2 × 2 × 15 cm</text>';
    s += T(278, 206, '128 cm² · ? cm³', '128 cm² · ? cm³', { size: 18, weight: 700, fill: ORANGE, anchor: 'middle' });

    s += T(200, 250, 'Tốn nhiều bìa hơn có chứa nhiều hơn?', 'More cardboard = more space inside?', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' });
    return svg(400, 278, s);
  }

  function drawModel(boxId) {
    var cubeM = calcBox(CUBE);
    var selM = calcBox(BOXES[boxId]);
    var s = '<rect width="400" height="444" rx="14" fill="#f8fafc"/>';
    s += T(200, 24, 'So bìa (cm²) và sức chứa (cm³)', 'Compare surface (cm²) & volume (cm³)', { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    // Top half: both boxes drawn at identical scale 9 px/cm
    s += drawPrism('left', CUBE, 84, 160, ['#eff6ff', '#bfdbfe', '#dbeafe'], BLUE);
    s += '<text x="84" y="186" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="middle">4 × 4 × 4</text>';

    s += drawPrism('right', BOXES[boxId], 278, 160, ['#fff7ed', '#fed7aa', '#ffedd5'], ORANGE);
    s += '<text x="278" y="186" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">' + BOXES[boxId].label.replace(' cm', '') + '</text>';

    s += '<line x1="18" y1="204" x2="382" y2="204" stroke="#cbd5e1" stroke-width="2"/>';

    // Bar section 1: Surface area (bìa, max 160 cm² -> 176 px, 1.1 px/cm²)
    var xBar = 122, scaleA = 1.1, scaleV = 2.75;
    s += T(20, 228, 'Bìa (cm²)', 'Area (cm²)', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    var wAC = r1(cubeM.area * scaleA);
    var wAS = r1(selM.area * scaleA);
    s += '<rect data-bar="area-cube" data-val="' + cubeM.area + '" x="' + xBar + '" y="216" width="' + wAC + '" height="18" rx="5" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += '<text x="' + r1(xBar + wAC + 8) + '" y="231" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="start">' + cubeM.area + ' cm²</text>';

    s += '<rect data-bar="area-sel" data-val="' + selM.area + '" x="' + xBar + '" y="246" width="' + wAS + '" height="18" rx="5" fill="#fb923c" stroke="' + ORANGE + '" stroke-width="1.8"/>';
    s += '<text x="' + r1(xBar + wAS + 8) + '" y="261" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="start">' + selM.area + ' cm²</text>';

    // Bar section 2: Volume (chứa, max 64 cm³ -> 176 px, 2.75 px/cm³)
    s += T(20, 316, 'Chứa (cm³)', 'Vol. (cm³)', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    var wVC = r1(cubeM.vol * scaleV);
    var wVS = r1(selM.vol * scaleV);
    s += '<rect data-bar="vol-cube" data-val="' + cubeM.vol + '" x="' + xBar + '" y="304" width="' + wVC + '" height="18" rx="5" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += '<text x="' + r1(xBar + wVC + 8) + '" y="319" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="start">' + cubeM.vol + ' cm³</text>';

    s += '<rect data-bar="vol-sel" data-val="' + selM.vol + '" x="' + xBar + '" y="334" width="' + wVS + '" height="18" rx="5" fill="#fb923c" stroke="' + ORANGE + '" stroke-width="1.8"/>';
    s += '<text x="' + r1(xBar + wVS + 8) + '" y="349" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="start">' + selM.vol + ' cm³</text>';

    // Bottom summary line
    var dA = selM.area - cubeM.area, dV = selM.vol - cubeM.vol;
    var sumVi, sumEn, sumCol;
    if (dA === 0 && dV === 0) {
      sumVi = 'Cùng lập phương: bìa bằng, chứa bằng';
      sumEn = 'Same cube: equal area, equal volume';
      sumCol = GREEN;
    } else if (dV === 0) {
      sumVi = 'Bìa nhiều hơn ' + dA + ' cm² · chứa bằng nhau!';
      sumEn = dA + ' cm² more area · same volume!';
      sumCol = ORANGE;
    } else if (dA > 0 && dV < 0) {
      sumVi = 'Bìa +' + dA + ' cm² · chứa ít hơn ' + (-dV) + ' cm³!';
      sumEn = '+' + dA + ' cm² area · ' + (-dV) + ' cm³ less volume!';
      sumCol = ORANGE;
    } else {
      sumVi = 'Bìa ít hơn ' + (-dA) + ' cm² · chứa ít hơn ' + (-dV) + ' cm³';
      sumEn = (-dA) + ' cm² less area · ' + (-dV) + ' cm³ less volume';
      sumCol = BLUE;
    }
    s += T(200, 398, sumVi, sumEn, { size: 18, weight: 800, fill: sumCol, anchor: 'middle' });

    return svg(400, 444, s);
  }

  KL.labs.define({
    id: 'm7-box-surface',
    lesson: 'm7-prisms',
    skill: 'box-cube',
    minutes: [1, 3, 2],
    use: B('So hình lập phương 4 × 4 × 4 cm với các hình hộp chữ nhật khác nhau để thấy diện tích toàn phần (bìa) và thể tích (sức chứa) là hai đại lượng khác nhau.',
      'Compare a 4 × 4 × 4 cm cube with different rectangular boxes to see that total surface area and volume are different quantities.'),
    hero: {
      tag: B('Diện tích bìa và thể tích', 'Surface area vs volume'),
      question: B('Hộp tốn nhiều bìa hơn thì chứa được nhiều hơn?',
        'Does a box using more cardboard hold more inside?'),
      lead: B('Đổi hình dáng hộp bên phải để so diện tích toàn phần (bìa) và thể tích (chứa) với hộp lập phương 4 × 4 × 4 cm.',
        'Change the box on the right to compare its surface area and volume against a 4 × 4 × 4 cm cube.')
    },
    base: {
      text: B('Hộp lập phương cạnh 4 cm có thể tích 64 cm³ và diện tích toàn phần 96 cm². Hộp dài 2 × 2 × 15 cm tốn 128 cm² bìa. Hùng nói: "Hộp dài tốn nhiều bìa hơn nên chắc chắn chứa được nhiều hơn hộp lập phương."',
        'A 4 cm cube has volume 64 cm³ and total surface area 96 cm². A long 2 × 2 × 15 cm box uses 128 cm² of cardboard. Hung says: "The long box uses more cardboard, so it definitely holds more than the cube."'),
      draw: drawBase,
      alt: B('Bên trái là hộp lập phương 4 × 4 × 4 cm (96 cm² bìa, 64 cm³); bên phải là hộp dài 2 × 2 × 15 cm (128 cm² bìa, thể tích để dấu hỏi).',
        'Left: 4 × 4 × 4 cm cube (96 cm² area, 64 cm³); right: 2 × 2 × 15 cm box (128 cm² area, volume marked ?).')
    },
    predict: {
      question: B('Câu nói của Hùng ("Hộp dài chứa được nhiều hơn hộp lập phương") thế nào?',
        'What do you think of Hung’s claim ("The long box holds more than the cube")?'),
      options: [
        B('Sai, hộp dài chứa ít hơn hộp lập phương', 'Wrong, the long box holds less than the cube'),
        B('Đúng, hộp dài chứa nhiều hơn hộp lập phương', 'Right, the long box holds more than the cube'),
        B('Sai, hai hộp chứa bằng nhau', 'Wrong, both boxes hold the same volume')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn hộp bên phải để so với lập phương 4 × 4 × 4 cm', 'Choose the right-hand box to compare with the 4 × 4 × 4 cm cube'),
      keep: B('Giữ nguyên hộp lập phương 4 × 4 × 4 cm bên trái (bìa 96 cm², chứa 64 cm³) và cùng tỉ lệ vẽ cho cả hai hộp.',
        'Keep the 4 × 4 × 4 cm cube on the left (96 cm² area, 64 cm³ volume) and one scale for both boxes.'),
      controls: [
        {
          id: 'box', kind: 'choice',
          label: B('Kích thước hộp bên phải', 'Right-hand box dimensions'),
          values: ['4x4x4', '2x4x8', '1x8x8', '2x2x15', '3x4x5'], start: '2x2x15',
          text: function (id) { return B(BOXES[id].label, BOXES[id].label); },
          spec: {
            change: B('ba kích thước dài × rộng × cao của hộp bên phải', 'length × width × height of the right-hand box'),
            unit: B('cm', 'cm'),
            range: B('5 hộp: 4×4×4, 2×4×8, 1×8×8, 2×2×15, 3×4×5 cm', '5 boxes: 4×4×4, 2×4×8, 1×8×8, 2×2×15, 3×4×5 cm'),
            keep: B('hộp lập phương 4 × 4 × 4 cm bên trái và cùng một tỉ lệ vẽ', 'the 4 × 4 × 4 cm cube on the left and one drawing scale'),
            rule: B('thể tích bằng tích ba cạnh (cm³), diện tích toàn phần bằng tổng diện tích sáu mặt (cm²); tốn nhiều bìa hơn không bảo đảm chứa nhiều hơn', 'volume is the product of three edges (cm³), surface area is the sum of six faces (cm²); more cardboard does not guarantee more volume')
          }
        }
      ],
      draw: function (v) { return drawModel(v.box); },
      alt: function (v) {
        var m = calcBox(BOXES[v.box]);
        return B('Lập phương 4 × 4 × 4 cm (bìa 96 cm², chứa 64 cm³) đặt cạnh hộp ' + BOXES[v.box].label + ' (bìa ' + m.area + ' cm², chứa ' + m.vol + ' cm³).',
          '4 × 4 × 4 cm cube (96 cm² area, 64 cm³) beside a ' + BOXES[v.box].label + ' box (' + m.area + ' cm² area, ' + m.vol + ' cm³).');
      },
      readout: function (v) {
        var m = calcBox(BOXES[v.box]);
        var dA = m.area - 96, dV = m.vol - 64;
        var aCmpVi = dA === 0 ? 'bằng lập phương' : (dA > 0 ? 'nhiều hơn ' + dA + ' cm²' : 'ít hơn ' + (-dA) + ' cm²');
        var vCmpVi = dV === 0 ? 'bằng lập phương' : (dV > 0 ? 'nhiều hơn ' + dV + ' cm³' : 'ít hơn ' + (-dV) + ' cm³');
        var aCmpEn = dA === 0 ? 'equal to cube' : (dA > 0 ? dA + ' cm² more' : (-dA) + ' cm² less');
        var vCmpEn = dV === 0 ? 'equal to cube' : (dV > 0 ? dV + ' cm³ more' : (-dV) + ' cm³ less');

        var line1 = B('Hộp ' + BOXES[v.box].label + ': bìa ' + m.area + ' cm² (' + aCmpVi + ') · chứa ' + m.vol + ' cm³ (' + vCmpVi + ').',
          'Box ' + BOXES[v.box].label + ': surface ' + m.area + ' cm² (' + aCmpEn + ') · volume ' + m.vol + ' cm³ (' + vCmpEn + ').');
        var line2;
        if (dA === 0 && dV === 0) {
          line2 = B('Hai hộp lập phương giống hệt nhau nên diện tích bìa và thể tích đều bằng nhau.',
            'Both boxes are identical cubes, so surface area and volume are equal.');
        } else if (dV === 0) {
          line2 = B('Hai hộp chứa bằng nhau (64 cm³), nhưng hộp dẹt hay dài tốn nhiều bìa hơn lập phương.',
            'Both hold the same volume (64 cm³), yet the flatter or longer box uses more cardboard than the cube.');
        } else if (dA > 0 && dV < 0) {
          line2 = B('Hộp dài tốn nhiều bìa hơn hẳn (128 > 96 cm²) nhưng lại chứa ít hơn (60 < 64 cm³).',
            'The long box uses much more cardboard (128 > 96 cm²) yet holds less inside (60 < 64 cm³).');
        } else {
          line2 = B('Hộp 3 × 4 × 5 cm vừa tốn ít bìa hơn (94 < 96 cm²) vừa chứa ít hơn (60 < 64 cm³).',
            'The 3 × 4 × 5 cm box uses slightly less cardboard (94 < 96 cm²) and also holds less (60 < 64 cm³).');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Diện tích bìa và thể tích là hai đại lượng khác nhau', 'Surface area and volume are different quantities'),
      lines: [
        B('Diện tích toàn phần đo lượng bìa bọc ngoài (cm²), còn thể tích đo sức chứa bên trong (cm³). Biết một đại lượng chưa suy ra được đại lượng kia.',
          'Total surface area measures the outer cardboard (cm²), while volume measures the space inside (cm³). Knowing one does not determine the other.'),
        B('Trong các hộp cùng thể tích 64 cm³ ở bảng (4×4×4, 2×4×8, 1×8×8), hộp càng gần lập phương thì càng tốn ít bìa (96 < 112 < 160 cm²).',
          'Among the 64 cm³ boxes in the table (4×4×4, 2×4×8, 1×8×8), the closer a box is to a cube, the less cardboard it uses (96 < 112 < 160 cm²).'),
        B('Ngoài đời, hộp sữa hay thùng giấy thường được làm gần vuông vức để tốn ít bìa mà vẫn chứa được nhiều.',
          'In everyday packaging, milk cartons and shipping boxes are often made blocky to save cardboard for a given volume.')
      ],
      limit: B('Các phép tính trên bỏ qua bề dày bìa và phần gấp mép. Ngoài đời, hình dáng hộp còn tùy mục đích như dễ cầm tay, dễ xếp gọn lên kệ hay dễ đóng gói.',
        'These calculations ignore cardboard thickness and glue flaps. Real boxes also balance grip, shelf stacking, and packing needs.')
    },
    transfer: [
      {
        id: 'xp-bs-calc',
        question: B('Một chiếc hộp hình hộp chữ nhật có kích thước 3 × 3 × 6 cm. Thể tích và diện tích toàn phần của hộp là bao nhiêu?',
          'A rectangular box measures 3 × 3 × 6 cm. What are its volume and total surface area?'),
        options: [
          { text: B('54 cm³ và 90 cm²', '54 cm³ and 90 cm²') },
          { text: B('54 cm³ và 45 cm²', '54 cm³ and 45 cm²'),
            hint: B('Thể tích đúng rồi, nhưng hình hộp chữ nhật có 6 mặt gồm 3 cặp mặt đối diện nhau. Con kiểm tra lại xem đã nhân 2 chưa.',
              'The volume is right, but a box has 6 faces in 3 opposite pairs. Check whether you doubled the three-face sum.') },
          { text: B('12 cm³ và 90 cm²', '12 cm³ and 90 cm²'),
            hint: B('Diện tích toàn phần đúng rồi, nhưng thể tích tính bằng tích ba kích thước chứ không cộng ba cạnh lại.',
              'The surface area is right, but volume multiplies the three edges rather than adding them.') },
          { text: B('90 cm³ và 54 cm²', '90 cm³ and 54 cm²'),
            hint: B('Con vừa đổi chỗ hai đại lượng. Hãy kiểm tra lại xem đơn vị cm³ ứng với thể tích hay diện tích toàn phần.',
              'You swapped the two quantities. Check which number belongs to volume (cm³) and which to surface area (cm²).') }
        ],
        correct: 0,
        proof: B('Thể tích V = 3 × 3 × 6 = 54 cm³. Diện tích toàn phần Stp = 2 × (3×3 + 3×6 + 3×6) = 2 × 45 = 90 cm².',
          'Volume V = 3 × 3 × 6 = 54 cm³. Total surface area S = 2 × (3×3 + 3×6 + 3×6) = 2 × 45 = 90 cm².')
      },
      {
        id: 'xp-bs-error',
        question: B('Lan nói: "Hộp 1 × 8 × 8 cm tốn 160 cm² bìa, gần gấp đôi hộp lập phương 4 × 4 × 4 cm, nên chứa gần gấp đôi." Nhận xét nào đúng?',
          'Lan says: "The 1 × 8 × 8 cm box uses 160 cm² of cardboard, nearly twice the 4 × 4 × 4 cm cube, so it holds nearly twice as much." Which statement is right?'),
        options: [
          { text: B('Sai, hai hộp đều chứa 64 cm³', 'Wrong, both boxes hold 64 cm³') },
          { text: B('Đúng, tốn 160 cm² bìa thì chứa hơn 120 cm³', 'Right, using 160 cm² of cardboard means holding over 120 cm³'),
            hint: B('Con hãy tính trực tiếp thể tích từng hộp bằng tích ba cạnh thay vì suy từ diện tích bìa.',
              'Compute each box’s volume directly by multiplying its three edges instead of guessing from surface area.') },
          { text: B('Sai, hộp 1 × 8 × 8 cm chứa 128 cm³ lớn hơn 64 cm³', 'Wrong, the 1 × 8 × 8 cm box holds 128 cm³, more than 64 cm³'),
            hint: B('Con kiểm tra lại tích ba kích thước của hộp 1 × 8 × 8 cm xem bằng bao nhiêu.',
              'Recheck the product of the three dimensions of the 1 × 8 × 8 cm box.') },
          { text: B('Đúng, hai hộp có cùng diện tích toàn phần 96 cm²', 'Right, both boxes share the same surface area of 96 cm²'),
            hint: B('Đề đã cho rõ hộp 1 × 8 × 8 tốn 160 cm² bìa, khác 96 cm² của lập phương. Con tính lại thể tích mỗi hộp nhé.',
              'The prompt already states 1 × 8 × 8 uses 160 cm², not 96 cm². Compute both volumes instead.') }
        ],
        correct: 0,
        proof: B('Thể tích hộp 1 × 8 × 8 cm là 1 × 8 × 8 = 64 cm³, bằng đúng thể tích hộp lập phương 4 × 4 × 4 = 64 cm³.',
          'The 1 × 8 × 8 cm box has volume 1 × 8 × 8 = 64 cm³, equal to the 4 × 4 × 4 = 64 cm³ cube.')
      },
      {
        id: 'xp-bs-when',
        question: B('Trường hợp nào một hộp tốn nhiều bìa hơn chắc chắn chứa được nhiều hơn hộp kia?',
          'In which case does a box using more cardboard definitely hold more than another box?'),
        options: [
          { text: B('Khi mọi cạnh của hộp ấy đều dài gấp cùng một số lần lớn hơn một so với hộp kia', 'When every edge of that box is scaled up by the same factor over the other box') },
          { text: B('Khi hộp ấy có một cạnh dài hơn các cạnh của hộp kia', 'When it has one edge longer than the other box’s edges'),
            hint: B('Thử nhìn hộp 2 × 2 × 15 cm ở mô hình: cạnh 15 cm dài hơn hẳn 4 cm nhưng thể tích của nó thế nào?',
              'Look at the 2 × 2 × 15 cm box in the model: 15 cm is far longer than 4 cm, yet how does its volume compare?') },
          { text: B('Khi hộp ấy có một mặt rộng hơn mặt của hộp kia', 'When it has one face wider than a face of the other box'),
            hint: B('Hộp 1 × 8 × 8 cm có mặt 8 × 8 cm rộng gấp 4 lần mặt 4 × 4 cm, nhưng thể tích của nó có lớn hơn không?',
              'The 1 × 8 × 8 cm box has an 8 × 8 cm face four times the 4 × 4 cm face, yet is its volume larger?') },
          { text: B('Khi vỏ hộp ấy làm bằng loại bìa dày và nặng hơn', 'When its walls are made of thicker, heavier cardboard'),
            hint: B('Bìa dày hay nặng hơn có làm tăng khoảng trống chứa đồ bên trong lòng hộp không?',
              'Does thicker or heavier cardboard increase the empty space inside the box?') }
        ],
        correct: 0,
        proof: B('Nếu mọi cạnh tăng gấp k lần (k > 1) thì diện tích toàn phần tăng gấp k² lần và thể tích tăng gấp k³ lần, nên chắc chắn vừa tốn nhiều bìa hơn vừa chứa nhiều hơn (ví dụ lập phương cạnh 8 cm có bìa 384 cm², chứa 512 cm³, đều lớn hơn lập phương cạnh 4 cm).',
          'Scaling every edge by k > 1 multiplies surface area by k² and volume by k³, guaranteeing both more cardboard and more volume (e.g., an 8 cm cube has 384 cm² area and 512 cm³ volume, both greater than a 4 cm cube).')
      }
    ],
    done: B('Diện tích toàn phần (bìa) và thể tích (sức chứa) là hai đại lượng khác nhau nên tốn nhiều bìa hơn không bảo đảm chứa nhiều hơn. Khi mọi cạnh của hộp này dài gấp cùng một số lần (lớn hơn 1) các cạnh hộp kia thì hộp đó chắc chắn vừa tốn nhiều bìa hơn vừa chứa nhiều hơn.',
      'Surface area and volume are different quantities, so using more cardboard does not guarantee holding more. Scaling all edges by the same factor (> 1) guarantees both more cardboard and more volume.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

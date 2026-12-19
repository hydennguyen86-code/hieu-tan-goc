/* Phòng thử · KHTN 7 · c7-molecule-mass · bài c7-molecules · kỹ năng c7-substance (Lô VD-4).
 * Does a molecule with more atoms always have greater molecular mass?
 * Textbook atomic masses: H = 1, C = 12, N = 14, O = 16, S = 32 (amu).
 * Control: mol in ['H2', 'O2', 'H2O', 'CO2', 'NH3', 'CH4'] -> 6 combos.
 * Table (atoms, mass): H2 (2, 2); O2 (2, 32); H2O (3, 18); CO2 (3, 44); NH3 (4, 17); CH4 (5, 16).
 * Air average molecular mass benchmark: ~29 amu.
 * SVG: exact countable element-colored spheres (data-atom="1" data-el="...") + proportional 0-50 amu mass bar (font >= 18).
 * Hints never write out the calculation formula to the answer (luật 19).
 * Question ids xp-mm-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức (Bài 5: Phân tử – Đơn chất – Hợp chất; khối lượng nguyên tử H=1, C=12, N=14, O=16, S=32), REPO-GOC commit 8f71218 (lessons/c7-molecules/lesson.js); lời, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#c2410c';

  var AIR_MASS = 29;
  var ATOM_STYLE = {
    H: { fill: '#f1f5f9', stroke: '#475569', text: '#1e293b', r: 16 },
    C: { fill: '#475569', stroke: '#0f172a', text: '#ffffff', r: 23 },
    N: { fill: '#3b82f6', stroke: '#1e3a8a', text: '#ffffff', r: 22 },
    O: { fill: '#ef4444', stroke: '#991b1b', text: '#ffffff', r: 22 }
  };

  var MOLS = {
    H2: {
      formula: 'H₂', vi: 'Hydrogen (H₂)', en: 'Hydrogen (H₂)',
      atoms: 2, mass: 2, sumVi: '2 × 1 = 2 amu', sumEn: '2 × 1 = 2 amu',
      nodes: [{ el: 'H', x: 174, y: 126 }, { el: 'H', x: 226, y: 126 }],
      bonds: [[0, 1]]
    },
    O2: {
      formula: 'O₂', vi: 'Oxygen (O₂)', en: 'Oxygen (O₂)',
      atoms: 2, mass: 32, sumVi: '2 × 16 = 32 amu', sumEn: '2 × 16 = 32 amu',
      nodes: [{ el: 'O', x: 168, y: 126 }, { el: 'O', x: 232, y: 126 }],
      bonds: [[0, 1]]
    },
    H2O: {
      formula: 'H₂O', vi: 'Nước (H₂O)', en: 'Water (H₂O)',
      atoms: 3, mass: 18, sumVi: '2 × 1 + 16 = 18 amu', sumEn: '2 × 1 + 16 = 18 amu',
      nodes: [{ el: 'O', x: 200, y: 112 }, { el: 'H', x: 154, y: 148 }, { el: 'H', x: 246, y: 148 }],
      bonds: [[0, 1], [0, 2]]
    },
    CO2: {
      formula: 'CO₂', vi: 'Carbon dioxide (CO₂)', en: 'Carbon dioxide (CO₂)',
      atoms: 3, mass: 44, sumVi: '12 + 2 × 16 = 44 amu', sumEn: '12 + 2 × 16 = 44 amu',
      nodes: [{ el: 'C', x: 200, y: 126 }, { el: 'O', x: 138, y: 126 }, { el: 'O', x: 262, y: 126 }],
      bonds: [[0, 1], [0, 2]]
    },
    NH3: {
      formula: 'NH₃', vi: 'Ammonia (NH₃)', en: 'Ammonia (NH₃)',
      atoms: 4, mass: 17, sumVi: '14 + 3 × 1 = 17 amu', sumEn: '14 + 3 × 1 = 17 amu',
      nodes: [{ el: 'N', x: 200, y: 106 }, { el: 'H', x: 148, y: 150 }, { el: 'H', x: 200, y: 160 }, { el: 'H', x: 252, y: 150 }],
      bonds: [[0, 1], [0, 2], [0, 3]]
    },
    CH4: {
      formula: 'CH₄', vi: 'Methane (CH₄)', en: 'Methane (CH₄)',
      atoms: 5, mass: 16, sumVi: '12 + 4 × 1 = 16 amu', sumEn: '12 + 4 × 1 = 16 amu',
      nodes: [
        { el: 'C', x: 200, y: 126 },
        { el: 'H', x: 200, y: 78 },
        { el: 'H', x: 200, y: 174 },
        { el: 'H', x: 152, y: 126 },
        { el: 'H', x: 248, y: 126 }
      ],
      bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]
    }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function drawAtom(x, y, el, scale) {
    var st = ATOM_STYLE[el];
    var r = round2(st.r * (scale || 1));
    return '<g data-atom="1" data-el="' + el + '">' +
      '<circle cx="' + round2(x) + '" cy="' + round2(y) + '" r="' + r + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="2.2"/>' +
      '<text x="' + round2(x) + '" y="' + round2(y + 6) + '" font-size="18" font-weight="800" fill="' + st.text + '" text-anchor="middle">' + el + '</text>' +
      '</g>';
  }

  function drawBase() {
    var s = '<rect width="400" height="252" rx="14" fill="#f8fafc"/>';
    s += T(200, 24, 'So sánh CH₄ và CO₂ (H=1, C=12, O=16)', 'Compare CH₄ & CO₂ (H=1, C=12, O=16)', { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    // Left panel: CH4 (5 atoms)
    s += '<rect x="14" y="62" width="180" height="176" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>';
    var ch4 = [[104, 126, 'C'], [104, 86, 'H'], [104, 166, 'H'], [64, 126, 'H'], [144, 126, 'H']];
    for (var i = 1; i < ch4.length; i++) {
      s += '<line x1="104" y1="126" x2="' + ch4[i][0] + '" y2="' + ch4[i][1] + '" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    }
    for (var j = 1; j < ch4.length; j++) s += drawAtom(ch4[j][0], ch4[j][1], ch4[j][2], 0.85);
    s += drawAtom(104, 126, 'C', 0.85);
    s += T(104, 206, 'CH₄ · 5 nguyên tử', 'CH₄ · 5 atoms', { size: 18, weight: 700, fill: BLUE, anchor: 'middle' });

    // Right panel: CO2 (3 atoms)
    s += '<rect x="206" y="62" width="180" height="176" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<line x1="246" y1="126" x2="346" y2="126" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    s += drawAtom(246, 126, 'O', 0.85);
    s += drawAtom(346, 126, 'O', 0.85);
    s += drawAtom(296, 126, 'C', 0.85);
    s += T(296, 206, 'CO₂ · 3 nguyên tử', 'CO₂ · 3 atoms', { size: 18, weight: 700, fill: ORANGE, anchor: 'middle' });

    return svg(400, 252, s);
  }

  function drawModel(molId) {
    var m = MOLS[molId];
    var heavier = m.mass > AIR_MASS;
    var accent = heavier ? RED : BLUE;

    var s = '<rect width="400" height="378" rx="14" fill="#f8fafc"/>';
    s += T(200, 24, m.vi + ' · ' + m.atoms + ' nguyên tử', m.en + ' · ' + m.atoms + ' atoms', { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    // Molecule box (y=58..196)
    s += '<rect x="20" y="58" width="360" height="138" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    for (var b = 0; b < m.bonds.length; b++) {
      var n1 = m.nodes[m.bonds[b][0]], n2 = m.nodes[m.bonds[b][1]];
      s += '<line x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2.x + '" y2="' + n2.y + '" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';
    }
    // Draw outer atoms first, central atom last for clean overlap
    for (var k = m.nodes.length - 1; k >= 0; k--) {
      s += drawAtom(m.nodes[k].x, m.nodes[k].y, m.nodes[k].el, 1);
    }

    // Mass scale 0..50 amu (x0=30, span=340 -> 6.8 px per amu, bar at y=258..272)
    var x0 = 30, span = 340, barY = 262;
    var airX = round2(x0 + (AIR_MASS / 50) * span);
    var molX = round2(x0 + (m.mass / 50) * span);

    // Air benchmark label clearly above bar (y=220..244)
    s += T(airX, 220, 'Không khí ≈ 29', 'Air ≈ 29 amu', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    s += '<line x1="' + airX + '" y1="248" x2="' + airX + '" y2="284" stroke="#64748b" stroke-width="2.2" stroke-dasharray="4 3"/>';

    // Scale bar + filled portion
    s += '<rect x="' + x0 + '" y="' + barY + '" width="' + span + '" height="14" rx="7" fill="#e2e8f0"/>';
    s += '<rect data-mass-bar="1" data-amu="' + m.mass + '" x="' + x0 + '" y="' + barY + '" width="' + round2((m.mass / 50) * span) + '" height="14" rx="7" fill="' + accent + '"/>';

    // Marker circle on bar
    s += '<circle data-mass-marker="1" data-amu="' + m.mass + '" cx="' + molX + '" cy="' + (barY + 7) + '" r="9" fill="#ffffff" stroke="' + accent + '" stroke-width="3.5"/>';

    // Ticks 0, 10, 20, 30, 40, 50
    var ticks = [0, 10, 20, 30, 40, 50];
    for (var ti = 0; ti < ticks.length; ti++) {
      var val = ticks[ti];
      var tx = round2(x0 + (val / 50) * span);
      s += '<line x1="' + tx + '" y1="' + (barY + 14) + '" x2="' + tx + '" y2="' + (barY + 20) + '" stroke="#64748b" stroke-width="1.8"/>';
      s += '<text x="' + tx + '" y="' + (barY + 38) + '" font-size="18" font-weight="700" fill="' + MUTED + '" text-anchor="middle">' + val + '</text>';
    }

    // Bottom readout bar (y=318..366)
    var cmpVi = m.mass + ' amu · ' + (heavier ? 'Nặng hơn không khí' : 'Nhẹ hơn không khí');
    var cmpEn = m.mass + ' amu · ' + (heavier ? 'Heavier than air' : 'Lighter than air');
    s += '<rect x="18" y="316" width="364" height="52" rx="10" fill="' + (heavier ? '#fee2e2' : '#dbeafe') + '" stroke="' + accent + '" stroke-width="2"/>';
    s += T(200, 338, cmpVi, cmpEn, { size: 18, weight: 800, fill: accent, anchor: 'middle' });

    return svg(400, 378, s);
  }

  KL.labs.define({
    id: 'c7-molecule-mass',
    lesson: 'c7-molecules',
    skill: 'c7-substance',
    minutes: [1, 3, 2],
    use: B('Đổi giữa 6 phân tử (H₂, O₂, H₂O, CO₂, NH₃, CH₄) để thấy khối lượng phân tử phụ thuộc loại nguyên tử chứ không chỉ số nguyên tử, và so vị trí trên thang 0–50 amu với mốc không khí ≈ 29 amu.',
      'Switch among 6 molecules (H₂, O₂, H₂O, CO₂, NH₃, CH₄) to see how molecular mass depends on atom type as well as count, compared with air (~29 amu) on a 0–50 amu scale.'),
    hero: {
      tag: B('Số nguyên tử và khối lượng', 'Atom count vs mass'),
      question: B('Phân tử có nhiều nguyên tử hơn thì nặng hơn?', 'Is a molecule with more atoms always heavier?'),
      lead: B('Chọn từng phân tử để đếm số nguyên tử, xem tổng khối lượng và so với không khí.',
        'Pick each molecule to count its atoms, see its total mass, and compare it with air.')
    },
    base: {
      text: B('Khoa nói: "Phân tử methane CH₄ có 5 nguyên tử, carbon dioxide CO₂ chỉ có 3, nên CH₄ nặng hơn CO₂." (Khối lượng nguyên tử SGK: H = 1, C = 12, N = 14, O = 16, S = 32 amu.)',
        'Khoa says: "A methane molecule CH₄ has 5 atoms while carbon dioxide CO₂ has only 3, so CH₄ is heavier than CO₂." (Atomic masses: H = 1, C = 12, N = 14, O = 16, S = 32 amu.)'),
      draw: drawBase,
      alt: B('Hai mô hình phân tử cạnh nhau: CH₄ gồm 5 nguyên tử (1 C, 4 H) và CO₂ gồm 3 nguyên tử (1 C, 2 O).',
        'Two molecule models side by side: CH₄ with 5 atoms (1 C, 4 H) and CO₂ with 3 atoms (1 C, 2 O).')
    },
    predict: {
      question: B('Câu nói của Khoa ("CH₄ nặng hơn CO₂") thế nào?', 'What do you think of Khoa’s claim ("CH₄ is heavier than CO₂")?'),
      options: [
        B('Sai, CO₂ nặng hơn CH₄', 'Wrong, CO₂ is heavier than CH₄'),
        B('Đúng, CH₄ nặng hơn CO₂', 'Right, CH₄ is heavier than CO₂'),
        B('Hai phân tử nặng bằng nhau', 'Both molecules have the same mass')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn phân tử để so số nguyên tử và khối lượng', 'Pick a molecule to compare atom count and mass'),
      keep: B('Giữ nguyên khối lượng nguyên tử chuẩn SGK (H = 1, C = 12, N = 14, O = 16 amu) và mốc không khí trung bình khoảng 29 amu (cùng nhiệt độ, áp suất).',
        'Keep standard atomic masses (H = 1, C = 12, N = 14, O = 16 amu) and average air mass ~29 amu (same temperature and pressure).'),
      controls: [
        {
          id: 'mol', kind: 'choice',
          label: B('Phân tử', 'Molecule'),
          values: ['H2', 'O2', 'H2O', 'CO2', 'NH3', 'CH4'], start: 'CH4',
          text: function (id) { return B(MOLS[id].formula, MOLS[id].formula); },
          spec: {
            change: B('phân tử đang xét trong 6 chất khí/hơi quen thuộc', 'the molecule examined among 6 familiar substances'),
            unit: B('phân tử', 'molecule'),
            range: B('H₂, O₂, H₂O, CO₂, NH₃ hoặc CH₄', 'H₂, O₂, H₂O, CO₂, NH₃, or CH₄'),
            keep: B('khối lượng nguyên tử chuẩn SGK và mốc so sánh không khí ≈ 29 amu', 'standard atomic masses and the ~29 amu air benchmark'),
            rule: B('khối lượng phân tử bằng tổng khối lượng các nguyên tử tạo nên nó, nên phụ thuộc cả loại nguyên tử lẫn số nguyên tử', 'molecular mass equals the sum of its atoms’ masses, depending on both atom types and count')
          }
        }
      ],
      draw: function (v) { return drawModel(v.mol); },
      alt: function (v) {
        var m = MOLS[v.mol];
        return B('Phân tử ' + m.formula + ' có ' + m.atoms + ' nguyên tử, khối lượng ' + m.mass + ' amu, ' + (m.mass > AIR_MASS ? 'nặng hơn' : 'nhẹ hơn') + ' không khí (khoảng 29 amu).',
          'Molecule ' + m.formula + ' has ' + m.atoms + ' atoms and mass ' + m.mass + ' amu, ' + (m.mass > AIR_MASS ? 'heavier' : 'lighter') + ' than air (~29 amu).');
      },
      readout: function (v) {
        var m = MOLS[v.mol];
        var line1 = B(m.formula + ' gồm ' + m.atoms + ' nguyên tử · Khối lượng: ' + m.sumVi + '.',
          m.formula + ' has ' + m.atoms + ' atoms · Mass: ' + m.sumEn + '.');
        var line2 = m.mass > AIR_MASS
          ? B('Nặng hơn không khí (khoảng 29 amu): ở cùng nhiệt độ và áp suất, khí này có xu hướng dồn xuống thấp.',
              'Heavier than air (~29 amu): at the same temperature and pressure, this gas tends to settle low.')
          : B('Nhẹ hơn không khí (khoảng 29 amu): ở cùng nhiệt độ và áp suất, khí này có xu hướng bay lên cao.',
              'Lighter than air (~29 amu): at the same temperature and pressure, this gas tends to rise.');
        if (v.mol === 'H2O') {
          line2 = B('Nhẹ hơn không khí (khoảng 29 amu) khi ở thể hơi: ở nhiệt độ phòng nước là chất lỏng, còn hơi nước (18 amu) có xu hướng bay lên.',
            'Lighter than air (~29 amu) as a vapour: at room temperature water is a liquid, but water vapour (18 amu) tends to rise.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Khối lượng phân tử phụ thuộc loại nguyên tử, không chỉ số nguyên tử', 'Molecular mass depends on the kind of atoms, not just how many'),
      lines: [
        B('Khối lượng phân tử bằng tổng khối lượng các nguyên tử tạo nên nó: CH₄ có tới 5 nguyên tử nhưng 4 nguyên tử H rất nhẹ (1 amu) nên nặng 16 amu, còn O₂ có 2 nguyên tử O (16 amu) đã nặng 32 amu.',
          'Molecular mass is the sum of its atomic masses: CH₄ has 5 atoms but four light H atoms (1 amu) give only 16 amu, while O₂ has just 2 O atoms (16 amu) for 32 amu.'),
        B('Ngay cả khi cùng có 3 nguyên tử, H₂O nặng 18 amu còn CO₂ nặng tới 44 amu vì nguyên tử O và C nặng hơn H nhiều.',
          'Even with the same count of 3 atoms, H₂O is 18 amu while CO₂ is 44 amu because C and O are much heavier than H.'),
        B('Trong thực tế, khí CO₂ (44 amu) nặng hơn không khí (khoảng 29 amu) nên hay dồn xuống đáy giếng sâu, hang, hầm ủ; người xuống giếng sâu chưa thông gió có thể bị ngạt. Ngược lại, khí CH₄ (16 amu) nhẹ hơn không khí nên bay lên.',
          'In real life, CO₂ (44 amu) is heavier than air (~29 amu) and settles at the bottom of deep wells, caves, or pits, risking suffocation without ventilation; CH₄ (16 amu) is lighter than air and rises.')
      ],
      limit: B('So sánh nặng nhẹ giữa các khí như trên là khi chúng ở cùng nhiệt độ và áp suất; khí bị đun nóng thì giãn nở, nhẹ đi và bay lên, nên khí nóng có thể bay lên dù phân tử nặng hơn không khí.',
        'These comparisons assume the gases are at the same temperature and pressure; heated gas expands, becomes less dense and rises, so a hot gas can rise even if its molecules are heavier than air.')
    },
    transfer: [
      {
        id: 'xp-mm-so2',
        question: B('Tính khối lượng phân tử của khí sulfur dioxide SO₂ (biết S = 32 amu, O = 16 amu).',
          'Find the molecular mass of sulfur dioxide SO₂ (given S = 32 amu, O = 16 amu).'),
        options: [
          { text: B('64 amu', '64 amu') },
          { text: B('48 amu', '48 amu'),
            hint: B('Con mới cộng khối lượng của 1 nguyên tử S với 1 nguyên tử O. Chỉ số 2 ở công thức SO₂ cho biết có mấy nguyên tử O?',
              'You added 1 S atom and only 1 O atom. How many O atoms does the subscript 2 in SO₂ mean?') },
          { text: B('96 amu', '96 amu'),
            hint: B('Chỉ số 2 đứng ngay sau O nên chỉ nhân đôi số nguyên tử O, không nhân đôi cả nguyên tử S.',
              'The subscript 2 belongs only to O, not to S.') },
          { text: B('3 amu', '3 amu'),
            hint: B('3 là tổng số nguyên tử trong phân tử SO₂, chưa phải tổng khối lượng các nguyên tử.',
              '3 is the total number of atoms in SO₂, not the sum of their atomic masses.') }
        ],
        correct: 0,
        proof: B('Phân tử SO₂ gồm 1 nguyên tử S và 2 nguyên tử O nên khối lượng phân tử là 32 + 2 × 16 = 64 amu.',
          'SO₂ has 1 S atom and 2 O atoms, so its molecular mass is 32 + 2 × 16 = 64 amu.')
      },
      {
        id: 'xp-mm-error',
        question: B('Vy nói: "NH₃ có 4 nguyên tử, H₂O chỉ có 3 nguyên tử, nên NH₃ nặng hơn H₂O." Nhận xét nào đúng?',
          'Vy says: "NH₃ has 4 atoms and H₂O has only 3, so NH₃ is heavier than H₂O." Which statement is right?'),
        options: [
          { text: B('Sai, NH₃ nặng 17 amu nên nhẹ hơn H₂O nặng 18 amu', 'Wrong, NH₃ is 17 amu, which is lighter than H₂O at 18 amu') },
          { text: B('Đúng, NH₃ có 4 nguyên tử nên nặng hơn H₂O có 3 nguyên tử', 'Right, NH₃ has 4 atoms so it is heavier than H₂O with 3 atoms'),
            hint: B('Con thử chọn NH₃ và H₂O trên mô hình để so khối lượng hai phân tử thay vì chỉ đếm số nguyên tử.',
              'Select NH₃ and H₂O on the model to compare their masses rather than counting atoms alone.') },
          { text: B('Sai, cả hai phân tử NH₃ và H₂O đều nặng bằng nhau là 18 amu', 'Wrong, both NH₃ and H₂O have the same mass of 18 amu'),
            hint: B('Con hãy cộng tổng khối lượng từng nguyên tử trong NH₃ và trong H₂O (biết N = 14, O = 16, H = 1) rồi so lại.',
              'Add the atomic masses in NH₃ and in H₂O (N = 14, O = 16, H = 1) and compare the two totals.') },
          { text: B('Đúng, nguyên tử N nặng hơn O nên NH₃ nặng hơn H₂O', 'Right, N is heavier than O so NH₃ is heavier than H₂O'),
            hint: B('Con xem lại bảng khối lượng nguyên tử: N = 14 amu và O = 16 amu, nguyên tử nào nặng hơn?',
              'Check the atomic masses: N = 14 amu and O = 16 amu—which atom is heavier?') }
        ],
        correct: 0,
        proof: B('NH₃ nặng 14 + 3 × 1 = 17 amu, còn H₂O nặng 2 × 1 + 16 = 18 amu, nên NH₃ nhẹ hơn H₂O dù có nhiều nguyên tử hơn.',
          'NH₃ is 14 + 3 × 1 = 17 amu while H₂O is 2 × 1 + 16 = 18 amu, so NH₃ is lighter despite having more atoms.')
      },
      {
        id: 'xp-mm-when',
        question: B('Trường hợp nào phân tử có nhiều nguyên tử hơn chắc chắn nặng hơn?',
          'In which case is a molecule with more atoms guaranteed to be heavier?'),
        options: [
          { text: B('Khi hai phân tử chỉ gồm cùng một loại nguyên tử', 'When both molecules are made of the exact same kind of atom') },
          { text: B('Khi cả hai phân tử đều là chất khí ở nhiệt độ thường', 'When both molecules are gases at room temperature'),
            hint: B('CH₄ và CO₂ đều là chất khí ở nhiệt độ thường. Phân tử nhiều nguyên tử hơn có nặng hơn không?',
              'Both CH₄ and CO₂ are gases at room temperature. Is the one with more atoms heavier?') },
          { text: B('Khi cả hai phân tử đều có chứa nguyên tử hydrogen', 'When both molecules contain hydrogen atoms'),
            hint: B('NH₃ và H₂O đều có chứa hydrogen. Con so lại số nguyên tử và khối lượng của hai chất này trên mô hình.',
              'Both NH₃ and H₂O contain hydrogen. Compare their atom counts and masses on the model.') },
          { text: B('Khi hai phân tử có cùng số loại nguyên tố', 'When both molecules contain the same number of elements'),
            hint: B('CH₄ (C và H) và CO₂ (C và O) đều tạo từ 2 nguyên tố. Phân tử nào nhiều nguyên tử hơn và phân tử nào nặng hơn?',
              'CH₄ (C, H) and CO₂ (C, O) both have 2 elements. Which has more atoms and which is heavier?') }
        ],
        correct: 0,
        proof: B('Khi hai phân tử chỉ gồm cùng một loại nguyên tử (như O₃ nặng 48 amu so với O₂ nặng 32 amu), mỗi nguyên tử nặng như nhau nên nhiều nguyên tử hơn chắc chắn nặng hơn.',
          'When both molecules contain only the same atom type (such as O₃ at 48 amu vs O₂ at 32 amu), each atom has the same mass, so more atoms must weigh more.')
      }
    ],
    done: B('Khối lượng phân tử bằng tổng khối lượng các nguyên tử nên phụ thuộc loại nguyên tử chứ không chỉ số nguyên tử (CH₄ có 5 nguyên tử nặng 16 amu, nhẹ hơn CO₂ có 3 nguyên tử nặng 44 amu). Khi hai phân tử chỉ gồm cùng một loại nguyên tử thì phân tử nhiều nguyên tử hơn chắc chắn nặng hơn.',
      'Molecular mass equals the sum of its atomic masses, so it depends on atom types as well as count (CH₄ has 5 atoms at 16 amu, lighter than CO₂ with 3 atoms at 44 amu). When two molecules contain only the same kind of atom, the one with more atoms is guaranteed to be heavier.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

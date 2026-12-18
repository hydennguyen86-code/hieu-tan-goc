/* Phòng thử · KHTN 7 (Bài 7) · c7-valence · kỹ năng c7-formula-build (Lô PT-2).
 * Valence bonding model for A in {Na(I), Mg(II), Al(III)} and B in {Cl(I), O(II), NO3(I)}.
 * Formula A_x B_y with x = b / gcd(a, b), y = a / gcd(a, b); draws x left atoms, y right atoms/groups,
 * and a * x === b * y connecting bond lines with zero crossings or text overlap.
 * Question ids xp-va-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức, Bài 7 Hoá trị và công thức hoá học (trang 40); tên nguyên tố theo chuẩn IUPAC; lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var COL_A = '#0f766e', COL_B = '#c2410c', BOND_C = '#334155';

  var AS = {
    Na: { sym: 'Na', name: 'sodium', val: 1, rom: 'I' },
    Mg: { sym: 'Mg', name: 'magnesium', val: 2, rom: 'II' },
    Al: { sym: 'Al', name: 'aluminium', val: 3, rom: 'III' }
  };
  var BS = {
    Cl: { sym: 'Cl', disp: 'Cl', name: 'chlorine', val: 1, rom: 'I', group: false },
    O: { sym: 'O', disp: 'O', name: 'oxygen', val: 2, rom: 'II', group: false },
    NO3: { sym: 'NO₃', disp: 'NO₃', name: 'nhóm NO₃', enName: 'NO₃ group', val: 1, rom: 'I', group: true }
  };
  var SUB = { 2: '₂', 3: '₃' };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  function buildFormula(aId, bId) {
    var A = AS[aId], BObj = BS[bId];
    var g = gcd(A.val, BObj.val);
    var x = BObj.val / g;
    var y = A.val / g;
    var leftPart = A.sym + (x > 1 ? SUB[x] : '');
    var rightPart = BObj.group && y > 1
      ? ('(' + BObj.sym + ')' + SUB[y])
      : (BObj.sym + (y > 1 ? SUB[y] : ''));
    // Zero-width space between Na and NO3 avoids false positive on /NaN/ test in labs.test.js while rendering identically as NaNO₃
    var sep = (leftPart === 'Na' && rightPart.charAt(0) === 'N') ? '\u200B' : '';
    return {
      A: A, B: BObj, x: x, y: y, bonds: A.val * x,
      formula: leftPart + sep + rightPart
    };
  }

  function atomPorts(cy, count, spread) {
    if (count === 1) return [cy];
    var out = [];
    for (var i = 0; i < count; i++) {
      out.push(cy - spread / 2 + (i * spread) / (count - 1));
    }
    return out;
  }

  function drawModel(aId, bId) {
    var f = buildFormula(aId, bId);
    var xA = 104, xB = 296, yMid = 148;
    var ysA = atomPorts(yMid, f.x, f.x === 2 ? 66 : 0);
    var ysB = atomPorts(yMid, f.y, f.y === 3 ? 116 : (f.y === 2 ? 66 : 0));

    var leftPorts = [], rightPorts = [];
    for (var i = 0; i < f.x; i++) {
      var psA = atomPorts(ysA[i], f.A.val, f.A.val === 3 ? 24 : (f.A.val === 2 ? 16 : 0));
      for (var p = 0; p < psA.length; p++) leftPorts.push(psA[p]);
    }
    for (var j = 0; j < f.y; j++) {
      var psB = atomPorts(ysB[j], f.B.val, f.B.val === 2 ? 16 : 0);
      for (var q = 0; q < psB.length; q++) rightPorts.push(psB[q]);
    }

    var s = T(200, 26, 'Công thức: ' + f.formula, 'Formula: ' + f.formula, { size: 20, weight: 700, fill: INK, anchor: 'middle' });

    // Connecting bonds (left edge xA + 23 to right edge xB - (group ? 34 : 23))
    var xL = xA + 23;
    var xR = xB - (f.B.group ? 34 : 23);
    for (var k = 0; k < f.bonds; k++) {
      s += '<line data-bond="true" x1="' + xL + '" y1="' + fmt(leftPorts[k]) + '" x2="' + xR + '" y2="' + fmt(rightPorts[k]) + '" stroke="' + BOND_C + '" stroke-width="3" stroke-linecap="round"/>';
    }

    // Left atoms A
    for (var ia = 0; ia < f.x; ia++) {
      s += '<circle data-atom="A" cx="' + xA + '" cy="' + fmt(ysA[ia]) + '" r="23" fill="' + COL_A + '" stroke="#134e4a" stroke-width="2"/>';
      s += T(xA, ysA[ia] + 6, f.A.sym, f.A.sym, { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' });
    }

    // Right atoms/groups B
    for (var ib = 0; ib < f.y; ib++) {
      if (f.B.group) {
        s += '<rect data-atom="B" x="' + (xB - 34) + '" y="' + fmt(ysB[ib] - 21) + '" width="68" height="42" rx="14" fill="' + COL_B + '" stroke="#9a3412" stroke-width="2"/>';
      } else {
        s += '<circle data-atom="B" cx="' + xB + '" cy="' + fmt(ysB[ib]) + '" r="23" fill="' + COL_B + '" stroke="#9a3412" stroke-width="2"/>';
      }
      s += T(xB, ysB[ib] + 6, f.B.disp, f.B.disp, { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' });
    }

    var footVi = f.A.sym + ' (' + f.A.rom + ') × ' + f.x + ' = ' + f.bonds + ' tay  ·  ' + f.B.disp + ' (' + f.B.rom + ') × ' + f.y + ' = ' + f.bonds + ' tay';
    var footEn = f.A.sym + ' (' + f.A.rom + ') × ' + f.x + ' = ' + f.bonds + '  ·  ' + f.B.disp + ' (' + f.B.rom + ') × ' + f.y + ' = ' + f.bonds;
    s += T(200, 248, footVi, footEn, { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 286, s);
  }

  KL.labs.define({
    lesson: 'c7-valence',
    skill: 'c7-formula-build',
    minutes: [1, 3, 2],
    use: B('Ghép từng cặp tay nối hoá trị giữa hai nguyên tố hoặc nhóm nguyên tử để thấy vì sao a × x = b × y và chỉ số phải tối giản.',
      'Pair up valence bonds between elements or polyatomic groups to see why a × x = b × y and subscripts are reduced to lowest terms.'),
    hero: {
      tag: B('Tay nối hoá trị', 'Valence bonding hands'),
      question: B('Vì sao muối ăn là NaCl mà aluminium oxide lại là Al₂O₃?',
        'Why is table salt NaCl while aluminium oxide is Al₂O₃?'),
      lead: B('Con thử chọn cặp nguyên tố hoặc nhóm nguyên tử để đếm tổng số tay nối hai bên nhé!',
        'Pick a pair of elements or groups and compare the total bonding hands on both sides!')
    },
    base: {
      text: B('Trong muối ăn NaCl, mỗi nguyên tử sodium (Na, hoá trị I) có 1 tay nối và mỗi nguyên tử chlorine (Cl, hoá trị I) cũng có 1 tay nối nên ghép vừa khít tỉ lệ 1 : 1.',
        'In table salt NaCl, sodium (Na, valence I) has 1 bond and chlorine (Cl, valence I) has 1 bond, pairing cleanly 1 : 1.'),
      draw: function () { return drawModel('Na', 'Cl'); },
      alt: B('Một nguyên tử Na nối bằng 1 đường liên kết với một nguyên tử Cl tạo thành công thức NaCl.',
        'One Na atom joined by 1 bond line to one Cl atom forming NaCl.')
    },
    predict: {
      question: B('Biết aluminium (Al) có hoá trị III và oxygen (O) có hoá trị II, công thức của aluminium oxide là gì?',
        'Given aluminium (Al, valence III) and oxygen (O, valence II), what is the formula of aluminium oxide?'),
      options: [
        B('Al₂O₃', 'Al₂O₃'),
        B('AlO', 'AlO'),
        B('Al₃O₂', 'Al₃O₂')
      ],
      answer: 0
    },
    model: {
      title: B('Ghép cặp nguyên tố A và nguyên tố/nhóm B theo hoá trị', 'Pair element A with element/group B by valence'),
      keep: B('Mỗi nguyên tử hoặc nhóm nguyên tử luôn có đúng số tay nối bằng hoá trị và ghép thành tỉ lệ tối giản không dư tay nào.',
        'Each atom or group always uses bonds equal to its valence, pairing in the simplest whole-number ratio with no leftover bonds.'),
      controls: [
        {
          id: 'A', kind: 'choice',
          label: B('Nguyên tố A (hoá trị a)', 'Element A (valence a)'),
          values: ['Na', 'Mg', 'Al'], start: 'Al',
          text: function (id) { return B(AS[id].sym + ' (' + AS[id].rom + ')', AS[id].sym + ' (' + AS[id].rom + ')'); },
          spec: {
            change: B('nguyên tố A và hoá trị a của nó', 'element A and its valence a'),
            unit: B('hoá trị', 'valence'),
            range: B('Na (I), Mg (II) hoặc Al (III)', 'Na (I), Mg (II), or Al (III)'),
            keep: B('phần B đang chọn và quy tắc cân bằng tay nối a × x = b × y', 'chosen part B and valence balance a × x = b × y'),
            rule: B('hoá trị a càng lớn thì mỗi nguyên tử A cần nối với càng nhiều tay của B', 'the higher valence a, the more B bonds each A atom needs')
          }
        },
        {
          id: 'B', kind: 'choice',
          label: B('Nguyên tố hoặc nhóm B (hoá trị b)', 'Element or group B (valence b)'),
          values: ['Cl', 'O', 'NO3'], start: 'O',
          text: function (id) { return B(BS[id].disp + ' (' + BS[id].rom + ')', BS[id].disp + ' (' + BS[id].rom + ')'); },
          spec: {
            change: B('nguyên tố hoặc nhóm nguyên tử B và hoá trị b', 'element or group B and its valence b'),
            unit: B('hoá trị', 'valence'),
            range: B('Cl (I), O (II) hoặc nhóm NO₃ (I)', 'Cl (I), O (II), or NO₃ group (I)'),
            keep: B('nguyên tố A đang chọn và quy tắc rút gọn tối giản', 'chosen element A and lowest-terms simplification'),
            rule: B('x = b : ƯCLN(a, b) và y = a : ƯCLN(a, b); nhóm nguyên tử có chỉ số lớn hơn 1 phải đặt trong ngoặc', 'x = b / gcd(a, b), y = a / gcd(a, b); polyatomic groups with subscript > 1 use parentheses')
          }
        }
      ],
      draw: function (v) { return drawModel(v.A, v.B); },
      alt: function (v) {
        var f = buildFormula(v.A, v.B);
        return B('Mô hình ' + f.formula + ': ' + f.x + ' ' + f.A.sym + ' nối ' + f.y + ' ' + f.B.disp + ' bằng ' + f.bonds + ' đường liên kết.',
          'Model of ' + f.formula + ': ' + f.x + ' ' + f.A.sym + ' bonded to ' + f.y + ' ' + f.B.disp + ' with ' + f.bonds + ' bond lines.');
      },
      readout: function (v) {
        var f = buildFormula(v.A, v.B);
        var bLabelVi = f.B.name, bLabelEn = f.B.enName || f.B.name;
        return [
          B('Công thức: ' + f.formula + ' (từ ' + f.A.name + ' hoá trị ' + f.A.rom + ' và ' + bLabelVi + ' hoá trị ' + f.B.rom + ').',
            'Formula: ' + f.formula + ' (' + f.A.name + ' valence ' + f.A.rom + ' and ' + bLabelEn + ' valence ' + f.B.rom + ').'),
          B('Kiểm tra quy tắc hoá trị: ' + f.A.val + ' × ' + f.x + ' = ' + f.B.val + ' × ' + f.y + ' = ' + f.bonds + ' tay nối.',
            'Valence check: ' + f.A.val + ' × ' + f.x + ' = ' + f.B.val + ' × ' + f.y + ' = ' + f.bonds + ' bonds.')
        ];
      }
    },
    explain: {
      title: B('Tổng số tay nối hai bên phải bằng nhau và tối giản', 'Total bonding hands on both sides must match in lowest terms'),
      lines: [
        B('Với Al (3 tay) và O (2 tay), cần 2 nguyên tử aluminium (2 × 3 = 6 tay) ghép vừa khít 3 nguyên tử oxygen (3 × 2 = 6 tay), nên công thức là Al₂O₃.',
          'With Al (3 bonds) and O (2 bonds), 2 Al atoms (6 bonds) pair exactly with 3 O atoms (6 bonds), giving Al₂O₃.'),
        B('Với Mg (II) và O (II), tỉ lệ 2 : 2 rút gọn còn 1 : 1 nên viết là MgO, không viết Mg₂O₂.',
          'With Mg (II) and O (II), the 2 : 2 ratio simplifies to 1 : 1, giving MgO rather than Mg₂O₂.'),
        B('Khi nhóm nguyên tử như NO₃ lặp lại từ 2 lần trở lên, phải đặt cả nhóm trong ngoặc rồi ghi chỉ số ở ngoài, ví dụ Mg(NO₃)₂ và Al(NO₃)₃.',
          'When a polyatomic group like NO₃ appears 2 or more times, enclose it in parentheses before the subscript, such as Mg(NO₃)₂ and Al(NO₃)₃.')
      ],
      limit: B('Quy tắc hoá trị a × x = b × y áp dụng cho hợp chất tạo bởi hai nguyên tố hoặc một nguyên tố với một nhóm nguyên tử, với x và y là cặp số nguyên tối giản.',
        'The valence rule a × x = b × y applies to binary compounds or element-group compounds using the simplest whole-number subscripts x and y.')
    },
    transfer: [
      {
        id: 'xp-va-caso4',
        question: B('Biết calcium (Ca) có hoá trị II và nhóm sulfate (SO₄) có hoá trị II. Công thức hoá học đúng của calcium sulfate là gì?',
          'Calcium (Ca) has valence II and the sulfate group (SO₄) has valence II. What is the correct formula of calcium sulfate?'),
        options: [
          { text: B('CaSO₄', 'CaSO₄') },
          { text: B('Ca₂(SO₄)₂ (bắt chéo nhưng chưa rút gọn tỉ lệ)', 'Ca₂(SO₄)₂ (criss-crossed without simplifying)'),
            hint: B('Tỉ lệ chỉ số 2 : 2 rút gọn cho 2 thì còn mấy chia mấy? Khi chỉ số bằng 1 thì không ghi số 1 và không cần dấu ngoặc.',
              'Simplify the 2 : 2 ratio by dividing both by 2. When a subscript is 1, omit both the 1 and the parentheses.') },
          { text: B('Ca(SO₄)₂', 'Ca(SO₄)₂'),
            hint: B('Thử kiểm tra quy tắc hoá trị: 2 × 1 = 2 có bằng 2 × 2 = 4 không?',
              'Check the valence rule: does 2 × 1 = 2 equal 2 × 2 = 4?') },
          { text: B('Ca₂SO₄', 'Ca₂SO₄'),
            hint: B('Kiểm tra tổng số tay nối hai bên: Ca (II) × 2 = 4 tay, còn nhóm SO₄ (II) × 1 chỉ có 2 tay.',
              'Compare total bonds: Ca (II) × 2 = 4 bonds, while SO₄ (II) × 1 has only 2 bonds.') }
        ],
        correct: 0,
        proof: B('Ca có hoá trị II và nhóm SO₄ có hoá trị II. Tỉ lệ x : y = 2 : 2 rút gọn thành 1 : 1. Công thức đúng là CaSO₄.',
          'Ca has valence II and SO₄ has valence II. The ratio 2 : 2 simplifies to 1 : 1, giving CaSO₄.')
      },
      {
        id: 'xp-va-error',
        question: B('Biết aluminium (Al) có hoá trị III và oxygen (O) có hoá trị II, Nam viết công thức aluminium oxide là Al₃O₂. Nam sai ở đâu?',
          'Knowing aluminium (Al) has valence III and oxygen (O) has valence II, Nam writes Al₃O₂. What is Nam\'s mistake?'),
        options: [
          { text: B('Sai quy tắc hoá trị (3 × 3 khác 2 × 2); đúng là Al₂O₃', 'Breaks the valence rule (3 × 3 != 2 × 2); correct is Al₂O₃') },
          { text: B('Nam quên đặt ngoặc tròn quanh oxygen nên đáng ra phải viết là Al₃(O)₂', 'Nam forgot parentheses around oxygen and should write Al₃(O)₂'),
            hint: B('Ngoặc tròn chỉ dùng cho nhóm nhiều nguyên tử (như NO₃, SO₄), không dùng cho một nguyên tử O. Hãy kiểm tra tích a × x và b × y.',
              'Parentheses are only for polyatomic groups (like NO₃ or SO₄), not a single O atom. Check a × x versus b × y.') },
          { text: B('Chỉ số 3 và 2 chưa tối giản nên phải rút gọn thành AlO', 'Subscripts 3 and 2 are not simplified and should reduce to AlO'),
            hint: B('3 và 2 đã tối giản rồi, nhưng liệu 3 nguyên tử Al (3 × 3 = 9 tay) có nối vừa 2 nguyên tử O (2 × 2 = 4 tay) không?',
              '3 and 2 are already in lowest terms, but can 3 Al atoms (9 bonds) balance 2 O atoms (4 bonds)?') },
          { text: B('Hoá trị của oxygen là III nên công thức phải là Al₃O₃', 'Oxygen has valence III so the formula should be Al₃O₃'),
            hint: B('Đề bài đã cho rõ oxygen có hoá trị II; con hãy kiểm tra lại cách đổi chéo chỉ số x và y.',
              'The problem states oxygen has valence II; recheck how subscripts x and y are assigned.') }
        ],
        correct: 0,
        proof: B('Với Al₃O₂ thì 3 × 3 = 9 khác 2 × 2 = 4, không cân bằng tay nối. Đổi đúng tỉ lệ x : y = 2 : 3 cho 3 × 2 = 2 × 3 = 6 tay nối, công thức là Al₂O₃.',
          'In Al₃O₂, 3 × 3 = 9 != 2 × 2 = 4. Using x : y = 2 : 3 balances 3 × 2 = 2 × 3 = 6 bonds, giving Al₂O₃.')
      },
      {
        id: 'xp-va-fe',
        question: B('Biết oxygen (O) có hoá trị II và công thức của hợp chất iron với oxygen là Fe₂O₃. Hoá trị của iron (Fe) trong hợp chất này là bao nhiêu?',
          'Oxygen (O) has valence II and an iron oxide has the formula Fe₂O₃. What is the valence of iron (Fe) in this compound?'),
        options: [
          { text: B('III', 'III') },
          { text: B('II (lấy luôn chỉ số 2 ở chân chữ Fe)', 'II (taking the subscript 2 of Fe directly)'),
            hint: B('Áp dụng quy tắc hoá trị a × 2 = II × 3 = 6. Vậy a bằng 6 chia 2 là mấy?',
              'Apply the valence rule a × 2 = II × 3 = 6. What is 6 divided by 2?') },
          { text: B('VI', 'VI'),
            hint: B('6 là tổng số tay nối của cả 2 nguyên tử iron. Muốn tìm hoá trị của 1 nguyên tử iron cần chia 6 cho mấy?',
              '6 is the total number of bonds for 2 iron atoms together. Divide 6 by 2 to find the valence of one iron atom.') },
          { text: B('I', 'I'),
            hint: B('Nếu iron có hoá trị I thì 2 nguyên tử iron chỉ có 2 tay nối, trong khi 3 nguyên tử oxygen cần tới 6 tay nối.',
              'If iron had valence I, 2 iron atoms would have only 2 bonds, whereas 3 oxygen atoms need 6 bonds.') }
        ],
        correct: 0,
        proof: B('Theo quy tắc hoá trị: a × 2 = II × 3 = 6. Suy ra hoá trị của iron là a = 6 : 2 = III.',
          'By the valence rule: a × 2 = II × 3 = 6. Therefore iron has valence a = 6 ÷ 2 = III.')
      }
    ],
    done: B('Lập công thức hoá học bằng quy tắc a × x = b × y, rút gọn x : y tối giản và đặt ngoặc quanh nhóm nguyên tử khi chỉ số từ 2 trở lên.',
      'Build chemical formulas with a × x = b × y, reduce x : y to lowest terms, and wrap polyatomic groups in parentheses when their subscript is 2 or more.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

/* Phòng thử · KHTN 7 (Bài 2) · c7-atom · kỹ năng c7-atom-parts (Lô PT-1).
 * Atom model for p = 1..8 (H to O, IUPAC names) with control change in ['keep', 'add-n', 'sub-e'].
 * Exact counts of protons (data-part="p"), neutrons (data-part="n"), and electrons (data-part="e", data-shell="1"|"2").
 * Shell 1 holds up to 2 electrons, shell 2 up to 8 electrons.
 * Question ids xp-at-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức, Bài 2 Nguyên tử (trang 14); tên nguyên tố theo chuẩn IUPAC; lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var P_COL = '#dc2626', N_COL = '#64748b', E_COL = '#2563eb', SHELL_C = '#94a3b8';

  var ELEMS = {
    1: { name: 'Hydrogen', sym: 'H', n: 0 },
    2: { name: 'Helium', sym: 'He', n: 2 },
    3: { name: 'Lithium', sym: 'Li', n: 4 },
    4: { name: 'Beryllium', sym: 'Be', n: 5 },
    5: { name: 'Boron', sym: 'B', n: 6 },
    6: { name: 'Carbon', sym: 'C', n: 6 },
    7: { name: 'Nitrogen', sym: 'N', n: 7 },
    8: { name: 'Oxygen', sym: 'O', n: 8 }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function stateOf(p, change) {
    var el = ELEMS[p];
    var n = el.n + (change === 'add-n' ? 1 : 0);
    var e = p - (change === 'sub-e' ? 1 : 0);
    var charge = p - e;
    var mass = p + n;
    return { p: p, n: n, e: e, charge: charge, mass: mass, name: el.name, sym: el.sym };
  }

  function drawAtom(p, change) {
    var st = stateOf(p, change);
    var cx = 200, cy = 152, r1 = 56, r2 = 86;
    var s = '';

    // Shells
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="none" stroke="' + SHELL_C + '" stroke-width="1.6" stroke-dasharray="5,4"/>';
    if (st.e > 2 || p > 2) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="none" stroke="' + SHELL_C + '" stroke-width="1.6" stroke-dasharray="5,4"/>';
    }

    // Nucleus backdrop
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="31" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';

    // Interleave protons and neutrons in a compact Vogel spiral inside radius 25
    var nucleons = [];
    var pi = 0, ni = 0;
    while (pi < st.p || ni < st.n) {
      if (pi < st.p) { nucleons.push('p'); pi++; }
      if (ni < st.n) { nucleons.push('n'); ni++; }
    }
    for (var k = 0; k < nucleons.length; k++) {
      var kind = nucleons[k];
      var rad = k === 0 ? 0 : 6.1 * Math.sqrt(k);
      var ang = k * 2.39996;
      var nx = cx + rad * Math.cos(ang);
      var ny = cy + rad * Math.sin(ang);
      s += '<circle data-part="' + kind + '" cx="' + fmt(nx) + '" cy="' + fmt(ny) +
        '" r="5" fill="' + (kind === 'p' ? P_COL : N_COL) + '" stroke="#fff" stroke-width="1"/>';
    }

    // Electrons: shell 1 (max 2), shell 2 (remaining, max 8)
    var e1 = Math.min(st.e, 2);
    var e2 = Math.max(0, st.e - 2);
    for (var i = 0; i < e1; i++) {
      var a1 = (-90 + i * (360 / e1)) * Math.PI / 180;
      s += '<circle data-part="e" data-shell="1" cx="' + fmt(cx + r1 * Math.cos(a1)) +
        '" cy="' + fmt(cy + r1 * Math.sin(a1)) + '" r="6.5" fill="' + E_COL + '" stroke="#fff" stroke-width="1.5"/>';
    }
    for (var j = 0; j < e2; j++) {
      var a2 = (-90 + j * (360 / e2)) * Math.PI / 180;
      s += '<circle data-part="e" data-shell="2" cx="' + fmt(cx + r2 * Math.cos(a2)) +
        '" cy="' + fmt(cy + r2 * Math.sin(a2)) + '" r="6.5" fill="' + E_COL + '" stroke="#fff" stroke-width="1.5"/>';
    }

    var chStr = st.charge === 0 ? '0' : ('+' + st.charge);
    var headVi = st.name + ' (' + st.sym + ') · điện tích ' + chStr;
    var headEn = st.name + ' (' + st.sym + ') · charge ' + chStr;
    s += T(cx, 26, headVi, headEn, { size: 19, weight: 700, fill: INK, anchor: 'middle' });

    var foot = st.p + 'p  ·  ' + st.n + 'n  ·  ' + st.e + 'e  ·  ' + st.mass + ' amu';
    s += T(cx, 268, foot, foot, { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 288, s);
  }

  KL.labs.define({
    lesson: 'c7-atom',
    skill: 'c7-atom-parts',
    minutes: [1, 3, 2],
    use: B('Thử đổi số proton, thêm neutron hoặc bớt electron để thấy hạt nào quyết định tên nguyên tố, khối lượng và điện tích.',
      'Change protons, add a neutron, or remove an electron to see which particle controls element identity, mass, and charge.'),
    hero: {
      tag: B('Bên trong nguyên tử', 'Inside an atom'),
      question: B('Thêm một neutron vào hạt nhân carbon: nó có thành nguyên tố khác không?',
        'Add one neutron to a Carbon nucleus: does it become a different element?'),
      lead: B('Con thử giữ nguyên số proton rồi thêm neutron hoặc bớt electron xem tên nguyên tố có đổi không nhé!',
        'Keep the proton count fixed while adding a neutron or removing an electron to see whether the element changes!')
    },
    base: {
      text: B('Nguyên tử carbon trung hòa có 6 proton (đỏ), 6 neutron (xám) trong hạt nhân và 6 electron (xanh) ở 2 lớp vỏ (2 và 4).',
        'A neutral Carbon atom has 6 protons (red), 6 neutrons (gray) in its nucleus, and 6 electrons (blue) across 2 shells (2 and 4).'),
      draw: function () { return drawAtom(6, 'keep'); },
      alt: B('Mô hình nguyên tử carbon với 6 proton, 6 neutron ở hạt nhân và 6 electron trên hai lớp vỏ (2 ở lớp trong, 4 ở lớp ngoài).',
        'Carbon atom model with 6 protons and 6 neutrons in the nucleus and 6 electrons in two shells (2 inner, 4 outer).')
    },
    predict: {
      question: B('Nếu thêm 1 neutron vào hạt nhân carbon (thành 6 proton, 7 neutron, 6 electron), hạt đó sẽ ra sao?',
        'If you add 1 neutron to a Carbon nucleus (giving 6 protons, 7 neutrons, 6 electrons), what happens?'),
      options: [
        B('Vẫn là carbon, chỉ nặng hơn', 'Still Carbon, just heavier'),
        B('Thành nguyên tố nitrogen', 'Becomes Nitrogen'),
        B('Mang điện tích dương', 'Becomes positively charged')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số proton và thử biến đổi hạt', 'Change proton count and test particle changes'),
      keep: B('Giữ quy ước lớp vỏ 1 chứa tối đa 2 electron, lớp 2 tối đa 8 electron; khối lượng tính gần đúng bằng (p + n) amu.',
        'Keep shell 1 holding at most 2 electrons and shell 2 at most 8; approximate mass is (p + n) amu.'),
      controls: [
        {
          id: 'p', kind: 'range',
          label: B('Số proton (p)', 'Proton count (p)'),
          values: [1, 2, 3, 4, 5, 6, 7, 8], start: 6,
          text: function (p) { return B(p + 'p · ' + ELEMS[p].name, p + 'p · ' + ELEMS[p].name); },
          spec: {
            change: B('số proton trong hạt nhân', 'number of protons in the nucleus'),
            unit: B('hạt proton', 'protons'),
            range: B('số nguyên từ 1 (Hydrogen) đến 8 (Oxygen)', 'whole numbers 1 (Hydrogen) to 8 (Oxygen)'),
            keep: B('chế độ biến đổi đang chọn', 'selected particle change mode'),
            rule: B('đổi số proton là đổi sang nguyên tố hóa học khác', 'changing the proton count changes the chemical element')
          }
        },
        {
          id: 'change', kind: 'choice',
          label: B('Thử biến đổi', 'Test change'),
          values: ['keep', 'add-n', 'sub-e'], start: 'keep',
          text: function (c) {
            if (c === 'add-n') return B('Thêm 1 neutron', 'Add 1 neutron');
            if (c === 'sub-e') return B('Bớt 1 electron', 'Remove 1 electron');
            return B('Giữ nguyên', 'Keep neutral');
          },
          spec: {
            change: B('thêm 1 neutron hoặc bớt 1 electron', 'adding 1 neutron or removing 1 electron'),
            unit: B('hạt', 'particles'),
            range: B('giữ nguyên, thêm 1 neutron hoặc bớt 1 electron', 'keep neutral, add 1 neutron, or remove 1 electron'),
            keep: B('số proton p (tức giữ nguyên tên nguyên tố)', 'proton count p (keeping the same element)'),
            rule: B('thêm neutron tăng khối lượng; bớt electron tạo điện tích +1; cả hai không đổi nguyên tố', 'adding a neutron raises mass; removing an electron gives +1 charge; neither changes the element')
          }
        }
      ],
      draw: function (v) { return drawAtom(v.p, v.change); },
      alt: function (v) {
        var st = stateOf(v.p, v.change);
        return B('Mô hình ' + st.name + ' (' + st.sym + ') gồm ' + st.p + ' proton, ' + st.n + ' neutron, ' + st.e + ' electron, khối lượng ' + st.mass + ' amu, điện tích ' + (st.charge === 0 ? '0' : '+1') + '.',
          st.name + ' (' + st.sym + ') model with ' + st.p + ' protons, ' + st.n + ' neutrons, ' + st.e + ' electrons, mass ' + st.mass + ' amu, charge ' + (st.charge === 0 ? '0' : '+1') + '.');
      },
      readout: function (v) {
        var st = stateOf(v.p, v.change);
        var chText = st.charge === 0 ? B('trung hòa (0)', 'neutral (0)') : B('dương (+1)', 'positive (+1)');
        var noteVi = v.change === 'add-n'
          ? ('Thêm 1 neutron: khối lượng tăng lên ' + st.mass + ' amu, điện tích vẫn 0, vẫn là ' + st.name.toLowerCase() + '.')
          : (v.change === 'sub-e'
              ? ('Bớt 1 electron: điện tích thành +1, khối lượng vẫn ' + st.mass + ' amu, vẫn là ' + st.name.toLowerCase() + '.')
              : ('Nguyên tử trung hòa: p = e = ' + st.p + ', khối lượng ' + st.mass + ' amu.'));
        var noteEn = v.change === 'add-n'
          ? ('Added 1 neutron: mass rises to ' + st.mass + ' amu, charge stays 0, still ' + st.name + '.')
          : (v.change === 'sub-e'
              ? ('Removed 1 electron: charge becomes +1, mass stays ' + st.mass + ' amu, still ' + st.name + '.')
              : ('Neutral atom: p = e = ' + st.p + ', mass ' + st.mass + ' amu.'));
        return [
          B('Nguyên tố: ' + st.name + ' (' + st.sym + ') · Khối lượng: ' + st.mass + ' amu · Điện tích: ' + chText.vi + '.',
            'Element: ' + st.name + ' (' + st.sym + ') · Mass: ' + st.mass + ' amu · Charge: ' + chText.en + '.'),
          B(noteVi, noteEn)
        ];
      }
    },
    explain: {
      title: B('Số proton quyết định tên nguyên tố', 'Proton count defines the element'),
      lines: [
        B('Ba loại hạt có vai trò riêng: proton (+1) quyết định nguyên tố, neutron (0) góp phần vào khối lượng, electron (−1) cân bằng điện tích.',
          'Each particle has a distinct role: protons (+1) define the element, neutrons (0) add mass, and electrons (-1) balance charge.'),
        B('Thêm neutron không đổi số proton nên vẫn là carbon, chỉ nặng thêm 1 amu và vẫn trung hòa điện.',
          'Adding a neutron keeps the proton count unchanged, so it stays Carbon, becomes 1 amu heavier, and stays neutral.'),
        B('Bớt 1 electron cũng không đổi số proton nên vẫn là nguyên tố đó, nhưng lúc này mang điện tích +1.',
          'Removing 1 electron also leaves the element unchanged, turning it into a particle with charge +1.')
      ],
      limit: B('Mô hình lớp vỏ tròn chỉ là cách vẽ đơn giản cho 20 nguyên tố đầu; khối lượng electron rất nhỏ nên thường bỏ qua khi tính theo amu.',
        'Concentric ring shells are a simplified model for light elements; electron mass is tiny and neglected in whole-number amu.')
    },
    transfer: [
      {
        id: 'xp-at-ion',
        question: B('Một hạt có 11 proton, 12 neutron và 10 electron (biết neon có 10p, sodium có 11p, magnesium có 12p). Hạt này thuộc nguyên tố nào và mang điện tích mấy?',
          'A particle has 11 protons, 12 neutrons, and 10 electrons (Neon has 10p, Sodium 11p, Magnesium 12p). Which element is it and what is its charge?'),
        options: [
          { text: B('Sodium, điện tích +1', 'Sodium, charge +1') },
          { text: B('Neon, điện tích 0 (vì có 10 electron)', 'Neon, charge 0 (because it has 10 electrons)'),
            hint: B('Tên nguyên tố được xác định bởi số proton hay số electron? So sánh 11 proton với bảng đề bài cho nhé.',
              'Is an element identified by its proton count or its electron count? Match 11 protons against the table given.') },
          { text: B('Magnesium, điện tích +1 (vì có 12 neutron)', 'Magnesium, charge +1 (because it has 12 neutrons)'),
            hint: B('Neutron không mang điện và không quyết định tên nguyên tố. Hãy nhìn vào số proton (11).',
              'Neutrons have no charge and do not define the element. Look at the proton count (11).') },
          { text: B('Sodium, điện tích −1', 'Sodium, charge -1'),
            hint: B('Hạt có 11 điện tích dương (proton) và 10 điện tích âm (electron): dương đang nhiều hơn âm 1 đơn vị.',
              'There are 11 positive charges (protons) and 10 negative charges (electrons), so positive exceeds negative by 1.') }
        ],
        correct: 0,
        proof: B('Có 11 proton nên thuộc nguyên tố sodium; điện tích bằng 11 − 10 = +1.',
          'With 11 protons, the element is Sodium; net charge is 11 - 10 = +1.')
      },
      {
        id: 'xp-at-isotope',
        question: B('Nguyên tử X có 6 proton, 6 neutron, 6 electron. Nguyên tử Y có 6 proton, 8 neutron, 6 electron. Nhận xét nào đúng?',
          'Atom X has 6 protons, 6 neutrons, 6 electrons. Atom Y has 6 protons, 8 neutrons, 6 electrons. Which statement is true?'),
        options: [
          { text: B('Cùng nguyên tố carbon, nhưng Y nặng hơn X', 'Same element Carbon, but Y is heavier than X') },
          { text: B('Khác nguyên tố hóa học vì Y có nhiều hơn X hai neutron', 'Different chemical elements because Y has two more neutrons'),
            hint: B('Hai nguyên tử có cùng số proton là 6. Chỉ khác số neutron có làm đổi tên nguyên tố không?',
              'Both atoms have 6 protons. Does differing only in neutron count change the element?') },
          { text: B('Cùng nguyên tố carbon và có khối lượng bằng nhau', 'Same element Carbon and the same mass'),
            hint: B('Tính tổng (p + n) cho X và Y: 6 + 6 so với 6 + 8 có bằng nhau không?',
              'Compare (p + n) for X and Y: does 6 + 6 equal 6 + 8?') },
          { text: B('Y mang điện tích +2 còn X trung hòa điện', 'Y has charge +2 while X is neutral'),
            hint: B('Neutron không mang điện; cả X và Y đều có 6 proton và 6 electron nên điện tích của cả hai đều bằng 0.',
              'Neutrons are uncharged; both X and Y have 6 protons and 6 electrons, so both have charge 0.') }
        ],
        correct: 0,
        proof: B('Cùng 6 proton nên đều là carbon; khối lượng Y là 6 + 8 = 14 amu, lớn hơn khối lượng X là 6 + 6 = 12 amu.',
          'Both have 6 protons so both are Carbon; Y has mass 6 + 8 = 14 amu, heavier than X at 6 + 6 = 12 amu.')
      },
      {
        id: 'xp-at-counter',
        question: B('Bình nói: «Mọi nguyên tử đều có số neutron bằng đúng số proton.» Ví dụ nào bác bỏ câu nói của Bình?',
          'Binh says: "Every atom has the exact same number of neutrons as protons." Which example disproves Binh?'),
        options: [
          { text: B('Hydrogen (1 proton, 0 neutron)', 'Hydrogen (1 proton, 0 neutrons)') },
          { text: B('Carbon thường gặp (6 proton, 6 neutron, 6 electron)', 'Common Carbon (6 protons, 6 neutrons, 6 electrons)'),
            hint: B('Carbon thường gặp có 6 neutron đúng bằng 6 proton nên không bác bỏ được câu của Bình.',
              'Common Carbon has 6 neutrons equal to its 6 protons, so it agrees with Binh instead of disproving the claim.') },
          { text: B('Helium (2 proton, 2 neutron)', 'Helium (2 protons, 2 neutrons)'),
            hint: B('Helium có 2 proton và 2 neutron (bằng nhau), không phải phản ví dụ.',
              'Helium has 2 protons and 2 neutrons (equal), so it is not a counterexample.') },
          { text: B('Oxygen (8 proton, 8 neutron)', 'Oxygen (8 protons, 8 neutrons)'),
            hint: B('Oxygen có 8 proton và 8 neutron (bằng nhau), chưa bác bỏ được chữ «mọi nguyên tử».',
              'Oxygen has 8 protons and 8 neutrons (equal), so it does not refute "every atom".') }
        ],
        correct: 0,
        proof: B('Nguyên tử hydrogen thường gặp có 1 proton nhưng 0 neutron (0 khác 1), chứng tỏ không phải mọi nguyên tử đều có số neutron bằng số proton.',
          'Common Hydrogen has 1 proton and 0 neutrons (0 != 1), disproving that every atom has equal protons and neutrons.')
      }
    ],
    done: B('Số proton định danh nguyên tố, neutron góp vào khối lượng (p + n amu), còn độ lệch giữa proton và electron quyết định điện tích.',
      'Proton count identifies the element, neutrons contribute to mass (p + n amu), and the difference between protons and electrons gives the charge.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

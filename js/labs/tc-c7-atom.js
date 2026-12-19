/* Con thử làm thầy cô · KHTN 7 (Bài 2) · c7-atom · kỹ năng c7-atom-parts (Lô TC-2, Đợt B).
 * Ha says: "Since an atom is electrically neutral, every atom has the same number of neutrons as protons."
 * 6 real neutral atoms from SGK KHTN 7 Kết nối tri thức (Bài 2 Nguyên tử, tr. 14-18):
 * H (1p, 0n, 1e), He (2p, 2n, 2e), C (6p, 6n, 6e), O (8p, 8n, 8e), Na (11p, 12n, 11e), Al (13p, 14n, 13e).
 * Start = 'C' (special: n === p, not a counterexample).
 * Counterexamples (n !== p while still neutral p === e): H, Na (example), Al.
 * Special cases (n === p): He, C, O.
 * Cách vẽ hạt nhân xoắn ốc và lớp vỏ electron chép và chỉnh từ js/labs/c7-atom.js (thêm lớp vỏ thứ 3 cho Na và Al,
 * tăng bán kính hạt nhân để hiển thị rõ tối đa 27 nucleon).
 * Question ids xp-tc-at-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 8, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK KHTN 7 Kết nối tri thức (Bài 2 Nguyên tử, tr. 14-18);
 * tên nguyên tố theo chuẩn IUPAC; lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var P_COL = '#dc2626', N_COL = '#64748b', E_COL = '#2563eb', SHELL_C = '#94a3b8';

  var ATOMS = {
    H:  { sym: 'H',  vi: 'hydrogen',  en: 'Hydrogen',  p: 1,  n: 0,  e: 1  },
    He: { sym: 'He', vi: 'helium',    en: 'Helium',    p: 2,  n: 2,  e: 2  },
    C:  { sym: 'C',  vi: 'carbon',    en: 'Carbon',    p: 6,  n: 6,  e: 6  },
    O:  { sym: 'O',  vi: 'oxygen',    en: 'Oxygen',    p: 8,  n: 8,  e: 8  },
    Na: { sym: 'Na', vi: 'sodium',    en: 'Sodium',    p: 11, n: 12, e: 11 },
    Al: { sym: 'Al', vi: 'aluminium', en: 'Aluminium', p: 13, n: 14, e: 13 }
  };

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(key) {
    var a = ATOMS[key];
    var cx = 200, cy = 152;
    var r1 = 50, r2 = 72, r3 = 94;
    var s = '';

    // Electron shells (1, 2, or 3)
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="none" stroke="' + SHELL_C + '" stroke-width="1.5" stroke-dasharray="5,4"/>';
    if (a.e > 2) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="none" stroke="' + SHELL_C + '" stroke-width="1.5" stroke-dasharray="5,4"/>';
    if (a.e > 10) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r3 + '" fill="none" stroke="' + SHELL_C + '" stroke-width="1.5" stroke-dasharray="5,4"/>';

    // Nucleus backdrop
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="34" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';

    // Interleave protons and neutrons in a compact Vogel spiral
    var nucleons = [];
    var pi = 0, ni = 0;
    while (pi < a.p || ni < a.n) {
      if (pi < a.p) { nucleons.push('p'); pi++; }
      if (ni < a.n) { nucleons.push('n'); ni++; }
    }
    var stepR = nucleons.length > 16 ? 5.2 : 6.0;
    var pr = nucleons.length > 16 ? 4.3 : 5.0;
    for (var k = 0; k < nucleons.length; k++) {
      var kind = nucleons[k];
      var rad = k === 0 ? 0 : stepR * Math.sqrt(k);
      var ang = k * 2.39996;
      var nx = cx + rad * Math.cos(ang), ny = cy + rad * Math.sin(ang);
      s += '<circle data-part="' + kind + '" cx="' + fmt(nx) + '" cy="' + fmt(ny) +
        '" r="' + pr + '" fill="' + (kind === 'p' ? P_COL : N_COL) + '" stroke="#fff" stroke-width="0.9"/>';
    }

    // Electrons across shells (max 2, 8, 8)
    var shells = [
      { count: Math.min(a.e, 2), r: r1, id: 1 },
      { count: Math.min(Math.max(0, a.e - 2), 8), r: r2, id: 2 },
      { count: Math.max(0, a.e - 10), r: r3, id: 3 }
    ];
    for (var si = 0; si < shells.length; si++) {
      var sh = shells[si];
      for (var ei = 0; ei < sh.count; ei++) {
        var angE = (-90 + ei * (360 / sh.count)) * Math.PI / 180;
        s += '<circle data-part="e" data-shell="' + sh.id + '" cx="' + fmt(cx + sh.r * Math.cos(angE)) +
          '" cy="' + fmt(cy + sh.r * Math.sin(angE)) + '" r="5.5" fill="' + E_COL + '" stroke="#fff" stroke-width="1.3"/>';
      }
    }

    s += T(cx, 24, a.en + ' (' + a.sym + ') · điện tích 0', a.en + ' (' + a.sym + ') · charge 0', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    var foot = a.p + 'p · ' + a.n + 'n · ' + a.e + 'e · ' + (a.p + a.n) + ' amu';
    s += T(cx, 264, foot, foot, { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 300, s);
  }

  KL.labs.define({
    id: 'tc-c7-atom', kind: 'teacher',
    lesson: 'c7-atom', skill: 'c7-atom-parts', minutes: [1, 3, 2],
    use: B('Chọn lần lượt 6 nguyên tử trung hoà có thật để đếm số proton (đỏ), neutron (xám) và electron (xanh) trong mỗi nguyên tử.',
      'Select 6 real neutral atoms to count protons (red), neutrons (gray), and electrons (blue) in each atom.'),
    character: {
      name: B('Hà', 'Ha'),
      says: B('“Vì nguyên tử trung hoà về điện nên mọi nguyên tử đều có số neutron bằng số proton.”',
        '“Since an atom is electrically neutral, every atom has the same number of neutrons as protons.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Hà nói vì nguyên tử trung hoà về điện nên mọi nguyên tử đều có số neutron bằng số proton. Bạn ấy nói đúng không?',
        'Ha says every neutral atom must have equal neutrons and protons. Is Ha right?'),
      lead: B('Đổi sang các nguyên tử trung hoà khác nhau rồi so số proton, neutron và electron nhé.',
        'Switch between real neutral atoms and compare their proton, neutron, and electron counts.')
    },
    base: {
      text: B('Nguyên tử carbon (C) trung hoà có 6 proton (đỏ), 6 neutron (xám) và 6 electron (xanh). Con thử đổi sang các nguyên tố khác.',
        'A neutral Carbon (C) atom has 6 protons (red), 6 neutrons (gray), and 6 electrons (blue). Try switching to other elements.'),
      draw: function () { return scene('C'); },
      alt: B('Mô hình nguyên tử carbon trung hoà gồm 6 proton đỏ, 6 neutron xám trong hạt nhân và 6 electron xanh ở 2 lớp vỏ.',
        'Neutral Carbon atom model with 6 red protons, 6 gray neutrons in the nucleus, and 6 blue electrons in 2 shells.')
    },
    predict: {
      question: B('Hà nói đúng không?', 'Is Ha right?'),
      options: [
        B('Sai: trung hoà điện chỉ làm số electron bằng số proton, không buộc số neutron bằng số proton', 'Wrong: neutrality only makes electrons equal protons, not neutrons equal protons'),
        B('Đúng: mọi nguyên tử trung hoà đều có số proton, neutron và electron bằng nhau', 'Right: every neutral atom has equal counts of protons, neutrons, and electrons'),
        B('Chỉ đúng với các nguyên tử kim loại có nhiều hơn một lớp vỏ electron', 'Only right for metal atoms that have more than one electron shell')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn một nguyên tử trung hoà để kiểm chứng', 'Choose a neutral atom to test'),
      keep: B('Mọi nguyên tử trong danh sách đều trung hoà về điện (điện tích tổng bằng 0, số proton bằng số electron).',
        'Every atom in the list is electrically neutral (net charge 0, protons equal electrons).'),
      controls: [
        {
          id: 'elem', kind: 'choice',
          label: B('Nguyên tố', 'Element'),
          values: ['H', 'He', 'C', 'O', 'Na', 'Al'], start: 'C',
          text: function (k) { return B(ATOMS[k].en + ' (' + k + ')', ATOMS[k].en + ' (' + k + ')'); },
          spec: {
            change: B('nguyên tử nguyên tố đang quan sát', 'the neutral atom being inspected'),
            unit: B('hạt (p, n, e)', 'particles (p, n, e)'),
            range: B('H, He, C, O, Na, Al', 'H, He, C, O, Na, Al'),
            keep: B('trạng thái trung hoà điện (p = e, điện tích = 0)', 'electrically neutral state (p = e, charge = 0)'),
            rule: B('proton mang điện +1, electron mang điện −1, còn neutron không mang điện nên n không cần bằng p',
              'protons have +1 charge, electrons -1, and neutrons 0, so n does not need to equal p')
          }
        }
      ],
      /** Counterexample: neutral atom (p === e) whose neutron count differs from proton count. */
      counter: function (v) { var a = ATOMS[v.elem]; return a.n !== a.p; },
      /** Special case: neutral atom that happens to have n === p. */
      special: function (v) { var a = ATOMS[v.elem]; return a.n === a.p; },
      example: { elem: 'Na' },
      draw: function (v) { return scene(v.elem); },
      alt: function (v) {
        var a = ATOMS[v.elem];
        return B('Mô hình nguyên tử ' + a.vi + ' (' + a.sym + ') trung hoà: ' + a.p + ' proton, ' + a.n + ' neutron, ' + a.e + ' electron.',
          'Neutral ' + a.en + ' (' + a.sym + ') atom model: ' + a.p + ' protons, ' + a.n + ' neutrons, ' + a.e + ' electrons.');
      },
      readout: function (v) {
        var a = ATOMS[v.elem];
        var cmpVi = a.n === a.p ? 'bằng số proton' : (a.n > a.p ? ('nhiều hơn số proton ' + (a.n - a.p) + ' hạt') : ('ít hơn số proton ' + (a.p - a.n) + ' hạt'));
        var cmpEn = a.n === a.p ? 'equal to protons' : (a.n > a.p ? ((a.n - a.p) + ' more than protons') : ((a.p - a.n) + ' fewer than protons'));
        return [
          B('Nguyên tử ' + a.vi + ' (' + a.sym + '): ' + a.p + 'p, ' + a.n + 'n, ' + a.e + 'e · khối lượng ' + (a.p + a.n) + ' amu.',
            a.en + ' (' + a.sym + ') atom: ' + a.p + 'p, ' + a.n + 'n, ' + a.e + 'e · mass ' + (a.p + a.n) + ' amu.'),
          B('Điện tích: +' + a.p + ' + (−' + a.e + ') = 0 · số neutron đang ' + cmpVi + '.',
            'Net charge: +' + a.p + ' + (-' + a.e + ') = 0 · neutrons are ' + cmpEn + '.')
        ];
      }
    },
    explain: {
      title: B('Trung hoà điện là do số proton bằng số electron, không phải neutron', 'Electrical neutrality means protons equal electrons, not neutrons'),
      lines: [
        B('Proton mang điện dương (+1), electron mang điện âm (−1), còn neutron không mang điện (0).',
          'Protons carry positive charge (+1), electrons carry negative charge (-1), and neutrons carry no charge (0).'),
        B('Nguyên tử sodium (Na) có 11 proton, 12 neutron và 11 electron: điện tích bằng 0 nhưng 12 ≠ 11.',
          'A Sodium (Na) atom has 11 protons, 12 neutrons, and 11 electrons: charge is 0 yet 12 != 11.'),
        B('Tương tự, hydrogen (1p, 0n, 1e) và aluminium (13p, 14n, 13e) đều trung hoà điện dù số neutron khác số proton. Vậy câu của Hà sai.',
          'Likewise, Hydrogen (1p, 0n, 1e) and Aluminium (13p, 14n, 13e) are neutral with n != p. So Ha is wrong.')
      ],
      limit: B('Một số nguyên tử nhẹ như helium (2p, 2n), carbon (6p, 6n) và oxygen (8p, 8n) tình cờ có số neutron bằng số proton, nhưng đó không phải quy luật chung cho mọi nguyên tử.',
        'Some light atoms like Helium (2p, 2n), Carbon (6p, 6n), and Oxygen (8p, 8n) happen to have n = p, but that is not a general rule.')
    },
    transfer: [
      {
        id: 'xp-tc-at-explain',
        question: B('Vì sao nguyên tử sodium (11 proton, 12 neutron, 11 electron) vẫn trung hoà về điện dù số neutron lớn hơn số proton?',
          'Why is a Sodium atom (11 protons, 12 neutrons, 11 electrons) still electrically neutral even though it has more neutrons than protons?'),
        options: [
          { text: B('Neutron không mang điện, còn 11 proton dương cân bằng đúng 11 electron âm.',
            'Neutrons carry no charge, while 11 positive protons balance 11 negative electrons.') },
          { text: B('1 neutron dư ra ở hạt nhân tự chuyển thành điện tích âm để cân bằng.',
            'The extra neutron in the nucleus turns negatively charged to balance the atom.'),
            hint: B('Neutron có mang điện tích dương hay âm không? Con nhớ lại điện tích của ba loại hạt p, n, e nhé.',
              'Does a neutron carry positive or negative charge? Recall the charges of p, n, and e.') },
          { text: B('Chỉ các electron ở lớp vỏ ngoài cùng mới quyết định nguyên tử có trung hoà hay không.',
            'Only the electrons in the outermost shell decide whether an atom is neutral.'),
            hint: B('Mọi electron ở cả 3 lớp vỏ đều mang điện âm (−1), nên phải đếm tổng 11 electron so với 11 proton.',
              'Every electron across all shells carries -1 charge, so total electrons (11) must match total protons (11).') }
        ],
        correct: 0,
        proof: B('Tổng điện tích chỉ phụ thuộc proton (+1) và electron (−1): (+11) + (−11) = 0; 12 neutron mang điện 0 nên không làm lệch điện tích.',
          'Net charge depends only on protons (+1) and electrons (-1): (+11) + (-11) = 0; 12 neutral neutrons add zero charge.')
      },
      {
        id: 'xp-tc-at-charge',
        question: B('Trong mọi nguyên tử trung hoà về điện, hai số lượng hạt nào luôn bằng nhau?',
          'In every electrically neutral atom, which two particle counts are always equal?'),
        options: [
          { text: B('Số proton trong hạt nhân và số electron ở vỏ nguyên tử.',
            'Number of protons in the nucleus and number of electrons in the shells.') },
          { text: B('Số proton trong hạt nhân và số neutron trong hạt nhân.',
            'Number of protons in the nucleus and number of neutrons in the nucleus.'),
            hint: B('Con xem lại nguyên tử hydrogen (1p, 0n) hoặc sodium (11p, 12n) trên mô hình: p và n có bằng nhau không?',
              'Check Hydrogen (1p, 0n) or Sodium (11p, 12n) on the model: do p and n match?') },
          { text: B('Số neutron trong hạt nhân và số electron ở vỏ nguyên tử.',
            'Number of neutrons in the nucleus and number of electrons in the shells.'),
            hint: B('Với nguyên tử aluminium (13p, 14n, 13e), số neutron là 14 còn số electron là 13.',
              'In Aluminium (13p, 14n, 13e), there are 14 neutrons and 13 electrons.') }
        ],
        correct: 0,
        proof: B('Vì mỗi proton mang điện +1 và mỗi electron mang điện −1, nguyên tử trung hoà luôn có số p = số e.',
          'Since each proton has +1 charge and each electron -1, neutrality always requires p = e.')
      },
      {
        id: 'xp-tc-at-fluorine',
        question: B('Nguyên tử fluorine (F) trung hoà về điện có khối lượng xấp xỉ 19 amu và có 9 proton. Nguyên tử fluorine có bao nhiêu electron và bao nhiêu neutron?',
          'A neutral Fluorine (F) atom has an approximate mass of 19 amu and 9 protons. How many electrons and neutrons does it have?'),
        options: [
          { text: B('9 electron và 10 neutron', '9 electrons and 10 neutrons') },
          { text: B('9 electron và 9 neutron', '9 electrons and 9 neutrons'),
            hint: B('Nếu có 9 proton và 9 neutron thì khối lượng chỉ là 9 + 9 = 18 amu, chưa bằng 19 amu.',
              'With 9 protons and 9 neutrons, mass would be only 9 + 9 = 18 amu, not 19 amu.') },
          { text: B('10 electron và 9 neutron', '10 electrons and 9 neutrons'),
            hint: B('Trong nguyên tử trung hoà, số electron bằng số loại hạt nào? Và tổng số proton với neutron tạo nên khối lượng nguyên tử.',
              'In a neutral atom, electrons equal which particle count? And protons plus neutrons make up the atomic mass.') },
          { text: B('10 electron và 10 neutron', '10 electrons and 10 neutrons'),
            hint: B('Để trung hoà điện, số electron phải bằng đúng số proton đã cho trong đề.',
              'To stay neutral, electrons must match the proton count given in the question.') }
        ],
        correct: 0,
        proof: B('Trung hoà điện nên số e = số p = 9; khối lượng p + n ≈ 19 amu nên số n = 19 − 9 = 10.',
          'Neutrality gives e = p = 9; mass p + n ≈ 19 amu gives n = 19 - 9 = 10.')
      }
    ],
    done: B('Con đã giúp Hà phân biệt rõ: nguyên tử trung hoà thì số proton bằng số electron, còn số neutron có thể khác số proton.',
      'You helped Ha see clearly: neutral atoms always have p = e, while neutron counts can differ from proton counts.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);

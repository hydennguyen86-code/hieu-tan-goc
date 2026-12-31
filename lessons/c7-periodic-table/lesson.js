/* Bài 4: đọc ô, chu kì và nhóm trên bảng tuần hoàn. Hình và ví dụ tự soạn. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', TEAL = '#0f766e', BLUE = '#1d4ed8', PURPLE = '#6d28d9', AMBER = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color, size) {
    var fs = Math.max(18, size || 21);
    var enFs = Math.max(18, Math.round(fs * 0.88));
    var gap = Math.max(fs + 2, Math.round(fs * 1.14));
    var fill = color || INK;
    if (vi === en) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="middle" font-size="' + enFs + '" fill="' + fill + '">' + en + '</text></g>';
  }
  function rect(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function tile(x, y, number, symbol, fill, stroke) {
    return rect(x, y, 55, 59, fill, stroke) + label(x + 27.5, y + 20, number, number, stroke, 18) +
      label(x + 27.5, y + 46, symbol, symbol, stroke, 22);
  }
  var cell = card(rect(124, 15, 152, 150, '#ecfeff', TEAL) + label(200, 45, '11', '11', TEAL) +
    label(200, 88, 'Na', 'Na', TEAL, 33) + label(200, 120, 'sodium', 'sodium', TEAL) +
    label(200, 150, '≈ 23', '≈ 23', TEAL, 18) + label(200, 193, 'Ô nguyên tố', 'Element cell'), 230);

  var row = card(label(200, 28, 'Chu kì 3', 'Period 3', TEAL) +
    tile(24, 82, '11', 'Na', '#fff7ed', AMBER) + tile(98, 82, '12', 'Mg', '#fff7ed', AMBER) +
    tile(172, 82, '13', 'Al', '#fff7ed', AMBER) + label(274, 119, '…', '…') +
    tile(321, 82, '18', 'Ar', '#f5f3ff', PURPLE) + KL.svg.arrow(30, 172, 370, 172, TEAL), 200);

  var column = card(label(200, 31, 'Nhóm IA', 'Group IA', TEAL) +
    tile(172, 72, '3', 'Li', '#fff7ed', AMBER) + tile(172, 138, '11', 'Na', '#fff7ed', AMBER) +
    tile(172, 204, '19', 'K', '#fff7ed', AMBER) + KL.svg.arrow(251, 78, 251, 255, TEAL), 282);

  var kinds = card(tile(39, 43, '11', 'Na', '#fff7ed', AMBER) +
    tile(39, 131, '17', 'Cl', '#eff6ff', BLUE) + tile(39, 219, '18', 'Ar', '#f5f3ff', PURPLE) +
    label(234, 66, 'Kim loại', 'Metal', AMBER) + label(234, 154, 'Phi kim', 'Nonmetal', BLUE) +
    label(234, 242, 'Khí hiếm', 'Noble gas', PURPLE), 302);

  var map = card(label(200, 31, 'Đọc bảng tuần hoàn', 'Read the periodic table', TEAL) +
    rect(16, 81, 172, 95, '#ecfeff', TEAL) + label(102, 113, 'Ô', 'Cell', TEAL) + label(102, 159, '11 · Na', '11 · Na', TEAL, 18) +
    rect(212, 81, 172, 95, '#eff6ff', BLUE) + label(298, 113, 'Chu kì', 'Period', BLUE) + KL.svg.arrow(251, 154, 346, 154, BLUE) +
    rect(16, 189, 172, 104, '#f5f3ff', PURPLE) + label(102, 221, 'Nhóm', 'Group', PURPLE) + KL.svg.arrow(102, 255, 102, 280, PURPLE) +
    rect(212, 189, 172, 104, '#fff7ed', AMBER) + label(298, 221, 'Loại', 'Type', AMBER) +
    rect(245, 256, 25, 24, '#fed7aa', AMBER) + rect(285, 256, 25, 24, '#bfdbfe', BLUE) +
    rect(325, 256, 25, 24, '#e9d5ff', PURPLE), 310);

  var cardCell = { svg: cell, alt: q('Ô sodium có số 11, kí hiệu Na, tên Sodium và khối lượng xấp xỉ 23 amu.',
    'The sodium cell shows number 11, symbol Na, name Sodium and mass about 23 amu.'),
    text: q('Số hiệu nguyên tử bằng số proton.', 'The atomic number equals the number of protons.') };
  var cardRow = { svg: row, alt: q('Hàng chu kì 3 có các ô 11, 12, 13 và 18, mũi tên sang phải.',
    'Period 3 shows cells 11, 12, 13 and 18, with an arrow to the right.'),
    text: q('Đi sang phải, số hiệu nguyên tử tăng. Số thứ tự chu kì bằng số lớp electron.', 'Moving right, atomic number increases. The period number equals the number of electron shells.') };
  var cardColumn = { svg: column, alt: q('Cột nhóm IA xếp Li, Na và K từ trên xuống.',
    'The group IA column lists Li, Na and K from top to bottom.'),
    text: q('Nhóm là cột dọc. Li, Na và K cùng thuộc nhóm IA.', 'A group is a vertical column. Li, Na and K are in group IA.') };
  var cardKinds = { svg: kinds, alt: q('Ba ô khác màu phân loại Na là kim loại, Cl là phi kim và Ar là khí hiếm.',
    'Three coloured cells classify Na as a metal, Cl as a nonmetal and Ar as a noble gas.'),
    text: q('Đa số kim loại nằm bên trái và giữa bảng.', 'Most metals are on the left and in the centre.') };

  function mc(id, kind, prompt, correct, distractors, explain) {
    return {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: explain }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
  }

  /* Added 11/12/2026 (idea only from PhET Interactive Simulations, University of Colorado Boulder, "Build an Atom", HTML latest released from 29/03/2026, CC BY-NC 4.0, https://phet.colorado.edu/en/simulations/build-an-atom; words and pictures our own) */
  var figRightOfP = card(rect(68, 52, 110, 116, '#fff7ed', AMBER) + label(123, 84, '15', '15', AMBER, 22) +
    label(123, 126, 'P', 'P', INK, 34) + label(123, 156, '15 p', '15 p', '#dc2626', 20) +
    KL.svg.arrow(184, 110, 216, 110, TEAL, 4) +
    rect(222, 52, 110, 116, '#fff7ed', AMBER) + label(277, 118, '?', '?', INK, 34) +
    label(277, 156, '? p', '? p', '#dc2626', 20), 220);
  var figRowOF = card(label(58, 112, 'Hàng 2', 'Row 2', TEAL, 23) +
    rect(112, 58, 104, 104, '#eff6ff', BLUE) + label(164, 86, '8', '8', BLUE, 20) + label(164, 140, 'O', 'O', INK, 40) +
    rect(228, 58, 104, 104, '#eff6ff', BLUE) + label(280, 86, '9', '9', BLUE, 20) + label(280, 140, 'F', 'F', INK, 40) +
    KL.svg.arrow(112, 184, 332, 184, TEAL, 4) + label(360, 194, '?', '?', TEAL, 28), 220);
  var figCellK = card(rect(130, 26, 140, 168, '#fff7ed', AMBER) + label(200, 58, '19', '19', AMBER, 22) +
    label(200, 106, 'K', 'K', INK, 40) + label(200, 140, 'potassium', 'potassium', AMBER, 20) +
    '<rect x="152" y="154" width="96" height="32" rx="8" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    label(200, 177, '≈ 39', '≈ 39', TEAL, 22), 220);
  var figHLeft = card(rect(148, 22, 104, 52, '#eff6ff', BLUE) + label(200, 56, '1 · H', '1 · H', BLUE, 22) +
    rect(148, 84, 104, 52, '#fff7ed', AMBER) + label(200, 118, '3 · Li', '3 · Li', AMBER, 22) +
    rect(148, 146, 104, 52, '#fff7ed', AMBER) + label(200, 180, '11 · Na', '11 · Na', AMBER, 22) +
    label(290, 58, '?', '?', BLUE, 30) + label(318, 140, 'Kim loại', 'Metal', AMBER, 23), 220);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'c7-periodic-table', version: 6, minutes: 20,
    summary: q('Mỗi nguyên tố có một địa chỉ. Con thử tìm sodium rồi đọc hàng và cột của nó.', 'Every element has an address. Find sodium and read its row and column.'),
    terms: [
      q('ô nguyên tố', 'element cell'), q('số hiệu nguyên tử', 'atomic number'),
      q('chu kì', 'period'), q('nhóm', 'group'), q('khí hiếm', 'noble gas')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HỌC HÓA KHÔNG KHÓ', verified: '2026-12-16',
        title: { vi: 'Đọc ô nguyên tố, chu kì và nhóm trong 5 phút', en: 'Reading an element box, periods and groups in 5 minutes' },
        url: 'https://www.youtube.com/watch?v=UXxbl1MXByI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bảng tuần hoàn được sắp xếp theo nguyên tắc nào', en: 'How the periodic table is arranged' },
        url: 'https://www.youtube.com/watch?v=9r_mZIms_KA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm kim loại, phi kim, khí hiếm trên bảng', en: 'Finding metals, non-metals and noble gases on the table' },
        url: 'https://www.youtube.com/watch?v=StXmAFkBU1I' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chu kì và nhóm', 'Periodic table groups and periods'),
        url: 'https://www.youtube.com/results?search_query=periodic+table+groups+periods+middle+school' }
    ],
    steps: {
      hook: {
        scenario: q('Trên bảng ở lớp, Na nằm ngay dưới Li. Mg nằm cạnh Na.', 'On the classroom table, Na sits just below Li. Mg sits beside Na.'),
        figure: { svg: cell, alt: cardCell.alt },
        prompt: q('Nguyên tố nào cùng nhóm với Na?', 'Which element shares a group with Na?'),
        options: [{ text: q('Li', 'Li') }, { text: q('Mg', 'Mg') }],
        answer: 0,
        reveal: q('Li và Na chung một cột. Các nguyên tố trong cột dọc thuộc cùng một nhóm.', 'Li and Na share a column. Elements in one vertical column belong to the same group.')
      },
      explore: {
        intro: q('Con chọn một ô để đọc địa chỉ. Chọn thêm một ô để so hàng và cột.', 'Select a cell to read its address. Select a second cell to compare their row and column.'),
        widget: 'c7-periodic-table/table-lab',
        tasks: [
          { id: 'read-cell', auto: true, text: q('Chọn Na. Ô này mang số mấy?', 'Select Na. What is its cell number?') },
          { id: 'read-row', auto: true, text: q('Chọn Na và Mg. Hai ô có cùng chu kì không?', 'Select Na and Mg. Are they in the same period?') },
          { id: 'read-column', auto: true, text: q('Chọn Li và Na. Hai ô có cùng nhóm không?', 'Select Li and Na. Are they in the same group?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đọc ô rồi đọc hàng', 'Read a cell, then a row'), items: [cardCell, cardRow] },
          { type: 'chain', title: q('Đọc cột rồi tìm loại', 'Read a column, then find the type'), items: [cardColumn, cardKinds] },
          { type: 'text', text: q('Đa số phi kim nằm ở phía trên bên phải. Hydrogen là phi kim ở bên trái. Khí hiếm nằm ở cột ngoài cùng bên phải.',
            'Most nonmetals are towards the upper right. Hydrogen is a nonmetal on the left. Noble gases sit in the far-right column.') },
          { type: 'text', text: q('Các nguyên tố cùng nhóm A có số electron lớp ngoài cùng bằng nhau và bằng số thứ tự nhóm. Riêng He ở nhóm VIIIA chỉ có 2 electron.',
            'Elements in one main group have the same number of outer electrons, equal to the group number. He is the exception: it is in group VIIIA with only 2 electrons.') },
          { type: 'callout', kind: 'myth', text: q('Số 11 trong ô Na cho biết số proton. Khối lượng nguyên tử của Na xấp xỉ 23 amu.',
            'The number 11 in the Na cell gives the proton count. Its atomic mass is about 23 amu.') },
          { type: 'callout', kind: 'myth', text: q('Cùng hàng thì cùng chu kì. Muốn tìm các nguyên tố cùng nhóm, con nhìn theo cột dọc.',
            'A shared row means a shared period. To find elements in one group, follow the vertical column.') },
          { type: 'callout', kind: 'model', text: q('Bảng tương tác chỉ hiện 20 nguyên tố đầu và các nhóm A. Bảng đầy đủ có thêm các cột ở giữa.',
            'The interactive table shows only the first 20 elements and the main groups. The full table has more columns in the middle.') },
          { type: 'check', question: mc('check-row', 'connect', q('Mg có 2 electron lớp ngoài cùng. Ca nằm ngay dưới Mg. Ca có mấy electron lớp ngoài cùng?', 'Mg has 2 outer electrons. Ca sits just below Mg. How many outer electrons does Ca have?'),
            q('2 electron', '2 electrons'), [
              [q('3 electron', '3 electrons'), q('Xuống một hàng thì thêm một lớp electron, không phải thêm electron lớp ngoài cùng.', 'Moving down one row adds a shell, not an outer electron.')],
              [q('4 electron', '4 electrons'), q('4 là số chu kì của Ca, cho biết Ca có 4 lớp electron.', '4 is the period of Ca. It tells you that Ca has 4 shells.')]
            ], q('Mg và Ca cùng nhóm IIA nên đều có 2 electron lớp ngoài cùng.', 'Mg and Ca are both in group IIA, so each has 2 outer electrons.')) }
        ]
      },
      summary: {
        figure: { svg: map, alt: q('Sơ đồ bốn nhánh, gồm ô, chu kì, nhóm và loại nguyên tố.', 'A map with four branches: cell, period, group and element type.') },
        keyPoints: [cardCell, { svg: row, alt: cardRow.alt, text: q('Cùng chu kì, cùng số lớp electron.', 'Same period, same number of occupied shells.') }, cardColumn, cardKinds],
        links: [{ lesson: 'c7-elements', note: q('Bài trước dùng số proton để nhận ra nguyên tố. Bảng tuần hoàn dùng số đó để xếp các ô.',
          'The earlier lesson uses proton count to identify elements. The periodic table uses that count to order the cells.') }]
      },
      practice: {
        questions: [
          mc('p-cell', 'connect', q('Nguyên tử iron (Fe) trong chiếc đinh sắt có 26 proton và 30 neutron. Con tìm iron ở ô số mấy?', 'An iron (Fe) atom in a nail has 26 protons and 30 neutrons. Which cell number holds iron?'),
            q('Ô 26', 'Cell 26'), [
              [q('Ô 56', 'Cell 56'), q('56 là tổng proton và neutron, gần bằng khối lượng nguyên tử.', '56 is protons plus neutrons, close to the atomic mass.')],
              [q('Ô 82', 'Cell 82'), q('82 là tổng cả proton, neutron và electron. Số ô chỉ đếm proton.', '82 adds protons, neutrons and electrons. The cell number counts only protons.')]
            ], q('Số ô bằng số proton nên iron ở ô 26.', 'The cell number equals the proton count, so iron is in cell 26.')),
          mc('p-error', 'find-error', q('H ở cột đầu, He ở cột cuối, giữa hai ô là khoảng trống. Một bạn nói H và He khác chu kì. Bạn ấy nhầm ở đâu?', 'H is in the first column and He in the last, with a gap between them. A friend says they are in different periods. Where is the mistake?'),
            q('H và He cùng ở hàng ngang đầu tiên', 'Both are in the same top row'), [
              [q('H và He đều thuộc loại khí hiếm', 'Both of them are noble gases'), q('Chỉ He là khí hiếm. H đứng ở nhóm IA.', 'Only He is a noble gas. H sits in group IA.')],
              [q('H và He có số proton bằng nhau', 'Both have equal proton counts'), q('H có 1 proton, còn He có 2 proton.', 'H has 1 proton, while He has 2 protons.')]
            ], q('Cùng hàng là cùng chu kì, dù hai ô cách xa nhau. H và He đều ở chu kì 1.', 'One row is one period, however far apart the cells are. H and He are both in period 1.')),
          mcFull('c7-pt-err-period-group-o-f', 'find-error', q('Nhìn hai ô O (số 8) và F (số 9) nằm cạnh nhau trên hàng ngang thứ 2, bạn Minh nói O và F cùng nhóm 2. Minh nhầm ở đâu?', 'Seeing cells O (8) and F (9) side by side on horizontal row 2, Minh says O and F are in group 2. What is Minh\'s mistake?'),
            { svg: figRowOF, alt: q('Hai ô O số 8 và F số 9 đặt cạnh nhau trên hàng ngang thứ 2, phía dưới có mũi tên ngang đánh dấu hỏi.', 'Two cells, O (8) and F (9), side by side on row 2, with a horizontal arrow below marked ?.') }, [
              [q('Hàng ngang là chu kì; O và F cùng chu kì 2, khác nhóm', 'A row is a period: O and F share period 2, not a group'), q('Đúng. Hàng ngang chỉ chu kì, còn cột dọc mới là nhóm; O và F đứng cùng hàng 2 nên cùng chu kì 2.', 'Right. Horizontal rows are periods and vertical columns are groups; O and F share row 2, so they are in period 2.')],
              [q('O và F cùng nhóm vì cả hai đều là phi kim', 'O and F do share a group, because both are nonmetals'), q('Nhiều cột khác nhau đều chứa phi kim. Muốn cùng nhóm, hai nguyên tố phải nằm trên cùng một cột dọc.', 'Several different columns contain nonmetals. To share a group, two elements must sit in the same vertical column.')],
              [q('O và F không cùng chu kì vì số proton khác nhau', 'O and F differ in proton count, so in period as well'), q('Các nguyên tố cùng chu kì luôn có số proton tăng dần từ trái sang phải; O (8) và F (9) đều thuộc chu kì 2.', 'Elements in one period always increase in proton count from left to right; O (8) and F (9) are both in period 2.')]
            ], q('Trên bảng tuần hoàn, hàng ngang là chu kì, cột dọc là nhóm. O và F nằm cùng hàng ngang thứ 2 nên cùng chu kì 2 nhưng khác nhóm.', 'On the periodic table, horizontal rows are periods and vertical columns are groups. O and F share row 2, so they share period 2 but sit in different groups.')),
          mc('p-right', 'what-if', q('Nếu từ ô Ar đi xuống ô ngay bên dưới, con gặp krypton (Kr). Trong ba loại kim loại, phi kim, khí hiếm, Kr thuộc loại nào?', 'If you move one cell down from Ar, you reach krypton (Kr). Of the three types, metal, nonmetal and noble gas, which is Kr?'),
            q('Khí hiếm', 'Noble gas'), [
              [q('Kim loại', 'Metal'), q('Đa số kim loại ở bên trái và giữa bảng. Kr ở cột ngoài cùng bên phải.', 'Most metals are on the left and in the centre. Kr is in the far-right column.')],
              [q('Phi kim', 'Nonmetal'), q('Cột phi kim có F và Cl nằm sát bên trái cột của Kr.', 'The nonmetal column with F and Cl is just to the left of the Kr column.')]
            ], q('Kr cùng cột VIIIA với He, Ne, Ar nên là khí hiếm.', 'Kr shares column VIIIA with He, Ne and Ar, so it is a noble gas.')),
          mcFull('c7-pt-whatif-right-of-na', 'what-if', q('Ô phosphorus (P) ghi số 15 và khối lượng ≈ 31. Nếu dịch sang ô kế bên phải, số proton thay đổi thế nào?', 'The phosphorus (P) cell shows 15 and a mass of ≈ 31. If you move one cell to the right, how does the proton count change?'),
            { svg: figRightOfP, alt: q('Ô P ghi 15 proton, mũi tên sang phải chỉ một ô có dấu hỏi.', 'A P cell with 15 protons and an arrow to a cell marked with a question mark.') }, [
              [q('Tăng thêm 1 proton, thành 16 proton', 'Gains 1 proton, making 16 protons'), q('Sang phải một ô, số hiệu tăng 1: từ 15 lên 16. Đó là sulfur (S).', 'One cell to the right, the atomic number rises by 1: 15 to 16. That is sulfur (S).')],
              [q('Vẫn 15 proton, vì nằm cùng một hàng', 'Stays at 15 protons in the same row'), q('Cùng hàng chỉ có chung số lớp electron. Mỗi ô có số proton riêng.', 'Cells in one row share only the number of shells. Each cell has its own proton count.')],
              [q('Vẫn 15 proton, chỉ nặng thêm 1 amu', 'Stays at 15 protons, just 1 amu more'), q('Hai ô khác nhau luôn khác số proton. Bảng xếp theo số proton, không theo khối lượng.', 'Two different cells always differ in proton count. The table is ordered by proton count, not by mass.')]
            ], q('Các ô xếp theo số proton tăng dần nên ô kế bên phải nhiều hơn đúng 1 proton.', 'Cells are ordered by rising proton count, so the next one on the right has exactly 1 more proton.')),
          mc('p-shell', 'explain', q('Bromine (Br) ở chu kì 4, nhóm VIIA. Vỏ nguyên tử Br có đặc điểm nào?', 'Bromine (Br) is in period 4, group VIIA. Which description fits the shells of a Br atom?'),
            q('4 lớp, 7 electron lớp ngoài cùng', '4 shells, 7 outer electrons'), [
              [q('7 lớp, 4 electron lớp ngoài cùng', '7 shells, 4 outer electrons'), q('Con đổi chỗ hai số. Chu kì cho số lớp, nhóm A cho số electron lớp ngoài cùng.', 'The two numbers are swapped. The period gives the shells; the main group gives the outer electrons.')],
              [q('4 lớp, 4 electron lớp ngoài cùng', '4 shells, 4 outer electrons'), q('Số lớp đúng rồi. Electron lớp ngoài cùng đọc theo nhóm VIIA.', 'The shell count is right. Read the outer electrons from group VIIA.')]
            ], q('Chu kì 4 nên có 4 lớp. Nhóm VIIA nên có 7 electron lớp ngoài cùng.', 'Period 4 means 4 shells. Group VIIA means 7 outer electrons.'))
        ]
      },
      apply: {
        intro: q('Con dùng bảng để tra các kí hiệu gặp ngoài đời.', 'Use the table to check symbols you see in daily life.'),
        questions: [
          mc('a-label', 'real-world', q('Nhãn sữa ghi “Ca 120 mg”. Bạn con nói sữa có 120 mg carbon. Bạn nói đúng không?', 'A milk label says "Ca 120 mg". Your friend says the milk has 120 mg of carbon. Is that right?'),
            q('Sai, Ca là calcium; carbon có kí hiệu C', 'No, Ca is calcium; the symbol for carbon is C'), [
              [q('Đúng, Ca là hai chữ đầu của từ carbon', 'Yes, Ca is the first two letters of carbon'), q('Tên trùng hai chữ đầu nhưng kí hiệu phải tra trong bảng. Ca là ô 20, calcium.', 'The first letters match, but look the symbol up in the table. Ca is cell 20, calcium.')],
              [q('Đúng, Ca và C là hai kí hiệu của carbon', 'Yes, Ca and C are both symbols for carbon'), q('Mỗi nguyên tố chỉ có một kí hiệu. Carbon là C, ô số 6.', 'Each element has only one symbol. Carbon is C, cell 6.')]
            ], q('Tra bảng: Ca là calcium (ô 20), C là carbon (ô 6).', 'In the table, Ca is calcium (cell 20) and C is carbon (cell 6).')),
          mc('a-balloon', 'real-world', q('Bóng bay chứa helium (He). He có 2 electron lớp ngoài cùng như Mg. Vì sao He vẫn được xếp cùng các khí hiếm?', 'A balloon holds helium (He). He has 2 outer electrons, like Mg. Why is He still placed with the noble gases?'),
            q('Vì lớp electron duy nhất của He đã đầy', 'Its only electron shell is already full'), [
              [q('Vì He rất nhẹ nên được xếp ở góc trên', 'It is very light, so it goes near the top'), q('Hydrogen còn nhẹ hơn mà không ở cột khí hiếm. Cột được chọn theo electron và tính chất.', 'Hydrogen is even lighter but is not in that column. Electrons and properties decide the column.')],
              [q('Vì He là chất khí như các khí hiếm khác', 'It is a gas, just like other noble gases'), q('Oxygen và chlorine cũng là chất khí mà không phải khí hiếm.', 'Oxygen and chlorine are gases too, yet they are not noble gases.')]
            ], q('Lớp thứ nhất chứa tối đa 2 electron. Lớp vỏ của He đã đầy nên He rất bền, giống các khí hiếm khác.', 'The first shell holds at most 2 electrons. The shell of He is full, so He is very stable, like the other noble gases.')),
          mcFull('c7-pt-apply-cell-k', 'real-world', q('Trên bảng dinh dưỡng trái chuối ghi potassium (kí hiệu K). Tra ô nguyên tố thấy ghi số 19 ở trên và ≈ 39 ở dưới. Số ≈ 39 cho biết gì?', 'A banana nutrition label lists potassium (symbol K). Its periodic-table cell shows 19 at the top and ≈ 39 at the bottom. What does ≈ 39 mean?'),
            { svg: figCellK, alt: q('Ô nguyên tố potassium ghi 19 ở trên, kí hiệu K ở giữa và số xấp xỉ 39 ở dưới nằm trong khung nét đứt.', 'Potassium element cell showing 19 at the top, symbol K in the middle, and ≈ 39 highlighted at the bottom.') }, [
              [q('Khối lượng nguyên tử của K xấp xỉ 39 amu', 'The atomic mass of K is about 39 amu'), q('Đúng. Số 19 là số hiệu nguyên tử (số proton), còn số ≈ 39 ở dưới là khối lượng nguyên tử tính theo amu.', 'Right. 19 is the atomic number (proton count), while ≈ 39 at the bottom is the atomic mass in amu.')],
              [q('Nguyên tử K có 39 proton trong hạt nhân', 'A K atom has 39 protons in its nucleus'), q('Số proton của K là 19 (số hiệu nguyên tử ở trên), không phải 39.', 'K has 19 protons (the atomic number at the top), not 39.')],
              [q('Nguyên tố K nằm ở chu kì 39', 'Potassium belongs to period 39'), q('Bảng tuần hoàn không có chu kì 39; K ở chu kì 4, con xem lại ý nghĩa số ghi ở phía dưới ô nguyên tố.', 'The periodic table has no period 39; K is in period 4, so check what the bottom number in the cell means.')]
            ], q('Trong ô nguyên tố, số hiệu nguyên tử (19) cho biết số proton, còn số ở dưới (≈ 39) là khối lượng nguyên tử tính bằng amu.', 'In an element cell, the atomic number (19) gives the proton count, while the bottom number (≈ 39) is the atomic mass in amu.')),
          mcFull('c7-pt-apply-h-left', 'real-world', q('Trên bảng tuần hoàn, ô H đứng ở góc trên bên trái, ngay phía trên các kim loại Li, Na, K. Vì sao không gọi H là kim loại?', 'On the periodic table, H sits at the top left, right above metals Li, Na, and K. Why is H not classified as a metal?'),
            { svg: figHLeft, alt: q('Cột gồm ô H màu xanh ở trên đánh dấu hỏi, ngay dưới là ô Li và Na màu cam ghi kim loại.', 'Column showing blue cell H at the top marked ?, above orange cells Li and Na labelled Metal.') }, [
              [q('Vì H là chất khí, không có ánh kim như kim loại', 'Because H is a gas without any metallic shine'), q('Ở điều kiện thường, hydrogen là chất khí, không có ánh kim và không dẫn điện như kim loại.', 'Under everyday conditions hydrogen is a gas, with no metallic shine, and it does not conduct electricity like a metal.')],
              [q('Vì H chỉ có 1 proton, quá ít để thành kim loại', 'Because one proton is too few to make a metal'), q('Số proton ít không quyết định. Lithium chỉ có 3 proton mà là kim loại, còn chlorine có 17 proton lại là phi kim.', 'A small proton count does not decide it. Lithium has only 3 protons yet is a metal, while chlorine has 17 and is a nonmetal.')],
              [q('Vì H là khí hiếm, giống như He ở góc trên bên phải', 'Because H is a noble gas like He at the top right'), q('Khí hiếm hầu như không phản ứng, còn hydrogen cháy được với oxygen.', 'Noble gases hardly react, but hydrogen burns with oxygen.')]
            ], q('H có 1 electron lớp ngoài cùng nên đứng ở cột IA, nhưng tính chất của nó là của phi kim.', 'H has 1 outer electron, so it sits in column IA, but it behaves as a nonmetal.'))
        ]
      },
      review: {
        cards: [
          { id: 'number', front: q('Số ô cho biết gì?', 'What does a cell number tell you?'), back: q('Số proton của nguyên tử.', 'The number of protons in the atom.') },
          { id: 'period', front: q('Con tìm chu kì thế nào?', 'How do you find the period?'), back: q('Đọc số của hàng ngang.', 'Read the horizontal row number.') },
          { id: 'group', front: q('Con tìm nhóm thế nào?', 'How do you find the group?'), back: q('Đọc tên của cột dọc.', 'Read the vertical column label.') },
          { id: 'noble', front: q('Khí hiếm ở đâu?', 'Where are the noble gases?'), back: q('Ở cột ngoài cùng bên phải.', 'In the far-right column.') },
          { id: 'exception', front: q('Vì sao không thể gọi mọi ô bên trái là kim loại?', 'Why can you not call every element on the left a metal?'),
            back: q('Hydrogen ở bên trái và là phi kim.', 'Hydrogen is on the left and is a nonmetal.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js; đã nâng cỡ chữ theo luật 91 và đổi bộ nguyên tố p-table-region-sort (NC-NEON-24). */
(function (root) { root.KL.extendLesson("c7-periodic-table", {
 "figures": {
  "p-cell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"50\" y=\"78\" width=\"14\" height=\"64\" rx=\"4\" fill=\"#64748b\"/><rect x=\"64\" y=\"101\" width=\"92\" height=\"18\" fill=\"#94a3b8\"/><polygon points=\"156,101 184,110 156,119\" fill=\"#94a3b8\"/><rect x=\"222\" y=\"24\" width=\"140\" height=\"172\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"252\" cy=\"54\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"252\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"292\" y=\"124\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" fill=\"#1e3a8a\">Fe</text><text x=\"292\" y=\"162\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">iron</text></svg>",
   "alt": {
    "vi": "Chiếc đinh sắt và ô nguyên tố Fe, chỗ ghi số ô là dấu hỏi.",
    "en": "An iron nail and the Fe element cell, with a question mark in place of the cell number."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"40\" width=\"72\" height=\"62\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"60\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e40af\">H</text><rect x=\"304\" y=\"40\" width=\"72\" height=\"62\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"340\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e40af\">He</text><rect x=\"108\" y=\"40\" width=\"184\" height=\"62\" rx=\"10\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"7 6\"/><text x=\"200\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Khác chu kì?</text><text class=\"en\" x=\"200\" y=\"169\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Different periods?</text></g></svg>",
   "alt": {
    "vi": "Ô H ở mép trái và ô He ở mép phải, giữa là khoảng trống có dấu hỏi.",
    "en": "The H cell at the left edge and the He cell at the right edge, with a gap marked ? between them."
   }
  },
  "p-right": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"110\" y=\"22\" width=\"100\" height=\"82\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"160\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">18</text><text x=\"160\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Ar</text><rect x=\"110\" y=\"114\" width=\"100\" height=\"82\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"160\" y=\"165\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Kr</text><line x1=\"222\" y1=\"155\" x2=\"262\" y2=\"155\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"272,155 262,149 262,161\" fill=\"#ea580c\"/><circle cx=\"304\" cy=\"155\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"304\" y=\"164\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Ô Kr nằm ngay dưới ô Ar trong một cột, bên cạnh Kr có dấu hỏi.",
    "en": "The Kr cell just below the Ar cell in one column, with a question mark beside Kr."
   }
  },
  "p-shell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"40\" width=\"120\" height=\"132\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"90\" y=\"118\" text-anchor=\"middle\" font-size=\"42\" font-weight=\"700\" fill=\"#92400e\">Br</text><rect x=\"168\" y=\"40\" width=\"214\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"275\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Chu kì 4 · VIIA</text><text class=\"en\" x=\"275\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">Period 4 · VIIA</text></g><rect x=\"168\" y=\"114\" width=\"214\" height=\"58\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"275\" y=\"137\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">? lớp · ? e ngoài</text><text class=\"en\" x=\"275\" y=\"160\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">? shells · ? outer e</text></g></svg>",
   "alt": {
    "vi": "Ô Br ghi chu kì 4, nhóm VIIA, kèm dấu hỏi cho số lớp và số electron lớp ngoài cùng.",
    "en": "The Br cell marked period 4, group VIIA, with question marks for the shells and the outer electrons."
   }
  },
  "a-label": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"50,62 74,26 146,26 170,62\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"50\" y=\"62\" width=\"120\" height=\"136\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"110\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Sữa</text><text class=\"en\" x=\"110\" y=\"115\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Milk</text></g><rect x=\"56\" y=\"136\" width=\"108\" height=\"42\" rx=\"6\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2\"/><text x=\"110\" y=\"163\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ca 120 mg</text><rect x=\"212\" y=\"58\" width=\"164\" height=\"68\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"236,124 262,124 230,150\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"235\" y=\"118\" width=\"29\" height=\"6.5\" fill=\"#ffffff\"/><text x=\"294\" y=\"99\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">carbon?</text></svg>",
   "alt": {
    "vi": "Hộp sữa ghi Ca 120 mg, bên cạnh là bóng nói “carbon?”.",
    "en": "A milk carton labelled Ca 120 mg beside a speech bubble saying \"carbon?\"."
   }
  },
  "a-balloon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M104 164 Q92 186 106 212\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"96,168 112,168 104,154\" fill=\"#0284c7\"/><ellipse cx=\"104\" cy=\"90\" rx=\"58\" ry=\"68\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"104\" y=\"88\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#0369a1\">He</text><text x=\"104\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">2 e</text><line x1=\"178\" y1=\"52\" x2=\"228\" y2=\"52\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"238,52 228,46 228,58\" fill=\"#ea580c\"/><rect x=\"252\" y=\"24\" width=\"86\" height=\"54\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\"/><text x=\"295\" y=\"60\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"252\" y=\"84\" width=\"86\" height=\"54\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"295\" y=\"120\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Ne</text><rect x=\"252\" y=\"144\" width=\"86\" height=\"54\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"295\" y=\"180\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Ar</text></svg>",
   "alt": {
    "vi": "Bóng bay ghi He, 2 e; mũi tên chỉ tới ô có dấu hỏi phía trên Ne và Ar.",
    "en": "A balloon marked He, 2 e, with an arrow to a cell marked ? above Ne and Ar."
   }
  }
 },
 "cards": {
  "number": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"24\" width=\"136\" height=\"172\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"54\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">8</text><text x=\"98\" y=\"108\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e3a8a\">O</text><text x=\"98\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Oxygen</text><text x=\"98\" y=\"178\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">16</text><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Số hiệu (= số p)</text><text class=\"en\" x=\"282\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Atomic no.</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Kí hiệu &amp; tên</text><text class=\"en\" x=\"282\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Symbol &amp; name</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Khối lượng nguyên tử</text><text class=\"en\" x=\"282\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Atomic mass</text></g></svg>",
   "alt": {
    "vi": "Ô nguyên tố Oxygen chỉ rõ số hiệu 8, kí hiệu O, tên Oxygen và khối lượng 16.",
    "en": "Oxygen element tile labelling atomic number 8, symbol O, name Oxygen, and mass 16."
   }
  },
  "period": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"312\" height=\"104\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"52\" y=\"58\" width=\"296\" height=\"28\" rx=\"6\" fill=\"#3b82f6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Chu kì = hàng ngang = số lớp e</text><text class=\"en\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Period = row = electron shells</text></g></svg>",
   "alt": {
    "vi": "Bảng tuần hoàn tô nổi bật một hàng ngang chỉ chu kì bằng số lớp electron.",
    "en": "Mini periodic table highlighting a horizontal row showing period equals number of shells."
   }
  },
  "group": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"20\" width=\"312\" height=\"104\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"82\" y=\"26\" width=\"34\" height=\"92\" rx=\"6\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Nhóm = cột dọc = tính chất giống</text><text class=\"en\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Group = column = similar properties</text></g></svg>",
   "alt": {
    "vi": "Bảng tuần hoàn tô nổi bật một cột dọc chỉ nhóm có tính chất tương tự nhau.",
    "en": "Mini periodic table highlighting a vertical column showing group with similar properties."
   }
  },
  "noble": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"32\" y=\"24\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"74\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">2 He</text><rect x=\"32\" y=\"84\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"74\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">10 Ne</text><rect x=\"32\" y=\"144\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"74\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">18 Ar</text><g class=\"bi-svg\"><text class=\"vi\" x=\"260\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0f766e\">Khí hiếm: rất bền</text><text class=\"en\" x=\"260\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0f766e\">Noble gases: very stable</text></g></svg>",
   "alt": {
    "vi": "Cột ngoài cùng bên phải nhóm VIIIA gồm He, Ne, Ar có lớp vỏ bền vững, ít phản ứng.",
    "en": "Rightmost Group VIIIA column He, Ne, Ar with stable outer shells and low reactivity."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-table-region-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Nhớ lại bảng tuần hoàn: mỗi nguyên tố trong các đồ vật sau nằm ở vùng nào?",
     "en": "Think back to the periodic table: where does each element from these everyday things sit?"
    },
    "explain": {
     "vi": "Trên bảng tuần hoàn, bên trái và giữa là vùng kim loại (IA, IIA), góc trên bên phải là vùng phi kim (IVA–VIIA), còn cột ngoài cùng bên phải (VIIIA) là cột khí hiếm.",
     "en": "On the periodic table, the left and centre hold metals (IA, IIA), the upper right holds non-metals (IVA–VIIA), and the far-right column (VIIIA) holds noble gases."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Bên trái bảng",
       "en": "Left side"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Góc trên bên phải",
       "en": "Upper right"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Cột ngoài cùng bên phải",
       "en": "Far-right column"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Lithium (Li) trong pin điện thoại",
       "en": "Lithium (Li) in phone batteries"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">Li</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu Li.",
       "en": "A tile with the symbol Li."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Li đứng ở cột IA sát mép trái bảng tuần hoàn, thuộc vùng kim loại.",
       "en": "Li sits in column IA on the far left of the table, in the metal region."
      }
     },
     {
      "text": {
       "vi": "Magnesium (Mg) trong rau xanh",
       "en": "Magnesium (Mg) in green vegetables"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">Mg</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu Mg.",
       "en": "A tile with the symbol Mg."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mg ở cột IIA phía bên trái bảng tuần hoàn, thuộc vùng kim loại.",
       "en": "Mg sits in column IIA on the left side of the table, in the metal region."
      }
     },
     {
      "text": {
       "vi": "Oxygen (O) trong không khí",
       "en": "Oxygen (O) in the air"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">O</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu O.",
       "en": "A tile with the symbol O."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "O đứng ở chu kì 2, nhóm VIA, thuộc góc trên bên phải (vùng phi kim).",
       "en": "O is in period 2, group VIA, at the upper right (non-metal region)."
      }
     },
     {
      "text": {
       "vi": "Fluorine (F) trong kem đánh răng",
       "en": "Fluorine (F) in toothpaste"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">F</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu F.",
       "en": "A tile with the symbol F."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "F nằm ở nhóm VIIA góc trên bên phải, ngay cạnh cột khí hiếm, là phi kim.",
       "en": "F sits in group VIIA at the upper right, right beside the noble gases, as a non-metal."
      }
     },
     {
      "text": {
       "vi": "Neon (Ne) trong biển hiệu đèn",
       "en": "Neon (Ne) in neon signs"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">Ne</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu Ne.",
       "en": "A tile with the symbol Ne."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Ne thuộc cột VIIIA ngoài cùng bên phải bảng, là khí hiếm.",
       "en": "Ne sits in the far-right VIIIA column, making it a noble gas."
      }
     },
     {
      "text": {
       "vi": "Argon (Ar) trong bóng đèn sợi đốt",
       "en": "Argon (Ar) in filament light bulbs"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"16\" width=\"140\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"700\" fill=\"#1e293b\">Ar</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu Ar.",
       "en": "A tile with the symbol Ar."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Ar đứng ở cột VIIIA ngoài cùng bên phải, là khí hiếm.",
       "en": "Ar is in the far-right VIIIA column as a noble gas."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-find-element-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Một nguyên tử có các lớp electron 2, 5. Cô dặn: tìm hàng trước, tìm cột sau. Sắp các bước để tìm tên nguyên tố.",
     "en": "An atom has shells 2, 5. Your teacher says: find the row first, then the column. Order the steps to name the element."
    },
    "explain": {
     "vi": "2 lớp nên ở chu kì 2. 5 electron lớp ngoài cùng nên ở nhóm VA. Đó là nitrogen (N).",
     "en": "2 shells means period 2. 5 outer electrons means group VA. It is nitrogen (N)."
    },
    "items": [
     {
      "text": {
       "vi": "Đếm số lớp electron: 2",
       "en": "Count the shells: 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"168\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"90.16\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"700\" fill=\"#1e293b\">2, 5</text></svg>",
      "alt": {
       "vi": "Thẻ ghi các lớp electron 2, 5.",
       "en": "A card showing the shells 2, 5."
      }
     },
     {
      "text": {
       "vi": "Tới hàng chu kì 2",
       "en": "Go to the period 2 row"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"17\" width=\"160\" height=\"23\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"20\" y=\"44\" width=\"160\" height=\"23\" rx=\"5\" fill=\"#3b82f6\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"20\" y=\"71\" width=\"160\" height=\"23\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"20\" y=\"98\" width=\"160\" height=\"23\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Bảng nhỏ bốn hàng, hàng thứ hai được tô đậm.",
       "en": "A mini table of four rows with the second row highlighted."
      }
     },
     {
      "text": {
       "vi": "Đếm electron lớp ngoài cùng: 5",
       "en": "Count the outer electrons: 5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"168\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"90.16\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"700\" fill=\"#1e293b\">5 e</text></svg>",
      "alt": {
       "vi": "Thẻ ghi 5 e.",
       "en": "A card showing 5 e."
      }
     },
     {
      "text": {
       "vi": "Tới cột VA, gặp N",
       "en": "Go to column VA and meet N"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"168\" height=\"108\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"93.03999999999999\" text-anchor=\"middle\" font-size=\"64\" font-weight=\"700\" fill=\"#1e293b\">N</text></svg>",
      "alt": {
       "vi": "Ô ghi kí hiệu N.",
       "en": "A tile with the symbol N."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Muốn biết hàng nào, con phải đếm số lớp trước. Xong hàng rồi mới xét cột.",
     "en": "To know the row, count the shells first. Deal with the column after the row."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "An nói: “Oxygen (O) và Fluorine (F) đứng cạnh nhau cùng hàng ngang nên có tính chất hoá học giống nhau hơn Fluorine (F) và Chlorine (Cl) đứng chung cột dọc.” An đúng hay sai? Vì sao?",
   "en": "An says: \"Oxygen (O) and Fluorine (F) share a row, so they are more alike chemically than Fluorine (F) and Chlorine (Cl) in the same column.\" Is An right or wrong? Why?"
  },
  "points": [
   {
    "vi": "An nói sai: F và Cl (cùng cột nhóm VIIA) có tính chất hoá học tương tự nhau hơn.",
    "en": "An is wrong: F and Cl (same column, group VIIA) share much more similar chemistry."
   },
   {
    "vi": "Các nguyên tố cùng nhóm A có cùng số electron lớp ngoài cùng (F và Cl đều có 7 e).",
    "en": "Same-group elements have the same outer electrons (both F and Cl have 7 outer electrons)."
   },
   {
    "vi": "O và F chỉ có cùng số lớp electron (chu kì 2), khác số electron lớp ngoài cùng (6 và 7).",
    "en": "O and F only share shell count (period 2), with different outer electrons (6 vs 7)."
   }
  ],
  "model": {
   "vi": "An nói sai. Các nguyên tố có tính chất hoá học tương tự nhau được xếp thành cùng một cột dọc (nhóm) vì có cùng số electron lớp ngoài cùng (F và Cl đều có 7 e lớp ngoài cùng). Còn O và F đứng cùng hàng ngang nên chỉ giống nhau ở số lớp electron (2 lớp).",
   "en": "An is wrong. Chemically similar elements sit in the same vertical column (group) because they have the same number of outer electrons (both F and Cl have 7). O and F share a row, meaning they only share the same number of shells (2)."
  },
  "explain": {
   "vi": "Tính chất hoá học tương tự nhau đi theo cột dọc (nhóm), không phải theo hàng ngang (chu kì).",
   "en": "Similar chemical properties follow vertical columns (groups), not horizontal rows (periods)."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"34\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"156\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">8</text><text x=\"156\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">O</text><rect x=\"210\" y=\"34\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"252\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">9</text><text x=\"252\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">F</text><rect x=\"210\" y=\"114\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"252\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">17</text><text x=\"252\" y=\"168\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Cl</text><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Chu kì 2</text><text class=\"en\" x=\"56\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Period 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Chu kì 3</text><text class=\"en\" x=\"56\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Period 3</text></g><circle cx=\"346\" cy=\"108\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"346\" y=\"116\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Góc nhỏ bảng tuần hoàn gồm O, F trên chu kì 2 và Cl ngay dưới F ở nhóm VIIA.",
    "en": "Corner of periodic table showing O, F in Period 2 and Cl directly below F in Group VIIA."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

/* Bài 4: đọc ô, chu kì và nhóm trên bảng tuần hoàn. Hình và ví dụ tự soạn. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', TEAL = '#0f766e', BLUE = '#1d4ed8', PURPLE = '#6d28d9', AMBER = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { fill: color || INK, size: size || 21, weight: 800 });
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
    text: q('Đi sang phải, số hiệu nguyên tử tăng. Các nguyên tố cùng chu kì có cùng số lớp electron.', 'Moving right, atomic number increases. Elements in the same period have the same number of occupied electron shells.') };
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
  var figRightOfNa = card(rect(68, 52, 110, 116, '#fff7ed', AMBER) + label(123, 84, '11', '11', AMBER, 22) +
    label(123, 126, 'Na', 'Na', INK, 34) + label(123, 156, '11 p', '11 p', '#dc2626', 20) +
    KL.svg.arrow(184, 110, 216, 110, TEAL, 4) +
    rect(222, 52, 110, 116, '#fff7ed', AMBER) + label(277, 84, '?', '?', AMBER, 22) +
    label(277, 126, 'Mg', 'Mg', INK, 34) + label(277, 156, '? p', '? p', '#dc2626', 20), 220);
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
    id: 'c7-periodic-table', version: 5, minutes: 20,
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
          { type: 'text', text: q('Các nguyên tố cùng nhóm A thường có số electron lớp ngoài cùng bằng nhau. Riêng He có 2 electron, còn Ne và Ar có 8.',
            'Elements in the same main group usually have the same outer electron count. He is an exception with 2 electrons; Ne and Ar have 8.') },
          { type: 'callout', kind: 'myth', text: q('Số 11 trong ô Na cho biết số proton. Khối lượng nguyên tử của Na xấp xỉ 23 amu.',
            'The number 11 in the Na cell gives the proton count. Its atomic mass is about 23 amu.') },
          { type: 'callout', kind: 'myth', text: q('Cùng hàng thì cùng chu kì. Muốn tìm các nguyên tố cùng nhóm, con nhìn theo cột dọc.',
            'A shared row means a shared period. To find elements in one group, follow the vertical column.') },
          { type: 'callout', kind: 'model', text: q('Bảng tương tác chỉ hiện 20 nguyên tố đầu và các nhóm A. Bảng đầy đủ có thêm các cột ở giữa.',
            'The interactive table shows only the first 20 elements and the main groups. The full table has more columns in the middle.') },
          { type: 'check', question: mc('check-row', 'explain', q('Na và Mg cùng hàng. Hai nguyên tố có gì chung?', 'Na and Mg share a row. What do they have in common?'),
            q('Cùng chu kì', 'Same period'), [
              [q('Cùng nhóm', 'Same group'), q('Hàng là chu kì. Cột mới là nhóm.', 'A row is a period. A column is a group.')],
              [q('Cùng số proton', 'Same proton count'), q('Na có 11 proton, Mg có 12.', 'Na has 11 protons and Mg has 12.')]
            ], q('Cùng hàng nghĩa là cùng chu kì.', 'Elements in one row share a period.')) }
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
          mc('p-cell', 'connect', q('Mg có 12 proton. Con tìm Mg ở ô số mấy?', 'Mg has 12 protons. Which cell number holds Mg?'),
            q('Ô 12', 'Cell 12'), [
              [q('Ô 3', 'Cell 3'), q('Số 3 chỉ chu kì của Mg.', 'The number 3 is the period of Mg.')],
              [q('Ô 24', 'Cell 24'), q('24 gần bằng khối lượng nguyên tử của Mg.', '24 is close to the atomic mass of Mg.')]
            ], q('Số ô bằng số proton, nên Mg ở ô 12.', 'The cell number equals the proton count, so Mg is in cell 12.')),
          mc('p-error', 'find-error', q('Một bạn nói Li và Na cùng chu kì vì chung cột. Bạn ấy nhầm ở đâu?', 'A friend says Li and Na share a period because they share a column. Where is the mistake?'),
            q('Cột cho biết nhóm', 'A column gives the group'), [
              [q('Li và Na chung hàng', 'Li and Na share a row'), q('Li ở chu kì 2, Na ở chu kì 3.', 'Li is in period 2 and Na is in period 3.')],
              [q('Cột cho biết số proton', 'A column gives the proton count'), q('Số proton đọc ở ô riêng của mỗi nguyên tố.', 'Read the proton count from each individual element cell.')]
            ], q('Li và Na chung nhóm IA. Chúng nằm ở hai chu kì khác nhau.', 'Li and Na share group IA. They belong to two different periods.')),
          mcFull('c7-pt-err-period-group-o-f', 'find-error', q('Nhìn hai ô O (số 8) và F (số 9) nằm cạnh nhau trên hàng ngang thứ 2, bạn Minh nói O và F cùng nhóm 2. Minh nhầm ở đâu?', 'Seeing cells O (8) and F (9) side by side on horizontal row 2, Minh says O and F are in group 2. What is Minh\'s mistake?'),
            { svg: figRowOF, alt: q('Hai ô O số 8 và F số 9 đặt cạnh nhau trên hàng ngang thứ 2, phía dưới có mũi tên ngang đánh dấu hỏi.', 'Two cells, O (8) and F (9), side by side on row 2, with a horizontal arrow below marked ?.') }, [
              [q('Hàng ngang là chu kì; O và F cùng chu kì 2, khác nhóm', 'A horizontal row is a period; O and F share period 2, not a group'), q('Đúng. Hàng ngang chỉ chu kì, còn cột dọc mới là nhóm; O và F đứng cùng hàng 2 nên cùng chu kì 2.', 'Right. Horizontal rows are periods and vertical columns are groups; O and F share row 2, so they are in period 2.')],
              [q('O và F cùng nhóm vì cả hai đều là phi kim', 'O and F share a group because both are nonmetals'), q('Nhiều cột khác nhau đều chứa phi kim. Muốn cùng nhóm, hai nguyên tố phải nằm trên cùng một cột dọc.', 'Several different columns contain nonmetals. To share a group, two elements must sit in the same vertical column.')],
              [q('O và F không cùng chu kì vì số proton khác nhau', 'O and F are not in the same period because their proton counts differ'), q('Các nguyên tố cùng chu kì luôn có số proton tăng dần từ trái sang phải; O (8) và F (9) đều thuộc chu kì 2.', 'Elements in one period always increase in proton count from left to right; O (8) and F (9) are both in period 2.')]
            ], q('Trên bảng tuần hoàn, hàng ngang là chu kì, cột dọc là nhóm. O và F nằm cùng hàng ngang thứ 2 nên cùng chu kì 2 nhưng khác nhóm.', 'On the periodic table, horizontal rows are periods and vertical columns are groups. O and F share row 2, so they share period 2 but sit in different groups.')),
          mc('p-right', 'what-if', q('Từ ô Cl sang ngay ô bên phải, con gặp nguyên tố thuộc loại nào?', 'If you move one cell to the right from Cl, what type of element do you reach?'),
            q('Khí hiếm', 'Noble gas'), [
              [q('Kim loại', 'Metal'), q('Đa số kim loại ở phía trái và giữa.', 'Most metals are on the left and in the centre.')],
              [q('Phi kim như Cl', 'Nonmetal such as Cl'), q('Cl nằm ngay trước cột khí hiếm.', 'Cl is immediately before the noble gas column.')]
            ], q('Ô bên phải Cl là Ar. Ar thuộc cột khí hiếm.', 'Ar is to the right of Cl. Ar is in the noble gas column.')),
          mcFull('c7-pt-whatif-right-of-na', 'what-if', q('Trên bảng tuần hoàn, ô Na ghi số hiệu 11. Nếu dịch sang ô kế bên phải là Mg, số proton của nguyên tử thay đổi thế nào?', 'On the periodic table, the Na cell has atomic number 11. If you move one cell right to Mg, how does the proton count change?'),
            { svg: figRightOfNa, alt: q('Hai ô liền kề Na ghi 11 proton và mũi tên sang phải chỉ ô Mg có dấu hỏi ở số hiệu và số proton.', 'Two adjacent cells showing Na with 11 protons and an arrow pointing right to Mg with question marks for number and protons.') }, [
              [q('Tăng thêm 1 proton, từ 11 lên 12', 'Increases by 1 proton, from 11 to 12'), q('Đúng. Ô kế bên phải tăng số hiệu nguyên tử thêm 1, mà số hiệu bằng số proton nên tăng từ 11 lên 12.', 'Right. The next cell to the right increases atomic number by 1, and atomic number equals protons, so 11 becomes 12.')],
              [q('Giữ nguyên 11 proton vì nằm trên cùng một hàng', 'Stays at 11 protons because both are in one row'), q('Cùng hàng (cùng chu kì) chỉ có cùng số lớp electron, còn số proton tăng dần 1 đơn vị từ trái sang phải.', 'Sharing a row (period) means the same number of electron shells, while proton count increases by 1 from left to right.')],
              [q('Tăng 1 amu (23 lên 24), proton giữ nguyên', 'Increases by 1 amu (23 to 24), protons stay unchanged'), q('23 và 24 là khối lượng nguyên tử theo amu, còn ô kế bên phải luôn tăng số hiệu (số proton) thêm 1 từ 11 lên 12.', '23 and 24 are atomic masses in amu; moving one cell right always increases atomic number (protons) by 1, from 11 to 12.')]
            ], q('Các ô trong bảng tuần hoàn xếp theo chiều tăng dần số hiệu nguyên tử (số proton), nên ô kế bên phải luôn nhiều hơn 1 proton.', 'Cells are ordered by increasing atomic number (proton count), so the cell immediately to the right always has 1 more proton.')),
          mc('p-shell', 'explain', q('Na và Cl cùng ở chu kì 3. Mỗi nguyên tử có mấy lớp electron?', 'Na and Cl are in period 3. How many occupied electron shells does each atom have?'),
            q('Ba lớp', 'Three shells'), [
              [q('Một lớp', 'One shell'), q('Số lớp electron đọc theo số chu kì.', 'Read the occupied shell count from the period number.')],
              [q('Bảy lớp', 'Seven shells'), q('VIIA là nhóm của Cl, còn Cl ở chu kì 3.', 'VIIA is the group of Cl. Its period is 3.')]
            ], q('Số chu kì bằng số lớp electron.', 'The period number equals the number of occupied electron shells.'))
        ]
      },
      apply: {
        intro: q('Con dùng bảng để tra các kí hiệu gặp ngoài đời.', 'Use the table to check symbols you see in daily life.'),
        questions: [
          mc('a-label', 'real-world', q('Trên nhãn thực phẩm có kí hiệu Na. Con tìm tên nguyên tố ở đâu?', 'A food label shows Na. Where can you look up the element name?'),
            q('Trong ô có kí hiệu Na', 'In the cell with symbol Na'), [
              [q('Ở số chu kì ghi bên lề bảng', 'At the period number beside the table'), q('Số chu kì là số thứ tự của cả hàng ngang.', 'A period number labels a whole row.')],
              [q('Ở đầu nhóm IA', 'At the top of group IA'), q('Tên nhóm dùng cho cả cột, gồm nhiều nguyên tố.', 'The group label stands for a column of several elements.')]
            ], q('Ô Na ghi kí hiệu và tên sodium.', 'The Na cell lists the symbol and the name sodium.')),
          mc('a-balloon', 'real-world', q('Bóng bay có thể chứa helium. Kí hiệu He nằm ở vùng nào?', 'A balloon may contain helium. Where is the symbol He?'),
            q('Cột khí hiếm', 'Noble gas column'), [
              [q('Vùng kim loại ở giữa', 'Metal region in the middle'), q('He nằm tận bên phải, ở cột khí hiếm.', 'He is on the far right, in the noble gas column.')],
              [q('Cùng ô với hydrogen', 'In the same cell as hydrogen'), q('Hydrogen là H, có ô riêng.', 'Hydrogen is H and has its own cell.')]
            ], q('Helium thuộc nhóm VIIIA, cột ngoài cùng bên phải.', 'Helium belongs to group VIIIA, the far-right column.')),
          mcFull('c7-pt-apply-cell-k', 'real-world', q('Trên bảng dinh dưỡng trái chuối ghi potassium (kí hiệu K). Tra ô nguyên tố thấy ghi số 19 ở trên và ≈ 39 ở dưới. Số ≈ 39 cho biết gì?', 'A banana nutrition label lists potassium (symbol K). Its periodic-table cell shows 19 at the top and ≈ 39 at the bottom. What does ≈ 39 mean?'),
            { svg: figCellK, alt: q('Ô nguyên tố potassium ghi 19 ở trên, kí hiệu K ở giữa và số xấp xỉ 39 ở dưới nằm trong khung nét đứt.', 'Potassium element cell showing 19 at the top, symbol K in the middle, and ≈ 39 highlighted at the bottom.') }, [
              [q('Khối lượng nguyên tử của K xấp xỉ 39 amu', 'The atomic mass of K is about 39 amu'), q('Đúng. Số 19 là số hiệu nguyên tử (số proton), còn số ≈ 39 ở dưới là khối lượng nguyên tử tính theo amu.', 'Right. 19 is the atomic number (proton count), while ≈ 39 at the bottom is the atomic mass in amu.')],
              [q('Nguyên tử K có 39 proton trong hạt nhân', 'A K atom has 39 protons in its nucleus'), q('Số proton của K là 19 (số hiệu nguyên tử ở trên), không phải 39.', 'K has 19 protons (the atomic number at the top), not 39.')],
              [q('Nguyên tố K nằm ở chu kì 39', 'Potassium belongs to period 39'), q('Bảng tuần hoàn không có chu kì 39; K ở chu kì 4, còn 39 là khối lượng nguyên tử theo amu.', 'There is no period 39; K is in period 4, and 39 is its atomic mass in amu.')]
            ], q('Trong ô nguyên tố, số hiệu nguyên tử (19) cho biết số proton, còn số ở dưới (≈ 39) là khối lượng nguyên tử tính bằng amu.', 'In an element cell, the atomic number (19) gives the proton count, while the bottom number (≈ 39) is the atomic mass in amu.')),
          mcFull('c7-pt-apply-h-left', 'real-world', q('Trên bảng tuần hoàn, ô H đứng ở góc trên bên trái, ngay phía trên các kim loại Li, Na, K. Vì sao không gọi H là kim loại?', 'On the periodic table, H sits at the top left, right above metals Li, Na, and K. Why is H not classified as a metal?'),
            { svg: figHLeft, alt: q('Cột gồm ô H màu xanh ở trên đánh dấu hỏi, ngay dưới là ô Li và Na màu cam ghi kim loại.', 'Column showing blue cell H at the top marked ?, above orange cells Li and Na labelled Metal.') }, [
              [q('Vì H là phi kim dù đứng ở phía bên trái bảng', 'Because H is a nonmetal even though it sits on the left'), q('Đúng. Đa số nguyên tố bên trái là kim loại, nhưng hydrogen là ngoại lệ vì nó là phi kim.', 'Right. Most elements on the left are metals, but hydrogen is an exception: it is a nonmetal.')],
              [q('Vì H là khí hiếm giống He ở cột ngoài cùng', 'Because H is a noble gas like He in the far-right column'), q('Khí hiếm nằm ở cột ngoài cùng bên phải (He, Ne, Ar). Hydrogen là phi kim, không phải khí hiếm.', 'Noble gases sit in the far-right column (He, Ne, Ar). Hydrogen is a nonmetal, not a noble gas.')],
              [q('Vì H có 2 proton nên không thuộc nhóm IA', 'Because H has 2 protons and does not belong to group IA'), q('Hydrogen có 1 proton (số hiệu 1); 2 proton là của helium (He).', 'Hydrogen has 1 proton (atomic number 1); 2 protons belongs to helium (He).')]
            ], q('Hydrogen nằm bên trái bảng tuần hoàn nhưng lại là phi kim. Đây là ngoại lệ cần nhớ khi nhìn vùng kim loại.', 'Hydrogen sits on the left side of the periodic table yet is a nonmetal, an important exception to the left-side metal region.'))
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
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-periodic-table", {
 "figures": {
  "p-cell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"122\" y=\"24\" width=\"156\" height=\"172\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"152\" cy=\"54\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"152\" y=\"62\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e3a8a\">Mg</text><text x=\"200\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Magnesium</text><text x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">24</text></svg>",
   "alt": {
    "vi": "Ô nguyên tố Magnesium ghi Mg, khối lượng 24 và dấu hỏi cho số hiệu nguyên tử.",
    "en": "Magnesium tile showing Mg, atomic mass 24, and ? for atomic number at top-left."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"34\" width=\"84\" height=\"68\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"86\" y=\"76\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">Li</text><rect x=\"44\" y=\"114\" width=\"84\" height=\"68\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"86\" y=\"156\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">Na</text><rect x=\"156\" y=\"42\" width=\"222\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"267\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Cùng cột = cùng chu kì?</text><text class=\"en\" x=\"267\" y=\"87\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Same col = same period?</text></g><circle cx=\"267\" cy=\"154\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"267\" y=\"162\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cột nhóm IA gồm Li hàng 2, Na hàng 3 hỏi chung cột có cùng chu kì.",
    "en": "Group IA column with Li in row 2 and Na in row 3 asking if same column means same period."
   }
  },
  "p-right": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"48\" width=\"118\" height=\"122\" rx=\"12\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><text x=\"103\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">VIIA</text><text x=\"103\" y=\"134\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#854d0e\">17 Cl</text><line x1=\"170\" y1=\"110\" x2=\"221\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"230,110 221,114.1 221,106\" fill=\"#ea580c\"/><rect x=\"238\" y=\"48\" width=\"118\" height=\"122\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"297\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">VIIIA</text><text x=\"297\" y=\"138\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Chu kì 3 có ô Cl (VIIA) nối mũi tên sang ô bên phải (VIIIA) gắn dấu hỏi.",
    "en": "Part of Period 3 showing Cl (Group VIIA) with an arrow to the right tile (Group VIIIA) marked ?."
   }
  },
  "p-shell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"352\" height=\"72\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"34\" y=\"44\" width=\"76\" height=\"52\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"72\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">11 Na</text><rect x=\"290\" y=\"44\" width=\"76\" height=\"52\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"328\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">17 Cl</text><text x=\"200\" y=\"77\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#64748b\">· · ·</text><rect x=\"64\" y=\"132\" width=\"272\" height=\"60\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Chu kì 3 → ? lớp e</text><text class=\"en\" x=\"200\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Period 3 → ? shells</text></g></svg>",
   "alt": {
    "vi": "Hàng ngang chu kì 3 nổi bật ô Na (11) và Cl (17) kèm dấu hỏi số lớp electron.",
    "en": "Period 3 row highlighting Na (11) and Cl (17) asking how many electron shells each has."
   }
  },
  "a-label": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"54\" width=\"152\" height=\"112\" rx=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">Na: 800 mg</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Nhãn gói mì</text><text class=\"en\" x=\"100\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Food label</text></g><line x1=\"182\" y1=\"110\" x2=\"224\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"232,110 224,113.6 224,106.4\" fill=\"#2563eb\"/><rect x=\"240\" y=\"54\" width=\"136\" height=\"112\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"308\" y=\"120\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Nhãn dinh dưỡng ghi Na: 800 mg nối mũi tên sang bảng tuần hoàn thu nhỏ kèm dấu hỏi.",
    "en": "Nutrition label showing Na: 800 mg pointing to a mini periodic table with ?."
   }
  },
  "a-balloon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"42\" width=\"146\" height=\"136\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"168\" y=\"42\" width=\"88\" height=\"136\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"262\" y=\"42\" width=\"44\" height=\"136\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"89\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Kim loại</text><text class=\"en\" x=\"89\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Metals</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"212\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Phi kim</text><text class=\"en\" x=\"212\" y=\"127\" text-anchor=\"middle\" font-size=\"13\" fill=\"#92400e\">Non-metals</text></g><ellipse cx=\"348\" cy=\"86\" rx=\"28\" ry=\"36\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"348\" y=\"94\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0369a1\">He</text><text x=\"348\" y=\"166\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Bảng tuần hoàn chia 3 vùng kim loại, phi kim, khí hiếm cùng quả bóng ghi He kèm dấu hỏi.",
    "en": "Periodic table shaded into metals, nonmetals, noble gases beside a He balloon with ?."
   }
  }
 },
 "cards": {
  "number": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"24\" width=\"136\" height=\"172\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"58\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">8</text><text x=\"102\" y=\"108\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#1e3a8a\">O</text><text x=\"102\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Oxygen</text><text x=\"102\" y=\"178\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">16</text><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Số hiệu (= số p)</text><text class=\"en\" x=\"284\" y=\"67\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Atomic no.</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Kí hiệu &amp; tên</text><text class=\"en\" x=\"284\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Symbol &amp; name</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Khối lượng NT</text><text class=\"en\" x=\"284\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Atomic mass</text></g></svg>",
   "alt": {
    "vi": "Ô nguyên tố Oxygen chỉ rõ số hiệu 8, kí hiệu O, tên Oxygen và khối lượng 16.",
    "en": "Oxygen element tile labelling atomic number 8, symbol O, name Oxygen, and mass 16."
   }
  },
  "period": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"312\" height=\"106\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"52\" y=\"64\" width=\"296\" height=\"28\" rx=\"6\" fill=\"#3b82f6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Chu kì = hàng ngang = số lớp e</text><text class=\"en\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Period = row = electron shells</text></g></svg>",
   "alt": {
    "vi": "Bảng tuần hoàn tô nổi bật một hàng ngang chỉ chu kì bằng số lớp electron.",
    "en": "Mini periodic table highlighting a horizontal row showing period equals number of shells."
   }
  },
  "group": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"312\" height=\"106\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"82\" y=\"30\" width=\"34\" height=\"94\" rx=\"6\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Nhóm = cột dọc = tính chất giống</text><text class=\"en\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Group = column = similar traits</text></g></svg>",
   "alt": {
    "vi": "Bảng tuần hoàn tô nổi bật một cột dọc chỉ nhóm có tính chất tương tự nhau.",
    "en": "Mini periodic table highlighting a vertical column showing group with similar properties."
   }
  },
  "noble": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"86\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">2 He</text><rect x=\"44\" y=\"84\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"86\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">10 Ne</text><rect x=\"44\" y=\"144\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/><text x=\"86\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#115e59\">18 Ar</text><g class=\"bi-svg\"><text class=\"vi\" x=\"268\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0f766e\">Khí hiếm: rất bền</text><text class=\"en\" x=\"268\" y=\"117\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0f766e\">Noble gases: very stable</text></g></svg>",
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
     "vi": "Xếp mỗi nguyên tố vào đúng vùng của nó trên bảng tuần hoàn (Kim loại, Phi kim, hay Khí hiếm).",
     "en": "Sort each element into its region on the periodic table (Metal, Non-metal, or Noble gas)."
    },
    "explain": {
     "vi": "Trên bảng tuần hoàn, kim loại chiếm phần lớn bên trái và giữa, phi kim nằm góc trên bên phải (cùng H), còn khí hiếm xếp ở cột cuối cùng bên phải (nhóm VIIIA).",
     "en": "Metals fill the left and centre, non-metals sit in the upper right (plus H), and noble gases occupy the far-right column (group VIIIA)."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Kim loại",
       "en": "Metal"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Phi kim",
       "en": "Non-metal"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Khí hiếm",
       "en": "Noble gas"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Sodium (Na, nhóm IA)",
       "en": "Sodium (Na, group IA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">11 Na</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">IA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 11 Na ở bên trái bảng tuần hoàn.",
       "en": "Element tile 11 Na on the left of the table."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Na nằm ở cột đầu tiên bên trái (nhóm IA), là kim loại điển hình.",
       "en": "Na sits on the far left (group IA) and is a typical metal."
      }
     },
     {
      "text": {
       "vi": "Magnesium (Mg, nhóm IIA)",
       "en": "Magnesium (Mg, group IIA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">12 Mg</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">IIA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 12 Mg ở nhóm IIA.",
       "en": "Element tile 12 Mg in Group IIA."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mg nằm ở vùng bên trái bảng tuần hoàn (nhóm IIA), thuộc nhóm kim loại.",
       "en": "Mg lies on the left side (group IIA) in the metal region."
      }
     },
     {
      "text": {
       "vi": "Oxygen (O, nhóm VIA)",
       "en": "Oxygen (O, group VIA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">8 O</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VIA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 8 O ở góc trên bên phải.",
       "en": "Element tile 8 O at upper right."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "O nằm ở góc trên bên phải (nhóm VIA), là phi kim.",
       "en": "O is in the upper right (group VIA), a non-metal."
      }
     },
     {
      "text": {
       "vi": "Chlorine (Cl, nhóm VIIA)",
       "en": "Chlorine (Cl, group VIIA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">17 Cl</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VIIA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 17 Cl ở nhóm VIIA.",
       "en": "Element tile 17 Cl in Group VIIA."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Cl nằm ở nhóm VIIA góc trên bên phải, là phi kim hoạt động mạnh.",
       "en": "Cl sits in group VIIA on the upper right as a reactive non-metal."
      }
     },
     {
      "text": {
       "vi": "Helium (He, nhóm VIIIA)",
       "en": "Helium (He, group VIIIA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">2 He</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VIIIA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 2 He ở cột ngoài cùng bên phải.",
       "en": "Element tile 2 He in rightmost column."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "He nằm ở cột ngoài cùng bên phải (nhóm VIIIA), là khí hiếm.",
       "en": "He sits in the rightmost column (group VIIIA) as a noble gas."
      }
     },
     {
      "text": {
       "vi": "Neon (Ne, nhóm VIIIA)",
       "en": "Neon (Ne, group VIIIA)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">10 Ne</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">VIIIA</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố 10 Ne ở cột ngoài cùng bên phải.",
       "en": "Element tile 10 Ne in rightmost column."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Ne thuộc cột cuối cùng nhóm VIIIA nên là khí hiếm.",
       "en": "Ne is in the final column, group VIIIA, making it a noble gas."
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
     "vi": "Biết nguyên tử aluminium (nhôm) có 13 proton và 3 lớp electron (2, 8, 3). Sắp các bước tìm vị trí Al trên bảng tuần hoàn.",
     "en": "An aluminium atom has 13 protons and 3 shells (2, 8, 3). Order the steps to locate Al on the periodic table."
    },
    "explain": {
     "vi": "Số proton chỉ số ô, số lớp electron chỉ chu kì (hàng), còn số electron lớp ngoài cùng chỉ nhóm A (cột).",
     "en": "Proton count gives cell number, shell count gives period (row), and outer electrons give group A (column)."
    },
    "items": [
     {
      "text": {
       "vi": "Tìm số hiệu Z=13",
       "en": "Find atomic number Z=13"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">13 p → #13</text></svg>",
      "alt": {
       "vi": "Thẻ 13 proton suy ra ô số 13.",
       "en": "Card 13 protons means cell 13."
      }
     },
     {
      "text": {
       "vi": "Chọn hàng ngang chu kì 3",
       "en": "Pick row for period 3"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"22\" width=\"148\" height=\"62\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"32\" y=\"60\" width=\"136\" height=\"18\" rx=\"4\" fill=\"#3b82f6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"108\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Hàng 3</text><text class=\"en\" x=\"100\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Row 3</text></g></svg>",
      "alt": {
       "vi": "Bảng thu nhỏ tô sáng hàng ngang số 3 ứng với 3 lớp e.",
       "en": "Mini table highlighting row 3 for 3 electron shells."
      }
     },
     {
      "text": {
       "vi": "Chọn cột dọc nhóm IIIA",
       "en": "Pick column for group IIIA"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"22\" width=\"148\" height=\"62\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"92\" y=\"26\" width=\"22\" height=\"54\" rx=\"4\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"108\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Cột IIIA</text><text class=\"en\" x=\"100\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Col IIIA</text></g></svg>",
      "alt": {
       "vi": "Bảng thu nhỏ tô sáng cột nhóm IIIA ứng với 3 e ngoài cùng.",
       "en": "Mini table highlighting column IIIA for 3 outer electrons."
      }
     },
     {
      "text": {
       "vi": "Đọc ô giao nhau: Al",
       "en": "Read intersection cell: Al"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">13 Al</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3 · IIIA</text></svg>",
      "alt": {
       "vi": "Ô giao giữa hàng 3 và cột IIIA hiện nổi bật 13 Al.",
       "en": "Intersection of row 3 and column IIIA showing 13 Al."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Số proton (13) cho biết ngay số hiệu nguyên tử và số thứ tự ô là 13.",
     "en": "The 13 protons immediately tell us the atomic number and cell number is 13."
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"110\" y=\"34\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"152\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">8</text><text x=\"152\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">O</text><rect x=\"206\" y=\"34\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"248\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">9</text><text x=\"248\" y=\"88\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">F</text><rect x=\"206\" y=\"114\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"248\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">17</text><text x=\"248\" y=\"168\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Cl</text><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">CK 2</text><text class=\"en\" x=\"64\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" fill=\"#475569\">Period 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">CK 3</text><text class=\"en\" x=\"64\" y=\"170\" text-anchor=\"middle\" font-size=\"12\" fill=\"#475569\">Period 3</text></g><circle cx=\"342\" cy=\"108\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"342\" y=\"116\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Góc nhỏ bảng tuần hoàn gồm O, F trên chu kì 2 và Cl ngay dưới F ở nhóm VIIA.",
    "en": "Corner of periodic table showing O, F in Period 2 and Cl directly below F in Group VIIA."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */

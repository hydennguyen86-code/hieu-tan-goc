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
    return rect(x, y, 55, 59, fill, stroke) + label(x + 27.5, y + 19, number, number, stroke, 16) +
      label(x + 27.5, y + 46, symbol, symbol, stroke, 22);
  }
  var cell = card(rect(124, 15, 152, 150, '#ecfeff', TEAL) + label(200, 45, '11', '11', TEAL) +
    label(200, 88, 'Na', 'Na', TEAL, 33) + label(200, 120, 'sodium', 'sodium', TEAL) +
    label(200, 150, '≈ 23', '≈ 23', TEAL, 16) + label(200, 193, 'Ô nguyên tố', 'Element cell'), 230);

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

  KL.registerLesson({
    id: 'c7-periodic-table', version: 3, minutes: 20,
    summary: q('Mỗi nguyên tố có một địa chỉ. Con thử tìm sodium rồi đọc hàng và cột của nó.', 'Every element has an address. Find sodium and read its row and column.'),
    terms: [
      q('ô nguyên tố', 'element cell'), q('số hiệu nguyên tử', 'atomic number'),
      q('chu kì', 'period'), q('nhóm', 'group'), q('khí hiếm', 'noble gas')
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Đọc bảng tuần hoàn', 'Read the periodic table in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=KHTN+7+so+luoc+ve+bang+tuan+hoan' },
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
          Object.assign(mc('p-cell', 'connect', q('Mg có 12 proton. Con tìm Mg ở ô số mấy?', 'Mg has 12 protons. Which cell number holds Mg?'),
            q('Ô 12', 'Cell 12'), [
              [q('Ô 3', 'Cell 3'), q('Số 3 chỉ chu kì của Mg.', 'The number 3 is the period of Mg.')],
              [q('Ô 24', 'Cell 24'), q('24 gần bằng khối lượng nguyên tử của Mg.', '24 is close to the atomic mass of Mg.')]
            ], q('Số ô bằng số proton, nên Mg ở ô 12.', 'The cell number equals the proton count, so Mg is in cell 12.')), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối số proton trong hạt nhân với số thứ tự ô trong bảng tuần hoàn\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Bài trước: Nguyên tử & nguyên tố</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Earlier: Atoms & elements</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">Mg có Z = 12 proton</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">Số proton đặc trưng nguyên tố</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">Protons define the element</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Vị trí trong bảng tuần hoàn</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Periodic table cell</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">Số thứ tự ô = Z = 12</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">Đặt ngay ô số 12</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">Located in cell 12</text></svg>", alt: {"vi":"Số thứ tự ô nguyên tố trong bảng tuần hoàn bằng đúng số proton trong hạt nhân nguyên tử.","en":"An element’s cell number in the periodic table equals the number of protons in its nucleus."} } }),
          mc('p-error', 'find-error', q('Một bạn nói Li và Na cùng chu kì vì chung cột. Bạn ấy nhầm ở đâu?', 'A friend says Li and Na share a period because they share a column. Where is the mistake?'),
            q('Cột cho biết nhóm', 'A column gives the group'), [
              [q('Li và Na chung hàng', 'Li and Na share a row'), q('Li ở chu kì 2, Na ở chu kì 3.', 'Li is in period 2 and Na is in period 3.')],
              [q('Cột cho biết số proton', 'A column gives the proton count'), q('Số proton đọc ở ô riêng của mỗi nguyên tố.', 'Read the proton count from each individual element cell.')]
            ], q('Li và Na chung nhóm IA. Chúng nằm ở hai chu kì khác nhau.', 'Li and Na share group IA. They belong to two different periods.')),
          mc('p-right', 'what-if', q('Từ ô Cl sang ngay ô bên phải, con gặp nguyên tố thuộc loại nào?', 'If you move one cell to the right from Cl, what type of element do you reach?'),
            q('Khí hiếm', 'Noble gas'), [
              [q('Kim loại', 'Metal'), q('Đa số kim loại ở phía trái và giữa.', 'Most metals are on the left and in the centre.')],
              [q('Phi kim như Cl', 'Nonmetal such as Cl'), q('Cl nằm ngay trước cột khí hiếm.', 'Cl is immediately before the noble gas column.')]
            ], q('Ô bên phải Cl là Ar. Ar thuộc cột khí hiếm.', 'Ar is to the right of Cl. Ar is in the noble gas column.')),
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
            ], q('Helium thuộc nhóm VIIIA, cột ngoài cùng bên phải.', 'Helium belongs to group VIIIA, the far-right column.'))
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

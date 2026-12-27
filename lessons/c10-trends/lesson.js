/* Lesson: c10-trends — Xu hướng biến đổi trong bảng tuần hoàn (Hoá học 10, Chương 2, Bài 6–8). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-trends/tug-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (amu|pm|electron|proton|kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var EL = M.EL;
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (c || GREY) + '" stroke-width="2.5"/>'; }
  /** An atom drawn to scale, 0.3 px per pm. */
  function atom(x, y, k, c) { return '<circle class="atom" data-el="' + k + '" cx="' + x + '" cy="' + y + '" r="' + r1(EL[k][1] * 0.3) + '" fill="' + (c || '#dbeafe') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cell(x, y, s, c) { return tile(x, y, 58, 40, c) + same(x + 29, y + 28, s); }
  /** Nucleus with a charge, inner shell, outer shell. */
  function core(x, y, plus, inner, outer) { return ring(x, y, 45, '#64748b') + ring(x, y, 60) + dot(x, y, 31, '#fca5a5') + same(x, y + 7, plus) + inner + outer; }

  var figHook = card(tile(20, 30, 110, 96, '#fee2e2') + same(75, 80, 'Na', INK, 30) + same(75, 110, 'Z = 11') + go(140, 80, 250, 80, BLUE) + tile(260, 30, 110, 96, '#dcfce7') + same(315, 80, 'Cl', INK, 30) + same(315, 110, 'Z = 17') + same(195, 56, '?', RED, 32), 150);

  /* learning part 1: size */
  var figRow = card(atom(74, 76, 'Na') + atom(196, 76, 'Mg') + atom(312, 76, 'Cl') + same(74, 84, 'Na') + same(196, 84, 'Mg') + same(312, 84, 'Cl') + go(60, 150, 340, 150, BLUE) + lab(200, 180, 'thêm proton, co lại', 'more protons, smaller'), 210);
  var figCol = card(atom(66, 80, 'Li') + atom(178, 80, 'Na') + atom(314, 80, 'K') + same(66, 88, 'Li') + same(178, 88, 'Na') + same(314, 88, 'K') + lab(200, 172, 'thêm lớp, to ra', 'more shells, larger', RED), 208);
  var figShield = card(core(90, 84, '11+', [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return dot(90 + 45 * Math.cos(i * 0.785), 84 + 45 * Math.sin(i * 0.785), 5, '#60a5fa'); }).join(''), dot(150, 84, 7, RED)) + same(290, 60, '11 − 10 = 1', BLUE, 26) + lab(290, 104, 'lớp trong che', 'inner shells block'), 168);

  /* learning part 2: pull on electrons */
  var figEN = card(['C', 'N', 'O', 'F'].map(function (k, i) { var h = EL[k][2] * 24, d = String(EL[k][2]); return '<rect x="' + (29 + i * 84) + '" y="' + r1(130 - h) + '" width="72" height="' + r1(h) + '" fill="#93c5fd"/>' + same(65 + i * 84, 156, k) + S.t(65 + i * 84, r1(130 - h) + 26, d.replace('.', ','), d, { size: 22, weight: 800, fill: INK }); }).join('') + path('M24,130 H372', INK, 4), 172);
  var TABLE = [['Li', 'C', 'N', 'O', 'F'], ['Na', '', '', 'S', 'Cl'], ['K', '', '', '', 'Br']];
  function table(x, y, tint) { return TABLE.map(function (r, j) { return r.map(function (s, i) { return s ? cell(x + i * 60, y + j * 42, s, tint(i, j)) : tile(x + i * 60, y + j * 42, 58, 40, '#f1f5f9'); }).join(''); }).join(''); }
  var figMetal = card(table(14, 14, function (i) { return i ? '#f1f5f9' : '#fdba74'; }) + go(350, 24, 350, 134, RED) + go(300, 160, 30, 160, RED) + lab(210, 186, 'dễ nhường electron hơn', 'gives electrons more easily', RED), 222);
  var figNon = card(table(14, 50, function (i) { return i > 1 ? '#86efac' : '#f1f5f9'; }) + go(350, 172, 350, 62, GREEN) + go(30, 34, 300, 34, GREEN), 192);

  /* learning part 3: oxides */
  var figOx = card([['Na₂O', '#93c5fd'], ['Al₂O₃', '#e9d5ff'], ['SO₃', '#fca5a5']].map(function (k, i) { return tile(20 + i * 124, 26, 112, 56, k[1]) + same(76 + i * 124, 62, k[0], INK, 26); }).join('') + lab(76, 112, 'base', 'basic', BLUE) + lab(200, 112, 'cả hai', 'both', '#7e22ce') + lab(324, 112, 'acid', 'acidic', RED), 144);
  var figVal = card([['Na₂O', '1'], ['MgO', '2'], ['SO₃', '6'], ['Cl₂O₇', '7']].map(function (k, i) { return same(54 + i * 98, 60, k[0], INK, 24) + same(54 + i * 98, 104, k[1], RED, 28); }).join(''), 130);

  /* questions */
  var figC1 = card(tile(120, 14, 80, 56, '#ffedd5') + same(160, 52, 'Mg', INK, 28) + tile(120, 74, 80, 56, '#ffedd5') + same(160, 112, 'Ca', INK, 28) + lab(290, 52, '3 lớp', '3 shells', BLUE) + lab(290, 112, '4 lớp', '4 shells', BLUE), 144);
  var figC2 = card(ring(90, 80, 22) + ring(90, 80, 36) + dot(90, 80, 10, '#fca5a5') + same(90, 150, 'F (9+)') + [22, 34, 46, 58, 68].map(function (r) { return ring(290, 80, r - 8); }).join('') + dot(290, 80, 10, '#fca5a5') + same(290, 168, 'I (53+)'), 186);
  var figP1 = card(cell(60, 40, 'Na', '#fdba74') + cell(280, 40, 'Cl', '#86efac') + same(89, 110, '11 e', BLUE) + same(309, 110, '17 e', BLUE) + same(200, 72, '< ?', RED, 32), 134);
  var figP2 = card(ring(90, 76, 44) + dot(90, 76, 32, '#fca5a5') + same(90, 83, '17+') + go(192, 76, 142, 76, BLUE) + dot(208, 76, 7, '#60a5fa') + same(310, 84, 'Cl⁻ ?', RED, 32) + same(90, 148, 'Cl'), 166);
  var figP3 = card(tile(60, 26, 100, 90, '#e0e7ff') + same(110, 70, 'Ne', INK, 34) + same(110, 102, '2, 8', BLUE) + same(280, 84, '−', GREY, 40), 142);
  var figP4 = card(tile(40, 50, 128, 50, '#fdba74') + tile(168, 50, 192, 50, '#fca5a5') + same(104, 83, 'R') + same(264, 83, 'O: 60%') + same(200, 136, 'RO₃', INK, 26), 156);
  var figP5 = card(table(50, 14, function (i, j) { return i === 0 && j === 2 || i === 3 && j < 2 ? '#fde68a' : '#f8fafc'; }), 152);
  var figP6 = card(ring(100, 90, 34) + ring(100, 90, 48) + ring(100, 90, 66) + ring(100, 90, 80) + dot(100, 90, 23, '#fca5a5') + same(100, 97, '20') + dot(180, 90, 7, RED) + dot(20, 90, 7, RED) + same(300, 76, '2, 8, 8, 2', BLUE, 26) + same(300, 124, '?', RED, 32), 184);
  var figA1 = card([0, 1, 2, 3, 4, 5].map(function (i) { return dot(56 + i * 36, 60, i % 2 ? 19 : 11, i % 2 ? '#c4b5fd' : '#fdba74') + dot(56 + i * 36, 100, 11, '#fdba74'); }).join('') + go(12, 60, 32, 60, RED) + go(286, 60, 260, 60, RED) + same(330, 60, 'K⁺', '#7c3aed') + same(330, 108, 'Na⁺', ORANGE), 138);
  var figA2 = card(dot(60, 80, 16, '#fca5a5') + dot(130, 60, 7, '#60a5fa') + dot(340, 60, 7, '#60a5fa') + path('M60,110 H130', ORANGE, 4) + path('M60,128 H340', BLUE, 4) + same(152, 110, 'r', ORANGE) + same(210, 156, '3r', BLUE), 172);
  var figA3 = card(tile(30, 26, 120, 90, '#fff7ed') + path('M90,26 V116 M30,71 H150', GREY, 5) + same(90, 146, 'Al', INK, 26) + '<path d="M250,70 H350 L336,120 H264 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="2.5"/>' + dot(300, 66, 13, '#e2e8f0') + path('M280,40 q6,-10 0,-20 M320,40 q6,-10 0,-20', RED, 4) + same(300, 146, 'Na', INK, 26), 164);
  var figSummary = card(table(14, 40, function (i, j) { return i > 2 && j < 2 ? '#86efac' : i ? '#f1f5f9' : '#fdba74'; }) + go(30, 24, 300, 24, BLUE) + go(350, 50, 350, 160, RED), 182);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-trends',
    version: 1,
    minutes: 35,
    summary: q('Con giải thích được vì sao nguyên tử nhỏ dần khi sang phải, to dần khi xuống dưới, và dùng điều đó để đoán tính kim loại, phi kim.', 'Explain why atoms shrink to the right and grow downwards, and use that to predict metals and nonmetals.'),
    terms: [q('bán kính nguyên tử', 'atomic radius'), q('độ âm điện', 'electronegativity'), q('tính kim loại', 'metallic character'), q('oxide cao nhất', 'highest oxide')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h', verified: '2026-12-27', title: q('Xu hướng biến đổi một số tính chất của nguyên tử, Hoá học 10', 'Trends in the properties of atoms, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7RLL7OOQkUc' },
      { kind: 'video', lang: 'en', source: 'chemistryinaminute', verified: '2026-12-27', title: q('Điện tích hiệu dụng và các xu hướng trong bảng tuần hoàn (tiếng Anh)', 'Effective Nuclear Charge and Periodic Trends'), url: 'https://www.youtube.com/watch?v=AR0im-lKSv0' }
    ],
    steps: {
      hook: {
        scenario: q('Từ sodium sang chlorine, mỗi ô lại thêm một proton và một electron. Nguyên tử nặng dần lên.', 'From sodium to chlorine, each step adds a proton and an electron. The atoms get heavier.'),
        prompt: q('Còn kích thước của nguyên tử thì sao?', 'What happens to their size?'),
        figure: { svg: figHook, alt: q('Mũi tên từ ô sodium tới ô chlorine với dấu hỏi.', 'An arrow from the sodium tile to the chlorine tile with a question mark.') },
        options: [
          { text: q('To dần, vì chứa nhiều hạt hơn', 'They grow, as they hold more particles') },
          { text: q('Nhỏ dần', 'They shrink') },
          { text: q('Không đổi, vì cùng ba lớp', 'No change, as all have three shells') }
        ],
        answer: 1,
        reveal: q('Thêm hạt mà lại nhỏ đi! Các electron mới vào cùng một lớp, không cần chỗ xa hơn. Còn hạt nhân có thêm proton nên kéo cả vỏ lại gần. Cuộc giằng co giữa hạt nhân và lớp ngoài giải thích gần hết bảng tuần hoàn.', 'More particles, yet smaller! New electrons join the same shell and need no room farther out. The nucleus gains protons, so it pulls the shells in. This tug between nucleus and outer shell explains most of the periodic table.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Bán kính tính bằng picomet (pm), một phần nghìn tỉ mét.', 'Guess first, then see the result. Only the first guess of each case counts. Radii are in picometres (pm), a trillionth of a metre.'),
        widget: 'c10-trends/tug-lab',
        tasks: [
          { id: 'c10tr-t1', auto: true, text: q('Mở To hay nhỏ? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Large or small? Get 4 cases right on the first guess.') },
          { id: 'c10tr-t2', auto: true, text: q('Mở Giằng co electron. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Electron tug of war. Get 4 cases right on the first guess.') },
          { id: 'c10tr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con giữ dây diều chặt hơn khi diều ở gần hay ở xa?', 'Answer for yourself, then tick: is a kite easier to control when it is near or far?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('To nhỏ do đâu?', 'What decides the size?'),
            items: [
              { svg: figRow, alt: q('Sodium, magnesium, chlorine nhỏ dần từ trái sang phải.', 'Sodium, magnesium and chlorine shrink from left to right.'), text: q('Trong một chu kì, số lớp giữ nguyên mà proton tăng. Hạt nhân kéo mạnh hơn, nên nguyên tử **nhỏ dần**.', 'Along a period the shells stay the same while protons increase. The nucleus pulls harder, so atoms **shrink**.') },
              { svg: figCol, alt: q('Lithium, sodium, potassium to dần.', 'Lithium, sodium and potassium grow.'), text: q('Xuống một nhóm, mỗi bước thêm hẳn một lớp electron. Lớp ngoài cùng ở xa hơn, nên nguyên tử **to dần**.', 'Down a group each step adds a whole shell. The outer shell is farther out, so atoms **grow**.') },
              { svg: figShield, alt: q('Hạt nhân sodium 11+, 10 electron lớp trong che, còn lại 1.', 'The sodium nucleus, 11+, is screened by 10 inner electrons, leaving 1.'), text: q('Electron lớp trong che bớt lực hút. Electron ngoài của sodium chỉ thấy khoảng 11 − 10 = 1 điện tích dương.', 'Inner electrons screen the pull. The outer electron of sodium feels only about 11 − 10 = 1 positive charge.') }
            ]
          },
          { type: 'check', question: mc('c10tr-c1', 'predict',
            q('Magnesium và calcium cùng ở nhóm IIA. Nguyên tử nào lớn hơn?', 'Magnesium and calcium are both in group IIA. Which atom is larger?'),
            [
              [q('Magnesium, vì ít proton hơn', 'Magnesium, as it has fewer protons'), q('So hai nguyên tử khác số lớp thì yếu tố nào quan trọng hơn?', 'When the number of shells differs, what matters more?')],
              [q('Calcium, vì có thêm một lớp', 'Calcium, as it has one more shell'), q('Lớp thứ tư ở xa hạt nhân hơn lớp thứ ba.', 'The fourth shell is farther out than the third.'), true],
              [q('Bằng nhau, vì cùng nhóm', 'Equal, as the group is the same'), q('Cùng nhóm nghĩa là giống nhau ở số electron ngoài, hay ở số lớp?', 'Does the same group mean equal outer electrons, or equal shells?')],
              [q('Magnesium, vì lớp ngoài bị kéo yếu', 'Magnesium, as its outer shell is held weakly'), q('Lớp ngoài của magnesium ở gần hạt nhân hơn. Bị kéo yếu hay mạnh hơn?', 'Magnesium keeps its outer electrons nearer the nucleus. Is the pull weaker or stronger?')]
            ],
            q('Calcium khoảng 176 pm, magnesium khoảng 141 pm.', 'Calcium is about 176 pm and magnesium about 141 pm.'),
            { svg: figC1, alt: q('Magnesium 3 lớp nằm trên calcium 4 lớp trong cùng một cột.', 'Magnesium with 3 shells sits above calcium with 4 in one column.') }) },
          {
            type: 'chain',
            title: q('Ai giữ, ai nhường electron?', 'Who keeps and who gives?'),
            items: [
              { svg: figEN, alt: q('Độ âm điện: C 2,55; N 3,04; O 3,44; F 3,98.', 'Electronegativity: C 2.55, N 3.04, O 3.44, F 3.98.'), text: q('**Độ âm điện** cho biết nguyên tử hút đôi electron dùng chung mạnh cỡ nào. Sang phải thì tăng, xuống dưới thì giảm.', '**Electronegativity** tells how hard an atom pulls a shared pair. It rises to the right and falls downwards.') },
              { svg: figMetal, alt: q('Tính kim loại mạnh dần về góc dưới bên trái.', 'Metallic character grows towards the lower left.'), text: q('Kim loại dễ nhường electron. Nguyên tử càng to, giữ electron càng lỏng, nên kim loại mạnh nằm ở góc dưới bên trái.', 'Metals give electrons away. Larger atoms hold them more loosely, so the strongest metals are at the lower left.') },
              { svg: figNon, alt: q('Tính phi kim mạnh dần về góc trên bên phải.', 'Nonmetallic character grows towards the upper right.'), text: q('Phi kim dễ nhận electron. Nguyên tử nhỏ và hút mạnh nằm ở góc trên bên phải; mạnh nhất là fluorine.', 'Nonmetals take electrons. Small atoms with a strong pull are at the upper right; fluorine is the strongest.') }
            ]
          },
          { type: 'check', question: mc('c10tr-c2', 'explain',
            q('Iodine có 53 proton, fluorine chỉ có 9. Vì sao fluorine vẫn hút electron mạnh hơn?', 'Iodine has 53 protons and fluorine just 9. Why does fluorine still pull electrons harder?'),
            [
              [q('Vì fluorine nhẹ hơn', 'Because fluorine is lighter'), q('Khối lượng nằm ở hạt nhân. Lực hút electron do điện tích hay do khối lượng?', 'Is the pull on electrons due to charge or to mass?')],
              [q('Vì proton của fluorine mạnh hơn proton của iodine', 'Because the protons of fluorine are stronger than those of iodine'), q('Mọi proton đều mang điện tích như nhau.', 'All protons carry the same charge.')],
              [q('Vì lớp ngoài của nó ở gần nhân hơn', 'Because its outer shell is closer in'), q('Iodine có năm lớp: vừa xa vừa bị các lớp trong che.', 'Iodine has five shells: far away and screened by the inner ones.'), true],
              [q('Vì iodine đã đủ electron ở lớp ngoài cùng', 'Because iodine already has a full outer shell'), q('Hai nguyên tố cùng nhóm VIIA. Mỗi bên có mấy electron ngoài cùng?', 'Both are in group VIIA. How many outer electrons does each have?')]
            ],
            q('Khoảng cách và lớp che thắng số proton. Đó là chìa khoá khi so theo cột.', 'Distance and screening beat the number of protons. That is the key when comparing down a column.'),
            { svg: figC2, alt: q('Fluorine có hai lớp, iodine có năm lớp.', 'Fluorine with two shells and iodine with five.') }) },
          {
            type: 'chain',
            title: q('Đoán luôn cả hợp chất', 'Predicting compounds too'),
            items: [
              { svg: figOx, alt: q('Na₂O có tính base, Al₂O₃ cả hai, SO₃ có tính acid.', 'Na₂O is basic, Al₂O₃ is both, SO₃ is acidic.'), text: q('Trong chu kì 3, oxide đổi dần từ base mạnh (Na₂O) qua lưỡng tính (Al₂O₃) tới acid mạnh (SO₃, Cl₂O₇).', 'Across period 3, oxides change from strongly basic (Na₂O) through both (Al₂O₃) to strongly acidic (SO₃, Cl₂O₇).') },
              { svg: figVal, alt: q('Na₂O hoá trị 1, MgO 2, SO₃ 6, Cl₂O₇ 7.', 'Na₂O valence 1, MgO 2, SO₃ 6, Cl₂O₇ 7.'), text: q('Hoá trị cao nhất với oxygen thường bằng số nhóm A: nhóm IA là 1, nhóm VIA là 6, nhóm VIIA là 7.', 'The highest valence with oxygen usually equals the group number: 1 for IA, 6 for VIA, 7 for VIIA.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Quy luật có vài chỗ lệch: oxygen và fluorine không có oxide theo số nhóm. Khí hiếm cũng nằm ngoài cuộc giằng co này.', 'The rules have exceptions: oxygen and fluorine form no oxide that matches their group. Noble gases stay out of this tug too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bảng nhỏ: sang phải nguyên tử co lại, xuống dưới thì to ra.', 'A small table: atoms shrink to the right and grow downwards.') },
        keyPoints: [
          { svg: figRow, alt: q('Nhỏ dần theo chu kì.', 'Shrinking along a period.'), text: q('Sang phải: thêm proton, nguyên tử nhỏ dần.', 'To the right: more protons, smaller atoms.') },
          { svg: figCol, alt: q('To dần theo nhóm.', 'Growing down a group.'), text: q('Xuống dưới: thêm lớp, nguyên tử to dần.', 'Downwards: more shells, larger atoms.') },
          { svg: figMetal, alt: q('Kim loại mạnh ở góc dưới trái.', 'Strong metals at the lower left.'), text: q('Càng to càng dễ nhường; càng nhỏ càng dễ nhận.', 'Larger atoms give; smaller atoms take.') }
        ],
        links: [
          { lesson: 'c10-orbitals', note: q('Cấu hình electron cho biết số lớp và số electron ngoài cùng.', 'The configuration gives the shells and the outer electrons.') },
          { lesson: 'c7-periodic-table', note: q('Chu kì và nhóm con học ở lớp 7 giờ dùng để đoán tính chất.', 'The periods and groups of grade 7 now help you predict properties.') }
        ]
      },
      practice: {
        questions: [
          mc('c10tr-p1', 'find-error',
            q('Phúc nói: “Chlorine có nhiều electron hơn sodium. Nhiều electron hơn thì nguyên tử phải to hơn.” Phúc quên điều gì?', 'Phuc says: “Chlorine has more electrons than sodium. More electrons must mean a bigger atom.” What was forgotten?'),
            [
              [q('Chlorine là khí nên nguyên tử của nó luôn nhỏ', 'Chlorine is a gas, so its atoms are always small'), q('Ở thể khí, các phân tử xa nhau. Bản thân nguyên tử có đổi không?', 'In a gas the molecules are far apart. Does the atom itself change?')],
              [q('Sodium có nhiều lớp electron hơn chlorine', 'Sodium has more electron shells than chlorine'), q('Cả hai cùng chu kì 3. Mỗi bên mấy lớp?', 'Both are in period 3. How many shells each?')],
              [q('Electron không có kích thước', 'Electrons have no size'), q('Kích thước nguyên tử là vùng electron có mặt, không phải bản thân electron.', 'The size of an atom is the region its electrons fill, not the electrons themselves.')],
              [q('Proton cũng tăng, nên kéo lớp ngoài sát lại', 'Protons increase too and pull the outer shell in'), q('Cùng ba lớp, mà hạt nhân 17+ kéo mạnh hơn 11+.', 'Three shells each, but a 17+ nucleus pulls harder than 11+.'), true]
            ],
            q('Sodium khoảng 166 pm, chlorine khoảng 102 pm.', 'Sodium is about 166 pm and chlorine about 102 pm.'),
            { svg: figP1, alt: q('Sodium 11 electron và chlorine 17 electron với dấu hỏi.', 'Sodium with 11 electrons and chlorine with 17 and a question mark.') }),
          mc('c10tr-p2', 'what-if',
            q('Nguyên tử chlorine nhận thêm một electron để thành ion Cl⁻. Kích thước của nó thay đổi thế nào?', 'A chlorine atom gains one electron and becomes the ion Cl⁻. How does its size change?'),
            [
              [q('Nhỏ lại, vì lớp ngoài đã đầy', 'It shrinks, as the outer shell is full'), q('Hạt nhân có thêm proton nào để kéo mạnh hơn không?', 'Did the nucleus gain any proton to pull harder?')],
              [q('Giữ nguyên, vì vẫn ba lớp và vẫn là chlorine', 'It stays, with three shells and still chlorine'), q('Thêm một electron mang điện âm vào lớp ngoài, các electron ở đó làm gì với nhau?', 'With one more negative electron in the shell, what do those electrons do to each other?')],
              [q('Phồng ra, vì electron đẩy nhau nhiều hơn', 'It swells, as the electrons repel more'), q('Vẫn 17 proton nhưng phải giữ 18 electron.', 'Still 17 protons, but now 18 electrons to hold.'), true],
              [q('To ra, vì mọc thêm một lớp thứ tư', 'It grows, as a fourth shell opens'), q('Lớp ba của chlorine đang có 7 electron. Còn chỗ cho electron mới không?', 'The third shell has 7 electrons. Is there room for one more?')]
            ],
            q('Ion âm luôn lớn hơn nguyên tử của nó, ion dương luôn nhỏ hơn.', 'A negative ion is always larger than its atom; a positive ion is always smaller.'),
            { svg: figP2, alt: q('Một electron bay vào nguyên tử chlorine.', 'An electron flying into a chlorine atom.') }),
          mc('c10tr-p3', 'explain',
            q('Trong bảng độ âm điện, ô của neon thường để trống. Vì sao?', 'In tables of electronegativity, the neon box is usually empty. Why?'),
            [
              [q('Vì neon không có electron nào', 'Because neon has no electrons at all'), q('Neon có Z = 10. Vậy nó có mấy electron?', 'Neon has Z = 10. So how many electrons?')],
              [q('Vì nó hầu như không dùng chung electron', 'Because it hardly ever shares electrons'), q('Độ âm điện nói về đôi electron dùng chung. Không có đôi nào thì không đo được.', 'Electronegativity is about a shared pair. With no pair there is nothing to measure.'), true],
              [q('Vì neon là chất khí', 'Because neon is a gas'), q('Oxygen cũng là chất khí mà vẫn có số liệu.', 'Oxygen is a gas too and does have a value.')],
              [q('Vì neon quá hiếm nên chưa ai nghiên cứu', 'Because neon is so rare that nobody has studied it'), q('Đèn neon có ở khắp nơi. Con nhìn lại lớp ngoài cùng của nó.', 'Neon lights are everywhere. Look again at its outer shell.')]
            ],
            q('Lớp ngoài cùng của neon đã đủ 8 electron nên nó không cần ai.', 'The outer shell of neon already has 8, so it needs nobody.'),
            { svg: figP3, alt: q('Ô neon có cấu trúc lớp 2, 8, bên cạnh dấu gạch.', 'A neon tile with shells 2, 8 beside a dash.') }),
          {
            id: 'c10tr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nguyên tố R ở nhóm VIA, có oxide cao nhất là RO₃. Trong oxide này, oxygen (O = 16) chiếm 60% khối lượng. Nguyên tử khối của R là bao nhiêu?', 'Element R is in group VIA and its highest oxide is RO₃. Oxygen (O = 16) makes up 60% of the mass. What is the atomic mass of R?'),
            figure: { svg: figP4, alt: q('Thanh chia phần: O chiếm 60%, phần còn lại là R.', 'A bar split into parts: O is 60%, the rest is R.') },
            answer: 32, tolerance: 0.5, unit: q('amu', 'amu'),
            commonErrors: [
              { value: 80, feedback: q('Đó là khối lượng của cả RO₃. Còn phải bớt phần oxygen.', 'That is the whole of RO₃. Take away the oxygen part.') },
              { value: 48, feedback: q('Đó là khối lượng của ba nguyên tử oxygen.', 'That is the mass of three oxygen atoms.') }
            ],
            wrongFeedback: q('Tính khối lượng ba nguyên tử O, rồi hỏi: nó là 60% của bao nhiêu?', 'Find the mass of three O atoms, then ask: it is 60% of what?'),
            hint: q('Ba oxygen nặng 48 amu. Phần R là 40% còn lại.', 'Three oxygens are 48 amu. R is the other 40%.'),
            explain: q('48 : 0,6 = 80. R = 80 − 48 = 32, là sulfur.', '48 : 0.6 = 80. R = 80 − 48 = 32, which is sulfur.')
          },
          {
            id: 'c10tr-p5', type: 'order', kind: 'predict',
            prompt: q('Không tra số liệu, xếp theo độ âm điện từ nhỏ tới lớn.', 'Without looking up values, order these by electronegativity, smallest first.'),
            figure: { svg: figP5, alt: q('Bảng nhỏ tô vàng các ô K, S, O.', 'A small table with K, S and O in yellow.') },
            items: [
              { text: q('Potassium: chu kì 4, nhóm IA', 'Potassium: period 4, group IA') },
              { text: q('Magnesium: chu kì 3, nhóm IIA', 'Magnesium: period 3, group IIA') },
              { text: q('Sulfur: chu kì 3, nhóm VIA', 'Sulfur: period 3, group VIA') },
              { text: q('Oxygen: chu kì 2, nhóm VIA', 'Oxygen: period 2, group VIA') }
            ],
            wrongFeedback: q('Càng gần góc trên bên phải thì hút electron càng mạnh.', 'The nearer to the upper right, the harder the pull.'),
            hint: q('So hai nguyên tố cùng chu kì trước, rồi so hai nguyên tố cùng nhóm.', 'First compare the two in one period, then the two in one group.'),
            explain: q('Lần lượt 0,82; 1,31; 2,58 và 3,44.', 'They are 0.82, 1.31, 2.58 and 3.44 in turn.')
          },
          mc('c10tr-p6', 'compute',
            q('Calcium có 20 proton, các lớp electron là 2, 8, 8, 2. Electron ngoài cùng chịu lực hút như của khoảng bao nhiêu điện tích dương?', 'Calcium has 20 protons and shells of 2, 8, 8, 2. About how many positive charges does an outer electron feel?'),
            [
              [q('2+', '2+'), q('Ba lớp trong có 18 electron che: 20 − 18.', 'The three inner shells hold 18 screening electrons: 20 − 18.'), true],
              [q('18+', '18+'), q('Đó là số electron lớp trong, tức phần bị che.', 'That is the inner electrons, the part that is screened.')],
              [q('20+', '20+'), q('Các lớp trong không che gì sao?', 'Do the inner shells screen nothing?')],
              [q('12+', '12+'), q('Con mới trừ một lớp 8 electron.', 'You took away just one shell of 8.')]
            ],
            q('Cách tính này chỉ gần đúng, nhưng đủ để so sánh các nguyên tố.', 'This sum is a rough guide, but good enough to compare elements.'),
            { svg: figP6, alt: q('Nguyên tử calcium có bốn lớp, hai electron ngoài cùng.', 'A calcium atom with four shells and two outer electrons.') })
        ]
      },
      apply: {
        intro: q('Kích thước ion làm kính điện thoại khó vỡ. Độ chặt của electron quyết định kim loại nào làm được khung cửa.', 'Ion size makes phone glass tough. How tightly electrons are held decides which metal can be a window frame.'),
        questions: [
          mc('c10tr-a1', 'real-world',
            q('Kính điện thoại được ngâm trong muối potassium nóng chảy. Ion K⁺ chui vào thay chỗ ion Na⁺ trên bề mặt. Vì sao kính trở nên khó vỡ?', 'Phone glass is soaked in molten potassium salt. K⁺ ions take the places of Na⁺ ions at the surface. Why does the glass become tough?'),
            [
              [q('Ion K⁺ to hơn nên chèn chặt, ép bề mặt lại', 'K⁺ ions are larger and squeeze the surface tight'), q('Bề mặt bị ép sẵn thì vết nứt khó mở ra.', 'In a surface already squeezed, cracks cannot open easily.'), true],
              [q('Potassium là kim loại cứng hơn sodium', 'Potassium is a harder metal than sodium'), q('Trong kính là ion, không phải miếng kim loại. Hai kim loại này đều mềm.', 'The glass holds ions, not lumps of metal. Both metals are soft.')],
              [q('Ion K⁺ nhỏ hơn nên lấp kín khe hở', 'K⁺ ions are smaller and fill the gaps'), q('Potassium nhiều hơn sodium một lớp electron. Ion nào to hơn?', 'Potassium has one more shell than sodium. Which ion is larger?')],
              [q('Muối nóng làm kính chảy ra rồi dày thêm', 'The hot salt melts the glass and makes it thicker'), q('Kính không chảy. Con nghĩ về chỗ của từng ion.', 'The glass does not melt. Think about the place of each ion.')]
            ],
            q('Cách này gọi là làm cứng kính bằng hoá học.', 'This is called chemical strengthening.'),
            { svg: figA1, alt: q('Ion K⁺ lớn chen giữa các ion Na⁺ nhỏ ở lớp trên của kính.', 'Large K⁺ ions wedged among small Na⁺ ions in the top layer of glass.') }),
          mc('c10tr-a2', 'connect',
            q('Lực hút giữa hai điện tích tỉ lệ nghịch với bình phương khoảng cách. Electron ở xa hạt nhân gấp 3 lần thì lực hút còn lại bao nhiêu?', 'The pull between two charges is inversely proportional to the square of the distance. If an electron is 3 times as far from the nucleus, what is left of the pull?'),
            [
              [q('Một phần ba', 'One third'), q('Con còn thiếu chữ “bình phương”.', 'You missed the word “square”.')],
              [q('Một phần sáu', 'One sixth'), q('Bình phương của 3 là 3 × 2 hay 3 × 3?', 'Is the square of 3 equal to 3 × 2 or 3 × 3?')],
              [q('Vẫn như cũ', 'It is unchanged'), q('Tỉ lệ nghịch thì xa hơn sẽ yếu hơn hay như cũ?', 'With an inverse relation, does farther mean weaker or the same?')],
              [q('Một phần chín', 'One ninth'), q('Bình phương của 3 là 9.', 'The square of 3 is 9.'), true]
            ],
            q('Vì thế thêm một lớp electron làm lực giữ yếu đi rất nhanh.', 'So each extra shell weakens the hold very quickly.'),
            { svg: figA2, alt: q('Một electron ở khoảng cách r, một electron ở khoảng cách 3r.', 'One electron at distance r and one at distance 3r.') }),
          {
            id: 'c10tr-a3', type: 'open', kind: 'explain',
            prompt: q('Sodium và aluminium cùng chu kì 3. Aluminium làm được khung cửa, còn sodium gặp nước là phản ứng mạnh. Con giải thích vì sao khác nhau đến thế.', 'Sodium and aluminium are both in period 3. Aluminium makes window frames, while sodium reacts fiercely with water. Explain why they differ so much.'),
            figure: { svg: figA3, alt: q('Khung cửa bằng aluminium và mẩu sodium bốc khói trên nước.', 'An aluminium window frame and a lump of sodium smoking on water.') },
            points: [
              q('Hai nguyên tử cùng ba lớp, aluminium nhiều proton hơn.', 'Both have three shells, but aluminium has more protons.'),
              q('Aluminium giữ electron ngoài chặt hơn, khó nhường hơn.', 'Aluminium holds its outer electrons tighter and gives them less easily.'),
              q('Sodium dễ nhường electron nên phản ứng mạnh.', 'Sodium gives its electron easily, so it reacts strongly.')
            ],
            model: q('Cả hai có ba lớp electron. Aluminium có 13 proton, sodium có 11, nên aluminium kéo lớp ngoài mạnh hơn và khó nhường electron hơn. Sodium giữ electron rất lỏng, gặp nước là nhường ngay. Bề mặt aluminium còn có lớp oxide bảo vệ.', 'Both have three shells. Aluminium has 13 protons and sodium 11, so aluminium pulls its outer shell harder and gives electrons less easily. Sodium holds its electron loosely and gives it to water at once. Aluminium also has a protective oxide layer.'),
            explain: q('Lớp oxide mỏng của aluminium rất kín. Cạo đi thì nó mọc lại gần như ngay lập tức.', 'The thin oxide layer on aluminium seals it well. Scratch it off and it grows back almost at once.')
          }
        ],
        mission: q('Mở một bảng tuần hoàn có số liệu, che một ô bất kì. Đoán độ âm điện từ bốn ô xung quanh rồi mở ra xem lệch bao nhiêu. Thử 5 ô.', 'Open a periodic table with data and cover any box. Guess its electronegativity from the four boxes around it, then see how close you were. Try 5 boxes.')
      },
      review: {
        cards: [
          { id: 'c10tr-r1', front: q('Vì sao nguyên tử nhỏ dần trong một chu kì?', 'Why do atoms shrink along a period?'), back: q('Số lớp giữ nguyên, số proton tăng nên hút mạnh hơn.', 'The shells stay the same while more protons pull harder.') },
          { id: 'c10tr-r2', front: q('Vì sao nguyên tử to dần khi xuống nhóm?', 'Why do atoms grow down a group?'), back: q('Mỗi bước thêm một lớp electron ở xa hơn.', 'Each step adds a shell farther out.') },
          { id: 'c10tr-r3', front: q('Độ âm điện là gì?', 'What is electronegativity?'), back: q('Khả năng hút đôi electron dùng chung của nguyên tử.', 'How hard an atom pulls a shared pair of electrons.') },
          { id: 'c10tr-r4', front: q('Kim loại mạnh nhất và phi kim mạnh nhất nằm ở đâu?', 'Where are the strongest metals and nonmetals?'), back: q('Góc dưới bên trái và góc trên bên phải.', 'At the lower left and the upper right.') },
          { id: 'c10tr-r5', front: q('Oxide đổi thế nào từ trái sang phải trong chu kì 3?', 'How do oxides change across period 3?'), back: q('Từ base, qua lưỡng tính, tới acid.', 'From basic, through both, to acidic.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

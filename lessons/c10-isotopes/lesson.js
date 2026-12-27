/* Lesson: c10-isotopes — Thành phần nguyên tử, đồng vị (Hoá học 10, Chương 1, Bài 1–2). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-isotopes/nucleus-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (amu|g|kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  /** Nuclear symbol: big letters centred on x, A upper left, Z lower left. */
  function sym(x, y, el, A, Z) { return S.t(x + 10, y, el, el, { size: 52, weight: 800, fill: INK }) + S.t(x - 32, y - 28, String(A), String(A), { size: 24, weight: 800, fill: BLUE, anchor: 'end' }) + S.t(x - 32, y + 12, String(Z), String(Z), { size: 24, weight: 800, fill: RED, anchor: 'end' }); }
  /** A packed nucleus: Z red protons and N grey neutrons, mixed. */
  function nuc(x, y, Z, N, r) {
    var n = Z + N, s = '', i, k = r || 9, seen = 0;
    for (i = 0; i < n; i++) { var a = i * 2.39996, d = k * 1.2 * Math.sqrt(n === 1 ? 0 : i + 0.4), p = Math.floor((i + 1) * Z / n) > seen; if (p) seen++; s += '<circle class="' + (p ? 'proton' : 'neutron') + '" cx="' + r1(x + d * Math.cos(a)) + '" cy="' + r1(y + d * Math.sin(a)) + '" r="' + k + '" fill="' + (p ? '#f87171' : '#cbd5e1') + '" stroke="' + INK + '" stroke-width="1.5"/>'; }
    return s;
  }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2.5"/>'; }
  function el(x, y) { return dot(x, y, 6, '#60a5fa'); }
  function ball(x, y, r, s, c) { return dot(x, y, r, c || '#bfdbfe') + same(x, y + 8, s); }
  function bar(x, base, h, c, w) { return '<rect x="' + (x - (w || 40) / 2) + '" y="' + (base - h) + '" width="' + (w || 40) + '" height="' + h + '" fill="' + c + '"/>'; }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }

  var figHook = card(tile(40, 20, 120, 130, '#dcfce7') + S.t(100, 86, 'Cl', 'Cl', { size: 46, weight: 800, fill: INK }) + lab(100, 116, '35,5', '35.5', RED) + nuc(250, 84, 17, 18, 7) + same(350, 96, '?', RED, 36), 170);

  /* learning part 1: reading a nucleus */
  var figZ = card(nuc(90, 80, 6, 6, 12) + lab(270, 50, '6 proton', '6 protons', RED) + lab(270, 110, 'nên là carbon', 'so it is carbon'), 160);
  var figA = card(nuc(80, 84, 6, 8, 11) + sym(220, 96, 'C', 14, 6) + same(326, 62, '6 + 8', BLUE) + lab(326, 112, 'số p', 'protons', RED), 168);

  /* learning part 2: isotopes */
  function hydro(x, n) { return ring(x, 70, 42) + nuc(x, 70, 1, n, 10) + el(x, 28); }
  var figIso = card(hydro(75, 0) + hydro(200, 1) + hydro(325, 2) + same(75, 146, 'H-1') + same(200, 146, 'H-2') + same(325, 146, 'H-3'), 164);
  var figSame = card(ring(100, 80, 34) + ring(100, 80, 58) + nuc(100, 80, 6, 6, 5) + ring(300, 80, 34) + ring(300, 80, 58) + nuc(300, 80, 6, 7, 5) + [100, 300].map(function (x) { return el(x, 46) + el(x, 114) + el(x - 58, 80) + el(x + 58, 80) + el(x, 22) + el(x, 138); }).join('') + same(200, 88, '=', RED, 34) + same(100, 172, 'C-12') + same(300, 172, 'C-13'), 188);
  var figDecay = card(nuc(80, 80, 6, 8, 10) + go(140, 80, 210, 80, ORANGE) + nuc(290, 80, 7, 7, 10) + same(80, 158, 'C-14') + same(290, 158, 'N-14'), 176);

  /* learning part 3: the average */
  var figLight = card(nuc(80, 84, 6, 6, 11) + el(170, 60) + el(170, 90) + el(170, 120) + lab(300, 60, 'nhân: 12 amu', 'nucleus: 12', RED) + lab(300, 116, 'vỏ: gần 0', 'shell: near 0', BLUE), 176);
  var figFour = card(ball(60, 70, 34, '35') + ball(145, 70, 34, '35') + ball(230, 70, 34, '35') + ball(325, 70, 38, '37', '#fdba74') + same(200, 150, '142 : 4 = ?', RED, 24), 168);
  var figBalance = card(path('M40,70 H360', INK, 5) + ball(70, 40, 24, '35') + ball(330, 40, 24, '37', '#fdba74') + path('M135,78 l-14,24 h28 z', RED, 5) + lab(135, 132, '35,5', '35.5', RED) + same(270, 128, '75% + 25%', BLUE), 168);

  /* questions */
  var figC1 = card(sym(110, 100, 'U', 238, 92) + lab(290, 66, 'proton: 92', 'protons: 92', RED) + lab(290, 118, 'neutron: ?', 'neutrons: ?'), 164);
  var figC2 = card(nuc(70, 70, 6, 6, 9) + nuc(190, 70, 6, 7, 9) + same(70, 140, 'C-12') + same(190, 140, 'C-13') + go(244, 70, 296, 70, ORANGE) + same(344, 80, 'O₂ ?', RED, 26), 158);
  var figP1 = card(bar(100, 130, 100, '#93c5fd') + bar(280, 130, 37, '#fdba74') + path('M40,130 H340', INK, 4) + same(100, 158, '63') + same(280, 158, '65') + same(168, 60, '73%', BLUE) + same(280, 82, '27%', BLUE), 172);
  var figP2 = card(tile(30, 24, 150, 100, '#f0fdf4') + [[60, 50], [105, 50], [150, 50], [60, 96], [150, 96]].map(function (p) { return dot(p[0], p[1], 14, '#bfdbfe'); }).join('') + dot(105, 96, 17, '#fdba74') + go(125, 104, 250, 140, RED) + lab(300, 60, 'bỏ Cl-37', 'remove Cl-37', RED) + same(320, 146, '37', ORANGE), 166);
  var figP3 = card(tile(60, 20, 110, 128) + S.t(115, 80, 'C', 'C', { size: 46, weight: 800, fill: INK }) + lab(115, 112, '12,01', '12.01', RED) + same(280, 92, '?', RED, 40), 168);
  var figP4 = card(ring(100, 84, 62) + nuc(100, 84, 7, 7, 8) + el(100, 22) + el(38, 84) + el(162, 84) + el(100, 146) + same(284, 64, 'p + n + e = 82', BLUE) + same(284, 116, 'Z = ?', RED, 26), 168);
  var figP5 = card([[60, 6, 8], [155, 9, 10], [250, 7, 7], [345, 11, 12]].map(function (k) { return nuc(k[0], 60, k[1], k[2], 7); }).join('') + same(60, 134, 'C') + same(155, 134, 'F') + same(250, 134, 'N') + same(345, 134, 'Na'), 152);
  var figP6 = card(path('M40,84 H360', INK, 5) + ball(70, 48, 24, '10') + ball(330, 48, 24, '11', '#fdba74') + path('M278,92 l-14,24 h28 z', RED, 5) + lab(278, 144, '10,8', '10.8', RED) + same(120, 134, '?%', BLUE), 180);
  var figA1 = card(path('M30,140 H170', INK, 4) + [[50, 110], [80, 84], [110, 58], [140, 40]].map(function (p, i) { return bar(p[0], 140, 100 - i * 25, '#fdba74', 22); }).join('') + path('M230,140 H370', INK, 4) + [250, 280, 310, 340].map(function (x) { return bar(x, 140, 100, '#93c5fd', 22); }).join('') + same(110, 170, 'C-14') + same(310, 170, 'C-12'), 186);
  function water(x, s, c) { return dot(x - 40, 88, 18, c) + dot(x + 40, 88, 18, c) + dot(x, 60, 30, '#fca5a5') + same(x, 66, '16') + same(x - 40, 95, s) + same(x + 40, 95, s); }
  var figA2 = card(water(100, '1', '#fff') + water(300, '2', '#fde68a') + same(200, 80, '→', GREY, 30) + same(100, 146, 'H₂O') + same(300, 146, 'D₂O'), 164);
  function kid(x, y) { return dot(x, y, 8, '#fcd3a5') + path('M' + x + ',' + (y + 9) + ' V' + (y + 28), '#7c3aed', 8); }
  var figA3 = card([[50, 1], [130, 2], [210, 3]].map(function (h) { var s = path('M' + (h[0] - 32) + ',62 L' + h[0] + ',30 L' + (h[0] + 32) + ',62 V124 H' + (h[0] - 32) + ' V62', INK, 3), i; for (i = 0; i < h[1]; i++) s += kid(h[0] + (i - (h[1] - 1) / 2) * 20, 84); return s; }).join('') + tile(280, 26, 90, 116, '#ffedd5') + S.t(325, 80, 'Cu', 'Cu', { size: 40, weight: 800, fill: INK }) + lab(325, 110, '63,5', '63.5', RED), 158);
  var figSummary = card(sym(90, 86, 'X', 'A', 'Z') + same(280, 60, 'A = Z + N', BLUE, 26) + lab(276, 112, 'tính theo %', 'average by %', RED), 150);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-isotopes',
    version: 1,
    minutes: 35,
    summary: q('Con đọc được số khối và số proton của một hạt nhân, hiểu đồng vị là gì, và tính được nguyên tử khối trung bình.', 'Read the mass number and proton number of a nucleus, know what isotopes are, and work out an average atomic mass.'),
    terms: [q('số khối', 'mass number'), q('số hiệu nguyên tử', 'atomic number'), q('đồng vị', 'isotope'), q('nguyên tử khối trung bình', 'average atomic mass')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-27', title: q('Nguyên tố hoá học, đồng vị, nguyên tử khối trung bình', 'Elements, isotopes and average atomic mass (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Xk_SwEpZKVo' },
      { kind: 'video', lang: 'en', source: 'The Chemistry Teacher', verified: '2026-12-27', title: q('Cách tính nguyên tử khối trung bình của chlorine (tiếng Anh)', 'How to Calculate the Average Atomic Mass of Chlorine'), url: 'https://www.youtube.com/watch?v=IyiLONYZzmc' }
    ],
    steps: {
      hook: {
        scenario: q('Hạt nhân chỉ gồm các proton và neutron nguyên vẹn, mỗi hạt nặng khoảng 1 amu. Vậy mà bảng tuần hoàn ghi chlorine nặng 35,5 amu.', 'A nucleus holds only whole protons and neutrons, each about 1 amu. Yet the periodic table gives chlorine a mass of 35.5 amu.'),
        prompt: q('Nửa đơn vị ấy từ đâu ra?', 'Where does that half come from?'),
        figure: { svg: figHook, alt: q('Ô chlorine ghi 35,5 bên cạnh một hạt nhân gồm những hạt nguyên vẹn.', 'A chlorine tile marked 35.5 beside a nucleus made of whole particles.') },
        options: [
          { text: q('Có một neutron bị vỡ đôi', 'One neutron is split in half') },
          { text: q('Đó là số trung bình của nhiều nguyên tử', 'It is an average over many atoms') },
          { text: q('Do cân chưa đủ chính xác', 'The scales were not precise enough') }
        ],
        answer: 1,
        reveal: q('Không có nguyên tử chlorine nào nặng 35,5 cả. Trong tự nhiên có hai loại: một loại nặng 35, một loại nặng 37. Loại nhẹ nhiều gấp ba, nên con số trung bình nằm gần nó hơn. Hôm nay con sẽ tự tính ra con số ấy.', 'No chlorine atom has a mass of 35.5. Nature has two kinds, one of 35 and one of 37. The light kind is three times as common, so the average sits nearer to it. Today you will work out that number yourself.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Tỉ lệ đã làm tròn cho dễ tính.', 'Guess first, then see the result. Only the first guess of each case counts. Shares are rounded for easy sums.'),
        widget: 'c10-isotopes/nucleus-lab',
        tasks: [
          { id: 'c10is-t1', auto: true, text: q('Mở Đọc kí hiệu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the symbol. Get 4 cases right on the first guess.') },
          { id: 'c10is-t2', auto: true, text: q('Mở Trung bình ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the average? Get 4 cases right on the first guess.') },
          { id: 'c10is-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi nào số trung bình nằm đúng chính giữa?', 'Answer for yourself, then tick: when is the average exactly in the middle?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai con số bên kí hiệu', 'Two numbers beside a symbol'),
            items: [
              { svg: figZ, alt: q('Hạt nhân có 6 proton nên là carbon.', 'A nucleus with 6 protons is carbon.'), text: q('**Số hiệu nguyên tử** Z là số proton. Chỉ cần biết Z là biết nguyên tố nào.', 'The **atomic number** Z counts the protons. Know Z and you know the element.') },
              { svg: figA, alt: q('Hạt nhân 6 proton 8 neutron, kí hiệu C với số trên 14, số dưới 6.', 'A nucleus of 6 protons and 8 neutrons, written C with 14 above and 6 below.'), text: q('**Số khối** A = Z + N đếm mọi hạt trong nhân. A viết trên, Z viết dưới. Số neutron là A − Z.', 'The **mass number** A = Z + N counts every particle in the nucleus. A goes above, Z below. Neutrons: A − Z.') }
            ]
          },
          { type: 'check', question: mc('c10is-c1', 'predict',
            q('Nguyên tử uranium có Z = 92 và A = 238. Trong hạt nhân, loại hạt nào nhiều hơn?', 'A uranium atom has Z = 92 and A = 238. Which particle is more common in its nucleus?'),
            [
              [q('Proton, vì nó quyết định nguyên tố', 'Protons, as they decide the element'), q('Quyết định tên thì có nghĩa là nhiều hơn không? Con tính N xem.', 'Does deciding the name mean being more common? Work out N.')],
              [q('Neutron, nhiều hơn 54 hạt', 'Neutrons, by 54'), q('N = 238 − 92 = 146.', 'N = 238 − 92 = 146.'), true],
              [q('Hai loại luôn bằng nhau', 'They are always equal'), q('Nếu bằng nhau thì A phải bằng 92 × 2.', 'If equal, A would be 92 × 2.')],
              [q('Electron, vì vỏ to hơn hạt nhân nhiều', 'Electrons, as the shell is far bigger'), q('Electron có nằm trong hạt nhân không?', 'Are electrons inside the nucleus?')]
            ],
            q('Hạt nhân càng lớn càng cần nhiều neutron để giữ các proton, vốn đẩy nhau, ở lại với nhau.', 'Bigger nuclei need extra neutrons to hold together protons that repel each other.'),
            { svg: figC1, alt: q('Kí hiệu uranium với số trên 238, số dưới 92.', 'The uranium symbol with 238 above and 92 below.') }) },
          {
            type: 'chain',
            title: q('Cùng nguyên tố, khác khối lượng', 'Same element, different mass'),
            items: [
              { svg: figIso, alt: q('Ba nguyên tử hydrogen đều có 1 proton, 1 electron, với 0, 1 và 2 neutron.', 'Three hydrogen atoms, each with 1 proton and 1 electron, and with 0, 1 and 2 neutrons.'), text: q('**Đồng vị** là các nguyên tử cùng số proton nhưng khác số neutron. Hydrogen có ba đồng vị trong tự nhiên.', '**Isotopes** are atoms with equal protons but different neutrons. Hydrogen has three in nature.') },
              { svg: figSame, alt: q('Carbon-12 và carbon-13 có vỏ electron giống hệt nhau.', 'Carbon-12 and carbon-13 have identical electron shells.'), text: q('Vỏ electron của các đồng vị giống hệt nhau. Phản ứng hoá học diễn ra ở vỏ, nên chúng phản ứng gần như nhau.', 'Isotopes have identical electron shells. Reactions happen in the shell, so isotopes react almost alike.') },
              { svg: figDecay, alt: q('Carbon-14 biến thành nitrogen-14.', 'Carbon-14 turns into nitrogen-14.'), text: q('Một số đồng vị không bền: hạt nhân tự biến đổi, gọi là **phóng xạ**. Carbon-14 dần biến thành nitrogen.', 'Some isotopes are unstable: the nucleus changes by itself. They are **radioactive**. Carbon-14 slowly turns into nitrogen.') }
            ]
          },
          { type: 'check', question: mc('c10is-c2', 'explain',
            q('Đốt than chỉ gồm carbon-13 trong oxygen. So với than thường thì sao?', 'Burn charcoal made only of carbon-13 in oxygen. How does it compare with ordinary charcoal?'),
            [
              [q('Không cháy, vì hạt nhân đã khác', 'It will not burn, as the nucleus differs'), q('Khi cháy, phần nào của nguyên tử thay đổi?', 'Which part of the atom changes in burning?')],
              [q('Cháy ra một khí hoàn toàn khác', 'It makes a totally different gas'), q('Cùng Z thì có phải cùng nguyên tố không?', 'Does the same Z mean the same element?')],
              [q('Cũng ra carbon dioxide, chỉ nặng hơn', 'It also makes carbon dioxide, just heavier'), q('Vỏ như nhau, khối lượng khác nhau.', 'Same shell, different mass.'), true],
              [q('Nổ mạnh, vì carbon-13 có tính phóng xạ rất mạnh', 'It explodes, as carbon-13 is highly radioactive'), q('Carbon-13 là đồng vị bền. Loại không bền ở hình trên là loại nào?', 'Carbon-13 is stable. Which one was unstable in the picture above?')]
            ],
            q('Bác sĩ dùng chính điều này: hơi thở chứa carbon-13 giúp tìm vi khuẩn trong dạ dày.', 'Doctors use exactly this: carbon-13 in the breath helps to find bacteria in the stomach.'),
            { svg: figC2, alt: q('Hai hạt nhân carbon-12 và carbon-13 trước khi gặp oxygen.', 'Carbon-12 and carbon-13 nuclei before meeting oxygen.') }) },
          {
            type: 'chain',
            title: q('Tính nguyên tử khối trung bình', 'Working out the average'),
            items: [
              { svg: figLight, alt: q('Hạt nhân nặng 12 amu, vỏ electron gần như không nặng.', 'The nucleus is 12 amu, the electrons almost nothing.'), text: q('Electron quá nhẹ, nên khối lượng một nguyên tử tính bằng amu gần bằng số khối A.', 'Electrons are so light that the mass of one atom in amu is close to its mass number A.') },
              { svg: figFour, alt: q('Bốn nguyên tử chlorine: ba loại 35 và một loại 37.', 'Four chlorine atoms: three of 35 and one of 37.'), text: q('Bốc bốn nguyên tử chlorine, thường được ba nguyên tử 35 và một nguyên tử 37. Tổng 142, chia bốn được 35,5.', 'Pick four chlorine atoms: typically three are 35 and one is 37. The total is 142; over four that is 35.5.') },
              { svg: figBalance, alt: q('Điểm thăng bằng nằm gần 35 hơn vì 35 chiếm 75%.', 'The balance point is nearer 35, which makes up 75%.'), text: q('Tổng quát: nhân mỗi khối lượng với phần trăm của nó, cộng lại rồi chia cho 100.', 'In general: multiply each mass by its percentage, add them up and divide by 100.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Số khối A là số nguyên, đếm hạt của một nguyên tử. Nguyên tử khối trung bình thường lẻ, và nói về cả một đám nguyên tử.', 'Mass number A is a whole number that counts particles in one atom. Average atomic mass is usually not whole. It describes a crowd of atoms.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Kí hiệu X với A ở trên, Z ở dưới; A = Z + N.', 'Symbol X with A above and Z below; A = Z + N.') },
        keyPoints: [
          { svg: figA, alt: q('Carbon với số khối 14.', 'Carbon with mass number 14.'), text: q('A = Z + N, nên số neutron là A − Z.', 'A = Z + N, so the neutrons are A − Z.') },
          { svg: figIso, alt: q('Ba đồng vị của hydrogen.', 'Three isotopes of hydrogen.'), text: q('Đồng vị: cùng Z, khác số neutron.', 'Isotopes: same Z, different neutrons.') },
          { svg: figBalance, alt: q('Điểm thăng bằng lệch về loại nhiều hơn.', 'The balance point leans to the common kind.'), text: q('Trung bình lệch về phía đồng vị nhiều hơn.', 'The average leans towards the common isotope.') }
        ],
        links: [
          { lesson: 'c7-atom', note: q('Bài này đếm lại proton, neutron, electron con đã gặp ở lớp 7.', 'Here you count the protons, neutrons and electrons you met in grade 7.') },
          { lesson: 'c7-elements', note: q('Con số lẻ trên bảng tuần hoàn giờ đã có lời giải thích.', 'The uneven numbers on the periodic table now make sense.') }
        ]
      },
      practice: {
        questions: [
          mc('c10is-p1', 'find-error',
            q('Copper có 73% là copper-63 và 27% là copper-65. Hân viết: “Nguyên tử khối trung bình là (63 + 65) : 2 = 64.” Hân sai ở đâu?', 'Copper is 73% copper-63 and 27% copper-65. Han writes: “The average atomic mass is (63 + 65) : 2 = 64.” Where is the mistake?'),
            [
              [q('Phải lấy 65 trừ 63 chứ không cộng hai số lại', 'You must take 63 from 65, not add them'), q('Hiệu cho biết hai loại cách nhau bao xa. Đó có phải trung bình không?', 'The difference tells how far apart they are. Is that an average?')],
              [q('Phải cộng thêm khối lượng của các electron ở lớp vỏ nữa', 'The mass of the electrons in the shell must be added too'), q('Electron nặng bao nhiêu so với proton?', 'How heavy is an electron next to a proton?')],
              [q('128 : 2 không bằng 64', '128 : 2 is not 64'), q('Con thử chia lại xem.', 'Try dividing again.')],
              [q('Hân quên rằng hai loại không nhiều như nhau', 'The two kinds are not equally common'), q('Loại 63 nhiều hơn, nên kết quả phải dưới 64: khoảng 63,5.', 'There is more of 63, so the result must be below 64: about 63.5.'), true]
            ],
            q('Cách của Hân chỉ đúng khi mỗi loại chiếm một nửa.', 'That method works only when each kind makes up half.'),
            { svg: figP1, alt: q('Cột copper-63 cao 73%, cột copper-65 cao 27%.', 'A bar of 73% for copper-63 and 27% for copper-65.') }),
          mc('c10is-p2', 'what-if',
            q('Từ một bình khí chlorine tự nhiên, người ta tách bỏ hết chlorine-37. Nguyên tử khối trung bình của chlorine còn lại trong bình là bao nhiêu?', 'All the chlorine-37 is removed from a flask of natural chlorine. What is the average atomic mass of the chlorine left?'),
            [
              [q('Vẫn 35,5, vì bảng tuần hoàn ghi thế', 'Still 35.5, as the periodic table says so'), q('Con số trong bảng tính cho hỗn hợp tự nhiên. Bình này còn tự nhiên không?', 'The table is for the natural mixture. Is this flask still natural?')],
              [q('37, vì đó là loại nặng nhất', '37, as that is the heaviest kind'), q('Loại đó còn trong bình không?', 'Is that kind still in the flask?')],
              [q('35, vì chỉ còn một loại', '35, as one kind is left'), q('Mọi nguyên tử giống nhau thì trung bình bằng chính nó.', 'If all atoms are the same, the average is that mass.'), true],
              [q('Khoảng 36, vì trung bình luôn nằm ở giữa 35 và 37', 'About 36, as averages always lie between 35 and 37'), q('Còn loại 37 nào để kéo trung bình lên không?', 'Is there any 37 left to pull the average up?')]
            ],
            q('Nhà máy điện hạt nhân cũng làm giàu uranium theo cách này: tăng phần của đồng vị cần dùng.', 'Uranium is enriched for power stations in this way: by raising the share of the useful isotope.'),
            { svg: figP2, alt: q('Bình khí chlorine, một nguyên tử lớn hơn bị lấy ra.', 'A flask of chlorine with one larger atom being taken out.') }),
          mc('c10is-p3', 'explain',
            q('Carbon tự nhiên gồm carbon-12 và carbon-13. Bảng tuần hoàn ghi 12,01. Con số này cho biết điều gì?', 'Natural carbon is carbon-12 and carbon-13. The periodic table says 12.01. What does that tell you?'),
            [
              [q('Mỗi nguyên tử carbon nặng đúng 12,01 amu', 'Each carbon atom is exactly 12.01 amu'), q('Hạt nhân có thể chứa một phần trăm neutron không?', 'Can a nucleus hold a hundredth of a neutron?')],
              [q('Carbon-12 nhiều hơn hẳn', 'Carbon-12 is far more common'), q('Trung bình sát 12 thì loại 13 chỉ khoảng 1%.', 'With an average so near 12, only about 1% is 13.'), true],
              [q('Hai loại nhiều như nhau', 'Both are equally common'), q('Khi đó trung bình sẽ nằm ở đâu giữa 12 và 13?', 'Where between 12 and 13 would the average be then?')],
              [q('Carbon-13 nhiều hơn, vì nó làm con số vượt quá 12', 'Carbon-13 is more common, as it pushes the number above 12'), q('Nó kéo lên được bao xa: gần 13 hay chỉ nhích khỏi 12?', 'How far did it pull: close to 13, or barely off 12?')]
            ],
            q('Chỉ nhìn một con số lẻ, con đã đoán được đồng vị nào chiếm đa số.', 'From one uneven number you can guess which isotope dominates.'),
            { svg: figP3, alt: q('Ô carbon trong bảng tuần hoàn ghi 12,01.', 'The carbon tile of the periodic table marked 12.01.') }),
          {
            id: 'c10is-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một nguyên tử trung hoà có tổng số proton, neutron và electron là 82. Số hạt mang điện nhiều hơn số hạt không mang điện là 22. Tìm số proton.', 'A neutral atom has 82 protons, neutrons and electrons in all. There are 22 more charged particles than uncharged ones. How many protons are there?'),
            figure: { svg: figP4, alt: q('Nguyên tử với hạt nhân và các electron, tổng số hạt 82.', 'An atom with its nucleus and electrons, 82 particles in all.') },
            answer: 26, tolerance: 0, unit: q('proton', 'protons'),
            commonErrors: [
              { value: 52, feedback: q('Đó là tổng số hạt mang điện. Trong đó có cả electron.', 'That is all the charged particles. It includes the electrons.') },
              { value: 30, feedback: q('Đó là số hạt không mang điện.', 'That is the number of uncharged particles.') }
            ],
            wrongFeedback: q('Tìm số hạt mang điện trước, bằng cách tìm hai số khi biết tổng và hiệu.', 'Find the charged particles first: two numbers with a known sum and difference.'),
            hint: q('Proton và electron nhiều như nhau, neutron không mang điện.', 'Protons and electrons are equal in number; neutrons carry no charge.'),
            explain: q('Hạt mang điện: (82 + 22) : 2 = 52. Một nửa là proton: 26. Đó là iron, có 30 neutron.', 'Charged particles: (82 + 22) : 2 = 52. Half are protons: 26. It is iron, with 30 neutrons.')
          },
          {
            id: 'c10is-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp theo số neutron, từ ít tới nhiều.', 'Order these by number of neutrons, fewest first.'),
            figure: { svg: figP5, alt: q('Bốn hạt nhân của carbon, fluorine, nitrogen và sodium.', 'Four nuclei: carbon, fluorine, nitrogen and sodium.') },
            items: [
              { text: q('Nitrogen: Z = 7, A = 14', 'Nitrogen: Z = 7, A = 14') },
              { text: q('Carbon: Z = 6, A = 14', 'Carbon: Z = 6, A = 14') },
              { text: q('Fluorine: Z = 9, A = 19', 'Fluorine: Z = 9, A = 19') },
              { text: q('Sodium: Z = 11, A = 23', 'Sodium: Z = 11, A = 23') }
            ],
            wrongFeedback: q('Lấy A trừ Z ở từng nguyên tử rồi so.', 'Take Z from A for each atom, then compare.'),
            hint: q('Hai nguyên tử cùng số khối vẫn có thể khác số neutron.', 'Two atoms with equal mass numbers can still differ in neutrons.'),
            explain: q('Số neutron lần lượt là 7; 8; 10 và 12.', 'The neutrons are 7, 8, 10 and 12 in turn.')
          },
          mc('c10is-p6', 'compute',
            q('Boron gồm hai đồng vị boron-10 và boron-11. Nguyên tử khối trung bình là 10,8. Boron-11 chiếm bao nhiêu phần trăm số nguyên tử?', 'Boron has two isotopes, boron-10 and boron-11. The average atomic mass is 10.8. What percentage of the atoms are boron-11?'),
            [
              [q('80%', '80%'), q('Từ 10 tới 11 cách nhau 1; con số 10,8 đã đi được 0,8.', 'From 10 to 11 is a gap of 1, and 10.8 is 0.8 of the way.'), true],
              [q('20%', '20%'), q('Đó là phần của loại kia. Trung bình gần 10 hay gần 11?', 'That is the share of the other kind. Is the average nearer 10 or 11?')],
              [q('50%', '50%'), q('Chia đều thì trung bình phải ở chính giữa.', 'Equal shares would put the average in the middle.')],
              [q('8%', '8%'), q('0,8 đổi ra phần trăm là bao nhiêu?', 'What is 0.8 as a percentage?')]
            ],
            q('Thử lại: (20 × 10 + 80 × 11) : 100 = 10,8.', 'Check: (20 × 10 + 80 × 11) : 100 = 10.8.'),
            { svg: figP6, alt: q('Thanh thăng bằng giữa 10 và 11, điểm đỡ ở 10,8.', 'A beam from 10 to 11 with its balance point at 10.8.') })
        ]
      },
      apply: {
        intro: q('Hai nguyên tử giống nhau về hoá học mà khác khối lượng: người ta dùng điều đó để đo tuổi và làm nước nặng.', 'Atoms alike in chemistry but different in mass: people use that to date old things and to make heavy water.'),
        questions: [
          mc('c10is-a1', 'real-world',
            q('Muốn biết một mẩu gỗ cổ bao nhiêu tuổi, người ta đo xem gỗ còn bao nhiêu carbon-14 so với carbon thường. Vì sao làm được thế?', 'To find the age of old wood, people measure how much carbon-14 is left, compared with ordinary carbon. Why does that work?'),
            [
              [q('Vì carbon-14 vơi dần theo năm, còn carbon-12 giữ nguyên', 'As carbon-14 fades over the years and carbon-12 stays'), q('Càng ít carbon-14 thì mẩu gỗ càng cổ.', 'The less carbon-14 is left, the older the wood.'), true],
              [q('Vì gỗ càng cổ càng hút thêm carbon-14 từ đất', 'As old wood soaks up more carbon-14 from the soil'), q('Cây chết rồi có còn lấy carbon nữa không?', 'Does a dead tree still take in carbon?')],
              [q('Vì carbon-12 biến thành carbon-14 khi gỗ khô', 'As carbon-12 turns into carbon-14 as wood dries'), q('Khô đi có thêm neutron vào hạt nhân được không?', 'Can drying add neutrons to a nucleus?')],
              [q('Vì carbon-14 nặng hơn nên chìm xuống đáy mẩu gỗ', 'As carbon-14 is heavier and sinks to the bottom'), q('Trong gỗ rắn, nguyên tử có trôi xuống được không?', 'Can atoms drift downwards in solid wood?')]
            ],
            q('Cứ khoảng 5\u00a0730 năm, carbon-14 còn lại một nửa.', 'About every 5,730 years, half of the carbon-14 is gone.'),
            { svg: figA1, alt: q('Cột carbon-14 thấp dần theo thời gian, cột carbon-12 không đổi.', 'Carbon-14 bars shrink with time; carbon-12 bars stay the same.') }),
          mc('c10is-a2', 'connect',
            q('Nước nặng D₂O thay hydrogen-1 bằng hydrogen-2. Oxygen là 16. Một lít chứa số phân tử gần bằng nước thường, mà nước thường nặng 1\u00a0000 g. Một lít nước nặng khoảng bao nhiêu?', 'Heavy water D₂O swaps hydrogen-1 for hydrogen-2. Oxygen is 16. A litre holds nearly as many molecules as ordinary water, which is 1,000 g. Roughly what is its mass?'),
            [
              [q('1\u00a0000 g', '1,000 g'), q('Số phân tử như nhau. Còn mỗi phân tử nặng như nhau không?', 'The number of molecules matches. Does the mass of each one?')],
              [q('2\u00a0000 g', '2,000 g'), q('Chỉ hydrogen nặng gấp đôi. Oxygen có đổi không?', 'Hydrogen is what doubles. Does oxygen change?')],
              [q('900 g', '900 g'), q('Phân tử mới nặng hơn hay nhẹ hơn?', 'Is the new molecule heavier or lighter?')],
              [q('1\u00a0110 g', '1,110 g'), q('Mỗi phân tử từ 18 lên 20 amu: 1\u00a0000 × 20 : 18.', 'Each molecule goes from 18 to 20 amu: 1,000 × 20 : 18.'), true]
            ],
            q('Cục đá làm từ nước nặng chìm trong cốc nước thường, vì khối lượng riêng của nó lớn hơn.', 'An ice cube of heavy water sinks in ordinary water, as its density is greater.'),
            { svg: figA2, alt: q('Phân tử H₂O và phân tử D₂O có ghi khối lượng từng nguyên tử.', 'Molecules of H₂O and D₂O with the mass of each atom.') }),
          {
            id: 'c10is-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử trung bình mỗi nhà trong xóm có 1,9 đứa con, dù không nhà nào có 1,9 đứa con. Dùng ý này giải thích con số 63,5 của copper.', 'Say homes in a village have 1.9 children on average, though no home has 1.9 children. Use this idea to explain the 63.5 for copper.'),
            figure: { svg: figA3, alt: q('Ba ngôi nhà có 1, 2 và 3 đứa trẻ, bên cạnh ô copper ghi 63,5.', 'Three houses with 1, 2 and 3 children beside a copper tile marked 63.5.') },
            points: [
              q('Không nguyên tử copper nào nặng 63,5 amu.', 'No copper atom has a mass of 63.5 amu.'),
              q('Copper là hỗn hợp hai đồng vị, nặng khoảng 63 và 65.', 'Copper is a mix of two isotopes, of about 63 and 65.'),
              q('63,5 là trung bình, gần 63 vì loại 63 nhiều hơn.', '63.5 is an average, near 63 as that kind is more common.')
            ],
            model: q('Số con trung bình nói về cả xóm, không nói về nhà nào. Con số 63,5 cũng vậy. Mỗi nguyên tử copper nặng khoảng 63 hoặc 65 amu. Loại 63 nhiều hơn, nên trung bình là 63,5, gần 63 hơn. Không nguyên tử nào nặng đúng 63,5.', 'The average number of children describes the village, not any one home. So does 63.5. Each copper atom is about 63 or 65 amu. The 63 kind is more common, so the average is 63.5, nearer 63. No single atom is exactly 63.5.'),
            explain: q('Số trung bình mô tả một đám đông. Muốn biết về một nguyên tử, con phải hỏi số khối của nó.', 'An average describes a crowd. For a single atom, ask for its mass number.')
          }
        ],
        mission: q('Trộn 15 hạt đậu xanh với 5 hạt đậu đỏ. Coi đậu xanh nặng 35, đậu đỏ nặng 37. Bốc 4 hạt, tính trung bình, làm lại 10 lần. Trung bình của con có quanh 35,5 không?', 'Mix 15 green beans with 5 red ones. Say green is 35 and red is 37. Pick 4, find the average, and repeat 10 times. Do your averages gather around 35.5?')
      },
      review: {
        cards: [
          { id: 'c10is-r1', front: q('Số khối A là gì?', 'What is the mass number A?'), back: q('Tổng số proton và neutron: A = Z + N.', 'Protons plus neutrons: A = Z + N.') },
          { id: 'c10is-r2', front: q('Đồng vị là gì?', 'What are isotopes?'), back: q('Các nguyên tử cùng số proton, khác số neutron.', 'Atoms with equal protons but different neutrons.') },
          { id: 'c10is-r3', front: q('Vì sao các đồng vị phản ứng gần như nhau?', 'Why do isotopes react almost alike?'), back: q('Vì vỏ electron của chúng giống hệt nhau.', 'Because their electron shells are identical.') },
          { id: 'c10is-r4', front: q('Tính nguyên tử khối trung bình thế nào?', 'How do you find the average atomic mass?'), back: q('Nhân mỗi khối lượng với phần trăm của nó, cộng lại, chia 100.', 'Multiply each mass by its percentage, add up, divide by 100.') },
          { id: 'c10is-r5', front: q('Vì sao chlorine ghi 35,5?', 'Why is chlorine marked 35.5?'), back: q('Trung bình của ba phần loại 35 và một phần loại 37.', 'It averages three parts of 35 with one part of 37.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

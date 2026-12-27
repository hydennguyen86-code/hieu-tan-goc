/* Lesson: c11-formula — Công thức phân tử hợp chất hữu cơ (Hoá học 11, Chương 3, Bài 12). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-formula/formula-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function two(x, y, v, e, fill, size) { return S.t(x, y, v, e, { size: size || 24, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  /** Mass spectrum: sticks at given places; the last one is the whole molecule. */
  function sticks(l, y) { return path('M30,' + (y - 90) + ' V' + y + ' H380', INK, 3) + l.map(function (s) { return path('M' + s[0] + ',' + (y - 2) + ' V' + (y - s[1]), s[2] || '#64748b', 7); }).join(''); }
  function split(x, y, w, h, l) { var at = x, s = ''; l.forEach(function (p) { s += '<rect x="' + at + '" y="' + y + '" width="' + (w * p[0] / 100).toFixed(1) + '" height="' + h + '" fill="' + p[1] + '" stroke="' + INK + '" stroke-width="2.5"/>'; at = +(at + w * p[0] / 100).toFixed(1); }); return s; }
  var balls = M.balls;

  var figHook = card(tile(14, 14, 176, 62, '#e0f2fe') + big(102, 54, 'C₂H₄O₂', INK, 28) + tile(210, 14, 176, 62, '#fef3c7') + big(298, 54, 'C₆H₁₂O₆', INK, 28) + split(50, 90, 300, 26, [[40, '#334155'], [6.7, '#fff'], [53.3, '#ef4444']]), 128);

  /* learning part 1 */
  var figBurn = card(tile(20, 40, 70, 44, '#fde68a') + flame(55, 124) + go(106, 60, 156, 60, INK) + tile(172, 32, 90, 56, '#cbd5e1') + big(217, 70, 'CO₂', INK, 26) + tile(280, 32, 90, 56, '#bae6fd') + big(325, 70, 'H₂O', INK, 26), 134);
  var figDiv = card(big(56, 42, 'C', INK, 28) + tile(90, 14, 96, 44, '#cbd5e1') + big(138, 45, ': 12', INK, 27) + big(56, 96, 'H', INK, 28) + tile(90, 68, 96, 44, '#fff') + big(138, 99, ': 1', INK, 27) + go(206, 62, 262, 62, INK) + lab(326, 60, 'số mol', 'moles'), 126);
  var figRatio = card(balls('CH₂O', 34, 40) + go(140, 40, 184, 40, INK) + big(290, 50, '1 : 2 : 1', GREEN, 34) + big(200, 104, 'CH₂O', INK, 32), 120);

  /* learning part 2 */
  var figBeam = card(dot(50, 60, 14, '#334155') + go(76, 60, 140, 60, INK) + tile(152, 28, 96, 64, '#ddd6fe') + big(200, 72, '⚡', '#ca8a04', 34) + go(262, 60, 312, 60, INK) + '<circle cx="352" cy="60" r="28" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + big(352, 69, '+', RED, 28), 114);
  var figPeak = card(sticks([[90, 34], [150, 60], [200, 26], [320, 74, RED]], 104) + big(320, 134, '180', RED, 27), 146);
  var figTimes = card(tile(14, 24, 116, 60, '#fde68a') + big(72, 64, 'CH₂O', INK, 28) + big(174, 66, '× 6', RED, 31) + go(216, 54, 252, 54, INK) + big(320, 64, 'C₆H₁₂O₆', INK, 27), 106);

  /* learning part 3 */
  var figRest = card(split(40, 20, 320, 40, [[52, '#334155'], [13, '#fff'], [35, '#ef4444']]) + big(290, 98, '100% − C − H', RED, 26), 114);
  var figTwin = card(tile(110, 10, 180, 46, '#fef9c3') + big(200, 43, 'C₂H₆O', INK, 28) + go(150, 64, 100, 92, INK) + go(250, 64, 300, 92, INK) + big(90, 124, 'C–C–O', INK, 28) + big(310, 124, 'C–O–C', INK, 28), 140);

  /* questions */
  var figC1 = card(split(40, 24, 320, 46, [[75, '#334155'], [25, '#fff']]) + big(160, 104, '75% C', INK, 27) + big(320, 104, '25% H', INK, 27), 120);
  var figC2 = card(tile(20, 34, 90, 50, '#fde68a') + big(65, 68, 'C H O', INK, 24) + big(136, 70, '+', INK, 30) + tile(162, 34, 80, 50, '#fecaca') + big(202, 68, 'O₂', RED, 27) + go(254, 59, 296, 59, INK) + big(340, 70, 'O ?', RED, 32), 110);
  var figP1 = card(tile(24, 20, 352, 62, '#fff') + big(200, 61, '52 : 13 → C₄H', INK, 30), 100);
  var figP2 = card(tile(40, 30, 120, 64, '#fde68a') + [60, 92, 124].map(function (x) { return '<path d="M' + x + ',10 q-10,15 0,20 q10,-5 0,-20 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + go(180, 62, 236, 62, INK) + big(306, 72, '% H ?', RED, 31), 112);
  var figP3 = card(sticks([[110, 30], [190, 80], [300, 44, RED]], 100) + big(190, 130, '31', INK, 25) + big(300, 130, '46', RED, 25), 142);
  var figP4 = card(tile(20, 22, 150, 60, '#fde68a') + big(95, 62, 'CH₂O: 30', INK, 26) + go(186, 52, 236, 52, INK) + tile(252, 22, 130, 60, '#fecaca') + big(317, 62, '180', RED, 32), 104);
  var figP5 = card(tile(20, 20, 80, 60, '#dcfce7') + big(60, 60, '1:2', INK, 26) + path('M126,82 H196 M142,82 V60 M162,82 V46 M184,82 V24', RED, 6) + tile(222, 20, 80, 60, '#e2e8f0') + '<path d="M238,34 H286 L266,58 V72 H258 V58 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + flame(350, 82), 100);
  var figP6 = card(tile(14, 30, 80, 56, '#fde68a') + big(54, 68, 'X', INK, 32) + go(106, 58, 150, 58, '#f97316') + tile(164, 30, 100, 56, '#cbd5e1') + big(214, 68, 'CO₂', INK, 27) + tile(282, 30, 100, 56, '#bae6fd') + big(332, 68, 'H₂O', INK, 27), 114);
  var figA1 = card(sticks([[110, 40], [180, 62], [230, 24], [320, 78, RED]], 102) + big(320, 132, '194', RED, 26), 144);
  var figA2 = card('<ellipse cx="80" cy="60" rx="24" ry="30" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + big(126, 72, ':', INK, 34) + [160, 200].map(function (x) { return tile(x, 40, 32, 42, '#fff'); }).join('') + go(250, 60, 296, 60, INK) + big(346, 76, '?', RED, 46), 114);
  var figA3 = card(path('M60,120 V40 M60,70 q-30,-4 -34,-30 M60,56 q30,-4 34,-30', '#15803d', 7) + go(116, 70, 166, 70, INK) + '<rect x="186" y="34" width="60" height="76" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="188" y="76" width="56" height="32" fill="#e0f2fe"/>' + go(264, 70, 310, 70, INK) + big(350, 82, '?', RED, 42), 130);
  var figSummary = card(big(54, 62, '%', INK, 38) + go(88, 50, 128, 50, GREEN) + big(184, 62, 'CH₂O', INK, 30) + go(238, 50, 270, 50, RED) + big(336, 60, 'C₆H₁₂O₆', INK, 24), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-formula',
    version: 1,
    minutes: 40,
    summary: q('Có một chất lạ trong lọ, làm sao biết phân tử nó gồm những gì? Con đốt nó để biết tỉ lệ, rồi cân từng phân tử để biết con số thật.', 'An unknown substance in a jar: what is its molecule made of? Burn it to get the ratio, then weigh single molecules to get the real numbers.'),
    terms: [q('phân tích nguyên tố', 'elemental analysis'), q('công thức đơn giản nhất', 'empirical formula'), q('công thức phân tử', 'molecular formula'), q('phổ khối lượng', 'mass spectrum')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm 1E', verified: '2026-12-27', title: q('Hoá 11, Bài 12: Công thức phân tử hợp chất hữu cơ', 'Grade 11 chemistry: molecular formulas (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I7sK-rtQqWw' },
      { kind: 'video', lang: 'en', source: 'JFR Science', verified: '2026-12-27', title: q('Từ tỉ lệ tới công thức phân tử (tiếng Anh)', 'Empirical and molecular formula, with a mass spectrometer'), url: 'https://www.youtube.com/watch?v=ZPbghN8LqSg' }
    ],
    steps: {
      hook: {
        scenario: q('Phòng thí nghiệm phân tích hai lọ: acid của giấm và đường glucose. Máy báo cả hai đều có 40% carbon, 6,7% hydrogen, 53,3% oxygen.', 'A lab analyses two jars: the acid in vinegar and glucose. The machine says both are 40% carbon, 6.7% hydrogen and 53.3% oxygen.'),
        prompt: q('Vậy hai lọ là một chất hay hai chất?', 'So is it one substance or two?'),
        figure: { svg: figHook, alt: q('C₂H₄O₂ và C₆H₁₂O₆ có cùng thanh tỉ lệ.', 'C₂H₄O₂ and C₆H₁₂O₆ share one ratio bar.') },
        options: [
          { text: q('Một chất, chỉ khác tên gọi', 'One, under two names') },
          { text: q('Máy đo sai một lọ', 'The machine got one wrong') },
          { text: q('Hai chất, chỉ trùng tỉ lệ', 'Two that happen to share a ratio') }
        ],
        answer: 2,
        reveal: q('Phần trăm chỉ cho biết tỉ lệ giữa các nguyên tử. Acid của giấm có 2 C, 4 H, 2 O; glucose có 6 C, 12 H, 6 O. Rút gọn thì như nhau. Muốn phân biệt phải biết cả phân tử nặng bao nhiêu.', 'Percentages give only the ratio of atoms. The vinegar acid has 2 C, 4 H, 2 O; glucose has 6 C, 12 H, 6 O. Simplified, they match. To tell them apart you must know how heavy the whole molecule is.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-formula/formula-lab',
        tasks: [
          { id: 'c11fo-t1', auto: true, text: q('Mở Hai phân tử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two molecules. Get 4 cases right on the first guess.') },
          { id: 'c11fo-t2', auto: true, text: q('Mở Đốt rồi đếm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Burn and count. Get 4 cases right on the first guess.') },
          { id: 'c11fo-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao biết tỉ lệ nguyên tử vẫn chưa đủ để gọi tên chất?', 'Answer for yourself, then tick: why is the atom ratio not enough to name a substance?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đốt để biết tỉ lệ', 'Burn it for the ratio'),
            items: [
              { svg: figBurn, alt: q('Đốt mẫu ra CO₂ và H₂O.', 'Burning a sample gives CO₂ and H₂O.'), text: q('**Phân tích nguyên tố**: đốt hết mẫu đã cân, rồi cân CO₂ và H₂O. C vào hết CO₂, H vào hết H₂O.', '**Elemental analysis**: burn a weighed sample, then weigh the CO₂ and H₂O. All the C is in one, all the H in the other.') },
              { svg: figDiv, alt: q('Khối lượng C chia 12, khối lượng H chia 1.', 'Mass of C over 12, mass of H over 1.'), text: q('Nguyên tử nặng nhẹ khác nhau, nên phải chia khối lượng cho 12, 1, 16 để ra số mol của C, H, O.', 'Atoms differ in weight, so divide the masses by 12, 1 and 16 to get moles of C, H and O.') },
              { svg: figRatio, alt: q('Tỉ lệ 1 : 2 : 1 cho CH₂O.', 'The ratio 1 : 2 : 1 gives CH₂O.'), text: q('Rút tỉ lệ số mol về số nguyên nhỏ nhất, ta có **công thức đơn giản nhất**.', 'Reduce the moles to the smallest whole numbers and you have the **empirical formula**.') }
            ]
          },
          { type: 'check', question: mc('c11fo-c1', 'predict',
            q('Một khí có 75% khối lượng là C, còn lại là H. Trong phân tử, cứ một nguyên tử C thì có mấy H?', 'A gas is 75% C by mass and the rest is H. In its molecule, how many H are there for each C?'),
            [
              [q('Ba C mới có một H', 'One H for every three C'), q('Một nguyên tử H nặng hay nhẹ so với C?', 'Is an H atom heavy or light next to C?')],
              [q('Bốn nguyên tử H', 'Four atoms of H'), q('75 : 12 = 6,25 và 25 : 1 = 25, hơn nhau đúng bốn lần.', '75 : 12 = 6.25 and 25 : 1 = 25, just four times as many.'), true],
              [q('Một H', 'One H'), q('Khối lượng bằng nhau hay số nguyên tử bằng nhau?', 'Equal masses, or equal atoms?')],
              [q('Mười hai H', 'Twelve H'), q('12 là khối lượng của C. Còn phần H là bao nhiêu?', '12 is the mass of C. How much H is there?')]
            ],
            q('H rất nhẹ, nên phần trăm nhỏ vẫn có thể là rất nhiều nguyên tử.', 'H is so light that a small percentage can still be a lot of atoms.'),
            { svg: figC1, alt: q('Thanh 75% C và 25% H.', 'A bar of 75% C and 25% H.') }) },
          {
            type: 'chain',
            title: q('Cân từng phân tử', 'Weigh single molecules'),
            items: [
              { svg: figBeam, alt: q('Phân tử bị bắn thành ion dương.', 'A molecule is knocked into a positive ion.'), text: q('Máy phổ khối bắn cho phân tử mất một electron, thành ion. Từ trường bẻ cong đường bay của nó, nặng thì bẻ ít.', 'A mass spectrometer knocks an electron off each molecule. A magnet bends the ion’s path; heavy ones bend less.') },
              { svg: figPeak, alt: q('Phổ khối, vạch xa nhất ở 180.', 'A mass spectrum; the furthest line is at 180.'), text: q('Kết quả là **phổ khối lượng**. Vạch xa nhất bên phải thường là cả phân tử, đọc ra khối lượng mol.', 'The result is a **mass spectrum**. The furthest line on the right is usually the whole molecule, giving the molar mass.') },
              { svg: figTimes, alt: q('CH₂O nhân 6 thành C₆H₁₂O₆.', 'CH₂O times 6 makes C₆H₁₂O₆.'), text: q('180 gấp 6 lần 30 của CH₂O. Nhân mọi chỉ số với 6, ta có **công thức phân tử**.', '180 is 6 times the 30 of CH₂O. Multiply every number by 6 for the **molecular formula**.') }
            ]
          },
          { type: 'check', question: mc('c11fo-c2', 'explain',
            q('Khi đốt để phân tích, người ta không đo lượng O của mẫu từ CO₂ và H₂O mà lấy cả mẫu trừ C và H. Vì sao?', 'In the burning method, people do not read the sample’s O from the CO₂ and H₂O. They subtract C and H from the whole. Why?'),
            [
              [q('Vì O nhẹ quá nên cân không ra', 'Because O is too light to weigh'), q('O nặng gấp 16 lần H, mà H vẫn đo được đấy thôi?', 'O is 16 times as heavy as H, and H is measured, is it not?')],
              [q('Vì O trong mẫu bay mất trước khi cháy', 'Because the sample’s O escapes before burning'), q('Nếu vậy thì trừ ra có còn đúng không?', 'Would subtracting then still work?')],
              [q('Vì khí oxygen để đốt cũng lẫn vào sản phẩm', 'Because the oxygen used to burn it is in there too'), q('Không biết O nào của mẫu, O nào từ bình khí.', 'You cannot tell which O came from the sample.'), true],
              [q('Vì chất hữu cơ không bao giờ có O', 'Because organic substances never contain O'), q('Trong C₂H₆O có gì?', 'What is in C₂H₆O?')]
            ],
            q('Cách trừ này có điểm yếu: mẫu lẫn nguyên tố khác, như N, thì phần đó bị tính nhầm vào O.', 'Subtracting has a weak spot: if the sample holds something else, like N, it is wrongly counted as O.'),
            { svg: figC2, alt: q('Mẫu có C, H, O cháy với O₂; O của ai?', 'A sample of C, H, O burns in O₂; whose O is it?') }) },
          {
            type: 'chain',
            title: q('Đi tới công thức', 'Reaching the formula'),
            items: [
              { svg: figRest, alt: q('Phần còn lại sau C và H là O.', 'What is left after C and H is O.'), text: q('Phần trăm O bằng 100% trừ C trừ H. Nếu trừ ra gần 0 thì chất chỉ có C và H.', 'The O share is 100% minus C minus H. If almost nothing is left, it holds only C and H.') },
              { svg: figTwin, alt: q('C₂H₆O có hai cách nối.', 'C₂H₆O can be joined in two ways.'), text: q('Có công thức phân tử rồi vẫn chưa hết: C₂H₆O có thể là cồn hoặc một chất khí. Khác nhau ở cách nối.', 'Even the molecular formula is not the end: C₂H₆O may be ethanol or a gas. They differ in how atoms are joined.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Số đo thật không tròn. Ra 1 : 1,98 : 1,01 thì hiểu là 1 : 2 : 1; ra 1 : 1,5 thì nhân đôi, đừng làm tròn.', 'Real data are not round. Read 1 : 1.98 : 1.01 as 1 : 2 : 1, but for 1 : 1.5 double it, do not round.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phần trăm cho CH₂O, khối lượng mol cho C₆H₁₂O₆.', 'Percentages give CH₂O, molar mass gives C₆H₁₂O₆.') },
        keyPoints: [
          { svg: figRatio, alt: q('Công thức đơn giản nhất.', 'Empirical formula.'), text: q('Phần trăm khối lượng cho tỉ lệ nguyên tử.', 'Mass percentages give the ratio of atoms.') },
          { svg: figPeak, alt: q('Phổ khối lượng.', 'Mass spectrum.'), text: q('Phổ khối cho khối lượng của cả phân tử.', 'A mass spectrum gives the whole molecule’s mass.') },
          { svg: figTimes, alt: q('Công thức phân tử.', 'Molecular formula.'), text: q('Ghép hai điều ấy ra công thức phân tử.', 'Together they give the molecular formula.') }
        ],
        links: [
          { lesson: 'c11-separation', note: q('Phải tách cho sạch trước, vì chất bẩn làm sai mọi phần trăm.', 'Purify first, since dirt spoils every percentage.') },
          { lesson: 'c8-mole', note: q('Số mol là chiếc cầu từ khối lượng sang số nguyên tử.', 'The mole is the bridge from mass to number of atoms.') }
        ]
      },
      practice: {
        questions: [
          mc('c11fo-p1', 'find-error',
            q('Một chất có 52% C và 13% H, còn lại là O. Bình lấy 52 chia 13 được 4 rồi viết “C₄H…”. Bình sai ở đâu?', 'A substance is 52% C and 13% H, and the rest is O. Binh divides 52 by 13, gets 4 and writes “C₄H…”. Where is the mistake?'),
            [
              [q('Phải lấy 13 chia 52 thì mới đúng thứ tự', 'It should be 13 divided by 52, in that order'), q('Đổi chiều chia thì có biết số nguyên tử không?', 'Does flipping it give you atoms?')],
              [q('Phải cộng 52 với 13 trước', 'He should add 52 and 13 first'), q('Tổng ấy có cho biết số nguyên tử không?', 'Does that sum tell you the atoms?')],
              [q('Quên tính phần trăm O', 'He forgot the share of O'), q('Có tính O thì tỉ lệ C và H của Bình có đổi không?', 'Would knowing O change his ratio of C to H?')],
              [q('So khối lượng, chưa đổi ra số nguyên tử', 'He compared masses, not numbers of atoms'), q('52 : 12 và 13 : 1 cho tỉ lệ 1 : 3.', '52 : 12 and 13 : 1 give the ratio 1 : 3.'), true]
            ],
            q('Giống như mua 1 kg dưa hấu và 1 kg nho: cùng khối lượng mà số quả khác xa nhau.', 'It is like 1 kg of melons and 1 kg of grapes: equal mass, very different numbers.'),
            { svg: figP1, alt: q('Bình viết 52 : 13 → C₄H.', 'Binh writes 52 : 13 → C₄H.') }),
          mc('c11fo-p2', 'what-if',
            q('Mẫu đem đốt chưa khô, còn dính chút nước. Phần trăm H tính được sẽ thế nào?', 'The sample is burnt while still a little damp. What happens to the percentage of H worked out?'),
            [
              [q('Không đổi, vì nước đã bay hơi', 'No change, as the water evaporates'), q('Hơi nước ấy đi vào đâu trong máy?', 'Where in the machine does that vapour go?')],
              [q('Thấp hơn thật, vì nước dập lửa', 'Too low, as water puts out the fire'), q('Mẫu vẫn cháy hết. Vậy cân H₂O được nhiều hay ít?', 'It still burns fully. Is there more or less H₂O to weigh?')],
              [q('Cao hơn thật, vì H của nước bị tính vào', 'Too high, as the water’s H is counted in'), q('Máy cân mọi H₂O mà không biết nó từ đâu.', 'The machine weighs all the H₂O without knowing its source.'), true],
              [q('Bằng 0', 'It becomes 0'), q('H trong mẫu có biến mất không?', 'Does the sample’s H vanish?')]
            ],
            q('Vì vậy mẫu phải làm khô và làm sạch trước. Chất lượng kết quả được quyết định từ trước khi bật máy.', 'So samples are dried and purified first. The quality of the result is settled before the machine is switched on.'),
            { svg: figP2, alt: q('Mẫu còn dính giọt nước, hỏi % H.', 'A sample with drops of water; what is % H?') }),
          mc('c11fo-p3', 'explain',
            q('Phổ khối của ethanol tinh khiết có vạch 46, đúng khối lượng phân tử. Nhưng còn vài vạch nhỏ hơn, cao nhất ở 31. Vì sao?', 'The mass spectrum of pure ethanol has a line at 46, the mass of its molecule. But there are smaller ones too, the tallest at 31. Why?'),
            [
              [q('Vì trong lọ có lẫn chất khác', 'Because something else is in the jar'), q('Đề nói ethanol này thế nào?', 'What does the question say about this ethanol?')],
              [q('Vì nhiều phân tử bị bắn vỡ thành mảnh', 'Because many molecules are smashed into pieces'), q('46 bớt 15 là 31: rơi mất một nhóm CH₃.', '46 less 15 is 31: a CH₃ group broke off.'), true],
              [q('Vì máy cân bị lệch', 'Because the scales are off'), q('Lệch thì mọi vạch cùng lệch. Có thêm vạch mới không?', 'An offset would shift every line. Would it add new ones?')],
              [q('Vì một số phân tử ethanol nhẹ hơn', 'Because some ethanol molecules are lighter'), q('Các phân tử cùng một chất có công thức khác nhau không?', 'Do molecules of one substance have different formulas?')]
            ],
            q('Bộ mảnh vỡ của mỗi chất gần như dấu vân tay. Máy so nó với thư viện hàng trăm nghìn chất.', 'Each substance’s pieces are like a fingerprint. The machine compares them with a library of hundreds of thousands.'),
            { svg: figP3, alt: q('Phổ khối có vạch 31 cao và vạch 46.', 'A spectrum with a tall line at 31 and one at 46.') }),
          {
            id: 'c11fo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một loại đường khác có công thức đơn giản nhất CH₂O (30 g/mol) và khối lượng mol 150 g/mol. Mỗi phân tử có bao nhiêu nguyên tử H?', 'Another sugar has the empirical formula CH₂O (30 g/mol) and a molar mass of 150 g/mol. How many H atoms are in each molecule?'),
            figure: { svg: figP4.replace(/180/g, '150'), alt: q('CH₂O nặng 30, cả phân tử nặng 150.', 'CH₂O weighs 30, the whole molecule 150.') },
            answer: 10, tolerance: 0, unit: q('nguyên tử H', 'H atoms'),
            commonErrors: [
              { value: 5, feedback: q('Đó là số lần phải nhân. Trong CH₂O có mấy H?', 'That is how many times to multiply. How many H are in CH₂O?') },
              { value: 2, feedback: q('Đó mới là công thức đơn giản nhất.', 'That is only the empirical formula.') }
            ],
            wrongFeedback: q('Xem 150 gấp mấy lần 30.', 'See how many times 30 goes into 150.'),
            hint: q('Nhân cả ba chỉ số với cùng một số.', 'Multiply all three numbers by the same factor.'),
            explain: q('150 : 30 = 5, nên phân tử là C₅H₁₀O₅. Đây là ribose, có trong RNA của mọi tế bào.', '150 : 30 = 5, so the molecule is C₅H₁₀O₅. This is ribose, found in the RNA of every cell.')
          },
          {
            id: 'c11fo-p5', type: 'order', kind: 'predict',
            prompt: q('Có một chất mới chiết từ cây. Xếp các bước để tìm công thức phân tử.', 'You have a new substance from a plant. Order the steps to find its molecular formula.'),
            figure: { svg: figP5, alt: q('Tỉ lệ 1:2, phổ khối, phễu lọc, ngọn lửa.', 'The ratio 1:2, a mass spectrum, a filter, a flame.') },
            items: [
              { text: q('Tách cho thật sạch', 'Purify it thoroughly') },
              { text: q('Đốt rồi cân sản phẩm', 'Burn it and weigh the products') },
              { text: q('Tính tỉ lệ nhỏ nhất của nguyên tử', 'Work out the smallest ratio of atoms') },
              { text: q('Nhân lên cho khớp khối lượng mol', 'Scale it up to fit the molar mass') }
            ],
            wrongFeedback: q('Muốn nhân lên thì phải có tỉ lệ trước.', 'To scale something up you must have the ratio first.'),
            hint: q('Bước nào mà sai thì mọi bước sau đều sai?', 'Which step, if wrong, spoils all the rest?'),
            explain: q('Trong thực tế người ta đo phổ khối cùng lúc với phân tích nguyên tố, rồi ghép hai kết quả ở bước cuối.', 'In practice the mass spectrum is taken alongside the analysis, and the two results are joined at the end.')
          },
          mc('c11fo-p6', 'compute',
            q('Đốt hết 2,9 g chất X, thu được 6,6 g CO₂ và 2,7 g H₂O. Phổ khối cho 58 g/mol. Công thức phân tử của X là gì? (C = 12, H = 1, O = 16)', 'Burning 2.9 g of X gives 6.6 g of CO₂ and 2.7 g of H₂O. The spectrum shows 58 g/mol. What is the molecular formula of X? (C = 12, H = 1, O = 16)'),
            [
              [q('C₃H₆O', 'C₃H₆O'), q('0,15 mol C, 0,3 mol H và 0,05 mol O.', '0.15 mol of C, 0.3 mol of H and 0.05 mol of O.'), true],
              [q('C₃H₆', 'C₃H₆'), q('C và H cộng lại nặng 2,1 g. Còn 0,8 g là gì?', 'C and H add up to 2.1 g. What are the other 0.8 g?')],
              [q('C₂H₂O₂', 'C₂H₂O₂'), q('Cũng 58, nhưng tỉ lệ C và H có đúng 1 : 2 không?', 'Also 58, but is C to H 1 : 2?')],
              [q('C₄H₁₀', 'C₄H₁₀'), q('Cũng 58, nhưng C với H đã đủ 2,9 g chưa?', 'Also 58, but do C and H make up 2.9 g?')]
            ],
            q('Kiểm tra lại bằng cách cộng: 1,8 g C, 0,3 g H và 0,8 g O vừa đúng 2,9 g. Đây là acetone, dung môi chùi sơn móng tay.', 'Check by adding: 1.8 g of C, 0.3 g of H and 0.8 g of O make just 2.9 g. This is acetone, used to remove nail polish.'),
            { svg: figP6, alt: q('Đốt X ra CO₂ và H₂O.', 'Burning X gives CO₂ and H₂O.') })
        ]
      },
      apply: {
        intro: q('Phòng kiểm nghiệm, gian bếp, cây thuốc: ba nơi cần biết công thức.', 'A testing lab, a kitchen, a medicinal plant: three places that need a formula.'),
        questions: [
          mc('c11fo-a1', 'real-world',
            q('Phòng kiểm nghiệm thấy trong một loại trà giảm cân có chất cho vạch phân tử 194, bằng caffeine. Có kết luận ngay là caffeine được không?', 'A lab finds a substance in a slimming tea whose molecule line is at 194, the same as caffeine. Can they call it caffeine at once?'),
            [
              [q('Chưa, phải so thêm các mảnh vỡ', 'Not yet; the pieces must match too'), q('Nhiều chất có thể nặng bằng nhau.', 'Many substances can weigh the same.'), true],
              [q('Được, vì mỗi khối lượng chỉ ứng với một chất', 'Yes, each mass belongs to one substance'), q('C₂H₆O và CH₂O₂ nặng bao nhiêu?', 'What do C₂H₆O and CH₂O₂ weigh?')],
              [q('Được, vì trà nào cũng có caffeine', 'Yes, all tea has caffeine'), q('Đoán theo thói quen có phải là kiểm nghiệm không?', 'Is guessing from habit a test?')],
              [q('Không bao giờ biết được', 'It can never be known'), q('Máy còn cho thấy gì ngoài vạch lớn nhất?', 'What else does the machine show besides the last line?')]
            ],
            q('Thực tế họ đo song song một mẫu caffeine thật rồi so cả hai phổ. Kết luận sai có thể làm hại người bán lẫn người uống.', 'In practice they run real caffeine alongside and compare both spectra. A wrong call can harm sellers and drinkers alike.'),
            { svg: figA1, alt: q('Phổ khối có vạch cuối ở 194.', 'A spectrum with its last line at 194.') }),
          mc('c11fo-a2', 'connect',
            q('Công thức bánh ghi: cứ một trứng thì hai muỗng đường. Biết vậy vẫn chưa biết mẻ bánh có mấy trứng. Với phân tử, con cần thêm điều gì để hết mơ hồ?', 'A cake recipe says: one egg to two spoons of sugar. You still do not know how many eggs are in the batch. For a molecule, what more do you need?'),
            [
              [q('Màu của chất', 'The colour of the substance'), q('Màu bánh có cho biết số trứng không?', 'Does the colour of a cake tell you the eggs?')],
              [q('Phần trăm của từng nguyên tố', 'The percentage of each element'), q('Phần trăm lại chỉ là tỉ lệ thôi.', 'Percentages are only the ratio again.')],
              [q('Nhiệt độ sôi của nó', 'Its boiling point'), q('Nó giúp nhận dạng, nhưng có đếm được nguyên tử không?', 'That helps identify it, but does it count atoms?')],
              [q('Khối lượng mol của nó', 'Its molar mass'), q('Giống như cân cả mẻ bánh rồi suy ra số trứng.', 'Like weighing the batch to work out the eggs.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bánh có thể thêm nửa quả trứng, còn phân tử chỉ có số nguyên tử nguyên.', 'The picture breaks at one point: a cake can take half an egg, but a molecule has only whole atoms.'),
            { svg: figA2, alt: q('Một trứng, hai muỗng đường, mẻ bánh chưa biết.', 'One egg, two spoons of sugar, batch unknown.') }),
          {
            id: 'c11fo-a3', type: 'open', kind: 'explain',
            prompt: q('Một nhóm chiết được chất chữa sốt rét từ cây thanh hao. Họ làm sạch, đốt để phân tích, rồi đo phổ khối. Vì sao bỏ bước nào cũng không được?', 'A team extracts a malaria drug from sweet wormwood. They purify it, burn it for analysis, then take a mass spectrum. Why can no step be skipped?'),
            figure: { svg: figA3, alt: q('Cây thuốc, lọ chất chiết, công thức chưa biết.', 'A plant, a jar of extract, an unknown formula.') },
            points: [
              q('Không làm sạch thì các phần trăm đo được đều sai.', 'Without purifying, every percentage is wrong.'),
              q('Không đốt phân tích thì không biết tỉ lệ các nguyên tử.', 'Without the burning, the ratio of atoms is unknown.'),
              q('Không có phổ khối thì không biết phân tử lớn cỡ nào.', 'Without the spectrum, the molecule’s size is unknown.')
            ],
            model: q('Không làm sạch thì chất lẫn vào làm sai các phần trăm. Không đốt phân tích thì không biết tỉ lệ các nguyên tử. Không có phổ khối thì chỉ có tỉ lệ, không biết phân tử lớn cỡ nào. Đủ cả ba mới ra được công thức phân tử.', 'Without purifying, other substances spoil the percentages. Without the burning, the ratio of atoms is unknown. Without the spectrum there is only a ratio, not the size of the molecule. It takes all three to reach the molecular formula.'),
            explain: q('Chất ấy là artemisinin, C₁₅H₂₂O₅. Người tìm ra nó được giải Nobel năm 2015, và thuốc đã cứu hàng triệu người.', 'It is artemisinin, C₁₅H₂₂O₅. Its discovery won a Nobel Prize in 2015, and the drug has saved millions.')
          }
        ],
        mission: q('Tìm công thức phân tử của ba chất quen: vitamin C, caffeine, đường ăn. Rút gọn từng công thức. Chất nào không rút gọn được nữa?', 'Look up the molecular formulas of vitamin C, caffeine and table sugar. Simplify each one. Which cannot be simplified?')
      },
      review: {
        cards: [
          { id: 'c11fo-r1', front: q('Công thức đơn giản nhất cho biết gì?', 'What does the empirical formula tell you?'), back: q('Tỉ lệ nguyên nhỏ nhất giữa các nguyên tử.', 'The smallest whole-number ratio of atoms.') },
          { id: 'c11fo-r2', front: q('Từ phần trăm khối lượng, làm gì trước tiên?', 'With mass percentages, what comes first?'), back: q('Chia mỗi số cho khối lượng nguyên tử của nguyên tố đó.', 'Divide each by the atomic mass of that element.') },
          { id: 'c11fo-r3', front: q('Phổ khối lượng cho biết gì?', 'What does a mass spectrum tell you?'), back: q('Khối lượng cả phân tử, thường ở vạch xa nhất, và các mảnh vỡ.', 'The whole molecule’s mass, usually the last line, and its pieces.') },
          { id: 'c11fo-r4', front: q('Tìm công thức phân tử từ công thức đơn giản nhất thế nào?', 'How do you get from empirical to molecular formula?'), back: q('Lấy khối lượng mol chia khối lượng của nó, rồi nhân các chỉ số.', 'Divide the molar mass by its mass, then multiply the numbers.') },
          { id: 'c11fo-r5', front: q('Đốt mẫu, tìm lượng O thế nào?', 'After burning, how do you find O?'), back: q('Lấy khối lượng mẫu trừ C và H.', 'Subtract C and H from the sample’s mass.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

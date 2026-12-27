/* Lesson: c11-arene — Arene: benzene, toluene, styrene (Hoá học 11, Chương 4, Bài 17). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-arene/ring-lab'].model, D = M.draw;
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
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function pts(x, y, r) { return [0, 1, 2, 3, 4, 5].map(function (i) { return [+(x + r * Math.sin(i * Math.PI / 3)).toFixed(1), +(y - r * Math.cos(i * Math.PI / 3)).toFixed(1)]; }); }
  /** Six-ring: 'o' shared ring, 'k' alternating double bonds, '' plain. */
  function hex(x, y, r, how) {
    var p = pts(x, y, r), i = pts(x, y, r * 0.72), s = path('M' + p.map(function (a) { return a.join(','); }).join(' L') + ' Z', INK, 5);
    if (how === 'o') s += '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55).toFixed(1) + '" fill="none" stroke="#f97316" stroke-width="5"/>';
    if (how === 'k') s += [0, 2, 4].map(function (k) { return path('M' + i[k].join(',') + ' L' + i[k + 1].join(','), '#f97316', 4); }).join('');
    return s;
  }
  function tube(x, y, top, low) { return '<path d="M' + (x - 20) + ',' + y + ' V' + (y + 72) + ' Q' + x + ',' + (y + 98) + ' ' + (x + 20) + ',' + (y + 72) + ' V' + y + ' Z" fill="' + low + '" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 18) + '" y="' + (y + 12) + '" width="36" height="26" fill="' + top + '"/>'; }

  var figHook = card(hex(80, 60, 40, 'k') + big(164, 70, '+ Br₂', '#b45309', 26) + go(214, 60, 256, 60, INK) + tube(310, 10, '#ea580c', '#fef3c7'), 120);

  /* learning part 1 */
  var figEqual = card(hex(80, 64, 44, '') + [0, 1, 2, 3, 4, 5].map(function (i) { var p = pts(80, 64, 44)[i]; return dot(p[0], p[1], 8, '#334155'); }).join('') + path('M190,28 H266', INK, 6) + path('M190,64 H258', '#f97316', 6) + path('M190,94 H254 M190,104 H254', INK, 5) + big(328, 38, '154', INK, 26) + big(328, 74, '139', '#c2410c', 26) + big(328, 110, '134', INK, 26), 128);
  var figShare = card(hex(70, 60, 42, 'k') + big(140, 70, '=', INK, 36) + hex(210, 60, 42, 'o') + go(262, 60, 300, 60, GREEN) + big(346, 70, '6 e⁻', GREEN, 28), 120);
  var figKeep = card(hex(66, 62, 38, 'o') + go(116, 46, 180, 30, GREEN) + go(116, 80, 180, 98, RED) + hex(226, 34, 26, 'o') + hex(226, 98, 26, '') + big(320, 44, '✓', GREEN, 36) + big(320, 108, '✗', RED, 34), 132);

  /* learning part 2 */
  var figSub = card(hex(60, 62, 38, 'o') + path('M93,43 L112,32', INK, 5) + big(130, 40, 'H', INK, 28) + go(156, 62, 206, 62, INK) + hex(256, 62, 38, 'o') + path('M289,43 L308,32', INK, 5) + big(350, 42, 'NO₂', RED, 25), 116);
  function spots(x, y, r, l, c) { var p = pts(x, y, r); return l.map(function (k) { return dot(p[k][0], p[k][1], 10, c); }).join(''); }
  var figSteer = card(hex(100, 84, 38, 'o') + path('M100,46 V36', INK, 5) + big(100, 28, 'CH₃', INK, 25) + spots(100, 84, 38, [1, 5, 3], '#22c55e') + path('M200,14 V130', '#94a3b8', 3) + hex(300, 84, 38, 'o') + path('M300,46 V36', INK, 5) + big(300, 28, 'NO₂', INK, 25) + spots(300, 84, 38, [2, 4], '#a855f7'), 144);
  var figSide = card(hex(56, 66, 34, 'o') + path('M85,49 L104,38', INK, 5) + big(136, 44, 'CH₃', INK, 26) + go(172, 66, 218, 66, '#a21caf') + hex(264, 66, 34, 'o') + path('M293,49 L312,38', INK, 5) + big(350, 46, 'COOH', RED, 23), 116);

  /* learning part 3 */
  var figStyrene = card(hex(56, 66, 34, 'o') + path('M85,49 L112,33 M112,33 L140,49 M112,43 L136,57', INK, 5) + go(164, 66, 212, 66, INK) + tile(230, 40, 56, 54, '#fff') + '<path d="M312,30 H372 L364,104 H320 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>', 118);
  var figToxic = card('<path d="M90,14 L140,100 H40 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(90, 86, '!', INK, 36) + go(166, 60, 216, 60, INK) + '<path d="M290,16 Q250,70 290,96 Q330,70 290,16 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>', 114);

  /* questions */
  var figC1 = card(hex(66, 60, 38, 'o') + big(149, 70, '+ Br₂', '#b45309', 26) + go(200, 60, 240, 60, INK) + big(312, 52, 'C₆H₅Br', INK, 26) + big(312, 98, '+ ?', RED, 32), 116);
  var figC2 = card(hex(70, 60, 40, 'o') + go(122, 60, 172, 60, INK) + tile(186, 14, 84, 40, '#dcfce7') + tile(186, 66, 84, 40, '#fee2e2') + big(228, 44, '– H', INK, 25) + big(228, 96, '+ 2', INK, 25) + big(326, 80, '?', RED, 50), 120);
  var figP1 = card(hex(76, 60, 42, 'k') + path('M150,14 V106', '#94a3b8', 3) + [36, 60, 84].map(function (y) { return path('M190,' + y + ' H250 M190,' + (y + 9) + ' H250', '#f97316', 4); }).join('') + big(320, 78, '× 3 ?', RED, 32), 120);
  var figP2 = card(hex(80, 76, 40, 'o') + path('M80,36 V26', INK, 5) + dot(80, 20, 9, '#334155') + path('M176,60 H236 M206,30 V90 M185,39 L227,81 M185,81 L227,39', '#f59e0b', 4) + dot(206, 60, 16, '#fde047') + big(316, 72, 'Br ?', RED, 34), 126);
  var figP3 = card([[50, 28], [130, 19], [206, 11]].map(function (p) { return dot(p[0], 66, p[1], '#f8fafc'); }).join('') + go(240, 66, 286, 66, INK) + [312, 338, 364].map(function (x) { return path('M' + x + ',100 Q' + (x - 12) + ',82 ' + x + ',64 Q' + (x + 12) + ',46 ' + x + ',28', '#94a3b8', 4); }).join(''), 116);
  var figP4 = card(hex(80, 80, 40, 'o') + path('M80,40 V26 M45,60 L30,51 M115,60 L130,51 M80,120 V134', INK, 5) + dot(80, 20, 9, '#334155') + dot(24, 48, 11, '#a855f7') + dot(136, 48, 11, '#a855f7') + dot(80, 138, 11, '#a855f7') + go(170, 80, 220, 80, INK) + big(300, 92, '? g', RED, 40), 156);
  var figP5 = card([[70, '#e0f2fe'], [190, '#fff'], [310, '#fef08a']].map(function (r) { return tile(r[0] - 36, 40, 72, 60, r[1]) + path('M' + (r[0] - 44) + ',40 H' + (r[0] + 44), INK, 5); }).join('') + '<path d="M190,16 q-12,18 0,24 q12,-6 0,-24 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>', 114);
  var figP6 = card(hex(60, 56, 34, 'o') + big(148, 65, '+ 3 H₂', BLUE, 24) + go(204, 56, 242, 56, INK) + hex(286, 56, 34, '') + big(358, 68, '?', RED, 42), 110);
  var figA1 = card('<path d="M50,34 H110 V104 H50 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + tile(44, 20, 72, 16, '#92400e') + [150, 176, 202].map(function (x) { return path('M' + x + ',96 Q' + (x - 12) + ',78 ' + x + ',60 Q' + (x + 12) + ',42 ' + x + ',24', '#94a3b8', 4); }).join('') + dot(280, 40, 17, '#fcd34d') + path('M280,57 V104 M256,74 H304', INK, 6) + big(356, 84, '?', RED, 44), 118);
  var figA2 = card(pts(110, 72, 50).map(function (p) { return dot(p[0], p[1], 13, '#fbbf24'); }).join('') + '<circle cx="110" cy="72" r="27" fill="none" stroke="#f97316" stroke-width="9"/>' + big(210, 84, '=', INK, 38) + hex(300, 72, 42, 'o'), 144);
  var figA3 = card('<path d="M50,44 H100 V108 H50 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + tile(62, 22, 26, 22, '#e2e8f0') + path('M150,16 V108', '#94a3b8', 3) + hex(216, 62, 36, 'o') + '<path d="M326,18 L372,98 H280 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(326, 88, '!', INK, 42), 122);
  var figSummary = card(hex(54, 50, 34, 'o') + go(102, 50, 140, 50, INK) + hex(186, 50, 34, 'o') + path('M215,33 L232,23', INK, 5) + dot(238, 20, 10, '#dc2626') + big(322, 60, '– H', GREEN, 32), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-arene',
    version: 1,
    minutes: 40,
    summary: q('Sáu C khép thành vòng, electron chạy chung cả vòng, và phân tử trở nên bền lạ thường. Con xem vòng thơm chịu cho thay gì, không chịu cho mở gì.', 'Six C close into a ring, electrons run all the way round, and the molecule becomes oddly stable. See what an aromatic ring lets you swap and what it refuses to open.'),
    terms: [q('arene, hydrocarbon thơm', 'arene, aromatic hydrocarbon'), q('vòng benzene', 'benzene ring'), q('phản ứng nitro hoá', 'nitration'), q('styrene', 'styrene')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 17: Arene (hydrocarbon thơm)', 'Grade 11 chemistry: arenes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NIJg_RtjssQ' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Benzene là gì (tiếng Anh)', 'What is benzene'), url: 'https://www.youtube.com/watch?v=xD7Z7SHix-w' }
    ],
    steps: {
      hook: {
        scenario: q('Benzene là C₆H₆, rất ít H, giống chất có nhiều nối đôi. Cô lắc nó với nước bromine trong tủ hút. Màu cam chỉ chuyển lên lớp trên, không hề mất.', 'Benzene is C₆H₆, very short of H, like something full of double bonds. The teacher shakes it with bromine water in a fume cupboard. The orange just moves to the top layer; it never fades.'),
        prompt: q('Vì sao benzene không phản ứng như ethylene?', 'Why does benzene not react like ethylene?'),
        figure: { svg: figHook, alt: q('Vòng benzene gặp Br₂; lớp trên của ống vẫn màu cam.', 'A benzene ring meets Br₂; the top layer in the tube stays orange.') },
        options: [
          { text: q('Vì benzene nổi trên nước', 'Because benzene floats on water') },
          { text: q('Vì bromine đã hỏng', 'Because the bromine has gone off') },
          { text: q('Vì electron của nó chia đều cả vòng', 'Because its electrons are spread around the ring') }
        ],
        answer: 2,
        reveal: q('Trong ethylene, cặp electron thêm nằm gọn giữa hai C, dễ bị bromine kéo ra. Trong benzene, ba cặp ấy trải đều khắp vòng sáu C. Muốn mở một chỗ thì phải phá cả vòng, nên bromine trong nước không làm nổi.', 'In ethylene the extra pair sits between two C, easy for bromine to pull out. In benzene three such pairs spread over the whole six-C ring. Opening one spot means breaking the whole ring, and bromine water cannot manage it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-arene/ring-lab',
        tasks: [
          { id: 'c11ar-t1', auto: true, text: q('Mở Vòng nào thơm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which ring is aromatic. Get 4 cases right on the first guess.') },
          { id: 'c11ar-t2', auto: true, text: q('Mở Vòng chịu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the ring allows. Get 4 cases right on the first guess.') },
          { id: 'c11ar-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao vòng có một nối đôi lại không phải vòng thơm?', 'Answer for yourself, then tick: why is a ring with one double bond not aromatic?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một vòng rất bền', 'A very stable ring'),
            items: [
              { svg: figEqual, alt: q('Nối đơn 154, benzene 139, nối đôi 134 picomét.', 'Single 154, benzene 139, double 134 picometres.'), text: q('Đo benzene, sáu cạnh dài bằng nhau: 139 pm, nằm giữa nối đơn 154 pm và nối đôi 134 pm.', 'Measured, benzene’s six sides are equal: 139 pm, between a single bond’s 154 pm and a double’s 134 pm.') },
              { svg: figShare, alt: q('Hai cách vẽ benzene: nối đôi xen kẽ hoặc vòng tròn.', 'Two ways to draw benzene: alternating bonds or a circle.'), text: q('Vậy không có nối đôi riêng nào. Sáu electron chạy chung khắp vòng, nên người ta hay vẽ một vòng tròn bên trong.', 'So there is no separate double bond. Six electrons run round the whole ring, which is why a circle is often drawn inside.') },
              { svg: figKeep, alt: q('Giữ vòng thơm thì dễ, phá vòng thơm thì khó.', 'Keeping the aromatic ring is easy, breaking it hard.'), text: q('Chất có vòng này là **arene**. Nó thích phản ứng nào giữ được vòng, và ngại phản ứng phá vòng.', 'Substances with this ring are **arenes**. They favour reactions that keep the ring and resist those that break it.') }
            ]
          },
          { type: 'check', question: mc('c11ar-c1', 'predict',
            q('Cho benzene gặp bromine nguyên chất có FeBr₃, ta được C₆H₅Br và một khí bốc ra. Khí ấy là gì?', 'Benzene meets pure bromine with FeBr₃, giving C₆H₅Br and a gas. What is the gas?'),
            [
              [q('Khí H₂', 'H₂ gas'), q('H rời vòng thì gặp ngay nguyên tử nào còn lại?', 'When H leaves the ring, which atom is left waiting?')],
              [q('Khí HBr', 'HBr gas'), q('Một Br vào vòng, Br kia đi cùng H.', 'One Br enters the ring, the other leaves with H.'), true],
              [q('Khí CO₂', 'CO₂ gas'), q('Trong bình có nguyên tử O nào không?', 'Is there any O in the flask?')],
              [q('Hơi nước', 'Water vapour'), q('Muốn có nước thì phải có nguyên tố nào?', 'Which element does water need?')]
            ],
            q('Khí này tan trong nước thành acid mạnh, nên phải làm trong tủ hút và dẫn khí qua dung dịch kiềm.', 'It dissolves in water to a strong acid, so work in a fume cupboard and pass the gas through alkali.'),
            { svg: figC1, alt: q('Vòng benzene cộng Br₂ cho C₆H₅Br và khí chưa biết.', 'A benzene ring and Br₂ give C₆H₅Br and an unknown gas.') }) },
          {
            type: 'chain',
            title: q('Thay ở vòng, thay ở nhánh', 'Swap on the ring or the branch'),
            items: [
              { svg: figSub, alt: q('H trên vòng được thay bằng NO₂.', 'An H on the ring is replaced by NO₂.'), text: q('**Phản ứng thế** ở vòng: Br₂ với FeBr₃, hoặc HNO₃ đặc với H₂SO₄ đặc. Phản ứng sau gọi là nitro hoá.', '**Substitution** on the ring: Br₂ with FeBr₃, or concentrated HNO₃ with H₂SO₄. The second is called nitration.') },
              { svg: figSteer, alt: q('CH₃ lái vào ba vị trí, NO₂ lái vào hai vị trí khác.', 'CH₃ steers to three places, NO₂ to two others.'), text: q('Nhóm có sẵn sẽ lái nhóm mới: CH₃ đưa vào vị trí 2, 4, 6, còn NO₂ đưa vào vị trí 3, 5.', 'A group already there steers the next: CH₃ sends it to places 2, 4, 6, while NO₂ sends it to 3, 5.') },
              { svg: figSide, alt: q('Thuốc tím nóng đổi CH₃ thành COOH, vòng giữ nguyên.', 'Hot permanganate turns CH₃ into COOH; the ring stays.'), text: q('Đun toluene với thuốc tím, nhánh CH₃ bị oxi hoá, thêm acid thì thành COOH. Vòng vẫn nguyên.', 'Heat toluene with permanganate and the CH₃ branch is oxidised, giving COOH once acidified. The ring is untouched.') }
            ]
          },
          { type: 'check', question: mc('c11ar-c2', 'explain',
            q('Cùng gặp bromine, ethylene chọn cộng, benzene lại chọn thế. Benzene được lợi gì khi chọn thế?', 'Faced with bromine, ethylene adds but benzene substitutes. What does benzene gain by substituting?'),
            [
              [q('Nó nhẹ đi nên dễ bay hơi', 'It gets lighter and evaporates easily'), q('Thay H bằng Br thì nặng thêm hay nhẹ đi?', 'Does swapping H for Br add or remove mass?')],
              [q('Nó có thêm nối đôi', 'It gains a double bond'), q('Số electron chung trong vòng có tăng không?', 'Do the shared electrons increase?')],
              [q('Vòng electron chung vẫn còn nguyên', 'Its shared ring of electrons survives'), q('Còn nếu cộng thì vòng ấy bị cắt đứt.', 'Adding would cut that ring open.'), true],
              [q('Nó không cần chất xúc tác', 'It needs no catalyst'), q('FeBr₃ trong bình để làm gì?', 'What is the FeBr₃ in the flask for?')]
            ],
            q('Muốn dự đoán phản ứng, hãy hỏi: sau phản ứng, cái làm phân tử bền có còn không?', 'To predict a reaction, ask: does whatever makes the molecule stable survive it?'),
            { svg: figC2, alt: q('Vòng thơm đứng trước hai lối: bớt H hoặc gắn thêm hai nguyên tử.', 'An aromatic ring faces two routes: lose an H or take on two atoms.') }) },
          {
            type: 'chain',
            title: q('Hữu ích và nguy hiểm', 'Useful and dangerous'),
            items: [
              { svg: figStyrene, alt: q('Styrene nối nhau thành hộp và cốc nhựa.', 'Styrene joins up into boxes and cups.'), text: q('Styrene là vòng thơm có nhánh mang nối đôi. Nhánh ấy trùng hợp, cho nhựa PS làm cốc và hộp xốp.', 'Styrene is an aromatic ring with a double-bonded branch. The branch polymerises into PS, used in cups and foam boxes.') },
              { svg: figToxic, alt: q('Biển cảnh báo và giọt máu.', 'A warning sign and a drop of blood.'), text: q('Hít benzene lâu ngày có thể gây ung thư máu. Toluene ít độc hơn nhưng vẫn hại thần kinh.', 'Breathing benzene for a long time can cause blood cancer. Toluene is less toxic but still harms the nerves.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Vẽ ba nối đôi xen kẽ hay vẽ vòng tròn đều được. Cả hai chỉ là kí hiệu cho cùng một phân tử.', 'Drawing three alternating double bonds or a circle are both fine. Each is just a symbol for the same molecule.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vòng thơm thay một H mà vẫn giữ vòng.', 'An aromatic ring swaps one H and keeps its ring.') },
        keyPoints: [
          { svg: figShare, alt: q('Sáu electron dùng chung.', 'Six shared electrons.'), text: q('Benzene bền nhờ sáu electron dùng chung cả vòng.', 'Benzene is stable because six electrons are shared round the ring.') },
          { svg: figSub, alt: q('Thế ở vòng.', 'Substitution on the ring.'), text: q('Arene dễ thế, khó cộng, vòng khó bị oxi hoá.', 'Arenes substitute easily, add with difficulty, and resist oxidation.') },
          { svg: figToxic, alt: q('Cảnh báo.', 'A warning.'), text: q('Benzene độc: không ngửi, không chạm.', 'Benzene is toxic: never sniff or touch it.') }
        ],
        links: [
          { lesson: 'c11-unsaturated', note: q('Bài trước, nối đôi mở ra rất dễ. Ở đây thì không.', 'Last time double bonds opened easily. Here they do not.') },
          { lesson: 'c11-alkane', note: q('Reforming là nơi alkane cuộn lại thành vòng thơm.', 'Reforming is where alkanes curl into aromatic rings.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ar-p1', 'find-error',
            q('Hà vẽ benzene với ba nối đôi rồi nói: “Nó sẽ cộng bromine mạnh gấp ba ethylene.” Hà nhầm ở đâu?', 'Ha draws benzene with three double bonds and says: “It will add bromine three times as eagerly as ethylene.” What is the mistake?'),
            [
              [q('Benzene chỉ có một nối đôi', 'Benzene has just one double bond'), q('Trong trò chơi, vòng có một nối đôi tên là gì?', 'In the game, what was the ring with one called?')],
              [q('Bromine không phản ứng với nối đôi', 'Bromine does not react with double bonds'), q('Ethylene làm gì với nước bromine?', 'What does ethylene do to bromine water?')],
              [q('Benzene là chất khí nên không gặp được bromine', 'Benzene is a gas and cannot meet bromine'), q('Trong ống nghiệm ở đầu bài, benzene ở thể gì?', 'In the opening tube, what state was benzene in?')],
              [q('Hình vẽ ấy là kí hiệu, không có nối đôi thật', 'That drawing is a symbol; no real double bond is there'), q('Đo thì cạnh nào cũng dài như nhau.', 'Measured, every side is the same length.'), true]
            ],
            q('Hình vẽ trong hoá học luôn bỏ bớt điều gì đó. Khi hình và phép đo cãi nhau, tin phép đo.', 'Chemical drawings always leave something out. When a drawing and a measurement disagree, trust the measurement.'),
            { svg: figP1, alt: q('Vòng benzene cạnh ba nối đôi rời.', 'A benzene ring next to three separate double bonds.') }),
          mc('c11ar-p2', 'what-if',
            q('Toluene và bromine có FeBr₃ thì Br vào vòng. Nếu bỏ FeBr₃, thay bằng ánh sáng mạnh, thì Br vào đâu?', 'Toluene with bromine and FeBr₃ takes Br on the ring. Remove FeBr₃ and use strong light instead. Where does Br go?'),
            [
              [q('Vẫn vào vòng, ở vị trí cũ', 'Still on the ring, same place'), q('FeBr₃ giúp phản ứng ở đâu? Bỏ nó đi thì sao?', 'Where does FeBr₃ help? What if it is gone?')],
              [q('Vào giữa vòng', 'Into the middle of the ring'), q('Giữa vòng có nguyên tử C nào không?', 'Is there a C in the middle?')],
              [q('Vào nhóm CH₃ ở ngoài', 'Onto the CH₃ outside'), q('Nhóm ấy giống alkane: có ánh sáng thì thế.', 'That group is like an alkane: it swaps in light.'), true],
              [q('Không vào đâu cả', 'Nowhere at all'), q('Alkane và bromine gặp ánh sáng thì sao?', 'What do alkanes and bromine do in light?')]
            ],
            q('Cùng hai chất, đổi điều kiện là đổi sản phẩm. Điều kiện viết trên mũi tên quan trọng như chất phản ứng.', 'Same two substances, new conditions, new product. What is written over the arrow matters as much as the reactants.'),
            { svg: figP2, alt: q('Toluene dưới ánh sáng mạnh, chưa biết Br vào đâu.', 'Toluene in strong light; where will Br go?') }),
          mc('c11ar-p3', 'explain',
            q('Viên băng phiến naphthalene để trong tủ cứ nhỏ dần rồi hết, không thấy chảy nước. Vì sao?', 'A naphthalene mothball in a wardrobe shrinks until it is gone, with no puddle. Why?'),
            [
              [q('Vì gián ăn mất', 'Because cockroaches eat it'), q('Người ta bỏ nó vào tủ để làm gì với côn trùng?', 'What is it put there to do to insects?')],
              [q('Vì phân tử từ mặt viên bay thẳng thành hơi', 'Because molecules fly straight off its surface as vapour'), q('Đó là thăng hoa. Mùi trong tủ chính là hơi ấy.', 'That is sublimation. The smell in the wardrobe is that vapour.'), true],
              [q('Vì nó phản ứng hết với vải', 'Because it reacts away with the cloth'), q('Vải có đổi màu hay hư không?', 'Does the cloth change or rot?')],
              [q('Vì nó hút ẩm rồi tan ra', 'Because it takes up damp and dissolves'), q('Arene có tan trong nước không?', 'Do arenes dissolve in water?')]
            ],
            q('Hơi ấy cũng vào phổi con người. Ngày nay nên dùng túi thơm thảo mộc hoặc hộp kín thay cho băng phiến.', 'People breathe that vapour too. Herbal sachets or sealed boxes are a better choice today.'),
            { svg: figP3, alt: q('Viên băng phiến nhỏ dần và hơi bay lên.', 'A mothball getting smaller, with vapour rising.') }),
          {
            id: 'c11ar-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong hình, toluene C₆H₅CH₃ bị thay ba H trên vòng bằng ba nhóm NO₂. Khối lượng mol của sản phẩm là bao nhiêu? (C = 12, H = 1, N = 14, O = 16)', 'In the figure, toluene C₆H₅CH₃ has three ring H replaced by three NO₂ groups. What is the product’s molar mass? (C = 12, H = 1, N = 14, O = 16)'),
            figure: { svg: figP4, alt: q('Vòng thơm có một nhánh CH₃ và ba nhóm NO₂.', 'An aromatic ring with one CH₃ branch and three NO₂ groups.') },
            answer: 227, tolerance: 0, unit: q('g/mol', 'g/mol'),
            commonErrors: [
              { value: 230, feedback: q('Gắn NO₂ vào thì H có còn ở đó không?', 'When NO₂ goes on, is the H still there?') },
              { value: 137, feedback: q('Có mấy nhóm được gắn vào?', 'How many groups go on?') }
            ],
            wrongFeedback: q('Tính toluene trước, rồi xem mỗi lần thay thì nặng thêm bao nhiêu.', 'Find toluene first, then how much each swap adds.'),
            hint: q('Mỗi lần thay: thêm NO₂, bớt H.', 'Each swap: plus NO₂, minus H.'),
            explain: q('Toluene nặng 92. Mỗi lần thay thêm 46 bớt 1, tức 45. Vậy 92 + 3 × 45 = 227. Đây là TNT, thuốc nổ dùng trong khai mỏ.', 'Toluene is 92. Each swap adds 46 and removes 1, so 45. Then 92 + 3 × 45 = 227. This is TNT, an explosive used in mining.')
          },
          {
            id: 'c11ar-p5', type: 'order', kind: 'predict',
            prompt: q('Thầy cô làm nitrobenzene trong tủ hút. Xếp các bước cho an toàn.', 'A teacher makes nitrobenzene in a fume cupboard. Put the steps in a safe order.'),
            figure: { svg: figP5, alt: q('Ba cốc: cốc nước, cốc đang nhỏ giọt, cốc chất vàng.', 'Three beakers: one of water, one with drops falling in, a yellow liquid.') },
            items: [
              { text: q('Trộn hai acid đặc, ngâm lạnh', 'Mix the two concentrated acids, kept cold') },
              { text: q('Nhỏ benzene vào từng giọt', 'Add benzene drop by drop') },
              { text: q('Giữ ấm nhẹ và lắc vài phút', 'Keep gently warm and shake for minutes') },
              { text: q('Rót vào nước lạnh, lấy lớp dầu vàng', 'Pour into cold water and collect the yellow oil') }
            ],
            wrongFeedback: q('Trộn hai acid toả nhiều nhiệt. Lúc ấy đã nên có benzene chưa?', 'Mixing the acids gives off much heat. Should benzene be there yet?'),
            hint: q('Nước làm loãng acid và dừng phản ứng. Nên để lúc nào?', 'Water dilutes the acid and stops the reaction. When should it come?'),
            explain: q('Nhỏ từng giọt để nhiệt kịp thoát. Nóng quá thì vòng bị gắn thêm nhóm NO₂ thứ hai.', 'Going drop by drop lets heat escape. Too hot, and a second NO₂ goes onto the ring.')
          },
          mc('c11ar-p6', 'compute',
            q('Cho 7,8 g benzene cộng hết với hydrogen dư, xúc tác nickel nóng. Thu được bao nhiêu gam cyclohexane? (C = 12, H = 1)', '7.8 g of benzene adds excess hydrogen fully over hot nickel. How many grams of cyclohexane form? (C = 12, H = 1)'),
            [
              [q('8,4 g', '8.4 g'), q('0,1 mol nhận thêm 0,6 g hydrogen.', '0.1 mol takes on 0.6 g of hydrogen.'), true],
              [q('8,0 g', '8.0 g'), q('Con mới cộng một phân tử H₂. Vòng nhận mấy phân tử?', 'You added one H₂. How many does the ring take?')],
              [q('7,8 g', '7.8 g'), q('Gắn thêm H thì khối lượng có đổi không?', 'Does the mass change when H is added?')],
              [q('7,2 g', '7.2 g'), q('Phản ứng cộng làm phân tử nặng thêm hay nhẹ đi?', 'Does addition make a molecule heavier or lighter?')]
            ],
            q('Cyclohexane là nguyên liệu để làm nylon, thứ sợi trong áo mưa và dây dù.', 'Cyclohexane is a starting material for nylon, the fibre in raincoats and parachute cord.'),
            { svg: figP6, alt: q('Benzene cộng 3 H₂ thành vòng no.', 'Benzene and 3 H₂ give a saturated ring.') })
        ]
      },
      apply: {
        intro: q('Xưởng đóng giày, vòng tròn đắp chăn, chai nước hoa: con dùng vòng thơm để suy luận.', 'A shoe workshop, a circle sharing blankets, a perfume bottle: reason with aromatic rings.'),
        questions: [
          mc('c11ar-a1', 'real-world',
            q('Xưởng giày dùng keo có benzene, thợ hay nhức đầu. Chủ xưởng chỉ đủ tiền làm một việc trước. Việc nào bảo vệ thợ tốt nhất?', 'A shoe workshop uses glue containing benzene and workers get headaches. The owner can afford one step first. Which protects workers best?'),
            [
              [q('Đổi sang keo không có benzene', 'Switch to benzene-free glue'), q('Bỏ được nguồn độc thì không còn gì để hít.', 'Remove the source and there is nothing to breathe in.'), true],
              [q('Phát khẩu trang vải', 'Hand out cloth masks'), q('Hơi benzene có lọt qua vải không?', 'Does benzene vapour pass through cloth?')],
              [q('Đóng cửa cho mùi khỏi bay ra đường', 'Shut the doors to keep the smell in'), q('Hơi độc khi ấy ở lại đâu?', 'Where does the vapour stay then?')],
              [q('Cho thợ uống sữa', 'Give the workers milk'), q('Benzene vào cơ thể qua đường nào?', 'How does benzene get into the body?')]
            ],
            q('Nguyên tắc an toàn lao động: bỏ chất độc trước, rồi tới thông gió, cuối cùng mới tới đồ bảo hộ.', 'The rule of workplace safety: remove the hazard first, then ventilate, and rely on protective gear last.'),
            { svg: figA1, alt: q('Lọ keo bốc hơi về phía người thợ.', 'A glue pot giving off vapour towards a worker.') }),
          mc('c11ar-a2', 'connect',
            q('Sáu bạn ngồi vòng tròn mà chỉ có ba cái chăn. Họ nối chăn thành một vòng, ai cũng được đắp như nhau. Vòng chăn ấy giống gì trong benzene?', 'Six friends sit in a circle with only three blankets. They join them into a loop so everyone is covered equally. What is that loop like in benzene?'),
            [
              [q('Sáu nguyên tử H ở ngoài', 'The six H atoms outside'), q('H có nối các C lại với nhau không?', 'Do the H link the C together?')],
              [q('Ba nối đôi đứng yên một chỗ', 'Three double bonds that stay put'), q('Nếu vậy có phải bạn nào cũng ấm như nhau?', 'Would every friend then be equally warm?')],
              [q('Lực hút giữa các phân tử benzene', 'The pull between benzene molecules'), q('Vòng tròn này là một hay nhiều phân tử?', 'Is this circle one molecule or many?')],
              [q('Ba cặp electron trải khắp vòng', 'Three electron pairs spread round the ring'), q('Sáu C chia đều, không C nào giữ riêng.', 'Six C share equally and none keeps its own.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chăn nằm yên, còn electron luôn chuyển động và không ở một chỗ cố định.', 'The picture breaks at one point: blankets lie still, while electrons always move and have no fixed place.'),
            { svg: figA2, alt: q('Sáu bạn quanh một vòng chăn, cạnh vòng benzene.', 'Six friends round a loop of blankets, beside a benzene ring.') }),
          {
            id: 'c11ar-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con thích mùi keo và nói: “Người ta gọi là hydrocarbon thơm, thơm thì ngửi được như nước hoa.” Con trả lời bạn thế nào?', 'A friend likes the smell of glue and says: “They are called aromatic hydrocarbons, so sniffing is as fine as perfume.” What do you answer?'),
            figure: { svg: figA3, alt: q('Chai nước hoa bên cạnh vòng thơm và biển cảnh báo.', 'A perfume bottle beside an aromatic ring and a warning sign.') },
            points: [
              q('“Thơm” trong hoá học chỉ kiểu vòng sáu C, không phải lời khen mùi.', '“Aromatic” in chemistry names a kind of ring, not a nice smell.'),
              q('Hơi benzene, toluene trong keo hại máu, não và gây nghiện.', 'Benzene and toluene vapour in glue harms blood and brain and is addictive.'),
              q('Không ngửi keo; dùng chỗ thoáng, đậy nắp, nói với người lớn.', 'Never sniff glue; use it in fresh air, close the lid, tell an adult.')
            ],
            model: q('Chữ “thơm” ở đây là tên của kiểu vòng sáu C, không phải mùi dễ chịu và an toàn. Hơi benzene, toluene trong keo hại máu và não, còn gây nghiện. Đừng ngửi keo. Dùng keo ở chỗ thoáng, đậy nắp ngay, và nói với người lớn.', '“Aromatic” here names a kind of six-C ring, not a safe, pleasant smell. Benzene and toluene vapour in glue harms blood and brain and is addictive. Do not sniff glue. Use it in fresh air, close the lid, and tell an adult.'),
            explain: q('Tên gọi có từ thế kỉ 19, khi vài chất đầu tiên trong nhóm tình cờ có mùi dễ chịu.', 'The name dates from the 19th century, when the first few members happened to smell pleasant.')
          }
        ],
        mission: q('Đọc nhãn sơn, keo, bút xoá trong nhà cùng người lớn, không mở nắp. Tìm chữ “benzene”, “toluene”, “xylene” hoặc “toluene-free”. Loại nào nên thay?', 'With an adult, read the labels of paint, glue and correction fluid at home without opening them. Look for “benzene”, “toluene”, “xylene” or “toluene-free”. Which should be replaced?')
      },
      review: {
        cards: [
          { id: 'c11ar-r1', front: q('Arene là gì?', 'What is an arene?'), back: q('Hydrocarbon có vòng benzene trong phân tử.', 'A hydrocarbon with a benzene ring in its molecule.') },
          { id: 'c11ar-r2', front: q('Vì sao benzene khó cộng bromine?', 'Why does benzene resist adding bromine?'), back: q('Cộng thì phá vòng electron dùng chung, mà vòng ấy rất bền.', 'Adding would break its shared ring of electrons, which is very stable.') },
          { id: 'c11ar-r3', front: q('Nitro hoá benzene cần gì?', 'What does nitrating benzene need?'), back: q('HNO₃ đặc và H₂SO₄ đặc, đun nhẹ.', 'Concentrated HNO₃ and H₂SO₄, gently warmed.') },
          { id: 'c11ar-r4', front: q('Phân biệt benzene và toluene bằng gì?', 'How can you tell benzene from toluene?'), back: q('Đun với thuốc tím: toluene làm mất màu, benzene thì không.', 'Heat with permanganate: toluene fades it, benzene does not.') },
          { id: 'c11ar-r5', front: q('Vì sao phải tránh benzene?', 'Why avoid benzene?'), back: q('Hít lâu ngày có thể gây ung thư máu.', 'Breathing it for long can cause blood cancer.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

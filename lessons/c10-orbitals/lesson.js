/* Lesson: c10-orbitals — Cấu trúc lớp vỏ electron nguyên tử (Hoá học 10, Chương 1, Bài 3). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-orbitals/shell-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (electron|orbital|kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var obox = M.obox;
  function row(x, y, w, set, tint) { return set.map(function (b, i) { return obox(x + i * (w + 2), y, w, b, tint); }).join(''); }
  /** The electrons of a sublevel in their boxes, by the filling rule. */
  function sub(x, y, w, Z, name, tint) { var l = M.fill(Z).filter(function (k) { return k.name === name; })[0]; return row(x, y, w, l.boxes, tint); }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2.5"/>'; }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A cloud: many tiny dots, thick near the middle. */
  function cloud(x, y, R, n) { var s = '', i; for (i = 0; i < n; i++) { var a = i * 2.39996, d = R * Math.pow((i + 0.5) / n, 1.1); s += '<circle cx="' + r1(x + d * Math.cos(a)) + '" cy="' + r1(y + d * Math.sin(a)) + '" r="2.2" fill="#2563eb"/>'; } return s + dot(x, y, 5, RED); }
  function egg(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }

  var figHook = card([0, 1, 2, 3].map(function (i) { return ring(100, 90, 16 + i * 19); }).join('') + dot(100, 90, 8, RED) + dot(173, 90, 7, '#60a5fa') + S.t(288, 74, 'lớp 3: còn chỗ', 'shell 3: room', { size: 22, weight: 700, fill: BLUE }) + S.t(288, 128, 'lớp 4: có 1', 'shell 4: has 1', { size: 22, weight: 700, fill: RED }), 180);

  /* learning part 1: orbitals */
  var figCloud = card(cloud(100, 84, 66, 150) + lab(290, 60, 'đậm: hay gặp', 'dense: often', BLUE) + lab(290, 116, 'nhạt: ít gặp', 'thin: rarely', GREY), 168);
  var figShape = card(dot(60, 76, 32, '#bfdbfe') + egg(150, 76, 1, 1, INK) + egg(128, 76, 22, 13, '#fdba74') + egg(172, 76, 22, 13, '#fdba74') + egg(240, 54, 13, 22, '#fdba74') + egg(240, 98, 13, 22, '#fdba74') + '<g transform="rotate(-45 330 76)">' + egg(308, 76, 22, 13, '#fdba74') + egg(352, 76, 22, 13, '#fdba74') + '</g>' + same(60, 150, 's') + same(240, 150, 'p'), 166);
  var figPair = card(obox(70, 40, 70, 'ud', '#dcfce7') + obox(250, 40, 70, 'uu', '#fee2e2') + same(105, 144, '✓', GREEN, 28) + same(285, 144, '✗', RED, 28), 162);

  /* learning part 2: filling */
  var LV = M.LEVELS;
  var figLadder = card(LV.map(function (l, i) { var y = 238 - 36 * i; return same(50, y + 21, l[0]) + row(84, y, 26, M.boxes(l[2], 0)); }).join('') + go(300, 250, 300, 40, RED) + lab(346, 130, 'cao', 'higher', RED), 276);
  var figHund = card(same(44, 74, '2p') + row(80, 40, 50, ['u', 'u', 'u'], '#dcfce7') + lab(320, 60, 'mỗi ô một', 'one each', GREEN) + lab(318, 112, 'rồi ghép', 'then pairs'), 144);
  function conf(y, parts, x0) { return parts.map(function (p, i) { return same((x0 || 60) + i * 66, y, p[0], p[1] || INK, 26); }).join(''); }
  var figP15 = card(conf(54, [['1s²'], ['2s²'], ['2p⁶'], ['3s²', RED], ['3p³', RED]], 66) + path('M236,68 H362', RED, 4) + lab(298, 98, 'lớp ngoài: 5', 'outer shell: 5', RED) + same(100, 104, 'P (15)', BLUE), 136);

  /* learning part 3: ions */
  var figNa = card(conf(50, [['1s²'], ['2s²'], ['2p⁶'], ['3s¹', RED]], 60) + go(258, 62, 258, 96, RED) + lab(300, 124, 'mất 1', 'loses 1', RED) + same(100, 116, 'Na → Na⁺', BLUE), 160);
  var figCl = card(conf(50, [['1s²'], ['2s²'], ['2p⁶'], ['3s²'], ['3p⁵', RED]], 66) + go(330, 96, 330, 62, GREEN) + lab(326, 124, 'nhận 1', 'gains 1', GREEN) + same(100, 116, 'Cl → Cl⁻', BLUE), 160);

  /* questions */
  var figC1 = card(same(70, 60, '2s') + row(110, 34, 40, ['']) + same(70, 122, '2p') + row(110, 96, 40, ['', '', '']) + same(320, 92, '?', RED, 34), 156);
  var figC2 = card(same(60, 84, '2p') + sub(100, 48, 56, 7, '2p') + same(336, 84, 'N', INK, 34), 150);
  var figP1 = card(tile(24, 26, 110, 100, '#f0fdf4') + same(79, 74, 'Cl', INK, 34) + same(79, 108, 'Z = 17', BLUE) + same(265, 64, '1s² 2s² 2p⁶', INK, 26) + same(265, 108, '3s² 3p⁶ ?', RED, 26), 150);
  var figP2 = card(['1s', '2s', '2p', '3s', '3p', '4s'].map(function (n, i) { var x = [24, 72, 120, 220, 268, 368][i] - 10, k = i === 2 || i === 4 ? 3 : 1; return row(x, 40, 28, k === 3 ? ['u', 'u', 'u'] : ['u'], i === 5 ? '#fee2e2' : '#fff') + same(x + (k === 3 ? 44 : 14), 100, n); }).join(''), 122);
  var figP3 = card(cloud(110, 82, 62, 130) + same(290, 96, '1s', INK, 40), 164);
  var figP4 = card(conf(76, [['…'], ['2p⁶'], ['3s²'], ['3p²', RED]], 60) + same(336, 78, 'Z = ?', RED, 26), 130);
  var figP5 = card([['Ne', 10], ['Na', 11], ['O', 8], ['N', 7]].map(function (k, i) { return tile(14 + i * 96, 24, 84, 90, '#eff6ff') + same(56 + i * 96, 66, k[0], INK, 30) + same(56 + i * 96, 100, String(k[1]), BLUE); }).join(''), 138);
  var figP6 = card([['4s', 1], ['4p', 3], ['4d', 5], ['4f', 7]].map(function (k, i) { var y = 14 + i * 36, b = [], j; for (j = 0; j < k[1]; j++) b.push(''); return same(50, y + 22, k[0]) + row(86, y, 28, b); }).join('') + same(350, 90, '?', RED, 34), 164);
  var figA1 = card(path('M40,130 H190 M40,44 H190', INK, 4) + dot(80, 44, 9, '#60a5fa') + go(80, 60, 80, 118, BLUE) + path('M150,90 q12,-20 24,0 q12,20 24,0 q12,-20 24,0 q12,20 24,0', '#eab308', 5) + dot(320, 88, 34, '#fde047') + lab(100, 158, 'mức thấp', 'low level'), 194);
  var figA2 = card([1, 2, 3, 4].map(function (n, i) { var x = 30 + i * 92, s = '', a, b, w = 15; for (a = 0; a < n; a++) for (b = 0; b < n; b++) s += '<rect x="' + (x + a * w) + '" y="' + (90 - (b + 1) * w) + '" width="' + w + '" height="' + w + '" fill="' + ['#bfdbfe', '#fdba74', '#bbf7d0', '#ddd6fe'][Math.max(a, b)] + '" stroke="' + INK + '" stroke-width="1.5"/>'; return s + same(x + n * w / 2, 118, String(n * n)); }).join(''), 138);
  var figA3 = card(same(70, 62, 'N', INK, 34) + sub(130, 26, 48, 7, '2p') + same(70, 132, 'O', INK, 34) + sub(130, 96, 48, 8, '2p') + same(340, 92, '2p', INK, 28), 166);
  var figSummary = card(same(60, 60, '2s') + row(90, 32, 42, ['ud'], '#dcfce7') + same(60, 122, '2p') + row(90, 94, 42, ['ud', 'u', 'u'], '#dcfce7') + lab(316, 62, 'thấp trước', 'low first', RED) + lab(316, 116, 'riêng trước', 'single first', BLUE), 158);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-orbitals',
    version: 1,
    minutes: 35,
    summary: q('Con hiểu orbital là gì, xếp electron vào các phân lớp từ thấp lên cao, và viết được cấu hình electron.', 'Know what an orbital is, fill sublevels from the lowest up, and write electron configurations.'),
    terms: [q('orbital nguyên tử', 'atomic orbital'), q('phân lớp', 'sublevel'), q('cấu hình electron', 'electron configuration'), q('electron độc thân', 'unpaired electron')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-27', title: q('Cấu trúc lớp vỏ electron, cấu hình electron', 'Electron shells and configurations (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-myjrdPrHmo' },
      { kind: 'video', lang: 'en', source: 'Beals Science School', verified: '2026-12-27', title: q('Làm quen với các orbital s, p, d, f (tiếng Anh)', 'Introduction to Atomic Orbitals: s, p, d, f'), url: 'https://www.youtube.com/watch?v=TbXTrnbwLFA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở lớp 7 con xếp electron 2, 8, 8 rồi sang lớp thứ tư. Thật ra lớp thứ ba chứa được tới 18 electron. Potassium có 19 electron: 2, 8, 8, 1.', 'In grade 7 you filled shells 2, 8, 8 and then moved to the fourth. In fact the third shell can hold 18. Potassium has 19 electrons: 2, 8, 8, 1.'),
        prompt: q('Lớp ba còn chỗ, sao electron cuối lại sang lớp bốn?', 'Shell three has room, so why does the last electron go to shell four?'),
        figure: { svg: figHook, alt: q('Bốn lớp electron của potassium, electron cuối ở lớp bốn.', 'Four shells of potassium with the last electron in the fourth.') },
        options: [
          { text: q('Vì electron chọn chỗ ngẫu nhiên', 'Electrons pick places at random') },
          { text: q('Vì ở đó electron có năng lượng thấp hơn', 'It has less energy there') },
          { text: q('Vì lớp ba bị proton đẩy ra', 'Protons push it out of shell three') }
        ],
        answer: 1,
        reveal: q('Mỗi lớp chia thành những bậc nhỏ hơn. Bậc thấp nhất của lớp bốn lại nằm dưới bậc cao nhất của lớp ba. Electron luôn vào chỗ thấp nhất còn trống, giống nước chảy vào chỗ trũng. Hôm nay con sẽ dựng cả cái thang ấy.', 'Each shell splits into smaller levels. The lowest level of shell four lies below the highest level of shell three. Electrons take the lowest free place, as water fills a hollow. Today you will build the whole ladder.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-orbitals/shell-lab',
        tasks: [
          { id: 'c10or-t1', auto: true, text: q('Mở Leo từng bậc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Climb the levels. Get 4 cases right on the first guess.') },
          { id: 'c10or-t2', auto: true, text: q('Mở Ai xếp đúng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way is right? Get 4 cases right on the first guess.') },
          { id: 'c10or-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: lên xe buýt còn nhiều hàng ghế trống, con ngồi cạnh người lạ hay ngồi riêng?', 'Answer for yourself, then tick: on a bus with many empty rows, do you sit beside a stranger or alone?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Orbital: nơi hay gặp electron', 'Orbitals: where electrons are often found'),
            items: [
              { svg: figCloud, alt: q('Đám mây chấm, đậm ở gần nhân và nhạt dần ra ngoài.', 'A cloud of dots, dense near the nucleus and thinner outside.'), text: q('Không ai chỉ ra được đường đi của electron. Người ta chỉ biết vùng hay gặp nó, gọi là **orbital**.', 'Nobody can trace the path of an electron. We only know the region where it is often found: an **orbital**.') },
              { svg: figShape, alt: q('Orbital s hình cầu, ba orbital p hình số tám theo ba hướng.', 'The s orbital is a sphere; three p orbitals are figure-eights in three directions.'), text: q('Orbital s hình cầu, mỗi lớp có một. Orbital p hình số tám, mỗi lớp có ba, quay ba hướng. Orbital d có năm.', 'An s orbital is a sphere, one per shell. The p kind are figure-eights, three per shell. The d kind come in fives.') },
              { svg: figPair, alt: q('Một ô có hai mũi tên ngược chiều là đúng, cùng chiều là sai.', 'A box with two opposite arrows is right, with equal arrows wrong.'), text: q('Mỗi orbital chứa **tối đa hai** electron, và chúng phải tự quay ngược chiều nhau.', 'Each orbital holds **at most two** electrons, and they must have opposite spins.') }
            ]
          },
          { type: 'check', question: mc('c10or-c1', 'predict',
            q('Lớp 2 có một orbital 2s và ba orbital 2p. Lớp này chứa được nhiều nhất bao nhiêu electron?', 'Shell 2 has one 2s orbital and three 2p orbitals. How many electrons can it hold at most?'),
            [
              [q('4, vì có bốn orbital', '4, as there are four orbitals'), q('Mỗi orbital chỉ nhận một electron thôi sao?', 'Does each orbital take just one electron?')],
              [q('8, vì mỗi orbital nhận hai', '8, as each orbital takes two'), q('Con vừa giải thích được số 8 đã học ở lớp 7.', 'You have just explained the 8 you learned in grade 7.'), true],
              [q('6, vì chỉ có các orbital p nhận đủ đôi', '6, as only the p orbitals take pairs'), q('Orbital 2s có thuộc lớp 2 không?', 'Does the 2s orbital belong to shell 2?')],
              [q('Bao nhiêu cũng được', 'As many as you like'), q('Mỗi orbital có giới hạn nào?', 'What limit does each orbital have?')]
            ],
            q('Số 2 của lớp thứ nhất cũng thế: lớp đó chỉ có một orbital.', 'The 2 of the first shell works the same way: it has a single orbital.'),
            { svg: figC1, alt: q('Một ô 2s và ba ô 2p còn trống.', 'One empty 2s box and three empty 2p boxes.') }) },
          {
            type: 'chain',
            title: q('Ba luật xếp electron', 'Filling the levels'),
            items: [
              { svg: figLadder, alt: q('Thang năng lượng: 1s, 2s, 2p, 3s, 3p, 4s, 3d từ thấp lên cao.', 'An energy ladder: 1s, 2s, 2p, 3s, 3p, 4s, 3d from low to high.'), text: q('Electron vào bậc thấp trước. Để ý bậc 4s nằm dưới 3d: đó là lí do potassium mở lớp bốn sớm.', 'Electrons take low levels first. See that 4s lies below 3d: that is why potassium opens shell four early.') },
              { svg: figHund, alt: q('Ba ô 2p, mỗi ô một mũi tên cùng chiều.', 'Three 2p boxes, each with one arrow the same way up.'), text: q('Trong cùng một bậc, mỗi electron chiếm riêng một ô, cùng chiều. Hết ô trống mới ghép đôi.', 'Within one level, each electron takes its own box, all the same way up. They pair only when no box is free.') },
              { svg: figP15, alt: q('Phosphorus: 1s² 2s² 2p⁶ 3s² 3p³; lớp ngoài có 5 electron.', 'Phosphorus: 1s² 2s² 2p⁶ 3s² 3p³, with 5 outer electrons.'), text: q('**Cấu hình electron** ghi số electron của mỗi phân lớp ở số mũ. Lớp ngoài cùng của phosphorus có 2 + 3 = 5.', 'An **electron configuration** shows each sublevel’s electrons as a raised number. Phosphorus has 2 + 3 = 5 outer electrons.') }
            ]
          },
          { type: 'check', question: mc('c10or-c2', 'explain',
            q('Nitrogen có ba electron ở 2p. Vì sao mỗi electron chiếm riêng một orbital?', 'Nitrogen has three 2p electrons. Why does each take its own orbital?'),
            [
              [q('Vì mỗi orbital p chỉ chứa được một electron', 'Because a p orbital can hold only one electron'), q('Ở oxygen, có orbital 2p chứa hai electron đấy.', 'In oxygen, one 2p orbital does hold two.')],
              [q('Vì ba orbital 2p cao thấp khác nhau', 'Because the 2p orbitals differ in energy'), q('Ba ô 2p nằm trên cùng một bậc mà.', 'The 2p boxes all sit on one level.')],
              [q('Vì các electron đẩy nhau', 'Because electrons repel each other'), q('Cùng mang điện âm nên tránh nhau khi còn chỗ.', 'All are negative, so they avoid each other while there is room.'), true],
              [q('Vì nitrogen thiếu proton', 'Because nitrogen lacks protons'), q('Nitrogen trung hoà có 7 proton và 7 electron.', 'Neutral nitrogen has 7 protons and 7 electrons.')]
            ],
            q('Giống người lên xe buýt: còn hàng ghế trống thì ít ai ngồi sát người lạ.', 'Like people on a bus: while rows are empty, few sit next to a stranger.'),
            { svg: figC2, alt: q('Ba ô 2p của nitrogen, mỗi ô một mũi tên.', 'The three 2p boxes of nitrogen with one arrow each.') }) },
          {
            type: 'chain',
            title: q('Khi nguyên tử thành ion', 'When atoms become ions'),
            items: [
              { svg: figNa, alt: q('Sodium mất electron 3s để thành ion dương.', 'Sodium loses its 3s electron to become a positive ion.'), text: q('Sodium mất electron ở lớp ngoài cùng, tức 3s. Ion Na⁺ còn 1s² 2s² 2p⁶, giống hệt neon.', 'Sodium loses its outermost electron, the 3s one. The ion Na⁺ is left with 1s² 2s² 2p⁶, just like neon.') },
              { svg: figCl, alt: q('Chlorine nhận một electron vào 3p.', 'Chlorine gains one electron in 3p.'), text: q('Chlorine nhận thêm một electron vào chỗ trống ở 3p. Ion Cl⁻ có cấu hình giống argon.', 'Chlorine takes one more electron into the gap in 3p. The ion Cl⁻ has the configuration of argon.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Viết xong cấu hình, con cộng các số mũ lại. Với nguyên tử trung hoà, tổng phải bằng Z.', 'After writing a configuration, add up the raised numbers. For a neutral atom the total must equal Z.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ô 2s đủ đôi, ba ô 2p có hai, một và một electron.', 'A paired 2s box and 2p boxes with two, one and one electrons.') },
        keyPoints: [
          { svg: figPair, alt: q('Hai electron ngược chiều trong một ô.', 'Two opposite electrons in one box.'), text: q('Mỗi orbital tối đa hai electron, ngược chiều.', 'At most two electrons per orbital, opposite spins.') },
          { svg: figLadder, alt: q('Thang năng lượng các phân lớp.', 'The energy ladder of sublevels.'), text: q('Xếp từ bậc thấp lên; 4s đứng trước 3d.', 'Fill from the lowest up; 4s comes before 3d.') },
          { svg: figHund, alt: q('Mỗi ô một electron.', 'One electron in each box.'), text: q('Cùng bậc: ở riêng trước, ghép đôi sau.', 'On one level: single first, paired later.') }
        ],
        links: [
          { lesson: 'c10-isotopes', note: q('Số proton Z cho biết phải xếp bao nhiêu electron.', 'The proton number Z tells how many electrons to place.') },
          { lesson: 'c7-atom', note: q('Quy tắc 2, 8, 8 ở lớp 7 giờ đã có lí do.', 'The 2, 8, 8 rule from grade 7 now has a reason.') }
        ]
      },
      practice: {
        questions: [
          mc('c10or-p1', 'find-error',
            q('Chlorine có Z = 17. Mai viết cấu hình electron của nguyên tử chlorine: 1s² 2s² 2p⁶ 3s² 3p⁶. Mai sai ở đâu?', 'Chlorine has Z = 17. Mai writes the configuration of a chlorine atom: 1s² 2s² 2p⁶ 3s² 3p⁶. Where is the mistake?'),
            [
              [q('Phân lớp 3s phải đứng sau 3p chứ không đứng trước', 'The 3s sublevel must come after 3p, not before it'), q('Trên thang, bậc nào thấp hơn: 3s hay 3p?', 'On the ladder, which is lower: 3s or 3p?')],
              [q('Phân lớp 2p chỉ chứa được hai electron', 'The 2p sublevel can hold only two'), q('2p có ba orbital. Mỗi orbital nhận mấy electron?', '2p has three orbitals. How many does each take?')],
              [q('Thiếu 4s', '4s is missing'), q('Bậc 3p đã đầy chưa mà cần tới 4s?', 'Is 3p full yet, so that 4s is needed?')],
              [q('Bạn ấy xếp thừa một electron', 'There is one electron too many'), q('2 + 2 + 6 + 2 + 6 = 18. Phải là 3p⁵.', '2 + 2 + 6 + 2 + 6 = 18. It should be 3p⁵.'), true]
            ],
            q('Mai đã viết cấu hình của ion Cl⁻, hoặc của argon.', 'What Mai wrote is the ion Cl⁻, or argon.'),
            { svg: figP1, alt: q('Ô chlorine Z = 17 và cấu hình bạn Mai viết.', 'A chlorine tile, Z = 17, and the configuration that Mai wrote.') }),
          mc('c10or-p2', 'what-if',
            q('Tưởng tượng mỗi orbital chỉ nhận một electron, thứ tự các bậc vẫn thế. Khi đó neon (Z = 10) sẽ thế nào?', 'Imagine each orbital could take only one electron, with the same order of levels. What would neon (Z = 10) be like?'),
            [
              [q('Vẫn là khí hiếm, vì vẫn có 10 electron', 'Still a noble gas, as it still has 10 electrons'), q('Tính chất do tổng số electron hay do lớp ngoài cùng?', 'Is it the total or the outer shell that decides?')],
              [q('Không tồn tại được', 'It could not exist'), q('Con cứ xếp thử 10 electron, mỗi ô một.', 'Try placing 10 electrons, one per box.')],
              [q('Có một electron ngoài cùng, dễ phản ứng', 'One outer electron, so it reacts easily'), q('1 + 1 + 3 + 1 + 3 = 9, electron thứ mười vào 4s.', '1 + 1 + 3 + 1 + 3 = 9, and the tenth goes to 4s.'), true],
              [q('Có 10 electron ở lớp ngoài cùng', 'It would have 10 outer electrons'), q('Lớp ngoài cùng là lớp nào khi các bậc đầy sớm hơn?', 'Which shell is outermost if the levels fill sooner?')]
            ],
            q('Chỉ một luật nhỏ đổi đi, cả bảng tuần hoàn sẽ khác.', 'Change one small rule and the whole periodic table would differ.'),
            { svg: figP2, alt: q('Mười electron xếp mỗi ô một, electron cuối ở 4s.', 'Ten electrons, one per box, the last in 4s.') }),
          mc('c10or-p3', 'explain',
            q('Orbital 1s được vẽ như đám sương: giữa đậm, ngoài nhạt. Hình ấy nói lên điều gì?', 'The 1s orbital is drawn like fog: dense in the middle, thin outside. What does that mean?'),
            [
              [q('Trong 1s có hàng trăm electron', 'There are hundreds of electrons in 1s'), q('Một orbital chứa nhiều nhất mấy electron?', 'How many electrons can one orbital hold?')],
              [q('Chỗ càng đậm càng dễ gặp electron', 'The denser the fog, the likelier the electron'), q('Mỗi chấm là một lần có thể gặp electron ở đó.', 'Each dot is one possible sighting of the electron.'), true],
              [q('Electron là một đám khói', 'The electron is a puff of smoke'), q('Đám sương vẽ electron, hay vẽ khả năng gặp nó?', 'Is the fog the electron, or the chance of meeting it?')],
              [q('Electron đứng yên ở chính giữa, sát bên hạt nhân', 'The electron sits still in the middle, right by the nucleus'), q('Nếu đứng yên một chỗ thì cần vẽ cả đám sương không?', 'If it sat still, would you need a whole fog?')]
            ],
            q('Orbital thường được vẽ thành mặt bao quanh vùng có khoảng 90% khả năng gặp electron.', 'Orbitals are often drawn as a surface around the region with about a 90% chance of finding the electron.'),
            { svg: figP3, alt: q('Đám mây chấm của orbital 1s.', 'The dotted cloud of the 1s orbital.') }),
          {
            id: 'c10or-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cấu hình electron của một nguyên tử trung hoà kết thúc ở 3p². Số hiệu nguyên tử Z là bao nhiêu?', 'The configuration of a neutral atom ends in 3p². What is its atomic number Z?'),
            figure: { svg: figP4, alt: q('Phần cuối của cấu hình: 2p⁶ 3s² 3p².', 'The end of the configuration: 2p⁶ 3s² 3p².') },
            answer: 14, tolerance: 0,
            commonErrors: [
              { value: 2, feedback: q('Đó chỉ là số electron ở 3p. Các bậc bên dưới thì sao?', 'That counts just 3p. What about the levels below?') },
              { value: 12, feedback: q('Con đã đếm tới 3s. Còn hai electron ở 3p.', 'You stopped at 3s. Two more are in 3p.') }
            ],
            wrongFeedback: q('Viết đủ mọi bậc từ 1s, rồi cộng các số mũ.', 'Write every level from 1s, then add the raised numbers.'),
            hint: q('Những bậc nằm dưới 3p đều đã đầy.', 'Every level below 3p is already full.'),
            explain: q('2 + 2 + 6 + 2 + 2 = 14. Đó là silicon, chất làm chip máy tính.', '2 + 2 + 6 + 2 + 2 = 14. It is silicon, used in computer chips.')
          },
          {
            id: 'c10or-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp theo số electron độc thân (đứng một mình trong ô), từ ít tới nhiều.', 'Order these by unpaired electrons (alone in a box), fewest first.'),
            figure: { svg: figP5, alt: q('Bốn ô nguyên tố: Ne 10, Na 11, O 8, N 7.', 'Four element tiles: Ne 10, Na 11, O 8, N 7.') },
            items: [
              { text: q('Neon, Z = 10', 'Neon, Z = 10') },
              { text: q('Sodium, Z = 11', 'Sodium, Z = 11') },
              { text: q('Oxygen, Z = 8', 'Oxygen, Z = 8') },
              { text: q('Nitrogen, Z = 7', 'Nitrogen, Z = 7') }
            ],
            wrongFeedback: q('Vẽ các ô của bậc cuối cùng cho từng nguyên tử rồi đếm mũi tên lẻ.', 'Draw the boxes of the last level for each atom, then count the single arrows.'),
            hint: q('Bậc đã đầy thì không còn electron nào đứng lẻ.', 'A full level has no single electrons.'),
            explain: q('Neon không có, sodium 1, oxygen 2, nitrogen 3.', 'Neon has none, sodium 1, oxygen 2, nitrogen 3.')
          },
          mc('c10or-p6', 'compute',
            q('Lớp 4 gồm bốn phân lớp 4s, 4p, 4d, 4f với lần lượt 1; 3; 5; 7 orbital. Lớp này chứa nhiều nhất bao nhiêu electron?', 'Shell 4 has the sublevels 4s, 4p, 4d and 4f with 1; 3; 5; 7 orbitals. How many electrons can it hold at most?'),
            [
              [q('32', '32'), q('1 + 3 + 5 + 7 = 16 orbital, mỗi orbital 2.', '1 + 3 + 5 + 7 = 16 orbitals, 2 in each.'), true],
              [q('16', '16'), q('Đó là số orbital. Mỗi orbital chứa mấy electron?', 'That is the number of orbitals. How many electrons fit in each?')],
              [q('14', '14'), q('Đó là riêng phân lớp 4f.', 'That is the 4f sublevel alone.')],
              [q('8', '8'), q('Con mới tính 4s và 4p.', 'You counted just 4s and 4p.')]
            ],
            q('Nhiều chỗ như vậy nên các chu kì phía dưới của bảng tuần hoàn dài hơn.', 'With so much room, the lower rows of the periodic table are longer.'),
            { svg: figP6, alt: q('Các ô trống của 4s, 4p, 4d, 4f.', 'Empty boxes of 4s, 4p, 4d and 4f.') })
        ]
      },
      apply: {
        intro: q('Bậc thang năng lượng có thật: con nhìn thấy nó trong màu pháo hoa và đèn đường.', 'The energy ladder is real: you see it in the colours of fireworks and street lights.'),
        questions: [
          mc('c10or-a1', 'real-world',
            q('Rắc muối lên lửa, lửa ngả vàng. Electron của sodium nhảy lên bậc cao rồi rơi về, phát ra ánh sáng. Vì sao luôn là màu vàng ấy?', 'Sprinkle salt on a flame and it turns yellow. Sodium electrons jump up a level, then fall back and give off light. Why always that same yellow?'),
            [
              [q('Vì khoảng cách giữa hai bậc năng lượng luôn cố định', 'Because the gap between the two energy levels is fixed'), q('Rơi cùng một đoạn thì phát ra cùng một màu.', 'The same fall gives the same colour.'), true],
              [q('Vì muối ăn vốn có sẵn màu vàng bên trong', 'Because table salt already has yellow hidden inside it'), q('Muối ăn màu gì khi chưa đốt?', 'What colour is salt before it burns?')],
              [q('Vì lửa nào cũng màu vàng', 'Because every flame is yellow'), q('Rắc muối đồng lên, lửa có màu xanh lục.', 'With a copper salt, the flame is green.')],
              [q('Vì electron có màu vàng', 'Because electrons are yellow'), q('Electron của đồng và của sodium có khác nhau không?', 'Do the electrons of copper differ from those of sodium?')]
            ],
            q('Mỗi nguyên tố có thang riêng nên có màu riêng. Nhờ vậy ta biết Mặt Trời chứa những chất gì.', 'Each element has its own ladder and so its own colours. That is how we know what the Sun is made of.'),
            { svg: figA1, alt: q('Electron rơi từ mức cao xuống mức thấp, phát ra ánh sáng vàng.', 'An electron falls from a high to a low level, giving off yellow light.') }),
          mc('c10or-a2', 'connect',
            q('Số orbital của các lớp 1, 2, 3, 4 là 1; 4; 9; 16. Cứ theo quy luật ấy, lớp thứ n chứa nhiều nhất bao nhiêu electron?', 'Shells 1, 2, 3, 4 have 1; 4; 9; 16 orbitals. Following this pattern, how many electrons can shell n hold at most?'),
            [
              [q('2n', '2n'), q('Thử với n = 2: ra 4. Lớp 2 chứa mấy electron?', 'Try n = 2: it gives 4. How many does shell 2 hold?')],
              [q('n²', 'n²'), q('Đó là số orbital. Còn electron?', 'That is the number of orbitals. And the electrons?')],
              [q('8n', '8n'), q('Thử với n = 1: ra 8. Lớp 1 chứa mấy electron?', 'Try n = 1: it gives 8. How many does shell 1 hold?')],
              [q('2n²', '2n²'), q('n² orbital, mỗi orbital hai electron.', 'n² orbitals, with two electrons each.'), true]
            ],
            q('Cộng các số lẻ liên tiếp luôn được số chính phương: 1 + 3 = 4, 1 + 3 + 5 = 9.', 'Adding up odd numbers in order always gives a square: 1 + 3 = 4, 1 + 3 + 5 = 9.'),
            { svg: figA2, alt: q('Bốn hình vuông gồm 1, 4, 9, 16 ô, tô màu theo từng số lẻ.', 'Four squares of 1, 4, 9 and 16 cells, coloured by odd numbers.') }),
          {
            id: 'c10or-a3', type: 'open', kind: 'explain',
            prompt: q('Oxygen nhiều proton hơn nitrogen, vậy mà lấy đi một electron của oxygen lại dễ hơn. Nhìn các ô 2p, con giải thích vì sao.', 'Oxygen has more protons than nitrogen, yet it is easier to take an electron away from oxygen. Look at the 2p boxes and explain why.'),
            figure: { svg: figA3, alt: q('Ô 2p của nitrogen có một, một, một; của oxygen có hai, một, một.', 'The 2p boxes: one, one, one for nitrogen and two, one, one for oxygen.') },
            points: [
              q('Ở oxygen có một ô 2p chứa hai electron.', 'In oxygen one 2p box holds two electrons.'),
              q('Hai electron chung ô đẩy nhau.', 'Two electrons in one box repel each other.'),
              q('Vì bị đẩy nên một electron dễ rời đi hơn.', 'Being pushed, one of them leaves more easily.')
            ],
            model: q('Nitrogen có ba electron 2p, mỗi electron một ô. Oxygen có bốn, nên một ô phải chứa hai electron. Hai electron này cùng mang điện âm, ở gần nhau và đẩy nhau. Vì bị đẩy, một electron trong đó dễ bị lấy đi hơn.', 'Nitrogen has three 2p electrons, one per box. Oxygen has four, so one box must hold two. Both are negative, close together, and repel each other. Being pushed, one of them is easier to take away.'),
            explain: q('Nhà khoa học đo được đúng như vậy, và đó là bằng chứng cho luật xếp electron vào ô.', 'Measurements show exactly this, and it is evidence for the box rules.')
          }
        ],
        mission: q('Chọn một số từ 1 tới 20 làm Z. Vẽ các ô, xếp electron, viết cấu hình, rồi tra xem đó là nguyên tố nào và trong nhà có thứ gì chứa nó.', 'Pick a number from 1 to 20 as Z. Draw the boxes, place the electrons and write the configuration. Then look up the element and find something at home that contains it.')
      },
      review: {
        cards: [
          { id: 'c10or-r1', front: q('Orbital là gì?', 'What is an orbital?'), back: q('Vùng quanh hạt nhân nơi hay gặp electron nhất.', 'The region around the nucleus where an electron is most often found.') },
          { id: 'c10or-r2', front: q('Phân lớp s, p, d có mấy orbital?', 'How many orbitals do s, p and d sublevels have?'), back: q('Lần lượt 1; 3; 5.', '1; 3; 5 in turn.') },
          { id: 'c10or-r3', front: q('Đọc các bậc từ thấp lên tới 3d.', 'Name the levels from the lowest up to 3d.'), back: q('1s, 2s, 2p, 3s, 3p, 4s, 3d.', '1s, 2s, 2p, 3s, 3p, 4s, 3d.') },
          { id: 'c10or-r4', front: q('Xếp electron vào các ô cùng bậc thế nào?', 'How do electrons fill boxes on one level?'), back: q('Mỗi ô một electron cùng chiều, rồi mới ghép đôi.', 'One in each box, the same way up, and pairs after that.') },
          { id: 'c10or-r5', front: q('Kiểm tra nhanh một cấu hình bằng cách nào?', 'What is a quick check of a configuration?'), back: q('Cộng các số mũ, tổng phải bằng số electron.', 'Add the raised numbers; the total must equal the electrons.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

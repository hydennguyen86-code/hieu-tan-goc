/* Lesson: c10-intermolecular — Liên kết hydrogen và tương tác van der Waals (Hoá học 10, Chương 3, Bài 13). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-intermolecular/pull-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 28, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function blob(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function mol(x, y, f, turned) { return M.mol(x, y, M.MOL[f][turned ? 'b' : 'a']); }
  /** Small water: O with two H, turned by k quarter turns. */
  function w(x, y, k) { var d = [[-11, 9, 11, 9], [-9, -11, -9, 11], [-11, -9, 11, -9], [9, -11, 9, 11]][k % 4]; return dot(x + d[0], y + d[1], 6, '#fff') + dot(x + d[2], y + d[3], 6, '#fff') + dot(x, y, 10, '#fca5a5'); }
  function link(x1, y1, x2, y2) { return '<path class="hb" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="6 5" fill="none"/>'; }

  var hairs = ''; [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { hairs += path('M' + (268 + i * 17) + ',34 V86', '#92400e', 4); });
  var figHook = card('<rect x="14" y="14" width="372" height="18" fill="#bae6fd"/>' + [[92, 1], [122, -1], [162, 1], [192, -1]].map(function (p) { return path('M' + p[0] + ',60 l' + (p[1] * -12) + ',-26', '#4d7c0f', 7); }).join('') + path('M90,64 C60,70 50,96 26,92', '#4d7c0f', 8) + blob(142, 64, 58, 15, '#84cc16') + dot(208, 62, 17, '#84cc16') + dot(213, 58, 3.5, INK) + hairs + blob(320, 96, 62, 14, '#d9f99d') + lab(300, 146, 'lông bàn chân', 'foot hairs', ORANGE) + lab(120, 146, 'trần kính', 'glass ceiling', BLUE), 182);

  /* learning part 1: molecules cling too */
  var figInside = card(mol(112, 60, 'HCl') + mol(290, 60, 'HCl', true) + M.pull(148, 236, 60, 2) + lab(88, 128, 'rất chắc', 'very strong', GREEN) + lab(194, 128, 'yếu', 'weak', RED), 164);
  function cloud(x) { return blob(x, 62, 52, 34, '#dbeafe') + blob(x + 24, 62, 26, 27, '#60a5fa') + same(x - 28, 70, 'δ+', RED) + same(x + 24, 70, 'δ−', INK); }
  var figLondon = card(cloud(110) + cloud(290) + M.pull(170, 232, 62, 2) + lab(200, 130, 'lệch một thoáng', 'uneven for a moment'), 166);

  var figDipole = card(mol(112, 60, 'HCl') + mol(290, 60, 'HCl', true) + M.pull(148, 236, 60, 1) + same(64, 122, 'δ+', RED, 26) + same(112, 122, 'δ−', BLUE, 26) + same(262, 122, 'δ+', RED, 26) + same(310, 122, 'δ−', BLUE, 26), 142);

  /* learning part 2: the hydrogen bond */
  var figBare = card(dot(150, 76, 46, '#fca5a5') + dot(212, 76, 24, '#fff') + big(142, 86, 'O') + big(214, 85, 'H', INK, 24) + dot(178, 62, 5, '#2563eb') + dot(178, 90, 5, '#2563eb') + go(250, 40, 206, 40, BLUE) + same(80, 84, 'δ−', BLUE, 26) + same(270, 84, 'δ+', RED, 26) + lab(330, 40, 'bị kéo', 'pulled'), 146);
  var figHB = card(mol(110, 72, 'H₂O') + mol(300, 72, 'H₂O', true) + M.pull(144, 226, 72, 0) + lab(200, 168, 'liên kết hydrogen', 'hydrogen bond', RED), 204);
  var figStrong = card([['Van der Waals', 'van der Waals', 7, '#94a3b8'], ['hydrogen', 'hydrogen bond', 22, '#f87171'], ['cộng hoá trị', 'covalent', 180, '#4ade80']].map(function (r, i) { return lab(100, 38 + i * 56, r[0], r[1]) + '<rect class="bar" x="202" y="' + (22 + i * 56) + '" width="' + r[2] + '" height="28" fill="' + r[3] + '"/>'; }).join(''), 190);

  /* learning part 3: what water does with it */
  function hex(cx, cy) { var P = [0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 3 * i + Math.PI / 6; return [r1(cx + 42 * Math.cos(a)), r1(cy + 42 * Math.sin(a))]; }); return P.map(function (p, i) { var n = P[(i + 1) % 6]; return link(p[0], p[1], n[0], n[1]); }).join('') + P.map(function (p, i) { return w(p[0], p[1], i); }).join(''); }
  var figIce = card(hex(70, 74) + hex(143, 74) + [[256, 40], [288, 52], [318, 36], [350, 50], [262, 74], [296, 84], [330, 78], [360, 88], [258, 108], [290, 116], [324, 112], [354, 118]].map(function (p, i) { return w(p[0], p[1], i); }).join('') + lab(106, 164, 'nước đá', 'ice', BLUE) + lab(308, 164, 'nước lỏng', 'liquid water'), 200);
  function glass(x) { return '<rect x="' + x + '" y="44" width="140" height="96" fill="#bae6fd"/>' + path('M' + x + ',24 V140 H' + (x + 140) + ' V24', INK, 4); }
  var figDissolve = card(glass(30) + w(52, 68, 0) + w(148, 66, 1) + w(54, 118, 2) + w(146, 118, 3) + tile(68, 76, 66, 34, '#fef9c3') + same(101, 100, 'O–H', INK, 21) + glass(230) + '<rect x="232" y="44" width="136" height="30" fill="#fde047"/>' + [[256, 94], [290, 100], [324, 94], [272, 122], [344, 120]].map(function (p, i) { return w(p[0], p[1], i); }).join('') + lab(100, 170, 'đường', 'sugar') + lab(300, 170, 'dầu ăn', 'cooking oil'), 206);

  /* questions */
  var figC1 = card([['Cl₂', 'khí', 'gas', '#d9f99d'], ['Br₂', 'lỏng', 'liquid', '#fdba74'], ['I₂', '?', '?', '#c4b5fd']].map(function (r, i) { return tile(24 + i * 122, 20, 108, 60, r[3]) + big(78 + i * 122, 60, r[0]) + (r[1] === '?' ? same(78 + i * 122, 118, '?', RED, 30) : lab(78 + i * 122, 114, r[1], r[2])); }).join(''), 150);
  var figC2 = card('<rect x="10" y="96" width="380" height="60" fill="#bae6fd"/>' + path('M10,96 H92 q14,12 28,0 H186 q14,12 28,0 H286 q14,12 28,0 H390', BLUE, 4) + path('M200,60 L106,98 M200,60 L200,98 M200,60 L300,98', INK, 4) + blob(200, 56, 52, 9, '#78716c') + dot(258, 54, 8, '#78716c'), 164);
  var figP1 = card('<rect x="110" y="56" width="180" height="90" fill="#bae6fd"/>' + path('M110,36 V146 H290 V36', INK, 5) + [[150, 120, 12], [196, 96, 16], [246, 116, 13]].map(function (b) { return dot(b[0], b[1], b[2], '#fff'); }).join('') + same(340, 80, '?', RED, 34) + go(326, 92, 268, 112, RED), 166);
  var figP2 = card(dot(90, 80, 56, '#38bdf8') + path('M62,54 q20,-14 36,4 q-8,20 -28,18 z', '#16a34a', 5) + path('M96,96 q22,-6 30,10 q-12,18 -24,8 z', '#16a34a', 5) + go(166, 80, 226, 80, RED) + dot(300, 80, 56, '#d6d3d1') + same(300, 88, '−80 °C', RED, 24), 160);
  var figP3 = card(tile(30, 20, 150, 60, '#fef9c3') + tile(220, 20, 150, 60, '#bae6fd') + big(105, 60, 'C₃H₆O') + big(295, 60, 'H₂O') + same(105, 116, '56 °C', RED, 26) + same(295, 116, '100 °C', RED, 26), 140);
  var figP4 = card([[90, 40], [90, 130], [310, 40], [310, 130]].map(function (p, i) { return link(200, 85, p[0], p[1]) + w(p[0], p[1], i); }).join('') + dot(200, 85, 20, '#fecaca') + w(200, 83, 0) + same(200, 40, '4', RED, 26), 166);
  function chainC(x, y, n) { var s = '', i; for (i = 1; i < n; i++) s += path('M' + (x + (i - 1) * 24) + ',' + (y + (i % 2 ? 0 : 14)) + ' l24,' + (i % 2 ? 14 : -14), INK, 4); for (i = 0; i < n; i++) s += '<circle class="c" cx="' + (x + i * 24) + '" cy="' + (y + (i % 2 ? 14 : 0)) + '" r="9" fill="#475569"/>'; return s; }
  var figP5 = card([['C₈H₁₈', 8], ['CH₄', 1], ['C₅H₁₂', 5], ['C₃H₈', 3]].map(function (r, i) { return big(70, 40 + i * 38, r[0], INK, 24) + chainC(150, 26 + i * 38, r[1]); }).join(''), 172);
  var figP6 = card(mol(110, 72, 'H₂O') + mol(300, 72, 'H₂O', true) + M.pull(144, 226, 72, 0) + same(186, 44, '23', RED, 26) + same(66, 150, '463', GREEN, 26), 166);
  var figA1 = card(path('M60,40 L100,24 Q125,44 150,24 L190,40 L176,72 L160,66 V140 H90 V66 L74,72 Z', INK, 4) + dot(108, 92, 7, '#38bdf8') + dot(138, 104, 7, '#38bdf8') + dot(120, 122, 7, '#38bdf8') + path('M230,112 H380', '#92400e', 8) + [[258, 0], [306, 1], [354, 2]].map(function (p) { return path('M' + p[0] + ',108 V90', INK, 4); }).join('') + [258, 306, 354].map(function (x) { return same(x, 80, 'OH', INK, 22); }).join('') + lab(305, 142, 'sợi cotton', 'cotton fibre'), 178);
  var figA2 = card(path('M20,40 H180', '#92400e', 9) + path('M20,110 H180', '#92400e', 9) + [46, 82, 118, 154].map(function (x) { return link(x, 46, x, 104); }).join('') + path('M224,34 C270,20 330,54 384,34', '#92400e', 9) + path('M224,118 C270,104 330,136 384,116', '#92400e', 9) + [[250, 74], [290, 82], [330, 80], [366, 74]].map(function (p, i) { return w(p[0], p[1], i); }).join('') + lab(100, 146, 'tóc khô', 'dry hair') + lab(304, 156, 'tóc ướt', 'wet hair', BLUE), 192);
  var figA3 = card('<rect x="10" y="40" width="380" height="26" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/><rect x="10" y="66" width="380" height="84" fill="#38bdf8"/>' + blob(150, 108, 34, 15, '#fb923c') + path('M118,108 l-20,-13 v26 z', ORANGE, 5) + dot(170, 104, 3.5, INK) + blob(280, 122, 28, 12, '#fb923c') + path('M254,122 l-17,-11 v22 z', ORANGE, 5) + dot(296, 119, 3, INK) + same(340, 98, '4 °C', INK, 24), 160);
  var figSummary = card(w(70, 50, 0) + link(84, 56, 126, 84) + w(140, 90, 1) + link(154, 84, 196, 56) + w(210, 50, 2) + link(224, 56, 266, 84) + w(280, 90, 3) + link(294, 84, 326, 60) + w(340, 50, 0) + lab(200, 136, 'nước nắm tay nhau', 'water holding hands', RED), 172);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-intermolecular',
    version: 1,
    minutes: 35,
    summary: q('Con nhận ra ba kiểu lực giữa các phân tử, rồi dùng chúng để giải thích vì sao nước sôi muộn và đá nổi.', 'Tell apart three pulls between molecules, then use them to explain why water boils late and ice floats.'),
    terms: [q('liên kết hydrogen', 'hydrogen bond'), q('tương tác van der Waals', 'van der Waals forces'), q('phân tử phân cực', 'polar molecule'), q('nhiệt độ sôi', 'boiling point')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Liên kết hydrogen và tương tác van der Waals, Hoá học 10', 'Hydrogen bonds and van der Waals forces, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dY4URcS4x-0' },
      { kind: 'video', lang: 'en', source: 'CHEM1142', verified: '2026-12-27', title: q('Liên kết hydrogen làm đổi nhiệt độ sôi (tiếng Anh)', 'How hydrogen bonds affect boiling points'), url: 'https://www.youtube.com/watch?v=qzbBmOyIhuI' }
    ],
    steps: {
      hook: {
        scenario: q('Con tắc kè chạy ngược trên trần kính nhẵn bóng. Chân nó khô, không có keo và cũng không có giác hút.', 'A gecko runs upside down across a smooth glass ceiling. Its feet are dry, with no glue and no suckers.'),
        prompt: q('Nó bám vào kính bằng cách nào?', 'How does it hold on to the glass?'),
        figure: { svg: figHook, alt: q('Tắc kè dưới trần kính, bên cạnh là lông bàn chân phóng to.', 'A gecko under a glass ceiling, with its foot hairs enlarged beside it.') },
        options: [
          { text: q('Móng chân cắm vào kính', 'Its claws dig into the glass') },
          { text: q('Vô số lực hút rất nhỏ cộng lại', 'Countless tiny pulls add up') },
          { text: q('Chân nó có điện', 'Its feet carry electricity') }
        ],
        answer: 1,
        reveal: q('Bàn chân tắc kè có hàng triệu sợi lông siêu mảnh, áp sát mặt kính. Ở khoảng cách rất gần, phân tử nào cũng hút phân tử khác một chút. Từng lực thì bé xíu, cộng lại đủ giữ cả con vật. Những lực ấy cũng quyết định chất nào là khí, chất nào là lỏng.', 'A gecko foot has millions of ultra-fine hairs that press close to the glass. Very close up, any molecule pulls a little on any other. Each pull is tiny, but together they hold the whole animal. The same pulls decide which substances are gases and which are liquids.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-intermolecular/pull-lab',
        tasks: [
          { id: 'c10im-t1', auto: true, text: q('Mở Lực nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which pull? Get 4 cases right on the first guess.') },
          { id: 'c10im-t2', auto: true, text: q('Mở Ai sôi cao nhất? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which boils highest? Get 4 cases right on the first guess.') },
          { id: 'c10im-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một phân tử nhẹ vẫn có thể sôi muộn?', 'Answer for yourself, then tick: how can a light molecule still boil late?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phân tử cũng níu nhau', 'Molecules cling too'),
            items: [
              { svg: figInside, alt: q('Hai phân tử HCl: bên trong rất chắc, giữa chúng là lực yếu.', 'Two HCl molecules: very strong inside, a weak pull between them.'), text: q('Liên kết **trong** phân tử rất chắc. Lực **giữa** các phân tử yếu hơn nhiều. Khi sôi, chỉ lực ở giữa bị thắng.', 'Bonds **inside** a molecule are very strong. Pulls **between** molecules are far weaker. Boiling beats just those between.') },
              { svg: figLondon, alt: q('Hai đám mây electron cùng lệch về một phía.', 'Two electron clouds shifted to the same side.'), text: q('Electron luôn chuyển động, có lúc dồn về một phía. Phân tử bên cạnh lệch theo, rồi bị hút: **lực van der Waals**.', 'Electrons keep moving, so at times they crowd to one side. The next molecule follows and is drawn in: **van der Waals forces**.') },
              { svg: figDipole, alt: q('Đầu âm của HCl này hút đầu dương của HCl kia.', 'The negative end of one HCl attracts the positive end of the next.'), text: q('Phân tử **phân cực** thì lúc nào cũng có đầu hơi âm và đầu hơi dương, nên hút nhau thêm một chút.', 'A **polar** molecule always has a slightly negative end and a slightly positive end, so it pulls a little more.') }
            ]
          },
          { type: 'check', question: mc('c10im-c1', 'predict',
            q('Ở nhiệt độ phòng, chlorine là khí, bromine là chất lỏng. Iodine đứng ngay dưới bromine, phân tử lớn hơn. I₂ ở thể nào?', 'At room temperature chlorine is a gas and bromine a liquid. Iodine sits just below bromine, with a bigger molecule. What state is I₂ in?'),
            [
              [q('Khí, vì cùng nhóm với chlorine', 'Gas, as it is in the same group as chlorine'), q('Bromine cũng cùng nhóm đấy. Nó có phải khí không?', 'Bromine is in that group too. Is it a gas?')],
              [q('Rắn', 'Solid'), q('Nhiều electron hơn nên đám mây dễ lệch hơn, các phân tử hút nhau mạnh hơn.', 'With more electrons the cloud shifts more easily, so the molecules pull harder.'), true],
              [q('Lỏng, giống hệt bromine', 'Liquid, just like bromine'), q('Từ chlorine sang bromine đã đổi thể. Đi tiếp một ô thì sao?', 'The state changed from chlorine to bromine. What about one step further?')],
              [q('Không đoán được', 'There is no way to tell'), q('Hai chất đầu cho thấy xu hướng nào?', 'What trend do the first two show?')]
            ],
            q('Iodine là tinh thể màu tím đen. Hơ nóng nhẹ, nó bốc hơi màu tím.', 'Iodine forms dark violet crystals. Warm it gently and it gives off violet vapour.'),
            { svg: figC1, alt: q('Cl₂ là khí, Br₂ là lỏng, I₂ có dấu hỏi.', 'Cl₂ is a gas, Br₂ a liquid, I₂ has a question mark.') }) },
          {
            type: 'chain',
            title: q('Cái níu đặc biệt của hydrogen', 'The special grip of hydrogen'),
            items: [
              { svg: figBare, alt: q('Đôi electron lệch về O, H chỉ còn hơi dương.', 'The electron pair leans to O and H is left slightly positive.'), text: q('Khi H gắn với **F, O hoặc N**, đôi electron bị kéo lệch đi. H gần như trơ hạt nhân dương.', 'When H is joined to **F, O or N**, the shared pair is pulled away. H is left almost a bare positive nucleus.') },
              { svg: figHB, alt: q('H của một phân tử nước bị O của phân tử kia hút.', 'The H of one water molecule is attracted by the O of another.'), text: q('H ấy bị cặp electron riêng của F, O hoặc N ở phân tử khác hút. Đó là **liên kết hydrogen**.', 'That H is drawn to a lone pair on F, O or N in another molecule. This is a **hydrogen bond**, a dashed line.') },
              { svg: figStrong, alt: q('Ba thanh dài dần: van der Waals, hydrogen, cộng hoá trị.', 'Three bars getting longer: van der Waals, hydrogen, covalent.'), text: q('Nó mạnh hơn lực van der Waals của những phân tử nhỏ, nhưng vẫn yếu hơn liên kết cộng hoá trị rất nhiều.', 'It is stronger than van der Waals forces between small molecules, yet still far weaker than a covalent bond.') }
            ]
          },
          { type: 'check', question: mc('c10im-c2', 'explain',
            q('Con gọng vó đứng được trên mặt ao mà không ướt chân. Vì sao mặt nước đỡ được nó?', 'A pond skater stands on water without wetting its feet. Why can the surface hold it up?'),
            [
              [q('Vì con gọng vó nhẹ hơn không khí', 'Because the insect is lighter than air'), q('Nhẹ hơn không khí thì nó phải bay lên như bóng bay chứ?', 'Lighter than air, would it not float up like a balloon?')],
              [q('Vì mặt ao có một lớp dầu mỏng', 'Because the pond has a thin layer of oil on top'), q('Ao sạch không có dầu, nó vẫn đứng được.', 'It stands on a clean pond with no oil as well.')],
              [q('Vì các phân tử nước ở mặt ao níu nhau', 'Because water molecules at the surface grip each other'), q('Mặt nước giống một tấm màng căng, chỉ lõm xuống dưới chân nó.', 'The surface acts like a stretched skin that just dips under its feet.'), true],
              [q('Vì nước ở mặt ao bị nén chặt lại thành chất rắn', 'Because the water at the top is squeezed into a solid'), q('Con chạm tay xuống ao thì thấy rắn hay lỏng?', 'Touch the pond with a finger. Is it solid or liquid?')]
            ],
            q('Xà phòng chen vào giữa các phân tử nước nên lớp màng yếu đi. Con vật sẽ chìm.', 'Soap gets in between the water molecules, so the skin weakens and the insect sinks.'),
            { svg: figC2, alt: q('Con gọng vó đứng trên mặt nước, mặt nước lõm dưới chân.', 'A pond skater on water that dips under its feet.') }) },
          {
            type: 'chain',
            title: q('Nước khác thường nhờ đâu?', 'What makes water unusual?'),
            items: [
              { svg: figIce, alt: q('Nước đá có vòng sáu cạnh rỗng; nước lỏng chen sát nhau.', 'Ice has hollow six-sided rings; liquid water is packed close.'), text: q('Trong nước đá, liên kết hydrogen giữ các phân tử thành vòng rỗng. Tan ra, chúng chen sát lại. Nên đá nhẹ hơn nước.', 'In ice, hydrogen bonds hold the molecules in hollow rings. On melting they crowd closer. So ice is lighter than water.') },
              { svg: figDissolve, alt: q('Đường có nhóm O–H được nước vây quanh; dầu nổi thành lớp riêng.', 'Sugar with O–H groups is surrounded by water; oil floats as a layer.'), text: q('Đường và cồn có nhóm O–H nên được nước níu lấy và tan. Dầu ăn hầu như không níu được nước nên nổi.', 'Sugar and alcohol have O–H groups, so water grips them and they dissolve. Oil can hardly grip water, so it floats in a layer.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Hỏi hai câu: H có gắn với F, O, N không? Nếu không, phân tử nào nhiều electron hơn?', 'Ask two things. Is H joined to F, O or N? If not, which molecule has more electrons?') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Chuỗi phân tử nước nối nhau bằng nét đứt.', 'A chain of water molecules joined by dashed lines.') },
        keyPoints: [
          { svg: figLondon, alt: q('Đám mây electron lệch đi.', 'Shifted electron clouds.'), text: q('Phân tử nào cũng hút nhau; càng lớn càng mạnh.', 'All molecules attract; bigger ones pull harder.') },
          { svg: figHB, alt: q('Liên kết hydrogen giữa hai phân tử nước.', 'A hydrogen bond between two water molecules.'), text: q('H gắn với F, O, N thì có liên kết hydrogen.', 'H joined to F, O or N gives hydrogen bonds.') },
          { svg: figIce, alt: q('Nước đá rỗng, nước lỏng sát nhau.', 'Hollow ice and close-packed water.'), text: q('Nước đá có cấu trúc rỗng nên nổi.', 'Ice is hollow inside, so it floats.') }
        ],
        links: [
          { lesson: 'c10-bonding', note: q('Bài trước nói về liên kết trong phân tử; bài này là lực ở giữa chúng.', 'The last lesson was about bonds inside a molecule; this one is about pulls between them.') },
          { lesson: 'b9-dna-gene', note: q('Hai mạch DNA cũng giữ nhau bằng liên kết hydrogen.', 'The two strands of DNA are also held by hydrogen bonds.') }
        ]
      },
      practice: {
        questions: [
          mc('c10im-p1', 'find-error',
            q('Khoa nói: “Nước sôi thì H₂O vỡ thành hydrogen và oxygen, nên mới có bong bóng.” Khoa sai ở đâu?', 'Khoa says: “When water boils, H₂O breaks into hydrogen and oxygen. That is what the bubbles are.” What is wrong?'),
            [
              [q('Bong bóng là không khí từ đáy nồi chui lên', 'The bubbles are air that comes up through the pot'), q('Đun sôi mãi vẫn còn bong bóng. Không khí đâu ra nhiều thế?', 'Bubbles keep coming as long as it boils. Where would so much air come from?')],
              [q('Bong bóng chỉ có oxygen', 'The bubbles are just oxygen'), q('Muốn có oxygen thì phải bẻ liên kết O–H. Bếp có đủ nóng không?', 'To get oxygen you must break O–H bonds. Is a stove hot enough?')],
              [q('Nước sôi không có bong bóng', 'Boiling water has no bubbles'), q('Con nhìn lại nồi nước đang sôi xem.', 'Look again at a pot on the boil.')],
              [q('Các phân tử chỉ rời nhau ra, hơi vẫn là H₂O', 'The molecules just part; the steam is still H₂O'), q('Làm lạnh hơi ấy thì lại được nước.', 'Cool the steam and you get water back.'), true]
            ],
            q('Muốn tách nước thành hai khí, người ta phải dùng dòng điện hoặc nhiệt độ hàng nghìn độ.', 'Splitting water into the two gases takes an electric current or thousands of degrees.'),
            { svg: figP1, alt: q('Nồi nước sôi có ba bong bóng, một dấu hỏi chỉ vào.', 'A pot of boiling water with three bubbles and a question mark.') }),
          mc('c10im-p2', 'what-if',
            q('Theo xu hướng của các chất cùng nhóm, nếu không có liên kết hydrogen thì nước sôi ở khoảng −80 °C. Khi đó Trái Đất ra sao?', 'Going by similar compounds, water without hydrogen bonds would boil near −80 °C. What would Earth be like?'),
            [
              [q('Biển vẫn thế, chỉ lạnh hơn', 'The seas would stay, just colder'), q('Nhiệt độ mặt biển cao hơn hay thấp hơn nhiệt độ sôi ấy?', 'Is the sea surface above or below that boiling point?')],
              [q('Toàn bộ nước đóng băng quanh năm', 'All the water would be frozen the whole year round'), q('Vượt quá nhiệt độ sôi thì chất ở thể nào?', 'Above its boiling point, what state is a substance in?')],
              [q('Không còn biển, chỉ có hơi nước', 'No seas or rivers, just water vapour'), q('Gần như mọi nơi trên Trái Đất đều nóng hơn mức ấy.', 'Almost everywhere on Earth is warmer than that.'), true],
              [q('Mưa nhiều hơn', 'It would rain more'), q('Muốn có mưa, hơi nước phải làm gì trước đã?', 'For rain, what must the vapour do first?')]
            ],
            q('Cơ thể con có hơn một nửa là nước lỏng, nên sự sống cũng cần những nét đứt ấy.', 'More than half of your body is liquid water, so life needs those dashed lines too.'),
            { svg: figP2, alt: q('Trái Đất xanh, mũi tên, rồi một hành tinh xám ghi −80 °C.', 'A blue Earth, an arrow, then a grey planet marked −80 °C.') }),
          mc('c10im-p3', 'explain',
            q('Acetone (C₃H₆O) trong nước tẩy sơn móng tay nặng gấp ba nước, vậy mà sôi ở 56 °C. Trong phân tử, mọi H đều gắn với C. Vì sao nó sôi sớm?', 'Acetone (C₃H₆O) in nail polish remover is three times as heavy as water, yet boils at 56 °C. All its H atoms are joined to C. Why so low?'),
            [
              [q('Vì phân tử của nó lớn nên dễ vỡ ra', 'Because its molecule is large and falls apart'), q('Khi bay hơi, phân tử acetone có bị vỡ không?', 'Does the molecule break when it evaporates?')],
              [q('Các phân tử của nó không tạo được liên kết hydrogen với nhau', 'Its molecules cannot hydrogen-bond to one another'), q('H gắn với C thì gần như không đủ dương để níu O của bạn bên cạnh.', 'An H on C is hardly positive enough to grip the O next door.'), true],
              [q('Vì acetone không có lực hút nào giữa các phân tử', 'Because acetone has no pull at all between its molecules'), q('Nếu không có lực nào thì nó có thành chất lỏng được không?', 'With no pull at all, could it be a liquid?')],
              [q('Vì acetone có mùi mạnh', 'Because acetone has a strong smell'), q('Mùi là do nó bay hơi. Cái nào là nguyên nhân?', 'You smell it because it evaporates. Which is the cause?')]
            ],
            q('Acetone bay hơi nhanh và dễ cháy, nên con chỉ dùng ở chỗ thoáng, xa lửa.', 'Acetone evaporates fast and burns easily, so use it where air flows and away from flames.'),
            { svg: figP3, alt: q('C₃H₆O sôi ở 56 °C, H₂O sôi ở 100 °C.', 'C₃H₆O boils at 56 °C, H₂O at 100 °C.') }),
          {
            id: 'c10im-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong nước đá, mỗi phân tử nối với 4 phân tử xung quanh bằng liên kết hydrogen. Một mẩu đá có 60 phân tử, bỏ qua phần mép. Có bao nhiêu liên kết hydrogen?', 'In ice, each molecule is linked to 4 neighbours by hydrogen bonds. Take a bit of ice with 60 molecules and ignore the edges. How many hydrogen bonds are there?'),
            figure: { svg: figP4, alt: q('Một phân tử nước nối nét đứt với bốn phân tử xung quanh.', 'One water molecule with dashed links to four neighbours.') },
            answer: 120, tolerance: 0, unit: q('liên kết', 'bonds'),
            commonErrors: [
              { value: 240, feedback: q('Con đếm mỗi liên kết hai lần, từ cả hai đầu.', 'You counted each bond twice, once from each end.') },
              { value: 60, feedback: q('Mỗi phân tử có mấy nét đứt? Mỗi nét chung cho mấy phân tử?', 'How many dashed lines has each molecule? How many molecules share one line?') }
            ],
            wrongFeedback: q('Đếm số đầu nét đứt trước, rồi nghĩ xem mỗi nét có mấy đầu.', 'Count the ends of the lines first, then ask how many ends a line has.'),
            hint: q('Mỗi liên kết là của chung hai phân tử.', 'Each bond belongs to two molecules.'),
            explain: q('60 × 4 : 2 = 120. Tính ra mỗi phân tử được 2 liên kết.', '60 × 4 : 2 = 120. That makes 2 bonds per molecule.')
          },
          {
            id: 'c10im-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn chất này đều chỉ có C và H. Xếp theo nhiệt độ sôi, từ thấp tới cao.', 'All four contain just C and H. Order them by boiling point, lowest first.'),
            figure: { svg: figP5, alt: q('Chuỗi carbon: C₈H₁₈ dài nhất, rồi C₅H₁₂, C₃H₈, và CH₄ chỉ có một carbon.', 'Carbon chains: C₈H₁₈ is longest, then C₅H₁₂, C₃H₈, and CH₄ has a single carbon.') },
            items: [
              { text: q('CH₄, khí thiên nhiên', 'CH₄, natural gas') },
              { text: q('C₃H₈, gas nấu bếp', 'C₃H₈, cooking gas') },
              { text: q('C₅H₁₂, chất lỏng rất dễ bay hơi', 'C₅H₁₂, a liquid that evaporates very fast') },
              { text: q('C₈H₁₈, có trong xăng', 'C₈H₁₈, found in petrol') }
            ],
            wrongFeedback: q('Không chất nào có liên kết hydrogen. Còn lại thì so cái gì?', 'None has hydrogen bonds. What is left to compare?'),
            hint: q('Chuỗi càng dài thì chạm nhau càng nhiều chỗ.', 'The longer the chain, the more places it touches its neighbour.'),
            explain: q('Nhà máy lọc dầu dựa vào đúng thứ tự này để tách dầu thô thành gas, xăng, dầu.', 'Refineries use this very order to split crude oil into gas, petrol and diesel.')
          },
          mc('c10im-p6', 'compute',
            q('Bẻ hết liên kết O–H trong một lượng nước cần 463 kJ cho mỗi phần. Bẻ liên kết hydrogen chỉ cần 23 kJ cho mỗi phần như thế. O–H bền gấp khoảng mấy lần?', 'Breaking the O–H bonds in some water takes 463 kJ per portion. Breaking hydrogen bonds takes just 23 kJ for the same portion. About how many times as strong is O–H?'),
            [
              [q('Khoảng 20 lần', 'About 20 times'), q('463 : 23 gần bằng 460 : 23.', '463 : 23 is close to 460 : 23.'), true],
              [q('Khoảng 2 lần', 'About 2 times'), q('Thử nhân lại: 2 × 23 có tới gần 463 không?', 'Multiply back: does 2 × 23 come near 463?')],
              [q('Khoảng 440 lần', 'About 440 times'), q('Con vừa trừ. Hỏi “gấp mấy lần” thì làm phép gì?', 'You subtracted. Which operation answers “how many times”?')],
              [q('Khoảng 200 lần', 'About 200 times'), q('Con kiểm lại hàng chục và hàng trăm của thương.', 'Check the tens and hundreds of your quotient.')]
            ],
            q('Vì thế ấm nước sôi tháo được các phân tử ra, nhưng không làm vỡ chúng.', 'That is why a kettle can pull molecules apart yet not break them.'),
            { svg: figP6, alt: q('Liên kết O–H ghi 463, nét đứt giữa hai phân tử ghi 23.', 'The O–H bond is marked 463 and the dashed line between molecules 23.') })
        ]
      },
      apply: {
        intro: q('Áo thấm mồ hôi, tóc uốn nếp, hồ đóng băng: chỗ nào cũng có những cái níu nhỏ giữa các phân tử.', 'Shirts that soak up sweat, hair that holds a curl, frozen lakes: small pulls between molecules are at work.'),
        questions: [
          mc('c10im-a1', 'real-world',
            q('Áo cotton thấm mồ hôi tốt, áo nhựa polyester thì kém. Sợi cotton mang rất nhiều nhóm O–H. Chúng giúp gì?', 'Cotton shirts soak up sweat well; polyester does so poorly. Cotton fibre carries a great many O–H groups. How do they help?'),
            [
              [q('Chúng giữ lấy các phân tử nước', 'They hold on to water molecules'), q('Nước và O–H của sợi tạo được liên kết hydrogen.', 'Water forms hydrogen bonds with the O–H of the fibre.'), true],
              [q('Chúng làm sợi vải nóng lên', 'They warm up the fibre'), q('Áo ướt mồ hôi làm con thấy nóng hay mát?', 'Does a sweaty shirt feel hot or cool?')],
              [q('Chúng tự biến thành nước', 'They turn into water by themselves'), q('Giặt áo nhiều lần, sợi cotton có mất đi không?', 'Does the cotton vanish after many washes?')],
              [q('Chúng đẩy nước ra thật xa khỏi sợi vải', 'They push water away from it'), q('Nếu bị đẩy ra thì áo có thấm được không?', 'If water were pushed away, could the shirt soak it up?')]
            ],
            q('Cũng vì giữ nước chặt nên áo cotton lâu khô. Đồ thể thao thường pha thêm sợi polyester.', 'Because it holds water tightly, cotton also dries slowly. Sports clothes often blend in polyester.'),
            { svg: figA1, alt: q('Chiếc áo có giọt mồ hôi và sợi cotton mang nhóm OH.', 'A shirt with sweat drops and a cotton fibre with OH groups.') }),
          mc('c10im-a2', 'connect',
            q('Tóc làm bằng những sợi protein, nối nhau bằng nhiều liên kết hydrogen. Tóc ướt thì mềm, dễ uốn; sấy khô thì giữ nếp mới. Nước đã làm gì?', 'Hair is made of protein strands linked by many hydrogen bonds. Wet hair is soft and easy to shape; dried, it keeps the new shape. What did the water do?'),
            [
              [q('Nước hoà tan mất một phần sợi tóc', 'Water dissolved part of the hair'), q('Gội đầu mỗi ngày mà tóc có tan đi không?', 'Does hair dissolve when you wash it?')],
              [q('Nước làm protein biến thành một chất khác hẳn', 'Water turned the protein into quite another substance'), q('Tóc khô rồi có còn là tóc như trước không?', 'Once dry, is it not the same hair?')],
              [q('Nước làm tóc nặng nên tự cong lại', 'Water made the hair heavy, so it curled by itself'), q('Khô rồi, hết nặng, sao nếp vẫn còn?', 'Dry again and light, why does the shape stay?')],
              [q('Nước chen vào giữa, tháo tạm các mối nối ấy', 'Water got in between and undid those links for a time'), q('Nước bay đi, các mối nối lập lại theo hình mới.', 'As water leaves, the links form again in the new shape.'), true]
            ],
            q('Gặp trời nồm, hơi nước lại chen vào nên tóc mất nếp.', 'On a humid day, water vapour gets in again and the curl is lost.'),
            { svg: figA2, alt: q('Hai sợi tóc khô nối bằng nét đứt; tóc ướt có nước chen giữa.', 'Two dry strands joined by dashed lines; wet strands with water in between.') }),
          {
            id: 'c10im-a3', type: 'open', kind: 'explain',
            prompt: q('Mùa đông ở xứ lạnh, mặt hồ đóng băng mà cá vẫn sống bên dưới. Con hãy giải thích từ cách xếp của các phân tử nước.', 'In cold countries a lake freezes on top in winter, yet fish live on below. Explain this from the way water molecules are arranged.'),
            figure: { svg: figA3, alt: q('Lớp băng nổi trên mặt hồ, bên dưới là nước lỏng 4 °C có hai con cá.', 'A layer of ice on a lake, with liquid water at 4 °C and two fish below.') },
            points: [
              q('Trong băng, liên kết hydrogen giữ phân tử thành khung rỗng.', 'In ice, hydrogen bonds hold molecules in an open frame.'),
              q('Vì vậy băng nhẹ hơn nước và nổi lên trên.', 'So ice is lighter than water and floats on top.'),
              q('Lớp băng che gió lạnh, nước bên dưới vẫn lỏng.', 'The ice shields the water from the cold air, so it stays liquid.')
            ],
            model: q('Khi đóng băng, liên kết hydrogen xếp các phân tử nước thành khung rỗng, chiếm nhiều chỗ hơn. Băng nhẹ hơn nước nên nổi. Lớp băng che cho nước bên dưới khỏi khí lạnh, nên đáy hồ vẫn lỏng và cá sống được.', 'On freezing, hydrogen bonds arrange water molecules in an open frame that takes up more room. Ice is lighter than water, so it floats. The ice shields the water below from the cold air, so the bottom stays liquid and fish survive.'),
            explain: q('Nếu băng chìm, hồ sẽ đông từ đáy lên và có thể đông đặc hết.', 'If ice sank, lakes would freeze from the bottom up, perhaps right through.')
          }
        ],
        mission: q('Nhỏ từng giọt nước lên một đồng xu và đếm tới khi tràn. Làm lại với nước pha xà phòng. Loại nào được nhiều giọt hơn?', 'Drip water on a coin and count the drops until it spills. Repeat with soapy water. Which one takes more drops?')
      },
      review: {
        cards: [
          { id: 'c10im-r1', front: q('Khi nào có liên kết hydrogen?', 'When does a hydrogen bond form?'), back: q('Khi H gắn với F, O, N và gặp cặp electron riêng của F, O, N khác.', 'When H on F, O or N meets a lone pair on another F, O or N.') },
          { id: 'c10im-r2', front: q('Lực van der Waals từ đâu ra?', 'Where do van der Waals forces come from?'), back: q('Electron lệch về một phía làm các phân tử hút nhau.', 'Electrons shift to one side and molecules attract.') },
          { id: 'c10im-r3', front: q('Khi chất sôi, cái gì bị tách ra?', 'What comes apart when a substance boils?'), back: q('Các phân tử rời nhau. Bản thân phân tử còn nguyên.', 'Molecules leave each other. The molecules stay whole.') },
          { id: 'c10im-r4', front: q('Vì sao nước đá nổi?', 'Why does ice float?'), back: q('Các phân tử xếp thành khung rỗng nên băng nhẹ hơn nước.', 'Its molecules form an open frame, so ice is lighter than water.') },
          { id: 'c10im-r5', front: q('Vì sao đường tan trong nước còn dầu thì không?', 'Why does sugar dissolve in water but oil does not?'), back: q('Đường có nhóm O–H níu được nước, dầu hầu như không.', 'Sugar has O–H groups that grip water; oil hardly does.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

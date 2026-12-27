/* Lesson: c11-sulfur — Sulfur, sulfur dioxide, sulfuric acid và muối sulfate (Hoá học 11, Chương 2, Bài 7 và 8). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-sulfur/sulfur-lab'].model, D = M.draw;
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
  function grains(x, y, c) { var s = '', i; for (i = 0; i < 15; i++) s += '<rect x="' + (x + (i % 5) * 20) + '" y="' + (y - Math.floor(i / 5) * 13) + '" width="16" height="10" fill="' + c + '" stroke="' + INK + '" stroke-width="1.5"/>'; return s; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>'; }
  function drop(x, y, c) { return '<path d="M' + x + ',' + y + ' q-12,18 0,24 q12,-6 0,-24 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function flower(x, y, c) { return path('M' + x + ',' + y + ' v50', '#15803d', 5) + [[-14, 0], [14, 0], [0, -14], [0, 14]].map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="13" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + dot(x, y, 8, '#facc15'); }
  var jar = M.jar, bubbles = M.bubbles;

  var figHook = card(grains(40, 96, '#fff') + drop(90, 26, '#eab308') + go(166, 70, 226, 70, INK) + '<path d="M250,112 V40 Q300,8 350,40 V112 Z" fill="#1e293b" stroke="' + INK + '" stroke-width="3"/>' + big(300, 78, '?', '#fff', 40), 122);

  /* learning part 1 */
  var figBurn = card(tile(20, 72, 90, 44, '#fde047') + big(65, 102, 'S', INK, 23) + flame(65, 68) + go(134, 60, 194, 60, INK) + big(262, 72, 'SO₂', RED, 36), 128);
  var figSo3 = card(big(200, 44, '2SO₂ + O₂ ⇌ 2SO₃', INK, 28) + tile(90, 66, 220, 46, '#e2e8f0') + big(200, 98, 'V₂O₅, 450 °C', INK, 25), 126);
  var figAcid = card(tile(14, 24, 96, 56, '#fde68a') + big(62, 61, 'SO₃', INK, 27) + big(134, 62, '+', INK, 30) + tile(158, 24, 90, 56, '#bfdbfe') + big(203, 61, 'H₂O', INK, 26) + go(260, 52, 292, 52, INK) + big(344, 61, 'H₂SO₄', RED, 25), 104);

  /* learning part 2 */
  var figDil = card(jar(30, 14, 120, 96, '#fef9c3') + big(90, 92, 'H⁺ H⁺', INK, 25) + go(168, 62, 226, 62, INK) + big(296, 74, 'H₂ ↑', BLUE, 34), 122);
  var figCon = card(jar(30, 14, 120, 96, '#eab308') + big(90, 92, 'Cu', INK, 27) + go(168, 62, 226, 62, RED) + big(300, 74, 'SO₂ ↑', RED, 34), 122);
  var figDry = card(big(130, 42, 'C₁₂H₂₂O₁₁', INK, 27) + go(130, 56, 130, 86, INK) + big(76, 118, '12 C', INK, 30) + big(136, 118, '+', INK, 28) + big(218, 118, '11 H₂O', BLUE, 30) + '<path d="M310,110 V50 Q340,26 370,50 V110 Z" fill="#1e293b"/>', 134);

  /* learning part 3 */
  var figBa = card(tile(14, 24, 84, 52, '#ddd6fe') + big(56, 60, 'Ba²⁺', INK, 26) + big(120, 61, '+', INK, 28) + tile(142, 24, 100, 52, '#fde68a') + big(192, 60, 'SO₄²⁻', INK, 26) + go(248, 50, 278, 50, INK) + grains(294, 66, '#fff'), 100);
  var figCast = card('<rect x="14" y="32" width="230" height="40" rx="20" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/><rect x="214" y="26" width="44" height="52" rx="18" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/><rect x="56" y="22" width="136" height="60" rx="14" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>' + path('M90,24 L78,80 M126,24 L114,80 M162,24 L150,80', '#94a3b8', 3) + big(326, 62, 'CaSO₄', INK, 28), 104);

  /* questions */
  var figC1 = card('<path d="M70,118 V40 Q70,8 130,8 Q190,8 190,40 V118 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + flower(110, 48, '#ef4444') + flame(162, 114) + big(290, 76, 'S + O₂', INK, 30), 128);
  var figC2 = card(jar(40, 20, 120, 92, '#eab308') + big(100, 100, 'H₂SO₄', INK, 24) + drop(100, 4, '#60a5fa') + path('M170,24 l22,-14 M174,40 l26,-4 M30,24 l-20,-14', RED, 4) + big(290, 76, '✗', RED, 48), 124);
  var figP1 = card(big(50, 66, 'NH₃', INK, 28) + go(92, 57, 136, 57, INK) + jar(150, 14, 120, 90, '#eab308') + big(210, 90, 'H₂SO₄', INK, 24) + go(284, 57, 326, 57, INK) + big(358, 68, '?', RED, 36), 116);
  var figP2 = card(jar(60, 10, 110, 72, '#eab308') + '<rect x="40" y="88" width="150" height="24" rx="5" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + big(280, 72, '? g', RED, 40), 122);
  var figP3 = card(jar(40, 14, 100, 94, '#f8fafc') + big(90, 92, 'BaSO₄', INK, 23) + go(156, 60, 208, 60, INK) + '<rect x="226" y="10" width="130" height="102" rx="8" fill="#1e293b"/>' + path('M270,30 Q250,60 290,66 Q326,74 300,98', '#fff', 14), 122);
  var figP4 = card(tile(20, 22, 116, 60, '#fde047') + big(78, 62, '16 S', INK, 30) + go(152, 52, 206, 52, INK) + tile(222, 22, 160, 60, '#fde68a') + big(302, 62, '? H₂SO₄', RED, 27), 104);
  var figP5 = card(jar(60, 30, 120, 86, '#bfdbfe') + path('M150,8 L116,104', '#64748b', 6) + drop(218, 26, '#eab308') + drop(244, 50, '#eab308') + tile(290, 18, 80, 90, '#fde68a') + big(330, 72, 'H⁺', INK, 28), 128);
  var figP6 = card(jar(40, 14, 130, 96, '#dbeafe') + grains(56, 94, '#fff') + go(188, 60, 240, 60, INK) + big(320, 56, 'SO₄²⁻', INK, 30) + big(320, 98, '? g', RED, 30), 122);
  var figA1 = card([[60, 60], [104, 44], [148, 64], [104, 86]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="26" ry="18" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + tile(220, 30, 150, 60, '#fff') + big(295, 71, 'E220', INK, 32), 116);
  var figA2 = card(tile(24, 20, 110, 84, '#cbd5e1') + [[48, 44], [110, 44], [48, 80], [110, 80]].map(function (p) { return dot(p[0], p[1], 9, '#2563eb'); }).join('') + go(152, 62, 210, 62, INK) + '<rect x="238" y="26" width="110" height="72" fill="none" stroke="' + INK + '" stroke-width="7"/>' + big(293, 74, '?', RED, 38), 122);
  var figA3 = card('<path d="M40,118 L54,20 H94 L108,118 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + big(74, 100, 'SO₂', INK, 21) + go(262, 50, 122, 50, BLUE) + big(326, 58, 'CaCO₃', INK, 27) + big(326, 108, 'SO₂ ↓', GREEN, 27), 128);
  var figSummary = card(big(36, 58, 'S', INK, 32) + go(60, 48, 92, 48, RED) + big(134, 58, 'SO₂', INK, 30) + go(172, 48, 204, 48, RED) + big(246, 58, 'SO₃', INK, 30) + go(284, 48, 310, 48, RED) + big(353, 58, 'H₂SO₄', INK, 22), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-sulfur',
    version: 1,
    minutes: 40,
    summary: q('Cùng một tên H₂SO₄ mà loãng thì hiền như mọi acid, đặc thì hoá đường thành than. Con xem điều gì đổi khi bớt nước đi.', 'Dilute H₂SO₄ behaves like any acid; concentrated, it turns sugar to charcoal. See what changes when the water is gone.'),
    terms: [q('sulfur dioxide', 'sulfur dioxide'), q('sulfuric acid', 'sulfuric acid'), q('tính háo nước', 'dehydrating power'), q('muối sulfate', 'sulfate salt')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá 11, Bài 8: Sulfuric acid và muối sulfate', 'Grade 11 chemistry: sulfuric acid and sulfates (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Sxv9oagHqmI' },
      { kind: 'video', lang: 'en', source: 'HowItsManufactured', verified: '2026-12-27', title: q('Người ta làm sulfuric acid thế nào (tiếng Anh)', 'How sulfuric acid is made: the contact process'), url: 'https://www.youtube.com/watch?v=ByvtRAvH41Y' }
    ],
    steps: {
      hook: {
        scenario: q('Trong tủ hút, cô giáo rót H₂SO₄ đặc lên đường trắng. Không có lửa, mà đường vàng đi, đen lại rồi phồng lên thành một cột xốp bốc hơi.', 'In a fume cupboard a teacher pours concentrated H₂SO₄ on white sugar. With no flame, it yellows, blackens and swells into a steaming, spongy column.'),
        prompt: q('Chất đen ấy từ đâu ra?', 'Where does the black stuff come from?'),
        figure: { svg: figHook, alt: q('Acid nhỏ lên đường, đường thành cột đen.', 'Acid drips on sugar and it becomes a black column.') },
        options: [
          { text: q('Từ bụi bẩn lẫn trong đường', 'From dirt mixed in the sugar') },
          { text: q('Từ acid khô lại', 'From the acid drying out') },
          { text: q('Từ carbon có sẵn trong đường', 'From carbon already in the sugar') }
        ],
        answer: 2,
        reveal: q('Phân tử đường gồm C, H và O. Acid đặc giật H và O ra theo đúng tỉ lệ của nước, còn lại carbon. Hơi nước và khí sinh ra thổi khối than phồng lên.', 'A sugar molecule is made of C, H and O. The acid pulls out H and O in just the ratio of water and leaves carbon. Steam and gas puff it up.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-sulfur/sulfur-lab',
        tasks: [
          { id: 'c11su-t1', auto: true, text: q('Mở Loãng hay đặc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Dilute or concentrated. Get 4 cases right on the first guess.') },
          { id: 'c11su-t2', auto: true, text: q('Mở Săn ion sulfate. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hunt the sulfate. Get 4 cases right on the first guess.') },
          { id: 'c11su-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao chở được acid đặc bằng bồn thép, mà acid loãng thì không?', 'Answer for yourself, then tick: why can steel tanks carry concentrated acid but not dilute?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ lưu huỳnh tới acid', 'From sulfur to acid'),
            items: [
              { svg: figBurn, alt: q('Lưu huỳnh cháy cho SO₂.', 'Burning sulfur gives SO₂.'), text: q('Lưu huỳnh cháy lửa xanh, cho khí SO₂ mùi hắc và độc. Núi lửa và than đá cũng thải ra nó.', 'Sulfur burns with a blue flame and gives SO₂, a choking, toxic gas. Volcanoes and coal release it too.') },
              { svg: figSo3, alt: q('SO₂ và O₂ thành SO₃ nhờ V₂O₅ ở 450 °C.', 'SO₂ and O₂ make SO₃ over V₂O₅ at 450 °C.'), text: q('Nhà máy cho SO₂ gặp thêm oxygen trên chất xúc tác V₂O₅ để được SO₃.', 'Factories pass SO₂ and more oxygen over a V₂O₅ catalyst to get SO₃.') },
              { svg: figAcid, alt: q('SO₃ và H₂O thành H₂SO₄.', 'SO₃ and H₂O make H₂SO₄.'), text: q('SO₃ gặp nước thành **sulfuric acid**. Đây là hoá chất được làm ra nhiều bậc nhất thế giới, phần lớn để làm phân lân.', 'SO₃ and water make **sulfuric acid**, one of the most produced chemicals on Earth, mostly for phosphate fertiliser.') }
            ]
          },
          { type: 'check', question: mc('c11su-c1', 'predict',
            q('Trong tủ hút, thầy cô đốt chút lưu huỳnh dưới một bông hồng đỏ ẩm rồi úp chuông kín. Bông hồng sẽ thế nào?', 'In a fume cupboard a teacher burns a little sulfur beneath a damp red rose under a glass bell. What happens to the rose?'),
            [
              [q('Đỏ đậm hơn', 'It turns a deeper red'), q('Khí SO₂ có mang màu đỏ nào tới không?', 'Does SO₂ bring any red with it?')],
              [q('Nhạt màu dần', 'Its colour fades'), q('SO₂ gắn vào chất màu, làm nó mất màu.', 'SO₂ latches on to the dye and takes its colour away.'), true],
              [q('Bốc cháy', 'It catches fire'), q('Hoa ẩm có dễ cháy không?', 'Does a damp flower burn easily?')],
              [q('Phủ một lớp muối', 'It gets a coat of salt'), q('Ở đây có base nào để tạo muối không?', 'Is there a base here to make salt?')]
            ],
            q('Màu mất kiểu này có thể trở lại khi hoa ra nắng, khác với màu bị chất tẩy chứa chlorine phá hỏng.', 'Colour lost this way can return in sunlight, unlike colour destroyed by chlorine bleach.'),
            { svg: figC1, alt: q('Bông hồng đỏ trong chuông, dưới là lưu huỳnh cháy.', 'A red rose under a bell with burning sulfur.') }) },
          {
            type: 'chain',
            title: q('Loãng một kiểu, đặc một kiểu', 'Dilute one way, concentrated another'),
            items: [
              { svg: figDil, alt: q('Acid loãng có H⁺, cho khí H₂.', 'Dilute acid has H⁺ and gives H₂.'), text: q('Acid loãng đã tách thành ion. H⁺ làm hết việc: gặp kim loại mạnh thì cho khí H₂.', 'Dilute acid has split into ions. H⁺ does all the work: with reactive metals it gives H₂.') },
              { svg: figCon, alt: q('Acid đặc với Cu cho SO₂.', 'Concentrated acid with Cu gives SO₂.'), text: q('Acid đặc thì ít nước để tách. Cả phân tử H₂SO₄ đi lấy electron, nhất là khi nóng, rồi thành SO₂.', 'Concentrated acid has little water to split in. The whole H₂SO₄ molecule takes electrons, above all when hot, and becomes SO₂.') },
              { svg: figDry, alt: q('Đường mất nước còn carbon.', 'Sugar loses water and leaves carbon.'), text: q('Nó còn **háo nước**: lấy H và O của đường, giấy, vải, da để làm nước, để lại than đen.', 'It also **craves water**: it takes H and O from sugar, paper, cloth or skin to make water, leaving black carbon.') }
            ]
          },
          { type: 'check', question: mc('c11su-c2', 'explain',
            q('Khi pha loãng, phải rót acid vào nước. Rót ngược lại, nước vào acid đặc, thì acid nóng bắn tung. Vì sao?', 'To dilute, pour acid into water. Do it the other way, water into concentrated acid, and hot acid spits everywhere. Why?'),
            [
              [q('Vì nước phản ứng với cốc thuỷ tinh', 'Because water reacts with the glass'), q('Rót theo cách đúng thì cốc cũng có nước đấy thôi?', 'Is there not water in the glass the right way too?')],
              [q('Vì acid đặc biến thành khí hết', 'Because the acid all turns to gas'), q('Vậy thứ bắn ra làm bỏng tay là gì?', 'Then what spits out and burns the hand?')],
              [q('Vì nước nhẹ nổi ở trên và sôi ngay tại đó', 'Because light water floats on top and boils there'), q('Nhiệt toả ra dồn vào chút nước ấy. Rót đúng cách thì cả cốc nước cùng nhận nhiệt.', 'All the heat goes into that bit of water. Done right, the whole cup shares it.'), true],
              [q('Vì nước lạnh hơn acid', 'Because water is colder than the acid'), q('Nếu cả hai cùng ở 25 °C thì có hết bắn không?', 'If both were at 25 °C, would it stop?')]
            ],
            q('Mẹo nhớ: acid đi vào nước, rót từ từ, khuấy đều. Lỡ dính da thì xả nước chảy thật lâu và gọi người lớn.', 'Remember: acid into water, slowly, stirring. If it touches skin, rinse for a long time under running water and call an adult.'),
            { svg: figC2, alt: q('Nước nhỏ vào H₂SO₄ đặc, bắn tung: sai.', 'Water dropped into H₂SO₄ spits: wrong.') }) },
          {
            type: 'chain',
            title: q('Dấu vết sulfate', 'Traces of sulfate'),
            items: [
              { svg: figBa, alt: q('Ba²⁺ và SO₄²⁻ thành bột trắng.', 'Ba²⁺ and SO₄²⁻ make a white powder.'), text: q('Muốn biết có **sulfate** không, nhỏ dung dịch chứa Ba²⁺. Bột trắng BaSO₄ không tan cả trong acid.', 'To test for **sulfate**, add Ba²⁺. The white BaSO₄ does not dissolve, even in acid.') },
              { svg: figCast, alt: q('Cánh tay bó bột thạch cao CaSO₄.', 'An arm in a CaSO₄ plaster cast.'), text: q('Muối sulfate có quanh ta: thạch cao CaSO₄ để bó bột và làm tường, MgSO₄ trong phân bón.', 'Sulfates are all around: CaSO₄ plaster for casts and walls, MgSO₄ in fertiliser.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('“Loãng” và “đặc” không có vạch chia rõ. Bớt nước dần thì tính cách của acid cũng đổi dần.', '“Dilute” and “concentrated” have no sharp line. As water goes, the acid changes little by little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('S thành SO₂, SO₃ rồi H₂SO₄.', 'S to SO₂ to SO₃ to H₂SO₄.') },
        keyPoints: [
          { svg: figDil, alt: q('Acid loãng cho H₂.', 'Dilute acid gives H₂.'), text: q('H₂SO₄ loãng: H⁺ làm việc, như mọi acid.', 'Dilute H₂SO₄: H⁺ does the work, as in any acid.') },
          { svg: figCon, alt: q('Acid đặc cho SO₂.', 'Concentrated acid gives SO₂.'), text: q('H₂SO₄ đặc: lấy electron và giật nước.', 'Concentrated H₂SO₄: takes electrons and water.') },
          { svg: figBa, alt: q('Nhận ra sulfate.', 'Testing for sulfate.'), text: q('Ba²⁺ gặp SO₄²⁻ cho bột trắng BaSO₄.', 'Ba²⁺ with SO₄²⁻ gives white BaSO₄.') }
        ],
        links: [
          { lesson: 'c11-nox', note: q('SO₂ cũng gây mưa acid, giống NO₂. HNO₃ cũng làm nhôm, sắt thụ động.', 'SO₂ causes acid rain too, like NO₂. HNO₃ also makes aluminium and iron passive.') },
          { lesson: 'c11-equilibrium', note: q('Bước SO₂ thành SO₃ là một cân bằng toả nhiệt.', 'Turning SO₂ into SO₃ is an equilibrium that gives off heat.') }
        ]
      },
      practice: {
        questions: [
          mc('c11su-p1', 'find-error',
            q('Lan muốn làm khô khí NH₃ nên cho nó sục qua H₂SO₄ đặc, vì “acid này hút nước rất giỏi”. Đầu ra không có khí nào. Lan quên điều gì?', 'Lan wants to dry NH₃ gas, so she bubbles it through concentrated H₂SO₄, as “this acid is great at taking up water”. Nothing comes out. What did she forget?'),
            [
              [q('Acid đặc không hút được hơi nước', 'Concentrated acid cannot take up steam'), q('Nó lấy được cả nước trong đường khô kia mà?', 'It takes water even from dry sugar, remember?')],
              [q('Phải đun nóng acid trước thì khí mới đi qua', 'The acid must be heated first to let gas through'), q('Khí khác như oxygen có đi qua acid nguội không?', 'Does oxygen pass through the cold acid?')],
              [q('NH₃ quá nặng nên không bay lên', 'NH₃ is too heavy to rise'), q('NH₃ nhẹ hay nặng hơn không khí?', 'Is NH₃ lighter or heavier than air?')],
              [q('NH₃ là base nên bị acid giữ luôn', 'NH₃ is a base, so the acid keeps it'), q('Nó thành muối ammonium sulfate nằm lại trong bình.', 'It stays behind as the salt ammonium sulfate.'), true]
            ],
            q('Chất làm khô không được phản ứng với chất cần giữ. Với NH₃, người ta dùng vôi sống CaO.', 'A drying agent must not react with what you want to keep. For NH₃, people use quicklime, CaO.'),
            { svg: figP1, alt: q('NH₃ qua bình H₂SO₄, đầu ra chưa biết.', 'NH₃ goes through H₂SO₄; output unknown.') }),
          mc('c11su-p2', 'what-if',
            q('Đặt một cốc H₂SO₄ đặc, không đậy, lên cân trong phòng ẩm suốt vài ngày. Số trên cân thế nào?', 'An open cup of concentrated H₂SO₄ sits on scales in a damp room for some days. What does the reading do?'),
            [
              [q('Giảm, vì acid bay hơi', 'It falls, as the acid evaporates'), q('H₂SO₄ sôi ở trên 300 °C. Ở phòng nó có dễ bay không?', 'H₂SO₄ boils above 300 °C. Does it evaporate easily in a room?')],
              [q('Giữ nguyên', 'It stays the same'), q('Trong phòng ẩm có thứ gì acid này rất thích?', 'What in damp air does this acid love?')],
              [q('Tăng, và acid loãng dần', 'It rises, and the acid gets weaker'), q('Nó hút hơi nước trong không khí.', 'It draws water vapour from the air.'), true],
              [q('Giảm, vì acid ăn mòn cốc thuỷ tinh', 'It falls, as the acid eats the glass'), q('Người ta vẫn đựng acid này trong lọ thuỷ tinh mà?', 'Is it not sold in glass bottles?')]
            ],
            q('Vì vậy lọ acid đặc phải đậy kín. Cốc để hở còn có thể đầy lên và tràn ra.', 'So bottles of it must be kept tightly closed. An open cup can even fill up and spill over.'),
            { svg: figP2, alt: q('Cốc acid đặt trên cân, số chưa biết.', 'A cup of acid on scales; reading unknown.') }),
          mc('c11su-p3', 'explain',
            q('Ion Ba²⁺ rất độc. Vậy mà trước khi chụp X-quang dạ dày, bệnh nhân uống cả cốc BaSO₄ mà không sao. Vì sao?', 'Ba²⁺ ions are very toxic. Yet before a stomach X-ray, patients safely drink a whole cup of BaSO₄. Why?'),
            [
              [q('Vì bệnh viện đã lọc hết Ba', 'Because the hospital filtered out the Ba'), q('Lọc hết Ba thì còn là BaSO₄ không?', 'Without Ba, would it still be BaSO₄?')],
              [q('Vì nó gần như không tan, đi qua rồi ra ngoài', 'Because it hardly dissolves and passes right through'), q('Ba nằm yên trong hạt rắn, không vào máu.', 'The Ba stays locked in the solid and never reaches the blood.'), true],
              [q('Vì acid dạ dày phá huỷ Ba²⁺', 'Because stomach acid destroys Ba²⁺'), q('Acid có làm một nguyên tố biến mất được không?', 'Can acid make an element vanish?')],
              [q('Vì tia X làm nó hết độc', 'Because X-rays make it harmless'), q('Bệnh nhân uống trước hay sau khi chụp?', 'Do they drink it before or after the X-ray?')]
            ],
            q('Nếu nhầm sang BaCO₃ thì nguy hiểm chết người, vì acid dạ dày hoà tan được muối ấy.', 'Mixing it up with BaCO₃ would be deadly, since stomach acid dissolves that salt.'),
            { svg: figP3, alt: q('Cốc BaSO₄ rồi ảnh X-quang có đường ruột trắng.', 'A cup of BaSO₄, then an X-ray with a white gut.') }),
          {
            id: 'c11su-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mọi nguyên tử S đều vào H₂SO₄. Nếu không hao hụt, 16 tấn S làm ra bao nhiêu tấn H₂SO₄? (S = 32, H₂SO₄ = 98)', 'Every S atom ends up in H₂SO₄. With nothing lost, how many tonnes of H₂SO₄ come from 16 tonnes of S? (S = 32, H₂SO₄ = 98)'),
            figure: { svg: figP4, alt: q('16 tấn S thành H₂SO₄ chưa biết.', '16 tonnes of S become an unknown amount of H₂SO₄.') },
            answer: 49, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 98, feedback: q('Đó là khi có 32 tấn S.', 'That is for 32 tonnes of S.') },
              { value: 16, feedback: q('S còn kéo thêm O và H vào. Khối lượng có tăng không?', 'S picks up O and H as well. Does the mass grow?') }
            ],
            wrongFeedback: q('Một nguyên tử S cho một phân tử acid.', 'One S atom gives one molecule of acid.'),
            hint: q('16 là một nửa của 32.', '16 is half of 32.'),
            explain: q('32 phần S cho 98 phần acid, nên 16 tấn cho một nửa của 98. Hai phần ba khối lượng acid là oxygen.', '32 parts of S give 98 of acid, so 16 tonnes give half of 98. Two thirds of the acid’s mass is oxygen.')
          },
          {
            id: 'c11su-p5', type: 'order', kind: 'predict',
            prompt: q('Thầy cô pha loãng H₂SO₄ đặc. Xếp các việc theo thứ tự an toàn.', 'A teacher dilutes concentrated H₂SO₄. Put the steps in a safe order.'),
            figure: { svg: figP5, alt: q('Cốc nước có đũa khuấy, bên cạnh là lọ acid.', 'A cup of water with a stirring rod beside a bottle of acid.') },
            items: [
              { text: q('Đeo kính và găng', 'Put on goggles and gloves') },
              { text: q('Đong nước cất vào cốc', 'Measure pure water into the cup') },
              { text: q('Rót acid thật chậm, khuấy đều', 'Add acid very slowly, stirring') },
              { text: q('Đợi nguội rồi đậy nắp, dán nhãn', 'Let it cool, then cap and label it') }
            ],
            wrongFeedback: q('Có hai việc phải xong trước khi mở lọ acid.', 'Two things must be done before the acid is opened.'),
            hint: q('Trong cốc phải có sẵn thứ gì để chia bớt nhiệt?', 'What must already be there to share the heat?'),
            explain: q('Đậy nắp khi còn nóng thì khí bên trong có thể đẩy bật nắp. Nhãn thì không bao giờ được bỏ, vì acid trông y như nước.', 'Capped while hot, it may blow its lid. And never skip the label, since the acid looks just like water.')
          },
          mc('c11su-p6', 'compute',
            q('Cho BaCl₂ dư vào một mẫu nước thải, thu được 4,66 g BaSO₄. Trong mẫu có bao nhiêu gam SO₄²⁻? (BaSO₄ = 233, SO₄²⁻ = 96)', 'Excess BaCl₂ added to a wastewater sample gives 4.66 g of BaSO₄. How many grams of SO₄²⁻ were in it? (BaSO₄ = 233, SO₄²⁻ = 96)'),
            [
              [q('1,92 g', '1.92 g'), q('Có 0,02 mol, mỗi mol nặng 96 g.', 'There is 0.02 mol, at 96 g each.'), true],
              [q('2,74 g', '2.74 g'), q('Đó là phần của Ba trong bột trắng.', 'That is the Ba share of the powder.')],
              [q('4,66 g', '4.66 g'), q('Bột trắng còn chứa cả Ba nữa.', 'The powder holds Ba as well.')],
              [q('0,02 g', '0.02 g'), q('0,02 là số mol. Còn phải đổi ra gam.', '0.02 is moles. It must still become grams.')]
            ],
            q('Bột trắng cân được, ion thì không. Hoá học hay đo thứ khó thấy qua thứ dễ cân như vậy.', 'You can weigh a powder but not an ion. Chemists often measure the unseen through something easy to weigh.'),
            { svg: figP6, alt: q('Bột BaSO₄ trong cốc, hỏi khối lượng SO₄²⁻.', 'BaSO₄ in a cup; find the mass of SO₄²⁻.') })
        ]
      },
      apply: {
        intro: q('Gói mơ khô, bãi tháo máy cũ, ống khói nhà máy: sulfur có mặt ở cả ba.', 'A bag of dried apricots, a scrapyard, a factory chimney: sulfur has a part in all three.'),
        questions: [
          mc('c11su-a1', 'real-world',
            q('Hai gói mơ khô: một gói màu cam tươi, nhãn ghi “E220 (SO₂)”; một gói nâu sẫm, không ghi. SO₂ được cho vào để làm gì?', 'Two bags of dried apricots: one bright orange and labelled “E220 (SO₂)”, one dark brown without it. What is the SO₂ for?'),
            [
              [q('Giữ màu và ngăn nấm mốc', 'To keep the colour and stop mould'), q('Nó cản phản ứng hoá nâu và ức chế vi sinh vật.', 'It blocks browning and holds microbes back.'), true],
              [q('Làm mơ ngọt hơn', 'To make them sweeter'), q('SO₂ có vị ngọt không, hay hắc?', 'Is SO₂ sweet, or sharp?')],
              [q('Nhuộm mơ thành màu cam', 'To dye them orange'), q('SO₂ là khí không màu. Nhuộm bằng gì được?', 'SO₂ is colourless. What would it dye with?')],
              [q('Làm mơ khô nhanh hơn dưới nắng', 'To make them dry faster in the sun'), q('Hai gói đều khô cả. Khác nhau ở đâu?', 'Both bags are dry. What differs?')]
            ],
            q('Lượng nhỏ thì phần lớn mọi người ăn được, nhưng người hen suyễn có thể khó thở. Vì vậy luật buộc ghi trên nhãn.', 'Small amounts suit most people, but it can trigger asthma. That is why the label must say so.'),
            { svg: figA1, alt: q('Mơ khô màu cam và nhãn E220.', 'Orange dried apricots and an E220 label.') }),
          mc('c11su-a2', 'connect',
            q('Người thu mua máy cũ tháo hết ốc vít thành từng bộ đem đi, bỏ lại cái khung trơ. H₂SO₄ đặc với đường cũng vậy. “Khung trơ” là gì?', 'A scrap dealer strips the nuts and bolts from old machines in matched sets and leaves the bare frame. Concentrated H₂SO₄ does that to sugar. What is the “frame”?'),
            [
              [q('Hơi nước', 'Steam'), q('Đó là những bộ ốc vít được mang đi.', 'That is the matched sets carried off.')],
              [q('Khí SO₂', 'SO₂ gas'), q('Khí này sinh ra từ acid, không phải từ khung.', 'This gas comes from the acid, not the frame.')],
              [q('Phân tử acid', 'The acid molecule'), q('Nó giống người thu mua hơn.', 'That is more like the dealer.')],
              [q('Khối than đen', 'The lump of black charcoal'), q('H và O bị lấy đi theo bộ 2 và 1, carbon ở lại.', 'H and O leave in sets of 2 and 1; carbon stays.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ốc vít có thể lắp lại, còn trộn than với nước thì không thành đường.', 'The picture breaks at one point: nuts and bolts can go back, but charcoal and water do not make sugar.'),
            { svg: figA2, alt: q('Máy có ốc vít, sau đó chỉ còn khung.', 'A machine with bolts, then only its frame.') }),
          {
            id: 'c11su-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà máy điện đốt than có lẫn lưu huỳnh. Trước khi thả khói, họ phun bột đá vôi CaCO₃ trộn nước vào ống khói. Con giải thích vì sao nên làm vậy.', 'A power plant burns coal that contains sulfur. Before releasing the smoke, they spray it with powdered limestone, CaCO₃, in water. Explain why this is worth doing.'),
            figure: { svg: figA3, alt: q('Phun CaCO₃ vào ống khói, SO₂ giảm.', 'CaCO₃ sprayed into a chimney; SO₂ goes down.') },
            points: [
              q('Lưu huỳnh trong than cháy thành khí SO₂.', 'Sulfur in the coal burns to SO₂.'),
              q('SO₂ thoát ra sẽ gây mưa acid và khó thở.', 'If released, SO₂ causes acid rain and hurts the lungs.'),
              q('Đá vôi phản ứng với SO₂ và giữ nó lại thành chất rắn.', 'Limestone reacts with SO₂ and traps it as a solid.')
            ],
            model: q('Lưu huỳnh trong than cháy thành SO₂. Nếu thoát ra, khí này gây mưa acid và làm người ta khó thở. Đá vôi phản ứng với SO₂, giữ nó lại thành chất rắn, nên khói ra sạch hơn. Chất rắn ấy còn làm được thạch cao.', 'Sulfur in the coal burns to SO₂. If released, it causes acid rain and hurts people’s lungs. Limestone reacts with SO₂ and traps it as a solid, so cleaner smoke comes out. That solid can even be made into plaster.'),
            explain: q('Nhiều tấm thạch cao trên trần nhà được làm từ khói nhà máy điện theo cách này.', 'Many plasterboard ceilings are made from power plant smoke in just this way.')
          }
        ],
        mission: q('Tìm chữ “sulfate”, “sulfite” hoặc “E220” trên nhãn đồ ăn, dầu gội, phân bón ở nhà. Ghi lại ba món và đoán nó dùng để làm gì.', 'Look for “sulfate”, “sulfite” or “E220” on food, shampoo and fertiliser labels at home. Note three and guess what it is for.')
      },
      review: {
        cards: [
          { id: 'c11su-r1', front: q('H₂SO₄ loãng khác đặc ở điểm nào?', 'How do dilute and concentrated H₂SO₄ differ?'), back: q('Loãng: H⁺ làm việc. Đặc: cả phân tử lấy electron và giật nước.', 'Dilute: H⁺ does the work. Concentrated: the molecule takes electrons and water.') },
          { id: 'c11su-r2', front: q('Pha loãng H₂SO₄ thế nào cho an toàn?', 'How do you dilute H₂SO₄ safely?'), back: q('Rót từ từ acid vào nước, khuấy đều. Không làm ngược lại.', 'Pour acid slowly into water, stirring. Never the reverse.') },
          { id: 'c11su-r3', front: q('Nhận ra ion sulfate bằng gì?', 'How do you test for sulfate?'), back: q('Dung dịch chứa Ba²⁺: có bột trắng BaSO₄.', 'With Ba²⁺: white BaSO₄ appears.') },
          { id: 'c11su-r4', front: q('Ba bước làm H₂SO₄ trong nhà máy?', 'Three steps to make H₂SO₄ in a factory?'), back: q('S thành SO₂, SO₂ thành SO₃, SO₃ thành H₂SO₄.', 'S to SO₂, SO₂ to SO₃, SO₃ to H₂SO₄.') },
          { id: 'c11su-r5', front: q('Vì sao SO₂ gây hại?', 'Why is SO₂ harmful?'), back: q('Nó làm khó thở và gây mưa acid.', 'It hurts the lungs and causes acid rain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

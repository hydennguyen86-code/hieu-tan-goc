/* Lesson: c11-alcohol — Alcohol: liên kết hydrogen, bậc, oxi hoá, lên men (Hoá học 11, Chương 5, Bài 20). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-alcohol/alcohol-lab'].model, D = M.draw;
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
  function bottle(x, y, c) { return '<path d="M' + (x - 10) + ',' + y + ' H' + (x + 10) + ' V' + (y + 22) + ' L' + (x + 24) + ',' + (y + 38) + ' V' + (y + 92) + ' H' + (x - 24) + ' V' + (y + 38) + ' L' + (x - 10) + ',' + (y + 22) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function zig(x, y, n, c) { var d = 'M' + x + ',' + y; for (var i = 1; i < n; i += 1) d += ' L' + (x + i * 20) + ',' + (y + (i % 2 ? -14 : 0)); return path(d, c || INK, 6); }
  function germ(x, y) { return dot(x, y, 17, '#86efac') + path('M' + (x - 26) + ',' + y + ' H' + (x - 18) + ' M' + (x + 18) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y - 18) + ' M' + x + ',' + (y + 18) + ' V' + (y + 26), '#15803d', 5); }

  var figHook = card(bottle(80, 14, '#bae6fd') + big(80, 88, '70', INK, 26) + bottle(210, 14, '#e0f2fe') + big(210, 88, '96', INK, 26) + germ(326, 60), 120);

  /* learning part 1 */
  var figWhat = card(zig(50, 72, 4) + path('M110,58 L132,66', INK, 6) + big(166, 78, 'OH', RED, 30) + path('M220,16 V104', '#94a3b8', 3) + big(306, 70, 'C₂H₅OH', INK, 28), 118);
  var figBond = card(big(84, 50, 'C₂H₅OH', INK, 26) + big(228, 50, '78 °C', RED, 28) + tile(290, 26, 86, 28, '#fecaca') + big(84, 104, 'C₃H₈', INK, 26) + big(228, 104, '−42 °C', BLUE, 28) + tile(290, 80, 22, 28, '#bfdbfe'), 126);
  function deg(x, n) { return [[-34, 0], [0, 36], [34, 0]].slice(0, n).map(function (d) { return path('M' + x + ',62 L' + (x + d[0]) + ',' + (62 + d[1]), INK, 5) + dot(x + d[0], 62 + d[1], 9, '#334155'); }).join('') + path('M' + x + ',62 V34', RED, 5) + dot(x, 62, 12, '#f97316') + dot(x, 28, 10, '#dc2626'); }
  var figDeg = card(deg(72, 1) + deg(200, 2) + deg(328, 3), 118);

  /* learning part 2 */
  var figNa = card(big(92, 64, 'C₂H₅O–H', INK, 26) + go(162, 54, 208, 54, INK) + big(284, 64, 'C₂H₅O–Na', INK, 24) + [[350, 24], [366, 38], [372, 18]].map(function (p) { return dot(p[0], p[1], 6, '#e0f2fe'); }).join(''), 94);
  var figWater = card(big(80, 70, 'C₂H₅OH', INK, 26) + go(140, 50, 184, 34, '#b45309') + go(140, 74, 184, 92, '#b45309') + big(292, 40, 'C₂H₅OC₂H₅', GREEN, 25) + big(292, 106, 'CH₂=CH₂', GREEN, 25), 124);
  var figOx = card([['CH₂OH', 'CHO'], ['CHOH', 'CO']].map(function (r, i) { return big(94, 46 + i * 50, r[0], INK, 26) + go(156, 37 + i * 50, 212, 37 + i * 50, '#1e293b') + big(276, 46 + i * 50, r[1], GREEN, 26); }).join(''), 116);

  /* learning part 3 */
  var figYeast = card(big(76, 66, 'C₆H₁₂O₆', INK, 24) + go(140, 56, 186, 56, '#a16207') + big(276, 44, '2 C₂H₅OH', GREEN, 25) + big(276, 90, '2 CO₂', INK, 25), 108);
  var figBlind = card(big(70, 70, 'CH₃OH', RED, 26) + go(126, 60, 172, 60, INK) + '<path d="M196,60 Q246,16 296,60 Q246,104 196,60 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + dot(246, 60, 18, '#334155') + path('M204,102 L288,18', RED, 7) + '<path d="M344,20 L380,92 H308 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>', 118);

  /* questions */
  var figC1 = card([1, 8, 2, 3].map(function (n, i) { var x = 24 + [0, 60, 232, 306][i], d = 'M' + (x + 14) + ',50 L' + (x + 14) + ',50'; for (var k = 1; k < n; k += 1) d += ' L' + (x + 14 + k * 17) + ',' + (k % 2 ? 38 : 50); return path(d, INK, 5) + dot(x + 14, 50, 8, '#dc2626'); }).join('') + '<rect x="20" y="74" width="360" height="30" fill="#bae6fd"/>', 114);
  var figC2 = card([[60, '#bae6fd', 6], [230, '#fef3c7', 3]].map(function (r) { var s = tile(r[0], 24, 90, 82, r[1]) + dot(r[0] + 45, 40, 10, '#94a3b8'); for (var i = 0; i < r[2]; i += 1) s += dot(r[0] + 16 + i * 12, 60 + (i % 2) * 20, 5, '#fff'); return s; }).join('') + big(362, 82, '?', RED, 46), 120);
  var figP1 = card(bottle(70, 12, '#fcd34d') + go(112, 62, 160, 62, INK) + tile(182, 52, 76, 48, '#cbd5e1') + [200, 220, 240].map(function (x) { return path('M' + x + ',44 Q' + (x - 8) + ',34 ' + x + ',26 Q' + (x + 8) + ',18 ' + x + ',10', '#94a3b8', 4); }).join('') + big(326, 86, '?', RED, 50), 118);
  var figP2 = card('<path d="M60,40 H140 Q156,72 134,106 H66 Q44,72 60,40 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M170,28 L144,44 M176,58 H156', '#60a5fa', 5) + big(212, 66, 'O₂', BLUE, 28) + go(244, 58, 290, 58, INK) + big(336, 78, '?', RED, 50), 118);
  var figP3 = card(path('M60,30 V94', INK, 6) + [30, 62, 94].map(function (y) { return dot(60, y, 9, '#334155') + path('M69,' + y + ' H104', INK, 5) + dot(110, y, 9, '#dc2626'); }).join('') + dot(170, 46, 20, '#38bdf8') + path('M120,34 L150,42 M120,60 L150,50', '#94a3b8', 4) + path('M216,16 V108', '#94a3b8', 3) + zig(250, 70, 2) + dot(278, 52, 9, '#dc2626') + dot(344, 60, 20, '#38bdf8'), 122);
  var figP4 = card(tile(28, 32, 90, 60, '#fff') + big(73, 71, '18 g', INK, 24) + go(124, 62, 172, 62, '#a16207') + bottle(220, 14, '#dcfce7') + big(312, 78, '? g', RED, 38), 120);
  var figP5 = card(tile(150, 50, 64, 50, '#fb923c') + path('M182,50 V26 H242 V60', INK, 6) + dot(242, 78, 6, '#38bdf8') + '<path d="M50,38 H110 Q124,70 106,102 H54 Q36,70 50,38 Z" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + path('M42,34 H118', INK, 7) + '<path d="M290,60 H372 L360,102 H302 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + [306, 322, 338, 354].map(function (x) { return dot(x, 54, 7, '#fef9c3'); }).join(''), 116);
  var figP6 = card(bottle(66, 12, '#bae6fd') + big(66, 86, '90', INK, 24) + big(118, 74, '+', INK, 30) + '<path d="M160,36 Q134,72 160,92 Q186,72 160,36 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + go(202, 64, 246, 64, INK) + bottle(290, 12, '#dbeafe') + big(290, 86, '70', INK, 24) + big(350, 80, '?', RED, 44), 118);
  var figA1 = card(tile(40, 38, 54, 66, '#fbbf24') + path('M94,52 H112 V88 H94', INK, 5) + '<rect x="40" y="26" width="54" height="16" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + go(134, 70, 180, 70, INK) + '<circle cx="222" cy="86" r="18" fill="none" stroke="' + INK + '" stroke-width="6"/><circle cx="302" cy="86" r="18" fill="none" stroke="' + INK + '" stroke-width="6"/>' + path('M222,86 L246,54 H288 L302,86 M288,54 L284,36 H270', '#dc2626', 6) + big(360, 78, '?', RED, 44), 118);
  function kid(x, c) { return dot(x, 34, 9, c) + path('M' + x + ',44 V68', c, 6); }
  var figA2 = card(kid(40, '#2563eb') + kid(66, '#94a3b8') + path('M40,52 H66', INK, 3) + [150, 176, 202, 228, 254, 280, 306, 332].map(function (x, i) { return kid(x, i ? '#94a3b8' : '#2563eb'); }).join('') + path('M150,52 H332', INK, 3) + '<rect x="20" y="78" width="66" height="26" fill="#bae6fd"/><rect x="130" y="78" width="222" height="26" fill="#bae6fd"/>', 114);
  var figA3 = card(bottle(66, 12, '#e0e7ff') + '<path d="M150,22 L190,98 H110 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(150, 86, '!', INK, 34) + go(208, 62, 254, 62, INK) + '<path d="M282,30 H340 L332,100 H290 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>' + path('M272,102 L352,24', RED, 7), 118);
  var figSummary = card(big(66, 62, 'R–OH', INK, 30) + go(114, 42, 160, 28, BLUE) + go(114, 62, 160, 82, '#1e293b') + big(232, 36, 'R–ONa', GREEN, 25) + big(232, 92, 'CHO, CO', GREEN, 25), 112);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-alcohol',
    version: 1,
    minutes: 40,
    summary: q('Thêm một nhóm OH, hydrocarbon bỗng hoà được vào nước và sôi muộn hơn hẳn. Con xem nhóm ấy phản ứng thế nào, và vì sao cồn vừa có ích vừa nguy hiểm.', 'Add one OH group and a hydrocarbon suddenly mixes with water and boils far later. See how that group reacts, and why alcohol is both useful and dangerous.'),
    terms: [q('alcohol', 'alcohol'), q('liên kết hydrogen', 'hydrogen bond'), q('bậc của alcohol', 'class of an alcohol'), q('lên men', 'fermentation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 20: Alcohol', 'Grade 11 chemistry: alcohols (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Fp0ribbcWbA' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Oxi hoá alcohol (tiếng Anh)', 'Oxidation of alcohols'), url: 'https://www.youtube.com/watch?v=K07VceUan0k' }
    ],
    steps: {
      hook: {
        scenario: q('Ở hiệu thuốc có cồn 70° và cồn 96°. Chai 96° nhiều ethanol hơn. Vậy mà để sát khuẩn tay, y tá lại chọn chai 70°.', 'A pharmacy sells 70° and 96° alcohol. The 96° bottle has more ethanol. Yet to disinfect hands, the nurse picks the 70° one.'),
        prompt: q('Vì sao loãng hơn lại diệt khuẩn tốt hơn?', 'Why does the weaker one kill germs better?'),
        figure: { svg: figHook, alt: q('Chai cồn 70 độ, chai cồn 96 độ và một vi khuẩn.', 'A 70 degree bottle, a 96 degree bottle and a germ.') },
        options: [
          { text: q('Vì nước tự nó giết vi khuẩn', 'Because water itself kills germs') },
          { text: q('Vì cồn 96° là cồn giả', 'Because 96° alcohol is fake') },
          { text: q('Vì có nước, cồn mới ngấm vào trong', 'Because water lets the alcohol soak in') }
        ],
        answer: 2,
        reveal: q('Cồn quá đặc làm lớp protein bên ngoài đông lại rất nhanh, như một lớp vỏ che phần bên trong, và cũng bay hơi mất sớm. Có thêm nước, cồn ngấm sâu và ở lại lâu hơn. Ethanol làm được vậy vì nó hoà vào nước theo mọi tỉ lệ.', 'Very strong alcohol sets the outer protein so fast that it shields the inside, and it evaporates too soon. With water, it soaks deeper and stays longer. Ethanol can do this because it mixes with water in any proportion.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-alcohol/alcohol-lab',
        tasks: [
          { id: 'c11al-t1', auto: true, text: q('Mở Qua ống CuO nóng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Over hot CuO. Get 4 cases right on the first guess.') },
          { id: 'c11al-t2', auto: true, text: q('Mở Alcohol gặp ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who alcohol meets. Get 4 cases right on the first guess.') },
          { id: 'c11al-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao phải đếm H trên C mang OH?', 'Answer for yourself, then tick: why count the H on the C with OH?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một nhóm đổi cả phân tử', 'One group changes the molecule'),
            items: [
              { svg: figWhat, alt: q('Mạch carbon mang nhóm OH; ví dụ C₂H₅OH.', 'A carbon chain with an OH group; for example C₂H₅OH.'), text: q('**Alcohol** có nhóm OH gắn vào C no, tức C chỉ có nối đơn. Ethanol C₂H₅OH là cồn trong đời sống.', 'An **alcohol** has OH on a saturated C, one with only single bonds. Ethanol, C₂H₅OH, is everyday alcohol.') },
              { svg: figBond, alt: q('C₂H₅OH sôi ở 78 độ, C₃H₈ sôi ở âm 42 độ.', 'C₂H₅OH boils at 78 degrees, C₃H₈ at minus 42.'), text: q('Các nhóm OH hút nhau bằng **liên kết hydrogen**. Ethanol sôi ở 78 °C, propane nặng gần bằng lại sôi ở −42 °C.', 'OH groups attract by **hydrogen bonds**. Ethanol boils at 78 °C; propane, nearly as heavy, at −42 °C.') },
              { svg: figDeg, alt: q('C mang OH nối với một, hai, ba C khác.', 'The C with OH joined to one, two and three other C.'), text: q('**Bậc** của alcohol: C mang OH nối với mấy C khác thì là bậc mấy. Methanol cũng xếp bậc một.', 'An alcohol’s **class** is how many other C join the C holding OH. Methanol counts as first class too.') }
            ]
          },
          { type: 'check', question: mc('c11al-c1', 'predict',
            q('Rót bốn alcohol vào bốn cốc nước rồi khuấy. Chất nào vẫn tách thành lớp nổi rõ nhất?', 'Pour four alcohols into four glasses of water and stir. Which still floats as the clearest separate layer?'),
            [
              [q('Methanol, một C', 'Methanol, one C'), q('Mạch C ngắn hay dài thì giống dầu hơn?', 'Which is more like oil, a short or long C chain?')],
              [q('Octanol, tám C', 'Octanol, eight C'), q('Đuôi tám C giống dầu, lấn át đầu ưa nước.', 'Its eight-C tail is oil-like and outweighs the water-loving end.'), true],
              [q('Ethanol, hai C', 'Ethanol, two C'), q('Rượu bia có tách thành hai lớp không?', 'Does beer or wine separate into layers?')],
              [q('Propanol, ba C', 'Propanol, three C'), q('Nước rửa tay khô hay dùng chất này. Nó có tách lớp không?', 'Hand sanitiser often uses this. Does it separate?')]
            ],
            q('Mỗi phân tử có một đầu ưa nước và một đuôi kị nước. Đuôi càng dài thì càng khó tan.', 'Each molecule has a water-loving head and a water-hating tail. The longer the tail, the less it dissolves.'),
            { svg: figC1, alt: q('Bốn mạch dài ngắn khác nhau trên mặt nước.', 'Four chains of different lengths above water.') }) },
          {
            type: 'chain',
            title: q('Ba kiểu phản ứng', 'Three kinds of reaction'),
            items: [
              { svg: figNa, alt: q('H của OH được thay bằng Na, khí bay ra.', 'The H of OH is replaced by Na and gas leaves.'), text: q('Đứt O–H: sodium thay chỗ H và giải phóng khí hydrogen.', 'Breaking O–H: sodium takes the place of H and frees hydrogen gas.') },
              { svg: figWater, alt: q('Ethanol tách nước theo hai lối: ether hoặc ethylene.', 'Ethanol loses water two ways: ether or ethylene.'), text: q('Tách nước với H₂SO₄ đặc: ở khoảng 140 °C ra ether, ở khoảng 170 °C ra alkene.', 'Losing water with concentrated H₂SO₄: an ether at about 140 °C, an alkene at about 170 °C.') },
              { svg: figOx, alt: q('CH₂OH thành CHO, CHOH thành CO.', 'CH₂OH becomes CHO, CHOH becomes CO.'), text: q('Oxi hoá bằng CuO nóng: bậc một ra aldehyde, bậc hai ra ketone, bậc ba không phản ứng.', 'Oxidation by hot CuO: first class gives an aldehyde, second a ketone, third does not react.') }
            ]
          },
          { type: 'check', question: mc('c11al-c2', 'explain',
            q('Mẩu sodium chạy xèo xèo trong nước nhưng chỉ sủi bọt êm trong ethanol. Vì sao?', 'Sodium fizzes wildly in water but bubbles gently in ethanol. Why?'),
            [
              [q('Vì ethanol lạnh hơn nước', 'Because ethanol is colder than water'), q('Hai cốc để cùng phòng thì nhiệt độ ra sao?', 'In the same room, how do their temperatures compare?')],
              [q('Vì ethanol không có H nào', 'Because ethanol has no H'), q('Vậy bọt khí trong cốc ấy là gì?', 'Then what are the bubbles made of?')],
              [q('Vì H trong OH của ethanol khó tách hơn', 'Because the H in ethanol’s OH is harder to remove'), q('Nhóm C₂H₅ đẩy electron về phía O nên O giữ H chặt hơn.', 'C₂H₅ pushes electrons to O, so O holds H more tightly.'), true],
              [q('Vì sodium tan sẵn trong nước', 'Because sodium simply dissolves in water'), q('Tan thôi thì có sinh khí không?', 'Does mere dissolving make gas?')]
            ],
            q('Nhờ vậy, phòng thí nghiệm dùng alcohol để xử lí sodium thừa cho an toàn, không bao giờ đổ nước vào.', 'That is why labs use alcohol to deal with leftover sodium safely, and never pour water on it.'),
            { svg: figC2, alt: q('Cốc trái nhiều bọt, cốc phải ít bọt.', 'Many bubbles on the left, few on the right.') }) },
          {
            type: 'chain',
            title: q('Từ hạt gạo tới chất độc', 'From rice to poison'),
            items: [
              { svg: figYeast, alt: q('Glucose thành ethanol và CO₂.', 'Glucose becomes ethanol and CO₂.'), text: q('Nấm men biến glucose thành ethanol và CO₂. Đó là **lên men**, cách làm rượu và làm nở bột bánh.', 'Yeast turns glucose into ethanol and CO₂. This is **fermentation**, used for wine and for raising dough.') },
              { svg: figBlind, alt: q('CH₃OH gây mù mắt; biển cảnh báo.', 'CH₃OH causes blindness; a warning sign.'), text: q('Methanol trong cồn công nghiệp nhìn và ngửi rất giống ethanol, nhưng chỉ một lượng nhỏ đã có thể gây mù hoặc chết.', 'Methanol in industrial spirit looks and smells much like ethanol, but a small amount can blind or kill.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Nhiệt độ 140 và 170 °C chỉ là mốc cho ethanol. Thực tế cả hai sản phẩm lẫn nhau, chỉ khác phần nhiều hơn.', 'The marks 140 and 170 °C are for ethanol. In practice both products mix; only the larger share differs.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('R–OH thành R–ONa hoặc bị oxi hoá.', 'R–OH becomes R–ONa or is oxidised.') },
        keyPoints: [
          { svg: figBond, alt: q('Nhiệt độ sôi.', 'Boiling points.'), text: q('Liên kết hydrogen làm alcohol sôi muộn và dễ tan trong nước.', 'Hydrogen bonds make alcohols boil late and mix with water.') },
          { svg: figOx, alt: q('Oxi hoá.', 'Oxidation.'), text: q('Bậc của alcohol quyết định sản phẩm oxi hoá.', 'The class of an alcohol decides its oxidation product.') },
          { svg: figBlind, alt: q('Methanol độc.', 'Methanol is toxic.'), text: q('Methanol rất độc. Không uống cồn hay rượu không rõ nguồn.', 'Methanol is highly toxic. Never drink spirit of unknown origin.') }
        ],
        links: [
          { lesson: 'c11-haloalkane', note: q('Dẫn xuất halogen gặp kiềm trong nước ra alcohol.', 'Halogen derivatives with alkali in water give alcohols.') },
          { lesson: 'c11-unsaturated', note: q('Alkene cộng nước ra alcohol; tách nước thì đi ngược lại.', 'Alkenes add water to give alcohols; losing water goes back.') }
        ]
      },
      practice: {
        questions: [
          mc('c11al-p1', 'find-error',
            q('Có chai rượu không nhãn, nghi lẫn methanol. Tú nói: “Đun sôi một lúc cho methanol bay hết là uống được.” Tú sai ở đâu?', 'An unlabelled bottle of spirit may contain methanol. Tu says: “Boil it a while, the methanol leaves, and it is fit to drink.” What is wrong?'),
            [
              [q('Methanol không bao giờ bay hơi', 'Methanol never evaporates'), q('Methanol sôi ở khoảng 65 °C. Vậy nó có bay hơi không?', 'Methanol boils near 65 °C. So does it evaporate?')],
              [q('Đun lên thì methanol nặng thêm', 'Heating makes methanol heavier'), q('Đun nóng có đổi khối lượng phân tử không?', 'Does heating change the mass of a molecule?')],
              [q('Phải đun lâu gấp đôi mới đủ', 'It needs twice as long'), q('Đun thật lâu thì trong nồi còn lại gì?', 'After very long boiling, what is left in the pot?')],
              [q('Hai chất bay lẫn nhau nên không tách sạch', 'The two evaporate together, so it is never clean'), q('Phần còn lại vẫn có methanol, mà ít cũng đủ hại.', 'Some methanol stays behind, and a little is enough to harm.'), true]
            ],
            q('Hơi bay ra còn dễ cháy nữa. Rượu nghi có methanol thì chỉ có một cách: bỏ đi.', 'The vapour can catch fire too. For spirit that may hold methanol there is one choice: throw it out.'),
            { svg: figP1, alt: q('Chai không nhãn đổ vào nồi đang bốc hơi.', 'An unlabelled bottle poured into a steaming pot.') }),
          mc('c11al-p2', 'what-if',
            q('Hũ rượu nếp đang ngon. Nếu mở nắp để ngoài không khí ấm nhiều ngày thì hũ rượu sẽ ra sao?', 'A jar of rice wine tastes good. What if the lid is left off in warm air for many days?'),
            [
              [q('Rượu ngày càng đậm hơn', 'It gets stronger and stronger'), q('Ethanol và nước, chất nào bay hơi nhanh hơn?', 'Which evaporates faster, ethanol or water?')],
              [q('Rượu biến lại thành đường', 'It turns back into sugar'), q('Lên men có tự chạy ngược không?', 'Does fermentation run backwards by itself?')],
              [q('Rượu chua dần thành giấm', 'It slowly sours into vinegar'), q('Vi khuẩn dùng oxygen biến ethanol thành acid.', 'Bacteria use oxygen to turn ethanol into an acid.'), true],
              [q('Rượu giữ nguyên như cũ', 'It stays just the same'), q('Không khí mang gì vào trong hũ?', 'What does air bring into the jar?')]
            ],
            q('Đó cũng là cách làm giấm ăn. Muốn có rượu thì kín hơi, muốn có giấm thì cho thở.', 'That is also how vinegar is made. For wine, seal it; for vinegar, let it breathe.'),
            { svg: figP2, alt: q('Hũ rượu mở nắp, oxygen đi vào.', 'An open jar of wine with oxygen going in.') }),
          mc('c11al-p3', 'explain',
            q('Glycerol lắc với Cu(OH)₂ thì chất rắn tan, dung dịch xanh lam đậm. Ethanol thì không. Vì sao?', 'Shaken with glycerol, solid Cu(OH)₂ dissolves to a deep blue solution. With ethanol it does not. Why?'),
            [
              [q('Vì glycerol là acid mạnh', 'Because glycerol is a strong acid'), q('Glycerol có trong kem dưỡng da. Acid mạnh có dùng thế được không?', 'Glycerol is in skin cream. Could a strong acid be?')],
              [q('Vì glycerol có các OH cạnh nhau cùng kẹp đồng', 'Because its neighbouring OH groups grip copper together'), q('Hai cái kẹp hai bên thì giữ được ion đồng.', 'Two grips, one each side, can hold a copper ion.'), true],
              [q('Vì glycerol có sẵn màu xanh', 'Because glycerol is already blue'), q('Siro glycerol ở hiệu thuốc màu gì?', 'What colour is pharmacy glycerol?')],
              [q('Vì ethanol không tan trong nước', 'Because ethanol does not dissolve in water'), q('Bia có tách lớp không?', 'Does beer separate into layers?')]
            ],
            q('Đây là phép thử cho chất có nhiều OH cạnh nhau. Dung dịch đường glucose cũng cho màu xanh lam đậm.', 'This is a test for neighbouring OH groups. Glucose solution gives the same deep blue.'),
            { svg: figP3, alt: q('Phân tử có ba OH kẹp ion đồng; phân tử một OH thì không.', 'A molecule with three OH grips a copper ion; one with a single OH does not.') }),
          {
            id: 'c11al-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cho 18 g glucose (180 g/mol) lên men hết. Thu được bao nhiêu gam ethanol (46 g/mol)?', '18 g of glucose (180 g/mol) ferments completely. How many grams of ethanol (46 g/mol) form?'),
            figure: { svg: figP4, alt: q('18 g glucose lên men, chưa biết khối lượng ethanol.', '18 g of glucose ferments; the mass of ethanol is unknown.') },
            answer: 9.2, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 4.6, feedback: q('Mỗi phân tử glucose cho mấy phân tử ethanol?', 'How many ethanol molecules come from each glucose?') },
              { value: 18, feedback: q('Có chất nào bay ra khỏi bình không?', 'Does anything leave the flask?') }
            ],
            wrongFeedback: q('Viết phương trình lên men, rồi đổi glucose sang mol.', 'Write the fermentation equation, then change glucose to moles.'),
            hint: q('Glucose có sáu C, mỗi ethanol có hai C, mỗi CO₂ có một C.', 'Glucose has six C, each ethanol two, each CO₂ one.'),
            explain: q('18 : 180 = 0,1 mol, cho 0,2 mol ethanol, tức 0,2 × 46 = 9,2 g. Gần một nửa khối lượng đường bay đi thành CO₂.', '18 : 180 = 0.1 mol gives 0.2 mol of ethanol, or 0.2 × 46 = 9.2 g. Nearly half the sugar’s mass floats away as CO₂.')
          },
          {
            id: 'c11al-p5', type: 'order', kind: 'predict',
            prompt: q('Làng nghề làm cồn từ gạo. Xếp các bước theo đúng thứ tự.', 'A craft village makes alcohol from rice. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Hũ đậy kín, nồi chưng cất, bát cơm.', 'A sealed jar, a still, a bowl of rice.') },
            items: [
              { text: q('Nấu chín gạo', 'Cook the rice') },
              { text: q('Để nguội rồi rắc men', 'Let it cool, then sprinkle yeast') },
              { text: q('Ủ kín nhiều ngày', 'Keep it sealed for days') },
              { text: q('Chưng cất lấy cồn', 'Distil off the alcohol') }
            ],
            wrongFeedback: q('Men là sinh vật sống. Gặp cơm đang nóng thì nó ra sao?', 'Yeast is alive. What happens to it on hot rice?'),
            hint: q('Chưng cất chỉ tách cồn đã có, không tạo ra cồn mới.', 'Distilling only separates alcohol already there; it makes none.'),
            explain: q('Nấu chín giúp tinh bột dễ bị cắt thành đường. Để nguội giữ cho men sống. Ủ kín để men làm ra cồn.', 'Cooking makes starch easy to cut into sugar. Cooling keeps the yeast alive. Sealing lets it make alcohol.')
          },
          mc('c11al-p6', 'compute',
            q('Độ cồn là số mL ethanol trong 100 mL. Có 700 mL cồn 90°, thêm nước đến khi được bao nhiêu mL thì còn 70°?', 'Degrees mean mL of ethanol per 100 mL. You have 700 mL of 90° alcohol. To what total volume must you add water to reach 70°?'),
            [
              [q('900 mL', '900 mL'), q('630 mL ethanol chia cho 0,7.', '630 mL of ethanol divided by 0.7.'), true],
              [q('630 mL', '630 mL'), q('Đó là riêng ethanol. Đã tính cả nước chưa?', 'That is ethanol alone. Did you count the water?')],
              [q('720 mL', '720 mL'), q('Bớt 20 độ có phải là thêm 20 mL nước không?', 'Does dropping 20 degrees mean adding 20 mL of water?')],
              [q('544 mL', '544 mL'), q('Thêm nước thì thể tích tăng hay giảm?', 'Does adding water raise or lower the volume?')]
            ],
            q('Lượng ethanol không đổi khi pha loãng. Giữ con số ấy cố định rồi tính phần còn lại.', 'The ethanol does not change on dilution. Hold that number fixed and work out the rest.'),
            { svg: figP6, alt: q('Cồn 90 độ thêm nước thành cồn 70 độ.', '90 degree alcohol plus water gives 70 degree alcohol.') })
        ]
      },
      apply: {
        intro: q('Bữa tiệc gia đình, hàng bạn nắm tay bên hồ, can cồn trong xưởng.', 'A family party, a line of friends by a pool, a can of spirit in a workshop.'),
        questions: [
          mc('c11al-a1', 'real-world',
            q('Chú con uống ba lon bia rồi định chạy xe máy về vì “thấy vẫn tỉnh”. Con nên khuyên chú làm gì?', 'Your uncle has drunk three cans of beer and wants to ride home because he “feels fine”. What should you urge him to do?'),
            [
              [q('Gửi xe lại, đi nhờ người không uống', 'Leave the bike; ride with someone sober'), q('Chỉ có thời gian mới làm cồn trong máu giảm đi.', 'Only time brings down the alcohol in the blood.'), true],
              [q('Uống cà phê đặc cho tỉnh rồi hãy chạy xe', 'Drink strong coffee to wake up, then ride'), q('Cà phê làm bớt buồn ngủ. Nó có làm mất cồn không?', 'Coffee fights sleepiness. Does it remove alcohol?')],
              [q('Rửa mặt nước lạnh rồi chạy', 'Wash his face in cold water and ride'), q('Cồn đang ở trên da hay trong máu?', 'Is the alcohol on the skin or in the blood?')],
              [q('Chạy chậm, chọn đường vắng', 'Ride slowly on quiet roads'), q('Phản xạ chậm có hết khi đi đường vắng không?', 'Do slow reflexes go away on a quiet road?')]
            ],
            q('Gan xử lí cồn với tốc độ gần như không đổi, cần nhiều giờ cho vài lon bia. Luật Việt Nam cấm lái xe khi có cồn trong máu.', 'The liver clears alcohol at a nearly fixed rate and needs hours for a few cans. Vietnamese law bans driving with alcohol in the blood.'),
            { svg: figA1, alt: q('Cốc bia, xe máy và dấu hỏi.', 'A mug of beer, a motorbike and a question mark.') }),
          mc('c11al-a2', 'connect',
            q('Một bạn mê bơi nắm tay kéo các bạn sợ nước xuống hồ. Kéo một bạn thì được, kéo bảy bạn thì không nổi. Trong phân tử alcohol, bạn mê bơi là phần nào?', 'One friend who loves swimming pulls friends who fear water into a pool. One is easy; seven is too many. In an alcohol molecule, which part is the swimmer?'),
            [
              [q('Nguyên tử C ở cuối mạch', 'The C at the far end'), q('Phần ấy giống dầu hay giống nước?', 'Is that part like oil or like water?')],
              [q('Các liên kết C–C', 'The C–C bonds'), q('Chúng nối các bạn nào với nhau?', 'Which friends do they link?')],
              [q('Các H gắn trên C', 'The H atoms on C'), q('Hexane đầy những H ấy. Nó có tan trong nước không?', 'Hexane is full of those H. Does it dissolve in water?')],
              [q('Phần –OH ở đầu mạch', 'The –OH end'), q('Nó nắm tay được với phân tử nước.', 'It can hold hands with water molecules.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn sợ nước thì trốn nước thật, còn đuôi C chỉ không được nước giữ lại.', 'The picture breaks at one point: scared friends really avoid water, while a C tail is merely not held by it.'),
            { svg: figA2, alt: q('Dãy hai bạn và dãy tám bạn bên hồ.', 'A line of two and a line of eight by a pool.') }),
          {
            id: 'c11al-a3', type: 'open', kind: 'explain',
            prompt: q('Trong xưởng có can cồn công nghiệp. Một người nói: “Cũng là cồn, pha loãng với nước là uống như rượu.” Con giải thích thế nào để họ dừng lại?', 'A workshop has a can of industrial spirit. Someone says: “Alcohol is alcohol; water it down and drink it like wine.” How do you explain so they stop?'),
            figure: { svg: figA3, alt: q('Chai cồn, biển cảnh báo, cái cốc bị gạch chéo.', 'A bottle of spirit, a warning sign and a crossed-out glass.') },
            points: [
              q('Cồn công nghiệp thường có methanol, nhìn và ngửi không phân biệt được.', 'Industrial spirit often holds methanol; sight and smell cannot tell.'),
              q('Cơ thể biến methanol thành chất độc gây mù, có thể chết.', 'The body turns methanol into poisons that blind and can kill.'),
              q('Pha loãng không làm mất methanol; lỡ uống phải đi viện ngay.', 'Dilution does not remove it; if drunk, go to hospital at once.')
            ],
            model: q('Cồn công nghiệp thường có methanol, nhìn và ngửi không phân biệt được. Cơ thể biến methanol thành chất độc gây mù, có thể chết. Pha nước chỉ làm loãng chứ không làm mất nó. Ai lỡ uống phải đi viện ngay, đừng chờ thấy mệt.', 'Industrial spirit often holds methanol, which sight and smell cannot tell. The body turns it into poisons that blind and can kill. Water only thins it, never removes it. Anyone who drank it must go to hospital at once, before feeling ill.'),
            explain: q('Triệu chứng thường đến muộn, sau nhiều giờ tới một ngày. Vì thế người uống dễ tưởng mình không sao.', 'Symptoms often come late, after many hours to a day. That is why drinkers wrongly think they are fine.')
          }
        ],
        mission: q('Nhỏ một giọt nước và một giọt cồn 70° lên mu bàn tay, xa bếp lửa. Giọt nào khô trước, chỗ nào mát hơn? Thử giải thích.', 'Put a drop of water and a drop of 70° alcohol on the back of your hand, away from flames. Which dries first, and which spot feels cooler? Explain.')
      },
      review: {
        cards: [
          { id: 'c11al-r1', front: q('Alcohol là gì?', 'What is an alcohol?'), back: q('Chất có nhóm OH gắn vào C no.', 'A substance with OH on a saturated C.') },
          { id: 'c11al-r2', front: q('Vì sao ethanol sôi muộn hơn propane nhiều?', 'Why does ethanol boil far later than propane?'), back: q('Các phân tử ethanol hút nhau bằng liên kết hydrogen.', 'Ethanol molecules attract each other by hydrogen bonds.') },
          { id: 'c11al-r3', front: q('Oxi hoá alcohol bậc một và bậc hai ra gì?', 'What do first- and second-class alcohols oxidise to?'), back: q('Bậc một ra aldehyde, bậc hai ra ketone.', 'First class gives an aldehyde, second a ketone.') },
          { id: 'c11al-r4', front: q('Nhận ra glycerol bằng gì?', 'How do you spot glycerol?'), back: q('Nó hoà tan Cu(OH)₂ thành dung dịch xanh lam đậm.', 'It dissolves Cu(OH)₂ to a deep blue solution.') },
          { id: 'c11al-r5', front: q('Vì sao methanol nguy hiểm?', 'Why is methanol dangerous?'), back: q('Cơ thể biến nó thành chất độc gây mù và chết.', 'The body turns it into poisons that blind and kill.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

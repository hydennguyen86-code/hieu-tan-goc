/* Lesson: b10-respiration — Hô hấp tế bào và lên men (Sinh học 10, Chương 4, Bài 14). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-respiration/mito-lab'].model, D = M.draw;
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
  var mito = M.mito, sugar = M.sugar;
  function row(x, y, n, c) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + i * 17, y, 9, c || '#f9a8d4'); return s; }
  function dough(x, h, c) { return '<path d="M' + (x - 50) + ',120 Q' + (x - 50) + ',' + (120 - h) + ' ' + x + ',' + (120 - h) + ' Q' + (x + 50) + ',' + (120 - h) + ' ' + (x + 50) + ',120 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 62) + ',122 H' + (x + 62), INK, 5) + (c || ''); }
  /** Inner membrane seen up close: three carriers and the ATP mill. */
  function sheet(y) { return '<rect x="14" y="' + y + '" width="372" height="26" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>'; }
  function pump(x, y, c) { return '<rect x="' + (x - 19) + '" y="' + (y - 8) + '" width="38" height="42" rx="10" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function mill(x, y) { return '<rect x="' + (x - 12) + '" y="' + (y - 6) + '" width="24" height="42" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x, y + 50, 21, '#86efac'); }

  var figHook = card(dough(90, 40) + go(160, 90, 216, 90, INK) + dough(302, 96, [[276, 90], [302, 62], [328, 92], [300, 98], [480, 54]].map(function (p) { return dot(p[0], p[1], 7, '#fff'); }).join('')) + big(188, 70, '1 h', RED, 24) + lab(90, 154, 'mới nhào', 'just kneaded') + lab(302, 154, 'đã ủ', 'rested'), 190);

  /* learning part 1 */
  var figAll = card(sugar(46, 50) + big(84, 59, '+', INK, 28) + big(124, 59, 'O₂', RED, 26) + go(156, 50, 196, 50, INK) + big(232, 59, 'CO₂', INK, 26) + big(276, 59, '+', INK, 28) + big(322, 59, 'H₂O', BLUE, 26) + path('M60,96 h50 v16 h50 v16 h50 v16 h50', ORANGE, 6) + lab(330, 112, 'từng bậc', 'in steps', ORANGE), 160);
  var figSplit = card(row(34, 60, 6) + go(142, 60, 186, 60, INK) + row(212, 36, 3) + row(212, 84, 3) + big(326, 68, '+ 2 ATP', RED, 26) + lab(200, 126, 'bào tương', 'cytosol'), 162);
  var figKrebs = card(mito(200, 76, 0.95, 1) + row(20, 76, 3) + go(76, 76, 124, 76, INK) + go(276, 60, 330, 30, INK) + big(352, 64, 'CO₂', INK, 25) + lab(200, 156, 'trong chất nền', 'in the matrix'), 192);

  /* learning part 2 */
  var figChain = card(sheet(72) + pump(70, 72) + pump(170, 72) + pump(270, 72) + path('M20,86 H350', '#eab308', 4) + go(70, 58, 70, 28, RED) + go(170, 58, 170, 28, RED) + go(270, 58, 270, 28, RED) + big(120, 42, 'H⁺', RED, 24) + big(220, 42, 'H⁺', RED, 24) + lab(200, 138, 'electron chạy qua', 'electrons run along', '#a16207'), 174);
  var figMill = card(sheet(66) + row(60, 22, 7, '#fca5a5') + row(68, 44, 6, '#fca5a5') + mill(250, 66) + go(250, 14, 250, 54, RED) + big(348, 128, 'ATP', ORANGE, 30) + big(302, 40, 'H⁺', RED, 25) + go(278, 118, 302, 118, ORANGE), 150);
  var figWater = card(big(56, 60, 'O₂', RED, 30) + big(96, 60, '+', INK, 28) + dot(134, 50, 10, '#fde047') + big(168, 60, '+', INK, 28) + big(210, 60, 'H⁺', RED, 30) + go(244, 50, 288, 50, INK) + big(334, 60, 'H₂O', BLUE, 30) + lab(134, 92, 'electron', 'an electron', '#a16207'), 128);

  /* learning part 3 */
  var figAlc = card(sugar(50, 60) + go(76, 60, 122, 60, INK) + lab(188, 60, 'cồn', 'alcohol') + big(248, 68, '+', INK, 28) + big(306, 68, 'CO₂', INK, 28) + lab(200, 122, 'nấm men: 2 ATP', 'yeast: 2 ATP', RED), 158);
  var figLac = card(sugar(60, 60) + go(88, 60, 152, 60, INK) + lab(230, 60, 'lactate', 'lactic acid') + lab(200, 122, 'cơ, vi khuẩn: 2 ATP', 'muscle, germs: 2 ATP', RED), 158);

  /* questions */
  function flask(x, open) { return '<path d="M' + (x - 14) + ',22 V52 L' + (x - 50) + ',116 H' + (x + 50) + ' L' + (x + 14) + ',52 V22" fill="#fef3c7" stroke="' + INK + '" stroke-width="3.5"/>' + (open ? '' : '<rect x="' + (x - 18) + '" y="10" width="36" height="16" rx="4" fill="#92400e"/>') + dot(x - 20, 100, 6, '#f59e0b') + dot(x + 4, 92, 6, '#f59e0b') + dot(x + 24, 104, 6, '#f59e0b'); }
  var figC1 = card(flask(90, true) + flask(300, false) + big(160, 50, 'O₂', RED, 26) + big(90, 144, 'A', INK, 26) + big(300, 144, 'B', INK, 26), 160);
  var figC2 = card(tile(24, 30, 76, 60, '#fde047') + tile(118, 30, 76, 60, '#fde047') + tile(212, 30, 76, 60, '#fde047') + dot(62, 60, 10, INK) + dot(156, 60, 10, INK) + dot(250, 60, 10, INK) + big(344, 62, 'O₂', RED, 30) + big(344, 92, '= 0', RED, 26) + lab(156, 120, 'xe chở electron', 'electron carriers'), 154);
  var figP1 = card(path('M60,120 C70,60 90,40 150,40 C210,40 236,80 236,120', '#f87171', 26) + path('M296,84 l12,-20 l10,24 l12,-20 l10,20', RED, 4) + lab(320, 124, 'hôm sau', 'next day', RED), 158);
  var figP2 = card(sheet(66) + pump(80, 66) + go(80, 52, 80, 18, RED) + '<rect x="176" y="62" width="26" height="34" fill="#f8fafc"/>' + go(189, 24, 189, 124, RED) + mill(300, 66) + big(130, 36, 'H⁺', RED, 24) + lab(120, 128, 'lỗ rò', 'a leak', RED), 162);
  var figP3 = card(mito(106, 72, 0.9, 2) + '<ellipse cx="300" cy="72" rx="86" ry="47" fill="#fed7aa" stroke="#c2410c" stroke-width="4"/><ellipse cx="300" cy="72" rx="72" ry="35" fill="#fff7ed" stroke="' + RED + '" stroke-width="6"/>' + lab(106, 146, 'màng gấp', 'folded', GREEN) + lab(300, 146, 'màng trơn', 'smooth'), 182);
  var figP4 = card(big(100, 50, '960 ATP', RED, 30) + big(100, 100, '960 ATP', RED, 30) + go(176, 40, 220, 40, INK) + go(176, 90, 220, 90, INK) + big(282, 50, '30', INK, 30) + big(282, 100, '?', INK, 30) + sugar(330, 40) + sugar(330, 90), 126);
  var figP5 = card([['A', 10, 0], ['B', 1, 1], ['C', 3, 1], ['D', 4, 0]].map(function (r, i) { var x = 57 + i * 95; return tile(14 + i * 95, 20, 86, 112, r[2] ? '#dcfce7' : '#f1f5f9') + big(x, 54, r[0], INK, 28) + big(x - 20, 88, String(r[1]), INK, 23) + sugar(x + 19, 80) + big(x, 122, r[2] ? 'O₂' : '0 O₂', r[2] ? GREEN : RED, 22); }).join(''), 152);
  var figP6 = card(row(30, 88, 6) + big(72, 56, '10 ×', INK, 28) + go(142, 66, 184, 66, INK) + big(240, 44, '20 CO₂', INK, 25) + big(240, 104, '? CO₂', RED, 25) + lab(336, 40, 'trước', 'before') + lab(336, 98, 'Krebs', 'in Krebs'), 134);
  function jar(x, c, t) { return '<rect x="' + (x - 42) + '" y="34" width="84" height="84" rx="10" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 38) + '" y="54" width="76" height="60" rx="7" fill="' + c + '"/><rect x="' + (x - 46) + '" y="22" width="92" height="16" rx="5" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var figA1 = card(jar(90, '#fff') + go(146, 76, 246, 76, INK) + jar(302, '#fef3c7') + big(196, 58, '8 h', RED, 26) + lab(90, 146, 'sữa lỏng', 'runny milk') + lab(302, 146, 'đặc và chua', 'thick, sour'), 182);
  var figA2 = card(path('M60,46 a30,30 0 1 0 0.1,0 M170,46 a30,30 0 1 0 0.1,0 M60,74 L96,34 H146 L170,74 M96,34 L118,74 H60', INK, 5) + tile(250, 40, 110, 64, '#e2e8f0') + path('M268,30 q8,-8 0,-18 M304,30 q8,-8 0,-18 M340,30 q8,-8 0,-18 M106,22 q6,-6 0,-14 M136,22 q6,-6 0,-14', RED, 4) + lab(114, 142, 'đạp xe', 'a cyclist') + lab(305, 142, 'động cơ', 'an engine'), 178);
  var figA3 = card('<rect x="14" y="92" width="372" height="64" fill="#a16207"/><rect x="14" y="66" width="372" height="28" fill="#60a5fa" fill-opacity="0.8"/>' + path('M120,140 V20 M120,56 q26,-34 54,-14 M120,44 q-26,-34 -54,-14', '#65a30d', 8) + path('M120,102 l-28,38 M120,102 l28,38 M120,108 V146', '#fef3c7', 6) + big(270, 46, 'O₂ = 0', RED, 28) + tile(196, 100, 176, 52, '#fff') + lab(284, 122, 'rễ ngập', 'flooded roots'), 172);
  var figSummary = card(mito(110, 70, 0.9, 0) + big(110, 146, '≈ 32 ATP', GREEN, 26) + sugar(280, 64) + go(304, 64, 340, 64, INK) + dot(360, 64, 10, '#f9a8d4') + big(310, 146, '2 ATP', RED, 26), 164);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-respiration',
    version: 1,
    minutes: 40,
    summary: q('Con kể được glucose bị bẻ qua những chặng nào, vì sao cần oxygen, và khi hết oxygen thì tế bào xoay xở ra sao.', 'Tell how glucose is taken apart stage by stage, why oxygen matters, and how cells cope without it.'),
    terms: [q('đường phân', 'glycolysis'), q('chu trình Krebs', 'Krebs cycle'), q('chuỗi truyền electron', 'electron transport chain'), q('lên men', 'fermentation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh học thú vị', verified: '2026-12-27', title: q('Phân giải và tổng hợp chất trong tế bào, Sinh học 10', 'Breaking down and building up in cells, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=LwFEGvjR4UU' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Hô hấp tế bào (tiếng Anh)', 'Cellular Respiration (Updated)'), url: 'https://www.youtube.com/watch?v=eJ9Zjc-jdys' }
    ],
    steps: {
      hook: {
        scenario: q('Bột bánh mì nhào xong nhỏ xíu. Đậy lại, để ấm một giờ, bột phồng gấp đôi và đầy lỗ bọt. Không ai bơm hơi vào cả.', 'Bread dough starts out small. Cover it, keep it warm for an hour, and it doubles in size, full of bubbles. Nobody pumped any air in.'),
        prompt: q('Bọt khí trong bột từ đâu ra?', 'Where do the bubbles come from?'),
        figure: { svg: figHook, alt: q('Bột mới nhào nhỏ; ủ 1 giờ thì phồng to, có bọt.', 'Fresh dough is small; after 1 hour it is big and bubbly.') },
        options: [
          { text: q('Không khí lọt vào từ bên ngoài', 'Air leaking in from outside') },
          { text: q('Nấm men ăn đường rồi nhả khí', 'Yeast eating sugar and giving off gas') },
          { text: q('Nước trong bột sôi lên', 'Water boiling in the dough') }
        ],
        answer: 1,
        reveal: q('Trong bột có hàng tỉ tế bào nấm men. Chúng bẻ đường ra để lấy ATP, còn khí CO₂ là thứ thừa bị thải đi. Khí kẹt trong bột dẻo nên bột phồng. Con cũng bẻ đường như chúng và cũng thở ra CO₂, nhưng con lấy được nhiều ATP hơn hẳn.', 'The dough holds billions of yeast cells. They take sugar apart to get ATP, and CO₂ is the waste. The gas is trapped in the stretchy dough, so it swells. You take sugar apart too, and breathe out CO₂, but you get far more ATP from it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-respiration/mito-lab',
        tasks: [
          { id: 'b10re-t1', auto: true, text: q('Mở Thu được bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much is gained? Get 4 cases right on the first guess.') },
          { id: 'b10re-t2', auto: true, text: q('Mở Việc này ở phòng nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which room is it in? Get 4 cases right on the first guess.') },
          { id: 'b10re-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao tế bào cơ tim chứa nhiều ti thể hơn hẳn tế bào da?', 'Answer for yourself, then tick: why do heart muscle cells hold far more mitochondria than skin cells?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tháo glucose từng bậc', 'Taking glucose apart in steps'),
            items: [
              { svg: figAll, alt: q('Glucose và O₂ thành CO₂ và H₂O, qua nhiều bậc thang.', 'Glucose and O₂ become CO₂ and H₂O down a flight of steps.'), text: q('Đốt đường trong lửa thì năng lượng bùng ra một lần. Tế bào tháo **từng bậc**, mỗi bậc giữ lại một ít.', 'Burning sugar releases all its energy in one burst. A cell goes **step by step**, saving a little each time.') },
              { svg: figSplit, alt: q('Glucose sáu carbon thành hai mảnh ba carbon, lãi 2 ATP.', 'Six-carbon glucose becomes two three-carbon pieces, gaining 2 ATP.'), text: q('**Đường phân**: ở bào tương, glucose bị bẻ thành hai pyruvate, lãi 2 ATP. Chặng này không cần oxygen.', '**Glycolysis**: in the cytosol glucose is split into two pyruvates, gaining 2 ATP. No oxygen is needed.') },
              { svg: figKrebs, alt: q('Mảnh ba carbon vào chất nền ti thể, CO₂ đi ra.', 'A three-carbon piece enters the matrix and CO₂ leaves.'), text: q('Pyruvate vào ti thể. Qua **chu trình Krebs**, carbon rời đi thành CO₂, còn electron được chất chở NADH mang đi.', 'Pyruvate enters the mitochondrion. In the **Krebs cycle** its carbon leaves as CO₂, and the carrier NADH takes the electrons.') }
            ]
          },
          { type: 'check', question: mc('b10re-c1', 'predict',
            q('Hai bình nước đường có số nấm men bằng nhau. Bình A sục khí oxygen, bình B bịt kín. Mọi tế bào cần lượng ATP như nhau. Đường ở bình nào cạn trước?', 'Two flasks of sugar water have equal yeast. Oxygen is bubbled through A; B is sealed. Every cell needs the same ATP. Which runs out of sugar first?'),
            [
              [q('Bình A, vì có oxygen thì nấm khoẻ hơn', 'Flask A, as oxygen makes yeast stronger'), q('Khoẻ hơn vì mỗi glucose cho nhiều hay ít ATP?', 'Stronger because each glucose gives more or less ATP?')],
              [q('Bình B, vì mỗi glucose cho quá ít', 'Flask B, as each gives so little'), q('Lời ít thì phải bẻ thật nhiều đường mới đủ sống.', 'With so little gained, it must split a lot of sugar to live.'), true],
              [q('Hai bình cạn cùng lúc', 'Both run out together'), q('Cùng cần một số ATP, nhưng mỗi glucose có cho như nhau không?', 'They need equal ATP, but does each glucose give the same?')],
              [q('Không bình nào cạn', 'Neither runs out'), q('Nấm men sống nhờ gì, nếu không dùng đường?', 'What would the yeast live on, if not sugar?')]
            ],
            q('Louis Pasteur thấy điều này hơn 150 năm trước. Thợ nấu rượu vì vậy luôn bịt kín thùng.', 'Louis Pasteur saw this more than 150 years ago. That is why brewers seal their tanks.'),
            { svg: figC1, alt: q('Bình A mở, có O₂; bình B đậy nút.', 'Flask A open with O₂; flask B stoppered.') }) },
          {
            type: 'chain',
            title: q('Cối xay ATP ở màng trong', 'The ATP mill in the inner membrane'),
            items: [
              { svg: figChain, alt: q('Electron chạy dọc màng, H⁺ bị bơm lên.', 'Electrons run along the membrane; H⁺ is pumped up.'), text: q('**Chuỗi truyền electron**: electron chuyền tay qua các protein, năng lượng của chúng dùng để bơm H⁺ sang một bên màng.', '**Electron transport chain**: proteins pass electrons along and use their energy to pump H⁺ to one side of the membrane.') },
              { svg: figMill, alt: q('H⁺ dồn phía trên, chảy qua cối xay làm ra ATP.', 'H⁺ crowds above and flows through a mill that makes ATP.'), text: q('H⁺ dồn đông thì chảy về qua một “cối xay” protein. Cối quay và ép ra ATP, như nước hồ quay tuabin.', 'Crowded H⁺ flows back through a protein “mill”. The mill turns and presses out ATP, like a dam turning a turbine.') },
              { svg: figWater, alt: q('O₂ nhận electron và H⁺ thành H₂O.', 'O₂ takes electrons and H⁺ to form H₂O.'), text: q('**Oxygen** đứng cuối chuỗi, nhận electron đã cạn năng lượng rồi thành nước. Con hít thở chính là vì chỗ đứng này.', '**Oxygen** stands at the end, takes the spent electrons and becomes water. This place in the line is why you breathe.') }
            ]
          },
          { type: 'check', question: mc('b10re-c2', 'explain',
            q('Chu trình Krebs không hề dùng oxygen. Vậy mà hết oxygen thì nó cũng dừng. Vì sao?', 'The Krebs cycle never uses oxygen itself. Yet without oxygen it stops too. Why?'),
            [
              [q('Vì hết oxygen thì ti thể vỡ ngay', 'Because mitochondria burst at once without oxygen'), q('Nín thở nửa phút, ti thể của con có vỡ không?', 'Do yours burst if you hold your breath for half a minute?')],
              [q('Vì CO₂ không còn được làm ra để chạy chu trình', 'Because there is no CO₂ left to run the cycle'), q('CO₂ là nguyên liệu hay là chất thải của chu trình?', 'Is CO₂ a raw material of the cycle or its waste?')],
              [q('Vì các chất chở electron đã đầy, không chỗ dỡ', 'Because full carriers cannot unload'), q('Không ai nhận ở cuối thì cả hàng xe tắc lại.', 'With no one to receive at the end, the whole queue jams.'), true],
              [q('Vì glucose biến mất', 'Because the glucose vanishes'), q('Trong máu vẫn còn đường mà.', 'There is still sugar in the blood.')]
            ],
            q('Một chỗ tắc ở cuối làm đứng cả dây chuyền, giống kẹt xe từ trạm thu phí.', 'One block at the end stops the whole line, like a traffic jam from a toll gate.'),
            { svg: figC2, alt: q('Các xe chở electron đều đầy; O₂ bằng 0.', 'All electron carriers are full; O₂ is 0.') }) },
          {
            type: 'chain',
            title: q('Hết oxygen thì lên men', 'No oxygen? Ferment'),
            items: [
              { svg: figAlc, alt: q('Đường thành cồn và CO₂, lãi 2 ATP.', 'Sugar becomes alcohol and CO₂, gaining 2 ATP.'), text: q('**Lên men rượu**: nấm men đổ electron vào mảnh đường, thành cồn và CO₂. Chất chở trống lại, đường phân chạy tiếp.', '**Alcoholic fermentation**: yeast dumps electrons on the sugar pieces, making alcohol and CO₂. The carriers are free, so glycolysis goes on.') },
              { svg: figLac, alt: q('Đường thành lactate, lãi 2 ATP.', 'Sugar becomes lactate, gaining 2 ATP.'), text: q('**Lên men lactic**: cơ lúc gắng sức và một số vi khuẩn đổ electron vào pyruvate, thành lactate. Không có khí bay ra.', '**Lactic fermentation**: hard-working muscle and some bacteria dump electrons on pyruvate, making lactate. No gas comes off.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Con số 32 là ước tính. Tuỳ tế bào, mỗi glucose cho khoảng 30 tới 32 ATP; sách cũ ghi 36 hoặc 38.', 'The figure 32 is an estimate. Depending on the cell it is 30 to 32 ATP per glucose; older books say 36 or 38.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Có ti thể và oxygen: khoảng 32 ATP; lên men: 2 ATP.', 'With mitochondria and oxygen: about 32 ATP; fermenting: 2 ATP.') },
        keyPoints: [
          { svg: figSplit, alt: q('Bẻ đôi glucose.', 'Glucose split in two.'), text: q('Đường phân ở bào tương, lãi 2 ATP.', 'Glycolysis: in the cytosol, gains 2 ATP.') },
          { svg: figMill, alt: q('Cối xay ATP.', 'The ATP mill.'), text: q('Dòng H⁺ quay cối, ra nhiều ATP nhất.', 'A flow of H⁺ turns the mill: the most ATP.') },
          { svg: figWater, alt: q('O₂ thành nước.', 'O₂ becomes water.'), text: q('Oxygen đứng cuối nhận electron.', 'Oxygen stands last and takes electrons.') }
        ],
        links: [
          { lesson: 'b10-enzyme', note: q('Mỗi bậc tháo glucose có một enzyme riêng lo.', 'Each step of taking glucose apart has its own enzyme.') },
          { lesson: 'b10-membrane', note: q('Bơm H⁺ ngược dốc rồi để nó chảy về: màng làm cả hai việc.', 'H⁺ is pumped uphill, then flows back: the membrane does both.') },
          { lesson: 'b7-respiration', note: q('Lớp 7 con biết nguyên liệu và sản phẩm; nay mở máy ra xem bên trong.', 'In grade 7 you met what goes in and out; now you look inside the machine.') }
        ]
      },
      practice: {
        questions: [
          mc('b10re-p1', 'find-error',
            q('Chạy đua hôm qua, hôm nay chân Nam đau ê ẩm. Nam nói: “Tại lactate còn đọng trong cơ.” Nam sai ở đâu?', 'Nam raced yesterday and today his legs ache. He says: “It is lactate still stuck in my muscles.” What is wrong?'),
            [
              [q('Cơ người không bao giờ làm ra lactate', 'Human muscle never makes lactate'), q('Khi gắng sức, thiếu oxygen, cơ xoay xở thế nào?', 'How does muscle cope in hard work, short of oxygen?')],
              [q('Đau là do cơ còn đọng cồn', 'It is alcohol stuck in the muscle that hurts'), q('Loại tế bào nào lên men ra cồn, cơ hay nấm men?', 'Which cells ferment to alcohol, muscle or yeast?')],
              [q('Lactate chỉ có trong sữa nên không thể có ở chân', 'Lactate is found just in milk, so it cannot be in legs'), q('Vi khuẩn và cơ có chung một kiểu lên men mà.', 'Bacteria and muscle share one kind of fermentation.')],
              [q('Lactate đã hết từ lâu; sợi cơ bị rách nhẹ', 'Lactate is long gone; fibres have small tears'), q('Khoảng một giờ là gan dọn xong lactate. Sợi cơ thì cần vài ngày để lành.', 'The liver clears lactate in about an hour. Muscle fibres take days to heal.'), true]
            ],
            q('Vì vậy lần đầu tập nặng thì đau, tập quen thì cơ khoẻ lên và bớt đau.', 'So the first hard session hurts; with practice muscles grow stronger and ache less.'),
            { svg: figP1, alt: q('Cơ chân, hôm sau vẫn đau.', 'A leg muscle, still sore the next day.') }),
          mc('b10re-p2', 'what-if',
            q('Một chất làm màng trong ti thể bị rò, H⁺ chảy về mà không qua cối xay. Tế bào vẫn có đủ đường và oxygen. Chuyện gì xảy ra?', 'A substance makes the inner membrane leak, so H⁺ flows back without passing the mill. Sugar and oxygen are plentiful. What happens?'),
            [
              [q('Tế bào làm được nhiều ATP hơn vì H⁺ chảy nhanh hơn', 'The cell makes more ATP, since H⁺ flows faster'), q('H⁺ có đi qua chỗ làm ra ATP không?', 'Does the H⁺ pass the place where ATP is made?')],
              [q('Tế bào thôi dùng oxygen', 'The cell stops using oxygen'), q('Bơm có còn chạy không? Electron cuối cùng về đâu?', 'Are the pumps still running? Where do the electrons end up?')],
              [q('Đường cháy nhanh hơn nhưng chỉ thành nhiệt', 'Sugar is burnt faster but turns just to heat'), q('Nước hồ chảy qua chỗ vỡ thì tuabin đứng yên.', 'When water escapes through a crack, the turbine stands still.'), true],
              [q('Đường biến lại thành tinh bột', 'Sugar turns back to starch'), q('Tế bào người có làm tinh bột không?', 'Do human cells make starch?')]
            ],
            q('Mỡ nâu của em bé làm đúng như vậy để giữ ấm. Nhưng thuốc giảm cân kiểu này từng làm chết người vì nóng quá mức.', 'Babies’ brown fat does just this to stay warm. But slimming pills that worked this way have killed people by overheating.'),
            { svg: figP2, alt: q('H⁺ được bơm lên rồi chảy qua lỗ rò, không qua cối.', 'H⁺ is pumped up, then runs through a leak and misses the mill.') }),
          mc('b10re-p3', 'explain',
            q('Màng trong ti thể gấp thành rất nhiều nếp, còn màng ngoài thì trơn. Nếp gấp có ích gì?', 'The inner membrane of a mitochondrion has a great many folds, while the outer one is smooth. What good are the folds?'),
            [
              [q('Giúp ti thể cứng hơn, khó bị bóp méo', 'They make the mitochondrion stiffer and harder to squash'), q('Bộ phận nào lo việc giữ hình dạng tế bào?', 'Which part of a cell looks after its shape?')],
              [q('Có thêm chỗ gắn máy làm ATP', 'They give more room for ATP machines'), q('Diện tích lớn hơn trong cùng một thể tích, giống lông ruột.', 'More area in the same volume, just like the lining of the gut.'), true],
              [q('Giữ CO₂ lại lâu hơn để dùng dần', 'They hold CO₂ longer so it can be used slowly'), q('Tế bào người dùng hay thải CO₂?', 'Do human cells use CO₂ or throw it out?')],
              [q('Làm ti thể nhẹ đi', 'They make it lighter'), q('Thêm màng thì nhẹ đi hay nặng thêm?', 'Does more membrane weigh less or more?')]
            ],
            q('Ti thể ở cơ cánh ruồi có nếp dày đặc, vì ruồi vỗ cánh khoảng 200 lần mỗi giây.', 'Mitochondria in a fly’s wing muscle are packed with folds, as it beats its wings about 200 times a second.'),
            { svg: figP3, alt: q('Một ti thể màng trong gấp nếp; một hình màng trong trơn.', 'One mitochondrion with a folded inner membrane, one drawn with a smooth one.') }),
          {
            id: 'b10re-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào nấm men cần 960 ATP. Đủ oxygen thì nó dùng 30 glucose. Nếu hết oxygen, mỗi glucose chỉ lãi 2 ATP, nó phải dùng bao nhiêu glucose?', 'A yeast cell needs 960 ATP. With oxygen it uses 30 glucose. Without oxygen each glucose gains just 2 ATP. How many glucose must it use?'),
            figure: { svg: figP4, alt: q('960 ATP cần 30 glucose khi có oxygen; khi hết oxygen chưa biết.', '960 ATP takes 30 glucose with oxygen; without it is unknown.') },
            answer: 480, tolerance: 0, unit: q('glucose', 'glucose'),
            commonErrors: [
              { value: 1920, feedback: q('Con đã nhân. Mỗi glucose cho 2 ATP thì phải nhân hay chia?', 'You multiplied. If each gives 2 ATP, should you multiply or divide?') },
              { value: 30, feedback: q('Đó là lúc có oxygen. Hết oxygen thì mỗi cái lãi ít đi nhiều.', 'That is with oxygen. Without it each one gains far less.') }
            ],
            wrongFeedback: q('Lấy tổng ATP cần, chia cho ATP của mỗi glucose.', 'Take the total ATP and divide by the ATP from each glucose.'),
            hint: q('Cứ một glucose được 2 ATP. Có bao nhiêu nhóm 2 trong 960?', 'Each glucose gives 2 ATP. How many twos are in 960?'),
            explain: q('960 : 2 = 480, gấp 16 lần lúc có oxygen. Vì vậy lên men ngốn rất nhiều đường.', '960 : 2 = 480, which is 16 times as many as with oxygen. Fermenting eats up a great deal of sugar.')
          },
          {
            id: 'b10re-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn tế bào dùng số glucose như hình, có hoặc không có oxygen. Xếp theo lượng ATP thu được, nhiều nhất trước.', 'Four cells use the glucose shown, with or without oxygen. Order them by the ATP gained, most first.'),
            figure: { svg: figP5, alt: q('A: 10 glucose, không oxygen. B: 1 glucose, đủ oxygen. C: 3 glucose, đủ oxygen. D: 4 glucose, không oxygen.', 'A: 10 glucose, no oxygen. B: 1 glucose, with oxygen. C: 3 glucose, with oxygen. D: 4 glucose, no oxygen.') },
            items: [
              { text: q('Tế bào C', 'Cell C') },
              { text: q('Tế bào B', 'Cell B') },
              { text: q('Tế bào A', 'Cell A') },
              { text: q('Tế bào D', 'Cell D') }
            ],
            wrongFeedback: q('Đừng chỉ đếm glucose. Ô nào có O₂ thì mỗi cái lãi hơn nhiều.', 'Do not just count glucose. In a box with O₂ each one gains far more.'),
            hint: q('Tính từng ô: có O₂ thì nhân khoảng 32, không có thì nhân 2.', 'Work out each box: times about 32 with O₂, times 2 without.'),
            explain: q('Một glucose có oxygen còn hơn mười glucose không có oxygen.', 'One glucose with oxygen beats ten without it.')
          },
          mc('b10re-p6', 'compute',
            q('Tế bào đốt hết 10 glucose, mỗi glucose có 6 carbon. Trước chu trình Krebs đã nhả 20 CO₂. Chu trình Krebs nhả nốt bao nhiêu CO₂?', 'A cell burns 10 glucose completely, each with 6 carbons. Before the Krebs cycle, 20 CO₂ have left. How many CO₂ leave in the Krebs cycle?'),
            [
              [q('40', '40'), q('Mọi carbon cuối cùng đều ra thành CO₂.', 'Every carbon leaves as CO₂ in the end.'), true],
              [q('60', '60'), q('Đó là tổng cộng. Đã nhả trước bao nhiêu rồi?', 'That is the total. How many had left already?')],
              [q('30', '30'), q('Đếm carbon trong cả 10 glucose rồi mới trừ.', 'Count the carbons in all 10 glucose, then subtract.')],
              [q('0', '0'), q('Đốt hết thì còn carbon nào ở lại không?', 'If all is burnt, does any carbon stay?')]
            ],
            q('Khi con gầy đi, phần lớn mỡ rời cơ thể theo đường thở, dưới dạng CO₂.', 'When a person loses weight, most of the fat leaves through the lungs, as CO₂.'),
            { svg: figP6, alt: q('Mười glucose sáu carbon; 20 CO₂ ra trước, Krebs chưa biết.', 'Ten six-carbon glucose; 20 CO₂ leave before, the Krebs number is unknown.') })
        ]
      },
      apply: {
        intro: q('Hũ sữa chua, người đạp xe, ruộng ngô ngập nước: tế bào nào cũng đang tìm cách có ATP.', 'A jar of yoghurt, a cyclist, a flooded maize field: every cell is trying to get its ATP.'),
        questions: [
          mc('b10re-a1', 'real-world',
            q('Trộn một thìa sữa chua vào sữa ấm, đậy kín, ủ 8 giờ. Sữa đặc lại và chua. Chuyện gì đã xảy ra?', 'Stir a spoon of yoghurt into warm milk, cover it and keep it warm for 8 hours. It turns thick and sour. What happened?'),
            [
              [q('Vi khuẩn đổi đường sữa thành acid', 'Bacteria turned milk sugar into acid'), q('pH hạ xuống thì protein sữa mất dáng và dính vào nhau.', 'As pH falls, milk proteins lose their shape and stick together.'), true],
              [q('Nước trong sữa bay hơi hết nên sữa đặc lại', 'The water in the milk evaporated, so it got thick'), q('Hũ đậy kín thì nước bay đi đâu?', 'Where would water go in a closed jar?')],
              [q('Nấm men thở ra CO₂ làm sữa phồng', 'Yeast breathed out CO₂ and puffed up the milk'), q('Sữa chua ngon có nổi đầy bọt như bột bánh không?', 'Is good yoghurt full of bubbles like dough?')],
              [q('Thìa sữa chua chỉ làm sữa loãng có vị chua', 'The spoonful just flavours the runny milk'), q('Một thìa có đủ làm chua cả hũ, lại còn đặc không?', 'Could one spoon sour a whole jar, and thicken it too?')]
            ],
            q('Dưa muối chua cũng nhờ vi khuẩn lactic. Acid còn ngăn vi khuẩn gây thối.', 'Sour pickles also come from lactic bacteria. The acid keeps rotting germs away as well.'),
            { svg: figA1, alt: q('Hũ sữa lỏng, sau 8 giờ thành đặc và chua.', 'A jar of runny milk is thick and sour after 8 hours.') }),
          mc('b10re-a2', 'connect',
            q('Đạp xe nhanh 10 phút, người con nóng bừng và đổ mồ hôi. Động cơ xe máy chạy cũng nóng. Hai chuyện này giống nhau ở điểm nào?', 'Cycle hard for 10 minutes and you are hot and sweating. A motorbike engine runs hot too. What do the two share?'),
            [
              [q('Cả hai đều nóng vì ma sát với không khí', 'Both are hot from rubbing against the air'), q('Gió thổi vào người thì con thấy nóng lên hay mát đi?', 'Does wind on your skin warm or cool you?')],
              [q('Cả hai đều đốt xăng', 'Both burn petrol'), q('Cơ của con đốt gì?', 'What do your muscles burn?')],
              [q('Cả hai đều tạo ra thêm năng lượng từ chỗ không có gì', 'Both create extra energy out of nothing at all'), q('Năng lượng có tự sinh ra được không?', 'Can energy come from nothing?')],
              [q('Phần lớn năng lượng nhiên liệu thành nhiệt', 'Most of the fuel’s energy becomes heat'), q('Cơ chỉ biến khoảng một phần tư thành chuyển động.', 'Muscle turns just about a quarter into movement.'), true]
            ],
            q('Hiệu suất không bao giờ đạt 100%. Mồ hôi và két nước làm cùng một việc: đưa nhiệt thừa đi.', 'Efficiency never reaches 100%. Sweat and a radiator do the same job: carrying spare heat away.'),
            { svg: figA2, alt: q('Người đạp xe và động cơ đều toả nhiệt.', 'A cyclist and an engine both give off heat.') }),
          {
            id: 'b10re-a3', type: 'open', kind: 'explain',
            prompt: q('Mưa lớn làm ruộng ngô ngập gốc 4 ngày. Lá vẫn ở trên mặt nước, có nắng, mà cây héo rồi chết. Con giải thích vì sao.', 'Heavy rain floods the roots of a maize field for 4 days. The leaves are above water and in the sun, yet the plants wilt and die. Explain why.'),
            figure: { svg: figA3, alt: q('Cây ngô có rễ ngập nước, oxygen không tới được rễ.', 'A maize plant with flooded roots; oxygen cannot reach them.') },
            points: [
              q('Nước lấp kín kẽ đất nên rễ thiếu oxygen.', 'Water fills the gaps in the soil, so roots lack oxygen.'),
              q('Rễ phải lên men, mỗi glucose chỉ được 2 ATP.', 'Roots must ferment, with just 2 ATP per glucose.'),
              q('Thiếu ATP và bị cồn đầu độc, rễ chết, lá không có nước.', 'Short of ATP and poisoned by alcohol, roots die and leaves get no water.')
            ],
            model: q('Nước lấp hết kẽ hở trong đất nên rễ không có oxygen. Rễ phải lên men, mỗi glucose chỉ được 2 ATP, không đủ để bơm chất khoáng. Cồn sinh ra còn đầu độc rễ. Rễ chết thì lá không được cấp nước nữa, nên cây héo.', 'Water fills every gap in the soil, so roots have no oxygen. They must ferment, with just 2 ATP per glucose, too little to pump minerals. The alcohol poisons them too. Once roots die the leaves get no water, so the plant wilts.'),
            explain: q('Lúa sống được trong nước vì thân có ống khí dẫn oxygen xuống rễ.', 'Rice can live in water because air tubes in its stem carry oxygen down to the roots.')
          }
        ],
        mission: q('Pha một thìa men nở, hai thìa đường và nước ấm trong chai nhựa. Trùm bong bóng lên miệng chai. Sau 30 phút bong bóng ra sao? Làm thêm một chai không đường để so. Xong nhớ tháo bong bóng ra.', 'Mix a spoon of baker’s yeast, two spoons of sugar and warm water in a plastic bottle. Stretch a balloon over the top. How is it after 30 minutes? Make another without sugar to compare. Take the balloons off at the end.')
      },
      review: {
        cards: [
          { id: 'b10re-r1', front: q('Đường phân xảy ra ở đâu, có cần oxygen không?', 'Where does glycolysis happen, and does it need oxygen?'), back: q('Ở bào tương, không cần oxygen.', 'In the cytosol; it needs no oxygen.') },
          { id: 'b10re-r2', front: q('Khí CO₂ con thở ra đến từ chặng nào?', 'Which stages does the CO₂ you breathe out come from?'), back: q('Từ lúc pyruvate thành acetyl-CoA và từ chu trình Krebs.', 'From pyruvate becoming acetyl-CoA, and from the Krebs cycle.') },
          { id: 'b10re-r3', front: q('Oxygen làm gì trong hô hấp tế bào?', 'What does oxygen do in respiration?'), back: q('Đứng cuối chuỗi, nhận electron rồi thành nước.', 'It stands last in the chain, takes electrons and becomes water.') },
          { id: 'b10re-r4', front: q('Lên men để làm gì?', 'What is fermentation for?'), back: q('Giải phóng chất chở electron để đường phân chạy tiếp.', 'It frees the electron carriers so glycolysis can go on.') },
          { id: 'b10re-r5', front: q('Có oxygen và không có oxygen, mỗi glucose cho bao nhiêu ATP?', 'How much ATP per glucose, with and without oxygen?'), back: q('Khoảng 32 và 2.', 'About 32 and 2.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

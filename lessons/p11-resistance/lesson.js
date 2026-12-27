/* Lesson: p11-resistance — Điện trở, định luật Ohm (Vật lí 11, Chương IV, Bài 23). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-resistance/curve-lab'].model, D = M.draw;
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
  var graph = M.graph, coil = M.coil, flame = M.flame;
  function ion(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + (k ? path('M' + (x - 20) + ',' + (y - 9) + ' v18 M' + (x + 20) + ',' + (y - 9) + ' v18', RED, 3) : ''); }
  function rod(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card('<ellipse cx="110" cy="66" rx="70" ry="38" fill="none" stroke="#64748b" stroke-width="16"/>' + go(80, 28, 140, 28, RED) + go(140, 104, 80, 104, RED) + big(300, 52, '−269 °C', BLUE, 28) + big(300, 100, 'I = ?', RED, 30), 124);

  /* learning part 1 */
  var figBump = card('<rect x="14" y="10" width="372" height="104" rx="10" fill="#fff7ed" stroke="' + INK + '" stroke-width="3"/>' + [80, 160, 240, 320].map(function (x) { return ion(x, 36) + ion(x + 24, 88); }).join('') + path('M372,62 L300,56 L270,74 L214,50 L186,72 L128,58 L60,66', BLUE, 3.5) + '<circle cx="54" cy="66" r="8" fill="#2563eb"/>', 124);
  var figOhm = card(graph(40, 150, 170, 130, { k: 0.9, p: 1 }) + big(20, 34, 'I', INK, 26) + big(230, 158, 'U', INK, 26) + tile(256, 40, 130, 56, '#fef9c3') + big(321, 77, 'R = U/I', INK, 26), 172);
  var figRho = card(rod(24, 30, 180, 34) + path('M24,84 H204 M24,77 v14 M204,77 v14', INK, 3) + big(114, 114, 'ℓ', INK, 28) + big(226, 56, 'S', RED, 28) + tile(252, 18, 138, 56, '#fef9c3') + big(321, 56, 'R = ρℓ/S', INK, 25), 128);

  /* learning part 2 */
  var figHot = card([60, 130].map(function (x) { return ion(x, 34) + ion(x, 84); }).join('') + go(166, 58, 214, 58, INK) + [256, 330].map(function (x) { return ion(x, 34, 1) + ion(x, 84, 1); }).join('') + lab(95, 128, 'nguội', 'cool', BLUE) + lab(293, 128, 'nóng', 'hot', RED), 164);
  var figLamp = card(graph(40, 150, 170, 130, { k: 1.9, p: 0.45 }, '#dc2626') + big(20, 34, 'I', INK, 26) + big(230, 158, 'U', INK, 26) + '<circle cx="320" cy="56" r="34" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M306,88 V108 H334 V88 M308,66 L314,46 L320,62 L326,46 L332,66', INK, 3.5) + lab(318, 136, 'dây tóc', 'filament'), 172);
  var figNtc = card(graph(40, 150, 170, 130, { k: 0.35, p: 1.7 }, '#7c3aed') + big(20, 34, 'I', INK, 26) + big(230, 158, 'U', INK, 26) + '<circle cx="320" cy="50" r="24" fill="#1f2937"/>' + path('M310,72 V108 M330,72 V108', '#64748b', 4) + lab(318, 136, 'NTC', 'thermistor'), 172);

  /* learning part 3 */
  var figRhoList = card([['đồng', 'copper', 24, '#fdba74'], ['nhôm', 'aluminium', 38, '#cbd5e1'], ['nicrom', 'nichrome', 104, '#fca5a5']].map(function (r, i) { var x = 72 + i * 128; return tile(x - 32, 116 - r[2], 64, r[2], r[3]) + lab(x, 142, r[0], r[1]); }).join(''), 176);
  var figSuper = card(path('M46,14 V130 H240', INK, 3) + path('M70,128 V84 L220,30', BLUE, 5) + big(24, 30, 'R', INK, 26) + big(262, 138, 'T', INK, 26) + big(324, 70, 'R = 0', RED, 30), 150);

  /* questions */
  var figC1 = card(rod(30, 16, 340, 18) + go(200, 44, 200, 70, INK) + rod(115, 82, 170, 18) + rod(115, 100, 170, 18), 128);
  var figC2 = card('<circle cx="110" cy="52" r="38" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M94,90 V112 H126 V90 M96,64 L102,40 L106,54 M114,56 L118,40 L124,64', INK, 4) + path('M250,60 L262,42 M250,60 H232 M250,60 L262,78', RED, 5) + big(310, 72, '?', RED, 38), 122);
  var figP1 = card(tile(20, 16, 160, 66, '#dbeafe') + two(100, 44, '40 Ω nguội', '40 Ω cold', INK, 22) + tile(210, 16, 170, 66, '#fde68a') + big(295, 58, '220 V', INK, 28), 92);
  var figP2 = card(rod(30, 20, 220, 18) + rod(30, 70, 220, 18) + big(324, 100, '?', RED, 34) + lab(318, 36, 'đồng', 'copper'), 118);
  var figP3 = card(graph(30, 118, 130, 104, { k: 1.9, p: 0.45 }, '#dc2626') + graph(230, 118, 130, 104, { k: 0.35, p: 1.7 }, '#7c3aed') + lab(96, 148, 'kim loại', 'metal', RED) + lab(296, 148, 'NTC', 'thermistor', '#7c3aed'), 184);
  var figP4 = card(coil(40, 60) + big(80, 100, '50 Ω', INK, 26) + go(150, 50, 220, 50, RED) + coil(260, 60) + flame(300, 116) + big(366, 58, '?', RED, 30) + big(80, 26, '20 °C', BLUE, 25) + big(290, 26, '120 °C', RED, 25), 124);
  var figP5 = card([['H', 4, 1], ['K', 2, 2], ['M', 6, 2], ['N', 2, 4]].map(function (r, i) { var y = 14 + i * 50; return big(22, y + 27, r[0], RED, 25) + rod(44, y + 18 - r[2] * 4, r[1] * 22, r[2] * 8) + big(256, y + 27, r[1], INK, 26) + big(344, y + 27, r[2], INK, 26); }).join('') + lab(256, 232, 'mét', 'metres') + lab(344, 232, 'mm²', 'section'), 268);
  var figP6 = card(rod(24, 24, 220, 16) + big(134, 78, '100 m', INK, 27) + two(318, 32, '1 mm²', 'S = 1 mm²', RED, 25) + big(318, 100, 'R = ?', INK, 28), 118);
  var figA1 = card(path('M40,64 Q200,112 360,64', '#475569', 18) + path('M120,95 Q200,108 280,95', RED, 4) + go(200, 8, 200, 60, INK) + '<rect x="30" y="80" width="26" height="40" fill="#94a3b8"/><rect x="344" y="80" width="26" height="40" fill="#94a3b8"/>', 128);
  var figA2 = card('<rect x="10" y="10" width="380" height="96" fill="#f1f5f9" stroke="' + INK + '" stroke-width="3"/>' + [70, 130, 190, 250, 310].map(function (x, i) { var y = i % 2 ? 74 : 38; return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + (i % 2 ? '#fca5a5' : '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 20) + ',' + (y - 8) + ' v16 M' + (x + 20) + ',' + (y - 8) + ' v16', '#64748b', 3); }).join('') + go(20, 58, 50, 58, GREEN), 116);
  var figA3 = card(graph(60, 140, 200, 122, { k: 1.9, p: 0.45 }, '#dc2626') + big(38, 34, 'I', INK, 26) + big(282, 148, 'U', INK, 26) + big(330, 70, 'R = ?', RED, 28), 160);
  var figSummary = card(big(100, 40, 'R = U/I', INK, 28) + big(290, 40, 'R = ρℓ/S', INK, 28) + lab(150, 90, 'kim loại: tăng', 'metal: rises', RED) + lab(326, 90, 'NTC: giảm', 'falls', BLUE), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-resistance',
    version: 1,
    minutes: 40,
    summary: q('Điện trở không phải con số cố định: nó đổi theo độ dài, độ to và cả nóng lạnh. Con đọc điều đó ngay trên đồ thị.', 'Resistance is no fixed number: it changes with length, thickness and even heat. You can read that straight off a graph.'),
    terms: [q('điện trở', 'resistance'), q('điện trở suất', 'resistivity'), q('đường đặc trưng vôn – ampe', 'I–U curve'), q('nhiệt điện trở', 'thermistor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 23: Điện trở, định luật Ohm', 'Grade 11 physics: resistance and Ohm’s law (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AoXr4nNKCTI' },
      { kind: 'video', lang: 'en', source: 'vt.physics', verified: '2026-12-27', title: q('Điện trở suất (tiếng Anh)', 'Resistivity'), url: 'https://www.youtube.com/watch?v=IWTyLsvQmxE' }
    ],
    steps: {
      hook: {
        scenario: q('Người ta làm lạnh một vòng chì tới −269 °C, cho dòng điện chạy quanh vòng rồi cất nguồn đi. Hơn hai năm sau, họ quay lại đo.', 'A ring of lead is cooled to −269 °C, a current is set going round it, and the supply is taken away. Over two years later they come back and measure.'),
        prompt: q('Dòng điện trong vòng lúc ấy ra sao?', 'What has become of the current?'),
        figure: { svg: figHook, alt: q('Vòng chì ở −269 °C có dòng điện chạy quanh.', 'A lead ring at −269 °C with a current round it.') },
        options: [
          { text: q('Tắt từ giây đầu tiên', 'It died in the first second') },
          { text: q('Chỉ còn chừng một nửa', 'About half is left') },
          { text: q('Vẫn chạy như lúc đầu', 'It still runs as at the start') }
        ],
        answer: 2,
        reveal: q('Ở lạnh như vậy, chì thành chất siêu dẫn: không cản electron chút nào. Còn dây điện nhà con luôn cản một phần, và mức cản ấy thay đổi. Bài này xem điều gì làm nó thay đổi.', 'That cold, lead turns into a superconductor: it does not hinder electrons at all. The wires at home always do, and by an amount that changes. This lesson looks at what changes it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-resistance/curve-lab',
        tasks: [
          { id: 'p11om-t1', auto: true, text: q('Mở Đọc đồ thị. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the graph. Get 4 cases right on the first guess.') },
          { id: 'p11om-t2', auto: true, text: q('Mở Nóng và lạnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hot and cold. Get 4 cases right on the first guess.') },
          { id: 'p11om-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: đồ thị cong lên và cong xuống khác nhau ở điều gì?', 'Answer for yourself, then tick: how do graphs that bend up and down differ?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao dây lại cản điện?', 'Why does a wire hinder current?'),
            items: [
              { svg: figBump, alt: q('Electron lách qua các ion trong kim loại.', 'An electron threads its way between ions in a metal.'), text: q('Trong kim loại, electron trôi giữa những ion luôn rung. Nó va, lệch hướng, mất đà rồi lại được đẩy tiếp.', 'In a metal, electrons drift among ions that never stop shaking. They bump, swerve, lose pace and get pushed on again.') },
              { svg: figOhm, alt: q('Đồ thị thẳng qua gốc, R = U/I.', 'A straight graph through the origin, R = U/I.'), text: q('Mức cản ấy đo bằng **điện trở** R = U/I. Nếu R không đổi, đồ thị là đường thẳng qua gốc: định luật Ohm.', 'That hindrance is the **resistance** R = U/I. If R stays fixed, I against U is a straight line through the origin: Ohm’s law.') },
              { svg: figRho, alt: q('Dây dài ℓ, tiết diện S, R = ρℓ/S.', 'A wire of length ℓ and section S, R = ρℓ/S.'), text: q('Dây dài thì va nhiều, dây to thì lối rộng: R = ρℓ/S. **Điện trở suất** ρ là phần riêng của mỗi chất.', 'A long wire means more bumps, a thick one more room: R = ρℓ/S. The **resistivity** ρ belongs to the material.') }
            ]
          },
          { type: 'check', question: mc('p11om-c1', 'predict',
            q('Cắt đôi một sợi dây đồng, rồi chập hai nửa lại thành một bó. Điện trở của bó so với sợi ban đầu thế nào?', 'Cut a copper wire in half and lay the two halves together as one bundle. How does its resistance compare with the original?'),
            [
              [q('Còn một nửa', 'Half as much'), q('Con mới tính độ dài. Bó dây to ra mấy lần?', 'You counted the length. How much thicker is the bundle?')],
              [q('Còn một phần tư', 'A quarter as much'), q('Ngắn đi một nửa, lại to gấp đôi.', 'Half as long and twice as thick.'), true],
              [q('Không đổi, vì vẫn chừng ấy đồng', 'The same, as the copper is the same'), q('R theo khối lượng đồng hay theo hình dạng?', 'Does R follow the mass of copper or its shape?')],
              [q('Gấp đôi', 'Twice as much'), q('Lối đi rộng ra hay hẹp lại?', 'Is the way through wider or narrower?')]
            ],
            q('Nếu cắt làm ba rồi chập lại thì còn một phần chín. Cả hai thay đổi cùng kéo điện trở xuống.', 'Cut it in three and bundle, and a ninth is left. Both changes pull the resistance down.'),
            { svg: figC1, alt: q('Một dây dài thành hai nửa chập song song.', 'One long wire becomes two halves side by side.') }) },
          {
            type: 'chain',
            title: q('Nóng lên thì đổi', 'Heat changes it'),
            items: [
              { svg: figHot, alt: q('Ion nóng rung mạnh hơn ion nguội.', 'Hot ions shake harder than cool ones.'), text: q('Kim loại càng nóng, ion càng rung mạnh, electron càng dễ va: R = R₀[1 + α(t − t₀)].', 'The hotter a metal, the harder its ions shake and the more electrons bump: R = R₀[1 + α(t − t₀)].') },
              { svg: figLamp, alt: q('Đồ thị I theo U của dây tóc cong xuống.', 'The I–U graph of a filament bends down.'), text: q('Dây tóc đèn sáng lên thì nóng tới hơn hai nghìn độ. Vì thế đồ thị của nó cong xuống, không thẳng.', 'A glowing filament gets above two thousand degrees. So its graph bends down instead of staying straight.') },
              { svg: figNtc, alt: q('Đồ thị của nhiệt điện trở NTC cong lên.', 'The graph of an NTC thermistor bends up.'), text: q('Có chất làm ngược lại. **Nhiệt điện trở** NTC càng nóng càng dẫn tốt, nên dùng để đo nhiệt độ.', 'Some materials do the opposite. An NTC **thermistor** conducts better when hot, so it can measure temperature.') }
            ]
          },
          { type: 'check', question: mc('p11om-c2', 'explain',
            q('Bóng đèn sợi đốt cũ hay đứt đúng vào lúc vừa bật lên. Vì sao?', 'Old filament bulbs often break at the very moment you switch them on. Why?'),
            [
              [q('Vì dây tóc nguội giòn, bị rung khi con bấm công tắc', 'Because a cold filament is brittle and the click shakes it'), q('Công tắc trên tường có làm rung bóng đèn trên trần không?', 'Does a switch on the wall shake a bulb on the ceiling?')],
              [q('Vì lúc ấy điện lưới tăng vọt', 'Because the mains voltage jumps just then'), q('Các bóng khác trong nhà có sáng loé lên không?', 'Do the other lamps at home flash too?')],
              [q('Vì dây tóc nguội cản ít nên dòng vọt lên', 'Because the cold filament resists little, so the current surges'), q('Trong chớp mắt đầu, dòng có thể gấp hơn chục lần lúc sáng đều.', 'For an instant it can be over ten times the steady current.'), true],
              [q('Vì bóng hết khí bên trong', 'Because the gas inside has run out'), q('Bóng kín. Khí đi đâu được?', 'It is sealed. Where would the gas go?')]
            ],
            q('Chỗ mảnh nhất trên dây nóng nhanh nhất, và nó đứt trước.', 'The thinnest spot heats fastest, so that is where it breaks.'),
            { svg: figC2, alt: q('Bóng đèn vừa bật thì dây tóc đứt.', 'A bulb whose filament breaks at switch-on.') }) },
          {
            type: 'chain',
            title: q('Chọn chất cho đúng việc', 'The right material for the job'),
            items: [
              { svg: figRhoList, alt: q('Điện trở suất: đồng nhỏ, nhôm lớn hơn, nicrom lớn nhất.', 'Resistivity: copper small, aluminium larger, nichrome largest.'), text: q('Dây dẫn trong nhà cần ρ nhỏ nên dùng đồng. Dây nung của bếp cần ρ lớn nên dùng nicrom.', 'House wiring needs a small ρ, so copper. A heating coil needs a large ρ, so nichrome.') },
              { svg: figSuper, alt: q('Điện trở của chất siêu dẫn tụt về 0 khi đủ lạnh.', 'A superconductor’s resistance drops to 0 when cold enough.'), text: q('Vài chất khi đủ lạnh thì R tụt hẳn về 0. Máy chụp cộng hưởng từ ở bệnh viện dùng cuộn dây như thế.', 'In some materials, cold enough, R drops right to 0. Hospital MRI scanners run on coils like that.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('R = U/I tính được cho mọi vật, ở từng điểm trên đồ thị. Chỉ khi R không đổi thì đồ thị mới thẳng.', 'R = U/I works for any part, at each point of its graph. The graph is straight only when R stays fixed.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('R = U/I, R = ρℓ/S; nóng lên thì kim loại tăng, NTC giảm.', 'R = U/I, R = ρℓ/S; heating raises metals and lowers NTC.') },
        keyPoints: [
          { svg: figRho, alt: q('R = ρℓ/S.', 'R = ρℓ/S.'), text: q('R = ρℓ/S: dài thì lớn, to thì nhỏ.', 'R = ρℓ/S: long means more, thick means less.') },
          { svg: figHot, alt: q('Ion nóng rung mạnh.', 'Hot ions shake hard.'), text: q('Kim loại nóng lên thì R tăng.', 'R of a metal rises with heat.') },
          { svg: figNtc, alt: q('Đồ thị NTC cong lên.', 'The NTC graph bends up.'), text: q('NTC nóng lên thì R giảm.', 'R of an NTC falls with heat.') }
        ],
        links: [
          { lesson: 'p11-current', note: q('Va chạm làm tốc độ trôi v nhỏ, nên I nhỏ.', 'Bumps keep the drift speed v small, and so I.') },
          { lesson: 'p9-ohm', note: q('Lớp 9 coi R là số cố định. Giờ con biết khi nào điều đó đúng.', 'Grade 9 took R as fixed. Now you know when that holds.') }
        ]
      },
      practice: {
        questions: [
          mc('p11om-p1', 'find-error',
            q('An đo dây tóc bóng đèn nguội được 40 Ω, rồi tính khi cắm 220 V dòng là 5,5 A. Thực tế chỉ khoảng 0,5 A. An sai ở đâu?', 'An measures a cold bulb filament at 40 Ω and works out 5.5 A on 220 V. In fact it is about 0.5 A. Where is the mistake?'),
            [
              [q('Phải nhân 220 với 40', 'It should be 220 times 40'), q('U chia R ra I. Phép chia có sai không?', 'U over R gives I. Is the division wrong?')],
              [q('Ôm kế không đo được bóng đèn', 'An ohmmeter cannot measure bulbs'), q('Lúc nguội, con số 40 Ω có gì sai không?', 'Is 40 Ω wrong for the cold filament?')],
              [q('Dòng điện bị bóng đèn ăn bớt nên đo ra nhỏ hơn', 'The bulb eats some current, so less is measured'), q('Dòng vào và dòng ra có khác nhau không?', 'Do the currents in and out differ?')],
              [q('Khi sáng, dây tóc không còn 40 Ω nữa', 'Once lit, the filament is no longer 40 Ω'), q('Nóng hơn hai nghìn độ thì nó cản gấp hơn chục lần.', 'Above two thousand degrees it resists over ten times more.'), true]
            ],
            q('Con số nào cũng đi kèm điều kiện. Đo ở nhiệt độ phòng thì chỉ dùng được ở nhiệt độ phòng.', 'Every number comes with conditions. Measured at room temperature, it holds at room temperature.'),
            { svg: figP1, alt: q('Bóng đèn 40 Ω khi nguội, cắm vào 220 V.', 'A bulb of 40 Ω when cold, put on 220 V.') }),
          mc('p11om-p2', 'what-if',
            q('Nhôm có điện trở suất gấp khoảng 1,6 lần đồng. Muốn thay dây đồng bằng dây nhôm dài như cũ mà điện trở không đổi, phải làm gì?', 'Aluminium has about 1.6 times the resistivity of copper. To swap a copper wire for an equally long aluminium one with the same resistance, what must you do?'),
            [
              [q('Làm dây mảnh đi', 'Make the wire thinner'), q('ρ đã lớn hơn. S nhỏ đi thì R thế nào?', 'ρ is already larger. What does a smaller S do?')],
              [q('Bọc nhựa dày hơn', 'Use a thicker plastic coat'), q('Nhựa có nằm trong công thức của R không?', 'Is plastic in the formula for R?')],
              [q('Tăng tiết diện lên 1,6 lần', 'Make the section 1.6 times larger'), q('ρ và S cùng tăng như nhau thì thương giữ nguyên.', 'ρ and S grow alike, so the quotient stays.'), true],
              [q('Không cần làm gì', 'Nothing at all'), q('Hai chất có cản như nhau không?', 'Do the two materials resist equally?')]
            ],
            q('Dây nhôm tuy to hơn nhưng vẫn nhẹ bằng khoảng nửa dây đồng. Vì vậy đường dây cao thế thường dùng nhôm.', 'Though thicker, the aluminium wire still weighs about half as much. That is why power lines are usually aluminium.'),
            { svg: figP2, alt: q('Một dây đồng và một dây nhôm dài bằng nhau.', 'A copper wire and an aluminium one of equal length.') }),
          mc('p11om-p3', 'explain',
            q('Cùng nóng lên mà kim loại cản nhiều hơn, còn nhiệt điện trở NTC cản ít hơn. Vì sao NTC lại ngược?', 'Heated alike, metals hinder more while an NTC thermistor hinders less. Why is NTC the odd one out?'),
            [
              [q('Vì các ion của nó đứng yên khi nóng', 'Because its ions stand still when hot'), q('Có chất nào nóng lên mà ion rung ít đi không?', 'Does heat ever make ions shake less?')],
              [q('Vì nhiệt bứt thêm nhiều electron ra khỏi nguyên tử', 'Because heat frees many more electrons from atoms'), q('Va chạm có tăng, nhưng số hạt trôi tăng nhanh hơn nhiều.', 'Bumps increase, but the number of carriers grows far faster.'), true],
              [q('Vì nó co ngắn lại khi nóng', 'Because it shrinks when hot'), q('Đa số vật nóng lên thì nở hay co?', 'Do most things expand or shrink with heat?')],
              [q('Vì nó tự phát ra điện khi được hơ nóng lên', 'Because it makes its own electricity when it is heated up'), q('Bỏ pin đi, mạch còn dòng không?', 'Take the cell away: is there still a current?')]
            ],
            q('Trong kim loại, số electron tự do đã đông sẵn và gần như không đổi. Chất bán dẫn thì lúc nguội rất ít hạt tự do.', 'Metals already have plenty of free electrons, nearly a fixed number. Semiconductors have very few when cool.'),
            { svg: figP3, alt: q('Đồ thị của kim loại cong xuống, của NTC cong lên.', 'The metal graph bends down, the NTC one up.') }),
          {
            id: 'p11om-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn dây có điện trở 50 Ω ở 20 °C, hệ số α = 0,4% trên mỗi độ. Ở 120 °C, điện trở của nó là bao nhiêu Ω?', 'A coil has a resistance of 50 Ω at 20 °C and α = 0.4% per degree. What is its resistance in Ω at 120 °C?'),
            figure: { svg: figP4, alt: q('Cuộn dây 50 Ω ở 20 °C được đun tới 120 °C.', 'A 50 Ω coil at 20 °C is heated to 120 °C.') },
            answer: 70, tolerance: 0, unit: q('Ω', 'Ω'),
            commonErrors: [
              { value: 20, feedback: q('Đó mới là phần tăng thêm. Lúc đầu đã có bao nhiêu?', 'That is only the increase. How much was there at first?') },
              { value: 74, feedback: q('Con nhân α với 120. Cái cần là độ chênh nhiệt độ.', 'You multiplied α by 120. What you need is the change in temperature.') }
            ],
            wrongFeedback: q('Tìm độ tăng nhiệt độ trước.', 'Find the rise in temperature first.'),
            hint: q('R = R₀[1 + α(t − t₀)].', 'R = R₀[1 + α(t − t₀)].'),
            explain: q('Nhiệt độ tăng 100 độ, điện trở tăng 40%: 50 × 1,4 = 70 Ω. Đo ngược lại từ R, con biết cuộn dây nóng bao nhiêu.', 'It warms by 100 degrees and gains 40%: 50 × 1.4 = 70 Ω. Work backwards from R and you know how hot the coil is.')
          },
          {
            id: 'p11om-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn dây cùng làm bằng một chất, độ dài và tiết diện ghi trong hình. Xếp từ dây có điện trở lớn nhất đến nhỏ nhất.', 'Four wires of the same material have the lengths and sections shown. Order them from most resistance to least.'),
            figure: { svg: figP5, alt: q('H: 4 m, 1 mm². K: 2 m, 2 mm². M: 6 m, 2 mm². N: 2 m, 4 mm².', 'H: 4 m, 1 mm². K: 2 m, 2 mm². M: 6 m, 2 mm². N: 2 m, 4 mm².') },
            items: [
              { text: q('Dây H', 'Wire H') },
              { text: q('Dây M', 'Wire M') },
              { text: q('Dây K', 'Wire K') },
              { text: q('Dây N', 'Wire N') }
            ],
            wrongFeedback: q('Dài nhất chưa chắc cản nhiều nhất. Xem cả độ to.', 'The longest need not hinder most. Look at the thickness too.'),
            hint: q('Cùng chất nên chỉ cần so ℓ chia cho S.', 'Same material, so just compare ℓ over S.'),
            explain: q('Dây M dài nhất nhưng chỉ đứng thứ hai, vì nó to gấp đôi dây H.', 'Wire M is the longest yet only second, as it is twice as thick as H.')
          },
          mc('p11om-p6', 'compute',
            q('Dây đồng dài 100 m, tiết diện 1 mm². Đồng có ρ = 1,7·10⁻⁸ Ω·m. Điện trở của dây là bao nhiêu?', 'A copper wire is 100 m long with a section of 1 mm². Copper has ρ = 1.7·10⁻⁸ Ω·m. What is its resistance?'),
            [
              [q('1,7 Ω', '1.7 Ω'), q('Một milimét vuông là một phần triệu mét vuông.', 'A square millimetre is a millionth of a square metre.'), true],
              [q('0,0000017 Ω', '0.0000017 Ω'), q('Con để tiết diện là 1 m². Dây ấy to bằng cái bàn!', 'You used a section of 1 m². That wire is as wide as a table!')],
              [q('0,0017 Ω', '0.0017 Ω'), q('1 mm² đổi ra mấy m²? Không phải một phần nghìn.', 'How many m² is 1 mm²? Not a thousandth.')],
              [q('170 Ω', '170 Ω'), q('Xem lại số mũ: 100 chia cho một phần triệu, rồi nhân ρ.', 'Check the powers: 100 over a millionth, then times ρ.')]
            ],
            q('Dòng 10 A chạy qua dây này đã làm mất 17 V dọc đường. Vì vậy dây nối dài cho máy lớn phải là dây to.', 'A current of 10 A already loses 17 V along this wire. That is why extension leads for big machines are thick.'),
            { svg: figP6, alt: q('Dây dài 100 m, tiết diện 1 mm².', 'A wire 100 m long with a 1 mm² section.') })
        ]
      },
      apply: {
        intro: q('Cái cân, hành lang giờ ra chơi: điện trở giúp con đo và giúp con hình dung.', 'A bathroom scale, a corridor at break: resistance helps you measure and picture things.'),
        questions: [
          mc('p11om-a1', 'real-world',
            q('Trong cân sức khoẻ điện tử có sợi kim loại mảnh dán dọc mặt dưới một thanh thép. Con bước lên, thanh võng xuống. Cân biết con nặng bao nhiêu nhờ đâu?', 'Inside a digital scale a thin metal strip is glued under a steel bar. You step on and the bar sags. How does the scale know your weight?'),
            [
              [q('Sợi bị kéo dài và mảnh đi nên cản nhiều hơn', 'The strip is stretched and thinned, so it resists more'), q('ℓ tăng, S giảm: cả hai cùng làm R tăng.', 'ℓ grows and S shrinks: both raise R.'), true],
              [q('Sợi nóng lên vì cọ vào thanh thép', 'The strip rubs on the steel and heats up'), q('Nó được dán chặt. Có cọ được không?', 'It is glued down. Can it rub?')],
              [q('Sợi tự sinh ra điện khi bị kéo căng, càng nặng càng nhiều', 'The strip makes electricity when pulled, more for more weight'), q('Vậy sao cân vẫn cần pin?', 'Then why does the scale need a battery?')],
              [q('Thanh thép chạm vào pin', 'The steel bar touches the battery'), q('Nếu chỉ chạm hay không chạm thì cân đọc được mấy số?', 'With only touch or no touch, how many readings could it give?')]
            ],
            q('Điện trở đổi chưa tới một phần nghìn mà máy vẫn đọc được. Cầu và máy bay cũng dán sợi này để biết chỗ nào đang bị kéo.', 'The change is under a thousandth, yet the device can read it. Bridges and aircraft use the same strips to feel strain.'),
            { svg: figA1, alt: q('Thanh thép võng xuống, sợi kim loại dán dọc thanh.', 'A steel bar sags with a metal strip along it.') }),
          mc('p11om-a2', 'connect',
            q('Hành lang đầy bạn đứng yên thì con còn lách qua được. Các bạn nhún nhảy qua lại thì rất khó đi. Các bạn đang nhún nhảy giống gì trong dây kim loại nóng?', 'You can slip through a corridor of friends standing still. If they hop from side to side it is hard. What in a hot metal wire are the hopping friends like?'),
            [
              [q('Electron tự do', 'Free electrons'), q('Ai đang cố đi qua hành lang?', 'Who is trying to get through?')],
              [q('Lớp nhựa bọc ngoài', 'The plastic coat'), q('Cái đó giống tường hành lang hơn.', 'That is more like the corridor walls.')],
              [q('Hai cực của pin', 'The ends of the battery'), q('Cái đó giống lí do khiến con phải đi.', 'That is more like your reason to go.')],
              [q('Những ion đang rung', 'The shaking ions'), q('Chúng ở nguyên chỗ, nhưng rung thì chắn nhiều lối hơn.', 'They keep their places, but shaking blocks more of the way.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: với chất siêu dẫn, hành lang vẫn đầy mà đi qua không hề bị cản.', 'The picture breaks at one point: in a superconductor the corridor is still full, yet nothing hinders you.'),
            { svg: figA2, alt: q('Hành lang có nhiều bạn đang nhún nhảy qua lại.', 'A corridor of friends hopping from side to side.') }),
          {
            id: 'p11om-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con đo bóng đèn sợi đốt, thấy đồ thị I theo U bị cong, và nói: “Định luật Ohm sai rồi.” Con trả lời bạn thế nào?', 'A friend measures a filament bulb, sees that I against U is curved, and says: “Ohm’s law is wrong.” What do you answer?'),
            figure: { svg: figA3, alt: q('Đồ thị I theo U của bóng đèn, cong xuống.', 'The I–U graph of a bulb, bending down.') },
            points: [
              q('Định luật Ohm nói về vật có điện trở không đổi.', 'Ohm’s law is about parts whose resistance stays fixed.'),
              q('U tăng thì dây tóc nóng lên rất nhiều nên R tăng.', 'As U grows the filament gets much hotter, so R rises.'),
              q('Ở từng điểm vẫn tính được R bằng U chia I.', 'At each point R is still U over I.')
            ],
            model: q('Định luật không sai, chỉ là bóng đèn không giữ điều kiện của nó. Định luật Ohm nói về vật có điện trở không đổi. Khi U tăng, dây tóc nóng lên rất nhiều nên R tăng, đồ thị cong xuống. Ở từng điểm, con vẫn tính được R = U/I.', 'The law is not wrong; the bulb just breaks its condition. Ohm’s law is about parts with fixed resistance. As U grows the filament gets much hotter, so R rises and the graph bends down. At each point you can still work out R = U/I.'),
            explain: q('Khi số đo không khớp định luật, hãy kiểm tra điều kiện của định luật trước đã.', 'When a measurement does not fit a law, first check the conditions of the law.')
          }
        ],
        mission: q('Tìm dây điện của ấm đun nước và dây sạc điện thoại, chỉ nhìn, không cắm. Dây nào to hơn? Con giải thích bằng R = ρℓ/S và dòng điện mỗi máy cần.', 'Find the cord of a kettle and a phone cable; just look, unplugged. Which is thicker? Explain with R = ρℓ/S and the current each one needs.')
      },
      review: {
        cards: [
          { id: 'p11om-r1', front: q('Điện trở của dây phụ thuộc gì?', 'What decides a wire’s resistance?'), back: q('Chất, độ dài, tiết diện: R = ρℓ/S. Và cả nhiệt độ.', 'Material, length, section: R = ρℓ/S. And temperature too.') },
          { id: 'p11om-r2', front: q('Vì sao kim loại nóng thì cản nhiều hơn?', 'Why do hot metals hinder more?'), back: q('Ion rung mạnh hơn, electron va nhiều hơn.', 'Ions shake harder, so electrons bump more.') },
          { id: 'p11om-r3', front: q('Đồ thị I theo U thẳng qua gốc nghĩa là gì?', 'I–U graph straight through the origin: meaning?'), back: q('Điện trở không đổi, vật tuân theo định luật Ohm.', 'Fixed resistance; the part obeys Ohm’s law.') },
          { id: 'p11om-r4', front: q('NTC khác kim loại ở điểm nào?', 'How does an NTC differ from a metal?'), back: q('Nóng lên thì điện trở giảm, vì có thêm nhiều hạt tải điện.', 'Its resistance falls with heat, as many more carriers appear.') },
          { id: 'p11om-r5', front: q('Siêu dẫn là gì?', 'What is superconductivity?'), back: q('Khi đủ lạnh, điện trở của một số chất bằng 0.', 'Cold enough, some materials have zero resistance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

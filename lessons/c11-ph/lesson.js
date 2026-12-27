/* Lesson: c11-ph — Cân bằng trong dung dịch nước, pH, chuẩn độ (Hoá học 11, Chương 1, Bài 2). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-ph/ph-lab'].model, D = M.draw;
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
  function ball(x, y, s, c) { return '<circle cx="' + x + '" cy="' + y + '" r="32" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + big(x, y + 8, s, INK, 22); }
  var beaker = M.beaker, strip = M.strip, mark = M.mark;
  function fish(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + (x + 52) + ',' + y + ' Q' + (x + 26) + ',' + (y + 22) + ' ' + x + ',' + y + ' L' + (x - 16) + ',' + (y - 13) + ' V' + (y + 13) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>'; }

  var figHook = card(tile(14, 14, 150, 84, '#bae6fd') + fish(62, 38) + big(90, 88, 'pH 6', INK, 25) + go(178, 56, 224, 56, INK) + tile(238, 14, 150, 84, '#fecaca') + big(313, 66, 'pH 5', RED, 28), 112);

  /* learning part 1 */
  var figSplit = card(tile(14, 24, 92, 56, '#fff') + big(60, 61, 'HCl', INK, 28) + go(120, 52, 176, 52, INK) + ball(220, 52, 'H⁺', '#fecaca') + ball(298, 52, 'Cl⁻', '#bbf7d0'), 104);
  var figWeak = card(big(100, 40, 'HCl', INK, 26) + go(140, 31, 186, 31, RED) + big(290, 40, 'H⁺ + Cl⁻', INK, 25) + big(74, 96, 'CH₃COOH', INK, 23) + big(163, 97, '⇌', RED, 34) + big(290, 96, 'H⁺ + CH₃COO⁻', INK, 22), 116);
  var figWater = card(big(200, 42, 'H₂O ⇌ H⁺ + OH⁻', INK, 27) + tile(50, 60, 300, 52, '#fef9c3') + big(200, 94, '[H⁺]·[OH⁻] = 10⁻¹⁴', INK, 24), 124);

  /* learning part 2 */
  var figPh = card(big(110, 44, '[H⁺] = 10⁻³', INK, 27) + go(214, 35, 262, 35, INK) + big(322, 46, 'pH 3', RED, 31) + tile(80, 64, 240, 70, '#fef9c3') + two(200, 94, 'pH = −lg [H⁺]', 'pH = −log [H⁺]', INK, 24), 146);
  var figTen = card([[5, 1], [4, 4], [3, 9]].map(function (r, k) { var x = 30 + k * 124, i, s = tile(x, 12, 92, 72, '#fff'); for (i = 0; i < r[1]; i++) s += dot(x + 22 + (i % 3) * 24, 28 + Math.floor(i / 3) * 20, 6, RED); return s + big(x + 46, 116, 'pH ' + r[0], INK, 25); }).join(''), 130);
  var figScale = card(strip(20, 30) + mark(7, 54, false, '#fff') + big(200, 106, '7', INK, 28) + lab(80, 102, 'tính acid', 'acidic', RED) + lab(320, 102, 'tính base', 'alkaline', '#4f46b5'), 142);

  /* learning part 3 */
  var figTit = card(path('M96,6 V74 L102,88 L108,74 V6', INK, 4) + '<rect x="98" y="16" width="8" height="56" fill="#93c5fd"/>' + dot(102, 98, 5, BLUE) + beaker(52, 108, 100, 62, '#fbcfe8') + tile(190, 58, 196, 52, '#fef9c3') + big(288, 92, 'Cₐ·Vₐ = C·V', INK, 25), 182);
  var figCurve = card(path('M56,14 V146 H340', INK, 3) + path('M58,132 C150,128 184,124 194,98 V62 C200,34 240,30 330,28', '#2563eb', 5) + path('M58,80 H180', GREEN, 3) + big(30, 88, '7', GREEN, 26) + big(28, 36, 'pH', INK, 23) + big(364, 152, 'V', INK, 26), 164);

  /* questions */
  function bulb(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 9) + ',' + (y + 24) + ' v12 h18 v-12', INK, 4); }
  var figC1 = card(beaker(20, 50, 120, 70, '#fecaca') + bulb(80, 34, '#fde047') + big(80, 106, 'HCl', INK, 25) + beaker(220, 50, 160, 70, '#fef3c7') + bulb(300, 34, '#e5e7eb') + big(300, 43, '?', RED, 26) + big(300, 106, 'CH₃COOH', INK, 23), 134);
  var figC2 = card(beaker(20, 24, 90, 72, '#fecaca') + big(65, 78, 'pH 6', INK, 24) + go(126, 62, 196, 62, BLUE) + big(161, 40, '× 1000', INK, 21) + beaker(216, 14, 160, 90, '#e0f2fe') + big(296, 78, 'pH ?', RED, 29), 118);
  var figP1 = card(beaker(40, 20, 110, 76, '#fca5a5') + big(95, 78, 'pH 4', INK, 27) + beaker(250, 20, 110, 76, '#99f6e4') + big(305, 78, 'pH 8', INK, 27), 112);
  var figP2 = card(beaker(20, 20, 110, 76, '#fca5a5') + big(75, 78, 'pH 1', INK, 26) + big(156, 74, '+', INK, 34) + beaker(182, 20, 110, 76, '#c4b5fd') + big(237, 78, 'pH 13', INK, 25) + big(346, 76, '= ?', RED, 33), 112);
  var figP3 = card(beaker(20, 20, 130, 76, '#fca5a5') + big(85, 74, 'HCl', INK, 27) + beaker(226, 20, 150, 76, '#fef3c7') + big(301, 74, 'CH₃COOH', INK, 23) + big(188, 72, '=', RED, 36), 112);
  var figP4 = card(tile(14, 12, 176, 96, '#fecaca') + big(102, 42, 'HCl', INK, 24) + two(102, 72, '30 mL', '30 mL acid', INK, 22) + tile(210, 12, 176, 96, '#dbeafe') + big(298, 46, 'NaOH', INK, 25) + big(298, 86, '?', RED, 32), 120);
  var figP5 = card([['H', '[H⁺] = 10⁻³'], ['K', '[H⁺] = 10⁻⁹'], ['M', '[H⁺] = 10⁻¹'], ['N', '[OH⁻] = 10⁻³']].map(function (r, i) { var y = 10 + i * 46; return tile(70, y, 260, 38, '#fff') + big(38, y + 28, r[0], RED, 26) + big(200, y + 28, r[1], INK, 24); }).join(''), 200);
  var figP6 = card(beaker(24, 16, 140, 88, '#ddd6fe') + two(290, 38, '[OH⁻] = 0,0001', '[OH⁻] = 0.0001', INK, 22) + big(290, 104, 'pH = ?', RED, 29), 120);
  var figA1 = card('<rect x="10" y="50" width="380" height="66" fill="#86efac"/><circle cx="336" cy="26" r="16" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>' + [40, 90, 140, 190].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (72 + (i % 2) * 22) + '" r="8" fill="#15803d"/>'; }).join('') + path('M250,96 Q262,72 286,78 Q304,84 300,100', '#ea580c', 7) + big(120, 36, 'pH ↑', RED, 27), 126);
  var figA2 = card(path('M20,60 H60 L70,44 L82,76 L92,60 H130', INK, 4) + path('M200,60 H214 L228,8 L246,112 L262,8 L280,112 L292,60 H310', RED, 4) + big(76, 110, '8', INK, 27) + big(340, 110, '9', RED, 27), 124);
  var figA3 = card('<rect x="10" y="40" width="380" height="82" fill="#7dd3fc"/>' + path('M80,120 V84 M80,100 L62,84 M80,96 L98,78', '#e11d48', 8) + go(220, 8, 220, 60, INK) + big(266, 32, 'CO₂', INK, 25) + big(300, 98, 'pH ↓', RED, 27), 132);
  var figSummary = card(strip(16, 28) + two(200, 76, 'pH = −lg [H⁺]', 'pH = −log [H⁺]', INK, 26) + big(200, 132, '[H⁺]·[OH⁻] = 10⁻¹⁴', INK, 24), 148);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-ph',
    version: 1,
    minutes: 40,
    summary: q('pH kém nhau 1 nghe rất ít, nhưng lượng ion H⁺ chênh nhau tới mười lần. Con đọc được con số ấy, và biết vì sao giấm hiền hơn acid mạnh.', 'A pH difference of 1 sounds tiny, but the H⁺ ions differ tenfold. Learn to read that number, and why vinegar is gentler than a strong acid.'),
    terms: [q('sự điện li', 'ionisation in water'), q('acid mạnh, acid yếu', 'strong and weak acids'), q('pH', 'pH'), q('chuẩn độ', 'titration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm 1E', verified: '2026-12-27', title: q('Hoá 11, Bài 2: Cân bằng trong dung dịch nước', 'Grade 11 chemistry: equilibrium in water (Vietnamese)'), url: 'https://www.youtube.com/watch?v=gasF4UrUYhU' },
      { kind: 'video', lang: 'en', source: 'LiacosEM', verified: '2026-12-27', title: q('Các con số trên thang pH (tiếng Anh)', 'How the numbers on the pH scale work'), url: 'https://www.youtube.com/watch?v=KnMPY2FLp6E' }
    ],
    steps: {
      hook: {
        scenario: q('Một hồ cá trên núi có pH 6. Sau nhiều trận mưa acid, máy đo ghi pH 5. Trứng cá hỏng gần hết, dù con số chỉ kém đi có một chút.', 'A mountain lake has a pH of 6. After many acid rains the meter says 5. Nearly all the fish eggs fail, though the number fell only a little.'),
        prompt: q('Lượng ion H⁺ trong mỗi lít nước hồ đã tăng chừng nào?', 'How much have the H⁺ ions in each litre grown?'),
        figure: { svg: figHook, alt: q('Hồ cá pH 6 thành hồ pH 5.', 'A lake of pH 6 becomes pH 5.') },
        options: [
          { text: q('Thêm khoảng một phần năm', 'By about a fifth') },
          { text: q('Gấp đôi', 'Twice as many') },
          { text: q('Gấp mười', 'Ten times as many') }
        ],
        answer: 2,
        reveal: q('Thang pH không cộng mà nhân. Đi xuống một bậc là H⁺ nhiều gấp mười; hai bậc là gấp trăm. Vì vậy nước hồ đã đổi nhiều hơn con số cho ta cảm thấy.', 'The pH scale does not add, it multiplies. One step down means ten times the H⁺; two steps, a hundred times. So the lake changed far more than the number suggests.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-ph/ph-lab',
        tasks: [
          { id: 'c11ph-t1', auto: true, text: q('Mở Cốc nào nhiều H⁺. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which has more H⁺. Get 4 cases right on the first guess.') },
          { id: 'c11ph-t2', auto: true, text: q('Mở pH đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does pH go. Get 4 cases right on the first guess.') },
          { id: 'c11ph-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao pha loãng acid thì pH đi lên, còn pha loãng base thì pH đi xuống?', 'Answer for yourself, then tick: why does diluting raise the pH of an acid but lower that of a base?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tan trong nước rồi tách ra', 'Dissolve, then split'),
            items: [
              { svg: figSplit, alt: q('HCl tách thành H⁺ và Cl⁻.', 'HCl splits into H⁺ and Cl⁻.'), text: q('Nhiều chất tan trong nước thì tách thành ion. Đó là **sự điện li**, và ion làm dung dịch dẫn điện.', 'Many substances split into ions when they dissolve. This is **ionisation**, and the ions let the solution conduct.') },
              { svg: figWeak, alt: q('HCl tách một chiều, CH₃COOH tách thuận nghịch.', 'HCl splits one way; CH₃COOH splits reversibly.'), text: q('**Acid mạnh** như HCl tách hết. **Acid yếu** như acid trong giấm chỉ tách một ít rồi cân bằng.', 'A **strong acid** such as HCl splits completely. A **weak acid**, like that in vinegar, splits a little and settles.') },
              { svg: figWater, alt: q('Nước tự tách; tích [H⁺]·[OH⁻] = 10⁻¹⁴.', 'Water splits itself; [H⁺]·[OH⁻] = 10⁻¹⁴.'), text: q('Nước cũng tự tách, rất ít. Ở 25 °C, [H⁺] nhân [OH⁻] luôn bằng 10⁻¹⁴.', 'Water splits itself too, very slightly. At 25 °C, [H⁺] times [OH⁻] is always 10⁻¹⁴.') }
            ]
          },
          { type: 'check', question: mc('c11ph-c1', 'predict',
            q('Nhúng hai đầu dây của một mạch có đèn vào HCl, đèn sáng rõ. Đổi sang giấm có cùng nồng độ acid thì đèn thế nào?', 'Dip the two wires of a lamp circuit into HCl and the lamp is bright. Switch to vinegar with the same acid concentration. What does the lamp do?'),
            [
              [q('Sáng y như trước', 'Just as bright'), q('Số phân tử acid bằng nhau, nhưng số ion có bằng nhau không?', 'Equal acid molecules, but are there equal ions?')],
              [q('Vẫn sáng nhưng mờ', 'Still lit, but dim'), q('Có ion, nhưng ít hơn nhiều vì chỉ một phần nhỏ tách ra.', 'There are ions, but far fewer, as only a small part splits.'), true],
              [q('Tắt hẳn', 'Goes out'), q('Trong giấm có ion nào không?', 'Are there any ions in vinegar?')],
              [q('Sáng hơn lúc trước', 'Brighter than before'), q('Chất nào cho nhiều ion hơn?', 'Which one gives more ions?')]
            ],
            q('Người ta dùng đúng cách này để phân biệt chất điện li mạnh với chất điện li yếu.', 'This is how people tell strong electrolytes from weak ones.'),
            { svg: figC1, alt: q('Đèn trên cốc HCl và cốc CH₃COOH.', 'Lamps above beakers of HCl and CH₃COOH.') }) },
          {
            type: 'chain',
            title: q('Đọc số mũ', 'Read the exponent'),
            items: [
              { svg: figPh, alt: q('[H⁺] = 10⁻³ thì pH 3.', '[H⁺] = 10⁻³ means pH 3.'), text: q('Các con số H⁺ quá nhỏ, nên ta lấy số mũ rồi bỏ dấu trừ: **pH** = −lg [H⁺].', 'The H⁺ numbers are tiny, so we take the exponent and drop the minus: **pH** = −log [H⁺].') },
              { svg: figTen, alt: q('pH càng nhỏ, chấm H⁺ càng nhiều.', 'The smaller the pH, the more H⁺ dots.'), text: q('Bớt một bậc pH thì H⁺ nhân mười. Hình chỉ vẽ cho dễ thấy, thật ra còn chênh hơn nhiều.', 'One step less in pH multiplies H⁺ by ten. The picture is only a hint; the real gap is far larger.') },
              { svg: figScale, alt: q('Thang pH: trái là acid, giữa là 7, phải là base.', 'The pH scale: acidic left, 7 in the middle, alkaline right.'), text: q('Ở 25 °C, nước cất có [H⁺] = [OH⁻] nên pH 7. Dưới 7 là acid, trên 7 là base.', 'At 25 °C pure water has [H⁺] = [OH⁻], so pH 7. Below 7 is acidic, above 7 alkaline.') }
            ]
          },
          { type: 'check', question: mc('c11ph-c2', 'explain',
            q('Một dung dịch acid có pH 6. Pha loãng thêm 1000 lần, pH vẫn không vượt quá 7. Vì sao không thành 9?', 'An acid solution has pH 6. Dilute it 1000 times and the pH still does not pass 7. Why not 9?'),
            [
              [q('Vì giấy đo pH chỉ đo được tới 7', 'Because pH paper only goes up to 7'), q('Nhúng giấy vào nước xà phòng thì đọc được mấy?', 'What does the paper read in soapy water?')],
              [q('Vì nước cất đã trung hoà hết phần acid ấy', 'Because pure water has neutralised all of that acid'), q('Nước cất có thừa OH⁻ để trung hoà không?', 'Has pure water spare OH⁻ for that?')],
              [q('Vì chính nước cũng luôn có H⁺', 'Because water always has H⁺ of its own'), q('Pha loãng mãi thì chỉ tiến tới nước cất mà thôi.', 'Dilute for ever and you only approach pure water.'), true],
              [q('Vì acid không pha loãng được nữa', 'Because acid cannot be diluted any more'), q('Thêm nước thì nồng độ acid có giảm không?', 'Does adding water lower the acid concentration?')]
            ],
            q('Công thức pH = −lg của nồng độ acid chỉ dùng khi acid cho nhiều H⁺ hơn hẳn nước.', 'Using −log of the acid concentration works only when the acid gives far more H⁺ than water does.'),
            { svg: figC2, alt: q('Cốc pH 6 pha loãng 1000 lần, pH chưa biết.', 'A pH 6 beaker diluted 1000 times; pH unknown.') }) },
          {
            type: 'chain',
            title: q('Tìm nồng độ bằng cách nhỏ giọt', 'Finding a concentration drop by drop'),
            items: [
              { svg: figTit, alt: q('Nhỏ base từ ống xuống cốc acid.', 'Base drips from a tube into a beaker of acid.'), text: q('**Chuẩn độ**: nhỏ base biết nồng độ vào acid tới khi chỉ thị đổi màu. Lúc ấy số mol H⁺ và OH⁻ bằng nhau.', '**Titration**: drip a base of known concentration into the acid until an indicator changes colour. Then the moles of H⁺ and OH⁻ match.') },
              { svg: figCurve, alt: q('pH tăng chậm rồi vọt lên gần như thẳng đứng.', 'pH rises slowly, then jumps almost straight up.'), text: q('Lúc đầu pH nhích rất chậm. Gần đủ, chỉ một giọt cũng làm pH vọt lên, nên màu đổi rất rõ.', 'At first the pH creeps up. Near the end a single drop makes it leap, so the colour change is sharp.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Con số 7 cho nước cất chỉ đúng ở 25 °C. Nước nóng tách nhiều hơn nên pH dưới 7 mà vẫn trung tính.', 'The 7 for pure water holds at 25 °C. Hot water splits more, so its pH is below 7 yet still neutral.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thang pH, pH = −lg [H⁺], [H⁺]·[OH⁻] = 10⁻¹⁴.', 'The pH scale, pH = −log [H⁺], [H⁺]·[OH⁻] = 10⁻¹⁴.') },
        keyPoints: [
          { svg: figPh, alt: q('pH là số mũ bỏ dấu trừ.', 'pH is the exponent without its minus.'), text: q('pH = −lg [H⁺]. Bớt 1 là H⁺ gấp mười.', 'pH = −log [H⁺]. One less is ten times the H⁺.') },
          { svg: figWeak, alt: q('Acid mạnh và acid yếu.', 'Strong and weak acids.'), text: q('Acid mạnh tách hết, acid yếu tách một ít.', 'Strong acids split fully, weak ones a little.') },
          { svg: figTit, alt: q('Chuẩn độ.', 'Titration.'), text: q('Chuẩn độ: lúc đủ, số mol H⁺ và OH⁻ bằng nhau.', 'Titration ends when moles of H⁺ and OH⁻ match.') }
        ],
        links: [
          { lesson: 'c11-equilibrium', note: q('Acid yếu là một cân bằng: lấy bớt H⁺ thì nó tách thêm.', 'A weak acid is an equilibrium: take H⁺ away and more splits.') },
          { lesson: 'c8-acids-bases', note: q('Lớp 8 con đọc pH bằng màu. Giờ con biết con số ấy đếm gì.', 'In grade 8 you read pH by colour. Now you know what it counts.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ph-p1', 'find-error',
            q('Hoa viết: “8 gấp đôi 4, vậy dung dịch pH 4 có H⁺ gấp đôi dung dịch pH 8.” Hoa sai ở đâu?', 'Hoa writes: “8 is twice 4, so a pH 4 solution has twice the H⁺ of a pH 8 one.” Where is the mistake?'),
            [
              [q('Dung dịch pH 8 mới có nhiều H⁺ hơn', 'It is the pH 8 one that has more H⁺'), q('Trò chơi đã cho thấy số nhỏ hay số lớn thì nhiều H⁺?', 'Did the game show more H⁺ at small or large numbers?')],
              [q('Hai dung dịch có H⁺ như nhau', 'The two have equal H⁺'), q('Nếu như nhau thì sao máy lại ghi hai số khác nhau?', 'If equal, why would the meter show two numbers?')],
              [q('Phải lấy 8 trừ 4 bằng 4, nên hơn nhau 4 lần', 'It should be 8 minus 4, so it is 4 times'), q('Hiệu là 4 bậc. Mỗi bậc ứng với mấy lần?', 'The gap is 4 steps. How many times is each?')],
              [q('Mỗi bậc nhân mười, thành mười nghìn', 'Each step is tenfold: ten thousand'), q('Từ 10⁻⁸ lên 10⁻⁴ là nhân mười bốn lượt.', 'From 10⁻⁸ to 10⁻⁴ is ten, four times over.'), true]
            ],
            q('Với thang đo kiểu số mũ, đừng chia hai con số cho nhau. Hãy lấy hiệu rồi nghĩ tới mười mũ hiệu đó.', 'On a scale of exponents, never divide the two numbers. Take the difference and think ten to that power.'),
            { svg: figP1, alt: q('Cốc pH 4 và cốc pH 8.', 'A beaker of pH 4 and one of pH 8.') }),
          mc('c11ph-p2', 'what-if',
            q('Thầy cô trộn 1 lít HCl pH 1 với 1 lít NaOH pH 13. Dung dịch thu được thế nào?', 'A teacher mixes 1 litre of HCl at pH 1 with 1 litre of NaOH at pH 13. What is the result?'),
            [
              [q('Có pH 14, vì 1 + 13 = 14', 'pH 14, as 1 + 13 = 14'), q('pH là số mũ. Cộng số mũ như vậy có nghĩa gì không?', 'pH is an exponent. Does adding like that mean anything?')],
              [q('Có pH 12, vì 13 − 1 = 12', 'pH 12, as 13 − 1 = 12'), q('Đếm số mol H⁺ và số mol OH⁻ trước đã.', 'Count the moles of H⁺ and of OH⁻ first.')],
              [q('Là nước muối, pH 7', 'Salt water, pH 7'), q('Mỗi bên 0,1 mol, vừa đủ ghép thành nước.', 'There is 0.1 mol on each side, just enough to make water.'), true],
              [q('Vẫn là acid mạnh như lúc đầu, pH 1', 'Still the strong acid it was, pH 1'), q('NaOH đã làm gì với H⁺?', 'What did the NaOH do to the H⁺?')]
            ],
            q('Hai chất đều làm bỏng da, trộn đúng lượng lại thành nước muối. Nhưng khi trộn chúng toả nhiệt, nên chỉ thầy cô làm.', 'Each can burn skin, yet in the right amounts they become salt water. They give off heat when mixed, so leave it to teachers.'),
            { svg: figP2, alt: q('Cốc pH 1 cộng cốc pH 13.', 'A pH 1 beaker plus a pH 13 beaker.') }),
          mc('c11ph-p3', 'explain',
            q('HCl và giấm có cùng nồng độ và thể tích. Giấm có ít H⁺ hơn nhiều, vậy mà trung hoà mỗi cốc đều tốn lượng NaOH bằng nhau. Vì sao?', 'HCl and vinegar have equal concentrations and volumes. Vinegar holds far less H⁺, yet each needs the same amount of NaOH to neutralise. Why?'),
            [
              [q('Vì NaOH chỉ phản ứng với nước', 'Because NaOH reacts only with water'), q('Vậy sao pH lại đổi khi nhỏ NaOH vào?', 'Then why does the pH change as NaOH is added?')],
              [q('Vì H⁺ mất đi tới đâu, giấm tách thêm tới đó', 'Because vinegar splits more as its H⁺ is used'), q('Cân bằng cứ dịch để bù, tới khi mọi phân tử acid đều tách.', 'The balance keeps shifting until every acid molecule has split.'), true],
              [q('Vì hai cốc có cùng pH', 'Because the two beakers have the same pH'), q('Đề nói cốc nào có ít H⁺ hơn?', 'Which one has less H⁺, as stated?')],
              [q('Vì giấm cũng tách hết ngay từ lúc mới pha xong', 'Because vinegar too splits fully as soon as it is made'), q('Nếu tách hết thì sao H⁺ lại ít?', 'If it did, why is there so little H⁺?')]
            ],
            q('pH cho biết H⁺ đang có. Chuẩn độ cho biết tổng số H⁺ có thể lấy ra. Hai phép đo trả lời hai câu hỏi khác nhau.', 'pH tells you the H⁺ there now. Titration tells you all the H⁺ it can give. Two measurements, two questions.'),
            { svg: figP3, alt: q('Hai cốc HCl và CH₃COOH tốn lượng base như nhau.', 'HCl and CH₃COOH need equal base.') }),
          {
            id: 'c11ph-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cần bao nhiêu mL dung dịch NaOH 0,2 M để trung hoà vừa đủ 30 mL dung dịch HCl 0,1 M?', 'How many mL of 0.2 M NaOH exactly neutralise 30 mL of 0.1 M HCl?'),
            figure: { svg: figP4, alt: q('30 mL HCl và một lượng NaOH chưa biết.', '30 mL of HCl and an unknown volume of NaOH.') },
            answer: 15, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 60, feedback: q('Base đặc hơn acid thì cần nhiều hơn hay ít hơn 30 mL?', 'The base is more concentrated. Do you need more or less than 30 mL?') },
              { value: 30, feedback: q('Thể tích bằng nhau chỉ khi nồng độ bằng nhau.', 'Volumes are equal only if concentrations are.') }
            ],
            wrongFeedback: q('Tính số mol H⁺ trước.', 'Find the moles of H⁺ first.'),
            hint: q('Số mol H⁺ phải bằng số mol OH⁻.', 'Moles of H⁺ must equal moles of OH⁻.'),
            explain: q('H⁺ có 0,1 × 30 = 3 mmol. Base có 0,2 mmol trong mỗi mL, nên cần 3 : 0,2 = 15 mL.', 'There are 0.1 × 30 = 3 mmol of H⁺. The base holds 0.2 mmol per mL, so 3 : 0.2 = 15 mL.')
          },
          {
            id: 'c11ph-p5', type: 'order', kind: 'predict',
            prompt: q('Hình ghi nồng độ ion trong bốn cốc ở 25 °C. Xếp theo pH, từ thấp nhất đến cao nhất.', 'The figure gives ion concentrations in four beakers at 25 °C. Order them by pH, lowest first.'),
            figure: { svg: figP5, alt: q('H: [H⁺] = 10⁻³. K: [H⁺] = 10⁻⁹. M: [H⁺] = 10⁻¹. N: [OH⁻] = 10⁻³.', 'H: [H⁺] = 10⁻³. K: [H⁺] = 10⁻⁹. M: [H⁺] = 10⁻¹. N: [OH⁻] = 10⁻³.') },
            items: [
              { text: q('Cốc M', 'Beaker M') },
              { text: q('Cốc H', 'Beaker H') },
              { text: q('Cốc K', 'Beaker K') },
              { text: q('Cốc N', 'Beaker N') }
            ],
            wrongFeedback: q('Có một cốc ghi OH⁻ chứ không phải H⁺. Đổi nó trước.', 'One beaker lists OH⁻, not H⁺. Convert that one first.'),
            hint: q('Tích của H⁺ và OH⁻ là 10⁻¹⁴.', 'H⁺ times OH⁻ is 10⁻¹⁴.'),
            explain: q('Các pH lần lượt là 1, 3, 9 và 11. Cốc N trông giống cốc H, nhưng số ấy là của OH⁻.', 'The pH values are 1, 3, 9 and 11. N looks like H, but its number is for OH⁻.')
          },
          mc('c11ph-p6', 'compute',
            q('Một dung dịch ở 25 °C có [OH⁻] = 0,0001 M. pH của nó là bao nhiêu?', 'A solution at 25 °C has [OH⁻] = 0.0001 M. What is its pH?'),
            [
              [q('pH 10', 'pH 10'), q('Đó là 10⁻⁴, nên [H⁺] = 10⁻¹⁴ : 10⁻⁴ = 10⁻¹⁰.', 'That is 10⁻⁴, so [H⁺] = 10⁻¹⁴ : 10⁻⁴ = 10⁻¹⁰.'), true],
              [q('pH 4', 'pH 4'), q('Đó là số mũ của OH⁻. pH hỏi về ion nào?', 'That is the exponent of OH⁻. Which ion does pH ask about?')],
              [q('pH 18', 'pH 18'), q('Hai số mũ cộng lại phải bằng −14, không phải cộng thêm.', 'The two exponents add up to −14; you added on top.')],
              [q('pH 3', 'pH 3'), q('Nhiều OH⁻ hơn nước cất thì pH trên hay dưới 7?', 'With more OH⁻ than pure water, is pH above or below 7?')]
            ],
            q('Mẹo kiểm tra: base thì pH phải trên 7. Ra số dưới 7 là biết mình đã quên đổi.', 'A quick check: a base must be above 7. A number below 7 means you forgot to convert.'),
            { svg: figP6, alt: q('Cốc có [OH⁻] = 0,0001 M, hỏi pH.', 'A beaker with [OH⁻] = 0.0001 M; find the pH.') })
        ]
      },
      apply: {
        intro: q('Ao tôm, động đất, san hô: ba nơi mà một bậc nhỏ lại là chuyện lớn.', 'A shrimp pond, an earthquake, a coral reef: three places where one small step matters a lot.'),
        questions: [
          mc('c11ph-a1', 'real-world',
            q('Ao tôm có nhiều tảo xanh. Sáng sớm pH 7,5, trưa nắng lên 8,8 dù không ai đổ gì vào ao. Vì sao?', 'A shrimp pond is green with algae. At dawn its pH is 7.5; by a sunny noon it is 8.8, though nobody added anything. Why?'),
            [
              [q('Tảo quang hợp đã hút bớt CO₂', 'Algae used up CO₂ in photosynthesis'), q('Bớt CO₂ thì bớt acid trong nước, nên pH lên.', 'Less CO₂ means less acid in the water, so pH rises.'), true],
              [q('Nắng làm ion H⁺ bay hơi mất', 'The sun made the H⁺ ions evaporate'), q('Ion có bay hơi ra khỏi nước được không?', 'Can ions evaporate from water?')],
              [q('Tôm thải ra chất base khi trời nắng nóng', 'The shrimp give off a base in hot sunshine'), q('Nếu do tôm, ban đêm pH có thôi tăng không?', 'If so, would the pH stop rising at night?')],
              [q('Nước bốc hơi nên pH tăng theo', 'Water evaporated, raising the pH'), q('Nước cạn bớt thì các chất đặc hơn. Có đổi nhiều thế trong một buổi không?', 'With less water, things get more concentrated. That much in one morning?')]
            ],
            q('Đêm tảo thở ra CO₂, pH lại tụt. Người nuôi đo hai lần mỗi ngày để giữ mức chênh này không quá lớn.', 'At night the algae breathe out CO₂ and the pH drops. Farmers measure twice a day to keep the swing small.'),
            { svg: figA1, alt: q('Ao có tảo dưới nắng, pH đi lên.', 'A pond with algae in the sun; pH goes up.') }),
          mc('c11ph-a2', 'connect',
            q('Thang độ lớn động đất: từ 8 lên 9 thì mặt đất rung rộng gấp mười. Thang ấy giống thang pH ở điểm nào?', 'On the earthquake scale, going from 8 to 9 makes the ground shake ten times wider. How is that scale like the pH scale?'),
            [
              [q('Con số càng to thì càng nhiều', 'A larger number means more'), q('pH càng to thì H⁺ nhiều hay ít?', 'Does a larger pH mean more H⁺ or less?')],
              [q('Đều bắt đầu từ 0 và dừng ở 14', 'Both start at 0 and stop at 14'), q('Có trận động đất nào tới 14 chưa?', 'Has any earthquake reached 14?')],
              [q('Đều đo được bằng giấy đổi màu', 'Both are read from paper that changes colour'), q('Máy đo động đất vẽ ra cái gì?', 'What does an earthquake recorder draw?')],
              [q('Thêm một bậc là nhân, không phải cộng', 'One more step multiplies instead of adding'), q('Cả hai đều ghi số mũ thay cho số thật.', 'Both write the exponent instead of the real number.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai thang chạy ngược chiều. Động đất số to là mạnh, còn pH số nhỏ mới nhiều H⁺.', 'The picture breaks at one point: the scales run opposite ways. A large number is a strong quake, but a small pH is a lot of H⁺.'),
            { svg: figA2, alt: q('Vết ghi động đất độ 8 nhỏ hơn, độ 9 lớn hơn.', 'A smaller trace for 8 and a larger one for 9.') }),
          {
            id: 'c11ph-a3', type: 'open', kind: 'explain',
            prompt: q('Vì hút thêm CO₂, nước biển đã đi từ pH 8,2 xuống 8,1. Bạn con nói: “Có 0,1 thôi, không đáng lo.” Con trả lời thế nào?', 'By taking in more CO₂, the sea has gone from pH 8.2 to 8.1. A friend says: “Only 0.1, nothing to worry about.” What do you answer?'),
            figure: { svg: figA3, alt: q('Biển có san hô hút CO₂, pH đi xuống.', 'A sea with coral takes in CO₂; pH goes down.') },
            points: [
              q('Thang pH là thang nhân, bước nhỏ vẫn là thay đổi lớn.', 'The pH scale multiplies, so a small step is a big change.'),
              q('Giảm 0,1 nghĩa là H⁺ tăng khoảng một phần tư.', 'A drop of 0.1 means about a quarter more H⁺.'),
              q('Nhiều H⁺ hơn thì san hô, ốc khó xây vỏ đá vôi.', 'More H⁺ makes it harder for coral and shellfish to build shells.')
            ],
            model: q('Thang pH là thang nhân, nên bước nhỏ vẫn là thay đổi lớn. Giảm 0,1 nghĩa là H⁺ trong mỗi lít tăng khoảng một phần tư. Nhiều H⁺ hơn thì san hô và ốc khó xây vỏ đá vôi, và cả đại dương đều như thế.', 'The pH scale multiplies, so a small step is a big change. A drop of 0.1 means about a quarter more H⁺ in each litre. More H⁺ makes it harder for coral and shellfish to build shells, and it is the whole ocean.'),
            explain: q('Mười mũ 0,1 bằng khoảng 1,26. Nước biển vẫn hơi base, nhưng đổi nhanh hơn sinh vật kịp quen.', 'Ten to the 0.1 is about 1.26. The sea is still slightly alkaline, but it changes faster than living things can adapt.')
          }
        ],
        mission: q('Tìm chữ “pH” trên nhãn ba món ở nhà, như nước khoáng, sữa tắm, dầu gội. Xếp theo lượng H⁺ từ nhiều tới ít. Món đầu hơn món cuối khoảng mấy lần?', 'Find “pH” on the labels of three things at home, such as mineral water, shower gel and shampoo. Order them from most H⁺ to least. About how many times more has the first than the last?')
      },
      review: {
        cards: [
          { id: 'c11ph-r1', front: q('pH được tính thế nào?', 'How is pH worked out?'), back: q('pH = −lg [H⁺]. Nếu [H⁺] = 10⁻ⁿ thì pH = n.', 'pH = −log [H⁺]. If [H⁺] = 10⁻ⁿ, pH = n.') },
          { id: 'c11ph-r2', front: q('pH giảm 2 bậc thì H⁺ thế nào?', 'pH falls by 2: what about H⁺?'), back: q('Nhiều gấp 100 lần.', 'There is 100 times more.') },
          { id: 'c11ph-r3', front: q('Acid mạnh khác acid yếu ở đâu?', 'How do strong and weak acids differ?'), back: q('Mạnh thì tách hết thành ion, yếu thì chỉ tách một phần.', 'Strong ones split fully into ions, weak ones only in part.') },
          { id: 'c11ph-r4', front: q('[H⁺] và [OH⁻] liên hệ thế nào ở 25 °C?', 'How are [H⁺] and [OH⁻] linked at 25 °C?'), back: q('Tích của chúng luôn bằng 10⁻¹⁴.', 'Their product is always 10⁻¹⁴.') },
          { id: 'c11ph-r5', front: q('Chuẩn độ dùng để làm gì?', 'What is titration for?'), back: q('Tìm nồng độ chưa biết bằng một dung dịch đã biết.', 'To find an unknown concentration using a known solution.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

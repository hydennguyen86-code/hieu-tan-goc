/* Lesson: p11-emf — Nguồn điện, suất điện động, điện trở trong (Vật lí 11, Chương IV, Bài 24 và 26). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-emf/battery-lab'].model, D = M.draw;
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
  var battery = M.battery, lamp = M.lamp;
  function aa(x, y, w, h, c) { return tile(x, y, w, h, c || '#fde68a') + '<rect x="' + (x + w) + '" y="' + (y + h / 2 - 7) + '" width="8" height="14" fill="#64748b"/>'; }
  /** U against I: starts at E and slopes down; k = slope. */
  function fall(x0, y0, w, h, k, col) { return path('M' + x0 + ',' + (y0 - h) + ' L' + (x0 + w) + ',' + r1(y0 - h + k * h), col || '#2563eb', 5); }
  function axes(x0, y0, w, h) { return path('M' + x0 + ',' + (y0 - h) + ' V' + y0 + ' H' + (x0 + w), INK, 3); }

  var figHook = card(tile(30, 44, 120, 62, '#334155') + '<rect x="48" y="34" width="18" height="10" fill="#dc2626"/><rect x="114" y="34" width="18" height="10" fill="#64748b"/>' + big(90, 84, '12 V', '#ffffff', 27) + go(166, 74, 210, 74, INK) + '<circle cx="262" cy="74" r="30" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + path('M300,56 L330,46 M304,74 H336 M300,92 L330,102', '#eab308', 5) + big(366, 84, '?', RED, 36), 124);

  /* learning part 1 */
  var figPump = card(path('M60,126 V28 H340 V126', INK, 4) + path('M60,126 H130 M270,126 H340', INK, 4) + tile(130, 98, 140, 54, '#dcfce7') + go(150, 126, 250, 126, GREEN) + lamp(200, 28) + '<circle cx="60" cy="76" r="9" fill="#2563eb"/><circle cx="340" cy="76" r="9" fill="#2563eb"/>', 162);
  var figEmf = card('<circle cx="56" cy="62" r="37" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' + big(56, 71, '1 C', INK, 25) + go(100, 62, 144, 62, GREEN) + aa(156, 34, 80, 56) + go(256, 62, 296, 62, GREEN) + two(346, 62, '1,5 J', '1.5 J', RED, 27), 124);
  var figInner = card(battery(114, 76, 1, -1) + path('M40,76 H114 M286,76 H360', INK, 4) + big(257, 34, 'r', '#b45309', 26) + lab(200, 138, 'điện trở trong', 'internal resistance', '#b45309'), 174);

  /* learning part 2 */
  var figLoop = card(path('M60,134 H34 V34 H258 V134 H232', INK, 4) + battery(60, 134, 1, -1) + '<rect x="108" y="18" width="76" height="32" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(146, 82, 'R', INK, 27) + big(203, 95, 'r', '#b45309', 26) + tile(276, 48, 118, 72, '#fef9c3') + big(335, 77, 'I = E /', INK, 23) + big(335, 108, 'R + r', INK, 23) + path('M296,86 H374', INK, 3), 172);
  var figDrop = card(tile(24, 18, 352, 36, '#dcfce7') + big(200, 45, 'E', INK, 27) + tile(24, 66, 258, 36, '#bfdbfe') + big(153, 93, 'U', INK, 27) + tile(290, 66, 86, 36, '#fecaca') + big(333, 93, 'I·r', INK, 26), 114);
  var figShort = card(path('M114,88 H70 V28 H330 V88 H286', '#b45309', 9) + battery(114, 88, 1, -1) + go(170, 28, 226, 28, RED), 128);

  /* learning part 3 */
  var figUI = card(axes(60, 144, 210, 116) + fall(60, 134, 190, 96, 0.55) + big(34, 48, 'E', RED, 27) + big(34, 100, 'U', INK, 26) + big(292, 152, 'I', INK, 26) + big(326, 64, 'E − I·r', INK, 24), 164);
  var figSeries = card([0, 1, 2].map(function (i) { return aa(26 + i * 118, 14, 100, 62) + two(76 + i * 118, 42, '1,5 V', '1.5 V', INK, 24); }).join('') + two(200, 112, '4,5 V', '4.5 V', RED, 29), 158);

  /* questions */
  var figC1 = card(aa(30, 22, 170, 62) + big(115, 62, 'AA', INK, 30) + aa(250, 36, 100, 36) + big(300, 63, 'AAA', INK, 25), 106);
  var figC2 = card(tile(30, 22, 100, 76, '#e2e8f0') + two(80, 58, '1,5 V', '1.5 V', INK, 26) + aa(160, 36, 90, 46, '#d6d3d1') + big(330, 74, '? ? ?', RED, 32), 118);
  var figP1 = card(aa(24, 18, 90, 64) + two(69, 46, '1,5 V', '1.5 V', INK, 24) + '<rect x="160" y="32" width="86" height="34" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(203, 58, '2 Ω', INK, 25) + '<circle cx="324" cy="56" r="46" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + two(324, 54, '0,6 A', '0.6 A', INK, 22), 112);
  var figP2 = card(tile(30, 16, 130, 66, '#cbd5e1') + two(95, 46, '0,01 Ω', '0.01 Ω', INK, 25) + [0, 1, 2, 3].map(function (i) { return aa(212 + i * 42, 22, 30, 22) + aa(212 + i * 42, 58, 30, 22); }).join('') + big(296, 116, '2 Ω', INK, 26) + big(95, 116, '12 V', INK, 26), 130);
  var figP3 = card(axes(60, 150, 230, 126) + fall(60, 140, 200, 106, 0.3) + fall(60, 140, 200, 106, 0.85, '#dc2626') + big(34, 46, 'U', INK, 26) + big(312, 158, 'I', INK, 26) + big(284, 74, 'Y', BLUE, 28) + big(284, 128, 'X', RED, 28), 172);
  var figP4 = card(path('M60,140 H34 V34 H258 V140 H232', INK, 4) + battery(60, 140, 1, -1) + '<rect x="102" y="16" width="88" height="36" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(146, 43, '5 Ω', INK, 25) + big(110, 100, '12 V', INK, 25) + big(203, 100, '1 Ω', '#b45309', 25) + big(330, 92, 'U = ?', RED, 30), 178);
  var figP5 = card([['H', 5], ['K', 11], ['M', 2], ['N', 1]].map(function (r, i) { var y = 12 + i * 46; return big(30, y + 28, r[0], RED, 26) + '<rect x="60" y="' + (y + 6) + '" width="' + r[1] * 18 + '" height="28" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + big(330, y + 28, r[1] + ' Ω', INK, 25); }).join(''), 200);
  var figP6 = card(tile(24, 16, 160, 88, '#e0f2fe') + big(104, 50, 'I = 0', INK, 25) + big(104, 90, '9 V', RED, 29) + tile(216, 16, 160, 88, '#fee2e2') + big(296, 50, 'I = 2 A', INK, 25) + big(296, 90, '8 V', RED, 29), 120);
  var figA1 = card(aa(40, 24, 130, 64, '#bbf7d0') + aa(200, 24, 130, 64, '#d6d3d1') + lab(105, 56, 'mới', 'new', INK) + lab(265, 56, 'cũ', 'old', INK), 112);
  var figA2 = card(tile(20, 18, 130, 80, '#fef3c7') + big(85, 70, '20', INK, 36) + go(168, 58, 240, 58, INK) + tile(262, 18, 118, 80, '#dbeafe') + big(321, 70, '17', RED, 36), 116);
  var figA3 = card(aa(40, 20, 150, 74) + two(115, 54, '1,5 V', '1.5 V', INK, 26) + big(270, 70, 'U = ?', RED, 32), 116);
  var figSummary = card(big(116, 42, 'I = E : (R + r)', INK, 22) + big(316, 42, 'U = E − I·r', INK, 22) + battery(114, 92, 1, -1), 130);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-emf',
    version: 1,
    minutes: 40,
    summary: q('Pin ghi 1,5 V nhưng khi chạy máy thì hai cực thường chưa tới 1,5 V. Phần thiếu nằm ngay trong pin, và con tính được nó.', 'A cell says 1.5 V, yet at work its ends often give less. The missing part is inside the cell, and you can work it out.'),
    terms: [q('nguồn điện', 'source'), q('suất điện động', 'electromotive force (emf)'), q('điện trở trong', 'internal resistance'), q('đoản mạch', 'short circuit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 11, Bài 24: Nguồn điện', 'Grade 11 physics: electric sources (Vietnamese)'), url: 'https://www.youtube.com/watch?v=H_WEWE58iNI' },
      { kind: 'video', lang: 'en', source: 'Science Shorts', verified: '2026-12-27', title: q('Suất điện động và điện trở trong (tiếng Anh)', 'EMF and internal resistance'), url: 'https://www.youtube.com/watch?v=9r3Xgd79MFw' }
    ],
    steps: {
      hook: {
        scenario: q('Buổi tối, người lái xe bật đèn pha rồi mới đề máy. Lúc máy đề quay, đèn tối hẳn đi. Máy nổ xong, đèn lại sáng.', 'One evening a driver turns on the headlights, then starts the engine. While the starter turns, the lights go dim. Once the engine runs, they are bright again.'),
        prompt: q('Vì sao đèn tối đi?', 'Why do the lights dim?'),
        figure: { svg: figHook, alt: q('Ắc quy 12 V nối với đèn pha.', 'A 12 V car battery feeds a headlight.') },
        options: [
          { text: q('Ắc quy bị cạn trong giây lát', 'The battery runs empty for a moment') },
          { text: q('Dây đèn bị ngắt khi đề máy', 'The lamp wire is cut while starting') },
          { text: q('Ắc quy lúc đó đưa ra ít vôn hơn', 'The battery gives out fewer volts then') }
        ],
        answer: 2,
        reveal: q('Máy đề cần dòng hàng trăm ampe. Dòng ấy cũng phải đi qua chính ắc quy, và ắc quy cũng cản điện. Một phần số vôn bị giữ lại bên trong, đèn chỉ nhận phần còn lại.', 'The starter needs hundreds of amperes. That current must also pass through the battery itself, and the battery resists too. Some of the volts stay inside, and the lights get only the rest.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-emf/battery-lab',
        tasks: [
          { id: 'p11em-t1', auto: true, text: q('Mở Vôn ở hai cực. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Volts at the ends. Get 4 cases right on the first guess.') },
          { id: 'p11em-t2', auto: true, text: q('Mở Dòng trong mạch. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Current in the loop. Get 4 cases right on the first guess.') },
          { id: 'p11em-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi nào r lớn mà số vôn ở hai cực vẫn không sụt?', 'Answer for yourself, then tick: when does a large r cause no drop in volts?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Pin làm việc gì?', 'What does a cell do?'),
            items: [
              { svg: figPump, alt: q('Trong nguồn, điện tích được đẩy về cực dương.', 'Inside the source, charge is pushed back to the plus end.'), text: q('Ngoài mạch, điện tích đi từ cực dương sang cực âm. Trong pin, phản ứng hoá học đẩy nó trở lại, dòng không tắt.', 'Outside, charge goes from plus to minus. Inside the source, chemical reactions push it back, so the current keeps going.') },
              { svg: figEmf, alt: q('Mỗi culông đi qua pin nhận 1,5 J.', 'Each coulomb passing the cell receives 1.5 J.'), text: q('**Suất điện động** E = A/q là công nguồn làm cho mỗi culông. Pin 1,5 V trao cho mỗi culông 1,5 J.', 'The **emf** E = A/q is the work the source does on each coulomb. A 1.5 V cell hands each coulomb 1.5 J.') },
              { svg: figInner, alt: q('Trong nguồn có cả điện trở trong r.', 'The source also holds an internal resistance r.'), text: q('Ruột pin cũng làm bằng vật chất, nên cũng cản điện. Đó là **điện trở trong** r.', 'The inside of a cell is made of matter, so it hinders current too. That is its **internal resistance** r.') }
            ]
          },
          { type: 'check', question: mc('p11em-c1', 'predict',
            q('Pin AA to và pin AAA nhỏ, cùng loại, đều ghi 1,5 V. Pin to hơn pin nhỏ ở điểm nào?', 'A large AA cell and a small AAA cell of the same type both say 1.5 V. In what does the large one win?'),
            [
              [q('Cho mỗi culông nhiều năng lượng hơn pin nhỏ', 'It gives each coulomb more energy than the small one'), q('Số vôn đã nói về mỗi culông. Hai số có khác nhau không?', 'The volts already speak of each coulomb. Do they differ?')],
              [q('Đẩy được nhiều culông hơn trước khi cạn', 'It moves more coulombs before it is empty'), q('Nhiều hoá chất hơn thì làm việc được lâu hơn.', 'More chemicals, so it can work longer.'), true],
              [q('Hai cực chênh nhau nhiều vôn hơn', 'Its two ends differ by more volts'), q('Trên vỏ hai pin ghi gì?', 'What do the two labels say?')],
              [q('Không hơn gì, chỉ to cho dễ cầm', 'In nothing; it is just easier to hold'), q('Vậy sao đèn pin to lại dùng pin to?', 'Then why do big torches take big cells?')]
            ],
            q('Suất điện động do loại hoá chất quyết định, không do kích cỡ. Vì thế AA và AAA cùng số vôn.', 'The emf comes from the chemistry, not the size. That is why AA and AAA share the same volts.'),
            { svg: figC1, alt: q('Pin AA to và pin AAA nhỏ.', 'A large AA cell and a small AAA cell.') }) },
          {
            type: 'chain',
            title: q('Số vôn bị giữ lại', 'The volts kept inside'),
            items: [
              { svg: figLoop, alt: q('Mạch kín gồm R ngoài và r trong nguồn.', 'A closed loop with R outside and r in the source.'), text: q('Dòng đi một vòng, qua cả R lẫn r. Vì vậy I = E : (R + r).', 'The current goes all the way round, through both R and r. So I = E : (R + r).') },
              { svg: figDrop, alt: q('E chia thành U và I·r.', 'E splits into U and I·r.'), text: q('E chia làm hai phần: I·r mất trong nguồn, còn lại U = E − I·r đưa ra ngoài.', 'E splits in two: I·r is lost inside, and U = E − I·r goes to the circuit.') },
              { svg: figShort, alt: q('Dây dày nối thẳng hai cực pin.', 'A thick wire joins the two ends directly.'), text: q('Nối thẳng hai cực là **đoản mạch**: R gần 0, dòng lớn nhất, pin nóng và có thể cháy. Đừng thử.', 'Joining the ends directly is a **short circuit**: R near 0, the largest current, a hot cell that may burn. Never try it.') }
            ]
          },
          { type: 'check', question: mc('p11em-c2', 'explain',
            q('Một pin cũ đo bằng vôn kế vẫn được gần 1,5 V. Lắp vào ô tô đồ chơi thì xe không chạy. Vì sao?', 'An old cell still reads nearly 1.5 V on a voltmeter. Put into a toy car, it will not move it. Why?'),
            [
              [q('Vôn kế chỉ đo đúng với pin mới', 'Voltmeters are right only for new cells'), q('Vôn kế có biết pin mấy tuổi không?', 'Does a voltmeter know the age of a cell?')],
              [q('Xe đồ chơi cần loại pin nhiều vôn hơn', 'The toy needs a cell with more volts'), q('Pin mới 1,5 V vẫn chạy được xe đó mà.', 'A new 1.5 V cell runs it well.')],
              [q('Pin có r lớn, có dòng là sụt vôn', 'Its r is huge: current drops the volts'), q('Vôn kế lấy rất ít dòng nên không làm lộ ra điều đó.', 'A voltmeter takes so little current that this stays hidden.'), true],
              [q('Trong pin đã hết sạch electron', 'The cell has run out of electrons'), q('Electron đi vòng rồi quay lại. Chúng có mất đi không?', 'Electrons go round and return. Do they vanish?')]
            ],
            q('Muốn biết pin còn tốt không, phải đo khi pin đang chạy một thứ gì đó.', 'To know whether a cell is good, measure it while it is running something.'),
            { svg: figC2, alt: q('Vôn kế chỉ 1,5 V, bên cạnh là pin cũ.', 'A voltmeter reads 1.5 V next to an old cell.') }) },
          {
            type: 'chain',
            title: q('Đo và ghép pin', 'Measuring and joining cells'),
            items: [
              { svg: figUI, alt: q('Đồ thị U theo I là đường đi xuống từ E.', 'U against I slopes down from E.'), text: q('Lấy dòng càng lớn, U càng tụt. Kéo đường thẳng về chỗ I = 0 thì đọc được E, độ dốc cho biết r.', 'Draw more current and U sinks further. Follow the line back to I = 0 to read E; the slope tells you r.') },
              { svg: figSeries, alt: q('Ba pin 1,5 V nối tiếp cho 4,5 V.', 'Three 1.5 V cells in series give 4.5 V.'), text: q('Nối tiếp các pin cùng chiều thì cộng các E lại, nhưng các r cũng cộng theo.', 'Cells in series facing one way add up their E, but their r add up too.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ở bài này E là suất điện động, đo bằng vôn. Đừng lẫn với cường độ điện trường, cũng viết là E.', 'Here E is the emf, in volts. Do not mix it up with electric field strength, also written E.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('I = E : (R + r), U = E − I·r.', 'I = E : (R + r), U = E − I·r.') },
        keyPoints: [
          { svg: figEmf, alt: q('Mỗi culông nhận 1,5 J.', 'Each coulomb receives 1.5 J.'), text: q('E là công nguồn làm cho mỗi culông.', 'E is the work done on each coulomb.') },
          { svg: figLoop, alt: q('Mạch gồm R và r.', 'A loop with R and r.'), text: q('Dòng đi qua cả R và r: I = E : (R + r).', 'Current passes R and r: I = E : (R + r).') },
          { svg: figDrop, alt: q('E gồm U và I·r.', 'E is U plus I·r.'), text: q('Hai cực chỉ còn U = E − I·r.', 'The ends keep U = E − I·r.') }
        ],
        links: [
          { lesson: 'p11-resistance', note: q('r cũng là điện trở, chỉ khác là nó nằm trong nguồn.', 'r is a resistance as well; it just sits inside the source.') },
          { lesson: 'p11-potential', note: q('Vôn là jun trên mỗi culông. Nguồn là nơi trao số jun ấy.', 'A volt is a joule per coulomb. The source is where those joules are handed out.') }
        ]
      },
      practice: {
        questions: [
          mc('p11em-p1', 'find-error',
            q('Bình đo pin lúc chưa nối gì được 1,5 V. Bình nối pin với điện trở 2 Ω và tính ra dòng 0,75 A, nhưng ampe kế chỉ 0,6 A. Bình quên điều gì?', 'Binh reads 1.5 V on a cell joined to nothing. With a 2 Ω resistor Binh expects 0.75 A, but the ammeter says 0.6 A. What did Binh forget?'),
            [
              [q('Đổi ampe ra miliampe', 'To change amperes into milliamperes'), q('Đổi đơn vị có làm số đo nhỏ đi một chút như vậy không?', 'Would a change of unit make it just a little smaller?')],
              [q('Điện trở 2 Ω đã dùng bớt dòng', 'That the 2 Ω resistor uses up some current'), q('Dòng trước và sau điện trở có khác nhau không?', 'Does the current differ before and after it?')],
              [q('Phải lấy 2 chia cho 1,5', 'To divide 2 by 1.5'), q('Ôm chia vôn thì ra đại lượng gì?', 'What would ohms over volts give?')],
              [q('Pin cũng cản điện', 'That the cell resists too'), q('Cả vòng cản 2,5 Ω, nhiều hơn 2 Ω ở ngoài.', 'The whole loop resists 2.5 Ω, more than the 2 Ω outside.'), true]
            ],
            q('Sai lệch này không phải do đo ẩu. Chính nó cho Bình biết điện trở trong của pin.', 'This gap is not careless measuring. It is what tells Binh the internal resistance.'),
            { svg: figP1, alt: q('Pin 1,5 V, điện trở 2 Ω, ampe kế chỉ 0,6 A.', 'A 1.5 V cell, a 2 Ω resistor, an ammeter at 0.6 A.') }),
          mc('p11em-p2', 'what-if',
            q('Ắc quy ô tô 12 V có r = 0,01 Ω. Dãy tám pin AA cũng 12 V, có r = 2 Ω. Nếu chẳng may bị chập hai cực, dòng của ắc quy so với dãy pin thế nào?', 'A 12 V car battery has r = 0.01 Ω. A row of eight AA cells, also 12 V, has r = 2 Ω. If their ends are shorted by accident, how do the currents compare?'),
            [
              [q('Như nhau, vì cùng 12 V', 'Equal, as both are 12 V'), q('Khi R gần bằng 0, cái gì còn cản dòng?', 'When R is near 0, what still hinders the current?')],
              [q('Ắc quy yếu hơn, vì r nhỏ hơn', 'The car battery’s is weaker, as its r is smaller'), q('Cản ít đi thì dòng mạnh lên hay yếu đi?', 'Does less hindrance mean more current or less?')],
              [q('Ắc quy mạnh gấp 200 lần', 'The car battery’s is 200 times stronger'), q('Khoảng 1200 A so với 6 A.', 'About 1200 A against 6 A.'), true],
              [q('Ắc quy mạnh gấp đôi', 'The car battery’s is twice as strong'), q('So 0,01 với 2 xem hơn kém mấy lần.', 'Compare 0.01 with 2: how many times?')]
            ],
            q('Dòng ấy đủ làm chảy cờ lê. Vì vậy thợ sửa xe luôn tháo cực âm trước khi làm việc gần ắc quy.', 'That can melt a spanner. This is why mechanics take off the minus lead before working near a car battery.'),
            { svg: figP2, alt: q('Ắc quy 12 V, 0,01 Ω và tám pin AA, 2 Ω.', 'A 12 V battery, 0.01 Ω, and eight AA cells, 2 Ω.') }),
          mc('p11em-p3', 'explain',
            q('Hai pin X và Y có cùng suất điện động. Trên đồ thị U theo I, đường của X dốc hơn hẳn. Vì sao?', 'Cells X and Y have the same emf. On a graph of U against I, the line for X is much steeper. Why?'),
            [
              [q('Vì X đẩy điện tích mạnh hơn', 'Because X pushes charge harder'), q('Hai đường bắt đầu ở cùng một chỗ. Chỗ đó là gì?', 'Both lines start at the same place. What is it?')],
              [q('Vì thêm một ampe thì X mất nhiều vôn hơn', 'Because each extra ampere costs X more volts'), q('Mất nhiều vôn cho mỗi ampe tức là r lớn.', 'More volts lost per ampere means a larger r.'), true],
              [q('Vì X bị lắp ngược cực trong lúc đo', 'Because X was put in backwards during the test'), q('Lắp ngược thì số vôn bắt đầu có như nhau không?', 'If reversed, would the lines start at the same volts?')],
              [q('Vì X còn mới', 'Because X is newer'), q('Pin mới có r lớn hay nhỏ?', 'Does a new cell have a large or small r?')]
            ],
            q('Theo dõi đồ thị này qua nhiều tháng, con thấy pin già đi: chỗ bắt đầu gần như đứng yên, còn đường cứ dốc thêm.', 'Follow this graph for months and you can watch a cell age: the start hardly moves while the line gets steeper.'),
            { svg: figP3, alt: q('Hai đường cùng gốc, đường X dốc hơn đường Y.', 'Two lines from one start; X is steeper than Y.') }),
          {
            id: 'p11em-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nguồn có suất điện động 12 V, điện trở trong 1 Ω, nối với điện trở 5 Ω. Hiệu điện thế giữa hai cực nguồn là bao nhiêu vôn?', 'A source with an emf of 12 V and an internal resistance of 1 Ω feeds a 5 Ω resistor. How many volts are there between its ends?'),
            figure: { svg: figP4, alt: q('Nguồn 12 V, 1 Ω nối với 5 Ω.', 'A 12 V, 1 Ω source joined to 5 Ω.') },
            answer: 10, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 12, feedback: q('Đó là khi chưa có dòng. Bây giờ mạch đang kín.', 'That is with no current. Now the circuit is closed.') },
              { value: 2, feedback: q('Đó là số vôn bị giữ lại bên trong. Phần đưa ra ngoài còn bao nhiêu?', 'Those are the volts kept inside. How many go out?') }
            ],
            wrongFeedback: q('Tìm dòng điện của cả vòng trước.', 'Find the current of the whole loop first.'),
            hint: q('Cả vòng cản 5 + 1 ôm.', 'The whole loop resists 5 + 1 ohms.'),
            explain: q('Dòng là 12 : 6 = 2 A, bên trong giữ lại 2 V. Thử lại phía ngoài: 2 × 5 = 10 V, khớp.', 'The current is 12 : 6 = 2 A, and 2 V stay inside. Check from outside: 2 × 5 = 10 V, a match.')
          },
          {
            id: 'p11em-p5', type: 'order', kind: 'predict',
            prompt: q('Một nguồn 6 V, điện trở trong 1 Ω, lần lượt nối với bốn điện trở trong hình. Xếp theo hiệu điện thế hai cực nguồn, từ thấp nhất đến cao nhất.', 'A 6 V source with internal resistance 1 Ω is joined to the four resistors in turn. Order them by the voltage between its ends, lowest first.'),
            figure: { svg: figP5, alt: q('H: 5 Ω. K: 11 Ω. M: 2 Ω. N: 1 Ω.', 'H: 5 Ω. K: 11 Ω. M: 2 Ω. N: 1 Ω.') },
            items: [
              { text: q('Điện trở N', 'Resistor N') },
              { text: q('Điện trở M', 'Resistor M') },
              { text: q('Điện trở H', 'Resistor H') },
              { text: q('Điện trở K', 'Resistor K') }
            ],
            wrongFeedback: q('Lần nào dòng mạnh nhất? Lần đó nguồn giữ lại nhiều vôn nhất.', 'Which one draws the most current? Then the source keeps the most volts.'),
            hint: q('Điện trở ngoài nhỏ thì dòng lớn.', 'A small outside resistance means a large current.'),
            explain: q('Các số lần lượt là 3 V, 4 V, 5 V và 5,5 V. Điện trở ngoài càng lớn, số vôn càng gần 6 nhưng không bao giờ vượt.', 'They are 3 V, 4 V, 5 V and 5.5 V. The larger the outside resistance, the closer to 6, but never above.')
          },
          mc('p11em-p6', 'compute',
            q('Khi mạch hở, vôn kế ở hai cực nguồn chỉ 9 V. Khi có dòng 2 A, nó chỉ 8 V. Điện trở trong của nguồn là bao nhiêu?', 'With the circuit open, a voltmeter across a source reads 9 V. With a current of 2 A it reads 8 V. What is the internal resistance?'),
            [
              [q('0,5 Ω', '0.5 Ω'), q('Mất 1 V khi có 2 A.', 'One volt is lost at 2 A.'), true],
              [q('4 Ω', '4 Ω'), q('Đó là 8 chia 2, tức là điện trở bên ngoài.', 'That is 8 over 2, the resistance outside.')],
              [q('4,5 Ω', '4.5 Ω'), q('Đó là điện trở của cả vòng. Hãy bớt phần ngoài.', 'That is the whole loop. Take off the outside part.')],
              [q('2 Ω', '2 Ω'), q('Con chia ngược rồi. Ôm là vôn trên ampe.', 'You divided the wrong way round. Ohms are volts per ampere.')]
            ],
            q('Chỉ cần hai lần đọc vôn kế và một lần đọc ampe kế là biết ruột nguồn, không phải mổ nó ra.', 'Two voltmeter readings and one ammeter reading reveal the inside, with no need to cut it open.'),
            { svg: figP6, alt: q('Mạch hở 9 V; có dòng 2 A thì 8 V.', 'Open circuit 9 V; at 2 A, 8 V.') })
        ]
      },
      apply: {
        intro: q('Điều khiển tivi, tiệm bánh: chỗ nào cũng có phần bị giữ lại dọc đường.', 'A TV remote, a cake shop: something is always kept back on the way.'),
        questions: [
          mc('p11em-a1', 'real-world',
            q('Điều khiển tivi dùng hai pin nối tiếp. Sách hướng dẫn dặn thay cả hai cùng lúc, đừng lắp một mới một cũ. Lí do chính là gì?', 'A TV remote uses two cells in series. The manual says to change both at once, never one new with one old. What is the main reason?'),
            [
              [q('Dòng của pin mới vẫn bị pin cũ cản lại', 'The old cell still hinders the new one’s current'), q('Hai pin cùng một vòng, nên r lớn của pin cũ chặn cả hai.', 'They share one loop, so the old cell’s large r holds back both.'), true],
              [q('Pin cũ hút điện của pin mới cho tới khi cả hai đầy bằng nhau', 'The old cell drinks from the new one until both are equally full'), q('Pin này không sạc được. Nó có đầy lại được không?', 'These cells cannot be recharged. Can one fill up again?')],
              [q('Pin khác ngày sản xuất thì khác số vôn ghi trên vỏ', 'Cells of different dates have different volts on the label'), q('Con xem vỏ hai pin AA mua ở hai năm: ghi mấy vôn?', 'Look at AA cells bought in two different years: what do they say?')],
              [q('Để hãng bán thêm pin', 'So the maker sells more cells'), q('Có thể, nhưng hãy thử nghĩ tới dòng điện trong vòng.', 'Maybe, but think about the current in the loop.')]
            ],
            q('Pin cũ cạn trước mà dòng vẫn bị ép qua, nên nó dễ chảy nước và làm hỏng máy.', 'The old one runs out first while current is still forced through, so it may leak and ruin the device.'),
            { svg: figA1, alt: q('Một pin mới và một pin cũ nối tiếp.', 'A new and an old cell in series.') }),
          mc('p11em-a2', 'connect',
            q('Tiệm phát cho mỗi bạn giao hàng 20 cái bánh. Cửa tiệm chật, chen nhau ra làm rơi mất 3 cái, nên mỗi bạn mang ra đường 17 cái. Con số 17 giống gì trong mạch điện?', 'A shop gives each runner 20 cakes. The shop is cramped, and squeezing out costs 3, so each carries 17 into the street. What in a circuit is the 17 like?'),
            [
              [q('Suất điện động của nguồn', 'The emf of the source'), q('Cái đó giống số bánh được phát lúc đầu.', 'That is like the cakes handed out at first.')],
              [q('Cường độ dòng điện', 'The current'), q('Cái đó giống số bạn đi qua cửa mỗi phút.', 'That is like the runners passing the door each minute.')],
              [q('Điện trở trong', 'The internal resistance'), q('Cái đó giống độ chật của cửa tiệm.', 'That is like how cramped the shop is.')],
              [q('Số vôn đưa ra mạch ngoài', 'The volts sent outside'), q('Càng đông bạn chen thì số này càng tụt.', 'The more runners squeeze, the lower it falls.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bánh rơi thì bỏ, còn năng lượng bị giữ lại biến thành nhiệt làm nguồn nóng lên.', 'The picture breaks at one point: dropped cakes are waste, but the energy kept back becomes heat that warms the source.'),
            { svg: figA2, alt: q('Tiệm phát 20 cái, ra đường còn 17.', 'The shop gives 20; 17 reach the street.') }),
          {
            id: 'p11em-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Vỏ pin ghi 1,5 V, vậy lúc nào hai cực pin cũng chênh nhau 1,5 V.” Con giải thích lại cho bạn thế nào?', 'A friend says: “The label says 1.5 V, so its ends always differ by 1.5 V.” How do you explain it better?'),
            figure: { svg: figA3, alt: q('Pin ghi 1,5 V, U hai cực chưa biết.', 'A cell marked 1.5 V with unknown U.') },
            points: [
              q('1,5 V là suất điện động, tức công pin làm cho mỗi culông.', '1.5 V is the emf, the work done on each coulomb.'),
              q('Khi có dòng, một phần vôn bị giữ lại ở điện trở trong.', 'With a current, some volts are kept by the internal resistance.'),
              q('Khi mạch hở, không có dòng nên hai cực chênh đủ 1,5 V.', 'With the circuit open there is no current, so the full 1.5 V shows.')
            ],
            model: q('1,5 V là suất điện động: công pin làm cho mỗi culông. Khi có dòng, một phần vôn bị giữ lại ở điện trở trong, nên hai cực chỉ còn U = E − I·r. Khi mạch hở, không có dòng, hai cực mới chênh đủ 1,5 V.', '1.5 V is the emf: the work the cell does on each coulomb. With a current, some volts are kept by the internal resistance, so the ends show U = E − I·r. With the circuit open there is no current, and the full 1.5 V shows.'),
            explain: q('Dòng càng lớn, chỗ khác nhau càng rõ. Đồng hồ treo tường lấy rất ít dòng nên pin gần cạn vẫn chạy được.', 'The larger the current, the clearer the gap. A wall clock draws so little that a nearly empty cell still runs it.')
          }
        ],
        mission: q('Mở nắp một món đồ dùng nhiều pin. Vẽ lại chiều từng pin rồi cộng số vôn. Lắp lại đúng như cũ, và đừng để vật kim loại chạm hai cực.', 'Open a device that takes several cells. Sketch which way each one faces and add up the volts. Put them back as they were, and keep metal away from the ends.')
      },
      review: {
        cards: [
          { id: 'p11em-r1', front: q('Suất điện động là gì?', 'What is emf?'), back: q('Công nguồn làm cho mỗi culông: E = A/q, đơn vị vôn.', 'The work the source does on each coulomb: E = A/q, in volts.') },
          { id: 'p11em-r2', front: q('Dòng trong mạch kín tính thế nào?', 'How do you find the current in a closed loop?'), back: q('I = E : (R + r).', 'I = E : (R + r).') },
          { id: 'p11em-r3', front: q('Vì sao U ở hai cực nhỏ hơn E?', 'Why is U at the ends below E?'), back: q('Dòng đi qua r làm mất I·r ngay trong nguồn.', 'The current through r loses I·r inside the source.') },
          { id: 'p11em-r4', front: q('Khi nào U bằng E?', 'When does U equal E?'), back: q('Khi mạch hở, không có dòng.', 'When the circuit is open and no current flows.') },
          { id: 'p11em-r5', front: q('Đoản mạch nguy hiểm vì sao?', 'Why is a short circuit dangerous?'), back: q('R gần 0 nên chỉ còn r cản; dòng rất lớn, sinh nhiều nhiệt.', 'R is near 0, so only r hinders; the current is huge and makes much heat.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: c8-auto-vest — Áo phao tự phồng: rớt xuống nước là căng, ai bơm vậy? /
 * The self-inflating life jacket: who pumps it when it hits the water?
 * Mở rộng KHTN 8 — Hoá học: Mol và dung dịch (hoà tan chất tan trong dung môi, thể tích mol khí).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - RNLI (rnli.org/-/media/rnli/downloads/1983319_choose_it_wear_it_final_may_19.pdf) [trích]:
 *   viên nhỏ giữ lò xo mạnh, gặp nước tan nhanh, lò xo đẩy kim chọc chai CO₂; có dây giật tay và ống thổi.
 * - Mullion (mullion-pfd.com/en/technical/inflation-systems/halkey-roberts-alpha-auto) [trích]:
 *   viên muối ép tan trong nước, thả lò xo, kim đâm chai; chai 33 g, 38 g và 60 g.
 * - UML (uml.co.uk/automatic-vs-manual-lifejacket-inflation-systems-understanding-uml-and-industry-differences/) [trích]:
 *   bung sau chừng 2 tới 3 giây dưới nước, căng đủ sau 4 tới 5 giây; nên cân chai để biết còn đủ khí.
 * - Đội hỗ trợ tuần duyên Mỹ (wow.uscgaux.info/Uploads_wowII/070-04-03/Inflatable_Life_Jacket__Basics__CGAuxDec09_.pdf) [trích]:
 *   chai 33 g; nơi ẩm viên dễ hư; bơm căng để qua đêm kiểm xì; bung rồi thì thay viên và chai.
 * - AN TOÀN: Hội đồng An toàn Đi thuyền Mỹ (www.safeboatingcouncil.org/resources/faqs/) [trích]:
 *   áo tự phồng chỉ dành cho người trên 16 tuổi; dưới 16 tuổi dùng áo phao xốp vừa cỡ.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Marico Việt Nam, https://www.youtube.com/watch?v=RKBZEOfq40I [đọc trọn lời thoại, tiếng Việt]
 *   + MarineWarehouse, https://www.youtube.com/watch?v=SnkrFRdxoOU [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-auto-vest/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, vest = D.vest, saltPill = D.saltPill,
    springPin = D.springPin, bottle = D.bottle, co2Dots = D.co2Dots;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    VEST = '#f97316', GAS = '#16a34a', WATER = '#bfdbfe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|g|L|mol|bar|°C|giờ|năm|tuổi|lần|câu|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (s|seconds?|g|L|mol|bar|°C|h|hours?|years?|runs?|cases?|pills?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 18, 216, 152, '#f8fafc', SLATE, 2, 10) +
    rect(16, 118, 212, 50, WATER, 'none', 0) +
    vest(22, 34, false) + go(96, 76, 128, 76, BLUE, 3.5) + vest(138, 34, true) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'ai bơm căng áo phao vậy?', 'who inflates the jacket?', BLUE),
    246
  );

  var figTrigger = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    rect(16, 108, 368, 46, WATER, 'none', 0) +
    saltPill(64, 86, 16, 9) + go(88, 86, 116, 86, BLUE, 3) +
    springPin(124, 86, 62) + go(194, 86, 220, 86, RED, 3) +
    bottle(228, 56, 60) + co2Dots([[268, 72], [282, 86], [272, 98]]) +
    vest(298, 42, true) +
    lab(200, 192, 'muối tan, kim chọc chai CO₂', 'salt dissolves, CO₂ opens', BLUE),
    226
  );

  var figGas = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    bottle(54, 54, 66) + co2Dots([[62, 82], [72, 90], [64, 100], [72, 104]]) +
    go(96, 86, 164, 86, GAS, 4) +
    vest(184, 36, true) + co2Dots([[198, 64], [244, 64], [220, 48], [202, 96], [244, 96]]) +
    lab(200, 192, 'cùng số mol nở rộng hơn', 'same moles fill more space', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về áo phao', 'Two real vest numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Bung sau chừng 2–3 giây', 'Fires in ~2–3 seconds', BLUE) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Chai phổ biến: 33 g CO₂', 'Common bottle: 33 g CO₂', GREEN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', SLATE, 2, 10) +
    saltPill(48, 72, 14, 8) + springPin(70, 72, 46) + bottle(132, 42, 56) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    vest(262, 30, true) + co2Dots([[280, 62], [318, 62]]) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'muối tan ra', 'salt dissolves', BLUE) +
    lab(298, 168, 'CO₂ làm căng', 'CO₂ inflates', GREEN) +
    lab(102, 228, '2–3 giây', '2–3 sec', AMBER) +
    lab(298, 228, 'mặc áo xốp', 'wear foam', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    vest(86, 46, true) +
    
    
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chưa xuống nước sao tự bung?', 'why fire without water?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 146, '#eff6ff', LINE, 2, 10) +
    saltPill(66, 112, 15, 8) + same(66, 52, '10°C', BLUE, 22) +
    rect(128, 20, 102, 146, '#fff7ed', LINE, 2, 10) +
    saltPill(178, 112, 15, 8) + same(178, 52, '25°C', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 96, 210, 68, WATER, 'none', 0) +
    saltPill(84, 118, 16, 8) + go(110, 118, 146, 118, BLUE, 3) +
    rect(154, 98, 54, 40, '#e2e8f0', LINE, 2, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which change matches?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    vest(42, 46, true) + bottle(156, 62, 58) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bottle(46, 60, 62) + go(84, 90, 120, 90, BLUE, 3.5) + vest(128, 46, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đổi sang nitrogen thì sao?', 'switch to nitrogen: what?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '12,395 L CO₂', '12.395 L CO₂', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '24,79 L/mol', '24.79 L/mol', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'vỏ 120 g', 'shell 120 g', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cả chai nặng bao nhiêu g?', 'total bottle mass in g?', RED),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '24', '2'],
      ['B', '60', '12'],
      ['C', '38', '4'],
      ['D', '33', '8']
    ];
    var s = lab(52, 28, 'Bộ', 'Kit', INK) +
      lab(176, 28, 'Khí (g)', 'Gas (g)', GREEN) +
      lab(314, 28, 'Bung (s)', 'Time (s)', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-kit="' + r[0] + '" data-gas="' + r[1] + '" data-sec="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'đội cứu hộ chọn bộ nào?', 'which kit fits rescue?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    vest(30, 44, true) + vest(132, 44, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    saltPill(66, 94, 18, 10) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    saltPill(178, 94, 18, 10) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so viên mới và 3 năm sao?', 'compare new vs 3-year how?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ áo phao đặt trên ghế trung tính, KHÔNG vẽ trẻ em mặc áo tự phồng */
    rect(44, 116, 162, 20, '#e2e8f0', SLATE, 2, 4) +
    vest(86, 38, false) +
    path('M140,94 L164,112', RED, 2.5) + dot(166, 114, 5, RED, '#7f1d1d', 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altTrigger = q('Viên muối trắng gặp nước xanh dương tan ra, lò xo xám đẩy kim chọc chai khí xám bạc làm chấm xanh lá khí CO₂ tràn vào áo phao cam căng phồng.',
    'White salt pill dissolves in blue water, grey spring and pin pierce silver CO₂ bottle, green gas dots inflate orange vest.');
  var altGas = q('Chai khí nhỏ chứa các chấm CO₂ nén chặt, mũi tên chỉ sang áo phao cam căng phồng với cùng số chấm khí tản rộng.',
    'Small cylinder holds tightly packed CO₂ dots; arrow points to inflated orange vest where the same moles spread wide.');
  var altReal = q('Hai khung số thật về áo phao tự phồng: bung sau chừng 2–3 giây dưới nước và chai khí phổ biến chứa 33 g CO₂.',
    'Two real-figure cards: fires in ~2–3 seconds underwater; common gas bottle holds 33 g CO₂.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c8-auto-vest',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Mol và dung dịch: áo phao mỏng dính rớt xuống nước liền phồng căng, ai bơm vậy?',
      'A Moles and solutions extension: a flat vest inflates seconds after hitting water—who pumps it?'),
    terms: [
      q('chất tan', 'solute'),
      q('dung môi', 'solvent'),
      q('dung dịch', 'solution'),
      q('hoà tan', 'dissolve'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('thể tích khí', 'gas volume'),
      q('carbon dioxide', 'carbon dioxide'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Marico Việt Nam', verified: '2027-01-01',
        title: q('Áo phao tự phồng có gì bên trong?', 'What is inside a self-inflating life jacket? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=RKBZEOfq40I' },
      { kind: 'video', lang: 'en', source: 'MarineWarehouse', verified: '2027-01-01',
        title: q('Thợ thay viên muối và chai khí (tiếng Anh)', 'Replacing the salt bobbin and gas cylinder'),
        url: 'https://www.youtube.com/watch?v=SnkrFRdxoOU' }
    ],
    steps: {
      hook: {
        scenario: q('Trên tàu kéo ngoài cảng, mấy chú thuỷ thủ đeo trước ngực một dải vải cam mỏng dính như dây đeo cặp. Chú mở điện thoại cho coi phim thử: một người nhảy ùm xuống hồ bơi, vài giây sau dải vải bung ra thành cái phao căng cứng. Không ai bơm, không ai giật dây.',
          'On a harbour tug, sailors wear a flat orange strap across their chests. A sailor shows a pool-test video: someone jumps in, and seconds later the strap pops into a firm life jacket. Nobody pumped it or pulled a cord.'),
        prompt: q('Thứ gì bên trong đã làm chiếc áo phao tự phồng căng lên ngay khi xuống nước?',
          'What inside the life jacket makes it inflate firmly right after hitting the water?'),
        figure: { svg: figHook, alt: q('Áo phao cam xẹp mỏng chuyển qua mũi tên thành áo phao cam phồng căng trên mặt nước xanh dương cạnh dấu hỏi.', 'Flat orange vest with arrow pointing to an inflated orange vest above blue water beside a question mark.') },
        options: [
          { text: q('Túi áo hút mạnh nước hồ bơi vô bên trong để giữ cho người mặc nổi lên mặt nước', 'The jacket pulls pool water inside its air bladder to float the wearer up') },
          { text: q('Viên muối tan thả lò xo chọc chai khí CO₂ nén sẵn tràn vô túi áo', 'A salt pill dissolves, releasing a spring to pierce a compressed CO₂ bottle') },
          { text: q('Viên bột bên trong phản ứng sủi mạnh bọt khí để thổi căng chiếc áo phao cam lên', 'A powder tablet inside fizzes chemically to blow the orange vest full of gas') }
        ],
        answer: 1,
        reveal: q('Trong áo có viên muối ép giữ lò xo, kim nhọn và chai chứa sẵn khí carbon dioxide nén chặt. Xuống nước, viên muối tan ra thả lò xo đẩy kim chọc thủng nắp chai để khí tràn vô túi áo.',
          'Inside sits a pressed salt pill holding a spring, pin, and compressed carbon dioxide bottle. In water, the pill dissolves, freeing the spring and pin to pierce the bottle so gas fills the vest.')
      },
      explore: {
        intro: q('Áo mẫu giả sử ở trò 1 xuống nước 5 giây thì bung. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed sample vest in game 1 inflates in 5 s underwater. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-auto-vest/lab',
        tasks: [
          { id: 'c8ap-t1', auto: true, text: q('Mở Mấy giây thì áo bung? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many seconds until it inflates? Get 4 cases right on the first guess.') },
          { id: 'c8ap-t2', auto: true, text: q('Mở Thứ nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is doing the job? Get 4 cases right on the first guess.') },
          { id: 'c8ap-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm áo bung nhanh hơn, chậm hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make inflation faster, slower, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Viên muối tan thả chốt, khí nén nở đầy túi áo', 'Salt dissolves to fire the pin; compressed gas fills the vest'),
            items: [
              { svg: figTrigger, alt: altTrigger,
                text: q('Viên muối là **chất tan**, nước là **dung môi**: xuống nước viên **hoà tan** thành **dung dịch**, thả lò xo.', 'The salt pill (**solute**) **dissolve**s in water (**solvent**) into a **solution**, releasing the spring.') },
              { svg: figTrigger, alt: altTrigger,
                text: q('Lò xo đẩy kim chọc thủng nắp chai chứa khí **carbon dioxide** (CO₂) nén chặt.', 'The spring drives a pin through the cap of a compressed **carbon dioxide** (CO₂) bottle.') },
              { svg: figGas, alt: altGas,
                text: q('Ra ngoài, cùng số **mol** nở rộng **thể tích khí**: ở 25 °C, 1 bar, 1 mol là 24,79 L.', 'Outside, equal **mole**s expand in **gas volume**: at 25 °C and 1 bar, 1 mol is 24.79 L.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Viên trong áo sủi ra khí làm phồng áo? Không: khí nằm sẵn trong chai, viên muối chỉ giữ lò xo.', 'Does the pill fizz to make gas? No: the gas sits inside the bottle; the pill only holds the spring.') },
          {
            type: 'check',
            question: mc('c8ap-c1', 'explain',
              q('Giả sử trạm cứu hộ treo một áo tự phồng trong phòng giặt ẩm ướt suốt mùa mưa; một hôm áo tự bung dù chưa hề chạm nước. Vì sao?',
                'Suppose a rescue station hangs a self-inflating vest in a damp laundry room all rainy season, and one day it inflates without touching water. Why?'),
              [
                [q('Vì khí carbon dioxide nén trong chai tự rỉ từ từ qua lớp kim loại sang làm căng túi áo', 'Because compressed carbon dioxide slowly leaks straight through the metal bottle wall into the vest'),
                  q('Chai kim loại kín có cho khí đi xuyên qua vỏ không? Áo bung một cái hay phồng lên từ từ?', 'Can gas pass through a sealed metal bottle? Did the vest fire at once or swell slowly?')],
                [q('Hơi nước trong không khí ẩm thấm vô viên muối làm viên mềm rã dần, nên lò xo thắng và bung', 'Moisture in damp air soaks into the salt pill until it softens and crumbles, freeing the spring'),
                  q('Không khí ẩm mang hơi nước ngấm dần vô viên muối, làm viên mất cứng và không giữ nổi lò xo nữa.', 'Damp air slowly softens and dissolves the salt pill until the spring breaks free.'), true],
                [q('Vì trời nóng trong phòng giặt làm vỏ chai kim loại nở to ra rồi tự nứt vỡ nắp chai khí', 'Because warmth in the laundry room makes the metal bottle expand until its cap cracks open'),
                  q('Phòng giặt có nóng tới mức làm nứt kim loại không? Đề nhấn mạnh phòng này có gì nhiều?', 'Is a laundry room hot enough to crack metal? What does the question say this room has plenty of?')],
                [q('Vì treo áo lâu ngày nên sợi dây giật tay tự trĩu xuống, kéo riết rồi làm cái lò xo bên trong bung ra', 'Because after hanging so long the pull cord sagged under its own weight and set off the spring'),
                  q('Sợi dây nhẹ hều có đủ sức kéo không? Đề còn cho biết phòng giặt khác chỗ khác ở điểm nào?', 'Is a light cord heavy enough to pull? What else does the question say about the laundry room?')]
              ],
              q('Hơi nước trong không khí ẩm của phòng giặt thấm dần vô viên muối ép, làm viên mềm và rã ra cho tới khi không còn giữ được lò xo mạnh nữa nên áo tự bung.',
                'Moisture in the damp laundry air slowly soaked into the pressed salt pill until it softened and crumbled, letting the spring fire the vest.'),
              { svg: figC1, alt: q('Áo phao cam đã phồng căng, bên cạnh là khung dấu hỏi.', 'An inflated orange vest beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật và bộ phận dự phòng', 'Two real numbers and backup parts'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Viên trong áo thường tan đủ để lò xo bung sau chừng 2 tới 3 giây dưới nước.', 'The pill normally dissolves enough to release the spring in about 2 to 3 seconds underwater.') },
              { svg: figRealNum, alt: altReal,
                text: q('Loại áo phổ biến dùng chai nhỏ chứa 33 g khí carbon dioxide nén chặt.', 'A common vest model uses a small cylinder holding 33 g of compressed carbon dioxide.') },
              { svg: figTrigger, alt: altTrigger,
                text: q('Áo còn có dây giật tay và ống thổi miệng, phòng khi bộ phận tự động trục trặc.', 'The vest also has a manual pull cord and mouth tube in case the auto trigger fails.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Áo phồng là nhờ hút nước vô? Không: túi áo chứa khí carbon dioxide, nước không vô túi.', 'Does the jacket inflate by sucking in water? No: it fills with CO₂ gas; water stays out.') },
          {
            type: 'check',
            question: mc('c8ap-c2', 'real-world',
              q('Giả sử xưởng muốn biết có đúng nước lạnh làm viên muối tan chậm hơn không. Cách nào chắc nhất?',
                'Suppose a workshop wants to verify whether cold water makes the salt pill dissolve slower. Which test is clearest?'),
              [
                [q('So 10 viên muối mới sản xuất thả nước 25 °C với 10 viên cũ để lâu thả vô nước lạnh 10 °C', 'Compare 10 brand-new salt pills in 25 °C water against 10 old stored pills in cold 10 °C water'),
                  q('Vừa khác nhiệt độ nước vừa khác tuổi viên muối thì sao biết tan chậm là do nước lạnh hay viên cũ?', 'Changing both water temperature and pill age mixes two factors—is that a fair test?')],
                [q('Chỉ thả 10 viên muối cùng lô vô nước lạnh 10 °C rồi bấm đồng hồ đo thời gian tới lúc lò xo bung', 'Drop only 10 same-batch pills into cold 10 °C water and time how long until the spring fires'),
                  q('Không có nhóm thả nước ấm 25 °C đối chứng thì lấy gì so sánh để biết lạnh có chậm hơn không?', 'Without a 25 °C warm-water control group, how can you tell whether cold water is slower?')],
                [q('Đi hỏi mười thuỷ thủ từng rớt xuống nước lạnh xem họ cảm thấy áo có bung chậm hơn không', 'Ask ten sailors who fell into cold water whether their jackets felt slower to inflate'),
                  q('Cảm giác lúc rơi xuống nước có đo chính xác tới từng giây như đồng hồ bấm giờ trong xưởng không?', 'Can memories during a fall measure seconds as accurately as a controlled workshop stopwatch test?')],
                [q('20 viên cùng lô, cùng lượng nước: 10 viên ở 10 °C và 10 viên ở 25 °C; bấm giờ tới lúc lò xo bung', '20 same-batch pills, equal water: 10 at 10 °C and 10 at 25 °C; time until the spring fires'),
                  q('Giữ cùng lô viên muối và cùng lượng nước, chỉ đổi 10 °C với 25 °C trên 10 viên mỗi nhóm mới so chuẩn.', 'Using 20 same-batch pills in equal water at 10 °C vs 25 °C isolates temperature cleanly.'), true]
              ],
              q('Lấy 20 viên cùng lô và cùng lượng nước, thả 10 viên vào nước 10 °C và 10 viên vào nước 25 °C, bấm giờ tới lúc lò xo bung để so trực tiếp.',
                'Use 20 same-batch pills and equal water—10 at 10 °C and 10 at 25 °C—and time until the spring releases.'),
              { svg: figC2, alt: q('Hai khung thí nghiệm viên muối: bên trái nước 10 °C và bên phải nước 25 °C cạnh khung dấu hỏi.', 'Two salt-pill test boxes: left 10 °C water and right 25 °C water beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Dưới 16 tuổi mặc áo phao xốp vừa cỡ, không dùng áo tự phồng, không đụng chai khí. Có người rớt nước: la to gọi người lớn, gọi 114 hoặc 113.',
            'Under 16: wear a fitted foam life vest, never a self-inflating one, never touch gas bottles. Fall in water: shout for adults, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: viên muối tan thả lò xo, khí CO₂ làm căng sau 2–3 giây, dưới 16 tuổi mặc áo xốp.', 'Summary: salt dissolves, CO₂ inflates in 2–3 s, under-16s wear foam vests.') },
        keyPoints: [
          { svg: figTrigger, alt: altTrigger, text: q('Viên muối tan thành dung dịch, thả lò xo đẩy kim chọc chai.', 'The salt pill dissolves, freeing the spring and pin to pierce.') },
          { svg: figGas, alt: altGas, text: q('Khí CO₂ nén tràn ra, chiếm thể tích lớn làm căng áo.', 'Compressed CO₂ expands into a much larger volume to fill the vest.') },
          { svg: figRealNum, alt: altReal, text: q('Áo thường bung sau 2–3 giây; chai phổ biến chứa 33 g CO₂.', 'Vests usually fire in 2–3 s; common cylinders hold 33 g CO₂.') },
          { svg: figTrigger, alt: altTrigger, text: q('Áo có thêm dây giật tay và ống thổi miệng dự phòng.', 'Vests also include a manual pull cord and backup mouth tube.') },
          { svg: figA3, alt: q('Dưới 16 tuổi mặc áo phao xốp vừa cỡ; gặp người rớt nước gọi 114 hoặc 113.', 'Under 16 wear fitted foam vests; if someone falls in, call 114 or 113.'), text: q('Dưới 16 tuổi mặc áo xốp; có người rớt gọi 114 hoặc 113.', 'Under 16 wear foam vests; if someone falls in, call 114 or 113.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối bài Dung dịch: viên muối là chất tan hoà tan trong dung môi nước.', 'Links to Solutions: the salt pill is a solute dissolving in water.') },
          { lesson: 'c8-mole', note: q('Nối bài Mol: tính khối lượng khí từ thể tích mol 24,79 L và khối lượng mol.', 'Links to Moles: find gas mass from molar volume 24.79 L and molar mass.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ap-p1', 'connect',
            q('Nối với bài Biến đổi vật lí và hoá học: viên muối tan vô nước mà không thành chất mới. Chuyện nào cùng kiểu?',
              'Link to Physical and chemical change: the salt pill dissolves in water without forming a new substance. Which event is the same type?'),
            [
              [q('Muối hột khuấy tan trong nước, đem phơi nắng cạn nước lại thấy hạt muối như cũ', 'Coarse salt stirred into water dissolves, and drying in the sun leaves the same salt crystals'),
                q('Hoà tan muối ăn rồi làm bay hơi nước thu lại đúng muối ban đầu là biến đổi vật lí, không tạo chất mới.', 'Dissolving table salt and evaporating the water recovers the same salt—a physical change.'), true],
              [q('Cây đinh sắt để lâu ngoài trời mưa nắng rồi phủ lớp gỉ màu nâu xốp bám kín quanh thân', 'An iron nail left out in rain and sun turns coated with a flaky brown layer of rust'),
                q('Sắt gỉ tạo ra chất mới màu nâu là biến đổi hoá học hay biến đổi vật lí?', 'Iron rusting creates a new brown substance—is that a chemical or physical change?')],
              [q('Đốt tờ giấy trắng trên đĩa sứ cho tới khi tờ giấy cháy hết chỉ còn lại nhúm tro xám', 'Burning a sheet of white paper on a dish until only a pile of grey ash remains'),
                q('Giấy cháy thành tro và khí đã tạo ra chất mới, có cùng kiểu với muối tan trong nước không?', 'Burning paper into ash makes new substances—does that match salt dissolving in water?')],
              [q('Ly sữa tươi để quên ngoài trời nóng qua ngày hôm sau bị vón cục và bốc mùi chua hẳn', 'A glass of fresh milk left out in warm air until the next day curdles and turns sour'),
                q('Sữa bị chua đã tạo ra chất mới, đó là biến đổi hoá học hay biến đổi vật lí?', 'Souring milk produces new substances—is that a chemical or physical change?')]
            ],
            q('Khuấy muối hột tan trong nước rồi phơi cạn thu lại đúng muối cũ chỉ là biến đổi vật lí, không tạo chất mới, giống viên muối tan trong áo phao.',
              'Stirring salt into water and drying it back into salt is a physical change with no new substance, just like the vest’s salt pill dissolving.'),
            { svg: figP1, alt: q('Viên muối trắng nằm trong nước xanh dương có mũi tên chỉ sang khung trung tính cạnh dấu hỏi.', 'White salt pill in blue water with arrow pointing to a neutral box beside a question mark.') }),
          mc('c8ap-p2', 'find-error',
            q('Bạn Vy nói: “Áo phao tự phồng bung một lần rồi, cứ xả hết khí đem phơi khô là xài lại được liền.” Bạn Vy nhầm ở đâu?',
              'Vy says: “Once a self-inflating vest has fired, just let the air out and dry it and you can reuse it right away.” Where is Vy wrong?'),
            [
              [q('Nhầm vì áo phải phơi đủ ba ngày cho khô hẳn bên trong, chứ phơi có một buổi thì chưa xài lại được đâu', 'Wrong because the vest needs three full days of drying inside before use; one afternoon is not enough'),
                q('Áo khô rồi thì lần sau lấy gì giữ lò xo, lấy gì làm căng túi?', 'Once dry, what would hold the spring back and what would fill the vest next time?')],
              [q('Nhầm vì lò xo bung mạnh một lần là bị gãy, chỉ cần gắn lò xo mới vô là áo dùng được', 'Wrong because the spring snaps after firing once, so fitting a new spring is enough'),
                q('Lò xo thép ép lại được nhiều lần. Con coi thứ gì trong áo đã được dùng hết?', 'A steel spring can be pressed back many times. What inside the vest has been used up?')],
              [q('Nhầm vì viên muối đã tan trôi mất và chai khí đã thủng hết khí, phải thay cả hai thứ mới dùng tiếp', 'Wrong because the salt pill dissolved away and the pierced bottle is empty—both must be replaced'),
                q('Sau khi bung, viên muối đã hoà tan mất và nắp chai CO₂ đã thủng cạn khí nên thợ phải thay bộ mới.', 'After firing, the salt pill has dissolved and the pierced CO₂ bottle is empty, so both need replacing.'), true],
              [q('Nhầm vì chai khí cần để yên qua một đêm thì mới tự hút đầy khí trời trở lại như cũ', 'Wrong because the bottle must rest overnight to draw itself full of air again'),
                q('Cái chai đã thủng nắp có tự nén khí vô lại được không?', 'Can a bottle with a pierced cap squeeze gas back into itself?')]
            ],
            q('Sau một lần bung, viên muối đã tan trôi mất và chai CO₂ đã bị kim chọc thủng hết sạch khí. Phải thay cả viên muối lẫn chai khí mới thì áo mới tự phồng lại được.',
              'After one inflation, the salt pill has dissolved away and the pierced CO₂ bottle is empty. Both the pill and cylinder must be replaced before reusing.'),
            { svg: figP2, alt: q('Áo phao cam đã phồng đặt cạnh chai khí xám bạc và khung dấu hỏi.', 'Inflated orange vest beside a silver gas cylinder and a question mark.') }),
          mc('c8ap-p3', 'what-if',
            q('Giả sử xưởng thay carbon dioxide bằng khí nitrogen với cùng số mol, cùng nhiệt độ và áp suất. Túi áo phồng ra sao?',
              'Suppose the workshop replaces carbon dioxide with nitrogen gas at the same number of moles, temperature, and pressure. How does the vest inflate?'),
            [
              [q('Túi áo nhỏ hơn, vì phân tử nitrogen nhẹ hơn nên mỗi phân tử chiếm ít chỗ hơn phân tử CO₂', 'The vest ends up smaller, because lighter nitrogen molecules each take up less room than CO₂ ones'),
                q('Ở chất khí, thể tích tuỳ vô phân tử nặng hay nhẹ, hay tuỳ vô thứ khác?', 'For a gas, does volume depend on how heavy the molecules are, or on something else?')],
              [q('Phồng cỡ như cũ, vì cùng số mol khí ở cùng điều kiện thì chiếm cùng thể tích; chỉ nhẹ hơn', 'Inflates about the same, since equal moles at equal conditions fill equal volume; just lighter'),
                q('Cùng số mol khí ở cùng nhiệt độ và áp suất thì chiếm cùng thể tích; khác là khối lượng mol N₂ nhỏ hơn CO₂.', 'Equal moles at the same temperature and pressure occupy equal volume, though N₂ has lower molar mass.'), true],
              [q('Túi áo phồng to gấp đôi bình thường vì khí nitrogen nhẹ hơn nên nở rộng gấp hai lần CO₂', 'The vest inflates twice as big because lighter nitrogen gas expands to double the volume of CO₂'),
                q('Thể tích khí ở cùng điều kiện phụ thuộc vào khối lượng mol hay phụ thuộc vào số mol khí?', 'Does gas volume at fixed temperature and pressure depend on molar mass or on the number of moles?')],
              [q('Túi áo lúc đầu phồng như cũ rồi xẹp liền, vì khí nitrogen nhẹ nên lọt qua vải kín dễ dàng', 'The vest fills at first, then goes flat, because light nitrogen slips easily through sealed fabric'),
                q('Đề chỉ đổi loại khí, túi vẫn kín. Con so số mol khí hai bên coi sao?', 'Only the gas changed and the vest is still sealed. How do the amounts in moles compare?')]
            ],
            q('Túi áo phồng cỡ như cũ vì ở cùng nhiệt độ và áp suất, cùng số mol khí nào cũng chiếm cùng thể tích; chỉ khác là lượng khí nitrogen ấy nhẹ hơn.',
              'The vest inflates to about the same size because equal moles of any gas fill the same volume at the same temperature and pressure; only the gas mass is lighter.'),
            { svg: figP3, alt: q('Chai khí nối mũi tên sang áo phao cam phồng căng cạnh khung dấu hỏi.', 'Gas cylinder with arrow into an inflated orange vest beside a question mark.') }),
          {
            id: 'c8ap-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử túi áo cần 12,3950 L CO₂ ở 25 °C, 1 bar mới căng. Vỏ chai rỗng nặng 120 g. Chai còn đủ khí nặng mấy gam? (C = 12, O = 16)',
              'Suppose a vest needs 12.395 L of CO₂ at 25 °C and 1 bar. The empty bottle weighs 120 g. What is the full bottle’s mass in grams? (C = 12, O = 16)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 12,395 L CO₂; 24,79 L mỗi mol; vỏ chai 120 g; và ô dấu hỏi tổng khối lượng gam.', 'Three data tiles: 12.395 L CO₂; 24.79 L per mol; shell 120 g; plus a question mark for total grams.') },
            answer: 142, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 22, feedback: q('Con mới tính phần khí bên trong. Đề hỏi cả chai, vậy còn thiếu phần nào?', 'You have only the gas inside. The question asks for the whole bottle, so what is missing?') },
              { value: 164, feedback: q('Con đang tính như có trọn 1 mol khí. Thể tích đề cho bằng mấy phần thể tích của 1 mol?', 'You used a full 1 mol of gas. What fraction of one mole’s volume is the given volume?') },
              { value: 98, feedback: q('Chai còn đủ khí thì nặng hơn hay nhẹ hơn vỏ rỗng?', 'Is a bottle full of gas heavier or lighter than the empty shell?') }
            ],
            wrongFeedback: q('Chưa đúng. Thể tích khí đề cho ứng với mấy mol, và cả chai gồm những phần nào?', 'Not yet. How many moles is the given gas volume, and which parts make up the whole bottle?'),
            hint: q('Ở 25 °C, 1 bar, 1 mol khí chiếm 24,79 L. Từ thể tích con tìm số mol trước, rồi mới tới khối lượng nha?', 'At 25 °C and 1 bar, 1 mol of gas fills 24.79 L. Can you find moles first, then mass?'),
            explain: q('Số mol CO₂ là 12,395 : 24,79 = 0,5 mol; khối lượng khí là 0,5 × 44 = 22 g. Cả chai còn đủ khí nặng 120 + 22 = 142 g.',
              'Moles of CO₂: 12.395 / 24.79 = 0.5 mol; gas mass: 0.5 × 44 = 22 g. Total full bottle mass is 120 + 22 = 142 g.')
          },
          {
            id: 'c8ap-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng hoạt động của chiếc áo phao tự phồng theo đúng thứ tự.',
              'Put these 5 stages of a self-inflating life jacket in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Áo chìm xuống nước', 'The vest enters the water') },
              { text: q('Viên muối tan ra', 'The salt pill dissolves') },
              { text: q('Lò xo bung', 'The spring releases') },
              { text: q('Kim chọc thủng nắp chai', 'The pin pierces the bottle cap') },
              { text: q('Khí tràn vô làm túi căng', 'Gas rushes in and inflates the bladder') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Nghĩ xem chuyện gì mở đầu ở ngoài nước, rồi bộ phận nào giữ lò xo và bộ phận nào mở chai khí?', 'Ask what starts in the water, what holds the spring back, and what opens the gas bottle?'),
            explain: q('Áo chìm xuống nước, viên muối tan ra, lò xo bung đẩy kim chọc thủng nắp chai, rồi khí CO₂ tràn vô làm túi áo căng cứng.',
              'The vest hits water, the salt pill dissolves, the spring snaps, the pin pierces the bottle cap, and CO₂ rushes in to inflate the vest.')
          },
          mc('c8ap-p6', 'real-world',
            q('Bảng bốn bộ áo giả sử (24 tới 60 g, 2 tới 12 giây): đội cứu hộ cần ít nhất 33 g khí và bung trong tối đa 5 giây. Chọn bộ nào?',
              'Four supposed vest kits (24 to 60 g, 2 to 12 s): rescue needs at least 33 g gas and inflation in at most 5 s. Which kit?'),
            [
              [q('Bộ A, vì chỉ mất 2 giây là bung nhanh nhất trong cả bốn bộ áo ở bảng', 'Kit A, because firing in 2 s is the fastest inflation time of all four kits'),
                q('Bộ A bung nhanh, nhưng lượng khí 24 g có đạt mức đội cần không?', 'Kit A fires fast, but does 24 g of gas reach what the team needs?')],
              [q('Bộ B, vì chai khí chứa tới 60 g là nhiều khí nhất trong cả bảng bốn bộ', 'Kit B, because a 60 g cylinder carries the most gas of all four kits in the table'),
                q('Bộ B nhiều khí, nhưng 12 giây mới bung thì có kịp mức đội cần không?', 'Kit B has plenty of gas, but is 12 seconds within the limit?')],
              [q('Bộ C, vì chai có 38 g khí và bung trong 4 giây đều đạt đúng cả hai yêu cầu', 'Kit C, because 38 g of gas and 4 s inflation both meet the rescue team’s two limits'),
                q('Bộ C đạt cả hai: 38 g là hơn 33 g, và 4 giây là dưới 5 giây.', 'Kit C meets both: 38 g is above 33 g, and 4 s is under 5 s.'), true],
              [q('Bộ D, vì có đúng 33 g khí đạt yêu cầu và bung nhanh hơn bộ B tới bốn giây', 'Kit D, because 33 g meets the gas rule and it inflates four seconds faster than Kit B'),
                q('Bộ D vừa đủ khí, nhưng 8 giây mới bung thì có đạt mức 5 giây không?', 'Kit D has just enough gas, but does 8 seconds meet the 5-second limit?')]
            ],
            q('Bộ A thiếu khí (24 < 33 g); bộ B và D bung quá chậm (12 và 8 > 5 giây). Chỉ bộ C (38 g khí; 4 giây) đạt cả hai yêu cầu.',
              'Kit A has too little gas (24 < 33 g); Kits B and D fire too slowly (12 and 8 > 5 s). Only Kit C (38 g; 4 s) passes both.'),
            { svg: figP6, alt: q('Bảng bốn bộ áo giả sử A, B, C, D với hai cột lượng khí trong chai (g) và thời gian bung (giây).', 'Table of four supposed kits A, B, C, D showing cylinder gas (g) and inflation time (s).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra áo phao tại trạm cứu hộ, cùng một tình huống thực tế trên tàu cao tốc.',
          'Two supposed rescue-station inspection cases, plus one real-life moment aboard a speedboat.'),
        questions: [
          mc('c8ap-a1', 'real-world',
            q('Giả sử trạm bơm căng hai áo cùng loại rồi để qua đêm; sáng ra áo trái còn căng, áo phải mềm xèo. Nghi gì và kiểm sao?',
              'Suppose a station inflates two matching vests overnight; by morning the left stays firm while the right is soft. Suspect what and test how?'),
            [
              [q('Nghi áo phải xì ở van hay đường may; bơm hai áo cùng bề dày, thoa nước xà phòng tìm bọt, thay van rồi đo sau 16 giờ', 'Suspect a valve or seam leak on the right; pump both to equal thickness, soap-test for bubbles, replace valve, remeasure at 16 h'),
                q('Bơm cùng bề dày, thoa nước xà phòng tìm chỗ nổi bọt rồi thay van và đo lại sau 16 giờ tìm đúng chỗ xì và kiểm chứng.', 'Pumping equally, soap-testing for bubbles, replacing the valve, and remeasuring at 16 h finds and verifies the fix.'), true],
              [q('Nghi phòng trực ban đêm quá lạnh; đem áo phải ra phơi nắng gắt một buổi trưa rồi cất luôn vô tủ dùng cho chuyến sau', 'Suspect the room was cold overnight; set the right vest in bright noon sun and pack it away for the next trip'),
                q('Áo trái ở cùng phòng vẫn căng nguyên; chỉ phơi nắng mà không tìm chỗ xì có an toàn khi mang ra biển không?', 'The left vest in the same room stayed firm—ignoring a possible leak is unsafe at sea.')],
              [q('Nghi áo phải bơm thiếu từ tối qua; chỉ bơm thêm cho căng lại rồi cất đi ngay mà không kiểm tra van hay đường may', 'Suspect it was under-pumped last night; simply top it up and store it right away without checking valve or seams'),
                q('Đề nói hai áo cùng được bơm căng; bơm lại mà không thử nước xà phòng tìm bọt sao biết áo có bị xì không?', 'Both were inflated firmly—without a soap-bubble check, how can you tell if it leaks?')],
              [q('Nghi vải áo phải bị giãn theo thời gian; bơm áo phải cứng hơn áo trái một chút rồi xếp cả hai vô tủ như mọi ngày', 'Suspect the right vest fabric has stretched; pump it a bit firmer than the left, then store both as usual'),
                q('Bơm cứng hơn rồi cất thì có biết được khí thoát ra ở đâu không?', 'Would pumping it firmer and storing it tell you where the gas escapes?')]
            ],
            q('Nghi áo phải bị xì khí ở van hoặc đường may. Thợ bơm lại hai áo tới cùng bề dày, thoa nước xà phòng lên van và đường may tìm bọt khí, thay van rồi đo lại bề dày sau 16 giờ.',
              'Suspect a leak at the right vest’s valve or seam. Technicians inflate both to equal thickness, brush soapy water on valves and seams to spot bubbles, replace the valve, and remeasure after 16 h.'),
            { svg: figA1, alt: q('Hai áo phao đặt cạnh nhau: áo trái căng phồng, áo phải xẹp mềm cạnh khung dấu hỏi.', 'Two life jackets side by side: left firm and inflated, right soft and flat beside a question mark.') }),
          mc('c8ap-a2', 'real-world',
            q('Giả sử trạm muốn biết viên muối để 3 năm có tan chậm hơn viên mới không. So sao cho công bằng?',
              'Suppose a station wants to know whether 3-year-old salt pills dissolve slower than new ones. How compare fairly?'),
            [
              [q('Thả 10 viên mới vô nước ấm 40 °C, còn 10 viên để 3 năm thả vô nước lạnh 10 °C rồi bấm giờ so sánh', 'Drop 10 new pills into warm 40 °C water and 10 3-year-old pills into cold 10 °C water and compare times'),
                q('Đổi cả nhiệt độ nước lẫn tuổi viên muối thì sao biết chênh lệch thời gian là do để 3 năm hay do nước lạnh?', 'Changing both water temperature and pill age mixes two factors—is that a fair comparison?')],
              [q('Chỉ thả 10 viên để 3 năm vô ly nước 25 °C rồi ghi lại số giây tới lúc lò xo bung ra', 'Drop only 10 3-year-old pills into 25 °C water and record the seconds until the spring fires'),
                q('Không có nhóm 10 viên mới thả trong cùng điều kiện đối chứng thì lấy gì so sánh xem có chậm hơn không?', 'Without 10 new pills tested in the same water as a control, what can you compare against?')],
              [q('Thả 1 viên mới của hãng A với 1 viên để 3 năm của hãng B vô hai ly nước khác kích cỡ rồi so sánh', 'Drop 1 new pill from brand A and 1 3-year-old pill from brand B into two different-sized cups'),
                q('Khác hãng, khác cỡ ly và mỗi bên chỉ thử 1 viên thì có đảm bảo công bằng và đáng tin cậy không?', 'Different brands, different cups, and only 1 trial each cannot separate age reliably.')],
              [q('Cùng hãng, 10 viên mới và 10 viên để 3 năm, cùng ly nước 25 °C, bấm giờ tới lúc lò xo bung', 'Same brand, 10 new and 10 3-year-old pills, identical 25 °C water cups, time until spring fires'),
                q('Giữ cùng hãng và cùng ly nước 25 °C trên 10 viên mới với 10 viên để 3 năm mới tách riêng được ảnh hưởng thời gian lưu kho.', 'Matching brand and 25 °C water across 10 new vs 10 3-year-old pills isolates storage age cleanly.'), true]
            ],
            q('Dùng cùng một hãng, lấy 10 viên mới và 10 viên để 3 năm thả vào cùng ly nước 25 °C, bấm giờ tới lúc lò xo bung để so công bằng.',
              'Use the same brand, place 10 new and 10 3-year-old pills into identical 25 °C water cups, and time until the spring releases.'),
            { svg: figA2, alt: q('Hai ô đựng hai viên muối trắng giống nhau đặt cạnh nhau trước khung dấu hỏi.', 'Two compartments holding identical white salt pills side by side beside a question mark.') }),
          {
            id: 'c8ap-a3', type: 'open', kind: 'explain',
            prompt: q('Trên tàu cao tốc, em nhỏ thấy áo phao tự phồng của chú thuỷ thủ để trên ghế, đòi giật cái dây đỏ cho nó phồng chơi. Con nói gì và làm gì?',
              'On a speedboat, a young sibling spots a sailor’s self-inflating vest on a seat and wants to yank the red cord to watch it inflate. What do you say and do?'),
            figure: { svg: figA3, alt: q('Áo phao cam xẹp có dây kéo đỏ đặt trên ghế trung tính cạnh khung dấu hỏi.', 'Flat orange vest with red pull cord resting on a neutral seat beside a question mark.') },
            points: [
              q('Kêu em dừng tay, đừng giật dây áo phao của chú.', 'Tell them to stop and not to pull the cord.'),
              q('Giải thích chai khí chỉ dùng một lần; giật bung thì lúc cần sẽ không có để dùng.', 'Explain the gas bottle works once; firing it leaves nobody protected in an emergency.'),
              q('Đưa trả lại áo cho chú thuỷ thủ, hai đứa mặc đúng áo phao xốp vừa cỡ của mình.', 'Return the vest to the sailor and both wear fitted foam life vests instead.')
            ],
            model: q('Khoan em ơi, đừng giật dây đỏ đó! Chai khí trong áo tự phồng chỉ dùng được một lần thôi, lỡ giật bung chơi thì lúc cần cứu người sẽ không còn áo dùng. Mình đưa lại cho chú thuỷ thủ rồi hai đứa mình mặc đúng áo phao xốp vừa cỡ của tụi mình nha.',
              'Wait—do not pull that red cord! The gas bottle inside only works once; firing it for fun leaves no working vest in a real emergency. Let us hand it back to the sailor and wear our own fitted foam life vests instead.'),
            explain: q('Câu trả lời tốt ngăn em giật dây ngay, giải thích chai khí chỉ dùng một lần sẽ mất an toàn khi cần, rồi trả áo cho chú và mặc áo phao xốp vừa cỡ.',
              'A strong answer stops the child immediately, explains the single-use cylinder is needed for real emergencies, and returns the vest while wearing fitted foam vests.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót khăn, có người lớn ngồi cùng): dựng một viên đường vuông giữa cái dĩa sâu làm "chốt", gác một đầu cây thước nhẹ lên viên đường, đầu kia kê trên cuốn tập; rót nước nguội quanh viên đường; bấm giờ tới lúc đầu thước sụp xuống; làm 3 lần với viên nguyên và 3 lần với hai viên chồng lên nhau; kẻ bảng; đổ nước đường đi, không uống; viết 2 câu: viên đường giống thứ gì trong áo phao, và chốt dày hơn thì giữ được lâu hơn hay mau hơn.',
          'At-home task (on a towel-lined table with an adult): stand a sugar cube in a deep dish as a "latch", rest one end of a light ruler on the cube and the other on a notebook; pour cool water around the cube; time until the ruler drops; run 3 trials with one cube and 3 with two stacked cubes; make a table; pour the sugar water out—do not drink it; write 2 sentences on what part of the vest the cube matches and whether a thicker latch holds longer or shorter.')
      },
      review: {
        cards: [
          { id: 'c8ap-r1', front: q('Bên trong bộ phận tự phồng của áo phao gồm ba thứ chính nào?', 'What are the three main parts inside a self-inflating life jacket trigger?'),
            back: q('Một viên muối ép giữ chốt, một lò xo mạnh gắn kim nhọn, và một chai nhỏ chứa khí CO₂ nén chặt.', 'A pressed salt pill latch, a strong spring with a sharp pin, and a small compressed CO₂ cylinder.') },
          { id: 'c8ap-r2', front: q('Khi áo phao tự phồng rớt xuống nước, chuyện gì xảy ra với viên muối?', 'When a self-inflating life jacket hits water, what happens to the salt pill?'),
            back: q('Viên muối (chất tan) hoà tan trong nước (dung môi) thành dung dịch nên không còn giữ được lò xo.', 'The salt pill (solute) dissolves in water (solvent) into a solution, releasing the spring.') },
          { id: 'c8ap-r3', front: q('Vì sao một chai CO₂ nhỏ xíu lại làm căng phồng được cả chiếc áo phao?', 'Why can a tiny CO₂ cylinder inflate an entire life jacket?'),
            back: q('Trong chai khí bị nén chặt; khi thoát ra ở 25 °C, 1 bar, cùng số mol khí chiếm thể tích lớn hơn nhiều (1 mol là 24,79 L).', 'Gas is tightly compressed inside; once released at 25 °C and 1 bar, the same moles fill far more volume (24.79 L per mol).') },
          { id: 'c8ap-r4', front: q('Áo phao tự phồng thường bung sau mấy giây, và chai khí phổ biến chứa bao nhiêu gam CO₂?', 'How fast does a self-inflating vest normally fire, and how much CO₂ is in a common bottle?'),
            back: q('Thường bung sau chừng 2 tới 3 giây dưới nước, và loại phổ biến dùng chai chứa 33 g carbon dioxide.', 'It usually fires in about 2 to 3 seconds underwater, and a common model uses a 33 g CO₂ bottle.') },
          { id: 'c8ap-r5', front: q('Cần nhớ quy tắc an toàn nào về áo phao tự phồng và khi có người rớt nước?', 'What safety rule applies to self-inflating vests and water emergencies?'),
            back: q('Dưới 16 tuổi mặc áo phao xốp vừa cỡ, không dùng áo tự phồng, không đụng chai khí. Có người rớt nước: la to gọi người lớn, gọi 114 hoặc 113.', 'Under 16: wear a fitted foam life vest, never a self-inflating one, never touch gas bottles. Fall in water: shout for adults, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

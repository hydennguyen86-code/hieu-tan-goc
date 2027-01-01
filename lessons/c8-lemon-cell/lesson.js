/* Lesson: c8-lemon-cell — Pin chanh: điện có sẵn trong trái chanh không? /
 * Lemon battery: is the electricity in the lemon?
 * Bài mở rộng phần Acid tác dụng với kim loại (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-pc-why: c8pc-c1 c8pc-p1 c8pc-p2 c8pc-p3 c8pc-a1
 * - c8-pc-act: c8pc-c2 c8pc-p4 c8pc-p5 c8pc-p6 c8pc-a2 c8pc-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Swartling & Morgan, Journal of Chemical Education 1998, https://www.autopenhosting.org/lemon/p181.pdf [trích]:
 *   mỗi trái chanh cắm miếng kẽm và miếng đồng rộng 1 cm × 5 cm, cách nhau 2 cm cho khoảng 0,96–0,98 V,
 *   dòng điện khoảng 240 µA (0,24 mA); đèn LED đỏ cần ít nhất 3 trái nối tiếp, tốt nhất 4 trái;
 *   nhúng vào nước chanh đã vắt đạt ~850 µA; nước chanh chứa 5–8% acid citric.
 * - Goodisman, Journal of Chemical Education 2001, https://doi.org/10.1021/ed078p516 [tóm tắt]:
 *   phản ứng trong pin chanh là kim loại hoạt động hơn tan ra và khí hydrogen sinh ra ở miếng kia.
 * - Golberg và cộng sự 2010, https://www.tau.ac.il/~agolberg/pdf/2010_3.pdf [trích]:
 *   khoai tây luộc cho công suất gấp tới mười lần khoai sống; miếng kẽm là thứ bị tiêu hao, miếng đồng thì không.
 * - chau2day., https://www.youtube.com/watch?v=ctg3q9WxdhQ [đọc phụ đề, tiếng Việt]: làm pin chanh thắp đèn LED.
 * - SciShow, https://www.youtube.com/watch?v=GhbuhT1GDpI [đọc phụ đề, tiếng Anh]: điện không nằm trong trái chanh.
 *
 * Quy ước số liệu: số trong câu hỏi tính toán, bảng pin trái cây và Phòng thử là giả sử, trừ số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    LEMON = '#fde047', RIND = '#65a30d', ZN = '#cbd5e1', CU = '#c2410c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mA|V|g|phút|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mA|V|g|min|sentences?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 3); }

  function lemon(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + LEMON + '" stroke="' + RIND + '" stroke-width="3"/>';
  }
  function strip(x, y, w, h0, fill) {
    return rect(x, y, w, h0, fill, LINE, 1.8, 2);
  }
  function led(cx, cy, lit) {
    var s = '<path d="M' + (cx - 10) + ',' + (cy + 12) + ' V' + cy + ' a10,10 0 0,1 20,0 V' + (cy + 12) + ' Z" fill="' + (lit ? RED : '#fca5a5') + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
      '<line x1="' + (cx - 4) + '" y1="' + (cy + 12) + '" x2="' + (cx - 4) + '" y2="' + (cy + 24) + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<line x1="' + (cx + 4) + '" y1="' + (cy + 12) + '" x2="' + (cx + 4) + '" y2="' + (cy + 24) + '" stroke="' + INK + '" stroke-width="2"/>';
    if (lit) {
      s += '<line x1="' + cx + '" y1="' + (cy - 14) + '" x2="' + cx + '" y2="' + (cy - 21) + '" stroke="' + AMBER + '" stroke-width="2.2"/>' +
        '<line x1="' + (cx - 14) + '" y1="' + (cy - 6) + '" x2="' + (cx - 20) + '" y2="' + (cy - 11) + '" stroke="' + AMBER + '" stroke-width="2.2"/>' +
        '<line x1="' + (cx + 14) + '" y1="' + (cy - 6) + '" x2="' + (cx + 20) + '" y2="' + (cy - 11) + '" stroke="' + AMBER + '" stroke-width="2.2"/>';
    }
    return s;
  }
  function cellPair(cx, cy, opts) {
    var o = opts || {}, s = lemon(cx, cy, 56, 32);
    var leftFill = o.twoCu ? CU : ZN;
    s += strip(cx - 26, cy - 42, 12, 46, leftFill) + strip(cx + 14, cy - 42, 12, 46, CU);
    if (o.wire) {
      s += '<path d="M' + (cx - 20) + ',' + (cy - 42) + ' V' + (cy - 58) + ' H' + (cx + 20) + ' V' + (cy - 42) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    }
    if (o.elec) {
      s += '<circle cx="' + (cx - 6) + '" cy="' + (cy - 58) + '" r="4.5" fill="' + BLUE + '"/>' +
        '<circle cx="' + (cx + 8) + '" cy="' + (cy - 58) + '" r="4.5" fill="' + BLUE + '"/>';
    }
    if (o.bubbles) {
      s += '<circle cx="' + (cx + 10) + '" cy="' + (cy - 8) + '" r="3.5" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.4"/>' +
        '<circle cx="' + (cx + 28) + '" cy="' + (cy - 2) + '" r="3" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.4"/>' +
        '<circle cx="' + (cx + 12) + '" cy="' + (cy + 4) + '" r="2.8" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.4"/>';
    }
    return s;
  }
  function meter(x, y, vi, en) {
    return rect(x - 10, y, 104, 56, '#ffffff', LINE, 1.8, 8) + lab(x + 42, y + 24, vi, en || vi, INK, 22);
  }

  /* ===== FIGURES ===== */
  var figHook = (function () {
    var xs = [60, 146, 232, 318], s = '';
    xs.forEach(function (x) {
      s += lemon(x, 86, 34, 22) + strip(x - 16, 56, 8, 30, ZN) + strip(x + 8, 56, 8, 30, CU);
    });
    s += '<path d="M72,56 V44 H134 V56 M158,56 V44 H220 V56 M244,56 V44 H306 V56" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M48,56 V28 H186 V34 M330,56 V28 H214 V34" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' +
      led(200, 26, true) +
      lab(200, 142, 'điện nằm sẵn trong chanh?', 'is electricity inside lemon?', RED, 22) +
      same(200, 188, '?', RED, 26);
    return card(s, 224);
  })();

  var figFlow = card(
    cellPair(200, 82, { wire: true, elec: true }) +
    same(122, 54, 'Zn', SLATE, 22) +
    same(278, 54, 'Cu', CU, 22) +
    lab(200, 142, 'electron chạy theo dây', 'electrons flow in wire', BLUE, 22) +
    lab(200, 192, 'nước chua nối mạch kín', 'sour juice closes loop', GREEN, 22),
    234
  );

  var figRealNum = card(
    lab(200, 26, 'Pin chanh (J. Chem. Educ.)', 'Lemon cell (J. Chem. Educ.)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, '1 trái: 0,96 V · 0,24 mA', '1 lemon: 0.96 V · 0.24 mA', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Đèn LED đỏ: cần 3–4 trái', 'Red LED: needs 3–4 lemons', BLUE, 22),
    214
  );

  var figSummary = card(
    cellPair(116, 74, { wire: true, elec: true }) +
    led(290, 60, true) +
    lab(106, 142, 'kẽm + acid', 'zinc + acid', AMBER, 22) +
    lab(294, 142, 'electron chạy', 'electrons flow', BLUE, 22) +
    lab(106, 194, 'mạch kín', 'closed loop', GREEN, 22) +
    lab(294, 194, '1 trái: 0,96 V', '1 lemon: 0.96 V', SLATE, 22),
    236
  );

  var figC1 = card(
    cellPair(104, 108, { twoCu: true }) +
    meter(62, 8, '0 V', '0 V') +
    cellPair(296, 108) +
    meter(254, 8, '0,9 V', '0.9 V') +
    lab(104, 166, 'Cu + Cu', 'Cu + Cu', CU, 22) +
    lab(296, 166, 'Zn + Cu', 'Zn + Cu', BLUE, 22) +
    lab(200, 218, 'vì sao Cu + Cu chỉ 0 V?', 'why does Cu + Cu read 0 V?', RED, 22),
    260
  );

  var figC2 = card(
    lemon(104, 72, 48, 28) +
    lemon(296, 72, 48, 28) +
    go(62, 34, 146, 34, AMBER, 2.8) +
    lab(104, 134, 'lăn mềm', 'rolled soft', AMBER, 22) +
    lab(296, 134, 'để nguyên', 'unrolled', SLATE, 22) +
    lab(200, 186, 'cách kiểm nào chắc nhất?', 'which test is best?', RED, 22),
    226
  );

  var figP1 = card(
    cellPair(200, 86, { wire: true, bubbles: true }) +
    same(122, 60, 'Zn', SLATE, 22) +
    same(278, 60, 'Cu', CU, 22) +
    lab(200, 142, 'bọt khí trên miếng kim loại', 'tiny bubbles on metal strip', BLUE, 22) +
    lab(200, 194, 'khí gì và từ đâu ra?', 'what gas and from where?', RED, 22),
    234
  );

  var figP2 = card(
    rect(12, 18, 376, 126, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Thay trái mới hoài thì hai', 'Keep swapping fresh lemons,', INK, 22) +
    lab(200, 102, 'miếng kim loại xài cả đời!', 'both strips last forever!', BLUE, 22) +
    lab(200, 182, 'Bạn Vy sai ở đâu?', 'Where is Vy wrong?', RED, 22),
    224
  );

  var figP3 = card(
    lemon(102, 86, 52, 30) + strip(96, 44, 12, 46, ZN) +
    lemon(298, 86, 52, 30) + strip(292, 44, 12, 46, CU) +
    '<path d="M102,44 V24 H186 V32 M298,44 V24 H214 V32" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
    led(200, 22, false) +
    lab(200, 142, 'hai trái để rời nhau', 'two lemons kept apart', SLATE, 22) +
    lab(200, 194, 'đèn trên dây ra sao?', 'what happens to the LED?', RED, 22),
    238
  );

  var figP4 = card(
    rect(10, 16, 380, 146, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '65 g kẽm -> 2 g H₂', '65 g zinc -> 2 g H₂', INK, 22) +
    lab(200, 108, 'Kẽm: 7,8 g còn 5,2 g', 'Zinc: 7.8 g down to 5.2 g', BLUE, 22) +
    lab(200, 190, 'sinh bao nhiêu gam khí?', 'how many grams of gas?', RED, 22),
    234
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '3,8', '0,1'],
      ['B', '1,9', '1,4'],
      ['C', '3,6', '0,8'],
      ['D', '1,0', '0,2']
    ];
    var s = lab(52, 28, 'Bộ', 'Pack', SLATE, 22) +
      lab(180, 28, 'Số vôn (V)', 'Volts (V)', SLATE, 22) +
      lab(320, 28, 'Dòng (mA)', 'Current (mA)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 58, '#ffffff', '#94a3b8', 1.4, 8, ' class="pack-row" data-pack="' + r[0] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        lab(180, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        lab(320, y0 + 24, r[2], r[2].replace(',', '.'), INK, 22);
    });
    return card(s + lab(200, 354, 'cần ≥ 3 V và ≥ 0,5 mA?', 'need ≥ 3 V and ≥ 0.5 mA?', RED, 22), 398);
  })();

  var figA1 = card(
    lemon(104, 84, 54, 30) +
    '<rect x="86" y="42" width="10" height="46" transform="rotate(18 91 65)" fill="' + ZN + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    '<rect x="112" y="42" width="10" height="46" transform="rotate(-18 117 65)" fill="' + CU + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    led(104, 22, false) +
    cellPair(296, 84) +
    led(296, 22, true) +
    lab(104, 142, 'trái: tắt', 'left: off', SLATE, 22) +
    lab(296, 142, 'phải: sáng', 'right: lit', AMBER, 22) +
    lab(200, 190, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    232
  );

  var figA2 = card(
    cellPair(104, 82) +
    lemon(296, 82, 56, 32) + strip(270, 40, 12, 46, '#e2e8f0') + strip(310, 40, 12, 46, CU) +
    lab(104, 142, 'Zn + Cu', 'Zn + Cu', BLUE, 22) +
    lab(296, 142, 'Al + Cu', 'Al + Cu', AMBER, 22) +
    lab(200, 190, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    232
  );

  var figA3 = card(
    rect(10, 18, 380, 130, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Vắt mấy trái chanh này', 'Squeeze these lemons', INK, 22) +
    lab(200, 102, 'pha nước uống khỏi phí!', 'to drink, no waste!', INK, 22) +
    lab(200, 184, 'Con trả lời em nhỏ sao?', 'How do you reply?', '#334155', 22),
    230
  );

  var altCell = q('Trái chanh bổ dọc màu vàng viền xanh lá, cắm miếng kẽm xám và miếng đồng cam nối dây đen có chấm electron xanh dương.', 'Yellow lemon cross-section with green rind, grey zinc and orange copper strips joined by black wire with blue electron dots.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'c8-lemon-cell',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Acid và kim loại: bốn trái chanh thắp đèn đỏ — điện nằm sẵn trong chanh hay từ đâu?',
      'Acids and metals extension: four lemons light a red LED—is electricity inside the lemon, or where from?'
    ),
    terms: [
      q('acid', 'acid'),
      q('dung dịch', 'solution'),
      q('electron', 'electron'),
      q('hạt mang điện', 'charged particle'),
      q('mạch điện kín', 'closed circuit'),
      q('vôn', 'volt'),
      q('miliampe', 'milliampere')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'chau2day.', verified: '2026-12-31', title: q('Làm pin từ trái chanh', 'Making a cell from a lemon (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=ctg3q9WxdhQ' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-31', title: q('Cách làm pin chanh (tiếng Anh)', 'How to make a lemon battery'), url: 'https://www.youtube.com/watch?v=GhbuhT1GDpI' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Hội khoa học ở trường, chị Ba cắm vào bốn trái chanh, mỗi trái một miếng kẽm và một miếng đồng, nối dây lại thì đèn đỏ bằng hạt bắp sáng lên. Cậu Út hỏi: "Sao vắt chanh hoài không bị giật?"',
          'At the school science fair, Sister Ba sticks a zinc strip and a copper strip into four lemons and wires them up until a tiny red LED glows. Little Ut asks: "Why do we never get shocked squeezing lemons?"'
        ),
        prompt: q(
          'Điện có nằm sẵn trong trái chanh không, hay từ đâu mà ra?',
          'Is electricity stored inside the lemon, or where does it come from?'
        ),
        figure: { svg: figHook, alt: q('Bốn trái chanh vàng cắm miếng kẽm xám và miếng đồng cam nối tiếp với đèn LED đỏ sáng, hỏi điện có nằm sẵn trong chanh không.', 'Four yellow lemons with zinc and copper strips wired in series to a lit red LED, asking if electricity is inside the lemon.') },
        options: [
          { text: q('Trái chanh tích sẵn điện dưới nắng mặt trời nên cứ cắm dây vào là điện chảy ra đèn', 'Lemons store sunlight as electricity inside, so poking wires in lets it flow to the LED') },
          { text: q('Không có điện sẵn: kẽm gặp nước chua sinh phản ứng hoá học đẩy electron chạy qua dây', 'No stored electricity: zinc reacts with acid, pushing electrons along the wire') },
          { text: q('Miếng đồng tự phát ra dòng điện mạnh khi gặp vỏ chanh xanh còn nước chanh chỉ giữ ẩm', 'The copper strip generates current on its own against green peel while juice just keeps it wet') }
        ],
        answer: 1,
        reveal: q(
          'Trong trái chanh không có điện chứa sẵn; trong đó có dung dịch acid. Kẽm gặp acid xảy ra phản ứng hoá học, nhường electron chạy theo dây sang miếng đồng, đổi năng lượng hoá học thành năng lượng điện.',
          'A lemon stores no electricity; it holds sour acid solution. Zinc reacts chemically with the acid, releasing electrons that flow along the wire to copper, turning chemical energy into electrical energy.'
        )
      },

      explore: {
        intro: q(
          'Pin mẫu giả sử: một trái chanh tươi, miếng kẽm và đồng rộng 1 cm, cắm sâu 3 cm, cách 2 cm, dòng điện 0,24 mA. Đoán trước rồi xem.',
          'Supposed baseline: one fresh lemon, 1 cm wide zinc and copper strips, 3 cm deep, 2 cm apart, 0.24 mA current. Guess first.'
        ),
        widget: 'c8-lemon-cell/lab',
        tasks: [
          { id: 'c8pc-t1', auto: true, text: q('Mở Dòng điện mạnh hơn hay yếu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker current? Get 4 cases right on the first guess.') },
          { id: 'c8pc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8pc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong pin chanh, kẽm làm việc gì, nước chua làm việc gì, và dây nối làm việc gì?', 'Answer for yourself, then tick: in a lemon cell, what is the job of the zinc, of the sour juice, and of the wire?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phản ứng hoá học đẩy electron chạy kín mạch', 'Chemical reaction pushes electrons around a closed loop'),
            items: [
              { svg: figFlow, alt: altCell,
                text: q('Trái chanh không chứa sẵn điện; ruột chanh có nước chua là **dung dịch** **acid**.', 'A lemon holds no stored electricity; its sour juice is an **acid** **solution**.') },
              { svg: figFlow, alt: altCell,
                text: q('Miếng kẽm gặp **acid** xảy ra phản ứng hoá học: nguyên tử kẽm nhường **electron**.', 'When zinc meets **acid**, a chemical reaction occurs: zinc atoms release **electrons**.') },
              { svg: figFlow, alt: altCell,
                text: q('Có dây nối, **electron** chạy theo dây từ miếng kẽm sang miếng đồng thành dòng điện.', 'With a wire, **electrons** travel from zinc to copper, forming an electric current.') },
              { svg: figFlow, alt: altCell,
                text: q('Nước chua cho **hạt mang điện** đi lại giữa hai miếng nên tạo **mạch điện kín**.', 'Sour juice lets **charged particles** move between the strips, making a **closed circuit**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chỉ trái chanh mới làm pin được? Không: khoai tây, giấm hay nước muối cũng được, miễn có hạt mang điện đi lại.', 'Can only lemons make a cell? No: potatoes, vinegar, or salt water work too, as long as charged particles can move.') },
          {
            type: 'check',
            question: mc('c8pc-c1', 'explain',
              q('Giả sử một nhóm cắm hai miếng đồng giống hệt nhau vào trái chanh, đồng hồ chỉ 0 V; thay một miếng bằng kẽm thì chỉ 0,9 V. Vì sao?',
                'Suppose a group sticks two identical copper strips into a lemon and the meter reads 0 V; swapping one for zinc reads 0.9 V. Why?'),
              [
                [q('Hai miếng đồng đẩy nhau mạnh trong nước chua nên tự chặn không cho dây nối chạm vào đồng hồ', 'Two copper strips repel in sour juice and block the wires from reaching the meter'),
                  q('Kim loại trong nước chanh không tự đẩy nhau ra khỏi dây — điều gì tạo ra sự chênh để electron chạy theo một chiều?', 'Metal strips do not push wires off—what difference makes electrons flow in one direction?')],
                [q('Đồng hồ đo chỉ nhận diện được màu xám của kẽm chứ không đo được điện áp từ miếng đồng màu cam', 'The meter only senses grey zinc strips and cannot read voltage from orange copper strips'),
                  q('Đồng hồ có mắt để nhìn màu không? Con so lại xem hai lần đo khác nhau ở chỗ nào.', 'Can a meter see colors? Compare again: what was different between the two measurements?')],
                [q('Hai miếng giống nhau nên không miếng nào nhường electron dễ hơn, electron không chạy về một phía', 'Two identical strips release electrons equally, so no one-way flow starts'),
                  q('Cần hai kim loại khác nhau để một miếng dễ nhường electron hơn, đẩy dòng electron chạy qua dây.', 'Two different metals are needed so one releases electrons more readily, driving current through the wire.'), true],
                [q('Một trái chanh chỉ đủ nước chua cho đúng một miếng đồng, cắm hai miếng đồng làm cạn hết acid ngay', 'One lemon only holds enough acid for one copper strip, so two strips use up all acid at once'),
                  q('Thay một miếng đồng bằng kẽm vẫn dùng chính trái chanh đó mà đồng hồ lên 0,9 V — vậy có phải do cạn acid không?', 'Swapping one strip for zinc in the very same lemon gives 0.9 V—so was the acid gone?')]
              ],
              q('Hai miếng đồng giống hệt nhau thì khả năng nhường electron như nhau, không có sự chênh để đẩy electron chạy về một phía nên đồng hồ chỉ 0 V. Thay một miếng bằng kẽm tạo cặp khác nhau nên có 0,9 V.',
                'Two identical copper strips have the same tendency to release electrons, so no one-way electron flow forms and the meter reads 0 V. Replacing one with zinc creates a pair that gives 0.9 V.'),
              { svg: figC1, alt: q('Trái chanh cắm hai miếng đồng chỉ 0 V, bên cạnh là trái chanh cắm kẽm và đồng chỉ 0,9 V, hỏi vì sao.', 'Lemon with two copper strips reading 0 V next to a zinc-and-copper lemon reading 0.9 V, asking why.') })
          },
          {
            type: 'chain',
            title: q('Năng lượng hoá học đổi thành điện — số thật từ phòng thí nghiệm', 'Chemical energy turns electrical—real lab numbers'),
            items: [
              { svg: figRealNum, alt: q('Số liệu Tạp chí Giáo dục Hoá học Mỹ: 1 trái chanh cho 0,96–0,98 V và 0,24 mA; đèn LED đỏ cần 3–4 trái nối tiếp.', 'J. Chem. Educ. data: 1 lemon gives 0.96–0.98 V and 0.24 mA; red LED needs 3–4 lemons in series.'),
                text: q('Năng lượng hoá học của phản ứng trong trái chanh đổi thành năng lượng điện chạy qua đèn.', 'Chemical energy from the reaction inside the lemon turns into electrical energy powering the LED.') },
              { svg: figRealNum, alt: altCell,
                text: q('Số liệu Tạp chí Giáo dục Hoá học Mỹ: một trái chanh cho khoảng 0,96–0,98 **vôn**.', 'Journal of Chemical Education data: one lemon cell gives about 0.96–0.98 **volts**.') },
              { svg: figRealNum, alt: altCell,
                text: q('Hai miếng rộng 1 cm, cách 2 cm chỉ cho dòng điện khoảng 0,24 **miliampe**.', 'Two strips 1 cm wide and 2 cm apart give a current of only about 0.24 **milliamperes**.') },
              { svg: figRealNum, alt: altCell,
                text: q('Đèn LED đỏ nhỏ cần nối tiếp 3–4 trái mới sáng, rõ hơn ở chỗ hơi tối.', 'A tiny red LED needs 3–4 lemons in series to glow, seen best in dim light.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Pin chanh giật được người? Không: mỗi trái chưa tới 1 V và dòng điện rất nhỏ, không đủ giật người.', 'Can a lemon cell shock you? No: each lemon is under 1 V with a tiny current, far too weak to shock.') },
          {
            type: 'check',
            question: mc('c8pc-c2', 'real-world',
              q('Giả sử nhóm con muốn biết lăn trái chanh cho mềm có làm dòng điện mạnh hơn không. Cách kiểm nào chắc nhất?',
                'Suppose your group wants to test whether rolling a lemon soft gives stronger current. Which test is best?'),
              [
                [q('10 trái cùng mẻ: 5 trái lăn, 5 trái không; cùng cặp kim loại, độ sâu, khoảng cách; đo cả 10 trái', '10 matched lemons: roll 5, leave 5; same strips, depth, and spacing; measure all 10'),
                  q('Giữ giống mọi yếu tố, chỉ đổi chuyện lăn và đo nhiều trái mỗi nhóm giúp kết luận chắc chắn.', 'Matching every factor except rolling and measuring 5 lemons per group gives a reliable test.'), true],
                [q('Lăn thật kĩ đúng một trái chanh rồi cắm kẽm, đồng đo đúng một lần xem số miliampe có lớn không', 'Roll just one lemon carefully, insert zinc and copper, and measure the current once'),
                  q('Không có trái chưa lăn để so sánh thì một con số đo duy nhất có cho biết mạnh hơn không?', 'Without unrolled lemons to compare against, can one single reading show whether it got stronger?')],
                [q('Trái có lăn thì cắm cặp kim loại to, còn trái không lăn thì cắm cặp kim loại nhỏ rồi so hai số đo', 'Put wide metal strips in the rolled lemon and narrow strips in the unrolled lemon, then compare'),
                  q('Đổi luôn cỡ miếng kim loại thì sao biết dòng điện khác nhau là do lăn hay do miếng to hơn?', 'Changing strip width at the same time mixes up the effect of rolling with metal size.')],
                [q('Đi hỏi thăm mấy bạn từng làm pin chanh ở hội khoa học xem bạn nào thấy đèn của mình sáng hơn', 'Ask classmates who built lemon cells at the fair whose LED looked brighter to them'),
                  q('Nhớ bằng mắt của người khác với những trái chanh khác nhau có thay được phép đo có đối chứng không?', 'Can memories from different setups replace a fair controlled measurement?')]
              ],
              q('Chọn 10 trái chanh cùng mẻ, lăn 5 trái và để nguyên 5 trái; cắm cùng cặp kim loại, cùng độ sâu và khoảng cách rồi đo cả 10 trái để so trung bình hai nhóm.',
                'Take 10 lemons from one batch, roll 5 and leave 5 unrolled, use the same strips, depth, and spacing, and measure all 10 to compare both groups fairly.'),
              { svg: figC2, alt: q('Hai trái chanh: một trái lăn mềm có mũi tên cam phía trên, một trái để nguyên, hỏi cách kiểm nào chắc nhất.', 'Two lemons: one rolled soft with arrow above, one unrolled, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Trái đã cắm kim loại KHÔNG ăn, không uống; không thử ổ điện hay cục sạc; nhờ người lớn cắt kim loại sắc; chỗ làm thoáng, làm xong rửa tay.', 'Never eat or drink fruit used in a cell; never test wall outlets or chargers; let adults cut sharp metal; ventilate and wash hands.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: kẽm gặp acid, electron chạy qua dây, nước chua nối mạch kín, mỗi trái khoảng 0,96 V và 0,24 mA.', 'Summary of four points: zinc meets acid, electrons flow, juice closes loop, ~0.96 V and 0.24 mA per lemon.') },
        keyPoints: [
          { svg: figFlow, alt: altCell,
            text: q('Chanh không có điện sẵn; nước chua là dung dịch acid.', 'Lemons hold no stored electricity; sour juice is an acid solution.') },
          { svg: figFlow, alt: altCell,
            text: q('Kẽm gặp acid nhường electron chạy theo dây sang miếng đồng.', 'Zinc meets acid and releases electrons flowing along the wire to copper.') },
          { svg: figFlow, alt: altCell,
            text: q('Nước chua cho hạt mang điện đi lại, nối mạch kín.', 'Sour juice lets charged particles move between strips to close the loop.') },
          { svg: figRealNum, alt: altCell,
            text: q('Một trái cho ~0,96–0,98 V, ~0,24 mA; đèn LED cần 3–4 trái.', 'One lemon gives ~0.96–0.98 V, ~0.24 mA; an LED needs 3–4 lemons.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nối Acid, base và thang pH: ôn dung dịch acid và phản ứng kim loại với acid.', 'Links to Acids, bases and pH: review acid solutions and metals reacting with acids.') },
          { lesson: 'p8-circuits', note: q('Nối Mạch điện đơn giản: ôn mạch điện kín và chiều chuyển động của electron.', 'Links to Simple circuits: review closed circuits and electron flow direction.') }
        ]
      },

      practice: {
        questions: [
          mc('c8pc-p1', 'connect',
            q('Nối bài Acid: cắm hai miếng kim loại vào trái chanh một lúc thấy bọt khí li ti bám trên miếng kim loại trong nước chua. Đó là khí gì, từ đâu ra?',
              'Link to Acids: after a while, tiny gas bubbles cling to the metal strip inside the lemon juice. What gas is it, and where does it come from?'),
            [
              [q('Khí oxygen do trái chanh quang hợp dưới ánh đèn trong phòng rồi đẩy ra bám quanh miếng đồng', 'Oxygen gas made by the lemon photosynthesizing under room lamps and clinging to copper'),
                q('Trái chanh đã hái không quang hợp tạo bọt trên kim loại — kim loại tác dụng với dung dịch acid sinh ra khí gì?', 'Picked lemons do not bubble oxygen onto metal—what gas forms when metal reacts with an acid solution?')],
              [q('Khí hydrogen sinh ra từ acid trong nước chanh khi kim loại phản ứng với dung dịch acid', 'Hydrogen gas formed from the acid in lemon juice when the metal reacts with the acid'),
                q('Giống thí nghiệm kẽm gặp acid trên lớp, phản ứng giữa kim loại và acid trong nước chanh sinh khí hydrogen.', 'Just like zinc in lab acid, the reaction between metal and acid in lemon juice produces hydrogen gas.'), true],
              [q('Khí carbon dioxide có sẵn trong nước chanh giống nước ngọt có ga bị miếng kim loại khuấy bung lên', 'Carbon dioxide already dissolved in lemon juice like soda fizzing up around the metal'),
                q('Nước chanh tươi không phải nước ngọt có ga — nhớ lại bài Acid, kim loại gặp acid giải phóng khí gì?', 'Fresh lemon juice is not carbonated soda—from the Acids lesson, what gas do metals release in acid?')],
              [q('Hơi nước sôi lên tại chỗ vì dòng điện 0,24 mA của trái chanh đun nóng nước chanh tới 100 °C', 'Steam boiling right at the strip because the 0.24 mA current heats lemon juice to 100 °C'),
                q('Dòng điện 0,24 mA quá nhỏ để đun sôi nước chanh — khí này đến từ phản ứng hoá học của chất nào?', 'A 0.24 mA current cannot boil juice—which chemical reaction produces those tiny gas bubbles?')]
            ],
            q('Nước chanh là dung dịch acid. Khi kim loại phản ứng với acid (giống kẽm gặp acid trong bài Acid), khí hydrogen được sinh ra và nổi thành bọt li ti bám trên miếng kim loại.',
              'Lemon juice is an acid solution. When metal reacts with acid (just like zinc in acid from the Acids lesson), hydrogen gas forms as tiny bubbles on the metal.'),
            { svg: figP1, alt: q('Trái chanh cắm kẽm và đồng có bọt khí trắng nhỏ bám quanh miếng kim loại trong ruột, hỏi khí gì và từ đâu ra.', 'Lemon with zinc and copper strips showing tiny white bubbles on the metal, asking what gas it is and where from.') }),
          mc('c8pc-p2', 'find-error',
            q('Bạn Vy nói: "Đèn mờ là do chanh hết điện; cứ thay trái chanh mới hoài thì hai miếng kim loại xài cả đời, không hao chút nào." Vy sai ở đâu?',
              'Vy says: "The LED dims because the lemon ran out of electricity; keep swapping fresh lemons and both strips last forever." Where is Vy wrong?'),
            [
              [q('Chỉ cần thay dây nối bằng nhựa là đèn sáng lại ngay, không cần thay trái chanh hay kim loại', 'Simply swapping in plastic wires makes the LED bright again without changing fruit or metal'),
                q('Nhựa có cho dòng điện đi qua không? Con thử hỏi sau nhiều ngày, thứ nào trong pin bị vơi đi.', 'Does plastic let current pass? Ask yourself what in the cell shrinks after many days.')],
              [q('Miếng đồng tan hết trước trong nước chanh còn miếng kẽm thì không bao giờ tham gia phản ứng', 'Copper dissolves first in juice while zinc never reacts'),
                q('Con xem lại phần giảng: miếng nào phản ứng với acid trong nước chua?', 'Look back at the lesson: which strip reacts with the acid in the juice?')],
              [q('Đèn LED đỏ tự ăn hết hạt đồng trong dây nối nên mỗi lần đèn mờ chỉ cần thay bóng đèn mới', 'The red LED uses up copper atoms in the wire, so whenever it dims you only replace the LED'),
                q('Bóng đèn chỉ dùng năng lượng điện, không ăn dây nối — nguồn năng lượng hoá học nằm ở đâu trong pin?', 'The LED uses electrical energy, not the wire—where does the chemical energy in the cell come from?')],
              [q('Chanh không chứa sẵn điện; miếng kẽm tan dần vào nước chua khi phản ứng, hết kẽm là hết pin', 'Lemons store no electricity; zinc dissolves as it reacts, so no zinc stops it'),
                q('Kẽm bị tiêu hao dần trong phản ứng với acid để tạo dòng điện, nên không thể xài cả đời.', 'Zinc is consumed during the reaction with acid to produce current, so it cannot last forever.'), true]
            ],
            q('Điện sinh ra từ phản ứng hoá học, trong đó miếng kẽm nhường electron và tan dần vào dung dịch acid. Hết kẽm thì phản ứng ngừng và pin hết điện, nên không thể dùng mãi.',
              'Electricity comes from a chemical reaction in which zinc releases electrons and gradually dissolves into the acid. Once the zinc is used up, the cell stops working.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Vy nói thay chanh mới hoài thì hai miếng kim loại xài cả đời, hỏi Vy sai ở đâu.', 'Box quoting Vy saying swapping lemons lets both metal strips last forever, asking where Vy is wrong.') }),
          mc('c8pc-p3', 'what-if',
            q('Giả sử miếng kẽm cắm vào trái bên trái, miếng đồng cắm vào trái bên phải, hai trái để rời nhau, chỉ có dây nối hai miếng qua đèn. Đèn ra sao, vì sao?',
              'Suppose zinc sits in the left lemon and copper in the right lemon, both kept apart, linked only by wire through an LED. What happens to the LED, and why?'),
            [
              [q('Đèn không sáng vì giữa hai trái không có nước chua nối liền cho hạt mang điện đi qua, mạch hở', 'LED stays off: no juice joins both lemons for charged particles, leaving an open loop'),
                q('Không khí giữa hai trái không dẫn hạt mang điện, nên vòng mạch bị hở và không có dòng điện qua đèn.', 'Air between the two lemons blocks charged particles, leaving an open circuit with no current.'), true],
              [q('Đèn sáng gấp đôi bình thường vì lúc này có tới hai trái chanh tươi cùng cấp nước chua cho mạch', 'The LED shines twice as bright because two fresh lemons are now supplying acid to the circuit'),
                q('Hai trái đang đặt rời nhau qua khoảng không khí — các hạt mang điện có băng qua không khí nối mạch được không?', 'The two lemons sit apart with air between them—can charged particles cross air to close the loop?')],
              [q('Đèn vẫn sáng bình thường như một trái chanh vì dây nối kim loại đã nối kín hai miếng với nhau', 'The LED glows normally like one lemon because the metal wire already links both strips together'),
                q('Dây nối chỉ tạo nửa đường bên trên — nửa đường bên dưới giữa hai miếng kim loại đi qua cái gì?', 'The wire only makes the top half of the loop—what closes the bottom half between the two strips?')],
              [q('Đèn chớp tắt liên tục vì electron nhảy qua khoảng không khí giữa hai trái chanh rồi quay lại', 'LED blinks as electrons leap across the air gap between lemons'),
                q('Con dò bằng ngón tay một vòng từ kẽm, qua đèn, tới đồng rồi về lại kẽm: có chỗ nào bị đứt không?', 'Trace the loop with a finger from zinc through the LED to copper and back to zinc: is there a break?')]
            ],
            q('Dòng điện chỉ chạy khi mạch kín. Hai trái chanh đặt rời nhau tạo khoảng không khí ngăn cách, không có nước chua cho hạt mang điện đi lại giữa hai miếng nên mạch hở và đèn không sáng.',
              'Current flows only in a closed circuit. Separating the two lemons puts an air gap with no sour juice for charged particles between the strips, leaving the circuit open so the LED stays off.'),
            { svg: figP3, alt: q('Hai trái chanh để rời nhau, trái trái cắm kẽm, trái phải cắm đồng, dây nối qua đèn LED tắt ở trên, hỏi đèn ra sao.', 'Two separate lemons with zinc in the left and copper in the right, wired through an unlit LED, asking what happens.') }),
          {
            id: 'c8pc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử cứ 65 g kẽm tan hết trong acid thì sinh ra 2 g khí hydrogen. Miếng kẽm lúc đầu nặng 7,8 g, dùng nhiều ngày còn 5,2 g. Khí hydrogen sinh ra nặng bao nhiêu gam?',
              'Suppose every 65 g of zinc dissolved in acid makes 2 g of hydrogen gas. A zinc strip starts at 7.8 g and drops to 5.2 g after days of use. How many grams of hydrogen gas form?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 65 g kẽm sinh 2 g khí hydrogen, miếng kẽm từ 7,8 g còn 5,2 g, hỏi sinh bao nhiêu gam khí.', 'Box showing 65 g zinc makes 2 g hydrogen, zinc drops from 7.8 g to 5.2 g, asking grams of gas.') },
            answer: 0.08, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.16, feedback: q('0,16 g là con đã tính theo 5,2 g kẽm còn lại — phần kẽm nào mới thật sự tan ra sinh khí?', '0.16 g uses the 5.2 g of zinc left over—which part of the strip actually dissolved to make gas?') },
              { value: 0.24, feedback: q('0,24 g là con lấy cả 7,8 g ban đầu — miếng kẽm có tan hết đâu, vẫn còn lại 5,2 g mà?', '0.24 g uses all 7.8 g from the start—did the whole strip dissolve, or is 5.2 g still left?') },
              { value: 0.04, feedback: q('0,04 là tỉ số giữa phần kẽm đã tan và 65 g — cứ 65 g kẽm thì sinh ra mấy gam khí hydrogen?', '0.04 is the ratio of dissolved zinc to 65 g—how many grams of hydrogen form per 65 g of zinc?') }
            ],
            wrongFeedback: q('Con thử hỏi: phần kẽm nào đã biến thành khí hydrogen, và nó bằng mấy phần của 65 g?', 'Ask yourself: which part of the zinc went into making hydrogen, and what fraction of 65 g is it?'),
            hint: q('Trong ba con số 65 g, 7,8 g và 5,2 g, hai số nào cho con biết phần kẽm đã mất đi?', 'Of 65 g, 7.8 g and 5.2 g, which two tell you how much zinc has gone?'),
            explain: q('Lượng kẽm đã tan: 7,8 − 5,2 = 2,6 g. Lượng khí hydrogen sinh ra: 2,6 : 65 × 2 = 0,08 g.',
              'Dissolved zinc: 7.8 − 5.2 = 2.6 g. Hydrogen gas formed: 2.6 ÷ 65 × 2 = 0.08 g.')
          },
          {
            id: 'c8pc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc nối dây trong một pin chanh đang hoạt động.',
              'Put the 5 stages in a working lemon cell in the right order from the moment the wire connects.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Dây nối kín miếng kẽm với miếng đồng qua đèn', 'Wire closes the loop from zinc to copper through the LED') },
              { text: q('Nguyên tử kẽm nhường electron và tan vào nước chua', 'Zinc atoms release electrons and dissolve into the sour juice') },
              { text: q('Electron chạy theo dây qua đèn', 'Electrons travel along the wire through the LED') },
              { text: q('Electron tới miếng đồng và gặp hạt H⁺ của acid', 'Electrons reach the copper strip and meet H⁺ from the acid') },
              { text: q('Bọt khí hydrogen nổi lên ở miếng đồng', 'Hydrogen gas bubbles rise at the copper strip') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Dây nối kín qua đèn -> nguyên tử kẽm nhường electron và tan vào nước chua -> electron chạy qua đèn -> electron tới miếng đồng gặp hạt H⁺ -> bọt khí hydrogen nổi lên ở miếng đồng.',
              'Wire closes loop -> zinc releases electrons and dissolves -> electrons pass through LED -> electrons meet H⁺ at copper -> hydrogen bubbles rise at copper.')
          },
          mc('c8pc-p6', 'real-world',
            q('Bảng bốn bộ pin trái cây giả sử (1,0 tới 3,8 V, 0,1 tới 1,4 mA): đèn xanh của lớp cần ít nhất 3 V và ít nhất 0,5 mA. Chọn bộ nào?',
              'Table of four supposed fruit-cell packs (1.0 to 3.8 V, 0.1 to 1.4 mA): the class green LED needs at least 3 V and at least 0.5 mA. Which pack?'),
            [
              [q('Bộ A, vì số vôn 3,8 V là lớn nhất trong cả bốn bộ pin trái cây', 'Pack A, since 3.8 V is the highest voltage'),
                q('Bộ A có 3,8 V đạt mức ít nhất 3 V, nhưng dòng 0,1 mA có đạt mức ít nhất 0,5 mA không?', 'Pack A meets the 3 V need with 3.8 V, yet does 0.1 mA reach at least 0.5 mA?')],
              [q('Bộ B, vì dòng điện 1,4 mA mạnh nhất nên chắc chắn thắp sáng đèn', 'Pack B, because 1.4 mA is the strongest current so it will light the LED'),
                q('Bộ B có 1,4 mA đạt mức dòng điện, nhưng 1,9 V có đạt mức ít nhất 3 V không?', 'Pack B passes the 0.5 mA current rule, yet does 1.9 V reach at least 3 V?')],
              [q('Bộ C, vì đạt cả hai mức: 3,6 V từ 3 V trở lên và 0,8 mA từ 0,5 mA trở lên', 'Pack C, meeting both limits: 3.6 V (≥ 3 V) and 0.8 mA (≥ 0.5 mA)'),
                q('Bộ C đạt đủ cả hai yêu cầu của đèn xanh: 3,6 V (≥ 3 V) và 0,8 mA (≥ 0,5 mA).', 'Pack C satisfies both limits for the green LED: 3.6 V (≥ 3 V) and 0.8 mA (≥ 0.5 mA).'), true],
              [q('Bộ D, vì 1,0 V và 0,2 mA đều thấp nên giữ cho bóng đèn xanh bền hơn', 'Pack D, because low 1.0 V and 0.2 mA keep the green LED safe and lasting'),
                q('So 1,0 V với 3 V và 0,2 mA với 0,5 mA xem Bộ D có đạt được yêu cầu nào không?', 'Compare 1.0 V to 3 V and 0.2 mA to 0.5 mA—does Pack D meet either requirement?')]
            ],
            q('Chỉ Bộ C đạt cả hai ngưỡng cho đèn xanh: 3,6 V (≥ 3 V) và 0,8 mA (≥ 0,5 mA). Bộ A thiếu dòng (0,1 mA), Bộ B thiếu vôn (1,9 V), Bộ D thiếu cả hai.',
              'Only Pack C meets both limits: 3.6 V (≥ 3 V) and 0.8 mA (≥ 0.5 mA). Pack A lacks current (0.1 mA), B lacks voltage (1.9 V), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn bộ pin trái cây giả sử: A 3,8 V 0,1 mA; B 1,9 V 1,4 mA; C 3,6 V 0,8 mA; D 1,0 V 0,2 mA.', 'Table of four supposed fruit packs: A 3.8 V 0.1 mA; B 1.9 V 1.4 mA; C 3.6 V 0.8 mA; D 1.0 V 0.2 mA.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ở hội khoa học: đèn một nhóm không sáng, so kẽm với nhôm ghép đồng và câu hỏi của em nhỏ đòi vắt chanh uống.',
          'Three supposed science-fair cases: one group’s LED stays off, comparing zinc vs aluminum with copper, and a kid wanting to drink the used lemons.'
        ),
        questions: [
          mc('c8pc-a1', 'real-world',
            q('Giả sử hai nhóm nối tiếp bốn trái chanh cùng mẻ, cùng dây; nhóm phải đèn sáng, nhóm trái tắt; soi kĩ một trái nhóm trái có hai miếng kim loại chạm nhau. Nghi gì, kiểm sao?',
              'Suppose two groups wire four matched lemons in series; the right LED lights while the left stays off, and in one left lemon both strips touch inside. Suspect and test?'),
            [
              [q('Nghi cả bốn trái chanh của nhóm trái đều hết nước chua; bỏ đi thay bốn trái mới mà không sửa miếng cắm', 'Suspect all left lemons lost juice; swap four new lemons without fixing strips'),
                q('Hai nhóm dùng chanh cùng mẻ và nhóm kia đèn sáng — hai miếng kim loại chạm nhau bên trong gây chuyện gì?', 'Both groups used the same batch of lemons—what happens when the two metal strips touch inside?')],
              [q('Nghi hai miếng chạm nhau làm electron đi tắt ngay đó; cắm lại cách 2 cm, giữ y thứ khác, xem đèn sáng không', 'Suspect touching strips short out; reinsert 2 cm apart, keep all else equal, check the LED'),
                q('Hai miếng chạm nhau khiến trái đó không góp điện cho đèn; cắm cách 2 cm và giữ nguyên mọi thứ khác sẽ kiểm ra ngay.', 'Touching strips let electrons bypass the LED; spacing them 2 cm apart with nothing else changed tests it cleanly.'), true],
              [q('Nghi bóng đèn của nhóm trái đã bị hỏng; đổi sang đèn mới mà vẫn để hai miếng kim loại chạm nhau', 'Suspect the left LED burned out; fit a new LED while leaving both metal strips touching inside'),
                q('Nếu trái kia vẫn bị hai miếng chạm nhau thì thay bóng đèn mới có làm đủ số vôn cho đèn sáng không?', 'If those two strips still touch inside, will a new LED receive enough voltage to light up?')],
              [q('Nghi sợi dây nối của nhóm trái quá dài làm electron chạy chậm; cắt ngắn dây mà vẫn để hai miếng chạm nhau', 'Suspect the left wires are too long and slow electrons; shorten wires while leaving strips touching'),
                q('Dây hai nhóm có dài khác nhau không? Con tìm điểm khác biệt mà đề đã soi ra được.', 'Are the wires of the two groups different in length? Find the one difference the inspection revealed.')]
            ],
            q('Khi hai miếng kẽm và đồng chạm nhau trong ruột chanh, electron đi tắt thẳng sang nhau ngay tại đó nên trái chanh ấy không góp điện cho đèn. Kiểm bằng cách cắm lại hai miếng cách nhau 2 cm, giữ y mọi thứ khác rồi xem đèn.',
              'When zinc and copper touch inside a lemon, electrons take a shortcut directly between them so that lemon adds no voltage to the LED. Test by reinserting them 2 cm apart while keeping everything else identical.'),
            { svg: figA1, alt: q('Nhóm trái có hai miếng kim loại nghiêng chạm nhau trong ruột và đèn tắt, nhóm phải cắm song song và đèn sáng, hỏi nghi gì và kiểm sao.', 'Left lemon has touching strips and an unlit LED vs right lemon with spaced strips and a lit LED, asking suspect and test.') }),
          mc('c8pc-a2', 'real-world',
            q('Giả sử nhóm con muốn biết ghép với đồng thì kẽm hay nhôm cho số vôn lớn hơn. So sao cho công bằng?',
              'Suppose your group wants to test whether zinc or aluminum gives more volts with copper. How do you compare fairly?'),
            [
              [q('Cắm kẽm vào trái chanh to mọng nước, còn nhôm cắm vào trái chanh nhỏ hơn rồi đọc số vôn', 'Stick zinc into a big juicy lemon and aluminum into a smaller lemon, then compare the volts'),
                q('Hai trái chanh khác nhau thì sao biết chênh lệch số vôn là do kim loại hay do trái chanh?', 'Using different-sized lemons mixes the effect of the fruit with the effect of the metal.')],
              [q('Chà thật sạch miếng kẽm cho sáng bóng, còn miếng nhôm để nguyên lớp cũ rồi cắm đo một lần', 'Scrub the zinc strip shiny clean while leaving the aluminum strip uncleaned, then test once'),
                q('Bề mặt sạch và bẩn ảnh hưởng tới tiếp xúc với acid — hai miếng có đang được chuẩn bị giống nhau không?', 'Clean vs tarnished surfaces change acid contact—are both strips prepared the same way?')],
              [q('Đo kẽm bằng đồng hồ điện tử của thầy, còn đo nhôm bằng cách nhìn thử độ sáng của đèn LED', 'Measure zinc with the teacher’s digital meter, and judge aluminum only by how bright an LED looks'),
                q('Dùng hai cách đo khác nhau thì làm sao so chính xác xem kim loại nào cho số vôn lớn hơn?', 'Comparing a digital meter reading against eyeballing LED brightness cannot give a fair comparison.')],
              [q('Cùng mẻ chanh, miếng cùng cỡ, sâu, cách đồng 2 cm, chà sạch như nhau, cùng đồng hồ, đo mỗi loại ba lần', 'Same lemon batch, equal strip size, depth, 2 cm from copper, cleaned alike, same meter, three trials each'),
                q('Giữ giống chanh, cỡ miếng, độ sâu, khoảng cách 2 cm, độ sạch và đồng hồ, đo lặp ba lần mới công bằng.', 'Matching batch, strip size, depth, 2 cm spacing, cleanliness, and meter across three trials is fair.'), true]
            ],
            q('Dùng cùng trái hoặc cùng mẻ chanh, hai miếng kẽm và nhôm cùng cỡ, chà sạch như nhau, cắm cùng độ sâu và cùng cách miếng đồng 2 cm, đo bằng cùng đồng hồ và lặp lại ba lần mỗi loại.',
              'Use the same lemon or batch, equal-sized strips cleaned alike, inserted to the same depth 2 cm from copper, and measure each three times with the same meter.'),
            { svg: figA2, alt: q('Trái chanh trái cắm kẽm và đồng, trái chanh phải cắm nhôm và đồng, hỏi so sao cho công bằng.', 'Left lemon with zinc and copper vs right lemon with aluminum and copper, asking how to compare fairly.') }),
          {
            id: 'c8pc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Coi xong rồi, vắt mấy trái chanh này pha nước uống cho khỏi phí!" Con trả lời em nhỏ thế nào?',
              'A younger child says: "We are done looking—let’s squeeze these lemons to make a drink so nothing goes to waste!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi vắt mấy trái chanh thí nghiệm pha nước uống, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to squeeze the experiment lemons to drink, asking how you reply.') },
            points: [
              q('Không uống vì kẽm đã tan vào nước chanh, miếng kim loại không phải đồ ăn.', 'Do not drink: zinc has dissolved into the juice and metal strips are not food.'),
              q('Bỏ mấy trái chanh đã cắm kim loại vào thùng rác và rửa tay sạch.', 'Throw away the used lemons and wash hands thoroughly.'),
              q('Muốn uống nước chanh thì lấy trái chanh mới chưa từng cắm kim loại.', 'To make lemonade, use fresh lemons that were never used in the experiment.')
            ],
            model: q(
              'Không uống mấy trái này được đâu em! Lúc làm pin, kẽm đã phản ứng và tan vào nước chanh rồi, miếng kim loại cũng không phải đồ ăn. Mình bỏ mấy trái đã cắm kim loại đi, rửa tay cho sạch; em muốn uống nước chanh thì lấy trái mới ngoài bếp pha nha.',
              'Do not drink those lemons! While making the battery, zinc reacted and dissolved into the juice, and metal strips are not food. Let’s throw the used lemons away, wash our hands, and grab fresh lemons from the kitchen if you want lemonade.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không uống vì kẽm đã tan vào nước chanh và kim loại không phải đồ ăn; bỏ trái đã dùng và rửa tay; muốn uống thì dùng trái mới chưa cắm.',
              'A strong reply covers three points: never drink because zinc dissolved into the juice and metal is not food, discard used lemons and wash hands, and use fresh untouched lemons for drinks.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng điện nhà): cùng người lớn thả một cây đinh mạ kẽm vào nửa li nước chanh, một cây khác vào nửa li nước lã; ngó sau 5, 15, 30 phút, ghi li nào có bọt và bọt bám ở đâu; đổ bỏ nước, rửa li thật sạch, không uống; viết 2 câu nối điều đó với trái chanh của chị Ba.',
          'At-home task (no household electricity): with an adult, drop one galvanized zinc nail into half a glass of lemon juice and another into half a glass of plain water; check at 5, 15, and 30 minutes, noting which glass forms bubbles and where; pour out the liquid, wash the glasses well, never drink; write 2 sentences linking this to Sister Ba’s lemons.'
        )
      },

      review: {
        cards: [
          { id: 'c8pc-r1', front: q('Điện trong pin chanh có nằm sẵn trong trái chanh không?', 'Is the electricity in a lemon battery stored inside the lemon?'),
            back: q('Không: nước chanh là dung dịch acid; kẽm gặp acid phản ứng hoá học nhường electron chạy theo dây sang miếng đồng, đổi hoá năng thành điện năng.', 'No: lemon juice is an acid solution; zinc reacts chemically with acid, releasing electrons to copper and turning chemical energy into electrical energy.') },
          { id: 'c8pc-r2', front: q('Nước chua trong trái chanh làm nhiệm vụ gì trong mạch pin?', 'What role does sour lemon juice play inside the battery circuit?'),
            back: q('Nước chua là dung dịch acid phản ứng với kẽm và cho các hạt mang điện đi lại giữa hai miếng kim loại, giúp mạch điện kín.', 'Sour juice is an acid solution that reacts with zinc and lets charged particles move between the strips, closing the circuit.') },
          { id: 'c8pc-r3', front: q('Theo số liệu Tạp chí Giáo dục Hoá học Mỹ, một trái chanh cho khoảng bao nhiêu vôn và miliampe?', 'Per the Journal of Chemical Education, about how many volts and milliamperes does one lemon give?'),
            back: q('Một trái chanh cắm miếng kẽm và đồng rộng 1 cm, cách 2 cm cho khoảng 0,96–0,98 V và dòng điện chỉ khoảng 0,24 mA.', 'One lemon with 1 cm wide zinc and copper strips 2 cm apart gives about 0.96–0.98 V and only about 0.24 mA.') },
          { id: 'c8pc-r4', front: q('Cần khoảng mấy trái chanh nối tiếp để thắp sáng một đèn LED đỏ loại nhỏ?', 'Roughly how many lemons in series are needed to light a small red LED?'),
            back: q('Cần nối tiếp chừng 3–4 trái chanh mới thắp sáng đèn LED đỏ nhỏ, và thường thấy rõ hơn ở chỗ hơi tối.', 'About 3–4 lemons in series are needed to light a small red LED, seen most clearly in dim light.') },
          { id: 'c8pc-r5', front: q('Cần nhớ quy tắc an toàn nào khi làm và sau khi làm pin chanh?', 'What safety rules apply during and after making a lemon battery?'),
            back: q('Không ăn hay uống trái đã cắm kim loại; không bao giờ thử ổ điện hay cục sạc; nhờ người lớn cắt kim loại sắc; chỗ làm thoáng và rửa tay sau khi làm.', 'Never eat or drink fruit used in a cell; never test wall outlets or chargers; have adults cut sharp metal; work in fresh air and wash hands.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

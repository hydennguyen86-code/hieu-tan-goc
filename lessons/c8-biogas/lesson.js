/* Lesson: c8-biogas — Hầm biogas: sao chất thải chuồng heo lại nấu được cơm? /
 * The biogas tank: how can pig waste cook a meal?
 * Bài mở rộng phần Phản ứng hoá học (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-bg-why: c8bg-c1 c8bg-p1 c8bg-p2 c8bg-p3 c8bg-a1
 * - c8-bg-act: c8bg-c2 c8bg-p4 c8bg-p5 c8bg-p6 c8bg-a2 c8bg-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Roubík và cộng sự (2018), Energies, https://www.mdpi.com/1996-1073/11/7/1794 [trích]:
 *   107 hầm nhỏ ở miền Trung Việt Nam; methane khoảng 65%, carbon dioxide khoảng 30%, hydrogen sulfide 0,25%; trung bình 0,499 m³ khí/ngày.
 * - Vu và cộng sự (2015), https://pmc.ncbi.nlm.nih.gov/articles/PMC4413003/ [trích]:
 *   hầm nhỏ ở Việt Nam, 1 kg phân cho khoảng 50 lít biogas, 60% là methane; hầm và ống nứt có thể làm mất khí.
 * - Pham và cộng sự (2014), https://pmc.ncbi.nlm.nih.gov/articles/PMC4093558/ [trích]:
 *   Hà Nội; tháng 12 và tháng 1 lượng khí giảm hẳn; bể trộn ấm nhất khoảng 14 giờ, nạp lúc ấy làm hầm ấm hơn.
 * - Thiên Thảo Hân Official, https://www.youtube.com/watch?v=uBqFs3FPqww [xem]:
 *   mô phỏng cửa nạp, hầm kín, vi sinh vật phân giải, khí dẫn theo ống (bài không nhắc chế phẩm cuối video).
 * - LearnFatafat, https://www.youtube.com/watch?v=ymCQWxwatuk [xem]:
 *   năm bộ phận của hầm, hai bước phân giải, biogas có 55–60% methane, bã làm phân bón.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện thuốc sát trùng làm hầm yếu đi (p3) là suy luận từ việc thuốc diệt vi sinh vật, chưa có nguồn đo riêng ở hầm gia đình. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SOIL = '#a16207', DOME = '#94a3b8', SLURRY = '#6b7240',
    GAS = '#fef08a', PIPE = '#64748b', FLAME = '#2563eb', MICRO = '#15803d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|kg|lít|%|con|ngày|tuần|tháng|giờ|câu|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|kg|L|%|pigs?|days?|weeks?|months?|h|sentences?|boxes?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function biogasDiagram(x, y, showStove) {
    var s = rect(x, y + 48, 224, 62, '#fde68a', SOIL, 1.4, 8) +
      path('M' + (x + 56) + ',' + (y + 104) + ' A56,56 0 0,1 ' + (x + 168) + ',' + (y + 104) + ' Z', LINE, 1.8, DOME) +
      path('M' + (x + 64) + ',' + (y + 74) + ' Q' + (x + 112) + ',' + (y + 44) + ' ' + (x + 160) + ',' + (y + 74) + ' Z', LINE, 1.1, GAS) +
      rect(x + 64, y + 74, 96, 30, SLURRY, LINE, 1.2, 4) +
      rect(x + 10, y + 26, 32, 26, '#e2e8f0', LINE, 1.4, 4) +
      path('M' + (x + 42) + ',' + (y + 46) + ' L' + (x + 64) + ',' + (y + 82), LINE, 3) +
      rect(x + 182, y + 32, 32, 22, '#e2e8f0', LINE, 1.4, 4) +
      path('M' + (x + 160) + ',' + (y + 82) + ' L' + (x + 182) + ',' + (y + 48), LINE, 3) +
      dot(x + 90, y + 88, 3, MICRO) + dot(x + 114, y + 92, 3, MICRO) + dot(x + 136, y + 86, 3, MICRO) +
      dot(x + 102, y + 66, 3, '#ffffff', LINE) + dot(x + 124, y + 60, 3, '#ffffff', LINE) +
      path('M' + (x + 112) + ',' + (y + 48) + ' V' + (y + 16) + ' H' + (x + 258), PIPE, 2.8);
    if (showStove) {
      s += rect(x + 242, y + 24, 46, 22, '#e2e8f0', INK, 1.5, 4) +
        path('M' + (x + 265) + ',' + (y + 22) + ' Q' + (x + 258) + ',' + (y + 10) + ' ' + (x + 265) + ',' + (y + 2) +
          ' Q' + (x + 272) + ',' + (y + 10) + ' ' + (x + 265) + ',' + (y + 22) + ' Z', FLAME, 1.4, '#38bdf8');
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    biogasDiagram(44, 18, true) +
    lab(200, 158, 'sao chất thải nấu được cơm?', 'how does waste cook?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figTank = card(
    biogasDiagram(88, 16, false) +
    lab(200, 158, 'hầm xây kín dưới mặt đất', 'sealed tank underground', INK, 22),
    198
  );

  var figMicro = card(
    rect(72, 22, 256, 98, SLURRY, LINE, 1.6, 12) +
    rect(72, 22, 256, 36, GAS, LINE, 1.4, 10) +
    dot(132, 86, 5, MICRO) + dot(176, 94, 5, MICRO) + dot(222, 84, 5, MICRO) + dot(264, 92, 5, MICRO) +
    dot(154, 44, 4, '#ffffff', LINE) + dot(206, 38, 4, '#ffffff', LINE) + dot(248, 46, 4, '#ffffff', LINE) +
    lab(200, 158, 'vi sinh vật ăn chất hữu cơ', 'microbes break down waste', GREEN, 22),
    198
  );

  var figBurn = card(
    rect(126, 56, 148, 32, '#e2e8f0', INK, 1.6, 6) +
    path('M200,52 Q184,32 200,16 Q216,32 200,52 Z', FLAME, 1.6, '#38bdf8') +
    lab(200, 126, 'CH4 + 2O2 → CO2 + 2H2O', 'CH4 + 2O2 → CO2 + 2H2O', BLUE, 22) +
    lab(200, 174, 'cháy xanh, toả nhiều nhiệt', 'blue flame, high heat', RED, 22),
    216
  );

  var figRealNum = card(
    lab(200, 26, 'Đo 107 hầm miền Trung VN', '107 tanks in Central Vietnam', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '~65% methane; ~30% CO2', 'About 65% CH4, 30% CO2', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Mỗi hầm ~0,5 m³ khí/ngày', 'About 0.5 m³ gas per day', RED, 22),
    208
  );

  var figSummary = card(
    biogasDiagram(46, 14, true) +
    path('M200,130 V234', '#cbd5e1', 2) +
    lab(100, 156, 'hầm xây kín', 'sealed tank', INK, 22) +
    lab(300, 156, 'vi sinh vật', 'microbes', GREEN, 22) +
    lab(100, 206, 'cháy xanh', 'blue flame', BLUE, 22) +
    lab(300, 206, 'tránh xa hầm', 'stay clear', RED, 22),
    250
  );

  var figC1 = card(
    rect(26, 26, 148, 96, '#ffffff', LINE, 1.6, 8) +
    rect(34, 72, 132, 42, SLURRY, LINE, 1.2, 4) +
    path('M100,16 V94', '#0284c7', 2.4) +
    dot(96, 84, 3.5, '#ffffff', '#0284c7') + dot(106, 78, 3.5, '#ffffff', '#0284c7') +
    rect(226, 26, 148, 96, '#ffffff', LINE, 1.6, 8) +
    rect(234, 72, 132, 42, SLURRY, LINE, 1.2, 4) +
    rect(254, 18, 92, 12, LINE, INK, 1.2, 3) +
    lab(100, 150, 'trái: sục khí', 'left: air in', BLUE, 22) +
    lab(300, 150, 'phải: đậy kín', 'right: sealed', INK, 22) +
    lab(200, 204, 'vì sao chỉ bình phải cháy?', 'why only right burns?', RED, 22),
    242
  );

  var figC2 = card(
    biogasDiagram(88, 16, false) +
    lab(200, 154, 'mùa đông khí ra yếu hẳn', 'winter gas drops sharply', BLUE, 22) +
    lab(200, 204, 'người lớn làm cách nào hợp?', 'which fix works best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(12, 26, 176, 94, '#ffffff', LINE, 1.6, 8) +
    rect(212, 26, 176, 94, '#ffffff', LINE, 1.6, 8) +
    lab(100, 74, 'nước thải', 'waste liquid', SLATE, 22) +
    lab(300, 74, 'khí biogas', 'biogas', BLUE, 22) +
    go(190, 72, 210, 72, BLUE, 3) +
    lab(200, 152, 'dấu hiệu phản ứng hoá học?', 'chemical reaction clue?', RED, 22),
    198
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, '1 m³ biogas toả nhiệt', '1 m³ biogas gives heat', INK, 22) +
    lab(200, 106, 'bằng 1 m³ methane nguyên!', 'equal to pure methane!', INK, 22) +
    lab(200, 188, 'Bạn Lộc nhầm ở chỗ nào?', 'Where is Loc wrong?', RED, 22),
    230
  );

  var figP3 = card(
    biogasDiagram(88, 16, false) +
    rect(34, 24, 28, 34, '#ffffff', RED, 1.8, 4) +
    path('M42,40 H54 M48,34 V46', RED, 2.2) +
    lab(200, 154, 'xả nhiều thuốc sát trùng', 'heavy disinfectant flush', RED, 22) +
    lab(200, 204, 'mấy tuần sau bếp ra sao?', 'stove weeks later?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 16, 380, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '10 con × 2 kg; 50 lít/kg', '10 pigs × 2 kg; 50 L/kg', INK, 22) +
    lab(200, 114, '60% khí là methane', '60% of gas is methane', BLUE, 22) +
    lab(200, 198, 'mỗi ngày mấy m³ methane?', 'daily methane (m³)?', RED, 22),
    242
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
      ['A', '1,6', '30'],
      ['B', '0,3', '6'],
      ['C', '1,0', '10'],
      ['D', '0,6', '18']
    ];
    var s = lab(56, 28, 'Kiểu', 'Type', SLATE, 22) +
      lab(176, 28, 'Khí (m³)', 'Gas (m³)', SLATE, 22) +
      lab(314, 28, 'Đất (m²)', 'Area (m²)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-type="' + r[0] + '" data-gas="' + r[1] + '" data-area="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(176, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 0,8 m³ và ≤ 12 m²: ?', '≥ 0.8 m³ & ≤ 12 m²: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(12, 24, 176, 98, '#ffffff', LINE, 1.6, 8) +
    rect(212, 24, 176, 98, '#ffffff', LINE, 1.6, 8) +
    lab(100, 74, 'trái: tụt', 'left: drops', RED, 22) +
    lab(300, 74, 'phải: lên', 'right: rises', BLUE, 22) +
    lab(200, 154, 'vũng nước trên ống lăn tăn', 'puddle on pipe bubbles', INK, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    242
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'nhóm A', 'group A', INK, 22) +
    lab(298, 86, 'nhóm B', 'group B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Phân heo thúi quá,', 'Pig waste smells bad,', INK, 22) +
    lab(200, 106, 'xả đại ra rạch cho rồi!', 'dump it in the canal!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altTank = q('Mặt cắt dọc hầm biogas hình nửa cầu xám nằm dưới mặt đất nâu có bể trộn bên trái, bể ra bên phải và ống dẫn khí.', 'Cross-section of an underground gray biogas dome with inlet pit on the left, outlet on the right, and gas pipe.');
  var altMicro = q('Dịch phân màu nâu xanh bên dưới chứa các hạt vi sinh vật xanh lá và lớp khí vàng nhạt bên trên.', 'Olive-brown slurry below with tiny green microbes and a pale yellow gas space above.');
  var altBurn = q('Bếp gas có ngọn lửa xanh dương kèm sơ đồ methane cộng oxygen tạo carbon dioxide, nước và toả nhiệt.', 'Gas stove with blue flame and equation methane plus oxygen giving carbon dioxide, water, and heat.');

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
    id: 'c8-biogas',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Phản ứng hoá học: từ chất thải chuồng heo, hầm biogas tạo ra khí nấu cơm thế nào?',
      'Extension on Chemical reactions: how does a biogas tank turn pig waste into cooking fuel?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('chất hữu cơ', 'organic matter'),
      q('vi sinh vật', 'microorganism'),
      q('sự cháy', 'combustion'),
      q('toả nhiệt', 'exothermic'),
      q('tốc độ phản ứng', 'reaction rate')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thiên Thảo Hân Official', verified: '2026-12-31', title: q('Hầm biogas là gì, hoạt động thế nào?', 'What is a biogas tank and how does it work? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=uBqFs3FPqww' },
      { kind: 'video', lang: 'en', source: 'LearnFatafat', verified: '2026-12-31', title: q('Mô hình hầm biogas và cách hoạt động (tiếng Anh)', 'Biogas plant: working model and explanation'), url: 'https://www.youtube.com/watch?v=ymCQWxwatuk' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Về quê ngoại ở Mỏ Cày, con thấy bà bật bếp cái tách, lửa xanh lè, mà nhìn quanh không có bình gas nào. Cậu chỉ cái ống nhựa chạy dọc vách ra tới chuồng heo: "Gas của mấy con heo đó con". Con ngửi thử nồi canh, thơm bình thường, hết hồn luôn.',
          'Visiting grandma’s farm, you see her click the stove to a blue flame with no gas cylinder anywhere. Uncle points to a plastic pipe running out to the pig pen: "Gas from the pigs!" You sniff the soup pot—completely normal and delicious.'
        ),
        prompt: q(
          'Chất thải chuồng heo làm sao biến thành thứ khí cháy xanh lè để bà nấu cơm mà nồi canh vẫn thơm?',
          'How can pig waste turn into clean blue cooking gas without making the food smell?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hầm biogas dưới đất nối ống dẫn khí tới bếp đang cháy lửa xanh dương kèm dấu hỏi.', 'Underground biogas tank piped to a blue stove flame with a question mark.')
        },
        options: [
          { text: q('Phân heo tươi có sẵn khí gas; ống nhựa chỉ việc dẫn khí đó thẳng từ chuồng vào bếp', 'Fresh pig manure already contains cooking gas; the pipe simply leads it from the pen to the stove') },
          { text: q('Vi sinh vật trong hầm kín phân giải chất hữu cơ tạo khí methane dẫn vào bếp', 'Microbes in the sealed tank break waste into methane gas piped to the stove') },
          { text: q('Phân phơi khô vụn ra thành bụi, bụi theo ống nhựa vào bếp rồi cháy lên giống như củi', 'Dried manure crumbles into dust that travels along the pipe and burns in the stove just like firewood') }
        ],
        answer: 1,
        reveal: q(
          'Nước thải chuồng heo chảy xuống hầm xây kín; vi sinh vật ăn chất hữu cơ và sinh ra khí sinh học chứa methane dẫn vào bếp cháy lửa xanh. Khí cháy trong đầu đốt không làm nồi canh có mùi.',
          'Pig waste flows into a sealed underground tank where microbes break down organic matter into methane-rich biogas piped to the burner, cooking cleanly with a blue flame.'
        )
      },

      explore: {
        intro: q(
          'Hầm mẫu giả sử: chất thải 10 con heo, 1 m³ khí mỗi ngày. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline tank: waste from 10 pigs, 1 m³ gas per day. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-biogas/lab',
        tasks: [
          { id: 'c8bg-t1', auto: true, text: q('Mở Nhiều khí hơn hay ít khí hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More gas or less? Get 4 cases right on the first guess.') },
          { id: 'c8bg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8bg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi lượng khí có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the gas amount have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong hầm biogas có chuyện gì diễn ra?', 'What happens inside a biogas tank?'),
            items: [
              { svg: figTank, alt: altTank,
                text: q('Nước rửa chuồng heo chứa nhiều **chất hữu cơ**, chảy xuống hầm xây kín dưới đất.', 'Pig-pen wash water holds **organic matter** and flows into a sealed underground tank.') },
              { svg: figMicro, alt: altMicro,
                text: q('Trong hầm có **vi sinh vật** nhỏ li ti ăn chất hữu cơ và thải ra khí sinh học.', 'Tiny **microorganisms** inside break down organic matter and release biogas.') },
              { svg: figTank, alt: altTank,
                text: q('Khí gom ở phần trên hầm rồi theo ống vào bếp; nước và bã chảy ra bể bên kia.', 'Gas gathers at the top and flows to the stove; liquid and slurry exit the other side.') },
              { svg: figMicro, alt: altMicro,
                text: q('Khí sinh học gồm chủ yếu methane (CH4) và carbon dioxide (CO2), thêm hơi nước và ít khí mùi trứng thối.', 'Biogas is mostly methane (CH4) and carbon dioxide (CO2), plus water vapor and trace smelly gas.') },
              { svg: figBurn, alt: altBurn,
                text: q('Khi cháy: methane + oxygen → carbon dioxide + nước; **sự cháy** này **toả nhiệt** mạnh.', 'Burning: methane + oxygen → carbon dioxide + water; this **combustion** is strongly **exothermic**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Khí nấu cơm là mùi phân bốc lên? Không: đó là khí mới do vi sinh vật tạo ra trong hầm.', 'Is cooking gas just rising manure smell? No: it is gas made by microbes inside the tank.') },
          {
            type: 'check',
            question: mc('c8bg-c1', 'explain',
              q('Giả sử ủ cùng nước thải trong hai bình ấm cùng cỡ: bình trái sục khí, bình phải đậy kín; 3 tuần sau chỉ bình phải có khí cháy. Vì sao?',
                'Suppose an engineer puts equal waste in two warm jars; left gets air bubbled in constantly while right is sealed; after 3 weeks only right yields burnable gas. Why?'),
              [
                [q('Bọt khí sục vào cuốn mất chất hữu cơ ra ngoài nên bình trái hết thứ để tạo khí', 'The bubbles carry the organic matter out, so the left jar has nothing left to make gas'),
                  q('Bọt khí bay ra có mang theo được phần bã lợn cợn dưới đáy không? Bình trái vẫn còn gì?', 'Can bubbles carry off the solid bits at the bottom? What is still in the left jar?')],
                [q('Loại vi sinh vật tạo methane chỉ sống và làm việc khi không có oxygen', 'The microbes that make methane can only live and work where there is no oxygen at all'),
                  q('Không khí chứa oxygen; loại vi sinh vật tạo methane chỉ hoạt động được trong môi trường không có oxygen.', 'Air contains oxygen, and methane-producing microbes only work in an oxygen-free setting.'), true],
                [q('Bình phải đậy kín nên nóng hơn hẳn, còn bình trái bị sục khí nên lạnh, không ủ được', 'The sealed jar gets much hotter, while the bubbled jar stays too cold to work'),
                  q('Đề nói hai bình để ở chỗ thế nào? Vậy thứ gì vào được bình trái mà không vào bình phải?', 'Where does the question put both jars? So what gets into the left jar but not the right?')],
                [q('Hai bình đều tạo khí cháy như nhau, nhưng khí của bình trái bị gió sục thổi bay hết', 'Both jars make the same burnable gas, but the bubbling air blows it all away from the left one'),
                  q('Nếu chỉ bị thổi bay thì hứng khí thoát ra vẫn đốt được. Trong bọt sục có chất gì đáng nghi?', 'If it were only blown away, the collected gas would still burn. What in the bubbles is suspicious?')]
              ],
              q('Không khí chứa oxygen. Loại vi sinh vật phân giải chất hữu cơ để tạo ra methane chỉ sống và làm việc được khi không có oxygen, nên chỉ bình phải đậy kín mới sinh khí cháy được.',
                'Air contains oxygen. The microbes that convert organic matter into methane only live and work without oxygen, so only the sealed right jar produces flammable gas.'),
              { svg: figC1, alt: q('Hai bình ủ nước thải cùng cỡ: bình trái sục khí, bình phải đậy kín, hỏi vì sao chỉ bình phải có khí cháy.', 'Two equal waste jars: left bubbled with air, right sealed, asking why only right yields flammable gas.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ các hầm biogas ở Việt Nam', 'Measured figures from biogas tanks in Vietnam'),
            items: [
              { svg: figRealNum, alt: q('Đo 107 hầm nhỏ ở miền Trung Việt Nam: khoảng 65% methane và 30% carbon dioxide.', 'Measured 107 small tanks in Central Vietnam: about 65% methane and 30% carbon dioxide.'),
                text: q('Đo 107 hầm nhỏ ở miền Trung Việt Nam: khoảng 65% methane và 30% carbon dioxide.', 'Across 107 small tanks in Central Vietnam: about 65% methane and 30% carbon dioxide.') },
              { svg: figRealNum, alt: q('Trung bình mỗi hầm nhỏ cho chừng nửa mét khối khí sinh học mỗi ngày.', 'Each small household tank averages around half a cubic metre of biogas daily.'),
                text: q('Trung bình mỗi hầm cho chừng nửa mét khối khí mỗi ngày, đủ phụ nấu ăn gia đình.', 'Each tank averages roughly half a cubic metre daily, helping with home cooking.') },
              { svg: figTank, alt: altTank,
                text: q('Trong hầm, **chất phản ứng** là chất hữu cơ, **sản phẩm** gồm khí và phần bã lỏng.', 'Inside, organic waste acts as **reactants**, forming gas and liquid slurry as **products**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hầm chỉ để giấu phân cho đỡ hôi? Không: hầm còn tạo nhiên liệu nấu ăn và bã tưới cây.', 'Does a tank only hide manure smell? No: it also makes cooking fuel and plant-feeding slurry.') },
          {
            type: 'check',
            question: mc('c8bg-c2', 'real-world',
              q('Giả sử mùa đông ngoài Bắc khí ra yếu hẳn. Người lớn làm cách nào sau đây hợp nhất?',
                'Suppose winter in northern Vietnam makes biogas output drop sharply. Which step by adults works best?'),
              [
                [q('Nạp nước thải vào đầu giờ chiều, lúc bể trộn được nắng làm ấm nhất', 'Load waste in early afternoon when sunlight warms the mixing pit most'),
                  q('Nạp lúc bể trộn ấm nhất giúp giữ hầm ấm hơn, tăng tốc độ phân giải của vi sinh vật trong mùa lạnh.', 'Loading when the mixing pit is warmest keeps the tank warmer and speeds microbial breakdown in winter.'), true],
                [q('Nạp gấp ba lượng phân thường ngày để bù lại phần khí bị thiếu trong mùa lạnh', 'Load three times the usual manure to make up for the gas missing in winter'),
                  q('Thiếu thức ăn hay vi sinh vật đang làm chậm? Thêm thật nhiều thức ăn thì chúng có ấm lên không?', 'Are the microbes short of food or just slow? Would extra food make them any warmer?')],
                [q('Pha thật nhiều nước giếng vào bể trộn cho loãng ra, để phân chảy vào hầm mau hơn', 'Thin the mix with plenty of well water so the manure flows into the tank faster'),
                  q('Thêm nhiều nước lạnh thì trong hầm ấm lên hay lạnh đi? Phần ăn được có nhiều thêm không?', 'Does lots of cool water warm the tank or chill it? Is there any more food in it?')],
                [q('Ngưng nạp hoàn toàn suốt cả tháng mùa đông để hầm được nghỉ ngơi chờ trời ấm', 'Stop feeding the tank completely for a whole winter month to let it rest'),
                  q('Ngưng nạp cả tháng thì vi sinh vật còn thức ăn hữu cơ để tạo khí nữa không?', 'If you stop feeding for a month, do microbes still have organic food to make gas?')]
              ],
              q('Vào mùa lạnh, tốc độ phản ứng và hoạt động của vi sinh vật chậm đi. Nạp nước thải vào đầu giờ chiều khi bể trộn được nắng sưởi ấm nhất giúp hầm đỡ lạnh và ra khí đều hơn.',
                'In cold weather, microbial activity and reaction rate slow down. Loading waste in early afternoon when sun warms the mixing pit keeps the tank warmer for steadier gas.'),
              { svg: figC2, alt: q('Hầm biogas vào mùa đông khí ra yếu hẳn, hỏi người lớn làm cách nào hợp nhất.', 'Biogas tank with low winter gas output, asking which fix by adults works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Khí hầm dễ cháy nổ, gây ngạt: tránh xa miệng hầm và lửa, không đứng nắp, không chui xuống dù cứu người. Gọi người lớn và 114, 115 hoặc 113.', 'Tank gas can explode and suffocate: stay away from openings, bring no fire, never stand on lids or climb in, even to save someone. Call adults and 114, 115 or 113.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hầm xây kín, vi sinh vật tạo khí, cháy toả nhiệt, tránh xa miệng hầm.', 'Summary of four points: sealed tank, microbes make gas, heat flame, stay clear of tank.') },
        keyPoints: [
          { svg: figTank, alt: altTank, text: q('Nước thải chuồng heo chảy xuống hầm xây kín dưới đất.', 'Pig-pen waste flows into a sealed underground tank.') },
          { svg: figMicro, alt: altMicro, text: q('Vi sinh vật phân giải chất hữu cơ tạo khí giàu methane.', 'Microbes break down organic matter into methane-rich gas.') },
          { svg: figBurn, alt: altBurn, text: q('Methane cháy trong oxygen tạo carbon dioxide, nước, toả nhiệt.', 'Methane burns in oxygen to carbon dioxide, water, and heat.') },
          { svg: figRealNum, alt: q('Hầm nhỏ miền Trung cho ~65% methane; luôn tránh xa miệng hầm.', 'Central Vietnam tanks yield ~65% methane; always stay away from lids.'),
            text: q('Tránh xa miệng hầm, không đem lửa gần, chỉ gọi người lớn.', 'Stay clear of openings, keep fire away, always call adults.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối Phản ứng hoá học: chất hữu cơ biến đổi thành chất mới là khí cháy được.', 'Links to Chemical reactions: organic matter transforms into new flammable gas.') },
          { lesson: 'c8-fertilizers', note: q('Nối Phân bón hoá học: nước và bã sau hầm vẫn giữ chất dinh dưỡng tưới cây.', 'Links to Fertilizers: outlet liquid and slurry still keep nutrients for crops.') }
        ]
      },

      practice: {
        questions: [
          mc('c8bg-p1', 'connect',
            q('Nối Phản ứng hoá học: dấu hiệu nào cho thấy trong hầm có phản ứng hoá học chứ không phải nước thải chỉ bay hơi?',
              'Link to Chemical reactions: what clue shows a chemical reaction happened inside the tank rather than waste merely evaporating?'),
            [
              [q('Nước thải trong hầm vơi dần đi, tức là một phần đã đổi thành chất khác', 'The waste level slowly drops, so part of it must have become another substance'),
                q('Chén nước để ngoài nắng cũng vơi dần. Vơi đi thì đã chắc có chất khác chưa?', 'A cup of water in the sun also goes down. Does dropping prove a new substance?')],
              [q('Có bọt khí nổi lên trong hầm, mà cứ thấy bọt là có phản ứng hoá học', 'Bubbles rise in the tank, and bubbles always mean a chemical reaction'),
                q('Nước đun sôi cũng nổi bọt. Phải biết thêm điều gì về thứ khí trong bọt?', 'Boiling water bubbles too. What more must you know about the gas in the bubbles?')],
              [q('Khí sinh ra cháy được, còn nước thải và hơi nước không cháy, tức có chất mới', 'The gas burns while waste water and steam do not, so a new substance has formed'),
                q('Nước thải và hơi nước không cháy, còn khí sinh học cháy được cho thấy đã có chất mới sinh ra.', 'Waste and water vapor do not burn, whereas biogas burns—proving a new substance formed.'), true],
              [q('Phân và nước rửa chuồng trộn vào nhau thành một thứ nước đặc sệt, màu cũng khác đi', 'Manure and wash water mix into one thick liquid whose colour looks quite different now'),
                q('Trộn cà phê với sữa cũng đổi màu. Trộn vào nhau thì có chất mới chưa?', 'Mixing coffee and milk changes colour too. Does mixing alone make a new substance?')]
            ],
            q('Nước thải và hơi nước không cháy được, còn khí sinh ra từ hầm lại cháy thành ngọn lửa xanh. Tính chất khác hẳn đó chứng tỏ đã có chất mới tạo thành, tức có phản ứng hoá học.',
              'Waste and water vapor cannot burn, while tank gas burns with a blue flame. That new property proves a new substance formed in a chemical reaction.'),
            { svg: figP1, alt: q('Ô nước thải nối mũi tên sang ô khí biogas, hỏi dấu hiệu nào cho thấy có phản ứng hoá học.', 'Waste liquid box pointing to biogas box, asking what clue proves a chemical reaction.') }),
          mc('c8bg-p2', 'find-error',
            q('Bạn Lộc nói: "Một mét khối khí biogas cháy toả nhiệt đúng bằng một mét khối methane tinh khiết!". Vì sao bạn Lộc nhầm?',
              'Loc says: "One cubic metre of biogas releases the exact same heat as one cubic metre of pure methane!" Why is Loc wrong?'),
            [
              [q('Biogas toả nhiệt nhiều hơn vì khí mới ra từ hầm còn tươi và ấm', 'Biogas gives more heat because it is fresh and warm from the tank'),
                q('Nhiệt khi cháy đến từ chất nào? Trong biogas ngoài chất ấy còn gì nữa?', 'Which substance gives the heat when it burns? What else is in biogas besides that?')],
              [q('Biogas toả nhiệt nhiều hơn vì carbon dioxide trong đó giúp lửa cháy mạnh thêm', 'Biogas gives more heat because the carbon dioxide in it makes the flame stronger'),
                q('Bình chữa cháy có loại xịt ra khí CO2. Vậy khí này giúp lửa hay làm tắt lửa?', 'Some fire extinguishers spray CO2. So does this gas feed a flame or put it out?')],
              [q('Bằng nhau thật, chỉ là đầu bếp biogas nhỏ hơn nên nấu thấy lâu sôi hơn', 'They really are equal; biogas just uses a smaller burner so cooking feels slower'),
                q('Nhìn lại số đo ở 107 hầm: một mét khối biogas có phải toàn là methane không?', 'Look back at the 107 tanks: is one cubic metre of biogas all methane?')],
              [q('Biogas chỉ có khoảng 65% methane; phần CO2 và hơi nước không cháy nên toả nhiệt ít hơn', 'Biogas is only ~65% methane; CO2 and vapor do not burn, giving less heat'),
                q('Trong 1 m³ biogas chỉ có khoảng 65% là methane, phần còn lại là CO2 và hơi nước không cháy nên toả nhiệt ít hơn.', 'Only ~65% of 1 m³ biogas is methane while CO2 and water vapor do not burn, so heat is lower.'), true]
            ],
            q('Khí biogas là hỗn hợp chỉ chứa khoảng 60–65% methane, còn lại khoảng 30% carbon dioxide và hơi nước không cháy được. Vì vậy 1 m³ biogas toả ít nhiệt hơn 1 m³ methane tinh khiết.',
              'Biogas is a mixture of roughly 60–65% methane plus ~30% carbon dioxide and water vapor that do not burn. Thus 1 m³ of biogas gives less heat than 1 m³ of pure methane.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Lộc nói 1 m³ biogas toả nhiệt bằng 1 m³ methane nguyên, hỏi bạn Lộc nhầm ở đâu.', 'Frame quoting Loc saying 1 m³ biogas equals pure methane in heat, asking where Loc is wrong.') }),
          mc('c8bg-p3', 'what-if',
            q('Giả sử nhà nuôi heo xịt rất nhiều thuốc sát trùng chuồng rồi xả hết xuống hầm. Mấy tuần sau bếp ra sao và vì sao?',
              'Suppose a farm sprays heavy disinfectant in the pen and flushes it all into the tank. How is the stove weeks later, and why?'),
            [
              [q('Lửa mạnh hơn vì thuốc diệt vi khuẩn có hại, nhường chỗ cho loại tạo khí sinh sôi', 'Stronger flame, as the spray kills harmful germs and leaves room for the gas makers'),
                q('Thuốc sát trùng có biết chừa ra loại vi sinh vật mình cần không?', 'Can a disinfectant tell which microbes we want to keep?')],
              [q('Lửa bếp yếu hẳn hoặc tắt vì thuốc sát trùng diệt nhiều vi sinh vật tạo khí trong hầm', 'The stove flame gets weak or dies, as the spray kills many gas-making microbes'),
                q('Thuốc sát trùng giết cả vi sinh vật có ích trong hầm, làm lượng khí sinh ra tụt mạnh nhiều tuần liền.', 'Disinfectant kills helpful microbes in the tank, causing gas output to drop sharply for weeks.'), true],
              [q('Lửa vẫn như cũ vì thuốc đã hết tác dụng ngay khi gặp nước rửa chuồng trên đường xuống hầm', 'No change, as the disinfectant stops working as soon as it meets the wash water'),
                q('Đề nói xịt rất nhiều và xả hết xuống. Pha loãng đi thì thuốc còn lại gì trong hầm không?', 'The question says lots was sprayed and all flushed down. Would none of it be left in the tank?')],
              [q('Lửa yếu đi vì thuốc làm methane trong hầm không cháy được nữa, dù lượng khí vẫn như cũ', 'Weaker flame, as the spray stops methane from burning although the gas amount stays the same'),
                q('Thuốc nằm trong nước dưới hầm. Thứ gì sống trong nước đó sẽ gặp thuốc trước tiên?', 'The spray sits in the liquid below. What living in that liquid meets it first?')]
            ],
            q('Bếp sẽ yếu lửa hẳn hoặc không bật được. Thuốc sát trùng vốn dùng để diệt vi khuẩn nên khi xả nhiều xuống hầm sẽ giết luôn quần thể vi sinh vật tạo khí, phải mất nhiều tuần hầm mới hồi lại.',
              'The stove flame will weaken sharply or go out. Disinfectant kills bacteria, so flushing large amounts into the tank wipes out gas-making microbes for weeks.'),
            { svg: figP3, alt: q('Hầm biogas bị xả nhiều thuốc sát trùng có dấu chữ thập đỏ, hỏi mấy tuần sau bếp ra sao.', 'Biogas tank receiving heavy disinfectant marked with a red cross, asking how the stove fares weeks later.') }),
          {
            id: 'c8bg-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử mỗi con heo thải 2 kg phân một ngày; mỗi kg cho 50 lít khí biogas; 60% khí ấy là methane. Nhà nuôi 10 con thì mỗi ngày có mấy mét khối methane?',
              'Suppose each pig gives 2 kg of waste daily; each kg yields 50 L of biogas, 60% of which is methane. How many cubic metres of methane do 10 pigs give daily?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 10 con heo nhân 2 kg, 50 lít mỗi kg, 60% là methane, hỏi mỗi ngày mấy m³ methane.', 'Box showing 10 pigs times 2 kg, 50 L per kg, 60% methane, asking daily methane in m³.') },
            answer: 0.6, tolerance: 0, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 1, feedback: q('Con tính đúng 1 m³ khí biogas rồi; đề hỏi riêng lượng methane chiếm 60% nhé?', 'You found 1 m³ of total biogas; remember the question asks for the 60% methane part?') },
              { value: 600, feedback: q('Con tính ra 600 lít methane rồi; đề hỏi đổi sang mét khối (1 m³ bằng mấy lít)?', 'You found 600 L of methane; how many litres make 1 m³?') },
              { value: 0.4, feedback: q('Con đang lấy 40% phần không phải methane thay vì 60% methane nhé?', 'You took the 40% non-methane share instead of the 60% methane share?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: tổng số kg phân của 10 con, số lít biogas, đổi sang m³, rồi lấy 60% là methane nhé?', 'Recheck step by step: total kg waste for 10 pigs, litres of biogas, convert to m³, then take 60% methane?'),
            hint: q('10 con thải mấy kg? Nhân 50 lít được mấy lít, bằng mấy m³? Lấy 60% của số m³ đó là mấy?', 'How many kg from 10 pigs? Multiply by 50 L and convert to m³? What is 60% of that m³?'),
            explain: q('10 con thải 10 × 2 = 20 kg phân. Lượng biogas là 20 × 50 = 1 000 lít = 1 m³. Lượng methane chiếm 60% nên bằng 1 × 60% = 0,6 m³.',
              '10 pigs give 10 × 2 = 20 kg of waste. Biogas is 20 × 50 = 1 000 L = 1 m³. At 60% methane, that gives 1 × 60% = 0.6 m³.')
          },
          {
            id: 'c8bg-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ chuồng heo tới lúc bếp bật lên ngọn lửa xanh.',
              'Put the 5 stages from the pig pen to the blue stove flame in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nước rửa chuồng heo dồn vào bể trộn', 'Pig-pen wash water collects in the mixing pit') },
              { text: q('Hỗn hợp chảy xuống hầm xây kín dưới đất', 'The slurry flows down into the sealed underground tank') },
              { text: q('Vi sinh vật phân giải chất hữu cơ, nhả khí', 'Microbes break down organic matter and release gas') },
              { text: q('Khí dồn lên phần trên hầm rồi vào ống dẫn', 'Gas gathers at the dome top and enters the pipe') },
              { text: q('Methane gặp lửa mồi ở bếp thì cháy xanh', 'Methane meets the burner spark and burns blue') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bể trộn -> chảy xuống hầm kín -> vi sinh vật phân giải nhả khí -> khí dồn lên phần trên rồi vào ống -> gặp lửa mồi ở bếp thì cháy.',
              'Mixing pit -> flows into sealed tank -> microbes release gas -> gas rises into the pipe -> burns at the stove.')
          },
          mc('c8bg-p6', 'real-world',
            q('Bảng bốn kiểu hầm giả sử: nhà ngoại cần ít nhất 0,8 m³ khí mỗi ngày và diện tích đất không quá 12 m². Chọn kiểu nào?',
              'Table of four supposed tank types: Grandma needs at least 0.8 m³ gas daily and at most 12 m² of land. Which type fits?'),
            [
              [q('Kiểu A, vì cho tới 1,6 m³ khí mỗi ngày là nhiều nhất bảng', 'Type A, giving 1.6 m³ gas daily, the most in the table'),
                q('Kiểu A cho 1,6 m³ nhưng cần tới 30 m² đất có nằm trong mức không quá 12 m² không?', 'Type A yields 1.6 m³, yet is 30 m² within the 12 m² land limit?')],
              [q('Kiểu B, vì chỉ tốn 6 m² đất là gọn nhất trong bốn kiểu', 'Type B, needing only 6 m² of land, the smallest footprint'),
                q('Kiểu B gọn 6 m² nhưng chỉ cho 0,3 m³ khí có đạt ít nhất 0,8 m³ không?', 'Type B uses 6 m², yet does 0.3 m³ meet the 0.8 m³ minimum?')],
              [q('Kiểu C, cho 1,0 m³ khí và cần 10 m² đất, đạt cả hai mức', 'Type C, giving 1.0 m³ of gas on 10 m² of land, meets both'),
                q('Kiểu C đạt đồng thời hai điều kiện: 1,0 m³ (≥ 0,8 m³) và 10 m² (≤ 12 m²).', 'Type C passes both limits: 1.0 m³ (≥ 0.8 m³) and 10 m² (≤ 12 m²).'), true],
              [q('Kiểu D, cho 0,6 m³ khí và cần 18 m² đất, nằm ở mức giữa', 'Type D, giving 0.6 m³ gas and needing 18 m² in the middle'),
                q('So 0,6 m³ với 0,8 m³ và 18 m² với 12 m² xem kiểu D có đạt mức nào không?', 'Compare 0.6 m³ with 0.8 m³ and 18 m² with 12 m²—does Type D pass either?')]
            ],
            q('Chỉ kiểu C đạt cả hai điều kiện: cho 1,0 m³ khí mỗi ngày (≥ 0,8 m³) và tốn 10 m² đất (≤ 12 m²). Kiểu A quá tốn đất (30 m²), kiểu B thiếu khí (0,3 m³), kiểu D trượt cả hai.',
              'Only Type C meets both requirements: 1.0 m³ gas daily (≥ 0.8 m³) and 10 m² land (≤ 12 m²). A needs too much land (30 m²), B gives too little gas (0.3 m³), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu hầm giả sử: A 1,6 m³ 30 m²; B 0,3 và 6; C 1,0 và 10; D 0,6 và 18.', 'Table of four supposed tanks: A 1.6 m³ 30 m²; B 0.3 and 6; C 1.0 and 10; D 0.6 and 18.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về đồng hồ khí nhà trái tụt kim, phép thử trộn thêm rơm và lời em nhỏ muốn xả phân ra rạch.',
          'Three supposed cases on a dropping gas gauge, a fair straw-mixing test, and a sibling wanting to dump waste.'
        ),
        questions: [
          mc('c8bg-a1', 'real-world',
            q('Giả sử hai nhà hầm cùng cỡ, nạp như nhau; đêm không nấu mà kim nhà trái tụt (nhà phải lên), vũng nước trên ống nhà trái lăn tăn. Nghi gì và người lớn kiểm sao?',
              'Suppose two identical farms load equally; left’s gas gauge drops overnight unused (right rises), and a puddle on left’s pipe bubbles. What to suspect and how should adults check?'),
            [
              [q('Nghi ống hở; khoá van, quét nước rửa chén lên từng mối nối xem bong bóng, so đồng hồ cùng số giờ; không dùng lửa dò', 'Suspect a pipe leak; shut valve, brush soapy water on joints for bubbles, compare gauges; never test with fire'),
                q('Quét nước xà phòng lên mối nối và theo dõi kim đồng hồ giúp người lớn tìm đúng chỗ hở an toàn mà không dùng lửa.', 'Brushing soapy water on joints and comparing gauges safely finds leaks without ever using flame.'), true],
              [q('Nghi vi sinh vật nhà trái làm yếu đi; nạp thêm phân cho nhà trái suốt một tuần rồi xem kim có lên lại hay không', 'Suspect weaker microbes on the left; load extra manure there for a week and see whether the needle climbs'),
                q('Làm yếu thì kim lên chậm. Còn ở đây kim tụt, vậy khí đã đi đâu?', 'Weak microbes would make the needle rise slowly. Here it drops, so where did the gas go?')],
              [q('Nghi đồng hồ nhà trái chỉ sai; thay đồng hồ mới cho nhà trái rồi đọc lại sau một đêm, khỏi cần xem tới ống', 'Suspect a faulty gauge on the left; fit a new one, read it again after a night and leave the pipe alone'),
                q('Đồng hồ hỏng thì giải thích được kim tụt, nhưng có giải thích được vũng nước không?', 'A faulty gauge could explain the needle, but could it explain the puddle?')],
              [q('Nghi đêm nhà trái lạnh hơn nên khí co lại; phủ bạt lên hầm nhà trái rồi so kim đồng hồ của cả hai nhà vào sáng hôm sau', 'Suspect a colder night on the left shrank the gas; cover that tank, then compare the needles of both homes next morning'),
                q('Lạnh thì khí co lại, nhưng có làm vũng nước trên ống lăn tăn không?', 'Cold can shrink gas, but would it make a puddle on the pipe ripple?')]
            ],
            q('Vũng nước trên ống lăn tăn và kim tụt suốt đêm gợi ý đường ống bị hở. Người lớn khoá van, quét nước rửa chén lên từng mối nối tìm chỗ phồng bong bóng và so đồng hồ hai nhà trong cùng số giờ; không bao giờ dùng lửa để dò.',
              'A bubbling puddle on the pipe and overnight pressure drop point to a leak. Adults shut the valve, brush soapy water on joints to spot bubbles, and compare gauges over equal hours—never using fire.'),
            { svg: figA1, alt: q('So sánh nhà trái kim đồng hồ tụt có vũng nước lăn tăn trên ống và nhà phải kim lên, hỏi nghi gì và kiểm sao.', 'Left gauge drops with bubbling puddle on pipe versus right rising, asking what to suspect and test.') }),
          mc('c8bg-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết trộn thêm rơm băm có cho nhiều khí hơn không. Bày thử sao cho công bằng?',
              'Suppose an engineer tests if mixing in chopped straw yields more gas. How to run a fair test?'),
            [
              [q('Cho rơm băm vào một bình lớn đặt ngoài nắng nóng, còn bình không rơm cỡ nhỏ hơn để trong phòng mát', 'Put chopped straw in a large sunny jar and no straw in a smaller cool indoor jar'),
                q('Khác cỡ bình và khác nhiệt độ thì làm sao biết chênh lệch khí là do rơm băm?', 'Different jar sizes and temperatures hide whether chopped straw caused the gas difference.')],
              [q('Thử bình có rơm băm trong 3 tuần rồi so thể tích khí với bình không rơm chỉ ủ trong đúng 1 tuần', 'Run the straw jar for 3 weeks and compare gas volume with a no-straw jar run for only 1 week'),
                q('Ủ 3 tuần với 1 tuần lệch nhau quá nhiều thời gian — phép so sánh có công bằng không?', 'Comparing 3 weeks against 1 week changes fermentation time unfairly.')],
              [q('Dùng đúng 1 bình duy nhất cho rơm băm vào rồi ước lượng bằng mắt xem ngọn lửa có vẻ cao hơn tuần trước', 'Use just 1 jar with straw and judge by eye if the flame looks taller than last week'),
                q('Không có bình đối chứng song song và không đo thể tích khí thì có chắc chắn không?', 'Without a parallel control jar or measured gas volume, can you be sure?')],
              [q('Nhiều bình kín cùng cỡ, cùng lượng nước thải, cùng nhiệt độ, cùng số ngày; chỉ khác có rơm hay không; đo thể tích khí', 'Many equal sealed jars, equal waste, same temperature and days; vary only straw vs none; measure gas volume'),
                q('Giữ nguyên cỡ bình, lượng nước thải, nhiệt độ và số ngày trên nhiều bình song song, chỉ đổi phần rơm băm là công bằng.', 'Holding jar size, waste, temperature, and days equal across parallel jars while varying only straw is fair.'), true]
            ],
            q('Phép thử công bằng dùng nhiều bình kín cùng cỡ, cùng lượng nước thải, để cùng nhiệt độ và cùng số ngày; chỉ khác có trộn thêm rơm băm hay không, rồi đo thể tích khí sinh ra.',
              'A fair test uses multiple equal sealed jars with equal waste at the same temperature for the same days, varying only chopped straw versus none, and measuring gas volume.'),
            { svg: figA2, alt: q('Hai khung trung tính nhóm A và nhóm B, hỏi bày thử công bằng kiểm tra trộn thêm rơm băm.', 'Two neutral frames group A and group B, asking how to run a fair chopped-straw test.') }),
          {
            id: 'c8bg-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Phân heo thúi quá, xả đại ra rạch cho trôi đi, làm hầm chi cho mệt!". Con trả lời em thế nào?',
              'A younger sibling says: "Pig waste smells awful—just dump it in the canal instead of building a tank!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi xả phân heo ra rạch cho trôi đi, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to dump pig waste in the canal, asking how you reply.') },
            points: [
              q('Xả ra rạch làm bẩn nguồn nước, bốc mùi hôi và gây hại cá tôm quanh xóm.', 'Dumping into the canal pollutes water, causes bad odor, and harms fish.'),
              q('Làm hầm kín biến chất thải thành khí gas nấu cơm, đỡ tốn tiền mua bình gas.', 'A sealed tank turns waste into cooking gas, saving money on fuel cylinders.'),
              q('Nước và bã sau hầm còn dùng tưới cây tốt hơn mà chuồng trại sạch sẽ hẳn.', 'Outlet slurry feeds garden plants while keeping the farmyard much cleaner.')
            ],
            model: q(
              'Đừng xả ra rạch em ơi! Xả thẳng xuống rạch làm nước đen ngòm, hôi cả xóm và hại cá tôm. Làm hầm biogas kín vừa sạch chuồng, vừa có khí đốt nấu cơm miễn phí đỡ tốn tiền mua gas, lại còn có nước bã giàu dinh dưỡng đem tưới cây ngoài vườn nữa.',
              'Never dump it in the canal! That pollutes the water, stinks up the neighborhood, and harms fish. A sealed biogas tank keeps the yard clean, makes free cooking gas so we buy fewer cylinders, and leaves nutrient-rich slurry for watering garden plants.'
            ),
            explain: q('Câu trả lời cần nêu tác hại khi xả ra rạch (ô nhiễm nước, mùi hôi, hại sinh vật nước) và lợi ích của hầm kín (giảm ô nhiễm, tạo khí nấu ăn, tận dụng bã tưới cây).',
              'A good reply notes canal pollution and harm to aquatic life versus tank benefits: cleaner yard, cooking gas, and nutrient-rich slurry for plants.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: hỏi người lớn xem rác bếp và nước thải nhà mình đi đâu; vẽ sơ đồ 5 ô từ chuồng heo tới bếp theo cách con hiểu, đưa một người trong nhà xem và giải thích bằng lời; viết 2 câu nói chất nào mất đi, chất nào mới sinh ra; không làm thí nghiệm với chất thải.',
          'At-home task: ask an adult where your home’s kitchen scraps and wastewater go; draw a 5-box diagram from pig pen to stove in your own words, show a family member and explain aloud; write 2 sentences on what disappears and what new substance forms; never experiment with waste.'
        )
      },

      review: {
        cards: [
          { id: 'c8bg-r1', front: q('Trong hầm biogas, cái gì phân giải chất hữu cơ để tạo ra khí sinh học?', 'Inside a biogas tank, what breaks down organic matter to make biogas?'),
            back: q('Các vi sinh vật nhỏ li ti sống trong hầm xây kín dưới mặt đất.', 'Tiny microorganisms living inside the sealed underground tank.') },
          { id: 'c8bg-r2', front: q('Khí sinh học từ hầm biogas gồm hai khí chính nào?', 'What are the two main gases in biogas from a household tank?'),
            back: q('Chủ yếu là methane (CH4, khoảng 65%) và carbon dioxide (CO2, khoảng 30%).', 'Mostly methane (CH4, about 65%) and carbon dioxide (CO2, about 30%).') },
          { id: 'c8bg-r3', front: q('Khi methane cháy ở bếp thì tạo ra những sản phẩm nào?', 'When methane burns at the stove, what products are formed?'),
            back: q('Methane cháy trong oxygen tạo ra carbon dioxide và nước, đồng thời toả nhiều nhiệt.', 'Methane burns in oxygen to produce carbon dioxide and water while releasing lots of heat.') },
          { id: 'c8bg-r4', front: q('Phần nước và bã chảy ra bể bên kia của hầm dùng để làm gì?', 'What can the liquid and slurry flowing out the other side be used for?'),
            back: q('Dùng pha tưới cây trồng vì vẫn còn chứa nhiều chất dinh dưỡng.', 'Watering crops and garden plants because it still holds useful nutrients.') },
          { id: 'c8bg-r5', front: q('Cần nhớ quy tắc an toàn nào quanh hầm biogas?', 'What safety rules must you follow around a biogas tank?'),
            back: q('Không tới gần miệng hầm, không đứng lên nắp, không chui xuống dù cứu người. Ngửi mùi trứng thối thì không bật lửa, ra chỗ thoáng, gọi người lớn; có người ngã thì gọi 114, 115 hoặc 113.', 'Stay away from openings, never stand on lids or climb in, even to save someone. At a rotten-egg smell, light no flame, get to open air and call adults; if someone collapses, call 114, 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson c8-salt-lump — Hũ muối đóng cục: ai dán các hạt lại? (Grade 8 Chemistry extension)
 *
 * Verified sources (read 2026-12-31):
 * - Mauriaucourt et al., ACS Omega 2020, https://pubs.acs.org/acsodf/article/5/49/31575/1383892/Multiscale-Study-on-the-Mechanism-of-a-Bio-Based [trích]:
 *   salt caking mainly comes from repeated cycles of moisture uptake and evaporation; humidity threshold ~75% for pure NaCl
 *   (coarse sea salt absorbs earlier so we say "khoảng 75%"); evaporation forms solid crystal bridges between grains;
 *   an anti-caking agent needs only ~2.5 mg per 1 kg of salt.
 * - Bode, Radboud University, https://repository.ubn.ru.nl/bitstream/handle/2066/144953/144953.pdf?isAllowed=y&sequence=1 [trích]:
 *   two NaCl crystals kept humid for an hour then dried stick together; people often put grains of rice in table salt jars.
 * - Cô Ba Sóc Trăng, https://www.youtube.com/watch?v=wuHi5U-Rh0o [đọc phụ đề, tiếng Việt]:
 *   drying salt and storing it in a tightly closed jar (kitchen tip, not a lab test).
 * - The Hidden How, https://www.youtube.com/watch?v=Vz079o6906w [đọc phụ đề, tiếng Anh]:
 *   75% humidity mark, crystal bridges between grains, anti-caking agents (listed in videos at end of lesson).
 *
 * Note: All lab dishes, jar masses, and kitchen spot tables are explicitly marked as supposed ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mg\/kg|mg|kg|g|ngày|tuần|giờ|phút|bước|hũ|hạt|lần|giọt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|mg\/kg|mg|kg|g|days?|weeks?|hours?|minutes?|steps?|jars?|grains?|times?|drops?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['c8-salt-lump/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    BLUE = '#2563eb', FILM = '#93c5fd', FILM_BG = '#dbeafe',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706',
    WARM_BG = '#fff7ed', WHITE = '#ffffff';

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Lesson figures (Rule 91: size >= 22, margin >= 6, clean geometry) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltJar(52, 54, 108, 102, { lump: true, lid: false }) +
      D.saltJar(240, 54, 108, 102, { lump: false, lid: true }) +
      D.vaporDots([[44, 34], [78, 28], [118, 32], [156, 38]]) +
      KL.svg.t(106, 182, 'Hũ hở nắp?', 'Open jar?', { size: 22, weight: 700, fill: RED }) +
      KL.svg.t(294, 182, 'Hũ đậy kín', 'Sealed jar', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.humidDial(56, 72, 34, 80) +
      KL.svg.arrow(100, 72, 134, 72, BLUE, 3.6) +
      D.saltGrain(146, 54, 28, false) + D.saltGrain(182, 54, 28, false) +
      D.vaporDots([[154, 36], [176, 32], [198, 38]]);
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.saltGrain(56, 52, 42, true) + D.saltGrain(138, 52, 42, true) +
      D.rect(98, 60, 40, 26, FILM_BG, FILM, 1.8, 6);
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.saltGrain(48, 58, 42, false) + D.saltGrain(146, 58, 42, false) +
      D.saltBridge(90, 68, 56, 22) +
      KL.svg.arrow(118, 56, 118, 22, AMBER, 3.4);
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, '#f8fafc', '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai con số thật', 'Two real numbers', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, FILM_BG, BLUE, 2, 10) +
      KL.svg.t(200, 86, 'Mốc hút ẩm NaCl ~75%', 'NaCl humidity mark ~75%', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, WARM_BG, AMBER, 2, 10) +
      KL.svg.t(200, 154, 'Chống vón ~2,5 mg/kg muối', 'Anti-caking ~2.5 mg/kg', { size: 22, weight: 700, fill: AMBER });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 232, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(14, 14, 178, 148, WHITE, SLATE, 1.8, 10) +
      D.humidDial(103, 58, 34, 90) +
      D.saltDish(50, 124, 106, 22, { wet: true }) +
      D.rect(208, 14, 178, 148, WHITE, SLATE, 1.8, 10) +
      D.humidDial(254, 58, 34, 90) + D.humidDial(338, 58, 34, 40) +
      D.saltDish(244, 124, 106, 22, { wet: false }) +
      KL.svg.t(103, 190, 'Luôn ẩm', 'Always humid', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(297, 190, 'Ẩm rồi khô?', 'Humid then dry?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 232, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltJar(42, 54, 72, 92, { lid: false }) +
      D.saltJar(124, 54, 72, 92, { lid: false }) +
      D.oval(72, 128, 6, 3, '#fde68a', AMBER, -20) + D.oval(86, 134, 6, 3, '#fde68a', AMBER, 15) +
      D.saltJar(242, 54, 72, 92, { lid: false }) +
      D.saltJar(318, 54, 72, 92, { lid: false }) +
      KL.svg.t(200, 182, 'Thử gạo rang cách nào?', 'How to test roasted rice?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltJar(132, 34, 136, 124, { water: true, lid: false }) +
      D.saltGrain(174, 140, 11, false) + D.saltGrain(194, 140, 11, false) + D.saltGrain(214, 140, 11, false) +
      KL.svg.t(200, 186, 'Thả thêm hạt không tan?', 'Added grains stay solid?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(36, 52, 108, 76, WHITE, SLATE, 2, 10) +
      D.saltGrain(52, 70, 20, false) + D.saltGrain(78, 70, 20, false) + D.saltGrain(104, 70, 20, false) +
      KL.svg.arrow(158, 90, 232, 90, SLATE, 4) +
      D.rect(246, 52, 118, 76, FILM_BG, BLUE, 2, 10) +
      D.dot(280, 90, 5, WHITE, SLATE) + D.dot(306, 82, 5, WHITE, SLATE) + D.dot(330, 94, 5, WHITE, SLATE) +
      KL.svg.t(200, 178, 'Muối vón là chất mới?', 'Is lumpy salt a new substance?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltJar(56, 48, 96, 100, { lump: true, lid: false }) +
      KL.svg.arrow(166, 98, 224, 98, SLATE, 4) +
      D.saltJar(240, 48, 96, 100, { lump: false, lid: false }) +
      D.vaporDots([[250, 30], [286, 26], [322, 32]]) +
      KL.svg.t(200, 182, 'Giã tơi rồi để chỗ cũ?', 'Crushed and put back open?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, '#f8fafc', '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 44, 'Khô: 500 g', 'Dry: 500 g', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 44, 'Ẩm: 505 g', 'Wet: 505 g', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 126, '100 g nước', '100 g water', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 126, 'Tối đa 36 g', 'Max 36 g', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Nước hút hoà tan mấy g?', 'Max grams dissolved?', { size: 22, weight: 700, fill: BLUE });
    return wrapSvg(400, 228, b);
  }

  function figP5() {
    var b = D.rect(0, 0, 400, 108, '#f8fafc', '#cbd5e1', 1.5, 14);
    for (var i = 0; i < 5; i++) {
      var x = 16 + i * 76;
      b += D.rect(x, 22, 60, 64, WHITE, SLATE, 2, 10) +
        KL.svg.t(x + 30, 62, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: INK });
      if (i < 4) b += KL.svg.arrow(x + 62, 54, x + 74, 54, SLATE, 2.6);
    }
    return wrapSvg(400, 108, b);
  }

  function figP6() {
    var rows = [
      ['A', '55%', '12'],
      ['B', '88%', '2'],
      ['C', '60%', '3'],
      ['D', '82%', '9']
    ];
    var b = D.rect(0, 0, 400, 304, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(14, 12, 372, 60, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 36, 'Chỗ', 'Spot', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(186, 36, 'Độ ẩm', 'Humidity', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(322, 36, 'Bước', 'Steps', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 80 + i * 44;
      b += D.rect(14, y, 372, 38, WHITE, '#cbd5e1', 1.2, 6) +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(186, y + 26, r[1], r[1], { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(322, y + 26, r[2], r[2], { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Chọn chỗ nào đặt hũ muối?', 'Which spot for the salt jar?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(28, 76, 56, 62, '#cbd5e1', LINE, 1.8, 8) +
      D.vaporDots([[44, 54], [60, 44], [76, 52], [96, 48]]) +
      D.saltJar(102, 64, 72, 82, { lump: true, lid: false }) +
      D.rect(236, 134, 136, 12, '#cbd5e1', LINE, 1.5, 3) +
      D.saltJar(268, 52, 72, 82, { lump: false, lid: false }) +
      KL.svg.t(200, 182, 'Hũ trái vón, kiểm sao?', 'Left jar clumped, how to test?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltDish(38, 108, 130, 26, { wet: false }) +
      D.saltGrain(62, 86, 6, false) + D.saltGrain(74, 86, 6, false) + D.saltGrain(86, 86, 6, false) +
      D.saltDish(232, 108, 130, 26, { wet: false }) +
      D.saltGrain(262, 78, 16, false) + D.saltGrain(292, 78, 16, false) +
      KL.svg.t(200, 178, 'So hạt mịn và hạt to sao?', 'How to compare fine vs coarse?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(58, 62, 84, 72, WHITE, SLATE, 2, 8) +
      D.dot(86, 98, 5, SLATE) + D.dot(102, 90, 5, SLATE) + D.dot(116, 102, 5, SLATE) +
      KL.svg.arrow(156, 98, 220, 98, SLATE, 3.6) +
      D.saltJar(236, 48, 96, 100, { lid: false }) +
      KL.svg.t(200, 182, 'Có nên trộn gói hút ẩm?', 'Mix the desiccant packet in?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.saltGrain(48, 66, 36, true) + D.saltGrain(104, 66, 36, true) +
      KL.svg.arrow(156, 84, 198, 84, BLUE, 4) +
      D.saltGrain(214, 66, 36, false) + D.saltBridge(250, 74, 42, 20) + D.saltGrain(292, 66, 36, false) +
      KL.svg.arrow(271, 64, 271, 30, AMBER, 3.2) +
      KL.svg.t(200, 168, 'Ẩm -> Tan -> Khô -> Nối hạt', 'Wet -> Dissolve -> Dry -> Bridge', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.saltGrain(18, 22, 22, true) + D.saltGrain(56, 22, 22, true) + D.vaporDots([[32, 12], [62, 12]]);
    } else if (kind === 2) {
      b += D.saltGrain(16, 24, 22, false) + D.saltBridge(38, 29, 20, 12) + D.saltGrain(58, 24, 22, false);
    } else {
      b += D.saltJar(24, 12, 48, 52, { lid: true });
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'c8-salt-lump',
    version: 1,
    subject: 'chemistry',
    grade: 8,
    minutes: 30,
    title: q('Hũ muối đóng cục: ai dán các hạt lại?', 'Lumpy salt: what glues the grains?'),
    summary: q('Bài mở rộng hoá học lớp 8 giải thích vì sao muối ăn đóng cục trong không khí ẩm rồi khô và cách giữ muối tơi.',
      'Grade 8 chemistry extension on why table salt clumps through humid-dry air and how to keep it loose.'),
    terms: [
      q('dung dịch bão hoà', 'saturated solution'),
      q('kết tinh', 'crystallization'),
      q('hút ẩm', 'moisture uptake'),
      q('chất chống vón', 'anti-caking agent')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Cô Ba Sóc Trăng', verified: '2026-12-31',
        title: q('Phơi và cất muối cho khỏi chảy nước', 'Drying and storing salt at home (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=wuHi5U-Rh0o'
      },
      {
        kind: 'video', lang: 'en', source: 'The Hidden How', verified: '2026-12-31',
        title: q('Vì sao muối đóng cục? (tiếng Anh)', 'Why does salt clump?'),
        url: 'https://www.youtube.com/watch?v=Vz079o6906w'
      }
    ],
    steps: {
      hook: {
        title: q('Hũ muối cứng như đá trên kệ bếp', 'A rock-hard salt jar on the kitchen shelf'),
        scenario: q('Mấy hôm trời mưa rồi lại nắng, nội mở hũ muối ăn quên đậy nắp mà múc hoài không ra: cả khối muối dính cứng ngắc dù chẳng ai đổ nước vô. Trong khi hũ muối đậy kín nắp bên cạnh vẫn tơi rời từng hạt. Thứ gì đã dán các hạt muối lại với nhau?',
          'After rainy days followed by sunshine, Grandma tries to scoop from a salt jar left uncovered: the salt is one hard block even though nobody poured water in. Right beside it, a tightly sealed jar stays loose. What glued the grains together?'),
        figure: {
          svg: figHook(),
          alt: q('Hai hũ muối đặt cạnh nhau: hũ hở nắp đóng thành cục cứng, hũ đậy kín vẫn rời hạt.',
            'Two salt jars side by side: the uncovered jar formed a hard lump while the sealed jar stayed loose.')
        },
        prompt: q('Theo con, vì sao hũ muối hở nắp lại đóng cục cứng?',
          'Why do you think the uncovered salt jar clumped into a hard block?'),
        options: [
          { text: q('Vì trời nóng trong bếp làm các hạt muối nóng chảy mềm ra rồi dính cứng lại', 'Because hot kitchen air melts the salt grains soft so they fuse into a hard block') },
          { text: q('Vì muối hút hơi nước, tan lớp mỏng ngoài hạt rồi kết tinh nối hạt', 'Because salt absorbs vapor, dissolves at grain edges, then crystallizes') },
          { text: q('Vì muối để lâu ngoài gió bị biến thành lớp đá vôi cứng hơn muối ăn thường', 'Because salt left out in the air turns into a hard limestone crust over time') }
        ],
        answer: 1,
        reveal: q('Trong bếp chẳng đủ nóng để làm muối nóng chảy. Hơi nước trong không khí ẩm bám vô mặt hạt muối, hoà tan một lớp mỏng; khi nước bay hơi, muối kết tinh lại ngay khe giữa các hạt như cầu nối rắn. Ta cùng thử xem yếu tố nào làm muối hút ẩm mạnh nhé.',
          'A kitchen is nowhere near hot enough to melt salt. Water vapor from humid air wets grain surfaces and dissolves a thin film; when water evaporates, salt crystallizes between grains as solid bridges. Let us test what drives moisture uptake.')
      },
      explore: {
        title: q('Thử nghiệm ở phòng thí nghiệm giả định', 'Try the moisture and kitchen-clue lab'),
        intro: q('Trò đầu dùng một dĩa 50 g muối ăn giả sử để hở 1 ngày ở độ ẩm 85% và nặng thêm 2 g; con đoán mỗi thay đổi làm muối hút ẩm nhiều hơn hay ít hơn. Trò sau đọc sáu dấu hiệu thật quanh hũ muối trong bếp.',
          'The first game uses a supposed 50 g dish of salt left open 1 day at 85% humidity gaining 2 g; guess whether each change brings more or less moisture. The second reads six real clues around a kitchen salt jar.'),
        widget: 'c8-salt-lump/lab',
        tasks: [
          {
            id: 'c8mu-t1', auto: true,
            text: q('Trò "Muối hút ẩm nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does the salt absorb more or less moisture?": get 4 cases right on the first try.')
          },
          {
            id: 'c8mu-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Ai dán các hạt muối lại với nhau?', 'What glues the salt grains together?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Đồng hồ độ ẩm 80% và các chấm hơi nước xanh bay tới gần hai hạt muối.',
                  'An 80% humidity dial with blue water vapor dots drifting onto two salt grains.'),
                text: q('Khi độ ẩm không khí vượt khoảng 75%, hơi nước bám vào bề mặt các hạt muối.',
                  'When air humidity rises above roughly 75%, water vapor sticks to salt grain surfaces.')
              },
              {
                svg: figChain2(),
                alt: q('Hai hạt muối vuông trắng có lớp nước mặn xanh nhạt bao quanh chỗ tiếp xúc.',
                  'Two white square salt grains coated in a thin light-blue film of salty water where they touch.') ,
                text: q('Lớp nước mỏng đóng vai trò dung môi, hoà tan chất tan ngay mặt ngoài hạt thành dung dịch mặn.',
                  'That thin water film acts as a solvent, dissolving salt from the grain edges into a salty solution.')
              },
              {
                svg: figChain3(),
                alt: q('Nước bay hơi lên trên để lại cầu nối tinh thể muối trắng viền xanh giữa hai hạt.',
                  'Water evaporates upward, leaving a white crystal bridge with blue outline between the two grains.'),
                text: q('Khi nước bay hơi, muối kết tinh lại ngay khe hẹp, tạo cầu nối tinh thể gắn chặt hai hạt.',
                  'When water evaporates, salt crystallizes in the tiny gap, forming a solid crystal bridge between grains.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai con số thật: mốc hút ẩm của NaCl tinh khiết khoảng 75% và chất chống vón chỉ khoảng 2,5 mg cho mỗi kg muối.',
              'Two real numbers: pure NaCl absorbs moisture around 75% humidity, and anti-caking agent needs about 2.5 mg per kg of salt.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Trời nóng làm muối chảy dính lại', 'Myth 1: Hot weather melts salt together'),
            text: q('Muối ăn chỉ nóng chảy ở khoảng 800 °C. Trong bếp không thể nóng tới mức đó; muối ướt là vì tan trong nước.',
              'Table salt only melts near 800 °C. Kitchens never reach that; salt turns wet because it dissolves in water.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Phải có ai đổ nước vô hũ muối mới vón', 'Myth 2: Someone must spill water into the jar'),
            text: q('Không cần đổ nước. Chỉ hơi nước vô hình trong không khí ẩm chạm vào hạt muối đã đủ tạo lớp dung dịch mặn.',
              'No spill is needed. Invisible water vapor in humid air alone can wet the grains into a salty film.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn trong bếp', 'Kitchen safety'),
            text: q('Gói hút ẩm trong bịch bánh không ăn được, không mở ra. Đục cục muối cứng nhớ nhờ người lớn; tay dính muối đừng dụi mắt.',
              'Never open or eat desiccant packets from snacks. Ask an adult to break hard salt lumps, and do not rub eyes with salty hands.')
          },
          {
            type: 'check',
            question: {
              id: 'c8mu-c1',
              skill: 'c8-mu-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử hai dĩa muối để một tuần: dĩa đầu luôn ẩm 90% nên ướt nhưng gạt là rã; dĩa thứ hai ngày ẩm 90%, đêm khô 40% lại cứng như đá. Vì sao?',
                'Suppose two salt dishes sit for a week: the first stays 90% humid and crumbles; the second cycles 90% humid and 40% dry, turning rock hard. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Hai dĩa muối: bên trái luôn ẩm 90%, bên phải luân phiên ẩm 90% và khô 40%.',
                  'Two salt dishes: left stays at 90% humidity, right alternates between 90% humid and 40% dry.')
              },
              options: [
                {
                  text: q('Vì phòng 40% lạnh hơn nên làm nước đóng băng cứng ngắc giữ chặt các hạt muối lại', 'Because a 40% room is colder and freezes the water solid around the salt grains'),
                  feedback: q('Độ ẩm 40% cho biết không khí khô hay lạnh? Con xem lại con số ấy đo cái gì?', 'Does 40% humidity tell you the air is dry or cold? What does that number measure?')
                },
                {
                  text: q('Vì dĩa đầu bị ánh nắng chiếu liên tục suốt ngày nên muối mềm ra và dễ gạt tơi hơn', 'Because the first dish sits in sunlight all day, softening the salt so it crumbles easily'),
                  feedback: q('Đề có nói tới ánh nắng không? Hai dĩa khác nhau ở con số nào?', 'Does the question mention sunlight? Which number differs between the two dishes?')
                },
                {
                  text: q('Vì chỉ dĩa thứ hai có lúc nước bay hơi để muối kết tinh nối hạt, nhiều vòng càng chắc', 'Because only the second dish lets water evaporate so salt crystallizes each cycle'),
                  correct: true,
                  feedback: q('Khi nước bay hơi ở lúc khô, muối kết tinh thành cầu nối; nhiều vòng ẩm rồi khô làm mối nối dày chắc hơn.', 'When water evaporates during dry spells, salt crystallizes into bridges that strengthen over repeated cycles.')
                },
                {
                  text: q('Vì độ ẩm 90% quá cao khiến hạt muối bị biến chất nên không thể dính được vào nhau', 'Because 90% humidity is too high and changes salt so grains can no longer stick together'),
                  feedback: q('Dĩa thứ hai cũng có lúc ẩm 90% mà vẫn cứng. Vậy điều gì chỉ dĩa thứ hai mới có?', 'The second dish also sits at 90% part of the time and still hardens. So what happens only to the second dish?')
                }
              ],
              explain: q('Phải có lúc khô cho nước bay hơi thì muối mới kết tinh thành cầu nối cứng giữa các hạt. Mỗi vòng ẩm rồi khô lại bồi thêm muối vào chỗ nối nên cục muối càng chắc.',
                'A dry spell is needed for water to evaporate so salt crystallizes into hard bridges. Each humid-dry cycle adds more crystal to those bridges, making the lump harder.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8mu-c2',
              skill: 'c8-mu-act',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử nhóm con muốn thử xem bỏ gạo rang vô hũ có giúp muối bớt vón không. Cách làm nào cho kết quả đáng tin nhất?',
                'Suppose your group wants to test whether adding roasted rice to a jar reduces salt clumping. Which test is most reliable?'),
              figure: {
                svg: figC2(),
                alt: q('Hai nhóm hũ muối hở nắp để so sánh: một bên có hạt gạo rang, một bên không.',
                  'Two groups of uncovered salt jars to compare: one side with roasted rice grains, the other without.')
              },
              options: [
                {
                  text: q('Sáu hũ giống nhau, cùng muối một bịch, ba hũ có gạo, ba hũ không, để chung ba tuần rồi rây cân phần vón', 'Six identical jars of equal salt from one bag, three with rice and three without, same spot for three weeks, then sieve and weigh'),
                  correct: true,
                  feedback: q('Giữ giống mọi thứ trừ việc có hay không gạo rang, lặp lại ba hũ mỗi bên và cân phần vón là thí nghiệm công bằng.', 'Keeping everything identical except the rice, repeating three jars per side, and weighing lumps makes a fair test.')
                },
                {
                  text: q('Bỏ gạo rang vô hũ muối ở nhà bếp rồi chờ tới tuần sau hỏi nội xem muối có dễ múc ra khỏi hũ hơn không', 'Put roasted rice in the single kitchen salt jar and ask Grandma next week if the salt feels any easier to scoop out'),
                  feedback: q('Một hũ thì so với hũ nào? Nếu tuần đó trời nắng ráo thì sao?', 'What do you compare a single jar with? And what if that week is sunny and dry?')
                },
                {
                  text: q('Đặt hũ có gạo rang trong tủ kín thật khô ráo, còn hũ không gạo để sát bồn rửa chén cho dễ thấy sự khác biệt', 'Place the jar with roasted rice inside a dry closed cabinet while leaving the plain jar right beside the wet sink for contrast'),
                  feedback: q('Hai hũ ở hai chỗ khác nhau; nếu kết quả khác thì do gạo hay do chỗ đặt?', 'The jars sit in different places; if results differ, is it the rice or the place?')
                },
                {
                  text: q('Dùng muối tinh mịn cho hũ có gạo rang và muối biển thô cho hũ không gạo rồi ước lượng bằng mắt sau một ngày', 'Use refined fine salt in the jar with rice and coarse sea salt in the jar without rice, then eyeball both after one day'),
                  feedback: q('Ở đây có mấy thứ khác nhau giữa hai hũ? Một ngày nhìn bằng mắt có đủ chắc không?', 'How many things differ between the two jars? Is one day of eyeballing enough?')
                }
              ],
              explain: q('Thí nghiệm công bằng chỉ đổi đúng một biến là có hay không gạo rang, giữ giống loại muối, khối lượng, hũ và vị trí. Lặp lại ba hũ mỗi bên rồi rây cân giúp đo khách quan.',
                'A fair test changes only the roasted rice while holding salt type, mass, jars and spot constant. Repeating three jars per group and sieving to weigh lumps gives an objective measurement.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập với hũ muối', 'Practice with the salt jar'),
        questions: [
          {
            id: 'c8mu-p1',
            skill: 'c8-mu-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử đáy hũ muối có đọng ít nước trong. Thả thêm vài hạt muối vào phần nước ấy, để yên hoài mà hạt không tan thêm. Vì sao?',
              'Suppose a little clear water sits at the bottom of a salt jar. You drop in a few more salt grains and wait, yet they do not dissolve. Why?'),
            figure: {
              svg: figP1(),
              alt: q('Hũ muối có lớp nước trong ở đáy và vài hạt muối trắng nằm nguyên chưa tan.',
                'A salt jar with clear water at the bottom and several white salt grains sitting undissolved.')
            },
            options: [
              {
                text: q('Vì nước đọng ở đáy hũ lạnh hơn nước bình thường nên không hoà tan được muối ăn', 'Because water sitting at the bottom of a salt jar is too cold to dissolve regular table salt grains'),
                feedback: q('Nước đọng nằm trong bếp lâu ngày thì nóng lạnh ra sao so với chung quanh?', 'After days in the kitchen, how does that water compare in temperature with its surroundings?')
              },
              {
                text: q('Vì nước ấy đã là dung dịch muối bão hoà nên không hoà tan thêm muối ở nhiệt độ đó', 'Because that water is already a saturated salt solution and cannot dissolve more at that temperature'),
                correct: true,
                feedback: q('Nước đọng đã tiếp xúc với rất nhiều muối xung quanh tới mức bão hoà nên không nhận thêm chất tan nữa.', 'Sitting against excess salt made the water saturated, so it can hold no more dissolved salt at that temperature.')
              },
              {
                text: q('Vì mấy hạt muối thả sau có lớp vỏ nhựa mỏng bao bên ngoài nên nước không thấm vô', 'Because the newly dropped salt grains have a thin plastic coating that blocks water'),
                feedback: q('Nếu có vỏ nhựa thì hạt muối ấy thả vô li nước lọc có tan không?', 'If grains had a plastic coat, would they dissolve in a glass of plain water?')
              },
              {
                text: q('Vì nước trong đáy hũ đã hết dung môi và chỉ còn lại không khí ẩm bị nén xuống đáy', 'Because the liquid at the bottom has run out of solvent and is only compressed humid air'),
                feedback: q('Con thấy nước trong đọng ở đáy, vậy dung môi còn hay hết? Nước ấy đã nằm cạnh cái gì bấy lâu?', 'You can see clear water at the bottom, so is the solvent gone? What has it been sitting next to?')
              }
            ],
            explain: q('Khi nước đọng nằm chung với muối dư, muối tan vào cho tới khi đạt dung dịch bão hoà. Ở nhiệt độ đó, dung dịch bão hoà không thể hoà tan thêm muối được nữa.',
              'Water sitting with excess salt dissolves it until becoming a saturated solution. At that temperature, a saturated solution cannot dissolve any more salt.')
          },
          {
            id: 'c8mu-p2',
            skill: 'c8-mu-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Vy nói: "Muối đóng thành cục cứng là đã biến thành chất khác rồi, hoà vô nước sẽ không ra nước muối nữa." Nhận xét nào đúng?',
              'Vy says: "Salt that clumped into a hard block has turned into another substance, so dissolving it in water will not make salty water." Which response is right?'),
            figure: {
              svg: figP2(),
              alt: q('Cục muối rắn có mũi tên chỉ sang cốc nước để hỏi liệu muối vón có còn là muối ăn không.',
                'A hard salt lump with an arrow pointing to a glass of water asking if it is still table salt.')
            },
            options: [
              {
                text: q('Bạn Vy nói đúng, vì cục muối cứng hơn hạt muối rời nên chắc chắn đã thành chất mới', 'Vy is right, because a hard solid lump is stronger than loose grains so it must be a new substance'),
                feedback: q('Nước đá cứng hơn nước lỏng, vậy nó có phải chất khác không?', 'Ice is harder than liquid water, so is it a different substance?')
              },
              {
                text: q('Bạn Vy nói đúng một nửa: phần ngoài cục muối đổi chất, còn lõi bên trong vẫn là muối', 'Vy is half right: the outside of the lump changed substance while the inside stayed salt'),
                feedback: q('Lớp ngoài đã trải qua những việc gì? Có việc nào tạo ra chất mới không?', 'What happened to the outer layer? Did any of it make a new substance?')
              },
              {
                text: q('Bạn Vy nói sai vì cục muối phải đun sôi nước thì mới biến trở lại thành muối ăn được', 'Vy is wrong because the lump must be boiled in water before it turns back into table salt'),
                feedback: q('Trước khi đun, cục muối ấy là chất gì? Nếm món canh nêm bằng nó có mặn không?', 'What is that lump made of before boiling? Would soup seasoned with it taste salty?')
              },
              {
                text: q('Bạn Vy nói sai: muối chỉ tan rồi kết tinh lại, vẫn là NaCl và đó là biến đổi vật lí', 'Vy is wrong: salt only dissolved and recrystallized, so it is still NaCl in a physical change'),
                correct: true,
                feedback: q('Không có chất mới tạo ra; muối vón vẫn là NaCl nên hoà vào nước vẫn cho dung dịch nước muối bình thường.', 'No new substance forms; lumpy salt is still NaCl and dissolves into normal salty water.')
              }
            ],
            explain: q('Hoà tan vào lớp nước mỏng rồi kết tinh lại khi nước bay hơi chỉ là biến đổi vật lí. Cục muối vón vẫn là NaCl nên tan trong nước vẫn tạo nước muối như cũ.',
              'Dissolving in a thin water film and crystallizing again when water evaporates is a physical change. The lump is still NaCl and makes ordinary salty water.')
          },
          {
            id: 'c8mu-p3',
            skill: 'c8-mu-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử nội giã tơi cục muối rồi đổ lại đúng hũ hở nắp, để đúng chỗ cũ khi trời vẫn lúc mưa lúc nắng. Chuyện gì dễ xảy ra sau vài tuần?',
              'Suppose Grandma crushes the lump loose and pours it back into the same open jar in the same spot while weather keeps alternating rainy and sunny. What is likely after a few weeks?'),
            figure: {
              svg: figP3(),
              alt: q('Hũ muối vón được giã tơi rồi đổ lại vào đúng hũ hở nắp giữa không khí có hơi nước.',
                'A clumped salt jar crushed loose and poured back into the same uncovered jar in humid air.')
            },
            options: [
              {
                text: q('Muối dễ lại vón cục vì không khí ẩm rồi khô vẫn còn đó, giã chỉ phá mối nối cũ', 'The salt will likely clump again because humid-dry air remains and crushing only broke old bridges'),
                correct: true,
                feedback: q('Giã tơi chỉ làm gãy các cầu nối cũ; để hở trong không khí ẩm rồi khô thì các cầu nối mới lại mọc ra.', 'Crushing breaks old bridges, but leaving the jar open to humid-dry cycles lets new bridges grow.')
              },
              {
                text: q('Muối sẽ tơi mãi mãi vì mỗi hạt muối chỉ có thể kết tinh nối lại đúng một lần thôi', 'The salt will stay loose forever because table salt grains can crystallize into bridges one single time'),
                feedback: q('Có điều gì ngăn mặt hạt muối gặp hơi nước thêm lần nữa không?', 'Does anything stop the grain surface from meeting water vapor again?')
              },
              {
                text: q('Muối sẽ tan hết thành nước trong suốt vì giã nhỏ làm hạt mất khả năng giữ dạng rắn', 'The salt will melt completely into clear water because crushing stops grains staying solid'),
                feedback: q('Muối tinh hạt nhỏ xíu trong bịch có tự thành nước không?', 'Does very fine salt in a packet turn to water by itself?')
              },
              {
                text: q('Muối sẽ khô cứng ngay lập tức trong một phút sau khi vừa đổ vào lại hũ thuỷ tinh', 'The salt will harden instantly within one minute of being poured back into the glass jar'),
                feedback: q('Lần trước hũ muối cứng lại sau một phút hay sau nhiều ngày?', 'Last time, did the jar harden within a minute or after many days?')
              }
            ],
            explain: q('Giã tơi chỉ phá vỡ các cầu nối tinh thể cũ. Nếu vẫn để hũ hở nắp nơi không khí lúc ẩm lúc khô, hơi nước lại làm tan mặt hạt rồi bay hơi khiến muối vón tiếp.',
              'Crushing only breaks the old crystal bridges. Leaving the jar open to repeated humid and dry air lets new bridges form all over again.')
          },
          {
            id: 'c8mu-p4',
            skill: 'c8-mu-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử hũ đựng 500 g muối khô; sau mưa cân được 505 g. Biết 100 g nước hoà tan tối đa 36 g muối. Phần nước đã hút hoà tan nhiều nhất bao nhiêu g muối?',
              'Suppose a jar holds 500 g of dry salt and weighs 505 g after rain. At that temperature, 100 g of water dissolves at most 36 g of salt. At most how many grams can the absorbed water dissolve?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: muối khô 500 g, sau mưa 505 g, 100 g nước hoà tan tối đa 36 g muối.',
                'Four data tiles: dry salt 500 g, after rain 505 g, 100 g water dissolves at most 36 g salt.')
            },
            unit: q('g', 'g'),
            answer: 1.8,
            tolerance: 0,
            commonErrors: [
              {
                value: 5,
                feedback: q('Con số này là khối lượng nước hay khối lượng muối tan? Đề hỏi thứ nào?', 'Is this the mass of water or of dissolved salt? Which one is asked for?')
              },
              {
                value: 36,
                feedback: q('Số này ứng với 100 g nước. Hũ muối đã hút tới 100 g nước chưa?', 'That goes with 100 g of water. Did the jar take in as much as 100 g?')
              },
              {
                value: 180,
                feedback: q('Con nhân với 36 rồi. Nhưng 36 g là ứng với bao nhiêu gam nước?', 'You multiplied by 36. But how many grams of water does 36 g go with?')
              }
            ],
            hint: q('Hũ nặng thêm là do thứ gì đi vô? Từ đó so với mốc 100 g nước trong đề.', 'What went into the jar to make it heavier? Then compare it with the 100 g of water given.'),
            wrongFeedback: q('Con đã tìm được khối lượng nước hút vô chưa, và đã so nó với 100 g nước chưa?', 'Have you found the mass of water taken in, and compared it with 100 g of water?'),
            explain: q('Lượng nước hũ đã hút là 505 − 500 = 5 g. Số muối tan nhiều nhất trong 5 g nước ấy là 5 : 100 × 36 = 1,8 g.',
              'The absorbed water is 505 − 500 = 5 g. The maximum salt 5 g of water can dissolve is 5 / 100 × 36 = 1.8 g.')
          },
          {
            id: 'c8mu-p5',
            skill: 'c8-mu-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Xếp năm bước theo đúng thứ tự từ lúc trời trở ẩm đến khi các hạt muối dính chặt thành cục.',
              'Put these five events in order from the air turning humid to the salt grains sticking into a lump.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Mưa mấy hôm làm không khí trong bếp ẩm lên', 'Several rainy days raise humidity in the kitchen air') },
              { text: q('Hơi nước từ không khí bám lên bề mặt hạt muối', 'Water vapor from the air sticks onto salt grain surfaces') },
              { text: q('Mặt hạt muối tan thành một lớp nước mặn mỏng', 'Salt grain surfaces dissolve into a thin film of salty water') },
              { text: q('Trời nắng ráo làm nước trong lớp ấy bay hơi', 'Sunny dry weather makes water in that film evaporate') },
              { text: q('Tinh thể muối mới mọc ở khe nối giữa hai hạt', 'New salt crystals grow in the gap bridging two grains') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Trời ẩm đưa hơi nước lên bề mặt hạt muối, làm tan một lớp nước mặn mỏng; khi trời ráo, nước bay hơi khiến muối kết tinh ngay khe tiếp xúc và nối chặt các hạt.',
              'Humid air brings vapor onto the grains, dissolving a thin salty film; when the air dries, evaporation makes salt crystallize in the gap and glue the grains.')
          },
          {
            id: 'c8mu-p6',
            skill: 'c8-mu-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bốn chỗ có độ ẩm 55 tới 88%, cách bếp 2 tới 12 bước (như bảng). Chọn chỗ độ ẩm không quá 70% và cách không quá 5 bước thì chọn chỗ nào?',
              'Suppose four kitchen spots range from 55 to 88% humidity and 2 to 12 steps from the stove. To keep humidity at most 70% and distance at most 5 steps, which spot fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn chỗ A, B, C, D với hai cột Độ ẩm và Số bước cách bếp.',
                'Table of four spots A, B, C and D with Humidity and Steps from stove columns.')
            },
            options: [
              {
                text: q('Chỗ A, vì độ ẩm 55% là khô ráo nhất trong bốn chỗ', 'Spot A, because 55% humidity is the driest location among all four kitchen spots'),
                feedback: q('Chỗ A khô thật, còn số bước thì sao so với yêu cầu?', 'Spot A is dry, but how do its steps compare with the limit?')
              },
              {
                text: q('Chỗ B, vì chỉ cách bếp 2 bước nên rất tiện lấy khi nấu', 'Spot B, because it is only 2 steps from the stove and handy while cooking'),
                feedback: q('Chỗ B gần thật, còn độ ẩm thì sao so với yêu cầu?', 'Spot B is close, but how does its humidity compare with the limit?')
              },
              {
                text: q('Chỗ C, vì độ ẩm 60% không quá 70% và cách 3 bước không quá 5 bước', 'Spot C, because 60% humidity is at most 70% and 3 steps is at most 5 steps'),
                correct: true,
                feedback: q('Chỗ C đạt cả hai điều kiện: đủ khô dưới 70% và đủ gần trong vòng 5 bước.', 'Spot C meets both limits: dry enough below 70% and close enough within 5 steps.')
              },
              {
                text: q('Chỗ D, vì cả hai số 82% và 9 bước đều nằm ở mức trung bình', 'Spot D, because both 82% and 9 steps sit near the middle'),
                feedback: q('Con so 82% với 70% và 9 bước với 5 bước thử xem?', 'Try comparing 82% with 70%, and 9 steps with 5 steps?')
              }
            ],
            explain: q('Đối chiếu hai điều kiện: chỉ chỗ A (55%) và C (60%) có độ ẩm không quá 70%, nhưng chỗ A cách tới 12 bước. Vậy chỉ chỗ C (60%, 3 bước) thoả cả hai yêu cầu.',
              'Checking both rules: only A (55%) and C (60%) stay at or below 70% humidity, and A is 12 steps away. Only Spot C (60%, 3 steps) meets both limits.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng vào căn bếp ở nhà', 'Apply it to a real kitchen'),
        intro: q('Ba tình huống giả sử dưới đây giúp con kiểm tra nguyên nhân vón cục, thiết kế thí nghiệm và giữ an toàn trong bếp.',
          'These three supposed kitchen situations ask you to check a cause, design a fair test and stay safe.'),
        questions: [
          {
            id: 'c8mu-a1',
            skill: 'c8-mu-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai hũ hở nắp cùng bịch muối: hũ trái kế ấm nước sôi vón cứng sau một tuần, hũ phải trên kệ xa vẫn rời. Vì sao và kiểm tra sao?',
              'Suppose two open jars hold salt from one bag: the left jar by a boiling kettle clumps in a week, while the right jar on a far shelf stays loose. Why, and how to test?'),
            figure: {
              svg: figA1(),
              alt: q('Hũ muối trái vón cứng đặt cạnh ấm nước đang bốc hơi; hũ muối phải đặt trên kệ xa vẫn rời.',
                'Left clumped salt jar beside a steaming kettle; right loose salt jar on a far shelf.')
            },
            options: [
              {
                text: q('Hũ trái bị lỗi thuỷ tinh từ xưởng; chỉ cần đổi sang hũ nhựa mới đặt đúng chỗ cũ là kiểm chứng xong', 'The left jar has flawed glass from the factory; simply swap it for a brand-new plastic jar in the same spot to prove it'),
                feedback: q('Nếu chỉ đổi hũ mà vẫn để đúng chỗ cũ thì con có biết được chỗ đặt ảnh hưởng ra sao không?', 'If you change the jar but keep the spot, can you learn what the spot does?')
              },
              {
                text: q('Muối trong hũ trái bị pha tạp từ nhà máy; chỉ cần soi màu muối trong hai hũ dưới ánh đèn bếp là kết luận chắc chắn', 'Salt in the left jar was impure from the factory; just checking both jars under a bright kitchen lamp proves it'),
                feedback: q('Hai hũ muối lấy từ mấy bịch? Vậy còn điều gì khác nhau giữa hai hũ?', 'How many bags did the salt come from? So what else differs between the jars?')
              },
              {
                text: q('Ấm nước nóng làm hũ trái nóng chảy muối; lấy tay sờ vào thành hũ thấy ấm lên là đủ bằng chứng kết luận', 'The hot kettle melted the salt inside; feeling warmth on the glass jar wall with your hand is enough to confirm it'),
                feedback: q('Nước sôi nóng cỡ nào, còn muối nóng chảy ở cỡ nào? Con so thử hai con số?', 'How hot is boiling water, and at what temperature does salt melt? Compare the two?')
              },
              {
                text: q('Hơi nước từ ấm làm chỗ ấy lúc ẩm lúc khô; thay muối mới cả hai rồi đổi chỗ hai hũ một tuần xem hũ nào vón', 'Kettle steam cycles that spot humid and dry; refill both with fresh salt and swap spots for a week to see which clumps'),
                correct: true,
                feedback: q('Đổi chỗ hai hũ với muối mới giúp tách riêng ảnh hưởng của vị trí kế ấm nước khỏi bản thân chiếc hũ.', 'Swapping spots with fresh salt separates the kettle location from any difference in the jars.')
              }
            ],
            explain: q('Hơi nước từ ấm đun làm không khí quanh hũ trái lúc ẩm lúc khô nên muối mau tạo cầu nối. Thay muối mới cho cả hai rồi đổi vị trí đặt sau một tuần sẽ kiểm chứng rõ hũ nào vón.',
              'Steam from the kettle makes the air near the left jar cycle humid and dry, building crystal bridges. Refilling both jars and swapping spots for a week tests whether the location causes clumping.')
          },
          {
            id: 'c8mu-a2',
            skill: 'c8-mu-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử con muốn kiểm xem muối hạt mịn hay muối hạt to vón mau hơn. Cách thiết kế nào công bằng nhất?',
              'Suppose you want to check whether fine salt or coarse salt clumps faster. Which experiment design is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Hai dĩa muối: bên trái đựng hạt muối mịn, bên phải đựng hạt muối to.',
                'Two dishes of salt: fine salt grains on the left, coarse salt grains on the right.')
            },
            options: [
              {
                text: q('Mua muối tinh mịn ở siêu thị và muối biển thô ngoài chợ rồi đặt mỗi loại ở một phòng khác nhau để theo dõi qua nhiều ngày', 'Buy refined fine salt from a supermarket and coarse sea salt from a market, then set them in two different rooms for days'),
                feedback: q('Ở đây có mấy thứ khác nhau cùng lúc? Vón khác nhau thì con quy cho thứ nào?', 'How many things differ at once? If clumping differs, which one do you credit?')
              },
              {
                text: q('Dùng cùng một loại muối, giã mịn một phần, chia cùng khối lượng vào dĩa giống nhau, để chung chỗ rồi rây cân phần vón, làm ba lần', 'Use one salt, crush half fine, put equal masses in matching dishes at the same spot and time, sieve and weigh lumps three times'),
                correct: true,
                feedback: q('Dùng cùng một nguồn muối rồi giã bớt giúp giữ giống thành phần hoá học, chỉ khác cỡ hạt, và lặp ba lần tăng độ tin cậy.', 'Crushing part of the same salt keeps chemical makeup identical so only grain size varies, and three trials reduce error.')
              },
              {
                text: q('Đổ thêm một muỗng nước vào dĩa muối mịn cho mau ướt, còn dĩa muối hạt to chỉ để hở ngoài gió cho tự hút hơi ẩm trong phòng', 'Pour a spoon of water directly onto the fine salt while leaving the coarse salt uncovered to absorb room humidity on its own'),
                feedback: q('Một bên được thêm nước, bên kia không. Vậy còn so được cỡ hạt không?', 'One side gets extra water and the other does not. Is grain size still a fair comparison?')
              },
              {
                text: q('Cho dĩa muối mịn gấp đôi khối lượng dĩa muối to rồi bấm đồng hồ theo dõi xem dĩa nào đổi sang màu xám trước tiên sau một buổi', 'Use twice as much fine salt as coarse salt by mass, then time with a stopwatch which dish changes color first over an afternoon'),
                feedback: q('Hai dĩa có bằng khối lượng không? Nhìn màu có cho biết phần vón nặng bao nhiêu không?', 'Are the masses equal? Does color tell you how much salt clumped?')
              }
            ],
            explain: q('Muốn so đúng cỡ hạt, phải dùng cùng một loại muối (giã mịn một phần), giữ giống khối lượng, dĩa, vị trí và thời gian, rồi rây cân phần vón và lặp lại ba lần.',
              'To isolate grain size, start from one salt (crushing half fine), keep mass, dishes, spot and time identical, sieve and weigh the lumps, and repeat three times.')
          },
          {
            id: 'c8mu-a3',
            skill: 'c8-mu-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ nhà con đòi xé gói hút ẩm trong bịch bánh trộn vô hũ muối cho muối khỏi vón. Con sẽ khuyên em thế nào và bày cách nào an toàn hơn?',
              'Your younger sibling wants to tear open a desiccant packet from a snack bag and mix it into the salt jar to stop clumping. What would you tell them, and what is safer?'),
            figure: {
              svg: figA3(),
              alt: q('Một gói hút ẩm nhỏ có mũi tên chỉ về phía hũ muối ăn để hỏi có nên trộn vào không.',
                'A small desiccant packet with an arrow toward a salt jar asking whether to mix it in.')
            },
            points: [
              q('Không trộn: gói hút ẩm ghi không được ăn, hạt lẫn vô đồ ăn là không an toàn', 'Do not mix: packet says do not eat; beads in food are unsafe'),
              q('Phơi muối cho khô, đậy kín nắp hũ và để xa nơi có hơi nước', 'Dry salt, seal the jar tightly, and keep it away from steam'),
              q('Nhờ hoặc hỏi người lớn khi muốn xử lí muối ẩm hay vón cứng', 'Ask an adult for help with damp or hard-clumped salt')
            ],
            model: q('Không được xé gói hút ẩm trộn vào hũ muối vì trên gói ghi rõ không ăn được, hạt hút ẩm lẫn vào thức ăn sẽ gây nguy hiểm. Muốn muối khỏi vón, mình nhờ người lớn phơi khô muối, đậy thật kín nắp hũ và đặt xa ấm nước hay bếp đang nấu.',
              'Do not tear a desiccant packet into the salt because it is labeled do not eat and mixing it into food is unsafe. Instead, ask an adult to dry the salt, keep the jar tightly sealed, and store it away from steam or kettles.'),
            explain: q('Gói hút ẩm trong bịch bánh tuyệt đối không được ăn hoặc mở ra trộn vào gia vị. Cách giữ muối tơi an toàn là làm khô muối, đậy kín nắp, đặt chỗ khô ráo xa hơi nước và hỏi người lớn.',
              'Snack desiccant packets must never be opened or mixed into food. The safe way to keep salt loose is to dry it, seal the lid tightly, store it away from steam, and ask an adult.')
          }
        ],
        mission: q('Thử ở nhà cùng người lớn: lấy hai nắp chai sạch, mỗi nắp một muỗng cà phê muối. Nắp 1 để khô, nắp 2 nhỏ 3 giọt nước rồi để cả hai ở chỗ thoáng tới hôm sau. Lấy tăm gạt thử hai nắp, soi vẽ lại dưới kính lúp nếu có, rồi viết 2 câu nối với hũ muối của nội.',
          'Home check with an adult: take two clean bottle caps, each with one teaspoon of salt. Keep cap 1 dry, add 3 drops of water to cap 2, and leave both in an airy spot until tomorrow. Poke both with a toothpick, sketch them under a magnifying glass if available, and write 2 sentences linking this to Grandma’s salt jar.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'c8mu-r1',
            front: q('Độ ẩm không khí khoảng bao nhiêu thì muối NaCl tinh khiết bắt đầu hút ẩm mạnh?', 'Around what air humidity does pure NaCl start absorbing moisture strongly?'),
            back: q('Khoảng 75%; muối biển thô còn lẫn chất khác nên thường hút ẩm sớm hơn.', 'Roughly 75%; coarse sea salt has other salts so it often absorbs earlier.')
          },
          {
            id: 'c8mu-r2',
            front: q('Cầu nối rắn dán hai hạt muối lại với nhau hình thành ở bước nào?', 'At which step does the solid bridge gluing two salt grains form?'),
            back: q('Khi nước trong lớp dung dịch mặn bay hơi và muối kết tinh lại ở khe giữa hai hạt.', 'When water in the salty film evaporates and salt crystallizes in the gap between grains.')
          },
          {
            id: 'c8mu-r3',
            front: q('Vì sao trời nóng trong bếp không phải nguyên nhân làm muối nóng chảy dính lại?', 'Why is kitchen heat not what melts salt grains together?'),
            back: q('Muối ăn chỉ nóng chảy ở khoảng 800 °C; trong bếp nó chỉ tan vì có nước.', 'Table salt melts near 800 °C; in a kitchen it only dissolves in water.')
          },
          {
            id: 'c8mu-r4',
            front: q('Muối đóng cục có biến thành chất mới không?', 'Does clumped salt turn into a new substance?'),
            back: q('Không: nó chỉ tan rồi kết tinh lại, vẫn là NaCl (biến đổi vật lí).', 'No: it only dissolved and recrystallized, so it is still NaCl (a physical change).')
          },
          {
            id: 'c8mu-r5',
            front: q('Chất chống vón trong muối ăn cần lượng lớn hay rất nhỏ?', 'Does an anti-caking agent in salt need a large or tiny amount?'),
            back: q('Rất nhỏ: có loại chỉ cần khoảng 2,5 mg cho mỗi 1 kg muối để các hạt khó dính nhau.', 'Very tiny: one kind needs only about 2.5 mg per 1 kg of salt to help keep grains from sticking.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Chuỗi bốn bước: hút ẩm, tan mặt hạt, bay hơi nước và kết tinh tạo cầu nối tinh thể.',
            'Four-step chain: absorb moisture, dissolve grain edges, evaporate water, and crystallize bridges.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Hơi nước bám lên hai hạt muối tạo lớp dung dịch mặn mỏng.', 'Water vapor sticks to two salt grains forming a thin salty film.'),
            text: q('Từ khoảng 75% độ ẩm, muối hút hơi nước và tan mặt hạt.', 'Above ~75% humidity, salt absorbs vapor and dissolves grain surfaces.')
          },
          {
            svg: figKey(2),
            alt: q('Cầu nối tinh thể muối trắng viền xanh gắn hai hạt lại với nhau.', 'A white crystal bridge with blue outline links two grains together.'),
            text: q('Khi nước bay hơi, muối kết tinh ngay khe hẹp thành cầu nối rắn.', 'When water evaporates, salt crystallizes in the gap as solid bridges.')
          },
          {
            svg: figKey(3),
            alt: q('Hũ muối thuỷ tinh đậy nắp kín giúp muối luôn tơi rời.', 'A tightly sealed glass salt jar keeps the salt loose.'),
            text: q('Phơi khô muối, đậy kín nắp và để nơi khô ráo.', 'Dry the salt, seal the lid tightly, and store it dry.')
          }
        ],
        links: [
          {
            lesson: 'c8-solutions',
            note: q('Ôn lại dung dịch, độ tan và dung dịch bão hoà ở lớp 8.', 'Review solutions, solubility and saturated solutions in Grade 8.')
          },
          {
            lesson: 'c8-salts',
            note: q('Ôn lại tính chất và ứng dụng của muối ăn NaCl.', 'Review properties and uses of table salt NaCl.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

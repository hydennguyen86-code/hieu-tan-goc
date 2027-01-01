/* Lesson b8-mole-cricket — Dế trũi: ai đào hầm dưới luống cải? (Grade 8 Biology extension)
 *
 * Verified sources (read 2026-12-31):
 * - University of New England (Australia), https://openlearning.une.edu.au/LivingSoils/index.php?u=module01%2Fmole.htm [trích]:
 *   mole crickets are typically about 3–4 cm long; broad flat forelegs like shovels; short hind legs; rounded pronotum shield like a bulldozer.
 * - University of Florida IFAS, https://ask.ifas.ufl.edu/topics/mole_crickets [trích]:
 *   feed on roots and shoots at night; can tunnel more than 20 feet (~6 m) in one night (written as "có thể" since this is for Florida species);
 *   surface tunnels uproot or dry out young seedlings.
 * - Orthopterists' Society (SINA), https://orthsoc.org/sina/s341a.htm [trích]:
 *   push soil aside with forelegs leaving raised soil ridges; live in sandy, loose or moist soils.
 * - Cùng An Khám Phá Sự Sống, https://www.youtube.com/watch?v=5HS53BPo0aQ [đọc lời thoại, tiếng Việt]:
 *   mole cricket underground life cycle; horn-shaped male burrow.
 * - Brave Wilderness, https://www.youtube.com/watch?v=jaUjamKpW9Q [đọc lời thoại, tiếng Anh]:
 *   mole cricket burrowing quickly into a sand box (professional wildlife host; kids must not handle wild creatures).
 *
 * Note: All garden beds, cricket counts, and soil tables are explicitly marked as supposed ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|đêm|con|cây|lần|câu|ngày|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|cm|m|nights?|crickets?|seedlings?|times?|sentences?|days?|weeks?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['b8-mole-cricket/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SOIL = '#c89f72', SOIL_DARK = '#8c6239', TUNNEL = '#f3e5d0',
    BLUE = '#2563eb', WATER = '#bfdbfe',
    RED = '#dc2626', AMBER = '#d97706', WARM_BG = '#fff7ed', WHITE = '#ffffff';

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Lesson figures (Rule 91: size >= 22, margin >= 6, clean geometry) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(26, 86, 348, 72, { ridge: true, tunnel: true, tunnelW: 312 }) +
      D.seedling(96, 82, -24, false) + D.seedling(200, 78, 22, false) + D.seedling(304, 82, -18, false) +
      D.moleCricket(196, 105, 1.1) +
      KL.svg.t(200, 184, 'Ai đào hầm dưới luống cải?', 'Who tunneled under the greens?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.soilBed(18, 56, 204, 70, { ridge: false, tunnel: false }) +
      D.moleCricket(110, 88, 1.5);
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.soilBed(18, 56, 204, 70, { ridge: false, tunnel: true, tunnelW: 112 }) +
      D.moleCricket(116, 75, 1.2) +
      KL.svg.arrow(136, 74, 174, 58, SOIL_DARK, 3) +
      KL.svg.arrow(136, 78, 174, 96, SOIL_DARK, 3);
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, '#f8fafc', '#cbd5e1', 1.4, 12) +
      D.soilBed(18, 58, 204, 68, { ridge: true, tunnel: true, tunnelW: 176 }) +
      KL.svg.arrow(120, 62, 120, 32, AMBER, 3.2) +
      D.seedling(166, 56, 18, false);
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, '#f8fafc', '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai con số thật', 'Two real numbers', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, WARM_BG, AMBER, 2, 10) +
      KL.svg.t(200, 86, 'Thân dài khoảng 3–4 cm', 'Body length ~3–4 cm', { size: 22, weight: 700, fill: AMBER }) +
      D.rect(10, 132, 380, 58, WATER, BLUE, 2, 10) +
      KL.svg.t(200, 154, 'Một đêm có thể đào > 6 m', 'Can dig > 6 m in one night', { size: 22, weight: 700, fill: BLUE });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(18, 72, 168, 74, { ridge: true, tunnel: true, tunnelW: 138 }) +
      D.seedling(64, 68, -12, false) + D.seedling(134, 68, 12, false) +
      D.rect(214, 72, 168, 74, '#a8a29e', '#57534e', 2, 6) +
      D.path('M244,72 L252,96 M318,72 L308,100', '#57534e', 1.8) +
      D.seedling(270, 72, 0, false) + D.seedling(340, 72, 0, false) +
      KL.svg.t(102, 178, 'Cát ẩm, tơi', 'Moist sandy', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(298, 178, 'Sét khô cứng?', 'Hard dry clay?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(28, 52, 172, 92, '#b08968', SOIL_DARK, 2, 6) +
      D.rect(200, 52, 172, 92, '#e6ccb2', SOIL_DARK, 2, 6) +
      D.moleCricket(196, 98, 1.3) +
      KL.svg.t(200, 178, 'Thử chọn đất ẩm cách nào?', 'How to test moist soil choice?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(22, 108, 356, 46, { ridge: false, tunnel: false }) +
      D.moleCricket(132, 102, 0.9) + D.moleCricket(258, 102, 0.9) +
      /* Two simple silhouettes of birds swooping down */
      D.oval(118, 58, 18, 10, '#64748b', INK, -15) + D.dot(134, 52, 6, '#64748b', INK) +
      D.oval(276, 56, 18, 10, WHITE, INK, 15) + D.dot(260, 50, 6, WHITE, INK) +
      KL.svg.t(200, 184, 'Chim theo máy cày làm gì?', 'Why fewer tunnels after plowing?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(26, 86, 348, 66, { ridge: true, tunnel: true, tunnelW: 312 }) +
      D.seedling(104, 82, -26, true) + D.seedling(200, 82, 24, true) + D.seedling(296, 82, -22, true) +
      D.moleCricket(148, 105, 0.9) + D.moleCricket(252, 105, 0.9) +
      KL.svg.t(200, 182, 'Càng nhiều dế cải càng tốt?', 'More crickets better for greens?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(24, 96, 232, 54, WATER, BLUE, 1.8, 6) +
      D.soilBed(24, 118, 232, 32, { ridge: false, tunnel: false }) +
      D.soilBed(256, 70, 120, 80, { ridge: false, tunnel: false }) +
      D.moleCricket(150, 92, 1) +
      KL.svg.t(200, 182, 'Ruộng ngập nước, dế đi đâu?', 'Flooded field: where do they go?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, '#f8fafc', '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 44, '8 con dế', '8 crickets', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 44, '6 m mỗi đêm', '6 m per night', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 126, '4 m: 1 cây', '4 m: 1 plant', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 126, 'Sau 3 đêm', 'After 3 nights', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Mấy cây cải bị bật gốc?', 'How many seedlings uprooted?', { size: 22, weight: 700, fill: BLUE });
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
      ['A', '28%', '15%'],
      ['B', '6%', '80%'],
      ['C', '25%', '65%'],
      ['D', '8%', '20%']
    ];
    var b = D.rect(0, 0, 400, 304, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(14, 12, 372, 60, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 36, 'Mảnh', 'Plot', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(186, 36, 'Độ ẩm', 'Moisture', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(322, 36, 'Cát', 'Sand', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 80 + i * 44;
      b += D.rect(14, y, 372, 38, WHITE, '#cbd5e1', 1.2, 6) +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(186, y + 26, r[1], r[1], { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(322, y + 26, r[2], r[2], { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Mảnh nào dễ có dế trũi?', 'Which plot fits mole crickets?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(18, 86, 168, 64, { ridge: true, tunnel: false }) +
      D.seedling(64, 82, -32, true) + D.seedling(134, 82, 30, true) +
      D.soilBed(214, 86, 168, 64, { ridge: false, tunnel: false }) +
      D.seedling(266, 86, 0, false) + D.seedling(336, 86, 0, false) +
      KL.svg.t(200, 182, 'Luống trái héo, kiểm sao?', 'Left bed wilts: how to check?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.rect(18, 22, 364, 128, '#e2e8f0', SLATE, 1.5, 10) +
      D.path('M112,22 V52 M288,22 V52', LINE, 3) +
      D.dot(112, 68, 18, WHITE, SLATE) +
      D.dot(288, 68, 18, '#fef08a', AMBER) +
      D.soilBed(30, 118, 340, 24, { ridge: false, tunnel: false }) +
      KL.svg.t(200, 182, 'So hai màu đèn ra sao?', 'How to compare both lamps?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    /* Neutral soil cross-section with earthworm and ant, NO spray bottle */
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(28, 72, 344, 78, { ridge: false, tunnel: false }) +
      D.seedling(100, 72, 0, false) + D.seedling(200, 72, 0, false) + D.seedling(300, 72, 0, false) +
      D.path('M76,112 Q102,98 128,112 Q154,126 176,112', '#e11d48', 4, ' stroke-linecap="round"') +
      D.moleCricket(258, 114, 1) +
      KL.svg.t(200, 182, 'Xịt thuốc diệt hết có nên?', 'Should we spray every soil bug?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, '#f8fafc', '#cbd5e1', 1.5, 14) +
      D.soilBed(26, 76, 348, 64, { ridge: true, tunnel: true, tunnelW: 312 }) +
      D.moleCricket(196, 95, 1.2) +
      KL.svg.arrow(218, 94, 260, 78, SOIL_DARK, 3) +
      KL.svg.arrow(218, 98, 260, 114, SOIL_DARK, 3) +
      KL.svg.t(200, 174, 'Xẻng -> Gạt đất -> Gờ đất', 'Spade -> Push -> Ridge', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.moleCricket(44, 38, 1.2);
    } else if (kind === 2) {
      b += D.soilBed(10, 28, 76, 34, { ridge: true, tunnel: true, tunnelW: 54 });
    } else {
      b += D.soilBed(10, 34, 76, 28, { ridge: false, tunnel: false }) + D.seedling(48, 34, 0, false);
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'b8-mole-cricket',
    version: 1,
    subject: 'biology',
    grade: 8,
    minutes: 30,
    title: q('Dế trũi: ai đào hầm dưới luống cải?', 'Mole cricket: who tunnels under the greens?'),
    summary: q('Bài mở rộng sinh học lớp 8 khám phá cách dế trũi đào đường hầm dài dưới luống rau chỉ trong một đêm và cách bảo vệ vườn.',
      'Grade 8 biology extension exploring how a tiny mole cricket digs long tunnels overnight and how to protect a garden.'),
    terms: [
      q('môi trường trong đất', 'soil environment'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('thích nghi', 'adaptation'),
      q('chuỗi thức ăn', 'food chain')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Cùng An Khám Phá Sự Sống', verified: '2026-12-31',
        title: q('Vòng đời dế trũi dưới lòng đất', 'Life cycle of a mole cricket (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=5HS53BPo0aQ'
      },
      {
        kind: 'video', lang: 'en', source: 'Brave Wilderness', verified: '2026-12-31',
        title: q('Dế trũi chui xuống cát nhanh cỡ nào? (tiếng Anh)', 'How fast can a mole cricket dig?'),
        url: 'https://www.youtube.com/watch?v=jaUjamKpW9Q'
      }
    ],
    steps: {
      hook: {
        title: q('Đường gồ ngoằn ngoèo dưới luống cải', 'A winding soil ridge under the greens'),
        scenario: q('Sáng ra bà ngoại ra tưới luống cải mới gieo thì thấy mặt đất nổi lên một đường gồ dài mấy mét, mấy cây cải con dọc đường nghiêng ngả. Bà moi nhẹ, một con dế nâu mập, hai chân trước dẹt như hai cái xẻng liền chui tuột mất. Con dế nhỏ xíu ấy đào hầm kiểu gì?',
          'At dawn Grandma goes to water new cabbage greens and spots a winding raised soil ridge meters long, with young sprouts leaning along it. She scoops gently and a plump brown cricket with shovel-like forelegs vanishes back into the soil. How does such a tiny insect dig that tunnel?'),
        figure: {
          svg: figHook(),
          alt: q('Luống rau cắt ngang có đường gồ trên mặt đất, hầm rỗng bên dưới cùng một con dế trũi và vài cây cải con nghiêng ngả.',
            'Cross-section of a vegetable bed showing a raised ridge, a shallow tunnel with a mole cricket, and leaning seedlings.')
        },
        prompt: q('Theo con, dế trũi tạo ra đường hầm và đường đất gồ trên mặt luống bằng cách nào?',
          'How do you think a mole cricket makes the tunnel and the raised soil ridge on top?'),
        options: [
          { text: q('Nó dùng miệng cắn từng cục đất rồi tha từng chuyến ra đổ ở ngoài bờ ruộng', 'It bites off soil clods with its mouth and carries every load outside the bed') },
          { text: q('Nó dùng hai chân trước như xẻng gạt đất sang hai bên và đội lớp mặt lên', 'It uses shovel-like forelegs to push soil aside and lift the top layer up') },
          { text: q('Nó phun ra một thứ nước làm đất cát tan chảy thành đường rỗng dài dọc luống', 'It sprays a liquid that dissolves sandy soil into a long hollow channel') }
        ],
        answer: 1,
        reveal: q('Dế trũi không tha đất đi đâu cả. Nó dùng hai chân trước to dẹt, có răng cứng gạt đất sang hai bên và đội lớp đất mặt lên, để lại đường gồ dài trên luống. Cùng vào phòng thử đoán xem đường hầm thay đổi thế nào nhé.',
          'A mole cricket does not haul soil away. It pushes soil aside with broad, toothed forelegs and lifts the top layer, leaving a long raised ridge. Let us test what changes its tunnel length.')
      },
      explore: {
        title: q('Phòng thử: đường hầm và dấu hiệu dế trũi', 'Lab: tunnel length and mole cricket clues'),
        intro: q('Trò đầu dùng một luống mẫu giả sử (1 con dế trũi, đất cát ẩm, đêm 27 °C đào 6 m); con đoán mỗi thay đổi làm đường hầm dài hay ngắn hơn. Trò sau đọc sáu đặc điểm thật trên cơ thể và tập tính của dế trũi.',
          'The first game uses a supposed bed (1 mole cricket, moist sand, 27 °C night, 6 m); guess how each change affects tunnel length. The second reads six real mole cricket body and behavior clues.'),
        widget: 'b8-mole-cricket/lab',
        tasks: [
          {
            id: 'b8dt-t1', auto: true,
            text: q('Trò "Đường hầm dài hơn hay ngắn hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Is the tunnel longer or shorter?": get 4 cases right on the first try.')
          },
          {
            id: 'b8dt-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Vì sao con dế nhỏ đào được đường hầm dài?', 'How can a tiny insect dig such a long tunnel?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Con dế trũi thân bầu dục nâu vàng với hai chân trước dẹt như hai cái xẻng.',
                  'A golden-brown oval mole cricket with two broad, flat shovel-like forelegs.'),
                text: q('Dế trũi là côn trùng sống gần như cả đời trong môi trường trong đất, hợp với đời sống đào đất.',
                  'Mole crickets are insects spending nearly all their lives in the soil environment, suited to burrowing.')
              },
              {
                svg: figChain2(),
                alt: q('Hai mũi tên từ hai chân trước dế trũi gạt đất dạt sang hai bên mở ra khe rỗng.',
                  'Two arrows from the mole cricket’s forelegs pushing soil sideways to open a hollow space.'),
                text: q('Nó không tha đất ra ngoài mà dùng hai chân trước có răng cứng gạt đất sang hai bên.',
                  'Instead of hauling soil out, it uses toothed forelegs to push soil sideways.')
              },
              {
                svg: figChain3(),
                alt: q('Đường hầm sát mặt đất đội lớp đất trên thành đường gồ dài dưới các cây cải con.',
                  'A shallow tunnel pushing the surface layer upward into a long ridge under seedlings.'),
                text: q('Thân chui tới đâu, lưng đội lớp đất mặt lên tới đó nên trên mặt luống hiện đường gồ dài.',
                  'As its body moves forward, its back lifts the surface soil, leaving a long raised ridge.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai con số thật: dế trũi dài khoảng 3 đến 4 cm, và một đêm có thể đào hơn 6 m đường hầm.',
              'Two real numbers: mole crickets are about 3 to 4 cm long and can dig over 6 m in one night.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Đường đất gồ là do rễ cây trồi lên', 'Myth 1: The raised ridge is a growing root'),
            text: q('Rễ cây đặc và mọc chậm; đường gồ xuất hiện sau một đêm, moi nhẹ ra thấy ngay đường hầm rỗng bên dưới.',
              'Roots are solid and slow; a ridge appears overnight and gently parting it reveals a hollow tunnel.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Dế trũi là chuột con chui đất', 'Myth 2: A mole cricket is a baby mole'),
            text: q('Dế trũi có sáu chân, vỏ ngoài cứng và râu ở đầu; nó là côn trùng, hoàn toàn không phải loài thú như chuột.',
              'A mole cricket has six legs, a hard outer shell and antennae; it is an insect, not a mammal like a mole.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn khi ra vườn', 'Garden safety'),
            text: q('Không thò tay vô hang hay lỗ lạ trong đất vì có thể gặp rắn, rết. Không đụng thuốc trừ sâu; luôn rửa tay sau khi làm vườn.',
              'Never reach into unknown soil holes that may hide snakes or centipedes. Never touch pesticides, and wash hands after gardening.')
          },
          {
            type: 'check',
            question: {
              id: 'b8dt-c1',
              skill: 'b8-dt-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử hai luống cải kề nhau: luống đất cát ẩm, tơi xốp có năm đường gồ, luống đất sét phơi khô cứng không có đường nào. Vì sao?',
                'Suppose two adjacent cabbage beds differ: the moist, loose sandy bed has five soil ridges, while the baked hard clay bed has none. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Hai luống rau cạnh nhau: bên trái đất cát ẩm có đường gồ, bên phải đất sét khô nứt không có đường gồ.',
                  'Two neighboring beds: moist sandy soil with a tunnel ridge on the left, cracked hard clay on the right.')
              },
              options: [
                {
                  text: q('Vì đất sét khô cứng có màu nhạt hơn nên dế trũi không nhận ra cây cải trồng ở trên', 'Because baked hard clay is much paler in color so mole crickets cannot spot any greens above it'),
                  feedback: q('Dưới hầm tối om, dế có nhìn thấy màu mặt đất không?', 'Down in a dark tunnel, can the cricket see the color of the surface?')
                },
                {
                  text: q('Vì trong luống đất sét khô hoàn toàn không có không khí nên dế không thở được', 'Because dry hard clay has zero air anywhere near it so mole crickets cannot breathe at all'),
                  feedback: q('Đất phơi khô nứt nẻ thì không khí có lọt vô được không? Con nhớ lại dế đi trong đất bằng cách nào?', 'Can air get into dry cracked clay? How does the cricket move through soil?')
                },
                {
                  text: q('Vì dế trũi gạt đất sang bên để đi; đất khô cứng chân không gạt nổi nên nó ở đất ẩm, tơi', 'Because it pushes soil aside to dig; hard dry soil resists its legs so it stays in loose moist soil'),
                  correct: true,
                  feedback: q('Cách đào bằng đôi chân xẻng đòi hỏi đất đủ ẩm và tơi để gạt dạt sang hai bên.', 'Pushing soil sideways with spade forelegs requires moist, loose soil that gives way.')
                },
                {
                  text: q('Vì cây cải trồng trên đất sét khô cứng không mọc rễ xuống đất nên dế không có gì ăn', 'Because cabbage seedlings grown in hard dry clay grow no roots at all for mole crickets to eat'),
                  feedback: q('Cải ở luống ấy vẫn sống, vậy nó có rễ không? Hai luống còn khác nhau điều gì?', 'The greens there are alive, so do they have roots? What else differs between the beds?')
                }
              ],
              explain: q('Dế trũi đào bằng cách gạt đất sang hai bên và đội lớp mặt lên. Đất sét phơi khô quá cứng khiến chân không gạt nổi, nên nó chọn nơi đất ẩm và tơi xốp.',
                'Mole crickets dig by pushing soil aside and lifting the surface. Baked dry clay is too hard for their forelegs to part, so they stay in moist, loose soil.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8dt-c2',
              skill: 'b8-dt-act',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử nhóm con muốn biết dế trũi có chọn chỗ đất ẩm hơn không. Cách thử nào đáng tin nhất?',
                'Suppose your group wants to check whether mole crickets choose moister soil. Which test is most reliable?'),
              figure: {
                svg: figC2(),
                alt: q('Hộp dài chia đôi gồm nửa cát ẩm và nửa cát hơi khô, một con dế trũi đặt ở ranh giữa.',
                  'A long box split into moist sand and slightly dry sand with a mole cricket placed at the center.')
              },
              options: [
                {
                  text: q('Hộp dài nửa cát ẩm, nửa cát hơi khô, cùng loại cát, cùng tối, thả từng con ở giữa, sáng ghi vị trí, lặp nhiều con và đổi bên', 'Long box half moist sand and half drier sand, same sand, dark, release each cricket at center, log morning side, repeat and swap sides'),
                  correct: true,
                  feedback: q('Chỉ đổi độ ẩm, giữ giống loại cát và độ tối, lặp nhiều con và đổi bên giúp tránh sai lệch do thói quen một phía.', 'Varying only moisture while keeping sand and darkness equal, repeating and swapping sides makes a fair test.')
                },
                {
                  text: q('Thả một con dế trũi vào hộp đựng toàn cát ẩm rồi quan sát suốt sáng xem nó có chịu ở yên trong đó hay không', 'Release one mole cricket into a box filled completely with moist sand and watch all morning to see if it stays put inside'),
                  feedback: q('Con dế có chỗ nào khác để chọn không? Vậy nó ở yên thì nói lên được điều gì?', 'Did the cricket have anywhere else to choose? So what does staying put tell you?')
                },
                {
                  text: q('Làm hộp hai nửa nhưng đặt nửa cát ẩm trong góc tối còn nửa cát khô dưới ánh đèn sáng để dễ quan sát dế bò sang đâu', 'Split the box in two, keeping the moist half in a dark corner and the dry half under a bright lamp so you can watch easily'),
                  feedback: q('Hai nửa hộp khác nhau mấy thứ? Nếu dế qua một nửa thì con biết là vì thứ nào không?', 'How many things differ between the halves? If it picks one, can you tell why?')
                },
                {
                  text: q('Đem sổ đi hỏi bà ngoại và mấy bác hàng xóm xem mọi người thường bắt gặp dế trũi ở chỗ đất nào trong vườn nhà', 'Bring a notebook to ask Grandma and several neighbors which garden spots they usually see mole crickets in most often'),
                  feedback: q('Lời kể cho con một ý để đoán. Muốn kiểm ý ấy thì con cần đếm và so cái gì?', 'Stories give you an idea to test. What would you count and compare to check it?')
                }
              ],
              explain: q('Thí nghiệm chọn chỗ cần đặt cùng loại cát và cùng điều kiện tối ở hai nửa, chỉ khác độ ẩm. Thả từng con ở giữa, lặp lại nhiều con và đổi vị trí hai nửa giúp kết quả khách quan.',
                'A fair choice test keeps sand type and darkness identical across both halves, varying only moisture. Releasing crickets at the center, repeating, and swapping sides ensures a fair result.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập dưới luống rau', 'Practice in the garden bed'),
        questions: [
          {
            id: 'b8dt-p1',
            skill: 'b8-dt-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử sáng cày xong ruộng, đàn sáo và cò đáp xuống đi sau máy cày; tuần sau số đường gồ mới ít hẳn. Vì sao?',
              'Suppose after morning plowing, flocks of mynas and egrets walk behind the plow, and the next week far fewer new ridges appear. Why?'),
            figure: {
              svg: figP1(),
              alt: q('Hai con chim đáp xuống mảnh ruộng vừa cày có vài con dế trũi lộ lên mặt đất.',
                'Two birds landing on freshly plowed soil where mole crickets are exposed on the surface.')
            },
            options: [
              {
                text: q('Vì tiếng kêu của đàn sáo và cò quá ồn ào làm các con dế trũi sợ hãi tự bò sang ruộng khác ở xa', 'Because the loud calls of mynas and egrets frighten all the mole crickets into crawling away to distant fields'),
                feedback: q('Nếu chỉ sợ tiếng ồn, sao đàn chim cứ đi sát sau lưỡi cày? Chúng tìm gì ở đó?', 'If noise were all, why do the birds follow right behind the plow? What are they after?')
              },
              {
                text: q('Vì cày lật đất làm dế trũi lộ ra, đàn chim là vật ăn thịt bắt bớt con mồi nên mật độ dế giảm', 'Because plowing exposes mole crickets and the birds act as predators, eating prey and lowering cricket numbers'),
                correct: true,
                feedback: q('Trong chuỗi thức ăn đồng ruộng, chim ăn sâu bọ là vật ăn thịt giúp kìm bớt quần thể dế trũi.', 'In the field food chain, insect-eating birds are predators that reduce the mole cricket population.')
              },
              {
                text: q('Vì lưỡi máy cày ép hết đất ruộng xuống thật chặt như bê tông nên dế trũi không còn thở được bên dưới', 'Because plow blades pack the field soil down as solid as concrete so mole crickets cannot breathe underground'),
                feedback: q('Đất sau khi cày thì tơi ra hay nén chặt lại? Con từng thấy ruộng mới cày chưa?', 'Is soil looser or tighter after plowing? Have you seen a freshly plowed field?')
              },
              {
                text: q('Vì phân chim rơi xuống mặt đất làm hạt cải nảy mầm nhanh gấp đôi nên dế không kịp đào hầm', 'Because bird droppings make cabbage seeds sprout twice as fast so mole crickets run out of time to dig'),
                feedback: q('Đề hỏi về đường gồ của dế. Hạt cải nảy mầm mau hay chậm có cản được chân dế không?', 'The question is about cricket ridges. Would faster sprouting stop a cricket from digging?')
              }
            ],
            explain: q('Khi máy cày lật đất, nhiều dế trũi bị đưa lên mặt ruộng. Đàn sáo và cò là vật ăn thịt trong chuỗi thức ăn, bắt ăn bớt con mồi nên tuần sau số đường gồ mới giảm hẳn.',
              'Plowing turns mole crickets up to the surface. Mynas and egrets act as predators in the food chain, eating many prey so far fewer new tunnels appear the next week.')
          },
          {
            id: 'b8dt-p2',
            skill: 'b8-dt-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Bảo nói: "Dế trũi đào cho đất tơi, nên luống cải con càng nhiều dế trũi thì cải càng tốt." Nhận xét nào đúng?',
              'Bao says: "Mole crickets loosen the soil, so the more mole crickets in a seedling bed, the better the greens grow." Which response is right?'),
            figure: {
              svg: figP2(),
              alt: q('Luống cải có đường hầm sát mặt với hai con dế trũi bên dưới khiến ba cây cải con nghiêng ngả, đứt rễ.',
                'A seedling bed with a shallow tunnel and two mole crickets underneath, leaving three seedlings leaning with cut roots.')
            },
            options: [
              {
                text: q('Bạn Bảo nói đúng, vì đất càng nhiều đường hầm rỗng thì rễ cây cải con càng dễ hút nước và mau lớn hơn', 'Bao is right, because the more hollow tunnels there are in soil, the easier young roots absorb water and grow fast'),
                feedback: q('Rễ cây con cần bám chặt vào hạt đất ẩm; nếu đất bên dưới bị khoét hổng và rễ bị cắn thì cây có hút nước được không?', 'Young roots must stay pressed against moist soil; can they absorb water if cut or left hanging in air?')
              },
              {
                text: q('Bạn Bảo nói đúng một nửa, vì dế trũi chỉ đào hầm ở sâu dưới đất chứ không hề đi lên gần lớp rễ cải con', 'Bao is half right, because mole crickets only dig deep underground and never come near shallow seedling roots'),
                feedback: q('Đường gồ nổi ngay trên mặt luống, vậy hầm nằm sâu hay nông? Rễ cải con nằm ở đâu?', 'The ridge shows on the surface, so is the tunnel deep or shallow? Where are seedling roots?')
              },
              {
                text: q('Bạn Bảo nói sai, vì dế trũi không hề làm đất tơi mà chỉ nén đất xung quanh thành cục cứng như đá', 'Bao is wrong, because mole crickets never loosen soil at all and only pack every grain into rock-hard clods'),
                feedback: q('Moi đường gồ ra thấy đất rỗng hay cứng như đá? Vậy phần nào trong lời Bảo mới sai?', 'Is the soil under a ridge hollow or rock-hard? So which part of the claim is wrong?')
              },
              {
                text: q('Bạn Bảo nói sai: đường hầm có làm đất thoáng, nhưng nhiều con thì rễ bị đứt, gốc hổng nên cây khô chết', 'Bao is wrong: tunnels aerate soil, yet too many crickets cut roots and leave bases hollow so seedlings dry out'),
                correct: true,
                feedback: q('Với luống cải con rễ nông, quá nhiều dế trũi vừa cắn rễ vừa làm bật gốc khiến cây héo chết.', 'For shallow-rooted seedlings, too many mole crickets cut roots and uproot bases so plants wilt and die.')
              }
            ],
            explain: q('Dù đường hầm giúp đất thoáng hơn, mật độ dế trũi cao trên luống cải con sẽ ăn rễ non và đội hổng gốc cây. Rễ bị đứt hoặc treo trong khe rỗng không hút được nước nên cây khô và chết.',
              'Although tunnels can aerate soil, many mole crickets in a seedling bed chew roots and lift bases into hollow air gaps, causing seedlings to dry out and die.')
          },
          {
            id: 'b8dt-p3',
            skill: 'b8-dt-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử người ta cho nước ngập xăm xắp cả đám ruộng một đêm. Sáng ra thường thấy dế trũi ở đâu nhiều nhất và vì sao?',
              'Suppose a field is flooded ankle-deep with water overnight. By morning, where are mole crickets mostly found, and why?'),
            figure: {
              svg: figP3(),
              alt: q('Mảnh ruộng bên trái ngập nước xanh nhạt sát mặt đất, bên phải là bờ đất cao hơn.',
                'A field flooded with light-blue water on the left next to a higher earthen bank on the right.')
            },
            options: [
              {
                text: q('Trên bờ ruộng và chỗ đất cao, vì hầm đầy nước nên chúng bơi và bò lên nơi ẩm mà không ngập', 'On field banks and high ground, since flooded tunnels force them to swim and crawl to moist unflooded soil'),
                correct: true,
                feedback: q('Nước lấp đầy hầm làm thiếu không khí, buộc dế trũi rời hầm ngập để tìm bờ đất cao ráo hơn.', 'Water fills tunnels and cuts off air, driving mole crickets onto higher moist banks.')
              },
              {
                text: q('Dưới đáy hầm sâu giữa ruộng, vì dế trũi có mang giống cá nên thích sống hẳn trong nước ngập', 'Deep in tunnels at the flooded field center, because mole crickets have gills like fish and prefer standing water'),
                feedback: q('Dế trũi là cá hay là côn trùng? Nó thở bằng gì?', 'Is a mole cricket a fish or an insect? What does it breathe?')
              },
              {
                text: q('Bám kín trên ngọn cây cao ven đường, vì nước ngập làm chúng biến đổi thành loài sống trên cành cây', 'Clinging high up in roadside treetops, because overnight flooding turns them into tree-dwelling insects'),
                feedback: q('Chân trước như cái xẻng hợp với việc leo cành hay việc khác? Gần đó còn chỗ nào dễ tới hơn?', 'Do spade-like forelegs suit climbing or something else? Is there an easier place nearby?')
              },
              {
                text: q('Nổi yên giữa mặt nước suốt ngày hôm sau, vì chúng không thể bò lên bờ đất cao bên cạnh ruộng', 'Floating motionless in the middle of the flooded field all next day because they cannot climb onto earthen banks'),
                feedback: q('Dế có chân, có biết bơi chút ít. Nó sẽ nằm yên giữa nước cả ngày sao?', 'It has legs and can swim a little. Would it just float there all day?')
              }
            ],
            explain: q('Khi ruộng ngập nước, các đường hầm đầy nước làm dế trũi thiếu không khí. Chúng bơi và bò lên bờ ruộng hoặc mô đất cao, nơi đất vẫn ẩm nhưng không bị ngập.',
              'When water floods the tunnels, mole crickets lose air space and swim or crawl up onto field banks and high spots that stay moist without flooding.')
          },
          {
            id: 'b8dt-p4',
            skill: 'b8-dt-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử luống cải có 8 con dế trũi, mỗi con mỗi đêm đào 6 m; cứ 4 m đường hầm thì bật gốc 1 cây cải con. Sau 3 đêm có bao nhiêu cây bị bật gốc?',
              'Suppose a bed has 8 mole crickets, each digging 6 m per night, and every 4 m of tunnel uproots 1 seedling. After 3 nights, how many seedlings are uprooted?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: 8 con dế trũi, 6 m mỗi đêm, 4 m bật 1 cây, sau 3 đêm.',
                'Four data tiles: 8 crickets, 6 m per night, 4 m per plant, after 3 nights.')
            },
            unit: q('cây', 'seedlings'),
            answer: 36,
            tolerance: 0,
            commonErrors: [
              {
                value: 12,
                feedback: q('Đây là số cây của mấy đêm? Đề hỏi mấy đêm?', 'How many nights does this number cover? How many does the question ask for?')
              },
              {
                value: 144,
                feedback: q('Con số này là mét đường hầm hay số cây? Mỗi cây ứng với mấy mét?', 'Is this meters of tunnel or seedlings? How many meters go with each seedling?')
              },
              {
                value: 576,
                feedback: q('Số cây lại nhiều hơn số mét hầm sao? Con xem lại 4 m ứng với mấy cây?', 'Could there be more seedlings than meters of tunnel? How many seedlings go with 4 m?')
              }
            ],
            hint: q('Con thử tìm: cả đàn đào được bao nhiêu mét hầm trong những đêm ấy?', 'Try this first: how many meters does the whole group dig over those nights?'),
            wrongFeedback: q('Con đã tính đủ số con dế và số đêm chưa? Rồi mỗi cây ứng với mấy mét hầm?', 'Did you count all the crickets and all the nights? And how many meters go with each seedling?'),
            explain: q('Tổng chiều dài đường hầm sau 3 đêm là 8 × 6 × 3 = 144 m. Số cây cải con bị bật gốc là 144 : 4 = 36 cây.',
              'Total tunnel length after 3 nights is 8 × 6 × 3 = 144 m. The number of uprooted seedlings is 144 / 4 = 36 seedlings.')
          },
          {
            id: 'b8dt-p5',
            skill: 'b8-dt-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Xếp năm chặng của một nhát đào dế trũi theo đúng thứ tự từ lúc bắt đầu tới khi mặt luống nổi gờ.',
              'Put these five stages of one digging stroke in order from the start to the soil ridge appearing.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Hai chân trước to dẹt cắm vào lớp đất ẩm', 'The two broad forelegs dig into the moist soil') },
              { text: q('Chân gạt đất dạt sang hai bên mở khe trống', 'The forelegs push soil sideways to open a gap') },
              { text: q('Thân tròn chui tiến vào khe đất vừa mở', 'The rounded body slips forward into the new gap') },
              { text: q('Lưng con dế đội lớp đất mặt phía trên lên', 'The cricket’s back lifts the top soil layer upward') },
              { text: q('Trên mặt luống cải hiện ra một đường đất gồ', 'A raised soil ridge appears along the bed surface') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Dế trũi cắm hai chân trước vào đất, gạt đất sang hai bên mở khe, chui thân vào khe rồi dùng lưng đội lớp đất mặt lên, để lại đường gồ trên luống.',
              'The mole cricket digs its forelegs in, pushes soil sideways to open a gap, slips its body in, and lifts the top layer with its back, forming a surface ridge.')
          },
          {
            id: 'b8dt-p6',
            skill: 'b8-dt-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bốn mảnh đất có độ ẩm 6 tới 28%, cát 15 tới 80% (như bảng). Mảnh dễ có dế trũi cần ẩm ít nhất 20% và cát ít nhất 50%. Chọn mảnh nào?',
              'Suppose four soil plots range from 6 to 28% moisture and 15 to 80% sand (see table). A plot likely to hold mole crickets needs at least 20% moisture and at least 50% sand. Which plot fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn mảnh đất A, B, C, D với hai cột Độ ẩm và Phần cát trong đất.',
                'Table of four soil plots A, B, C and D with Moisture and Sand percentage columns.')
            },
            options: [
              {
                text: q('Mảnh A, vì độ ẩm 28% là ẩm nhất trong cả bốn mảnh đất ở bảng', 'Plot A, because 28% moisture is the wettest among all four soil plots in the table'),
                feedback: q('Mảnh A ẩm thật, còn phần cát thì sao so với yêu cầu?', 'Plot A is moist, but how does its sand compare with the limit?')
              },
              {
                text: q('Mảnh B, vì tỉ lệ cát 80% rất tơi xốp và cao nhất trong bảng số liệu', 'Plot B, because 80% sand is very loose and the highest sand share in the data table'),
                feedback: q('Mảnh B nhiều cát thật, còn độ ẩm thì sao so với yêu cầu?', 'Plot B is sandy, but how does its moisture compare with the limit?')
              },
              {
                text: q('Mảnh C, vì độ ẩm 25% đạt ít nhất 20% và cát 65% đạt ít nhất 50%', 'Plot C, because 25% moisture is at least 20% and 65% sand is at least 50%'),
                correct: true,
                feedback: q('Mảnh C đáp ứng đồng thời cả hai ngưỡng: độ ẩm trên 20% và phần cát trên 50%.', 'Plot C meets both thresholds at once: moisture above 20% and sand above 50%.')
              },
              {
                text: q('Mảnh D, vì hai con số 8% và 20% vừa phải nên đất dễ giữ dáng đường hầm', 'Plot D, because 8% moisture and 20% sand are moderate so tunnels keep their shape'),
                feedback: q('Con so 8% với 20% và 20% với 50% thử xem?', 'Try comparing 8% with 20%, and 20% with 50%?')
              }
            ],
            explain: q('Đối chiếu hai điều kiện: chỉ mảnh A (28%) và C (25%) có độ ẩm ít nhất 20%, nhưng mảnh A chỉ có 15% cát. Vậy chỉ mảnh C (25% ẩm, 65% cát) thoả cả hai yêu cầu.',
              'Checking both rules: only A (28%) and C (25%) reach at least 20% moisture, and A has only 15% sand. Only Plot C (25% moisture, 65% sand) meets both.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng vào khu vườn ở nhà', 'Apply it to a real garden'),
        intro: q('Ba tình huống giả sử dưới đây giúp con tìm nguyên nhân cây héo, so sánh hai loại đèn ban đêm và bảo vệ cân bằng tự nhiên trong vườn.',
          'These three supposed garden situations ask you to check wilting plants, compare night lamps fairly and protect natural balance.'),
        questions: [
          {
            id: 'b8dt-a1',
            skill: 'b8-dt-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai luống cải cùng ngày gieo, cùng nước tưới: luống trái nhiều cây héo dù đất ướt và có đường gồ, luống phải tươi. Nghi gì và kiểm sao?',
              'Suppose two cabbage beds sown and watered together differ: the left bed wilts despite wet soil and has ridges, while the right stays fresh. What do you suspect, and how to check?'),
            figure: {
              svg: figA1(),
              alt: q('Hai luống cải: luống trái có đường gồ và cây héo nghiêng, luống phải đất phẳng và cây tươi đứng thẳng.',
                'Two cabbage beds: left has a soil ridge and wilting sprouts, right is flat with healthy upright sprouts.')
            },
            options: [
              {
                text: q('Nghi thiếu nắng ở luống trái; chỉ cần tưới thêm gấp đôi nước suốt ba ngày xem cây có tự tươi lại hay không', 'Suspect lack of sun on the left bed; simply water that bed twice as much for three full days to see if seedlings perk up'),
                feedback: q('Đất luống trái đang ướt hay khô? Vậy tưới thêm có giúp con tìm ra nguyên nhân không?', 'Is the left bed wet or dry already? So would more water reveal the cause?')
              },
              {
                text: q('Nghi hạt giống luống trái bị mốc sẵn; chỉ cần nhổ bỏ cả luống rồi gieo giống rau khác không cần kiểm tra rễ', 'Suspect moldy seeds in the left bed; just pull out the whole bed and sow another crop without checking roots'),
                feedback: q('Nhổ bỏ hết rồi thì con còn gì để xem mà biết nguyên nhân?', 'Once everything is cleared, what is left to show you the cause?')
              },
              {
                text: q('Nghi đất luống trái quá nóng vào buổi trưa; chỉ cần đo nhiệt độ không khí cách mặt đất một mét là đủ kết luận', 'Suspect the left soil gets too hot at noon; just measuring air temperature one meter above the bed proves it'),
                feedback: q('Hai luống cùng vườn thì buổi trưa nóng khác nhau không? Dấu nào chỉ luống trái mới có?', 'In one garden, would noon heat differ between beds? Which sign appears only on the left?')
              },
              {
                text: q('Nghi dế trũi cắt rễ; nhổ một cây héo coi rễ có đứt không và chôn li nhựa trơn ngang mặt đất hai luống, sáng đếm dế', 'Suspect mole crickets cut roots; pull one wilted plant to check roots and sink smooth cups flush in both beds to count crickets'),
                correct: true,
                feedback: q('Kiểm tra rễ bị đứt kết hợp bẫy li trơn ở cả hai luống cho bằng chứng trực tiếp về thủ phạm dưới đất.', 'Checking cut roots plus flush cup traps in both beds gives direct evidence of what is in the soil.')
              }
            ],
            explain: q('Đất còn ướt mà cây héo dọc theo đường gồ gợi ý rễ bị dế trũi cắt đứt. Nhổ một cây héo kiểm tra rễ và chôn li nhựa trơn ngang mặt đất ở cả hai luống để đếm dế sáng hôm sau sẽ kiểm chứng rõ.',
              'Wilting plants along a soil ridge in wet soil point to root damage by mole crickets. Checking a wilted plant’s roots and setting flush smooth cups in both beds confirms the cause.')
          },
          {
            id: 'b8dt-a2',
            skill: 'b8-dt-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết đèn trắng hay đèn vàng làm dế trũi bay tới nhiều hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether white light or yellow light attracts more flying mole crickets. Which test is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Hai bóng đèn trắng và vàng treo ngang cao trên cùng một khu ruộng vào ban đêm.',
                'A white lamp and a yellow lamp hung at equal height above the same field at night.')
            },
            options: [
              {
                text: q('Bật đèn trắng ở giữa đồng ruộng rộng còn đèn vàng bật trong sân nhà kín cổng rồi đếm số con bay tới sau một tiếng', 'Turn on the white lamp in an open field and the yellow lamp in a walled courtyard, then count arrivals after one hour'),
                feedback: q('Giữa đồng và sân nhà kín cổng, nơi nào sẵn nhiều dế hơn? Vậy còn so được màu đèn không?', 'Which place already has more crickets, the field or a closed yard? Is lamp color still a fair test?')
              },
              {
                text: q('Hai đèn cùng công suất, cùng độ cao, cùng giờ, treo xa nhau trong cùng khu ruộng, đổi chỗ mỗi đêm và đếm nhiều đêm', 'Two lamps of equal wattage, height and hours hung apart in the same field, swapping spots each night over several nights'),
                correct: true,
                feedback: q('Giữ giống công suất, độ cao, giờ bật, tách đủ xa và đổi chỗ qua nhiều đêm loại bỏ sai lệch do vị trí.', 'Matching wattage, height and hours while spacing them apart and swapping spots over several nights ensures a fair test.')
              },
              {
                text: q('Dùng bóng đèn trắng thật sáng công suất lớn hơn bóng đèn vàng gấp đôi rồi treo sát cạnh nhau ở cùng một gốc cây', 'Use a bright white bulb with double the wattage of the yellow bulb and hang them right next to each other on one tree'),
                feedback: q('Hai đèn khác nhau mấy thứ? Treo sát nhau thì dế bay tới vì đèn nào?', 'How many things differ between the lamps? Hung together, which one drew the crickets?')
              },
              {
                text: q('Bật đèn trắng vào đêm trời ấm lặng gió, còn đèn vàng bật vào đêm sau lúc trời mưa to gió lớn rồi so kết quả hai đêm', 'Run the white lamp on a warm calm night and the yellow lamp the next night during heavy rain and wind, then compare'),
                feedback: q('Hai đêm ấy khác nhau điều gì ngoài màu đèn? Dế có bay giống nhau khi mưa to không?', 'What differs between the nights besides lamp color? Do crickets fly the same in heavy rain?')
              }
            ],
            explain: q('Muốn so công bằng hai màu đèn, phải giữ giống công suất, độ cao và giờ bật trong cùng khu ruộng, treo đủ xa để ánh sáng không chồng lấn, đổi chỗ hai đèn qua mỗi đêm và đếm nhiều đêm.',
              'To compare lamp colors fairly, match wattage, height and hours in the same field, hang them apart so light does not overlap, swap positions each night, and count across several nights.')
          },
          {
            id: 'b8dt-a3',
            skill: 'b8-dt-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ nói: "Xịt thuốc thiệt nhiều cho chết hết mọi con dưới đất là khoẻ!" Con sẽ trả lời em thế nào?',
              'Your younger sibling says: "Let us spray lots of pesticide to wipe out every bug in the soil!" What would you say?'),
            figure: {
              svg: figA3(),
              alt: q('Luống đất cắt ngang có giun đất, dế trũi và các cây cải con để hỏi có nên diệt hết mọi sinh vật dưới đất không.',
                'Cross-section of garden soil showing an earthworm, a mole cricket and seedlings asking whether to wipe out all soil life.')
            },
            points: [
              q('Không nên: thuốc giết luôn giun đất, kiến và những con ăn sâu có ích', 'Do not spray: it also kills helpful earthworms, ants and pest-eaters'),
              q('Dùng cách an toàn hơn: đặt li bẫy, cày phơi đất, để chim tới bắt', 'Use safer ways: cup traps, turning soil to dry, letting birds hunt'),
              q('Thuốc trừ sâu là việc của người lớn, trẻ em tuyệt đối không đụng', 'Pesticides are for adults only; children must never handle them')
            ],
            model: q('Không nên xịt thuốc tràn lan đâu em, vì thuốc sẽ giết luôn giun đất, kiến và các loài ăn sâu có ích, làm mất cân bằng tự nhiên. Mình có thể đặt li bẫy, cày phơi đất và để chim tới bắt; còn thuốc trừ sâu là việc của người lớn, mình không đụng.',
              'We should not spray heavily because pesticides also kill helpful earthworms, ants and pest-eaters, hurting natural balance. Safer steps are cup traps, turning the soil and letting birds hunt; pesticides are for adults only and kids never touch them.'),
            explain: q('Xịt thuốc mạnh diệt luôn sinh vật có ích như giun đất và thiên địch, phá vỡ cân bằng tự nhiên. Nên ưu tiên đặt li bẫy, cày phơi đất, để chim tới bắt, và trẻ em không bao giờ đụng thuốc trừ sâu.',
              'Heavy spraying kills helpful soil life like earthworms and predators, upsetting natural balance. Cup traps, turning soil and birds are safer, and kids never touch pesticides.')
          }
        ],
        mission: q('Thử ở nhà: chuẩn bị một khay cát ẩm và một khay đất khô nén chặt. Khép hai ngón tay lại như cái xẻng, gạt mỗi khay 10 lần rồi đo chiều dài đường rãnh ở mỗi khay. Rửa tay sạch sau khi làm, rồi viết 2 câu nối kết quả đó với đường gồ trên luống cải của bà ngoại.',
          'Home check: prepare one tray of moist sand and one tray of packed dry soil. Press two fingers together like a shovel, push through each tray 10 times, and measure each groove’s length. Wash your hands well, then write 2 sentences linking your result to Grandma’s cabbage bed.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'b8dt-r1',
            front: q('Dế trũi thường dài khoảng bao nhiêu và một đêm có thể đào xa cỡ nào?', 'About how long is a mole cricket, and how far can it dig in one night?'),
            back: q('Thân dài khoảng 3–4 cm; một số loài có thể đào hơn 6 m đường hầm trong một đêm.', 'About 3–4 cm long; some species can tunnel over 6 m in a single night.')
          },
          {
            id: 'b8dt-r2',
            front: q('Vì sao dế trũi không cần tha đất đi mà vẫn tạo ra đường hầm dưới luống rau?', 'How does a mole cricket make a tunnel without hauling soil away?'),
            back: q('Nó dùng hai chân trước to dẹt gạt đất sang hai bên và dùng lưng đội lớp đất mặt lên.', 'It pushes soil sideways with broad spade forelegs and lifts the top layer with its back.')
          },
          {
            id: 'b8dt-r3',
            front: q('Làm sao nhận nhanh dế trũi là côn trùng chứ không phải chuột con?', 'How can you quickly tell a mole cricket is an insect, not a baby mole?'),
            back: q('Nó có sáu chân, vỏ ngoài cứng và râu ở đầu — đặc điểm của côn trùng.', 'It has six legs, a hard outer shell and antennae — clear insect features.')
          },
          {
            id: 'b8dt-r4',
            front: q('Phần ngực trước cứng và tròn của dế trũi có ích gì khi sống dưới đất?', 'How does a mole cricket’s hard rounded front thorax help underground?'),
            back: q('Nó che chắn cho đầu và giúp thân ủi đất trơn tru như mũi xe ủi.', 'It shields the head and helps the body push smoothly through soil like a bulldozer.')
          },
          {
            id: 'b8dt-r5',
            front: q('Vì sao không nên xịt thuốc trừ sâu tràn lan diệt sạch mọi sinh vật dưới đất?', 'Why should we avoid spraying pesticides to wipe out all soil life?'),
            back: q('Thuốc giết luôn giun đất và loài ăn sâu có ích, làm mất cân bằng tự nhiên.', 'Pesticides also kill helpful earthworms and pest-eaters, disrupting natural balance.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Dế trũi dùng hai chân xẻng gạt đất sang hai bên tạo đường hầm và đường gồ dài.',
            'A mole cricket pushing soil aside with spade forelegs to leave a tunnel and raised ridge.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Con dế trũi với hai chân trước to dẹt có răng cứng.', 'A mole cricket with broad flat toothed forelegs.'),
            text: q('Dế trũi là côn trùng có đôi chân trước như xẻng, hợp đào đất.', 'Mole crickets are insects with shovel-like forelegs suited to digging.')
          },
          {
            svg: figKey(2),
            alt: q('Đường hầm sát mặt đất đội lớp trên thành đường gồ.', 'A shallow tunnel pushing the surface into a raised ridge.'),
            text: q('Nó gạt đất sang bên và đội lớp mặt, tạo đường gồ dài.', 'It pushes soil aside and lifts the top into a long ridge.')
          },
          {
            svg: figKey(3),
            alt: q('Luống đất khoẻ mạnh với cây cải con đứng thẳng.', 'A healthy garden bed with upright cabbage seedlings.'),
            text: q('Giữ cân bằng tự nhiên trong vườn bằng bẫy an toàn, không đụng thuốc.', 'Keep garden balance with safe traps and never touch pesticides.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecological-factors',
            note: q('Ôn lại môi trường sống và các nhân tố sinh thái ở lớp 8.', 'Review habitats and ecological factors in Grade 8.')
          },
          {
            lesson: 'b8-ecosystem',
            note: q('Ôn lại chuỗi thức ăn và cân bằng tự nhiên trong hệ sinh thái.', 'Review food chains and natural balance in ecosystems.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);

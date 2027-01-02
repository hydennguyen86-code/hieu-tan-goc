/* Lesson b8-hornbill-tree v1 — Grade 8 extension: why a mother great hornbill seals herself in a tree hollow.
 * Sources consulted (read 2026-12-31, [trích]):
 * - Thailand Hornbill Project, hornbill.or.th/about-hornbills/hornbill-species/great-hornbill/ [trích]
 * - Avian Conservation and Ecology (2022), ace-eco.org/vol17/iss2/art47/ [trích]
 * - BirdLife International, datazone.birdlife.org/species/factsheet/great-hornbill-buceros-bicornis [trích]
 * - India GPS tracking study (2019), zenodo.org/records/5012380 [trích]
 * - Safety: NHS head injury & concussion, nhs.uk/conditions/head-injury-and-concussion/ [trích]; 115/113 (QĐ 1166/QĐ-TTg)
 * Real numbers: slit ~20 x 5 cm; incubation 38-40 days; nesting ~4 months (102-144 days); figs ~57% of diet mass in Thailand.
 * All other numbers in games and questions are giả sử (assumed) for grade 8 reasoning.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|ngày|tháng|năm|lượt|trái|giây|lần|câu|viên|khu|thùng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|days|months|years|trips|figs|s|times|boxes|areas)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, correct, fvi, fen) { return { text: q(vi, en), correct: !!correct, feedback: q(fvi, fen) }; }
  function wrap(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }
  function fig(svg, altVi, altEn, capVi, capEn) {
    var o = { svg: svg, alt: q(altVi, altEn) };
    if (capVi) o.caption = q(capVi, capEn);
    return o;
  }

  var INK = '#0f172a', LINE = '#334155', TRUNK = '#78350f', HOLLOW = '#451a03',
    SEAL = '#d6b88c', LEAF = '#16a34a', FIG = '#9d174d', BEAK = '#facc15', CASQUE = '#f97316',
    BODY = '#1e293b', NECK = '#fef08a', PUSH = '#dc2626', OK = '#15803d';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function hornbill(x, y, scale, flip) {
    scale = scale || 1;
    var sx = flip ? -scale : scale;
    var s = '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + scale + ')">';
    s += '<ellipse cx="0" cy="0" rx="20" ry="12" fill="' + BODY + '"/>';
    s += '<path d="M-8,-2 L9,-2 L5,4 L-6,4 Z" fill="#ffffff"/>';
    s += '<rect x="-34" y="-3" width="16" height="7" rx="2" fill="#ffffff" stroke="' + BODY + '" stroke-width="1"/>';
    s += '<rect x="-27" y="-3" width="4" height="7" fill="' + BODY + '"/>';
    s += '<circle cx="15" cy="-9" r="7.5" fill="' + NECK + '"/>';
    s += '<path d="M20,-12 Q36,-9 38,1 Q29,0 20,-4 Z" fill="' + BEAK + '" stroke="' + INK + '" stroke-width="1"/>';
    s += '<path d="M19,-17 L32,-16 L30,-11 L19,-12 Z" fill="' + CASQUE + '"/>';
    s += '</g>';
    return s;
  }

  /* ---------- lesson figures ---------- */
  var figHook = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(46, 56, 98, 144, TRUNK, null, 0, 8) +
    rect(82, 82, 46, 86, HOLLOW, null, 0, 8) +
    rect(82, 82, 34, 86, SEAL, null, 0, 2) +
    '<path d="M118,124 L144,119 L142,130 Z" fill="' + BEAK + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<circle cx="158" cy="124" r="6" fill="' + FIG + '"/>' +
    hornbill(216, 126, 1.05, true) +
    S.t(200, 24, 'Mỏ thò ra từ hốc kín?', 'Beak in a sealed tree?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 226, 'Trát kín để làm gì?', 'Sealed for what?', { size: 22, weight: 800, fill: INK })
  ), 'Thân cây to có vách trát nâu nhạt chừa một khe đứng, mỏ chim mẹ thò ra nhận trái sung đỏ tím từ chim bố đậu ngoài, kèm dấu hỏi.',
    'A large trunk with a sealed wall leaving a narrow vertical slit; the mother’s beak reaches out for a purple-red fig from the father outside, with a question mark.');

  var figHollow = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    '<ellipse cx="200" cy="76" rx="130" ry="26" fill="' + LEAF + '"/>' +
    rect(144, 84, 112, 112, TRUNK, null, 0, 8) +
    rect(166, 102, 68, 76, HOLLOW, null, 0, 10) +
    rect(166, 102, 54, 76, SEAL, null, 0, 3) +
    '<ellipse cx="188" cy="156" rx="12" ry="9" fill="#ffffff"/>' +
    S.t(200, 24, 'Hốc cây to và vách trát', 'Big hollow & sealed wall', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Khe hẹp vừa cái mỏ', 'Slit fits the beak', { size: 22, weight: 700, fill: LINE })
  ), 'Mặt cắt dọc thân cây cổ thụ màu nâu có hốc nâu đậm, vách trát nâu nhạt chừa khe hẹp đứng và quả trứng trắng bên trong.',
    'Vertical cut of a big brown trunk with a dark hollow, light-brown sealed wall leaving a narrow vertical slit, and a white egg inside.');

  var figRare = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    '<ellipse cx="200" cy="124" rx="150" ry="62" fill="#dcfce7"/>' +
    hornbill(200, 124, 2.2, true) +
    S.t(200, 24, 'Hồng hoàng', 'Great hornbill', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Hiếm, được bảo vệ', 'Rare and protected', { size: 22, weight: 700, fill: LINE })
  ), 'Một con hồng hoàng mỏ vàng, trên mỏ có mũ cam, trước nền tán lá xanh.',
    'A great hornbill with a yellow beak and orange casque in front of green leaves.');

  var figFind = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(40, 62, 112, 134, TRUNK, null, 0, 8) +
    rect(72, 92, 48, 72, HOLLOW, null, 0, 14) +
    hornbill(232, 104, 1.05, true) + hornbill(300, 158, 1.05, true) +
    S.t(200, 24, 'Đôi chim tìm hốc', 'Pair finds a hollow', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Hốc có sẵn, cửa còn hở', 'Ready-made, still open', { size: 22, weight: 700, fill: LINE })
  ), 'Thân cây to có một cái hốc nâu đậm còn hở cửa, bên ngoài là hai con hồng hoàng.',
    'A big trunk with a dark open hollow and two hornbills outside.');

  var figDefense = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(46, 62, 104, 134, TRUNK, null, 0, 8) +
    rect(78, 86, 56, 84, HOLLOW, null, 0, 8) +
    rect(78, 86, 42, 84, SEAL, null, 0, 2) +
    '<path d="M124,126 L158,118 L154,132 Z" fill="' + BEAK + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<ellipse cx="222" cy="128" rx="34" ry="20" fill="#64748b"/>' +
    S.arrow(168, 126, 184, 126, PUSH, 4) +
    S.t(200, 24, 'Khe hẹp cản thú săn mồi', 'Narrow slit blocks hunters', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Thò mõm vô thì bị mổ', 'Intruders get pecked', { size: 22, weight: 700, fill: PUSH })
  ), 'Mặt cắt tổ kín với khe hẹp; chiếc mỏ vàng từ bên trong mổ đẩy lui con thú săn mồi ở ngoài.',
    'Cross-section of the sealed hollow; the yellow beak inside pecks back a predator trying to reach in.');

  var figFeed = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(42, 62, 96, 134, TRUNK, null, 0, 8) +
    rect(74, 86, 48, 84, HOLLOW, null, 0, 8) +
    rect(74, 86, 36, 84, SEAL, null, 0, 2) +
    '<circle cx="152" cy="126" r="6" fill="' + FIG + '"/>' +
    '<circle cx="166" cy="118" r="5" fill="' + FIG + '"/>' +
    hornbill(234, 126, 1.05, true) +
    S.arrow(192, 126, 134, 126, OK, 4) +
    S.t(200, 24, 'Chim bố đưa trái qua khe', 'Father brings fruit', { size: 22, weight: 800, fill: OK }) +
    S.t(200, 224, 'Chim mẹ thay lông ở trong', 'Mother moults inside', { size: 22, weight: 700, fill: LINE })
  ), 'Chim bố mỏ vàng mũ cam bay về đưa các trái sung đỏ tím qua khe hẹp cho chim mẹ đang thay lông bên trong.',
    'The father hornbill delivers purple-red figs through the slit to the moulting mother inside.');

  /* Prompt exact spec: height 208; box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154 */
  var figRealNum = fig(wrap(400, 208,
    rect(0, 0, 400, 208, '#f8fafc', null, 0, 14) +
    S.t(200, 22, 'Số đo thật ngoài rừng', 'Real forest figures', { size: 22, weight: 800, fill: INK }) +
    rect(10, 62, 380, 58, '#fef9c3', LINE, 2, 10) +
    S.t(200, 86, 'Khe 20×5 cm · 38–40 ngày', 'Slit 20×5 cm · 38–40 d', { size: 22, weight: 800, fill: INK }) +
    rect(10, 132, 380, 58, '#ecfdf5', LINE, 2, 10) +
    S.t(200, 154, 'Mùa 4 tháng · 57% là sung', '4 months · 57% figs', { size: 22, weight: 800, fill: OK })
  ), 'Hai khung số thật: khung trên ghi khe 20 nhân 5 cm và ấp 38 tới 40 ngày; khung dưới ghi mùa nuôi con 4 tháng và 57% thức ăn là sung.',
    'Two real-data boxes: top shows 20 by 5 cm slit and 38 to 40 days incubation; bottom shows 4 months season and 57% figs.');

  var figThreeNeeds = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(10, 66, 122, 124, '#fef3c7', TRUNK, 2, 10) +
    rect(139, 66, 122, 124, '#fce7f3', FIG, 2, 10) +
    rect(268, 66, 122, 124, '#dcfce7', OK, 2, 10) +
    S.t(71, 122, 'Hốc to', 'Hollow', { size: 22, weight: 800, fill: TRUNK }) +
    S.t(200, 122, 'Đủ trái', 'Ripe fig', { size: 22, weight: 800, fill: FIG }) +
    S.t(329, 122, 'Chỗ yên', 'Quiet', { size: 22, weight: 800, fill: OK }) +
    S.t(200, 24, 'Cần đủ cả ba điều kiện', 'All three are needed', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Thiếu một thứ là khó nuôi', 'Miss one: hard to raise', { size: 22, weight: 700, fill: PUSH })
  ), 'Ba ô ngang: hốc to, trái chín và chỗ yên; thiếu một trong ba thứ là mùa nuôi con gặp khó.',
    'Three side-by-side cards: big hollow, ripe fruit, and quiet; missing any one makes raising a chick hard.');

  var figSummary = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(14, 18, 180, 234, '#fef9c3', LINE, 2, 12) +
    rect(206, 18, 180, 234, '#ecfdf5', LINE, 2, 12) +
    S.t(104, 54, 'Tự trát khe', 'Sealed slit', { size: 22, weight: 800, fill: TRUNK }) +
    S.t(104, 126, 'Cản thú săn', 'Blocks foes', { size: 22, weight: 700, fill: PUSH }) +
    S.t(104, 198, 'Bố đưa trái', 'Father feeds', { size: 22, weight: 700, fill: FIG }) +
    S.t(296, 54, 'Cần đủ 3', 'Needs 3', { size: 22, weight: 800, fill: INK }) +
    S.t(296, 126, 'Hốc · Trái', 'Hollow·Fig', { size: 22, weight: 700, fill: OK }) +
    S.t(296, 198, 'Chỗ yên', 'Quiet', { size: 22, weight: 700, fill: OK })
  ), 'Tóm tắt hai cột: tự trát khe để cản thú săn và nhận trái từ chim bố; mùa nuôi con cần đủ hốc rộng, trái chín và chỗ yên.',
    'Two-column summary: sealing the slit blocks predators while the father delivers fruit; breeding needs a big hollow, ripe fruit, and quiet.');

  var figC1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(22, 64, 166, 130, '#ecfdf5', LINE, 2, 10) +
    rect(212, 64, 166, 130, '#f0fdf4', LINE, 2, 10) +
    rect(72, 92, 66, 98, TRUNK, null, 0, 6) +
    rect(250, 106, 16, 84, TRUNK, null, 0, 3) +
    rect(288, 106, 16, 84, TRUNK, null, 0, 3) +
    rect(326, 106, 16, 84, TRUNK, null, 0, 3) +
    '<circle cx="258" cy="96" r="5" fill="' + FIG + '"/><circle cx="296" cy="92" r="5" fill="' + FIG + '"/><circle cx="334" cy="96" r="5" fill="' + FIG + '"/>' +
    S.t(108, 24, 'Rừng 1: già', 'Forest 1: old', { size: 22, weight: 800, fill: INK }) +
    S.t(292, 24, 'Rừng 2: mới', 'Forest 2: 30 y', { size: 22, weight: 800, fill: OK }) +
    S.t(200, 224, 'Sao về rừng 1 đẻ?', 'Why nest in 1?', { size: 22, weight: 800, fill: PUSH })
  ), 'So sánh hai khu rừng: Rừng 1 có thân cây rất to; Rừng 2 có nhiều thân cây nhỏ và nhiều trái sung đỏ tím, kèm dấu hỏi vì sao chim về rừng 1 đẻ.',
    'Comparison of Forest 1 with huge old trunks and Forest 2 with thin 30-year trunks full of purple-red figs, asking why pairs return to Forest 1 to nest.');

  var figC2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(26, 84, 52, 96, '#d6b88c', LINE, 2, 6) +
    rect(100, 80, 68, 100, '#d6b88c', LINE, 2, 6) +
    rect(190, 74, 84, 106, '#d6b88c', LINE, 2, 6) +
    rect(296, 68, 86, 112, '#d6b88c', LINE, 2, 6) +
    S.t(200, 24, '4 cỡ thùng tổ treo cây', '4 nest-box widths', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Cách thử chắc nhất?', 'Best fair test?', { size: 22, weight: 800, fill: PUSH })
  ), 'Bốn thùng tổ có bề rộng tăng dần kèm dấu hỏi về cách thử chắc chắn nhất.',
    'Four nest boxes of increasing width with a question mark about the surest test.');

  var figP1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(24, 66, 352, 126, '#e0f2fe', LINE, 2, 12) +
    rect(60, 144, 84, 24, '#94a3b8', LINE, 2, 8) +
    rect(210, 144, 84, 24, '#94a3b8', LINE, 2, 8) +
    '<circle cx="100" cy="96" r="5" fill="#f97316"/><circle cx="150" cy="106" r="5" fill="#f97316"/>' +
    '<circle cx="240" cy="96" r="5" fill="#f97316"/><circle cx="300" cy="108" r="5" fill="#f97316"/>' +
    S.t(200, 24, 'Dư đồ ăn vẫn thưa?', 'Plenty food, still rare?', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Chỗ nào thiếu chỗ trú?', 'Which lacks shelter?', { size: 22, weight: 800, fill: PUSH })
  ), 'Hình minh hoạ môi trường nhiều thức ăn nhưng cần chỗ trú ẩn, kèm dấu hỏi chọn tình huống tương tự.',
    'Sketch of a habitat with plenty of food needing shelter, asking which case matches.');

  var figP2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    '<ellipse cx="104" cy="104" rx="60" ry="32" fill="' + LEAF + '"/>' +
    rect(90, 124, 28, 66, TRUNK, null, 0, 4) +
    '<circle cx="82" cy="102" r="5" fill="' + FIG + '"/><circle cx="118" cy="108" r="5" fill="' + FIG + '"/>' +
    hornbill(240, 114, 1.05, false) +
    S.t(200, 24, 'Ăn trái thì hết cây con?', 'Eating fruit stops trees?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Minh nói sai ở đâu?', 'Where is Minh wrong?', { size: 22, weight: 800, fill: INK })
  ), 'Cây rừng có trái sung đỏ tím và con hồng hoàng bay cạnh đó, kèm dấu hỏi nhận xét của Minh sai ở đâu.',
    'A fruiting forest tree and a great hornbill beside it, asking where Minh’s claim is wrong.');

  var figP3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(60, 62, 116, 134, TRUNK, null, 0, 8) +
    rect(92, 86, 62, 84, HOLLOW, null, 0, 8) +
    rect(92, 86, 46, 84, SEAL, null, 0, 2) +
    '<circle cx="120" cy="148" r="8" fill="#fef08a"/>' +
    S.t(290, 118, 'Chim bố vắng', 'Father gone', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 24, 'Chim con vừa mới nở', 'Chick just hatched', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Mấy ngày sau ra sao?', 'Days later?', { size: 22, weight: 800, fill: PUSH })
  ), 'Tổ kín có chim con mới nở bên trong và bên ngoài vắng chim bố, kèm dấu hỏi chuyện gì dễ xảy ra vài ngày sau.',
    'Sealed hollow with a newly hatched chick inside and the father missing outside, asking what happens days later.');

  var figP4 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(18, 64, 174, 126, '#fef9c3', LINE, 2, 10) +
    rect(208, 64, 174, 126, '#e0f2fe', LINE, 2, 10) +
    S.t(105, 96, 'Ngày thường', 'Normal day', { size: 22, weight: 800, fill: INK }) +
    S.t(105, 154, '4 lượt × 30', '4 × 30 figs', { size: 22, weight: 700, fill: OK }) +
    S.t(295, 96, '10 ngày mưa', '10 rainy d', { size: 22, weight: 800, fill: INK }) +
    S.t(295, 154, '1 lượt × 30', '1 × 30 figs', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.t(200, 24, '40 ngày ấp trứng', '40 incubation days', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Tổng bao nhiêu trái?', 'Total figs?', { size: 22, weight: 800, fill: PUSH })
  ), 'Hai ô dữ liệu cho 40 ngày ấp: ngày thường 4 lượt mỗi lượt 30 trái, 10 ngày mưa 1 lượt mỗi lượt 30 trái, kèm dấu hỏi tổng số trái.',
    'Two data cards for 40 days: normal days 4 trips of 30 figs, 10 rainy days 1 trip of 30 figs, asking for the total.');

  var figP5 = fig(wrap(400, 240,
    rect(0, 0, 400, 240, '#f8fafc', null, 0, 14) +
    [0, 1, 2, 3, 4].map(function (i) {
      var x = 20 + i * 74;
      return rect(x, 86, 56, 68, '#ffffff', LINE, 2, 8) +
        S.t(x + 28, 126, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: INK }) +
        (i < 4 ? S.arrow(x + 58, 120, x + 72, 120, '#0284c7', 3) : '');
    }).join('')
  ), 'Năm ô trống đánh số từ 1 đến 5 nối nhau bằng mũi tên để xếp năm chặng làm tổ.',
    'Five empty numbered boxes from 1 to 5 linked by arrows to order the five nesting stages.');

  var P6_ROWS = [
    ['A', 62, 120],
    ['B', 21, 940],
    ['C', 53, 870],
    ['D', 34, 310]
  ];
  var figP6 = fig(wrap(400, 300,
    rect(0, 0, 400, 300, '#f8fafc', null, 0, 14) +
    S.t(200, 22, 'Cây nào hợp cả hai mức?', 'Which tree fits both?', { size: 22, weight: 800, fill: INK }) +
    S.t(68, 72, 'Cây', 'Tree', { size: 22, weight: 700, fill: LINE }) +
    S.t(196, 72, 'Hốc (cm)', 'Width', { size: 22, weight: 700, fill: LINE }) +
    S.t(326, 72, 'Đường (m)', 'Road (m)', { size: 22, weight: 700, fill: LINE }) +
    P6_ROWS.map(function (r, i) {
      var y = 112 + i * 44;
      return rect(22, y, 356, 36, '#ffffff', '#94a3b8', 1.5, 6,
        ' class="trow" data-tree="' + r[0] + '" data-w="' + r[1] + '" data-d="' + r[2] + '"') +
        S.t(68, y + 25, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        S.t(196, y + 25, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        S.t(326, y + 25, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: INK });
    }).join('')
  ), 'Bảng bốn cây có hốc A, B, C, D với bề rộng hốc (62, 21, 53, 34 cm) và khoảng cách đường xe chạy (120, 940, 870, 310 m).',
    'Table of four hollow trees A, B, C, D with hollow width (62, 21, 53, 34 cm) and road distance (120, 940, 870, 310 m).');

  var figA1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(134, 62, 132, 128, TRUNK, null, 0, 8) +
    rect(170, 88, 60, 48, HOLLOW, null, 0, 8) +
    '<circle cx="152" cy="184" r="5" fill="#a16207"/><circle cx="176" cy="186" r="4" fill="#a16207"/>' +
    '<circle cx="204" cy="185" r="5" fill="#a16207"/><circle cx="232" cy="186" r="4" fill="#a16207"/>' +
    S.t(200, 24, 'Cây cũ có vụn gỗ rơi', 'Wood chips under tree', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Nghi gì và kiểm sao?', 'Suspect & check what?', { size: 22, weight: 800, fill: PUSH })
  ), 'Thân cây cũ có hốc và nhiều vụn gỗ mục rơi dưới gốc sau mùa mưa, kèm dấu hỏi nghi điều gì và kiểm tra thế nào.',
    'An old nesting trunk with wood chips scattered beneath after the rains, asking what to suspect and how to check.');

  var figA2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    [0, 1, 2].map(function (i) {
      var x = 22 + i * 56;
      return rect(x, 70, 46, 114, '#ecfdf5', LINE, 2, 6) + rect(x + 12, 108, 22, 26, SEAL, LINE, 1.5, 3);
    }).join('') +
    [0, 1, 2].map(function (i) {
      var x = 216 + i * 56;
      return rect(x, 70, 46, 114, '#ecfdf5', LINE, 2, 6);
    }).join('') +
    S.t(105, 24, '3 khu thùng', '3 w/ boxes', { size: 22, weight: 700, fill: INK }) +
    S.t(295, 24, '3 khu trống', '3 without', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 224, 'So sao cho công bằng?', 'Fair comparison?', { size: 22, weight: 800, fill: PUSH })
  ), 'Sáu khu rừng giống nhau chia hai nhóm: ba khu treo thùng tổ và ba khu không treo, kèm dấu hỏi cách so sánh công bằng.',
    'Six similar forest areas split into three with nest boxes and three without, asking how to compare fairly.');

  var figA3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(144, 58, 112, 134, '#cbd5e1', '#334155', 2.5, 8) +
    rect(176, 86, 48, 66, '#64748b', '#334155', 2, 6) +
    rect(34, 104, 62, 28, '#e2e8f0', '#334155', 2, 6) +
    rect(304, 104, 62, 28, '#e2e8f0', '#334155', 2, 6) +
    S.t(65, 152, 'Đèn pin', 'Torch', { size: 22, weight: 700, fill: '#334155' }) +
    S.t(335, 152, 'Ống nhòm', 'Binocs', { size: 22, weight: 700, fill: '#334155' }) +
    S.t(200, 24, 'Thấy mỏ chim ở khe cây', 'Beak at tree slit', { size: 22, weight: 800, fill: '#0f172a' }) +
    S.t(200, 224, 'Con nói và làm gì?', 'Say and do?', { size: 22, weight: 800, fill: '#0f172a' })
  ), 'Hình trung tính gồm thân cây có khe tổ ở giữa, đèn pin bên trái và ống nhòm bên phải kèm dấu hỏi.',
    'Neutral sketch of a trunk with a nest slit in the centre, a torch on the left, and binoculars on the right with a question mark.');

  /* ---------- questions (11: b8hv-c1..a3, PLACES = [2,0,1,3,0,2,3,1]) ---------- */
  var Q_C1 = {
    id: 'b8hv-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử Rừng 1 toàn cây trăm tuổi; Rừng 2 trồng 30 năm, nhiều sung và yên. Hồng hoàng qua Rừng 2 ăn nhưng mùa đẻ về Rừng 1. Vì sao?',
      'Suppose Forest 1 has centuries-old trees while Forest 2, regrown 30 years ago, is quiet with even more figs. Hornbills eat in Forest 2 but breed in Forest 1. Why?'),
    figure: figC1,
    options: [
      opt('Vì trái sung ở Rừng 2 thường chín hết trước khi đôi chim bước vào mùa đẻ',
        'Because figs in Forest 2 finish ripening before the breeding season starts', false,
        'Mùa đẻ mà không có trái thì chim qua Rừng 2 làm gì mỗi ngày?', 'If there were no fruit in breeding season, why would they visit Forest 2?'),
      opt('Vì hồng hoàng quen chỗ cũ nên cứ về, chứ rừng nào cũng có đủ chỗ đẻ', 'Because hornbills are used to the old place, though both forests have nest sites', false,
        'Con thử so thân cây hai khu rừng: có giống nhau không?', 'Compare the trunks in the two forests. Are they alike?'),
      opt('Vì thân cây Rừng 2 còn nhỏ, chưa có hốc đủ rộng cho chim mẹ ở',
        'Because Forest 2 trunks are still thin, with no hollows wide enough', true,
        'Hồng hoàng cần hốc có sẵn trong thân cây gỗ rất to; rừng mới trồng 30 năm chưa có hốc đủ rộng.',
        'Hornbills need large natural hollows in big old trunks; 30-year-old trees are still too thin.'),
      opt('Vì cây ở Rừng 2 có tán lá thưa quá nên chim to không đậu nghỉ được',
        'Because Forest 2 trees have thin canopies where big birds cannot perch', false,
        'Mỗi ngày chim ăn trái ở Rừng 2 thì nó đậu vô đâu?', 'When the birds feed in Forest 2 each day, where do they perch?')
    ],
    explain: q('Hồng hoàng không tự đục được hốc nên cần thân cây cổ thụ đủ to. Rừng 2 trồng 30 năm nhiều trái nhưng thân cây còn nhỏ, chưa có hốc rộng.',
      'Hornbills cannot carve hollows and need huge old trunks. Thirty-year-old Forest 2 has ripe fruit but its trunks are still too small for wide hollows.')
  };

  var Q_C2 = {
    id: 'b8hv-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết riêng bề rộng thùng tổ treo trên cây có làm hồng hoàng chịu vô ở nhiều hơn không. Cách thử nào chắc nhất?',
      'Suppose you want to test only whether nest-box width makes hornbills choose a box more often. Which test is surest?'),
    figure: figC2,
    options: [
      opt('Dùng 4 cỡ thùng, mỗi cỡ 3 thùng, cùng kiểu cửa và độ cao trong một khu rừng, ghi hình nhiều mùa',
        'Use 4 widths, 3 boxes each, same door and height in one forest, filmed over seasons', true,
        'Chỉ đổi riêng bề rộng thùng, giữ nguyên cửa, độ cao và khu rừng rồi theo dõi lặp lại qua nhiều mùa.',
        'Only box width varies while door, height, and forest stay identical, recorded across multiple seasons.'),
      opt('Dùng 4 cỡ thùng nhưng treo mỗi cỡ ở một khu rừng khác nhau rồi đếm số đôi chim vô ở sau một mùa',
        'Use 4 widths but hang each size in a different forest and count pairs after one season', false,
        'Bốn khu rừng có giống nhau về trái và số chim không?', 'Are the four forests alike in fruit and bird numbers?'),
      opt('Chỉ dùng một cỡ thùng duy nhất nhưng treo ở 4 độ cao khác nhau trên cùng một sườn núi để so sánh',
        'Use just one box width hung at 4 different heights on the same hillside to compare', false,
        'Trong cách này, thứ nào đổi: bề rộng hay độ cao?', 'What changes in this test: width or height?'),
      opt('Đi hỏi khách tham quan rừng xem họ hay thấy hồng hoàng đậu gần cỡ thùng tổ nào nhất trong ngày',
        'Ask forest visitors which nest-box width they see hornbills perching near most often', false,
        'Chim đậu gần thùng có chắc là nó vô ở không?', 'Does perching near a box mean the bird moved in?')
    ],
    explain: q('Muốn kiểm tra riêng bề rộng thùng, phải giữ nguyên kiểu cửa, độ cao và khu rừng, lặp mỗi cỡ 3 thùng và ghi hình liên tục qua nhiều mùa.',
      'To test box width alone, keep door style, height, and forest identical, replicate 3 boxes per width, and film across several seasons.')
  };

  var Q_P1 = {
    id: 'b8hv-p1', type: 'mcq', kind: 'connect',
    prompt: q('Nhớ lại bài Hệ sinh thái: tình huống nào giống hồng hoàng ở chỗ dư đồ ăn nhưng con vật vẫn thưa vì thiếu chỗ trú?',
      'From the Ecosystem lesson: which case matches hornbills by having plenty of food yet staying scarce for lack of shelter?'),
    figure: figP1,
    options: [
      opt('Đàn gà trong chuồng còi cọc và chậm lớn dần vì máng ăn bị bỏ trống hết cám nhiều ngày',
        'Chickens in a coop grow thin and weak because their feed trough stays empty for days', false,
        'Đàn gà này có dư đồ ăn không?', 'Do these chickens have plenty of food?'),
      opt('Hồ đầy tép nhưng cá chình rất thưa; khi thả thêm mấy khúc ống làm chỗ nấp thì cá đông lên',
        'A lake is full of shrimp yet eels are scarce; adding pipes for shelter lets eels grow', true,
        'Thức ăn là tép đã dư, nhưng quần thể cá chình chỉ tăng khi có thêm chỗ trú thích hợp.',
        'Food (shrimp) was already abundant, yet the eel population grew only after adding shelter.'),
      opt('Bèo tây trên ao dần vàng úa và tàn lụi hết vì nước mặn từ sông tràn vào làm ao mặn lên',
        'Water hyacinth on a pond yellows and dies back because salty river water enters the pond', false,
        'Bèo tàn vì thiếu chỗ ở hay vì nước đổi?', 'Did the plants fade from lack of shelter or from a water change?'),
      opt('Ruộng lúa bị thưa và cháy từng mảng rộng vì đàn rầy nâu kéo tới chích hút nhựa cây liên tục',
        'A rice field thins in wide patches because brown planthoppers keep sucking plant sap', false,
        'Ruộng lúa thưa đi vì thiếu chỗ hay vì bị con khác ăn?', 'Did the rice thin out from lack of space or from being eaten?')
    ],
    explain: q('Giống hồng hoàng cần hốc cây bên cạnh trái chín, cá chình dù sẵn tép vẫn thưa khi thiếu chỗ nấp; thêm chỗ trú thì mật độ quần thể mới tăng.',
      'Just as hornbills need hollows besides fruit, eels stay scarce despite ample shrimp until pipes provide shelter and let population density rise.')
  };

  var Q_P2 = {
    id: 'b8hv-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Minh nói: “Hồng hoàng ăn hết trái sung thì rừng hết cây con, nên đuổi nó đi cho rừng mau xanh.” Minh sai ở đâu?',
      'Minh says: “Hornbills eat up the figs so the forest gets no saplings; chase them away so the forest grows greener.” Where is Minh wrong?'),
    figure: figP2,
    options: [
      opt('Hồng hoàng chỉ ăn lá non và côn trùng trên ngọn cây chứ không ăn trái rừng', 'Hornbills only eat young leaves and treetop insects, never forest fruit', false,
        'Chim bố đưa thứ gì qua khe cho chim mẹ?', 'What does the father pass through the slit?'),
      opt('Hồng hoàng nhai nát hột sung thành phân bón, nhờ vậy đất rừng mới tốt và xanh', 'Hornbills crush every seed into fertiliser, and that is how the forest soil gets rich', false,
        'Chim nuốt nguyên trái hay nhai nát trái?', 'Does the bird swallow fruit whole or chew it up?'),
      opt('Hồng hoàng chỉ lượm trái đã rụng dưới gốc nên cây trên cao không mất gì', 'Hornbills only pick up fallen fruit at the base, so the trees lose nothing', false,
        'Nếu chim ăn trái trên cây rồi bay đi, mấy cái hột sẽ tới đâu?', 'If a bird eats fruit in the tree and flies off, where do the seeds go?'),
      opt('Hồng hoàng nuốt cả trái rồi nhả hay thải hột ra chỗ khác, giúp cây con mọc xa cây mẹ',
        'Hornbills swallow fruit and drop seeds elsewhere, helping saplings grow away', true,
        'Chim giúp gieo hột rải rác khắp rừng thay vì để hột rơi chồng chất dưới gốc cây mẹ.',
        'Hornbills scatter viable seeds across the forest instead of letting them pile under the parent tree.')
    ],
    explain: q('Hồng hoàng là sinh vật tiêu thụ nhưng không nghiền nát hột. Nó nuốt nguyên trái, bay đi xa rồi nhả hoặc thải hột, giúp rừng mọc thêm cây con ở nơi mới.',
      'Hornbills swallow whole fruit without crushing the seeds, then fly off and drop them elsewhere, helping new forest trees sprout away from parent trees.')
  };

  var Q_P3 = {
    id: 'b8hv-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử đang lúc chim con mới nở, chim bố mắc bẫy ở xa không về nữa. Mấy ngày sau, chuyện gì dễ xảy ra nhất trong tổ?',
      'Suppose right after the chick hatches, the father gets trapped far away and never returns. What is most likely to happen in the nest days later?'),
    figure: figP3,
    options: [
      opt('Không ai đưa trái, mẹ con đều đói; mẹ phải phá cửa ra sớm, chim con khó sống', 'With no fruit coming, both go hungry; the mother breaks out early and the chick may die', true,
        'Cả tổ phụ thuộc vào chim bố suốt lúc ấp và nuôi con non; mất chim bố khiến tổ vừa đói vừa hở cửa.',
        'The sealed nest relies on the father for food; losing him forces an early breakout and puts the chick at grave risk.'),
      opt('Chim mẹ vẫn ở yên trong hốc kín thêm hai tháng nữa vì trong hốc luôn có sẵn trái sung dự trữ',
        'The mother stays sealed inside for two more months because the hollow stores plenty of spare figs', false,
        'Mỗi ngày chim mẹ ăn nhờ đâu?', 'Where does the mother get food each day?'),
      opt('Các đôi hồng hoàng hàng xóm sẽ thay nhau bay tới đưa trái qua khe cho tới hết mùa', 'Neighbouring hornbill pairs will take turns bringing fruit to the slit until the season ends', false,
        'Các đôi khác đang bận nuôi con của ai?', 'Whose chicks are the other pairs busy feeding?'),
      opt('Chim con mới nở sẽ tự chui qua khe ra ngoài, rồi bay đi tìm cây sung chín gần đó', 'The newly hatched chick will climb out of the slit and fly to nearby fig trees to eat', false,
        'Chim mới nở đã mọc đủ lông để bay chưa?', 'Does a new hatchling have feathers for flying yet?')
    ],
    explain: q('Khi chim bố không về, cả mẹ lẫn con đều hết thức ăn. Chim mẹ buộc phải phá cửa ra sớm dù chưa mọc đủ lông, khiến chim con mất chỗ che và rất khó sống.',
      'Without the father, food stops completely. The mother must break out early before her feathers regrow, leaving the chick exposed and unlikely to survive.')
  };

  var Q_P4 = {
    id: 'b8hv-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử chim mẹ ấp 40 ngày. Ngày thường bố về 4 lượt, mỗi lượt 30 trái. Có 10 ngày mưa to chỉ về 1 lượt. Cả 40 ngày bố chở bao nhiêu trái?',
      'Suppose the mother incubates 40 days. On normal days the father makes 4 trips of 30 figs each. On 10 heavy-rain days he makes only 1 trip daily. How many figs does he bring in 40 days?'),
    figure: figP4,
    answer: 3900, tolerance: 0, unit: q('trái', 'figs'),
    commonErrors: [
      { value: 4800, feedback: q('Mấy ngày mưa to chim bố có về đủ số lượt như ngày thường không?', 'On rainy days, did the father make as many trips as usual?') },
      { value: 3600, feedback: q('Mấy ngày mưa to thì sao, chim bố có chở trái về không?', 'What about the rainy days? Did the father bring any fruit?') },
      { value: 130, feedback: q('Số này đếm lượt bay hay đếm trái?', 'Does this number count trips or figs?') }
    ],
    hint: q('Ngày nào cũng giống nhau không? Mỗi loại ngày chim bố chở về được bao nhiêu trái?', 'Are all the days alike? How many figs arrive on each kind of day?'),
    wrongFeedback: q('Con đã tính đủ cả hai loại ngày chưa, và kết quả là số lượt hay số trái?', 'Have you counted both kinds of day, and is your result trips or figs?'),
    explain: q('Số ngày thường là 40 − 10 = 30 ngày. Tổng số lượt: 30 × 4 + 10 × 1 = 130 lượt. Tổng số trái: 130 × 30 = 3 900 trái.',
      'Normal days: 40 − 10 = 30 days. Total trips: 30 × 4 + 10 × 1 = 130 trips. Total figs: 130 × 30 = 3,900 figs.')
  };

  var Q_P5 = {
    id: 'b8hv-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp năm chặng của mùa làm tổ hồng hoàng theo đúng thứ tự xảy ra.',
      'Put the five stages of a hornbill nesting season in the order they happen.'),
    figure: figP5,
    items: [
      { id: 's1', text: q('Đôi chim tìm được một cái hốc vừa ý trong thân cây to.', 'The pair finds a suitable hollow in a large tree.') },
      { id: 's2', text: q('Chim mẹ chui vào bên trong hốc cây.', 'The mother climbs inside the tree hollow.') },
      { id: 's3', text: q('Miệng hốc được trát kín, chỉ chừa một khe hẹp.', 'The entrance is sealed, leaving only a narrow slit.') },
      { id: 's4', text: q('Trứng nở thành chim non bên trong hốc.', 'The egg hatches into a chick inside the hollow.') },
      { id: 's5', text: q('Chim mẹ phá cửa ra ngoài, cùng chim bố kiếm ăn.', 'The mother breaks out and forages alongside the father.') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Đôi chim tìm hốc trước, rồi chim mẹ chui vào và trát kín miệng hốc. Sau khi ấp và trứng nở, chim con cứng cáp hơn thì chim mẹ mới phá cửa ra kiếm ăn cùng chim bố.',
      'The pair finds a hollow, the mother enters and seals it, the egg hatches inside, and once the chick grows, the mother breaks out to forage with the father.')
  };

  var Q_P6 = {
    id: 'b8hv-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn cây (hốc 21 tới 62 cm; cách đường 120 tới 940 m). Kiểm lâm cần hốc ít nhất 45 cm và cách đường ít nhất 500 m. Chọn cây nào?',
      'Suppose the table lists four trees (hollows 21 to 62 cm; 120 to 940 m from a road). Rangers need at least 45 cm width and 500 m distance. Which tree fits?'),
    figure: figP6,
    options: [
      opt('Cây A, vì hốc rộng tới 62 cm, rộng nhất trong bốn cây', 'Tree A, because its hollow is 62 cm wide, the widest of all', false,
        'Cột bề rộng thì đạt, còn cột cách đường thì sao?', 'The width passes, but what about the road distance?'),
      opt('Cây B, vì cách đường tới 940 m, xa và yên nhất trong bảng', 'Tree B, because it is 940 m from the road, the farthest and quietest', false,
        'Cột cách đường thì đạt, còn cột bề rộng thì sao?', 'The road distance passes, but what about the width?'),
      opt('Cây C, vì hốc rộng 53 cm và cách đường 870 m đều đạt mức cần', 'Tree C, because a 53 cm hollow and 870 m from the road both pass', true,
        'Hốc 53 cm rộng hơn mức 45 cm, 870 m xa hơn mức 500 m.', '53 cm is wider than 45 cm, and 870 m is farther than 500 m.'),
      opt('Cây D, vì 34 cm và 310 m đều nằm ở khoảng giữa, không quá thấp cũng không quá cao', 'Tree D, because 34 cm and 310 m both sit in the middle, neither too low nor too high', false,
        'Đặt từng số của cây D cạnh mức cần có, số nào đạt?', 'Put each Tree D number beside its limit. Which one passes?')
    ],
    explain: q('Cây A sát đường quá, cây B hốc hẹp quá, cây D thiếu cả hai. Chỉ cây C đạt: hốc 53 cm, trên mức 45, và cách đường 870 m, trên mức 500.', 'Tree A is too near the road, B is too narrow, and D fails both. Only C passes: 53 cm is over 45 and 870 m is over 500.')
  };

  var Q_A1 = {
    id: 'b8hv-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử cây cũ năm nào chim cũng đẻ, nay ghé ngó rồi bỏ đi. Trái, ồn, thú săn như cũ; sau mưa gốc đầy vụn gỗ mục. Nghi gì, kiểm sao?',
      'Suppose a pair always nested in one tree, but left after peeking inside this year. Fruit, noise, and predators are unchanged; after rain, rotten wood chips lie below. What to suspect and check?'),
    figure: figA1,
    options: [
      opt('Nghi đôi chim này còn non, chưa quen làm tổ; kiểm lâm đặt máy quay từ xa, so mỏ với hình đôi chim năm ngoái', 'Suspect a young, inexperienced pair; rangers film from afar and compare beaks with photos of last year’s pair', false,
        'Chim non ngại làm tổ thì vụn gỗ mục dưới gốc ở đâu ra?', 'If the pair is just young, where did the rotten chips come from?'),
      opt('Nghi có con khác tới ở trước; kiểm lâm đặt máy quay từ xa, canh miệng hốc suốt 10 ngày đêm', 'Suspect another animal moved in first; rangers film the entrance from afar for 10 days', false,
        'Có dấu vết con vật nào ra vô không, hay dưới gốc chỉ có thứ gì?', 'Is there any sign of an animal, or what is the only thing below the tree?'),
      opt('Nghi vỏ cây mọc khép miệng hốc lại; kiểm lâm có dây an toàn leo đo miệng hốc rồi so với sổ năm ngoái', 'Suspect bark has narrowed the entrance; a harnessed ranger measures it and compares with last year’s notes', false,
        'Vỏ cây mọc thêm thì có làm rơi vụn gỗ mục không?', 'Would growing bark drop rotten wood chips?'),
      opt('Nghi đáy hốc mục sụt sâu, chim với không tới khe; kiểm lâm có dây an toàn leo đo, đắp đáy rồi theo dõi', 'Suspect a rotted floor sank too low to reach the slit; a harnessed ranger measures, pads it, and tracks', true,
        'Vụn gỗ mục gợi ý đáy hốc bị sụt sâu; đo so với hốc đang có chim ở và đắp đáy giúp kiểm chứng mùa sau.',
        'Rotten chips point to a sunken hollow floor; measuring against an active nest, padding it, and tracking next season tests it.')
    ],
    explain: q('Trái, tiếng ồn và thú săn mồi đều không đổi, chỉ có vụn gỗ mục rơi dưới gốc. Có thể đáy hốc bị mục sụt sâu khiến chim ngồi trong không với tới khe; kiểm lâm có dây an toàn đo so với hốc đang ở, đắp đáy rồi theo dõi mùa sau.',
      'With fruit, noise, and predators unchanged, fallen rotten wood suggests the hollow floor sank too deep to reach the slit. A harnessed ranger measures it against an active nest, raises the floor, and monitors next season.')
  };

  var Q_A2 = {
    id: 'b8hv-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết treo thêm thùng tổ có giúp rừng có nhiều chim non hơn không. Cách so sánh nào công bằng nhất?',
      'Suppose you want to know whether adding nest boxes helps a forest produce more chicks. Which comparison is fairest?'),
    figure: figA2,
    options: [
      opt('Chọn 3 khu rừng già nhiều sung để treo thùng tổ và 3 khu rừng trọc ít cây không treo, đếm trong 1 năm',
        'Pick 3 fig-rich old forests for boxes and 3 sparse forests with none, counting for 1 year', false,
        'Hai nhóm rừng có giống nhau từ đầu không?', 'Were the two groups of forests alike from the start?'),
      opt('Chọn 6 khu rừng giống nhau: 3 khu treo mỗi khu 5 thùng, 3 khu không treo; đếm cùng cách suốt 6 năm', 'Pick 6 similar forests: 3 with 5 boxes each, 3 with none; count the same way for 6 years', true,
        'Hai nhóm rừng giống nhau, có nhóm đối chứng không treo thùng, cùng cách đếm và theo dõi đủ dài 6 năm.',
        'Matching forest groups with a no-box control, the same counting method, and 6 years of data gives a fair test.'),
      opt('Treo 15 thùng tổ vào đúng một khu rừng rồi xem số chim non năm nay có nhiều hơn năm ngoái không', 'Hang 15 boxes in just one forest and check whether this year has more chicks than last year', false,
        'Nếu năm nay sung được mùa thì con biết chim tăng nhờ đâu?', 'If figs did well this year, how would you know what helped?'),
      opt('Chỉ treo 1 thùng tổ trên cây gần trạm kiểm lâm rồi phỏng đoán cho toàn bộ những khu rừng xung quanh',
        'Hang just 1 nest box near the ranger station and extrapolate to all surrounding forests', false,
        'Một thùng có đủ để nói cho cả khu rừng không?', 'Can one box speak for a whole forest?')
    ],
    explain: q('So sánh công bằng cần 6 khu rừng tương đồng (3 khu treo mỗi khu 5 thùng, 3 khu không treo làm đối chứng), dùng cùng cách đếm chim non liên tục trong 6 năm.',
      'A fair test needs 6 similar forests (3 with 5 boxes each, 3 unboxed controls) counted the same way over 6 years.')
  };

  var Q_A3 = {
    id: 'b8hv-a3', type: 'open', kind: 'explain',
    prompt: q('Đi rừng với cả nhà, anh họ thấy khe trên thân cây có mỏ chim thò ra, đòi leo lên rọi đèn quay phim cho rõ. Con nói gì và làm gì?',
      'On a family forest walk, your cousin spots a beak at a tree slit and wants to climb up with a torch to film it closely. What do you say and do?'),
    figure: figA3,
    points: [
      q('Nói chim mẹ đang ấp, bị quấy dễ bỏ tổ; leo cây rất dễ té.', 'Say the mother is incubating and may abandon the nest; climbing risks falls.'),
      q('Rủ đứng xa coi bằng ống nhòm, giữ yên lặng và không rọi đèn.', 'Invite him to watch from afar with binoculars, quietly and with no torch.'),
      q('Kêu người lớn tới, nhờ báo kiểm lâm vị trí tổ để canh giữ.', 'Call the adults and ask them to report the nest location to rangers.')
    ],
    model: q('Mình ngăn lại: chim mẹ đang ấp trong hốc, rọi đèn làm ồn thì chim dễ bỏ tổ, còn leo cây dễ té lắm. Cả nhà đứng xa nói nhỏ, coi bằng ống nhòm thôi, rồi mình kêu người lớn báo kiểm lâm biết chỗ có tổ để giữ yên.', 'I stop my cousin: the mother is nesting, and lights or noise may make her leave, while climbing risks a fall. We stay far back, whisper and use binoculars, then I ask an adult to tell rangers where the nest is.'),
    explain: q('Giữ khoảng cách, không leo cây, không rọi đèn và báo người lớn cùng kiểm lâm vừa bảo vệ an toàn cho người, vừa giữ yên cho tổ hồng hoàng quý hiếm.',
      'Keeping distance, avoiding climbing or shining lights, and alerting adults and rangers keeps everyone safe and protects the rare hornbill nest.')
  };

  var WARN_VI = 'Đi rừng phải có người lớn. Đừng leo cây, đừng lại gần tổ chim. Ai té mà ngất hay lơ mơ: kêu người lớn, gọi 115 hoặc 113 ngay.';
  var WARN_EN = 'Always visit a forest with an adult. Never climb trees or approach nests. If someone faints or seems dazed after a fall: call an adult and 115 or 113 at once.';

  KL.registerLesson({
    id: 'b8-hornbill-tree', version: 1, subject: 'biology', grade: 8,
    title: q('Hồng hoàng mẹ tự trát kín cửa, ở miết trong hốc cây: để làm gì?',
      'A mother hornbill walls herself inside a tree: what for?'),
    summary: q('Bài mở rộng: vì sao hồng hoàng mẹ tự trát kín miệng hốc cây suốt nhiều tuần nuôi con?',
      'Extension: why does a mother hornbill seal herself inside a tree hollow for weeks?'),
    terms: [
      { vi: 'hệ sinh thái', en: 'ecosystem' },
      { vi: 'môi trường sống', en: 'habitat' },
      { vi: 'nhân tố hữu sinh', en: 'biotic factor' },
      { vi: 'nhân tố vô sinh', en: 'abiotic factor' },
      { vi: 'sinh vật tiêu thụ', en: 'consumer' },
      { vi: 'quần thể', en: 'population' },
      { vi: 'kích thước quần thể', en: 'population size' },
      { vi: 'mật độ', en: 'density' },
      { vi: 'cân bằng tự nhiên', en: 'natural balance' }
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Sổ Tay Hoang Dã', verified: '2027-01-02',
        title: q('Chim hồng hoàng tự nhốt mình 3 tháng trong thân cây', 'A great hornbill shuts herself in a tree for three months (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=qW_uxwW_2HA'
      },
      {
        kind: 'video', lang: 'en', source: 'BBC', verified: '2027-01-02',
        title: q('Đôi chim mỏ sừng biến tổ thành pháo đài (tiếng Anh)', 'A hornbill couple turn their nest into a fortress'),
        url: 'https://www.youtube.com/watch?v=iGLW8TUm_4k'
      }
    ],
    steps: {
      hook: {
        scenario: q('Coi phim rừng già, con thấy con chim to mỏ vàng cong như trái chuối, trên mỏ đội mũ. Nó đáp xuống thân cây trơn lu, nhả từng trái sung vô một khe nhỏ; từ trong thân cây, một cái mỏ khác thò ra ngậm lấy.',
          'In a forest film, a huge bird with a yellow banana-like beak and casque lands on a smooth trunk and drops figs into a tiny slit; from inside, another beak reaches out to catch them.'),
        figure: figHook,
        prompt: q('Thì ra chim mẹ ở trong hốc cây, tự trát kín cửa từ bên trong mấy tuần rồi. Làm vậy để làm gì?',
          'The mother bird has walled herself inside the tree hollow for weeks. What is she doing that for?'),
        options: [
          { text: q('Để trốn rét suốt mùa đông rồi ngủ luôn trong hốc tới mùa xuân', 'To hide from winter cold and hibernate inside until spring'), correct: false },
          { text: q('Để chắn thú săn mồi trong lúc đẻ, ấp trứng và nuôi chim non', 'To block predators while laying and raising her chick'), correct: true },
          { text: q('Vì chim bố đóng kín cửa nhốt chim mẹ ở trong không cho bay ra', 'Because the father walls her in so she cannot fly away'), correct: false }
        ],
        reveal: q('Chim mẹ tự chui vô hốc và trát kín miệng hốc, chỉ chừa một khe hẹp vừa cái mỏ. Nhờ vậy thú săn mồi khó chui vô ăn trứng hay chim non, còn chim bố vẫn đưa trái qua khe được.',
          'The mother climbs in and seals the entrance herself, leaving a beak-wide slit. Predators cannot slip inside to eat eggs or chicks, while the father can still pass fruit through.')
      },
      explore: {
        intro: q('Có hai trò chơi với các tình huống giả sử. Trò một đoán mùa nuôi con khó hay dễ hơn; trò hai đoán việc này ai lo. Chỉ tính lần đoán đầu tiên của mỗi câu.',
          'There are two games with assumed cases. Game one asks if raising a chick gets harder or easier; game two asks who handles each job. Only your first guess counts.'),
        widget: 'b8-hornbill-tree/lab',
        tasks: [
          { id: 'b8hv-t1', auto: true, text: q('Mở Mùa này đôi chim khó nuôi con hơn hay dễ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is raising a chick harder or easier this season? Get 4 cases right on the first guess.') },
          { id: 'b8hv-t2', auto: true, text: q('Mở Việc này ai lo? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who handles this job? Get 4 cases right on the first guess.') },
          { id: 'b8hv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một mùa nuôi con của hồng hoàng cần cùng lúc nhiều điều kiện?', 'Answer for yourself, then tick: why does one hornbill nesting season need several conditions at once?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: q('Hồng hoàng hiếm ở nước ta và thuộc nhóm được luật bảo vệ nghiêm nhất.', 'Great hornbills are rare in Vietnam and strictly protected by law.'), svg: figRare.svg, alt: figRare.alt },
              { text: q('Tới mùa đẻ, đôi chim tìm hốc có sẵn trong thân cây gỗ to còn sống.', 'In breeding season, a pair finds an existing hollow in a big live tree.'), svg: figFind.svg, alt: figFind.alt },
              { text: q('Chim mẹ chui vô, lấy phân và vụn trái trát miệng hốc, chừa đúng một khe hẹp.', 'The mother enters and seals the opening with droppings and fruit bits, leaving one slit.'), svg: figHollow.svg, alt: figHollow.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Chim bố nhốt chim mẹ lại? Không: chim mẹ tự chui vô và tự trát cửa từ bên trong.',
              'Does the father lock her in? No: the mother enters and seals the door from inside herself.')
          },
          {
            type: 'chain',
            items: [
              { text: q('Khe hẹp dài chừng 20 cm, rộng 5 cm giúp cản thú săn mồi; con nào thò mõm vô thì bị mổ.', 'The 20 by 5 cm slit blocks predators; any snout poking in gets pecked.'), svg: figDefense.svg, alt: figDefense.alt },
              { text: q('Chim mẹ đẻ, ấp 38 tới 40 ngày và thay lông; chim bố nuốt trái về ợ ra đưa qua khe.', 'She lays, incubates 38 to 40 days, and moults; the father regurgitates fruit through the slit.'), svg: figFeed.svg, alt: figFeed.alt },
              { text: q('Một khu rừng Thái Lan ghi nhận trái sung chiếm chừng 57% khối lượng đồ ăn mùa nuôi con.', 'One Thai forest study found figs made up about 57% of nesting-season food by mass.'), svg: figRealNum.svg, alt: figRealNum.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Rừng nhiều trái là đủ cho hồng hoàng? Không: còn phải có hốc đủ rộng và chỗ yên mới nuôi được con.',
              'Are plenty of figs enough? No: hornbills also need a wide hollow and quiet to raise chicks.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            items: [
              { text: q('Mùa làm tổ chừng 4 tháng; con lớn chút, mẹ phá cửa ra kiếm ăn, con ở trong tự trát lại.', 'Nesting lasts about 4 months; later the mother breaks out to forage while the chick reseals.'), svg: figRealNum.svg, alt: figRealNum.alt },
              { text: q('Hốc rộng, trái chín, chỗ yên: thiếu một thứ thì ít đôi nuôi được con, số chim trong quần thể khó tăng.', 'Wide hollow, ripe fruit, quiet: miss one and fewer pairs raise chicks, so the population grows slowly.'), svg: figThreeNeeds.svg, alt: figThreeNeeds.alt }
            ]
          },
          { type: 'check', question: Q_C2 },
          { type: 'callout', kind: 'warning', text: q(WARN_VI, WARN_EN) }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { text: q('Chim mẹ tự trát cửa hốc bằng phân và vụn trái, chừa khe hẹp.', 'The mother seals the hollow with droppings and fruit, leaving a slit.'), svg: figHollow.svg, alt: figHollow.alt },
          { text: q('Khe hẹp cản thú săn mồi, con nào thò mõm vô thì bị mổ.', 'The narrow slit blocks predators; anything poking in gets pecked.'), svg: figDefense.svg, alt: figDefense.alt },
          { text: q('Chim bố kiếm trái đưa qua khe suốt 38 tới 40 ngày ấp.', 'The father passes fruit through the slit during 38 to 40 days.'), svg: figFeed.svg, alt: figFeed.alt },
          { text: q('Mùa nuôi con cần đủ hốc rộng, rừng nhiều trái và chỗ yên.', 'Breeding needs a wide hollow, fruiting forest, and quiet.'), svg: figThreeNeeds.svg, alt: figThreeNeeds.alt },
          { text: q('Hồng hoàng hiếm ở nước ta và được luật bảo vệ nghiêm nhất.', 'Great hornbills are rare in Vietnam and strictly protected by law.'), svg: figRare.svg, alt: figRare.alt }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Hồng hoàng là sinh vật tiêu thụ trong hệ sinh thái rừng, gắn chặt với cây trái và các loài săn mồi.', 'Hornbills are consumers in forest ecosystems, tied closely to fruiting trees and predators.') },
          { lesson: 'b8-environment', note: q('Giữ rừng già yên tĩnh giúp bảo vệ môi trường sống, kích thước quần thể và cân bằng tự nhiên.', 'Keeping old forests quiet protects habitats, population size, and natural balance.') }
        ]
      },
      practice: {
        intro: q('Con vận dụng hiểu biết về hốc tổ, thức ăn và cân bằng tự nhiên để trả lời sáu câu sau.',
          'Use what you learned about hollows, food, and natural balance to answer six questions.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Con vận dụng vào các tình huống giả sử ngoài rừng và cách bảo vệ tổ chim an toàn.',
          'Apply these ideas to assumed forest scenarios and safe nest protection.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà: nhờ người lớn cắt giúp hai hộp giày: hộp 1 chừa một khe rộng 3 cm, hộp 2 cắt một cửa rộng 12 cm. Bỏ vô mỗi hộp 5 viên giấy vo tròn cỡ trái chanh. Dùng cây kẹp gắp đồ ăn giả làm mõm con thú, thử gắp giấy ra trong 10 giây. Làm 3 lần mỗi hộp, kẻ bảng ghi số viên lấy được. Viết 2 câu: cửa nào khó lấy hơn, và cái khe giống cái gì ở tổ hồng hoàng.',
          'Home mission: ask an adult to cut two shoeboxes—box 1 with a 3 cm slit, box 2 with a 12 cm opening. Put 5 lemon-sized paper balls in each. Use food tongs as a predator snout to pull balls out in 10 s. Repeat 3 times per box in a table. Write 2 sentences: which opening is harder, and what the slit matches in a hornbill nest.')
      },
      review: {
        cards: [
          {
            id: 'b8hv-r1',
            front: q('Hồng hoàng mẹ tự trát kín miệng hốc cây bằng gì và để làm gì?', 'What does a mother hornbill seal the hollow with, and why?'),
            back: q('Chim mẹ tự trát từ bên trong bằng phân và vụn trái, chừa khe hẹp để cản thú săn mồi ăn trứng và chim non.', 'She seals it from inside using droppings and fruit bits, leaving a narrow slit to block predators.')
          },
          {
            id: 'b8hv-r2',
            front: q('Trong 38 tới 40 ngày chim mẹ nằm ấp và thay lông, cái ăn của cả nhà do ai lo?', 'During the 38 to 40 days of incubation and moulting, who brings food?'),
            back: q('Chim bố bay đi kiếm trái (chủ yếu là sung), nuốt mang về rồi ợ ra từng trái đưa qua khe hẹp cho chim mẹ.', 'The father forages for fruit (mostly figs), flies back, and regurgitates pieces through the slit.')
          },
          {
            id: 'b8hv-r3',
            front: q('Một mùa nuôi con của hồng hoàng cần cùng lúc ba điều kiện nào?', 'Which three conditions does one hornbill nesting season need together?'),
            back: q('Cần cùng lúc cái hốc đủ rộng trong thân cây to, rừng có trái chín và chỗ yên tĩnh suốt mùa.', 'It needs a wide hollow in a large tree, fruiting forest, and a quiet spot all season.')
          },
          {
            id: 'b8hv-r4',
            front: q('Khi chim con lớn lên một chút, đôi chim bố mẹ và chim con làm gì tiếp?', 'Once the chick grows a bit bigger, what do the parents and chick do next?'),
            back: q('Chim mẹ phá cửa ra ngoài để cùng chim bố kiếm ăn; chim con ở bên trong tự trát lại miệng hốc.', 'The mother breaks out to forage with the father, and the chick inside reseals the entrance.')
          },
          {
            id: 'b8hv-r5',
            front: q('Khi đi rừng và gặp tổ chim, con cần nhớ quy tắc an toàn nào?', 'What safety rule should you remember when visiting a forest and spotting a nest?'),
            back: q(WARN_VI, WARN_EN)
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

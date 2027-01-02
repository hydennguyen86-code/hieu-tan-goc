/* Lesson c8-slow-prill v1 — Grade 8 extension: why coated slow-release fertilizer beads stay round after months.
 * Sources consulted (read 2026-12-31, [trích]):
 * - IFA CRF Backgrounder (2023), assets.fsnforum.fao.org/public/contributions/2023/IFA_CRF%20Backgrounder_0.pdf [trích]
 * - Haifa Multicote Agri Handbook (2024), haifa-group.com/sites/default/files/2024-03/Multicote_Agri_Handbook_final.pdf [trích]
 * - UW-Madison Extension A4127, frc.soils.wisc.edu/wp-content/uploads/sites/58/2021/11/A4127-Evaluating-PCU.pdf [trích]
 * - Safety: NHS poisoning, nhs.uk/conditions/poisoning/ [trích]; 115/113 (QĐ 1166/QĐ-TTg)
 * Real numbers: coated beads release over 2-18 months; Haifa 6-month type at 21 °C takes 3-4 months at 30 °C;
 * UW A4127 (for p3 explain only): damaged coating 60% in 8 days vs intact 12%.
 * All other numbers in games and questions are giả sử (assumed) for grade 8 reasoning.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|°C|tháng|ngày|phút|giọt|lớp|câu|chậu|hũ|hạt|nghìn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|°C|months|days|min|drops|layers|pots|jars|beads)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SHELL = '#ea580c', BEAD = '#ca8a04',
    WATER = '#0284c7', WET = '#bae6fd', POT = '#92400e', LEAF = '#15803d',
    PUSH = '#dc2626', OK = '#15803d';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function beadCore(cx, cy, r, wet, dots) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (wet ? WET : '#fef9c3') + '" stroke="' + SHELL + '" stroke-width="4.5"/>';
    var pts = [[-12, -10], [10, -10], [0, 0], [-12, 10], [10, 10], [0, -16], [0, 16]];
    for (var i = 0; i < dots && i < pts.length; i++) {
      s += '<circle cx="' + (cx + pts[i][0]) + '" cy="' + (cy + pts[i][1]) + '" r="4" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>';
    }
    return s;
  }
  function orchidPot(cx, y) {
    var s = '<polygon points="' + (cx - 46) + ',' + (y + 38) + ' ' + (cx + 46) + ',' + (y + 38) + ' ' + (cx + 34) + ',' + (y + 92) + ' ' + (cx - 34) + ',' + (y + 92) + '" fill="' + POT + '" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<path d="M' + cx + ',' + (y + 38) + ' Q' + (cx - 34) + ',' + (y + 4) + ' ' + (cx - 48) + ',' + (y + 18) + ' Q' + (cx - 24) + ',' + (y + 28) + ' ' + cx + ',' + (y + 38) + ' Z" fill="' + LEAF + '"/>';
    s += '<path d="M' + cx + ',' + (y + 38) + ' Q' + (cx + 34) + ',' + (y + 4) + ' ' + (cx + 48) + ',' + (y + 18) + ' Q' + (cx + 24) + ',' + (y + 28) + ' ' + cx + ',' + (y + 38) + ' Z" fill="' + LEAF + '"/>';
    return s;
  }

  /* ---------- lesson figures ---------- */
  var figHook = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    orchidPot(112, 92) +
    '<circle cx="112" cy="126" r="6" fill="' + BEAD + '"/><circle cx="126" cy="128" r="6" fill="' + BEAD + '"/><circle cx="98" cy="128" r="6" fill="' + BEAD + '"/>' +
    '<circle cx="288" cy="128" r="34" fill="#ffffff" stroke="' + SHELL + '" stroke-width="5"/>' +
    '<circle cx="288" cy="176" r="6" fill="' + WATER + '"/>' +
    S.t(200, 24, 'Mấy tháng vẫn tròn vo?', 'Still round after months?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 226, 'Ruột phân đi đâu rồi?', 'Where did the core go?', { size: 22, weight: 800, fill: INK })
  ), 'Chậu lan nâu đất có các hạt vàng nâu trên mặt và bên phải là một vỏ cam rỗng xẹp rỉ giọt nước xanh dương, kèm dấu hỏi.',
    'A brown orchid pot with yellow-brown beads on top and an empty orange shell dripping a blue water drop on the right, with a question mark.');

  var figShell = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    beadCore(112, 130, 42, false, 7) +
    '<circle cx="200" cy="130" r="9" fill="' + WATER + '"/>' +
    S.arrow(216, 130, 240, 130, WATER, 4) +
    beadCore(296, 130, 42, true, 7) +
    S.t(200, 24, 'Nước thấm qua lớp vỏ mỏng', 'Water seeps through shell', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 226, 'Ruột tan thành dịch đặc', 'Core forms strong solution', { size: 22, weight: 700, fill: WATER })
  ), 'Mặt cắt hạt phân: bên trái vỏ cam bọc các chấm trắng; giọt nước xanh thấm vô làm bên trong thành nền xanh nhạt có chấm trắng.',
    'Cross-section of a coated bead: orange shell around white solute dots; a blue water drop seeps in to form a light-blue concentrated solution inside.');

  var figOut = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    beadCore(118, 130, 42, true, 4) +
    S.arrow(170, 130, 228, 130, '#16a34a', 4) +
    '<circle cx="250" cy="112" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="268" cy="136" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="246" cy="152" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="332" cy="130" r="34" fill="#ffffff" stroke="' + SHELL + '" stroke-width="4.5"/>' +
    S.t(200, 24, 'Chất tan ra chỗ loãng dần', 'Solute seeps out slowly', { size: 22, weight: 800, fill: OK }) +
    S.t(200, 226, 'Vỏ không tan, ruột vơi dần', 'Shell stays, core empties', { size: 22, weight: 700, fill: LINE })
  ), 'Hạt có nền xanh nhạt nhả các chấm trắng theo mũi tên xanh lá ra ngoài; bên phải là vỏ cam rỗng không tan.',
    'A wet bead releases white solute dots along a green arrow; on the right is the empty insoluble orange shell.');

  /* Prompt exact spec: height 208; box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154 (placed AFTER c1) */
  var figRealNum = fig(wrap(400, 208,
    rect(0, 0, 400, 208, '#f8fafc', null, 0, 14) +
    S.t(200, 22, 'Số đo thật của hạt bọc vỏ', 'Real coated-bead figures', { size: 22, weight: 800, fill: INK }) +
    rect(10, 62, 380, 58, '#fef9c3', LINE, 2, 10) +
    S.t(200, 86, 'Nhả phân: 2 tới 18 tháng', 'Release: 2 to 18 months', { size: 22, weight: 800, fill: INK }) +
    rect(10, 132, 380, 58, '#ecfdf5', LINE, 2, 10) +
    S.t(200, 154, '21 °C: 6 th · 30 °C: 3–4', '21 °C: 6 mo · 30 °C: 3–4', { size: 22, weight: 800, fill: OK })
  ), 'Hai khung số thật: khung trên ghi hạt bọc vỏ nhả phân từ 2 tới 18 tháng; khung dưới ghi ở 21 °C là 6 tháng còn 30 °C còn 3 tới 4 tháng.',
    'Two real-data boxes: top shows 2 to 18 months release; bottom shows 6 months at 21 °C versus 3 to 4 months at 30 °C.');

  var figSlowBenefit = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    orchidPot(112, 90) +
    beadCore(288, 128, 36, true, 3) +
    S.arrow(242, 128, 186, 128, '#16a34a', 4) +
    S.t(200, 24, 'Ra từng ít, cây ăn lâu', 'Steady feed, less loss', { size: 22, weight: 800, fill: OK }) +
    S.t(200, 226, 'Tưới nước ít trôi phân hơn', 'Less washes away', { size: 22, weight: 700, fill: LINE })
  ), 'Hạt phân nhả từng chút chất tan về phía chậu lan giúp cây ăn lâu và ít bị nước tưới cuốn trôi.',
    'A coated bead releasing a steady trickle toward an orchid pot so the plant feeds longer with less washout.');

  var figSummary = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(14, 18, 180, 234, '#fef9c3', LINE, 2, 12) +
    rect(206, 18, 180, 234, '#ecfdf5', LINE, 2, 12) +
    S.t(104, 54, 'Hạt bọc vỏ', 'Coated bead', { size: 22, weight: 800, fill: SHELL }) +
    S.t(104, 126, 'Ruột dễ tan', 'Soluble core', { size: 22, weight: 700, fill: WATER }) +
    S.t(104, 198, 'Vỏ không tan', 'Shell stays', { size: 22, weight: 700, fill: LINE }) +
    S.t(296, 54, 'Nhả từ từ', 'Slow release', { size: 22, weight: 800, fill: OK }) +
    S.t(296, 126, 'Đặc → loãng', 'Strong→weak', { size: 22, weight: 700, fill: INK }) +
    S.t(296, 198, 'Ấm ra mau', 'Warm: faster', { size: 22, weight: 700, fill: PUSH })
  ), 'Tóm tắt hai cột: hạt bọc vỏ có ruột dễ tan và vỏ không tan; chất tan ra dần từ chỗ đặc sang chỗ loãng, đất ấm thì ra mau hơn.',
    'Two-column summary: coated beads have a soluble core and insoluble shell; solute moves from strong to weak, faster when warm.');

  /* Question figures — neutral frames (no #dcfce7 or #16a34a) */
  var figC1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(20, 62, 168, 130, '#f1f5f9', LINE, 2, 10) +
    rect(212, 62, 168, 130, '#f1f5f9', LINE, 2, 10) +
    '<circle cx="104" cy="126" r="32" fill="#ffffff" stroke="' + SHELL + '" stroke-width="4.5"/>' +
    beadCore(296, 126, 32, true, 6) +
    S.t(104, 24, 'Chậu A: nóng', 'Pot A: hot', { size: 22, weight: 800, fill: PUSH }) +
    S.t(296, 24, 'Chậu B: mát', 'Pot B: cool', { size: 22, weight: 800, fill: WATER }) +
    S.t(200, 224, 'Vì sao chậu A cạn mau?', 'Why empty faster?', { size: 22, weight: 800, fill: INK })
  ), 'Hai chậu sau 3 tháng: Chậu A chỗ nóng chỉ còn vỏ cam rỗng; Chậu B chỗ mát còn đầy chấm trắng bên trong, kèm dấu hỏi.',
    'Two pots after 3 months: hot Pot A has an empty orange shell while cool Pot B still has a full core, with a question mark.');

  var figC2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    '<circle cx="70" cy="126" r="24" fill="#fef9c3" stroke="' + SHELL + '" stroke-width="2"/>' +
    '<circle cx="156" cy="126" r="24" fill="#fef9c3" stroke="' + SHELL + '" stroke-width="4"/>' +
    '<circle cx="244" cy="126" r="24" fill="#fef9c3" stroke="' + SHELL + '" stroke-width="6"/>' +
    '<circle cx="330" cy="126" r="24" fill="#fef9c3" stroke="' + SHELL + '" stroke-width="8.5"/>' +
    S.t(200, 24, '4 mức dày vỏ bọc', '4 shell thicknesses', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Cách thử chắc nhất?', 'Surest fair test?', { size: 22, weight: 800, fill: PUSH })
  ), 'Bốn hạt phân cắt ngang có độ dày vành vỏ cam tăng dần từ trái sang phải, kèm dấu hỏi chọn cách thử chắc nhất.',
    'Four bead cross-sections with increasing orange shell thickness from left to right, asking for the surest test.');

  var figP1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(128, 72, 144, 114, '#e0f2fe', LINE, 2, 10) +
    path('M200,76 L200,182', SHELL, 4) +
    '<circle cx="146" cy="94" r="5" fill="#475569"/><circle cx="168" cy="112" r="5" fill="#475569"/><circle cx="148" cy="132" r="5" fill="#475569"/><circle cx="174" cy="146" r="5" fill="#475569"/><circle cx="150" cy="166" r="5" fill="#475569"/><circle cx="240" cy="128" r="5" fill="#475569"/>' +
    S.t(200, 24, 'Đặc ra loãng qua lớp mỏng', 'Strong to weak via wall', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Chuyện nào giống vậy?', 'Which case matches?', { size: 22, weight: 800, fill: PUSH })
  ), 'Một lớp mỏng ngăn đôi khung nước: bên trái nhiều chấm chất tan, bên phải ít chấm, kèm dấu hỏi.',
    'A thin layer splits a box of water: many solute dots on the left, few on the right, with a question mark.');

  var figP2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(34, 78, 144, 102, '#fef9c3', SHELL, 3, 10) +
    rect(222, 78, 144, 102, '#f1f5f9', LINE, 2, 10) +
    S.t(106, 134, '1 kg bọc', '1 kg coat', { size: 22, weight: 800, fill: INK }) +
    S.t(294, 134, '1 kg trần', '1 kg bare', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 24, 'Bọc vỏ có nhiều phân hơn?', 'More feed when coated?', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Bạn Vy sai ở đâu?', 'Where is Vy wrong?', { size: 22, weight: 800, fill: INK })
  ), 'Hai túi đều nặng 1 kg: túi trái là hạt bọc vỏ, túi phải là phân không bọc, kèm dấu hỏi bạn Vy sai ở đâu.',
    'Two 1 kg bags side by side—coated beads on the left and bare fertilizer on the right—asking where Vy is wrong.');

  var figP3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    path('M138,100 A36,36 0 0,0 138,166', SHELL, 5) +
    path('M156,96 A36,36 0 0,1 156,162', SHELL, 5) +
    '<circle cx="220" cy="116" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="242" cy="132" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="226" cy="148" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="264" cy="120" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    '<circle cx="268" cy="144" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
    S.t(200, 24, 'Giã vỡ hết vỏ trước khi rải', 'Crushed shells before use', { size: 22, weight: 800, fill: PUSH }) +
    S.t(200, 224, 'Chuyện gì dễ xảy ra?', 'What happens next?', { size: 22, weight: 800, fill: INK })
  ), 'Hình vỏ cam bị vỡ đôi và nhiều chấm trắng văng ra ngoài, kèm dấu hỏi chuyện gì dễ xảy ra nhất.',
    'A split orange shell with white core grains spilled out, asking what is most likely to happen.');

  var figP4 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(22, 64, 168, 124, '#fef9c3', LINE, 2, 10) +
    rect(210, 64, 168, 124, '#e0f2fe', LINE, 2, 10) +
    S.t(106, 98, 'Tổng 300 g', 'Total 300 g', { size: 22, weight: 800, fill: INK }) +
    S.t(106, 152, 'Vỏ 10%', 'Shell 10%', { size: 22, weight: 700, fill: SHELL }) +
    S.t(294, 98, 'Sau 3 tháng', '3 months', { size: 22, weight: 800, fill: INK }) +
    S.t(294, 152, 'Đã ra 60%', '60% out', { size: 22, weight: 700, fill: WATER }) +
    S.t(200, 24, 'Cân hạt phân bọc vỏ', 'Coated beads mass', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Còn bao nhiêu gam phân?', 'Grams of core left?', { size: 22, weight: 800, fill: PUSH })
  ), 'Hai khung dữ liệu: tổng 300 g hạt có vỏ chiếm 10%; sau 3 tháng 60% lượng phân đã ra ngoài, kèm dấu hỏi còn bao nhiêu gam phân.',
    'Two data cards: 300 g total beads with 10% shell; after 3 months 60% of the core has left, asking how many grams remain.');

  var figP5 = fig(wrap(400, 240,
    rect(0, 0, 400, 240, '#f8fafc', null, 0, 14) +
    [0, 1, 2, 3, 4].map(function (i) {
      var x = 20 + i * 74;
      return rect(x, 86, 56, 68, '#ffffff', LINE, 2, 8) +
        S.t(x + 28, 126, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: INK }) +
        (i < 4 ? S.arrow(x + 58, 120, x + 72, 120, '#0284c7', 3) : '');
    }).join('')
  ), 'Năm ô trống đánh số từ 1 đến 5 nối bằng mũi tên để xếp năm chặng hạt phân nhả chất tan.',
    'Five empty numbered boxes from 1 to 5 linked by arrows to order the five release stages.');

  var P6_ROWS = [
    ['A', 3, 95],
    ['B', 41, 22],
    ['C', 8, 47],
    ['D', 26, 64]
  ];
  var figP6 = fig(wrap(400, 300,
    rect(0, 0, 400, 300, '#f8fafc', null, 0, 14) +
    S.t(200, 22, 'Loại nào hợp cả hai mức?', 'Which fits both limits?', { size: 22, weight: 800, fill: INK }) +
    S.t(68, 72, 'Loại', 'Type', { size: 22, weight: 700, fill: LINE }) +
    S.t(196, 72, 'Tuần 1 (%)', 'Wk 1 (%)', { size: 22, weight: 700, fill: LINE }) +
    S.t(326, 72, 'Giá (k)', 'Price (k)', { size: 22, weight: 700, fill: LINE }) +
    P6_ROWS.map(function (r, i) {
      var y = 112 + i * 44;
      return rect(22, y, 356, 36, '#ffffff', '#94a3b8', 1.5, 6,
        ' class="trow" data-type="' + r[0] + '" data-w1="' + r[1] + '" data-p="' + r[2] + '"') +
        S.t(68, y + 25, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        S.t(196, y + 25, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        S.t(326, y + 25, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: INK });
    }).join('')
  ), 'Bảng bốn loại hạt A, B, C, D với phần trăm ra tuần đầu (3, 41, 8, 26%) và giá mỗi kí (95, 22, 47, 64 nghìn đồng).',
    'Table of four bead types A, B, C, D with first-week release (3, 41, 8, 26%) and price per kg (95, 22, 47, 64 thousand VND).');

  var figA1 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    orchidPot(200, 108) +
    path('M200,52 L200,82', LINE, 2.5) +
    rect(182, 74, 36, 22, '#fef3c7', LINE, 1.5, 5) +
    '<circle cx="194" cy="85" r="4" fill="' + BEAD + '"/><circle cx="206" cy="85" r="4" fill="' + BEAD + '"/>' +
    S.t(200, 24, 'Túi treo cao, lá nhạt dần', 'Bag hung high, pale leaves', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Nghi gì và kiểm sao?', 'Suspect & check what?', { size: 22, weight: 800, fill: PUSH })
  ), 'Chậu lan có túi lưới hạt phân treo cao trên móc thay vì đặt sát mặt chậu, kèm dấu hỏi nghi gì và kiểm sao.',
    'An orchid pot with its mesh fertilizer pouch hung high on the hook instead of resting on the pot, asking what to suspect and test.');

  var figA2 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    [0, 1, 2].map(function (i) {
      var x = 22 + i * 56;
      return rect(x, 70, 46, 86, POT, LINE, 1.5, 6) + rect(x + 6, 162, 34, 22, '#e0f2fe', LINE, 1.5, 4);
    }).join('') +
    [0, 1, 2].map(function (i) {
      var x = 216 + i * 56;
      return rect(x, 70, 46, 86, POT, LINE, 1.5, 6) + rect(x + 6, 162, 34, 22, '#e0f2fe', LINE, 1.5, 4);
    }).join('') +
    S.t(104, 24, '3 chậu bọc', '3 coated', { size: 22, weight: 700, fill: INK }) +
    S.t(296, 24, '3 chậu trần', '3 bare', { size: 22, weight: 700, fill: INK }) +
    S.t(200, 224, 'So nước đáy chậu sao?', 'How to compare fairly?', { size: 22, weight: 800, fill: PUSH })
  ), 'Sáu chậu đất giống nhau có khay hứng nước dưới đáy: ba chậu dùng hạt bọc và ba chậu dùng phân không bọc, kèm dấu hỏi.',
    'Six identical soil pots with catch trays underneath: three with coated beads and three with bare fertilizer, asking how to compare fairly.');

  var figA3 = fig(wrap(400, 270,
    rect(0, 0, 400, 270, '#f8fafc', null, 0, 14) +
    rect(46, 68, 118, 60, '#e2e8f0', LINE, 2, 10) +
    '<circle cx="92" cy="98" r="9" fill="' + BEAD + '"/><circle cx="118" cy="98" r="9" fill="' + BEAD + '"/>' +
    '<circle cx="295" cy="98" r="13" fill="' + BEAD + '"/>' +
    S.t(105, 162, 'Túi hạt', 'Bead bag', { size: 22, weight: 700, fill: LINE }) +
    S.t(295, 162, 'Một hạt', 'One bead', { size: 22, weight: 700, fill: LINE }) +
    S.t(200, 24, 'Em tưởng hạt phân là kẹo', 'Child thinks bead is candy', { size: 22, weight: 800, fill: INK }) +
    S.t(200, 224, 'Con nói và làm gì?', 'Say and do?', { size: 22, weight: 800, fill: INK })
  ), 'Túi hạt vàng nâu bên trái, một hạt lấy ra nằm bên phải, kèm dấu hỏi.',
    'A bag of yellow-brown beads on the left and one bead taken out on the right, with a question mark.');

  /* ---------- questions (11: c8pn-c1..a3, PLACES = [2,0,1,3,0,2,1,3]) ---------- */
  var Q_C1 = {
    id: 'c8pn-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử hai chậu lan cùng hạt và lượng nước. Chậu A ở sân thượng nóng, Chậu B ở góc mát. Sau 3 tháng, Chậu A còn vỏ rỗng, Chậu B còn đầy. Vì sao?',
      'Suppose two orchid pots get equal beads and water. Pot A sits on a hot terrace, Pot B in a cool corner. After 3 months, Pot A is empty, Pot B full. Why?'),
    figure: figC1,
    options: [
      opt('Vì nắng nóng làm vỏ nhựa chảy ra như sáp nên ruột phân rớt hết',
        'Because heat melts the plastic shell like wax so all the core drops right out', false,
        'Vỏ mà chảy ra thì Chậu A có còn mấy cái vỏ rỗng không?', 'If the shells had melted, would Pot A still have empty shells?'),
      opt('Vì chỗ nóng nước bốc hơi mau quá nên kéo luôn chất phân bay lên theo hơi nước', 'Because water evaporates fast in heat and carries the solid fertilizer into the air', false,
        'Nước muối phơi nắng cạn đi thì muối bay mất hay nằm lại?', 'When salt water dries in the sun, does the salt fly off or stay behind?'),
      opt('Vì ở chỗ nóng hơn thì nước và chất tan thấm qua lớp vỏ mau hơn nên ruột mau cạn',
        'Because in warmer soil, water and solute cross the shell faster', true,
        'Nhiệt độ cao hơn làm nước thấm vào và chất tan thấm ra qua lớp vỏ nhanh hơn hẳn.',
        'Higher temperature speeds up water entering and solute leaving through the coating.'),
      opt('Vì ở góc mát nước quá lạnh nên phân bón dễ tan bên trong vỏ hoàn toàn không tan được',
        'Because in the cool corner water is too cold for the soluble core to dissolve at all', false,
        'Nước mát có hoà tan được đường hay muối không?', 'Can cool water dissolve sugar or salt?')
    ],
    explain: q('Hai chậu chỉ khác nhiệt độ. Ở sân thượng nóng, nước thấm vào vỏ và chất tan thấm ra ngoài nhanh hơn nhiều, nên sau 3 tháng ruột hạt ở Chậu A đã cạn trước.',
      'The pots differ only in temperature. On the hot terrace, water enters and solute leaves through the shell much faster, emptying the beads sooner.')
  };

  var Q_C2 = {
    id: 'c8pn-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết riêng độ dày của vỏ có làm phân ra chậm hơn không. Cách thử nào chắc nhất?',
      'Suppose you want to test only whether shell thickness slows fertilizer release. Which test is surest?'),
    figure: figC2,
    options: [
      opt('Thử 4 mức dày vỏ, mỗi mức 3 hũ có 10 g hạt, cùng lượng nước và 25 °C, sau 30 ngày đo chất tan bằng máy',
        'Test 4 shell thicknesses, 3 jars of 10 g beads each, equal water at 25 °C, measuring solute after 30 days', true,
        'Chỉ đổi độ dày vỏ, giữ nguyên khối lượng hạt, nước, 25 °C, lặp 3 hũ mỗi mức và đo bằng máy.',
        'Only shell thickness varies while mass, water, and 25 °C stay fixed, replicated 3 times and measured by meter.'),
      opt('Thử 4 mức dày vỏ nhưng mỗi mức nhồi một loại phân khác nhau trong ruột, cũng đo chất tan bằng máy sau 30 ngày', 'Test 4 shell thicknesses but fill each one with a different fertilizer, then measure solute after 30 days', false,
        'Ruột khác nhau thì con biết chậm là do vỏ hay do ruột?', 'If the cores differ, is it the shell or the core?'),
      opt('Dùng một mức dày vỏ duy nhất rồi đặt 4 hũ ở 4 chỗ nóng lạnh khác nhau trong nhà để so',
        'Use just one shell thickness and place 4 jars at 4 different temperatures around the house', false,
        'Trong cách này, độ dày vỏ có thay đổi không?', 'Does the shell thickness change in this test?'),
      opt('Thử 4 mức dày vỏ, mỗi mức thả 1 hạt vô li nước rồi sau 30 ngày nhìn xem hạt nào còn tròn',
        'Test 4 thicknesses with 1 bead each in water, then after 30 days check which bead still looks round', false,
        'Hạt đã cạn ruột thì nhìn ngoài có khác hạt còn đầy không?', 'Does an empty bead look different from a full one?')
    ],
    explain: q('Muốn kiểm chứng riêng độ dày vỏ, phải giữ nguyên loại phân, khối lượng 10 g, lượng nước và 25 °C, lặp 3 hũ mỗi mức rồi đo lượng chất tan bằng máy sau 30 ngày.',
      'To isolate shell thickness, keep fertilizer type, 10 g mass, water, and 25 °C identical, replicate 3 jars per level, and measure dissolved solute after 30 days.')
  };

  var Q_P1 = {
    id: 'c8pn-p1', type: 'mcq', kind: 'connect',
    prompt: q('Nhớ lại bài Dung dịch: chuyện nào cũng là chất tan đi từ chỗ đặc ra chỗ loãng qua một lớp mỏng?',
      'From the Solutions lesson: which event is also a solute moving from strong to weak through a thin layer?'),
    figure: figP1,
    options: [
      opt('Cục nước đá bỏ trên đĩa ấm từ từ chảy thành vũng nước trong',
        'An ice cube on a warm plate slowly melts into a puddle of water', false,
        'Cục nước đá có đi qua lớp mỏng nào không?', 'Does the ice pass through any thin layer?'),
      opt('Túi trà lọc nhúng vô li nước ấm, màu nâu loang dần ra khắp li',
        'A tea bag dipped in a cup of water slowly spreads brown colour out', true,
        'Chất tan trong lá trà đậm đặc bên trong thấm dần qua lớp giấy lọc mỏng ra nước loãng bên ngoài.',
        'Concentrated tea solutes inside pass slowly through the thin filter paper into the weaker water outside.'),
      opt('Cát mịn khuấy lên rồi để yên thì từ từ lắng hết xuống đáy xô',
        'Fine sand stirred in a bucket slowly settles down to the bottom', false,
        'Cát có tan vào nước không?', 'Does sand dissolve in water?'),
      opt('Giọt dầu ăn rơi vô tô canh rồi nổi lên thành váng trên mặt nước',
        'Drops of cooking oil in soup float up as a film on the surface', false,
        'Dầu ăn có tan vào canh không?', 'Does cooking oil dissolve in soup?')
    ],
    explain: q('Giống hạt phân bọc vỏ, túi trà lọc giữ xác trà bên trong, còn chất tan đậm đặc thấm dần qua lớp giấy mỏng ra nước loãng bên ngoài.',
      'Like a coated bead, a tea bag holds the leaves inside while concentrated solutes seep through the thin paper into the weaker water.')
  };

  var Q_P2 = {
    id: 'c8pn-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Vy nói: “Một kí phân bọc vỏ nuôi cây được nhiều hơn một kí phân cùng loại không bọc, vì có thêm cái vỏ.” Vy sai ở đâu?',
      'Vy says: “One kilogram of coated fertilizer feeds plants more than one kilogram of bare fertilizer, because it has the shell too.” Where is Vy wrong?'),
    figure: figP2,
    options: [
      opt('Phân bọc vỏ không chứa chất nuôi cây mà chỉ có nước trong vỏ',
        'Coated beads hold no plant nutrients at all, only plain water inside the shell', false,
        'Nếu chỉ có nước thì cây lấy đâu ra chất để lớn mấy tháng nay?', 'If there were only water, what fed the plant for months?'),
      opt('Một kí phân bọc vỏ cân lên nặng hơn một kí phân không bọc, do có thêm vỏ', 'One kilogram of coated beads always weighs more than one kilogram of bare beads', false,
        'Một kí với một kí thì bên nào nặng hơn?', 'Which is heavier, one kilogram or one kilogram?'),
      opt('Phân không bọc vỏ gặp nước tưới thì không tan, nên rễ cây khó hút được', 'Bare fertilizer does not dissolve in watering water, so roots cannot absorb it', false,
        'Phân urê rải ruộng gặp nước thì ra sao?', 'What happens to urea spread on a wet field?'),
      opt('Vỏ không nuôi cây mà vẫn có khối lượng, nên ruột phân ít hơn chút',
        'The shell does not feed plants yet takes up mass, leaving less core', true,
        'Lớp vỏ chỉ giúp nhả từ từ chứ không phải chất nuôi cây, nên cùng 1 kg thì phần phân bên trong ít hơn một chút.',
        'The shell only slows release without feeding plants, so 1 kg of coated beads contains slightly less core fertilizer.')
    ],
    explain: q('Vỏ nhựa không nuôi cây nhưng vẫn tính vào tổng khối lượng 1 kg. Vì vậy cùng 1 kg, hạt bọc vỏ có ít phân hơn một chút; lợi thế của nó là nhả từ từ, ít bị rửa trôi.',
      'The plastic shell does not feed plants yet counts toward the 1 kg total, leaving slightly less core fertilizer; its real benefit is steady release with less runoff.')
  };

  var Q_P3 = {
    id: 'c8pn-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử con sốt ruột, lấy chày giã vỡ hết hạt phân bọc vỏ rồi mới rải vô chậu để cây ăn cho mau. Chuyện gì dễ xảy ra nhất?',
      'Suppose you grow impatient and crush all the coated beads with a pestle before spreading them so the plant feeds faster. What is most likely to happen?'),
    figure: figP3,
    options: [
      opt('Phân tan gần như một lượt làm nước quá đặc dễ cháy rễ, phần dư trôi theo nước tưới',
        'The core dissolves almost at once, harming roots while extra solute washes away', true,
        'Vỏ vỡ làm mất tác dụng nhả chậm: phân tan ồ ạt vừa dễ hại rễ vừa dễ trôi mất.',
        'Breaking the shell removes slow release: the surge of solute can burn roots and wash away.'),
      opt('Phân bên trong mất hết chất dinh dưỡng ngay lập tức nên không còn tan trong nước nữa',
        'The core loses all nutrients at once and can no longer dissolve in water', false,
        'Giã nhỏ cục đường thì đường có hết tan không?', 'Does crushing a sugar cube stop it from dissolving?'),
      opt('Mảnh vỏ vỡ sẽ tự dính liền lại thành vỏ mới dày hơn làm phân ngừng nhả hẳn',
        'The broken shell pieces fuse back into a thicker shell that stops release completely', false,
        'Cái li nhựa bể có tự liền lại được không?', 'Can a broken plastic cup heal itself?'),
      opt('Cây lan sẽ hút hết lượng phân đó trong một buổi sáng rồi lớn mau gấp mấy lần', 'The orchid takes up the entire dose in one single morning and then grows much faster', false,
        'Rễ nằm trong nước phân rất đặc thì có lợi hay có hại?', 'Is very strong fertilizer water good or bad for roots?')
    ],
    explain: q('Khi vỏ bị vỡ, ruột phân dễ tan tiếp xúc thẳng với nước và tan gần như một lượt (thử nghiệm ở Đại học Wisconsin cho thấy vỏ hư nhả tới 60% sau 8 ngày so với 12% khi vỏ nguyên). Dung dịch quá đặc dễ làm cháy rễ, phần dư bị nước tưới cuốn trôi.',
      'With shells broken, the soluble core dissolves almost at once (University of Wisconsin tests found damaged beads released 60% in 8 days vs 12% intact). Overly strong solution can burn roots while the rest washes away.')
  };

  var Q_P4 = {
    id: 'c8pn-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử vườn lan dùng 300 g hạt phân bọc vỏ. Vỏ chiếm 10% khối lượng hạt, phần còn lại là phân. Sau 3 tháng, 60% lượng phân đã ra ngoài. Trong vỏ còn bao nhiêu gam phân?',
      'Suppose an orchid nursery uses 300 g of coated beads. Shells make up 10% of the mass, and the rest is fertilizer. After 3 months, 60% of the fertilizer has left. How many grams of fertilizer remain inside?'),
    figure: figP4,
    answer: 108, tolerance: 0, unit: q('g', 'g'),
    commonErrors: [
      { value: 162, feedback: q('Số này là phần đã ra ngoài hay phần còn nằm trong vỏ?', 'Is this the part that left or the part still inside?') },
      { value: 120, feedback: q('Trong 300 g hạt, có phải chỗ nào cũng là phân không?', 'Is every gram of the 300 g really fertilizer?') },
      { value: 138, feedback: q('Đề hỏi phân còn lại, hay hỏi cả phân lẫn vỏ?', 'Does the question ask for fertilizer only, or fertilizer plus shell?') }
    ],
    hint: q('60% trong đề là 60% của cả hạt, hay của riêng phần phân?', 'Is the 60% a share of the whole beads or only of the fertilizer?'),
    wrongFeedback: q('Con đã tách vỏ ra khỏi phân chưa, và đề hỏi phần đã ra hay phần còn lại?', 'Have you separated shell from fertilizer, and does the question ask what left or what remains?'),
    explain: q('Khối lượng vỏ: 300 × 10% = 30 g, nên phân lúc đầu là 300 − 30 = 270 g. Sau 3 tháng đã ra 270 × 60% = 162 g, còn lại trong vỏ 270 − 162 = 108 g.',
      'Shell mass: 300 × 10% = 30 g, so starting fertilizer is 300 − 30 = 270 g. After 3 months, 270 × 60% = 162 g left, leaving 270 − 162 = 108 g inside.')
  };

  var Q_P5 = {
    id: 'c8pn-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp năm chặng hạt phân bọc vỏ nhả phân trong chậu lan theo đúng thứ tự xảy ra.',
      'Put the five stages of a coated fertilizer bead releasing nutrients in an orchid pot in order.'),
    figure: figP5,
    items: [
      { id: 's1', text: q('Tưới nước làm đất trong chậu ẩm lên.', 'Watering makes the soil in the pot moist.') },
      { id: 's2', text: q('Nước thấm qua lớp vỏ mỏng vào bên trong hạt.', 'Water seeps through the thin shell into the bead.') },
      { id: 's3', text: q('Phân tan vào nước tạo thành dung dịch đặc trong vỏ.', 'Fertilizer dissolves into a concentrated solution inside the shell.') },
      { id: 's4', text: q('Chất tan thấm dần từ trong vỏ ra nước trong đất.', 'Solute seeps slowly from the shell out into soil water.') },
      { id: 's5', text: q('Ruột phân cạn dần, chỉ còn lại cái vỏ xẹp.', 'The core empties out, leaving only a flat empty shell.') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Tưới nước làm ẩm đất, nước thấm qua vỏ vào trong, hoà tan phân thành dung dịch đặc, rồi chất tan thấm dần ra nước đất loãng cho tới khi ruột cạn chỉ còn vỏ xẹp.',
      'Watering moistens soil, water seeps in, fertilizer forms a strong solution inside, solute seeps out into weaker soil water, and finally only an empty shell remains.')
  };

  var Q_P6 = {
    id: 'c8pn-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn loại hạt (tuần đầu ra 3 tới 41%; giá 22 tới 95 nghìn đồng mỗi kg). Vườn giống cần tuần đầu ra nhiều nhất 12% và giá nhiều nhất 55 nghìn đồng. Chọn loại nào?',
      'Suppose the table lists four bead types (first-week release 3 to 41%; price 22 to 95 thousand VND per kg). A nursery needs at most 12% release and at most 55 thousand VND. Which fits?'),
    figure: figP6,
    options: [
      opt('Loại A, vì tuần đầu chỉ ra 3%, ít nhất bảng', 'Type A, because only 3% comes out in week one, the lowest of all', false,
        'Cột phân ra thì đạt, còn cột giá thì sao?', 'The release passes, but what about the price?'),
      opt('Loại B, vì mỗi kg giá 22 nghìn đồng, rẻ nhất trong bảng', 'Type B, because 22 thousand VND per kg is the cheapest in the table', false,
        'Cột giá thì đạt, còn cột phân ra thì sao?', 'The price passes, but what about the release?'),
      opt('Loại C, vì tuần đầu ra 8% và giá 47 nghìn đồng đều đạt mức cần', 'Type C, because 8% in the first week and 47 thousand VND both pass', true,
        '8% ít hơn mức 12%, còn 47 nghìn đồng thấp hơn mức 55 nghìn đồng.', '8% is less than 12%, and 47 thousand VND is below 55 thousand.'),
      opt('Loại D, vì 26% và 64 nghìn đồng đều nằm ở khoảng giữa, không cao cũng không thấp', 'Type D, because 26% and 64 thousand VND both sit in the middle of the table', false,
        'Đặt từng số của loại D cạnh mức cần có, số nào đạt?', 'Put each Type D number beside its limit. Which one passes?')
    ],
    explain: q('Loại A mắc quá, loại B ra nhiều quá, loại D hỏng cả hai. Chỉ loại C đạt: tuần đầu ra 8%, dưới mức 12%, và giá 47 nghìn đồng, dưới mức 55 nghìn đồng.', 'Type A costs too much, B releases too much, and D fails both. Only C passes: 8% is under 12% and 47 thousand VND is under 55 thousand.')
  };

  var Q_A1 = {
    id: 'c8pn-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử giàn lan nhà cô Ba hai tháng nay lá nhạt dần dù túi phân còn đầy. Phân, nắng, giờ tưới như cũ; chỉ mới treo túi lên cao trên móc. Nghi gì và kiểm sao?',
      'Suppose Aunt Ba’s orchids grew paler for two months though the bead bags stay full. Beads, sun, and watering are unchanged; only the bags moved high onto hooks. What to suspect and test?'),
    figure: figA1,
    options: [
      opt('Nghi nước tưới dạo này có chất lạ; tưới 3 chậu bằng nước cũ, 3 chậu bằng nước mưa, 30 ngày so màu lá', 'Suspect something odd in the water; give 3 pots tap water and 3 pots rainwater, then compare leaves at 30 days', false,
        'Nếu tại nước thì sao túi phân vẫn còn đầy?', 'If the water were to blame, why is the fertilizer bag still full?'),
      opt('Nghi túi treo cao không ướt nên hạt khô; thử 3 chậu đặt túi sát mặt, 3 chậu treo cao, 30 ngày cân hạt khô', 'Suspect high bags stay dry; test 3 bags at soil level against 3 hung high, then weigh the dry beads at 30 days', true,
        'Hạt bọc vỏ cần nước thấm vô mới tan; đặt 3 chậu sát mặt chậu và 3 chậu treo cao rồi cân hạt phơi khô sau 30 ngày sẽ rõ.',
        'Coated beads need moisture to dissolve; comparing 3 pot-level bags with 3 high-hung bags by dry weight after 30 days tests it.'),
      opt('Nghi túi hạt kì này là hàng hư; lấy 10 g hạt mới và 10 g hạt cũ ngâm hai hũ nước, 30 ngày đo chất tan', 'Suspect this batch is faulty; soak 10 g of new beads and 10 g of old ones in two jars, measure solute at 30 days', false,
        'Cô Ba có đổi loại phân không, hay đổi thứ khác?', 'Did the owner change the fertilizer, or something else?'),
      opt('Nghi rễ lan bị bệnh nên hút kém; lấy 3 cây lá nhạt và 3 cây lá xanh, nhờ thợ vườn so rễ hai nhóm với nhau', 'Suspect sick roots; have a gardener compare the roots of 3 pale plants with 3 green ones', false,
        'Rễ hút kém có làm hạt phân trong túi treo còn đầy không?', 'Would weak roots keep the beads in a hanging bag full?')
    ],
    explain: q('Thay đổi duy nhất là túi lưới bị treo lên cao nên nước tưới không thấm tới hạt; không có nước thì ruột không tan. So 3 chậu đặt túi sát mặt chậu với 3 chậu treo cao, cùng lượng hạt, sau 30 ngày cân hạt phơi khô sẽ kiểm chứng rõ.',
      'The only change is hanging the pouch high out of reach of water, leaving the beads dry and undissolved. Comparing 3 pot-level pouches against 3 high-hung pouches by dry weight after 30 days tests this fairly.')
  };

  var Q_A2 = {
    id: 'c8pn-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết dùng hạt bọc vỏ có làm nước chảy ra đáy chậu mang ít phân hơn phân không bọc không. So sao cho công bằng?',
      'Suppose you want to know whether coated beads lose less fertilizer in drainage water than bare fertilizer. Which comparison is fairest?'),
    figure: figA2,
    options: [
      opt('Dùng 2 chậu: một chậu đất cát bỏ hạt bọc tưới ít, một chậu đất thịt bỏ phân trần tưới nhiều, rồi nhìn màu nước chảy ra', 'Use 2 pots: sandy soil with coated beads watered lightly vs loam with bare beads watered heavily, eyeing water colour', false,
        'Hai chậu khác nhau mấy thứ? Nhìn màu có đo được phân không?', 'How many things differ? Can colour measure fertilizer?'),
      opt('Dùng 6 chậu trồng 6 loài hoa khác nhau, rải cùng 20 g hạt bọc và 20 g phân trần rồi so chiều cao cây sau 14 ngày',
        'Use 6 pots with 6 different flower species, spread 20 g coated vs 20 g bare, and compare plant height after 14 days', false,
        'Chiều cao cây có cho biết nước đáy chậu mang bao nhiêu phân không?', 'Does plant height tell you how much fertilizer drained away?'),
      opt('Tưới thật mạnh lên 1 chậu có hạt bọc vỏ trong 1 ngày rồi đo chất tan mà không cần chậu phân không bọc',
        'Pour heavy water over 1 coated-bead pot for 1 day and measure solute without any bare-fertilizer pot', false,
        'Chậu này đem so với chậu nào?', 'Which pot is this one compared with?'),
      opt('Dùng 6 chậu cùng đất không trồng cây: 3 bọc, 3 trần cùng khối lượng ruột phân, tưới đều và hứng đo nước đáy 14 ngày',
        'Use 6 identical bare-soil pots: 3 coated, 3 bare with equal core mass, equal watering, measuring drainage for 14 days', true,
        'Cùng đất không cây, cùng khối lượng phân bên trong, lặp 3 chậu mỗi nhóm và đo chất tan nước đáy 14 ngày.',
        'Identical plant-free soil, equal core mass, 3 replicates per group, and 14 days of metered drainage gives a fair test.')
    ],
    explain: q('So sánh công bằng cần 6 chậu cùng loại đất, không trồng cây (tránh rễ hút khác nhau): 3 chậu hạt bọc và 3 chậu không bọc có cùng khối lượng ruột phân, cùng lượng nước tưới, hứng nước đáy 14 ngày rồi đo chất tan bằng máy.',
      'A fair test uses 6 identical plant-free soil pots—3 coated and 3 bare with equal core fertilizer mass—watered identically while collecting and metering drainage water for 14 days.')
  };

  var Q_A3 = {
    id: 'c8pn-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy mấy hạt vàng nâu bóng bóng trong túi lưới chậu lan, tưởng là kẹo nên lấy một hạt đưa lên miệng. Con nói gì và làm gì?',
      'A young child spots glossy yellow-brown beads in an orchid pot pouch, thinks they are candy, and lifts one toward their mouth. What do you say and do?'),
    figure: figA3,
    points: [
      q('Nói ngay không phải kẹo và lấy hạt phân lại khỏi tay em.', 'Say at once it is not candy and take the bead back safely.'),
      q('Dắt em rửa tay bằng xà bông, nhờ người lớn cất túi phân lên cao.', 'Wash the child’s hands with soap and ask an adult to store the bag high.'),
      q('Nếu lỡ nuốt hay khó thở: kêu người lớn, gọi 115 hoặc 113 ngay.', 'If swallowed or breathing is hard: alert an adult and call 115 or 113.')
    ],
    model: q('Mình chặn lại ngay: “Không phải kẹo đâu, phân bón cho cây đó!” Mình lấy hạt lại, dắt em đi rửa tay bằng xà bông, rồi nhờ người lớn cất túi phân lên cao. Lỡ em nuốt hay khó thở thì kêu người lớn, gọi 115 hoặc 113 ngay.', 'I stop them at once: “That is plant fertilizer, not candy!” I take the bead back, help them wash hands with soap, and ask an adult to store the bag up high. If they swallow any or struggle to breathe, I call an adult and 115 or 113 now.'),
    explain: q('Ngăn kịp thời, rửa tay xà bông, cất xa tầm với và gọi cấp cứu 115 hoặc 113 ngay khi nghi nuốt hay có dấu hiệu khó thở là cách xử lí an toàn nhất.',
      'Stopping the child at once, washing hands with soap, storing beads out of reach, and calling 115 or 113 if ingestion or breathing trouble is suspected keeps the child safe.')
  };

  var WARN_VI = 'Hạt phân không phải kẹo: cất cao, sờ xong rửa tay xà bông. Lỡ nuốt hay khó thở: kêu người lớn, gọi 115 hoặc 113 ngay.';
  var WARN_EN = 'Fertilizer beads are not candy: store high and wash hands with soap. If swallowed or breathing is hard: call an adult and 115 or 113.';

  KL.registerLesson({
    id: 'c8-slow-prill', version: 1, subject: 'chemistry', grade: 8,
    title: q('Hạt phân trong chậu lan mấy tháng vẫn tròn vo: nó có tan không?',
      'Beads in the orchid pot still look whole after months: did they dissolve?'),
    summary: q('Bài mở rộng: vì sao hạt phân tan chậm trong chậu lan mấy tháng vẫn tròn vo dù tưới nước mỗi ngày?',
      'Extension: why do slow-release fertilizer beads stay round for months despite daily watering?'),
    terms: [
      { vi: 'dung dịch', en: 'solution' },
      { vi: 'chất tan', en: 'solute' },
      { vi: 'dung môi', en: 'solvent' },
      { vi: 'nồng độ', en: 'concentration' },
      { vi: 'đặc', en: 'concentrated' },
      { vi: 'loãng', en: 'dilute' },
      { vi: 'phân bón', en: 'fertilizer' },
      { vi: 'khối lượng', en: 'mass' },
      { vi: 'phần trăm', en: 'percentage' },
      { vi: 'nhiệt độ', en: 'temperature' }
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Cách trồng lan, Hoa lan Anabe', verified: '2027-01-02',
        title: q('Làm túi phân tan chậm cho chậu hoa lan', 'Making slow-release fertilizer pouches for orchid pots (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=6fdBpZ4i14o'
      },
      {
        kind: 'video', lang: 'en', source: 'Top Crop Manager', verified: '2027-01-02',
        title: q('Hạt đạm bọc vỏ nhả phân ra sao? (tiếng Anh)', 'How a coated nitrogen granule releases its feed'),
        url: 'https://www.youtube.com/watch?v=Hi1YRLOs0Ok'
      }
    ],
    steps: {
      hook: {
        scenario: q('Chậu lan của ông ngoại có túi lưới đựng hạt vàng nâu từ trước Tết. Tưới ngày nào cũng ướt mà hạt vẫn tròn vo. Ông nhón một hạt bóp nhẹ rồi rửa tay: hạt xẹp lép, rỉ chút nước, chỉ còn vỏ mỏng dính.',
          'Grandpa’s orchid pot has held yellow-brown beads in a mesh pouch since before Tet. Watered daily, they still look round. Grandpa gently pinches one and washes his hands: it collapses, leaking a drop, leaving only a thin shell.'),
        figure: figHook,
        prompt: q('Phân urê rải ruộng gặp nước là tan mất, còn hạt này vẫn tròn vo mà ruột trống rỗng. Chuyện gì đã xảy ra?',
          'Bare urea vanishes fast in water, yet this bead stays round while its inside is empty. What happened?'),
        options: [
          { text: q('Hạt phân này không tan trong nước nên suốt mấy tháng vẫn nằm nguyên vẹn', 'These beads do not dissolve in water, so they stayed intact for months'), correct: false },
          { text: q('Ruột phân đã tan vào nước và thấm dần ra ngoài qua lớp vỏ không tan', 'The core dissolved and seeped out slowly through an insoluble shell'), correct: true },
          { text: q('Mấy con kiến nhỏ đã đục lỗ gặm sạch hết phần ruột phân bên trong vỏ', 'Tiny ants chewed holes and carried away all the fertilizer inside'), correct: false }
        ],
        reveal: q('Ruột hạt là phân dễ tan được bọc trong một lớp vỏ nhựa mỏng không tan. Nước thấm vào hoà tan ruột rồi chất tan đi dần ra ngoài, nên vỏ vẫn tròn dù ruột đã vơi sạch.',
          'The core is soluble fertilizer inside a thin insoluble plastic shell. Water seeps in, dissolves the core, and solute leaves slowly, so the shell stays round even when empty.')
      },
      explore: {
        intro: q('Có hai trò chơi với các tình huống giả sử. Trò một đoán phân ra chậm hay mau hơn; trò hai phân loại hiện tượng. Chỉ tính lần đoán đầu tiên của mỗi câu.',
          'There are two games with assumed cases. Game one predicts slower or faster release; game two classifies everyday events. Only your first guess counts.'),
        widget: 'c8-slow-prill/lab',
        tasks: [
          { id: 'c8pn-t1', auto: true, text: q('Mở Phân ra ngoài chậm hơn hay mau hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does fertilizer release slower or faster? Get 4 cases right on the first guess.') },
          { id: 'c8pn-t2', auto: true, text: q('Mở Chuyện này thuộc loại nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which type of event is this? Get 4 cases right on the first guess.') },
          { id: 'c8pn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao ruột hạt phân đã ra hết mà nhìn ngoài vỏ vẫn tròn?', 'Answer for yourself, then tick: why does the bead still look round after its core has left?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: q('Loại hạt bọc vỏ gồm ruột phân bón dễ tan nằm bên trong một lớp vỏ nhựa rất mỏng.', 'Coated slow-release beads hold soluble fertilizer inside a very thin plastic shell.'), svg: figShell.svg, alt: figShell.alt },
              { text: q('Khi đất ẩm, nước là dung môi thấm từ từ qua lớp vỏ vào trong hạt.', 'In moist soil, water as solvent seeps slowly through the shell into the bead.'), svg: figShell.svg, alt: figShell.alt },
              { text: q('Phân tan vào chút nước ấy tạo thành một dung dịch có nồng độ rất đặc.', 'The fertilizer dissolves in that water, forming a very concentrated solution inside.'), svg: figOut.svg, alt: figOut.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hạt còn tròn là phân chưa tan chút nào? Không: vỏ không tan, còn ruột phân đã tan và ra dần.',
              'Still round means nothing dissolved? No: the shell stays, while the core dissolved and seeped out.')
          },
          {
            type: 'chain',
            items: [
              { text: q('Nước ngoài đất loãng hơn nhiều, nên chất tan thấm dần từ chỗ đặc ra chỗ loãng.', 'Soil water outside is far more dilute, so solute seeps from strong to weak.'), svg: figOut.svg, alt: figOut.alt },
              { text: q('Nhờ ra mỗi ngày một ít, cây có phân ăn lâu và nước tưới ít cuốn trôi hơn.', 'Releasing a little each day feeds plants longer and less washes away when watered.'), svg: figSlowBenefit.svg, alt: figSlowBenefit.alt }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Phân tan chậm là loại phân khó tan trong nước? Không: ruột vẫn là phân dễ tan, chậm là nhờ lớp vỏ.',
              'Is it hard-to-dissolve fertilizer? No: the core is soluble; the shell slows its release.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            items: [
              { text: q('Tuỳ loại vỏ, hạt bọc vỏ nhả phân trong chừng 2 tới 18 tháng.', 'Depending on the shell, coated beads release fertilizer over about 2 to 18 months.'), svg: figRealNum.svg, alt: figRealNum.alt },
              { text: q('Có loại hạt nhả trong 6 tháng khi đất 21 °C, mà chỉ 3 tới 4 tháng khi đất 30 °C.', 'One bead type lasts 6 months at 21 °C, but only 3 to 4 months at 30 °C.'), svg: figRealNum.svg, alt: figRealNum.alt },
              { text: q('Nhiều loại vỏ nhựa rã rất chậm, nên người ta đang làm loại vỏ tự rã mau hơn.', 'Many plastic shells break down very slowly, so faster-degrading coatings are being developed.'), svg: figOut.svg, alt: figOut.alt }
            ]
          },
          { type: 'check', question: Q_C2 },
          { type: 'callout', kind: 'warning', text: q(WARN_VI, WARN_EN) }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { text: q('Hạt bọc vỏ có ruột phân dễ tan và vỏ nhựa không tan.', 'Coated beads have a soluble core and an insoluble shell.'), svg: figShell.svg, alt: figShell.alt },
          { text: q('Nước thấm qua vỏ làm phân tan thành dung dịch rất đặc.', 'Water seeps in and turns the core into a strong solution.'), svg: figShell.svg, alt: figShell.alt },
          { text: q('Chất tan thấm dần từ chỗ đặc trong vỏ ra đất loãng.', 'Solute seeps slowly from inside the shell out to soil.'), svg: figOut.svg, alt: figOut.alt },
          { text: q('Nhả từ từ giúp cây ăn lâu và ít trôi hơn khi tưới.', 'Slow release feeds plants longer with less loss to watering.'), svg: figSlowBenefit.svg, alt: figSlowBenefit.alt },
          { text: q('Tuỳ loại vỏ và nhiệt độ, hạt nhả trong 2 tới 18 tháng.', 'Depending on shell and warmth, release takes 2 to 18 months.'), svg: figRealNum.svg, alt: figRealNum.alt }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nước là dung môi hoà tan ruột phân thành dung dịch đặc rồi chất tan đi dần sang nước đất loãng.', 'Water acts as solvent, dissolving the core into a concentrated solution before solute moves to dilute soil water.') },
          { lesson: 'c8-fertilizers', note: q('Nhả phân từ từ giúp rễ hút đều hơn và hạn chế lượng phân bón bị nước tưới rửa trôi.', 'Steady release lets roots absorb nutrients evenly and reduces fertilizer washed away by watering.') }
        ]
      },
      practice: {
        intro: q('Con vận dụng kiến thức về dung dịch, nồng độ và hạt bọc vỏ để giải sáu câu sau.',
          'Apply what you learned about solutions, concentration, and coated beads to six questions.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Con vận dụng vào các tình huống giả sử ngoài vườn và cách giữ an toàn cho em nhỏ.',
          'Apply these ideas to assumed garden scenarios and keeping young children safe.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (không đụng tới phân bón): lấy hai cục đường, nhỏ lên mỗi cục 2 giọt siro đỏ. Cục 1 để trần; cục 2 gói trong 3 lớp khăn giấy, cột chỉ. Thả nhẹ vô hai li nhựa nước nguội bằng nhau, đừng khuấy. Cứ 2 phút nhìn một lần trong 10 phút, chấm độ đỏ của nước từ 0 tới 3 rồi kẻ bảng. Viết 2 câu: li nào đỏ mau hơn, và lớp khăn giấy giống bộ phận nào của hạt phân.',
          'Home mission (no fertilizer used): put 2 drops of red syrup on each of two sugar cubes. Leave cube 1 bare; wrap cube 2 in 3 layers of tissue paper tied with thread. Gently drop them into two equal plastic cups of cool water without stirring. Check every 2 min for 10 min, scoring redness 0 to 3 in a table. Write 2 sentences: which cup turns red faster, and what part of the bead the tissue represents.')
      },
      review: {
        cards: [
          {
            id: 'c8pn-r1',
            front: q('Vì sao hạt phân bọc vỏ tưới mấy tháng vẫn tròn vo nhưng bóp thì xẹp?', 'Why do coated fertilizer beads stay round for months yet flatten when pinched?'),
            back: q('Vì lớp vỏ nhựa không tan nên giữ nguyên dáng tròn, còn ruột phân dễ tan bên trong đã tan và thấm dần ra đất.', 'The insoluble plastic shell keeps its round shape while the soluble core inside has dissolved and seeped out.')
          },
          {
            id: 'c8pn-r2',
            front: q('Chất tan rời khỏi hạt phân bọc vỏ theo chiều nồng độ nào?', 'In which concentration direction does solute leave a coated bead?'),
            back: q('Nước thấm qua vỏ tạo dung dịch rất đặc bên trong, rồi chất tan thấm dần sang nước đất loãng hơn bên ngoài.', 'Water seeps in to form a strong solution inside, then solute seeps out into the more dilute soil water.')
          },
          {
            id: 'c8pn-r3',
            front: q('Đất ấm hơn hay vỏ mỏng hơn làm hạt bọc vỏ nhả phân nhanh hay chậm hơn?', 'Does warmer soil or a thinner shell make coated beads release faster or slower?'),
            back: q('Đất ấm hơn hoặc vỏ mỏng hơn đều làm nước và chất tan thấm qua vỏ mau hơn, nên phân ra nhanh hơn.', 'Both warmer soil and a thinner shell let water and solute cross faster, speeding up release.')
          },
          {
            id: 'c8pn-r4',
            front: q('Dùng hạt phân bọc vỏ có lợi gì so với rải phân tan nhanh một lượt?', 'What is the advantage of coated beads over spreading fast-dissolving fertilizer at once?'),
            back: q('Phân ra mỗi ngày một ít giúp cây ăn lâu hơn, tránh nước đất quá đặc và giảm lượng phân trôi theo nước tưới.', 'Releasing a little each day feeds plants longer, avoids overly strong soil water, and reduces washout.')
          },
          {
            id: 'c8pn-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi nhà có túi hạt phân tan chậm?', 'What safety rule must you remember when coated fertilizer beads are at home?'),
            back: q(WARN_VI, WARN_EN)
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: b8-creeper-snail — Ốc len leo cây: sao biết nước sắp lớn? /
 * Mangrove creeper snails: how do they beat the tide?
 * Bài mở rộng phần Môi trường và nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-cl-why: b8cl-c1 b8cl-p1 b8cl-p2 b8cl-p3 b8cl-a1
 * - b8-cl-act: b8cl-c2 b8cl-p4 b8cl-p5 b8cl-p6 b8cl-a2 b8cl-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Vannini et al., Marine Biology 2008, https://link.springer.com/article/10.1007/s00227-007-0877-8 [trích]:
 *   ở Kenya, nước lớn ốc ở trên thân cây, nước ròng xuống đất ăn; đổi ốc giữa bãi cao và bãi thấp thì
 *   chúng vẫn theo giờ cũ khoảng 5–6 con nước rồi mới chỉnh theo chỗ mới.
 * - Lazzeri et al. 2014, https://doi.org/10.1016/j.jembe.2014.04.024 [trích]:
 *   leo trước khi nước tới 2–3 giờ, dừng cao hơn mực nước sắp tới khoảng 40 cm; leo cả ống nhựa cao 2 m;
 *   dấu hiệu ốc dùng để đoán độ cao nước vẫn chưa rõ.
 * - Trường Đại học Cần Thơ (nuôi ốc len ở Ngọc Hiển, Cà Mau),
 *   https://demo-ojs.cusc.vn/index.php/ctujsvn/article/download/908/2911/2911 [trích]:
 *   mật độ 10, 20, 30 con/m² cho tỉ lệ sống 86,3%, 64,3%, 32,2%; triều lên xuống 2 lần/ngày, ngập 3–5 giờ; ăn tảo và mùn bã.
 * - Trường Đại học Cần Thơ, https://qldiem.ctu.edu.vn/ql/docgia/tacgia-60473/baibao-14036.html [trích]:
 *   ốc len Cà Mau sinh sản rộ từ tháng 9 tới tháng 11.
 * - Truyền hình Quảng Ngãi (YouTube): https://www.youtube.com/watch?v=JmF7NO6epto [xem, tiếng Việt]
 * - WFSU Public Media (YouTube): https://www.youtube.com/watch?v=QRX3W4hYQFs [xem, tiếng Anh]
 *
 * Quy ước số liệu & độ chắc chắn: số 2–3 giờ và 40 cm đo ở loài cùng chi tại Kenya, chưa đo ở ốc len Việt Nam;
 * dấu hiệu ốc dùng để đoán độ cao con nước còn đang được tìm hiểu; lí do leo cây có thể gồm cả tránh ngập lẫn
 * tránh sinh vật ăn thịt; mọi số trong câu hỏi (trừ số đo Ngọc Hiển ở p1) và Phòng thử đều ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    TRUNK = '#78350f', TRUNK_ST = '#451a03',
    MUD = '#d6c7b2', MUD_ST = '#a8a29e',
    WATER = '#bae6fd', WATER_ST = '#0284c7',
    SNAIL = '#d97706', SNAIL_ST = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|m|giờ|phút|con|ngày|lúc|cây|câu|tháng)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|m|h|hours?|min|snails?|days?|times?|trees?|sentences?|months?)(?![a-z])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || AMBER, w || 3.2); }

  function snail(cx, cy) {
    return '<polygon points="' + (cx - 10) + ',' + (cy - 5) + ' ' + (cx + 10) + ',' + (cy - 1.5) + ' ' + (cx + 10) + ',' + (cy + 1.5) + ' ' + (cx - 10) + ',' + (cy + 5) + '" fill="' + SNAIL + '" stroke="' + SNAIL_ST + '" stroke-width="1.3"/>' +
      '<line x1="' + (cx - 3) + '" y1="' + (cy - 3.5) + '" x2="' + (cx - 3) + '" y2="' + (cy + 3.5) + '" stroke="' + TRUNK_ST + '" stroke-width="1"/>' +
      '<line x1="' + (cx + 3) + '" y1="' + (cy - 2.5) + '" x2="' + (cx + 3) + '" y2="' + (cy + 2.5) + '" stroke="' + TRUNK_ST + '" stroke-width="1"/>';
  }
  function crab(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="7" fill="' + RED + '" stroke="#991b1b" stroke-width="1.4"/>' +
      '<path d="M' + (cx - 10) + ',' + (cy - 3) + ' Q' + (cx - 18) + ',' + (cy - 10) + ' ' + (cx - 14) + ',' + (cy - 14) + '" fill="none" stroke="' + RED + '" stroke-width="2.2"/>' +
      '<path d="M' + (cx + 10) + ',' + (cy - 3) + ' Q' + (cx + 18) + ',' + (cy - 10) + ' ' + (cx + 14) + ',' + (cy - 14) + '" fill="none" stroke="' + RED + '" stroke-width="2.2"/>';
  }
  function mangrove(cx, topY, botY, w) {
    var hw = (w || 26) / 2;
    return '<path d="M' + (cx - hw + 2) + ',' + (botY - 14) + ' Q' + (cx - hw - 18) + ',' + (botY - 6) + ' ' + (cx - hw - 24) + ',' + (botY + 6) +
      ' M' + (cx + hw - 2) + ',' + (botY - 14) + ' Q' + (cx + hw + 18) + ',' + (botY - 6) + ' ' + (cx + hw + 24) + ',' + (botY + 6) + '" fill="none" stroke="' + TRUNK + '" stroke-width="3.4"/>' +
      rect(cx - hw, topY, w || 26, botY - topY, TRUNK, TRUNK_ST, 1.8, 3);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(14, 96, 372, 22, MUD, MUD_ST, 1.2, 4) +
    mangrove(286, 16, 100, 28) +
    snail(96, 94) + snail(156, 94) + snail(286, 54) +
    go(118, 86, 250, 86, AMBER, 3) + go(268, 82, 268, 42, AMBER, 3) +
    lab(200, 146, 'chưa có nước, sao ốc đã leo?', 'still dry—why climb early?', RED, 22) +
    same(200, 194, '?', RED, 26),
    220
  );

  var figLowHigh = card(
    rect(14, 92, 174, 24, MUD, MUD_ST, 1.2, 4) +
    mangrove(100, 16, 96, 24) + snail(58, 90) + snail(142, 90) +
    rect(212, 62, 174, 54, WATER, WATER_ST, 1.2, 4) +
    rect(212, 96, 174, 20, MUD, MUD_ST, 1.2, 4) +
    mangrove(300, 16, 98, 24) + snail(300, 34) + crab(254, 86) +
    lab(100, 148, 'nước ròng: ăn', 'low tide: feed', AMBER, 22) +
    lab(300, 148, 'nước lớn: leo', 'high tide: up', BLUE, 22),
    186
  );

  var figFactors = card(
    rect(14, 62, 372, 54, WATER, WATER_ST, 1.2, 6) +
    rect(14, 96, 372, 20, MUD, MUD_ST, 1.2, 4) +
    mangrove(200, 14, 98, 26) + snail(200, 34) + crab(110, 84) +
    lab(104, 148, 'vô sinh: nước', 'abiotic: tide', BLUE, 22) +
    lab(296, 148, 'hữu sinh: cây', 'biotic: tree', GREEN, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo ở Kenya (cùng chi)', 'Measured in Kenya (kin)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Leo trước nước 2–3 giờ', 'Climbs 2–3 h before tide', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Cao hơn mực nước ≈ 40 cm', '≈ 40 cm above tide line', AMBER, 22),
    208
  );

  var figSummary = card(
    rect(14, 82, 174, 24, MUD, MUD_ST, 1.2, 4) + mangrove(100, 14, 86, 22) + snail(62, 80) +
    rect(212, 54, 174, 52, WATER, WATER_ST, 1.2, 4) + mangrove(300, 14, 88, 22) + snail(300, 28) + crab(254, 80) +
    path('M200,118 V222', '#cbd5e1', 2) +
    lab(100, 148, 'ròng xuống ăn', 'low: graze mud', AMBER, 22) +
    lab(300, 148, 'lớn lên thân', 'high: up trunk', BLUE, 22) +
    lab(100, 198, 'né ngập, cua', 'dodge tide/crab', RED, 22) +
    lab(300, 198, 'dấu: chưa rõ', 'cue: unknown', SLATE, 22),
    236
  );

  var figC1 = card(
    rect(14, 96, 174, 20, MUD, MUD_ST, 1.2, 4) + mangrove(100, 24, 98, 22) + snail(100, 52) +
    go(188, 66, 212, 66, AMBER, 3) +
    rect(216, 84, 170, 32, MUD, MUD_ST, 1.2, 4) + mangrove(300, 16, 88, 22) + snail(300, 44) +
    lab(100, 142, 'thấp -> cao', 'low -> high', BLUE, 22) +
    lab(300, 142, 'vài con nước', 'several tides', AMBER, 22) +
    lab(200, 194, 'vì sao ốc chậm đổi giờ?', 'why slow to shift time?', RED, 22),
    228
  );

  var figC2 = card(
    rect(14, 94, 372, 22, MUD, MUD_ST, 1.2, 4) +
    mangrove(200, 18, 96, 26) + snail(140, 92) + snail(200, 56) +
    lab(200, 142, 'leo trước hay chờ nước chạm?', 'early or when touched?', INK, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which check is best?', RED, 22),
    228
  );

  var figP1 = card(
    rect(18, 20, 170, 90, '#f8fafc', SLATE, 1.5, 8) +
    snail(66, 52) + snail(136, 52) + snail(100, 84) +
    rect(212, 20, 170, 90, '#f8fafc', SLATE, 1.5, 8) +
    snail(244, 42) + snail(278, 42) + snail(312, 42) + snail(346, 42) +
    snail(260, 74) + snail(296, 74) + snail(332, 74) +
    lab(103, 142, '10/m²: 86%', '10/m²: 86%', BLUE, 22) +
    lab(297, 142, '30/m²: 32%', '30/m²: 32%', AMBER, 22) +
    lab(200, 194, 'sao thả dày chết nhiều?', 'why do crowded die more?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Ốc trên cây là bị lạc,', 'Snails on bark are lost,', INK, 22) +
    lab(200, 102, 'gỡ thả xuống nước thôi!', 'drop them in water!', BLUE, 22) +
    lab(200, 184, 'Bạn Đạt sai ở đâu?', 'Where is Dat wrong?', RED, 22),
    224
  );

  var figP3 = card(
    rect(14, 44, 372, 72, WATER, WATER_ST, 1.3, 6) +
    rect(14, 96, 372, 20, MUD, MUD_ST, 1.2, 4) +
    rect(118, 80, 26, 18, TRUNK, TRUNK_ST, 1.6, 2) +
    rect(256, 80, 26, 18, TRUNK, TRUNK_ST, 1.6, 2) +
    crab(200, 86) +
    lab(200, 142, 'gốc 20 cm · nước 80 cm', '20 cm stump · 80 cm tide', BLUE, 22) +
    lab(200, 194, 'vài tháng sau số ốc ra sao?', 'snail count months later?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Bùn 160 · nước lên 80 cm', 'Mud 160 · tide 80 cm', INK, 22) +
    lab(200, 110, 'Bò đều 4 cm mỗi phút', 'Crawls 4 cm per min', BLUE, 22) +
    lab(200, 194, 'ốc bò mất bao lâu?', 'how many min in total?', RED, 22),
    236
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
      ['A', '35', '9', '9'],
      ['B', '6', '4', '4'],
      ['C', '28', '4', '4'],
      ['D', '10', '0,5', '0.5']
    ];
    var s = lab(56, 28, 'Khu', 'Site', SLATE, 22) +
      lab(182, 28, 'Cây/100 m²', 'Trees/100 m²', SLATE, 22) +
      lab(320, 28, 'Giờ ngập', 'Hours', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-site="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(182, y0 + 24, r[1], INK, 22) +
        lab(320, y0 + 24, r[2], r[3], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 20 cây · 3–5 giờ: ?', '≥ 20 trees · 3–5 h: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(18, 22, 168, 88, MUD, SLATE, 1.8, 6) +
    '<line x1="18" y1="96" x2="54" y2="96" stroke="' + RED + '" stroke-width="4" stroke-dasharray="6,4"/>' +
    snail(76, 62) + snail(136, 62) +
    rect(214, 22, 168, 88, MUD, SLATE, 1.8, 6) +
    snail(250, 48) + snail(300, 48) + snail(348, 48) + snail(274, 82) + snail(326, 82) +
    lab(102, 142, 'trái: còn ½', 'left: ½ left', AMBER, 22) +
    lab(298, 142, 'phải: kín, đủ', 'right: intact', BLUE, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    rect(14, 86, 174, 26, MUD, MUD_ST, 1.2, 4) + mangrove(100, 20, 88, 22) + snail(100, 56) +
    '<line x1="20" y1="74" x2="180" y2="74" stroke="' + WATER_ST + '" stroke-width="2" stroke-dasharray="5,4"/>' +
    rect(212, 86, 174, 26, MUD, MUD_ST, 1.2, 4) + mangrove(300, 20, 88, 22) + snail(300, 32) +
    '<line x1="220" y1="54" x2="380" y2="54" stroke="' + WATER_ST + '" stroke-width="2" stroke-dasharray="5,4"/>' +
    lab(100, 142, 'nước thấp', 'low tide', BLUE, 22) +
    lab(300, 142, 'nước cao', 'high tide', WATER_ST, 22) +
    lab(200, 194, 'đo sao cho công bằng?', 'how to measure fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Nước lớn ốc dính trên cây,', 'High tide snails sit on bark,', INK, 22) +
    lab(200, 104, 'ra gom hết một lượt đi!', 'grab them all at once!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altMangrove = q('Cây đước nâu có rễ chống trên bãi bùn và ốc len vỏ xoắn nâu vàng.', 'Brown mangrove trunk with prop roots on mudflat and yellow-brown spiral creeper snails.');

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
    id: 'b8-creeper-snail',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Nhân tố sinh thái: bãi bùn còn khô, sao ốc len đã leo lên thân đước?',
      'Ecological factors extension: mud is still dry, so why do mangrove snails climb early?'
    ),
    terms: [
      q('nhân tố sinh thái vô sinh', 'abiotic factor'),
      q('nhân tố sinh thái hữu sinh', 'biotic factor'),
      q('môi trường sống', 'habitat'),
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('cạnh tranh', 'competition'),
      q('sinh vật ăn thịt', 'predator'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền hình Quảng Ngãi', verified: '2026-12-31', title: q('Ốc len leo cây khi nước lớn ở rừng Cà Mau', 'Creeper snails climb trees at high tide in Ca Mau (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=JmF7NO6epto' },
      { kind: 'video', lang: 'en', source: 'WFSU Public Media', verified: '2026-12-31', title: q('Ốc leo lên cỏ cao để tránh cua (tiếng Anh)', 'Marsh periwinkles climb to escape predators'), url: 'https://www.youtube.com/watch?v=QRX3W4hYQFs' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Theo cậu ra bìa rừng đước ở Năm Căn, Cà Mau, con thấy bãi bùn còn khô nước mà ốc len đã nối đuôi nhau bò về gốc đước rồi leo dần lên thân. Cậu xem đồng hồ, bảo hơn hai tiếng nữa nước mới lớn tới đây.',
          'At a mangrove edge in Nam Can, Ca Mau, the mudflat is still dry, yet creeper snails are already trailing to tree trunks and climbing. Your uncle checks his watch: high tide is still over two hours away.'
        ),
        prompt: q(
          'Chưa có giọt nước nào chạm vào ốc, sao ốc len đã biết đường leo lên thân đước trước?',
          'Not a drop of water has touched them—how do the snails know to climb ahead of the tide?'
        ),
        figure: { svg: figHook, alt: q('Ốc len bò từ bãi bùn khô về gốc đước rồi leo lên thân cây, hỏi sao leo sớm.', 'Creeper snails crawling from dry mud to a mangrove trunk and climbing up, asking why so early.') },
        options: [
          { text: q('Ốc leo lên thân đước sớm để tìm ăn lá non trước khi trời nắng gắt giữa trưa', 'They climb early to eat young mangrove leaves before the hot midday sun hits') },
          { text: q('Con nước lên xuống đều đặn, leo sớm thì lúc nước tới ốc đã ở sẵn trên cao', 'Tides come and go regularly, so climbing early puts the snails up high in time') },
          { text: q('Gió biển thổi mùi muối bay tới làm ốc nghe mặn rồi vội vàng bò lên cây tránh nắng', 'Sea breezes carry a salty smell that tells the snails to climb trees out of the sun') }
        ],
        answer: 1,
        reveal: q('Con nước lên xuống lặp lại rất đều đặn, và ốc len bắt đầu leo từ lúc bãi còn khô. Bài này theo dõi ốc qua một con nước: lúc nào ăn, lúc nào nghỉ, và né điều gì.', 'Tides repeat very regularly, and creeper snails start climbing while the flat is still dry. This lesson follows them through one tide: when they feed, when they rest and what they avoid.')
      },

      explore: {
        intro: q(
          'Lần mẫu giả sử: nước sắp lên 60 cm, ốc dừng ở 100 cm trên thân cây. Đoán trước rồi xem.',
          'Supposed baseline: incoming tide 60 cm, snail stops at 100 cm up the trunk. Guess first.'
        ),
        widget: 'b8-creeper-snail/lab',
        tasks: [
          { id: 'b8cl-t1', auto: true, text: q('Mở Ốc dừng cao hơn hay thấp hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the snail stop higher or lower? Get 4 cases right on the first guess.') },
          { id: 'b8cl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8cl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào ốc dừng cao gần như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the stopping height about the same, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhịp sống của ốc len theo hai con nước', 'How creeper snails live with the two tides'),
            items: [
              { svg: figLowHigh, alt: q('Bên trái nước ròng ốc bò dưới bùn kiếm ăn; bên phải nước lớn ốc ở trên thân cây còn cua ở dưới.', 'Left: low tide snails feed on mud; right: high tide snail sits on trunk above a crab.'),
                text: q('Ốc len sống ở **môi trường sống** rừng ngập mặn: nước ròng xuống bùn ăn tảo và mùn bã.', 'Creeper snails live in mangrove **habitats**: at low tide they graze algae and detritus on mud.') },
              { svg: figLowHigh, alt: altMangrove,
                text: q('Khi nước lớn, ốc leo thân cây, tiết nhớt dính chặt rồi rút vào vỏ chờ nước rút.', 'At high tide they climb trunks, glue tight with mucus, and withdraw until the water ebbs.') },
              { svg: figFactors, alt: q('Nước triều là nhân tố vô sinh; cây đước và cua ăn thịt là nhân tố hữu sinh.', 'Tide water is an abiotic factor; mangrove tree and predatory crab are biotic factors.'),
                text: q('Dưới nước có cua và ốc lớn là **sinh vật ăn thịt**; ở trên cao chúng khó với tới.', 'Under water, crabs and big snails act as **predators**; high on bark they struggle to reach.') },
              { svg: figFactors, alt: altMangrove,
                text: q('Cách leo cây giúp ốc **thích nghi**, có thể vừa tránh ngập vừa tránh sinh vật ăn thịt.', 'Climbing is an **adaptation** that may help avoid both flooding and underwater predators.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ốc len leo cây để ăn lá đước? Không: ốc len ăn tảo và mùn bã dưới mặt bùn khi nước ròng.', 'Do creeper snails climb trees to eat leaves? No: they feed on algae and detritus on the mud at low tide.') },
          {
            type: 'check',
            question: mc('b8cl-c1', 'explain',
              q('Giả sử dời nhóm ốc từ bãi thấp lên bãi cao (nước tới trễ một giờ): mấy con nước đầu ốc leo giờ cũ, sáu con nước sau mới theo giờ mới. Vì sao?',
                'Suppose snails move from a low flat to a high flat (tide one hour later): for early tides they climb on the old schedule, shifting after six tides. Why?'),
              [
                [q('Ốc phải mất tới 6 con nước mới bò quen đường từ bãi bùn lên tới các gốc cây mới', 'Snails need 6 tides to memorise the mud path leading up to the new tree trunks'),
                  q('Ốc vẫn leo lên cây ngay từ con nước đầu tiên — điều thay đổi sau 6 con nước là đường đi hay giờ leo?', 'Snails climbed trunks on the very first tide—what shifted after 6 tides, the path or the timing?')],
                [q('Ốc có nhịp sinh học bên trong và nhịp đó chỉnh dần theo giờ nước của bãi mới', 'Snails keep an internal rhythm that gradually resets to match the new flat’s tide time'),
                  q('Nhịp sẵn trong người khiến ốc giữ giờ cũ lúc đầu, rồi chỉnh khớp dần với bãi cao sau vài con nước.', 'An internal rhythm keeps the old timing at first, then resets over several tides to fit the new site.'), true],
                [q('Ở bãi cao nước chảy chậm hơn nên phải qua 6 con nước mặt bùn mới đủ ẩm cho ốc bò', 'Water flows slower on the high flat so mud takes 6 tides to get damp enough to crawl'),
                  q('Bãi cao có nước lên mỗi ngày; tại sao mấy ngày đầu ốc lại leo sớm đúng 1 giờ trùng giờ bãi cũ?', 'The high flat gets tides daily—why did they climb specifically 1 h early, matching the old flat?')],
                [q('Ốc luôn chờ giọt nước đầu tiên chạm vào vỏ rồi mới bắt đầu leo lên thân cây', 'Snails always wait for the first drop of tide water to touch them before climbing'),
                  q('Nếu chờ nước chạm mới leo thì ngay con nước đầu ở bãi cao, ốc đã leo theo giờ mới hay giờ cũ?', 'If they waited for water to touch them, would they have climbed on the old schedule or the new one?')]
              ],
              q('Việc giữ đúng giờ cũ trong mấy con nước đầu rồi mới đổi sau khoảng 6 con nước cho thấy ốc có nhịp bên trong khớp với thuỷ triều, và nhịp đó tự điều chỉnh dần theo chỗ ở mới.',
                'Keeping the old schedule for early tides before shifting around 6 tides shows snails have an internal tide-linked rhythm that gradually resets to the new site.'),
              { svg: figC1, alt: q('Ốc dời từ bãi thấp lên bãi cao, qua 6 con nước mới đổi giờ leo, hỏi vì sao.', 'Snails moved from low to high flat take 6 tides to shift climbing time, asking why.') })
          },
          {
            type: 'chain',
            title: q('Nhân tố sinh thái và điều khoa học còn đang tìm', 'Ecological factors and what science is still exploring'),
            items: [
              { svg: figFactors, alt: altMangrove,
                text: q('Thuỷ triều là **nhân tố sinh thái vô sinh**; cây đước và cua là **nhân tố sinh thái hữu sinh**.', 'Tides are an **abiotic factor**; mangrove trees and crabs are **biotic factors**.') },
              { svg: figRealNum, alt: q('Số đo ở loài cùng chi tại Kenya: leo trước nước 2–3 giờ, dừng cao hơn mực nước khoảng 40 cm.', 'Measured in a related Kenyan species: climbs 2–3 h before tide, stops about 40 cm above water.'),
                text: q('Ở loài ốc cùng chi tại Kenya, ốc leo trước nước 2–3 giờ và dừng cao hơn nước khoảng 40 cm.', 'In a related species in Kenya, snails climb 2–3 h before tide and stop about 40 cm above water.') },
              { svg: figRealNum, alt: altMangrove,
                text: q('Hai số 2–3 giờ và 40 cm mới đo ở Kenya, chưa đo trên ốc len Việt Nam.', 'Those 2–3 h and 40 cm figures come from Kenya, not yet measured in Vietnam.') },
              { svg: figFactors, alt: altMangrove,
                text: q('Khoa học vẫn còn đang tìm xem ốc dựa vào dấu hiệu nào để ước lượng độ cao con nước sắp tới.', 'Scientists are still investigating which cues snails use to gauge the upcoming tide height.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ốc bám yên, miệng vỏ khép kín là ốc chết? Không: nó rút vào trong, dán vỏ bằng nhớt khô để nghỉ.', 'Is a still snail with a closed shell dead? No: it has pulled inside and glued its shell with dry mucus to rest.') },
          {
            type: 'check',
            question: mc('b8cl-c2', 'real-world',
              q('Giả sử nhóm con muốn biết ốc leo trước khi nước tới hay chờ nước chạm vào mới leo. Cách nào chắc nhất?',
                'Suppose your group wants to check whether snails climb before tide arrives or wait until water touches them. Which method is best?'),
              [
                [q('Đánh dấu vài chục con, cứ 10 phút ghi con leo và lúc nước tới gốc', 'Mark dozens of snails, log climbers and tide arrival every 10 min'),
                  q('Ghi mốc giờ ốc leo cùng lúc nước chạm gốc qua nhiều con nước trả lời trực tiếp xem ốc có leo trước không.', 'Logging both climb times and water arrival across tides directly tests whether they climb early.'), true],
                [q('Đợi lúc nước đã dâng đầy bãi rồi đếm tổng số ốc đang bám yên trên các thân đước', 'Wait until high tide fills the flat and count all snails sitting still on mangrove trunks'),
                  q('Đếm lúc nước đã đầy chỉ cho biết ốc đang ở trên cây, chứ có cho biết nó bắt đầu leo từ lúc nào không?', 'Counting at high tide shows where snails ended up, not when they started climbing.')],
                [q('Ra bãi đếm xem có bao nhiêu con ốc đang bò kiếm ăn dưới mặt bùn lúc nước ròng', 'Count how many snails are crawling and grazing on the mudflat during low tide'),
                  q('Đếm ốc dưới bùn lúc nước ròng có ghi nhận được khoảnh khắc ốc bắt đầu leo và nước tới không?', 'Counting mud snails at low tide does not record when climbing starts versus when water arrives.')],
                [q('Hỏi người đi bắt ốc xem họ thường nhìn thấy nhiều ốc len tập trung ở khu nào nhất', 'Ask local collectors where they usually spot the largest groups of creeper snails'),
                  q('Hỏi kinh nghiệm tìm chỗ có ốc giúp định vị bãi, nhưng có đo được giờ leo so với giờ nước tới không?', 'Asking where snails live helps locate them, yet does it measure climb timing against the tide?')]
              ],
              q('Muốn biết chắc ốc leo trước hay chờ nước chạm mới leo, cần đánh dấu vài chục con, ghi đều mỗi 10 phút xem con nào đang leo cùng thời điểm nước chạm gốc cây qua nhiều con nước.',
                'To know for sure, mark several dozen snails and record every 10 min which ones are climbing alongside when water reaches the roots across multiple tides.'),
              { svg: figC2, alt: q('Ốc len dưới bùn và trên thân đước, hỏi cách kiểm tra leo trước hay chờ nước chạm.', 'Snails on mud and trunk, asking how to check whether they climb before water touches them.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự vô rừng ngập mặn vì bùn lún, nước lên nhanh; đi cùng người lớn rành đường, mang giày, về sớm; không ăn ốc sống, rửa tay xà bông.', 'Never enter mangroves alone—mud sinks and tides rise fast; go with a knowledgeable adult, wear shoes, return early; no raw snails, wash hands with soap.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: nước ròng xuống ăn, nước lớn lên thân, tránh ngập và cua, dấu hiệu đoán nước còn đang tìm.', 'Summary of four points: graze at low tide, climb at high tide, avoid tide and crabs, height cues still unknown.') },
        keyPoints: [
          { svg: figLowHigh, alt: altMangrove,
            text: q('Nước ròng ốc xuống bùn ăn tảo; nước lớn ốc leo thân cây.', 'At low tide snails graze mud; at high tide they climb trunks.') },
          { svg: figFactors, alt: altMangrove,
            text: q('Thuỷ triều là nhân tố vô sinh; cây và cua là hữu sinh.', 'Tide is an abiotic factor; mangrove trees and crabs are biotic.') },
          { svg: figRealNum, alt: altMangrove,
            text: q('Số 2–3 giờ và 40 cm mới đo ở loài cùng chi tại Kenya.', 'The 2–3 h and 40 cm figures come from a related species in Kenya.') },
          { svg: figSummary, alt: altMangrove,
            text: q('Dấu hiệu ốc dùng để đoán độ cao con nước còn đang được tìm.', 'The cues snails use to predict tide height are still being studied.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: phân biệt nhân tố vô sinh như thuỷ triều và hữu sinh như cây, cua.', 'Links to Ecological factors: distinguish abiotic tides from biotic trees and crabs.') },
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể: mật độ cá thể quá cao làm tăng cạnh tranh thức ăn và chỗ ở.', 'Links to Populations: high population density increases competition for food and space.') }
        ]
      },

      practice: {
        questions: [
          mc('b8cl-p1', 'connect',
            q('Nối Quần thể: số đo ở Ngọc Hiển, Cà Mau cho thấy thả 10 con/m² sau 6 tháng sống 86%, còn 30 con/m² chỉ sống 32% (cùng rừng, cùng nước). Vì sao?',
              'Link to Populations: Ngoc Hien, Ca Mau data show 86% survive at 10 snails/m² after 6 months, versus 32% at 30/m² in the same forest and tide. Why?'),
            [
              [q('Khi thả 30 con/m² thì nước triều không dâng lên tới gốc cây như lúc thả 10 con/m²', 'At 30 snails/m² the tide stops reaching tree roots the way it did at 10/m²'),
                q('Đề đã nêu rõ hai khu ở cùng một rừng và cùng con nước — điều gì đã tăng gấp ba lần?', 'The prompt states both share the same forest and tide—what tripled between the two?')],
              [q('Ở mật độ 30 con/m², tảo và mùn bã trên bãi bùn mọc dày gấp ba lần làm ốc khó bò', 'At 30 snails/m², mud algae grow three times thicker and block snails from crawling'),
                q('Nhiều ốc ăn cùng một bãi bùn thì lượng thức ăn cho mỗi con sẽ dư ra hay bị chia nhỏ đi?', 'With triple the snails on one mudflat, does food per snail grow or shrink?')],
              [q('Đông quá làm ốc cạnh tranh thức ăn và chỗ bám trên thân cây', 'High density makes snails compete hard for food and trunk space'),
                q('Đông quá thì nguồn tảo, mùn bã và chỗ bám trên cây đều thiếu, nên tỉ lệ sống giảm mạnh.', 'Too many snails exhaust mud food and trunk spots, sharply lowering survival.'), true],
              [q('Khu 30 con/m² có nước mặn hơn nên ốc yếu dần', 'The 30/m² plot was saltier, so its snails weakened'),
                q('Đề cho biết hai khu cùng rừng, cùng nước. Vậy hai khu chỉ khác nhau ở điều gì?', 'The question says both plots share the same forest and tide. So what is the only difference?')]
            ],
            q('Theo số đo ở Ngọc Hiển (Cà Mau), cùng rừng và con nước nhưng tăng mật độ từ 10 lên 30 con/m² khiến các cá thể cạnh tranh mạnh về thức ăn (tảo, mùn bã) và chỗ bám, làm tỉ lệ sống giảm từ 86% xuống 32%.',
              'In the Ngoc Hien (Ca Mau) data, raising density from 10 to 30 snails/m² under the same forest and tide intensifies competition for food and trunk space, dropping survival from 86% to 32%.'),
            { svg: figP1, alt: q('So sánh mật độ 10 con/m² sống 86% và 30 con/m² sống 32%, hỏi vì sao thả dày chết nhiều.', 'Comparing 10/m² at 86% survival vs 30/m² at 32% survival, asking why crowded ones die more.') }),
          mc('b8cl-p2', 'find-error',
            q('Bạn Đạt nói: "Ốc là con dưới nước, leo lên thân cây phơi nắng vậy chắc là bị lạc; mình gỡ hết thả lại xuống nước cho nó khoẻ." Đạt sai ở đâu?',
              'Dat says: "Snails belong in water—ones stuck on trees must be lost; let’s pull them off and drop them in water." Where is Dat wrong?'),
            [
              [q('Ốc len chỉ leo lên cây vào ban đêm, còn ban ngày nó vẫn luôn nằm dưới nước', 'Creeper snails only climb trees at night and stay underwater throughout the day'),
                q('Ốc len lên xuống theo ngày đêm hay theo nhịp nước lớn, nước ròng của thuỷ triều?', 'Do creeper snails move by day/night, or by high and low tide?')],
              [q('Ốc len chỉ sống được trong ao hồ nước ngọt', 'Creeper snails live only in freshwater ponds'),
                q('Rừng ngập mặn ở Cà Mau là vùng nước lợ mặn — vì sao ốc lại chủ động leo lên thân cây?', 'Ca Mau mangroves are brackish/salty—why do the snails actively climb trunks at high tide?')],
              [q('Gỡ ốc mạnh tay chỉ làm tróc vỏ cây đước chứ không ảnh hưởng gì tới con ốc', 'Pulling snails off only scratches mangrove bark and does not affect the snails'),
                q('Thả ốc ngược xuống lúc nước lớn sẽ đẩy nó vào đúng vùng nguy hiểm nào?', 'Dropping snails back into high water exposes them to what danger?')],
              [q('Ốc chủ động leo cây tránh ngập và cua; gỡ thả xuống nước lại hại nó', 'Snails climb to avoid tide and crabs; dropping them in water harms them'),
                q('Ốc không bị lạc: leo thân cây là cách thích nghi, thả xuống nước lớn dễ làm ốc bị ngập hoặc cua ăn.', 'They are not lost: climbing is their adaptation, and dropping them into high water puts them at risk.'), true]
            ],
            q('Ốc len không hề bị lạc. Leo lên thân cây và dính chặt khi nước lớn là cách thích nghi giúp ốc tránh ngập và tránh cua, ốc ăn thịt dưới nước; gỡ thả xuống nước sẽ gây hại cho chúng.',
              'The snails are not lost. Climbing trunks and gluing tight at high tide is an adaptation to avoid flooding and underwater predators; pulling them into water harms them.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Đạt đòi gỡ ốc trên cây thả xuống nước, hỏi bạn Đạt sai ở đâu.', 'Box quoting Dat wanting to pull snails off trees into water, asking where Dat is wrong.') }),
          mc('b8cl-p3', 'what-if',
            q('Giả sử một khoảnh rừng bị đốn trụi chỉ còn gốc cao 20 cm, nhưng con nước vẫn lên 80 cm như cũ. Sau vài tháng, số ốc len ở đó sẽ ra sao, vì sao?',
              'Suppose a mangrove patch is cleared down to 20 cm stumps while tides still rise 80 cm. Months later, what happens to snail numbers there and why?'),
            [
              [q('Giảm mạnh, vì không còn thân cao hơn 80 cm để ốc bám tránh ngập và cua', 'Drops sharply, with no trunks above 80 cm to escape tides and crabs'),
                q('Gốc 20 cm bị nước 80 cm ngập lút nên ốc mất chỗ bám an toàn, dễ bị ngập và cua ăn thịt.', 'With 20 cm stumps submerged under 80 cm tides, snails lose safe refuges from flooding and predators.'), true],
              [q('Tăng gấp đôi vì mất tán cây nên nắng chiếu nhiều làm bãi bùn ấm và dễ kiếm ăn hơn', 'Doubles because clearing canopy warms the mudflat and makes grazing much easier'),
                q('Khi con nước dâng cao 80 cm ngập hết các gốc 20 cm thì ốc len sẽ bám vào đâu?', 'When the 80 cm tide covers every 20 cm stump, where can the snails climb?')],
              [q('Giữ nguyên như cũ vì ốc chỉ cần bám quanh gốc cao 20 cm rồi nín thở dưới nước', 'Stays the same because snails just cling to 20 cm stumps and hold breath underwater'),
                q('Khi bị chìm dưới nước sâu suốt nhiều giờ, cua và sinh vật ăn thịt có dễ tiếp cận ốc không?', 'Submerged for hours on 20 cm stumps, can crabs and predators easily reach the snails?')],
              [q('Tăng nhẹ vì không còn thân cây cao chắn đường nên ốc bò qua bãi bùn nhanh hơn', 'Rises slightly because fewer tall trunks let snails crawl across mud faster'),
                q('Thân cây đước là vật cản đường hay là nơi trú ẩn cần thiết của ốc len lúc nước lớn?', 'Are mangrove trunks obstacles, or essential refuges when high tide rolls in?')]
            ],
            q('Số ốc len ở khoảnh đó sẽ giảm mạnh hoặc gần như biến mất. Gốc cây chỉ cao 20 cm bị nước 80 cm ngập lút, khiến ốc mất chỗ bám cao để tránh ngập và tránh sinh vật ăn thịt.',
              'Snail numbers will drop sharply or vanish. With 20 cm stumps buried under 80 cm tides, snails lose high perches to escape flooding and underwater predators.'),
            { svg: figP3, alt: q('Khoảnh rừng chỉ còn gốc đước 20 cm chìm dưới nước 80 cm có cua bên cạnh, hỏi số ốc ra sao.', 'Cleared patch with 20 cm stumps submerged under 80 cm tide and a crab nearby, asking what happens to snails.') }),
          {
            id: 'b8cl-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử nước sắp lên 80 cm, ốc dừng cao hơn nước 40 cm. Ốc đang ở bùn cách gốc 160 cm, bò đều 4 cm/phút trên cả bùn lẫn thân. Ốc cần mấy phút?',
              'Suppose the tide will rise 80 cm and a snail stops 40 cm above it. Starting on mud 160 cm from the trunk, crawling 4 cm/min on both mud and bark, how many minutes does it need?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi bùn 160 cm, nước lên 80 cm, bò đều 4 cm mỗi phút, hỏi cần mấy phút.', 'Box showing 160 cm of mud, an 80 cm tide and 4 cm per min, asking how many minutes.') },
            answer: 70, tolerance: 0, unit: q('phút', 'min'),
            commonErrors: [
              { value: 30, feedback: q('Con mới tính đoạn leo lên thân cây (120 cm) — còn đoạn 160 cm bò dưới bùn tới gốc cây thì sao?', 'You only counted the trunk climb (120 cm)—what about the 160 cm across the mud to the trunk?') },
              { value: 40, feedback: q('Con mới tính đoạn 160 cm bò dưới bùn — ốc đã leo lên thân cây tới chỗ dừng chưa?', 'You only counted the 160 cm on mud—has the snail climbed the trunk to its stop spot yet?') },
              { value: 60, feedback: q('Con tính tới mực nước 80 cm thôi — ốc còn leo cao hơn mực nước thêm mấy cm nữa?', 'You stopped at the 80 cm waterline—how many extra cm above the tide does the snail climb?') }
            ],
            wrongFeedback: q('Chưa khớp. Con vẽ đường ốc đi từ chỗ đang ở tới chỗ dừng: có mấy đoạn, mỗi đoạn dài bao nhiêu?', 'Not matching yet. Sketch the snail path from where it is to where it stops: how many parts, and how long is each?'),
            hint: q('Ốc đi hai đoạn: một đoạn trên bùn, một đoạn trên thân cây. Đoạn trên thân dài tới đâu?', 'The snail covers two parts: one on mud, one on the trunk. How far up does the trunk part go?'),
            explain: q('Độ cao chỗ dừng: 80 + 40 = 120 cm. Tổng quãng đường: 160 + 120 = 280 cm. Thời gian bò: 280 ÷ 4 = 70 phút.',
              'Stop height: 80 + 40 = 120 cm. Total distance: 160 + 120 = 280 cm. Travel time: 280 ÷ 4 = 70 min.')
          },
          {
            id: 'b8cl-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Bắt đầu từ lúc nước vừa rút, con xếp đúng 5 chặng trong một vòng hoạt động của ốc len.',
              'Starting right as the tide ebbs, order the 5 stages in one activity cycle of a creeper snail.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Bãi bùn lộ ra khỏi mặt nước', 'The mudflat emerges above the water') },
              { text: q('Ốc bò xuống, toả ra tìm ăn', 'Snails crawl down and spread out to graze') },
              { text: q('Ốc bò ngược về phía gốc cây', 'Snails crawl back toward tree trunks') },
              { text: q('Ốc leo lên thân rồi dính chặt', 'Snails climb trunks and glue themselves tight') },
              { text: q('Nước dâng ngập gốc cây', 'Rising tide water floods the tree roots') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: chuyện gì phải xảy ra trước thì mới có chặng này?', 'Not the right order yet. For each stage, ask: what must happen first before it can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bãi bùn lộ ra -> ốc xuống toả ra ăn -> ốc bò về gốc cây -> ốc leo thân dính chặt -> nước dâng ngập gốc cây.',
              'Mud emerges -> snails descend to graze -> crawl back to trunks -> climb and glue tight -> tide floods roots.')
          },
          mc('b8cl-p6', 'real-world',
            q('Bảng bốn khu rừng định thả ốc giả sử (từ 6 tới 35 cây/100 m²): cần ít nhất 20 cây mỗi 100 m² và mỗi con nước ngập 3 tới 5 giờ. Chọn khu nào?',
              'Table of four supposed forest sites (6 to 35 trees/100 m²): need at least 20 trees per 100 m² and 3 to 5 h flooding per tide. Which site?'),
            [
              [q('Khu A, vì có tới 35 cây mỗi 100 m², nhiều cây bám nhất bảng', 'Site A, because 35 trees per 100 m² gives the most trunks'),
                q('Khu A đủ cây (35 ≥ 20), nhưng ngập tới 9 giờ có nằm trong khoảng 3 tới 5 giờ không?', 'Site A has enough trees (35 ≥ 20), yet is 9 h within 3 to 5 h?')],
              [q('Khu B, vì mỗi con nước ngập 4 giờ nằm gọn giữa khoảng cần', 'Site B, because 4 h flooding sits neatly inside the target range'),
                q('Khu B ngập 4 giờ đạt, nhưng chỉ có 6 cây mỗi 100 m² có đạt mức ít nhất 20 cây không?', 'Site B meets 4 h flooding, yet do 6 trees per 100 m² meet at least 20?')],
              [q('Khu C, vì có 28 cây mỗi 100 m² và mỗi con nước ngập 4 giờ', 'Site C, because it has 28 trees per 100 m² and 4 h flooding'),
                q('Khu C đạt đồng thời cả hai điều kiện: 28 cây (≥ 20) và ngập 4 giờ (trong 3–5 giờ).', 'Site C passes both rules at once: 28 trees (≥ 20) and 4 h flooding (within 3–5 h).'), true],
              [q('Khu D, vì chỉ ngập 0,5 giờ nên ốc ít phải leo lên thân cây', 'Site D, because only 0.5 h flooding means snails barely need to climb'),
                q('So cả 10 cây lẫn 0,5 giờ của Khu D với hai điều kiện xem có đạt mức nào không?', 'Check both 10 trees and 0.5 h for Site D—does it meet either requirement?')]
            ],
            q('Chỉ Khu C đạt cả hai yêu cầu: 28 cây/100 m² (≥ 20) và ngập 4 giờ (trong 3–5 giờ). Khu A ngập quá lâu (9 giờ), B quá ít cây (6), D không đạt cả hai.',
              'Only Site C meets both rules: 28 trees/100 m² (≥ 20) and 4 h flooding (within 3–5 h). A floods too long (9 h), B lacks trees (6), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn khu giả sử: A 35 cây 9 giờ; B 6 cây 4 giờ; C 28 cây 4 giờ; D 10 cây 0,5 giờ.', 'Table of four supposed sites: A 35 & 9 h; B 6 & 4 h; C 28 & 4 h; D 10 & 0.5 h.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ở rừng đước: hai khu rào lưới sát nhau, đo xem nước cao thì ốc có leo cao hơn không và lời em nhỏ muốn gom hết ốc.',
          'Three supposed mangrove cases: two neighbouring netted plots, testing if higher tides mean higher climbs, and a sibling wanting to harvest all snails.'
        ),
        questions: [
          mc('b8cl-a1', 'real-world',
            q('Giả sử hai khu rào lưới sát nhau giống hệt nhau; sau 1 tháng khu trái còn nửa số ốc, nhiều vỏ bể mép, lưới rách sát bùn. Nghi gì, kiểm sao?',
              'Suppose two identical netted plots sit side by side; after 1 month the left has half its snails, chipped shells, and a mud-level net tear. Suspect and test?'),
            [
              [q('Nghi ốc khu trái tự bò qua lỗ rách trốn hết; chỉ cần dời khu trái sang bãi cao hơn', 'Suspect snails crawled out the tear; simply move the left plot to a higher mudflat'),
                q('Dưới bùn khu trái đang có nhiều vỏ ốc bị bể mép — vỏ bể mép là dấu hiệu của điều gì?', 'Many shells on the left mudflat have chipped edges—what causes chipped snail shells?')],
              [q('Nghi cua chui lỗ rách ăn ốc; vá lưới, thả bù cho bằng nhau rồi đếm lại cả hai khu', 'Suspect crabs entered the tear to eat snails; patch net, restock evenly, and recount both'),
                q('Vỏ bể mép cùng lỗ rách sát bùn chỉ về cua ăn thịt; vá lưới và thả lại bằng nhau kiểm chứng ngay.', 'Chipped shells plus a low tear point to crabs; patching, restocking evenly, and recounting tests this directly.'), true],
              [q('Nghi cây đước khu trái ít lá hơn nên ốc đói; chặt thêm cành cây rải xuống mặt bùn', 'Suspect left trees had fewer leaves so snails starved; drop cut branches onto the mud'),
                q('Ốc len ăn tảo và mùn bã chứ không ăn lá tươi, hơn nữa nhiều vỏ bị bể mép không phải chết đói.', 'Creeper snails eat mud algae, not fresh leaves, and chipped shells do not come from starvation.')],
              [q('Nghi nước triều khu trái mặn hơn khu phải; không cần vá lưới, chỉ thay giống ốc khác', 'Suspect left water was saltier; leave the tear unpatched and switch snail species'),
                q('Hai khu nằm sát nhau chung một con nước, để nguyên lỗ rách có kiểm tra được thủ phạm không?', 'Adjacent plots share the same tide—leaving the tear open will not test the cause.')]
            ],
            q('Nhiều vỏ bể mép kèm lỗ lưới rách sát bùn là dấu hiệu cua chui vào ăn ốc. Kiểm bằng cách vá kín lưới, thả bù số ốc hai khu bằng nhau rồi sau một thời gian đếm lại cả hai khu.',
              'Chipped shells with a mud-level tear suggest crabs entered to prey on snails. Test by patching the net, restocking both plots equally, and recounting both later.'),
            { svg: figA1, alt: q('Hai khu rào lưới: khu trái lưới rách sát bùn còn nửa ốc, khu phải kín đủ ốc, hỏi nghi gì kiểm sao.', 'Two netted plots: left has mud-level tear and half snails, right intact, asking what to suspect and test.') }),
          mc('b8cl-a2', 'real-world',
            q('Giả sử nhóm con muốn biết có phải nước càng cao thì ốc leo càng cao không. Đo thế nào cho công bằng?',
              'Suppose your group wants to test whether higher tides make snails climb higher. How do you measure fairly?'),
            [
              [q('Chọn hai rừng khác tỉnh, đo một lần ở mỗi nơi rồi so độ cao ốc bám trên thân cây', 'Pick two forests in different provinces, measure once in each, and compare climb heights'),
                q('Đổi rừng và chỉ đo một ngày thì có phân biệt được ảnh hưởng của mực nước với đặc điểm từng bãi không?', 'Changing forests and measuring once mixes tide height with differences between sites.')],
              [q('Chỉ đo chiều cao con ốc bám cao nhất trong ngày nước rong mà không đo ngày nước kém', 'Measure only the highest snail on a spring-tide day without checking neap-tide days'),
                q('Không đo những ngày nước thấp thì lấy số liệu nào để so với ngày nước cao?', 'Without measuring low-tide days, what can you compare against high-tide days?')],
              [q('Đo ốc đang bò trên thân cây lúc nước ròng rồi ước chừng bằng mắt mực nước hôm đó', 'Measure crawling snails at low tide and eyeball how high the water rose that day'),
                q('Ốc chưa tới chỗ dừng và ước chừng bằng mắt có đảm bảo số đo chính xác không?', 'Snails still moving and eyeballed water levels will not give reliable measurements.')],
              [q('Cùng mấy thân cây, nhóm ốc đánh dấu; đo chỗ ốc dừng và mực nước cao nhất qua nhiều ngày', 'Same trunks and marked snails; measure stop height and peak tide across many high/low days'),
                q('Giữ nguyên cây và nhóm ốc, đo cả chỗ ốc dừng lẫn mực nước cao nhất qua nhiều ngày mới công bằng.', 'Holding trunks and snails constant while measuring stop height and peak tide over many days is fair.'), true]
            ],
            q('Giữ cùng mấy thân cây và cùng nhóm ốc đã đánh dấu, đo chỗ ốc dừng trước khi nước tới cùng mực nước cao nhất hôm đó, lặp lại qua nhiều ngày nước cao thấp khác nhau.',
              'Use the same trunks and marked snails, measure where snails stop before water arrives along with that day’s peak tide height, and repeat over many high- and low-tide days.'),
            { svg: figA2, alt: q('Cùng thân đước ở ngày nước thấp và ngày nước cao với đường đứt mực nước, hỏi đo sao công bằng.', 'Same mangrove trunk on low-tide and high-tide days with dashed waterlines, asking how to measure fairly.') }),
          {
            id: 'b8cl-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Nước lớn là ốc dính sẵn trên cây, mình ra gom hết một lượt cho lẹ!" Con trả lời em thế nào?',
              'A younger child says: "At high tide snails are stuck right on trunks—let’s grab them all at once!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ muốn gom hết ốc trên cây lúc nước lớn, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to grab all snails on trees at high tide, asking how you reply.') },
            points: [
              q('Gom sạch sẽ không còn ốc bố mẹ sinh lứa sau, quần thể cạn kiệt.', 'Taking all leaves no adults to breed the next generation, wiping out the stock.'),
              q('Mùa ốc sinh sản rộ từ tháng 9 tới tháng 11 càng cần chừa lại.', 'Peak breeding runs from September to November, so snails must be spared then.'),
              q('Không tự vô rừng lúc nước lớn vì nguy hiểm; phải đi cùng người lớn.', 'Never enter the forest alone at high tide—it is unsafe; go with an adult.')
            ],
            model: q(
              'Đừng gom hết em ơi! Bắt sạch thì không còn ốc sinh lứa sau, bãi sẽ hết ốc luôn. Nhất là mùa sinh sản rộ từ tháng 9 tới tháng 11 lại càng phải chừa. Hơn nữa lúc nước lớn vô rừng rất nguy hiểm, mình không được tự đi mà phải có người lớn.',
              'Don’t take them all! Clearing every snail leaves none to breed the next batch, especially during peak breeding from September to November. Plus entering mangroves at high tide is dangerous—we never go without an adult.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: gom hết sẽ cạn nguồn sinh lứa sau; chừa đặc biệt vào mùa sinh sản rộ tháng 9–11; không tự vô rừng lúc nước lớn mà phải đi cùng người lớn.',
              'A strong reply covers three points: taking all wipes out future generations, sparing snails during Sep–Nov peak breeding, and never entering mangroves at high tide without an adult.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn tìm 1 con ốc sên hay ốc vườn, đứng nhìn chứ không bắt; ghi trong 3 ngày, mỗi ngày 3 lúc (sáng, trưa, chiều tối): nó ở đâu, đang bò hay nằm yên, trời khô hay ẩm; viết 2 câu nói nhân tố nào của môi trường đi kèm với lúc nó bò.',
          'At-home task: with an adult, spot 1 garden snail and watch without catching it; log for 3 days, 3 times a day (morning, noon, evening): where it is, crawling or still, dry or damp weather; write 2 sentences on which environmental factor goes with crawling.'
        )
      },

      review: {
        cards: [
          { id: 'b8cl-r1', front: q('Hoạt động của ốc len thay đổi thế nào giữa nước ròng và nước lớn?', 'How does creeper snail activity change between low and high tide?'),
            back: q('Nước ròng ốc xuống bùn ăn tảo và mùn bã; nước lớn ốc leo thân cây, dính chặt bằng nhớt và rút vào vỏ.', 'At low tide they graze algae and detritus on mud; at high tide they climb trunks, glue tight, and withdraw.') },
          { id: 'b8cl-r2', front: q('Trong rừng ngập mặn của ốc len, đâu là nhân tố vô sinh và hữu sinh?', 'In the mangrove habitat, what are abiotic and biotic factors?'),
            back: q('Thuỷ triều là nhân tố vô sinh; cây đước, tảo và cua ăn thịt là nhân tố hữu sinh.', 'The tide is an abiotic factor; mangrove trees, algae, and predatory crabs are biotic factors.') },
          { id: 'b8cl-r3', front: q('Vì sao thả ốc len quá dày (30 con/m²) lại làm tỉ lệ sống giảm mạnh?', 'Why does stocking 30 snails/m² sharply cut survival?'),
            back: q('Mật độ quá cao khiến ốc cạnh tranh gay gắt thức ăn dưới bùn và chỗ bám trên thân cây.', 'High density causes intense competition for mud food and safe trunk perches.') },
          { id: 'b8cl-r4', front: q('Hai con số 2–3 giờ và 40 cm cần lưu ý điều gì về nguồn gốc?', 'What must be noted about the 2–3 h and 40 cm measurements?'),
            back: q('Đó là số đo trên loài ốc cùng chi ở Kenya, chưa đo ở ốc len Việt Nam; dấu hiệu ốc đoán mực nước vẫn đang tìm.', 'They were measured in a related Kenyan species, not Vietnamese snails; the cues used to gauge tide height remain open.') },
          { id: 'b8cl-r5', front: q('Cần giữ quy tắc an toàn nào khi đi xem rừng ngập mặn?', 'What safety rules apply when visiting a mangrove forest?'),
            back: q('Không tự vô rừng vì bùn lún và nước lên nhanh; đi cùng người lớn rành đường, mang giày, về sớm; không ăn ốc sống, rửa tay xà bông.', 'Never enter alone—mud sinks and tides rise fast; go with a knowledgeable adult, wear shoes, leave early; no raw snails, wash hands with soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
